// Waifu2x-Extension-GUI Review. Slug: waifu2x-extension-gui-review
// Sources (all read 2026-12-25, no hands-on testing): github.com/AaronFeng753/Waifu2x-Extension-GUI (README, LICENSE, Change_log.md, releases v3.144.01 and v3.144.16-beta, issues).
// The project has no website of its own (GitHub homepage field points to Patreon, which is linked only and not read).
// Fact file: docs/name-search-facts/waifu2x-extension-gui.md
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "originalSource": "https://github.com/AaronFeng753/Waifu2x-Extension-GUI",
    "nugget": {
      "angle": "free for personal use only",
      "fact": "The licence file says the program is free for personal use only; commercial use needs the Premium version sold on Patreon.",
      "sourceUrl": "https://github.com/AaronFeng753/Waifu2x-Extension-GUI/blob/master/LICENSE",
      "readDate": "2026-12-25"
    },
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Image & Video Generation",
    "title": "Waifu2x-Extension-GUI Review: Free for Personal Use Only",
    "seoTitle": "Waifu2x-Extension-GUI Review: Free for Personal Use Only",
    "intro": "[Waifu2x-Extension-GUI](https://github.com/AaronFeng753/Waifu2x-Extension-GUI) is a Windows program that enlarges images, GIFs and video and adds frames to video. The latest stable release we read is 3.144.01 of 2 December 2026; a beta, 3.144.16, followed on 13 December 2026. This review rests on the project’s GitHub page, release notes, change log, licence file and privacy statement, read on 25 December 2026. PromptQuorum has not installed or tested the software, and the project has no website of its own beyond GitHub.",
    "metaDescription": "Waifu2x-Extension-GUI review: a Windows video and image upscaler with local engines, free only for personal use. Commercial use needs the Premium version.",
    "twitterDescription": "Waifu2x-Extension-GUI review: licence limit, Windows-only build, beta releases and what the app sends.",
    "audience": "People with a Windows PC who want to upscale photos, anime or video on their own graphics card.",
    "readTime": "6 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "waifu2x extension gui review",
    "targetKeywords": [
      "waifu2x extension gui review",
      "waifu2x extension gui",
      "waifu2x extension gui download",
      "waifu2x extension gui license",
      "waifu2x extension gui commercial use",
      "waifu2x extension gui mac",
      "video upscaler windows free"
    ],
    "current_models_mentioned": [
      "Waifu2x",
      "Real-ESRGAN",
      "Real-CUGAN",
      "RIFE",
      "HAT"
    ],
    "current_hardware_mentioned": [
      "Intel",
      "AMD",
      "Nvidia"
    ],
    "leadAnswerBlock": "**[Waifu2x-Extension-GUI](https://github.com/AaronFeng753/Waifu2x-Extension-GUI) enlarges images, GIFs and video and interpolates video frames on your own Windows PC.** **According to its licence file it is [free for personal use only](https://github.com/AaronFeng753/Waifu2x-Extension-GUI/blob/master/LICENSE); commercial use needs the Premium version.**",
    "quickAnswerTop": {
      "en": {
        "question": "Is Waifu2x-Extension-GUI free?",
        "answer": "Yes for personal use. The licence file says commercial use needs the Premium version, sold on Patreon.",
        "bullets": [
          "Version 3.144.01 (stable), 2 December 2026.",
          "Windows x64 build only.",
          "Needs an Intel, AMD or Nvidia graphics card.",
          "Newest release is a beta."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "Quick Answer",
        "anchor": "quick-answer"
      },
      {
        "label": "Before You Install Waifu2x-Extension-GUI",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is Waifu2x-Extension-GUI?",
        "anchor": "what-is-waifu2x-extension-gui"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "Local AI and Features",
        "anchor": "key-features"
      },
      {
        "label": "Data Flow and Security",
        "anchor": "privacy"
      },
      {
        "label": "Competitors and Alternatives",
        "anchor": "vs-alternatives"
      },
      {
        "label": "Frequently Asked Questions",
        "anchor": "faq"
      },
      {
        "label": "Verdict",
        "anchor": "verdict"
      },
      {
        "label": "Sources",
        "anchor": "sources"
      },
      {
        "label": "Related Reading",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "tldr",
        "title": "TL;DR",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Waifu2x-Extension-GUI is a Windows program that upscales images, GIFs and video and interpolates video frames with several built-in engines."
          },
          {
            "type": "plain-terms",
            "text": "You drop in a photo, an anime clip or a video, pick an engine and a scale, and the program makes a larger version on your own graphics card."
          }
        ],
        "items": [
          "Latest stable release 3.144.01 on 2 December 2026; beta 3.144.16 on 13 December 2026.",
          "Engines include Waifu2x, Real-ESRGAN, Real-CUGAN, RIFE and, new in 3.144.01, HAT.",
          "Free for personal use only; commercial use needs the Premium version.",
          "Windows x64 package; we found no macOS or Linux build."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Based on published material only. PromptQuorum has not run the program, so speed, quality and stability are not assessed."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install Waifu2x-Extension-GUI",
        "content": "**Check the licence, the Windows-only package and the beta label before you download about 1.5 GB.**",
        "items": [
          "**Licence:** the licence file says the program is free for personal use only and sends commercial users to the Premium version on Patreon. We did not read the Patreon page, so the Premium price and terms are not covered here. GitHub’s API lists no standard licence for the repository.",
          "**Platform and size:** the README offers a portable package for Windows x64 PCs with Intel, AMD or Nvidia graphics; the release asset is a 7z archive of about 1.5 GB. We found no macOS or Linux build.",
          "**Beta first:** the newest release, 3.144.16, is marked beta; the stable release is 3.144.01.",
          "**Antivirus warnings:** the maker’s release notes (in Chinese) say that as an independent project it may be flagged falsely by some antivirus programs. Download only from the project’s release page.",
          "**Maintenance:** GitHub lists 94 open issues; the six newest we read were feature suggestions."
        ]
      },
      "overview": {
        "id": "what-is-waifu2x-extension-gui",
        "title": "What Is Waifu2x-Extension-GUI?",
        "content": [
          "**It is a graphical front end that bundles several upscaling and frame-interpolation engines for images, GIFs and video.** The README says it handles still images, animated GIF, APNG and WebP, and video, and offers presets that set the options in one click.",
          "The README says it can interpolate video frames after enlarging, supports multiple GPUs for all built-in engines, and offers an interface in English, Simplified and Traditional Chinese, Japanese and Spanish; the change log adds a Korean language pack in 3.144.01."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**Download the portable package from the GitHub release page, unpack it and start the program.**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "Official page",
            "How to get it": "[GitHub project page](https://github.com/AaronFeng753/Waifu2x-Extension-GUI) (the project has no separate website)"
          },
          {
            "Option": "Download",
            "How to get it": "[Latest release](https://github.com/AaronFeng753/Waifu2x-Extension-GUI/releases/latest): Windows x64 7z archive, about 1.5 GB"
          },
          {
            "Option": "Beta builds",
            "How to get it": "[Release list](https://github.com/AaronFeng753/Waifu2x-Extension-GUI/releases): 3.144.16 is marked beta"
          },
          {
            "Option": "Premium version (commercial use)",
            "How to get it": "[Patreon](https://patreon.com/aaronfeng), linked from the README; not read for this review"
          },
          {
            "Option": "Change log",
            "How to get it": "[Change_log.md](https://github.com/AaronFeng753/Waifu2x-Extension-GUI/blob/master/Change_log.md)"
          }
        ],
        "note": "No installer step is described: the README says to unzip and start. We did not run it, so we cannot say how long first setup takes."
      },
      "features": {
        "id": "key-features",
        "title": "Local AI and Features",
        "content": [
          "**These are the project’s own descriptions and were not tested.**"
        ],
        "items": [
          "**Engines.** The README lists Waifu2x, SRMD, RealSR, Real-ESRGAN, Real-CUGAN, Anime4K, ACNet, RTX Video Super Resolution and, since 2 December 2026, HAT, which works with pictures only.",
          "**Frame interpolation.** RIFE, CAIN, DAIN and IFRNet are listed for adding frames to video.",
          "**Speed.** The change log says Turbo Video streams frames through the pipeline and is 2.2 times faster for Real-ESRGAN video upscaling, a maker claim we did not check.",
          "**Hardware.** The README says it supports AMD, Nvidia and Intel GPUs and was tested on an AMD RX 550, GeForce RTX 3060 and 4060 and an Intel UHD 620.",
          "**Content types.** The README calls out 2D anime and everyday photos and video as supported."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Security",
        "content": [
          "**The README’s privacy statement says the program uploads nothing and has no server.** It connects to the internet only to check for updates and to refresh the donation QR code, downloading two .ini and two .jpg files from GitHub and Gitee; a setting called Ban Gitee turns off the Gitee downloads."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum has not inspected network traffic or the downloaded files. Check that you have the right to process any footage you upscale. This is not legal advice."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Competitors and Alternatives",
        "itemHeadings": true,
        "columns": [
          "App",
          "Platforms",
          "Price / license",
          "Key difference"
        ],
        "rows": [
          {
            "App": "[Upscayl](/power-local-llm/upscayl-review)",
            "Platforms": "Windows, macOS, Linux",
            "Price / license": "Free / AGPL-3.0",
            "Key difference": "Open-source image upscaler built on Real-ESRGAN"
          },
          {
            "App": "[Real-ESRGAN](/power-local-llm/real-esrgan-ai-image-upscaler-review)",
            "Platforms": "Windows, Linux, macOS",
            "Price / license": "Free / BSD-3-Clause",
            "Key difference": "The model family that this program also offers as an engine"
          },
          {
            "App": "[Topaz Video](/power-local-llm/topaz-video-review)",
            "Platforms": "Windows, macOS",
            "Price / license": "Paid subscription / closed source",
            "Key difference": "Commercial video upscaler"
          }
        ],
        "note": "Short descriptions from our own reviews; none of these was tested side by side."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Can I use it for paid work?",
            "a": "Not under the free licence. The licence file says free use is for personal use only and points commercial users to the Premium version."
          },
          {
            "q": "Does it need an internet connection?",
            "a": "The privacy statement says it connects only for update checks and the donation QR code."
          },
          {
            "q": "Is there a Mac or Linux version?",
            "a": "The README offers a Windows x64 package; we found no macOS or Linux build."
          },
          {
            "q": "Does it work with anime?",
            "a": "The README lists 2D anime among the supported image styles, and Waifu2x and Anime4K among its engines."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Waifu2x-Extension-GUI fits Windows users who want one program for upscaling and frame interpolation for personal projects and are fine with a 1.5 GB download and a custom licence. If you need macOS or Linux, or want to use it commercially, check the Premium terms or look at the alternatives first."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[README](https://github.com/AaronFeng753/Waifu2x-Extension-GUI#readme) — features, platform, privacy statement, read 25 December 2026",
          "[Licence file](https://github.com/AaronFeng753/Waifu2x-Extension-GUI/blob/master/LICENSE) — personal use only, read 25 December 2026",
          "[Change log](https://github.com/AaronFeng753/Waifu2x-Extension-GUI/blob/master/Change_log.md) — 3.144.01 and 3.143.01 notes",
          "[Release 3.144.01](https://github.com/AaronFeng753/Waifu2x-Extension-GUI/releases/tag/v3.144.01) — stable release, assets",
          "[Release 3.144.16 beta](https://github.com/AaronFeng753/Waifu2x-Extension-GUI/releases/tag/v3.144.16-beta) — newest release"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Upscayl](/power-local-llm/upscayl-review) — an open-source image upscaler.",
          "[Real-ESRGAN](/power-local-llm/real-esrgan-ai-image-upscaler-review) — the model family behind several engines.",
          "[Topaz Video](/power-local-llm/topaz-video-review) — a paid video upscaler.",
          "[Local AI Software Directory](/directory)"
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Waifu2x-Extension-GUI Review: Free for Personal Use Only",
      "description": "Waifu2x-Extension-GUI review: a Windows video and image upscaler with local engines, free only for personal use. Commercial use needs the Premium version.",
      "url": "https://www.promptquorum.com/power-local-llm/waifu2x-extension-gui-review",
      "inLanguage": "en",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "author": authorRef(),
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Intermediate",
      "proficiencyLevel": "Intermediate",
      "about": [
        {
          "@type": "Thing",
          "name": "Waifu2x-Extension-GUI"
        },
        {
          "@type": "Thing",
          "name": "Image upscaling"
        },
        {
          "@type": "Thing",
          "name": "Video frame interpolation"
        },
        {
          "@type": "Thing",
          "name": "Local AI"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/waifu2x-extension-gui-review"
      },
      "speakable": {
        "@type": "SpeakableSpecification",
        "cssSelector": [
          ".article-intro",
          ".key-takeaways"
        ]
      }
    },
    "breadcrumbSchema": {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://www.promptquorum.com"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Power Local LLM",
          "item": "https://www.promptquorum.com/power-local-llm"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Waifu2x-Extension-GUI Review",
          "item": "https://www.promptquorum.com/power-local-llm/waifu2x-extension-gui-review"
        }
      ]
    }
  },

  de: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Image & Video Generation",
    "title": "Waifu2x-Extension-GUI Review: Nur privat kostenlos",
    "seoTitle": "Waifu2x-Extension-GUI Review: Nur privat kostenlos",
    "intro": "[Waifu2x-Extension-GUI](https://github.com/AaronFeng753/Waifu2x-Extension-GUI) ist ein Windows-Programm, das Bilder, GIFs und Videos vergrößert und Videobilder hinzurechnet. Die neueste gelesene stabile Version ist 3.144.01 vom 2. Dezember 2026; am 13. Dezember 2026 folgte die Beta 3.144.16. Grundlage sind GitHub-Seite, Release-Notizen, Änderungsprotokoll, Lizenzdatei und Datenschutzerklärung des Projekts, gelesen am 25. Dezember 2026. PromptQuorum hat die Software nicht installiert oder getestet; eine eigene Website außer GitHub gibt es nicht.",
    "metaDescription": "Waifu2x-Extension-GUI: Windows-Upscaler für Bild und Video mit lokalen Engines, nur privat kostenlos. Kommerziell nur mit der Premium-Version.",
    "twitterDescription": "Waifu2x-Extension-GUI: Lizenzgrenze, nur Windows, Beta-Versionen und was das Programm sendet.",
    "audience": "Alle mit Windows-PC, die Fotos, Anime oder Videos auf der eigenen Grafikkarte hochskalieren wollen.",
    "readTime": "6 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "waifu2x extension gui review",
    "targetKeywords": [
      "waifu2x extension gui review",
      "waifu2x extension gui",
      "waifu2x extension gui download",
      "waifu2x extension gui lizenz",
      "waifu2x extension gui kommerziell",
      "waifu2x extension gui mac",
      "video upscaler windows kostenlos"
    ],
    "current_models_mentioned": [
      "Waifu2x",
      "Real-ESRGAN",
      "Real-CUGAN",
      "RIFE",
      "HAT"
    ],
    "current_hardware_mentioned": [
      "Intel",
      "AMD",
      "Nvidia"
    ],
    "leadAnswerBlock": "**[Waifu2x-Extension-GUI](https://github.com/AaronFeng753/Waifu2x-Extension-GUI) vergrößert Bilder, GIFs und Videos und berechnet Zwischenbilder auf Ihrem eigenen Windows-PC.** **Laut Lizenzdatei ist es [nur für den privaten Gebrauch kostenlos](https://github.com/AaronFeng753/Waifu2x-Extension-GUI/blob/master/LICENSE); kommerzielle Nutzung erfordert die Premium-Version.**",
    "quickAnswerTop": {
      "de": {
        "question": "Ist Waifu2x-Extension-GUI kostenlos?",
        "answer": "Ja für den privaten Gebrauch. Laut Lizenzdatei braucht kommerzielle Nutzung die Premium-Version, die über Patreon verkauft wird.",
        "bullets": [
          "Version 3.144.01 (stabil), 2. Dezember 2026.",
          "Nur Windows-x64-Paket.",
          "Braucht eine Intel-, AMD- oder Nvidia-Grafikkarte.",
          "Die neueste Version ist eine Beta."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "Kurze Antwort",
        "anchor": "quick-answer"
      },
      {
        "label": "Vor der Installation von Waifu2x-Extension-GUI",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist Waifu2x-Extension-GUI?",
        "anchor": "what-is-waifu2x-extension-gui"
      },
      {
        "label": "Download und Bezug",
        "anchor": "get-it"
      },
      {
        "label": "Lokale KI und Funktionen",
        "anchor": "key-features"
      },
      {
        "label": "Datenfluss und Sicherheit",
        "anchor": "privacy"
      },
      {
        "label": "Alternativen und Konkurrenten",
        "anchor": "vs-alternatives"
      },
      {
        "label": "Häufige Fragen",
        "anchor": "faq"
      },
      {
        "label": "Fazit",
        "anchor": "verdict"
      },
      {
        "label": "Quellen",
        "anchor": "sources"
      },
      {
        "label": "Weiterführende Artikel",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "tldr",
        "title": "Zusammenfassung",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Waifu2x-Extension-GUI ist ein Windows-Programm, das Bilder, GIFs und Videos mit mehreren eingebauten Engines hochskaliert und Videobilder interpoliert."
          },
          {
            "type": "plain-terms",
            "text": "Sie ziehen ein Foto, einen Anime-Clip oder ein Video hinein, wählen Engine und Faktor, und das Programm erzeugt auf Ihrer eigenen Grafikkarte eine größere Version."
          }
        ],
        "items": [
          "Neueste stabile Version 3.144.01 vom 2. Dezember 2026; Beta 3.144.16 vom 13. Dezember 2026.",
          "Engines u. a. Waifu2x, Real-ESRGAN, Real-CUGAN, RIFE und neu in 3.144.01 HAT.",
          "Nur privat kostenlos; kommerziell braucht es die Premium-Version.",
          "Windows-x64-Paket; ein macOS- oder Linux-Build wurde nicht gefunden."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Beruht nur auf veröffentlichten Unterlagen. PromptQuorum hat das Programm nicht betrieben; Tempo, Qualität und Stabilität sind nicht bewertet."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation von Waifu2x-Extension-GUI",
        "content": "**Prüfen Sie Lizenz, Windows-Beschränkung und Beta-Hinweis, bevor Sie rund 1,5 GB laden.**",
        "items": [
          "**Lizenz:** Laut Lizenzdatei ist das Programm nur für den privaten Gebrauch kostenlos; gewerbliche Nutzer werden auf die Premium-Version bei Patreon verwiesen. Die Patreon-Seite haben wir nicht gelesen, Preis und Bedingungen der Premium-Version fehlen daher. GitHubs API nennt für das Repository keine Standardlizenz.",
          "**Plattform und Größe:** Die README bietet ein portables Paket für Windows-x64-PCs mit Intel-, AMD- oder Nvidia-Grafik; das Release-Archiv ist ein 7z von etwa 1,5 GB. Einen macOS- oder Linux-Build fanden wir nicht.",
          "**Beta zuerst:** Die neueste Version 3.144.16 ist als Beta markiert; stabil ist 3.144.01.",
          "**Virenwarnungen:** In den Release-Notizen (auf Chinesisch) schreibt der Entwickler, ein unabhängiges Projekt werde von manchen Virenscannern fälschlich gemeldet. Laden Sie nur von der Release-Seite des Projekts.",
          "**Pflege:** GitHub zeigt 94 offene Issues; die sechs neuesten, die wir lasen, waren Funktionswünsche."
        ]
      },
      "overview": {
        "id": "what-is-waifu2x-extension-gui",
        "title": "Was ist Waifu2x-Extension-GUI?",
        "content": [
          "**Es ist eine grafische Oberfläche, die mehrere Engines zum Hochskalieren und zur Zwischenbildberechnung für Bilder, GIFs und Videos bündelt.** Laut README verarbeitet es Standbilder, animierte GIF, APNG und WebP sowie Videos und bietet Voreinstellungen, die die Optionen mit einem Klick setzen.",
          "Laut README kann es nach dem Vergrößern Videobilder interpolieren, mehrere GPUs für alle eingebauten Engines nutzen und bietet eine Oberfläche in Englisch, vereinfachtem und traditionellem Chinesisch, Japanisch und Spanisch; das Änderungsprotokoll nennt ein koreanisches Sprachpaket in 3.144.01."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Download und Bezug",
        "content": [
          "**Laden Sie das portable Paket von der GitHub-Release-Seite, entpacken Sie es und starten Sie das Programm.**"
        ],
        "columns": [
          "Option",
          "Bezugsweg"
        ],
        "rows": [
          {
            "Option": "Offizielle Seite",
            "Bezugsweg": "[GitHub-Projektseite](https://github.com/AaronFeng753/Waifu2x-Extension-GUI) (das Projekt hat keine eigene Website)"
          },
          {
            "Option": "Download",
            "Bezugsweg": "[Neueste Version](https://github.com/AaronFeng753/Waifu2x-Extension-GUI/releases/latest): 7z-Archiv für Windows x64, etwa 1,5 GB"
          },
          {
            "Option": "Beta-Versionen",
            "Bezugsweg": "[Release-Liste](https://github.com/AaronFeng753/Waifu2x-Extension-GUI/releases): 3.144.16 ist als Beta markiert"
          },
          {
            "Option": "Premium-Version (kommerzielle Nutzung)",
            "Bezugsweg": "[Patreon](https://patreon.com/aaronfeng), in der README verlinkt; für dieses Review nicht gelesen"
          },
          {
            "Option": "Änderungsprotokoll",
            "Bezugsweg": "[Change_log.md](https://github.com/AaronFeng753/Waifu2x-Extension-GUI/blob/master/Change_log.md)"
          }
        ],
        "note": "Ein Installationsschritt wird nicht beschrieben: Laut README entpacken und starten. Wir haben es nicht ausgeführt und können nicht sagen, wie lange die erste Einrichtung dauert."
      },
      "features": {
        "id": "key-features",
        "title": "Lokale KI und Funktionen",
        "content": [
          "**Dies sind Angaben des Projekts, nicht getestet.**"
        ],
        "items": [
          "**Engines.** Die README nennt Waifu2x, SRMD, RealSR, Real-ESRGAN, Real-CUGAN, Anime4K, ACNet, RTX Video Super Resolution und seit dem 2. Dezember 2026 HAT, das nur mit Bildern arbeitet.",
          "**Zwischenbilder.** RIFE, CAIN, DAIN und IFRNet sind zum Hinzufügen von Videobildern aufgeführt.",
          "**Tempo.** Laut Änderungsprotokoll leitet Turbo Video die Bilder durch die Pipeline und ist beim Real-ESRGAN-Videoupscaling 2,2-mal schneller; das ist eine Herstellerangabe, die wir nicht geprüft haben.",
          "**Hardware.** Laut README werden AMD-, Nvidia- und Intel-GPUs unterstützt; getestet wurde auf AMD RX 550, GeForce RTX 3060 und 4060 sowie Intel UHD 620.",
          "**Inhalte.** Die README nennt 2D-Anime sowie normale Fotos und Videos als unterstützt."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Sicherheit",
        "content": [
          "**Die Datenschutzerklärung der README sagt, das Programm lade nichts hoch und habe keinen Server.** Es verbindet sich nur, um Updates zu prüfen und den Spenden-QR-Code zu aktualisieren, und lädt dabei zwei .ini- und zwei .jpg-Dateien von GitHub und Gitee; die Einstellung Ban Gitee schaltet die Gitee-Downloads ab."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum hat weder Netzwerkverkehr noch die geladenen Dateien untersucht. Prüfen Sie, ob Sie das hochskalierte Material verarbeiten dürfen. Keine Rechtsberatung."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Alternativen und Konkurrenten",
        "itemHeadings": true,
        "columns": [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Wichtigster Unterschied"
        ],
        "rows": [
          {
            "App": "[Upscayl](/de/power-local-llm/upscayl-review)",
            "Plattformen": "Windows, macOS, Linux",
            "Preis / Lizenz": "Kostenlos / AGPL-3.0",
            "Wichtigster Unterschied": "Quelloffener Bild-Upscaler auf Basis von Real-ESRGAN"
          },
          {
            "App": "[Real-ESRGAN](/de/power-local-llm/real-esrgan-ai-image-upscaler-review)",
            "Plattformen": "Windows, Linux, macOS",
            "Preis / Lizenz": "Kostenlos / BSD-3-Clause",
            "Wichtigster Unterschied": "Die Modellfamilie, die dieses Programm auch als Engine anbietet"
          },
          {
            "App": "[Topaz Video](/de/power-local-llm/topaz-video-review)",
            "Plattformen": "Windows, macOS",
            "Preis / Lizenz": "Bezahl-Abo / Closed Source",
            "Wichtigster Unterschied": "Kommerzieller Video-Upscaler"
          }
        ],
        "note": "Kurzbeschreibungen aus unseren Reviews; keine davon wurde nebeneinander getestet."
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Darf ich es für bezahlte Arbeit nutzen?",
            "a": "Nicht unter der kostenlosen Lizenz. Laut Lizenzdatei gilt die kostenlose Nutzung nur privat; gewerbliche Nutzer werden auf die Premium-Version verwiesen."
          },
          {
            "q": "Braucht es eine Internetverbindung?",
            "a": "Laut Datenschutzerklärung verbindet es sich nur für Update-Prüfungen und den Spenden-QR-Code."
          },
          {
            "q": "Gibt es eine Mac- oder Linux-Version?",
            "a": "Die README bietet ein Windows-x64-Paket; einen macOS- oder Linux-Build fanden wir nicht."
          },
          {
            "q": "Funktioniert es mit Anime?",
            "a": "Die README nennt 2D-Anime unter den unterstützten Bildstilen sowie Waifu2x und Anime4K unter den Engines."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "Waifu2x-Extension-GUI passt zu Windows-Nutzern, die ein Programm für Hochskalierung und Zwischenbilder in privaten Projekten wollen und mit 1,5 GB Download und einer eigenen Lizenz leben können. Brauchen Sie macOS oder Linux oder wollen Sie es gewerblich nutzen, prüfen Sie zuerst die Premium-Bedingungen oder die Alternativen."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[README](https://github.com/AaronFeng753/Waifu2x-Extension-GUI#readme) — Funktionen, Plattform, Datenschutzerklärung, gelesen am 25. Dezember 2026",
          "[Lizenzdatei](https://github.com/AaronFeng753/Waifu2x-Extension-GUI/blob/master/LICENSE) — nur privat, gelesen am 25. Dezember 2026",
          "[Änderungsprotokoll](https://github.com/AaronFeng753/Waifu2x-Extension-GUI/blob/master/Change_log.md) — Notizen zu 3.144.01 und 3.143.01",
          "[Release 3.144.01](https://github.com/AaronFeng753/Waifu2x-Extension-GUI/releases/tag/v3.144.01) — stabile Version, Dateien",
          "[Release 3.144.16 (Beta)](https://github.com/AaronFeng753/Waifu2x-Extension-GUI/releases/tag/v3.144.16-beta) — neueste Version"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterführende Artikel",
        "items": [
          "[Upscayl](/de/power-local-llm/upscayl-review) — ein quelloffener Bild-Upscaler.",
          "[Real-ESRGAN](/de/power-local-llm/real-esrgan-ai-image-upscaler-review) — die Modellfamilie hinter mehreren Engines.",
          "[Topaz Video](/de/power-local-llm/topaz-video-review) — ein bezahlter Video-Upscaler.",
          "[Verzeichnis für lokale KI-Software](/de/directory)"
        ]
      }
    }
  },

  fr: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Image & Video Generation",
    "title": "Avis Waifu2x-Extension-GUI : gratuit en usage personnel",
    "seoTitle": "Avis Waifu2x-Extension-GUI : gratuit en usage personnel",
    "intro": "[Waifu2x-Extension-GUI](https://github.com/AaronFeng753/Waifu2x-Extension-GUI) est un programme Windows qui agrandit des images, des GIF et des vidéos et ajoute des images intermédiaires aux vidéos. La dernière version stable lue est la 3.144.01 du 2 décembre 2026 ; une bêta, la 3.144.16, a suivi le 13 décembre 2026. Cet avis s’appuie sur la page GitHub du projet, les notes de version, le journal des modifications, le fichier de licence et la déclaration de confidentialité, lus le 25 décembre 2026. PromptQuorum n’a ni installé ni testé le logiciel, et le projet n’a pas de site propre en dehors de GitHub.",
    "metaDescription": "Waifu2x-Extension-GUI : upscaler image et vidéo pour Windows, moteurs locaux, gratuit en usage personnel. L’usage commercial exige la version Premium.",
    "twitterDescription": "Waifu2x-Extension-GUI : limite de licence, Windows seulement, versions bêta et données envoyées.",
    "audience": "Les personnes sous Windows qui veulent agrandir photos, animés ou vidéos avec leur propre carte graphique.",
    "readTime": "6 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "waifu2x extension gui review",
    "targetKeywords": [
      "avis waifu2x extension gui",
      "waifu2x extension gui",
      "waifu2x extension gui téléchargement",
      "waifu2x extension gui licence",
      "waifu2x extension gui usage commercial",
      "waifu2x extension gui mac",
      "upscaler vidéo windows gratuit"
    ],
    "current_models_mentioned": [
      "Waifu2x",
      "Real-ESRGAN",
      "Real-CUGAN",
      "RIFE",
      "HAT"
    ],
    "current_hardware_mentioned": [
      "Intel",
      "AMD",
      "Nvidia"
    ],
    "leadAnswerBlock": "**[Waifu2x-Extension-GUI](https://github.com/AaronFeng753/Waifu2x-Extension-GUI) agrandit des images, des GIF et des vidéos et interpole des images vidéo sur votre propre PC Windows.** **Selon son fichier de licence, il est [gratuit pour un usage personnel seulement](https://github.com/AaronFeng753/Waifu2x-Extension-GUI/blob/master/LICENSE) ; l’usage commercial exige la version Premium.**",
    "quickAnswerTop": {
      "fr": {
        "question": "Waifu2x-Extension-GUI est-il gratuit ?",
        "answer": "Oui pour un usage personnel. Le fichier de licence indique que l’usage commercial exige la version Premium, vendue sur Patreon.",
        "bullets": [
          "Version 3.144.01 (stable), 2 décembre 2026.",
          "Paquet Windows x64 uniquement.",
          "Il faut une carte graphique Intel, AMD ou Nvidia.",
          "La version la plus récente est une bêta."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "Réponse rapide",
        "anchor": "quick-answer"
      },
      {
        "label": "Avant d’installer Waifu2x-Extension-GUI",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que Waifu2x-Extension-GUI ?",
        "anchor": "what-is-waifu2x-extension-gui"
      },
      {
        "label": "Obtenir le logiciel",
        "anchor": "get-it"
      },
      {
        "label": "IA locale et fonctions",
        "anchor": "key-features"
      },
      {
        "label": "Flux de données et sécurité",
        "anchor": "privacy"
      },
      {
        "label": "Concurrents et alternatives",
        "anchor": "vs-alternatives"
      },
      {
        "label": "Questions fréquentes",
        "anchor": "faq"
      },
      {
        "label": "Verdict",
        "anchor": "verdict"
      },
      {
        "label": "Sources",
        "anchor": "sources"
      },
      {
        "label": "Pour aller plus loin",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "tldr",
        "title": "En bref",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Waifu2x-Extension-GUI est un programme Windows qui agrandit images, GIF et vidéos et interpole des images vidéo avec plusieurs moteurs intégrés."
          },
          {
            "type": "plain-terms",
            "text": "Vous déposez une photo, un extrait d’animé ou une vidéo, choisissez un moteur et un facteur, et le programme produit une version plus grande sur votre propre carte graphique."
          }
        ],
        "items": [
          "Dernière version stable 3.144.01 du 2 décembre 2026 ; bêta 3.144.16 du 13 décembre 2026.",
          "Moteurs : Waifu2x, Real-ESRGAN, Real-CUGAN, RIFE et, nouveau en 3.144.01, HAT.",
          "Gratuit en usage personnel seulement ; l’usage commercial exige la version Premium.",
          "Paquet Windows x64 ; aucune version macOS ou Linux trouvée."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Fondé uniquement sur des documents publiés. PromptQuorum n’a pas exécuté le programme : vitesse, qualité et stabilité ne sont pas évaluées."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer Waifu2x-Extension-GUI",
        "content": "**Vérifiez la licence, le paquet réservé à Windows et l’étiquette bêta avant de télécharger environ 1,5 Go.**",
        "items": [
          "**Licence :** selon le fichier de licence, le programme est gratuit pour un usage personnel seulement et renvoie les utilisateurs commerciaux vers la version Premium sur Patreon. Nous n’avons pas lu la page Patreon : le prix et les conditions Premium ne sont donc pas couverts. L’API de GitHub n’indique aucune licence standard pour le dépôt.",
          "**Plateforme et taille :** le README propose un paquet portable pour PC Windows x64 avec carte Intel, AMD ou Nvidia ; l’archive de la version est un 7z d’environ 1,5 Go. Nous n’avons trouvé aucune version macOS ou Linux.",
          "**Bêta d’abord :** la version la plus récente, 3.144.16, est marquée bêta ; la version stable est la 3.144.01.",
          "**Alertes antivirus :** les notes de version du développeur (en chinois) disent qu’un projet indépendant peut être signalé à tort par certains antivirus. Téléchargez uniquement depuis la page des versions du projet.",
          "**Maintenance :** GitHub compte 94 tickets ouverts ; les six plus récents que nous avons lus étaient des suggestions de fonctions."
        ]
      },
      "overview": {
        "id": "what-is-waifu2x-extension-gui",
        "title": "Qu’est-ce que Waifu2x-Extension-GUI ?",
        "content": [
          "**C’est une interface graphique qui regroupe plusieurs moteurs d’agrandissement et d’interpolation pour images, GIF et vidéos.** Le README indique qu’elle traite les images fixes, les GIF animés, l’APNG et le WebP ainsi que les vidéos, avec des préréglages qui fixent les options en un clic.",
          "Le README précise qu’elle peut interpoler des images après l’agrandissement, gère plusieurs GPU pour tous les moteurs intégrés et propose une interface en anglais, chinois simplifié et traditionnel, japonais et espagnol ; le journal des modifications ajoute un pack coréen en 3.144.01."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir le logiciel",
        "content": [
          "**Téléchargez le paquet portable depuis la page des versions GitHub, décompressez-le et lancez le programme.**"
        ],
        "columns": [
          "Option",
          "Comment l’obtenir"
        ],
        "rows": [
          {
            "Option": "Page officielle",
            "Comment l’obtenir": "[Page du projet sur GitHub](https://github.com/AaronFeng753/Waifu2x-Extension-GUI) (le projet n’a pas de site séparé)"
          },
          {
            "Option": "Téléchargement",
            "Comment l’obtenir": "[Dernière version](https://github.com/AaronFeng753/Waifu2x-Extension-GUI/releases/latest) : archive 7z pour Windows x64, environ 1,5 Go"
          },
          {
            "Option": "Versions bêta",
            "Comment l’obtenir": "[Liste des versions](https://github.com/AaronFeng753/Waifu2x-Extension-GUI/releases) : la 3.144.16 est marquée bêta"
          },
          {
            "Option": "Version Premium (usage commercial)",
            "Comment l’obtenir": "[Patreon](https://patreon.com/aaronfeng), lié depuis le README ; non lu pour cet avis"
          },
          {
            "Option": "Journal des modifications",
            "Comment l’obtenir": "[Change_log.md](https://github.com/AaronFeng753/Waifu2x-Extension-GUI/blob/master/Change_log.md)"
          }
        ],
        "note": "Aucune étape d’installation n’est décrite : le README dit de décompresser et de lancer. Nous ne l’avons pas exécuté et ne pouvons pas dire combien de temps prend la première configuration."
      },
      "features": {
        "id": "key-features",
        "title": "IA locale et fonctions",
        "content": [
          "**Ce sont les descriptions du projet lui-même, non testées.**"
        ],
        "items": [
          "**Moteurs.** Le README cite Waifu2x, SRMD, RealSR, Real-ESRGAN, Real-CUGAN, Anime4K, ACNet, RTX Video Super Resolution et, depuis le 2 décembre 2026, HAT, qui ne traite que les images.",
          "**Interpolation.** RIFE, CAIN, DAIN et IFRNet sont listés pour ajouter des images aux vidéos.",
          "**Vitesse.** Selon le journal des modifications, Turbo Video fait circuler les images dans le pipeline et accélère de 2,2 fois l’agrandissement vidéo avec Real-ESRGAN ; c’est une affirmation de l’éditeur que nous n’avons pas vérifiée.",
          "**Matériel.** Le README indique la prise en charge des GPU AMD, Nvidia et Intel ; les tests citent une AMD RX 550, des GeForce RTX 3060 et 4060 et une Intel UHD 620.",
          "**Contenus.** Le README cite l’animation 2D ainsi que les photos et vidéos courantes comme prises en charge."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et sécurité",
        "content": [
          "**La déclaration de confidentialité du README dit que le programme n’envoie rien et n’a pas de serveur.** Il ne se connecte que pour chercher des mises à jour et rafraîchir le QR code de don, en téléchargeant deux fichiers .ini et deux .jpg depuis GitHub et Gitee ; le réglage Ban Gitee désactive les téléchargements depuis Gitee."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum n’a inspecté ni le trafic réseau ni les fichiers téléchargés. Vérifiez que vous avez le droit de traiter les contenus que vous agrandissez. Ceci n’est pas un avis juridique."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Concurrents et alternatives",
        "itemHeadings": true,
        "columns": [
          "Appli",
          "Plateformes",
          "Prix / licence",
          "Différence principale"
        ],
        "rows": [
          {
            "Appli": "[Upscayl](/fr/power-local-llm/upscayl-review)",
            "Plateformes": "Windows, macOS, Linux",
            "Prix / licence": "Gratuit / AGPL-3.0",
            "Différence principale": "Upscaler d’images open source basé sur Real-ESRGAN"
          },
          {
            "Appli": "[Real-ESRGAN](/fr/power-local-llm/real-esrgan-ai-image-upscaler-review)",
            "Plateformes": "Windows, Linux, macOS",
            "Prix / licence": "Gratuit / BSD-3-Clause",
            "Différence principale": "La famille de modèles que ce programme propose aussi comme moteur"
          },
          {
            "Appli": "[Topaz Video](/fr/power-local-llm/topaz-video-review)",
            "Plateformes": "Windows, macOS",
            "Prix / licence": "Abonnement payant / code fermé",
            "Différence principale": "Upscaler vidéo commercial"
          }
        ],
        "note": "Courtes descriptions tirées de nos propres avis ; aucun n’a été testé côte à côte."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Puis-je l’utiliser pour un travail rémunéré ?",
            "a": "Pas sous la licence gratuite. Le fichier de licence réserve l’usage gratuit à un usage personnel et renvoie les utilisateurs commerciaux vers la version Premium."
          },
          {
            "q": "Faut-il une connexion internet ?",
            "a": "La déclaration de confidentialité dit qu’il ne se connecte que pour les mises à jour et le QR code de don."
          },
          {
            "q": "Existe-t-il une version Mac ou Linux ?",
            "a": "Le README propose un paquet Windows x64 ; nous n’avons trouvé aucune version macOS ou Linux."
          },
          {
            "q": "Fonctionne-t-il avec les animés ?",
            "a": "Le README cite l’animation 2D parmi les styles pris en charge, et Waifu2x et Anime4K parmi les moteurs."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Waifu2x-Extension-GUI convient aux utilisateurs Windows qui veulent un seul programme d’agrandissement et d’interpolation pour des projets personnels et acceptent un téléchargement de 1,5 Go et une licence maison. Si vous avez besoin de macOS ou Linux, ou d’un usage commercial, vérifiez d’abord les conditions Premium ou les alternatives."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[README](https://github.com/AaronFeng753/Waifu2x-Extension-GUI#readme) — fonctions, plateforme, confidentialité, lu le 25 décembre 2026",
          "[Fichier de licence](https://github.com/AaronFeng753/Waifu2x-Extension-GUI/blob/master/LICENSE) — usage personnel seulement, lu le 25 décembre 2026",
          "[Journal des modifications](https://github.com/AaronFeng753/Waifu2x-Extension-GUI/blob/master/Change_log.md) — notes de 3.144.01 et 3.143.01",
          "[Version 3.144.01](https://github.com/AaronFeng753/Waifu2x-Extension-GUI/releases/tag/v3.144.01) — version stable, fichiers",
          "[Version 3.144.16 bêta](https://github.com/AaronFeng753/Waifu2x-Extension-GUI/releases/tag/v3.144.16-beta) — version la plus récente"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Pour aller plus loin",
        "items": [
          "[Upscayl](/fr/power-local-llm/upscayl-review) — un upscaler d’images open source.",
          "[Real-ESRGAN](/fr/power-local-llm/real-esrgan-ai-image-upscaler-review) — la famille de modèles derrière plusieurs moteurs.",
          "[Topaz Video](/fr/power-local-llm/topaz-video-review) — un upscaler vidéo payant.",
          "[Annuaire des logiciels d’IA locale](/fr/directory)"
        ]
      }
    }
  },

  es: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Image & Video Generation",
    "title": "Reseña de Waifu2x-Extension-GUI: gratis solo uso personal",
    "seoTitle": "Reseña de Waifu2x-Extension-GUI: gratis solo uso personal",
    "intro": "[Waifu2x-Extension-GUI](https://github.com/AaronFeng753/Waifu2x-Extension-GUI) es un programa de Windows que amplía imágenes, GIF y vídeo y añade fotogramas intermedios al vídeo. La última versión estable que leímos es la 3.144.01 del 2 de diciembre de 2026; una beta, la 3.144.16, siguió el 13 de diciembre de 2026. Esta reseña se basa en la página de GitHub del proyecto, las notas de versión, el registro de cambios, el archivo de licencia y la declaración de privacidad, leídos el 25 de diciembre de 2026. PromptQuorum no ha instalado ni probado el software, y el proyecto no tiene sitio propio aparte de GitHub.",
    "metaDescription": "Waifu2x-Extension-GUI: escalador de imagen y vídeo para Windows con motores locales, gratis solo para uso personal. El uso comercial pide Premium.",
    "twitterDescription": "Waifu2x-Extension-GUI: límite de licencia, solo Windows, versiones beta y qué datos envía.",
    "audience": "Personas con un PC con Windows que quieren ampliar fotos, anime o vídeo con su propia tarjeta gráfica.",
    "readTime": "6 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "waifu2x extension gui review",
    "targetKeywords": [
      "reseña waifu2x extension gui",
      "waifu2x extension gui",
      "waifu2x extension gui descargar",
      "waifu2x extension gui licencia",
      "waifu2x extension gui uso comercial",
      "waifu2x extension gui mac",
      "escalador de vídeo windows gratis"
    ],
    "current_models_mentioned": [
      "Waifu2x",
      "Real-ESRGAN",
      "Real-CUGAN",
      "RIFE",
      "HAT"
    ],
    "current_hardware_mentioned": [
      "Intel",
      "AMD",
      "Nvidia"
    ],
    "leadAnswerBlock": "**[Waifu2x-Extension-GUI](https://github.com/AaronFeng753/Waifu2x-Extension-GUI) amplía imágenes, GIF y vídeo e interpola fotogramas en tu propio PC con Windows.** **Según su archivo de licencia es [gratis solo para uso personal](https://github.com/AaronFeng753/Waifu2x-Extension-GUI/blob/master/LICENSE); el uso comercial requiere la versión Premium.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Es gratis Waifu2x-Extension-GUI?",
        "answer": "Sí para uso personal. El archivo de licencia dice que el uso comercial requiere la versión Premium, que se vende en Patreon.",
        "bullets": [
          "Versión 3.144.01 (estable), 2 de diciembre de 2026.",
          "Solo paquete para Windows x64.",
          "Necesita una tarjeta gráfica Intel, AMD o Nvidia.",
          "La versión más reciente es una beta."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "Respuesta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Antes de instalar Waifu2x-Extension-GUI",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es Waifu2x-Extension-GUI?",
        "anchor": "what-is-waifu2x-extension-gui"
      },
      {
        "label": "Cómo obtenerlo",
        "anchor": "get-it"
      },
      {
        "label": "IA local y funciones",
        "anchor": "key-features"
      },
      {
        "label": "Flujo de datos y seguridad",
        "anchor": "privacy"
      },
      {
        "label": "Competidores y alternativas",
        "anchor": "vs-alternatives"
      },
      {
        "label": "Preguntas frecuentes",
        "anchor": "faq"
      },
      {
        "label": "Veredicto",
        "anchor": "verdict"
      },
      {
        "label": "Fuentes",
        "anchor": "sources"
      },
      {
        "label": "Lecturas relacionadas",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "tldr",
        "title": "Resumen",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Waifu2x-Extension-GUI es un programa de Windows que amplía imágenes, GIF y vídeo e interpola fotogramas de vídeo con varios motores integrados."
          },
          {
            "type": "plain-terms",
            "text": "Arrastras una foto, un clip de anime o un vídeo, eliges un motor y una escala, y el programa genera una versión mayor en tu propia tarjeta gráfica."
          }
        ],
        "items": [
          "Última versión estable 3.144.01 del 2 de diciembre de 2026; beta 3.144.16 del 13 de diciembre de 2026.",
          "Motores: Waifu2x, Real-ESRGAN, Real-CUGAN, RIFE y, nuevo en 3.144.01, HAT.",
          "Gratis solo para uso personal; el uso comercial requiere la versión Premium.",
          "Paquete para Windows x64; no encontramos versión para macOS ni Linux."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Basado solo en material publicado. PromptQuorum no ha ejecutado el programa, así que no se evalúan velocidad, calidad ni estabilidad."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar Waifu2x-Extension-GUI",
        "content": "**Revisa la licencia, el paquete solo para Windows y la etiqueta beta antes de descargar unos 1,5 GB.**",
        "items": [
          "**Licencia:** según el archivo de licencia, el programa es gratis solo para uso personal y remite a los usuarios comerciales a la versión Premium en Patreon. No leímos la página de Patreon, así que el precio y las condiciones Premium no se cubren aquí. La API de GitHub no indica una licencia estándar para el repositorio.",
          "**Plataforma y tamaño:** el README ofrece un paquete portátil para PC con Windows x64 con gráficos Intel, AMD o Nvidia; el archivo de la versión es un 7z de unos 1,5 GB. No encontramos una versión para macOS ni Linux.",
          "**Primero la beta:** la versión más reciente, 3.144.16, está marcada como beta; la estable es la 3.144.01.",
          "**Avisos de antivirus:** las notas de versión del desarrollador (en chino) dicen que un proyecto independiente puede ser marcado por error por algunos antivirus. Descarga solo desde la página de versiones del proyecto.",
          "**Mantenimiento:** GitHub muestra 94 incidencias abiertas; las seis más recientes que leímos eran sugerencias de funciones."
        ]
      },
      "overview": {
        "id": "what-is-waifu2x-extension-gui",
        "title": "¿Qué es Waifu2x-Extension-GUI?",
        "content": [
          "**Es una interfaz gráfica que reúne varios motores de ampliación e interpolación para imágenes, GIF y vídeo.** El README dice que procesa imágenes fijas, GIF animados, APNG y WebP, además de vídeo, y ofrece ajustes preestablecidos que fijan las opciones con un clic.",
          "El README dice que puede interpolar fotogramas tras ampliar, admite varias GPU en todos los motores integrados y ofrece interfaz en inglés, chino simplificado y tradicional, japonés y español; el registro de cambios añade un paquete de coreano en 3.144.01."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo obtenerlo",
        "content": [
          "**Descarga el paquete portátil de la página de versiones de GitHub, descomprímelo y abre el programa.**"
        ],
        "columns": [
          "Opción",
          "Cómo obtenerlo"
        ],
        "rows": [
          {
            "Opción": "Página oficial",
            "Cómo obtenerlo": "[Página del proyecto en GitHub](https://github.com/AaronFeng753/Waifu2x-Extension-GUI) (el proyecto no tiene sitio web aparte)"
          },
          {
            "Opción": "Descarga",
            "Cómo obtenerlo": "[Última versión](https://github.com/AaronFeng753/Waifu2x-Extension-GUI/releases/latest): archivo 7z para Windows x64, unos 1,5 GB"
          },
          {
            "Opción": "Versiones beta",
            "Cómo obtenerlo": "[Lista de versiones](https://github.com/AaronFeng753/Waifu2x-Extension-GUI/releases): la 3.144.16 está marcada como beta"
          },
          {
            "Opción": "Versión Premium (uso comercial)",
            "Cómo obtenerlo": "[Patreon](https://patreon.com/aaronfeng), enlazado desde el README; no leído para esta reseña"
          },
          {
            "Opción": "Registro de cambios",
            "Cómo obtenerlo": "[Change_log.md](https://github.com/AaronFeng753/Waifu2x-Extension-GUI/blob/master/Change_log.md)"
          }
        ],
        "note": "No se describe ningún paso de instalación: el README dice que se descomprima y se abra. No lo ejecutamos, así que no sabemos cuánto tarda la primera configuración."
      },
      "features": {
        "id": "key-features",
        "title": "IA local y funciones",
        "content": [
          "**Son descripciones del propio proyecto y no se probaron.**"
        ],
        "items": [
          "**Motores.** El README cita Waifu2x, SRMD, RealSR, Real-ESRGAN, Real-CUGAN, Anime4K, ACNet, RTX Video Super Resolution y, desde el 2 de diciembre de 2026, HAT, que solo funciona con imágenes.",
          "**Interpolación.** RIFE, CAIN, DAIN e IFRNet figuran para añadir fotogramas al vídeo.",
          "**Velocidad.** Según el registro de cambios, Turbo Video pasa los fotogramas por el flujo de proceso y es 2,2 veces más rápido en la ampliación de vídeo con Real-ESRGAN; es una afirmación del desarrollador que no comprobamos.",
          "**Hardware.** El README dice que admite GPU AMD, Nvidia e Intel y que se probó en una AMD RX 550, GeForce RTX 3060 y 4060 y una Intel UHD 620.",
          "**Contenido.** El README cita el anime 2D y las fotos y vídeos habituales como compatibles."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y seguridad",
        "content": [
          "**La declaración de privacidad del README dice que el programa no sube nada y no tiene servidor.** Solo se conecta para buscar actualizaciones y renovar el código QR de donaciones, y descarga dos archivos .ini y dos .jpg de GitHub y Gitee; el ajuste Ban Gitee desactiva las descargas de Gitee."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum no ha inspeccionado el tráfico de red ni los archivos descargados. Comprueba que tienes derecho a procesar el material que amplías. Esto no es asesoramiento jurídico."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Competidores y alternativas",
        "itemHeadings": true,
        "columns": [
          "App",
          "Plataformas",
          "Precio / licencia",
          "Diferencia principal"
        ],
        "rows": [
          {
            "App": "[Upscayl](/es/power-local-llm/upscayl-review)",
            "Plataformas": "Windows, macOS, Linux",
            "Precio / licencia": "Gratis / AGPL-3.0",
            "Diferencia principal": "Escalador de imágenes de código abierto basado en Real-ESRGAN"
          },
          {
            "App": "[Real-ESRGAN](/es/power-local-llm/real-esrgan-ai-image-upscaler-review)",
            "Plataformas": "Windows, Linux, macOS",
            "Precio / licencia": "Gratis / BSD-3-Clause",
            "Diferencia principal": "La familia de modelos que este programa también ofrece como motor"
          },
          {
            "App": "[Topaz Video](/es/power-local-llm/topaz-video-review)",
            "Plataformas": "Windows, macOS",
            "Precio / licencia": "Suscripción de pago / código cerrado",
            "Diferencia principal": "Escalador de vídeo comercial"
          }
        ],
        "note": "Descripciones breves de nuestras propias reseñas; ninguna se probó una junto a otra."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Puedo usarlo para trabajo remunerado?",
            "a": "No con la licencia gratuita. El archivo de licencia limita el uso gratuito al personal y remite a los usuarios comerciales a la versión Premium."
          },
          {
            "q": "¿Necesita conexión a internet?",
            "a": "La declaración de privacidad dice que solo se conecta para buscar actualizaciones y por el código QR de donaciones."
          },
          {
            "q": "¿Hay versión para Mac o Linux?",
            "a": "El README ofrece un paquete para Windows x64; no encontramos versión para macOS ni Linux."
          },
          {
            "q": "¿Funciona con anime?",
            "a": "El README cita el anime 2D entre los estilos de imagen admitidos, y Waifu2x y Anime4K entre los motores."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "Waifu2x-Extension-GUI encaja con usuarios de Windows que quieren un solo programa de ampliación e interpolación para proyectos personales y aceptan una descarga de 1,5 GB y una licencia propia. Si necesitas macOS o Linux, o uso comercial, revisa antes las condiciones Premium o las alternativas."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[README](https://github.com/AaronFeng753/Waifu2x-Extension-GUI#readme) — funciones, plataforma, privacidad, leído el 25 de diciembre de 2026",
          "[Archivo de licencia](https://github.com/AaronFeng753/Waifu2x-Extension-GUI/blob/master/LICENSE) — solo uso personal, leído el 25 de diciembre de 2026",
          "[Registro de cambios](https://github.com/AaronFeng753/Waifu2x-Extension-GUI/blob/master/Change_log.md) — notas de 3.144.01 y 3.143.01",
          "[Versión 3.144.01](https://github.com/AaronFeng753/Waifu2x-Extension-GUI/releases/tag/v3.144.01) — versión estable, archivos",
          "[Versión 3.144.16 beta](https://github.com/AaronFeng753/Waifu2x-Extension-GUI/releases/tag/v3.144.16-beta) — versión más reciente"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Upscayl](/es/power-local-llm/upscayl-review) — un escalador de imágenes de código abierto.",
          "[Real-ESRGAN](/es/power-local-llm/real-esrgan-ai-image-upscaler-review) — la familia de modelos detrás de varios motores.",
          "[Topaz Video](/es/power-local-llm/topaz-video-review) — un escalador de vídeo de pago.",
          "[Directorio de software de IA local](/es/directory)"
        ]
      }
    }
  },

  pt: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Image & Video Generation",
    "title": "Análise do Waifu2x-Extension-GUI: grátis só uso pessoal",
    "seoTitle": "Análise do Waifu2x-Extension-GUI: grátis só uso pessoal",
    "intro": "[Waifu2x-Extension-GUI](https://github.com/AaronFeng753/Waifu2x-Extension-GUI) é um programa para Windows que amplia imagens, GIFs e vídeos e adiciona quadros intermediários ao vídeo. A última versão estável lida é a 3.144.01 de 2 de dezembro de 2026; uma beta, a 3.144.16, veio em 13 de dezembro de 2026. A análise se baseia na página do projeto no GitHub, nas notas de versão, no registro de alterações, no arquivo de licença e na declaração de privacidade, lidos em 25 de dezembro de 2026. A PromptQuorum não instalou nem testou o software, e o projeto não tem site próprio além do GitHub.",
    "metaDescription": "Waifu2x-Extension-GUI: ampliador de imagem e vídeo para Windows com motores locais, grátis só para uso pessoal. O uso comercial exige a versão Premium.",
    "twitterDescription": "Waifu2x-Extension-GUI: limite da licença, só Windows, versões beta e o que ele envia.",
    "audience": "Pessoas com PC Windows que querem ampliar fotos, anime ou vídeo na própria placa de vídeo.",
    "readTime": "6 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "waifu2x extension gui review",
    "targetKeywords": [
      "análise waifu2x extension gui",
      "waifu2x extension gui",
      "waifu2x extension gui download",
      "waifu2x extension gui licença",
      "waifu2x extension gui uso comercial",
      "waifu2x extension gui mac",
      "ampliador de vídeo windows grátis"
    ],
    "current_models_mentioned": [
      "Waifu2x",
      "Real-ESRGAN",
      "Real-CUGAN",
      "RIFE",
      "HAT"
    ],
    "current_hardware_mentioned": [
      "Intel",
      "AMD",
      "Nvidia"
    ],
    "leadAnswerBlock": "**[Waifu2x-Extension-GUI](https://github.com/AaronFeng753/Waifu2x-Extension-GUI) amplia imagens, GIFs e vídeos e interpola quadros de vídeo no seu próprio PC com Windows.** **Segundo o arquivo de licença, ele é [grátis só para uso pessoal](https://github.com/AaronFeng753/Waifu2x-Extension-GUI/blob/master/LICENSE); o uso comercial exige a versão Premium.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O Waifu2x-Extension-GUI é grátis?",
        "answer": "Sim, para uso pessoal. O arquivo de licença diz que o uso comercial exige a versão Premium, vendida no Patreon.",
        "bullets": [
          "Versão 3.144.01 (estável), 2 de dezembro de 2026.",
          "Só pacote para Windows x64.",
          "Precisa de placa de vídeo Intel, AMD ou Nvidia.",
          "A versão mais recente é uma beta."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "Resposta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Antes de instalar o Waifu2x-Extension-GUI",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o Waifu2x-Extension-GUI?",
        "anchor": "what-is-waifu2x-extension-gui"
      },
      {
        "label": "Como obter",
        "anchor": "get-it"
      },
      {
        "label": "IA local e recursos",
        "anchor": "key-features"
      },
      {
        "label": "Fluxo de dados e segurança",
        "anchor": "privacy"
      },
      {
        "label": "Concorrentes e alternativas",
        "anchor": "vs-alternatives"
      },
      {
        "label": "Perguntas frequentes",
        "anchor": "faq"
      },
      {
        "label": "Veredito",
        "anchor": "verdict"
      },
      {
        "label": "Fontes",
        "anchor": "sources"
      },
      {
        "label": "Leituras relacionadas",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "tldr",
        "title": "Resumo",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "O Waifu2x-Extension-GUI é um programa para Windows que amplia imagens, GIFs e vídeos e interpola quadros de vídeo com vários motores integrados."
          },
          {
            "type": "plain-terms",
            "text": "Você arrasta uma foto, um trecho de anime ou um vídeo, escolhe um motor e uma escala, e o programa gera uma versão maior na sua própria placa de vídeo."
          }
        ],
        "items": [
          "Última versão estável 3.144.01 de 2 de dezembro de 2026; beta 3.144.16 de 13 de dezembro de 2026.",
          "Motores: Waifu2x, Real-ESRGAN, Real-CUGAN, RIFE e, novo na 3.144.01, HAT.",
          "Grátis só para uso pessoal; o uso comercial exige a versão Premium.",
          "Pacote para Windows x64; não encontramos versão para macOS ou Linux."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Baseado apenas em material publicado. A PromptQuorum não executou o programa, então velocidade, qualidade e estabilidade não são avaliadas."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o Waifu2x-Extension-GUI",
        "content": "**Confira a licença, o pacote só para Windows e o rótulo beta antes de baixar cerca de 1,5 GB.**",
        "items": [
          "**Licença:** segundo o arquivo de licença, o programa é grátis só para uso pessoal e encaminha usuários comerciais à versão Premium no Patreon. Não lemos a página do Patreon, então preço e condições da Premium não estão aqui. A API do GitHub não informa licença padrão para o repositório.",
          "**Plataforma e tamanho:** o README oferece um pacote portátil para PCs Windows x64 com placa Intel, AMD ou Nvidia; o arquivo da versão é um 7z de cerca de 1,5 GB. Não encontramos versão para macOS ou Linux.",
          "**Beta primeiro:** a versão mais recente, 3.144.16, está marcada como beta; a estável é a 3.144.01.",
          "**Alertas de antivírus:** as notas de versão do desenvolvedor (em chinês) dizem que um projeto independente pode ser sinalizado por engano por alguns antivírus. Baixe apenas da página de versões do projeto.",
          "**Manutenção:** o GitHub lista 94 issues abertas; as seis mais recentes que lemos eram sugestões de recursos."
        ]
      },
      "overview": {
        "id": "what-is-waifu2x-extension-gui",
        "title": "O que é o Waifu2x-Extension-GUI?",
        "content": [
          "**É uma interface gráfica que reúne vários motores de ampliação e interpolação para imagens, GIFs e vídeos.** O README diz que ele trata imagens estáticas, GIF animado, APNG e WebP, além de vídeo, e oferece predefinições que ajustam as opções com um clique.",
          "O README diz que ele pode interpolar quadros depois de ampliar, aceita várias GPUs em todos os motores integrados e tem interface em inglês, chinês simplificado e tradicional, japonês e espanhol; o registro de alterações acrescenta um pacote de coreano na 3.144.01."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": [
          "**Baixe o pacote portátil da página de versões do GitHub, descompacte e abra o programa.**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "Página oficial",
            "Como obter": "[Página do projeto no GitHub](https://github.com/AaronFeng753/Waifu2x-Extension-GUI) (o projeto não tem site separado)"
          },
          {
            "Opção": "Download",
            "Como obter": "[Última versão](https://github.com/AaronFeng753/Waifu2x-Extension-GUI/releases/latest): arquivo 7z para Windows x64, cerca de 1,5 GB"
          },
          {
            "Opção": "Versões beta",
            "Como obter": "[Lista de versões](https://github.com/AaronFeng753/Waifu2x-Extension-GUI/releases): a 3.144.16 está marcada como beta"
          },
          {
            "Opção": "Versão Premium (uso comercial)",
            "Como obter": "[Patreon](https://patreon.com/aaronfeng), linkado no README; não lido para esta análise"
          },
          {
            "Opção": "Registro de alterações",
            "Como obter": "[Change_log.md](https://github.com/AaronFeng753/Waifu2x-Extension-GUI/blob/master/Change_log.md)"
          }
        ],
        "note": "Nenhuma etapa de instalação é descrita: o README manda descompactar e abrir. Não o executamos e não sabemos quanto tempo leva a primeira configuração."
      },
      "features": {
        "id": "key-features",
        "title": "IA local e recursos",
        "content": [
          "**São descrições do próprio projeto e não foram testadas.**"
        ],
        "items": [
          "**Motores.** O README cita Waifu2x, SRMD, RealSR, Real-ESRGAN, Real-CUGAN, Anime4K, ACNet, RTX Video Super Resolution e, desde 2 de dezembro de 2026, HAT, que só funciona com imagens.",
          "**Interpolação.** RIFE, CAIN, DAIN e IFRNet estão listados para adicionar quadros ao vídeo.",
          "**Velocidade.** Segundo o registro de alterações, o Turbo Video passa os quadros pelo fluxo de processamento e é 2,2 vezes mais rápido na ampliação de vídeo com Real-ESRGAN; é uma afirmação do desenvolvedor que não verificamos.",
          "**Hardware.** O README diz que aceita GPUs AMD, Nvidia e Intel e foi testado em uma AMD RX 550, GeForce RTX 3060 e 4060 e uma Intel UHD 620.",
          "**Conteúdo.** O README cita anime 2D e fotos e vídeos comuns como compatíveis."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e segurança",
        "content": [
          "**A declaração de privacidade do README diz que o programa não envia nada e não tem servidor.** Ele só se conecta para verificar atualizações e renovar o QR code de doações, baixando dois arquivos .ini e dois .jpg do GitHub e do Gitee; a opção Ban Gitee desativa os downloads do Gitee."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "A PromptQuorum não inspecionou o tráfego de rede nem os arquivos baixados. Confira se você tem direito de processar o material que amplia. Isto não é aconselhamento jurídico."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Concorrentes e alternativas",
        "itemHeadings": true,
        "columns": [
          "App",
          "Plataformas",
          "Preço / licença",
          "Principal diferença"
        ],
        "rows": [
          {
            "App": "[Upscayl](/pt/power-local-llm/upscayl-review)",
            "Plataformas": "Windows, macOS, Linux",
            "Preço / licença": "Grátis / AGPL-3.0",
            "Principal diferença": "Ampliador de imagens de código aberto baseado em Real-ESRGAN"
          },
          {
            "App": "[Real-ESRGAN](/pt/power-local-llm/real-esrgan-ai-image-upscaler-review)",
            "Plataformas": "Windows, Linux, macOS",
            "Preço / licença": "Grátis / BSD-3-Clause",
            "Principal diferença": "A família de modelos que este programa também oferece como motor"
          },
          {
            "App": "[Topaz Video](/pt/power-local-llm/topaz-video-review)",
            "Plataformas": "Windows, macOS",
            "Preço / licença": "Assinatura paga / código fechado",
            "Principal diferença": "Ampliador de vídeo comercial"
          }
        ],
        "note": "Descrições curtas das nossas próprias análises; nenhum foi testado lado a lado."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "Posso usar em trabalho remunerado?",
            "a": "Não com a licença gratuita. O arquivo de licença limita o uso gratuito ao pessoal e encaminha usuários comerciais à versão Premium."
          },
          {
            "q": "Precisa de conexão com a internet?",
            "a": "A declaração de privacidade diz que ele só se conecta para verificar atualizações e para o QR code de doações."
          },
          {
            "q": "Existe versão para Mac ou Linux?",
            "a": "O README oferece um pacote para Windows x64; não encontramos versão para macOS ou Linux."
          },
          {
            "q": "Funciona com anime?",
            "a": "O README cita anime 2D entre os estilos de imagem aceitos, e Waifu2x e Anime4K entre os motores."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O Waifu2x-Extension-GUI serve a usuários de Windows que querem um programa só para ampliar e interpolar em projetos pessoais e aceitam um download de 1,5 GB e uma licença própria. Se você precisa de macOS ou Linux, ou de uso comercial, veja antes as condições Premium ou as alternativas."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[README](https://github.com/AaronFeng753/Waifu2x-Extension-GUI#readme) — recursos, plataforma, privacidade, lido em 25 de dezembro de 2026",
          "[Arquivo de licença](https://github.com/AaronFeng753/Waifu2x-Extension-GUI/blob/master/LICENSE) — só uso pessoal, lido em 25 de dezembro de 2026",
          "[Registro de alterações](https://github.com/AaronFeng753/Waifu2x-Extension-GUI/blob/master/Change_log.md) — notas da 3.144.01 e 3.143.01",
          "[Versão 3.144.01](https://github.com/AaronFeng753/Waifu2x-Extension-GUI/releases/tag/v3.144.01) — versão estável, arquivos",
          "[Versão 3.144.16 beta](https://github.com/AaronFeng753/Waifu2x-Extension-GUI/releases/tag/v3.144.16-beta) — versão mais recente"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Upscayl](/pt/power-local-llm/upscayl-review) — um ampliador de imagens de código aberto.",
          "[Real-ESRGAN](/pt/power-local-llm/real-esrgan-ai-image-upscaler-review) — a família de modelos por trás de vários motores.",
          "[Topaz Video](/pt/power-local-llm/topaz-video-review) — um ampliador de vídeo pago.",
          "[Diretório de software de IA local](/pt/directory)"
        ]
      }
    }
  },

  ja: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Image & Video Generation",
    "title": "Waifu2x-Extension-GUIレビュー:無料は個人利用のみ",
    "seoTitle": "Waifu2x-Extension-GUIレビュー:無料は個人利用のみ",
    "intro": "[Waifu2x-Extension-GUI](https://github.com/AaronFeng753/Waifu2x-Extension-GUI)は、画像・GIF・動画を拡大し、動画のフレームを補間するWindows用ソフトです。確認できた最新の安定版は2026年12月2日の3.144.01で、2026年12月13日にベータ版の3.144.16が公開されました。本記事は2026年12月25日に読んだプロジェクトのGitHubページ、リリースノート、更新履歴、ライセンスファイル、プライバシーに関する記載に基づきます。PromptQuorumはインストールも試用もしておらず、プロジェクトにGitHub以外の専用サイトはありません。",
    "metaDescription": "Waifu2x-Extension-GUIのレビュー。ローカルエンジンで画像と動画を拡大するWindows用ソフトで、無料は個人利用のみ。商用利用にはPremium版が必要です。",
    "twitterDescription": "Waifu2x-Extension-GUI:ライセンスの制限、Windows専用、ベータ版、通信内容を整理しました。",
    "audience": "Windowsパソコンのグラフィックスカードで写真・アニメ・動画を拡大したい人向け。",
    "readTime": "読了目安6分",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "waifu2x extension gui review",
    "targetKeywords": [
      "waifu2x extension gui レビュー",
      "waifu2x extension gui",
      "waifu2x extension gui ダウンロード",
      "waifu2x extension gui ライセンス",
      "waifu2x extension gui 商用",
      "waifu2x extension gui mac",
      "動画 アップスケール windows 無料"
    ],
    "current_models_mentioned": [
      "Waifu2x",
      "Real-ESRGAN",
      "Real-CUGAN",
      "RIFE",
      "HAT"
    ],
    "current_hardware_mentioned": [
      "Intel",
      "AMD",
      "Nvidia"
    ],
    "leadAnswerBlock": "**[Waifu2x-Extension-GUI](https://github.com/AaronFeng753/Waifu2x-Extension-GUI)は、お使いのWindowsパソコン上で画像・GIF・動画を拡大し、動画のフレームを補間します。** **ライセンスファイルによれば[無料は個人利用のみ](https://github.com/AaronFeng753/Waifu2x-Extension-GUI/blob/master/LICENSE)で、商用利用にはPremium版が必要です。**",
    "quickAnswerTop": {
      "ja": {
        "question": "Waifu2x-Extension-GUIは無料ですか?",
        "answer": "個人利用なら無料です。ライセンスファイルには、商用利用にはPatreonで販売されるPremium版が必要と書かれています。",
        "bullets": [
          "バージョン3.144.01(安定版)、2026年12月2日。",
          "Windows x64版のみ。",
          "Intel、AMD、Nvidiaのグラフィックスが必要。",
          "最新リリースはベータ版。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "簡潔な回答",
        "anchor": "quick-answer"
      },
      {
        "label": "Waifu2x-Extension-GUIを入れる前に",
        "anchor": "before-you-install"
      },
      {
        "label": "Waifu2x-Extension-GUIとは",
        "anchor": "what-is-waifu2x-extension-gui"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "ローカルAIと機能",
        "anchor": "key-features"
      },
      {
        "label": "データの流れと安全性",
        "anchor": "privacy"
      },
      {
        "label": "競合と代替",
        "anchor": "vs-alternatives"
      },
      {
        "label": "よくある質問",
        "anchor": "faq"
      },
      {
        "label": "結論",
        "anchor": "verdict"
      },
      {
        "label": "出典",
        "anchor": "sources"
      },
      {
        "label": "関連記事",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "tldr",
        "title": "要約",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Waifu2x-Extension-GUIは、複数の内蔵エンジンで画像・GIF・動画を拡大し、動画フレームを補間するWindows用ソフトです。"
          },
          {
            "type": "plain-terms",
            "text": "写真やアニメ、動画をドロップしてエンジンと倍率を選ぶと、お使いのグラフィックスカード上で拡大版が作られます。"
          }
        ],
        "items": [
          "最新の安定版は2026年12月2日の3.144.01、ベータ版は2026年12月13日の3.144.16。",
          "エンジンはWaifu2x、Real-ESRGAN、Real-CUGAN、RIFEなど。3.144.01でHATが加わりました。",
          "無料は個人利用のみ。商用利用にはPremium版が必要。",
          "Windows x64向け。macOS版・Linux版は見つかりませんでした。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "公開資料のみに基づきます。PromptQuorumは実行しておらず、速度・画質・安定性は評価していません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Waifu2x-Extension-GUIを入れる前に",
        "content": "**約1.5GBをダウンロードする前に、ライセンス、Windows専用パッケージ、ベータの表記を確認してください。**",
        "items": [
          "**ライセンス:**ライセンスファイルによれば無料は個人利用のみで、商用利用者はPatreonのPremium版に誘導されます。Patreonのページは読んでいないため、Premium版の価格と条件はここでは扱いません。GitHubのAPIはこのリポジトリに標準的なライセンスを示していません。",
          "**対応環境とサイズ:**READMEはIntel、AMD、Nvidiaのグラフィックスを持つWindows x64向けのポータブル版を案内しており、リリースのファイルは約1.5GBの7zです。macOS版・Linux版は見つかりませんでした。",
          "**最新はベータ:**最新リリースの3.144.16はベータ表記で、安定版は3.144.01です。",
          "**ウイルス対策の警告:**開発者のリリースノート(中国語)には、独立したプロジェクトのため一部のウイルス対策ソフトに誤検知されることがあると書かれています。ダウンロードはプロジェクトのリリースページからのみにしてください。",
          "**メンテナンス:**GitHubの未解決issueは94件で、確認した新しい6件は機能要望でした。"
        ]
      },
      "overview": {
        "id": "what-is-waifu2x-extension-gui",
        "title": "Waifu2x-Extension-GUIとは",
        "content": [
          "**画像・GIF・動画向けの複数の拡大エンジンとフレーム補間エンジンをまとめたGUIです。**READMEによれば、静止画、アニメーションGIF、APNG、WebP、動画を扱え、ワンクリックで設定を決めるプリセットがあります。",
          "READMEによれば、拡大後にフレームを補間でき、すべての内蔵エンジンで複数GPUに対応し、画面は英語・簡体字中国語・繁体字中国語・日本語・スペイン語で使えます。更新履歴によると3.144.01で韓国語パックが追加されました。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**GitHubのリリースページからポータブル版をダウンロードし、展開して起動します。**"
        ],
        "columns": [
          "方法",
          "入手先"
        ],
        "rows": [
          {
            "方法": "公式ページ",
            "入手先": "[GitHubのプロジェクトページ](https://github.com/AaronFeng753/Waifu2x-Extension-GUI)(独立したサイトはありません)"
          },
          {
            "方法": "ダウンロード",
            "入手先": "[最新リリース](https://github.com/AaronFeng753/Waifu2x-Extension-GUI/releases/latest):Windows x64用の7z、約1.5GB"
          },
          {
            "方法": "ベータ版",
            "入手先": "[リリース一覧](https://github.com/AaronFeng753/Waifu2x-Extension-GUI/releases):3.144.16はベータ表記"
          },
          {
            "方法": "Premium版(商用利用)",
            "入手先": "[Patreon](https://patreon.com/aaronfeng)、READMEからリンク。本レビューでは読んでいません"
          },
          {
            "方法": "更新履歴",
            "入手先": "[Change_log.md](https://github.com/AaronFeng753/Waifu2x-Extension-GUI/blob/master/Change_log.md)"
          }
        ],
        "note": "インストール手順は記載がなく、READMEは展開して起動するとしています。実行していないため、初回セットアップにかかる時間は分かりません。"
      },
      "features": {
        "id": "key-features",
        "title": "ローカルAIと機能",
        "content": [
          "**以下はプロジェクト自身の説明で、検証していません。**"
        ],
        "items": [
          "**エンジン。**READMEにはWaifu2x、SRMD、RealSR、Real-ESRGAN、Real-CUGAN、Anime4K、ACNet、RTX Video Super Resolutionが挙げられ、2026年12月2日からは画像専用のHATも加わりました。",
          "**フレーム補間。**動画にフレームを足すエンジンとしてRIFE、CAIN、DAIN、IFRNetが挙げられています。",
          "**速度。**更新履歴によれば、Turbo Videoはフレームをパイプラインに流し、Real-ESRGANでの動画拡大が2.2倍速くなるとのことです。これは開発者の主張で、確認していません。",
          "**ハードウェア。**READMEはAMD、Nvidia、IntelのGPUに対応するとし、AMD RX 550、GeForce RTX 3060・4060、Intel UHD 620で試したと書いています。",
          "**対象。**READMEは2Dアニメと、日常の写真・動画に対応するとしています。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れと安全性",
        "content": [
          "**READMEのプライバシーに関する記載では、このソフトは何もアップロードせず、サーバーも持たないとされています。**接続するのは更新の確認と寄付用QRコードの更新のときだけで、GitHubとGiteeから.iniファイル2つと.jpgファイル2つを取得します。Ban Giteeという設定でGiteeからの取得を止められます。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorumはネットワーク通信も取得ファイルも調べていません。拡大する素材を処理する権利があるか確認してください。法的助言ではありません。"
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "競合と代替",
        "itemHeadings": true,
        "columns": [
          "アプリ",
          "対応環境",
          "価格/ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[Upscayl](/ja/power-local-llm/upscayl-review)",
            "対応環境": "Windows、macOS、Linux",
            "価格/ライセンス": "無料 / AGPL-3.0",
            "主な違い": "Real-ESRGANをもとにしたオープンソースの画像アップスケーラー"
          },
          {
            "アプリ": "[Real-ESRGAN](/ja/power-local-llm/real-esrgan-ai-image-upscaler-review)",
            "対応環境": "Windows、Linux、macOS",
            "価格/ライセンス": "無料 / BSD-3-Clause",
            "主な違い": "このソフトもエンジンとして搭載するモデル群"
          },
          {
            "アプリ": "[Topaz Video](/ja/power-local-llm/topaz-video-review)",
            "対応環境": "Windows、macOS",
            "価格/ライセンス": "有料サブスクリプション / クローズドソース",
            "主な違い": "商用の動画アップスケーラー"
          }
        ],
        "note": "当サイトの各レビューからの短い説明です。並べて比較検証したものはありません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "仕事で使えますか?",
            "a": "無料ライセンスでは使えません。ライセンスファイルは無料利用を個人利用に限り、商用利用者にはPremium版を案内しています。"
          },
          {
            "q": "インターネット接続は必要ですか?",
            "a": "プライバシーに関する記載では、更新の確認と寄付用QRコードのときだけ接続するとされています。"
          },
          {
            "q": "MacやLinux版はありますか?",
            "a": "READMEが案内するのはWindows x64版で、macOS版・Linux版は見つかりませんでした。"
          },
          {
            "q": "アニメにも使えますか?",
            "a": "READMEは2Dアニメを対応する画像スタイルに挙げ、エンジンにWaifu2xとAnime4Kを挙げています。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": "Waifu2x-Extension-GUIは、個人用のプロジェクトで拡大とフレーム補間を1本で済ませたいWindowsユーザーに向きます。1.5GBのダウンロードと独自ライセンスを受け入れられることが前提です。macOSやLinuxが必要な場合や商用で使う場合は、先にPremium版の条件か代替を確認してください。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[README](https://github.com/AaronFeng753/Waifu2x-Extension-GUI#readme) — 機能、対応環境、プライバシーの記載。2026年12月25日閲覧",
          "[ライセンスファイル](https://github.com/AaronFeng753/Waifu2x-Extension-GUI/blob/master/LICENSE) — 個人利用のみ。2026年12月25日閲覧",
          "[更新履歴](https://github.com/AaronFeng753/Waifu2x-Extension-GUI/blob/master/Change_log.md) — 3.144.01と3.143.01の記載",
          "[リリース3.144.01](https://github.com/AaronFeng753/Waifu2x-Extension-GUI/releases/tag/v3.144.01) — 安定版とファイル",
          "[リリース3.144.16ベータ](https://github.com/AaronFeng753/Waifu2x-Extension-GUI/releases/tag/v3.144.16-beta) — 最新リリース"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Upscayl](/ja/power-local-llm/upscayl-review) — オープンソースの画像アップスケーラー。",
          "[Real-ESRGAN](/ja/power-local-llm/real-esrgan-ai-image-upscaler-review) — 複数のエンジンの元になったモデル群。",
          "[Topaz Video](/ja/power-local-llm/topaz-video-review) — 有料の動画アップスケーラー。",
          "[ローカルAIソフトウェア一覧](/ja/directory)"
        ]
      }
    }
  },

  zh: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Image & Video Generation",
    "title": "Waifu2x-Extension-GUI 评测:仅个人免费使用",
    "seoTitle": "Waifu2x-Extension-GUI 评测:仅个人免费使用",
    "intro": "[Waifu2x-Extension-GUI](https://github.com/AaronFeng753/Waifu2x-Extension-GUI) 是一款 Windows 软件,可放大图片、GIF 和视频,并为视频补帧。我们读到的最新稳定版是 2026年12月2日 发布的 3.144.01,2026年12月13日 又发布了测试版 3.144.16。本评测依据 2026年12月25日 阅读的项目 GitHub 页面、发布说明、更新日志、授权文件和隐私说明。PromptQuorum 没有安装或测试该软件,项目除 GitHub 外没有独立网站。",
    "metaDescription": "Waifu2x-Extension-GUI 评测:使用本地引擎放大图片和视频的 Windows 软件,仅个人使用免费,商用需购买 Premium 版。",
    "twitterDescription": "Waifu2x-Extension-GUI:授权限制、仅限 Windows、测试版以及软件发送的数据。",
    "audience": "使用 Windows 电脑、想用自己的显卡放大照片、动漫或视频的人。",
    "readTime": "阅读约 6 分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "waifu2x extension gui review",
    "targetKeywords": [
      "waifu2x extension gui 评测",
      "waifu2x extension gui",
      "waifu2x extension gui 下载",
      "waifu2x extension gui 授权",
      "waifu2x extension gui 商用",
      "waifu2x extension gui mac",
      "windows 视频放大 免费"
    ],
    "current_models_mentioned": [
      "Waifu2x",
      "Real-ESRGAN",
      "Real-CUGAN",
      "RIFE",
      "HAT"
    ],
    "current_hardware_mentioned": [
      "Intel",
      "AMD",
      "Nvidia"
    ],
    "leadAnswerBlock": "**[Waifu2x-Extension-GUI](https://github.com/AaronFeng753/Waifu2x-Extension-GUI) 可在你自己的 Windows 电脑上放大图片、GIF 和视频,并为视频补帧。** **按其授权文件,软件[仅限个人免费使用](https://github.com/AaronFeng753/Waifu2x-Extension-GUI/blob/master/LICENSE);商用需要 Premium 版。**",
    "quickAnswerTop": {
      "zh": {
        "question": "Waifu2x-Extension-GUI 免费吗?",
        "answer": "个人使用免费。授权文件写明,商用需要在 Patreon 出售的 Premium 版。",
        "bullets": [
          "3.144.01(稳定版),2026年12月2日。",
          "仅提供 Windows x64 版本。",
          "需要 Intel、AMD 或 Nvidia 显卡。",
          "最新发布为测试版。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "快速回答",
        "anchor": "quick-answer"
      },
      {
        "label": "安装 Waifu2x-Extension-GUI 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "Waifu2x-Extension-GUI 是什么?",
        "anchor": "what-is-waifu2x-extension-gui"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "本地 AI 与功能",
        "anchor": "key-features"
      },
      {
        "label": "数据流向与安全",
        "anchor": "privacy"
      },
      {
        "label": "竞品与替代",
        "anchor": "vs-alternatives"
      },
      {
        "label": "常见问题",
        "anchor": "faq"
      },
      {
        "label": "结论",
        "anchor": "verdict"
      },
      {
        "label": "来源",
        "anchor": "sources"
      },
      {
        "label": "相关阅读",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "tldr",
        "title": "摘要",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Waifu2x-Extension-GUI 是一款 Windows 软件,用多个内置引擎放大图片、GIF 和视频,并为视频补帧。"
          },
          {
            "type": "plain-terms",
            "text": "把照片、动漫片段或视频拖进去,选好引擎和倍数,软件就会在你自己的显卡上生成放大后的版本。"
          }
        ],
        "items": [
          "最新稳定版 3.144.01 于 2026年12月2日 发布;测试版 3.144.16 于 2026年12月13日 发布。",
          "引擎包括 Waifu2x、Real-ESRGAN、Real-CUGAN、RIFE,3.144.01 新增 HAT。",
          "仅个人使用免费;商用需要 Premium 版。",
          "Windows x64 安装包;未找到 macOS 或 Linux 版本。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "仅依据已公开的资料。PromptQuorum 没有运行该程序,因此未评估速度、画质和稳定性。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 Waifu2x-Extension-GUI 之前",
        "content": "**下载约 1.5 GB 之前,请先确认授权、仅限 Windows 的安装包和测试版标注。**",
        "items": [
          "**授权:**授权文件写明软件仅限个人免费使用,商业用户被引导到 Patreon 上的 Premium 版。我们没有阅读 Patreon 页面,因此这里不涉及 Premium 版的价格和条款。GitHub 的 API 没有为该仓库列出标准授权。",
          "**平台与体积:**README 提供面向配备 Intel、AMD 或 Nvidia 显卡的 Windows x64 电脑的便携包;发布文件是约 1.5 GB 的 7z 压缩包。我们没有找到 macOS 或 Linux 版本。",
          "**最新为测试版:**最新发布 3.144.16 标为测试版;稳定版是 3.144.01。",
          "**杀毒软件警告:**开发者的发布说明(中文)称,作为独立项目,它可能被部分杀毒软件误报。请只从项目的发布页下载。",
          "**维护情况:**GitHub 显示 94 个未解决的 issue;我们读到的最新六个都是功能建议。"
        ]
      },
      "overview": {
        "id": "what-is-waifu2x-extension-gui",
        "title": "Waifu2x-Extension-GUI 是什么?",
        "content": [
          "**它是一个图形界面,整合了多个用于图片、GIF 和视频的放大与补帧引擎。**README 称它可处理静态图片、动态 GIF、APNG、WebP 和视频,并提供一键设置选项的预设。",
          "README 称它可在放大后为视频补帧,所有内置引擎都支持多 GPU,界面提供英文、简体中文、繁体中文、日文和西班牙文;更新日志显示 3.144.01 新增了韩文语言包。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**从 GitHub 发布页下载便携包,解压后运行即可。**"
        ],
        "columns": [
          "方式",
          "获取途径"
        ],
        "rows": [
          {
            "方式": "官方页面",
            "获取途径": "[GitHub 项目页](https://github.com/AaronFeng753/Waifu2x-Extension-GUI)(项目没有单独的网站)"
          },
          {
            "方式": "下载",
            "获取途径": "[最新发布](https://github.com/AaronFeng753/Waifu2x-Extension-GUI/releases/latest):Windows x64 的 7z 压缩包,约 1.5 GB"
          },
          {
            "方式": "测试版",
            "获取途径": "[发布列表](https://github.com/AaronFeng753/Waifu2x-Extension-GUI/releases):3.144.16 标为测试版"
          },
          {
            "方式": "Premium 版(商用)",
            "获取途径": "[Patreon](https://patreon.com/aaronfeng),README 中有链接;本评测未阅读"
          },
          {
            "方式": "更新日志",
            "获取途径": "[Change_log.md](https://github.com/AaronFeng753/Waifu2x-Extension-GUI/blob/master/Change_log.md)"
          }
        ],
        "note": "未描述安装步骤:README 说解压后运行即可。我们没有运行它,因此无法说明首次设置需要多久。"
      },
      "features": {
        "id": "key-features",
        "title": "本地 AI 与功能",
        "content": [
          "**以下为项目自身的说明,未经测试。**"
        ],
        "items": [
          "**引擎。**README 列出 Waifu2x、SRMD、RealSR、Real-ESRGAN、Real-CUGAN、Anime4K、ACNet、RTX Video Super Resolution,自 2026年12月2日 起还有仅支持图片的 HAT。",
          "**补帧。**列出 RIFE、CAIN、DAIN 和 IFRNet 用于为视频补帧。",
          "**速度。**更新日志称 Turbo Video 让帧直接在流水线中传递,使用 Real-ESRGAN 放大视频快 2.2 倍;这是开发者的说法,我们未核实。",
          "**硬件。**README 称支持 AMD、Nvidia 和 Intel 显卡,并在 AMD RX 550、GeForce RTX 3060 和 4060 以及 Intel UHD 620 上测试过。",
          "**内容类型。**README 称支持 2D 动漫以及日常照片和视频。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与安全",
        "content": [
          "**README 的隐私说明称,软件不会上传任何内容,也没有服务器。**它只在检查更新和刷新捐赠二维码时联网,从 GitHub 和 Gitee 下载两个 .ini 文件和两个 .jpg 文件;名为 Ban Gitee 的设置可关闭 Gitee 下载。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum 没有检查网络流量或下载的文件。请确认你有权处理所放大的素材。这不是法律意见。"
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "竞品与替代",
        "itemHeadings": true,
        "columns": [
          "应用",
          "平台",
          "价格 / 授权",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[Upscayl](/zh/power-local-llm/upscayl-review)",
            "平台": "Windows、macOS、Linux",
            "价格 / 授权": "免费 / AGPL-3.0",
            "主要区别": "基于 Real-ESRGAN 的开源图片放大工具"
          },
          {
            "应用": "[Real-ESRGAN](/zh/power-local-llm/real-esrgan-ai-image-upscaler-review)",
            "平台": "Windows、Linux、macOS",
            "价格 / 授权": "免费 / BSD-3-Clause",
            "主要区别": "该软件也作为引擎提供的模型系列"
          },
          {
            "应用": "[Topaz Video](/zh/power-local-llm/topaz-video-review)",
            "平台": "Windows、macOS",
            "价格 / 授权": "付费订阅 / 闭源",
            "主要区别": "商业视频放大工具"
          }
        ],
        "note": "简短描述来自我们自己的评测;它们都没有并排测试过。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "可以用于有偿工作吗?",
            "a": "免费授权下不可以。授权文件将免费使用限定为个人使用,并把商业用户引导到 Premium 版。"
          },
          {
            "q": "需要联网吗?",
            "a": "隐私说明称,它只在检查更新和刷新捐赠二维码时联网。"
          },
          {
            "q": "有 Mac 或 Linux 版吗?",
            "a": "README 提供的是 Windows x64 安装包;我们没有找到 macOS 或 Linux 版本。"
          },
          {
            "q": "适用于动漫吗?",
            "a": "README 把 2D 动漫列为支持的图像风格,并在引擎中列出 Waifu2x 和 Anime4K。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "Waifu2x-Extension-GUI 适合想用一个软件完成放大和补帧、用于个人项目、能接受 1.5 GB 下载和自定义授权的 Windows 用户。如果需要 macOS 或 Linux,或要商用,请先查看 Premium 条款或替代方案。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[README](https://github.com/AaronFeng753/Waifu2x-Extension-GUI#readme) — 功能、平台、隐私说明,2026年12月25日 阅读",
          "[授权文件](https://github.com/AaronFeng753/Waifu2x-Extension-GUI/blob/master/LICENSE) — 仅限个人使用,2026年12月25日 阅读",
          "[更新日志](https://github.com/AaronFeng753/Waifu2x-Extension-GUI/blob/master/Change_log.md) — 3.144.01 与 3.143.01 的说明",
          "[发布 3.144.01](https://github.com/AaronFeng753/Waifu2x-Extension-GUI/releases/tag/v3.144.01) — 稳定版与文件",
          "[发布 3.144.16 测试版](https://github.com/AaronFeng753/Waifu2x-Extension-GUI/releases/tag/v3.144.16-beta) — 最新发布"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Upscayl](/zh/power-local-llm/upscayl-review) — 开源图片放大工具。",
          "[Real-ESRGAN](/zh/power-local-llm/real-esrgan-ai-image-upscaler-review) — 多个引擎背后的模型系列。",
          "[Topaz Video](/zh/power-local-llm/topaz-video-review) — 付费视频放大工具。",
          "[本地 AI 软件目录](/zh/directory)"
        ]
      }
    }
  },

  ar: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Image & Video Generation",
    "title": "مراجعة Waifu2x-Extension-GUI: مجاني للاستخدام الشخصي فقط",
    "seoTitle": "مراجعة Waifu2x-Extension-GUI: مجاني للاستخدام الشخصي فقط",
    "intro": "[Waifu2x-Extension-GUI](https://github.com/AaronFeng753/Waifu2x-Extension-GUI) برنامج لنظام ويندوز يكبّر الصور وملفات GIF والفيديو ويضيف إطارات إلى الفيديو. أحدث إصدار مستقر قرأناه هو 3.144.01 بتاريخ 2 ديسمبر 2026، وتبعه إصدار تجريبي 3.144.16 في 13 ديسمبر 2026. تستند المراجعة إلى صفحة المشروع على GitHub وملاحظات الإصدار وسجل التغييرات وملف الترخيص وبيان الخصوصية، وقد قرأناها في 25 ديسمبر 2026. لم يثبّت PromptQuorum البرنامج ولم يختبره، وليس للمشروع موقع خاص خارج GitHub.",
    "metaDescription": "مراجعة Waifu2x-Extension-GUI: برنامج ويندوز لتكبير الصور والفيديو بمحركات محلية، مجاني للاستخدام الشخصي فقط، والاستخدام التجاري يتطلب نسخة Premium.",
    "twitterDescription": "Waifu2x-Extension-GUI: حدود الترخيص، ويندوز فقط، نسخ تجريبية، وما يرسله البرنامج.",
    "audience": "من يملك حاسوب ويندوز ويريد تكبير الصور أو الأنمي أو الفيديو على بطاقته الرسومية.",
    "readTime": "6 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "waifu2x extension gui review",
    "targetKeywords": [
      "مراجعة waifu2x extension gui",
      "waifu2x extension gui",
      "تحميل waifu2x extension gui",
      "ترخيص waifu2x extension gui",
      "waifu2x extension gui استخدام تجاري",
      "waifu2x extension gui ماك",
      "تكبير الفيديو ويندوز مجانا"
    ],
    "current_models_mentioned": [
      "Waifu2x",
      "Real-ESRGAN",
      "Real-CUGAN",
      "RIFE",
      "HAT"
    ],
    "current_hardware_mentioned": [
      "Intel",
      "AMD",
      "Nvidia"
    ],
    "leadAnswerBlock": "**[Waifu2x-Extension-GUI](https://github.com/AaronFeng753/Waifu2x-Extension-GUI) يكبّر الصور وملفات GIF والفيديو ويستكمل إطارات الفيديو على حاسوب ويندوز الخاص بك.** **بحسب ملف الترخيص فهو [مجاني للاستخدام الشخصي فقط](https://github.com/AaronFeng753/Waifu2x-Extension-GUI/blob/master/LICENSE)، أما الاستخدام التجاري فيتطلب نسخة Premium.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل Waifu2x-Extension-GUI مجاني؟",
        "answer": "نعم للاستخدام الشخصي. يذكر ملف الترخيص أن الاستخدام التجاري يتطلب نسخة Premium المباعة على Patreon.",
        "bullets": [
          "الإصدار 3.144.01 (مستقر)، 2 ديسمبر 2026.",
          "حزمة ويندوز x64 فقط.",
          "يحتاج بطاقة رسومية من Intel أو AMD أو Nvidia.",
          "أحدث إصدار تجريبي."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "إجابة سريعة",
        "anchor": "quick-answer"
      },
      {
        "label": "قبل تثبيت Waifu2x-Extension-GUI",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو Waifu2x-Extension-GUI؟",
        "anchor": "what-is-waifu2x-extension-gui"
      },
      {
        "label": "طريقة الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "الذكاء الاصطناعي المحلي والميزات",
        "anchor": "key-features"
      },
      {
        "label": "تدفق البيانات والأمان",
        "anchor": "privacy"
      },
      {
        "label": "المنافسون والبدائل",
        "anchor": "vs-alternatives"
      },
      {
        "label": "الأسئلة الشائعة",
        "anchor": "faq"
      },
      {
        "label": "الخلاصة",
        "anchor": "verdict"
      },
      {
        "label": "المصادر",
        "anchor": "sources"
      },
      {
        "label": "قراءات ذات صلة",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "tldr",
        "title": "ملخص",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Waifu2x-Extension-GUI برنامج لنظام ويندوز يكبّر الصور وGIF والفيديو ويستكمل إطارات الفيديو بعدة محركات مدمجة."
          },
          {
            "type": "plain-terms",
            "text": "تسحب صورة أو مقطع أنمي أو فيديو، وتختار المحرك ونسبة التكبير، فينتج البرنامج نسخة أكبر على بطاقتك الرسومية."
          }
        ],
        "items": [
          "أحدث إصدار مستقر 3.144.01 في 2 ديسمبر 2026؛ والتجريبي 3.144.16 في 13 ديسمبر 2026.",
          "تشمل المحركات Waifu2x وReal-ESRGAN وReal-CUGAN وRIFE، وأضاف 3.144.01 محرك HAT.",
          "مجاني للاستخدام الشخصي فقط؛ الاستخدام التجاري يتطلب نسخة Premium.",
          "حزمة ويندوز x64؛ لم نجد نسخة لماك أو لينكس."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "يستند إلى مواد منشورة فقط. لم يشغّل PromptQuorum البرنامج، لذا لم تُقيَّم السرعة والجودة والاستقرار."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت Waifu2x-Extension-GUI",
        "content": "**تحقق من الترخيص والحزمة الخاصة بويندوز ووسم النسخة التجريبية قبل تنزيل نحو 1.5 جيجابايت.**",
        "items": [
          "**الترخيص:** يذكر ملف الترخيص أن البرنامج مجاني للاستخدام الشخصي فقط ويوجّه المستخدمين التجاريين إلى نسخة Premium على Patreon. لم نقرأ صفحة Patreon، لذا لا يشمل هذا سعر Premium وشروطها. ولا يعرض GitHub API ترخيصًا قياسيًا للمستودع.",
          "**المنصة والحجم:** يقدّم README حزمة محمولة لحواسيب ويندوز x64 ببطاقات Intel أو AMD أو Nvidia؛ وملف الإصدار أرشيف 7z بحجم نحو 1.5 جيجابايت. لم نجد نسخة لماك أو لينكس.",
          "**الأحدث تجريبي:** أحدث إصدار 3.144.16 موسوم بأنه تجريبي؛ والمستقر هو 3.144.01.",
          "**تحذيرات مضادات الفيروسات:** تقول ملاحظات الإصدار لدى المطوّر (بالصينية) إن المشروع المستقل قد تصنّفه بعض مضادات الفيروسات خطأً. نزّله من صفحة إصدارات المشروع فقط.",
          "**الصيانة:** يعرض GitHub ‏94 مسألة مفتوحة؛ والست الأحدث التي قرأناها كانت اقتراحات ميزات."
        ]
      },
      "overview": {
        "id": "what-is-waifu2x-extension-gui",
        "title": "ما هو Waifu2x-Extension-GUI؟",
        "content": [
          "**هو واجهة رسومية تجمع عدة محركات لتكبير الصور وGIF والفيديو واستكمال الإطارات.** يذكر README أنه يعالج الصور الثابتة وGIF المتحرك وAPNG وWebP والفيديو، ويوفّر إعدادات مسبقة تضبط الخيارات بنقرة واحدة.",
          "يذكر README أنه يستطيع استكمال إطارات الفيديو بعد التكبير، ويدعم عدة وحدات GPU لكل المحركات المدمجة، وله واجهة بالإنجليزية والصينية المبسطة والتقليدية واليابانية والإسبانية؛ ويضيف سجل التغييرات حزمة لغة كورية في 3.144.01."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طريقة الحصول عليه",
        "content": [
          "**نزّل الحزمة المحمولة من صفحة إصدارات GitHub ثم فك ضغطها وشغّل البرنامج.**"
        ],
        "columns": [
          "الخيار",
          "طريقة الحصول"
        ],
        "rows": [
          {
            "الخيار": "الصفحة الرسمية",
            "طريقة الحصول": "[صفحة المشروع على GitHub](https://github.com/AaronFeng753/Waifu2x-Extension-GUI) (ليس للمشروع موقع منفصل)"
          },
          {
            "الخيار": "التنزيل",
            "طريقة الحصول": "[أحدث إصدار](https://github.com/AaronFeng753/Waifu2x-Extension-GUI/releases/latest): أرشيف 7z لويندوز x64، نحو 1.5 جيجابايت"
          },
          {
            "الخيار": "النسخ التجريبية",
            "طريقة الحصول": "[قائمة الإصدارات](https://github.com/AaronFeng753/Waifu2x-Extension-GUI/releases): الإصدار 3.144.16 موسوم بأنه تجريبي"
          },
          {
            "الخيار": "نسخة Premium (الاستخدام التجاري)",
            "طريقة الحصول": "[Patreon](https://patreon.com/aaronfeng)، مرتبطة من README؛ لم نقرأها في هذه المراجعة"
          },
          {
            "الخيار": "سجل التغييرات",
            "طريقة الحصول": "[Change_log.md](https://github.com/AaronFeng753/Waifu2x-Extension-GUI/blob/master/Change_log.md)"
          }
        ],
        "note": "لا تُوصف خطوة تثبيت: يقول README إن عليك فك الضغط ثم التشغيل. لم نشغّله، لذا لا نعرف مدة الإعداد الأول."
      },
      "features": {
        "id": "key-features",
        "title": "الذكاء الاصطناعي المحلي والميزات",
        "content": [
          "**هذه أوصاف المشروع نفسه ولم نختبرها.**"
        ],
        "items": [
          "**المحركات.** يذكر README ‏Waifu2x وSRMD وRealSR وReal-ESRGAN وReal-CUGAN وAnime4K وACNet وRTX Video Super Resolution، ومنذ 2 ديسمبر 2026 محرك HAT الذي يعمل مع الصور فقط.",
          "**استكمال الإطارات.** يذكر README ‏RIFE وCAIN وDAIN وIFRNet لإضافة إطارات إلى الفيديو.",
          "**السرعة.** يقول سجل التغييرات إن Turbo Video يمرّر الإطارات عبر خط المعالجة وإنه أسرع 2.2 مرة في تكبير الفيديو بـ Real-ESRGAN؛ وهذا ادعاء من المطوّر لم نتحقق منه.",
          "**العتاد.** يذكر README دعم بطاقات AMD وNvidia وIntel، وأنه جُرّب على AMD RX 550 وGeForce RTX 3060 و4060 وIntel UHD 620.",
          "**أنواع المحتوى.** يذكر README دعم الأنمي ثنائي الأبعاد والصور ومقاطع الفيديو المعتادة."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والأمان",
        "content": [
          "**يقول بيان الخصوصية في README إن البرنامج لا يرفع شيئًا وليس له خادم.** وهو يتصل بالإنترنت فقط للتحقق من التحديثات وتحديث رمز QR للتبرع، فينزّل ملفي ini وملفي jpg من GitHub وGitee؛ وإعداد Ban Gitee يوقف التنزيل من Gitee."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "لم يفحص PromptQuorum حركة الشبكة ولا الملفات المنزّلة. تأكد من أن لديك حق معالجة المواد التي تكبّرها. هذه ليست استشارة قانونية."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "المنافسون والبدائل",
        "itemHeadings": true,
        "columns": [
          "التطبيق",
          "المنصات",
          "السعر / الترخيص",
          "الفرق الرئيسي"
        ],
        "rows": [
          {
            "التطبيق": "[Upscayl](/ar/power-local-llm/upscayl-review)",
            "المنصات": "ويندوز وmacOS ولينكس",
            "السعر / الترخيص": "مجاني / AGPL-3.0",
            "الفرق الرئيسي": "مكبّر صور مفتوح المصدر مبني على Real-ESRGAN"
          },
          {
            "التطبيق": "[Real-ESRGAN](/ar/power-local-llm/real-esrgan-ai-image-upscaler-review)",
            "المنصات": "ويندوز ولينكس وmacOS",
            "السعر / الترخيص": "مجاني / BSD-3-Clause",
            "الفرق الرئيسي": "عائلة النماذج التي يقدّمها هذا البرنامج أيضًا كمحرك"
          },
          {
            "التطبيق": "[Topaz Video](/ar/power-local-llm/topaz-video-review)",
            "المنصات": "ويندوز وmacOS",
            "السعر / الترخيص": "اشتراك مدفوع / مغلق المصدر",
            "الفرق الرئيسي": "مكبّر فيديو تجاري"
          }
        ],
        "note": "أوصاف موجزة من مراجعاتنا؛ لم يُختبر أي منها جنبًا إلى جنب."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل أستطيع استخدامه في عمل مدفوع؟",
            "a": "ليس بموجب الترخيص المجاني. يحصر ملف الترخيص الاستخدام المجاني في الاستخدام الشخصي ويوجّه المستخدمين التجاريين إلى نسخة Premium."
          },
          {
            "q": "هل يحتاج إلى اتصال بالإنترنت؟",
            "a": "يقول بيان الخصوصية إنه يتصل فقط للتحقق من التحديثات ولرمز QR للتبرع."
          },
          {
            "q": "هل توجد نسخة لماك أو لينكس؟",
            "a": "يقدّم README حزمة ويندوز x64؛ لم نجد نسخة لماك أو لينكس."
          },
          {
            "q": "هل يعمل مع الأنمي؟",
            "a": "يذكر README الأنمي ثنائي الأبعاد ضمن أنماط الصور المدعومة، ويذكر Waifu2x وAnime4K بين المحركات."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يناسب Waifu2x-Extension-GUI مستخدمي ويندوز الذين يريدون برنامجًا واحدًا للتكبير واستكمال الإطارات في مشاريع شخصية ويقبلون تنزيلًا بحجم 1.5 جيجابايت وترخيصًا خاصًا. وإن احتجت ماك أو لينكس أو أردت الاستخدام التجاري فراجع شروط Premium أو البدائل أولًا."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[README](https://github.com/AaronFeng753/Waifu2x-Extension-GUI#readme) — الميزات والمنصة والخصوصية، قُرئ في 25 ديسمبر 2026",
          "[ملف الترخيص](https://github.com/AaronFeng753/Waifu2x-Extension-GUI/blob/master/LICENSE) — للاستخدام الشخصي فقط، قُرئ في 25 ديسمبر 2026",
          "[سجل التغييرات](https://github.com/AaronFeng753/Waifu2x-Extension-GUI/blob/master/Change_log.md) — ملاحظات 3.144.01 و3.143.01",
          "[الإصدار 3.144.01](https://github.com/AaronFeng753/Waifu2x-Extension-GUI/releases/tag/v3.144.01) — الإصدار المستقر والملفات",
          "[الإصدار 3.144.16 التجريبي](https://github.com/AaronFeng753/Waifu2x-Extension-GUI/releases/tag/v3.144.16-beta) — أحدث إصدار"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[Upscayl](/ar/power-local-llm/upscayl-review) — مكبّر صور مفتوح المصدر.",
          "[Real-ESRGAN](/ar/power-local-llm/real-esrgan-ai-image-upscaler-review) — عائلة النماذج وراء عدة محركات.",
          "[Topaz Video](/ar/power-local-llm/topaz-video-review) — مكبّر فيديو مدفوع.",
          "[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory)"
        ]
      }
    }
  },

  ko: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Image & Video Generation",
    "title": "Waifu2x-Extension-GUI 리뷰: 무료는 개인 사용만",
    "seoTitle": "Waifu2x-Extension-GUI 리뷰: 무료는 개인 사용만",
    "intro": "[Waifu2x-Extension-GUI](https://github.com/AaronFeng753/Waifu2x-Extension-GUI)는 이미지, GIF, 영상을 키우고 영상 프레임을 보간하는 Windows 프로그램입니다. 확인한 최신 안정 버전은 2026년 12월 2일의 3.144.01이며, 2026년 12월 13일에 베타 3.144.16이 나왔습니다. 이 글은 2026년 12월 25일에 읽은 프로젝트의 GitHub 페이지, 릴리스 노트, 변경 기록, 라이선스 파일, 개인정보 안내를 바탕으로 합니다. PromptQuorum은 설치하거나 시험하지 않았고, 프로젝트에는 GitHub 외에 별도 웹사이트가 없습니다.",
    "metaDescription": "Waifu2x-Extension-GUI 리뷰: 로컬 엔진으로 이미지와 영상을 키우는 Windows 프로그램. 무료는 개인 사용만이며 상업적 사용은 Premium 버전이 필요합니다.",
    "twitterDescription": "Waifu2x-Extension-GUI: 라이선스 제한, Windows 전용, 베타 버전, 전송되는 정보를 정리했습니다.",
    "audience": "Windows PC의 그래픽 카드로 사진, 애니메이션, 영상을 키우고 싶은 사람.",
    "readTime": "읽는 시간 약 6분",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "waifu2x extension gui review",
    "targetKeywords": [
      "waifu2x extension gui 리뷰",
      "waifu2x extension gui",
      "waifu2x extension gui 다운로드",
      "waifu2x extension gui 라이선스",
      "waifu2x extension gui 상업적 사용",
      "waifu2x extension gui mac",
      "windows 영상 업스케일 무료"
    ],
    "current_models_mentioned": [
      "Waifu2x",
      "Real-ESRGAN",
      "Real-CUGAN",
      "RIFE",
      "HAT"
    ],
    "current_hardware_mentioned": [
      "Intel",
      "AMD",
      "Nvidia"
    ],
    "leadAnswerBlock": "**[Waifu2x-Extension-GUI](https://github.com/AaronFeng753/Waifu2x-Extension-GUI)는 내 Windows PC에서 이미지, GIF, 영상을 키우고 영상 프레임을 보간합니다.** **라이선스 파일에 따르면 [무료는 개인 사용만](https://github.com/AaronFeng753/Waifu2x-Extension-GUI/blob/master/LICENSE) 가능하며, 상업적 사용에는 Premium 버전이 필요합니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "Waifu2x-Extension-GUI는 무료인가요?",
        "answer": "개인 사용은 무료입니다. 라이선스 파일에는 상업적 사용에 Patreon에서 판매하는 Premium 버전이 필요하다고 적혀 있습니다.",
        "bullets": [
          "버전 3.144.01(안정), 2026년 12월 2일.",
          "Windows x64 패키지만 제공.",
          "Intel, AMD 또는 Nvidia 그래픽이 필요.",
          "최신 릴리스는 베타."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "간단한 답",
        "anchor": "quick-answer"
      },
      {
        "label": "Waifu2x-Extension-GUI를 설치하기 전에",
        "anchor": "before-you-install"
      },
      {
        "label": "Waifu2x-Extension-GUI란?",
        "anchor": "what-is-waifu2x-extension-gui"
      },
      {
        "label": "받는 방법",
        "anchor": "get-it"
      },
      {
        "label": "로컬 AI와 기능",
        "anchor": "key-features"
      },
      {
        "label": "데이터 흐름과 보안",
        "anchor": "privacy"
      },
      {
        "label": "경쟁 제품과 대안",
        "anchor": "vs-alternatives"
      },
      {
        "label": "자주 묻는 질문",
        "anchor": "faq"
      },
      {
        "label": "결론",
        "anchor": "verdict"
      },
      {
        "label": "출처",
        "anchor": "sources"
      },
      {
        "label": "관련 글",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "tldr",
        "title": "요약",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Waifu2x-Extension-GUI는 여러 내장 엔진으로 이미지, GIF, 영상을 키우고 영상 프레임을 보간하는 Windows 프로그램입니다."
          },
          {
            "type": "plain-terms",
            "text": "사진이나 애니메이션 클립, 영상을 끌어다 놓고 엔진과 배율을 고르면 내 그래픽 카드에서 더 큰 버전이 만들어집니다."
          }
        ],
        "items": [
          "최신 안정 버전은 2026년 12월 2일의 3.144.01, 베타는 2026년 12월 13일의 3.144.16.",
          "엔진은 Waifu2x, Real-ESRGAN, Real-CUGAN, RIFE 등이며 3.144.01에서 HAT가 추가됨.",
          "무료는 개인 사용만, 상업적 사용에는 Premium 버전이 필요.",
          "Windows x64 패키지. macOS나 Linux 빌드는 찾지 못했습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "공개된 자료만 바탕으로 합니다. PromptQuorum은 프로그램을 실행하지 않았으므로 속도, 화질, 안정성은 평가하지 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Waifu2x-Extension-GUI를 설치하기 전에",
        "content": "**약 1.5GB를 내려받기 전에 라이선스, Windows 전용 패키지, 베타 표시를 확인하세요.**",
        "items": [
          "**라이선스:** 라이선스 파일에 따르면 무료는 개인 사용만이며, 상업적 사용자는 Patreon의 Premium 버전으로 안내됩니다. Patreon 페이지는 읽지 않았으므로 Premium 가격과 조건은 다루지 않습니다. GitHub API는 이 저장소에 표준 라이선스를 표시하지 않습니다.",
          "**플랫폼과 크기:** README는 Intel, AMD, Nvidia 그래픽을 갖춘 Windows x64 PC용 휴대용 패키지를 안내하며, 릴리스 파일은 약 1.5GB의 7z입니다. macOS나 Linux 빌드는 찾지 못했습니다.",
          "**최신은 베타:** 최신 릴리스 3.144.16은 베타로 표시되어 있고, 안정 버전은 3.144.01입니다.",
          "**백신 경고:** 개발자의 릴리스 노트(중국어)에는 독립 프로젝트라서 일부 백신이 오탐할 수 있다고 적혀 있습니다. 프로젝트의 릴리스 페이지에서만 내려받으세요.",
          "**유지 관리:** GitHub에는 열린 이슈가 94개 있으며, 확인한 최신 6개는 기능 제안이었습니다."
        ]
      },
      "overview": {
        "id": "what-is-waifu2x-extension-gui",
        "title": "Waifu2x-Extension-GUI란?",
        "content": [
          "**이미지, GIF, 영상을 위한 여러 확대 엔진과 프레임 보간 엔진을 묶은 그래픽 인터페이스입니다.** README에 따르면 정지 이미지, 움직이는 GIF, APNG, WebP, 영상을 처리하며, 한 번의 클릭으로 옵션을 정하는 프리셋이 있습니다.",
          "README에 따르면 확대 뒤 영상 프레임을 보간할 수 있고, 모든 내장 엔진에서 여러 GPU를 지원하며, 영어, 중국어 간체·번체, 일본어, 스페인어 화면을 제공합니다. 변경 기록에는 3.144.01에서 한국어 언어 팩이 추가되었다고 나옵니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": [
          "**GitHub 릴리스 페이지에서 휴대용 패키지를 내려받아 압축을 풀고 실행합니다.**"
        ],
        "columns": [
          "방법",
          "받는 곳"
        ],
        "rows": [
          {
            "방법": "공식 페이지",
            "받는 곳": "[GitHub 프로젝트 페이지](https://github.com/AaronFeng753/Waifu2x-Extension-GUI) (별도 웹사이트는 없습니다)"
          },
          {
            "방법": "다운로드",
            "받는 곳": "[최신 릴리스](https://github.com/AaronFeng753/Waifu2x-Extension-GUI/releases/latest): Windows x64용 7z, 약 1.5GB"
          },
          {
            "방법": "베타 빌드",
            "받는 곳": "[릴리스 목록](https://github.com/AaronFeng753/Waifu2x-Extension-GUI/releases): 3.144.16은 베타로 표시"
          },
          {
            "방법": "Premium 버전(상업적 사용)",
            "받는 곳": "[Patreon](https://patreon.com/aaronfeng), README에서 링크. 이번 리뷰에서는 읽지 않음"
          },
          {
            "방법": "변경 기록",
            "받는 곳": "[Change_log.md](https://github.com/AaronFeng753/Waifu2x-Extension-GUI/blob/master/Change_log.md)"
          }
        ],
        "note": "설치 단계는 설명되어 있지 않고, README는 압축을 풀고 실행하라고 합니다. 직접 실행하지 않았으므로 첫 설정에 걸리는 시간은 알 수 없습니다."
      },
      "features": {
        "id": "key-features",
        "title": "로컬 AI와 기능",
        "content": [
          "**프로젝트 자체의 설명이며 직접 시험하지 않았습니다.**"
        ],
        "items": [
          "**엔진.** README에는 Waifu2x, SRMD, RealSR, Real-ESRGAN, Real-CUGAN, Anime4K, ACNet, RTX Video Super Resolution이 나오고, 2026년 12월 2일부터는 이미지만 처리하는 HAT도 추가되었습니다.",
          "**프레임 보간.** 영상에 프레임을 더하는 엔진으로 RIFE, CAIN, DAIN, IFRNet이 나옵니다.",
          "**속도.** 변경 기록에 따르면 Turbo Video는 프레임을 파이프라인으로 바로 흘려 보내 Real-ESRGAN 영상 확대가 2.2배 빨라집니다. 개발자의 주장이며 확인하지 않았습니다.",
          "**하드웨어.** README는 AMD, Nvidia, Intel GPU를 지원하며 AMD RX 550, GeForce RTX 3060과 4060, Intel UHD 620에서 시험했다고 적고 있습니다.",
          "**콘텐츠.** README는 2D 애니메이션과 일상적인 사진·영상을 지원한다고 적고 있습니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 보안",
        "content": [
          "**README의 개인정보 안내는 이 프로그램이 아무것도 업로드하지 않으며 서버도 없다고 말합니다.** 업데이트 확인과 기부 QR 코드 갱신 때만 인터넷에 연결해 GitHub와 Gitee에서 .ini 파일 2개와 .jpg 파일 2개를 내려받습니다. Ban Gitee 설정으로 Gitee 다운로드를 끌 수 있습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum은 네트워크 트래픽이나 내려받은 파일을 검사하지 않았습니다. 확대하는 자료를 처리할 권리가 있는지 확인하세요. 법률 자문이 아닙니다."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "경쟁 제품과 대안",
        "itemHeadings": true,
        "columns": [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "핵심 차이"
        ],
        "rows": [
          {
            "앱": "[Upscayl](/ko/power-local-llm/upscayl-review)",
            "플랫폼": "Windows, macOS, Linux",
            "가격 / 라이선스": "무료 / AGPL-3.0",
            "핵심 차이": "Real-ESRGAN 기반의 오픈소스 이미지 업스케일러"
          },
          {
            "앱": "[Real-ESRGAN](/ko/power-local-llm/real-esrgan-ai-image-upscaler-review)",
            "플랫폼": "Windows, Linux, macOS",
            "가격 / 라이선스": "무료 / BSD-3-Clause",
            "핵심 차이": "이 프로그램도 엔진으로 제공하는 모델 계열"
          },
          {
            "앱": "[Topaz Video](/ko/power-local-llm/topaz-video-review)",
            "플랫폼": "Windows, macOS",
            "가격 / 라이선스": "유료 구독 / 비공개 소스",
            "핵심 차이": "상용 영상 업스케일러"
          }
        ],
        "note": "당사 리뷰에서 가져온 짧은 설명이며, 나란히 시험한 제품은 없습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "유료 작업에 써도 되나요?",
            "a": "무료 라이선스로는 안 됩니다. 라이선스 파일은 무료 사용을 개인 사용으로 한정하고 상업적 사용자에게 Premium 버전을 안내합니다."
          },
          {
            "q": "인터넷 연결이 필요한가요?",
            "a": "개인정보 안내에 따르면 업데이트 확인과 기부 QR 코드 때만 연결합니다."
          },
          {
            "q": "Mac이나 Linux 버전이 있나요?",
            "a": "README가 안내하는 것은 Windows x64 패키지이며, macOS나 Linux 빌드는 찾지 못했습니다."
          },
          {
            "q": "애니메이션에도 쓸 수 있나요?",
            "a": "README는 2D 애니메이션을 지원하는 이미지 스타일로, Waifu2x와 Anime4K를 엔진으로 꼽습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "Waifu2x-Extension-GUI는 개인 프로젝트에서 확대와 프레임 보간을 한 프로그램으로 처리하고 싶고, 1.5GB 다운로드와 독자 라이선스를 받아들일 수 있는 Windows 사용자에게 맞습니다. macOS나 Linux가 필요하거나 상업적으로 쓰려면 먼저 Premium 조건이나 대안을 확인하세요."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[README](https://github.com/AaronFeng753/Waifu2x-Extension-GUI#readme) — 기능, 플랫폼, 개인정보 안내. 2026년 12월 25일 열람",
          "[라이선스 파일](https://github.com/AaronFeng753/Waifu2x-Extension-GUI/blob/master/LICENSE) — 개인 사용만. 2026년 12월 25일 열람",
          "[변경 기록](https://github.com/AaronFeng753/Waifu2x-Extension-GUI/blob/master/Change_log.md) — 3.144.01과 3.143.01 노트",
          "[릴리스 3.144.01](https://github.com/AaronFeng753/Waifu2x-Extension-GUI/releases/tag/v3.144.01) — 안정 버전과 파일",
          "[릴리스 3.144.16 베타](https://github.com/AaronFeng753/Waifu2x-Extension-GUI/releases/tag/v3.144.16-beta) — 최신 릴리스"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Upscayl](/ko/power-local-llm/upscayl-review) — 오픈소스 이미지 업스케일러.",
          "[Real-ESRGAN](/ko/power-local-llm/real-esrgan-ai-image-upscaler-review) — 여러 엔진의 바탕이 된 모델 계열.",
          "[Topaz Video](/ko/power-local-llm/topaz-video-review) — 유료 영상 업스케일러.",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory)"
        ]
      }
    }
  },

}
