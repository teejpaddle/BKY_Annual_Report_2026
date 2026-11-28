/*
 * BKY Annual Report 2026: report content
 * -------------------------------------------------------------
 * This is the only file you need to edit to change text, photos,
 * videos, or statistics. See README.md for step-by-step help.
 *
 *  body        an array of paragraphs, e.g. ["First paragraph.", "Second."]
 *              (PLACEHOLDER_TEXT is the lorem ipsum from the layout draft)
 *  media       type "video": src = the clip (MP4), poster = still shown before play
 *              type "photo": src = the feature photo above the writing
 *              src null = a coloured placeholder panel is shown
 *  galleries   one or two lists of photos shown beside the writing
 *  stats       numbers shown near the writing: { value: "1,250", label: "Attendees" }
 *  count       the number shown before the section name on the chapter divider
 *  note        draft note shown as a red tag while showDraftMarks is true
 */

const PLACEHOLDER_TEXT = [
  "Lorem ipsum dolor sit amet consectetur adipiscing elit. Dolorem dolorem veniam et commodo cupidatat adipiscing non mollit veniam occaecat possimus. Et soluta culpa quo nulla dolor deserunt vero est eos labore. Veniam in tempore animi placeat exercitation aut quidem. Dolor pariatur accusamus do occaecat dolorem minus deserunt in id. Laboris placeat imperdiet vel possimus sint cumque voluptas. Sunt eos sit possimus praesentium autem facilis harum dolore dolor ut eum consectetur. Et laboris eos omnis imperdiet ut soluta. Qui similique esse quidem minim in duis culpa aut eu nam occaecat accusamus. Ea sunt imperdiet fugiat proident ipsum do eos ex eligendi id ut. Ducimus minus dolore sint fugiat libero et ad eligendi aliqua eligendi libero id. Fugiat tempor ullamco omnis eos minus.",
  "Lorem ipsum dolor sit amet consectetur adipiscing elit. Dolorem dolorem veniam et commodo cupidatat adipiscing non mollit veniam occaecat possimus. Et soluta culpa quo nulla dolor deserunt vero est eos labore. Veniam in tempore animi placeat exercitation aut quidem. Dolor pariatur accusamus do occaecat dolorem minus deserunt in id. Laboris placeat imperdiet vel possimus sint cumque voluptas. Sunt eos sit possimus praesentium autem facilis harum dolore dolor ut eum consec."
];

