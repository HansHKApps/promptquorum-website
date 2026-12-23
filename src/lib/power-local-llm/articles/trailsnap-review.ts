// TrailSnap Review: self-hosted AI photo album (Chinese name 行影集) with local AI runtime and OpenAI-compatible model connections
// Slug: trailsnap-review
// Facts read 2026-12-23 from trailsnap.cn (home, download, docs: install, desktop AI, AI settings, data-safety, mobile app), the GitHub repo and API
// (LC044/TrailSnap: AGPL-3.0, v0.22.5 released 2026-12-20, last commit 2026-12-23, README zh + en) and the release asset list. Not hands-on tested, no network capture.
// Stale-project warning is OFF (repo updated 2026-12-23). No privacy policy, terms, imprint or company name found on the site -> no HQ flag.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/trailsnap-review-hero-en.webp",
    "title": "TrailSnap Review: Self-Hosted AI Photo Album with Local Models",
    "seoTitle": "TrailSnap Review: Self-Hosted AI Photo Album, Local AI",
    "intro": "TrailSnap (Chinese name 行影集) is an open-source photo album that indexes your own photo folders and sorts them by people, scenes, places and trips. Its AI features can run on local models or on a model service you connect. This review covers installation, the AI options, what leaves your machine and what to compare.",
    "metaDescription": "TrailSnap is an AGPL-3.0 photo album for desktop, Docker and NAS: face and scene search, OCR and a trip map, with local AI models or your own model server.",
    "twitterDescription": "TrailSnap review: self-hosted AI photo album with local models, desktop installers and Docker. Sources checked, not hands-on tested.",
    "audience": "Self-hosters, NAS owners and photographers who want to search and sort their own photo library with local AI and can use an installer or Docker.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "trailsnap review",
    "targetKeywords": [
      "trailsnap review",
      "trailsnap photo album",
      "self hosted ai photo album",
      "local ai photo search",
      "open source google photos alternative"
    ],
    "current_models_mentioned": [
      "MiniCPM-V",
      "Qwen3.5"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**TrailSnap is a self-hosted AI photo album that sorts, searches and maps the photos on your own computer or NAS.** It installs from a desktop installer or with Docker, and its AI can run on local models. This review is based on the website, documentation and repository, not on hands-on testing.",
    "quickAnswerTop": {
      "en": {
        "question": "Does TrailSnap keep photos on my own machine?",
        "answer": "Yes, according to the project: photos stay in your folders, are not copied or modified, and installing TrailSnap does not send them to the maintainers.",
        "bullets": [
          "AGPL-3.0 and free; no paid plan was listed.",
          "Desktop installers for Windows, macOS (Apple Silicon) and Linux, plus Docker and fnOS NAS packages.",
          "If you connect a cloud model service, the photos or text it needs go to that provider."
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "Quick Answer",
        "anchor": "quick-answer"
      },
      {
        "label": "Get TrailSnap",
        "anchor": "get-it"
      },
      {
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "What It Does",
        "anchor": "what-is-trailsnap"
      },
      {
        "label": "Local AI Options",
        "anchor": "local-ai-tools"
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
            "text": "TrailSnap is an open-source album that indexes the photos in your own folders and organizes them by people, scenes, places and trips."
          },
          {
            "type": "plain-terms",
            "text": "You install it, point it at a photo folder and search or browse; the recognition work runs on the machine that hosts it."
          }
        ],
        "items": [
          "Features include face and scene recognition, text search, OCR, a footprint map, ticket collection and AI-written travel diaries.",
          "The desktop installer bundles an AI runtime; models download when needed, and Windows can use CPU, NVIDIA CUDA or Intel OpenVINO.",
          "Language models connect through any OpenAI-compatible endpoint, with Ollama as the documented example, and a built-in connection is preconfigured.",
          "An MCP service and a command-line tool let clients such as Claude Code and OpenClaw work on the album.",
          "The project is Chinese-first: the README and site come in Chinese and English, and some features, such as 5A scenic-area tracking, are built around China."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get TrailSnap",
        "content": [
          "**Download the installer for Windows, macOS or Linux from the TrailSnap website or GitHub Releases, or deploy the Docker image on a NAS or server.** The desktop app needs no terminal."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Website",
            "Link": "[trailsnap.cn](https://trailsnap.cn/en/)"
          },
          {
            "Item": "Windows 10/11 (x64)",
            "Link": "[Installer and portable ZIP](https://github.com/LC044/TrailSnap/releases)"
          },
          {
            "Item": "macOS (Apple Silicon)",
            "Link": "[DMG installer](https://github.com/LC044/TrailSnap/releases)"
          },
          {
            "Item": "Linux (x64)",
            "Link": "[DEB and AppImage](https://github.com/LC044/TrailSnap/releases)"
          },
          {
            "Item": "Docker and NAS",
            "Link": "[Install guide](https://trailsnap.cn/en/docs/guide/install)"
          },
          {
            "Item": "Android",
            "Link": "[APK on GitHub Releases](https://github.com/LC044/TrailSnap/releases)"
          },
          {
            "Item": "Source code",
            "Link": "[TrailSnap on GitHub](https://github.com/LC044/TrailSnap)"
          },
          {
            "Item": "Data and privacy",
            "Link": "[Data, privacy and backup](https://trailsnap.cn/en/docs/guide/data-safety)"
          }
        ],
        "note": "The Android file on the releases page is named mobile-android-universal-debug.apk; the download page calls it a client that needs a TrailSnap server. The site lists no iOS app and suggests adding the web address to the Safari home screen."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "SnapOtter"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "SnapOtter": "0.22.5"
          },
          {
            "Attribute": "Last updated",
            "SnapOtter": "23 December 2026"
          },
          {
            "Attribute": "License",
            "SnapOtter": "AGPL-3.0"
          },
          {
            "Attribute": "Platform",
            "SnapOtter": "Windows, macOS (Apple Silicon), Linux; Docker and fnOS NAS; Android client"
          },
          {
            "Attribute": "Hardware",
            "SnapOtter": "Docs give no RAM or disk figures"
          },
          {
            "Attribute": "GPU",
            "SnapOtter": "Optional NVIDIA CUDA or Intel OpenVINO on Windows"
          },
          {
            "Attribute": "Price",
            "SnapOtter": "Free"
          },
          {
            "Attribute": "Company",
            "SnapOtter": "No company named on the site"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-trailsnap",
        "title": "What TrailSnap Does",
        "content": [
          "**TrailSnap turns a folder of photos into a searchable album with a timeline, a map and trip records.** It reads your existing folders without copying or changing the originals, according to the website.",
          "It recognizes people, groups photos by scene and reads text in pictures, so you can search by person, place, time or words in the image. A footprint map shows where photos were taken and includes a tracker for China's 5A-rated scenic areas.",
          "Further tools collect train, flight, movie and concert tickets from photos, show \"on this day\" memories and let an AI model write a travel diary from a date range. An MCP service and a command-line tool let AI clients such as Claude Code and OpenClaw work on the album; the website says changes need your confirmation."
        ]
      },
      "details": {
        "id": "local-ai-tools",
        "title": "Local AI Options and Model Connections",
        "content": [
          "**The desktop installer includes an AI runtime for faces, OCR, tickets, classification, semantic search and a local language model; models download when you first need them.** The first model preparation needs an internet connection, and the docs name no models and give no RAM, VRAM or disk figures.",
          "Under Settings > LLMs and captions you can add an OpenAI-compatible connection with a base URL and API key. The docs show Ollama (`http://127.0.0.1:11434/v1`, model `qwen3.5:4b`) and mention vLLM as examples, and a built-in connection with the MiniCPM-V-4_6-Q4_K_M model is preconfigured.",
          "The CPU, CUDA and OpenVINO choice applies to the recognition models only, not to local language model inference, per the desktop AI page."
        ],
        "columns": [
          "Feature",
          "What the docs say it uses"
        ],
        "rows": [
          {
            "Feature": "Faces, OCR, classification, search",
            "What the docs say it uses": "The bundled AI runtime (CPU, CUDA or OpenVINO)"
          },
          {
            "Feature": "Photo analysis and tags",
            "What the docs say it uses": "A multimodal model connection (\"Smart analysis\")"
          },
          {
            "Feature": "AI chat and travel diaries",
            "What the docs say it uses": "A chat model connection"
          },
          {
            "Feature": "\"On this day\" captions",
            "What the docs say it uses": "A model connection; scheduling needs an administrator"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Limits",
        "content": [
          "**According to the project, photos, database and accounts stay on the server or computer you run, and installing TrailSnap does not send photos to the maintainers.** PromptQuorum did not inspect the traffic."
        ],
        "items": [
          "With local models the docs say inference data stays on your devices; with a third-party provider what is sent depends on the feature and the provider. The docs advise reading that provider's privacy policy and recommend a locally deployed model.",
          "On the pages read, no telemetry statement, privacy policy, terms page or company name was found.",
          "The GPU runtime packages download from a mirror that TrailSnap picks automatically; the docs say it verifies the release signature, and they do not name the source of the AI models.",
          "The README says over 90 percent of the code was written with AI coding tools.",
          "The Chinese and English READMEs differ on the travel journal: the Chinese one marks it as done, the English one as planned."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "TrailSnap vs. Alternatives",
        "content": [
          "These self-hosted photo libraries cover similar ground."
        ],
        "columns": [
          "Tool",
          "Pick it when",
          "Price"
        ],
        "rows": [
          {
            "Tool": "TrailSnap",
            "Pick it when": "You want trip records, a footprint map and AI diaries, plus a desktop installer",
            "Price": "Free"
          },
          {
            "Tool": "[Immich](/power-local-llm/immich-review)",
            "Pick it when": "You want iPhone and Android apps for photo backup",
            "Price": "Free"
          },
          {
            "Tool": "[PhotoPrism](/power-local-llm/photoprism-review)",
            "Pick it when": "You want built-in local labels and face recognition on a server",
            "Price": "Free; paid memberships"
          },
          {
            "Tool": "[LibrePhotos](/power-local-llm/librephotos-review)",
            "Pick it when": "You want captions, semantic search and place names under an MIT license",
            "Price": "Free"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is TrailSnap free?",
            "a": "The website and README describe it as free and open source under AGPL-3.0; no paid plan was listed."
          },
          {
            "q": "Does it need an internet connection?",
            "a": "The first model downloads do. The docs say local models keep inference data on your devices, but they do not say whether every feature works fully offline."
          },
          {
            "q": "Is there an iPhone app?",
            "a": "No. The site says there is no iOS app yet; the Android app is a client that needs a TrailSnap server."
          },
          {
            "q": "Can AI assistants control it?",
            "a": "Yes, through an MCP service and a command-line tool; the website says changes to the album need your confirmation."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "TrailSnap suits people who want a self-hosted photo album with AI search, a trip map and ticket records, and who prefer an installer or a NAS package to a server stack.",
          "The reservations: no privacy policy or company details were found, the models and hardware needs are not documented, the project is Chinese-first, the Android file is a client-only build named debug, and there is no iOS app."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[GitHub](https://github.com/LC044/TrailSnap) — README, license, releases and assets.",
          "[TrailSnap website](https://trailsnap.cn/en/) — features, platforms and downloads.",
          "[Install guide](https://trailsnap.cn/en/docs/guide/install) — installers, Docker and NAS packages.",
          "[Desktop AI](https://trailsnap.cn/en/docs/guide/desktop-ai-extension) — runtime and CPU, CUDA and OpenVINO modes.",
          "[AI settings](https://trailsnap.cn/en/docs/guide/settings/aisetting) — model connections and the Ollama example.",
          "[Data, privacy and backup](https://trailsnap.cn/en/docs/guide/data-safety) — what stays local.",
          "[Mobile app](https://trailsnap.cn/en/docs/guide/mobile-app) and [download page](https://trailsnap.cn/en/download) — Android and iOS notes."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Immich Review](/power-local-llm/immich-review) — a self-hosted photo backup with mobile apps.",
          "[PhotoPrism Review](/power-local-llm/photoprism-review) — a photo library with local AI labels.",
          "[Local AI App Directory](/directory) — more local AI tools."
        ]
      }
    }
  },
  de: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/trailsnap-review-hero-de.webp",
    "title": "TrailSnap Test: Selbst gehostetes KI-Fotoalbum mit lokalen Modellen",
    "seoTitle": "TrailSnap Test: Selbst gehostetes KI-Fotoalbum, lokale KI",
    "intro": "TrailSnap (chinesischer Name 行影集) ist ein Open-Source-Fotoalbum, das Ihre eigenen Fotoordner indiziert und nach Personen, Motiven, Orten und Reisen sortiert. Die KI-Funktionen laufen mit lokalen Modellen oder mit einem Modelldienst, den Sie anbinden. Dieser Test zeigt Installation, KI-Optionen, was Ihren Rechner verlässt und was sich zum Vergleichen lohnt.",
    "metaDescription": "TrailSnap ist ein Fotoalbum unter AGPL-3.0 für Desktop, Docker und NAS: Gesichts- und Motivsuche, OCR und Reisekarte mit lokalen KI-Modellen oder eigenem Modellserver.",
    "twitterDescription": "TrailSnap im Test: selbst gehostetes KI-Fotoalbum mit lokalen Modellen, Desktop-Installern und Docker. Quellen geprüft, nicht selbst getestet.",
    "audience": "Selbsthoster, NAS-Besitzer und Fotografen, die ihre eigene Fotosammlung mit lokaler KI durchsuchen und sortieren wollen und einen Installer oder Docker nutzen können.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "trailsnap review",
    "targetKeywords": [
      "trailsnap test",
      "trailsnap fotoalbum",
      "selbst gehostetes ki fotoalbum",
      "lokale ki fotosuche",
      "open source google fotos alternative"
    ],
    "current_models_mentioned": [
      "MiniCPM-V",
      "Qwen3.5"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**TrailSnap ist ein selbst gehostetes KI-Fotoalbum, das die Fotos auf Ihrem eigenen Rechner oder NAS sortiert, durchsuchbar macht und auf einer Karte zeigt.** Es wird per Desktop-Installer oder mit Docker eingerichtet, und die KI kann mit lokalen Modellen laufen. Dieser Test stützt sich auf Website, Dokumentation und Repository, nicht auf eigene Praxistests.",
    "quickAnswerTop": {
      "de": {
        "question": "Bleiben Fotos bei TrailSnap auf meinem eigenen Rechner?",
        "answer": "Ja, laut Projekt: Die Fotos bleiben in Ihren Ordnern, werden nicht kopiert oder verändert, und die Installation von TrailSnap schickt sie nicht an die Entwickler.",
        "bullets": [
          "AGPL-3.0 und kostenlos; ein Bezahltarif wurde nicht aufgeführt.",
          "Desktop-Installer für Windows, macOS (Apple Silicon) und Linux sowie Docker- und fnOS-NAS-Pakete.",
          "Binden Sie einen Cloud-Modelldienst an, gehen die benötigten Fotos oder Texte an diesen Anbieter."
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "Kurzantwort",
        "anchor": "quick-answer"
      },
      {
        "label": "TrailSnap holen",
        "anchor": "get-it"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Funktionen",
        "anchor": "what-is-trailsnap"
      },
      {
        "label": "Lokale KI-Optionen",
        "anchor": "local-ai-tools"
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
        "label": "Weiterlesen",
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
            "text": "TrailSnap ist ein Open-Source-Album, das die Fotos in Ihren eigenen Ordnern indiziert und nach Personen, Motiven, Orten und Reisen ordnet."
          },
          {
            "type": "plain-terms",
            "text": "Sie installieren es, zeigen auf einen Fotoordner und suchen oder blättern; die Erkennung läuft auf dem Rechner, der es hostet."
          }
        ],
        "items": [
          "Zu den Funktionen zählen Gesichts- und Motiverkennung, Textsuche, OCR, eine Fußspuren-Karte, Ticketsammlung und KI-geschriebene Reisetagebücher.",
          "Der Desktop-Installer bringt eine KI-Laufzeit mit; Modelle werden bei Bedarf geladen, unter Windows sind CPU, NVIDIA CUDA oder Intel OpenVINO möglich.",
          "Sprachmodelle werden über jeden OpenAI-kompatiblen Endpunkt angebunden, als Beispiel dokumentiert ist Ollama; eine integrierte Verbindung ist vorkonfiguriert.",
          "Ein MCP-Dienst und ein Kommandozeilenwerkzeug lassen Clients wie Claude Code und OpenClaw mit dem Album arbeiten.",
          "Das Projekt ist chinesischsprachig geprägt: README und Website gibt es auf Chinesisch und Englisch, und manche Funktionen, etwa die Erfassung von 5A-Landschaftsgebieten, sind auf China zugeschnitten."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "TrailSnap holen",
        "content": [
          "**Laden Sie den Installer für Windows, macOS oder Linux von der TrailSnap-Website oder von GitHub Releases herunter oder betreiben Sie das Docker-Image auf einem NAS oder Server.** Die Desktop-App braucht kein Terminal."
        ],
        "columns": [
          "Angebot",
          "Link"
        ],
        "rows": [
          {
            "Angebot": "Website",
            "Link": "[trailsnap.cn](https://trailsnap.cn/en/)"
          },
          {
            "Angebot": "Windows 10/11 (x64)",
            "Link": "[Installer und portable ZIP](https://github.com/LC044/TrailSnap/releases)"
          },
          {
            "Angebot": "macOS (Apple Silicon)",
            "Link": "[DMG-Installer](https://github.com/LC044/TrailSnap/releases)"
          },
          {
            "Angebot": "Linux (x64)",
            "Link": "[DEB und AppImage](https://github.com/LC044/TrailSnap/releases)"
          },
          {
            "Angebot": "Docker und NAS",
            "Link": "[Installationsanleitung](https://trailsnap.cn/en/docs/guide/install)"
          },
          {
            "Angebot": "Android",
            "Link": "[APK auf GitHub Releases](https://github.com/LC044/TrailSnap/releases)"
          },
          {
            "Angebot": "Quellcode",
            "Link": "[TrailSnap auf GitHub](https://github.com/LC044/TrailSnap)"
          },
          {
            "Angebot": "Daten und Datenschutz",
            "Link": "[Daten, Datenschutz und Backup](https://trailsnap.cn/en/docs/guide/data-safety)"
          }
        ],
        "note": "Die Android-Datei auf der Releases-Seite heißt mobile-android-universal-debug.apk; die Download-Seite nennt sie einen Client, der einen TrailSnap-Server braucht. Die Website listet keine iOS-App und empfiehlt, die Webadresse zum Safari-Home-Bildschirm hinzuzufügen."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "SnapOtter"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "SnapOtter": "0.22.5"
          },
          {
            "Merkmal": "Letztes Update",
            "SnapOtter": "23. Dezember 2026"
          },
          {
            "Merkmal": "Lizenz",
            "SnapOtter": "AGPL-3.0"
          },
          {
            "Merkmal": "Plattform",
            "SnapOtter": "Windows, macOS (Apple Silicon), Linux; Docker und fnOS-NAS; Android-Client"
          },
          {
            "Merkmal": "Hardware",
            "SnapOtter": "Dokumentation nennt keine RAM- oder Speicherwerte"
          },
          {
            "Merkmal": "GPU",
            "SnapOtter": "Optional NVIDIA CUDA oder Intel OpenVINO unter Windows"
          },
          {
            "Merkmal": "Preis",
            "SnapOtter": "Kostenlos"
          },
          {
            "Merkmal": "Firma",
            "SnapOtter": "Auf der Website ist keine Firma genannt"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-trailsnap",
        "title": "Was TrailSnap kann",
        "content": [
          "**TrailSnap macht aus einem Fotoordner ein durchsuchbares Album mit Zeitleiste, Karte und Reiseaufzeichnungen.** Laut Website liest es Ihre vorhandenen Ordner, ohne die Originale zu kopieren oder zu ändern.",
          "Es erkennt Personen, gruppiert Fotos nach Motiv und liest Text in Bildern, sodass Sie nach Person, Ort, Zeit oder Wörtern im Bild suchen können. Eine Fußspuren-Karte zeigt, wo Fotos entstanden sind, und enthält einen Tracker für Chinas 5A-Landschaftsgebiete.",
          "Weitere Werkzeuge sammeln Zug-, Flug-, Kino- und Konzerttickets aus Fotos, zeigen Erinnerungen „an diesem Tag“ und lassen ein KI-Modell ein Reisetagebuch aus einem Zeitraum schreiben. Ein MCP-Dienst und ein Kommandozeilenwerkzeug lassen KI-Clients wie Claude Code und OpenClaw mit dem Album arbeiten; laut Website brauchen Änderungen Ihre Bestätigung."
        ]
      },
      "details": {
        "id": "local-ai-tools",
        "title": "Lokale KI-Optionen und Modellanbindung",
        "content": [
          "**Der Desktop-Installer enthält eine KI-Laufzeit für Gesichter, OCR, Tickets, Klassifizierung, semantische Suche und ein lokales Sprachmodell; Modelle werden geladen, wenn Sie sie zum ersten Mal brauchen.** Für die erste Modellvorbereitung ist eine Internetverbindung nötig, und die Doku nennt keine Modelle und keine Werte für RAM, VRAM oder Speicher.",
          "Unter Einstellungen > LLMs und Texte können Sie eine OpenAI-kompatible Verbindung mit Basis-URL und API-Schlüssel hinzufügen. Die Doku zeigt Ollama (`http://127.0.0.1:11434/v1`, Modell `qwen3.5:4b`) und erwähnt vLLM als Beispiele; eine integrierte Verbindung mit dem Modell MiniCPM-V-4_6-Q4_K_M ist vorkonfiguriert.",
          "Die Wahl zwischen CPU, CUDA und OpenVINO gilt laut Seite zur Desktop-KI nur für die Erkennungsmodelle, nicht für die Inferenz des lokalen Sprachmodells."
        ],
        "columns": [
          "Funktion",
          "Das nennt die Doku"
        ],
        "rows": [
          {
            "Funktion": "Gesichter, OCR, Klassifizierung, Suche",
            "Das nennt die Doku": "Die mitgelieferte KI-Laufzeit (CPU, CUDA oder OpenVINO)"
          },
          {
            "Funktion": "Fotoanalyse und Tags",
            "Das nennt die Doku": "Eine multimodale Modellverbindung („Smart analysis“)"
          },
          {
            "Funktion": "KI-Chat und Reisetagebücher",
            "Das nennt die Doku": "Eine Chat-Modellverbindung"
          },
          {
            "Funktion": "Bildunterschriften „an diesem Tag“",
            "Das nennt die Doku": "Eine Modellverbindung; Zeitplanung braucht einen Administrator"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und Grenzen",
        "content": [
          "**Laut Projekt bleiben Fotos, Datenbank und Konten auf dem Server oder Rechner, den Sie betreiben, und die Installation von TrailSnap schickt keine Fotos an die Entwickler.** PromptQuorum hat den Datenverkehr nicht geprüft."
        ],
        "items": [
          "Bei lokalen Modellen bleiben die Inferenzdaten laut Doku auf Ihren Geräten; bei einem Drittanbieter hängt das Gesendete von Funktion und Anbieter ab. Die Doku rät, zuerst dessen Datenschutzerklärung zu lesen, und empfiehlt ein lokal betriebenes Modell.",
          "Auf den gelesenen Seiten fand sich weder eine Aussage zu Telemetrie noch eine Datenschutzerklärung, Nutzungsbedingungen oder ein Firmenname.",
          "Die GPU-Laufzeitpakete werden von einem Spiegelserver geladen, den TrailSnap automatisch wählt; laut Doku prüft es die Signatur des Releases, die Quelle der KI-Modelle nennt die Doku nicht.",
          "Laut README wurde über 90 Prozent des Codes mit KI-Programmierwerkzeugen geschrieben.",
          "Das chinesische und das englische README widersprechen sich beim Reisetagebuch: Das chinesische führt es als fertig, das englische als geplant."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "TrailSnap im Vergleich zu Alternativen",
        "content": [
          "Diese selbst gehosteten Fotobibliotheken decken ähnliches ab."
        ],
        "columns": [
          "Werkzeug",
          "Sinnvoll, wenn",
          "Preis"
        ],
        "rows": [
          {
            "Werkzeug": "TrailSnap",
            "Sinnvoll, wenn": "Sie wollen Reiseaufzeichnungen, eine Fußspuren-Karte und KI-Tagebücher, dazu einen Desktop-Installer",
            "Preis": "Kostenlos"
          },
          {
            "Werkzeug": "[Immich](/de/power-local-llm/immich-review)",
            "Sinnvoll, wenn": "Sie wollen iPhone- und Android-Apps für die Foto-Sicherung",
            "Preis": "Kostenlos"
          },
          {
            "Werkzeug": "[PhotoPrism](/de/power-local-llm/photoprism-review)",
            "Sinnvoll, wenn": "Sie wollen integrierte lokale Labels und Gesichtserkennung auf einem Server",
            "Preis": "Kostenlos; bezahlte Mitgliedschaften"
          },
          {
            "Werkzeug": "[LibrePhotos](/de/power-local-llm/librephotos-review)",
            "Sinnvoll, wenn": "Sie wollen Bildunterschriften, semantische Suche und Ortsnamen unter MIT-Lizenz",
            "Preis": "Kostenlos"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist TrailSnap kostenlos?",
            "a": "Website und README beschreiben es als kostenlos und quelloffen unter AGPL-3.0; ein Bezahltarif wurde nicht aufgeführt."
          },
          {
            "q": "Braucht es eine Internetverbindung?",
            "a": "Die ersten Modell-Downloads schon. Laut Doku bleiben die Inferenzdaten bei lokalen Modellen auf Ihren Geräten, ob aber jede Funktion völlig offline läuft, sagt sie nicht."
          },
          {
            "q": "Gibt es eine iPhone-App?",
            "a": "Nein. Laut Website gibt es noch keine iOS-App; die Android-App ist ein Client, der einen TrailSnap-Server braucht."
          },
          {
            "q": "Können KI-Assistenten es steuern?",
            "a": "Ja, über einen MCP-Dienst und ein Kommandozeilenwerkzeug; laut Website brauchen Änderungen am Album Ihre Bestätigung."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "TrailSnap passt zu Menschen, die ein selbst gehostetes Fotoalbum mit KI-Suche, Reisekarte und Ticketsammlung wollen und einen Installer oder ein NAS-Paket einem Server-Stack vorziehen.",
          "Die Vorbehalte: Es fanden sich keine Datenschutzerklärung und keine Firmenangaben, die Modelle und Hardwareanforderungen sind nicht dokumentiert, das Projekt ist chinesischsprachig geprägt, die Android-Datei ist ein reiner Client mit „debug“ im Namen, und eine iOS-App fehlt."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[GitHub](https://github.com/LC044/TrailSnap) — README, Lizenz, Releases und Dateien.",
          "[TrailSnap-Website](https://trailsnap.cn/en/) — Funktionen, Plattformen und Downloads.",
          "[Installationsanleitung](https://trailsnap.cn/en/docs/guide/install) — Installer, Docker und NAS-Pakete.",
          "[Desktop-KI](https://trailsnap.cn/en/docs/guide/desktop-ai-extension) — Laufzeit sowie CPU-, CUDA- und OpenVINO-Modus.",
          "[KI-Einstellungen](https://trailsnap.cn/en/docs/guide/settings/aisetting) — Modellverbindungen und das Ollama-Beispiel.",
          "[Daten, Datenschutz und Backup](https://trailsnap.cn/en/docs/guide/data-safety) — was lokal bleibt.",
          "[Mobile App](https://trailsnap.cn/en/docs/guide/mobile-app) und [Download-Seite](https://trailsnap.cn/en/download) — Hinweise zu Android und iOS."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Immich Test](/de/power-local-llm/immich-review) — eine selbst gehostete Foto-Sicherung mit Mobil-Apps.",
          "[PhotoPrism Test](/de/power-local-llm/photoprism-review) — eine Fotobibliothek mit lokalen KI-Labels.",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — weitere lokale KI-Werkzeuge."
        ]
      }
    }
  },
  es: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/trailsnap-review-hero-es.webp",
    "title": "Reseña de TrailSnap: álbum de fotos con IA autoalojado y modelos locales",
    "seoTitle": "TrailSnap: álbum de fotos autoalojado con IA local",
    "intro": "TrailSnap (nombre chino 行影集) es un álbum de fotos de código abierto que indexa tus propias carpetas y las ordena por personas, escenas, lugares y viajes. Sus funciones de IA pueden usar modelos locales o un servicio de modelos que conectes. Esta reseña cubre la instalación, las opciones de IA, qué sale de tu equipo y con qué compararlo.",
    "metaDescription": "TrailSnap es un álbum de fotos AGPL-3.0 para escritorio, Docker y NAS: búsqueda por caras y escenas, OCR y mapa de viajes, con modelos de IA locales o tu propio servidor.",
    "twitterDescription": "Reseña de TrailSnap: álbum de fotos autoalojado con IA local, instaladores de escritorio y Docker. Fuentes revisadas, sin prueba práctica.",
    "audience": "Personas que alojan sus propios servicios, dueños de NAS y fotógrafos que quieren buscar y ordenar su fototeca con IA local y pueden usar un instalador o Docker.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "trailsnap review",
    "targetKeywords": [
      "reseña trailsnap",
      "trailsnap álbum de fotos",
      "álbum de fotos con ia autoalojado",
      "búsqueda de fotos con ia local",
      "alternativa open source a google fotos"
    ],
    "current_models_mentioned": [
      "MiniCPM-V",
      "Qwen3.5"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**TrailSnap es un álbum de fotos con IA autoalojado que ordena, busca y sitúa en un mapa las fotos de tu propio equipo o NAS.** Se instala con un instalador de escritorio o con Docker, y su IA puede usar modelos locales. Esta reseña se basa en el sitio web, la documentación y el repositorio, no en pruebas prácticas.",
    "quickAnswerTop": {
      "es": {
        "question": "¿TrailSnap mantiene las fotos en mi propio equipo?",
        "answer": "Sí, según el proyecto: las fotos siguen en tus carpetas, no se copian ni se modifican, y instalar TrailSnap no las envía a los responsables.",
        "bullets": [
          "AGPL-3.0 y gratis; no se indicó ningún plan de pago.",
          "Instaladores de escritorio para Windows, macOS (Apple Silicon) y Linux, y paquetes para Docker y NAS fnOS.",
          "Si conectas un servicio de modelos en la nube, las fotos o el texto que necesita van a ese proveedor."
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "Respuesta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Obtener TrailSnap",
        "anchor": "get-it"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Qué hace",
        "anchor": "what-is-trailsnap"
      },
      {
        "label": "Opciones de IA local",
        "anchor": "local-ai-tools"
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
        "label": "FAQ",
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
            "text": "TrailSnap es un álbum de código abierto que indexa las fotos de tus propias carpetas y las organiza por personas, escenas, lugares y viajes."
          },
          {
            "type": "plain-terms",
            "text": "Lo instalas, lo apuntas a una carpeta de fotos y buscas o navegas; el reconocimiento se ejecuta en el equipo que lo aloja."
          }
        ],
        "items": [
          "Entre sus funciones hay reconocimiento de caras y escenas, búsqueda por texto, OCR, un mapa de huellas, colección de billetes y entradas, y diarios de viaje escritos por IA.",
          "El instalador de escritorio incluye un entorno de IA; los modelos se descargan cuando hacen falta, y en Windows puede usarse CPU, NVIDIA CUDA o Intel OpenVINO.",
          "Los modelos de lenguaje se conectan por cualquier endpoint compatible con OpenAI, con Ollama como ejemplo documentado, y hay una conexión integrada ya configurada.",
          "Un servicio MCP y una herramienta de línea de comandos permiten que clientes como Claude Code y OpenClaw trabajen con el álbum.",
          "El proyecto prioriza el chino: el README y el sitio vienen en chino e inglés, y algunas funciones, como el seguimiento de zonas turísticas 5A, están pensadas para China."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtener TrailSnap",
        "content": [
          "**Descarga el instalador para Windows, macOS o Linux desde el sitio de TrailSnap o desde GitHub Releases, o despliega la imagen de Docker en un NAS o servidor.** La app de escritorio no necesita terminal."
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Sitio web",
            "Enlace": "[trailsnap.cn](https://trailsnap.cn/en/)"
          },
          {
            "Elemento": "Windows 10/11 (x64)",
            "Enlace": "[Instalador y ZIP portable](https://github.com/LC044/TrailSnap/releases)"
          },
          {
            "Elemento": "macOS (Apple Silicon)",
            "Enlace": "[Instalador DMG](https://github.com/LC044/TrailSnap/releases)"
          },
          {
            "Elemento": "Linux (x64)",
            "Enlace": "[DEB y AppImage](https://github.com/LC044/TrailSnap/releases)"
          },
          {
            "Elemento": "Docker y NAS",
            "Enlace": "[Guía de instalación](https://trailsnap.cn/en/docs/guide/install)"
          },
          {
            "Elemento": "Android",
            "Enlace": "[APK en GitHub Releases](https://github.com/LC044/TrailSnap/releases)"
          },
          {
            "Elemento": "Código fuente",
            "Enlace": "[TrailSnap en GitHub](https://github.com/LC044/TrailSnap)"
          },
          {
            "Elemento": "Datos y privacidad",
            "Enlace": "[Datos, privacidad y copias de seguridad](https://trailsnap.cn/en/docs/guide/data-safety)"
          }
        ],
        "note": "El archivo de Android de la página de versiones se llama mobile-android-universal-debug.apk; la página de descargas lo describe como un cliente que necesita un servidor TrailSnap. El sitio no lista ninguna app para iOS y sugiere añadir la dirección web a la pantalla de inicio de Safari."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Atributo",
          "SnapOtter"
        ],
        "rows": [
          {
            "Atributo": "Versión",
            "SnapOtter": "0.22.5"
          },
          {
            "Atributo": "Última actualización",
            "SnapOtter": "23 de diciembre de 2026"
          },
          {
            "Atributo": "Licencia",
            "SnapOtter": "AGPL-3.0"
          },
          {
            "Atributo": "Plataforma",
            "SnapOtter": "Windows, macOS (Apple Silicon), Linux; Docker y NAS fnOS; cliente Android"
          },
          {
            "Atributo": "Hardware",
            "SnapOtter": "La documentación no da cifras de RAM ni de disco"
          },
          {
            "Atributo": "GPU",
            "SnapOtter": "NVIDIA CUDA o Intel OpenVINO opcionales en Windows"
          },
          {
            "Atributo": "Precio",
            "SnapOtter": "Gratis"
          },
          {
            "Atributo": "Empresa",
            "SnapOtter": "El sitio no nombra ninguna empresa"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-trailsnap",
        "title": "Qué hace TrailSnap",
        "content": [
          "**TrailSnap convierte una carpeta de fotos en un álbum con búsqueda, línea de tiempo, mapa y registros de viajes.** Según el sitio web, lee tus carpetas actuales sin copiar ni cambiar los originales.",
          "Reconoce personas, agrupa las fotos por escena y lee el texto de las imágenes, de modo que puedes buscar por persona, lugar, fecha o palabras de la imagen. Un mapa de huellas muestra dónde se tomaron las fotos e incluye un seguimiento de las zonas turísticas 5A de China.",
          "Otras herramientas reúnen billetes de tren, avión, cine y conciertos a partir de las fotos, muestran recuerdos de «un día como hoy» y permiten que un modelo de IA escriba un diario de viaje a partir de un intervalo de fechas. Un servicio MCP y una herramienta de línea de comandos permiten que clientes de IA como Claude Code y OpenClaw trabajen con el álbum; el sitio dice que los cambios requieren tu confirmación."
        ]
      },
      "details": {
        "id": "local-ai-tools",
        "title": "Opciones de IA local y conexiones de modelos",
        "content": [
          "**El instalador de escritorio incluye un entorno de IA para caras, OCR, billetes, clasificación, búsqueda semántica y un modelo de lenguaje local; los modelos se descargan la primera vez que los necesitas.** La preparación inicial de modelos requiere conexión a internet, y la documentación no nombra modelos ni da cifras de RAM, VRAM o disco.",
          "En Ajustes > LLM y textos puedes añadir una conexión compatible con OpenAI con URL base y clave de API. La documentación muestra Ollama (`http://127.0.0.1:11434/v1`, modelo `qwen3.5:4b`) y menciona vLLM como ejemplos, y viene preconfigurada una conexión integrada con el modelo MiniCPM-V-4_6-Q4_K_M.",
          "Según la página de IA de escritorio, la elección entre CPU, CUDA y OpenVINO solo afecta a los modelos de reconocimiento, no a la inferencia del modelo de lenguaje local."
        ],
        "columns": [
          "Función",
          "Qué usa según la documentación"
        ],
        "rows": [
          {
            "Función": "Caras, OCR, clasificación, búsqueda",
            "Qué usa según la documentación": "El entorno de IA incluido (CPU, CUDA u OpenVINO)"
          },
          {
            "Función": "Análisis de fotos y etiquetas",
            "Qué usa según la documentación": "Una conexión a un modelo multimodal («Smart analysis»)"
          },
          {
            "Función": "Chat con IA y diarios de viaje",
            "Qué usa según la documentación": "Una conexión a un modelo de chat"
          },
          {
            "Función": "Pies de foto de «un día como hoy»",
            "Qué usa según la documentación": "Una conexión a un modelo; programarlos requiere un administrador"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y límites",
        "content": [
          "**Según el proyecto, las fotos, la base de datos y las cuentas permanecen en el servidor o equipo que tú ejecutas, e instalar TrailSnap no envía fotos a los responsables.** PromptQuorum no inspeccionó el tráfico."
        ],
        "items": [
          "Con modelos locales, la documentación dice que los datos de inferencia se quedan en tus dispositivos; con un proveedor externo, lo que se envía depende de la función y del proveedor. Aconseja leer antes su política de privacidad y recomienda un modelo desplegado en local.",
          "En las páginas leídas no se encontró ninguna declaración sobre telemetría, ni política de privacidad, ni condiciones de uso, ni nombre de empresa.",
          "Los paquetes del entorno de GPU se descargan desde un espejo que TrailSnap elige automáticamente; según la documentación, verifica la firma de la versión, y no nombra el origen de los modelos de IA.",
          "El README dice que más del 90 % del código se escribió con herramientas de programación con IA.",
          "Los README en chino y en inglés difieren sobre el diario de viaje: el chino lo marca como terminado y el inglés como planificado."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "TrailSnap frente a alternativas",
        "content": [
          "Estas fototecas autoalojadas cubren terreno parecido."
        ],
        "columns": [
          "Herramienta",
          "Elígela si",
          "Precio"
        ],
        "rows": [
          {
            "Herramienta": "TrailSnap",
            "Elígela si": "Quieres registros de viajes, un mapa de huellas y diarios con IA, además de un instalador de escritorio",
            "Precio": "Gratis"
          },
          {
            "Herramienta": "[Immich](/es/power-local-llm/immich-review)",
            "Elígela si": "Quieres apps para iPhone y Android que hagan copia de seguridad de las fotos",
            "Precio": "Gratis"
          },
          {
            "Herramienta": "[PhotoPrism](/es/power-local-llm/photoprism-review)",
            "Elígela si": "Quieres etiquetas locales y reconocimiento facial integrados en un servidor",
            "Precio": "Gratis; membresías de pago"
          },
          {
            "Herramienta": "[LibrePhotos](/es/power-local-llm/librephotos-review)",
            "Elígela si": "Quieres descripciones, búsqueda semántica y nombres de lugares con licencia MIT",
            "Precio": "Gratis"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿TrailSnap es gratis?",
            "a": "El sitio web y el README lo describen como gratuito y de código abierto bajo AGPL-3.0; no se indicó ningún plan de pago."
          },
          {
            "q": "¿Necesita conexión a internet?",
            "a": "Las primeras descargas de modelos sí. La documentación dice que los modelos locales mantienen los datos de inferencia en tus dispositivos, pero no aclara si todas las funciones van totalmente sin conexión."
          },
          {
            "q": "¿Hay una app para iPhone?",
            "a": "No. El sitio dice que aún no hay app para iOS; la app de Android es un cliente que necesita un servidor TrailSnap."
          },
          {
            "q": "¿Pueden los asistentes de IA controlarlo?",
            "a": "Sí, mediante un servicio MCP y una herramienta de línea de comandos; el sitio dice que los cambios en el álbum requieren tu confirmación."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "TrailSnap encaja con quien quiere un álbum de fotos autoalojado con búsqueda por IA, mapa de viajes y registro de billetes, y prefiere un instalador o un paquete para NAS a montar un servidor.",
          "Las reservas: no se encontró política de privacidad ni datos de empresa, los modelos y los requisitos de hardware no están documentados, el proyecto prioriza el chino, el archivo de Android es un cliente con «debug» en el nombre y no hay app para iOS."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[GitHub](https://github.com/LC044/TrailSnap) — README, licencia, versiones y archivos.",
          "[Sitio web de TrailSnap](https://trailsnap.cn/en/) — funciones, plataformas y descargas.",
          "[Guía de instalación](https://trailsnap.cn/en/docs/guide/install) — instaladores, Docker y paquetes NAS.",
          "[IA de escritorio](https://trailsnap.cn/en/docs/guide/desktop-ai-extension) — entorno y modos CPU, CUDA y OpenVINO.",
          "[Ajustes de IA](https://trailsnap.cn/en/docs/guide/settings/aisetting) — conexiones de modelos y el ejemplo de Ollama.",
          "[Datos, privacidad y copias de seguridad](https://trailsnap.cn/en/docs/guide/data-safety) — qué se queda en local.",
          "[App móvil](https://trailsnap.cn/en/docs/guide/mobile-app) y [página de descargas](https://trailsnap.cn/en/download) — notas sobre Android e iOS."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de Immich](/es/power-local-llm/immich-review) — una copia de seguridad de fotos autoalojada con apps móviles.",
          "[Reseña de PhotoPrism](/es/power-local-llm/photoprism-review) — una fototeca con etiquetas de IA locales.",
          "[Directorio de apps de IA local](/es/directory) — más herramientas de IA local."
        ]
      }
    }
  },
  fr: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/trailsnap-review-hero-fr.webp",
    "title": "TrailSnap : test de l’album photo IA auto-hébergé avec modèles locaux",
    "seoTitle": "TrailSnap : album photo IA auto-hébergé, IA locale",
    "intro": "TrailSnap (nom chinois 行影集) est un album photo open source qui indexe vos propres dossiers et les classe par personnes, scènes, lieux et voyages. Ses fonctions d’IA peuvent utiliser des modèles locaux ou un service de modèles que vous connectez. Ce test couvre l’installation, les options d’IA, ce qui quitte votre machine et ce qu’il faut comparer.",
    "metaDescription": "TrailSnap est un album photo AGPL-3.0 pour ordinateur, Docker et NAS : recherche par visages et scènes, OCR et carte des voyages, avec des modèles d’IA locaux ou votre serveur.",
    "twitterDescription": "Test de TrailSnap : album photo IA auto-hébergé avec modèles locaux, installateurs de bureau et Docker. Sources vérifiées, sans essai pratique.",
    "audience": "Auto-hébergeurs, propriétaires de NAS et photographes qui veulent chercher et classer leur photothèque avec une IA locale et savent utiliser un installateur ou Docker.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "trailsnap review",
    "targetKeywords": [
      "test trailsnap",
      "trailsnap album photo",
      "album photo ia auto-hébergé",
      "recherche photo ia locale",
      "alternative open source à google photos"
    ],
    "current_models_mentioned": [
      "MiniCPM-V",
      "Qwen3.5"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**TrailSnap est un album photo IA auto-hébergé qui classe, indexe et place sur une carte les photos de votre propre ordinateur ou NAS.** Il s’installe avec un installateur de bureau ou avec Docker, et son IA peut utiliser des modèles locaux. Ce test s’appuie sur le site web, la documentation et le dépôt, pas sur un essai pratique.",
    "quickAnswerTop": {
      "fr": {
        "question": "TrailSnap garde-t-il les photos sur ma propre machine ?",
        "answer": "Oui, selon le projet : les photos restent dans vos dossiers, ne sont ni copiées ni modifiées, et l’installation de TrailSnap ne les envoie pas aux mainteneurs.",
        "bullets": [
          "AGPL-3.0 et gratuit ; aucune offre payante n’est indiquée.",
          "Installateurs de bureau pour Windows, macOS (Apple Silicon) et Linux, ainsi que des paquets Docker et NAS fnOS.",
          "Si vous connectez un service de modèles dans le cloud, les photos ou le texte nécessaires vont chez ce fournisseur."
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "Réponse rapide",
        "anchor": "quick-answer"
      },
      {
        "label": "Obtenir TrailSnap",
        "anchor": "get-it"
      },
      {
        "label": "En bref",
        "anchor": "at-a-glance"
      },
      {
        "label": "Fonctions",
        "anchor": "what-is-trailsnap"
      },
      {
        "label": "Options d’IA locale",
        "anchor": "local-ai-tools"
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
            "text": "TrailSnap est un album open source qui indexe les photos de vos propres dossiers et les organise par personnes, scènes, lieux et voyages."
          },
          {
            "type": "plain-terms",
            "text": "Vous l’installez, le pointez vers un dossier de photos puis cherchez ou parcourez ; la reconnaissance s’exécute sur la machine qui l’héberge."
          }
        ],
        "items": [
          "Parmi ses fonctions : reconnaissance des visages et des scènes, recherche par texte, OCR, carte des empreintes, collecte de billets et récits de voyage rédigés par IA.",
          "L’installateur de bureau embarque un moteur d’IA ; les modèles se téléchargent au besoin, et sous Windows on peut utiliser le CPU, NVIDIA CUDA ou Intel OpenVINO.",
          "Les modèles de langage se connectent via n’importe quel point d’accès compatible OpenAI, avec Ollama comme exemple documenté, et une connexion intégrée est préconfigurée.",
          "Un service MCP et un outil en ligne de commande permettent à des clients comme Claude Code et OpenClaw de travailler sur l’album.",
          "Le projet privilégie le chinois : le README et le site existent en chinois et en anglais, et certaines fonctions, comme le suivi des sites touristiques 5A, sont conçues pour la Chine."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir TrailSnap",
        "content": [
          "**Téléchargez l’installateur pour Windows, macOS ou Linux depuis le site de TrailSnap ou GitHub Releases, ou déployez l’image Docker sur un NAS ou un serveur.** L’application de bureau n’exige pas de terminal."
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Site web",
            "Lien": "[trailsnap.cn](https://trailsnap.cn/en/)"
          },
          {
            "Élément": "Windows 10/11 (x64)",
            "Lien": "[Installateur et ZIP portable](https://github.com/LC044/TrailSnap/releases)"
          },
          {
            "Élément": "macOS (Apple Silicon)",
            "Lien": "[Installateur DMG](https://github.com/LC044/TrailSnap/releases)"
          },
          {
            "Élément": "Linux (x64)",
            "Lien": "[DEB et AppImage](https://github.com/LC044/TrailSnap/releases)"
          },
          {
            "Élément": "Docker et NAS",
            "Lien": "[Guide d’installation](https://trailsnap.cn/en/docs/guide/install)"
          },
          {
            "Élément": "Android",
            "Lien": "[APK sur GitHub Releases](https://github.com/LC044/TrailSnap/releases)"
          },
          {
            "Élément": "Code source",
            "Lien": "[TrailSnap sur GitHub](https://github.com/LC044/TrailSnap)"
          },
          {
            "Élément": "Données et confidentialité",
            "Lien": "[Données, confidentialité et sauvegarde](https://trailsnap.cn/en/docs/guide/data-safety)"
          }
        ],
        "note": "Le fichier Android de la page des versions s’appelle mobile-android-universal-debug.apk ; la page de téléchargement le décrit comme un client qui nécessite un serveur TrailSnap. Le site ne liste aucune application iOS et conseille d’ajouter l’adresse web à l’écran d’accueil de Safari."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En bref",
        "columns": [
          "Critère",
          "SnapOtter"
        ],
        "rows": [
          {
            "Critère": "Version",
            "SnapOtter": "0.22.5"
          },
          {
            "Critère": "Dernière mise à jour",
            "SnapOtter": "23 décembre 2026"
          },
          {
            "Critère": "Licence",
            "SnapOtter": "AGPL-3.0"
          },
          {
            "Critère": "Plateforme",
            "SnapOtter": "Windows, macOS (Apple Silicon), Linux ; Docker et NAS fnOS ; client Android"
          },
          {
            "Critère": "Matériel",
            "SnapOtter": "La documentation ne donne ni RAM ni espace disque"
          },
          {
            "Critère": "GPU",
            "SnapOtter": "NVIDIA CUDA ou Intel OpenVINO en option sous Windows"
          },
          {
            "Critère": "Prix",
            "SnapOtter": "Gratuit"
          },
          {
            "Critère": "Société",
            "SnapOtter": "Aucune société nommée sur le site"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-trailsnap",
        "title": "Ce que fait TrailSnap",
        "content": [
          "**TrailSnap transforme un dossier de photos en un album avec recherche, chronologie, carte et suivi de voyages.** Selon le site web, il lit vos dossiers existants sans copier ni modifier les originaux.",
          "Il reconnaît les personnes, regroupe les photos par scène et lit le texte dans les images : vous cherchez par personne, lieu, date ou mots de l’image. Une carte des empreintes montre où les photos ont été prises et inclut un suivi des sites touristiques 5A de Chine.",
          "D’autres outils rassemblent les billets de train, d’avion, de cinéma et de concert à partir des photos, affichent les souvenirs « ce jour-là » et laissent un modèle d’IA rédiger un récit de voyage pour une période donnée. Un service MCP et un outil en ligne de commande permettent à des clients d’IA comme Claude Code et OpenClaw de travailler sur l’album ; le site précise que les modifications demandent votre confirmation."
        ]
      },
      "details": {
        "id": "local-ai-tools",
        "title": "Options d’IA locale et connexions de modèles",
        "content": [
          "**L’installateur de bureau inclut un moteur d’IA pour les visages, l’OCR, les billets, la classification, la recherche sémantique et un modèle de langage local ; les modèles se téléchargent la première fois que vous en avez besoin.** La préparation initiale des modèles exige une connexion internet, et la documentation ne nomme aucun modèle ni ne donne de chiffres de RAM, de VRAM ou de disque.",
          "Dans Réglages > LLM et légendes, vous pouvez ajouter une connexion compatible OpenAI avec URL de base et clé d’API. La documentation montre Ollama (`http://127.0.0.1:11434/v1`, modèle `qwen3.5:4b`) et mentionne vLLM comme exemples ; une connexion intégrée avec le modèle MiniCPM-V-4_6-Q4_K_M est préconfigurée.",
          "Selon la page sur l’IA de bureau, le choix entre CPU, CUDA et OpenVINO ne concerne que les modèles de reconnaissance, pas l’inférence du modèle de langage local."
        ],
        "columns": [
          "Fonction",
          "Ce que la documentation indique"
        ],
        "rows": [
          {
            "Fonction": "Visages, OCR, classification, recherche",
            "Ce que la documentation indique": "Le moteur d’IA fourni (CPU, CUDA ou OpenVINO)"
          },
          {
            "Fonction": "Analyse des photos et étiquettes",
            "Ce que la documentation indique": "Une connexion à un modèle multimodal (« Smart analysis »)"
          },
          {
            "Fonction": "Chat IA et récits de voyage",
            "Ce que la documentation indique": "Une connexion à un modèle de chat"
          },
          {
            "Fonction": "Légendes « ce jour-là »",
            "Ce que la documentation indique": "Une connexion à un modèle ; la planification exige un administrateur"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et limites",
        "content": [
          "**Selon le projet, les photos, la base de données et les comptes restent sur le serveur ou l’ordinateur que vous exploitez, et l’installation de TrailSnap n’envoie pas de photos aux mainteneurs.** PromptQuorum n’a pas inspecté le trafic."
        ],
        "items": [
          "Avec des modèles locaux, la documentation indique que les données d’inférence restent sur vos appareils ; avec un fournisseur tiers, ce qui est envoyé dépend de la fonction et du fournisseur. Elle conseille de lire d’abord sa politique de confidentialité et recommande un modèle déployé en local.",
          "Sur les pages lues, aucune déclaration sur la télémétrie, ni politique de confidentialité, ni conditions d’utilisation, ni nom de société n’a été trouvé.",
          "Les paquets du moteur GPU se téléchargent depuis un miroir que TrailSnap choisit automatiquement ; selon la documentation, il vérifie la signature de la version, et elle ne nomme pas l’origine des modèles d’IA.",
          "Le README indique que plus de 90 % du code a été écrit avec des outils de programmation par IA.",
          "Les README chinois et anglais divergent sur le journal de voyage : le chinois le marque comme terminé, l’anglais comme prévu."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "TrailSnap face aux alternatives",
        "content": [
          "Ces photothèques auto-hébergées couvrent un terrain voisin."
        ],
        "columns": [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        "rows": [
          {
            "Outil": "TrailSnap",
            "À choisir si": "Vous voulez des suivis de voyage, une carte des empreintes et des récits par IA, avec un installateur de bureau",
            "Prix": "Gratuit"
          },
          {
            "Outil": "[Immich](/fr/power-local-llm/immich-review)",
            "À choisir si": "Vous voulez des applications iPhone et Android pour sauvegarder les photos",
            "Prix": "Gratuit"
          },
          {
            "Outil": "[PhotoPrism](/fr/power-local-llm/photoprism-review)",
            "À choisir si": "Vous voulez des étiquettes locales et la reconnaissance faciale intégrées sur un serveur",
            "Prix": "Gratuit ; abonnements payants"
          },
          {
            "Outil": "[LibrePhotos](/fr/power-local-llm/librephotos-review)",
            "À choisir si": "Vous voulez des légendes, une recherche sémantique et des noms de lieux sous licence MIT",
            "Prix": "Gratuit"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "TrailSnap est-il gratuit ?",
            "a": "Le site web et le README le décrivent comme gratuit et open source sous AGPL-3.0 ; aucune offre payante n’est indiquée."
          },
          {
            "q": "Faut-il une connexion internet ?",
            "a": "Pour les premiers téléchargements de modèles, oui. La documentation dit que les modèles locaux gardent les données d’inférence sur vos appareils, mais pas si toutes les fonctions marchent entièrement hors ligne."
          },
          {
            "q": "Existe-t-il une application iPhone ?",
            "a": "Non. Le site indique qu’il n’y a pas encore d’application iOS ; l’application Android est un client qui nécessite un serveur TrailSnap."
          },
          {
            "q": "Des assistants d’IA peuvent-ils le piloter ?",
            "a": "Oui, via un service MCP et un outil en ligne de commande ; selon le site, les modifications de l’album demandent votre confirmation."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "TrailSnap convient à ceux qui veulent un album photo auto-hébergé avec recherche par IA, carte de voyage et collecte de billets, et qui préfèrent un installateur ou un paquet NAS à une pile serveur.",
          "Les réserves : aucune politique de confidentialité ni information sur la société n’a été trouvée, les modèles et les besoins matériels ne sont pas documentés, le projet privilégie le chinois, le fichier Android est un client dont le nom contient « debug », et il n’y a pas d’application iOS."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[GitHub](https://github.com/LC044/TrailSnap) — README, licence, versions et fichiers.",
          "[Site web de TrailSnap](https://trailsnap.cn/en/) — fonctions, plateformes et téléchargements.",
          "[Guide d’installation](https://trailsnap.cn/en/docs/guide/install) — installateurs, Docker et paquets NAS.",
          "[IA de bureau](https://trailsnap.cn/en/docs/guide/desktop-ai-extension) — moteur et modes CPU, CUDA et OpenVINO.",
          "[Réglages de l’IA](https://trailsnap.cn/en/docs/guide/settings/aisetting) — connexions de modèles et exemple Ollama.",
          "[Données, confidentialité et sauvegarde](https://trailsnap.cn/en/docs/guide/data-safety) — ce qui reste en local.",
          "[Application mobile](https://trailsnap.cn/en/docs/guide/mobile-app) et [page de téléchargement](https://trailsnap.cn/en/download) — notes sur Android et iOS."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lectures associées",
        "items": [
          "[Test d’Immich](/fr/power-local-llm/immich-review) — une sauvegarde de photos auto-hébergée avec applications mobiles.",
          "[Test de PhotoPrism](/fr/power-local-llm/photoprism-review) — une photothèque avec étiquettes d’IA locales.",
          "[Annuaire des applications d’IA locale](/fr/directory) — d’autres outils d’IA locale."
        ]
      }
    }
  },
  ja: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/trailsnap-review-hero-ja.webp",
    "title": "TrailSnapレビュー：ローカルモデル対応のセルフホスト型AIフォトアルバム",
    "seoTitle": "TrailSnapレビュー：ローカルAI対応のセルフホスト型アルバム",
    "intro": "TrailSnap（中国語名「行影集」）は、自分の写真フォルダーを読み込み、人物・シーン・場所・旅行ごとに整理するオープンソースのフォトアルバムです。AI機能はローカルモデルでも、自分でつなぐモデルサービスでも動かせます。このレビューでは、導入方法、AIの選択肢、端末の外に出るデータ、比較先を扱います。",
    "metaDescription": "TrailSnapはデスクトップ・Docker・NAS向けのAGPL-3.0フォトアルバム。顔・シーン検索、OCR、旅行マップを備え、ローカルAIモデルか自前のモデルサーバーで動きます。",
    "twitterDescription": "TrailSnapレビュー：ローカルモデル対応のセルフホスト型AIフォトアルバム。デスクトップ版とDockerで導入。情報源を確認、実機テストは未実施。",
    "audience": "自分の写真ライブラリーをローカルAIで検索・整理したい、インストーラーかDockerを使えるセルフホスターやNAS所有者、写真愛好家向けです。",
    "readTime": "読了5分",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "trailsnap review",
    "targetKeywords": [
      "trailsnap レビュー",
      "trailsnap フォトアルバム",
      "セルフホスト ai フォトアルバム",
      "ローカルai 写真検索",
      "google フォト 代替 オープンソース"
    ],
    "current_models_mentioned": [
      "MiniCPM-V",
      "Qwen3.5"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**TrailSnapは、自分のパソコンやNAS上の写真を整理・検索し、地図に表示するセルフホスト型のAIフォトアルバムです。** デスクトップ用インストーラーかDockerで導入でき、AIはローカルモデルで動かせます。このレビューは公式サイト、ドキュメント、リポジトリに基づくもので、実機テストはしていません。",
    "quickAnswerTop": {
      "ja": {
        "question": "TrailSnapは写真を自分のマシンに置いたままにしますか？",
        "answer": "はい、プロジェクトの説明によれば、写真は元のフォルダーに残り、コピーも変更もされず、TrailSnapを入れても開発者に送信されることはありません。",
        "bullets": [
          "AGPL-3.0で無料。有料プランの記載は見つかりませんでした。",
          "Windows、macOS（Apple Silicon）、Linux用のデスクトップ版インストーラーに加え、DockerとfnOS NAS用パッケージがあります。",
          "クラウドのモデルサービスをつなぐと、必要な写真やテキストはそのサービスに送られます。"
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "すぐ分かる答え",
        "anchor": "quick-answer"
      },
      {
        "label": "TrailSnapの入手方法",
        "anchor": "get-it"
      },
      {
        "label": "概要表",
        "anchor": "at-a-glance"
      },
      {
        "label": "できること",
        "anchor": "what-is-trailsnap"
      },
      {
        "label": "ローカルAIの選択肢",
        "anchor": "local-ai-tools"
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
        "id": "key-takeaways",
        "title": "重要ポイント",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "TrailSnapは、自分のフォルダーにある写真を読み込み、人物・シーン・場所・旅行で整理するオープンソースのアルバムです。"
          },
          {
            "type": "plain-terms",
            "text": "インストールして写真フォルダーを指定し、検索や閲覧をします。認識処理は、動かしているマシン上で行われます。"
          }
        ],
        "items": [
          "顔やシーンの認識、テキスト検索、OCR、足跡マップ、チケット収集、AIによる旅行日記の作成などに対応します。",
          "デスクトップ版インストーラーにAIランタイムが同梱され、モデルは必要になった時点でダウンロードされます。WindowsではCPU、NVIDIA CUDA、Intel OpenVINOを選べます。",
          "言語モデルはOpenAI互換のエンドポイントで接続でき、ドキュメントの例はOllamaです。組み込みの接続もあらかじめ設定されています。",
          "MCPサービスとコマンドラインツールにより、Claude CodeやOpenClawなどのクライアントがアルバムを操作できます。",
          "中国語圏を想定したプロジェクトです。READMEとサイトは中国語と英語で、5A級観光地の記録など、中国向けの機能もあります。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "TrailSnapの入手方法",
        "content": [
          "**Windows・macOS・Linux用インストーラーはTrailSnapの公式サイトかGitHub Releasesから入手でき、NASやサーバーにはDockerイメージを導入できます。** デスクトップ版にターミナルは不要です。"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "リンク": "[trailsnap.cn](https://trailsnap.cn/en/)"
          },
          {
            "項目": "Windows 10/11（x64）",
            "リンク": "[インストーラーとポータブルZIP](https://github.com/LC044/TrailSnap/releases)"
          },
          {
            "項目": "macOS（Apple Silicon）",
            "リンク": "[DMGインストーラー](https://github.com/LC044/TrailSnap/releases)"
          },
          {
            "項目": "Linux（x64）",
            "リンク": "[DEBとAppImage](https://github.com/LC044/TrailSnap/releases)"
          },
          {
            "項目": "DockerとNAS",
            "リンク": "[インストールガイド](https://trailsnap.cn/en/docs/guide/install)"
          },
          {
            "項目": "Android",
            "リンク": "[GitHub ReleasesのAPK](https://github.com/LC044/TrailSnap/releases)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[GitHubのTrailSnap](https://github.com/LC044/TrailSnap)"
          },
          {
            "項目": "データとプライバシー",
            "リンク": "[データ、プライバシー、バックアップ](https://trailsnap.cn/en/docs/guide/data-safety)"
          }
        ],
        "note": "リリースページのAndroid用ファイルはmobile-android-universal-debug.apkという名前で、ダウンロードページではTrailSnapサーバーが必要なクライアントと説明されています。サイトにiOSアプリの記載はなく、Safariでウェブアドレスをホーム画面に追加するよう案内されています。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概要表",
        "columns": [
          "項目",
          "SnapOtter"
        ],
        "rows": [
          {
            "項目": "バージョン",
            "SnapOtter": "0.22.5"
          },
          {
            "項目": "最終更新",
            "SnapOtter": "2026年12月23日"
          },
          {
            "項目": "ライセンス",
            "SnapOtter": "AGPL-3.0"
          },
          {
            "項目": "対応環境",
            "SnapOtter": "Windows、macOS（Apple Silicon）、Linux、Docker、fnOS NAS、Androidクライアント"
          },
          {
            "項目": "必要環境",
            "SnapOtter": "ドキュメントにRAMやディスク容量の記載なし"
          },
          {
            "項目": "GPU",
            "SnapOtter": "WindowsではNVIDIA CUDAまたはIntel OpenVINOを任意で使用"
          },
          {
            "項目": "料金",
            "SnapOtter": "無料"
          },
          {
            "項目": "運営会社",
            "SnapOtter": "サイトに運営会社の記載なし"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-trailsnap",
        "title": "TrailSnapでできること",
        "content": [
          "**TrailSnapは、写真フォルダーをタイムライン・地図・旅行記録付きの検索できるアルバムに変えます。** 公式サイトによれば、既存のフォルダーを読み込むだけで、元の写真のコピーや変更は行いません。",
          "人物を認識し、シーンごとに写真をまとめ、画像内の文字も読み取るので、人物・場所・日時・写っている文字で検索できます。足跡マップには撮影場所が表示され、中国の5A級観光地の記録機能も含まれます。",
          "ほかにも、写真から電車・飛行機・映画・コンサートのチケットを集め、「過去の今日」の思い出を表示し、AIモデルに指定期間の旅行日記を書かせることができます。MCPサービスとコマンドラインツールで、Claude CodeやOpenClawなどのAIクライアントもアルバムを操作でき、公式サイトによれば変更には本人の確認が必要です。"
        ]
      },
      "details": {
        "id": "local-ai-tools",
        "title": "ローカルAIの選択肢とモデル接続",
        "content": [
          "**デスクトップ版インストーラーには、顔・OCR・チケット・分類・セマンティック検索とローカル言語モデル用のAIランタイムが含まれ、モデルは初めて必要になった時点でダウンロードされます。** 最初のモデル準備にはインターネット接続が必要で、ドキュメントにはモデル名もRAM・VRAM・ディスク容量も記載されていません。",
          "設定の「LLMとキャプション」で、ベースURLとAPIキーを入力してOpenAI互換の接続を追加できます。ドキュメントには例としてOllama（`http://127.0.0.1:11434/v1`、モデル`qwen3.5:4b`）とvLLMが挙がっており、MiniCPM-V-4_6-Q4_K_Mモデルの組み込み接続もあらかじめ用意されています。",
          "デスクトップAIのページによれば、CPU・CUDA・OpenVINOの選択は認識モデルにのみ適用され、ローカル言語モデルの推論には適用されません。"
        ],
        "columns": [
          "機能",
          "ドキュメントに記載の利用先"
        ],
        "rows": [
          {
            "機能": "顔・OCR・分類・検索",
            "ドキュメントに記載の利用先": "同梱のAIランタイム（CPU、CUDA、OpenVINO）"
          },
          {
            "機能": "写真の分析とタグ付け",
            "ドキュメントに記載の利用先": "マルチモーダルモデルの接続（「Smart analysis」）"
          },
          {
            "機能": "AIチャットと旅行日記",
            "ドキュメントに記載の利用先": "チャットモデルの接続"
          },
          {
            "機能": "「過去の今日」のキャプション",
            "ドキュメントに記載の利用先": "モデルの接続。スケジュール設定には管理者権限が必要"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシーと制限",
        "content": [
          "**プロジェクトの説明によれば、写真・データベース・アカウントは自分で運用するサーバーやパソコンに保存され、TrailSnapを入れても写真が開発者に送られることはありません。** PromptQuorumは通信内容を検査していません。"
        ],
        "items": [
          "ローカルモデルなら推論データは自分の端末にとどまるとドキュメントにあります。第三者のプロバイダーを使う場合、送信される内容は機能とプロバイダーによります。まずそのプライバシーポリシーを読むこと、ローカルで動かすモデルを推奨することが書かれています。",
          "確認したページには、テレメトリに関する記載もプライバシーポリシーも利用規約も会社名も見つかりませんでした。",
          "GPU用ランタイムパッケージはTrailSnapが自動で選ぶミラーからダウンロードされ、ドキュメントによればリリースの署名を検証します。AIモデルの入手元はドキュメントに記載がありません。",
          "READMEには、コードの9割超をAIコーディングツールで書いたとあります。",
          "旅行日記について、中国語READMEは完成済み、英語READMEは計画中としており、記述が食い違っています。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "TrailSnapと代替候補",
        "content": [
          "同じ分野を扱う、セルフホスト型のフォトライブラリーです。"
        ],
        "columns": [
          "ツール",
          "向いている場合",
          "料金"
        ],
        "rows": [
          {
            "ツール": "TrailSnap",
            "向いている場合": "旅行記録、足跡マップ、AI日記がほしく、デスクトップ用インストーラーも使いたい場合",
            "料金": "無料"
          },
          {
            "ツール": "[Immich](/ja/power-local-llm/immich-review)",
            "向いている場合": "写真バックアップ用のiPhone・Androidアプリがほしい場合",
            "料金": "無料"
          },
          {
            "ツール": "[PhotoPrism](/ja/power-local-llm/photoprism-review)",
            "向いている場合": "サーバー上で、組み込みのローカルラベル付けと顔認識を使いたい場合",
            "料金": "無料、有料メンバーシップあり"
          },
          {
            "ツール": "[LibrePhotos](/ja/power-local-llm/librephotos-review)",
            "向いている場合": "MITライセンスで、キャプション、セマンティック検索、地名表示がほしい場合",
            "料金": "無料"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "TrailSnapは無料ですか？",
            "a": "公式サイトとREADMEでは、AGPL-3.0の無料のオープンソースと説明されています。有料プランの記載は見つかりませんでした。"
          },
          {
            "q": "インターネット接続は必要ですか？",
            "a": "最初のモデルのダウンロードには必要です。ローカルモデルなら推論データは端末にとどまるとドキュメントにありますが、すべての機能が完全オフラインで動くかどうかは書かれていません。"
          },
          {
            "q": "iPhoneアプリはありますか？",
            "a": "ありません。サイトによればiOSアプリはまだなく、Androidアプリは別にTrailSnapサーバーが必要なクライアントです。"
          },
          {
            "q": "AIアシスタントから操作できますか？",
            "a": "はい。MCPサービスとコマンドラインツールを通じて操作でき、公式サイトによればアルバムの変更には本人の確認が必要です。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": [
          "TrailSnapは、AI検索・旅行マップ・チケット記録付きのセルフホスト型フォトアルバムがほしく、サーバー構成よりインストーラーやNAS用パッケージを好む人に向いています。",
          "留意点は、プライバシーポリシーや会社情報が見つからないこと、モデルと必要なハードウェアが文書化されていないこと、中国語圏向けのプロジェクトであること、Android用ファイルが名前に「debug」を含むクライアント専用ビルドであること、iOSアプリがないことです。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[GitHub](https://github.com/LC044/TrailSnap) — README、ライセンス、リリース、配布ファイル。",
          "[TrailSnap公式サイト](https://trailsnap.cn/en/) — 機能、対応環境、ダウンロード。",
          "[インストールガイド](https://trailsnap.cn/en/docs/guide/install) — インストーラー、Docker、NASパッケージ。",
          "[デスクトップAI](https://trailsnap.cn/en/docs/guide/desktop-ai-extension) — ランタイムとCPU・CUDA・OpenVINOの各モード。",
          "[AI設定](https://trailsnap.cn/en/docs/guide/settings/aisetting) — モデル接続とOllamaの例。",
          "[データ、プライバシー、バックアップ](https://trailsnap.cn/en/docs/guide/data-safety) — ローカルに残るもの。",
          "[モバイルアプリ](https://trailsnap.cn/en/docs/guide/mobile-app)と[ダウンロードページ](https://trailsnap.cn/en/download) — AndroidとiOSの注記。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Immichレビュー](/ja/power-local-llm/immich-review) — モバイルアプリ付きのセルフホスト型写真バックアップ。",
          "[PhotoPrismレビュー](/ja/power-local-llm/photoprism-review) — ローカルAIでラベル付けするフォトライブラリー。",
          "[ローカルAIアプリ一覧](/ja/directory) — ほかのローカルAIツール。"
        ]
      }
    }
  },
  zh: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/trailsnap-review-hero-zh.webp",
    "title": "TrailSnap 评测：支持本地模型的自托管 AI 相册",
    "seoTitle": "TrailSnap 评测：支持本地 AI 的自托管 AI 相册",
    "intro": "TrailSnap（中文名“行影集”）是一款开源相册，会索引你自己的照片文件夹，并按人物、场景、地点和旅行整理。它的 AI 功能既可以用本地模型，也可以用你自己接入的模型服务。本评测介绍安装方式、AI 选项、哪些数据会离开你的设备，以及可对比的同类工具。",
    "metaDescription": "TrailSnap 是适用于桌面、Docker 和 NAS 的 AGPL-3.0 相册：支持人脸与场景搜索、OCR 和旅行地图，可用本地 AI 模型或你自己的模型服务器。",
    "twitterDescription": "TrailSnap 评测：支持本地模型的自托管 AI 相册，提供桌面安装包和 Docker。已核对来源，未做实机测试。",
    "audience": "希望用本地 AI 搜索和整理自己照片库、且会使用安装包或 Docker 的自托管用户、NAS 用户和摄影爱好者。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "trailsnap review",
    "targetKeywords": [
      "trailsnap 评测",
      "trailsnap 相册",
      "自托管 ai 相册",
      "本地 ai 照片搜索",
      "开源 google 相册替代品"
    ],
    "current_models_mentioned": [
      "MiniCPM-V",
      "Qwen3.5"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**TrailSnap 是一款自托管的 AI 相册，可整理、搜索你自己电脑或 NAS 上的照片，并在地图上显示。** 它可用桌面安装包或 Docker 安装，AI 可使用本地模型。本评测依据官网、文档和代码仓库，未做实机测试。",
    "quickAnswerTop": {
      "zh": {
        "question": "TrailSnap 会把照片留在我自己的设备上吗？",
        "answer": "会，据项目介绍：照片留在你的文件夹中，不会被复制或修改，安装 TrailSnap 也不会把照片发给维护者。",
        "bullets": [
          "AGPL-3.0，免费；未发现付费方案。",
          "提供 Windows、macOS（Apple 芯片）和 Linux 桌面安装包，以及 Docker 和飞牛 fnOS NAS 安装包。",
          "如果接入云端模型服务，所需的照片或文字会发送给该服务商。"
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "快速回答",
        "anchor": "quick-answer"
      },
      {
        "label": "获取 TrailSnap",
        "anchor": "get-it"
      },
      {
        "label": "概览",
        "anchor": "at-a-glance"
      },
      {
        "label": "功能",
        "anchor": "what-is-trailsnap"
      },
      {
        "label": "本地 AI 选项",
        "anchor": "local-ai-tools"
      },
      {
        "label": "隐私与限制",
        "anchor": "privacy"
      },
      {
        "label": "同类工具",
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
        "id": "key-takeaways",
        "title": "核心要点",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "TrailSnap 是一款开源相册，会索引你自己文件夹中的照片，并按人物、场景、地点和旅行整理。"
          },
          {
            "type": "plain-terms",
            "text": "安装后指向一个照片文件夹，即可搜索或浏览；识别工作在运行它的那台机器上完成。"
          }
        ],
        "items": [
          "功能包括人脸和场景识别、文字搜索、OCR、足迹地图、票据收集，以及由 AI 撰写的旅行日记。",
          "桌面安装包内置 AI 运行时，模型按需下载；在 Windows 上可选择 CPU、NVIDIA CUDA 或 Intel OpenVINO。",
          "语言模型可通过任何兼容 OpenAI 的接口接入，文档示例为 Ollama，并预置了一个内置连接。",
          "MCP 服务和命令行工具让 Claude Code、OpenClaw 等客户端可以操作相册。",
          "项目以中文用户为主：README 和官网提供中文与英文，部分功能（如 5A 景区记录）围绕中国设计。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取 TrailSnap",
        "content": [
          "**可从 TrailSnap 官网或 GitHub Releases 下载 Windows、macOS 或 Linux 安装包，也可在 NAS 或服务器上部署 Docker 镜像。** 桌面版无需使用终端。"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "官网",
            "链接": "[trailsnap.cn](https://trailsnap.cn/)"
          },
          {
            "项目": "Windows 10/11（x64）",
            "链接": "[安装包和便携版 ZIP](https://github.com/LC044/TrailSnap/releases)"
          },
          {
            "项目": "macOS（Apple 芯片）",
            "链接": "[DMG 安装包](https://github.com/LC044/TrailSnap/releases)"
          },
          {
            "项目": "Linux（x64）",
            "链接": "[DEB 和 AppImage](https://github.com/LC044/TrailSnap/releases)"
          },
          {
            "项目": "Docker 和 NAS",
            "链接": "[安装指南](https://trailsnap.cn/docs/guide/install)"
          },
          {
            "项目": "Android",
            "链接": "[GitHub Releases 上的 APK](https://github.com/LC044/TrailSnap/releases)"
          },
          {
            "项目": "源代码",
            "链接": "[GitHub 上的 TrailSnap](https://github.com/LC044/TrailSnap)"
          },
          {
            "项目": "数据与隐私",
            "链接": "[数据、隐私与备份](https://trailsnap.cn/docs/guide/data-safety)"
          }
        ],
        "note": "发布页上的 Android 文件名为 mobile-android-universal-debug.apk；下载页称其为需要 TrailSnap 服务器的客户端。官网未列出 iOS 应用，建议在 Safari 中把网址添加到主屏幕。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概览",
        "columns": [
          "项目",
          "SnapOtter"
        ],
        "rows": [
          {
            "项目": "版本",
            "SnapOtter": "0.22.5"
          },
          {
            "项目": "最后更新",
            "SnapOtter": "2026年12月23日"
          },
          {
            "项目": "许可证",
            "SnapOtter": "AGPL-3.0"
          },
          {
            "项目": "平台",
            "SnapOtter": "Windows、macOS（Apple 芯片）、Linux；Docker 和 fnOS NAS；Android 客户端"
          },
          {
            "项目": "硬件",
            "SnapOtter": "文档未给出内存和磁盘数据"
          },
          {
            "项目": "GPU",
            "SnapOtter": "Windows 上可选 NVIDIA CUDA 或 Intel OpenVINO"
          },
          {
            "项目": "价格",
            "SnapOtter": "免费"
          },
          {
            "项目": "公司",
            "SnapOtter": "官网未写明公司"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-trailsnap",
        "title": "TrailSnap 能做什么",
        "content": [
          "**TrailSnap 把一个照片文件夹变成带时间线、地图和行程记录的可搜索相册。** 据官网介绍，它读取你现有的文件夹，不会复制或修改原始文件。",
          "它能识别人物、按场景给照片分组并读取图片中的文字，因此可按人物、地点、时间或图中文字搜索。足迹地图显示照片的拍摄位置，并包含中国 5A 级景区的记录功能。",
          "其他工具可从照片中收集火车票、机票、电影票和演唱会门票，展示“那年今日”的回忆，并让 AI 模型根据日期范围撰写旅行日记。MCP 服务和命令行工具让 Claude Code、OpenClaw 等 AI 客户端可以操作相册；官网称，修改需要你确认。"
        ]
      },
      "details": {
        "id": "local-ai-tools",
        "title": "本地 AI 选项与模型连接",
        "content": [
          "**桌面安装包内置 AI 运行时，用于人脸、OCR、票据、分类、语义搜索和本地语言模型；模型在你第一次需要时下载。** 首次准备模型需要联网，文档没有给出模型名称，也没有内存、显存或磁盘数据。",
          "在“设置 > 大模型与文案”中，可以填写基础 URL 和 API 密钥来添加兼容 OpenAI 的连接。文档以 Ollama（`http://127.0.0.1:11434/v1`，模型 `qwen3.5:4b`）和 vLLM 为例，并预置了使用 MiniCPM-V-4_6-Q4_K_M 模型的内置连接。",
          "据桌面 AI 页面，CPU、CUDA 和 OpenVINO 的选择只适用于识别模型，不适用于本地语言模型的推理。"
        ],
        "columns": [
          "功能",
          "文档所述使用的对象"
        ],
        "rows": [
          {
            "功能": "人脸、OCR、分类、搜索",
            "文档所述使用的对象": "内置 AI 运行时（CPU、CUDA 或 OpenVINO）"
          },
          {
            "功能": "照片分析与标签",
            "文档所述使用的对象": "多模态模型连接（“智能分析”）"
          },
          {
            "功能": "AI 对话与旅行日记",
            "文档所述使用的对象": "对话模型连接"
          },
          {
            "功能": "“那年今日”文案",
            "文档所述使用的对象": "模型连接；定时生成需要管理员"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私与限制",
        "content": [
          "**据项目介绍，照片、数据库和账号都保存在你自己运行的服务器或电脑上，安装 TrailSnap 不会把照片发给维护者。** PromptQuorum 未检查网络流量。"
        ],
        "items": [
          "文档称，使用本地模型时推理数据留在你的设备上；使用第三方服务商时，发送的内容取决于功能和服务商。文档建议先阅读该服务商的隐私政策，并推荐使用本地部署的模型。",
          "在已阅读的页面中，没有发现关于遥测的说明，也没有隐私政策、服务条款或公司名称。",
          "GPU 运行时安装包从 TrailSnap 自动选择的镜像下载；据文档，它会校验发布签名，文档未说明 AI 模型的来源。",
          "README 称，超过 90% 的代码由 AI 编程工具生成。",
          "中文和英文 README 对旅行日志的说法不一致：中文版标为已完成，英文版标为计划中。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "TrailSnap 与同类工具",
        "content": [
          "以下自托管相册的功能与它有重叠。"
        ],
        "columns": [
          "工具",
          "适合场景",
          "价格"
        ],
        "rows": [
          {
            "工具": "TrailSnap",
            "适合场景": "想要行程记录、足迹地图和 AI 日记，并希望有桌面安装包时",
            "价格": "免费"
          },
          {
            "工具": "[Immich](/zh/power-local-llm/immich-review)",
            "适合场景": "想要用于照片备份的 iPhone 和 Android 应用时",
            "价格": "免费"
          },
          {
            "工具": "[PhotoPrism](/zh/power-local-llm/photoprism-review)",
            "适合场景": "想在服务器上使用内置的本地标签和人脸识别时",
            "价格": "免费；另有付费会员"
          },
          {
            "工具": "[LibrePhotos](/zh/power-local-llm/librephotos-review)",
            "适合场景": "想要 MIT 许可下的说明文字、语义搜索和地名时",
            "价格": "免费"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "TrailSnap 免费吗？",
            "a": "官网和 README 称其为 AGPL-3.0 下的免费开源软件；未发现付费方案。"
          },
          {
            "q": "需要联网吗？",
            "a": "首次下载模型需要。文档称本地模型会把推理数据留在你的设备上，但没有说明是否所有功能都能完全离线使用。"
          },
          {
            "q": "有 iPhone 应用吗？",
            "a": "没有。官网称目前还没有 iOS 应用；Android 应用是需要 TrailSnap 服务器的客户端。"
          },
          {
            "q": "AI 助手可以操作它吗？",
            "a": "可以，通过 MCP 服务和命令行工具；官网称，对相册的修改需要你确认。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "如果你想要一款带 AI 搜索、旅行地图和票据记录的自托管相册，并且更喜欢安装包或 NAS 安装包而不是自己搭服务器，TrailSnap 值得一试。",
          "需要留意：未找到隐私政策和公司信息，模型和硬件需求没有文档说明，项目以中文用户为主，Android 文件是名称带 debug 的纯客户端构建，且没有 iOS 应用。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[GitHub](https://github.com/LC044/TrailSnap) — README、许可证、发布版本和文件。",
          "[TrailSnap 官网](https://trailsnap.cn/) — 功能、平台和下载。",
          "[安装指南](https://trailsnap.cn/docs/guide/install) — 安装包、Docker 和 NAS 安装包。",
          "[桌面版 AI](https://trailsnap.cn/docs/guide/desktop-ai-extension) — 运行时以及 CPU、CUDA、OpenVINO 模式。",
          "[AI 设置](https://trailsnap.cn/docs/guide/settings/aisetting) — 模型连接和 Ollama 示例。",
          "[数据、隐私与备份](https://trailsnap.cn/docs/guide/data-safety) — 哪些数据留在本地。",
          "[移动应用](https://trailsnap.cn/docs/guide/mobile-app)和[下载页](https://trailsnap.cn/download) — Android 与 iOS 说明。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Immich 评测](/zh/power-local-llm/immich-review) — 带移动应用的自托管照片备份。",
          "[PhotoPrism 评测](/zh/power-local-llm/photoprism-review) — 使用本地 AI 标签的照片库。",
          "[本地 AI 应用目录](/zh/directory) — 更多本地 AI 工具。"
        ]
      }
    }
  },
  pt: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/trailsnap-review-hero-pt.webp",
    "title": "Análise do TrailSnap: álbum de fotos com IA auto-hospedado e modelos locais",
    "seoTitle": "TrailSnap: álbum de fotos auto-hospedado com IA local",
    "intro": "O TrailSnap (nome chinês 行影集) é um álbum de fotos de código aberto que indexa suas próprias pastas e as organiza por pessoas, cenas, lugares e viagens. Os recursos de IA podem usar modelos locais ou um serviço de modelos que você conectar. Esta análise cobre a instalação, as opções de IA, o que sai do seu computador e com o que comparar.",
    "metaDescription": "O TrailSnap é um álbum de fotos AGPL-3.0 para desktop, Docker e NAS: busca por rostos e cenas, OCR e mapa de viagens, com modelos de IA locais ou seu próprio servidor.",
    "twitterDescription": "Análise do TrailSnap: álbum de fotos auto-hospedado com IA local, instaladores desktop e Docker. Fontes verificadas, sem teste prático.",
    "audience": "Quem hospeda os próprios serviços, donos de NAS e fotógrafos que querem pesquisar e organizar a própria fototeca com IA local e sabem usar um instalador ou o Docker.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "trailsnap review",
    "targetKeywords": [
      "análise trailsnap",
      "trailsnap álbum de fotos",
      "álbum de fotos com ia auto-hospedado",
      "busca de fotos com ia local",
      "alternativa open source ao google fotos"
    ],
    "current_models_mentioned": [
      "MiniCPM-V",
      "Qwen3.5"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O TrailSnap é um álbum de fotos com IA auto-hospedado que organiza, pesquisa e mostra no mapa as fotos do seu próprio computador ou NAS.** Instala-se com um instalador desktop ou com Docker, e a IA pode usar modelos locais. Esta análise se baseia no site, na documentação e no repositório, não em testes práticos.",
    "quickAnswerTop": {
      "pt": {
        "question": "O TrailSnap mantém as fotos no meu próprio computador?",
        "answer": "Sim, segundo o projeto: as fotos ficam nas suas pastas, não são copiadas nem alteradas, e instalar o TrailSnap não as envia aos mantenedores.",
        "bullets": [
          "AGPL-3.0 e gratuito; nenhum plano pago foi listado.",
          "Instaladores desktop para Windows, macOS (Apple Silicon) e Linux, além de pacotes para Docker e NAS fnOS.",
          "Se você conectar um serviço de modelos na nuvem, as fotos ou o texto de que ele precisa vão para esse provedor."
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "Resposta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Obter o TrailSnap",
        "anchor": "get-it"
      },
      {
        "label": "Visão geral",
        "anchor": "at-a-glance"
      },
      {
        "label": "O que faz",
        "anchor": "what-is-trailsnap"
      },
      {
        "label": "Opções de IA local",
        "anchor": "local-ai-tools"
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
        "label": "FAQ",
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
            "text": "O TrailSnap é um álbum de código aberto que indexa as fotos das suas próprias pastas e as organiza por pessoas, cenas, lugares e viagens."
          },
          {
            "type": "plain-terms",
            "text": "Você o instala, aponta para uma pasta de fotos e pesquisa ou navega; o reconhecimento roda no computador que o hospeda."
          }
        ],
        "items": [
          "Entre os recursos estão reconhecimento de rostos e cenas, busca por texto, OCR, um mapa de pegadas, coleção de bilhetes e diários de viagem escritos por IA.",
          "O instalador desktop inclui um ambiente de IA; os modelos são baixados quando necessário, e no Windows dá para usar CPU, NVIDIA CUDA ou Intel OpenVINO.",
          "Os modelos de linguagem se conectam por qualquer endpoint compatível com OpenAI, com o Ollama como exemplo documentado, e há uma conexão integrada já configurada.",
          "Um serviço MCP e uma ferramenta de linha de comando permitem que clientes como Claude Code e OpenClaw trabalhem no álbum.",
          "O projeto prioriza o chinês: o README e o site existem em chinês e inglês, e alguns recursos, como o registro de áreas turísticas 5A, foram pensados para a China."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obter o TrailSnap",
        "content": [
          "**Baixe o instalador para Windows, macOS ou Linux no site do TrailSnap ou no GitHub Releases, ou implante a imagem Docker em um NAS ou servidor.** O app desktop não exige terminal."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Site",
            "Link": "[trailsnap.cn](https://trailsnap.cn/en/)"
          },
          {
            "Item": "Windows 10/11 (x64)",
            "Link": "[Instalador e ZIP portátil](https://github.com/LC044/TrailSnap/releases)"
          },
          {
            "Item": "macOS (Apple Silicon)",
            "Link": "[Instalador DMG](https://github.com/LC044/TrailSnap/releases)"
          },
          {
            "Item": "Linux (x64)",
            "Link": "[DEB e AppImage](https://github.com/LC044/TrailSnap/releases)"
          },
          {
            "Item": "Docker e NAS",
            "Link": "[Guia de instalação](https://trailsnap.cn/en/docs/guide/install)"
          },
          {
            "Item": "Android",
            "Link": "[APK no GitHub Releases](https://github.com/LC044/TrailSnap/releases)"
          },
          {
            "Item": "Código-fonte",
            "Link": "[TrailSnap no GitHub](https://github.com/LC044/TrailSnap)"
          },
          {
            "Item": "Dados e privacidade",
            "Link": "[Dados, privacidade e backup](https://trailsnap.cn/en/docs/guide/data-safety)"
          }
        ],
        "note": "O arquivo Android da página de versões se chama mobile-android-universal-debug.apk; a página de download o descreve como um cliente que precisa de um servidor TrailSnap. O site não lista app para iOS e sugere adicionar o endereço web à tela inicial do Safari."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Visão geral",
        "columns": [
          "Atributo",
          "SnapOtter"
        ],
        "rows": [
          {
            "Atributo": "Versão",
            "SnapOtter": "0.22.5"
          },
          {
            "Atributo": "Última atualização",
            "SnapOtter": "23 de dezembro de 2026"
          },
          {
            "Atributo": "Licença",
            "SnapOtter": "AGPL-3.0"
          },
          {
            "Atributo": "Plataforma",
            "SnapOtter": "Windows, macOS (Apple Silicon), Linux; Docker e NAS fnOS; cliente Android"
          },
          {
            "Atributo": "Hardware",
            "SnapOtter": "A documentação não traz valores de RAM nem de disco"
          },
          {
            "Atributo": "GPU",
            "SnapOtter": "NVIDIA CUDA ou Intel OpenVINO opcionais no Windows"
          },
          {
            "Atributo": "Preço",
            "SnapOtter": "Grátis"
          },
          {
            "Atributo": "Empresa",
            "SnapOtter": "O site não cita nenhuma empresa"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-trailsnap",
        "title": "O que o TrailSnap faz",
        "content": [
          "**O TrailSnap transforma uma pasta de fotos em um álbum pesquisável com linha do tempo, mapa e registros de viagens.** Segundo o site, ele lê suas pastas atuais sem copiar nem alterar os originais.",
          "Ele reconhece pessoas, agrupa as fotos por cena e lê o texto das imagens, então você pesquisa por pessoa, lugar, data ou palavras na imagem. Um mapa de pegadas mostra onde as fotos foram tiradas e inclui um registro das áreas turísticas 5A da China.",
          "Outras ferramentas reúnem bilhetes de trem, avião, cinema e shows a partir das fotos, mostram lembranças de «neste dia» e deixam um modelo de IA escrever um diário de viagem a partir de um intervalo de datas. Um serviço MCP e uma ferramenta de linha de comando permitem que clientes de IA como Claude Code e OpenClaw trabalhem no álbum; o site diz que as alterações exigem sua confirmação."
        ]
      },
      "details": {
        "id": "local-ai-tools",
        "title": "Opções de IA local e conexões de modelos",
        "content": [
          "**O instalador desktop inclui um ambiente de IA para rostos, OCR, bilhetes, classificação, busca semântica e um modelo de linguagem local; os modelos são baixados na primeira vez que você precisa deles.** A preparação inicial dos modelos exige internet, e a documentação não cita modelos nem valores de RAM, VRAM ou disco.",
          "Em Configurações > LLMs e legendas, você pode adicionar uma conexão compatível com OpenAI com URL base e chave de API. A documentação mostra o Ollama (`http://127.0.0.1:11434/v1`, modelo `qwen3.5:4b`) e menciona o vLLM como exemplos, e uma conexão integrada com o modelo MiniCPM-V-4_6-Q4_K_M já vem configurada.",
          "Segundo a página de IA desktop, a escolha entre CPU, CUDA e OpenVINO vale só para os modelos de reconhecimento, não para a inferência do modelo de linguagem local."
        ],
        "columns": [
          "Recurso",
          "O que a documentação diz que usa"
        ],
        "rows": [
          {
            "Recurso": "Rostos, OCR, classificação, busca",
            "O que a documentação diz que usa": "O ambiente de IA incluído (CPU, CUDA ou OpenVINO)"
          },
          {
            "Recurso": "Análise de fotos e tags",
            "O que a documentação diz que usa": "Uma conexão com modelo multimodal («Smart analysis»)"
          },
          {
            "Recurso": "Chat com IA e diários de viagem",
            "O que a documentação diz que usa": "Uma conexão com modelo de chat"
          },
          {
            "Recurso": "Legendas de «neste dia»",
            "O que a documentação diz que usa": "Uma conexão com modelo; o agendamento exige um administrador"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e limites",
        "content": [
          "**Segundo o projeto, as fotos, o banco de dados e as contas ficam no servidor ou computador que você mesmo opera, e instalar o TrailSnap não envia fotos aos mantenedores.** O PromptQuorum não inspecionou o tráfego."
        ],
        "items": [
          "Com modelos locais, a documentação diz que os dados de inferência ficam nos seus dispositivos; com um provedor de terceiros, o que é enviado depende do recurso e do provedor. Ela aconselha ler antes a política de privacidade dele e recomenda um modelo implantado localmente.",
          "Nas páginas lidas, não se encontrou declaração sobre telemetria, nem política de privacidade, nem termos de uso, nem nome de empresa.",
          "Os pacotes do ambiente de GPU são baixados de um espelho que o TrailSnap escolhe automaticamente; segundo a documentação, ele verifica a assinatura da versão, e ela não cita a origem dos modelos de IA.",
          "O README diz que mais de 90% do código foi escrito com ferramentas de programação por IA.",
          "Os READMEs em chinês e em inglês divergem sobre o diário de viagem: o chinês o marca como pronto, o inglês como planejado."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "TrailSnap frente às alternativas",
        "content": [
          "Estas fototecas auto-hospedadas cobrem um terreno parecido."
        ],
        "columns": [
          "Ferramenta",
          "Escolha se",
          "Preço"
        ],
        "rows": [
          {
            "Ferramenta": "TrailSnap",
            "Escolha se": "Você quer registros de viagem, um mapa de pegadas e diários com IA, além de um instalador desktop",
            "Preço": "Grátis"
          },
          {
            "Ferramenta": "[Immich](/pt/power-local-llm/immich-review)",
            "Escolha se": "Você quer apps para iPhone e Android que façam backup das fotos",
            "Preço": "Grátis"
          },
          {
            "Ferramenta": "[PhotoPrism](/pt/power-local-llm/photoprism-review)",
            "Escolha se": "Você quer rótulos locais e reconhecimento facial integrados em um servidor",
            "Preço": "Grátis; assinaturas pagas"
          },
          {
            "Ferramenta": "[LibrePhotos](/pt/power-local-llm/librephotos-review)",
            "Escolha se": "Você quer legendas, busca semântica e nomes de lugares sob licença MIT",
            "Preço": "Grátis"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O TrailSnap é gratuito?",
            "a": "O site e o README o descrevem como gratuito e de código aberto sob AGPL-3.0; nenhum plano pago foi listado."
          },
          {
            "q": "Precisa de conexão com a internet?",
            "a": "Os primeiros downloads de modelos precisam. A documentação diz que modelos locais mantêm os dados de inferência nos seus dispositivos, mas não diz se todos os recursos funcionam totalmente offline."
          },
          {
            "q": "Existe um app para iPhone?",
            "a": "Não. O site diz que ainda não há app para iOS; o app Android é um cliente que precisa de um servidor TrailSnap."
          },
          {
            "q": "Assistentes de IA podem controlá-lo?",
            "a": "Sim, por um serviço MCP e uma ferramenta de linha de comando; segundo o site, as alterações no álbum exigem sua confirmação."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O TrailSnap serve a quem quer um álbum de fotos auto-hospedado com busca por IA, mapa de viagens e registro de bilhetes, e prefere um instalador ou um pacote para NAS a montar um servidor.",
          "As ressalvas: não se encontrou política de privacidade nem dados da empresa, os modelos e os requisitos de hardware não estão documentados, o projeto prioriza o chinês, o arquivo Android é um cliente com «debug» no nome e não há app para iOS."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[GitHub](https://github.com/LC044/TrailSnap) — README, licença, versões e arquivos.",
          "[Site do TrailSnap](https://trailsnap.cn/en/) — recursos, plataformas e downloads.",
          "[Guia de instalação](https://trailsnap.cn/en/docs/guide/install) — instaladores, Docker e pacotes NAS.",
          "[IA desktop](https://trailsnap.cn/en/docs/guide/desktop-ai-extension) — ambiente e modos CPU, CUDA e OpenVINO.",
          "[Configurações de IA](https://trailsnap.cn/en/docs/guide/settings/aisetting) — conexões de modelos e o exemplo do Ollama.",
          "[Dados, privacidade e backup](https://trailsnap.cn/en/docs/guide/data-safety) — o que fica local.",
          "[App móvel](https://trailsnap.cn/en/docs/guide/mobile-app) e [página de download](https://trailsnap.cn/en/download) — notas sobre Android e iOS."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Análise do Immich](/pt/power-local-llm/immich-review) — um backup de fotos auto-hospedado com apps móveis.",
          "[Análise do PhotoPrism](/pt/power-local-llm/photoprism-review) — uma fototeca com rótulos de IA locais.",
          "[Diretório de apps de IA local](/pt/directory) — mais ferramentas de IA local."
        ]
      }
    }
  },
  ar: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/trailsnap-review-hero-ar.webp",
    "title": "مراجعة TrailSnap: ألبوم صور ذاتي الاستضافة بنماذج ذكاء اصطناعي محلية",
    "seoTitle": "مراجعة TrailSnap: ألبوم صور ذاتي الاستضافة بذكاء محلي",
    "intro": "TrailSnap (الاسم الصيني 行影集) ألبوم صور مفتوح المصدر يفهرس مجلدات صورك ويرتبها حسب الأشخاص والمشاهد والأماكن والرحلات. يمكن لميزات الذكاء الاصطناعي فيه أن تعمل بنماذج محلية أو بخدمة نماذج تربطها بنفسك. تتناول هذه المراجعة التثبيت وخيارات الذكاء الاصطناعي وما يغادر جهازك وما يمكن مقارنته.",
    "metaDescription": "TrailSnap ألبوم صور بترخيص AGPL-3.0 لسطح المكتب وDocker وNAS: بحث بالوجوه والمشاهد وOCR وخريطة رحلات، بنماذج ذكاء اصطناعي محلية أو خادم نماذج خاص بك.",
    "twitterDescription": "مراجعة TrailSnap: ألبوم صور ذاتي الاستضافة بذكاء اصطناعي محلي ومثبتات لسطح المكتب وDocker. المصادر مراجعة دون تجربة عملية.",
    "audience": "مستخدمو الاستضافة الذاتية وأصحاب أجهزة NAS والمصورون الذين يريدون البحث في مكتبة صورهم وترتيبها بالذكاء الاصطناعي المحلي ويستطيعون استخدام مثبّت أو Docker.",
    "readTime": "قراءة 5 دقائق",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "trailsnap review",
    "targetKeywords": [
      "مراجعة trailsnap",
      "ألبوم صور trailsnap",
      "ألبوم صور ذكاء اصطناعي ذاتي الاستضافة",
      "بحث صور بالذكاء الاصطناعي المحلي",
      "بديل مفتوح المصدر لصور جوجل"
    ],
    "current_models_mentioned": [
      "MiniCPM-V",
      "Qwen3.5"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**TrailSnap ألبوم صور ذاتي الاستضافة بالذكاء الاصطناعي، يرتب الصور على حاسوبك أو جهاز NAS ويتيح البحث فيها ويعرضها على خريطة.** يُثبَّت بمثبّت لسطح المكتب أو بـ Docker، ويمكن لذكائه الاصطناعي العمل بنماذج محلية. تستند هذه المراجعة إلى الموقع والتوثيق والمستودع، لا إلى تجربة عملية.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يُبقي TrailSnap الصور على جهازي؟",
        "answer": "نعم، بحسب المشروع: تبقى الصور في مجلداتك ولا تُنسخ ولا تُعدَّل، ولا يرسلها تثبيت TrailSnap إلى القائمين عليه.",
        "bullets": [
          "ترخيص AGPL-3.0 ومجاني؛ لم تُذكر خطة مدفوعة.",
          "مثبّتات لسطح المكتب على Windows وmacOS (Apple Silicon) وLinux، إضافة إلى حزم Docker وNAS من نوع fnOS.",
          "إذا ربطت خدمة نماذج سحابية، تُرسل الصور أو النصوص اللازمة إلى ذلك المزوّد."
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "إجابة سريعة",
        "anchor": "quick-answer"
      },
      {
        "label": "الحصول على TrailSnap",
        "anchor": "get-it"
      },
      {
        "label": "نظرة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "ماذا يفعل",
        "anchor": "what-is-trailsnap"
      },
      {
        "label": "خيارات الذكاء الاصطناعي المحلي",
        "anchor": "local-ai-tools"
      },
      {
        "label": "الخصوصية والقيود",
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
            "text": "TrailSnap ألبوم مفتوح المصدر يفهرس الصور في مجلداتك ويرتبها حسب الأشخاص والمشاهد والأماكن والرحلات."
          },
          {
            "type": "plain-terms",
            "text": "تثبّته وتوجّهه إلى مجلد صور ثم تبحث أو تتصفح؛ ويجري التعرّف على الجهاز الذي يستضيفه."
          }
        ],
        "items": [
          "تشمل الميزات التعرف على الوجوه والمشاهد والبحث النصي وOCR وخريطة الخطوات وجمع التذاكر ويوميات سفر يكتبها الذكاء الاصطناعي.",
          "يضم مثبّت سطح المكتب بيئة تشغيل للذكاء الاصطناعي؛ تُنزَّل النماذج عند الحاجة، ويمكن على Windows استخدام المعالج أو NVIDIA CUDA أو Intel OpenVINO.",
          "تُربط نماذج اللغة عبر أي نقطة وصول متوافقة مع OpenAI، ومثال التوثيق هو Ollama، وهناك اتصال مدمج مُعدّ مسبقًا.",
          "تتيح خدمة MCP وأداة سطر أوامر لعملاء مثل Claude Code وOpenClaw العمل على الألبوم.",
          "المشروع موجّه أولًا لمستخدمي الصينية: README والموقع بالصينية والإنجليزية، وبعض الميزات، مثل تتبّع المناطق السياحية من فئة 5A، مبنية حول الصين."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على TrailSnap",
        "content": [
          "**نزّل مثبّت Windows أو macOS أو Linux من موقع TrailSnap أو من GitHub Releases، أو انشر صورة Docker على جهاز NAS أو خادم.** لا يحتاج تطبيق سطح المكتب إلى سطر أوامر."
        ],
        "columns": [
          "البند",
          "الرابط"
        ],
        "rows": [
          {
            "البند": "الموقع",
            "الرابط": "[trailsnap.cn](https://trailsnap.cn/en/)"
          },
          {
            "البند": "Windows 10/11 (x64)",
            "الرابط": "[مثبّت ونسخة ZIP محمولة](https://github.com/LC044/TrailSnap/releases)"
          },
          {
            "البند": "macOS (Apple Silicon)",
            "الرابط": "[مثبّت DMG](https://github.com/LC044/TrailSnap/releases)"
          },
          {
            "البند": "Linux (x64)",
            "الرابط": "[حزمة DEB وAppImage](https://github.com/LC044/TrailSnap/releases)"
          },
          {
            "البند": "Docker وNAS",
            "الرابط": "[دليل التثبيت](https://trailsnap.cn/en/docs/guide/install)"
          },
          {
            "البند": "Android",
            "الرابط": "[ملف APK على GitHub Releases](https://github.com/LC044/TrailSnap/releases)"
          },
          {
            "البند": "الشيفرة المصدرية",
            "الرابط": "[TrailSnap على GitHub](https://github.com/LC044/TrailSnap)"
          },
          {
            "البند": "البيانات والخصوصية",
            "الرابط": "[البيانات والخصوصية والنسخ الاحتياطي](https://trailsnap.cn/en/docs/guide/data-safety)"
          }
        ],
        "note": "اسم ملف Android في صفحة الإصدارات هو mobile-android-universal-debug.apk، وتصفه صفحة التنزيل بأنه عميل يحتاج إلى خادم TrailSnap. لا يذكر الموقع تطبيقًا لنظام iOS، ويقترح إضافة عنوان الموقع إلى الشاشة الرئيسية في Safari."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "نظرة سريعة",
        "columns": [
          "البند",
          "SnapOtter"
        ],
        "rows": [
          {
            "البند": "الإصدار",
            "SnapOtter": "0.22.5"
          },
          {
            "البند": "آخر تحديث",
            "SnapOtter": "23 ديسمبر 2026"
          },
          {
            "البند": "الرخصة",
            "SnapOtter": "AGPL-3.0"
          },
          {
            "البند": "المنصة",
            "SnapOtter": "Windows وmacOS (Apple Silicon) وLinux؛ Docker وNAS من نوع fnOS؛ عميل Android"
          },
          {
            "البند": "العتاد",
            "SnapOtter": "لا يذكر التوثيق أرقام الذاكرة أو القرص"
          },
          {
            "البند": "GPU",
            "SnapOtter": "NVIDIA CUDA أو Intel OpenVINO اختياريان على Windows"
          },
          {
            "البند": "السعر",
            "SnapOtter": "مجاني"
          },
          {
            "البند": "الشركة",
            "SnapOtter": "لا يذكر الموقع اسم شركة"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-trailsnap",
        "title": "ماذا يفعل TrailSnap",
        "content": [
          "**يحوّل TrailSnap مجلد صور إلى ألبوم قابل للبحث مع خط زمني وخريطة وسجلات رحلات.** بحسب الموقع، يقرأ مجلداتك الحالية دون نسخ الأصول أو تعديلها.",
          "يتعرّف على الأشخاص ويجمع الصور حسب المشهد ويقرأ النص داخل الصور، فيمكنك البحث بالشخص أو المكان أو الوقت أو كلمات في الصورة. وتعرض خريطة الخطوات أماكن التقاط الصور وتتضمن متتبّعًا للمناطق السياحية من فئة 5A في الصين.",
          "تجمع أدوات أخرى تذاكر القطار والطيران والسينما والحفلات من الصور، وتعرض ذكريات «هذا اليوم»، وتدع نموذج ذكاء اصطناعي يكتب يوميات سفر من نطاق تواريخ. وتتيح خدمة MCP وأداة سطر الأوامر لعملاء الذكاء الاصطناعي مثل Claude Code وOpenClaw العمل على الألبوم؛ ويقول الموقع إن التعديلات تتطلب موافقتك."
        ]
      },
      "details": {
        "id": "local-ai-tools",
        "title": "خيارات الذكاء الاصطناعي المحلي واتصالات النماذج",
        "content": [
          "**يضم مثبّت سطح المكتب بيئة تشغيل للذكاء الاصطناعي للوجوه وOCR والتذاكر والتصنيف والبحث الدلالي ونموذج لغوي محلي؛ وتُنزَّل النماذج عند أول حاجة إليها.** يتطلب التحضير الأول للنماذج اتصالًا بالإنترنت، ولا يذكر التوثيق أسماء النماذج ولا أرقام الذاكرة أو الذاكرة المرئية أو القرص.",
          "من الإعدادات > نماذج اللغة والنصوص يمكنك إضافة اتصال متوافق مع OpenAI بعنوان أساسي ومفتاح API. يعرض التوثيق Ollama (`http://127.0.0.1:11434/v1`، النموذج `qwen3.5:4b`) ويذكر vLLM كأمثلة، وهناك اتصال مدمج بنموذج MiniCPM-V-4_6-Q4_K_M مُعدّ مسبقًا.",
          "بحسب صفحة الذكاء الاصطناعي لسطح المكتب، يقتصر اختيار المعالج أو CUDA أو OpenVINO على نماذج التعرّف، ولا ينطبق على استدلال النموذج اللغوي المحلي."
        ],
        "columns": [
          "الميزة",
          "ما يذكره التوثيق أنها تستخدمه"
        ],
        "rows": [
          {
            "الميزة": "الوجوه وOCR والتصنيف والبحث",
            "ما يذكره التوثيق أنها تستخدمه": "بيئة الذكاء الاصطناعي المضمّنة (المعالج أو CUDA أو OpenVINO)"
          },
          {
            "الميزة": "تحليل الصور والوسوم",
            "ما يذكره التوثيق أنها تستخدمه": "اتصال بنموذج متعدد الوسائط («Smart analysis»)"
          },
          {
            "الميزة": "الدردشة مع الذكاء الاصطناعي ويوميات السفر",
            "ما يذكره التوثيق أنها تستخدمه": "اتصال بنموذج دردشة"
          },
          {
            "الميزة": "تعليقات «هذا اليوم»",
            "ما يذكره التوثيق أنها تستخدمه": "اتصال بنموذج؛ الجدولة تتطلب مسؤولًا"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية والقيود",
        "content": [
          "**بحسب المشروع، تبقى الصور وقاعدة البيانات والحسابات على الخادم أو الحاسوب الذي تشغّله، ولا يرسل تثبيت TrailSnap الصور إلى القائمين عليه.** لم تفحص PromptQuorum حركة الشبكة."
        ],
        "items": [
          "مع النماذج المحلية يقول التوثيق إن بيانات الاستدلال تبقى على أجهزتك؛ ومع مزوّد خارجي يعتمد ما يُرسل على الميزة والمزوّد. ينصح التوثيق بقراءة سياسة خصوصية المزوّد أولًا ويوصي بنموذج منشور محليًا.",
          "في الصفحات التي قُرئت، لم يُعثر على بيان عن القياس عن بُعد ولا على سياسة خصوصية أو شروط استخدام أو اسم شركة.",
          "تُنزَّل حزم بيئة GPU من مرآة يختارها TrailSnap تلقائيًا؛ وبحسب التوثيق يتحقق من توقيع الإصدار، ولا يذكر التوثيق مصدر نماذج الذكاء الاصطناعي.",
          "يقول README إن أكثر من 90% من الشيفرة كُتب بأدوات برمجة بالذكاء الاصطناعي.",
          "يختلف README الصيني عن الإنجليزي في يوميات السفر: الصيني يضعها كمكتملة والإنجليزي كمخطط لها."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "TrailSnap مقابل البدائل",
        "content": [
          "تغطي مكتبات الصور ذاتية الاستضافة هذه مجالًا متقاربًا."
        ],
        "columns": [
          "الأداة",
          "اخترها إذا",
          "السعر"
        ],
        "rows": [
          {
            "الأداة": "TrailSnap",
            "اخترها إذا": "تريد سجلات رحلات وخريطة خطوات ويوميات بالذكاء الاصطناعي مع مثبّت لسطح المكتب",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[Immich](/ar/power-local-llm/immich-review)",
            "اخترها إذا": "تريد تطبيقات iPhone وAndroid للنسخ الاحتياطي للصور",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[PhotoPrism](/ar/power-local-llm/photoprism-review)",
            "اخترها إذا": "تريد وسومًا محلية وتعرّفًا على الوجوه مدمجين على خادم",
            "السعر": "مجاني؛ عضويات مدفوعة"
          },
          {
            "الأداة": "[LibrePhotos](/ar/power-local-llm/librephotos-review)",
            "اخترها إذا": "تريد تعليقات وبحثًا دلاليًا وأسماء أماكن بترخيص MIT",
            "السعر": "مجاني"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل TrailSnap مجاني؟",
            "a": "يصفه الموقع وREADME بأنه مجاني ومفتوح المصدر بترخيص AGPL-3.0؛ ولم تُذكر خطة مدفوعة."
          },
          {
            "q": "هل يحتاج إلى اتصال بالإنترنت؟",
            "a": "تحتاج إليه أولى عمليات تنزيل النماذج. يقول التوثيق إن النماذج المحلية تُبقي بيانات الاستدلال على أجهزتك، لكنه لا يوضح هل تعمل كل الميزات دون اتصال تمامًا."
          },
          {
            "q": "هل يوجد تطبيق لـ iPhone؟",
            "a": "لا. يقول الموقع إنه لا يوجد تطبيق iOS بعد؛ وتطبيق Android عميل يحتاج إلى خادم TrailSnap."
          },
          {
            "q": "هل يمكن لمساعدي الذكاء الاصطناعي التحكم فيه؟",
            "a": "نعم، عبر خدمة MCP وأداة سطر أوامر؛ ويقول الموقع إن التعديلات على الألبوم تتطلب موافقتك."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": [
          "يناسب TrailSnap من يريد ألبوم صور ذاتي الاستضافة مع بحث بالذكاء الاصطناعي وخريطة رحلات وسجل تذاكر، ويفضّل مثبّتًا أو حزمة NAS على بناء خادم كامل.",
          "التحفظات: لم يُعثر على سياسة خصوصية ولا بيانات شركة، والنماذج ومتطلبات العتاد غير موثقة، والمشروع موجّه أولًا لمستخدمي الصينية، وملف Android عميل فقط يحمل اسمه كلمة debug، ولا يوجد تطبيق iOS."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[GitHub](https://github.com/LC044/TrailSnap) — README والترخيص والإصدارات والملفات.",
          "[موقع TrailSnap](https://trailsnap.cn/en/) — الميزات والمنصات والتنزيلات.",
          "[دليل التثبيت](https://trailsnap.cn/en/docs/guide/install) — المثبّتات وDocker وحزم NAS.",
          "[الذكاء الاصطناعي لسطح المكتب](https://trailsnap.cn/en/docs/guide/desktop-ai-extension) — بيئة التشغيل وأوضاع المعالج وCUDA وOpenVINO.",
          "[إعدادات الذكاء الاصطناعي](https://trailsnap.cn/en/docs/guide/settings/aisetting) — اتصالات النماذج ومثال Ollama.",
          "[البيانات والخصوصية والنسخ الاحتياطي](https://trailsnap.cn/en/docs/guide/data-safety) — ما يبقى محليًا.",
          "[تطبيق الجوال](https://trailsnap.cn/en/docs/guide/mobile-app) و[صفحة التنزيل](https://trailsnap.cn/en/download) — ملاحظات Android وiOS."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة Immich](/ar/power-local-llm/immich-review) — نسخ احتياطي للصور ذاتي الاستضافة مع تطبيقات جوال.",
          "[مراجعة PhotoPrism](/ar/power-local-llm/photoprism-review) — مكتبة صور بوسوم ذكاء اصطناعي محلية.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — المزيد من أدوات الذكاء الاصطناعي المحلي."
        ]
      }
    }
  },
  ko: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/trailsnap-review-hero-ko.webp",
    "title": "TrailSnap 리뷰: 로컬 모델을 쓰는 자체 호스팅 AI 사진 앨범",
    "seoTitle": "TrailSnap 리뷰: 로컬 AI 자체 호스팅 사진 앨범",
    "intro": "TrailSnap(중국어 이름 行影集)은 내 사진 폴더를 색인해 사람, 장면, 장소, 여행별로 정리하는 오픈소스 사진 앨범입니다. AI 기능은 로컬 모델 또는 직접 연결한 모델 서비스로 동작합니다. 이 리뷰는 설치 방법, AI 선택지, 기기 밖으로 나가는 데이터, 비교 대상을 다룹니다.",
    "metaDescription": "TrailSnap은 데스크톱·Docker·NAS용 AGPL-3.0 사진 앨범입니다. 얼굴·장면 검색, OCR, 여행 지도를 제공하며 로컬 AI 모델이나 자체 모델 서버를 쓸 수 있습니다.",
    "twitterDescription": "TrailSnap 리뷰: 로컬 모델을 쓰는 자체 호스팅 AI 사진 앨범. 데스크톱 설치 프로그램과 Docker 지원. 출처 확인, 직접 테스트는 하지 않았습니다.",
    "audience": "내 사진 라이브러리를 로컬 AI로 검색·정리하고 싶고 설치 프로그램이나 Docker를 쓸 수 있는 자체 호스팅 사용자, NAS 소유자, 사진 애호가를 위한 글입니다.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "trailsnap review",
    "targetKeywords": [
      "trailsnap 리뷰",
      "trailsnap 사진 앨범",
      "자체 호스팅 ai 사진 앨범",
      "로컬 ai 사진 검색",
      "구글 포토 오픈소스 대안"
    ],
    "current_models_mentioned": [
      "MiniCPM-V",
      "Qwen3.5"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**TrailSnap은 내 컴퓨터나 NAS의 사진을 정리·검색하고 지도에 표시하는 자체 호스팅 AI 사진 앨범입니다.** 데스크톱 설치 프로그램이나 Docker로 설치하며, AI는 로컬 모델로 동작할 수 있습니다. 이 리뷰는 웹사이트, 문서, 저장소를 바탕으로 하며 직접 테스트한 것은 아닙니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "TrailSnap은 사진을 내 기기에 그대로 둡니까?",
        "answer": "네. 프로젝트에 따르면 사진은 내 폴더에 그대로 있고 복사나 수정이 되지 않으며, TrailSnap을 설치해도 개발자에게 전송되지 않습니다.",
        "bullets": [
          "AGPL-3.0이며 무료입니다. 유료 플랜은 확인되지 않았습니다.",
          "Windows, macOS(Apple Silicon), Linux용 데스크톱 설치 프로그램과 Docker, fnOS NAS 패키지가 있습니다.",
          "클라우드 모델 서비스를 연결하면 필요한 사진이나 텍스트가 그 제공업체로 전송됩니다."
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "빠른 답",
        "anchor": "quick-answer"
      },
      {
        "label": "TrailSnap 받기",
        "anchor": "get-it"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "주요 기능",
        "anchor": "what-is-trailsnap"
      },
      {
        "label": "로컬 AI 선택지",
        "anchor": "local-ai-tools"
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
        "id": "key-takeaways",
        "title": "핵심 내용",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "TrailSnap은 내 폴더의 사진을 색인해 사람, 장면, 장소, 여행별로 정리하는 오픈소스 앨범입니다."
          },
          {
            "type": "plain-terms",
            "text": "설치한 뒤 사진 폴더를 지정하고 검색하거나 둘러보면 되며, 인식 작업은 앨범을 호스팅하는 기기에서 이루어집니다."
          }
        ],
        "items": [
          "얼굴·장면 인식, 텍스트 검색, OCR, 발자취 지도, 티켓 수집, AI가 쓰는 여행 일기를 제공합니다.",
          "데스크톱 설치 프로그램에 AI 런타임이 들어 있고 모델은 필요할 때 내려받습니다. Windows에서는 CPU, NVIDIA CUDA, Intel OpenVINO를 선택할 수 있습니다.",
          "언어 모델은 OpenAI 호환 엔드포인트로 연결하며 문서의 예시는 Ollama이고, 기본 제공 연결도 미리 설정되어 있습니다.",
          "MCP 서비스와 명령줄 도구로 Claude Code, OpenClaw 같은 클라이언트가 앨범을 다룰 수 있습니다.",
          "중국어권 사용자를 우선하는 프로젝트입니다. README와 사이트는 중국어와 영어로 제공되며, 5A급 관광지 기록 같은 일부 기능은 중국을 기준으로 만들어졌습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "TrailSnap 받기",
        "content": [
          "**Windows, macOS, Linux용 설치 프로그램은 TrailSnap 웹사이트나 GitHub Releases에서 받을 수 있고, NAS나 서버에는 Docker 이미지를 배포할 수 있습니다.** 데스크톱 앱에는 터미널이 필요 없습니다."
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "링크": "[trailsnap.cn](https://trailsnap.cn/en/)"
          },
          {
            "항목": "Windows 10/11(x64)",
            "링크": "[설치 프로그램과 휴대용 ZIP](https://github.com/LC044/TrailSnap/releases)"
          },
          {
            "항목": "macOS(Apple Silicon)",
            "링크": "[DMG 설치 프로그램](https://github.com/LC044/TrailSnap/releases)"
          },
          {
            "항목": "Linux(x64)",
            "링크": "[DEB 및 AppImage](https://github.com/LC044/TrailSnap/releases)"
          },
          {
            "항목": "Docker 및 NAS",
            "링크": "[설치 가이드](https://trailsnap.cn/en/docs/guide/install)"
          },
          {
            "항목": "Android",
            "링크": "[GitHub Releases의 APK](https://github.com/LC044/TrailSnap/releases)"
          },
          {
            "항목": "소스 코드",
            "링크": "[GitHub의 TrailSnap](https://github.com/LC044/TrailSnap)"
          },
          {
            "항목": "데이터와 개인정보",
            "링크": "[데이터, 개인정보, 백업](https://trailsnap.cn/en/docs/guide/data-safety)"
          }
        ],
        "note": "릴리스 페이지의 Android 파일 이름은 mobile-android-universal-debug.apk이며, 다운로드 페이지는 TrailSnap 서버가 필요한 클라이언트라고 설명합니다. 사이트에 iOS 앱은 없고, Safari에서 웹 주소를 홈 화면에 추가하라고 안내합니다."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "항목",
          "SnapOtter"
        ],
        "rows": [
          {
            "항목": "버전",
            "SnapOtter": "0.22.5"
          },
          {
            "항목": "최근 업데이트",
            "SnapOtter": "2026년 12월 23일"
          },
          {
            "항목": "라이선스",
            "SnapOtter": "AGPL-3.0"
          },
          {
            "항목": "플랫폼",
            "SnapOtter": "Windows, macOS(Apple Silicon), Linux, Docker, fnOS NAS, Android 클라이언트"
          },
          {
            "항목": "사양",
            "SnapOtter": "문서에 RAM·디스크 수치 없음"
          },
          {
            "항목": "GPU",
            "SnapOtter": "Windows에서 NVIDIA CUDA 또는 Intel OpenVINO 선택 사용"
          },
          {
            "항목": "가격",
            "SnapOtter": "무료"
          },
          {
            "항목": "회사",
            "SnapOtter": "사이트에 회사 이름 없음"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-trailsnap",
        "title": "TrailSnap이 하는 일",
        "content": [
          "**TrailSnap은 사진 폴더를 타임라인, 지도, 여행 기록이 있는 검색 가능한 앨범으로 바꿉니다.** 웹사이트에 따르면 기존 폴더를 읽기만 하며 원본을 복사하거나 변경하지 않습니다.",
          "사람을 인식하고, 장면별로 사진을 묶고, 이미지 속 글자를 읽기 때문에 사람, 장소, 시간, 이미지 속 단어로 검색할 수 있습니다. 발자취 지도에는 사진을 찍은 곳이 표시되며 중국 5A급 관광지 기록 기능도 포함됩니다.",
          "그 밖에 사진에서 기차·항공·영화·콘서트 티켓을 모으고, \"오늘의 추억\"을 보여 주며, AI 모델이 기간을 지정해 여행 일기를 쓰게 할 수 있습니다. MCP 서비스와 명령줄 도구로 Claude Code, OpenClaw 같은 AI 클라이언트가 앨범을 다룰 수 있으며, 웹사이트에 따르면 변경에는 사용자의 확인이 필요합니다."
        ]
      },
      "details": {
        "id": "local-ai-tools",
        "title": "로컬 AI 선택지와 모델 연결",
        "content": [
          "**데스크톱 설치 프로그램에는 얼굴, OCR, 티켓, 분류, 시맨틱 검색, 로컬 언어 모델용 AI 런타임이 들어 있으며, 모델은 처음 필요할 때 내려받습니다.** 첫 모델 준비에는 인터넷 연결이 필요하고, 문서에는 모델 이름이나 RAM, VRAM, 디스크 수치가 없습니다.",
          "설정 > LLM 및 캡션에서 기본 URL과 API 키를 입력해 OpenAI 호환 연결을 추가할 수 있습니다. 문서는 예시로 Ollama(`http://127.0.0.1:11434/v1`, 모델 `qwen3.5:4b`)와 vLLM을 보여 주며, MiniCPM-V-4_6-Q4_K_M 모델을 쓰는 기본 제공 연결이 미리 설정되어 있습니다.",
          "데스크톱 AI 페이지에 따르면 CPU, CUDA, OpenVINO 선택은 인식 모델에만 적용되고 로컬 언어 모델 추론에는 적용되지 않습니다."
        ],
        "columns": [
          "기능",
          "문서에 적힌 사용 대상"
        ],
        "rows": [
          {
            "기능": "얼굴, OCR, 분류, 검색",
            "문서에 적힌 사용 대상": "기본 포함된 AI 런타임(CPU, CUDA, OpenVINO)"
          },
          {
            "기능": "사진 분석과 태그",
            "문서에 적힌 사용 대상": "멀티모달 모델 연결(\"Smart analysis\")"
          },
          {
            "기능": "AI 채팅과 여행 일기",
            "문서에 적힌 사용 대상": "채팅 모델 연결"
          },
          {
            "기능": "\"오늘의 추억\" 캡션",
            "문서에 적힌 사용 대상": "모델 연결, 예약 실행에는 관리자 권한 필요"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보와 한계",
        "content": [
          "**프로젝트에 따르면 사진, 데이터베이스, 계정은 내가 운영하는 서버나 컴퓨터에 남으며, TrailSnap을 설치해도 사진이 개발자에게 전송되지 않습니다.** PromptQuorum은 네트워크 트래픽을 검사하지 않았습니다."
        ],
        "items": [
          "로컬 모델을 쓰면 추론 데이터가 내 기기에 남는다고 문서가 설명합니다. 외부 제공업체를 쓰면 전송되는 내용은 기능과 제공업체에 따라 다릅니다. 문서는 먼저 해당 업체의 개인정보 처리방침을 읽을 것과 로컬에 배포한 모델을 권장합니다.",
          "확인한 페이지에서는 텔레메트리에 관한 설명도, 개인정보 처리방침도, 이용약관도, 회사 이름도 찾지 못했습니다.",
          "GPU 런타임 패키지는 TrailSnap이 자동으로 고른 미러에서 내려받으며, 문서에 따르면 릴리스 서명을 검증합니다. AI 모델의 출처는 문서에 나와 있지 않습니다.",
          "README는 코드의 90% 이상을 AI 코딩 도구로 작성했다고 밝힙니다.",
          "여행 일기에 대해 중국어 README는 완료로, 영어 README는 계획 중으로 적어 서로 다릅니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "TrailSnap과 대안 비교",
        "content": [
          "아래는 비슷한 영역을 다루는 자체 호스팅 사진 라이브러리입니다."
        ],
        "columns": [
          "도구",
          "이럴 때 선택",
          "가격"
        ],
        "rows": [
          {
            "도구": "TrailSnap",
            "이럴 때 선택": "여행 기록, 발자취 지도, AI 일기가 필요하고 데스크톱 설치 프로그램도 쓰고 싶을 때",
            "가격": "무료"
          },
          {
            "도구": "[Immich](/ko/power-local-llm/immich-review)",
            "이럴 때 선택": "사진 백업용 iPhone·Android 앱이 필요할 때",
            "가격": "무료"
          },
          {
            "도구": "[PhotoPrism](/ko/power-local-llm/photoprism-review)",
            "이럴 때 선택": "서버에서 내장 로컬 라벨링과 얼굴 인식을 쓰고 싶을 때",
            "가격": "무료, 유료 멤버십 있음"
          },
          {
            "도구": "[LibrePhotos](/ko/power-local-llm/librephotos-review)",
            "이럴 때 선택": "MIT 라이선스에서 캡션, 시맨틱 검색, 지명 표시가 필요할 때",
            "가격": "무료"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "TrailSnap은 무료입니까?",
            "a": "웹사이트와 README는 AGPL-3.0의 무료 오픈소스로 설명합니다. 유료 플랜은 확인되지 않았습니다."
          },
          {
            "q": "인터넷 연결이 필요합니까?",
            "a": "처음 모델을 내려받을 때는 필요합니다. 문서는 로컬 모델이 추론 데이터를 내 기기에 둔다고 하지만, 모든 기능이 완전히 오프라인으로 되는지는 밝히지 않습니다."
          },
          {
            "q": "iPhone 앱이 있습니까?",
            "a": "없습니다. 사이트에 따르면 iOS 앱은 아직 없고, Android 앱은 TrailSnap 서버가 필요한 클라이언트입니다."
          },
          {
            "q": "AI 어시스턴트가 조작할 수 있습니까?",
            "a": "네. MCP 서비스와 명령줄 도구를 통해 가능하며, 웹사이트에 따르면 앨범 변경에는 사용자의 확인이 필요합니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": [
          "TrailSnap은 AI 검색, 여행 지도, 티켓 기록을 갖춘 자체 호스팅 사진 앨범을 원하고, 서버 구성보다 설치 프로그램이나 NAS 패키지를 선호하는 사람에게 맞습니다.",
          "유의할 점은 개인정보 처리방침과 회사 정보를 찾지 못했다는 것, 모델과 하드웨어 요구 사항이 문서화되어 있지 않다는 것, 중국어권을 우선하는 프로젝트라는 것, Android 파일이 이름에 debug가 들어간 클라이언트 전용 빌드라는 것, iOS 앱이 없다는 것입니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[GitHub](https://github.com/LC044/TrailSnap) — README, 라이선스, 릴리스, 배포 파일.",
          "[TrailSnap 웹사이트](https://trailsnap.cn/en/) — 기능, 플랫폼, 다운로드.",
          "[설치 가이드](https://trailsnap.cn/en/docs/guide/install) — 설치 프로그램, Docker, NAS 패키지.",
          "[데스크톱 AI](https://trailsnap.cn/en/docs/guide/desktop-ai-extension) — 런타임과 CPU·CUDA·OpenVINO 모드.",
          "[AI 설정](https://trailsnap.cn/en/docs/guide/settings/aisetting) — 모델 연결과 Ollama 예시.",
          "[데이터, 개인정보, 백업](https://trailsnap.cn/en/docs/guide/data-safety) — 로컬에 남는 것.",
          "[모바일 앱](https://trailsnap.cn/en/docs/guide/mobile-app)과 [다운로드 페이지](https://trailsnap.cn/en/download) — Android와 iOS 안내."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Immich 리뷰](/ko/power-local-llm/immich-review) — 모바일 앱이 있는 자체 호스팅 사진 백업.",
          "[PhotoPrism 리뷰](/ko/power-local-llm/photoprism-review) — 로컬 AI 라벨을 쓰는 사진 라이브러리.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  },
}
