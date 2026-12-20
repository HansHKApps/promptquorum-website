// LibrePhotos Review: self-hosted photo manager whose AI models run on your own computer or server
// Slug: librephotos-review
// Facts read 2026-12-20 from the repository (README, GitHub API, Releases) and docs.librephotos.com (download, install, offline setup, error reporting, Viewer privacy policy). Not hands-on tested, no network capture.
// Stale-project warning is OFF (last push 2026-12-20; latest release 1.9.0 on 2026-12-17).
// HQ flag not set: no server privacy policy, imprint or about page names a country.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-20",
    "dateModified": "2026-12-20",
    "next_refresh_due": "2027-06-20",
    "theme": "Overview & Reference",
    "heroImage": "/images/librephotos-review-hero-en.webp",
    "title": "LibrePhotos Review: Self-Hosted Photo Manager with Local AI",
    "seoTitle": "LibrePhotos Review: Local AI Photo Search on Your Own PC",
    "intro": "LibrePhotos is an open-source photo manager that finds faces, places, objects and text in your library and lets you search it with plain words such as ‘dog on a beach’. Its AI models run on your own computer or server. This review covers installation, the local AI models, what can reach the internet and which alternatives to compare.",
    "metaDescription": "LibrePhotos is an MIT-licensed, self-hosted photo manager with local face recognition, captions and semantic search. Installers, privacy notes, alternatives.",
    "twitterDescription": "LibrePhotos review: self-hosted photo manager with AI models that run on your own machine. Sources checked, not hands-on tested.",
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
    "leadAnswerBlock": "**LibrePhotos is a self-hosted photo manager that recognises faces, reads text in photos, writes captions and searches by meaning, with the AI models running on your own computer or server.** The documentation says photos are not uploaded. This review is based on the repository and documentation, not on hands-on testing.",
    "quickAnswerTop": {
      "en": {
        "question": "Does LibrePhotos run its AI locally?",
        "answer": "Yes, according to the documentation. Face detection, tagging, captions, semantic search and text recognition run through ONNX Runtime on your own machine. Models download once on first use, or you can place the files by hand for an offline install.",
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
        "label": "What It Does",
        "anchor": "what-is-librephotos"
      },
      {
        "label": "Local AI Models",
        "anchor": "local-ai"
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
            "LibrePhotos": "20 December 2026"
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
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Limits",
        "content": [
          "**The documentation says your photos stay on your computer, but a few features reach the internet by default.** PromptQuorum did not inspect the traffic."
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
          "[Viewer privacy policy](https://docs.librephotos.com/docs/user-guide/desktop/privacy) — covers the Viewer app only."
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
    }
  },
  de: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-20",
    "dateModified": "2026-12-20",
    "next_refresh_due": "2027-06-20",
    "theme": "Overview & Reference",
    "heroImage": "/images/librephotos-review-hero-de.webp",
    "title": "LibrePhotos Test: Selbst gehostete Fotoverwaltung mit lokaler KI",
    "seoTitle": "LibrePhotos Test: Lokale KI-Fotosuche auf dem eigenen PC",
    "intro": "LibrePhotos ist eine Open-Source-Fotoverwaltung, die Gesichter, Orte, Objekte und Text in Ihrer Bibliothek findet und mit einfachen Wörtern wie „Hund am Strand“ durchsuchbar macht. Die KI-Modelle laufen auf Ihrem eigenen Rechner oder Server. Dieser Test zeigt Installation, lokale KI-Modelle, mögliche Internetzugriffe und Alternativen.",
    "metaDescription": "LibrePhotos ist eine selbst gehostete MIT-Fotoverwaltung mit lokaler Gesichtserkennung, Bildbeschreibungen und semantischer Suche. Installer, Datenschutz, Alternativen.",
    "twitterDescription": "LibrePhotos im Überblick: selbst gehostete Fotoverwaltung mit KI-Modellen auf dem eigenen Rechner. Quellen geprüft, nicht selbst getestet.",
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
    "leadAnswerBlock": "**LibrePhotos ist eine selbst gehostete Fotoverwaltung, die Gesichter erkennt, Text in Fotos liest, Bildbeschreibungen schreibt und nach Bedeutung sucht; die KI-Modelle laufen auf Ihrem eigenen Rechner oder Server.** Laut Dokumentation werden Fotos nicht hochgeladen. Dieser Test stützt sich auf Repository und Dokumentation, nicht auf eigene Praxistests.",
    "quickAnswerTop": {
      "de": {
        "question": "Läuft die KI von LibrePhotos lokal?",
        "answer": "Ja, laut Dokumentation. Gesichtserkennung, Tags, Bildbeschreibungen, semantische Suche und Texterkennung laufen über ONNX Runtime auf Ihrem Rechner. Die Modelle werden einmalig beim ersten Gebrauch geladen, für eine Offline-Installation können Sie die Dateien von Hand ablegen.",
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
        "label": "Was es kann",
        "anchor": "what-is-librephotos"
      },
      {
        "label": "Lokale KI-Modelle",
        "anchor": "local-ai"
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
            "LibrePhotos": "20. Dezember 2026"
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
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und Grenzen",
        "content": [
          "**Laut Dokumentation bleiben Ihre Fotos auf Ihrem Rechner, doch einige Funktionen greifen standardmäßig aufs Internet zu.** PromptQuorum hat den Datenverkehr nicht untersucht."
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
          "[Datenschutzerklärung des Viewers](https://docs.librephotos.com/docs/user-guide/desktop/privacy) — gilt nur für die Viewer-App."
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
  es: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-20",
    "dateModified": "2026-12-20",
    "next_refresh_due": "2027-06-20",
    "theme": "Overview & Reference",
    "heroImage": "/images/librephotos-review-hero-es.webp",
    "title": "Reseña de LibrePhotos: gestor de fotos autoalojado con IA local",
    "seoTitle": "LibrePhotos: búsqueda de fotos con IA local en tu propio PC",
    "intro": "LibrePhotos es un gestor de fotos de código abierto que encuentra caras, lugares, objetos y texto en tu biblioteca y te deja buscar con palabras sencillas como «perro en una playa». Sus modelos de IA se ejecutan en tu propio equipo o servidor. Esta reseña cubre la instalación, los modelos de IA locales, qué puede salir a internet y qué alternativas comparar.",
    "metaDescription": "LibrePhotos es un gestor de fotos autoalojado con licencia MIT, con reconocimiento facial local, descripciones y búsqueda semántica. Instaladores, privacidad y alternativas.",
    "twitterDescription": "Reseña de LibrePhotos: gestor de fotos autoalojado con modelos de IA que se ejecutan en tu equipo. Fuentes revisadas, sin pruebas propias.",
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
    "leadAnswerBlock": "**LibrePhotos es un gestor de fotos autoalojado que reconoce caras, lee el texto de las fotos, escribe descripciones y busca por significado, con modelos de IA que se ejecutan en tu propio equipo o servidor.** Según la documentación, las fotos no se suben a ningún sitio. Esta reseña se basa en el repositorio y la documentación, no en pruebas propias.",
    "quickAnswerTop": {
      "es": {
        "question": "¿LibrePhotos ejecuta su IA en local?",
        "answer": "Sí, según la documentación. La detección de caras, las etiquetas, las descripciones, la búsqueda semántica y el reconocimiento de texto funcionan con ONNX Runtime en tu equipo. Los modelos se descargan una vez al primer uso, o puedes colocar los archivos a mano para una instalación sin conexión.",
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
        "label": "Qué hace",
        "anchor": "what-is-librephotos"
      },
      {
        "label": "Modelos de IA locales",
        "anchor": "local-ai"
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
            "LibrePhotos": "20 de diciembre de 2026"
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
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y límites",
        "content": [
          "**La documentación dice que tus fotos se quedan en tu equipo, pero algunas funciones acceden a internet de forma predeterminada.** PromptQuorum no inspeccionó el tráfico de red."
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
          "[Política de privacidad del Viewer](https://docs.librephotos.com/docs/user-guide/desktop/privacy) — solo cubre la app Viewer."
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
  fr: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-20",
    "dateModified": "2026-12-20",
    "next_refresh_due": "2027-06-20",
    "theme": "Overview & Reference",
    "heroImage": "/images/librephotos-review-hero-fr.webp",
    "title": "Test de LibrePhotos : gestionnaire de photos auto-hébergé avec IA locale",
    "seoTitle": "LibrePhotos : recherche de photos par IA locale sur votre PC",
    "intro": "LibrePhotos est un gestionnaire de photos open source qui repère visages, lieux, objets et texte dans votre photothèque et permet de la fouiller avec des mots simples comme « chien sur une plage ». Ses modèles d’IA tournent sur votre propre ordinateur ou serveur. Ce test couvre l’installation, les modèles d’IA locaux, ce qui peut sortir sur Internet et les alternatives à comparer.",
    "metaDescription": "LibrePhotos est un gestionnaire de photos auto-hébergé sous licence MIT, avec reconnaissance faciale locale, légendes et recherche sémantique. Installeurs, confidentialité, alternatives.",
    "twitterDescription": "Test de LibrePhotos : gestionnaire de photos auto-hébergé dont les modèles d’IA tournent sur votre machine. Sources vérifiées, non testé en pratique.",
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
    "leadAnswerBlock": "**LibrePhotos est un gestionnaire de photos auto-hébergé qui reconnaît les visages, lit le texte dans les photos, rédige des légendes et cherche par le sens, avec des modèles d’IA exécutés sur votre propre ordinateur ou serveur.** Selon la documentation, les photos ne sont pas envoyées en ligne. Ce test s’appuie sur le dépôt et la documentation, pas sur un essai pratique.",
    "quickAnswerTop": {
      "fr": {
        "question": "L’IA de LibrePhotos tourne-t-elle en local ?",
        "answer": "Oui, selon la documentation. Détection de visages, étiquettes, légendes, recherche sémantique et reconnaissance de texte passent par ONNX Runtime sur votre machine. Les modèles se téléchargent une fois au premier usage, ou vous pouvez placer les fichiers à la main pour une installation hors ligne.",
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
        "label": "Ce qu’il fait",
        "anchor": "what-is-librephotos"
      },
      {
        "label": "Modèles d’IA locaux",
        "anchor": "local-ai"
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
            "LibrePhotos": "20 décembre 2026"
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
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et limites",
        "content": [
          "**La documentation indique que vos photos restent sur votre ordinateur, mais quelques fonctions accèdent à Internet par défaut.** PromptQuorum n’a pas examiné le trafic réseau."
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
          "[Politique de confidentialité du Viewer](https://docs.librephotos.com/docs/user-guide/desktop/privacy) — ne concerne que l’application Viewer."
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
  ja: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-20",
    "dateModified": "2026-12-20",
    "next_refresh_due": "2027-06-20",
    "theme": "Overview & Reference",
    "heroImage": "/images/librephotos-review-hero-ja.webp",
    "title": "LibrePhotosレビュー：ローカルAIを使う自己ホスト型写真管理",
    "seoTitle": "LibrePhotos：自分のPCで使うAI写真検索",
    "intro": "LibrePhotosは、ライブラリ内の顔、場所、物、文字を見つけ、「海辺の犬」のような普通の言葉で検索できるオープンソースの写真管理ソフトです。AIモデルは自分のPCやサーバーで動作します。このレビューでは導入方法、ローカルAIモデル、外部に出る可能性のある通信、比較対象を扱います。",
    "metaDescription": "LibrePhotosはMITライセンスの自己ホスト型写真管理。ローカルの顔認識、キャプション、セマンティック検索に対応。インストーラー、プライバシー、代替候補を整理します。",
    "twitterDescription": "LibrePhotosレビュー：AIモデルが自分のPCで動く自己ホスト型写真管理。情報源を確認、実機テストは未実施。",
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
    "leadAnswerBlock": "**LibrePhotosは、顔の認識、写真内の文字の読み取り、キャプション作成、意味による検索ができる自己ホスト型の写真管理で、AIモデルは自分のPCやサーバーで動きます。** 公式ドキュメントによれば、写真はアップロードされません。このレビューはリポジトリと公式ドキュメントに基づき、実機テストはしていません。",
    "quickAnswerTop": {
      "ja": {
        "question": "LibrePhotosのAIはローカルで動きますか？",
        "answer": "はい、公式ドキュメントによると、顔検出、タグ付け、キャプション、セマンティック検索、文字認識は、お使いのマシン上でONNX Runtimeにより動作します。モデルは初回利用時に一度ダウンロードされ、オフライン環境ではファイルを手動で配置することもできます。",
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
        "label": "できること",
        "anchor": "what-is-librephotos"
      },
      {
        "label": "ローカルAIモデル",
        "anchor": "local-ai"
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
            "LibrePhotos": "2026年12月20日"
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
      "privacy": {
        "id": "privacy",
        "title": "プライバシーと制限",
        "content": [
          "**ドキュメントでは写真は手元のPCに残るとされていますが、一部の機能は初期設定でインターネットに接続します。** PromptQuorumは通信内容を検証していません。"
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
          "[Viewerのプライバシーポリシー](https://docs.librephotos.com/docs/user-guide/desktop/privacy) — Viewerアプリのみが対象。"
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
  zh: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-20",
    "dateModified": "2026-12-20",
    "next_refresh_due": "2027-06-20",
    "theme": "Overview & Reference",
    "heroImage": "/images/librephotos-review-hero-zh.webp",
    "title": "LibrePhotos 评测：使用本地 AI 的自托管照片管理工具",
    "seoTitle": "LibrePhotos：在自己电脑上用 AI 搜索照片",
    "intro": "LibrePhotos 是一款开源照片管理工具，能找出照片库中的人脸、地点、物体和文字，并支持用“海边的狗”这样的日常词语搜索。它的 AI 模型运行在你自己的电脑或服务器上。本文介绍安装方式、本地 AI 模型、可能联网的功能以及可比较的替代品。",
    "metaDescription": "LibrePhotos 是 MIT 许可的自托管照片管理工具，提供本地人脸识别、图片说明和语义搜索。安装包、隐私说明与替代品对比。",
    "twitterDescription": "LibrePhotos 评测：AI 模型在你自己的设备上运行的自托管照片管理工具。已核对资料，未做实测。",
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
    "leadAnswerBlock": "**LibrePhotos 是一款自托管照片管理工具，能识别人脸、读取照片中的文字、生成图片说明并按含义搜索，AI 模型运行在你自己的电脑或服务器上。** 文档称照片不会被上传。本文基于代码仓库和官方文档，未做实际测试。",
    "quickAnswerTop": {
      "zh": {
        "question": "LibrePhotos 的 AI 在本地运行吗？",
        "answer": "是的，据官方文档，人脸检测、标签、图片说明、语义搜索和文字识别都通过 ONNX Runtime 在你的设备上运行。模型在首次使用时下载一次，离线安装时也可以手动放置文件。",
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
        "label": "功能",
        "anchor": "what-is-librephotos"
      },
      {
        "label": "本地 AI 模型",
        "anchor": "local-ai"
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
            "LibrePhotos": "2026年12月20日"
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
      "privacy": {
        "id": "privacy",
        "title": "隐私与限制",
        "content": [
          "**文档称你的照片留在自己的电脑上，但部分功能默认会访问互联网。** PromptQuorum 没有检查网络流量。"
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
          "[Viewer 隐私政策](https://docs.librephotos.com/docs/user-guide/desktop/privacy) — 仅适用于 Viewer 应用。"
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
  pt: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-20",
    "dateModified": "2026-12-20",
    "next_refresh_due": "2027-06-20",
    "theme": "Overview & Reference",
    "heroImage": "/images/librephotos-review-hero-pt.webp",
    "title": "Análise do LibrePhotos: gerenciador de fotos auto-hospedado com IA local",
    "seoTitle": "LibrePhotos: busca de fotos com IA local no seu próprio PC",
    "intro": "O LibrePhotos é um gerenciador de fotos de código aberto que encontra rostos, lugares, objetos e texto na sua biblioteca e permite pesquisar com palavras simples, como “cachorro na praia”. Seus modelos de IA rodam no seu próprio computador ou servidor. Esta análise cobre a instalação, os modelos de IA locais, o que pode sair para a internet e quais alternativas comparar.",
    "metaDescription": "O LibrePhotos é um gerenciador de fotos auto-hospedado com licença MIT, com reconhecimento facial local, legendas e busca semântica. Instaladores, privacidade e alternativas.",
    "twitterDescription": "Análise do LibrePhotos: gerenciador de fotos auto-hospedado com modelos de IA que rodam na sua máquina. Fontes verificadas, sem teste próprio.",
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
    "leadAnswerBlock": "**O LibrePhotos é um gerenciador de fotos auto-hospedado que reconhece rostos, lê texto em fotos, escreve legendas e pesquisa por significado, com modelos de IA rodando no seu próprio computador ou servidor.** Segundo a documentação, as fotos não são enviadas para fora. Esta análise se baseia no repositório e na documentação, não em testes próprios.",
    "quickAnswerTop": {
      "pt": {
        "question": "O LibrePhotos roda a IA localmente?",
        "answer": "Sim, segundo a documentação. Detecção de rostos, tags, legendas, busca semântica e reconhecimento de texto rodam com o ONNX Runtime na sua máquina. Os modelos são baixados uma vez no primeiro uso, ou você pode colocar os arquivos manualmente para uma instalação offline.",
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
        "label": "O que ele faz",
        "anchor": "what-is-librephotos"
      },
      {
        "label": "Modelos de IA locais",
        "anchor": "local-ai"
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
            "LibrePhotos": "20 de dezembro de 2026"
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
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e limites",
        "content": [
          "**A documentação diz que suas fotos ficam no seu computador, mas alguns recursos acessam a internet por padrão.** A PromptQuorum não inspecionou o tráfego de rede."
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
          "[Política de privacidade do Viewer](https://docs.librephotos.com/docs/user-guide/desktop/privacy) — cobre apenas o app Viewer."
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
  ar: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-20",
    "dateModified": "2026-12-20",
    "next_refresh_due": "2027-06-20",
    "theme": "Overview & Reference",
    "heroImage": "/images/librephotos-review-hero-ar.webp",
    "title": "مراجعة LibrePhotos: مدير صور مستضاف ذاتيًا بذكاء اصطناعي محلي",
    "seoTitle": "LibrePhotos: بحث صور بالذكاء الاصطناعي على حاسوبك",
    "intro": "LibrePhotos مدير صور مفتوح المصدر يعثر على الوجوه والأماكن والأشياء والنصوص في مكتبتك، ويتيح البحث بكلمات بسيطة مثل «كلب على الشاطئ». تعمل نماذج الذكاء الاصطناعي على حاسوبك أو خادمك. تغطي هذه المراجعة التثبيت ونماذج الذكاء الاصطناعي المحلية وما قد يتصل بالإنترنت والبدائل التي تستحق المقارنة.",
    "metaDescription": "LibrePhotos مدير صور مستضاف ذاتيًا برخصة MIT، يوفّر تعرّفًا محليًا على الوجوه ووصفًا للصور وبحثًا دلاليًا. المثبّتات والخصوصية والبدائل.",
    "twitterDescription": "مراجعة LibrePhotos: مدير صور مستضاف ذاتيًا تعمل نماذجه على جهازك. المصادر مفحوصة دون تجربة عملية.",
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
    "leadAnswerBlock": "**LibrePhotos مدير صور مستضاف ذاتيًا يتعرّف على الوجوه ويقرأ النصوص في الصور ويكتب أوصافًا ويبحث بالمعنى، وتعمل نماذج الذكاء الاصطناعي على حاسوبك أو خادمك.** تذكر الوثائق أن الصور لا تُرفع إلى أي مكان. تعتمد هذه المراجعة على المستودع والوثائق، وليست نتيجة تجربة عملية.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يعمل الذكاء الاصطناعي في LibrePhotos محليًا؟",
        "answer": "نعم، بحسب الوثائق. يعمل اكتشاف الوجوه والوسوم والأوصاف والبحث الدلالي وقراءة النصوص عبر ONNX Runtime على جهازك. تُنزَّل النماذج مرة واحدة عند أول استخدام، ويمكنك وضع الملفات يدويًا لتثبيت دون اتصال.",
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
        "label": "ما الذي يفعله",
        "anchor": "what-is-librephotos"
      },
      {
        "label": "نماذج الذكاء الاصطناعي المحلية",
        "anchor": "local-ai"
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
            "LibrePhotos": "20 ديسمبر 2026"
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
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية والحدود",
        "content": [
          "**تقول الوثائق إن صورك تبقى على حاسوبك، لكن بعض الميزات تتصل بالإنترنت افتراضيًا.** لم تفحص PromptQuorum حركة الشبكة."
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
          "[سياسة خصوصية Viewer](https://docs.librephotos.com/docs/user-guide/desktop/privacy) — تخص تطبيق Viewer فقط."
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
  ko: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-20",
    "dateModified": "2026-12-20",
    "next_refresh_due": "2027-06-20",
    "theme": "Overview & Reference",
    "heroImage": "/images/librephotos-review-hero-ko.webp",
    "title": "LibrePhotos 리뷰: 로컬 AI를 쓰는 셀프 호스팅 사진 관리",
    "seoTitle": "LibrePhotos: 내 PC에서 쓰는 AI 사진 검색",
    "intro": "LibrePhotos는 사진 라이브러리에서 얼굴, 장소, 사물, 글자를 찾아 주고 “해변의 강아지” 같은 일상적인 말로 검색할 수 있는 오픈 소스 사진 관리 도구입니다. AI 모델은 내 컴퓨터나 서버에서 실행됩니다. 이 리뷰에서는 설치 방법, 로컬 AI 모델, 외부로 나갈 수 있는 통신, 비교할 대안을 다룹니다.",
    "metaDescription": "LibrePhotos는 MIT 라이선스의 셀프 호스팅 사진 관리 도구로 로컬 얼굴 인식, 캡션, 시맨틱 검색을 제공합니다. 설치 파일, 개인정보, 대안 정리.",
    "twitterDescription": "LibrePhotos 리뷰: AI 모델이 내 기기에서 실행되는 셀프 호스팅 사진 관리. 자료 확인, 직접 테스트는 하지 않았습니다.",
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
    "leadAnswerBlock": "**LibrePhotos는 얼굴 인식, 사진 속 글자 읽기, 캡션 작성, 의미 기반 검색을 제공하는 셀프 호스팅 사진 관리 도구이며, AI 모델은 내 컴퓨터나 서버에서 실행됩니다.** 공식 문서에 따르면 사진은 업로드되지 않습니다. 이 리뷰는 저장소와 공식 문서를 바탕으로 하며 직접 테스트하지는 않았습니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "LibrePhotos의 AI는 로컬에서 실행되나요?",
        "answer": "네, 공식 문서에 따르면 얼굴 감지, 태그, 캡션, 시맨틱 검색, 글자 인식은 내 기기에서 ONNX Runtime으로 실행됩니다. 모델은 처음 사용할 때 한 번 내려받으며, 오프라인 설치에서는 파일을 직접 넣을 수도 있습니다.",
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
        "label": "주요 기능",
        "anchor": "what-is-librephotos"
      },
      {
        "label": "로컬 AI 모델",
        "anchor": "local-ai"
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
            "LibrePhotos": "2026년 12월 20일"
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
      "privacy": {
        "id": "privacy",
        "title": "개인정보와 한계",
        "content": [
          "**문서에 따르면 사진은 내 컴퓨터에 남지만, 일부 기능은 기본 설정에서 인터넷에 접속합니다.** PromptQuorum은 네트워크 트래픽을 점검하지 않았습니다."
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
          "[Viewer 개인정보 처리방침](https://docs.librephotos.com/docs/user-guide/desktop/privacy) — Viewer 앱에만 해당."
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
  },
}
