/* BKY Annual Report 2026: digital edition viewer
 * Reads window.REPORT (content/report.js), builds 11 × 8.5 pages, and
 * handles page turning, galleries, and video. No libraries, no build step. */
(function () {
  'use strict';

  const R = window.REPORT;
  const W = 1056, H = 816, FLIP_MS = 900;
  const PH = (typeof PLACEHOLDER_TEXT !== 'undefined') ? PLACEHOLDER_TEXT : null; // eslint-disable-line no-undef
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const esc = (t) => String(t == null ? '' : t).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const store = { get(k, d) { try { const v = localStorage.getItem('bky26.' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
                  set(k, v) { try { localStorage.setItem('bky26.' + k, JSON.stringify(v)); } catch (e) { /* private mode */ } } };

  const ICON = {
    prev: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>',
    next: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>',
    play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15l13-7.5z"/></svg>',
    pause: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4h4v16H6zM14 4h4v16h-4z"/></svg>',
    sound: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9v6h4l5 4V5L7 9zM15.5 8.5a5 5 0 0 1 0 7l-1.2-1.2a3.3 3.3 0 0 0 0-4.6zM18 6a8.5 8.5 0 0 1 0 12l-1.2-1.2a6.8 6.8 0 0 0 0-9.6z"/></svg>',
    muted: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9v6h4l5 4V5L7 9zM16 9.4l1.2-1.2 2.3 2.3 2.3-2.3L23 9.4l-2.3 2.3L23 14l-1.2 1.2-2.3-2.3-2.3 2.3L16 14l2.3-2.3z"/></svg>',
    fs: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4h6v2H6v4H4zM14 4h6v6h-2V6h-4zM4 14h2v4h4v2H4zM18 14h2v6h-6v-2h4z"/></svg>'
  };

  /* ------------------------------------------------------------------
   * 1. Page list
   * ------------------------------------------------------------------ */
  const pages = [];
  const add = (p) => { p.index = pages.length; pages.push(p); return p; };
  add({ kind: 'cover', label: 'Front cover' });
  add({ kind: 'opening-photo', label: 'Opening' });
  add({ kind: 'quote', label: 'Opening' });
  add({ kind: 'contents-photo', label: 'Contents' });
  add({ kind: 'contents', label: 'Contents' });
  R.chapters.forEach((ch) => {
    ch._page = add({ kind: 'divider', chapter: ch, label: ch.number + ' ' + ch.title });
    // Galleries sit on the outer edge of each page (left on left-hand pages), like the printed layout
    ch.sections.forEach((s) => { s._page = add({ kind: 'section', chapter: ch, section: s, label: s.title, mirror: pages.length % 2 === 1 }); });
  });
  add({ kind: 'backcover', label: 'Back cover' });
  const N = pages.length;

  /* ------------------------------------------------------------------
   * 2. Page rendering (HTML strings; images load lazily via data-src)
   * ------------------------------------------------------------------ */
  const img = (src, alt, cls = 'fill') => src ? `<img class="${cls} ph" data-src="${esc(src)}" alt="${esc(alt || '')}" draggable="false">` : '';
  const folio = (p) => `<span class="folio ${p.index % 2 === 0 ? 'folio--r' : 'folio--l'}">${p.index + 1}</span>`;
  const tag = (text, style = '') => text ? `<span class="draft-tag" style="${style}">${esc(text)}</span>` : '';

  function panel(title, sub) {
    return `<div class="panel"><div class="panel__title">${esc(title)}</div><div class="panel__sub">${esc(sub)}</div></div>`;
  }

  function player(s) {
    const m = s.media;
    const poster = m.poster ? img(m.poster, '', 'player__poster') : panel(s.title, 'Video coming soon');
    return `<div class="player" data-src="${esc(m.src || '')}" data-title="${esc(s.title)}">
      <video playsinline preload="none" aria-label="${esc(s.title)} video"></video>
      ${poster}
      <button class="player__big" data-act="play" aria-label="Play ${esc(s.title)} video">${ICON.play}</button>
      <span class="player__soon">Video clip coming soon</span>
      <div class="player__bar">
        <button class="player__btn" data-act="play" aria-label="Play or pause"><span class="ico-play">${ICON.play}</span><span class="ico-pause">${ICON.pause}</span></button>
        <span class="player__time">0:00 / 0:00</span>
        <input class="player__seek" type="range" min="0" max="1000" value="0" step="1" aria-label="Seek">
        <button class="player__btn" data-act="mute" aria-label="Mute or unmute"><span class="ico-sound">${ICON.sound}</span><span class="ico-muted">${ICON.muted}</span></button>
        <button class="player__btn" data-act="fs" aria-label="Full screen video">${ICON.fs}</button>
      </div>
    </div>`;
  }

  function gallery(list, s, k, total) {
    const n = list.length;
    const name = s.title + ' photos' + (total > 1 ? ' ' + k : '');
    return `<div class="gallery" tabindex="0" role="region" aria-roledescription="carousel" aria-label="${esc(name)}">
      <div class="gallery__viewport">
        <div class="gallery__track">
          ${list.map((src, i) => `<figure class="gallery__slide" role="group" aria-roledescription="slide" aria-label="${i + 1} of ${n}">${img(src, `${s.title}, photo ${i + 1} of ${n}`, '')}</figure>`).join('')}
        </div>
      </div>
      <div class="gallery__bar">
        <button class="gallery__btn" data-dir="-1" aria-label="Previous photo">${ICON.prev}</button>
        <div class="gallery__dots" aria-hidden="true">${list.map(() => '<i></i>').join('')}</div>
        <span class="gallery__count">1 / ${n}</span>
        <button class="gallery__btn" data-dir="1" aria-label="Next photo">${ICON.next}</button>
      </div>
    </div>`;
  }

  function stats(list, stacked) {
    const placeholder = list.some((x) => String(x.value).trim().toUpperCase() === 'XX');
    return `<div class="stats ${stacked ? 'stats--stack' : ''}" style="--n:${Math.min(list.length, 3)}">
      ${placeholder ? tag('Placeholder values') : ''}
      ${list.map((x) => `<div class="stat"><span class="stat__value">${esc(x.value)}</span><span class="stat__label">${esc(x.label)}</span></div>`).join('')}
    </div>`;
  }

  function renderSection(p) {
    const s = p.section, ch = p.chapter, m = s.media || {};
    const gals = (s.galleries || []).filter((g) => g && g.length).slice(0, 2);
    const st = s.stats || [];
    const hasSide = gals.length > 0 || st.length > 0;
    const cls = ['sec', hasSide ? '' : 'sec--wide', hasSide && p.mirror ? 'sec--mirror' : ''].join(' ');
    let media;
    if (m.type === 'video') media = player(s);
    else if (m.src) media = img(m.src, s.title);
    else media = panel(s.title, 'Photo coming soon');
    const body = Array.isArray(s.body) ? s.body : (s.body ? [s.body] : []);
    const isPH = PH && s.body === PH;
    return `<div class="page">
      <div class="${cls}">
        <div class="sec__main">
          <div class="sec__kicker"><b>${esc(ch.number)}</b><span>${esc(ch.title)}</span>${isPH ? tag('Placeholder copy', 'right:0;top:-4px') : ''}</div>
          <div class="sec__media">${media}${tag(s.note, 'left:10px;top:10px')}</div>
          <h2 class="sec__title ${s.title.length > 26 ? 'sec__title--long' : ''}">${esc(s.title)}</h2>
          <div class="sec__body" tabindex="0"><div class="sec__cols">${body.map((t) => `<p>${esc(t)}</p>`).join('')}</div></div>
        </div>
        ${hasSide ? `<div class="sec__side">
          ${gals.map((g, i) => gallery(g, s, i + 1, gals.length)).join('')}
          ${st.length ? stats(st, gals.length === 0) : ''}
        </div>` : ''}
      </div>
      ${folio(p)}
    </div>`;
  }

  function renderPage(p) {
    switch (p.kind) {
      case 'cover':
        return `<div class="page cover">${img(R.cover.image, R.cover.alt, '')}</div>`;
      case 'opening-photo':
        return `<div class="page photo-page"><div class="frame">${img(R.opening.photo, R.opening.alt)}</div></div>`;
      case 'quote':
        return `<div class="page quote"><div class="quote__rule"></div><p>${R.opening.quote.map(esc).join('<br>')}</p></div>`;
      case 'contents-photo':
        return `<div class="page photo-page"><div class="frame">${img(R.contents.photo, R.contents.alt)}</div></div>`;
      case 'contents':
        return `<div class="page contents"><h2 class="sr-only" style="position:absolute;left:-9999px">Contents</h2>
          ${R.chapters.map((ch) => `<button class="band" data-goto="${ch._page.index}" aria-label="${esc(ch.number + ' ' + ch.title)}, page ${ch._page.index + 1}">
            ${img(ch.band, '')}<span class="band__num">${esc(ch.number)}</span><span class="band__title">${esc(ch.title)}</span></button>`).join('')}
        </div>`;
      case 'divider': {
        const ch = p.chapter;
        return `<div class="page divider">
          <div class="divider__photo">${img(ch.photo, ch.title)}${tag(ch.note, 'left:12px;top:12px')}</div>
          <h2 class="divider__title">${esc(ch.title)}</h2>
          <ul class="divider__list">${ch.sections.map((s) => `<li><button data-goto="${s._page.index}"><span class="count">${esc(s.count)}</span> | ${esc(s.title)}</button></li>`).join('')}</ul>
          <div class="divider__num" aria-hidden="true">${esc(ch.number)}</div>
        </div>`;
      }
      case 'section':
        return renderSection(p);
      case 'backcover':
        return `<div class="page backcover">${img(R.backCover.image, '', '')}
          <div class="backcover__inner">
            <h2 class="backcover__title">${esc(R.title)}</h2>
            <div class="backcover__edition">${esc(R.edition)}</div>
            <div class="backcover__chapters">${R.chapters.map((ch) => `<span><b>${esc(ch.number)}</b>${esc(ch.title)}</span>`).join('')}</div>
          </div></div>`;
    }
    return '<div class="page"></div>';
  }

  /* ------------------------------------------------------------------
   * 3. Book: leaves, flipping, layout
   * ------------------------------------------------------------------ */
  const body = document.body;
  const stage = $('#stage'), scroller = $('#scroller'), wrap = $('#bookWrap'), book = $('#book');
  let mode = 'single', leaves = [], state = 0, busy = false, queued = 0, scale = 1, zoomed = false;

  function faceHTML(i) { return i == null ? '<div class="page-back"></div>' : renderPage(pages[i]); }

  function buildBook() {
    book.innerHTML = '';
    leaves = [];
    book.classList.toggle('is-spread', mode === 'spread');
    const count = mode === 'spread' ? Math.ceil(N / 2) : N;
    for (let k = 0; k < count; k++) {
      const fi = mode === 'spread' ? 2 * k : k;
      const bi = mode === 'spread' ? (2 * k + 1 < N ? 2 * k + 1 : null) : null;
      const el = document.createElement('div');
      el.className = 'leaf';
      el.innerHTML = `<div class="face front" data-page="${fi}">${faceHTML(fi)}</div><div class="face back" ${bi != null ? `data-page="${bi}"` : ''}>${faceHTML(bi)}</div>`;
      const [front, back] = el.children;
      if (pages[fi].kind === 'cover') front.classList.add('is-cover');
      if (bi != null && pages[bi].kind === 'backcover') back.classList.add('is-backcover');
      if (pages[fi].kind === 'backcover') front.classList.add('is-backcover');
      book.appendChild(el);
      leaves.push({ el, front, back });
    }
  }

  const maxState = () => (mode === 'spread' ? leaves.length : leaves.length - 1);
  const stateFor = (i) => (mode === 'spread' ? Math.ceil(i / 2) : i);
  function visiblePages() {
    if (mode === 'single') return [state];
    return [2 * state - 1, 2 * state].filter((i) => i >= 0 && i < N);
  }
  function visibleFaces() {
    if (mode === 'single') return [leaves[state].front];
    const f = [];
    if (state > 0) f.push(leaves[state - 1].back);
    if (state < leaves.length) f.push(leaves[state].front);
    return f;
  }

  function applyStack() {
    const L = leaves.length;
    leaves.forEach((lf, k) => {
      const flipped = k < state;
      lf.el.classList.toggle('flipped', flipped);
      lf.el.style.zIndex = flipped ? k + 1 : L - k;
      let near;
      if (mode === 'single') near = k >= state && k <= state + 1;
      else near = k >= state - 2 && k <= state + 1;
      lf.el.classList.toggle('far', !near);
      lf.el.classList.toggle('gone', mode === 'single' && flipped);
    });
    const vis = visibleFaces();
    leaves.forEach((lf) => { [lf.front, lf.back].forEach((f) => { const on = vis.includes(f); f.inert = !on; f.setAttribute('aria-hidden', on ? 'false' : 'true'); }); });
  }

  function flip(dir) {
    if (busy) { queued = dir; return; }
    const target = state + dir;
    if (target < 0 || target > maxState()) return;
    busy = true;
    const lf = dir > 0 ? leaves[state] : leaves[state - 1];
    // make sure the leaf and what's under it are rendered before turning
    const under = dir > 0 ? leaves[state + 1] : (mode === 'spread' ? leaves[state - 2] : null);
    [lf, under].forEach((x) => x && x.el.classList.remove('far', 'gone'));
    lf.el.style.zIndex = 999;
    hydrateAround(target);
    void lf.el.offsetWidth; // commit styles before the transition starts
    lf.el.classList.add('turning');
    lf.el.classList.toggle('flipped', dir > 0);
    state = target;
    positionBook();
    afterMove();
    setTimeout(() => {
      lf.el.classList.remove('turning');
      applyStack();
      busy = false;
      if (queued) { const q = queued; queued = 0; flip(q); }
    }, FLIP_MS + 30);
  }

  function goTo(i, animate = true) {
    i = Math.max(0, Math.min(N - 1, i | 0));
    const target = stateFor(i);
    if (target === state) return;
    if (animate && Math.abs(target - state) === 1 && !busy) { flip(target - state); return; }
    state = target;
    book.classList.add('no-anim');
    applyStack();
    positionBook();
    void book.offsetWidth;
    book.classList.remove('no-anim');
    book.classList.remove('is-jumping'); void book.offsetWidth; book.classList.add('is-jumping');
    hydrateAround(state);
    afterMove();
  }

  function next() { flip(1); }
  function prev() { flip(-1); }

  /* Fit the book to the stage */
  function fitScale(m) {
    const w = stage.clientWidth, h = stage.clientHeight;
    const padX = w < 760 ? 8 : 84, padY = w < 760 ? 10 : 22;
    const bw = m === 'spread' ? 2 * W : W;
    return Math.max(0.1, Math.min((w - 2 * padX) / bw, (h - 2 * padY) / H));
  }
  function spreadAllowed() { return stage.clientWidth >= 900 && fitScale('spread') >= 0.42; }

  function positionBook() {
    const bw = mode === 'spread' ? 2 * W : W;
    const fit = fitScale(mode);
    if (zoomed) {
      const fillH = (stage.clientHeight - 16) / H;
      scale = Math.min(Math.max(fit * 2.2, fillH), 1.6);
    } else scale = fit;
    const ww = bw * scale, wh = H * scale;
    wrap.style.width = ww + 'px';
    wrap.style.height = wh + 'px';
    wrap.style.left = Math.max(0, (scroller.clientWidth - ww) / 2) + 'px';
    wrap.style.top = Math.max(0, (scroller.clientHeight - wh) / 2) + 'px';
    let shift = 0;
    if (mode === 'spread') {
      if (state === 0) shift = -W / 2;
      else if (state === leaves.length) shift = W / 2;
    }
    book.classList.toggle('at-start', mode === 'spread' && state === 0);
    book.classList.toggle('at-end', mode === 'spread' && state === leaves.length);
    book.style.transformOrigin = '0 0';
    book.style.transform = `scale(${scale}) translateX(${zoomed ? 0 : shift}px)`;
  }

  /* ------------------------------------------------------------------
   * 4. Lazy media, galleries, video
   * ------------------------------------------------------------------ */
  function facesForPages(from, to) {
    return $$('.face[data-page]', book).filter((f) => { const i = +f.dataset.page; return i >= from && i <= to; });
  }
  function hydrateAround(st) {
    const center = mode === 'spread' ? 2 * st : st;
    facesForPages(center - 3, center + 3).forEach((f) => {
      $$('img[data-src]', f).forEach((im) => { im.src = im.dataset.src; im.removeAttribute('data-src'); im.addEventListener('load', () => im.classList.remove('ph'), { once: true }); });
      $$('.gallery:not([data-ready])', f).forEach(initGallery);
      $$('.player:not([data-ready])', f).forEach(initPlayer);
      $$('.sec__body:not([data-fit])', f).forEach((b) => {
        if (!b.clientHeight) return; // not laid out yet (hidden leaf); try again next time
        b.dataset.fit = '1';
        const over = () => b.firstElementChild.offsetHeight > b.clientHeight + 2;
        if (over()) b.classList.add('is-tight');          // slightly smaller type first
        if (over()) b.classList.add('is-long');           // still too long: one scrolling column
      });
    });
  }

  function initGallery(el) {
    el.dataset.ready = '1';
    const vp = $('.gallery__viewport', el), track = $('.gallery__track', el);
    const n = $$('.gallery__slide', el).length;
    const dots = $$('.gallery__dots i', el), count = $('.gallery__count', el);
    const [bPrev, bNext] = $$('.gallery__btn', el);
    let i = 0;
    function go(k) {
      i = Math.max(0, Math.min(n - 1, k));
      track.style.transform = `translateX(${-i * 100}%)`;
      dots.forEach((d, j) => d.classList.toggle('on', j === i));
      count.textContent = `${i + 1} / ${n}`;
      bPrev.disabled = i === 0; bNext.disabled = i === n - 1;
    }
    go(0);
    if (n < 2) { el.querySelector('.gallery__bar').style.visibility = 'hidden'; }
    [bPrev, bNext].forEach((b) => b.addEventListener('click', (e) => { e.stopPropagation(); go(i + (+b.dataset.dir)); }));
    el.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') { e.preventDefault(); e.stopPropagation(); go(i - 1); }
      if (e.key === 'ArrowRight') { e.preventDefault(); e.stopPropagation(); go(i + 1); }
    });
    // Swipe / drag: stays inside the gallery, never turns the page
    let sx = 0, sy = 0, dx = 0, id = null, horizontal = null;
    vp.addEventListener('pointerdown', (e) => {
      e.stopPropagation();
      if (e.button !== 0 || n < 2) return;
      id = e.pointerId; sx = e.clientX; sy = e.clientY; dx = 0; horizontal = null;
    });
    vp.addEventListener('pointermove', (e) => {
      if (e.pointerId !== id) return;
      const mx = e.clientX - sx, my = e.clientY - sy;
      if (horizontal === null && (Math.abs(mx) > 6 || Math.abs(my) > 6)) {
        horizontal = Math.abs(mx) > Math.abs(my);
        if (horizontal) { vp.setPointerCapture(id); track.classList.add('dragging'); vp.classList.add('dragging'); }
        else { id = null; return; }
      }
      if (!horizontal) return;
      dx = mx / scale;
      const edge = (i === 0 && dx > 0) || (i === n - 1 && dx < 0) ? 0.35 : 1; // resist at the ends
      track.style.transform = `translateX(calc(${-i * 100}% + ${dx * edge}px))`;
    });
    const end = (e) => {
      if (e.pointerId !== id) return;
      id = null;
      track.classList.remove('dragging'); vp.classList.remove('dragging');
      if (horizontal) {
        const w = vp.offsetWidth;
        go(dx < -w * 0.15 ? i + 1 : dx > w * 0.15 ? i - 1 : i);
      }
    };
    vp.addEventListener('pointerup', end);
    vp.addEventListener('pointercancel', end);
  }

  const fmt = (t) => { if (!isFinite(t)) t = 0; const m = Math.floor(t / 60), s = Math.floor(t % 60); return m + ':' + String(s).padStart(2, '0'); };
  function initPlayer(el) {
    el.dataset.ready = '1';
    const v = $('video', el), seek = $('.player__seek', el), time = $('.player__time', el);
    const src = el.dataset.src;
    el.addEventListener('pointerdown', (e) => e.stopPropagation());
    if (!src) { el.classList.add('is-missing'); return; }
    v.addEventListener('error', () => el.classList.add('is-missing'));
    v.addEventListener('loadedmetadata', () => { el.classList.remove('is-missing'); time.textContent = `0:00 / ${fmt(v.duration)}`; });
    v.preload = 'metadata';
    v.src = src;
    const toggle = () => { if (el.classList.contains('is-missing')) return; v.paused ? v.play().catch(() => {}) : v.pause(); };
    v.addEventListener('play', () => el.classList.add('is-playing', 'has-started'));
    v.addEventListener('pause', () => el.classList.remove('is-playing'));
    v.addEventListener('ended', () => el.classList.remove('is-playing'));
    v.addEventListener('timeupdate', () => {
      if (v.duration) seek.value = Math.round((v.currentTime / v.duration) * 1000);
      time.textContent = `${fmt(v.currentTime)} / ${fmt(v.duration)}`;
    });
    v.addEventListener('volumechange', () => el.classList.toggle('is-muted', v.muted));
    v.addEventListener('click', toggle);
    seek.addEventListener('input', () => { if (v.duration) v.currentTime = (seek.value / 1000) * v.duration; });
    seek.addEventListener('keydown', (e) => e.stopPropagation());
    $$('[data-act]', el).forEach((b) => b.addEventListener('click', (e) => {
      e.stopPropagation();
      const a = b.dataset.act;
      if (a === 'play') toggle();
      else if (a === 'mute') v.muted = !v.muted;
      else if (a === 'fs') {
        if (document.fullscreenElement) document.exitFullscreen();
        else if (el.requestFullscreen) el.requestFullscreen().catch(() => {});
        else if (v.webkitEnterFullscreen) v.webkitEnterFullscreen();
      }
    }));
  }

  function pauseHiddenVideos() {
    const vis = visibleFaces();
    $$('video', book).forEach((v) => { if (!v.paused && !vis.some((f) => f.contains(v))) v.pause(); });
  }

  /* ------------------------------------------------------------------
   * 5. UI: toolbar, contents, scrubber, keyboard, swipe, hash
   * ------------------------------------------------------------------ */
  const where = $('#where'), pageno = $('#pageno'), scrub = $('#scrub');
  const prevBtn = $('#prevBtn'), nextBtn = $('#nextBtn');
  const toc = $('#toc'), tocBody = $('#tocBody'), scrim = $('#scrim');
  scrub.max = N;

  function labelFor(i) {
    const p = pages[i];
    if (p.kind === 'section') return `${p.chapter.number} ${p.chapter.title} · ${p.section.title}`;
    return p.label;
  }

  function afterMove() {
    const vis = visiblePages();
    const first = vis[0], last = vis[vis.length - 1];
    pageno.textContent = (first === last ? `${first + 1}` : `${first + 1}–${last + 1}`) + ` / ${N}`;
    const sec = vis.map((i) => pages[i]).find((p) => p.kind === 'section') || pages[last];
    where.textContent = labelFor(sec.index);
    scrub.value = last + 1;
    prevBtn.disabled = state <= 0;
    nextBtn.disabled = state >= maxState();
    $$('a[data-goto]', tocBody).forEach((a) => a.setAttribute('aria-current', vis.includes(+a.dataset.goto) ? 'page' : 'false'));
    history.replaceState(null, '', '#page-' + (last + 1));
    pauseHiddenVideos();
  }

  function buildToc() {
    const link = (i, text, top) => `<a href="#page-${i + 1}" data-goto="${i}" class="${top ? 'toc__top' : ''}"><span>${esc(text)}</span><span>${i + 1}</span></a>`;
    let h = link(0, 'Front cover', true) + link(2, 'Opening', true) + link(4, 'Contents', true);
    R.chapters.forEach((ch) => {
      h += `<div class="toc__chapter"><b>${esc(ch.number)}</b>${esc(ch.title)}</div>`;
      h += link(ch._page.index, 'Chapter opener');
      ch.sections.forEach((s) => { h += link(s._page.index, s.title); });
    });
    h += link(N - 1, 'Back cover', true);
    tocBody.innerHTML = h;
  }
  function openToc(open) {
    toc.hidden = !open; scrim.hidden = !open;
    $('#tocBtn').setAttribute('aria-expanded', String(open));
    if (open) { const cur = $('a[aria-current="page"]', tocBody); (cur || $('a', tocBody)).focus(); cur && cur.scrollIntoView({ block: 'center' }); }
    else $('#tocBtn').focus();
  }

  $('#tocBtn').addEventListener('click', () => openToc(toc.hidden));
  $('#tocClose').addEventListener('click', () => openToc(false));
  scrim.addEventListener('click', () => openToc(false));
  tocBody.addEventListener('click', (e) => {
    const a = e.target.closest('a[data-goto]'); if (!a) return;
    e.preventDefault(); openToc(false); goTo(+a.dataset.goto);
  });
  book.addEventListener('click', (e) => {
    const b = e.target.closest('[data-goto]'); if (!b) return;
    e.stopPropagation(); goTo(+b.dataset.goto);
  });
  prevBtn.addEventListener('click', prev);
  nextBtn.addEventListener('click', next);
  $('#firstBtn').addEventListener('click', () => goTo(0));
  $('#lastBtn').addEventListener('click', () => goTo(N - 1));
  scrub.addEventListener('input', () => { pageno.textContent = `${scrub.value} / ${N}`; where.textContent = labelFor(scrub.value - 1); });
  scrub.addEventListener('change', () => goTo(scrub.value - 1));

  // Draft notes toggle
  const draftBtn = $('#draftBtn');
  function setDraft(on) { body.classList.toggle('show-draft', on); draftBtn.setAttribute('aria-pressed', String(on)); store.set('draft', on); }
  draftBtn.addEventListener('click', () => setDraft(!body.classList.contains('show-draft')));

  // Spread toggle
  const spreadBtn = $('#spreadBtn');
  function setMode(m, remember) {
    if (m === 'spread' && !spreadAllowed()) m = 'single';
    const keep = visiblePages().slice(-1)[0] || 0;
    if (m !== mode || !leaves.length) {
      mode = m;
      buildBook();
      state = stateFor(keep);
      book.classList.add('no-anim');
      applyStack(); positionBook(); hydrateAround(state);
      void book.offsetWidth; book.classList.remove('no-anim');
    }
    spreadBtn.setAttribute('aria-pressed', String(mode === 'spread'));
    if (remember) store.set('spread', mode === 'spread');
    afterMove();
  }
  spreadBtn.addEventListener('click', () => setMode(mode === 'spread' ? 'single' : 'spread', true));

  // Zoom (for small screens)
  const zoomBtn = $('#zoomBtn');
  zoomBtn.addEventListener('click', () => {
    zoomed = !zoomed;
    zoomBtn.setAttribute('aria-pressed', String(zoomed));
    stage.classList.toggle('is-zoomed', zoomed);
    book.classList.add('no-anim'); positionBook(); void book.offsetWidth; book.classList.remove('no-anim');
    if (!zoomed) { scroller.scrollTop = 0; scroller.scrollLeft = 0; }
  });

  // Full screen
  const fsBtn = $('#fsBtn');
  if (!document.documentElement.requestFullscreen) fsBtn.hidden = true;
  fsBtn.addEventListener('click', () => { document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen().catch(() => {}); });

  // Keyboard
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !toc.hidden) { openToc(false); return; }
    if (!toc.hidden || e.altKey || e.ctrlKey || e.metaKey) return;
    const t = e.target;
    if (t.closest && t.closest('input, textarea, select, .gallery, .player')) return;
    if (e.key === 'ArrowRight' || e.key === 'PageDown') { e.preventDefault(); next(); }
    else if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); prev(); }
    else if (e.key === 'Home') { e.preventDefault(); goTo(0); }
    else if (e.key === 'End') { e.preventDefault(); goTo(N - 1); }
  });

  // Swipe or drag across the page to turn it (galleries and video are excluded)
  let sw = null;
  stage.addEventListener('pointerdown', (e) => {
    if (zoomed || e.button !== 0) return;
    if (e.target.closest('.gallery, .player, button, input, a, .turn')) return;
    if (window.visualViewport && window.visualViewport.scale > 1.05) return;
    sw = { x: e.clientX, y: e.clientY, t: Date.now(), id: e.pointerId };
  });
  stage.addEventListener('pointerup', (e) => {
    if (!sw || e.pointerId !== sw.id) return;
    const dx = e.clientX - sw.x, dy = e.clientY - sw.y, dt = Date.now() - sw.t;
    sw = null;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.3 && dt < 900) (dx < 0 ? next : prev)();
  });
  stage.addEventListener('pointercancel', () => { sw = null; });

  // Resize
  let rz;
  window.addEventListener('resize', () => {
    clearTimeout(rz);
    rz = setTimeout(() => {
      spreadBtn.hidden = !spreadAllowed();
      if (mode === 'spread' && !spreadAllowed()) setMode('single');
      else if (mode === 'single' && store.get('spread', false) && spreadAllowed()) setMode('spread');
      book.classList.add('no-anim'); positionBook(); void book.offsetWidth; book.classList.remove('no-anim');
      updateRotateHint();
    }, 80);
  });

  // Hash links (#page-12)
  const pageFromHash = () => { const m = /page-(\d+)/.exec(location.hash); return m ? +m[1] - 1 : null; };
  window.addEventListener('hashchange', () => { const i = pageFromHash(); if (i != null) goTo(i); });

  // Rotate hint for portrait phones
  const hint = $('#rotateHint');
  function updateRotateHint() {
    const portraitPhone = matchMedia('(pointer: coarse)').matches && innerHeight > innerWidth && innerWidth < 600;
    let dismissed = false; try { dismissed = sessionStorage.getItem('bky26.hint') === '1'; } catch (e) { /* ignore */ }
    hint.hidden = !(portraitPhone && !dismissed);
  }
  $('#rotateDismiss').addEventListener('click', () => { hint.hidden = true; try { sessionStorage.setItem('bky26.hint', '1'); } catch (e) { /* ignore */ } });

  /* ------------------------------------------------------------------
   * 6. Start
   * ------------------------------------------------------------------ */
  const startAt = pageFromHash(); // read before the first page update rewrites the hash
  buildToc();
  if (R.showDraftMarks === false) { draftBtn.hidden = true; body.classList.remove('show-draft'); } // final edition: no draft notes
  else setDraft(store.get('draft', true));
  spreadBtn.hidden = !spreadAllowed();
  setMode(store.get('spread', false) ? 'spread' : 'single');
  if (startAt != null) goTo(startAt, false);
  updateRotateHint();
})();
