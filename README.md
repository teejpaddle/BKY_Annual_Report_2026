# BKY Annual Report 2026: interactive digital edition

This is a page-turning digital edition of the BKY Annual Report 2026, built from the layout draft (`BKY Annual Report 2026_Layout_V1.pdf`).

- 40 pages at 11 × 8.5 in landscape. Pages always keep that shape and scale to fit the screen.
- Pages show one at a time by default. On wide screens, the **Spreads** button switches to two-page spreads (cover + 19 spreads + back cover).
- Turn pages with the arrow buttons, keyboard arrows, swiping, the slider, or the **Contents** drawer. Every page has a link (for example `…/#page-22`).
- Each section has either a video with visible controls or a feature photo above the writing. Up to two swipeable galleries sit beside the text. Swiping a gallery never turns the page.
- Works on desktop, tablet, and phone. On phones, **Zoom** enlarges the page so you can read it.
- No build step and no libraries. It's plain HTML, CSS, and JavaScript, so it runs on GitHub Pages as-is.

See **[STAND-INS.md](STAND-INS.md)** for every placeholder, stand-in photo, and missing asset in the current draft.

## Preview on your computer

Run this from the project folder:

```bash
python3 -m http.server 8026
```

Then open <http://localhost:8026>. (Opening `index.html` by double-clicking also mostly works, but some browsers block video there.)

## Editing content: `content/report.js`

All text, photos, videos, and numbers are in **one file**: `content/report.js`. Each section looks like this:

```js
{
  "id": "rsc",
  "title": "Regional Summer Camp (RSC)",
  "count": "XX",                                  // number before the name on the chapter divider
  "media": {
    "type": "video",                              // "video" or "photo"
    "src": "media/rsc/clip.mp4",                  // the video (or the feature photo)
    "poster": "media/rsc/poster.jpg"              // still shown before the video plays
  },
  "body": [
    "First paragraph of the real writing.",
    "Second paragraph."
  ],
  "galleries": [
    ["media/rsc/gallery1-01.jpg", "media/rsc/gallery1-02.jpg"],   // gallery 1
    ["media/rsc/gallery2-01.jpg"]                                 // gallery 2 (optional)
  ],
  "stats": [ { "value": "1,250", "label": "Campers" } ],
  "note": "Shown as a red draft tag; delete the line when resolved."
}
```

- **Writing:** replace `PLACEHOLDER_TEXT` with a list of paragraphs in quotes, as shown above. Use `\"` for a quote mark inside the text, or use curly quotes (“ ”).
- **Statistics:** change `"XX"` to the real value. Use up to 3 stat tiles per section. To add tiles to another section, add a `"stats"` list to it.
- **No gallery:** delete the `"galleries"` line. The writing then spans the full page width.
- **Final version:** set `"showDraftMarks": false` near the top of the file. This hides every red tag and the **Draft notes** button.

## Adding or replacing media

### Videos (20–30 seconds)
1. Export an **MP4 (H.264)** at 1280×720 or 1920×1080. Try to keep each clip under about 20 MB.
2. Name it `clip.mp4` and put it in that section's folder, e.g. `media/rsc/clip.mp4`.

That's it. The player picks up the clip automatically and the "coming soon" tag goes away. You can also replace `poster.jpg` with a still from the clip.

### Photos
Use the helper script. It resizes photos, converts HEIC, and prints the lines to paste into `content/report.js`:

```bash
tools/prepare-photos.sh mission-raajipo feature ~/Desktop/raajipo.jpg
```

```bash
tools/prepare-photos.sh rsc gallery2 ~/Desktop/RSC-picks/*.jpg
```

To **replace** a photo, save the new one with the same file name (e.g. `media/amrut-cup/feature.jpg`). Nothing else needs to change.

> Phone photos can contain location data. The photos already in `media/` have had it removed. For new phone photos, turn off location when exporting (Photos → Export → uncheck *Location Information*) before using the script.

### Folder layout
```
media/<section-id>/
  clip.mp4            video (video sections)
  poster.jpg          still before the video plays (video sections)
  feature.jpg         photo above the writing (photo sections)
  gallery1-01.jpg …   first gallery
  gallery2-01.jpg …   second gallery
media/cover/, media/back-cover/, media/contents/, media/divider-0N/, media/msm-portrait/
```

## Publishing on GitHub Pages

1. Push this folder to `main` in `teejpaddle/BKY_Annual_Report_2026`.
2. On GitHub, open **Settings → Pages**, choose **Deploy from a branch**, then select `main` / `(root)`.
3. The site appears at `https://teejpaddle.github.io/BKY_Annual_Report_2026/` after a minute or two.

## Fonts: please read

- **Outfit** is under the SIL Open Font License and is fine to publish. (`assets/fonts/Outfit-OFL.txt`)
- **Greater Theory** came with a *"personal use only"* license. Publishing it on a public website may need the commercial license from the font's maker (brandsemut.com). If you remove `assets/fonts/GreaterTheory.woff2`, the site falls back to a heavy system font.

## Files
```
index.html            page shell and toolbar
css/styles.css        report design (palette, type, page layouts)
js/app.js             page turning, galleries, video player, navigation
content/report.js     ← all editable content
media/                web-sized photos (originals stay in the Assets folder)
assets/fonts/         Greater Theory + Outfit (WOFF2)
tools/prepare-photos.sh
```