window.REPORT = {
  "title": "BKY Annual Report",
  "edition": "2026 Edition",
  "showDraftMarks": true,
  "cover": {
    "image": "media/cover/photo.jpg",
    "alt": "BKY Annual Report, 2026 Edition. Illustrated cover: a figure in saffron robes walking along a beach with a small companion."
  },
  "opening": {
    "photo": "media/msm-portrait/photo.jpg",
    "alt": "Mahant Swami Maharaj",
    "quote": [
      "What you",
      "stand for.",
      "Akshar ane",
      "Purushottam."
    ]
  },
  "contents": {
    "photo": "media/contents/photo.jpg",
    "alt": "Asmita Din session in an auditorium"
  },
  "chapters": [
    {
      "number": "01",
      "title": "Regular Activities",
      "photo": "media/divider-01/photo.jpg",
      "band": "media/contents/band-01.jpg",
      "sections": [
        {
          "id": "bal-balika-sabha",
          "title": "Bal-Balika Sabha",
          "count": "XX",
          "media": {
            "type": "video",
            "src": "media/bal-balika-sabha/clip.mp4",
            "poster": "media/bal-balika-sabha/poster.jpg"
          },
          "body": PLACEHOLDER_TEXT,
          "galleries": [
            [
              "media/bal-balika-sabha/gallery1-01.jpg",
              "media/bal-balika-sabha/gallery1-02.jpg",
              "media/bal-balika-sabha/gallery1-03.jpg"
            ]
          ],
          "stats": [
            {
              "value": "XX",
              "label": "Weekly sabhas"
            },
            {
              "value": "XX",
              "label": "Bal-balikas attending"
            },
            {
              "value": "XX",
              "label": "Centers"
            }
          ]
        },
        {
          "id": "kishore-kishori-sabha",
          "title": "Kishore-Kishori Sabha",
          "count": "XX",
          "media": {
            "type": "video",
            "src": "media/kishore-kishori-sabha/clip.mp4",
            "poster": "media/kishore-kishori-sabha/poster.jpg"
          },
          "body": PLACEHOLDER_TEXT,
          "galleries": [
            [
              "media/kishore-kishori-sabha/gallery1-01.jpg",
              "media/kishore-kishori-sabha/gallery1-02.jpg",
              "media/kishore-kishori-sabha/gallery1-03.jpg",
              "media/kishore-kishori-sabha/gallery1-04.jpg",
              "media/kishore-kishori-sabha/gallery1-05.jpg"
            ],
            [
              "media/kishore-kishori-sabha/gallery2-01.jpg",
              "media/kishore-kishori-sabha/gallery2-02.jpg",
              "media/kishore-kishori-sabha/gallery2-03.jpg",
              "media/kishore-kishori-sabha/gallery2-04.jpg",
              "media/kishore-kishori-sabha/gallery2-05.jpg",
              "media/kishore-kishori-sabha/gallery2-06.jpg"
            ]
          ],
          "stats": [
            {
              "value": "XX",
              "label": "Weekly sabhas"
            },
            {
              "value": "XX",
              "label": "Kishore-kishoris attending"
            },
            {
              "value": "XX",
              "label": "Centers"
            }
          ]
        },
        {
          "id": "yuvak-yuvati-sabha",
          "title": "Yuvak-Yuvati Sabha",
          "count": "XX",
          "media": {
            "type": "video",
            "src": "media/yuvak-yuvati-sabha/clip.mp4",
            "poster": "media/yuvak-yuvati-sabha/poster.jpg"
          },
          "body": PLACEHOLDER_TEXT,
          "galleries": [
            [
              "media/yuvak-yuvati-sabha/gallery1-01.jpg",
              "media/yuvak-yuvati-sabha/gallery1-02.jpg",
              "media/yuvak-yuvati-sabha/gallery1-03.jpg"
            ]
          ],
          "stats": [
            {
              "value": "XX",
              "label": "Weekly sabhas"
            },
            {
              "value": "XX",
              "label": "Yuvak-yuvatis attending"
            },
            {
              "value": "XX",
              "label": "Centers"
            }
          ]
        },
        {
          "id": "gujarati-class",
          "title": "Gujarati Class",
          "count": "XX",
          "media": {
            "type": "video",
            "src": "media/gujarati-class/clip.mp4",
            "poster": "media/gujarati-class/poster.jpg"
          },
          "body": PLACEHOLDER_TEXT,
          "galleries": [
            [
              "media/gujarati-class/gallery1-01.jpg",
              "media/gujarati-class/gallery1-02.jpg"
            ]
          ]
        },
        {
          "id": "satsang-exams",
          "title": "Satsang Exams",
          "count": "XX",
          "media": {
            "type": "photo",
            "src": "media/satsang-exams/feature.jpg"
          },
          "body": PLACEHOLDER_TEXT,
          "galleries": [
            [
              "media/satsang-exams/gallery1-01.jpg",
              "media/satsang-exams/gallery1-02.jpg"
            ]
          ]
        },
        {
          "id": "bal-balika-sampark",
          "title": "Bal-Balika Sampark",
          "count": "XX",
          "media": {
            "type": "photo",
            "src": "media/bal-balika-sampark/feature.jpg"
          },
          "body": PLACEHOLDER_TEXT
        },
        {
          "id": "kishore-kishori-sampark",
          "title": "Kishore-Kishori Sampark",
          "count": "XX",
          "media": {
            "type": "photo",
            "src": "media/kishore-kishori-sampark/feature.jpg"
          },
          "body": PLACEHOLDER_TEXT
        },
        {
          "id": "yuvak-yuvati-sampark",
          "title": "Yuvak-Yuvati Sampark",
          "count": "XX",
          "media": {
            "type": "photo",
            "src": "media/yuvak-yuvati-sampark/feature.jpg"
          },
          "body": PLACEHOLDER_TEXT
        },
        {
          "id": "local-karyakar-meetings",
          "title": "Local Karyakar Meetings",
          "count": "XX",
          "media": {
            "type": "photo",
            "src": "media/local-karyakar-meetings/feature.jpg"
          },
          "body": PLACEHOLDER_TEXT,
          "note": "Stand-in: a Regional Karyakar Convention (RKC) photo until meeting photos arrive."
        },
        {
          "id": "leadership-summit",
          "title": "Leadership Summit",
          "count": "XX",
          "media": {
            "type": "photo",
            "src": "media/leadership-summit/feature.jpg"
          },
          "body": PLACEHOLDER_TEXT,
          "note": "Stand-in: a Regional Karyakar Convention (RKC) photo. This section is listed on the divider but had no page in the layout."
        },
        {
          "id": "campus-care-packages",
          "title": "Campus Care Packages",
          "count": "XX",
          "media": {
            "type": "photo",
            "src": "media/campus-care-packages/feature.jpg"
          },
          "body": PLACEHOLDER_TEXT,
          "galleries": [
            [
              "media/campus-care-packages/gallery1-01.jpg",
              "media/campus-care-packages/gallery1-02.jpg",
              "media/campus-care-packages/gallery1-03.jpg",
              "media/campus-care-packages/gallery1-04.jpg",
              "media/campus-care-packages/gallery1-05.jpg",
              "media/campus-care-packages/gallery1-06.jpg"
            ],
            [
              "media/campus-care-packages/gallery2-01.jpg",
              "media/campus-care-packages/gallery2-02.jpg",
              "media/campus-care-packages/gallery2-03.jpg",
              "media/campus-care-packages/gallery2-04.jpg",
              "media/campus-care-packages/gallery2-05.jpg",
              "media/campus-care-packages/gallery2-06.jpg"
            ]
          ]
        },
        {
          "id": "campus-hangouts",
          "title": "Campus Hangouts",
          "count": "XX",
          "media": {
            "type": "photo",
            "src": "media/campus-hangouts/feature.jpg"
          },
          "body": PLACEHOLDER_TEXT,
          "galleries": [
            [
              "media/campus-hangouts/gallery1-01.jpg",
              "media/campus-hangouts/gallery1-02.jpg",
              "media/campus-hangouts/gallery1-03.jpg",
              "media/campus-hangouts/gallery1-04.jpg",
              "media/campus-hangouts/gallery1-05.jpg"
            ],
            [
              "media/campus-hangouts/gallery2-01.jpg",
              "media/campus-hangouts/gallery2-02.jpg",
              "media/campus-hangouts/gallery2-03.jpg",
              "media/campus-hangouts/gallery2-04.jpg",
              "media/campus-hangouts/gallery2-05.jpg"
            ]
          ],
          "stats": [
            {
              "value": "XX",
              "label": "Hangouts held"
            },
            {
              "value": "XX",
              "label": "Campuses"
            },
            {
              "value": "XX",
              "label": "Students reached"
            }
          ]
        }
      ]
    },
    {
      "number": "02",
      "title": "Events",
      "photo": "media/divider-02/photo.jpg",
      "band": "media/contents/band-02.jpg",
      "sections": [
        {
          "id": "kids-diwali",
          "title": "Kids’ Diwali Celebration",
          "count": "XX",
          "media": {
            "type": "video",
            "src": "media/kids-diwali/clip.mp4",
            "poster": "media/kids-diwali/poster.jpg"
          },
          "body": PLACEHOLDER_TEXT,
          "galleries": [
            [
              "media/kids-diwali/gallery1-01.jpg",
              "media/kids-diwali/gallery1-02.jpg",
              "media/kids-diwali/gallery1-03.jpg",
              "media/kids-diwali/gallery1-04.jpg",
              "media/kids-diwali/gallery1-05.jpg",
              "media/kids-diwali/gallery1-06.jpg",
              "media/kids-diwali/gallery1-07.jpg"
            ]
          ]
        },
        {
          "id": "campus-diwali",
          "title": "Campus Diwali Celebration",
          "count": "XX",
          "media": {
            "type": "video",
            "src": "media/campus-diwali/clip.mp4",
            "poster": "media/campus-diwali/poster.jpg"
          },
          "body": PLACEHOLDER_TEXT,
          "galleries": [
            [
              "media/campus-diwali/gallery1-01.jpg",
              "media/campus-diwali/gallery1-02.jpg",
              "media/campus-diwali/gallery1-03.jpg",
              "media/campus-diwali/gallery1-04.jpg",
              "media/campus-diwali/gallery1-05.jpg"
            ]
          ],
          "stats": [
            {
              "value": "XX",
              "label": "Campuses"
            },
            {
              "value": "XX",
              "label": "Guests welcomed"
            },
            {
              "value": "XX",
              "label": "Volunteers"
            }
          ]
        },
        {
          "id": "rsc",
          "title": "Regional Summer Camp (RSC)",
          "count": "XX",
          "media": {
            "type": "video",
            "src": "media/rsc/clip.mp4",
            "poster": "media/rsc/poster.jpg"
          },
          "body": PLACEHOLDER_TEXT,
          "galleries": [
            [
              "media/rsc/gallery1-01.jpg",
              "media/rsc/gallery1-02.jpg",
              "media/rsc/gallery1-03.jpg",
              "media/rsc/gallery1-04.jpg",
              "media/rsc/gallery1-05.jpg",
              "media/rsc/gallery1-06.jpg",
              "media/rsc/gallery1-07.jpg",
              "media/rsc/gallery1-08.jpg"
            ],
            [
              "media/rsc/gallery2-01.jpg",
              "media/rsc/gallery2-02.jpg",
              "media/rsc/gallery2-03.jpg",
              "media/rsc/gallery2-04.jpg",
              "media/rsc/gallery2-05.jpg",
              "media/rsc/gallery2-06.jpg",
              "media/rsc/gallery2-07.jpg"
            ]
          ]
        },
        {
          "id": "bal-balika-asmita-din",
          "title": "Bal-Balika Asmita Din",
          "count": "XX",
          "media": {
            "type": "video",
            "src": "media/bal-balika-asmita-din/clip.mp4",
            "poster": "media/bal-balika-asmita-din/poster.jpg"
          },
          "body": PLACEHOLDER_TEXT,
          "galleries": [
            [
              "media/bal-balika-asmita-din/gallery1-01.jpg",
              "media/bal-balika-asmita-din/gallery1-02.jpg",
              "media/bal-balika-asmita-din/gallery1-03.jpg",
              "media/bal-balika-asmita-din/gallery1-04.jpg",
              "media/bal-balika-asmita-din/gallery1-05.jpg",
              "media/bal-balika-asmita-din/gallery1-06.jpg"
            ]
          ]
        },
        {
          "id": "kk-yy-asmita-din",
          "title": "Kishore-Kishori/Yuvak-Yuvati Asmita Din",
          "count": "XX",
          "media": {
            "type": "video",
            "src": "media/kk-yy-asmita-din/clip.mp4",
            "poster": "media/kk-yy-asmita-din/poster.jpg"
          },
          "body": PLACEHOLDER_TEXT,
          "galleries": [
            [
              "media/kk-yy-asmita-din/gallery1-01.jpg",
              "media/kk-yy-asmita-din/gallery1-02.jpg",
              "media/kk-yy-asmita-din/gallery1-03.jpg",
              "media/kk-yy-asmita-din/gallery1-04.jpg"
            ],
            [
              "media/kk-yy-asmita-din/gallery2-01.jpg",
              "media/kk-yy-asmita-din/gallery2-02.jpg",
              "media/kk-yy-asmita-din/gallery2-03.jpg",
              "media/kk-yy-asmita-din/gallery2-04.jpg",
              "media/kk-yy-asmita-din/gallery2-05.jpg"
            ]
          ]
        },
        {
          "id": "yogi-cup",
          "title": "Yogi Cup",
          "count": "XX",
          "media": {
            "type": "video",
            "src": "media/yogi-cup/clip.mp4",
            "poster": "media/yogi-cup/poster.jpg"
          },
          "body": PLACEHOLDER_TEXT,
          "galleries": [
            [
              "media/yogi-cup/gallery1-01.jpg",
              "media/yogi-cup/gallery1-02.jpg"
            ]
          ]
        },
        {
          "id": "amrut-cup",
          "title": "Amrut Cup",
          "count": "XX",
          "media": {
            "type": "photo",
            "src": "media/amrut-cup/feature.jpg"
          },
          "body": PLACEHOLDER_TEXT,
          "note": "Stand-in: a Yogi Cup photo until Amrut Cup photos arrive."
        },
        {
          "id": "creative-academy",
          "title": "Creative Academy",
          "count": "XX",
          "media": {
            "type": "photo",
            "src": "media/creative-academy/feature.jpg"
          },
          "body": PLACEHOLDER_TEXT
        },
        {
          "id": "his-vision-our-mission",
          "title": "His Vision, Our Mission",
          "count": "XX",
          "media": {
            "type": "photo",
            "src": "media/his-vision-our-mission/feature.jpg"
          },
          "body": PLACEHOLDER_TEXT,
          "note": "Photo taken from the layout PDF (not in the Assets folder)."
        },
        {
          "id": "mission-raajipo",
          "title": "Mission Raajipo",
          "count": "XX",
          "media": {
            "type": "photo",
            "src": null
          },
          "body": PLACEHOLDER_TEXT,
          "note": "No photos supplied yet."
        },
        {
          "id": "samaiyo-participation",
          "title": "Samaiyo Participation",
          "count": "XX",
          "media": {
            "type": "photo",
            "src": "media/samaiyo-participation/feature.jpg"
          },
          "body": PLACEHOLDER_TEXT,
          "galleries": [
            [
              "media/samaiyo-participation/gallery1-01.jpg",
              "media/samaiyo-participation/gallery1-02.jpg"
            ]
          ]
        }
      ]
    },
    {
      "number": "03",
      "title": "Karyakar Initiatives",
      "photo": "media/divider-03/photo.jpg",
      "band": "media/contents/band-03.jpg",
      "sections": [
        {
          "id": "bal-kishore-sevak-training",
          "title": "Bal & Kishore Sevak Training",
          "count": "XX",
          "media": {
            "type": "video",
            "src": "media/bal-kishore-sevak-training/clip.mp4",
            "poster": "media/bal-kishore-sevak-training/poster.jpg"
          },
          "body": PLACEHOLDER_TEXT,
          "galleries": [
            [
              "media/bal-kishore-sevak-training/gallery1-01.jpg",
              "media/bal-kishore-sevak-training/gallery1-02.jpg",
              "media/bal-kishore-sevak-training/gallery1-03.jpg",
              "media/bal-kishore-sevak-training/gallery1-04.jpg",
              "media/bal-kishore-sevak-training/gallery1-05.jpg",
              "media/bal-kishore-sevak-training/gallery1-06.jpg",
              "media/bal-kishore-sevak-training/gallery1-07.jpg",
              "media/bal-kishore-sevak-training/gallery1-08.jpg",
              "media/bal-kishore-sevak-training/gallery1-09.jpg"
            ]
          ]
        },
        {
          "id": "karyakar-goshthis",
          "title": "Karyakar Goshthis",
          "count": "XX",
          "media": {
            "type": "photo",
            "src": "media/karyakar-goshthis/feature.jpg"
          },
          "body": PLACEHOLDER_TEXT,
          "galleries": [
            [
              "media/karyakar-goshthis/gallery1-01.jpg",
              "media/karyakar-goshthis/gallery1-02.jpg",
              "media/karyakar-goshthis/gallery1-03.jpg",
              "media/karyakar-goshthis/gallery1-04.jpg",
              "media/karyakar-goshthis/gallery1-05.jpg"
            ]
          ]
        },
        {
          "id": "moments-with-mahant-swami",
          "title": "Moments with Mahant Swami",
          "count": "XX",
          "media": {
            "type": "photo",
            "src": "media/moments-with-mahant-swami/feature.jpg"
          },
          "body": PLACEHOLDER_TEXT,
          "note": "Stand-in: a portrait from the “Page 1 - MSM” folder."
        },
        {
          "id": "nilkanth-newsletter",
          "title": "Nilkanth Newsletter",
          "count": "XX",
          "media": {
            "type": "photo",
            "src": null
          },
          "body": PLACEHOLDER_TEXT,
          "note": "No photos supplied yet."
        },
        {
          "id": "akshardham-academy",
          "title": "Akshardham Academy",
          "count": "XX",
          "media": {
            "type": "video",
            "src": "media/akshardham-academy/clip.mp4",
            "poster": null
          },
          "body": PLACEHOLDER_TEXT,
          "stats": [
            {
              "value": "XX",
              "label": "Students"
            },
            {
              "value": "XX",
              "label": "Classes held"
            },
            {
              "value": "XX",
              "label": "Teachers"
            }
          ],
          "note": "Photos and video pending (Ankurbhai compiling)."
        },
        {
          "id": "nc27-planning",
          "title": "NC27 Planning",
          "count": "XX",
          "media": {
            "type": "video",
            "src": "media/nc27-planning/clip.mp4",
            "poster": "media/nc27-planning/poster.jpg"
          },
          "body": PLACEHOLDER_TEXT,
          "galleries": [
            [
              "media/nc27-planning/gallery1-01.jpg",
              "media/nc27-planning/gallery1-02.jpg",
              "media/nc27-planning/gallery1-03.jpg",
              "media/nc27-planning/gallery1-04.jpg",
              "media/nc27-planning/gallery1-05.jpg",
              "media/nc27-planning/gallery1-06.jpg",
              "media/nc27-planning/gallery1-07.jpg",
              "media/nc27-planning/gallery1-08.jpg"
            ]
          ]
        }
      ]
    },
    {
      "number": "04",
      "title": "Parent Initiatives",
      "photo": "media/divider-04/photo.jpg",
      "note": "Stand-in: mandir exterior photo from the RKC folder until a Parent Initiatives photo arrives.",
      "band": null,
      "sections": [
        {
          "id": "parent-awareness-session",
          "title": "Parent Awareness Session",
          "count": "XX",
          "media": {
            "type": "photo",
            "src": null
          },
          "body": PLACEHOLDER_TEXT,
          "note": "No photos supplied yet."
        }
      ]
    }
  ],
  "backCover": {
    "image": "media/back-cover/photo.jpg"
  }
};
