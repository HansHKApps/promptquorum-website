// NextGenUp Review: free MIT upscaler and media toolbox that runs on the device
// Slug: nextgenup-review
// Sources (all read 2026-12-25, no hands-on testing): matily.org/nextgenup, Android privacy policy, Google Play listing,
// github.com/riponcm/nextgenUp (README, release v1.3.0, nextgenup-server.spec, app.py, ai_engine.py). No founder badge.
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  "en": {
    "originalSource": "https://matily.org/nextgenup/",
    "nugget": {
      "angle": "one free app for 4K video upscaling, photo cleanup and vocal splitting on your own device",
      "fact": "Per the maker, NextGenUp upscales images to 8K and video to 4K, and removes backgrounds and vocals, running on your own machine.",
      "sourceUrl": "https://github.com/riponcm/nextgenUp#readme",
      "readDate": "2027-01-01"
    },
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Image & Video Generation",
    "title": "NextGenUp Review: Free 4K Video Upscaling on Your Device",
    "seoTitle": "NextGenUp Review: Free 4K Video Upscaling on Your Device",
    "intro": "NextGenUp is a free, MIT-licensed upscaler and media toolbox from matily.org for Windows, macOS, Linux and Android, which the maker says processes files on your own device. Latest release: version 1.4.1 on 26 December 2026.",
    "metaDescription": "NextGenUp is a free MIT app that upscales images to 8K and video to 4K on your own computer, with vocal, noise and photo tools. Setup and requirements.",
    "twitterDescription": "NextGenUp review: free 4K video upscaling, photo cleanup and vocal splitting on your own device.",
    "audience": "People who want to upscale or clean up photos, video and audio on their own computer or phone and want to know the limits first.",
    "readTime": "6 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "nextgenup",
    "targetKeywords": [
      "nextgenup",
      "nextgenup review",
      "free ai upscaler open source",
      "nextgenup face restoration",
      "local video upscaler 4k",
      "topaz alternative free"
    ],
    "leadAnswerBlock": "**NextGenUp is a free app that upscales images to 8K and video to 4K on your own computer, according to its maker.** The same window also removes backgrounds, colorizes old photos and splits vocals from songs.",
    "quickAnswerTop": {
      "en": {
        "question": "What can NextGenUp do on your own computer?",
        "answer": "Per the maker it upscales images to 8K and video to 4K locally, and also cleans photos and audio. On desktop, face restoration needs one model file that you add yourself.",
        "bullets": [
          "Free under MIT, with no account.",
          "Image upscaling up to 8K and video up to 4K, per the maker.",
          "Some models download once on first use.",
          "No iPhone or iPad app yet."
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "Quick Answer",
        "anchor": "quick-answer"
      },
      {
        "label": "Before You Install NextGenUp",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is NextGenUp?",
        "anchor": "what-is-nextgenup"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "Requirements",
        "anchor": "requirements"
      },
      {
        "label": "How to Set Up NextGenUp",
        "anchor": "setup"
      },
      {
        "label": "Local Model Support",
        "anchor": "local-models"
      },
      {
        "label": "Usage Examples",
        "anchor": "usage-examples"
      },
      {
        "label": "Common Mistakes",
        "anchor": "common-mistakes"
      },
      {
        "label": "Features Confirmed by the Sources",
        "anchor": "key-features"
      },
      {
        "label": "Data Flow and Privacy",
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
            "text": "NextGenUp is a free, open-source app that upscales and cleans photos, video and audio on your own device, according to its maker."
          },
          {
            "type": "plain-terms",
            "text": "You drop in a file, choose a tool such as upscaling or vocal removal, and the app writes a new file without sending yours to a server."
          }
        ],
        "items": [
          "Version 1.4.1, released 26 December 2026.",
          "Licence: MIT; bundled FFmpeg keeps its own GPL licence.",
          "Desktop installers for Windows, macOS and Linux, plus an Android app on Google Play.",
          "The release notes say the Windows and Mac installers are code-signed, and the Mac apps notarized.",
          "The face restoration model is a manual add-on on desktop."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Based on the website, repository and store listing, read on 1 January 2027. Not hands-on tested by PromptQuorum."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install NextGenUp",
        "content": "**Face restoration on desktop needs a model file that the installer does not contain.**",
        "items": [
          "Faces: the [build file](https://github.com/riponcm/nextgenUp/blob/main/nextgenup-server.spec) states that the GFPGAN model is deliberately not bundled, although the website says it is.",
          "Speed: the website says GPU acceleration is used when available, but the server-side AI tools in the source read here request only the CPU. Browser modes can use WebGPU.",
          "Downloads: tools such as background removal (about 224 MB) and the eraser (about 208 MB) fetch their model on first use.",
          "Network use: the self-hosted web mode listens on all network interfaces by default, and we found no password or login option in its code.",
          "Alternatives: [Upscayl](/power-local-llm/upscayl-review), [LocalSR](/power-local-llm/localsr-review) or [chaiNNer](/power-local-llm/chainner-review), all free and open source."
        ],
        "note": "Read on 1 January 2027."
      },
      "overview": {
        "id": "what-is-nextgenup",
        "title": "What Is NextGenUp?",
        "content": [
          "**NextGenUp is one app that bundles image and video upscaling with restoration and audio tools.** It offers background removal, denoise and deblur, an object eraser, old photo colorizing, vocal and noise removal, mastering and a tag editor.",
          "The maker is Ripon Chandra Malo, who publishes it under matily.org. The policy read here names no country."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**Download NextGenUp from the [official page](https://matily.org/nextgenup/) or the releases page on GitHub; it is free.**"
        ],
        "columns": [
          "Option",
          "Details"
        ],
        "rows": [
          {
            "Option": "Windows",
            "Details": "[Setup EXE or MSI](https://github.com/riponcm/nextgenUp/releases/latest); Windows 10 or 11, 64-bit"
          },
          {
            "Option": "macOS",
            "Details": "[DMG for Apple silicon or Intel](https://github.com/riponcm/nextgenUp/releases/latest)"
          },
          {
            "Option": "Linux",
            "Details": "[AppImage, .deb or Fedora rpm](https://github.com/riponcm/nextgenUp/releases/latest)"
          },
          {
            "Option": "Android",
            "Details": "[Google Play](https://play.google.com/store/apps/details?id=org.matily.nextgenup)"
          },
          {
            "Option": "Website",
            "Details": "[matily.org/nextgenup](https://matily.org/nextgenup/)"
          },
          {
            "Option": "Privacy policy",
            "Details": "[Android privacy policy](https://matily.org/nextgenup/privacy-policy-android); no separate desktop policy was found"
          },
          {
            "Option": "Source code",
            "Details": "[GitHub repository](https://github.com/riponcm/nextgenUp)"
          }
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "Requirements",
        "content": [
          "**No minimum RAM or graphics memory is published.**"
        ],
        "columns": [
          "Item",
          "What the sources say"
        ],
        "rows": [
          {
            "Item": "Desktop",
            "What the sources say": "Windows 10 or 11 (64-bit), macOS (Apple silicon or Intel) or Linux"
          },
          {
            "Item": "Graphics card",
            "What the sources say": "Not required; the maker says it runs on the CPU"
          },
          {
            "Item": "Downloads",
            "What the sources say": "Optional models from about 8 MB to 224 MB; GFPGAN about 340 MB, added by hand"
          },
          {
            "Item": "Upload limit",
            "What the sources say": "2 GB per file"
          },
          {
            "Item": "Self-hosted web app",
            "What the sources say": "Python 3.10 to 3.13 and FFmpeg"
          }
        ]
      },
      "setup": {
        "id": "setup",
        "title": "How to Set Up NextGenUp",
        "content": [
          "**From download to first result:**"
        ],
        "numberedItems": [
          "Download the installer for your system from the [releases page](https://github.com/riponcm/nextgenUp/releases/latest).",
          "Windows: run the Setup EXE; SmartScreen can still show a notice. Mac: pick the Apple silicon or Intel DMG and click Open at first launch.",
          "Linux: make the AppImage executable with `chmod +x`, or use the .deb or rpm.",
          "Open a tool, drop in a file and press the action button; a missing model downloads once.",
          "For desktop face restoration, put `GFPGANv1.4.onnx` into the app-data `models/` folder."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Local Model Support",
        "items": [
          "**Bundled:** Real-ESRGAN (about 5 MB) and the YuNet face detector.",
          "**Downloaded on first use:** for example BiRefNet-lite (about 224 MB) for backgrounds, LaMa (about 208 MB) for erasing and Kim Vocal 2 (about 67 MB) for vocals.",
          "**Added by hand:** GFPGAN v1.4 (about 340 MB) for faces."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Usage Examples",
        "items": [
          "**Upscale an old video to 4K** in Basic mode (FFmpeg) or Pro mode (Real-ESRGAN, frame by frame).",
          "**Restore a family photo:** colorize, restore faces and enhance in one pass.",
          "**Make a karaoke track** with the vocal remover.",
          "**Process a folder** of images and export them as a zip."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "items": [
          "**Expecting face restoration right away** on desktop: the model file is missing until you add it.",
          "**Running the web app on a shared network.** From source it listens on all interfaces by default; set `NEXTGENUP_HOST=127.0.0.1` for your machine only.",
          "**Staying on an old Mac build.** The [README](https://github.com/riponcm/nextgenUp#readme) says versions up to 1.2.1 had start problems on Apple silicon; use a current release.",
          "**Expecting fast results on a processor alone:** the server-side models here run on the CPU."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Features Confirmed by the Sources",
        "content": [
          "**These are the functions the maker describes.**"
        ],
        "items": [
          "**Image upscaling** in four modes (Quick, Quality, Enhance, Ultra) up to 8K.",
          "**Video upscaling** to 4K, either FFmpeg-based or frame by frame with Real-ESRGAN.",
          "**Cleanup tools:** background removal, denoise, deblur, object eraser and old photo restore.",
          "**Audio tools:** vocal remover, noise remover, mastering and tag editor.",
          "**Batch processing** for folders of images and several videos.",
          "**Saving:** finished results are copied to Documents/NextGenUp by default."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**The maker says files are processed locally, with no telemetry or analytics on the desktop.** The [Android privacy policy](https://matily.org/nextgenup/privacy-policy-android), last updated 11 November 2026, says the app collects no data.",
          "Network traffic that the sources describe: model downloads from GitHub or Hugging Face, and the desktop update check on launch. Files left in the app data folder are removed after 24 hours."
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
            "Platforms": "Mac, Windows, Linux",
            "Price / license": "Free / AGPL-3.0",
            "Key difference": "Focused image upscaler for the desktop; no video or audio tools listed here"
          },
          {
            "App": "[LocalSR](/power-local-llm/localsr-review)",
            "Platforms": "Mac, Windows, Linux, iOS, Android (beta)",
            "Price / license": "Free / AGPL-3.0",
            "Key difference": "Upscaler that also covers iOS and, in beta, Android"
          },
          {
            "App": "[chaiNNer](/power-local-llm/chainner-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / license": "Free / GPL-3.0",
            "Key difference": "Node-based image processing for building your own pipelines"
          }
        ],
        "note": "Check each project's page for current details."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is NextGenUp free?",
            "a": "Yes, the maker publishes it under the MIT licence with no subscription, account or watermark."
          },
          {
            "q": "Does NextGenUp need a GPU?",
            "a": "No. The maker says it runs on the CPU. No speed figures are published."
          },
          {
            "q": "Is there an iPhone app?",
            "a": "Not yet. The README says iPhone and iPad are coming soon; Android is on Google Play."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "NextGenUp packs image, video and audio tools into one free MIT app with signed desktop installers, and it suits people who want one offline toolbox. For face restoration on desktop, add the GFPGAN model file by hand. If you only upscale images, a narrower tool may be enough."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[NextGenUp website](https://matily.org/nextgenup/) — product claims and platform list, read 1 January 2027.",
          "[README](https://github.com/riponcm/nextgenUp) — features, models and requirements, read 1 January 2027.",
          "[Release v1.4.1](https://github.com/riponcm/nextgenUp/releases/tag/v1.4.1) — release notes and files, 26 December 2026.",
          "[Build file nextgenup-server.spec](https://github.com/riponcm/nextgenUp/blob/main/nextgenup-server.spec) — the statement that GFPGAN is not bundled.",
          "[Server code app.py](https://github.com/riponcm/nextgenUp/blob/main/app.py) — the default network address of the web mode.",
          "[Android privacy policy](https://matily.org/nextgenup/privacy-policy-android) — what the Android app does with data.",
          "[Google Play listing](https://play.google.com/store/apps/details?id=org.matily.nextgenup) — Android distribution."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Upscayl Review](/power-local-llm/upscayl-review) — free desktop AI upscaling",
          "[LocalSR Review](/power-local-llm/localsr-review) — free upscaler for desktop and phone",
          "[chaiNNer Review](/power-local-llm/chainner-review) — node-based image processing",
          "[Local AI Software Directory](/directory) — the full catalogue of local AI tools"
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "NextGenUp Review: Free 4K Video Upscaling on Your Device",
      "description": "NextGenUp is a free MIT app that upscales images to 8K and video to 4K on your own computer, with vocal, noise and photo tools. Setup and requirements.",
      "url": "https://www.promptquorum.com/power-local-llm/nextgenup-review",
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
      "about": [
        {
          "@type": "SoftwareApplication",
          "name": "NextGenUp",
          "operatingSystem": "macOS, Windows, Linux, Android",
          "softwareVersion": "1.3.0",
          "url": "https://matily.org/nextgenup/",
          "applicationCategory": "MultimediaApplication"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/nextgenup-review"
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
          "name": "NextGenUp Review: Free Local AI Upscaler and Media Tools",
          "item": "https://www.promptquorum.com/power-local-llm/nextgenup-review"
        }
      ]
    }
  },
  "de": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Image & Video Generation",
    "title": "NextGenUp Review: Gratis 4K-Upscaling auf Ihrem Gerät",
    "seoTitle": "NextGenUp Review: Gratis 4K-Upscaling auf Ihrem Gerät",
    "intro": "NextGenUp ist ein kostenloser Upscaler und Medienwerkzeugkasten unter MIT-Lizenz von matily.org für Windows, macOS, Linux und Android, der laut Entwickler Dateien auf dem eigenen Gerät verarbeitet. Neueste Version: 1.4.1 vom 26. Dezember 2026.",
    "metaDescription": "NextGenUp ist eine kostenlose MIT-App, die Bilder auf 8K und Videos auf 4K auf dem eigenen Rechner skaliert, mit Vocal-, Rausch- und Fototools.",
    "twitterDescription": "NextGenUp Review: kostenloses 4K-Upscaling, Fotobereinigung und Stimmtrennung auf dem eigenen Gerät.",
    "audience": "Alle, die Fotos, Videos und Ton auf dem eigenen Rechner oder Handy verbessern und vorher die Grenzen kennen möchten.",
    "readTime": "6 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "nextgenup",
    "targetKeywords": [
      "nextgenup",
      "nextgenup test",
      "kostenloser ki upscaler open source",
      "nextgenup gesichtsrestaurierung",
      "lokaler video upscaler 4k",
      "topaz alternative kostenlos"
    ],
    "leadAnswerBlock": "**NextGenUp ist eine kostenlose App, die laut Entwickler Bilder auf 8K und Videos auf 4K auf dem eigenen Rechner hochskaliert.** Dasselbe Fenster entfernt Hintergründe, koloriert alte Fotos und trennt Gesang von Songs.",
    "quickAnswerTop": {
      "de": {
        "question": "Was kann NextGenUp auf dem eigenen Rechner?",
        "answer": "Laut Entwickler skaliert es Bilder lokal auf 8K und Videos auf 4K und bereinigt Fotos und Audio. Für die Gesichtsrestaurierung am Desktop legen Sie eine Modelldatei selbst ab.",
        "bullets": [
          "Kostenlos unter MIT, ohne Konto.",
          "Bilder laut Entwickler bis 8K, Videos bis 4K.",
          "Einige Modelle werden beim ersten Gebrauch einmal geladen.",
          "Noch keine App für iPhone oder iPad."
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "Kurzantwort",
        "anchor": "quick-answer"
      },
      {
        "label": "Bevor Sie NextGenUp installieren",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist NextGenUp?",
        "anchor": "what-is-nextgenup"
      },
      {
        "label": "Bezugsquelle",
        "anchor": "get-it"
      },
      {
        "label": "Voraussetzungen",
        "anchor": "requirements"
      },
      {
        "label": "NextGenUp einrichten",
        "anchor": "setup"
      },
      {
        "label": "Unterstützung für lokale Modelle",
        "anchor": "local-models"
      },
      {
        "label": "Anwendungsbeispiele",
        "anchor": "usage-examples"
      },
      {
        "label": "Häufige Fehler",
        "anchor": "common-mistakes"
      },
      {
        "label": "Von den Quellen bestätigte Funktionen",
        "anchor": "key-features"
      },
      {
        "label": "Datenfluss und Datenschutz",
        "anchor": "privacy"
      },
      {
        "label": "Wettbewerber und Alternativen",
        "anchor": "vs-alternatives"
      },
      {
        "label": "Häufig gestellte Fragen",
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
            "text": "NextGenUp ist eine kostenlose Open-Source-App, die laut Entwickler Fotos, Videos und Ton auf dem eigenen Gerät hochskaliert und bereinigt."
          },
          {
            "type": "plain-terms",
            "text": "Sie legen eine Datei ab, wählen ein Werkzeug wie Hochskalieren oder Gesang entfernen, und die App erzeugt eine neue Datei, ohne Ihre auf einen Server zu senden."
          }
        ],
        "items": [
          "Version 1.4.1, veröffentlicht am 26. Dezember 2026.",
          "Lizenz: MIT; das mitgelieferte FFmpeg behält seine GPL-Lizenz.",
          "Desktop-Installer für Windows, macOS und Linux sowie eine Android-App bei Google Play.",
          "Laut Release-Notizen sind die Installer für Windows und Mac code-signiert und die Mac-Apps notarisiert.",
          "Das Modell zur Gesichtsrestaurierung muss am Desktop von Hand ergänzt werden."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Grundlage sind Website, Repository und Store-Eintrag, gelesen am 1. Januar 2027. Von PromptQuorum nicht selbst ausprobiert."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Bevor Sie NextGenUp installieren",
        "content": "**Die Gesichtsrestaurierung am Desktop braucht eine Modelldatei, die im Installer fehlt.**",
        "items": [
          "Gesichter: Laut [Build-Datei](https://github.com/riponcm/nextgenUp/blob/main/nextgenup-server.spec) wird das GFPGAN-Modell bewusst nicht mitgeliefert, obwohl die Website es so darstellt.",
          "Tempo: Laut Website wird die GPU genutzt, wenn vorhanden, doch die serverseitigen KI-Werkzeuge im gelesenen Quellcode fordern nur die CPU an. Die Browser-Modi können WebGPU verwenden.",
          "Downloads: Werkzeuge wie Hintergrundentfernung (rund 224 MB) und Radierer (rund 208 MB) laden ihr Modell beim ersten Gebrauch.",
          "Netzwerk: Der selbst gehostete Web-Modus lauscht standardmäßig auf allen Netzwerkschnittstellen, und im Code fanden wir keine Passwort- oder Login-Option.",
          "Alternativen: [Upscayl](/de/power-local-llm/upscayl-review), [LocalSR](/de/power-local-llm/localsr-review) oder [chaiNNer](/de/power-local-llm/chainner-review), alle kostenlos und Open Source."
        ],
        "note": "Gelesen am 1. Januar 2027."
      },
      "overview": {
        "id": "what-is-nextgenup",
        "title": "Was ist NextGenUp?",
        "content": [
          "**NextGenUp ist eine App, die Bild- und Video-Upscaling mit Restaurierungs- und Audiowerkzeugen bündelt.** Dazu gehören Hintergrundentfernung, Entrauschen und Entschärfen, ein Objektradierer, das Kolorieren alter Fotos, Gesangs- und Rauschentfernung, Mastering und ein Tag-Editor.",
          "Entwickler ist Ripon Chandra Malo, der die App unter matily.org veröffentlicht. Die gelesene Richtlinie nennt kein Land."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquelle",
        "content": [
          "**Laden Sie NextGenUp von der [offiziellen Seite](https://matily.org/nextgenup/) oder der Releases-Seite auf GitHub; die App ist kostenlos.**"
        ],
        "columns": [
          "Option",
          "Details"
        ],
        "rows": [
          {
            "Option": "Windows",
            "Details": "[Setup-EXE oder MSI](https://github.com/riponcm/nextgenUp/releases/latest); Windows 10 oder 11, 64-Bit"
          },
          {
            "Option": "macOS",
            "Details": "[DMG für Apple Silicon oder Intel](https://github.com/riponcm/nextgenUp/releases/latest)"
          },
          {
            "Option": "Linux",
            "Details": "[AppImage, .deb oder Fedora-rpm](https://github.com/riponcm/nextgenUp/releases/latest)"
          },
          {
            "Option": "Android",
            "Details": "[Google Play](https://play.google.com/store/apps/details?id=org.matily.nextgenup)"
          },
          {
            "Option": "Website",
            "Details": "[matily.org/nextgenup](https://matily.org/nextgenup/)"
          },
          {
            "Option": "Datenschutz",
            "Details": "[Datenschutzrichtlinie für Android](https://matily.org/nextgenup/privacy-policy-android); eine eigene für den Desktop fanden wir nicht"
          },
          {
            "Option": "Quellcode",
            "Details": "[GitHub-Repository](https://github.com/riponcm/nextgenUp)"
          }
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "Voraussetzungen",
        "content": [
          "**Ein Mindestwert für RAM oder Grafikspeicher ist nicht veröffentlicht.**"
        ],
        "columns": [
          "Punkt",
          "Laut Quellen"
        ],
        "rows": [
          {
            "Punkt": "Desktop",
            "Laut Quellen": "Windows 10 oder 11 (64-Bit), macOS (Apple Silicon oder Intel) oder Linux"
          },
          {
            "Punkt": "Grafikkarte",
            "Laut Quellen": "Nicht nötig; laut Entwickler läuft die App auf der CPU"
          },
          {
            "Punkt": "Downloads",
            "Laut Quellen": "Optionale Modelle von rund 8 MB bis 224 MB; GFPGAN rund 340 MB, von Hand ergänzt"
          },
          {
            "Punkt": "Upload-Grenze",
            "Laut Quellen": "2 GB pro Datei"
          },
          {
            "Punkt": "Selbst gehostete Web-App",
            "Laut Quellen": "Python 3.10 bis 3.13 und FFmpeg"
          }
        ]
      },
      "setup": {
        "id": "setup",
        "title": "NextGenUp einrichten",
        "content": [
          "**Vom Download zum ersten Ergebnis:**"
        ],
        "numberedItems": [
          "Den Installer für Ihr System von der [Release-Seite](https://github.com/riponcm/nextgenUp/releases/latest) laden.",
          "Windows: Setup-EXE ausführen; SmartScreen kann noch warnen. Mac: DMG für Apple Silicon oder Intel wählen und beim ersten Start auf Öffnen klicken.",
          "Linux: AppImage mit `chmod +x` ausführbar machen oder .deb bzw. rpm nutzen.",
          "Werkzeug öffnen, Datei hineinziehen, Aktion starten; ein fehlendes Modell wird einmal geladen.",
          "Für Gesichtsrestaurierung am Desktop `GFPGANv1.4.onnx` in den Ordner `models/` der App-Daten legen."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Unterstützung für lokale Modelle",
        "items": [
          "**Mitgeliefert:** Real-ESRGAN (rund 5 MB) und der Gesichtsdetektor YuNet.",
          "**Beim ersten Einsatz geladen:** etwa BiRefNet-lite (rund 224 MB) für Hintergründe, LaMa (rund 208 MB) zum Entfernen und Kim Vocal 2 (rund 67 MB) für Gesang.",
          "**Selbst hinzufügen:** GFPGAN v1.4 (rund 340 MB) für Gesichter."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Anwendungsbeispiele",
        "items": [
          "**Altes Video auf 4K bringen**, im Modus Basic (FFmpeg) oder Pro (Real-ESRGAN, Bild für Bild).",
          "**Familienfoto restaurieren:** kolorieren, Gesichter restaurieren und verbessern in einem Durchgang.",
          "**Karaoke-Spur erzeugen** mit dem Vocal Remover.",
          "**Einen Ordner** mit Bildern verarbeiten und als Zip exportieren."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "items": [
          "**Gesichtsrestaurierung sofort erwarten:** Am Desktop fehlt die Modelldatei, bis Sie sie ablegen.",
          "**Web-App im gemeinsamen Netz starten.** Aus dem Quellcode lauscht sie standardmäßig auf allen Schnittstellen; `NEXTGENUP_HOST=127.0.0.1` beschränkt sie auf Ihren Rechner.",
          "**Bei einer alten Mac-Version bleiben.** Laut [README](https://github.com/riponcm/nextgenUp#readme) hatten Versionen bis 1.2.1 Startprobleme auf Apple Silicon; nutzen Sie ein aktuelles Release.",
          "**Hohes Tempo nur mit Prozessor erwarten:** Die serverseitigen Modelle laufen hier auf der CPU."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Von den Quellen bestätigte Funktionen",
        "content": [
          "**Diese Funktionen beschreibt der Entwickler.**"
        ],
        "items": [
          "**Bild-Upscaling** in vier Modi (Quick, Quality, Enhance, Ultra) bis 8K.",
          "**Video-Upscaling** auf 4K, entweder über FFmpeg oder Bild für Bild mit Real-ESRGAN.",
          "**Bereinigung:** Hintergrundentfernung, Entrauschen, Entschärfen, Objektradierer und Restaurierung alter Fotos.",
          "**Audio:** Gesangsentfernung, Rauschentfernung, Mastering und Tag-Editor.",
          "**Stapelverarbeitung** für Bildordner und mehrere Videos.",
          "**Speichern:** Fertige Ergebnisse landen standardmäßig in Documents/NextGenUp."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Laut Entwickler werden Dateien lokal verarbeitet, am Desktop ohne Telemetrie oder Analyse.** Die [Android-Datenschutzrichtlinie](https://matily.org/nextgenup/privacy-policy-android), Stand 11. November 2026, gibt an, dass die App keine Daten erhebt.",
          "Beschriebener Netzwerkverkehr: Modell-Downloads von GitHub oder Hugging Face und die Update-Prüfung der Desktop-App beim Start. Im App-Datenordner verbliebene Dateien werden nach 24 Stunden entfernt."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Wettbewerber und Alternativen",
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
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / AGPL-3.0",
            "Wichtigster Unterschied": "Auf Bilder ausgerichteter Desktop-Upscaler; Video- oder Audiowerkzeuge sind hier nicht genannt"
          },
          {
            "App": "[LocalSR](/de/power-local-llm/localsr-review)",
            "Plattformen": "Mac, Windows, Linux, iOS, Android (beta)",
            "Preis / Lizenz": "Kostenlos / AGPL-3.0",
            "Wichtigster Unterschied": "Upscaler auch für iOS und als Beta für Android"
          },
          {
            "App": "[chaiNNer](/de/power-local-llm/chainner-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / GPL-3.0",
            "Wichtigster Unterschied": "Knotenbasierte Bildverarbeitung für eigene Abläufe"
          }
        ],
        "note": "Prüfen Sie die Projektseiten auf aktuelle Angaben."
      },
      "faq": {
        "id": "faq",
        "title": "Häufig gestellte Fragen",
        "faqs": [
          {
            "q": "Ist NextGenUp kostenlos?",
            "a": "Ja, der Entwickler veröffentlicht die App unter MIT-Lizenz ohne Abo, Konto oder Wasserzeichen."
          },
          {
            "q": "Braucht NextGenUp eine GPU?",
            "a": "Nein. Laut Entwickler läuft sie auf der CPU. Tempoangaben sind nicht veröffentlicht."
          },
          {
            "q": "Gibt es eine iPhone-App?",
            "a": "Noch nicht. Laut README folgen iPhone und iPad; die Android-App gibt es bei Google Play."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "NextGenUp bündelt Bild-, Video- und Audiowerkzeuge in einer kostenlosen MIT-App mit signierten Desktop-Installern und passt zu allen, die einen Offline-Werkzeugkasten wollen. Für Gesichtsrestaurierung am Desktop legen Sie die GFPGAN-Modelldatei selbst ab. Wer nur Bilder skaliert, kommt mit einem schlankeren Werkzeug aus."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[NextGenUp website](https://matily.org/nextgenup/) — Produktangaben und Plattformen, gelesen am 1. Januar 2027.",
          "[README](https://github.com/riponcm/nextgenUp) — Funktionen, Modelle und Voraussetzungen, gelesen am 1. Januar 2027.",
          "[Release v1.4.1](https://github.com/riponcm/nextgenUp/releases/tag/v1.4.1) — Release-Notizen und Dateien, 26. Dezember 2026.",
          "[Build file nextgenup-server.spec](https://github.com/riponcm/nextgenUp/blob/main/nextgenup-server.spec) — Aussage, dass GFPGAN nicht mitgeliefert wird.",
          "[Server code app.py](https://github.com/riponcm/nextgenUp/blob/main/app.py) — Standard-Netzwerkadresse des Web-Modus.",
          "[Android privacy policy](https://matily.org/nextgenup/privacy-policy-android) — Umgang der Android-App mit Daten.",
          "[Google Play listing](https://play.google.com/store/apps/details?id=org.matily.nextgenup) — Android-Vertrieb."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterführende Artikel",
        "items": [
          "[Upscayl im Test](/de/power-local-llm/upscayl-review) — kostenloses KI-Upscaling für den Desktop",
          "[LocalSR im Test](/de/power-local-llm/localsr-review) — kostenloser Upscaler für Desktop und Handy",
          "[chaiNNer im Test](/de/power-local-llm/chainner-review) — knotenbasierte Bildverarbeitung",
          "[Verzeichnis lokaler KI-Software](/de/directory) — alle lokalen KI-Werkzeuge im Überblick"
        ]
      }
    }
  },
  "fr": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Image & Video Generation",
    "title": "NextGenUp Review : vidéo 4K gratuite sur votre appareil",
    "seoTitle": "NextGenUp Review : vidéo 4K gratuite sur votre appareil",
    "intro": "NextGenUp est un agrandisseur et une boîte à outils médias gratuits sous licence MIT, de matily.org, pour Windows, macOS, Linux et Android, qui selon l’auteur traite les fichiers sur votre appareil. Dernière version : 1.4.1, le 26 décembre 2026.",
    "metaDescription": "NextGenUp est une appli MIT gratuite qui agrandit les images en 8K et les vidéos en 4K sur votre ordinateur, avec des outils voix, bruit et photo.",
    "twitterDescription": "NextGenUp Review : agrandissement 4K gratuit, retouche photo et séparation des voix sur votre appareil.",
    "audience": "Les personnes qui veulent agrandir ou nettoyer photos, vidéos et sons sur leur ordinateur ou leur téléphone et en connaître d’abord les limites.",
    "readTime": "6 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "nextgenup",
    "targetKeywords": [
      "nextgenup",
      "avis nextgenup",
      "agrandisseur ia gratuit open source",
      "nextgenup restauration visage",
      "agrandir vidéo 4k en local",
      "alternative gratuite à topaz"
    ],
    "leadAnswerBlock": "**NextGenUp est une appli gratuite qui, selon l’auteur, agrandit les images en 8K et les vidéos en 4K sur votre ordinateur.** La même fenêtre supprime les arrière-plans, colorise les vieilles photos et sépare la voix des morceaux.",
    "quickAnswerTop": {
      "fr": {
        "question": "Que fait NextGenUp sur votre ordinateur ?",
        "answer": "Selon l’auteur, il agrandit localement les images en 8K et les vidéos en 4K et nettoie photos et audio. Sur ordinateur, la restauration des visages demande un fichier de modèle à ajouter vous-même.",
        "bullets": [
          "Gratuit sous licence MIT, sans compte.",
          "Images jusqu’à 8K et vidéo jusqu’à 4K, selon l’auteur.",
          "Certains modèles se téléchargent au premier usage.",
          "Pas encore d’application iPhone ou iPad."
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "Réponse rapide",
        "anchor": "quick-answer"
      },
      {
        "label": "Avant d’installer NextGenUp",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que NextGenUp ?",
        "anchor": "what-is-nextgenup"
      },
      {
        "label": "Où l’obtenir",
        "anchor": "get-it"
      },
      {
        "label": "Configuration requise",
        "anchor": "requirements"
      },
      {
        "label": "Installer NextGenUp",
        "anchor": "setup"
      },
      {
        "label": "Prise en charge des modèles locaux",
        "anchor": "local-models"
      },
      {
        "label": "Exemples d’usage",
        "anchor": "usage-examples"
      },
      {
        "label": "Erreurs fréquentes",
        "anchor": "common-mistakes"
      },
      {
        "label": "Fonctions confirmées par les sources",
        "anchor": "key-features"
      },
      {
        "label": "Flux de données et confidentialité",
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
        "label": "À lire aussi",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "tldr",
        "title": "Points clés",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "NextGenUp est une application libre et gratuite qui, selon son auteur, agrandit et nettoie photos, vidéos et sons sur votre appareil."
          },
          {
            "type": "plain-terms",
            "text": "Vous déposez un fichier, choisissez un outil comme l’agrandissement ou le retrait des voix, et l’application écrit un nouveau fichier sans envoyer le vôtre à un serveur."
          }
        ],
        "items": [
          "Version 1.4.1, publiée le 26 décembre 2026.",
          "Licence : MIT ; FFmpeg, fourni avec, garde sa licence GPL.",
          "Installateurs pour Windows, macOS et Linux, et application Android sur Google Play.",
          "Selon les notes de version, les installateurs Windows et Mac sont signés et les applications Mac notariées.",
          "Le modèle de restauration des visages s’ajoute à la main sur ordinateur."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "D’après le site, le dépôt et la fiche du store, lus le 1er janvier 2027. Non testé en pratique par PromptQuorum."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer NextGenUp",
        "content": "**La restauration des visages sur ordinateur exige un fichier de modèle absent de l’installateur.**",
        "items": [
          "Visages : le [fichier de build](https://github.com/riponcm/nextgenUp/blob/main/nextgenup-server.spec) précise que le modèle GFPGAN n’est volontairement pas inclus, alors que le site le présente comme intégré.",
          "Vitesse : le site dit que le GPU est utilisé s’il existe, mais les outils d’IA côté serveur, dans le code lu ici, ne demandent que le processeur. Les modes navigateur peuvent utiliser WebGPU.",
          "Téléchargements : des outils comme la suppression d’arrière-plan (environ 224 Mo) et la gomme (environ 208 Mo) récupèrent leur modèle au premier usage.",
          "Réseau : le mode web auto-hébergé écoute par défaut sur toutes les interfaces réseau, et nous n’avons trouvé dans le code aucune option de mot de passe ou de connexion.",
          "Alternatives : [Upscayl](/fr/power-local-llm/upscayl-review), [LocalSR](/fr/power-local-llm/localsr-review) ou [chaiNNer](/fr/power-local-llm/chainner-review), tous gratuits et libres."
        ],
        "note": "Lu le 1er janvier 2027."
      },
      "overview": {
        "id": "what-is-nextgenup",
        "title": "Qu’est-ce que NextGenUp ?",
        "content": [
          "**NextGenUp réunit dans une application l’agrandissement d’images et de vidéos avec des outils de restauration et d’audio.** On y trouve la suppression d’arrière-plan, le débruitage et la correction du flou, une gomme d’objets, la colorisation de vieilles photos, le retrait des voix et du bruit, le mastering et un éditeur de tags.",
          "L’auteur est Ripon Chandra Malo, qui publie sous matily.org. La politique lue ne cite aucun pays."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Où l’obtenir",
        "content": [
          "**Téléchargez NextGenUp depuis la [page officielle](https://matily.org/nextgenup/) ou la page des versions sur GitHub ; c’est gratuit.**"
        ],
        "columns": [
          "Option",
          "Détails"
        ],
        "rows": [
          {
            "Option": "Windows",
            "Détails": "[Installateur EXE ou MSI](https://github.com/riponcm/nextgenUp/releases/latest) ; Windows 10 ou 11, 64 bits"
          },
          {
            "Option": "macOS",
            "Détails": "[DMG pour Apple Silicon ou Intel](https://github.com/riponcm/nextgenUp/releases/latest)"
          },
          {
            "Option": "Linux",
            "Détails": "[AppImage, .deb ou rpm Fedora](https://github.com/riponcm/nextgenUp/releases/latest)"
          },
          {
            "Option": "Android",
            "Détails": "[Google Play](https://play.google.com/store/apps/details?id=org.matily.nextgenup)"
          },
          {
            "Option": "Site web",
            "Détails": "[matily.org/nextgenup](https://matily.org/nextgenup/)"
          },
          {
            "Option": "Confidentialité",
            "Détails": "[Politique de confidentialité Android](https://matily.org/nextgenup/privacy-policy-android) ; aucune politique propre au bureau trouvée"
          },
          {
            "Option": "Code source",
            "Détails": "[Dépôt GitHub](https://github.com/riponcm/nextgenUp)"
          }
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "Configuration requise",
        "content": [
          "**Aucune quantité minimale de RAM ou de mémoire graphique n’est publiée.**"
        ],
        "columns": [
          "Élément",
          "Selon les sources"
        ],
        "rows": [
          {
            "Élément": "Ordinateur",
            "Selon les sources": "Windows 10 ou 11 (64 bits), macOS (Apple Silicon ou Intel) ou Linux"
          },
          {
            "Élément": "Carte graphique",
            "Selon les sources": "Non requise ; selon l’auteur, l’application fonctionne sur le processeur"
          },
          {
            "Élément": "Téléchargements",
            "Selon les sources": "Modèles optionnels d’environ 8 à 224 Mo ; GFPGAN environ 340 Mo, ajouté à la main"
          },
          {
            "Élément": "Limite d’envoi",
            "Selon les sources": "2 Go par fichier"
          },
          {
            "Élément": "Application web auto-hébergée",
            "Selon les sources": "Python 3.10 à 3.13 et FFmpeg"
          }
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Installer NextGenUp",
        "content": [
          "**Du téléchargement au premier résultat :**"
        ],
        "numberedItems": [
          "Téléchargez l’installateur de votre système sur la [page des versions](https://github.com/riponcm/nextgenUp/releases/latest).",
          "Windows : lancez l’EXE ; SmartScreen peut encore avertir. Mac : choisissez le DMG Apple silicon ou Intel et cliquez sur Ouvrir au premier lancement.",
          "Linux : rendez l’AppImage exécutable avec `chmod +x`, ou utilisez le .deb ou le rpm.",
          "Ouvrez un outil, déposez un fichier et lancez ; un modèle manquant se télécharge une fois.",
          "Pour les visages sur ordinateur, placez `GFPGANv1.4.onnx` dans le dossier `models/` des données de l’appli."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Prise en charge des modèles locaux",
        "items": [
          "**Fournis :** Real-ESRGAN (environ 5 Mo) et le détecteur de visages YuNet.",
          "**Téléchargés au premier usage :** par exemple BiRefNet-lite (environ 224 Mo) pour les fonds, LaMa (environ 208 Mo) pour effacer et Kim Vocal 2 (environ 67 Mo) pour la voix.",
          "**À ajouter vous-même :** GFPGAN v1.4 (environ 340 Mo) pour les visages."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemples d’usage",
        "items": [
          "**Passer une vieille vidéo en 4K** en mode Basic (FFmpeg) ou Pro (Real-ESRGAN, image par image).",
          "**Restaurer une photo de famille :** colorisation, visages et amélioration en un passage.",
          "**Créer une piste karaoké** avec la suppression de voix.",
          "**Traiter un dossier** d’images et l’exporter en zip."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs fréquentes",
        "items": [
          "**Attendre la restauration des visages d’emblée :** sur ordinateur, le fichier manque tant que vous ne l’ajoutez pas.",
          "**Lancer l’appli web sur un réseau partagé.** Depuis les sources elle écoute sur toutes les interfaces ; `NEXTGENUP_HOST=127.0.0.1` la limite à votre machine.",
          "**Rester sur une vieille version Mac.** Selon le [README](https://github.com/riponcm/nextgenUp#readme), les versions jusqu’à 1.2.1 avaient des problèmes de démarrage sur Apple silicon ; prenez une version récente.",
          "**Attendre de la vitesse avec le seul processeur :** les modèles côté serveur tournent ici sur le CPU."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions confirmées par les sources",
        "content": [
          "**Voici les fonctions décrites par l’auteur.**"
        ],
        "items": [
          "**Agrandissement d’images** en quatre modes (Quick, Quality, Enhance, Ultra) jusqu’à 8K.",
          "**Agrandissement vidéo** en 4K, via FFmpeg ou image par image avec Real-ESRGAN.",
          "**Nettoyage :** suppression d’arrière-plan, débruitage, correction du flou, gomme d’objets et restauration de vieilles photos.",
          "**Audio :** retrait des voix, réduction du bruit, mastering et éditeur de tags.",
          "**Traitement par lots** de dossiers d’images et de plusieurs vidéos.",
          "**Enregistrement :** les résultats sont copiés par défaut dans Documents/NextGenUp."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**Selon l’auteur, les fichiers sont traités en local, sans télémétrie ni analyse sur ordinateur.** La [politique Android](https://matily.org/nextgenup/privacy-policy-android), mise à jour le 11 novembre 2026, indique que l’application ne collecte aucune donnée.",
          "Trafic réseau décrit par les sources : téléchargement des modèles depuis GitHub ou Hugging Face et recherche de mise à jour au lancement. Les fichiers restés dans les données de l’application sont supprimés après 24 heures."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Concurrents et alternatives",
        "itemHeadings": true,
        "columns": [
          "Application",
          "Plateformes",
          "Prix / licence",
          "Différence principale"
        ],
        "rows": [
          {
            "Application": "[Upscayl](/fr/power-local-llm/upscayl-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / AGPL-3.0",
            "Différence principale": "Agrandisseur d’images pour ordinateur ; aucun outil vidéo ou audio mentionné ici"
          },
          {
            "Application": "[LocalSR](/fr/power-local-llm/localsr-review)",
            "Plateformes": "Mac, Windows, Linux, iOS, Android (beta)",
            "Prix / licence": "Gratuit / AGPL-3.0",
            "Différence principale": "Agrandisseur couvrant aussi iOS et, en bêta, Android"
          },
          {
            "Application": "[chaiNNer](/fr/power-local-llm/chainner-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / GPL-3.0",
            "Différence principale": "Traitement d’images par nœuds pour créer ses propres chaînes"
          }
        ],
        "note": "Consultez la page de chaque projet pour les informations à jour."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "NextGenUp est-il gratuit ?",
            "a": "Oui, l’auteur le publie sous licence MIT, sans abonnement, compte ni filigrane."
          },
          {
            "q": "NextGenUp exige-t-il un GPU ?",
            "a": "Non. Selon l’auteur, il fonctionne sur le processeur. Aucun chiffre de vitesse n’est publié."
          },
          {
            "q": "Existe-t-il une application iPhone ?",
            "a": "Pas encore. Le README annonce iPhone et iPad ; la version Android est sur Google Play."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "NextGenUp réunit des outils image, vidéo et audio dans une appli MIT gratuite aux installateurs signés ; il convient à qui veut une seule boîte à outils hors ligne. Pour restaurer les visages sur ordinateur, ajoutez vous-même le fichier GFPGAN. Si vous n’agrandissez que des images, un outil plus ciblé peut suffire."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[NextGenUp website](https://matily.org/nextgenup/) — affirmations et plateformes, lues le 1er janvier 2027.",
          "[README](https://github.com/riponcm/nextgenUp) — fonctions, modèles et configuration, lus le 1er janvier 2027.",
          "[Release v1.4.1](https://github.com/riponcm/nextgenUp/releases/tag/v1.4.1) — notes de version et fichiers, 26 décembre 2026.",
          "[Build file nextgenup-server.spec](https://github.com/riponcm/nextgenUp/blob/main/nextgenup-server.spec) — la mention que GFPGAN n’est pas inclus.",
          "[Server code app.py](https://github.com/riponcm/nextgenUp/blob/main/app.py) — l’adresse réseau par défaut du mode web.",
          "[Android privacy policy](https://matily.org/nextgenup/privacy-policy-android) — l’usage des données par l’application Android.",
          "[Google Play listing](https://play.google.com/store/apps/details?id=org.matily.nextgenup) — distribution Android."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Test d’Upscayl](/fr/power-local-llm/upscayl-review) — agrandissement IA gratuit sur ordinateur",
          "[Test de LocalSR](/fr/power-local-llm/localsr-review) — agrandisseur gratuit pour ordinateur et téléphone",
          "[Test de chaiNNer](/fr/power-local-llm/chainner-review) — traitement d’images par nœuds",
          "[Annuaire des logiciels d’IA locale](/fr/directory) — tout le catalogue des outils d’IA locale"
        ]
      }
    }
  },
  "es": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Image & Video Generation",
    "title": "NextGenUp Review: vídeo 4K gratis en tu dispositivo",
    "seoTitle": "NextGenUp Review: vídeo 4K gratis en tu dispositivo",
    "intro": "NextGenUp es un ampliador y kit multimedia gratuito con licencia MIT, de matily.org, para Windows, macOS, Linux y Android, que según el autor procesa los archivos en tu dispositivo. Última versión: 1.4.1, del 26 de diciembre de 2026.",
    "metaDescription": "NextGenUp es una app MIT gratuita que amplía imágenes a 8K y vídeos a 4K en tu ordenador, con herramientas de voz, ruido y fotos.",
    "twitterDescription": "NextGenUp Review: ampliación 4K gratuita, limpieza de fotos y separación de voz en tu dispositivo.",
    "audience": "Personas que quieren ampliar o limpiar fotos, vídeo y audio en su ordenador o móvil y conocer antes los límites.",
    "readTime": "6 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "nextgenup",
    "targetKeywords": [
      "nextgenup",
      "nextgenup opiniones",
      "ampliador de imágenes ia gratis open source",
      "nextgenup restaurar caras",
      "ampliar vídeo a 4k en local",
      "alternativa gratis a topaz"
    ],
    "leadAnswerBlock": "**NextGenUp es una app gratuita que, según su autor, amplía imágenes a 8K y vídeos a 4K en tu propio ordenador.** La misma ventana quita fondos, colorea fotos antiguas y separa la voz de las canciones.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Qué puede hacer NextGenUp en tu ordenador?",
        "answer": "Según el autor, amplía imágenes a 8K y vídeos a 4K en local y limpia fotos y audio. En escritorio, restaurar caras requiere un archivo de modelo que añades tú.",
        "bullets": [
          "Gratis con licencia MIT, sin cuenta.",
          "Imágenes hasta 8K y vídeo hasta 4K, según el autor.",
          "Algunos modelos se descargan al primer uso.",
          "Aún no hay app para iPhone ni iPad."
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "Respuesta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Antes de instalar NextGenUp",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es NextGenUp?",
        "anchor": "what-is-nextgenup"
      },
      {
        "label": "Cómo conseguirlo",
        "anchor": "get-it"
      },
      {
        "label": "Requisitos",
        "anchor": "requirements"
      },
      {
        "label": "Cómo instalar NextGenUp",
        "anchor": "setup"
      },
      {
        "label": "Compatibilidad con modelos locales",
        "anchor": "local-models"
      },
      {
        "label": "Ejemplos de uso",
        "anchor": "usage-examples"
      },
      {
        "label": "Errores comunes",
        "anchor": "common-mistakes"
      },
      {
        "label": "Funciones confirmadas por las fuentes",
        "anchor": "key-features"
      },
      {
        "label": "Flujo de datos y privacidad",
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
        "title": "Puntos clave",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "NextGenUp es una aplicación gratuita y de código abierto que, según su autor, amplía y limpia fotos, vídeo y audio en tu propio dispositivo."
          },
          {
            "type": "plain-terms",
            "text": "Arrastras un archivo, eliges una herramienta como ampliar o quitar voces, y la app crea un archivo nuevo sin enviar el tuyo a un servidor."
          }
        ],
        "items": [
          "Versión 1.4.1, publicada el 26 de diciembre de 2026.",
          "Licencia: MIT; el FFmpeg incluido conserva su licencia GPL.",
          "Instaladores para Windows, macOS y Linux, y app para Android en Google Play.",
          "Según las notas de la versión, los instaladores de Windows y Mac están firmados y las apps de Mac notarizadas.",
          "El modelo para restaurar caras se añade a mano en el ordenador."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Basado en la web, el repositorio y la ficha de la tienda, leídos el 1 de enero de 2027. PromptQuorum no lo ha probado en la práctica."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar NextGenUp",
        "content": "**Restaurar caras en el ordenador requiere un archivo de modelo que el instalador no incluye.**",
        "items": [
          "Caras: el [archivo de compilación](https://github.com/riponcm/nextgenUp/blob/main/nextgenup-server.spec) indica que el modelo GFPGAN no se incluye a propósito, aunque la web lo presenta como incluido.",
          "Velocidad: la web dice que usa la GPU si la hay, pero las herramientas de IA del servidor en el código leído solo solicitan la CPU. Los modos del navegador pueden usar WebGPU.",
          "Descargas: herramientas como quitar el fondo (unos 224 MB) y el borrador (unos 208 MB) descargan su modelo al primer uso.",
          "Red: el modo web autoalojado escucha por defecto en todas las interfaces de red, y no encontramos en su código ninguna opción de contraseña o inicio de sesión.",
          "Alternativas: [Upscayl](/es/power-local-llm/upscayl-review), [LocalSR](/es/power-local-llm/localsr-review) o [chaiNNer](/es/power-local-llm/chainner-review), todos gratuitos y de código abierto."
        ],
        "note": "Leído el 1 de enero de 2027."
      },
      "overview": {
        "id": "what-is-nextgenup",
        "title": "¿Qué es NextGenUp?",
        "content": [
          "**NextGenUp reúne en una sola app el aumento de resolución de imágenes y vídeo con herramientas de restauración y audio.** Incluye quitar fondos, reducir ruido y desenfoque, un borrador de objetos, colorear fotos antiguas, quitar voces y ruido, masterización y un editor de etiquetas.",
          "El autor es Ripon Chandra Malo, que publica bajo matily.org. La política leída no menciona ningún país."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "content": [
          "**Descarga NextGenUp desde la [página oficial](https://matily.org/nextgenup/) o la página de versiones en GitHub; es gratis.**"
        ],
        "columns": [
          "Opción",
          "Detalles"
        ],
        "rows": [
          {
            "Opción": "Windows",
            "Detalles": "[Instalador EXE o MSI](https://github.com/riponcm/nextgenUp/releases/latest); Windows 10 u 11 de 64 bits"
          },
          {
            "Opción": "macOS",
            "Detalles": "[DMG para Apple Silicon o Intel](https://github.com/riponcm/nextgenUp/releases/latest)"
          },
          {
            "Opción": "Linux",
            "Detalles": "[AppImage, .deb o rpm de Fedora](https://github.com/riponcm/nextgenUp/releases/latest)"
          },
          {
            "Opción": "Android",
            "Detalles": "[Google Play](https://play.google.com/store/apps/details?id=org.matily.nextgenup)"
          },
          {
            "Opción": "Web",
            "Detalles": "[matily.org/nextgenup](https://matily.org/nextgenup/)"
          },
          {
            "Opción": "Privacidad",
            "Detalles": "[Política de privacidad de Android](https://matily.org/nextgenup/privacy-policy-android); no se encontró una propia de escritorio"
          },
          {
            "Opción": "Código fuente",
            "Detalles": "[Repositorio de GitHub](https://github.com/riponcm/nextgenUp)"
          }
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "Requisitos",
        "content": [
          "**No se publica un mínimo de RAM ni de memoria gráfica.**"
        ],
        "columns": [
          "Elemento",
          "Lo que dicen las fuentes"
        ],
        "rows": [
          {
            "Elemento": "Ordenador",
            "Lo que dicen las fuentes": "Windows 10 u 11 (64 bits), macOS (Apple Silicon o Intel) o Linux"
          },
          {
            "Elemento": "Tarjeta gráfica",
            "Lo que dicen las fuentes": "No es obligatoria; según el autor funciona con la CPU"
          },
          {
            "Elemento": "Descargas",
            "Lo que dicen las fuentes": "Modelos opcionales de unos 8 a 224 MB; GFPGAN unos 340 MB, añadido a mano"
          },
          {
            "Elemento": "Límite de subida",
            "Lo que dicen las fuentes": "2 GB por archivo"
          },
          {
            "Elemento": "App web autoalojada",
            "Lo que dicen las fuentes": "Python 3.10 a 3.13 y FFmpeg"
          }
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Cómo instalar NextGenUp",
        "content": [
          "**De la descarga al primer resultado:**"
        ],
        "numberedItems": [
          "Descarga el instalador de tu sistema en la [página de versiones](https://github.com/riponcm/nextgenUp/releases/latest).",
          "Windows: ejecuta el EXE; SmartScreen aún puede avisar. Mac: elige el DMG de Apple silicon o Intel y pulsa Abrir en el primer arranque.",
          "Linux: da permisos al AppImage con `chmod +x`, o usa el .deb o el rpm.",
          "Abre una herramienta, suelta un archivo y ejecuta; un modelo que falte se descarga una vez.",
          "Para caras en escritorio, coloca `GFPGANv1.4.onnx` en la carpeta `models/` de datos de la app."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Compatibilidad con modelos locales",
        "items": [
          "**Incluidos:** Real-ESRGAN (unos 5 MB) y el detector de caras YuNet.",
          "**Se descargan al usarlos:** por ejemplo BiRefNet-lite (unos 224 MB) para fondos, LaMa (unos 208 MB) para borrar y Kim Vocal 2 (unos 67 MB) para voz.",
          "**Añadido a mano:** GFPGAN v1.4 (unos 340 MB) para caras."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Ejemplos de uso",
        "items": [
          "**Pasar un vídeo antiguo a 4K** en modo Basic (FFmpeg) o Pro (Real-ESRGAN, fotograma a fotograma).",
          "**Restaurar una foto familiar:** colorear, restaurar caras y mejorar en una pasada.",
          "**Crear una pista de karaoke** con el eliminador de voz.",
          "**Procesar una carpeta** de imágenes y exportarla en zip."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores comunes",
        "items": [
          "**Esperar la restauración de caras desde el principio:** en escritorio falta el archivo hasta que lo añades.",
          "**Arrancar la app web en una red compartida.** Desde el código escucha en todas las interfaces; `NEXTGENUP_HOST=127.0.0.1` la limita a tu equipo.",
          "**Seguir con una versión antigua en Mac.** Según el [README](https://github.com/riponcm/nextgenUp#readme), las versiones hasta 1.2.1 tenían problemas de arranque en Apple silicon; usa una reciente.",
          "**Esperar mucha velocidad solo con el procesador:** aquí los modelos del servidor se ejecutan en la CPU."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Funciones confirmadas por las fuentes",
        "content": [
          "**Estas son las funciones que describe el autor.**"
        ],
        "items": [
          "**Ampliación de imágenes** en cuatro modos (Quick, Quality, Enhance, Ultra) hasta 8K.",
          "**Ampliación de vídeo** a 4K, con FFmpeg o fotograma a fotograma con Real-ESRGAN.",
          "**Limpieza:** quitar fondos, reducir ruido y desenfoque, borrar objetos y restaurar fotos antiguas.",
          "**Audio:** quitar voces, quitar ruido, masterización y editor de etiquetas.",
          "**Procesamiento por lotes** de carpetas de imágenes y varios vídeos.",
          "**Guardado:** los resultados se copian por defecto en Documents/NextGenUp."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**Según el autor, los archivos se procesan en local, sin telemetría ni analítica en el ordenador.** La [política de Android](https://matily.org/nextgenup/privacy-policy-android), actualizada el 11 de noviembre de 2026, indica que la app no recoge datos.",
          "Tráfico de red que describen las fuentes: descarga de modelos desde GitHub o Hugging Face y comprobación de actualizaciones al arrancar. Los archivos que quedan en los datos de la app se eliminan a las 24 horas."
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
          "Diferencia clave"
        ],
        "rows": [
          {
            "App": "[Upscayl](/es/power-local-llm/upscayl-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / AGPL-3.0",
            "Diferencia clave": "Ampliador de imágenes para escritorio; aquí no constan herramientas de vídeo o audio"
          },
          {
            "App": "[LocalSR](/es/power-local-llm/localsr-review)",
            "Plataformas": "Mac, Windows, Linux, iOS, Android (beta)",
            "Precio / licencia": "Gratis / AGPL-3.0",
            "Diferencia clave": "Ampliador que también cubre iOS y, en beta, Android"
          },
          {
            "App": "[chaiNNer](/es/power-local-llm/chainner-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / GPL-3.0",
            "Diferencia clave": "Procesado de imágenes por nodos para crear tus propios flujos"
          }
        ],
        "note": "Consulta la página de cada proyecto para datos actuales."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Es gratis NextGenUp?",
            "a": "Sí, el autor lo publica con licencia MIT, sin suscripción, cuenta ni marca de agua."
          },
          {
            "q": "¿Necesita NextGenUp una GPU?",
            "a": "No. Según el autor funciona con la CPU. No publica cifras de velocidad."
          },
          {
            "q": "¿Hay app para iPhone?",
            "a": "Todavía no. El README anuncia iPhone y iPad; la de Android está en Google Play."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "NextGenUp reúne herramientas de imagen, vídeo y audio en una app MIT gratuita con instaladores firmados, y encaja con quien quiere una sola caja de herramientas sin conexión. Para restaurar caras en escritorio, añade tú el archivo GFPGAN. Si solo amplías imágenes, puede bastar una herramienta más concreta."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[NextGenUp website](https://matily.org/nextgenup/) — afirmaciones y plataformas, leídas el 1 de enero de 2027.",
          "[README](https://github.com/riponcm/nextgenUp) — funciones, modelos y requisitos, leídos el 1 de enero de 2027.",
          "[Release v1.4.1](https://github.com/riponcm/nextgenUp/releases/tag/v1.4.1) — notas de la versión y archivos, 26 de diciembre de 2026.",
          "[Build file nextgenup-server.spec](https://github.com/riponcm/nextgenUp/blob/main/nextgenup-server.spec) — la indicación de que GFPGAN no se incluye.",
          "[Server code app.py](https://github.com/riponcm/nextgenUp/blob/main/app.py) — la dirección de red predeterminada del modo web.",
          "[Android privacy policy](https://matily.org/nextgenup/privacy-policy-android) — qué hace la app de Android con los datos.",
          "[Google Play listing](https://play.google.com/store/apps/details?id=org.matily.nextgenup) — distribución para Android."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Análisis de Upscayl](/es/power-local-llm/upscayl-review) — ampliación gratuita con IA en el escritorio",
          "[Análisis de LocalSR](/es/power-local-llm/localsr-review) — ampliador gratuito para ordenador y móvil",
          "[Análisis de chaiNNer](/es/power-local-llm/chainner-review) — procesado de imágenes por nodos",
          "[Directorio de software de IA local](/es/directory) — el catálogo completo de herramientas de IA local"
        ]
      }
    }
  },
  "pt": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Image & Video Generation",
    "title": "NextGenUp Review: vídeo 4K grátis no seu aparelho",
    "seoTitle": "NextGenUp Review: vídeo 4K grátis no seu aparelho",
    "intro": "O NextGenUp é um ampliador e kit de mídia gratuito sob licença MIT, da matily.org, para Windows, macOS, Linux e Android, que segundo o autor processa os arquivos no próprio aparelho. Versão mais recente: 1.4.1, de 26 de dezembro de 2026.",
    "metaDescription": "O NextGenUp é um app MIT gratuito que amplia imagens para 8K e vídeos para 4K no seu computador, com ferramentas de voz, ruído e fotos.",
    "twitterDescription": "NextGenUp Review: ampliação 4K grátis, limpeza de fotos e separação de voz no seu aparelho.",
    "audience": "Quem quer ampliar ou limpar fotos, vídeos e áudio no próprio computador ou celular e conhecer antes os limites.",
    "readTime": "6 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "nextgenup",
    "targetKeywords": [
      "nextgenup",
      "nextgenup análise",
      "ampliador de imagem ia grátis open source",
      "nextgenup restaurar rosto",
      "aumentar vídeo para 4k local",
      "alternativa grátis ao topaz"
    ],
    "leadAnswerBlock": "**O NextGenUp é um app gratuito que, segundo o autor, amplia imagens para 8K e vídeos para 4K no seu próprio computador.** A mesma janela remove fundos, colore fotos antigas e separa a voz das músicas.",
    "quickAnswerTop": {
      "pt": {
        "question": "O que o NextGenUp faz no seu computador?",
        "answer": "Segundo o autor, ele amplia imagens para 8K e vídeos para 4K localmente e limpa fotos e áudio. No desktop, a restauração de rostos exige um arquivo de modelo que você adiciona.",
        "bullets": [
          "Grátis sob licença MIT, sem conta.",
          "Imagens até 8K e vídeo até 4K, segundo o autor.",
          "Alguns modelos são baixados no primeiro uso.",
          "Ainda não há app para iPhone ou iPad."
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "Resposta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Antes de instalar o NextGenUp",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o NextGenUp?",
        "anchor": "what-is-nextgenup"
      },
      {
        "label": "Como obter",
        "anchor": "get-it"
      },
      {
        "label": "Requisitos",
        "anchor": "requirements"
      },
      {
        "label": "Como instalar o NextGenUp",
        "anchor": "setup"
      },
      {
        "label": "Suporte a modelos locais",
        "anchor": "local-models"
      },
      {
        "label": "Exemplos de uso",
        "anchor": "usage-examples"
      },
      {
        "label": "Erros comuns",
        "anchor": "common-mistakes"
      },
      {
        "label": "Recursos confirmados pelas fontes",
        "anchor": "key-features"
      },
      {
        "label": "Fluxo de dados e privacidade",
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
        "label": "Leitura relacionada",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "tldr",
        "title": "Pontos principais",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "O NextGenUp é um aplicativo gratuito e de código aberto que, segundo o autor, amplia e limpa fotos, vídeos e áudio no seu aparelho."
          },
          {
            "type": "plain-terms",
            "text": "Você solta um arquivo, escolhe uma ferramenta como ampliar ou remover vocais, e o app grava um novo arquivo sem enviar o seu a um servidor."
          }
        ],
        "items": [
          "Versão 1.4.1, publicada em 26 de dezembro de 2026.",
          "Licença: MIT; o FFmpeg incluído mantém sua licença GPL.",
          "Instaladores para Windows, macOS e Linux, além de app para Android no Google Play.",
          "Segundo as notas da versão, os instaladores de Windows e Mac são assinados e os apps de Mac notarizados.",
          "O modelo de restauração de rostos é adicionado à mão no computador."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Baseado no site, no repositório e na ficha da loja, lidos em 1º de janeiro de 2027. Não testado na prática pela PromptQuorum."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o NextGenUp",
        "content": "**Restaurar rostos no computador exige um arquivo de modelo que o instalador não traz.**",
        "items": [
          "Rostos: o [arquivo de compilação](https://github.com/riponcm/nextgenUp/blob/main/nextgenup-server.spec) informa que o modelo GFPGAN não é incluído de propósito, embora o site o apresente como incluído.",
          "Velocidade: o site diz que usa a GPU quando há uma, mas as ferramentas de IA do servidor no código lido pedem apenas a CPU. Os modos de navegador podem usar WebGPU.",
          "Downloads: ferramentas como remoção de fundo (cerca de 224 MB) e borracha (cerca de 208 MB) baixam o modelo no primeiro uso.",
          "Rede: o modo web auto-hospedado escuta por padrão em todas as interfaces de rede, e não encontramos no código opção de senha ou login.",
          "Alternativas: [Upscayl](/pt/power-local-llm/upscayl-review), [LocalSR](/pt/power-local-llm/localsr-review) ou [chaiNNer](/pt/power-local-llm/chainner-review), todos grátis e de código aberto."
        ],
        "note": "Lido em 1º de janeiro de 2027."
      },
      "overview": {
        "id": "what-is-nextgenup",
        "title": "O que é o NextGenUp?",
        "content": [
          "**O NextGenUp junta em um só app a ampliação de imagens e vídeos com ferramentas de restauração e áudio.** Há remoção de fundo, redução de ruído e desfoque, borracha de objetos, colorização de fotos antigas, remoção de vocais e ruído, masterização e editor de tags.",
          "O autor é Ripon Chandra Malo, que publica sob matily.org. A política lida não cita nenhum país."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": [
          "**Baixe o NextGenUp na [página oficial](https://matily.org/nextgenup/) ou na página de versões no GitHub; é grátis.**"
        ],
        "columns": [
          "Opção",
          "Detalhes"
        ],
        "rows": [
          {
            "Opção": "Windows",
            "Detalhes": "[Instalador EXE ou MSI](https://github.com/riponcm/nextgenUp/releases/latest); Windows 10 ou 11, 64 bits"
          },
          {
            "Opção": "macOS",
            "Detalhes": "[DMG para Apple Silicon ou Intel](https://github.com/riponcm/nextgenUp/releases/latest)"
          },
          {
            "Opção": "Linux",
            "Detalhes": "[AppImage, .deb ou rpm do Fedora](https://github.com/riponcm/nextgenUp/releases/latest)"
          },
          {
            "Opção": "Android",
            "Detalhes": "[Google Play](https://play.google.com/store/apps/details?id=org.matily.nextgenup)"
          },
          {
            "Opção": "Site",
            "Detalhes": "[matily.org/nextgenup](https://matily.org/nextgenup/)"
          },
          {
            "Opção": "Privacidade",
            "Detalhes": "[Política de privacidade do Android](https://matily.org/nextgenup/privacy-policy-android); nenhuma política própria de desktop foi encontrada"
          },
          {
            "Opção": "Código-fonte",
            "Detalhes": "[Repositório no GitHub](https://github.com/riponcm/nextgenUp)"
          }
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "Requisitos",
        "content": [
          "**Não há mínimo publicado de RAM nem de memória de vídeo.**"
        ],
        "columns": [
          "Item",
          "O que dizem as fontes"
        ],
        "rows": [
          {
            "Item": "Computador",
            "O que dizem as fontes": "Windows 10 ou 11 (64 bits), macOS (Apple Silicon ou Intel) ou Linux"
          },
          {
            "Item": "Placa de vídeo",
            "O que dizem as fontes": "Não é obrigatória; segundo o autor, roda na CPU"
          },
          {
            "Item": "Downloads",
            "O que dizem as fontes": "Modelos opcionais de cerca de 8 a 224 MB; GFPGAN com cerca de 340 MB, adicionado à mão"
          },
          {
            "Item": "Limite de envio",
            "O que dizem as fontes": "2 GB por arquivo"
          },
          {
            "Item": "App web auto-hospedado",
            "O que dizem as fontes": "Python 3.10 a 3.13 e FFmpeg"
          }
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Como instalar o NextGenUp",
        "content": [
          "**Do download ao primeiro resultado:**"
        ],
        "numberedItems": [
          "Baixe o instalador do seu sistema na [página de versões](https://github.com/riponcm/nextgenUp/releases/latest).",
          "Windows: rode o EXE; o SmartScreen ainda pode avisar. Mac: escolha o DMG de Apple silicon ou Intel e clique em Abrir na primeira vez.",
          "Linux: torne o AppImage executável com `chmod +x`, ou use o .deb ou o rpm.",
          "Abra uma ferramenta, solte um arquivo e execute; um modelo ausente é baixado uma vez.",
          "Para rostos no desktop, coloque `GFPGANv1.4.onnx` na pasta `models/` dos dados do app."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Suporte a modelos locais",
        "items": [
          "**Incluídos:** Real-ESRGAN (cerca de 5 MB) e o detector de rostos YuNet.",
          "**Baixados no primeiro uso:** por exemplo BiRefNet-lite (cerca de 224 MB) para fundos, LaMa (cerca de 208 MB) para apagar e Kim Vocal 2 (cerca de 67 MB) para voz.",
          "**Adicionado à mão:** GFPGAN v1.4 (cerca de 340 MB) para rostos."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemplos de uso",
        "items": [
          "**Levar um vídeo antigo a 4K** no modo Basic (FFmpeg) ou Pro (Real-ESRGAN, quadro a quadro).",
          "**Restaurar uma foto de família:** colorir, restaurar rostos e melhorar de uma vez.",
          "**Criar uma faixa de karaokê** com o removedor de voz.",
          "**Processar uma pasta** de imagens e exportar em zip."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "items": [
          "**Esperar restauração de rostos de imediato:** no desktop falta o arquivo até você adicioná-lo.",
          "**Abrir o app web em rede compartilhada.** A partir do código ele escuta em todas as interfaces; `NEXTGENUP_HOST=127.0.0.1` limita à sua máquina.",
          "**Ficar numa versão antiga no Mac.** Segundo o [README](https://github.com/riponcm/nextgenUp#readme), versões até 1.2.1 tinham problemas para iniciar no Apple silicon; use uma recente.",
          "**Esperar muita velocidade só com o processador:** aqui os modelos do servidor rodam na CPU."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Recursos confirmados pelas fontes",
        "content": [
          "**Estas são as funções descritas pelo autor.**"
        ],
        "items": [
          "**Ampliação de imagens** em quatro modos (Quick, Quality, Enhance, Ultra) até 8K.",
          "**Ampliação de vídeo** para 4K, com FFmpeg ou quadro a quadro com Real-ESRGAN.",
          "**Limpeza:** remoção de fundo, redução de ruído e desfoque, borracha de objetos e restauração de fotos antigas.",
          "**Áudio:** remoção de vocais, remoção de ruído, masterização e editor de tags.",
          "**Processamento em lote** de pastas de imagens e vários vídeos.",
          "**Salvamento:** os resultados são copiados por padrão para Documents/NextGenUp."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**Segundo o autor, os arquivos são processados localmente, sem telemetria nem análise no computador.** A [política do Android](https://matily.org/nextgenup/privacy-policy-android), atualizada em 11 de novembro de 2026, diz que o app não coleta dados.",
          "Tráfego de rede descrito pelas fontes: download de modelos do GitHub ou Hugging Face e verificação de atualização ao abrir. Arquivos que ficam nos dados do app são removidos após 24 horas."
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
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Grátis / AGPL-3.0",
            "Principal diferença": "Ampliador de imagens para desktop; aqui não constam ferramentas de vídeo ou áudio"
          },
          {
            "App": "[LocalSR](/pt/power-local-llm/localsr-review)",
            "Plataformas": "Mac, Windows, Linux, iOS, Android (beta)",
            "Preço / licença": "Grátis / AGPL-3.0",
            "Principal diferença": "Ampliador que também atende iOS e, em beta, Android"
          },
          {
            "App": "[chaiNNer](/pt/power-local-llm/chainner-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Grátis / GPL-3.0",
            "Principal diferença": "Processamento de imagens em nós para montar fluxos próprios"
          }
        ],
        "note": "Confira a página de cada projeto para dados atuais."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O NextGenUp é grátis?",
            "a": "Sim, o autor o publica sob licença MIT, sem assinatura, conta ou marca d’água."
          },
          {
            "q": "O NextGenUp precisa de GPU?",
            "a": "Não. Segundo o autor, roda na CPU. Não há números de velocidade publicados."
          },
          {
            "q": "Existe app para iPhone?",
            "a": "Ainda não. O README anuncia iPhone e iPad; o de Android está no Google Play."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O NextGenUp reúne ferramentas de imagem, vídeo e áudio em um app MIT gratuito com instaladores assinados, e serve a quem quer uma única caixa de ferramentas offline. Para restaurar rostos no desktop, adicione o arquivo GFPGAN. Se você só amplia imagens, uma ferramenta mais focada pode bastar."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[NextGenUp website](https://matily.org/nextgenup/) — afirmações e plataformas, lidas em 1º de janeiro de 2027.",
          "[README](https://github.com/riponcm/nextgenUp) — recursos, modelos e requisitos, lidos em 1º de janeiro de 2027.",
          "[Release v1.4.1](https://github.com/riponcm/nextgenUp/releases/tag/v1.4.1) — notas da versão e arquivos, 26 de dezembro de 2026.",
          "[Build file nextgenup-server.spec](https://github.com/riponcm/nextgenUp/blob/main/nextgenup-server.spec) — a informação de que o GFPGAN não é incluído.",
          "[Server code app.py](https://github.com/riponcm/nextgenUp/blob/main/app.py) — o endereço de rede padrão do modo web.",
          "[Android privacy policy](https://matily.org/nextgenup/privacy-policy-android) — o que o app Android faz com os dados.",
          "[Google Play listing](https://play.google.com/store/apps/details?id=org.matily.nextgenup) — distribuição para Android."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[Análise do Upscayl](/pt/power-local-llm/upscayl-review) — ampliação grátis com IA no desktop",
          "[Análise do LocalSR](/pt/power-local-llm/localsr-review) — ampliador grátis para computador e celular",
          "[Análise do chaiNNer](/pt/power-local-llm/chainner-review) — processamento de imagens em nós",
          "[Diretório de software de IA local](/pt/directory) — o catálogo completo de ferramentas de IA local"
        ]
      }
    }
  },
  "ja": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Image & Video Generation",
    "title": "NextGenUpレビュー：無料で動画を4Kに",
    "seoTitle": "NextGenUpレビュー：無料で動画を4Kに",
    "intro": "NextGenUpはmatily.orgの無料・MITライセンスの拡大・メディアツールで、Windows、macOS、Linux、Androidに対応し、開発者によるとファイルは端末内で処理されます。最新版は2026年12月26日のバージョン1.4.1です。",
    "metaDescription": "NextGenUpは画像を8K、動画を4Kへ自分のパソコンで拡大する無料のMITアプリ。音声分離や写真補正も。導入と要件を解説。",
    "twitterDescription": "NextGenUpレビュー：端末内で無料の4K拡大、写真補正、ボーカル分離。",
    "audience": "写真・動画・音声を自分のパソコンやスマートフォンで処理したく、先に制約を知りたい人向け。",
    "readTime": "6分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "nextgenup",
    "targetKeywords": [
      "nextgenup",
      "nextgenup レビュー",
      "無料 AI アップスケーラー オープンソース",
      "nextgenup 顔復元",
      "ローカル 動画 4K アップスケール",
      "Topaz 代替 無料"
    ],
    "leadAnswerBlock": "**NextGenUpは、開発者によると画像を8K、動画を4Kまで自分のパソコンで拡大できる無料アプリです。** 背景除去、白黒写真の着色、曲のボーカル分離も同じ画面で行えます。",
    "quickAnswerTop": {
      "ja": {
        "question": "NextGenUpは自分のパソコンで何ができますか?",
        "answer": "開発者によると画像を8K、動画を4Kへ端末内で拡大し、写真や音声の補正もできます。デスクトップ版の顔補正にはモデルファイルを自分で追加します。",
        "bullets": [
          "MITライセンスで無料、アカウント不要。",
          "開発者によると画像は8K、動画は4Kまで。",
          "一部のモデルは初回利用時にダウンロード。",
          "iPhone・iPad版はまだありません。"
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "クイックアンサー",
        "anchor": "quick-answer"
      },
      {
        "label": "NextGenUpをインストールする前に",
        "anchor": "before-you-install"
      },
      {
        "label": "NextGenUpとは",
        "anchor": "what-is-nextgenup"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "動作要件",
        "anchor": "requirements"
      },
      {
        "label": "NextGenUpの導入手順",
        "anchor": "setup"
      },
      {
        "label": "ローカルモデル対応",
        "anchor": "local-models"
      },
      {
        "label": "使用例",
        "anchor": "usage-examples"
      },
      {
        "label": "よくあるつまずき",
        "anchor": "common-mistakes"
      },
      {
        "label": "情報源で確認できた機能",
        "anchor": "key-features"
      },
      {
        "label": "データの流れとプライバシー",
        "anchor": "privacy"
      },
      {
        "label": "競合と代替手段",
        "anchor": "vs-alternatives"
      },
      {
        "label": "よくある質問",
        "anchor": "faq"
      },
      {
        "label": "まとめ",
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
        "title": "重要ポイント",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "NextGenUpは、開発者によると写真・動画・音声を端末内で拡大・調整できる無料のオープンソースアプリです。"
          },
          {
            "type": "plain-terms",
            "text": "ファイルを入れて拡大やボーカル除去などの機能を選ぶと、ファイルをサーバーに送らずに新しいファイルが作られます。"
          }
        ],
        "items": [
          "バージョン1.4.1、2026年12月26日公開。",
          "ライセンスはMIT。同梱のFFmpegはGPLのまま。",
          "Windows、macOS、Linux用インストーラーとGoogle PlayのAndroidアプリ。",
          "リリースノートによるとWindowsとMacの配布物は署名済みで、Mac版は公証済み。",
          "デスクトップ版の顔復元モデルは手動で追加します。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "2027年1月1日に読んだ公式サイト、リポジトリ、ストア掲載情報に基づきます。PromptQuorumは実機で試していません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "NextGenUpをインストールする前に",
        "content": "**デスクトップ版で顔を復元するには、インストーラーにないモデルファイルが必要です。**",
        "items": [
          "顔：[ビルド用ファイル](https://github.com/riponcm/nextgenUp/blob/main/nextgenup-server.spec)にはGFPGANモデルを意図的に同梱しないと書かれていますが、サイトは同梱と説明しています。",
          "速度：サイトはGPUがあれば使うとしていますが、確認したソースのサーバー側AI機能はCPUのみを指定しています。ブラウザー版はWebGPUを使えます。",
          "ダウンロード：背景除去（約224MB）や消しゴム（約208MB）などは初回利用時にモデルを取得します。",
          "ネットワーク：自前で動かすWeb版は既定ですべてのネットワークインターフェースで待ち受け、コードにはパスワードやログインの設定が見当たりませんでした。",
          "代替：[Upscayl](/ja/power-local-llm/upscayl-review)、[LocalSR](/ja/power-local-llm/localsr-review)、[chaiNNer](/ja/power-local-llm/chainner-review)はいずれも無料のオープンソースです。"
        ],
        "note": "2027年1月1日に確認。"
      },
      "overview": {
        "id": "what-is-nextgenup",
        "title": "NextGenUpとは",
        "content": [
          "**NextGenUpは画像と動画の拡大に、復元と音声の機能をまとめたアプリです。** 背景除去、ノイズとぼけの除去、不要物の消去、古い写真の着色、ボーカルと雑音の除去、マスタリング、タグ編集を備えます。",
          "開発者はRipon Chandra Maloで、matily.orgとして公開しています。確認したポリシーに国の記載はありません。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**NextGenUpは[公式ページ](https://matily.org/nextgenup/)かGitHubのリリースページから無料で入手できます。**"
        ],
        "columns": [
          "項目",
          "内容"
        ],
        "rows": [
          {
            "項目": "Windows",
            "内容": "[EXEまたはMSIインストーラー](https://github.com/riponcm/nextgenUp/releases/latest)。Windows 10または11の64ビット"
          },
          {
            "項目": "macOS",
            "内容": "[Apple SiliconまたはIntel用DMG](https://github.com/riponcm/nextgenUp/releases/latest)"
          },
          {
            "項目": "Linux",
            "内容": "[AppImage、.deb、Fedora用rpm](https://github.com/riponcm/nextgenUp/releases/latest)"
          },
          {
            "項目": "Android",
            "内容": "[Google Play](https://play.google.com/store/apps/details?id=org.matily.nextgenup)"
          },
          {
            "項目": "公式サイト",
            "内容": "[matily.org/nextgenup](https://matily.org/nextgenup/)"
          },
          {
            "項目": "プライバシー",
            "内容": "[Android版プライバシーポリシー](https://matily.org/nextgenup/privacy-policy-android)。デスクトップ専用のものは見当たりません"
          },
          {
            "項目": "ソースコード",
            "内容": "[GitHubリポジトリ](https://github.com/riponcm/nextgenUp)"
          }
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "動作要件",
        "content": [
          "**必要なRAMやVRAMの下限は公開されていません。**"
        ],
        "columns": [
          "項目",
          "情報源の記載"
        ],
        "rows": [
          {
            "項目": "デスクトップ",
            "情報源の記載": "Windows 10/11（64ビット）、macOS（Apple SiliconまたはIntel）、Linux"
          },
          {
            "項目": "グラフィックボード",
            "情報源の記載": "必須ではありません。開発者によるとCPUで動作"
          },
          {
            "項目": "ダウンロード",
            "情報源の記載": "任意モデルは約8MBから224MB。GFPGANは約340MBで手動追加"
          },
          {
            "項目": "アップロード上限",
            "情報源の記載": "1ファイル2GB"
          },
          {
            "項目": "自前運用のWeb版",
            "情報源の記載": "Python 3.10～3.13とFFmpeg"
          }
        ]
      },
      "setup": {
        "id": "setup",
        "title": "NextGenUpの導入手順",
        "content": [
          "**ダウンロードから最初の出力まで。**"
        ],
        "numberedItems": [
          "[リリースページ](https://github.com/riponcm/nextgenUp/releases/latest)から自分のOS用インストーラーを入手。",
          "WindowsはEXEを実行（SmartScreenが出る場合あり）。MacはApple siliconかIntelのDMGを選び、初回は「開く」をクリック。",
          "LinuxはAppImageに`chmod +x`を付けるか、.debやrpmを使います。",
          "ツールを開いてファイルを入れ実行。足りないモデルは一度だけダウンロードされます。",
          "デスクトップの顔補正は`GFPGANv1.4.onnx`をアプリデータの`models/`に置きます。"
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "ローカルモデル対応",
        "items": [
          "**同梱：** Real-ESRGAN（約5MB）と顔検出のYuNet。",
          "**初回利用時に取得：** 背景用BiRefNet-lite（約224MB）、消去用LaMa（約208MB）、ボーカル用Kim Vocal 2（約67MB）など。",
          "**手動追加：** 顔用GFPGAN v1.4（約340MB）。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用例",
        "items": [
          "**古い動画を4K化。** Basic（FFmpeg）かPro（Real-ESRGANでコマごと）。",
          "**家族写真の修復。** 着色、顔補正、画質向上を一度に。",
          "**カラオケ音源を作る。** ボーカル除去を使います。",
          "**フォルダごと処理**してzipで書き出し。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくあるつまずき",
        "items": [
          "**顔補正がすぐ使えると思う。** デスクトップ版はモデルを追加するまで使えません。",
          "**共有ネットワークでWeb版を起動する。** ソース版は既定で全インターフェースを待ち受けます。`NEXTGENUP_HOST=127.0.0.1`で自分の端末に限定。",
          "**古いMac版を使い続ける。** [README](https://github.com/riponcm/nextgenUp#readme)によると1.2.1以前はApple siliconで起動の問題がありました。最新版を使ってください。",
          "**CPUだけで高速を期待する。** ここで読んだサーバー側モデルはCPUで動きます。"
        ]
      },
      "features": {
        "id": "key-features",
        "title": "情報源で確認できた機能",
        "content": [
          "**開発者が説明している機能は次のとおりです。**"
        ],
        "items": [
          "**画像の拡大：**4モード（Quick、Quality、Enhance、Ultra）で最大8K。",
          "**動画の拡大：**FFmpeg、またはReal-ESRGANによるフレーム単位の処理で4Kへ。",
          "**修復：**背景除去、ノイズ・ぼけの除去、不要物の消去、古い写真の復元。",
          "**音声：**ボーカル除去、雑音除去、マスタリング、タグ編集。",
          "**一括処理：**画像フォルダーや複数の動画に対応。",
          "**保存：**結果は既定でDocuments/NextGenUpにコピーされます。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**開発者によるとファイルはローカルで処理され、デスクトップ版にテレメトリや解析はありません。** 2026年11月11日更新の[Android版ポリシー](https://matily.org/nextgenup/privacy-policy-android)はデータを収集しないとしています。",
          "情報源にある通信は、GitHubかHugging Faceからのモデル取得と、デスクトップ版の起動時の更新確認です。アプリデータに残ったファイルは24時間後に削除されます。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "競合と代替手段",
        "itemHeadings": true,
        "columns": [
          "アプリ",
          "対応環境",
          "価格・ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[Upscayl](/ja/power-local-llm/upscayl-review)",
            "対応環境": "Mac, Windows, Linux",
            "価格・ライセンス": "無料／AGPL-3.0",
            "主な違い": "画像拡大に絞ったデスクトップ向け。動画や音声の機能は本稿では確認していません"
          },
          {
            "アプリ": "[LocalSR](/ja/power-local-llm/localsr-review)",
            "対応環境": "Mac, Windows, Linux, iOS, Android (beta)",
            "価格・ライセンス": "無料／AGPL-3.0",
            "主な違い": "iOSと、ベータ版のAndroidにも対応する拡大ツール"
          },
          {
            "アプリ": "[chaiNNer](/ja/power-local-llm/chainner-review)",
            "対応環境": "Mac, Windows, Linux",
            "価格・ライセンス": "無料／GPL-3.0",
            "主な違い": "ノードで処理の流れを組む画像処理ツール"
          }
        ],
        "note": "最新情報は各プロジェクトのページで確認してください。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "NextGenUpは無料ですか。",
            "a": "はい。MITライセンスで、定期購入、アカウント、透かしはありません。"
          },
          {
            "q": "GPUは必要ですか。",
            "a": "不要です。開発者によるとCPUで動作します。速度の数値は公開されていません。"
          },
          {
            "q": "iPhoneアプリはありますか。",
            "a": "まだありません。READMEはiPhoneとiPadを予定としています。Android版はGoogle Playにあります。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "まとめ",
        "content": "NextGenUpは画像・動画・音声のツールを1つの無料MITアプリにまとめ、署名付きインストーラーを提供します。オフラインの道具箱がほしい人向けです。デスクトップで顔補正を使うにはGFPGANのファイルを追加します。画像拡大だけなら特化ツールで足ります。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[NextGenUp website](https://matily.org/nextgenup/) — 製品の説明と対応環境。2027年1月1日確認。",
          "[README](https://github.com/riponcm/nextgenUp) — 機能、モデル、要件。2027年1月1日確認。",
          "[Release v1.4.1](https://github.com/riponcm/nextgenUp/releases/tag/v1.4.1) — リリースノートと配布物。2026年12月26日。",
          "[Build file nextgenup-server.spec](https://github.com/riponcm/nextgenUp/blob/main/nextgenup-server.spec) — GFPGANを同梱しないという記述。",
          "[Server code app.py](https://github.com/riponcm/nextgenUp/blob/main/app.py) — Web版の既定の待ち受けアドレス。",
          "[Android privacy policy](https://matily.org/nextgenup/privacy-policy-android) — Androidアプリのデータの扱い。",
          "[Google Play listing](https://play.google.com/store/apps/details?id=org.matily.nextgenup) — Android版の配布。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Upscaylレビュー](/ja/power-local-llm/upscayl-review) — 無料のデスクトップ向けAI拡大",
          "[LocalSRレビュー](/ja/power-local-llm/localsr-review) — パソコンとスマホ向けの無料拡大ツール",
          "[chaiNNerレビュー](/ja/power-local-llm/chainner-review) — ノード式の画像処理",
          "[ローカルAIソフト一覧](/ja/directory) — ローカルAIツールの総覧"
        ]
      }
    }
  },
  "zh": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Image & Video Generation",
    "title": "NextGenUp评测：在本机免费放大4K视频",
    "seoTitle": "NextGenUp评测：在本机免费放大4K视频",
    "intro": "NextGenUp 是 matily.org 推出的免费、MIT 许可的放大与媒体工具箱，支持 Windows、macOS、Linux 和 Android；开发者称文件在本机处理。最新版本 1.4.1 发布于 2026 年 12 月 26 日。",
    "metaDescription": "NextGenUp 是免费的 MIT 应用，可在自己的电脑上把图片放大到 8K、视频放大到 4K，并带人声、降噪和照片工具。",
    "twitterDescription": "NextGenUp评测：本机免费 4K 放大、照片修复和人声分离。",
    "audience": "想在自己的电脑或手机上放大、清理照片、视频和音频，并希望先了解限制的人。",
    "readTime": "阅读约6分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "nextgenup",
    "targetKeywords": [
      "nextgenup",
      "nextgenup 评测",
      "免费开源 AI 图片放大",
      "nextgenup 人脸修复",
      "本地视频放大 4K",
      "Topaz 免费替代"
    ],
    "leadAnswerBlock": "**开发者称，NextGenUp 是一款免费应用，可在你自己的电脑上把图片放大到 8K、视频放大到 4K。** 同一窗口还能去背景、给老照片上色和分离歌曲人声。",
    "quickAnswerTop": {
      "zh": {
        "question": "NextGenUp 在自己电脑上能做什么?",
        "answer": "开发者称它在本机把图片放大到 8K、视频放大到 4K，并清理照片和音频。桌面版人脸修复需要你自行放入一个模型文件。",
        "bullets": [
          "MIT 许可，免费，无需账号。",
          "作者称图片最高 8K，视频最高 4K。",
          "部分模型在首次使用时下载。",
          "暂无 iPhone 和 iPad 版。"
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "快速解答",
        "anchor": "quick-answer"
      },
      {
        "label": "安装 NextGenUp 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "NextGenUp 是什么？",
        "anchor": "what-is-nextgenup"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "系统要求",
        "anchor": "requirements"
      },
      {
        "label": "安装 NextGenUp",
        "anchor": "setup"
      },
      {
        "label": "本地模型支持",
        "anchor": "local-models"
      },
      {
        "label": "使用示例",
        "anchor": "usage-examples"
      },
      {
        "label": "常见错误",
        "anchor": "common-mistakes"
      },
      {
        "label": "来源确认的功能",
        "anchor": "key-features"
      },
      {
        "label": "数据流向与隐私",
        "anchor": "privacy"
      },
      {
        "label": "同类产品与替代方案",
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
        "title": "核心要点",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "NextGenUp 是一款免费开源应用，作者称可在本机放大和清理照片、视频与音频。"
          },
          {
            "type": "plain-terms",
            "text": "拖入文件，选择放大或去人声等工具，应用会生成新文件，而不会把你的文件发送到服务器。"
          }
        ],
        "items": [
          "版本 1.4.1，2026 年 12 月 26 日发布。",
          "许可证：MIT；附带的 FFmpeg 仍为 GPL。",
          "提供 Windows、macOS、Linux 安装包和 Google Play 上的安卓版。",
          "发布说明称 Windows 和 Mac 安装包已签名，Mac 版已公证。",
          "桌面版人脸修复模型需手动添加。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "依据 2027 年 1 月 1 日读取的官网、代码仓库和商店页面。PromptQuorum 未实际上手试用。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 NextGenUp 之前",
        "content": "**桌面版要修复人脸，需要一个安装包中没有的模型文件。**",
        "items": [
          "人脸：[构建文件](https://github.com/riponcm/nextgenUp/blob/main/nextgenup-server.spec)写明 GFPGAN 模型是有意不打包的，而官网称其已内置。",
          "速度：官网称有 GPU 时会使用，但所读源码中的服务端 AI 工具只指定 CPU。浏览器模式可使用 WebGPU。",
          "下载：抠图（约 224 MB）和消除工具（约 208 MB）等会在首次使用时下载模型。",
          "网络：自托管网页模式默认监听所有网络接口，代码中未发现密码或登录选项。",
          "替代：[Upscayl](/zh/power-local-llm/upscayl-review)、[LocalSR](/zh/power-local-llm/localsr-review) 或 [chaiNNer](/zh/power-local-llm/chainner-review)，均为免费开源软件。"
        ],
        "note": "读取于 2027 年 1 月 1 日。"
      },
      "overview": {
        "id": "what-is-nextgenup",
        "title": "NextGenUp 是什么？",
        "content": [
          "**NextGenUp 把图片和视频放大与修复、音频工具合在一个应用里。** 功能包括抠图、降噪与去模糊、物体消除、老照片上色、去人声和去噪、母带处理以及标签编辑。",
          "作者为 Ripon Chandra Malo，以 matily.org 名义发布。所读政策未提及任何国家。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**可从[官方页面](https://matily.org/nextgenup/)或 GitHub 发布页下载 NextGenUp，完全免费。**"
        ],
        "columns": [
          "项目",
          "详情"
        ],
        "rows": [
          {
            "项目": "Windows",
            "详情": "[EXE 或 MSI 安装包](https://github.com/riponcm/nextgenUp/releases/latest)；Windows 10 或 11 64 位"
          },
          {
            "项目": "macOS",
            "详情": "[Apple 芯片或 Intel 的 DMG](https://github.com/riponcm/nextgenUp/releases/latest)"
          },
          {
            "项目": "Linux",
            "详情": "[AppImage、.deb 或 Fedora rpm](https://github.com/riponcm/nextgenUp/releases/latest)"
          },
          {
            "项目": "Android",
            "详情": "[Google Play](https://play.google.com/store/apps/details?id=org.matily.nextgenup)"
          },
          {
            "项目": "官网",
            "详情": "[matily.org/nextgenup](https://matily.org/nextgenup/)"
          },
          {
            "项目": "隐私政策",
            "详情": "[安卓版隐私政策](https://matily.org/nextgenup/privacy-policy-android)；未找到单独的桌面版政策"
          },
          {
            "项目": "源代码",
            "详情": "[GitHub 仓库](https://github.com/riponcm/nextgenUp)"
          }
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "系统要求",
        "content": [
          "**未公布最低内存或显存要求。**"
        ],
        "columns": [
          "项目",
          "来源说明"
        ],
        "rows": [
          {
            "项目": "电脑系统",
            "来源说明": "Windows 10/11（64 位）、macOS（Apple 芯片或 Intel）或 Linux"
          },
          {
            "项目": "显卡",
            "来源说明": "非必需；作者称可用 CPU 运行"
          },
          {
            "项目": "下载",
            "来源说明": "可选模型约 8 MB 到 224 MB；GFPGAN 约 340 MB，需手动添加"
          },
          {
            "项目": "上传上限",
            "来源说明": "单个文件 2 GB"
          },
          {
            "项目": "自托管网页版",
            "来源说明": "Python 3.10 至 3.13 和 FFmpeg"
          }
        ]
      },
      "setup": {
        "id": "setup",
        "title": "安装 NextGenUp",
        "content": [
          "**从下载到第一个结果：**"
        ],
        "numberedItems": [
          "从[发布页](https://github.com/riponcm/nextgenUp/releases/latest)下载对应系统的安装包。",
          "Windows：运行 EXE，SmartScreen 仍可能提示。Mac：选 Apple 芯片或 Intel 版 DMG，首次启动点“打开”。",
          "Linux：用 `chmod +x` 让 AppImage 可执行，或使用 .deb、rpm。",
          "打开工具、拖入文件、开始处理；缺少的模型会下载一次。",
          "桌面版人脸修复：把 `GFPGANv1.4.onnx` 放进应用数据的 `models/` 文件夹。"
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "本地模型支持",
        "items": [
          "**内置：** Real-ESRGAN（约 5 MB）和人脸检测模型 YuNet。",
          "**首次使用时下载：** 如去背景的 BiRefNet-lite（约 224 MB）、消除用 LaMa（约 208 MB）、人声用 Kim Vocal 2（约 67 MB）。",
          "**手动添加：** 人脸用 GFPGAN v1.4（约 340 MB）。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用示例",
        "items": [
          "**把旧视频放大到 4K：** Basic（FFmpeg）或 Pro（Real-ESRGAN 逐帧）。",
          "**修复家庭老照片：** 一次完成上色、人脸修复和增强。",
          "**制作伴奏：** 使用人声消除。",
          "**批量处理**整个图片文件夹并打包导出。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "items": [
          "**以为装好就能修人脸：** 桌面版缺模型文件，需要先添加。",
          "**在共享网络中启动网页版。** 源码运行默认监听所有网卡；设 `NEXTGENUP_HOST=127.0.0.1` 仅限本机。",
          "**停留在旧版 Mac 程序。** [README](https://github.com/riponcm/nextgenUp#readme) 称 1.2.1 及以前版本在 Apple 芯片上有启动问题，请用新版。",
          "**指望只靠处理器就很快：** 这里读到的服务端模型在 CPU 上运行。"
        ]
      },
      "features": {
        "id": "key-features",
        "title": "来源确认的功能",
        "content": [
          "**以下是开发者描述的功能。**"
        ],
        "items": [
          "**图片放大：**四种模式（Quick、Quality、Enhance、Ultra），最高 8K。",
          "**视频放大：**到 4K，可用 FFmpeg，或用 Real-ESRGAN 逐帧处理。",
          "**清理：**抠图、降噪、去模糊、物体消除和老照片修复。",
          "**音频：**去人声、去噪声、母带处理和标签编辑。",
          "**批量处理：**支持图片文件夹和多个视频。",
          "**保存：**结果默认复制到 Documents/NextGenUp。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**作者称文件在本地处理，桌面版没有遥测或分析。** 2026 年 11 月 11 日更新的[安卓版政策](https://matily.org/nextgenup/privacy-policy-android)称应用不收集数据。",
          "资料描述的联网行为：从 GitHub 或 Hugging Face 下载模型，以及桌面版启动时检查更新。应用数据目录中遗留的文件会在 24 小时后清理。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "同类产品与替代方案",
        "itemHeadings": true,
        "columns": [
          "应用",
          "平台",
          "价格／许可证",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[Upscayl](/zh/power-local-llm/upscayl-review)",
            "平台": "Mac, Windows, Linux",
            "价格／许可证": "免费／AGPL-3.0",
            "主要区别": "专注图片放大的桌面工具；本文未列出视频或音频功能"
          },
          {
            "应用": "[LocalSR](/zh/power-local-llm/localsr-review)",
            "平台": "Mac, Windows, Linux, iOS, Android (beta)",
            "价格／许可证": "免费／AGPL-3.0",
            "主要区别": "同时支持 iOS 和安卓（测试版）的放大工具"
          },
          {
            "应用": "[chaiNNer](/zh/power-local-llm/chainner-review)",
            "平台": "Mac, Windows, Linux",
            "价格／许可证": "免费／GPL-3.0",
            "主要区别": "节点式图像处理，可自行搭建流程"
          }
        ],
        "note": "最新信息请查看各项目页面。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "NextGenUp 免费吗？",
            "a": "免费。作者以 MIT 许可发布，无订阅、账号或水印。"
          },
          {
            "q": "NextGenUp 需要 GPU 吗？",
            "a": "不需要。作者称可用 CPU 运行，但未公布速度数据。"
          },
          {
            "q": "有 iPhone 版吗？",
            "a": "暂无。README 称 iPhone 和 iPad 版即将推出；安卓版在 Google Play 上。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "NextGenUp 把图片、视频和音频工具装进一个免费的 MIT 应用，并提供签名安装包，适合想要一个离线工具箱的人。桌面版要做人脸修复，请自行放入 GFPGAN 模型文件。只放大图片的话，专用工具可能就够了。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[NextGenUp website](https://matily.org/nextgenup/) — 产品说明与支持平台，读取于 2027 年 1 月 1 日。",
          "[README](https://github.com/riponcm/nextgenUp) — 功能、模型与要求，读取于 2027 年 1 月 1 日。",
          "[Release v1.4.1](https://github.com/riponcm/nextgenUp/releases/tag/v1.4.1) — 发布说明与文件，2026 年 12 月 26 日。",
          "[Build file nextgenup-server.spec](https://github.com/riponcm/nextgenUp/blob/main/nextgenup-server.spec) — GFPGAN 未打包的说明。",
          "[Server code app.py](https://github.com/riponcm/nextgenUp/blob/main/app.py) — 网页模式的默认监听地址。",
          "[Android privacy policy](https://matily.org/nextgenup/privacy-policy-android) — 安卓应用如何处理数据。",
          "[Google Play listing](https://play.google.com/store/apps/details?id=org.matily.nextgenup) — 安卓版发布渠道。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Upscayl 评测](/zh/power-local-llm/upscayl-review) — 免费的桌面 AI 放大",
          "[LocalSR 评测](/zh/power-local-llm/localsr-review) — 适用于电脑和手机的免费放大工具",
          "[chaiNNer 评测](/zh/power-local-llm/chainner-review) — 节点式图像处理",
          "[本地 AI 软件目录](/zh/directory) — 全部本地 AI 工具"
        ]
      }
    }
  },
  "ar": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Image & Video Generation",
    "title": "مراجعة NextGenUp: تكبير الفيديو إلى 4K مجانًا",
    "seoTitle": "مراجعة NextGenUp: تكبير الفيديو إلى 4K مجانًا",
    "intro": "NextGenUp أداة تكبير ووسائط مجانية بترخيص MIT من matily.org لأنظمة Windows وmacOS وLinux وAndroid، وتعالج الملفات على جهازك بحسب المطوّر. أحدث إصدار 1.4.1 بتاريخ 26 ديسمبر 2026.",
    "metaDescription": "NextGenUp تطبيق MIT مجاني يكبّر الصور إلى 8K والفيديو إلى 4K على حاسوبك، مع أدوات للصوت والضجيج والصور.",
    "twitterDescription": "مراجعة NextGenUp: تكبير 4K مجاني وتنظيف الصور وفصل الغناء على جهازك.",
    "audience": "من يريد تكبير الصور والفيديو والصوت أو تنظيفها على حاسوبه أو هاتفه ويريد معرفة القيود أولاً.",
    "readTime": "6 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "nextgenup",
    "targetKeywords": [
      "nextgenup",
      "مراجعة nextgenup",
      "مكبر صور بالذكاء الاصطناعي مجاني مفتوح المصدر",
      "ترميم الوجوه nextgenup",
      "تكبير الفيديو إلى 4K محلياً",
      "بديل مجاني لـ Topaz"
    ],
    "leadAnswerBlock": "**NextGenUp تطبيق مجاني يكبّر، بحسب المطوّر، الصور إلى 8K والفيديو إلى 4K على حاسوبك.** وفي النافذة نفسها يزيل الخلفيات ويلوّن الصور القديمة ويفصل الغناء عن الأغاني.",
    "quickAnswerTop": {
      "ar": {
        "question": "ماذا يستطيع NextGenUp على حاسوبك؟",
        "answer": "بحسب المطوّر يكبّر الصور محليًا إلى 8K والفيديو إلى 4K وينظف الصور والصوت. وعلى الحاسوب يحتاج ترميم الوجوه إلى ملف نموذج تضيفه بنفسك.",
        "bullets": [
          "مجاني برخصة MIT ودون حساب.",
          "الصور حتى 8K والفيديو حتى 4K بحسب المطوّر.",
          "تُنزَّل بعض النماذج عند أول استخدام.",
          "لا يوجد تطبيق iPhone أو iPad بعد."
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "إجابة سريعة",
        "anchor": "quick-answer"
      },
      {
        "label": "قبل تثبيت NextGenUp",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو NextGenUp؟",
        "anchor": "what-is-nextgenup"
      },
      {
        "label": "طريقة الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "المتطلبات",
        "anchor": "requirements"
      },
      {
        "label": "تثبيت NextGenUp",
        "anchor": "setup"
      },
      {
        "label": "دعم النماذج المحلية",
        "anchor": "local-models"
      },
      {
        "label": "أمثلة استخدام",
        "anchor": "usage-examples"
      },
      {
        "label": "أخطاء شائعة",
        "anchor": "common-mistakes"
      },
      {
        "label": "ميزات أكدتها المصادر",
        "anchor": "key-features"
      },
      {
        "label": "تدفق البيانات والخصوصية",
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
        "title": "النقاط الرئيسية",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "NextGenUp تطبيق مجاني مفتوح المصدر يقول مطوّره إنه يكبّر الصور والفيديو والصوت وينظفها على جهازك."
          },
          {
            "type": "plain-terms",
            "text": "تسحب ملفاً وتختار أداة مثل التكبير أو إزالة الغناء، فينتج التطبيق ملفاً جديداً دون إرسال ملفك إلى خادم."
          }
        ],
        "items": [
          "الإصدار 1.4.1، صدر في 26 ديسمبر 2026.",
          "الرخصة: MIT، ويحتفظ FFmpeg المرفق برخصة GPL.",
          "مثبّتات لـ Windows وmacOS وLinux وتطبيق Android على Google Play.",
          "تقول ملاحظات الإصدار إن مثبّتي Windows وMac موقّعان وتطبيقات Mac موثّقة لدى Apple.",
          "نموذج ترميم الوجوه يُضاف يدوياً على الحاسوب."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "استنادًا إلى الموقع والمستودع وصفحة المتجر، وقُرئت في 1 يناير 2027. لم تجرّبه PromptQuorum عمليًا."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت NextGenUp",
        "content": "**ترميم الوجوه على الحاسوب يحتاج ملف نموذج غير موجود في المثبّت.**",
        "items": [
          "الوجوه: ينص [ملف البناء](https://github.com/riponcm/nextgenUp/blob/main/nextgenup-server.spec) على أن نموذج GFPGAN غير مضمّن عمداً، مع أن الموقع يقدّمه مضمّناً.",
          "السرعة: يقول الموقع إن المعالج الرسومي يُستخدم عند توفره، لكن أدوات الذكاء الاصطناعي في الخادم ضمن الشيفرة المقروءة تطلب المعالج المركزي فقط. أوضاع المتصفح يمكنها استخدام WebGPU.",
          "التنزيلات: أدوات مثل إزالة الخلفية (نحو 224 ميغابايت) والممحاة (نحو 208 ميغابايت) تنزّل نموذجها عند أول استخدام.",
          "الشبكة: وضع الويب المستضاف ذاتياً يستمع افتراضياً على كل واجهات الشبكة، ولم نجد في شيفرته خيار كلمة مرور أو تسجيل دخول.",
          "البدائل: [Upscayl](/ar/power-local-llm/upscayl-review) أو [LocalSR](/ar/power-local-llm/localsr-review) أو [chaiNNer](/ar/power-local-llm/chainner-review)، وكلها مجانية ومفتوحة المصدر."
        ],
        "note": "قُرئ في 1 يناير 2027."
      },
      "overview": {
        "id": "what-is-nextgenup",
        "title": "ما هو NextGenUp؟",
        "content": [
          "**يجمع NextGenUp في تطبيق واحد تكبير الصور والفيديو مع أدوات الترميم والصوت.** يشمل إزالة الخلفية والضجيج والضبابية، وممحاة للأشياء، وتلوين الصور القديمة، وإزالة الغناء والضوضاء، والماسترينغ ومحرر الوسوم.",
          "المطوّر Ripon Chandra Malo وينشر التطبيق باسم matily.org. لا تذكر السياسة المقروءة أي بلد."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طريقة الحصول عليه",
        "content": [
          "**نزّل NextGenUp من [الصفحة الرسمية](https://matily.org/nextgenup/) أو من صفحة الإصدارات على GitHub؛ وهو مجاني.**"
        ],
        "columns": [
          "الخيار",
          "التفاصيل"
        ],
        "rows": [
          {
            "الخيار": "Windows",
            "التفاصيل": "[مثبّت EXE أو MSI](https://github.com/riponcm/nextgenUp/releases/latest)؛ Windows 10 أو 11 بإصدار 64 بت"
          },
          {
            "الخيار": "macOS",
            "التفاصيل": "[ملف DMG لمعالجات Apple Silicon أو Intel](https://github.com/riponcm/nextgenUp/releases/latest)"
          },
          {
            "الخيار": "Linux",
            "التفاصيل": "[AppImage أو .deb أو حزمة rpm لـ Fedora](https://github.com/riponcm/nextgenUp/releases/latest)"
          },
          {
            "الخيار": "Android",
            "التفاصيل": "[Google Play](https://play.google.com/store/apps/details?id=org.matily.nextgenup)"
          },
          {
            "الخيار": "الموقع",
            "التفاصيل": "[matily.org/nextgenup](https://matily.org/nextgenup/)"
          },
          {
            "الخيار": "الخصوصية",
            "التفاصيل": "[سياسة خصوصية Android](https://matily.org/nextgenup/privacy-policy-android)؛ لم نجد سياسة مستقلة لسطح المكتب"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "التفاصيل": "[مستودع GitHub](https://github.com/riponcm/nextgenUp)"
          }
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "المتطلبات",
        "content": [
          "**لم يُنشر حد أدنى للذاكرة أو لذاكرة الرسوميات.**"
        ],
        "columns": [
          "البند",
          "ما تقوله المصادر"
        ],
        "rows": [
          {
            "البند": "الحاسوب",
            "ما تقوله المصادر": "Windows 10 أو 11 (64 بت) أو macOS (Apple Silicon أو Intel) أو Linux"
          },
          {
            "البند": "بطاقة الرسوميات",
            "ما تقوله المصادر": "غير مطلوبة؛ يقول المطوّر إنه يعمل على المعالج المركزي"
          },
          {
            "البند": "التنزيلات",
            "ما تقوله المصادر": "نماذج اختيارية من نحو 8 إلى 224 ميغابايت؛ وGFPGAN نحو 340 ميغابايت يُضاف يدوياً"
          },
          {
            "البند": "حد الرفع",
            "ما تقوله المصادر": "2 غيغابايت للملف"
          },
          {
            "البند": "تطبيق الويب المستضاف ذاتياً",
            "ما تقوله المصادر": "Python 3.10 إلى 3.13 وFFmpeg"
          }
        ]
      },
      "setup": {
        "id": "setup",
        "title": "تثبيت NextGenUp",
        "content": [
          "**من التنزيل إلى أول نتيجة:**"
        ],
        "numberedItems": [
          "نزّل مثبّت نظامك من [صفحة الإصدارات](https://github.com/riponcm/nextgenUp/releases/latest).",
          "Windows: شغّل ملف EXE وقد يظهر تنبيه SmartScreen. Mac: اختر DMG لمعالج Apple silicon أو Intel واضغط Open عند أول تشغيل.",
          "Linux: اجعل AppImage قابلًا للتنفيذ بالأمر `chmod +x` أو استخدم deb أو rpm.",
          "افتح أداة وأفلت ملفًا وابدأ؛ يُنزَّل النموذج الناقص مرة واحدة.",
          "لترميم الوجوه على الحاسوب ضع `GFPGANv1.4.onnx` في مجلد `models/` ضمن بيانات التطبيق."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "دعم النماذج المحلية",
        "items": [
          "**مرفقة:** Real-ESRGAN (نحو 5 ميغابايت) وكاشف الوجوه YuNet.",
          "**تُنزَّل عند أول استخدام:** مثل BiRefNet-lite (نحو 224 ميغابايت) للخلفيات وLaMa (نحو 208) للمحو وKim Vocal 2 (نحو 67) للغناء.",
          "**تُضاف يدويًا:** GFPGAN v1.4 (نحو 340 ميغابايت) للوجوه."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "أمثلة استخدام",
        "items": [
          "**رفع فيديو قديم إلى 4K** بوضع Basic (FFmpeg) أو Pro (Real-ESRGAN إطارًا بإطار).",
          "**ترميم صورة عائلية:** تلوين وترميم وجوه وتحسين دفعة واحدة.",
          "**صنع مسار كاريوكي** بأداة إزالة الغناء.",
          "**معالجة مجلد** صور وتصديره مضغوطًا."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "items": [
          "**توقع ترميم الوجوه فورًا:** على الحاسوب يغيب الملف حتى تضيفه.",
          "**تشغيل نسخة الويب على شبكة مشتركة.** من الشيفرة تستمع افتراضيًا على كل الواجهات؛ اضبط `NEXTGENUP_HOST=127.0.0.1` لجهازك فقط.",
          "**البقاء على إصدار Mac قديم.** وفق [README](https://github.com/riponcm/nextgenUp#readme) كانت الإصدارات حتى 1.2.1 تعاني مشكلات تشغيل على Apple silicon؛ استخدم إصدارًا حديثًا.",
          "**توقع سرعة عالية بالمعالج وحده:** نماذج الخادم هنا تعمل على CPU."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "ميزات أكدتها المصادر",
        "content": [
          "**هذه هي الوظائف التي يصفها المطوّر.**"
        ],
        "items": [
          "**تكبير الصور** بأربعة أوضاع (Quick وQuality وEnhance وUltra) حتى 8K.",
          "**تكبير الفيديو** إلى 4K عبر FFmpeg أو إطاراً بإطار باستخدام Real-ESRGAN.",
          "**التنظيف:** إزالة الخلفية والضجيج والضبابية، ومحو الأشياء، وترميم الصور القديمة.",
          "**الصوت:** إزالة الغناء والضوضاء والماسترينغ ومحرر الوسوم.",
          "**المعالجة الدفعية** لمجلدات الصور وعدة مقاطع.",
          "**الحفظ:** تُنسخ النتائج افتراضياً إلى Documents/NextGenUp."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والخصوصية",
        "content": [
          "**يقول المطوّر إن الملفات تُعالج محلياً دون قياس عن بُعد أو تحليلات على الحاسوب.** وتنص [سياسة Android](https://matily.org/nextgenup/privacy-policy-android) المحدّثة في 11 نوفمبر 2026 على أن التطبيق لا يجمع بيانات.",
          "الاتصالات التي تصفها المصادر: تنزيل النماذج من GitHub أو Hugging Face والتحقق من التحديثات عند التشغيل على الحاسوب. تُحذف الملفات المتبقية في بيانات التطبيق بعد 24 ساعة."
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
          "الفرق الأساسي"
        ],
        "rows": [
          {
            "التطبيق": "[Upscayl](/ar/power-local-llm/upscayl-review)",
            "المنصات": "Mac, Windows, Linux",
            "السعر / الترخيص": "مجاني / AGPL-3.0",
            "الفرق الأساسي": "أداة لتكبير الصور على الحاسوب؛ لم تُذكر هنا أدوات فيديو أو صوت"
          },
          {
            "التطبيق": "[LocalSR](/ar/power-local-llm/localsr-review)",
            "المنصات": "Mac, Windows, Linux, iOS, Android (beta)",
            "السعر / الترخيص": "مجاني / AGPL-3.0",
            "الفرق الأساسي": "أداة تكبير تدعم أيضاً iOS وAndroid (نسخة تجريبية)"
          },
          {
            "التطبيق": "[chaiNNer](/ar/power-local-llm/chainner-review)",
            "المنصات": "Mac, Windows, Linux",
            "السعر / الترخيص": "مجاني / GPL-3.0",
            "الفرق الأساسي": "معالجة صور بالعقد لبناء مسارات خاصة"
          }
        ],
        "note": "راجع صفحة كل مشروع للمعلومات الحالية."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل NextGenUp مجاني؟",
            "a": "نعم، ينشره المطوّر برخصة MIT دون اشتراك أو حساب أو علامة مائية."
          },
          {
            "q": "هل يحتاج NextGenUp إلى معالج رسومي؟",
            "a": "لا. يقول المطوّر إنه يعمل على المعالج المركزي، ولا توجد أرقام منشورة للسرعة."
          },
          {
            "q": "هل يوجد تطبيق iPhone؟",
            "a": "ليس بعد. يذكر README أن iPhone وiPad قادمان، ونسخة Android متاحة على Google Play."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يجمع NextGenUp أدوات الصور والفيديو والصوت في تطبيق MIT مجاني بمثبّتات موقّعة، ويناسب من يريد صندوق أدوات واحدًا دون إنترنت. لترميم الوجوه على الحاسوب أضف ملف GFPGAN بنفسك. وإن كنت تكبّر الصور فقط فقد تكفيك أداة أضيق."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[NextGenUp website](https://matily.org/nextgenup/) — وصف المنتج والمنصات، قُرئ في 1 يناير 2027.",
          "[README](https://github.com/riponcm/nextgenUp) — الميزات والنماذج والمتطلبات، قُرئت في 1 يناير 2027.",
          "[Release v1.4.1](https://github.com/riponcm/nextgenUp/releases/tag/v1.4.1) — ملاحظات الإصدار والملفات، 26 ديسمبر 2026.",
          "[Build file nextgenup-server.spec](https://github.com/riponcm/nextgenUp/blob/main/nextgenup-server.spec) — النص على أن GFPGAN غير مضمّن.",
          "[Server code app.py](https://github.com/riponcm/nextgenUp/blob/main/app.py) — عنوان الشبكة الافتراضي لوضع الويب.",
          "[Android privacy policy](https://matily.org/nextgenup/privacy-policy-android) — تعامل تطبيق Android مع البيانات.",
          "[Google Play listing](https://play.google.com/store/apps/details?id=org.matily.nextgenup) — توزيع نسخة Android."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة Upscayl](/ar/power-local-llm/upscayl-review) — تكبير مجاني بالذكاء الاصطناعي على الحاسوب",
          "[مراجعة LocalSR](/ar/power-local-llm/localsr-review) — أداة تكبير مجانية للحاسوب والهاتف",
          "[مراجعة chaiNNer](/ar/power-local-llm/chainner-review) — معالجة صور بالعقد",
          "[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory) — الدليل الكامل لأدوات الذكاء الاصطناعي المحلي"
        ]
      }
    }
  },
  "ko": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Image & Video Generation",
    "title": "NextGenUp 리뷰: 내 기기에서 무료 4K 업스케일",
    "seoTitle": "NextGenUp 리뷰: 내 기기에서 무료 4K 업스케일",
    "intro": "NextGenUp은 matily.org의 무료 MIT 라이선스 업스케일·미디어 도구로 Windows, macOS, Linux, Android를 지원하며, 개발자에 따르면 파일은 내 기기에서 처리됩니다. 최신 버전은 2026년 12월 26일의 1.4.1입니다.",
    "metaDescription": "NextGenUp은 이미지를 8K, 동영상을 4K로 내 컴퓨터에서 업스케일하는 무료 MIT 앱입니다. 보컬, 노이즈, 사진 도구도 제공합니다.",
    "twitterDescription": "NextGenUp 리뷰: 내 기기에서 무료 4K 업스케일, 사진 복원, 보컬 분리.",
    "audience": "사진, 영상, 음원을 자신의 컴퓨터나 휴대폰에서 키우고 정리하되 먼저 한계를 알고 싶은 사람.",
    "readTime": "6분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "nextgenup",
    "targetKeywords": [
      "nextgenup",
      "nextgenup 리뷰",
      "무료 오픈소스 AI 업스케일러",
      "nextgenup 얼굴 복원",
      "로컬 영상 4K 업스케일",
      "Topaz 무료 대안"
    ],
    "leadAnswerBlock": "**NextGenUp은 개발자에 따르면 이미지를 8K, 동영상을 4K까지 내 컴퓨터에서 업스케일하는 무료 앱입니다.** 같은 창에서 배경 제거, 옛 사진 채색, 노래의 보컬 분리도 할 수 있습니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "NextGenUp은 내 컴퓨터에서 무엇을 할 수 있나요?",
        "answer": "개발자에 따르면 이미지를 8K, 동영상을 4K로 로컬에서 업스케일하고 사진과 오디오도 정리합니다. 데스크톱의 얼굴 복원은 모델 파일을 직접 넣어야 합니다.",
        "bullets": [
          "MIT 라이선스로 무료, 계정 불필요.",
          "개발자에 따르면 이미지 8K, 영상 4K까지.",
          "일부 모델은 처음 쓸 때 내려받습니다.",
          "iPhone·iPad 앱은 아직 없습니다."
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "빠른 답변",
        "anchor": "quick-answer"
      },
      {
        "label": "NextGenUp 설치 전에",
        "anchor": "before-you-install"
      },
      {
        "label": "NextGenUp란?",
        "anchor": "what-is-nextgenup"
      },
      {
        "label": "받는 방법",
        "anchor": "get-it"
      },
      {
        "label": "요구 사항",
        "anchor": "requirements"
      },
      {
        "label": "NextGenUp 설치 방법",
        "anchor": "setup"
      },
      {
        "label": "로컬 모델 지원",
        "anchor": "local-models"
      },
      {
        "label": "사용 예시",
        "anchor": "usage-examples"
      },
      {
        "label": "자주 하는 실수",
        "anchor": "common-mistakes"
      },
      {
        "label": "출처로 확인한 기능",
        "anchor": "key-features"
      },
      {
        "label": "데이터 흐름과 개인정보",
        "anchor": "privacy"
      },
      {
        "label": "경쟁 도구와 대안",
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
        "title": "핵심 내용",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "NextGenUp은 개발자에 따르면 사진, 영상, 음원을 기기에서 키우고 정리하는 무료 오픈소스 앱입니다."
          },
          {
            "type": "plain-terms",
            "text": "파일을 넣고 업스케일이나 보컬 제거 같은 도구를 고르면, 파일을 서버로 보내지 않고 새 파일을 만듭니다."
          }
        ],
        "items": [
          "버전 1.4.1, 2026년 12월 26일 출시.",
          "라이선스는 MIT이며 함께 제공되는 FFmpeg는 GPL입니다.",
          "Windows, macOS, Linux 설치 파일과 Google Play의 Android 앱.",
          "릴리스 노트에 따르면 Windows와 Mac 설치 파일은 서명되었고 Mac 앱은 공증되었습니다.",
          "데스크톱의 얼굴 복원 모델은 수동으로 추가합니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "2027년 1월 1일에 읽은 웹사이트, 저장소, 스토어 정보를 바탕으로 합니다. PromptQuorum이 직접 써 보지는 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "NextGenUp 설치 전에",
        "content": "**데스크톱에서 얼굴을 복원하려면 설치 파일에 없는 모델 파일이 필요합니다.**",
        "items": [
          "얼굴: [빌드 파일](https://github.com/riponcm/nextgenUp/blob/main/nextgenup-server.spec)은 GFPGAN 모델을 의도적으로 포함하지 않는다고 적고 있지만, 사이트는 포함된다고 설명합니다.",
          "속도: 사이트는 GPU가 있으면 사용한다고 하지만, 확인한 소스의 서버 측 AI 도구는 CPU만 요청합니다. 브라우저 모드는 WebGPU를 쓸 수 있습니다.",
          "내려받기: 배경 제거(약 224MB)와 지우개(약 208MB) 같은 도구는 처음 쓸 때 모델을 받습니다.",
          "네트워크: 직접 호스팅하는 웹 모드는 기본적으로 모든 네트워크 인터페이스에서 수신하며, 코드에서 비밀번호나 로그인 옵션을 찾지 못했습니다.",
          "대안: [Upscayl](/ko/power-local-llm/upscayl-review), [LocalSR](/ko/power-local-llm/localsr-review), [chaiNNer](/ko/power-local-llm/chainner-review)는 모두 무료 오픈소스입니다."
        ],
        "note": "2027년 1월 1일에 확인."
      },
      "overview": {
        "id": "what-is-nextgenup",
        "title": "NextGenUp란?",
        "content": [
          "**NextGenUp은 이미지·영상 업스케일에 복원과 오디오 도구를 한 앱에 담았습니다.** 배경 제거, 노이즈와 흐림 제거, 객체 지우개, 옛 사진 채색, 보컬·소음 제거, 마스터링, 태그 편집을 제공합니다.",
          "개발자는 Ripon Chandra Malo이며 matily.org 이름으로 배포합니다. 확인한 정책에는 국가가 적혀 있지 않습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": [
          "**NextGenUp은 [공식 페이지](https://matily.org/nextgenup/)나 GitHub 릴리스 페이지에서 무료로 받을 수 있습니다.**"
        ],
        "columns": [
          "항목",
          "내용"
        ],
        "rows": [
          {
            "항목": "Windows",
            "내용": "[EXE 또는 MSI 설치 파일](https://github.com/riponcm/nextgenUp/releases/latest); Windows 10 또는 11 64비트"
          },
          {
            "항목": "macOS",
            "내용": "[Apple Silicon 또는 Intel용 DMG](https://github.com/riponcm/nextgenUp/releases/latest)"
          },
          {
            "항목": "Linux",
            "내용": "[AppImage, .deb 또는 Fedora rpm](https://github.com/riponcm/nextgenUp/releases/latest)"
          },
          {
            "항목": "Android",
            "내용": "[Google Play](https://play.google.com/store/apps/details?id=org.matily.nextgenup)"
          },
          {
            "항목": "웹사이트",
            "내용": "[matily.org/nextgenup](https://matily.org/nextgenup/)"
          },
          {
            "항목": "개인정보",
            "내용": "[Android 개인정보 처리방침](https://matily.org/nextgenup/privacy-policy-android); 데스크톱 전용 방침은 찾지 못함"
          },
          {
            "항목": "소스 코드",
            "내용": "[GitHub 저장소](https://github.com/riponcm/nextgenUp)"
          }
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "요구 사항",
        "content": [
          "**최소 RAM이나 그래픽 메모리는 공개되어 있지 않습니다.**"
        ],
        "columns": [
          "항목",
          "출처의 설명"
        ],
        "rows": [
          {
            "항목": "데스크톱",
            "출처의 설명": "Windows 10/11(64비트), macOS(Apple Silicon 또는 Intel), Linux"
          },
          {
            "항목": "그래픽 카드",
            "출처의 설명": "필수 아님; 개발자에 따르면 CPU로 실행"
          },
          {
            "항목": "내려받기",
            "출처의 설명": "선택 모델 약 8MB~224MB; GFPGAN 약 340MB는 수동 추가"
          },
          {
            "항목": "업로드 한도",
            "출처의 설명": "파일당 2GB"
          },
          {
            "항목": "직접 호스팅 웹 앱",
            "출처의 설명": "Python 3.10~3.13과 FFmpeg"
          }
        ]
      },
      "setup": {
        "id": "setup",
        "title": "NextGenUp 설치 방법",
        "content": [
          "**다운로드부터 첫 결과까지:**"
        ],
        "numberedItems": [
          "[릴리스 페이지](https://github.com/riponcm/nextgenUp/releases/latest)에서 운영체제에 맞는 설치 파일을 받습니다.",
          "Windows: EXE를 실행합니다(SmartScreen 알림이 뜰 수 있음). Mac: Apple silicon 또는 Intel용 DMG를 고르고 첫 실행에서 열기를 누릅니다.",
          "Linux: `chmod +x`로 AppImage를 실행 가능하게 하거나 .deb, rpm을 사용합니다.",
          "도구를 열고 파일을 넣어 실행합니다. 없는 모델은 한 번 내려받습니다.",
          "데스크톱 얼굴 복원은 `GFPGANv1.4.onnx`를 앱 데이터의 `models/` 폴더에 넣습니다."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "로컬 모델 지원",
        "items": [
          "**기본 포함:** Real-ESRGAN(약 5MB)과 얼굴 검출기 YuNet.",
          "**첫 사용 때 다운로드:** 배경용 BiRefNet-lite(약 224MB), 지우개용 LaMa(약 208MB), 보컬용 Kim Vocal 2(약 67MB) 등.",
          "**직접 추가:** 얼굴용 GFPGAN v1.4(약 340MB)."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "사용 예시",
        "items": [
          "**옛 영상을 4K로:** Basic(FFmpeg) 또는 Pro(Real-ESRGAN 프레임 단위).",
          "**가족 사진 복원:** 채색, 얼굴 복원, 화질 개선을 한 번에.",
          "**노래방 트랙 만들기:** 보컬 제거를 사용합니다.",
          "**폴더 일괄 처리** 후 zip으로 내보내기."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "자주 하는 실수",
        "items": [
          "**얼굴 복원이 바로 될 것으로 기대:** 데스크톱은 파일을 넣기 전까지 없습니다.",
          "**공유 네트워크에서 웹 버전 실행.** 소스 실행 시 기본값은 모든 인터페이스 수신입니다. `NEXTGENUP_HOST=127.0.0.1`로 내 컴퓨터만 허용하십시오.",
          "**옛 Mac 버전 유지.** [README](https://github.com/riponcm/nextgenUp#readme)에 따르면 1.2.1 이하는 Apple silicon에서 실행 문제가 있었습니다. 최신 버전을 쓰십시오.",
          "**CPU만으로 빠른 속도 기대:** 여기서 읽은 서버 측 모델은 CPU에서 실행됩니다."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "출처로 확인한 기능",
        "content": [
          "**개발자가 설명하는 기능입니다.**"
        ],
        "items": [
          "**이미지 업스케일:** 네 가지 모드(Quick, Quality, Enhance, Ultra)로 최대 8K.",
          "**영상 업스케일:** FFmpeg 또는 Real-ESRGAN 프레임 단위 처리로 4K까지.",
          "**정리:** 배경 제거, 노이즈·흐림 제거, 객체 지우개, 옛 사진 복원.",
          "**오디오:** 보컬 제거, 소음 제거, 마스터링, 태그 편집.",
          "**일괄 처리:** 이미지 폴더와 여러 영상.",
          "**저장:** 결과는 기본으로 Documents/NextGenUp에 복사됩니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**개발자에 따르면 파일은 로컬에서 처리되며 데스크톱에는 원격 측정이나 분석이 없습니다.** 2026년 11월 11일 갱신된 [Android 방침](https://matily.org/nextgenup/privacy-policy-android)은 앱이 데이터를 수집하지 않는다고 밝힙니다.",
          "출처가 설명하는 통신은 GitHub나 Hugging Face에서의 모델 내려받기와 데스크톱 시작 시 업데이트 확인입니다. 앱 데이터에 남은 파일은 24시간 뒤 정리됩니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "경쟁 도구와 대안",
        "itemHeadings": true,
        "columns": [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "주요 차이"
        ],
        "rows": [
          {
            "앱": "[Upscayl](/ko/power-local-llm/upscayl-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / AGPL-3.0",
            "주요 차이": "데스크톱용 이미지 업스케일 도구; 여기서는 영상·오디오 도구가 확인되지 않음"
          },
          {
            "앱": "[LocalSR](/ko/power-local-llm/localsr-review)",
            "플랫폼": "Mac, Windows, Linux, iOS, Android (beta)",
            "가격 / 라이선스": "무료 / AGPL-3.0",
            "주요 차이": "iOS와 베타 단계의 Android까지 지원하는 업스케일러"
          },
          {
            "앱": "[chaiNNer](/ko/power-local-llm/chainner-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / GPL-3.0",
            "주요 차이": "노드 방식으로 처리 흐름을 만드는 이미지 도구"
          }
        ],
        "note": "최신 정보는 각 프로젝트 페이지에서 확인하세요."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "NextGenUp은 무료인가요?",
            "a": "네. MIT 라이선스로 배포되며 구독, 계정, 워터마크가 없습니다."
          },
          {
            "q": "GPU가 필요한가요?",
            "a": "아니요. 개발자에 따르면 CPU로 실행되며, 속도 수치는 공개되어 있지 않습니다."
          },
          {
            "q": "iPhone 앱이 있나요?",
            "a": "아직 없습니다. README는 iPhone과 iPad를 예정이라고 적고 있으며 Android 앱은 Google Play에 있습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "NextGenUp은 이미지, 동영상, 오디오 도구를 서명된 설치 파일이 있는 하나의 무료 MIT 앱에 담아, 오프라인 도구 상자를 원하는 사람에게 맞습니다. 데스크톱 얼굴 복원에는 GFPGAN 모델 파일을 직접 넣으세요. 이미지만 키운다면 더 단순한 도구로 충분할 수 있습니다."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[NextGenUp website](https://matily.org/nextgenup/) — 제품 설명과 지원 플랫폼, 2027년 1월 1일 확인.",
          "[README](https://github.com/riponcm/nextgenUp) — 기능, 모델, 요구 사항, 2027년 1월 1일 확인.",
          "[Release v1.4.1](https://github.com/riponcm/nextgenUp/releases/tag/v1.4.1) — 릴리스 노트와 파일, 2026년 12월 26일.",
          "[Build file nextgenup-server.spec](https://github.com/riponcm/nextgenUp/blob/main/nextgenup-server.spec) — GFPGAN이 포함되지 않는다는 설명.",
          "[Server code app.py](https://github.com/riponcm/nextgenUp/blob/main/app.py) — 웹 모드의 기본 수신 주소.",
          "[Android privacy policy](https://matily.org/nextgenup/privacy-policy-android) — Android 앱의 데이터 처리.",
          "[Google Play listing](https://play.google.com/store/apps/details?id=org.matily.nextgenup) — Android 배포."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Upscayl 리뷰](/ko/power-local-llm/upscayl-review) — 무료 데스크톱 AI 업스케일",
          "[LocalSR 리뷰](/ko/power-local-llm/localsr-review) — PC와 휴대폰용 무료 업스케일러",
          "[chaiNNer 리뷰](/ko/power-local-llm/chainner-review) — 노드 방식 이미지 처리",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록"
        ]
      }
    }
  }
}
