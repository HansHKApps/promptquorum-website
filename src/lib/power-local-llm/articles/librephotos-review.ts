// LibrePhotos Review: self-hosted photo manager whose AI models run on your own computer or server
// Slug: librephotos-review
// Facts read 2026-12-20 from the repository (README, GitHub API, Releases) and docs.librephotos.com (download, install, offline setup, error reporting, Viewer privacy policy). Not hands-on tested, no network capture.
// Stale-project warning is OFF (last push 2026-12-20; latest release 1.9.0 on 2026-12-17).
// HQ flag not set: no server privacy policy, imprint or about page names a country.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  "en": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-20",
    "dateModified": "2026-12-20",
    "next_refresh_due": "2027-06-20",
    "theme": "Overview & Reference",
    "heroImage": "/images/librephotos-review-hero-en.webp",
    "title": "LibrePhotos Review: Local AI Photo Search Without Docker",
    "seoTitle": "LibrePhotos Review: Local AI Photo Search Without Docker",
    "intro": "LibrePhotos is an open-source photo manager that finds faces, places, objects and text in your library and lets you search it with plain words such as ‘dog on a beach’. Its AI models run on your own computer or server. This review covers installation, the local AI models, what can reach the internet and which alternatives to compare.",
    "metaDescription": "LibrePhotos review: free local AI photo search with ready programs for Windows, Mac and Linux, no Docker needed. Setup, requirements and alternatives.",
    "twitterDescription": "LibrePhotos review: free local AI photo search with ready programs for Windows, Mac and Linux, no Docker needed. Setup, requirements and alternatives.",
    "audience": "People who want to search and organise a large photo library without a cloud service, on a Windows PC, an Apple-silicon Mac, a Linux computer or a home server.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "librephotos review",
    "targetKeywords": [
      "librephotos review",
      "librephotos vs immich",
      "self hosted google photos alternative",
      "local ai photo search",
      "librephotos face recognition"
    ],
    "current_models_mentioned": [
      "InsightFace",
      "OpenCLIP ViT-B/32",
      "LFM2.5-VL",
      "PP-OCRv6"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**LibrePhotos gives you AI photo search in ready programs for Windows, Apple-chip Macs and Linux, with no Docker needed, and the models run on your own computer.** It is free and MIT-licensed: it recognises faces, reads text in photos, writes captions and searches by meaning. The documentation says photos are not uploaded.",
    "quickAnswerTop": {
      "en": {
        "question": "Does LibrePhotos run its AI locally?",
        "answer": "Yes, and you can try it without Docker: the project offers programs for Windows, Apple-chip Macs and Linux. According to the documentation, face detection, tagging, captions, semantic search and text recognition run through ONNX Runtime on your own machine after a one-time model download.",
        "bullets": [
          "MIT licence and free; installers for Windows and Apple-silicon Macs, one command for Linux, Docker for servers.",
          "Minimum 4 GB RAM; 8 GB or more is recommended for the machine-learning features.",
          "The official mobile app is not released yet, so phones use the browser."
        ],
        "updatedDate": "2026-12-20"
      }
    },
    "toc": [
      {
        "label": "Quick Answer",
        "anchor": "quick-answer"
      },
      {
        "label": "Get LibrePhotos",
        "anchor": "get-it"
      },
      {
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "How to Set Up LibrePhotos",
        "anchor": "setup"
      },
      {
        "label": "Hardware Requirements",
        "anchor": "hardware-requirements"
      },
      {
        "label": "What It Does",
        "anchor": "what-is-librephotos"
      },
      {
        "label": "Local AI Models",
        "anchor": "local-ai"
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
        "label": "Privacy and Limits",
        "anchor": "privacy"
      },
      {
        "label": "Alternatives",
        "anchor": "vs-alternatives"
      },
      {
        "label": "FAQ",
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
        "id": "key-takeaways",
        "title": "TL;DR",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "LibrePhotos is an open-source, self-hosted photo manager with built-in AI search."
          },
          {
            "type": "plain-terms",
            "text": "You point it at your photo folders and it finds people, places, objects and text, so you can search by what is in a picture."
          }
        ],
        "items": [
          "Reads common formats including RAW, HEIC and JPEG XL, plus videos and live photos.",
          "Face clustering, captions, tags, similar photos, semantic search and text in photos.",
          "Several users, shared albums, public links and OpenID Connect sign-in.",
          "Version 1.9.0 was released on 17 December 2026.",
          "The web app ships with translation files for more than 30 languages; how complete each one is varies."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum has not hands-on tested LibrePhotos. This review rests on the project’s repository and documentation."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get LibrePhotos",
        "content": [
          "**On Windows or an Apple-silicon Mac, download the installer and open it; on Linux paste one command; on a NAS or an always-on server use Docker.** On first start LibrePhotos asks a few short questions about what you want to do."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Website",
            "Link": "[docs.librephotos.com](https://docs.librephotos.com)"
          },
          {
            "Item": "Windows 10 and 11 (64-bit)",
            "Link": "[LibrePhotos-Setup.exe](https://docs.librephotos.com/docs/installation/windows-standalone)"
          },
          {
            "Item": "Mac (Apple chip, macOS 14 or newer)",
            "Link": "[LibrePhotos Server (.dmg)](https://docs.librephotos.com/docs/installation/macos)"
          },
          {
            "Item": "Linux (one command)",
            "Link": "[Linux install guide](https://docs.librephotos.com/docs/installation/linux)"
          },
          {
            "Item": "Docker (single container)",
            "Link": "[Single container guide](https://docs.librephotos.com/docs/installation/unified-deployment)"
          },
          {
            "Item": "Source code",
            "Link": "[LibrePhotos on GitHub](https://github.com/LibrePhotos/librephotos)"
          },
          {
            "Item": "Releases",
            "Link": "[GitHub Releases](https://github.com/LibrePhotos/librephotos/releases)"
          },
          {
            "Item": "Privacy policy (Viewer app)",
            "Link": "[LibrePhotos Viewer privacy policy](https://docs.librephotos.com/docs/user-guide/desktop/privacy)"
          }
        ],
        "note": "The Windows installer needs no administrator rights but is not signed yet, so Windows may warn before running it. The Mac server app needs an Apple-silicon chip. The privacy policy found covers the separate LibrePhotos Viewer desktop app, not the server; the docs site has no imprint or server privacy page. The mobile app is not released yet."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "LibrePhotos"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "LibrePhotos": "1.9.0"
          },
          {
            "Attribute": "Last updated",
            "LibrePhotos": "31 December 2026"
          },
          {
            "Attribute": "Licence",
            "LibrePhotos": "MIT"
          },
          {
            "Attribute": "Platform",
            "LibrePhotos": "Windows 10/11, Apple-silicon Mac, Linux, Docker"
          },
          {
            "Attribute": "Local AI models",
            "LibrePhotos": "InsightFace, OpenCLIP, LFM2.5-VL, PP-OCRv6"
          },
          {
            "Attribute": "RAM",
            "LibrePhotos": "4 GB minimum, 8 GB+ recommended"
          },
          {
            "Attribute": "Price",
            "LibrePhotos": "Free"
          },
          {
            "Attribute": "Maintainer",
            "LibrePhotos": "One named maintainer, sponsor-funded; country not stated"
          }
        ]
      },
      "setup": {
        "id": "setup",
        "title": "How to Set Up LibrePhotos",
        "content": [
          "**The steps follow the project’s guides for [Windows](https://github.com/LibrePhotos/librephotos/blob/dev/apps/docs/docs/installation/windows-standalone.md), [Mac](https://github.com/LibrePhotos/librephotos/blob/dev/apps/docs/docs/installation/macos.md) and [Linux](https://github.com/LibrePhotos/librephotos/blob/dev/apps/docs/docs/installation/linux.md).**"
        ],
        "numberedItems": [
          "Get the program: LibrePhotos-Setup.exe for Windows, the .dmg for an Apple-chip Mac, or the one-line command for Linux (run it without sudo).",
          "Install it. On Windows, a warning can appear because the installer is not signed yet; on a Mac, drag the app into Applications.",
          "Answer the first-start questions: what you want to do, your name and where your photos are.",
          "Let the one-time model download finish; it needs an internet connection.",
          "Type into the search box. Your photos stay in their folder; LibrePhotos does not move or copy them."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Hardware Requirements",
        "items": [
          "**Memory:** 4 GB minimum, 8 GB or more recommended.",
          "**Processor:** 2 cores minimum, 4 or more recommended.",
          "**Storage:** 10 GB plus your photo library; an SSD is recommended.",
          "**Systems:** 64-bit Windows 10 or 11, Apple-chip Macs with macOS 14 or newer, current 64-bit Linux distributions, or Docker."
        ],
        "note": "Figures from the [project README](https://github.com/LibrePhotos/librephotos#readme) and install guides."
      },
      "whatIs": {
        "id": "what-is-librephotos",
        "title": "What LibrePhotos Does",
        "content": [
          "**LibrePhotos scans your photo folders and builds a searchable library with a timeline, a map, people and albums.** It accepts RAW, HEIC and JPEG XL files, videos and live photos, and keeps RAW+JPEG pairs, bursts and duplicates tidy.",
          "Several users can share one server, with shared albums and public links. Sign-in can use OpenID Connect, and a REST API with Swagger and ReDoc pages is included.",
          "The repository also holds LibrePhotos Viewer, a desktop app for browsing folders without a server, and an Expo mobile app that the docs list as not released yet."
        ]
      },
      "details": {
        "id": "local-ai",
        "title": "Local AI Models and Setup",
        "content": [
          "**All AI features use bundled ONNX models that run on your CPU, or in Docker also on a GPU.** Only the OpenCLIP model is always required; captions, faces and text recognition can be switched off."
        ],
        "columns": [
          "Component",
          "Job"
        ],
        "rows": [
          {
            "Component": "InsightFace + clustering",
            "Job": "Detects faces and groups them into people"
          },
          {
            "Component": "OpenCLIP ViT-B/32",
            "Job": "Tags, semantic search and similar photos"
          },
          {
            "Component": "LFM2.5-VL (450M)",
            "Job": "Optional photo captions"
          },
          {
            "Component": "PP-OCRv6",
            "Job": "Reads text in photos"
          },
          {
            "Component": "ExifTool database",
            "Job": "Offline place names, towns only"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Usage Examples",
        "items": [
          "**Search by scene:** type a simple word such as dog, beach, birthday or snow.",
          "**Search by person, place or year:** use a name you have assigned, or something like Paris or 2019.",
          "**External drive:** choose the folder once; the documentation says you can unplug it and still browse and search smaller copies."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "items": [
          "**Searching before the import is done.** Results fill in as LibrePhotos finishes reading your photos.",
          "**Starting offline.** The recognition models must download once (about 650 MB on Windows, about 1 GB on Linux).",
          "**Thinking that closing the window quits it.** It keeps running in the tray or menu bar; use Quit LibrePhotos to stop it.",
          "**Running the Linux command with sudo.** The guide says to run it as your own user."
        ],
        "note": "Sources: [questions and answers](https://github.com/LibrePhotos/librephotos/blob/dev/apps/docs/docs/user-guide/faq.md) and install guides."
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Limits",
        "content": [
          "**The documentation says your photos stay on your computer, but a few features reach the internet by default.**"
        ],
        "items": [
          "Models download on first use from Hugging Face and GitHub; the offline guide lists the files to place by hand.",
          "The map background loads from a PhotoPrism-hosted address by default; the offline guide says to pick ‘None (hide map)’ for a fully offline install.",
          "New installs look up place names in an offline database; installs made before 1.4.0 may still use the online Nominatim service.",
          "According to the docs, errors are saved on your server and are not sent anywhere until an admin decides to share them.",
          "The Windows installer is not signed yet, and the docs site names no company, imprint or server privacy policy."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "LibrePhotos vs. Alternatives",
        "content": [
          "These are self-hosted photo libraries with AI-based search."
        ],
        "columns": [
          "Tool",
          "Pick it when",
          "Price"
        ],
        "rows": [
          {
            "Tool": "LibrePhotos",
            "Pick it when": "You want a Windows or Mac installer with built-in captions and text search",
            "Price": "Free"
          },
          {
            "Tool": "[Immich](/power-local-llm/immich-review)",
            "Pick it when": "You want released iOS and Android apps",
            "Price": "Free"
          },
          {
            "Tool": "[PhotoPrism](/power-local-llm/photoprism-review)",
            "Pick it when": "You accept paid memberships for extra features",
            "Price": "Free, paid editions"
          },
          {
            "Tool": "[Photoview](/power-local-llm/photoview-review)",
            "Pick it when": "You want a simple folder-based gallery",
            "Price": "Free"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is LibrePhotos free?",
            "a": "Yes. The code is MIT-licensed and free to use. The maintainer accepts voluntary sponsorship."
          },
          {
            "q": "Does it have a phone app?",
            "a": "The official LibrePhotos Mobile app is not released yet, so use your phone’s browser. The docs also list UhuruPhotos, a separate Android client in open beta."
          },
          {
            "q": "Do I need Docker?",
            "a": "No. Windows, Mac and Linux have their own installers. Docker is for a NAS or a server that is always on."
          },
          {
            "q": "How much RAM does it need?",
            "a": "The README lists 4 GB as the minimum and 8 GB or more as recommended, because face recognition, scene classification and captioning use a lot of memory."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "LibrePhotos suits people who want AI photo search on a Windows PC, Mac, Linux computer or home server without a cloud service, and who prefer an installer-first setup.",
          "The reservations: the official mobile app is not released yet, the Mac server app needs an Apple chip, the Windows installer is unsigned, the default map style contacts a third-party server, and no company or server privacy policy is named."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[GitHub README](https://github.com/LibrePhotos/librephotos) — features, machine-learning stack and system requirements.",
          "[Download page](https://docs.librephotos.com/download) — which program runs where.",
          "[Offline setup](https://docs.librephotos.com/docs/user-guide/offline-setup) — model downloads and map settings.",
          "[Releases](https://github.com/LibrePhotos/librephotos/releases) — version 1.9.0 and installer files.",
          "[Viewer privacy policy](https://docs.librephotos.com/docs/user-guide/desktop/privacy) — covers the Viewer app only.",
          "[Windows](https://github.com/LibrePhotos/librephotos/blob/dev/apps/docs/docs/installation/windows-standalone.md), [Mac](https://github.com/LibrePhotos/librephotos/blob/dev/apps/docs/docs/installation/macos.md), [Linux](https://github.com/LibrePhotos/librephotos/blob/dev/apps/docs/docs/installation/linux.md), [FAQ](https://github.com/LibrePhotos/librephotos/blob/dev/apps/docs/docs/user-guide/faq.md) — 2027-01-01."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Local AI App Directory](/directory) — more local AI tools.",
          "[Image and Video Tools Compared](/power-local-llm/local-llm-images-video-compared) — the category comparison for image and video tools."
        ]
      }
    },
    "originalSource": "https://docs.librephotos.com",
    "nugget": {
      "angle": "AI photo search without Docker",
      "fact": "The project ships programs for Windows, Apple-chip Macs and Linux; its docs send personal users there instead of Docker.",
      "sourceUrl": "https://docs.librephotos.com/download",
      "readDate": "2027-01-01"
    }
  },
  "de": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-20",
    "dateModified": "2026-12-20",
    "next_refresh_due": "2027-06-20",
    "theme": "Overview & Reference",
    "heroImage": "/images/librephotos-review-hero-de.webp",
    "title": "LibrePhotos Rezension: KI-Fotosuche lokal ohne Docker",
    "seoTitle": "LibrePhotos Rezension: KI-Fotosuche lokal ohne Docker",
    "intro": "LibrePhotos ist eine Open-Source-Fotoverwaltung, die Gesichter, Orte, Objekte und Text in Ihrer Bibliothek findet und mit einfachen Wörtern wie „Hund am Strand“ durchsuchbar macht. Die KI-Modelle laufen auf Ihrem eigenen Rechner oder Server. Diese Rezension zeigt Installation, lokale KI-Modelle, mögliche Internetzugriffe und Alternativen.",
    "metaDescription": "LibrePhotos Rezension: kostenlose lokale KI-Fotosuche mit fertigen Programmen für Windows, Mac und Linux, ohne Docker. Einrichtung und Alternativen.",
    "twitterDescription": "LibrePhotos Rezension: kostenlose lokale KI-Fotosuche mit fertigen Programmen für Windows, Mac und Linux, ohne Docker. Einrichtung und Alternativen.",
    "audience": "Menschen, die eine große Fotobibliothek ohne Cloud-Dienst durchsuchen und ordnen wollen, auf einem Windows-PC, einem Mac mit Apple-Chip, einem Linux-Rechner oder einem Heimserver.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "librephotos review",
    "targetKeywords": [
      "librephotos test",
      "librephotos vs immich",
      "google fotos alternative selbst hosten",
      "lokale ki fotosuche",
      "librephotos gesichtserkennung"
    ],
    "current_models_mentioned": [
      "InsightFace",
      "OpenCLIP ViT-B/32",
      "LFM2.5-VL",
      "PP-OCRv6"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**LibrePhotos bringt KI-Fotosuche als fertiges Programm für Windows, Macs mit Apple-Chip und Linux, ganz ohne Docker, und die Modelle laufen auf Ihrem eigenen Rechner.** Es ist kostenlos unter MIT-Lizenz, erkennt Gesichter, liest Text in Fotos, schreibt Bildbeschreibungen und sucht nach Bedeutung. Laut Dokumentation werden Fotos nicht hochgeladen.",
    "quickAnswerTop": {
      "de": {
        "question": "Läuft die KI von LibrePhotos lokal?",
        "answer": "Ja, und Sie können es ohne Docker ausprobieren: Das Projekt bietet Programme für Windows, Macs mit Apple-Chip und Linux. Laut Dokumentation laufen Gesichtserkennung, Tags, Bildbeschreibungen, semantische Suche und Texterkennung nach einem einmaligen Modell-Download über ONNX Runtime auf Ihrem Rechner.",
        "bullets": [
          "MIT-Lizenz und kostenlos; Installer für Windows und Macs mit Apple-Chip, ein Befehl für Linux, Docker für Server.",
          "Mindestens 4 GB RAM; für die Machine-Learning-Funktionen werden 8 GB oder mehr empfohlen.",
          "Die offizielle Mobil-App ist noch nicht erschienen, Smartphones nutzen den Browser."
        ],
        "updatedDate": "2026-12-20"
      }
    },
    "toc": [
      {
        "label": "Kurzantwort",
        "anchor": "quick-answer"
      },
      {
        "label": "LibrePhotos herunterladen",
        "anchor": "get-it"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "LibrePhotos einrichten",
        "anchor": "setup"
      },
      {
        "label": "Hardware-Anforderungen",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Was es kann",
        "anchor": "what-is-librephotos"
      },
      {
        "label": "Lokale KI-Modelle",
        "anchor": "local-ai"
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
        "label": "Datenschutz und Grenzen",
        "anchor": "privacy"
      },
      {
        "label": "Alternativen",
        "anchor": "vs-alternatives"
      },
      {
        "label": "FAQ",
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
        "id": "key-takeaways",
        "title": "Zusammenfassung",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "LibrePhotos ist eine quelloffene, selbst gehostete Fotoverwaltung mit eingebauter KI-Suche."
          },
          {
            "type": "plain-terms",
            "text": "Sie zeigen auf Ihre Fotoordner, und es findet Personen, Orte, Objekte und Text, sodass Sie nach dem Bildinhalt suchen können."
          }
        ],
        "items": [
          "Liest gängige Formate einschließlich RAW, HEIC und JPEG XL sowie Videos und Live Photos.",
          "Gesichtsgruppierung, Bildbeschreibungen, Tags, ähnliche Fotos, semantische Suche und Text in Fotos.",
          "Mehrere Benutzer, geteilte Alben, öffentliche Links und Anmeldung über OpenID Connect.",
          "Version 1.9.0 erschien am 17. Dezember 2026.",
          "Die Web-App enthält Übersetzungsdateien für mehr als 30 Sprachen; wie vollständig die einzelnen sind, ist unterschiedlich."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum hat LibrePhotos nicht selbst getestet. Die Rezension stützt sich auf Repository und Dokumentation des Projekts."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "LibrePhotos herunterladen",
        "content": [
          "**Unter Windows oder auf einem Mac mit Apple-Chip laden Sie den Installer herunter und öffnen ihn; unter Linux fügen Sie einen Befehl ein; auf einem NAS oder dauerhaft laufenden Server nutzen Sie Docker.** Beim ersten Start stellt LibrePhotos ein paar kurze Fragen dazu, was Sie vorhaben."
        ],
        "columns": [
          "Eintrag",
          "Link"
        ],
        "rows": [
          {
            "Eintrag": "Website",
            "Link": "[docs.librephotos.com](https://docs.librephotos.com)"
          },
          {
            "Eintrag": "Windows 10 und 11 (64 Bit)",
            "Link": "[LibrePhotos-Setup.exe](https://docs.librephotos.com/docs/installation/windows-standalone)"
          },
          {
            "Eintrag": "Mac (Apple-Chip, macOS 14 oder neuer)",
            "Link": "[LibrePhotos Server (.dmg)](https://docs.librephotos.com/docs/installation/macos)"
          },
          {
            "Eintrag": "Linux (ein Befehl)",
            "Link": "[Installationsanleitung für Linux](https://docs.librephotos.com/docs/installation/linux)"
          },
          {
            "Eintrag": "Docker (Single-Container)",
            "Link": "[Anleitung für Single-Container](https://docs.librephotos.com/docs/installation/unified-deployment)"
          },
          {
            "Eintrag": "Quellcode",
            "Link": "[LibrePhotos on GitHub](https://github.com/LibrePhotos/librephotos)"
          },
          {
            "Eintrag": "Releases",
            "Link": "[GitHub Releases](https://github.com/LibrePhotos/librephotos/releases)"
          },
          {
            "Eintrag": "Datenschutzerklärung (Viewer-App)",
            "Link": "[Datenschutzerklärung von LibrePhotos Viewer](https://docs.librephotos.com/docs/user-guide/desktop/privacy)"
          }
        ],
        "note": "Der Windows-Installer braucht keine Administratorrechte, ist aber noch nicht signiert, sodass Windows vor dem Start warnen kann. Die Mac-Server-App benötigt einen Apple-Chip. Die gefundene Datenschutzerklärung gilt für die separate Desktop-App LibrePhotos Viewer, nicht für den Server; die Doku-Seite hat weder Impressum noch Server-Datenschutzseite. Die Mobil-App ist noch nicht erschienen."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "LibrePhotos"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "LibrePhotos": "1.9.0"
          },
          {
            "Merkmal": "Zuletzt aktualisiert",
            "LibrePhotos": "31. Dezember 2026"
          },
          {
            "Merkmal": "Lizenz",
            "LibrePhotos": "MIT"
          },
          {
            "Merkmal": "Plattform",
            "LibrePhotos": "Windows 10/11, Mac mit Apple-Chip, Linux, Docker"
          },
          {
            "Merkmal": "Lokale KI-Modelle",
            "LibrePhotos": "InsightFace, OpenCLIP, LFM2.5-VL, PP-OCRv6"
          },
          {
            "Merkmal": "RAM",
            "LibrePhotos": "mindestens 4 GB, empfohlen 8 GB+"
          },
          {
            "Merkmal": "Preis",
            "LibrePhotos": "Kostenlos"
          },
          {
            "Merkmal": "Betreuer",
            "LibrePhotos": "Ein namentlich genannter Betreuer, per Sponsoring finanziert; Land nicht genannt"
          }
        ]
      },
      "setup": {
        "id": "setup",
        "title": "LibrePhotos einrichten",
        "content": [
          "**Die Schritte folgen den Anleitungen des Projekts für [Windows](https://github.com/LibrePhotos/librephotos/blob/dev/apps/docs/docs/installation/windows-standalone.md), [Mac](https://github.com/LibrePhotos/librephotos/blob/dev/apps/docs/docs/installation/macos.md) und [Linux](https://github.com/LibrePhotos/librephotos/blob/dev/apps/docs/docs/installation/linux.md).**"
        ],
        "numberedItems": [
          "Programm holen: LibrePhotos-Setup.exe für Windows, die .dmg-Datei für Macs mit Apple-Chip oder der Einzeiler für Linux (ohne sudo ausführen).",
          "Installieren. Unter Windows kann eine Warnung erscheinen, weil der Installer noch nicht signiert ist; auf dem Mac die App in „Programme“ ziehen.",
          "Die Fragen beim ersten Start beantworten: Ziel, Name und Ort der Fotos.",
          "Den einmaligen Modell-Download abwarten; dafür ist eine Internetverbindung nötig.",
          "Ins Suchfeld tippen. Die Fotos bleiben in ihrem Ordner; LibrePhotos verschiebt und kopiert sie nicht."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Hardware-Anforderungen",
        "items": [
          "**Arbeitsspeicher:** mindestens 4 GB, empfohlen 8 GB oder mehr.",
          "**Prozessor:** mindestens 2 Kerne, empfohlen 4 oder mehr.",
          "**Speicherplatz:** 10 GB plus Ihre Fotosammlung; SSD empfohlen.",
          "**Systeme:** Windows 10 oder 11 (64-Bit), Macs mit Apple-Chip ab macOS 14, aktuelle 64-Bit-Linux-Distributionen oder Docker."
        ],
        "note": "Angaben aus dem [README des Projekts](https://github.com/LibrePhotos/librephotos#readme) und den Installationsanleitungen."
      },
      "whatIs": {
        "id": "what-is-librephotos",
        "title": "Was LibrePhotos kann",
        "content": [
          "**LibrePhotos durchsucht Ihre Fotoordner und baut eine durchsuchbare Bibliothek mit Zeitleiste, Karte, Personen und Alben auf.** Es verarbeitet RAW-, HEIC- und JPEG-XL-Dateien, Videos und Live Photos und hält RAW+JPEG-Paare, Serienbilder und Duplikate in Ordnung.",
          "Mehrere Benutzer können einen Server teilen, mit geteilten Alben und öffentlichen Links. Die Anmeldung kann über OpenID Connect laufen, und eine REST-API mit Swagger- und ReDoc-Seiten ist enthalten.",
          "Das Repository enthält außerdem LibrePhotos Viewer, eine Desktop-App zum Durchsuchen von Ordnern ohne Server, sowie eine Expo-Mobil-App, die laut Dokumentation noch nicht erschienen ist."
        ]
      },
      "details": {
        "id": "local-ai",
        "title": "Lokale KI-Modelle und Einrichtung",
        "content": [
          "**Alle KI-Funktionen nutzen mitgelieferte ONNX-Modelle, die auf der CPU laufen, in Docker auch auf einer GPU.** Nur das OpenCLIP-Modell ist immer nötig; Bildbeschreibungen, Gesichter und Texterkennung lassen sich abschalten."
        ],
        "columns": [
          "Komponente",
          "Aufgabe"
        ],
        "rows": [
          {
            "Komponente": "InsightFace + Clustering",
            "Aufgabe": "Erkennt Gesichter und gruppiert sie zu Personen"
          },
          {
            "Komponente": "OpenCLIP ViT-B/32",
            "Aufgabe": "Tags, semantische Suche und ähnliche Fotos"
          },
          {
            "Komponente": "LFM2.5-VL (450M)",
            "Aufgabe": "Optionale Bildbeschreibungen"
          },
          {
            "Komponente": "PP-OCRv6",
            "Aufgabe": "Liest Text in Fotos"
          },
          {
            "Komponente": "ExifTool-Datenbank",
            "Aufgabe": "Ortsnamen offline, nur Städte"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Anwendungsbeispiele",
        "items": [
          "**Nach Motiv suchen:** ein einfaches Wort wie Hund, Strand, Geburtstag oder Schnee eingeben.",
          "**Nach Person, Ort oder Jahr suchen:** einen vergebenen Namen oder etwa Paris oder 2019 verwenden.",
          "**Externe Festplatte:** den Ordner einmal wählen; laut Dokumentation kann man das Laufwerk abziehen und die kleineren Kopien weiter ansehen und durchsuchen."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "items": [
          "**Suchen, bevor der Import fertig ist.** Die Treffer kommen nach und nach, während LibrePhotos die Fotos liest.",
          "**Offline beginnen.** Die Erkennungsmodelle müssen einmal geladen werden (unter Windows etwa 650 MB, unter Linux etwa 1 GB).",
          "**Glauben, das Schließen des Fensters beende das Programm.** Es läuft im Infobereich oder in der Menüleiste weiter; beenden mit „Quit LibrePhotos“.",
          "**Den Linux-Befehl mit sudo ausführen.** Laut Anleitung als eigener Benutzer starten."
        ],
        "note": "Quellen: [Fragen und Antworten](https://github.com/LibrePhotos/librephotos/blob/dev/apps/docs/docs/user-guide/faq.md) und Installationsanleitungen."
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und Grenzen",
        "content": [
          "**Laut Dokumentation bleiben Ihre Fotos auf Ihrem Rechner, doch einige Funktionen greifen standardmäßig aufs Internet zu.**"
        ],
        "items": [
          "Modelle werden beim ersten Gebrauch von Hugging Face und GitHub geladen; die Offline-Anleitung listet die Dateien auf, die Sie von Hand ablegen.",
          "Der Kartenhintergrund wird standardmäßig von einer PhotoPrism-Adresse geladen; die Offline-Anleitung rät für eine vollständig offline betriebene Installation zu „None (hide map)“.",
          "Neue Installationen schlagen Ortsnamen in einer Offline-Datenbank nach; Installationen vor Version 1.4.0 nutzen eventuell noch den Online-Dienst Nominatim.",
          "Laut Dokumentation werden Fehlerberichte auf Ihrem Server gespeichert und erst weitergegeben, wenn ein Admin dies entscheidet.",
          "Der Windows-Installer ist noch nicht signiert, und die Doku-Seite nennt weder Firma noch Impressum noch eine Datenschutzerklärung für den Server."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "LibrePhotos im Vergleich zu Alternativen",
        "content": [
          "Das sind selbst gehostete Fotobibliotheken mit KI-gestützter Suche."
        ],
        "columns": [
          "Werkzeug",
          "Wählen Sie es, wenn",
          "Preis"
        ],
        "rows": [
          {
            "Werkzeug": "LibrePhotos",
            "Wählen Sie es, wenn": "Sie einen Windows- oder Mac-Installer mit eingebauten Bildbeschreibungen und Textsuche wollen",
            "Preis": "Kostenlos"
          },
          {
            "Werkzeug": "[Immich](/de/power-local-llm/immich-review)",
            "Wählen Sie es, wenn": "Sie veröffentlichte iOS- und Android-Apps wollen",
            "Preis": "Kostenlos"
          },
          {
            "Werkzeug": "[PhotoPrism](/de/power-local-llm/photoprism-review)",
            "Wählen Sie es, wenn": "Sie bezahlte Mitgliedschaften für Zusatzfunktionen akzeptieren",
            "Preis": "Kostenlos, bezahlte Editionen"
          },
          {
            "Werkzeug": "[Photoview](/de/power-local-llm/photoview-review)",
            "Wählen Sie es, wenn": "Sie eine einfache ordnerbasierte Galerie wollen",
            "Preis": "Kostenlos"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufig gestellte Fragen",
        "faqs": [
          {
            "q": "Ist LibrePhotos kostenlos?",
            "a": "Ja. Der Code steht unter der MIT-Lizenz und ist kostenlos nutzbar. Der Betreuer nimmt freiwillige Unterstützung per Sponsoring an."
          },
          {
            "q": "Gibt es eine Handy-App?",
            "a": "Die offizielle App LibrePhotos Mobile ist noch nicht erschienen, nutzen Sie daher den Browser Ihres Smartphones. Die Doku nennt außerdem UhuruPhotos, einen separaten Android-Client in offener Beta."
          },
          {
            "q": "Brauche ich Docker?",
            "a": "Nein. Windows, Mac und Linux haben eigene Installer. Docker ist für ein NAS oder einen dauerhaft laufenden Server gedacht."
          },
          {
            "q": "Wie viel RAM braucht es?",
            "a": "Die README nennt 4 GB als Minimum und 8 GB oder mehr als Empfehlung, weil Gesichtserkennung, Szenenklassifizierung und Bildbeschreibungen viel Speicher brauchen."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "LibrePhotos eignet sich für Menschen, die KI-Fotosuche auf einem Windows-PC, Mac, Linux-Rechner oder Heimserver ohne Cloud-Dienst wollen und ein Setup mit Installer bevorzugen.",
          "Die Vorbehalte: Die offizielle Mobil-App ist noch nicht erschienen, die Mac-Server-App braucht einen Apple-Chip, der Windows-Installer ist nicht signiert, der standardmäßige Kartenstil kontaktiert einen Drittserver, und weder eine Firma noch eine Server-Datenschutzerklärung wird genannt."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[GitHub-README](https://github.com/LibrePhotos/librephotos) — Funktionen, Machine-Learning-Stack und Systemanforderungen.",
          "[Download-Seite](https://docs.librephotos.com/download) — welches Programm wo läuft.",
          "[Offline-Einrichtung](https://docs.librephotos.com/docs/user-guide/offline-setup) — Modell-Downloads und Karteneinstellungen.",
          "[Releases](https://github.com/LibrePhotos/librephotos/releases) — Version 1.9.0 und Installer-Dateien.",
          "[Datenschutzerklärung des Viewers](https://docs.librephotos.com/docs/user-guide/desktop/privacy) — gilt nur für die Viewer-App.",
          "[Windows](https://github.com/LibrePhotos/librephotos/blob/dev/apps/docs/docs/installation/windows-standalone.md), [Mac](https://github.com/LibrePhotos/librephotos/blob/dev/apps/docs/docs/installation/macos.md), [Linux](https://github.com/LibrePhotos/librephotos/blob/dev/apps/docs/docs/installation/linux.md), [FAQ](https://github.com/LibrePhotos/librephotos/blob/dev/apps/docs/docs/user-guide/faq.md) — 2027-01-01."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterführende Artikel",
        "items": [
          "[Verzeichnis lokaler KI-Apps](/de/directory) — weitere lokale KI-Werkzeuge.",
          "[Bild- und Videowerkzeuge im Vergleich](/de/power-local-llm/local-llm-images-video-compared) — der Kategorievergleich für Bild- und Videowerkzeuge."
        ]
      }
    }
  },
  "es": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-20",
    "dateModified": "2026-12-20",
    "next_refresh_due": "2027-06-20",
    "theme": "Overview & Reference",
    "heroImage": "/images/librephotos-review-hero-es.webp",
    "title": "LibrePhotos reseña: búsqueda de fotos con IA sin Docker",
    "seoTitle": "LibrePhotos reseña: búsqueda de fotos con IA sin Docker",
    "intro": "LibrePhotos es un gestor de fotos de código abierto que encuentra caras, lugares, objetos y texto en tu biblioteca y te deja buscar con palabras sencillas como «perro en una playa». Sus modelos de IA se ejecutan en tu propio equipo o servidor. Esta reseña cubre la instalación, los modelos de IA locales, qué puede salir a internet y qué alternativas comparar.",
    "metaDescription": "LibrePhotos, reseña: búsqueda de fotos con IA local y gratis, con programas listos para Windows, Mac y Linux sin Docker. Instalación y alternativas.",
    "twitterDescription": "LibrePhotos, reseña: búsqueda de fotos con IA local y gratis, con programas listos para Windows, Mac y Linux sin Docker. Instalación y alternativas.",
    "audience": "Personas que quieren buscar y organizar una biblioteca grande de fotos sin un servicio en la nube, en un PC con Windows, un Mac con chip Apple, un equipo Linux o un servidor doméstico.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "librephotos review",
    "targetKeywords": [
      "reseña librephotos",
      "librephotos vs immich",
      "alternativa a google fotos autoalojada",
      "búsqueda de fotos con ia local",
      "librephotos reconocimiento facial"
    ],
    "current_models_mentioned": [
      "InsightFace",
      "OpenCLIP ViT-B/32",
      "LFM2.5-VL",
      "PP-OCRv6"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**LibrePhotos ofrece búsqueda de fotos con IA en programas listos para Windows, Mac con chip de Apple y Linux, sin necesidad de Docker, y los modelos se ejecutan en tu equipo.** Es gratuito con licencia MIT: reconoce caras, lee el texto de las fotos, escribe descripciones y busca por significado. Según la documentación, las fotos no se suben a ningún sitio.",
    "quickAnswerTop": {
      "es": {
        "question": "¿LibrePhotos ejecuta su IA en local?",
        "answer": "Sí, y puedes probarlo sin Docker: el proyecto ofrece programas para Windows, Mac con chip de Apple y Linux. Según la documentación, la detección de caras, etiquetas, descripciones, búsqueda semántica y reconocimiento de texto se ejecutan con ONNX Runtime en tu equipo tras una descarga única de modelos.",
        "bullets": [
          "Licencia MIT y gratis; instaladores para Windows y Mac con chip Apple, un comando para Linux y Docker para servidores.",
          "Mínimo 4 GB de RAM; se recomiendan 8 GB o más para las funciones de aprendizaje automático.",
          "La app móvil oficial aún no se ha publicado, así que en el teléfono se usa el navegador."
        ],
        "updatedDate": "2026-12-20"
      }
    },
    "toc": [
      {
        "label": "Respuesta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Cómo obtener LibrePhotos",
        "anchor": "get-it"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Cómo configurar LibrePhotos",
        "anchor": "setup"
      },
      {
        "label": "Requisitos de hardware",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Qué hace",
        "anchor": "what-is-librephotos"
      },
      {
        "label": "Modelos de IA locales",
        "anchor": "local-ai"
      },
      {
        "label": "Ejemplos de uso",
        "anchor": "usage-examples"
      },
      {
        "label": "Errores frecuentes",
        "anchor": "common-mistakes"
      },
      {
        "label": "Privacidad y límites",
        "anchor": "privacy"
      },
      {
        "label": "Alternativas",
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
        "id": "key-takeaways",
        "title": "Puntos clave",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "LibrePhotos es un gestor de fotos de código abierto y autoalojado con búsqueda por IA integrada."
          },
          {
            "type": "plain-terms",
            "text": "Le indicas tus carpetas de fotos y encuentra personas, lugares, objetos y texto, de modo que puedes buscar por lo que hay en cada imagen."
          }
        ],
        "items": [
          "Lee formatos habituales como RAW, HEIC y JPEG XL, además de vídeos y Live Photos.",
          "Agrupación de caras, descripciones, etiquetas, fotos similares, búsqueda semántica y texto en fotos.",
          "Varios usuarios, álbumes compartidos, enlaces públicos e inicio de sesión con OpenID Connect.",
          "La versión 1.9.0 se publicó el 17 de diciembre de 2026.",
          "La app web incluye archivos de traducción para más de 30 idiomas; su grado de finalización varía."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum no ha probado LibrePhotos de primera mano. Esta reseña se basa en el repositorio y la documentación del proyecto."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo obtener LibrePhotos",
        "content": [
          "**En Windows o en un Mac con chip Apple, descarga el instalador y ábrelo; en Linux pega un comando; en un NAS o un servidor siempre encendido usa Docker.** En el primer arranque, LibrePhotos te hace unas preguntas breves sobre lo que quieres hacer."
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Sitio web",
            "Enlace": "[docs.librephotos.com](https://docs.librephotos.com)"
          },
          {
            "Elemento": "Windows 10 y 11 (64 bits)",
            "Enlace": "[LibrePhotos-Setup.exe](https://docs.librephotos.com/docs/installation/windows-standalone)"
          },
          {
            "Elemento": "Mac (chip Apple, macOS 14 o posterior)",
            "Enlace": "[LibrePhotos Server (.dmg)](https://docs.librephotos.com/docs/installation/macos)"
          },
          {
            "Elemento": "Linux (un comando)",
            "Enlace": "[Guía de instalación para Linux](https://docs.librephotos.com/docs/installation/linux)"
          },
          {
            "Elemento": "Docker (contenedor único)",
            "Enlace": "[Guía del contenedor único](https://docs.librephotos.com/docs/installation/unified-deployment)"
          },
          {
            "Elemento": "Código fuente",
            "Enlace": "[LibrePhotos on GitHub](https://github.com/LibrePhotos/librephotos)"
          },
          {
            "Elemento": "Versiones publicadas",
            "Enlace": "[GitHub Releases](https://github.com/LibrePhotos/librephotos/releases)"
          },
          {
            "Elemento": "Política de privacidad (app Viewer)",
            "Enlace": "[Política de privacidad de LibrePhotos Viewer](https://docs.librephotos.com/docs/user-guide/desktop/privacy)"
          }
        ],
        "note": "El instalador de Windows no necesita permisos de administrador, pero aún no está firmado, por lo que Windows puede mostrar un aviso. La app de servidor para Mac necesita un chip Apple. La política de privacidad encontrada cubre la app de escritorio independiente LibrePhotos Viewer, no el servidor; el sitio de documentación no tiene aviso legal ni página de privacidad del servidor. La app móvil aún no se ha publicado."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Característica",
          "LibrePhotos"
        ],
        "rows": [
          {
            "Característica": "Versión",
            "LibrePhotos": "1.9.0"
          },
          {
            "Característica": "Última actualización",
            "LibrePhotos": "31 de diciembre de 2026"
          },
          {
            "Característica": "Licencia",
            "LibrePhotos": "MIT"
          },
          {
            "Característica": "Plataforma",
            "LibrePhotos": "Windows 10/11, Mac con chip Apple, Linux, Docker"
          },
          {
            "Característica": "Modelos de IA locales",
            "LibrePhotos": "InsightFace, OpenCLIP, LFM2.5-VL, PP-OCRv6"
          },
          {
            "Característica": "RAM",
            "LibrePhotos": "mínimo 4 GB, recomendado 8 GB+"
          },
          {
            "Característica": "Precio",
            "LibrePhotos": "Gratis"
          },
          {
            "Característica": "Mantenedor",
            "LibrePhotos": "Un mantenedor identificado, financiado con patrocinios; país no indicado"
          }
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Cómo configurar LibrePhotos",
        "content": [
          "**Los pasos siguen las guías del proyecto para [Windows](https://github.com/LibrePhotos/librephotos/blob/dev/apps/docs/docs/installation/windows-standalone.md), [Mac](https://github.com/LibrePhotos/librephotos/blob/dev/apps/docs/docs/installation/macos.md) y [Linux](https://github.com/LibrePhotos/librephotos/blob/dev/apps/docs/docs/installation/linux.md).**"
        ],
        "numberedItems": [
          "Consigue el programa: LibrePhotos-Setup.exe para Windows, el .dmg para un Mac con chip de Apple o el comando de una línea para Linux (sin sudo).",
          "Instálalo. En Windows puede aparecer un aviso porque el instalador aún no está firmado; en Mac, arrastra la app a Aplicaciones.",
          "Responde las preguntas del primer arranque: qué quieres hacer, tu nombre y dónde están tus fotos.",
          "Espera a que termine la descarga única de modelos; necesita internet.",
          "Escribe en el buscador. Tus fotos siguen en su carpeta; LibrePhotos no las mueve ni las copia."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware",
        "items": [
          "**Memoria:** mínimo 4 GB, recomendado 8 GB o más.",
          "**Procesador:** mínimo 2 núcleos, recomendado 4 o más.",
          "**Almacenamiento:** 10 GB más tu biblioteca; se recomienda SSD.",
          "**Sistemas:** Windows 10 u 11 de 64 bits, Mac con chip de Apple y macOS 14 o posterior, distribuciones Linux de 64 bits actuales o Docker."
        ],
        "note": "Datos del [README del proyecto](https://github.com/LibrePhotos/librephotos#readme) y las guías de instalación."
      },
      "whatIs": {
        "id": "what-is-librephotos",
        "title": "Qué hace LibrePhotos",
        "content": [
          "**LibrePhotos analiza tus carpetas de fotos y crea una biblioteca con búsqueda, línea de tiempo, mapa, personas y álbumes.** Acepta archivos RAW, HEIC y JPEG XL, vídeos y Live Photos, y mantiene ordenados los pares RAW+JPEG, las ráfagas y los duplicados.",
          "Varios usuarios pueden compartir un servidor, con álbumes compartidos y enlaces públicos. El inicio de sesión puede usar OpenID Connect, y se incluye una API REST con páginas Swagger y ReDoc.",
          "El repositorio incluye también LibrePhotos Viewer, una app de escritorio para explorar carpetas sin servidor, y una app móvil Expo que la documentación indica como aún no publicada."
        ]
      },
      "details": {
        "id": "local-ai",
        "title": "Modelos de IA locales y configuración",
        "content": [
          "**Todas las funciones de IA usan modelos ONNX incluidos que se ejecutan en la CPU, o en Docker también en una GPU.** Solo el modelo OpenCLIP es siempre obligatorio; las descripciones, las caras y el reconocimiento de texto se pueden desactivar."
        ],
        "columns": [
          "Componente",
          "Función"
        ],
        "rows": [
          {
            "Componente": "InsightFace + agrupación",
            "Función": "Detecta caras y las agrupa en personas"
          },
          {
            "Componente": "OpenCLIP ViT-B/32",
            "Función": "Etiquetas, búsqueda semántica y fotos similares"
          },
          {
            "Componente": "LFM2.5-VL (450M)",
            "Función": "Descripciones de fotos opcionales"
          },
          {
            "Componente": "PP-OCRv6",
            "Función": "Lee el texto de las fotos"
          },
          {
            "Componente": "Base de datos de ExifTool",
            "Función": "Nombres de lugares sin conexión, solo ciudades"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Ejemplos de uso",
        "items": [
          "**Buscar por escena:** escribe una palabra sencilla como perro, playa, cumpleaños o nieve.",
          "**Buscar por persona, lugar o año:** un nombre que hayas asignado o, por ejemplo, París o 2019.",
          "**Disco externo:** elige la carpeta una vez; la documentación dice que puedes desconectarlo y seguir viendo y buscando las copias reducidas."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores frecuentes",
        "items": [
          "**Buscar antes de que termine la importación.** Los resultados aparecen a medida que LibrePhotos lee las fotos.",
          "**Empezar sin conexión.** Los modelos de reconocimiento deben descargarse una vez (unos 650 MB en Windows y 1 GB en Linux).",
          "**Creer que cerrar la ventana cierra el programa.** Sigue en la bandeja o en la barra de menús; usa Quit LibrePhotos.",
          "**Ejecutar el comando de Linux con sudo.** La guía pide ejecutarlo con tu usuario."
        ],
        "note": "Fuentes: [preguntas y respuestas](https://github.com/LibrePhotos/librephotos/blob/dev/apps/docs/docs/user-guide/faq.md) y guías de instalación."
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y límites",
        "content": [
          "**La documentación dice que tus fotos se quedan en tu equipo, pero algunas funciones acceden a internet de forma predeterminada.**"
        ],
        "items": [
          "Los modelos se descargan al primer uso desde Hugging Face y GitHub; la guía sin conexión lista los archivos que puedes colocar a mano.",
          "El fondo del mapa se carga por defecto desde una dirección alojada por PhotoPrism; la guía sin conexión indica elegir «None (hide map)» para una instalación totalmente sin conexión.",
          "Las instalaciones nuevas buscan los nombres de lugares en una base de datos sin conexión; las anteriores a la versión 1.4.0 pueden seguir usando el servicio en línea Nominatim.",
          "Según la documentación, los errores se guardan en tu servidor y no se envían a ningún sitio hasta que un administrador decide compartirlos.",
          "El instalador de Windows aún no está firmado, y el sitio de documentación no nombra empresa, aviso legal ni política de privacidad del servidor."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "LibrePhotos frente a las alternativas",
        "content": [
          "Son bibliotecas de fotos autoalojadas con búsqueda basada en IA."
        ],
        "columns": [
          "Herramienta",
          "Elígela si",
          "Precio"
        ],
        "rows": [
          {
            "Herramienta": "LibrePhotos",
            "Elígela si": "Quieres un instalador para Windows o Mac con descripciones y búsqueda de texto integradas",
            "Precio": "Gratis"
          },
          {
            "Herramienta": "[Immich](/es/power-local-llm/immich-review)",
            "Elígela si": "Quieres apps para iOS y Android ya publicadas",
            "Precio": "Gratis"
          },
          {
            "Herramienta": "[PhotoPrism](/es/power-local-llm/photoprism-review)",
            "Elígela si": "Aceptas membresías de pago para funciones extra",
            "Precio": "Gratis, ediciones de pago"
          },
          {
            "Herramienta": "[Photoview](/es/power-local-llm/photoview-review)",
            "Elígela si": "Quieres una galería sencilla basada en carpetas",
            "Precio": "Gratis"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿LibrePhotos es gratis?",
            "a": "Sí. El código tiene licencia MIT y se puede usar gratis. El mantenedor acepta patrocinios voluntarios."
          },
          {
            "q": "¿Tiene app para el teléfono?",
            "a": "La app oficial LibrePhotos Mobile aún no se ha publicado, así que usa el navegador del teléfono. La documentación menciona también UhuruPhotos, un cliente Android independiente en beta abierta."
          },
          {
            "q": "¿Necesito Docker?",
            "a": "No. Windows, Mac y Linux tienen sus propios instaladores. Docker es para un NAS o un servidor siempre encendido."
          },
          {
            "q": "¿Cuánta RAM necesita?",
            "a": "El README indica 4 GB como mínimo y 8 GB o más como recomendación, porque el reconocimiento facial, la clasificación de escenas y las descripciones consumen mucha memoria."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "LibrePhotos encaja con quien quiere búsqueda de fotos con IA en un PC con Windows, un Mac, un equipo Linux o un servidor doméstico sin servicio en la nube, y prefiere una instalación con instalador.",
          "Las reservas: la app móvil oficial aún no se ha publicado, la app de servidor para Mac necesita un chip Apple, el instalador de Windows no está firmado, el estilo de mapa predeterminado contacta con un servidor de terceros y no se nombra ninguna empresa ni política de privacidad del servidor."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[README de GitHub](https://github.com/LibrePhotos/librephotos) — funciones, pila de aprendizaje automático y requisitos del sistema.",
          "[Página de descarga](https://docs.librephotos.com/download) — qué programa funciona dónde.",
          "[Configuración sin conexión](https://docs.librephotos.com/docs/user-guide/offline-setup) — descarga de modelos y ajustes del mapa.",
          "[Versiones publicadas](https://github.com/LibrePhotos/librephotos/releases) — versión 1.9.0 y archivos de instalación.",
          "[Política de privacidad del Viewer](https://docs.librephotos.com/docs/user-guide/desktop/privacy) — solo cubre la app Viewer.",
          "[Windows](https://github.com/LibrePhotos/librephotos/blob/dev/apps/docs/docs/installation/windows-standalone.md), [Mac](https://github.com/LibrePhotos/librephotos/blob/dev/apps/docs/docs/installation/macos.md), [Linux](https://github.com/LibrePhotos/librephotos/blob/dev/apps/docs/docs/installation/linux.md), [FAQ](https://github.com/LibrePhotos/librephotos/blob/dev/apps/docs/docs/user-guide/faq.md) — 2027-01-01."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Directorio de apps de IA local](/es/directory) — más herramientas de IA local.",
          "[Herramientas de imagen y vídeo comparadas](/es/power-local-llm/local-llm-images-video-compared) — la comparativa de la categoría de herramientas de imagen y vídeo."
        ]
      }
    }
  },
  "fr": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-20",
    "dateModified": "2026-12-20",
    "next_refresh_due": "2027-06-20",
    "theme": "Overview & Reference",
    "heroImage": "/images/librephotos-review-hero-fr.webp",
    "title": "LibrePhotos : avis sur la recherche photo IA sans Docker",
    "seoTitle": "LibrePhotos : avis sur la recherche photo IA sans Docker",
    "intro": "LibrePhotos est un gestionnaire de photos open source qui repère visages, lieux, objets et texte dans votre photothèque et permet de la fouiller avec des mots simples comme « chien sur une plage ». Ses modèles d’IA tournent sur votre propre ordinateur ou serveur. Cette review couvre l’installation, les modèles d’IA locaux, ce qui peut sortir sur Internet et les alternatives à comparer.",
    "metaDescription": "LibrePhotos, avis : recherche de photos par IA locale et gratuite, programmes prêts pour Windows, Mac et Linux, sans Docker. Installation, alternatives.",
    "twitterDescription": "LibrePhotos, avis : recherche de photos par IA locale et gratuite, programmes prêts pour Windows, Mac et Linux, sans Docker. Installation, alternatives.",
    "audience": "Personnes qui veulent chercher et organiser une grande photothèque sans service cloud, sur un PC Windows, un Mac à puce Apple, un ordinateur Linux ou un serveur domestique.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "librephotos review",
    "targetKeywords": [
      "test librephotos",
      "librephotos vs immich",
      "alternative google photos auto-hébergée",
      "recherche de photos ia locale",
      "librephotos reconnaissance faciale"
    ],
    "current_models_mentioned": [
      "InsightFace",
      "OpenCLIP ViT-B/32",
      "LFM2.5-VL",
      "PP-OCRv6"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**LibrePhotos offre la recherche de photos par IA dans des programmes prêts pour Windows, Mac à puce Apple et Linux, sans Docker, avec des modèles exécutés sur votre ordinateur.** Gratuit sous licence MIT, il reconnaît les visages, lit le texte dans les photos, rédige des légendes et cherche par le sens. Selon la documentation, les photos ne sont pas envoyées en ligne.",
    "quickAnswerTop": {
      "fr": {
        "question": "L’IA de LibrePhotos tourne-t-elle en local ?",
        "answer": "Oui, et vous pouvez l’essayer sans Docker : le projet propose des programmes pour Windows, Mac à puce Apple et Linux. D’après la documentation, détection des visages, étiquettes, légendes, recherche sémantique et reconnaissance de texte passent par ONNX Runtime sur votre machine, après un téléchargement unique des modèles.",
        "bullets": [
          "Licence MIT et gratuit ; installeurs pour Windows et Mac à puce Apple, une commande pour Linux, Docker pour les serveurs.",
          "4 Go de RAM minimum ; 8 Go ou plus sont recommandés pour les fonctions d’apprentissage automatique.",
          "L’application mobile officielle n’est pas encore sortie : sur téléphone, on utilise le navigateur."
        ],
        "updatedDate": "2026-12-20"
      }
    },
    "toc": [
      {
        "label": "Réponse rapide",
        "anchor": "quick-answer"
      },
      {
        "label": "Obtenir LibrePhotos",
        "anchor": "get-it"
      },
      {
        "label": "En un coup d’œil",
        "anchor": "at-a-glance"
      },
      {
        "label": "Installer et configurer LibrePhotos",
        "anchor": "setup"
      },
      {
        "label": "Configuration requise",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Ce qu’il fait",
        "anchor": "what-is-librephotos"
      },
      {
        "label": "Modèles d’IA locaux",
        "anchor": "local-ai"
      },
      {
        "label": "Exemples d’utilisation",
        "anchor": "usage-examples"
      },
      {
        "label": "Erreurs fréquentes",
        "anchor": "common-mistakes"
      },
      {
        "label": "Confidentialité et limites",
        "anchor": "privacy"
      },
      {
        "label": "Alternatives",
        "anchor": "vs-alternatives"
      },
      {
        "label": "FAQ",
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
        "label": "Lectures associées",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "key-takeaways",
        "title": "Points clés",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "LibrePhotos est un gestionnaire de photos open source et auto-hébergé, avec recherche par IA intégrée."
          },
          {
            "type": "plain-terms",
            "text": "Vous lui indiquez vos dossiers de photos, il repère personnes, lieux, objets et texte, et vous cherchez ensuite selon ce que montre l’image."
          }
        ],
        "items": [
          "Lit les formats courants dont RAW, HEIC et JPEG XL, ainsi que vidéos et Live Photos.",
          "Regroupement de visages, légendes, étiquettes, photos similaires, recherche sémantique et texte dans les photos.",
          "Plusieurs utilisateurs, albums partagés, liens publics et connexion OpenID Connect.",
          "La version 1.9.0 est sortie le 17 décembre 2026.",
          "L’application web inclut des fichiers de traduction pour plus de 30 langues ; leur degré d’achèvement varie."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum n’a pas testé LibrePhotos en conditions réelles. Cet avis s’appuie sur le dépôt et la documentation du projet."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir LibrePhotos",
        "content": [
          "**Sous Windows ou sur un Mac à puce Apple, téléchargez l’installeur et ouvrez-le ; sous Linux, collez une commande ; sur un NAS ou un serveur toujours allumé, utilisez Docker.** Au premier démarrage, LibrePhotos pose quelques questions courtes sur ce que vous voulez faire."
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Site web",
            "Lien": "[docs.librephotos.com](https://docs.librephotos.com)"
          },
          {
            "Élément": "Windows 10 et 11 (64 bits)",
            "Lien": "[LibrePhotos-Setup.exe](https://docs.librephotos.com/docs/installation/windows-standalone)"
          },
          {
            "Élément": "Mac (puce Apple, macOS 14 ou plus récent)",
            "Lien": "[LibrePhotos Server (.dmg)](https://docs.librephotos.com/docs/installation/macos)"
          },
          {
            "Élément": "Linux (une commande)",
            "Lien": "[Guide d’installation Linux](https://docs.librephotos.com/docs/installation/linux)"
          },
          {
            "Élément": "Docker (conteneur unique)",
            "Lien": "[Guide du conteneur unique](https://docs.librephotos.com/docs/installation/unified-deployment)"
          },
          {
            "Élément": "Code source",
            "Lien": "[LibrePhotos on GitHub](https://github.com/LibrePhotos/librephotos)"
          },
          {
            "Élément": "Versions publiées",
            "Lien": "[GitHub Releases](https://github.com/LibrePhotos/librephotos/releases)"
          },
          {
            "Élément": "Politique de confidentialité (application Viewer)",
            "Lien": "[Politique de confidentialité de LibrePhotos Viewer](https://docs.librephotos.com/docs/user-guide/desktop/privacy)"
          }
        ],
        "note": "L’installeur Windows n’exige pas de droits d’administrateur mais n’est pas encore signé : Windows peut donc afficher un avertissement. L’application serveur pour Mac exige une puce Apple. La politique de confidentialité trouvée concerne l’application de bureau distincte LibrePhotos Viewer, pas le serveur ; le site de documentation n’a ni mentions légales ni page de confidentialité du serveur. L’application mobile n’est pas encore sortie."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En un coup d’œil",
        "columns": [
          "Caractéristique",
          "LibrePhotos"
        ],
        "rows": [
          {
            "Caractéristique": "Version",
            "LibrePhotos": "1.9.0"
          },
          {
            "Caractéristique": "Dernière mise à jour",
            "LibrePhotos": "31 décembre 2026"
          },
          {
            "Caractéristique": "Licence",
            "LibrePhotos": "MIT"
          },
          {
            "Caractéristique": "Plateforme",
            "LibrePhotos": "Windows 10/11, Mac à puce Apple, Linux, Docker"
          },
          {
            "Caractéristique": "Modèles d’IA locaux",
            "LibrePhotos": "InsightFace, OpenCLIP, LFM2.5-VL, PP-OCRv6"
          },
          {
            "Caractéristique": "RAM",
            "LibrePhotos": "4 Go minimum, 8 Go+ recommandés"
          },
          {
            "Caractéristique": "Prix",
            "LibrePhotos": "Gratuit"
          },
          {
            "Caractéristique": "Mainteneur",
            "LibrePhotos": "Un mainteneur nommé, financé par des parrainages ; pays non indiqué"
          }
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Installer et configurer LibrePhotos",
        "content": [
          "**Ces étapes suivent les guides du projet pour [Windows](https://github.com/LibrePhotos/librephotos/blob/dev/apps/docs/docs/installation/windows-standalone.md), [Mac](https://github.com/LibrePhotos/librephotos/blob/dev/apps/docs/docs/installation/macos.md) et [Linux](https://github.com/LibrePhotos/librephotos/blob/dev/apps/docs/docs/installation/linux.md).**"
        ],
        "numberedItems": [
          "Récupérez le programme : LibrePhotos-Setup.exe pour Windows, le .dmg pour un Mac à puce Apple, ou la commande d’une ligne pour Linux (sans sudo).",
          "Installez-le. Sous Windows, un avertissement peut apparaître car l’installateur n’est pas encore signé ; sur Mac, glissez l’application dans Applications.",
          "Répondez aux questions du premier démarrage : votre objectif, votre nom et l’emplacement des photos.",
          "Laissez finir le téléchargement unique des modèles, qui demande une connexion Internet.",
          "Tapez dans la barre de recherche. Vos photos restent dans leur dossier : LibrePhotos ne les déplace ni ne les copie."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Configuration requise",
        "items": [
          "**Mémoire :** 4 Go au minimum, 8 Go ou plus recommandés.",
          "**Processeur :** 2 cœurs au minimum, 4 ou plus recommandés.",
          "**Stockage :** 10 Go en plus de votre photothèque ; SSD recommandé.",
          "**Systèmes :** Windows 10 ou 11 (64 bits), Mac à puce Apple sous macOS 14 ou plus récent, distributions Linux 64 bits récentes ou Docker."
        ],
        "note": "Chiffres du [README du projet](https://github.com/LibrePhotos/librephotos#readme) et des guides d’installation."
      },
      "whatIs": {
        "id": "what-is-librephotos",
        "title": "Ce que fait LibrePhotos",
        "content": [
          "**LibrePhotos analyse vos dossiers de photos et construit une photothèque consultable avec chronologie, carte, personnes et albums.** Il accepte les fichiers RAW, HEIC et JPEG XL, les vidéos et les Live Photos, et range les paires RAW+JPEG, les rafales et les doublons.",
          "Plusieurs utilisateurs peuvent partager un serveur, avec albums partagés et liens publics. La connexion peut passer par OpenID Connect, et une API REST avec pages Swagger et ReDoc est incluse.",
          "Le dépôt contient aussi LibrePhotos Viewer, une application de bureau pour parcourir des dossiers sans serveur, et une application mobile Expo que la documentation indique comme non encore sortie."
        ]
      },
      "details": {
        "id": "local-ai",
        "title": "Modèles d’IA locaux et installation",
        "content": [
          "**Toutes les fonctions d’IA utilisent des modèles ONNX fournis, exécutés sur le processeur, ou sous Docker aussi sur un GPU.** Seul le modèle OpenCLIP est toujours requis ; légendes, visages et reconnaissance de texte peuvent être désactivés."
        ],
        "columns": [
          "Composant",
          "Rôle"
        ],
        "rows": [
          {
            "Composant": "InsightFace + regroupement",
            "Rôle": "Détecte les visages et les regroupe en personnes"
          },
          {
            "Composant": "OpenCLIP ViT-B/32",
            "Rôle": "Étiquettes, recherche sémantique et photos similaires"
          },
          {
            "Composant": "LFM2.5-VL (450M)",
            "Rôle": "Légendes de photos facultatives"
          },
          {
            "Composant": "PP-OCRv6",
            "Rôle": "Lit le texte dans les photos"
          },
          {
            "Composant": "Base ExifTool",
            "Rôle": "Noms de lieux hors ligne, villes seulement"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemples d’utilisation",
        "items": [
          "**Chercher par scène :** tapez un mot simple comme chien, plage, anniversaire ou neige.",
          "**Chercher par personne, lieu ou année :** un nom que vous avez attribué, ou par exemple Paris ou 2019.",
          "**Disque externe :** choisissez le dossier une fois ; la documentation dit qu’on peut le débrancher et continuer à parcourir et chercher les copies réduites."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs fréquentes",
        "items": [
          "**Chercher avant la fin de l’import.** Les résultats s’ajoutent à mesure que LibrePhotos lit les photos.",
          "**Démarrer hors ligne.** Les modèles de reconnaissance doivent être téléchargés une fois (environ 650 Mo sous Windows, 1 Go sous Linux).",
          "**Croire que fermer la fenêtre arrête le programme.** Il continue dans la zone de notification ou la barre des menus ; utilisez Quit LibrePhotos.",
          "**Lancer la commande Linux avec sudo.** Le guide demande de l’exécuter avec votre propre compte."
        ],
        "note": "Sources : [questions et réponses](https://github.com/LibrePhotos/librephotos/blob/dev/apps/docs/docs/user-guide/faq.md) et guides d’installation."
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et limites",
        "content": [
          "**La documentation indique que vos photos restent sur votre ordinateur, mais quelques fonctions accèdent à Internet par défaut.**"
        ],
        "items": [
          "Les modèles se téléchargent au premier usage depuis Hugging Face et GitHub ; le guide hors ligne liste les fichiers à placer à la main.",
          "Le fond de carte se charge par défaut depuis une adresse hébergée par PhotoPrism ; le guide hors ligne conseille de choisir « None (hide map) » pour une installation totalement hors ligne.",
          "Les nouvelles installations cherchent les noms de lieux dans une base hors ligne ; les installations antérieures à la 1.4.0 peuvent encore utiliser le service en ligne Nominatim.",
          "Selon la documentation, les erreurs sont enregistrées sur votre serveur et ne sont transmises que si un administrateur décide de les partager.",
          "L’installeur Windows n’est pas encore signé, et le site de documentation ne nomme ni société, ni mentions légales, ni politique de confidentialité du serveur."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "LibrePhotos face aux alternatives",
        "content": [
          "Ce sont des photothèques auto-hébergées avec recherche par IA."
        ],
        "columns": [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        "rows": [
          {
            "Outil": "LibrePhotos",
            "À choisir si": "Vous voulez un installeur Windows ou Mac avec légendes et recherche de texte intégrées",
            "Prix": "Gratuit"
          },
          {
            "Outil": "[Immich](/fr/power-local-llm/immich-review)",
            "À choisir si": "Vous voulez des applications iOS et Android publiées",
            "Prix": "Gratuit"
          },
          {
            "Outil": "[PhotoPrism](/fr/power-local-llm/photoprism-review)",
            "À choisir si": "Vous acceptez des abonnements payants pour des fonctions en plus",
            "Prix": "Gratuit, éditions payantes"
          },
          {
            "Outil": "[Photoview](/fr/power-local-llm/photoview-review)",
            "À choisir si": "Vous voulez une galerie simple fondée sur les dossiers",
            "Prix": "Gratuit"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "LibrePhotos est-il gratuit ?",
            "a": "Oui. Le code est sous licence MIT et libre d’utilisation. Le mainteneur accepte des parrainages volontaires."
          },
          {
            "q": "Existe-t-il une application pour téléphone ?",
            "a": "L’application officielle LibrePhotos Mobile n’est pas encore sortie : utilisez le navigateur de votre téléphone. La documentation mentionne aussi UhuruPhotos, un client Android distinct en bêta ouverte."
          },
          {
            "q": "Ai-je besoin de Docker ?",
            "a": "Non. Windows, Mac et Linux ont leurs propres installeurs. Docker est destiné à un NAS ou à un serveur toujours allumé."
          },
          {
            "q": "De combien de RAM a-t-il besoin ?",
            "a": "Le README indique 4 Go au minimum et 8 Go ou plus en recommandation, car la reconnaissance de visages, la classification de scènes et les légendes consomment beaucoup de mémoire."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "LibrePhotos convient à ceux qui veulent une recherche de photos par IA sur un PC Windows, un Mac, un ordinateur Linux ou un serveur domestique sans service cloud, et qui préfèrent une installation par installeur.",
          "Les réserves : l’application mobile officielle n’est pas encore sortie, l’application serveur pour Mac exige une puce Apple, l’installeur Windows n’est pas signé, le style de carte par défaut contacte un serveur tiers, et aucune société ni politique de confidentialité du serveur n’est nommée."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[README GitHub](https://github.com/LibrePhotos/librephotos) — fonctions, pile d’apprentissage automatique et configuration requise.",
          "[Page de téléchargement](https://docs.librephotos.com/download) — quel programme sur quel système.",
          "[Installation hors ligne](https://docs.librephotos.com/docs/user-guide/offline-setup) — téléchargement des modèles et réglages de carte.",
          "[Versions publiées](https://github.com/LibrePhotos/librephotos/releases) — version 1.9.0 et fichiers d’installation.",
          "[Politique de confidentialité du Viewer](https://docs.librephotos.com/docs/user-guide/desktop/privacy) — ne concerne que l’application Viewer.",
          "[Windows](https://github.com/LibrePhotos/librephotos/blob/dev/apps/docs/docs/installation/windows-standalone.md), [Mac](https://github.com/LibrePhotos/librephotos/blob/dev/apps/docs/docs/installation/macos.md), [Linux](https://github.com/LibrePhotos/librephotos/blob/dev/apps/docs/docs/installation/linux.md), [FAQ](https://github.com/LibrePhotos/librephotos/blob/dev/apps/docs/docs/user-guide/faq.md) — 2027-01-01."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lectures associées",
        "items": [
          "[Annuaire des apps d’IA locale](/fr/directory) — d’autres outils d’IA locale.",
          "[Outils d’image et de vidéo comparés](/fr/power-local-llm/local-llm-images-video-compared) — la comparaison de la catégorie des outils d’image et de vidéo."
        ]
      }
    }
  },
  "ja": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-20",
    "dateModified": "2026-12-20",
    "next_refresh_due": "2027-06-20",
    "theme": "Overview & Reference",
    "heroImage": "/images/librephotos-review-hero-ja.webp",
    "title": "LibrePhotosレビュー：Docker不要のAI写真検索",
    "seoTitle": "LibrePhotosレビュー：Docker不要のAI写真検索",
    "intro": "LibrePhotosは、ライブラリ内の顔、場所、物、文字を見つけ、「海辺の犬」のような普通の言葉で検索できるオープンソースの写真管理ソフトです。AIモデルは自分のPCやサーバーで動作します。このレビューでは導入方法、ローカルAIモデル、外部に出る可能性のある通信、比較対象を扱います。",
    "metaDescription": "LibrePhotosのレビュー。Windows、Mac、Linux向けの専用プログラムがあり、Dockerなしで使える無料のローカルAI写真検索です。設定手順、必要環境、代替候補を紹介します。",
    "twitterDescription": "LibrePhotosのレビュー。Windows、Mac、Linux向けの専用プログラムがあり、Dockerなしで使える無料のローカルAI写真検索です。設定手順、必要環境、代替候補を紹介します。",
    "audience": "クラウドサービスを使わずに大量の写真を検索・整理したい人向けです。Windows PC、Appleシリコン搭載Mac、Linux、自宅サーバーで使えます。",
    "readTime": "読了5分",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "librephotos review",
    "targetKeywords": [
      "librephotos レビュー",
      "librephotos immich 比較",
      "google フォト 代替 セルフホスト",
      "ローカルAI 写真検索",
      "librephotos 顔認識"
    ],
    "current_models_mentioned": [
      "InsightFace",
      "OpenCLIP ViT-B/32",
      "LFM2.5-VL",
      "PP-OCRv6"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**LibrePhotosは、Windows、Appleチップ搭載Mac、Linux向けの専用プログラムがあり、DockerなしでAI写真検索を使えます。モデルは自分のPCで動きます。** MITライセンスの無料ソフトで、顔の認識、写真内の文字の読み取り、キャプション作成、意味による検索に対応します。公式ドキュメントによれば、写真はアップロードされません。",
    "quickAnswerTop": {
      "ja": {
        "question": "LibrePhotosのAIはローカルで動きますか？",
        "answer": "はい。しかもDockerなしで試せます。プロジェクトはWindows、Appleチップ搭載Mac、Linux向けのプログラムを提供しています。ドキュメントによれば、顔検出、タグ付け、キャプション、意味検索、文字認識は、初回のモデルダウンロード後、ONNX Runtimeを使って手元のPCで動きます。",
        "bullets": [
          "MITライセンスで無料。WindowsとAppleシリコンMac向けインストーラー、Linux向けワンコマンド、サーバー向けDockerがあります。",
          "最小4 GBのRAM。機械学習機能には8 GB以上が推奨されています。",
          "公式モバイルアプリは未リリースのため、スマートフォンではブラウザーを使います。"
        ],
        "updatedDate": "2026-12-20"
      }
    },
    "toc": [
      {
        "label": "クイックアンサー",
        "anchor": "quick-answer"
      },
      {
        "label": "LibrePhotosの入手方法",
        "anchor": "get-it"
      },
      {
        "label": "概要",
        "anchor": "at-a-glance"
      },
      {
        "label": "LibrePhotosの設定手順",
        "anchor": "setup"
      },
      {
        "label": "必要な環境",
        "anchor": "hardware-requirements"
      },
      {
        "label": "できること",
        "anchor": "what-is-librephotos"
      },
      {
        "label": "ローカルAIモデル",
        "anchor": "local-ai"
      },
      {
        "label": "使い方の例",
        "anchor": "usage-examples"
      },
      {
        "label": "よくある失敗",
        "anchor": "common-mistakes"
      },
      {
        "label": "プライバシーと制限",
        "anchor": "privacy"
      },
      {
        "label": "代替候補",
        "anchor": "vs-alternatives"
      },
      {
        "label": "FAQ",
        "anchor": "faq"
      },
      {
        "label": "総評",
        "anchor": "verdict"
      },
      {
        "label": "情報源",
        "anchor": "sources"
      },
      {
        "label": "関連記事",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "key-takeaways",
        "title": "重要ポイント",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "LibrePhotosは、AI検索を内蔵したオープンソースの自己ホスト型写真管理ソフトです。"
          },
          {
            "type": "plain-terms",
            "text": "写真フォルダーを指定すると、人物、場所、物、文字を見つけてくれるので、写っている内容で検索できます。"
          }
        ],
        "items": [
          "RAW、HEIC、JPEG XLなど一般的な形式のほか、動画とLive Photosにも対応。",
          "顔のグループ化、キャプション、タグ、類似写真、セマンティック検索、写真内の文字検索。",
          "複数ユーザー、共有アルバム、公開リンク、OpenID Connectでのサインインに対応。",
          "バージョン1.9.0は2026年12月17日にリリースされました。",
          "Webアプリには30以上の言語の翻訳ファイルがあり、完成度は言語によって異なります。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorumはLibrePhotosを実機で検証していません。このレビューはプロジェクトのリポジトリとドキュメントに基づきます。"
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "LibrePhotosの入手方法",
        "content": [
          "**WindowsまたはAppleシリコンMacではインストーラーをダウンロードして開きます。Linuxはコマンドを1つ貼り付け、NASや常時稼働のサーバーではDockerを使います。** 初回起動時に、用途について短い質問がいくつか表示されます。"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "リンク": "[docs.librephotos.com](https://docs.librephotos.com)"
          },
          {
            "項目": "Windows 10・11（64ビット）",
            "リンク": "[LibrePhotos-Setup.exe](https://docs.librephotos.com/docs/installation/windows-standalone)"
          },
          {
            "項目": "Mac（Appleチップ、macOS 14以降）",
            "リンク": "[LibrePhotos Server (.dmg)](https://docs.librephotos.com/docs/installation/macos)"
          },
          {
            "項目": "Linux（ワンコマンド）",
            "リンク": "[Linuxのインストールガイド](https://docs.librephotos.com/docs/installation/linux)"
          },
          {
            "項目": "Docker（シングルコンテナ）",
            "リンク": "[シングルコンテナのガイド](https://docs.librephotos.com/docs/installation/unified-deployment)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[LibrePhotos on GitHub](https://github.com/LibrePhotos/librephotos)"
          },
          {
            "項目": "リリース",
            "リンク": "[GitHub Releases](https://github.com/LibrePhotos/librephotos/releases)"
          },
          {
            "項目": "プライバシーポリシー（Viewerアプリ）",
            "リンク": "[LibrePhotos Viewerのプライバシーポリシー](https://docs.librephotos.com/docs/user-guide/desktop/privacy)"
          }
        ],
        "note": "Windows用インストーラーは管理者権限が不要ですが、まだ署名されていないため、起動前にWindowsが警告を表示することがあります。Mac用サーバーアプリにはAppleチップが必要です。見つかったプライバシーポリシーは別製品のデスクトップアプリLibrePhotos Viewerのもので、サーバーのものではありません。ドキュメントサイトには運営者情報やサーバー向けのプライバシーページがありません。モバイルアプリは未リリースです。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概要",
        "columns": [
          "項目",
          "LibrePhotos"
        ],
        "rows": [
          {
            "項目": "バージョン",
            "LibrePhotos": "1.9.0"
          },
          {
            "項目": "最終更新",
            "LibrePhotos": "2026年12月31日"
          },
          {
            "項目": "ライセンス",
            "LibrePhotos": "MIT"
          },
          {
            "項目": "対応環境",
            "LibrePhotos": "Windows 10/11、AppleシリコンMac、Linux、Docker"
          },
          {
            "項目": "ローカルAIモデル",
            "LibrePhotos": "InsightFace、OpenCLIP、LFM2.5-VL、PP-OCRv6"
          },
          {
            "項目": "RAM",
            "LibrePhotos": "最小4 GB、推奨8 GB以上"
          },
          {
            "項目": "料金",
            "LibrePhotos": "無料"
          },
          {
            "項目": "メンテナー",
            "LibrePhotos": "氏名が公開された1人のメンテナー、スポンサー資金で運営。国は記載なし"
          }
        ]
      },
      "setup": {
        "id": "setup",
        "title": "LibrePhotosの設定手順",
        "content": [
          "**手順はプロジェクトの[Windows](https://github.com/LibrePhotos/librephotos/blob/dev/apps/docs/docs/installation/windows-standalone.md)、[Mac](https://github.com/LibrePhotos/librephotos/blob/dev/apps/docs/docs/installation/macos.md)、[Linux](https://github.com/LibrePhotos/librephotos/blob/dev/apps/docs/docs/installation/linux.md)の各ガイドに沿っています。**"
        ],
        "numberedItems": [
          "プログラムを入手します。WindowsはLibrePhotos-Setup.exe、Appleチップ搭載Macは.dmg、Linuxは1行のコマンド（sudoなしで実行）です。",
          "インストールします。Windowsではインストーラーが未署名のため警告が出ることがあります。MacではアプリをApplicationsにドラッグします。",
          "初回起動の質問（使い方、名前、写真の場所）に答えます。",
          "初回のモデルダウンロードが終わるまで待ちます。インターネット接続が必要です。",
          "検索欄に入力します。写真は元のフォルダーに残り、移動もコピーもされません。"
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "必要な環境",
        "items": [
          "**メモリ：** 最低4GB、8GB以上を推奨。",
          "**CPU：** 最低2コア、4コア以上を推奨。",
          "**ストレージ：** 写真ライブラリに加えて10GB。SSDを推奨。",
          "**対応環境：** 64ビット版Windows 10／11、macOS 14以降のAppleチップ搭載Mac、新しめの64ビットLinux、またはDocker。"
        ],
        "note": "数値は[プロジェクトのREADME](https://github.com/LibrePhotos/librephotos#readme)と導入ガイドによります。"
      },
      "whatIs": {
        "id": "what-is-librephotos",
        "title": "LibrePhotosでできること",
        "content": [
          "**LibrePhotosは写真フォルダーをスキャンし、タイムライン、地図、人物、アルバムを備えた検索可能なライブラリを作ります。** RAW、HEIC、JPEG XLの各ファイル、動画、Live Photosに対応し、RAW+JPEGのペア、連写、重複写真も整理します。",
          "1台のサーバーを複数ユーザーで共有でき、共有アルバムや公開リンクも使えます。サインインにはOpenID Connectを使え、SwaggerとReDocのページを備えたREST APIも含まれます。",
          "リポジトリには、サーバーなしでフォルダーを閲覧できるデスクトップアプリLibrePhotos Viewerと、ドキュメントで未リリースとされているExpo製モバイルアプリも含まれます。"
        ]
      },
      "details": {
        "id": "local-ai",
        "title": "ローカルAIモデルとセットアップ",
        "content": [
          "**AI機能はすべて同梱のONNXモデルを使い、CPUで動作します。DockerならGPUでも動かせます。** 常に必須なのはOpenCLIPモデルだけで、キャプション、顔、文字認識はオフにできます。"
        ],
        "columns": [
          "コンポーネント",
          "役割"
        ],
        "rows": [
          {
            "コンポーネント": "InsightFace＋クラスタリング",
            "役割": "顔を検出して人物ごとにまとめる"
          },
          {
            "コンポーネント": "OpenCLIP ViT-B/32",
            "役割": "タグ、セマンティック検索、類似写真"
          },
          {
            "コンポーネント": "LFM2.5-VL（450M）",
            "役割": "写真のキャプション（任意）"
          },
          {
            "コンポーネント": "PP-OCRv6",
            "役割": "写真内の文字を読み取る"
          },
          {
            "コンポーネント": "ExifToolのデータベース",
            "役割": "オフラインの地名表示（市区町村レベルのみ）"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使い方の例",
        "items": [
          "**写っている内容で探す：** 「犬」「海辺」「誕生日」「雪」のような簡単な言葉を入力します。",
          "**人物・場所・年で探す：** 自分で付けた名前や、「パリ」「2019」などで検索します。",
          "**外付けドライブ：** フォルダーを一度選べば、ドライブを外しても縮小コピーの閲覧と検索ができるとドキュメントにあります。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくある失敗",
        "items": [
          "**読み込みが終わる前に検索する。** 写真の解析が進むにつれて結果が増えます。",
          "**オフラインのまま始める。** 認識モデルは一度ダウンロードが必要です（Windowsは約650MB、Linuxは約1GB）。",
          "**ウィンドウを閉じれば終了だと思う。** トレイやメニューバーで動き続けます。終了はQuit LibrePhotosで行います。",
          "**Linuxのコマンドをsudoで実行する。** ガイドは自分のユーザーで実行するよう求めています。"
        ],
        "note": "出典：[よくある質問](https://github.com/LibrePhotos/librephotos/blob/dev/apps/docs/docs/user-guide/faq.md)と導入ガイド。"
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシーと制限",
        "content": [
          "**ドキュメントでは写真は手元のPCに残るとされていますが、一部の機能は初期設定でインターネットに接続します。**"
        ],
        "items": [
          "モデルは初回利用時にHugging FaceとGitHubからダウンロードされます。オフラインガイドに、手動で配置するファイルの一覧があります。",
          "地図の背景は初期設定ではPhotoPrismが運用するアドレスから読み込まれます。完全オフラインの環境では「None (hide map)」を選ぶようオフラインガイドに書かれています。",
          "新規インストールでは地名をオフラインのデータベースで調べます。1.4.0より前のインストールは、オンラインのNominatimをまだ使っている場合があります。",
          "ドキュメントによれば、エラーはサーバー内に保存され、管理者が共有を決めるまでどこにも送信されません。",
          "Windows用インストーラーはまだ署名されておらず、ドキュメントサイトには運営会社、運営者情報、サーバー向けのプライバシーポリシーの記載がありません。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "LibrePhotosと代替候補の比較",
        "content": [
          "いずれもAI検索を備えた自己ホスト型の写真ライブラリです。"
        ],
        "columns": [
          "ツール",
          "こんな人向け",
          "料金"
        ],
        "rows": [
          {
            "ツール": "LibrePhotos",
            "こんな人向け": "キャプションと文字検索を内蔵したWindows・Mac用インストーラーが欲しい人",
            "料金": "無料"
          },
          {
            "ツール": "[Immich](/ja/power-local-llm/immich-review)",
            "こんな人向け": "リリース済みのiOS・Androidアプリが欲しい人",
            "料金": "無料"
          },
          {
            "ツール": "[PhotoPrism](/ja/power-local-llm/photoprism-review)",
            "こんな人向け": "追加機能のために有料メンバーシップを受け入れられる人",
            "料金": "無料、有料エディションあり"
          },
          {
            "ツール": "[Photoview](/ja/power-local-llm/photoview-review)",
            "こんな人向け": "シンプルなフォルダー型ギャラリーが欲しい人",
            "料金": "無料"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "LibrePhotosは無料ですか？",
            "a": "はい。コードはMITライセンスで、無料で使えます。メンテナーは任意のスポンサー支援を受け付けています。"
          },
          {
            "q": "スマホアプリはありますか？",
            "a": "公式のLibrePhotos Mobileは未リリースのため、スマートフォンのブラウザーを使ってください。ドキュメントには、別のAndroidクライアントUhuruPhotos（オープンベータ）も紹介されています。"
          },
          {
            "q": "Dockerは必要ですか？",
            "a": "いいえ。Windows、Mac、Linuxにはそれぞれ専用のインストール方法があります。DockerはNASや常時稼働のサーバー向けです。"
          },
          {
            "q": "RAMはどのくらい必要ですか？",
            "a": "READMEでは最小4 GB、推奨8 GB以上とされています。顔認識、シーン分類、キャプション生成がメモリを多く使うためです。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "総評",
        "content": [
          "クラウドサービスなしで、Windows PC、Mac、Linux、自宅サーバー上でAI写真検索を使いたく、インストーラー中心のセットアップを好む人に向いています。",
          "注意点：公式モバイルアプリは未リリース、Mac用サーバーアプリにはAppleチップが必要、Windows用インストーラーは未署名、初期設定の地図スタイルは第三者のサーバーに接続し、運営会社やサーバー向けのプライバシーポリシーの記載はありません。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "情報源",
        "items": [
          "[GitHub README](https://github.com/LibrePhotos/librephotos) — 機能、機械学習スタック、システム要件。",
          "[ダウンロードページ](https://docs.librephotos.com/download) — どのプログラムがどこで動くか。",
          "[オフラインセットアップ](https://docs.librephotos.com/docs/user-guide/offline-setup) — モデルのダウンロードと地図設定。",
          "[リリース](https://github.com/LibrePhotos/librephotos/releases) — バージョン1.9.0とインストーラーファイル。",
          "[Viewerのプライバシーポリシー](https://docs.librephotos.com/docs/user-guide/desktop/privacy) — Viewerアプリのみが対象。",
          "[Windows](https://github.com/LibrePhotos/librephotos/blob/dev/apps/docs/docs/installation/windows-standalone.md), [Mac](https://github.com/LibrePhotos/librephotos/blob/dev/apps/docs/docs/installation/macos.md), [Linux](https://github.com/LibrePhotos/librephotos/blob/dev/apps/docs/docs/installation/linux.md), [FAQ](https://github.com/LibrePhotos/librephotos/blob/dev/apps/docs/docs/user-guide/faq.md) — 2027-01-01."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[ローカルAIアプリのディレクトリ](/ja/directory) — ほかのローカルAIツール。",
          "[画像・動画ツールの比較](/ja/power-local-llm/local-llm-images-video-compared) — 画像・動画ツールのカテゴリー比較。"
        ]
      }
    }
  },
  "zh": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-20",
    "dateModified": "2026-12-20",
    "next_refresh_due": "2027-06-20",
    "theme": "Overview & Reference",
    "heroImage": "/images/librephotos-review-hero-zh.webp",
    "title": "LibrePhotos 评测：AI 搜图免 Docker",
    "seoTitle": "LibrePhotos 评测：AI 搜图免 Docker",
    "intro": "LibrePhotos 是一款开源照片管理工具，能找出照片库中的人脸、地点、物体和文字，并支持用“海边的狗”这样的日常词语搜索。它的 AI 模型运行在你自己的电脑或服务器上。本文介绍安装方式、本地 AI 模型、可能联网的功能以及可比较的替代品。",
    "metaDescription": "LibrePhotos 评测：免费的本地 AI 照片搜索，提供 Windows、Mac 和 Linux 的现成程序，无需 Docker。本文介绍安装设置步骤、硬件要求、常见问题以及可替代的同类工具。",
    "twitterDescription": "LibrePhotos 评测：免费的本地 AI 照片搜索，提供 Windows、Mac 和 Linux 的现成程序，无需 Docker。本文介绍安装设置步骤、硬件要求、常见问题以及可替代的同类工具。",
    "audience": "想在不依赖云服务的情况下搜索和整理大量照片的用户，可用于 Windows 电脑、Apple 芯片 Mac、Linux 电脑或家用服务器。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "librephotos review",
    "targetKeywords": [
      "librephotos 评测",
      "librephotos 对比 immich",
      "自托管 google 相册 替代",
      "本地 ai 照片搜索",
      "librephotos 人脸识别"
    ],
    "current_models_mentioned": [
      "InsightFace",
      "OpenCLIP ViT-B/32",
      "LFM2.5-VL",
      "PP-OCRv6"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**LibrePhotos 为 Windows、Apple 芯片 Mac 和 Linux 提供现成程序，无需 Docker 即可使用 AI 照片搜索，模型运行在你自己的电脑上。** 它以 MIT 许可证免费提供，能识别人脸、读取照片中的文字、生成图片说明并按含义搜索。文档称照片不会被上传。",
    "quickAnswerTop": {
      "zh": {
        "question": "LibrePhotos 的 AI 在本地运行吗？",
        "answer": "是的，而且无需 Docker 就能试用：项目提供 Windows、Apple 芯片 Mac 和 Linux 程序。文档称，人脸检测、打标签、图片说明、语义搜索和文字识别在一次性下载模型后，都通过 ONNX Runtime 在本机运行。",
        "bullets": [
          "MIT 许可，免费；提供 Windows 和 Apple 芯片 Mac 安装包、Linux 一条命令安装，以及面向服务器的 Docker。",
          "最低 4 GB 内存；使用机器学习功能建议 8 GB 或更多。",
          "官方手机应用尚未发布，手机上请使用浏览器。"
        ],
        "updatedDate": "2026-12-20"
      }
    },
    "toc": [
      {
        "label": "快速回答",
        "anchor": "quick-answer"
      },
      {
        "label": "获取 LibrePhotos",
        "anchor": "get-it"
      },
      {
        "label": "概览",
        "anchor": "at-a-glance"
      },
      {
        "label": "如何设置 LibrePhotos",
        "anchor": "setup"
      },
      {
        "label": "硬件要求",
        "anchor": "hardware-requirements"
      },
      {
        "label": "功能",
        "anchor": "what-is-librephotos"
      },
      {
        "label": "本地 AI 模型",
        "anchor": "local-ai"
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
        "label": "隐私与限制",
        "anchor": "privacy"
      },
      {
        "label": "替代品",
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
        "label": "资料来源",
        "anchor": "sources"
      },
      {
        "label": "相关阅读",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "key-takeaways",
        "title": "核心要点",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "LibrePhotos 是内置 AI 搜索的开源自托管照片管理工具。"
          },
          {
            "type": "plain-terms",
            "text": "指定照片文件夹后，它会找出人物、地点、物体和文字，你就可以按画面内容搜索。"
          }
        ],
        "items": [
          "支持 RAW、HEIC、JPEG XL 等常见格式，以及视频和 Live Photos。",
          "人脸分组、图片说明、标签、相似照片、语义搜索和照片内文字搜索。",
          "支持多用户、共享相册、公开链接和 OpenID Connect 登录。",
          "1.9.0 版于 2026年12月17日发布。",
          "网页应用包含30多种语言的翻译文件，各语言的完成度不一。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum 未实际上手测试过 LibrePhotos。本评测依据该项目的代码仓库和文档。"
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取 LibrePhotos",
        "content": [
          "**在 Windows 或 Apple 芯片 Mac 上，下载安装包并打开；在 Linux 上粘贴一条命令；在 NAS 或常开服务器上使用 Docker。** 首次启动时，LibrePhotos 会问几个关于用途的简短问题。"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "官网",
            "链接": "[docs.librephotos.com](https://docs.librephotos.com)"
          },
          {
            "项目": "Windows 10 和 11（64 位）",
            "链接": "[LibrePhotos-Setup.exe](https://docs.librephotos.com/docs/installation/windows-standalone)"
          },
          {
            "项目": "Mac（Apple 芯片，macOS 14 或更高）",
            "链接": "[LibrePhotos Server (.dmg)](https://docs.librephotos.com/docs/installation/macos)"
          },
          {
            "项目": "Linux（一条命令）",
            "链接": "[Linux 安装指南](https://docs.librephotos.com/docs/installation/linux)"
          },
          {
            "项目": "Docker（单容器）",
            "链接": "[单容器指南](https://docs.librephotos.com/docs/installation/unified-deployment)"
          },
          {
            "项目": "源代码",
            "链接": "[LibrePhotos on GitHub](https://github.com/LibrePhotos/librephotos)"
          },
          {
            "项目": "发布页",
            "链接": "[GitHub Releases](https://github.com/LibrePhotos/librephotos/releases)"
          },
          {
            "项目": "隐私政策（Viewer 应用）",
            "链接": "[LibrePhotos Viewer 隐私政策](https://docs.librephotos.com/docs/user-guide/desktop/privacy)"
          }
        ],
        "note": "Windows 安装包无需管理员权限，但尚未签名，运行前 Windows 可能给出警告。Mac 服务器应用需要 Apple 芯片。找到的隐私政策仅适用于独立的桌面应用 LibrePhotos Viewer，不适用于服务器；文档站没有公司信息页，也没有服务器的隐私页面。手机应用尚未发布。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概览",
        "columns": [
          "属性",
          "LibrePhotos"
        ],
        "rows": [
          {
            "属性": "版本",
            "LibrePhotos": "1.9.0"
          },
          {
            "属性": "最近更新",
            "LibrePhotos": "2026年12月31日"
          },
          {
            "属性": "许可",
            "LibrePhotos": "MIT"
          },
          {
            "属性": "平台",
            "LibrePhotos": "Windows 10/11、Apple 芯片 Mac、Linux、Docker"
          },
          {
            "属性": "本地 AI 模型",
            "LibrePhotos": "InsightFace、OpenCLIP、LFM2.5-VL、PP-OCRv6"
          },
          {
            "属性": "内存",
            "LibrePhotos": "最低 4 GB，建议 8 GB 以上"
          },
          {
            "属性": "价格",
            "LibrePhotos": "免费"
          },
          {
            "属性": "维护者",
            "LibrePhotos": "一位公开姓名的维护者，靠赞助维持；未说明所在国家"
          }
        ]
      },
      "setup": {
        "id": "setup",
        "title": "如何设置 LibrePhotos",
        "content": [
          "**步骤依据项目的 [Windows](https://github.com/LibrePhotos/librephotos/blob/dev/apps/docs/docs/installation/windows-standalone.md)、[Mac](https://github.com/LibrePhotos/librephotos/blob/dev/apps/docs/docs/installation/macos.md) 和 [Linux](https://github.com/LibrePhotos/librephotos/blob/dev/apps/docs/docs/installation/linux.md) 指南。**"
        ],
        "numberedItems": [
          "获取程序：Windows 用 LibrePhotos-Setup.exe，Apple 芯片 Mac 用 .dmg，Linux 用一行命令（不要加 sudo）。",
          "安装。Windows 上可能因安装包尚未签名而弹出警告；Mac 上把应用拖入“应用程序”。",
          "回答首次启动的问题：用途、你的名字和照片所在位置。",
          "等待一次性的模型下载完成，这一步需要联网。",
          "在搜索框中输入内容。照片仍留在原文件夹，LibrePhotos 不会移动或复制它们。"
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "硬件要求",
        "items": [
          "**内存：** 最低 4GB，建议 8GB 及以上。",
          "**处理器：** 最低 2 核，建议 4 核及以上。",
          "**存储：** 除照片库外需 10GB，建议使用 SSD。",
          "**系统：** 64 位 Windows 10/11、macOS 14 及以上的 Apple 芯片 Mac、较新的 64 位 Linux 发行版，或 Docker。"
        ],
        "note": "数据来自[项目 README](https://github.com/LibrePhotos/librephotos#readme) 和安装指南。"
      },
      "whatIs": {
        "id": "what-is-librephotos",
        "title": "LibrePhotos 能做什么",
        "content": [
          "**LibrePhotos 会扫描你的照片文件夹，建立带时间线、地图、人物和相册的可搜索照片库。** 它支持 RAW、HEIC 和 JPEG XL 文件、视频与 Live Photos，并整理 RAW+JPEG 配对、连拍和重复照片。",
          "多个用户可共用一台服务器，并使用共享相册和公开链接。登录可使用 OpenID Connect，并附带带有 Swagger 和 ReDoc 页面的 REST API。",
          "代码仓库还包含 LibrePhotos Viewer（无需服务器即可浏览文件夹的桌面应用）和 Expo 手机应用，文档称后者尚未发布。"
        ]
      },
      "details": {
        "id": "local-ai",
        "title": "本地 AI 模型与设置",
        "content": [
          "**所有 AI 功能都使用随附的 ONNX 模型，在 CPU 上运行；在 Docker 中也可使用 GPU。** 只有 OpenCLIP 模型始终必需，图片说明、人脸和文字识别都可以关闭。"
        ],
        "columns": [
          "组件",
          "作用"
        ],
        "rows": [
          {
            "组件": "InsightFace＋聚类",
            "作用": "检测人脸并按人物分组"
          },
          {
            "组件": "OpenCLIP ViT-B/32",
            "作用": "标签、语义搜索和相似照片"
          },
          {
            "组件": "LFM2.5-VL（450M）",
            "作用": "可选的图片说明"
          },
          {
            "组件": "PP-OCRv6",
            "作用": "读取照片中的文字"
          },
          {
            "组件": "ExifTool 数据库",
            "作用": "离线地名，仅到城镇级别"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用示例",
        "items": [
          "**按场景搜索：** 输入狗、海滩、生日、雪这样的简单词语。",
          "**按人物、地点或年份搜索：** 使用你命名的人名，或巴黎、2019 之类。",
          "**移动硬盘：** 选择一次文件夹即可；文档称拔掉硬盘后仍可浏览和搜索缩小后的副本。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "items": [
          "**导入未完成就搜索。** 随着 LibrePhotos 读取照片，结果会陆续补齐。",
          "**离线状态下开始使用。** 识别模型需要下载一次（Windows 约 650MB，Linux 约 1GB）。",
          "**以为关闭窗口就退出了。** 程序仍在托盘或菜单栏运行，需用 Quit LibrePhotos 退出。",
          "**用 sudo 运行 Linux 命令。** 指南要求以自己的用户身份运行。"
        ],
        "note": "来源：[常见问答](https://github.com/LibrePhotos/librephotos/blob/dev/apps/docs/docs/user-guide/faq.md) 和安装指南。"
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私与限制",
        "content": [
          "**文档称你的照片留在自己的电脑上，但部分功能默认会访问互联网。**"
        ],
        "items": [
          "模型在首次使用时从 Hugging Face 和 GitHub 下载；离线指南列出了可手动放置的文件。",
          "地图背景默认从 PhotoPrism 托管的地址加载；离线指南建议在完全离线的安装中选择“None (hide map)”。",
          "新安装使用离线数据库查询地名；1.4.0 之前的安装可能仍在使用在线的 Nominatim 服务。",
          "据文档说明，错误报告保存在你的服务器上，管理员决定分享之前不会发送到任何地方。",
          "Windows 安装包尚未签名，文档站也未列出公司、公司信息页或服务器隐私政策。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "LibrePhotos 与替代品对比",
        "content": [
          "这些都是带 AI 搜索的自托管照片库。"
        ],
        "columns": [
          "工具",
          "适合选择的情况",
          "价格"
        ],
        "rows": [
          {
            "工具": "LibrePhotos",
            "适合选择的情况": "想要自带图片说明和文字搜索的 Windows 或 Mac 安装包",
            "价格": "免费"
          },
          {
            "工具": "[Immich](/zh/power-local-llm/immich-review)",
            "适合选择的情况": "想要已发布的 iOS 和 Android 应用",
            "价格": "免费"
          },
          {
            "工具": "[PhotoPrism](/zh/power-local-llm/photoprism-review)",
            "适合选择的情况": "愿意为额外功能购买付费会员",
            "价格": "免费，另有付费版本"
          },
          {
            "工具": "[Photoview](/zh/power-local-llm/photoview-review)",
            "适合选择的情况": "想要简单的按文件夹组织的相册",
            "价格": "免费"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "LibrePhotos 免费吗？",
            "a": "免费。代码采用 MIT 许可，可免费使用。维护者接受自愿赞助。"
          },
          {
            "q": "有手机应用吗？",
            "a": "官方的 LibrePhotos Mobile 尚未发布，请使用手机浏览器。文档还列出了 UhuruPhotos，这是一个独立的 Android 客户端，处于公开测试阶段。"
          },
          {
            "q": "必须用 Docker 吗？",
            "a": "不必。Windows、Mac 和 Linux 都有各自的安装方式。Docker 适用于 NAS 或常开的服务器。"
          },
          {
            "q": "需要多少内存？",
            "a": "README 给出最低 4 GB、建议 8 GB 以上，因为人脸识别、场景分类和图片说明都很占内存。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "如果你想在 Windows 电脑、Mac、Linux 电脑或家用服务器上不借助云服务使用 AI 照片搜索，并且偏好以安装包为主的方式，LibrePhotos 值得考虑。",
          "需要注意：官方手机应用尚未发布，Mac 服务器应用需要 Apple 芯片，Windows 安装包未签名，默认地图样式会连接第三方服务器，也没有列出公司或服务器隐私政策。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "资料来源",
        "items": [
          "[GitHub README](https://github.com/LibrePhotos/librephotos) — 功能、机器学习技术栈和系统要求。",
          "[下载页面](https://docs.librephotos.com/download) — 各程序适用的系统。",
          "[离线设置](https://docs.librephotos.com/docs/user-guide/offline-setup) — 模型下载和地图设置。",
          "[发布页](https://github.com/LibrePhotos/librephotos/releases) — 1.9.0 版和安装文件。",
          "[Viewer 隐私政策](https://docs.librephotos.com/docs/user-guide/desktop/privacy) — 仅适用于 Viewer 应用。",
          "[Windows](https://github.com/LibrePhotos/librephotos/blob/dev/apps/docs/docs/installation/windows-standalone.md), [Mac](https://github.com/LibrePhotos/librephotos/blob/dev/apps/docs/docs/installation/macos.md), [Linux](https://github.com/LibrePhotos/librephotos/blob/dev/apps/docs/docs/installation/linux.md), [FAQ](https://github.com/LibrePhotos/librephotos/blob/dev/apps/docs/docs/user-guide/faq.md) — 2027-01-01."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[本地 AI 应用目录](/zh/directory) — 更多本地 AI 工具。",
          "[图像与视频工具对比](/zh/power-local-llm/local-llm-images-video-compared) — 图像与视频工具的类别对比。"
        ]
      }
    }
  },
  "pt": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-20",
    "dateModified": "2026-12-20",
    "next_refresh_due": "2027-06-20",
    "theme": "Overview & Reference",
    "heroImage": "/images/librephotos-review-hero-pt.webp",
    "title": "LibrePhotos: análise da busca de fotos com IA sem Docker",
    "seoTitle": "LibrePhotos: análise da busca de fotos com IA sem Docker",
    "intro": "O LibrePhotos é um gerenciador de fotos de código aberto que encontra rostos, lugares, objetos e texto na sua biblioteca e permite pesquisar com palavras simples, como “cachorro na praia”. Seus modelos de IA rodam no seu próprio computador ou servidor. Esta análise cobre a instalação, os modelos de IA locais, o que pode sair para a internet e quais alternativas comparar.",
    "metaDescription": "LibrePhotos, análise: busca de fotos com IA local e grátis, com programas prontos para Windows, Mac e Linux sem Docker. Instalação e alternativas.",
    "twitterDescription": "LibrePhotos, análise: busca de fotos com IA local e grátis, com programas prontos para Windows, Mac e Linux sem Docker. Instalação e alternativas.",
    "audience": "Pessoas que querem pesquisar e organizar uma biblioteca grande de fotos sem serviço em nuvem, em um PC com Windows, um Mac com chip Apple, um computador Linux ou um servidor doméstico.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "librephotos review",
    "targetKeywords": [
      "análise librephotos",
      "librephotos vs immich",
      "alternativa ao google fotos auto-hospedada",
      "busca de fotos com ia local",
      "librephotos reconhecimento facial"
    ],
    "current_models_mentioned": [
      "InsightFace",
      "OpenCLIP ViT-B/32",
      "LFM2.5-VL",
      "PP-OCRv6"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O LibrePhotos oferece busca de fotos com IA em programas prontos para Windows, Macs com chip Apple e Linux, sem precisar de Docker, e os modelos rodam no seu computador.** É gratuito sob licença MIT: reconhece rostos, lê texto em fotos, escreve legendas e pesquisa por significado. Segundo a documentação, as fotos não são enviadas para fora.",
    "quickAnswerTop": {
      "pt": {
        "question": "O LibrePhotos roda a IA localmente?",
        "answer": "Sim, e dá para experimentar sem Docker: o projeto oferece programas para Windows, Macs com chip Apple e Linux. Segundo a documentação, detecção de rostos, tags, legendas, busca semântica e reconhecimento de texto rodam pelo ONNX Runtime na sua máquina após um download único dos modelos.",
        "bullets": [
          "Licença MIT e gratuito; instaladores para Windows e Macs com chip Apple, um comando para Linux e Docker para servidores.",
          "Mínimo de 4 GB de RAM; 8 GB ou mais são recomendados para os recursos de aprendizado de máquina.",
          "O app móvel oficial ainda não foi lançado, então no celular se usa o navegador."
        ],
        "updatedDate": "2026-12-20"
      }
    },
    "toc": [
      {
        "label": "Resposta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Como obter o LibrePhotos",
        "anchor": "get-it"
      },
      {
        "label": "Visão geral",
        "anchor": "at-a-glance"
      },
      {
        "label": "Como configurar o LibrePhotos",
        "anchor": "setup"
      },
      {
        "label": "Requisitos de hardware",
        "anchor": "hardware-requirements"
      },
      {
        "label": "O que ele faz",
        "anchor": "what-is-librephotos"
      },
      {
        "label": "Modelos de IA locais",
        "anchor": "local-ai"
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
        "label": "Privacidade e limites",
        "anchor": "privacy"
      },
      {
        "label": "Alternativas",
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
        "id": "key-takeaways",
        "title": "Pontos principais",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "O LibrePhotos é um gerenciador de fotos de código aberto e auto-hospedado, com busca por IA integrada."
          },
          {
            "type": "plain-terms",
            "text": "Você indica as pastas de fotos e ele encontra pessoas, lugares, objetos e texto, para que você pesquise pelo que aparece em cada imagem."
          }
        ],
        "items": [
          "Lê formatos comuns, incluindo RAW, HEIC e JPEG XL, além de vídeos e Live Photos.",
          "Agrupamento de rostos, legendas, tags, fotos semelhantes, busca semântica e texto em fotos.",
          "Vários usuários, álbuns compartilhados, links públicos e login com OpenID Connect.",
          "A versão 1.9.0 foi lançada em 17 de dezembro de 2026.",
          "O app web inclui arquivos de tradução para mais de 30 idiomas; o grau de conclusão varia."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "O PromptQuorum não testou o LibrePhotos na prática. Esta análise se baseia no repositório e na documentação do projeto."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter o LibrePhotos",
        "content": [
          "**No Windows ou em um Mac com chip Apple, baixe o instalador e abra-o; no Linux, cole um comando; em um NAS ou servidor sempre ligado, use Docker.** Na primeira inicialização, o LibrePhotos faz algumas perguntas curtas sobre o que você quer fazer."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Site",
            "Link": "[docs.librephotos.com](https://docs.librephotos.com)"
          },
          {
            "Item": "Windows 10 e 11 (64 bits)",
            "Link": "[LibrePhotos-Setup.exe](https://docs.librephotos.com/docs/installation/windows-standalone)"
          },
          {
            "Item": "Mac (chip Apple, macOS 14 ou mais recente)",
            "Link": "[LibrePhotos Server (.dmg)](https://docs.librephotos.com/docs/installation/macos)"
          },
          {
            "Item": "Linux (um comando)",
            "Link": "[Guia de instalação para Linux](https://docs.librephotos.com/docs/installation/linux)"
          },
          {
            "Item": "Docker (contêiner único)",
            "Link": "[Guia do contêiner único](https://docs.librephotos.com/docs/installation/unified-deployment)"
          },
          {
            "Item": "Código-fonte",
            "Link": "[LibrePhotos on GitHub](https://github.com/LibrePhotos/librephotos)"
          },
          {
            "Item": "Versões publicadas",
            "Link": "[GitHub Releases](https://github.com/LibrePhotos/librephotos/releases)"
          },
          {
            "Item": "Política de privacidade (app Viewer)",
            "Link": "[Política de privacidade do LibrePhotos Viewer](https://docs.librephotos.com/docs/user-guide/desktop/privacy)"
          }
        ],
        "note": "O instalador do Windows não exige direitos de administrador, mas ainda não é assinado, então o Windows pode exibir um aviso. O app de servidor para Mac exige um chip Apple. A política de privacidade encontrada cobre o app de desktop separado LibrePhotos Viewer, não o servidor; o site de documentação não tem aviso legal nem página de privacidade do servidor. O app móvel ainda não foi lançado."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Visão geral",
        "columns": [
          "Característica",
          "LibrePhotos"
        ],
        "rows": [
          {
            "Característica": "Versão",
            "LibrePhotos": "1.9.0"
          },
          {
            "Característica": "Última atualização",
            "LibrePhotos": "31 de dezembro de 2026"
          },
          {
            "Característica": "Licença",
            "LibrePhotos": "MIT"
          },
          {
            "Característica": "Plataforma",
            "LibrePhotos": "Windows 10/11, Mac com chip Apple, Linux, Docker"
          },
          {
            "Característica": "Modelos de IA locais",
            "LibrePhotos": "InsightFace, OpenCLIP, LFM2.5-VL, PP-OCRv6"
          },
          {
            "Característica": "RAM",
            "LibrePhotos": "mínimo 4 GB, recomendado 8 GB+"
          },
          {
            "Característica": "Preço",
            "LibrePhotos": "Grátis"
          },
          {
            "Característica": "Mantenedor",
            "LibrePhotos": "Um mantenedor identificado, financiado por patrocínios; país não informado"
          }
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Como configurar o LibrePhotos",
        "content": [
          "**Os passos seguem os guias do projeto para [Windows](https://github.com/LibrePhotos/librephotos/blob/dev/apps/docs/docs/installation/windows-standalone.md), [Mac](https://github.com/LibrePhotos/librephotos/blob/dev/apps/docs/docs/installation/macos.md) e [Linux](https://github.com/LibrePhotos/librephotos/blob/dev/apps/docs/docs/installation/linux.md).**"
        ],
        "numberedItems": [
          "Baixe o programa: LibrePhotos-Setup.exe para Windows, o .dmg para um Mac com chip Apple ou o comando de uma linha para Linux (sem sudo).",
          "Instale. No Windows pode aparecer um aviso porque o instalador ainda não é assinado; no Mac, arraste o app para Aplicativos.",
          "Responda às perguntas da primeira execução: o que você quer fazer, seu nome e onde estão as fotos.",
          "Deixe terminar o download único dos modelos; ele precisa de internet.",
          "Digite na caixa de busca. Suas fotos ficam na pasta delas; o LibrePhotos não as move nem copia."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware",
        "items": [
          "**Memória:** mínimo de 4 GB, recomendado 8 GB ou mais.",
          "**Processador:** mínimo de 2 núcleos, recomendado 4 ou mais.",
          "**Armazenamento:** 10 GB além da sua biblioteca; SSD recomendado.",
          "**Sistemas:** Windows 10 ou 11 de 64 bits, Macs com chip Apple e macOS 14 ou mais recente, distribuições Linux de 64 bits atuais ou Docker."
        ],
        "note": "Números do [README do projeto](https://github.com/LibrePhotos/librephotos#readme) e dos guias de instalação."
      },
      "whatIs": {
        "id": "what-is-librephotos",
        "title": "O que o LibrePhotos faz",
        "content": [
          "**O LibrePhotos varre suas pastas de fotos e monta uma biblioteca pesquisável com linha do tempo, mapa, pessoas e álbuns.** Aceita arquivos RAW, HEIC e JPEG XL, vídeos e Live Photos, e mantém organizados pares RAW+JPEG, rajadas e duplicatas.",
          "Vários usuários podem compartilhar um servidor, com álbuns compartilhados e links públicos. O login pode usar OpenID Connect, e há uma API REST com páginas Swagger e ReDoc.",
          "O repositório também inclui o LibrePhotos Viewer, um app de desktop para navegar por pastas sem servidor, e um app móvel Expo que a documentação indica como ainda não lançado."
        ]
      },
      "details": {
        "id": "local-ai",
        "title": "Modelos de IA locais e configuração",
        "content": [
          "**Todos os recursos de IA usam modelos ONNX incluídos, que rodam na CPU ou, no Docker, também em uma GPU.** Só o modelo OpenCLIP é sempre obrigatório; legendas, rostos e reconhecimento de texto podem ser desativados."
        ],
        "columns": [
          "Componente",
          "Função"
        ],
        "rows": [
          {
            "Componente": "InsightFace + agrupamento",
            "Função": "Detecta rostos e os agrupa em pessoas"
          },
          {
            "Componente": "OpenCLIP ViT-B/32",
            "Função": "Tags, busca semântica e fotos semelhantes"
          },
          {
            "Componente": "LFM2.5-VL (450M)",
            "Função": "Legendas de fotos opcionais"
          },
          {
            "Componente": "PP-OCRv6",
            "Função": "Lê texto em fotos"
          },
          {
            "Componente": "Banco de dados do ExifTool",
            "Função": "Nomes de lugares offline, só cidades"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemplos de uso",
        "items": [
          "**Buscar por cena:** digite uma palavra simples como cachorro, praia, aniversário ou neve.",
          "**Buscar por pessoa, lugar ou ano:** um nome que você atribuiu ou, por exemplo, Paris ou 2019.",
          "**Disco externo:** escolha a pasta uma vez; a documentação diz que dá para desconectar e continuar vendo e buscando as cópias menores."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "items": [
          "**Buscar antes de a importação terminar.** Os resultados aparecem conforme o LibrePhotos lê as fotos.",
          "**Começar sem internet.** Os modelos de reconhecimento precisam ser baixados uma vez (cerca de 650 MB no Windows e 1 GB no Linux).",
          "**Achar que fechar a janela encerra o programa.** Ele continua na bandeja ou na barra de menus; use Quit LibrePhotos.",
          "**Rodar o comando do Linux com sudo.** O guia pede para executar com o seu usuário."
        ],
        "note": "Fontes: [perguntas e respostas](https://github.com/LibrePhotos/librephotos/blob/dev/apps/docs/docs/user-guide/faq.md) e guias de instalação."
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e limites",
        "content": [
          "**A documentação diz que suas fotos ficam no seu computador, mas alguns recursos acessam a internet por padrão.**"
        ],
        "items": [
          "Os modelos são baixados no primeiro uso do Hugging Face e do GitHub; o guia offline lista os arquivos que você pode colocar manualmente.",
          "O fundo do mapa é carregado por padrão de um endereço hospedado pelo PhotoPrism; o guia offline manda escolher “None (hide map)” para uma instalação totalmente offline.",
          "Instalações novas consultam nomes de lugares em um banco de dados offline; instalações anteriores à versão 1.4.0 podem ainda usar o serviço online Nominatim.",
          "Segundo a documentação, os erros são salvos no seu servidor e não são enviados a lugar nenhum até que um administrador decida compartilhá-los.",
          "O instalador do Windows ainda não é assinado, e o site de documentação não nomeia empresa, aviso legal nem política de privacidade do servidor."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "LibrePhotos versus alternativas",
        "content": [
          "São bibliotecas de fotos auto-hospedadas com busca baseada em IA."
        ],
        "columns": [
          "Ferramenta",
          "Escolha se",
          "Preço"
        ],
        "rows": [
          {
            "Ferramenta": "LibrePhotos",
            "Escolha se": "Você quer um instalador para Windows ou Mac com legendas e busca de texto integradas",
            "Preço": "Grátis"
          },
          {
            "Ferramenta": "[Immich](/pt/power-local-llm/immich-review)",
            "Escolha se": "Você quer apps para iOS e Android já lançados",
            "Preço": "Grátis"
          },
          {
            "Ferramenta": "[PhotoPrism](/pt/power-local-llm/photoprism-review)",
            "Escolha se": "Você aceita assinaturas pagas para recursos extras",
            "Preço": "Grátis, edições pagas"
          },
          {
            "Ferramenta": "[Photoview](/pt/power-local-llm/photoview-review)",
            "Escolha se": "Você quer uma galeria simples baseada em pastas",
            "Preço": "Grátis"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O LibrePhotos é gratuito?",
            "a": "Sim. O código tem licença MIT e pode ser usado gratuitamente. O mantenedor aceita patrocínio voluntário."
          },
          {
            "q": "Tem app para celular?",
            "a": "O app oficial LibrePhotos Mobile ainda não foi lançado, então use o navegador do celular. A documentação também cita o UhuruPhotos, um cliente Android separado em beta aberto."
          },
          {
            "q": "Preciso de Docker?",
            "a": "Não. Windows, Mac e Linux têm instaladores próprios. O Docker é para um NAS ou um servidor sempre ligado."
          },
          {
            "q": "Quanta RAM ele precisa?",
            "a": "O README indica 4 GB como mínimo e 8 GB ou mais como recomendado, porque reconhecimento facial, classificação de cenas e legendas usam muita memória."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O LibrePhotos serve para quem quer busca de fotos com IA em um PC com Windows, Mac, computador Linux ou servidor doméstico sem serviço em nuvem e prefere uma instalação com instalador.",
          "As ressalvas: o app móvel oficial ainda não foi lançado, o app de servidor para Mac exige um chip Apple, o instalador do Windows não é assinado, o estilo de mapa padrão contata um servidor de terceiros e nenhuma empresa nem política de privacidade do servidor é citada."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[README do GitHub](https://github.com/LibrePhotos/librephotos) — recursos, pilha de aprendizado de máquina e requisitos do sistema.",
          "[Página de download](https://docs.librephotos.com/download) — qual programa roda onde.",
          "[Configuração offline](https://docs.librephotos.com/docs/user-guide/offline-setup) — download de modelos e ajustes do mapa.",
          "[Versões publicadas](https://github.com/LibrePhotos/librephotos/releases) — versão 1.9.0 e arquivos de instalação.",
          "[Política de privacidade do Viewer](https://docs.librephotos.com/docs/user-guide/desktop/privacy) — cobre apenas o app Viewer.",
          "[Windows](https://github.com/LibrePhotos/librephotos/blob/dev/apps/docs/docs/installation/windows-standalone.md), [Mac](https://github.com/LibrePhotos/librephotos/blob/dev/apps/docs/docs/installation/macos.md), [Linux](https://github.com/LibrePhotos/librephotos/blob/dev/apps/docs/docs/installation/linux.md), [FAQ](https://github.com/LibrePhotos/librephotos/blob/dev/apps/docs/docs/user-guide/faq.md) — 2027-01-01."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Diretório de apps de IA local](/pt/directory) — mais ferramentas de IA local.",
          "[Ferramentas de imagem e vídeo comparadas](/pt/power-local-llm/local-llm-images-video-compared) — a comparação da categoria de ferramentas de imagem e vídeo."
        ]
      }
    }
  },
  "ar": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-20",
    "dateModified": "2026-12-20",
    "next_refresh_due": "2027-06-20",
    "theme": "Overview & Reference",
    "heroImage": "/images/librephotos-review-hero-ar.webp",
    "title": "مراجعة LibrePhotos: بحث صور محلي بلا Docker",
    "seoTitle": "مراجعة LibrePhotos: بحث صور محلي بلا Docker",
    "intro": "LibrePhotos مدير صور مفتوح المصدر يعثر على الوجوه والأماكن والأشياء والنصوص في مكتبتك، ويتيح البحث بكلمات بسيطة مثل «كلب على الشاطئ». تعمل نماذج الذكاء الاصطناعي على حاسوبك أو خادمك. تغطي هذه المراجعة التثبيت ونماذج الذكاء الاصطناعي المحلية وما قد يتصل بالإنترنت والبدائل التي تستحق المقارنة.",
    "metaDescription": "مراجعة LibrePhotos: بحث صور مجاني بالذكاء الاصطناعي المحلي مع برامج جاهزة لـ Windows وMac وLinux دون Docker. خطوات الإعداد والمتطلبات والبدائل.",
    "twitterDescription": "مراجعة LibrePhotos: بحث صور مجاني بالذكاء الاصطناعي المحلي مع برامج جاهزة لـ Windows وMac وLinux دون Docker. خطوات الإعداد والمتطلبات والبدائل.",
    "audience": "لمن يريد البحث في مكتبة صور كبيرة وتنظيمها دون خدمة سحابية، على حاسوب Windows أو Mac بمعالج Apple أو حاسوب Linux أو خادم منزلي.",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "librephotos review",
    "targetKeywords": [
      "مراجعة librephotos",
      "librephotos مقابل immich",
      "بديل صور جوجل مستضاف ذاتيا",
      "بحث صور بذكاء اصطناعي محلي",
      "librephotos التعرف على الوجوه"
    ],
    "current_models_mentioned": [
      "InsightFace",
      "OpenCLIP ViT-B/32",
      "LFM2.5-VL",
      "PP-OCRv6"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**يوفّر LibrePhotos البحث في الصور بالذكاء الاصطناعي عبر برامج جاهزة لـ Windows وأجهزة Mac بشرائح Apple وLinux دون الحاجة إلى Docker، وتعمل النماذج على حاسوبك.** وهو مجاني برخصة MIT، يتعرّف على الوجوه ويقرأ النصوص في الصور ويكتب أوصافًا ويبحث بالمعنى. وتذكر الوثائق أن الصور لا تُرفع إلى أي مكان.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يعمل الذكاء الاصطناعي في LibrePhotos محليًا؟",
        "answer": "نعم، ويمكنك تجربته دون Docker: يقدّم المشروع برامج لـ Windows وأجهزة Mac بشرائح Apple وLinux. وتقول الوثائق إن اكتشاف الوجوه والوسوم والأوصاف والبحث الدلالي وقراءة النص تعمل عبر ONNX Runtime على جهازك بعد تنزيل النماذج مرة واحدة.",
        "bullets": [
          "رخصة MIT ومجاني؛ مثبّتات لـ Windows وأجهزة Mac بمعالج Apple، وأمر واحد لـ Linux، وDocker للخوادم.",
          "الحد الأدنى 4 GB من RAM؛ يُنصح بـ 8 GB أو أكثر لميزات التعلّم الآلي.",
          "التطبيق الرسمي للجوال لم يصدر بعد، لذا يُستخدم المتصفح على الهاتف."
        ],
        "updatedDate": "2026-12-20"
      }
    },
    "toc": [
      {
        "label": "إجابة سريعة",
        "anchor": "quick-answer"
      },
      {
        "label": "الحصول على LibrePhotos",
        "anchor": "get-it"
      },
      {
        "label": "لمحة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "خطوات إعداد LibrePhotos",
        "anchor": "setup"
      },
      {
        "label": "متطلبات العتاد",
        "anchor": "hardware-requirements"
      },
      {
        "label": "ما الذي يفعله",
        "anchor": "what-is-librephotos"
      },
      {
        "label": "نماذج الذكاء الاصطناعي المحلية",
        "anchor": "local-ai"
      },
      {
        "label": "أمثلة على الاستخدام",
        "anchor": "usage-examples"
      },
      {
        "label": "أخطاء شائعة",
        "anchor": "common-mistakes"
      },
      {
        "label": "الخصوصية والحدود",
        "anchor": "privacy"
      },
      {
        "label": "البدائل",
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
        "id": "key-takeaways",
        "title": "النقاط الرئيسية",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "LibrePhotos مدير صور مفتوح المصدر ومستضاف ذاتيًا مع بحث مدمج بالذكاء الاصطناعي."
          },
          {
            "type": "plain-terms",
            "text": "تحدد له مجلدات صورك فيعثر على الأشخاص والأماكن والأشياء والنصوص، فتبحث بما يظهر في الصورة."
          }
        ],
        "items": [
          "يقرأ الصيغ الشائعة ومنها RAW وHEIC وJPEG XL، إضافة إلى الفيديو وLive Photos.",
          "تجميع الوجوه والأوصاف والوسوم والصور المشابهة والبحث الدلالي والنص داخل الصور.",
          "عدة مستخدمين وألبومات مشتركة وروابط عامة وتسجيل دخول عبر OpenID Connect.",
          "صدر الإصدار 1.9.0 في 17 ديسمبر 2026.",
          "يتضمن تطبيق الويب ملفات ترجمة لأكثر من 30 لغة، ويختلف مدى اكتمالها."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "لم يختبر PromptQuorum أداة LibrePhotos عمليًا. تستند هذه المراجعة إلى مستودع المشروع ووثائقه."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على LibrePhotos",
        "content": [
          "**على Windows أو Mac بمعالج Apple نزّل المثبّت وافتحه؛ وعلى Linux الصق أمرًا واحدًا؛ وعلى جهاز NAS أو خادم يعمل دائمًا استخدم Docker.** عند أول تشغيل يطرح LibrePhotos بضعة أسئلة قصيرة عمّا تريد فعله."
        ],
        "columns": [
          "العنصر",
          "الرابط"
        ],
        "rows": [
          {
            "العنصر": "الموقع الرسمي",
            "الرابط": "[docs.librephotos.com](https://docs.librephotos.com)"
          },
          {
            "العنصر": "Windows 10 و11 (64 بت)",
            "الرابط": "[LibrePhotos-Setup.exe](https://docs.librephotos.com/docs/installation/windows-standalone)"
          },
          {
            "العنصر": "Mac (معالج Apple، macOS 14 أو أحدث)",
            "الرابط": "[LibrePhotos Server (.dmg)](https://docs.librephotos.com/docs/installation/macos)"
          },
          {
            "العنصر": "Linux (أمر واحد)",
            "الرابط": "[دليل التثبيت على Linux](https://docs.librephotos.com/docs/installation/linux)"
          },
          {
            "العنصر": "Docker (حاوية واحدة)",
            "الرابط": "[دليل الحاوية الواحدة](https://docs.librephotos.com/docs/installation/unified-deployment)"
          },
          {
            "العنصر": "الشيفرة المصدرية",
            "الرابط": "[LibrePhotos on GitHub](https://github.com/LibrePhotos/librephotos)"
          },
          {
            "العنصر": "الإصدارات",
            "الرابط": "[GitHub Releases](https://github.com/LibrePhotos/librephotos/releases)"
          },
          {
            "العنصر": "سياسة الخصوصية (تطبيق Viewer)",
            "الرابط": "[سياسة خصوصية LibrePhotos Viewer](https://docs.librephotos.com/docs/user-guide/desktop/privacy)"
          }
        ],
        "note": "لا يحتاج مثبّت Windows إلى صلاحيات المسؤول لكنه غير موقَّع بعد، لذا قد يعرض Windows تحذيرًا قبل التشغيل. يتطلب تطبيق الخادم على Mac معالج Apple. سياسة الخصوصية التي وجدناها تخص تطبيق سطح المكتب المنفصل LibrePhotos Viewer وليس الخادم؛ وموقع الوثائق لا يضم صفحة بيانات قانونية ولا صفحة خصوصية للخادم. تطبيق الجوال لم يصدر بعد."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "لمحة سريعة",
        "columns": [
          "الخاصية",
          "LibrePhotos"
        ],
        "rows": [
          {
            "الخاصية": "الإصدار",
            "LibrePhotos": "1.9.0"
          },
          {
            "الخاصية": "آخر تحديث",
            "LibrePhotos": "31 ديسمبر 2026"
          },
          {
            "الخاصية": "الرخصة",
            "LibrePhotos": "MIT"
          },
          {
            "الخاصية": "المنصة",
            "LibrePhotos": "Windows 10/11 وMac بمعالج Apple وLinux وDocker"
          },
          {
            "الخاصية": "نماذج الذكاء الاصطناعي المحلية",
            "LibrePhotos": "InsightFace وOpenCLIP وLFM2.5-VL وPP-OCRv6"
          },
          {
            "الخاصية": "الذاكرة RAM",
            "LibrePhotos": "الحد الأدنى 4 GB والموصى به 8 GB+"
          },
          {
            "الخاصية": "السعر",
            "LibrePhotos": "مجاني"
          },
          {
            "الخاصية": "المشرف",
            "LibrePhotos": "مشرف واحد معروف الاسم، بتمويل من الرعاة؛ البلد غير مذكور"
          }
        ]
      },
      "setup": {
        "id": "setup",
        "title": "خطوات إعداد LibrePhotos",
        "content": [
          "**تتبع الخطوات أدلة المشروع لأنظمة [Windows](https://github.com/LibrePhotos/librephotos/blob/dev/apps/docs/docs/installation/windows-standalone.md) و[Mac](https://github.com/LibrePhotos/librephotos/blob/dev/apps/docs/docs/installation/macos.md) و[Linux](https://github.com/LibrePhotos/librephotos/blob/dev/apps/docs/docs/installation/linux.md).**"
        ],
        "numberedItems": [
          "احصل على البرنامج: LibrePhotos-Setup.exe لـ Windows، وملف .dmg لأجهزة Mac بشرائح Apple، أو أمر من سطر واحد لـ Linux (دون sudo).",
          "ثبّته. قد يظهر تحذير في Windows لأن المثبّت غير موقّع بعد، وعلى Mac اسحب التطبيق إلى Applications.",
          "أجب عن أسئلة التشغيل الأول: ما تريد فعله واسمك ومكان صورك.",
          "انتظر انتهاء تنزيل النماذج لمرة واحدة، وهو يحتاج إلى الإنترنت.",
          "اكتب في مربع البحث. تبقى صورك في مجلدها ولا ينقلها LibrePhotos ولا ينسخها."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "متطلبات العتاد",
        "items": [
          "**الذاكرة:** 4 غيغابايت على الأقل، ويُنصح بـ 8 أو أكثر.",
          "**المعالج:** نواتان على الأقل، ويُنصح بأربع أو أكثر.",
          "**التخزين:** 10 غيغابايت إضافة إلى مكتبة صورك، ويُنصح بقرص SSD.",
          "**الأنظمة:** Windows 10 أو 11 بمعمارية 64 بت، وأجهزة Mac بشرائح Apple مع macOS 14 أو أحدث، وتوزيعات Linux حديثة بمعمارية 64 بت، أو Docker."
        ],
        "note": "الأرقام من [ملف README للمشروع](https://github.com/LibrePhotos/librephotos#readme) وأدلة التثبيت."
      },
      "whatIs": {
        "id": "what-is-librephotos",
        "title": "ما الذي يفعله LibrePhotos",
        "content": [
          "**يفحص LibrePhotos مجلدات صورك ويبني مكتبة قابلة للبحث بخط زمني وخريطة وأشخاص وألبومات.** يقبل ملفات RAW وHEIC وJPEG XL والفيديو وLive Photos، ويرتّب أزواج RAW+JPEG واللقطات المتتابعة والنسخ المكررة.",
          "يمكن لعدة مستخدمين مشاركة خادم واحد مع ألبومات مشتركة وروابط عامة. يمكن تسجيل الدخول عبر OpenID Connect، وتتوفر واجهة REST API مع صفحات Swagger وReDoc.",
          "يضم المستودع أيضًا LibrePhotos Viewer، وهو تطبيق سطح مكتب لتصفح المجلدات دون خادم، وتطبيق جوال مبنيًا بـ Expo تقول الوثائق إنه لم يصدر بعد."
        ]
      },
      "details": {
        "id": "local-ai",
        "title": "نماذج الذكاء الاصطناعي المحلية والإعداد",
        "content": [
          "**تستخدم كل ميزات الذكاء الاصطناعي نماذج ONNX مرفقة تعمل على المعالج، وفي Docker يمكنها العمل على GPU أيضًا.** نموذج OpenCLIP وحده مطلوب دائمًا؛ ويمكن إيقاف الأوصاف والوجوه وقراءة النصوص."
        ],
        "columns": [
          "المكوّن",
          "المهمة"
        ],
        "rows": [
          {
            "المكوّن": "InsightFace + التجميع",
            "المهمة": "يكتشف الوجوه ويجمعها في أشخاص"
          },
          {
            "المكوّن": "OpenCLIP ViT-B/32",
            "المهمة": "الوسوم والبحث الدلالي والصور المشابهة"
          },
          {
            "المكوّن": "LFM2.5-VL (450M)",
            "المهمة": "أوصاف اختيارية للصور"
          },
          {
            "المكوّن": "PP-OCRv6",
            "المهمة": "يقرأ النص داخل الصور"
          },
          {
            "المكوّن": "قاعدة بيانات ExifTool",
            "المهمة": "أسماء أماكن دون اتصال، على مستوى المدن فقط"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "أمثلة على الاستخدام",
        "items": [
          "**البحث بالمشهد:** اكتب كلمة بسيطة مثل كلب أو شاطئ أو عيد ميلاد أو ثلج.",
          "**البحث بالشخص أو المكان أو السنة:** استخدم اسمًا أسندته، أو مثل باريس أو 2019.",
          "**قرص خارجي:** اختر المجلد مرة واحدة، وتقول الوثائق إنه يمكنك فصله ومواصلة تصفح النسخ المصغّرة والبحث فيها."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "items": [
          "**البحث قبل اكتمال الاستيراد.** تكتمل النتائج مع قراءة LibrePhotos لصورك.",
          "**البدء دون اتصال.** يجب تنزيل نماذج التعرف مرة واحدة (نحو 650 ميغابايت في Windows و1 غيغابايت في Linux).",
          "**الظن أن إغلاق النافذة ينهي البرنامج.** يبقى يعمل في شريط النظام أو شريط القوائم، فاستخدم Quit LibrePhotos.",
          "**تشغيل أمر Linux باستخدام sudo.** يطلب الدليل تشغيله بحسابك."
        ],
        "note": "المصادر: [الأسئلة والأجوبة](https://github.com/LibrePhotos/librephotos/blob/dev/apps/docs/docs/user-guide/faq.md) وأدلة التثبيت."
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية والحدود",
        "content": [
          "**تقول الوثائق إن صورك تبقى على حاسوبك، لكن بعض الميزات تتصل بالإنترنت افتراضيًا.**"
        ],
        "items": [
          "تُنزَّل النماذج عند أول استخدام من Hugging Face وGitHub؛ ويعدّد دليل العمل دون اتصال الملفات التي يمكن وضعها يدويًا.",
          "تُحمَّل خلفية الخريطة افتراضيًا من عنوان تستضيفه PhotoPrism؛ وينصح دليل العمل دون اتصال باختيار «None (hide map)» لتثبيت يعمل دون اتصال كليًا.",
          "تبحث التثبيتات الجديدة عن أسماء الأماكن في قاعدة بيانات دون اتصال؛ وقد تستمر التثبيتات السابقة للإصدار 1.4.0 في استخدام خدمة Nominatim عبر الإنترنت.",
          "بحسب الوثائق، تُحفظ الأخطاء على خادمك ولا تُرسل إلى أي جهة حتى يقرر المسؤول مشاركتها.",
          "مثبّت Windows غير موقَّع بعد، ولا يذكر موقع الوثائق شركة أو بيانات قانونية أو سياسة خصوصية للخادم."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "LibrePhotos مقابل البدائل",
        "content": [
          "هذه مكتبات صور مستضافة ذاتيًا مع بحث قائم على الذكاء الاصطناعي."
        ],
        "columns": [
          "الأداة",
          "اخترها عندما",
          "السعر"
        ],
        "rows": [
          {
            "الأداة": "LibrePhotos",
            "اخترها عندما": "تريد مثبّت Windows أو Mac مع أوصاف وبحث نصي مدمجين",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[Immich](/ar/power-local-llm/immich-review)",
            "اخترها عندما": "تريد تطبيقات iOS وAndroid صادرة فعلًا",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[PhotoPrism](/ar/power-local-llm/photoprism-review)",
            "اخترها عندما": "تقبل اشتراكات مدفوعة مقابل ميزات إضافية",
            "السعر": "مجاني مع إصدارات مدفوعة"
          },
          {
            "الأداة": "[Photoview](/ar/power-local-llm/photoview-review)",
            "اخترها عندما": "تريد معرضًا بسيطًا يعتمد على المجلدات",
            "السعر": "مجاني"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل LibrePhotos مجاني؟",
            "a": "نعم. الشيفرة برخصة MIT ويمكن استخدامها مجانًا. ويقبل المشرف رعاية طوعية."
          },
          {
            "q": "هل يوجد تطبيق للهاتف؟",
            "a": "تطبيق LibrePhotos Mobile الرسمي لم يصدر بعد، لذا استخدم متصفح هاتفك. وتذكر الوثائق أيضًا UhuruPhotos، وهو عميل Android منفصل في مرحلة تجريبية مفتوحة."
          },
          {
            "q": "هل أحتاج إلى Docker؟",
            "a": "لا. لكل من Windows وMac وLinux مثبّت خاص. يناسب Docker جهاز NAS أو خادمًا يعمل دائمًا."
          },
          {
            "q": "كم تحتاج من الذاكرة RAM؟",
            "a": "يذكر ملف README الحد الأدنى 4 GB والموصى به 8 GB أو أكثر، لأن التعرف على الوجوه وتصنيف المشاهد والأوصاف تستهلك ذاكرة كبيرة."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": [
          "يناسب LibrePhotos من يريد بحث صور بالذكاء الاصطناعي على حاسوب Windows أو Mac أو Linux أو خادم منزلي دون خدمة سحابية، ويفضّل إعدادًا يبدأ بمثبّت.",
          "التحفظات: تطبيق الجوال الرسمي لم يصدر بعد، وتطبيق الخادم على Mac يتطلب معالج Apple، ومثبّت Windows غير موقَّع، ونمط الخريطة الافتراضي يتصل بخادم طرف ثالث، ولا تُذكر شركة ولا سياسة خصوصية للخادم."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[ملف README على GitHub](https://github.com/LibrePhotos/librephotos) — الميزات وحزمة التعلّم الآلي ومتطلبات النظام.",
          "[صفحة التنزيل](https://docs.librephotos.com/download) — أي برنامج يعمل أين.",
          "[الإعداد دون اتصال](https://docs.librephotos.com/docs/user-guide/offline-setup) — تنزيل النماذج وإعدادات الخريطة.",
          "[الإصدارات](https://github.com/LibrePhotos/librephotos/releases) — الإصدار 1.9.0 وملفات التثبيت.",
          "[سياسة خصوصية Viewer](https://docs.librephotos.com/docs/user-guide/desktop/privacy) — تخص تطبيق Viewer فقط.",
          "[Windows](https://github.com/LibrePhotos/librephotos/blob/dev/apps/docs/docs/installation/windows-standalone.md), [Mac](https://github.com/LibrePhotos/librephotos/blob/dev/apps/docs/docs/installation/macos.md), [Linux](https://github.com/LibrePhotos/librephotos/blob/dev/apps/docs/docs/installation/linux.md), [FAQ](https://github.com/LibrePhotos/librephotos/blob/dev/apps/docs/docs/user-guide/faq.md) — 2027-01-01."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — مزيد من أدوات الذكاء الاصطناعي المحلي.",
          "[مقارنة أدوات الصور والفيديو](/ar/power-local-llm/local-llm-images-video-compared) — مقارنة فئة أدوات الصور والفيديو."
        ]
      }
    }
  },
  "ko": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-20",
    "dateModified": "2026-12-20",
    "next_refresh_due": "2027-06-20",
    "theme": "Overview & Reference",
    "heroImage": "/images/librephotos-review-hero-ko.webp",
    "title": "LibrePhotos 리뷰: Docker 없이 쓰는 AI 사진 검색",
    "seoTitle": "LibrePhotos 리뷰: Docker 없이 쓰는 AI 사진 검색",
    "intro": "LibrePhotos는 사진 라이브러리에서 얼굴, 장소, 사물, 글자를 찾아 주고 “해변의 강아지” 같은 일상적인 말로 검색할 수 있는 오픈 소스 사진 관리 도구입니다. AI 모델은 내 컴퓨터나 서버에서 실행됩니다. 이 리뷰에서는 설치 방법, 로컬 AI 모델, 외부로 나갈 수 있는 통신, 비교할 대안을 다룹니다.",
    "metaDescription": "LibrePhotos 리뷰: Windows, Mac, Linux용 프로그램이 있어 Docker 없이 쓰는 무료 로컬 AI 사진 검색. 설정 순서, 필요 사양, 자주 하는 실수, 대안을 정리했습니다.",
    "twitterDescription": "LibrePhotos 리뷰: Windows, Mac, Linux용 프로그램이 있어 Docker 없이 쓰는 무료 로컬 AI 사진 검색. 설정 순서, 필요 사양, 자주 하는 실수, 대안을 정리했습니다.",
    "audience": "클라우드 서비스 없이 많은 사진을 검색하고 정리하려는 분을 위한 글입니다. Windows PC, Apple 실리콘 Mac, Linux 컴퓨터, 가정용 서버에서 사용할 수 있습니다.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "librephotos review",
    "targetKeywords": [
      "librephotos 리뷰",
      "librephotos immich 비교",
      "구글 포토 대안 셀프 호스팅",
      "로컬 ai 사진 검색",
      "librephotos 얼굴 인식"
    ],
    "current_models_mentioned": [
      "InsightFace",
      "OpenCLIP ViT-B/32",
      "LFM2.5-VL",
      "PP-OCRv6"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**LibrePhotos는 Windows, Apple 칩 Mac, Linux용 프로그램을 제공해 Docker 없이 AI 사진 검색을 쓸 수 있고, 모델은 내 컴퓨터에서 실행됩니다.** MIT 라이선스의 무료 도구로 얼굴 인식, 사진 속 글자 읽기, 캡션 작성, 의미 기반 검색을 지원합니다. 공식 문서에 따르면 사진은 업로드되지 않습니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "LibrePhotos의 AI는 로컬에서 실행되나요?",
        "answer": "네, 게다가 Docker 없이 써 볼 수 있습니다. 프로젝트는 Windows, Apple 칩 Mac, Linux용 프로그램을 제공합니다. 문서에 따르면 얼굴 감지, 태그, 캡션, 시맨틱 검색, 글자 인식은 모델을 한 번 내려받은 뒤 ONNX Runtime으로 내 기기에서 실행됩니다.",
        "bullets": [
          "MIT 라이선스이며 무료입니다. Windows와 Apple 실리콘 Mac용 설치 파일, Linux용 명령어 한 줄, 서버용 Docker를 제공합니다.",
          "최소 RAM 4 GB이며, 머신러닝 기능에는 8 GB 이상을 권장합니다.",
          "공식 모바일 앱은 아직 출시되지 않아 휴대폰에서는 브라우저를 사용합니다."
        ],
        "updatedDate": "2026-12-20"
      }
    },
    "toc": [
      {
        "label": "빠른 답변",
        "anchor": "quick-answer"
      },
      {
        "label": "LibrePhotos 받기",
        "anchor": "get-it"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "LibrePhotos 설정 순서",
        "anchor": "setup"
      },
      {
        "label": "하드웨어 요구 사항",
        "anchor": "hardware-requirements"
      },
      {
        "label": "주요 기능",
        "anchor": "what-is-librephotos"
      },
      {
        "label": "로컬 AI 모델",
        "anchor": "local-ai"
      },
      {
        "label": "사용 예",
        "anchor": "usage-examples"
      },
      {
        "label": "자주 하는 실수",
        "anchor": "common-mistakes"
      },
      {
        "label": "개인정보와 한계",
        "anchor": "privacy"
      },
      {
        "label": "대안",
        "anchor": "vs-alternatives"
      },
      {
        "label": "자주 묻는 질문",
        "anchor": "faq"
      },
      {
        "label": "총평",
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
        "id": "key-takeaways",
        "title": "핵심 내용",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "LibrePhotos는 AI 검색이 내장된 오픈 소스 셀프 호스팅 사진 관리 도구입니다."
          },
          {
            "type": "plain-terms",
            "text": "사진 폴더를 지정하면 사람, 장소, 사물, 글자를 찾아 주므로 사진에 담긴 내용으로 검색할 수 있습니다."
          }
        ],
        "items": [
          "RAW, HEIC, JPEG XL 등 일반적인 형식과 동영상, Live Photos를 읽습니다.",
          "얼굴 그룹화, 캡션, 태그, 유사 사진, 시맨틱 검색, 사진 속 글자 검색을 제공합니다.",
          "여러 사용자, 공유 앨범, 공개 링크, OpenID Connect 로그인을 지원합니다.",
          "버전 1.9.0은 2026년 12월 17일에 출시되었습니다.",
          "웹 앱에는 30개 이상 언어의 번역 파일이 있으며, 완성도는 언어마다 다릅니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum은 LibrePhotos를 직접 사용해 시험하지 않았습니다. 이 리뷰는 프로젝트의 저장소와 문서를 바탕으로 합니다."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "LibrePhotos 받기",
        "content": [
          "**Windows나 Apple 실리콘 Mac에서는 설치 파일을 내려받아 실행하고, Linux에서는 명령어 한 줄을 붙여 넣고, NAS나 항상 켜 두는 서버에서는 Docker를 사용합니다.** 처음 실행하면 LibrePhotos가 사용 목적에 대한 짧은 질문 몇 가지를 합니다."
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "링크": "[docs.librephotos.com](https://docs.librephotos.com)"
          },
          {
            "항목": "Windows 10 및 11 (64비트)",
            "링크": "[LibrePhotos-Setup.exe](https://docs.librephotos.com/docs/installation/windows-standalone)"
          },
          {
            "항목": "Mac (Apple 칩, macOS 14 이상)",
            "링크": "[LibrePhotos Server (.dmg)](https://docs.librephotos.com/docs/installation/macos)"
          },
          {
            "항목": "Linux (명령어 한 줄)",
            "링크": "[Linux 설치 가이드](https://docs.librephotos.com/docs/installation/linux)"
          },
          {
            "항목": "Docker (단일 컨테이너)",
            "링크": "[단일 컨테이너 가이드](https://docs.librephotos.com/docs/installation/unified-deployment)"
          },
          {
            "항목": "소스 코드",
            "링크": "[LibrePhotos on GitHub](https://github.com/LibrePhotos/librephotos)"
          },
          {
            "항목": "릴리스",
            "링크": "[GitHub Releases](https://github.com/LibrePhotos/librephotos/releases)"
          },
          {
            "항목": "개인정보 처리방침 (Viewer 앱)",
            "링크": "[LibrePhotos Viewer 개인정보 처리방침](https://docs.librephotos.com/docs/user-guide/desktop/privacy)"
          }
        ],
        "note": "Windows 설치 파일은 관리자 권한이 필요 없지만 아직 서명되지 않아 실행 전에 Windows가 경고를 표시할 수 있습니다. Mac 서버 앱에는 Apple 칩이 필요합니다. 확인된 개인정보 처리방침은 별도의 데스크톱 앱인 LibrePhotos Viewer에 대한 것이며 서버에 대한 것이 아닙니다. 문서 사이트에는 사업자 정보나 서버용 개인정보 페이지가 없습니다. 모바일 앱은 아직 출시되지 않았습니다."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "항목",
          "LibrePhotos"
        ],
        "rows": [
          {
            "항목": "버전",
            "LibrePhotos": "1.9.0"
          },
          {
            "항목": "최종 업데이트",
            "LibrePhotos": "2026년 12월 31일"
          },
          {
            "항목": "라이선스",
            "LibrePhotos": "MIT"
          },
          {
            "항목": "플랫폼",
            "LibrePhotos": "Windows 10/11, Apple 실리콘 Mac, Linux, Docker"
          },
          {
            "항목": "로컬 AI 모델",
            "LibrePhotos": "InsightFace, OpenCLIP, LFM2.5-VL, PP-OCRv6"
          },
          {
            "항목": "RAM",
            "LibrePhotos": "최소 4 GB, 8 GB 이상 권장"
          },
          {
            "항목": "가격",
            "LibrePhotos": "무료"
          },
          {
            "항목": "유지관리자",
            "LibrePhotos": "이름이 공개된 유지관리자 1명, 후원으로 운영, 국가 정보 없음"
          }
        ]
      },
      "setup": {
        "id": "setup",
        "title": "LibrePhotos 설정 순서",
        "content": [
          "**이 순서는 프로젝트의 [Windows](https://github.com/LibrePhotos/librephotos/blob/dev/apps/docs/docs/installation/windows-standalone.md), [Mac](https://github.com/LibrePhotos/librephotos/blob/dev/apps/docs/docs/installation/macos.md), [Linux](https://github.com/LibrePhotos/librephotos/blob/dev/apps/docs/docs/installation/linux.md) 안내를 따릅니다.**"
        ],
        "numberedItems": [
          "프로그램을 받습니다. Windows는 LibrePhotos-Setup.exe, Apple 칩 Mac은 .dmg, Linux는 한 줄 명령(sudo 없이 실행)입니다.",
          "설치합니다. Windows에서는 설치 파일이 아직 서명되지 않아 경고가 뜰 수 있고, Mac에서는 앱을 Applications 폴더로 끌어다 놓습니다.",
          "첫 실행 질문(사용 목적, 이름, 사진 위치)에 답합니다.",
          "한 번 필요한 모델 다운로드가 끝날 때까지 기다립니다. 인터넷 연결이 필요합니다.",
          "검색창에 입력합니다. 사진은 원래 폴더에 그대로 있으며 옮기거나 복사하지 않습니다."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "하드웨어 요구 사항",
        "items": [
          "**메모리:** 최소 4GB, 8GB 이상 권장.",
          "**프로세서:** 최소 2코어, 4코어 이상 권장.",
          "**저장 공간:** 사진 보관함 외에 10GB, SSD 권장.",
          "**운영체제:** 64비트 Windows 10/11, macOS 14 이상의 Apple 칩 Mac, 최신 64비트 Linux 배포판 또는 Docker."
        ],
        "note": "수치는 [프로젝트 README](https://github.com/LibrePhotos/librephotos#readme)와 설치 안내 기준입니다."
      },
      "whatIs": {
        "id": "what-is-librephotos",
        "title": "LibrePhotos의 기능",
        "content": [
          "**LibrePhotos는 사진 폴더를 스캔해 타임라인, 지도, 인물, 앨범을 갖춘 검색 가능한 라이브러리를 만듭니다.** RAW, HEIC, JPEG XL 파일과 동영상, Live Photos를 지원하며 RAW+JPEG 쌍, 연속 촬영, 중복 사진도 정리합니다.",
          "한 서버를 여러 사용자가 함께 쓸 수 있고 공유 앨범과 공개 링크도 지원합니다. 로그인에 OpenID Connect를 쓸 수 있으며 Swagger와 ReDoc 페이지가 있는 REST API도 포함됩니다.",
          "저장소에는 서버 없이 폴더를 볼 수 있는 데스크톱 앱 LibrePhotos Viewer와, 문서에서 아직 출시되지 않았다고 밝힌 Expo 기반 모바일 앱도 들어 있습니다."
        ]
      },
      "details": {
        "id": "local-ai",
        "title": "로컬 AI 모델과 설정",
        "content": [
          "**모든 AI 기능은 함께 제공되는 ONNX 모델을 사용하며 CPU에서 실행되고, Docker에서는 GPU도 사용할 수 있습니다.** 항상 필요한 것은 OpenCLIP 모델뿐이며 캡션, 얼굴, 글자 인식은 끌 수 있습니다."
        ],
        "columns": [
          "구성 요소",
          "역할"
        ],
        "rows": [
          {
            "구성 요소": "InsightFace + 클러스터링",
            "역할": "얼굴을 감지해 인물별로 묶음"
          },
          {
            "구성 요소": "OpenCLIP ViT-B/32",
            "역할": "태그, 시맨틱 검색, 유사 사진"
          },
          {
            "구성 요소": "LFM2.5-VL (450M)",
            "역할": "선택 사항인 사진 캡션"
          },
          {
            "구성 요소": "PP-OCRv6",
            "역할": "사진 속 글자 읽기"
          },
          {
            "구성 요소": "ExifTool 데이터베이스",
            "역할": "오프라인 장소 이름, 도시 단위까지만"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "사용 예",
        "items": [
          "**장면으로 검색:** 개, 해변, 생일, 눈 같은 쉬운 단어를 입력합니다.",
          "**사람·장소·연도로 검색:** 직접 붙인 이름이나 파리, 2019 같은 말을 씁니다.",
          "**외장 드라이브:** 폴더를 한 번 고르면, 드라이브를 빼도 축소 사본을 보고 검색할 수 있다고 문서에 나옵니다."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "자주 하는 실수",
        "items": [
          "**가져오기가 끝나기 전에 검색하기.** LibrePhotos가 사진을 읽는 대로 결과가 채워집니다.",
          "**오프라인에서 시작하기.** 인식 모델은 한 번 내려받아야 합니다(Windows 약 650MB, Linux 약 1GB).",
          "**창을 닫으면 종료된다고 생각하기.** 트레이나 메뉴 막대에서 계속 실행되므로 Quit LibrePhotos로 종료합니다.",
          "**Linux 명령을 sudo로 실행하기.** 안내는 본인 계정으로 실행하라고 합니다."
        ],
        "note": "출처: [자주 묻는 질문](https://github.com/LibrePhotos/librephotos/blob/dev/apps/docs/docs/user-guide/faq.md)과 설치 안내."
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보와 한계",
        "content": [
          "**문서에 따르면 사진은 내 컴퓨터에 남지만, 일부 기능은 기본 설정에서 인터넷에 접속합니다.**"
        ],
        "items": [
          "모델은 처음 사용할 때 Hugging Face와 GitHub에서 내려받으며, 오프라인 가이드에 직접 넣을 파일 목록이 있습니다.",
          "지도 배경은 기본적으로 PhotoPrism이 호스팅하는 주소에서 불러옵니다. 완전한 오프라인 설치에서는 “None (hide map)”을 고르라고 오프라인 가이드가 안내합니다.",
          "새로 설치하면 장소 이름을 오프라인 데이터베이스에서 찾습니다. 1.4.0 이전에 설치한 경우 온라인 Nominatim 서비스를 계속 쓸 수 있습니다.",
          "문서에 따르면 오류는 내 서버에 저장되며, 관리자가 공유하기로 결정하기 전에는 어디에도 전송되지 않습니다.",
          "Windows 설치 파일은 아직 서명되지 않았고, 문서 사이트에는 회사, 사업자 정보, 서버용 개인정보 처리방침이 나와 있지 않습니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "LibrePhotos와 대안 비교",
        "content": [
          "모두 AI 기반 검색을 갖춘 셀프 호스팅 사진 라이브러리입니다."
        ],
        "columns": [
          "도구",
          "이럴 때 선택",
          "가격"
        ],
        "rows": [
          {
            "도구": "LibrePhotos",
            "이럴 때 선택": "캡션과 글자 검색이 내장된 Windows·Mac 설치 파일을 원할 때",
            "가격": "무료"
          },
          {
            "도구": "[Immich](/ko/power-local-llm/immich-review)",
            "이럴 때 선택": "이미 출시된 iOS·Android 앱을 원할 때",
            "가격": "무료"
          },
          {
            "도구": "[PhotoPrism](/ko/power-local-llm/photoprism-review)",
            "이럴 때 선택": "추가 기능을 위해 유료 멤버십을 받아들일 수 있을 때",
            "가격": "무료, 유료 에디션 있음"
          },
          {
            "도구": "[Photoview](/ko/power-local-llm/photoview-review)",
            "이럴 때 선택": "단순한 폴더 기반 갤러리를 원할 때",
            "가격": "무료"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "LibrePhotos는 무료인가요?",
            "a": "네. 코드는 MIT 라이선스이며 무료로 사용할 수 있습니다. 유지관리자는 자발적인 후원을 받습니다."
          },
          {
            "q": "휴대폰 앱이 있나요?",
            "a": "공식 LibrePhotos Mobile은 아직 출시되지 않았으므로 휴대폰 브라우저를 사용하세요. 문서에는 오픈 베타 중인 별도의 Android 클라이언트 UhuruPhotos도 소개되어 있습니다."
          },
          {
            "q": "Docker가 필요한가요?",
            "a": "아니요. Windows, Mac, Linux에는 각각 전용 설치 방법이 있습니다. Docker는 NAS나 항상 켜 두는 서버용입니다."
          },
          {
            "q": "RAM은 얼마나 필요한가요?",
            "a": "README에는 최소 4 GB, 권장 8 GB 이상으로 되어 있습니다. 얼굴 인식, 장면 분류, 캡션 생성이 메모리를 많이 쓰기 때문입니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "총평",
        "content": [
          "클라우드 서비스 없이 Windows PC, Mac, Linux 컴퓨터, 가정용 서버에서 AI 사진 검색을 쓰고 싶고 설치 파일 중심의 설정을 선호하는 분께 맞습니다.",
          "유의할 점: 공식 모바일 앱이 아직 출시되지 않았고, Mac 서버 앱에는 Apple 칩이 필요하며, Windows 설치 파일은 서명되지 않았고, 기본 지도 스타일은 제3자 서버에 접속하며, 회사나 서버용 개인정보 처리방침이 명시되어 있지 않습니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[GitHub README](https://github.com/LibrePhotos/librephotos) — 기능, 머신러닝 구성, 시스템 요구 사항.",
          "[다운로드 페이지](https://docs.librephotos.com/download) — 어떤 프로그램이 어디서 실행되는지.",
          "[오프라인 설정](https://docs.librephotos.com/docs/user-guide/offline-setup) — 모델 다운로드와 지도 설정.",
          "[릴리스](https://github.com/LibrePhotos/librephotos/releases) — 버전 1.9.0과 설치 파일.",
          "[Viewer 개인정보 처리방침](https://docs.librephotos.com/docs/user-guide/desktop/privacy) — Viewer 앱에만 해당.",
          "[Windows](https://github.com/LibrePhotos/librephotos/blob/dev/apps/docs/docs/installation/windows-standalone.md), [Mac](https://github.com/LibrePhotos/librephotos/blob/dev/apps/docs/docs/installation/macos.md), [Linux](https://github.com/LibrePhotos/librephotos/blob/dev/apps/docs/docs/installation/linux.md), [FAQ](https://github.com/LibrePhotos/librephotos/blob/dev/apps/docs/docs/user-guide/faq.md) — 2027-01-01."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구.",
          "[이미지·영상 도구 비교](/ko/power-local-llm/local-llm-images-video-compared) — 이미지·영상 도구 카테고리 비교."
        ]
      }
    }
  }
}
