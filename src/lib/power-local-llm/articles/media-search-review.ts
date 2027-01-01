// Media Search Review: Android app for offline semantic search of photos, videos, audio and documents with an on-device EmbeddingGemma 2 model
// Slug: media-search-review
// Facts read 2026-12-22 from github.com/sohamw03/media-search (README, LICENSE, AndroidManifest.xml, app/build.gradle.kts, GitHub API, releases v0.1.1 and v0.1.0, commits) and github.com/sohamw03 (public profile). The project has no website, privacy policy or terms page. Not hands-on tested, no network capture.
// Stale-project warning is OFF (release v0.1.1 on 2026-11-30; newest commit 2026-12-19 touches README and LICENSE only). No HQ flag: single maker (LICENSE: Copyright 2026 Soham Waghmare), no policy, imprint or governing law; the GitHub profile location is not a policy source.
// Locality 'local': README says the model runs on the device and that, after a one-time model download, the app never uses the network. Not a chat or LLM-chat app, so no platform roundup entry (intake step 4b applies to chat/LLM apps).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  "en": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/media-search-review-hero-en.webp",
    "title": "Media Search Review: Offline AI Search for Photos, Videos and Documents on Android",
    "seoTitle": "Media Search Review: Offline AI Search for Android",
    "intro": "Media Search is a free, Apache-2.0-licensed Android app that searches your photos, videos, audio and documents by meaning instead of file name. An embedding model, EmbeddingGemma 2, runs on the phone; you search with text, a voice clip, similar files or the live camera. According to the project, the app never uses the network after the one-time model download. This review covers the model, permissions and limits.",
    "metaDescription": "Media Search finds your photos, videos, audio and documents by meaning on Android, with an on-device model. Free, Apache-2.0. Setup and limits.",
    "twitterDescription": "Media Search review: free Apache-2.0 Android app that finds photos, videos, audio and documents by meaning with an on-device model, offline after setup per the project.",
    "audience": "Android users with a recent 64-bit ARM phone who want to search their own photos, videos, audio and documents by meaning without a cloud service, and who need the model, permission and sideloading facts.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Media Search review",
    "targetKeywords": [
      "media search review",
      "offline semantic search android",
      "android on-device photo search",
      "embeddinggemma android app",
      "search documents by meaning android"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Media Search is a free, Apache-2.0-licensed Android app that indexes your photos, videos, audio and documents with an on-device EmbeddingGemma 2 model and lets you search them by meaning; according to the project, the app never uses the network after the one-time model download.** The model is a separate download of about 462 MiB, the app needs the All files access permission, and it is distributed as an APK from GitHub, not through an app store.",
    "quickAnswerTop": {
      "en": {
        "question": "Does Media Search run its AI model on the phone?",
        "answer": "Yes, according to the project. The README says an embedding model, EmbeddingGemma 2, runs on the device, uses the GPU by default and falls back to the CPU, and that after the one-time model download the app never uses the network. The model is a file of about 462 MiB that the app downloads from Hugging Face and checks with a SHA-256 hash.",
        "bullets": [
          "Free and open source under Apache-2.0; no account is mentioned.",
          "Android 12 or later on a 64-bit ARM phone, with about 500 MiB of free storage for the model.",
          "Latest release read: 0.1.1, published on 30 November 2026."
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "Quick Answer",
        "anchor": "quick-answer"
      },
      {
        "label": "Get Media Search",
        "anchor": "get-it"
      },
      {
        "label": "How to Set Up Media Search",
        "anchor": "setup"
      },
      {
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "Hardware Requirements",
        "anchor": "hardware-requirements"
      },
      {
        "label": "What It Does",
        "anchor": "what-is-media-search"
      },
      {
        "label": "Model and Indexing",
        "anchor": "model-and-indexing"
      },
      {
        "label": "Usage Examples",
        "anchor": "usage-examples"
      },
      {
        "label": "Privacy, Permissions and Limits",
        "anchor": "privacy"
      },
      {
        "label": "Common Mistakes",
        "anchor": "common-mistakes"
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
            "text": "Media Search is a free Android app that finds your photos, videos, audio and documents by meaning, using an embedding model that, according to the project, runs on your phone."
          },
          {
            "type": "plain-terms",
            "text": "The app downloads a model once, then indexes the folders you switch on. You type a description, record a voice clip, pick similar files or point the camera, and it shows the closest matches from your own files. According to the project, it does not use the network after the model download."
          }
        ],
        "items": [
          "Free, Apache-2.0-licensed Android app for Android 12 or later on 64-bit ARM phones; the project calls the current line 0.1.x.",
          "It searches photos, videos (sampled keyframes), audio files and documents such as PDF, DOCX, XLSX, TXT, Markdown and JSON.",
          "The EmbeddingGemma 2 model is a separate download of about 462 MiB; according to the project, searching and indexing then run offline.",
          "The app needs All files access to read local folders, and the README says release builds are signed with the debug keystore by default."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Not hands-on tested: this review is based on the repository, README, releases and issue tracker, last read on 1 January 2027."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get Media Search",
        "content": [
          "**Download the APK from the GitHub releases page.** The README offers the APK directly and an Obtainium link; there is no website and no app-store listing in the README."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Website",
            "Link": "[github.com/sohamw03/media-search](https://github.com/sohamw03/media-search)"
          },
          {
            "Item": "Android download",
            "Link": "[Android download](https://github.com/sohamw03/media-search/releases/latest)"
          },
          {
            "Item": "Licence",
            "Link": "[Licence](https://github.com/sohamw03/media-search/blob/main/LICENSE)"
          },
          {
            "Item": "Documentation",
            "Link": "[Documentation](https://github.com/sohamw03/media-search#readme)"
          },
          {
            "Item": "Source code",
            "Link": "[Source code](https://github.com/sohamw03/media-search)"
          },
          {
            "Item": "Releases",
            "Link": "[Releases](https://github.com/sohamw03/media-search/releases)"
          }
        ],
        "note": "The README says the app is Apache-2.0 licensed and does not mention a paid plan. It says the code was originally extracted and adapted from the Smart Album feature of Google AI Edge Gallery."
      },
      "setup": {
        "id": "setup",
        "title": "How to Set Up Media Search",
        "content": [
          "**The order follows the [first launch steps in the README](https://github.com/sohamw03/media-search#first-launch).**"
        ],
        "numberedItems": [
          "Download the APK from the releases page and install it.",
          "Grant **All files access** so the app can browse local folders.",
          "Download the EmbeddingGemma 2 model (about 462 MiB, resumable and SHA-256 checked).",
          "Open **Media sources**, switch on the folders to index and tap **Apply**; new folders start off.",
          "Search as soon as items start indexing."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "Media Search"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "Media Search": "0.1.1"
          },
          {
            "Attribute": "Released",
            "Media Search": "30 November 2026"
          },
          {
            "Attribute": "Last updated",
            "Media Search": "Release 30 November 2026"
          },
          {
            "Attribute": "Licence",
            "Media Search": "Apache-2.0"
          },
          {
            "Attribute": "Platform",
            "Media Search": "Android 12 or later, arm64"
          },
          {
            "Attribute": "Price",
            "Media Search": "Free"
          },
          {
            "Attribute": "Maker",
            "Media Search": "Soham Waghmare (per LICENSE)"
          }
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Hardware Requirements",
        "items": [
          "Android 12 or newer on a 64-bit ARM (arm64-v8a) phone.",
          "About 500 MiB of free storage for the model, plus a few MB per 1,000 indexed items.",
          "The GPU is used by default on supported devices; older Exynos and Mali GPUs fall back to the CPU.",
          "Audio encoding runs on the CPU."
        ]
      },
      "whatIs": {
        "id": "what-is-media-search",
        "title": "What Media Search Does",
        "content": [
          "**Media Search builds a local index of your files and finds them by meaning: type a description, record a voice clip, give up to 10 example photos or documents, or use the live camera.** According to the README, photos are embedded directly, videos are sampled at 3 to 14 keyframes, and audio files are indexed in 8-second windows; the audio track of videos is ignored.",
          "The README says it reads PDF, DOCX, XLSX, TXT, Markdown and JSON documents, indexes only the first 10 pages of a PDF, and lets you switch folders on or off, export or import index files, and keep searching while indexing runs in the background."
        ]
      },
      "details": {
        "id": "model-and-indexing",
        "title": "Model and Indexing",
        "content": [
          "**The model is EmbeddingGemma 2, a file of about 462 MiB that the app downloads once and verifies by SHA-256.** According to the README, embeddings are 768-dimensional vectors stored in a local SQLite database on the phone, and the app runs on the GPU by default and switches to the CPU on older Exynos and Mali GPUs or if the GPU delegate fails.",
          "The README lists the pinned Hugging Face revision and file name for the model."
        ],
        "columns": [
          "Part",
          "What the project says"
        ],
        "rows": [
          {
            "Part": "Model",
            "What the project says": "EmbeddingGemma 2, about 462 MiB"
          },
          {
            "Part": "Download",
            "What the project says": "Once, resumable, SHA-256 checked"
          },
          {
            "Part": "Index",
            "What the project says": "Local SQLite vector store"
          },
          {
            "Part": "Compute",
            "What the project says": "GPU by default, CPU fallback"
          },
          {
            "Part": "Phone",
            "What the project says": "Android 12+, arm64-v8a"
          },
          {
            "Part": "Storage",
            "What the project says": "About 500 MiB plus a few MB per 1,000 items"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Usage Examples",
        "items": [
          "**Describe it.** Type what is in the picture or document you are looking for.",
          "**Say it.** Record a voice clip and search with it.",
          "**Find similar.** Pick up to 10 photos or documents as examples.",
          "**Point the camera.** Use live camera search to find matching files.",
          "**Move an index.** Export or import `.db` index files, or keep several and switch between them."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy, Permissions and Limits",
        "content": [
          "**According to the project, after a one-time model download the app never uses the network, and your index stays in local storage on the phone.** The project has no separate privacy policy or terms page."
        ],
        "items": [
          "The model download comes from Hugging Face when you start it; the AndroidManifest in the repository also declares the internet permission, which that download needs.",
          "The app needs All files access to browse and index local folders; the manifest also declares camera, microphone and notification permissions for live camera search, voice search and indexing progress.",
          "The README says release builds are signed with the debug keystore by default, and the app is distributed as an APK from GitHub and through Obtainium; check what you install and who published it.",
          "Limits named in the README: PDFs index only their first 10 pages, scanned pages are indexed as images, video audio tracks are ignored, and password-protected PDFs are skipped."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "items": [
          "**No folder switched on.** New folders start off, so nothing is indexed until you enable them and tap **Apply**.",
          "**Expecting speech-to-text.** The maker’s [issue tracker](https://github.com/sohamw03/media-search/issues/30) notes that voice clips are compared as audio, not transcribed.",
          "**Searching a photo by file name.** An [open issue](https://github.com/sohamw03/media-search/issues/23) says photo, video and audio file names are not searched.",
          "**Text in PDFs on Android 12 to 14.** Pages are indexed as images; text extraction needs Android 15.",
          "**Downloading on mobile data.** An [open issue](https://github.com/sohamw03/media-search/issues/27) notes there is no metered-network check."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Media Search vs. Alternatives",
        "content": [
          "These photo and file search tools are also in the directory."
        ],
        "columns": [
          "Tool",
          "Pick it when",
          "Price"
        ],
        "rows": [
          {
            "Tool": "Media Search",
            "Pick it when": "You want free on-device search of local files on an Android phone",
            "Price": "Free; Apache-2.0"
          },
          {
            "Tool": "[Immich](/power-local-llm/immich-review)",
            "Pick it when": "You want a self-hosted photo library with iPhone and Android apps",
            "Price": "Free; AGPL-3.0"
          },
          {
            "Tool": "[Ente Photos](/power-local-llm/ente-photos-review)",
            "Pick it when": "You want encrypted photo backup with optional on-device search",
            "Price": "Freemium; AGPL-3.0"
          },
          {
            "Tool": "[PixaFind](/power-local-llm/pixafind-review)",
            "Pick it when": "You want meaning-based file search on a desktop PC",
            "Price": "Freemium; proprietary"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is Media Search free?",
            "a": "Yes, according to the README: the app is Apache-2.0 licensed and no paid plan is mentioned. The model is a separate download of about 462 MiB, and the model has its own terms on its Hugging Face page."
          },
          {
            "q": "Does Media Search work offline?",
            "a": "According to the README, yes after setup: once the model is downloaded, the app never uses the network. The first start needs a connection for the model download."
          },
          {
            "q": "Which files can it search?",
            "a": "According to the README, photos, videos (sampled keyframes), audio files and PDF, DOCX, XLSX, TXT, Markdown and JSON documents. PDFs index only the first 10 pages, and the audio track of a video is ignored."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Media Search suits Android users on a recent 64-bit ARM phone who want to search their own photos, videos, audio and documents by meaning, are comfortable installing an APK from GitHub, and accept granting All files access.",
          "The reservations: it is an early 0.1.x release from a single maker, it is distributed as an APK rather than through a store, the README says release builds use the debug keystore by default, it needs a 462 MiB model download and broad file access, it is Android-only."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[GitHub repository and README](https://github.com/sohamw03/media-search) — features, requirements, model, build.",
          "[Apache-2.0 licence](https://github.com/sohamw03/media-search/blob/main/LICENSE) — licence and copyright holder.",
          "[Release 0.1.1](https://github.com/sohamw03/media-search/releases/tag/v0.1.1) — release notes and APK.",
          "[AndroidManifest.xml](https://github.com/sohamw03/media-search/blob/main/app/src/main/AndroidManifest.xml) — declared permissions.",
          "[EmbeddingGemma 2 on Hugging Face](https://huggingface.co/litert-community/embeddinggemma-2-740m-litert-lm) — model file the app downloads.",
          "[Google AI Edge Gallery](https://github.com/google-ai-edge/gallery) — project the Smart Album feature was adapted from."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Immich review](/power-local-llm/immich-review) — a self-hosted photo library with smart search.",
          "[Ente Photos review](/power-local-llm/ente-photos-review) — an encrypted photo backup with on-device search.",
          "[Local AI App Directory](/directory) — more local AI tools."
        ]
      }
    },
    "nugget": {
      "angle": "find your own photos, videos, audio and documents by meaning on the phone, by text, voice, similar files or camera",
      "fact": "The README describes offline semantic search over local photos, videos, audio and documents using text, voice, similar files or live camera; after a one-time model download the app never uses the network.",
      "sourceUrl": "https://github.com/sohamw03/media-search#readme",
      "readDate": "2027-01-01"
    },
    "originalSource": "https://github.com/sohamw03/media-search"
  },
  "de": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/media-search-review-hero-de.webp",
    "title": "Media Search Review: Offline-KI-Suche für Fotos, Videos und Dokumente auf Android",
    "seoTitle": "Media Search Review: Offline-KI-Suche für Android",
    "intro": "Media Search ist eine kostenlose, Apache-2.0-lizenzierte Android-App, die Ihre Fotos, Videos, Audiodateien und Dokumente nach Bedeutung statt nach Dateiname durchsucht. Ein Embedding-Modell, EmbeddingGemma 2, läuft auf dem Smartphone; gesucht wird per Text, Sprachaufnahme, ähnlichen Dateien oder Live-Kamera. Laut Projekt nutzt die App nach dem einmaligen Modell-Download das Netzwerk nie. Diese Rezension behandelt Modell, Berechtigungen und Grenzen.",
    "metaDescription": "Media Search findet Fotos, Videos, Audio und Dokumente auf Android nach Bedeutung, mit lokalem Modell. Kostenlos, Apache-2.0. Einrichtung und Grenzen.",
    "twitterDescription": "Media Search Review: kostenlose Apache-2.0-Android-App, die Fotos, Videos, Audio und Dokumente mit lokalem Modell nach Bedeutung findet, laut Projekt offline nach der Einrichtung.",
    "audience": "Android-Nutzer mit aktuellem 64-Bit-ARM-Smartphone, die eigene Fotos, Videos, Audiodateien und Dokumente ohne Cloud-Dienst nach Bedeutung durchsuchen wollen und Fakten zu Modell, Berechtigung und Sideloading brauchen.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Media Search review",
    "targetKeywords": [
      "media search test",
      "offline semantische suche android",
      "android foto suche auf dem gerät",
      "embeddinggemma android app",
      "dokumente nach bedeutung suchen android"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Media Search ist eine kostenlose, Apache-2.0-lizenzierte Android-App, die Ihre Fotos, Videos, Audiodateien und Dokumente mit einem lokalen EmbeddingGemma-2-Modell indiziert und nach Bedeutung durchsuchbar macht; laut Projekt nutzt die App nach dem einmaligen Modell-Download das Netzwerk nie.** Das Modell ist ein separater Download von etwa 462 MiB, die App braucht die Berechtigung „Zugriff auf alle Dateien“, und sie wird als APK von GitHub verteilt, nicht über einen App-Store.",
    "quickAnswerTop": {
      "de": {
        "question": "Läuft das KI-Modell von Media Search auf dem Smartphone?",
        "answer": "Ja, laut Projekt. Die README sagt, ein Embedding-Modell, EmbeddingGemma 2, laufe auf dem Gerät, nutze standardmäßig die GPU und weiche auf die CPU aus, und nach dem einmaligen Modell-Download nutze die App das Netzwerk nie. Das Modell ist eine Datei von etwa 462 MiB, die die App von Hugging Face lädt und per SHA-256 prüft.",
        "bullets": [
          "Kostenlos und Open Source unter Apache-2.0; ein Konto wird nicht erwähnt.",
          "Android 12 oder neuer auf einem 64-Bit-ARM-Smartphone, mit etwa 500 MiB freiem Speicher für das Modell.",
          "Zuletzt gelesenes Release: 0.1.1 vom 30. November 2026."
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "Kurzantwort",
        "anchor": "quick-answer"
      },
      {
        "label": "Media Search holen",
        "anchor": "get-it"
      },
      {
        "label": "Media Search einrichten",
        "anchor": "setup"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Hardwareanforderungen",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Was die App kann",
        "anchor": "what-is-media-search"
      },
      {
        "label": "Modell und Indexierung",
        "anchor": "model-and-indexing"
      },
      {
        "label": "Anwendungsbeispiele",
        "anchor": "usage-examples"
      },
      {
        "label": "Datenschutz, Berechtigungen und Grenzen",
        "anchor": "privacy"
      },
      {
        "label": "Häufige Fehler",
        "anchor": "common-mistakes"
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
            "text": "Media Search ist eine kostenlose Android-App, die Ihre Fotos, Videos, Audiodateien und Dokumente nach Bedeutung findet, mit einem Embedding-Modell, das laut Projekt auf Ihrem Smartphone läuft."
          },
          {
            "type": "plain-terms",
            "text": "Die App lädt einmal ein Modell und indiziert dann die Ordner, die Sie einschalten. Sie tippen eine Beschreibung, nehmen einen Sprachclip auf, wählen ähnliche Dateien oder richten die Kamera aus, und die App zeigt die nächsten Treffer aus Ihren eigenen Dateien. Laut Projekt nutzt sie nach dem Modell-Download das Netzwerk nicht."
          }
        ],
        "items": [
          "Kostenlose, Apache-2.0-lizenzierte Android-App für Android 12 oder neuer auf 64-Bit-ARM-Smartphones; das Projekt nennt die aktuelle Linie 0.1.x.",
          "Sie durchsucht Fotos, Videos (abgetastete Keyframes), Audiodateien und Dokumente wie PDF, DOCX, XLSX, TXT, Markdown und JSON.",
          "Das Modell EmbeddingGemma 2 ist ein separater Download von etwa 462 MiB; laut Projekt laufen Suche und Indexierung danach offline.",
          "Die App braucht „Zugriff auf alle Dateien“, um lokale Ordner zu lesen, und laut README werden Release-Builds standardmäßig mit dem Debug-Keystore signiert."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Nicht selbst getestet: Diese Rezension stützt sich auf Repository, README, Releases und Issue-Tracker, zuletzt gelesen am 1. Januar 2027."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Media Search holen",
        "content": [
          "**Laden Sie die APK von der GitHub-Releases-Seite.** Die README bietet die APK direkt und einen Obtainium-Link an; eine Website oder einen App-Store-Eintrag nennt die README nicht."
        ],
        "columns": [
          "Angebot",
          "Link"
        ],
        "rows": [
          {
            "Angebot": "Website",
            "Link": "[github.com/sohamw03/media-search](https://github.com/sohamw03/media-search)"
          },
          {
            "Angebot": "Android-Download",
            "Link": "[Android-Download](https://github.com/sohamw03/media-search/releases/latest)"
          },
          {
            "Angebot": "Lizenz",
            "Link": "[Lizenz](https://github.com/sohamw03/media-search/blob/main/LICENSE)"
          },
          {
            "Angebot": "Dokumentation",
            "Link": "[Dokumentation](https://github.com/sohamw03/media-search#readme)"
          },
          {
            "Angebot": "Quellcode",
            "Link": "[Quellcode](https://github.com/sohamw03/media-search)"
          },
          {
            "Angebot": "Releases",
            "Link": "[Releases](https://github.com/sohamw03/media-search/releases)"
          }
        ],
        "note": "Laut README steht die App unter der Apache-2.0-Lizenz; ein kostenpflichtiger Tarif wird nicht erwähnt. Der Code wurde laut README ursprünglich aus der Smart-Album-Funktion von Google AI Edge Gallery extrahiert und angepasst."
      },
      "setup": {
        "id": "setup",
        "title": "Media Search einrichten",
        "content": [
          "**Die Reihenfolge folgt den [ersten Schritten im README](https://github.com/sohamw03/media-search#first-launch).**"
        ],
        "numberedItems": [
          "APK von der Release-Seite laden und installieren.",
          "**Zugriff auf alle Dateien** erlauben, damit die App lokale Ordner durchsuchen kann.",
          "Das Modell EmbeddingGemma 2 laden (rund 462 MiB, fortsetzbar, SHA-256-geprüft).",
          "**Media sources** öffnen, Ordner zum Indexieren einschalten und **Apply** antippen; neue Ordner sind zunächst aus.",
          "Suchen, sobald die ersten Dateien indexiert sind."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "Media Search"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "Media Search": "0.1.1"
          },
          {
            "Merkmal": "Veröffentlicht",
            "Media Search": "30. November 2026"
          },
          {
            "Merkmal": "Zuletzt aktualisiert",
            "Media Search": "Release 30. November 2026"
          },
          {
            "Merkmal": "Lizenz",
            "Media Search": "Apache-2.0"
          },
          {
            "Merkmal": "Plattform",
            "Media Search": "Android 12 oder neuer, arm64"
          },
          {
            "Merkmal": "Preis",
            "Media Search": "Kostenlos"
          },
          {
            "Merkmal": "Hersteller",
            "Media Search": "Soham Waghmare (laut LICENSE)"
          }
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Hardwareanforderungen",
        "items": [
          "Android 12 oder neuer auf einem 64-Bit-ARM-Telefon (arm64-v8a).",
          "Rund 500 MiB freier Speicher für das Modell, dazu einige MB je 1.000 indexierte Dateien.",
          "Auf unterstützten Geräten rechnet standardmäßig die GPU; ältere Exynos- und Mali-GPUs weichen auf die CPU aus.",
          "Die Audioverarbeitung läuft auf der CPU."
        ]
      },
      "whatIs": {
        "id": "what-is-media-search",
        "title": "Was Media Search kann",
        "content": [
          "**Media Search baut einen lokalen Index Ihrer Dateien auf und findet sie nach Bedeutung: Sie tippen eine Beschreibung, nehmen einen Sprachclip auf, geben bis zu 10 Beispielfotos oder -dokumente vor oder nutzen die Live-Kamera.** Laut README werden Fotos direkt eingebettet, Videos mit 3 bis 14 Keyframes abgetastet und Audiodateien in 8-Sekunden-Fenstern indiziert; die Tonspur von Videos wird ignoriert.",
          "Laut README liest die App PDF-, DOCX-, XLSX-, TXT-, Markdown- und JSON-Dokumente, indiziert von einem PDF nur die ersten 10 Seiten und lässt Sie Ordner ein- oder ausschalten, Indexdateien exportieren oder importieren und weitersuchen, während die Indexierung im Hintergrund läuft."
        ]
      },
      "details": {
        "id": "model-and-indexing",
        "title": "Modell und Indexierung",
        "content": [
          "**Das Modell ist EmbeddingGemma 2, eine Datei von etwa 462 MiB, die die App einmal lädt und per SHA-256 prüft.** Laut README sind die Embeddings 768-dimensionale Vektoren in einer lokalen SQLite-Datenbank auf dem Smartphone, und die App läuft standardmäßig auf der GPU und wechselt auf älteren Exynos- und Mali-GPUs oder bei einem Fehler des GPU-Delegates auf die CPU.",
          "Die README nennt die festgelegte Hugging-Face-Revision und den Dateinamen des Modells."
        ],
        "columns": [
          "Teil",
          "Was das Projekt sagt"
        ],
        "rows": [
          {
            "Teil": "Modell",
            "Was das Projekt sagt": "EmbeddingGemma 2, etwa 462 MiB"
          },
          {
            "Teil": "Download",
            "Was das Projekt sagt": "Einmal, fortsetzbar, SHA-256-geprüft"
          },
          {
            "Teil": "Index",
            "Was das Projekt sagt": "Lokaler SQLite-Vektorspeicher"
          },
          {
            "Teil": "Rechnen",
            "Was das Projekt sagt": "Standardmäßig GPU, CPU als Ausweichlösung"
          },
          {
            "Teil": "Smartphone",
            "Was das Projekt sagt": "Android 12+, arm64-v8a"
          },
          {
            "Teil": "Speicher",
            "Was das Projekt sagt": "Etwa 500 MiB plus wenige MB je 1.000 Dateien"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Anwendungsbeispiele",
        "items": [
          "**Beschreiben.** Eintippen, was auf dem gesuchten Bild oder im Dokument ist.",
          "**Einsprechen.** Eine Sprachaufnahme machen und damit suchen.",
          "**Ähnliches finden.** Bis zu 10 Fotos oder Dokumente als Beispiel wählen.",
          "**Kamera nutzen.** Die Live-Kamerasuche findet passende Dateien.",
          "**Index mitnehmen.** `.db`-Indexdateien exportieren oder importieren oder mehrere anlegen und wechseln."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz, Berechtigungen und Grenzen",
        "content": [
          "**Laut Projekt nutzt die App nach dem einmaligen Modell-Download das Netzwerk nie, und Ihr Index bleibt im lokalen Speicher des Smartphones.** Eine eigene Datenschutzerklärung oder Nutzungsbedingungen hat das Projekt nicht."
        ],
        "items": [
          "Der Modell-Download kommt von Hugging Face, wenn Sie ihn starten; das AndroidManifest im Repository deklariert außerdem die Internet-Berechtigung, die dieser Download braucht.",
          "Die App braucht „Zugriff auf alle Dateien“, um lokale Ordner zu durchsuchen und zu indizieren; das Manifest deklariert außerdem Kamera-, Mikrofon- und Benachrichtigungsberechtigungen für die Live-Kamera-Suche, die Sprachsuche und den Indexierungsfortschritt.",
          "Laut README werden Release-Builds standardmäßig mit dem Debug-Keystore signiert, und die App wird als APK von GitHub und über Obtainium verteilt; prüfen Sie, was Sie installieren und wer es veröffentlicht hat.",
          "In der README genannte Grenzen: PDFs werden nur mit den ersten 10 Seiten indiziert, gescannte Seiten als Bilder, Tonspuren von Videos werden ignoriert, passwortgeschützte PDFs übersprungen."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "items": [
          "**Kein Ordner eingeschaltet.** Neue Ordner sind aus; indexiert wird erst nach dem Aktivieren und **Apply**.",
          "**Spracherkennung erwarten.** Laut [Issue-Tracker](https://github.com/sohamw03/media-search/issues/30) des Entwicklers werden Aufnahmen als Audio verglichen, nicht transkribiert.",
          "**Fotos über den Dateinamen suchen.** Laut einem [offenen Issue](https://github.com/sohamw03/media-search/issues/23) werden Dateinamen von Fotos, Videos und Audio nicht durchsucht.",
          "**PDF-Text auf Android 12 bis 14.** Seiten werden als Bilder indexiert; Textextraktion braucht Android 15.",
          "**Download über Mobilfunk.** Laut einem [offenen Issue](https://github.com/sohamw03/media-search/issues/27) gibt es keine Prüfung auf getaktete Verbindungen."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Media Search im Vergleich zu Alternativen",
        "content": [
          "Diese Foto- und Dateisuch-Tools stehen ebenfalls im Verzeichnis."
        ],
        "columns": [
          "Tool",
          "Wählen, wenn",
          "Preis"
        ],
        "rows": [
          {
            "Tool": "Media Search",
            "Wählen, wenn": "Sie eine kostenlose Suche in lokalen Dateien auf einem Android-Smartphone wollen",
            "Preis": "Kostenlos; Apache-2.0"
          },
          {
            "Tool": "[Immich](/de/power-local-llm/immich-review)",
            "Wählen, wenn": "Sie eine selbst gehostete Fotobibliothek mit iPhone- und Android-App wollen",
            "Preis": "Kostenlos; AGPL-3.0"
          },
          {
            "Tool": "[Ente Photos](/de/power-local-llm/ente-photos-review)",
            "Wählen, wenn": "Sie eine verschlüsselte Foto-Sicherung mit optionaler lokaler Suche wollen",
            "Preis": "Freemium; AGPL-3.0"
          },
          {
            "Tool": "[PixaFind](/de/power-local-llm/pixafind-review)",
            "Wählen, wenn": "Sie eine Bedeutungssuche für Dateien auf dem Desktop-PC wollen",
            "Preis": "Freemium; proprietär"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist Media Search kostenlos?",
            "a": "Ja, laut README: Die App steht unter der Apache-2.0-Lizenz, ein kostenpflichtiger Tarif wird nicht erwähnt. Das Modell ist ein separater Download von etwa 462 MiB und hat auf seiner Hugging-Face-Seite eigene Bedingungen."
          },
          {
            "q": "Funktioniert Media Search offline?",
            "a": "Laut README ja, nach der Einrichtung: Ist das Modell geladen, nutzt die App das Netzwerk nie. Der erste Start braucht eine Verbindung für den Modell-Download."
          },
          {
            "q": "Welche Dateien kann die App durchsuchen?",
            "a": "Laut README Fotos, Videos (abgetastete Keyframes), Audiodateien sowie PDF-, DOCX-, XLSX-, TXT-, Markdown- und JSON-Dokumente. PDFs werden nur mit den ersten 10 Seiten indiziert, und die Tonspur eines Videos wird ignoriert."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "Media Search eignet sich für Android-Nutzer mit aktuellem 64-Bit-ARM-Smartphone, die eigene Fotos, Videos, Audiodateien und Dokumente nach Bedeutung durchsuchen wollen, eine APK von GitHub installieren mögen und „Zugriff auf alle Dateien“ gewähren.",
          "Die Vorbehalte: Es ist ein frühes 0.1.x-Release eines einzelnen Entwicklers, es wird als APK statt über einen Store verteilt, laut README nutzen Release-Builds standardmäßig den Debug-Keystore, es braucht einen Modell-Download von 462 MiB und weitreichenden Dateizugriff, es gibt es nur für Android."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[GitHub-Repository und README](https://github.com/sohamw03/media-search) — Funktionen, Voraussetzungen, Modell, Build.",
          "[Apache-2.0-Lizenz](https://github.com/sohamw03/media-search/blob/main/LICENSE) — Lizenz und Rechteinhaber.",
          "[Release 0.1.1](https://github.com/sohamw03/media-search/releases/tag/v0.1.1) — Release-Hinweise und APK.",
          "[AndroidManifest.xml](https://github.com/sohamw03/media-search/blob/main/app/src/main/AndroidManifest.xml) — deklarierte Berechtigungen.",
          "[EmbeddingGemma 2 auf Hugging Face](https://huggingface.co/litert-community/embeddinggemma-2-740m-litert-lm) — Modelldatei, die die App lädt.",
          "[Google AI Edge Gallery](https://github.com/google-ai-edge/gallery) — Projekt, aus dem die Smart-Album-Funktion angepasst wurde."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Immich Review](/de/power-local-llm/immich-review) — eine selbst gehostete Fotobibliothek mit smarter Suche.",
          "[Ente Photos Review](/de/power-local-llm/ente-photos-review) — eine verschlüsselte Foto-Sicherung mit lokaler Suche.",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — weitere lokale KI-Tools."
        ]
      }
    }
  },
  "es": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/media-search-review-hero-es.webp",
    "title": "Reseña de Media Search: búsqueda con IA sin conexión de fotos, vídeos y documentos en Android",
    "seoTitle": "Reseña de Media Search: búsqueda con IA sin conexión",
    "intro": "Media Search es una app de Android gratuita con licencia Apache-2.0 que busca en tus fotos, vídeos, audios y documentos por significado en lugar de por nombre de archivo. Un modelo de embeddings, EmbeddingGemma 2, se ejecuta en el teléfono; buscas con texto, un clip de voz, archivos similares o la cámara en vivo. Según el proyecto, la app nunca usa la red después de la descarga única del modelo. Esta reseña cubre el modelo, los permisos y los límites.",
    "metaDescription": "Media Search encuentra fotos, vídeos, audios y documentos por significado en Android con un modelo local. Gratis, Apache-2.0. Instalación y límites.",
    "twitterDescription": "Reseña de Media Search: app Android gratuita Apache-2.0 que encuentra fotos, vídeos, audios y documentos por significado con un modelo local, sin conexión tras la configuración según el proyecto.",
    "audience": "Usuarios de Android con un teléfono ARM de 64 bits reciente que quieren buscar por significado en sus propias fotos, vídeos, audios y documentos sin un servicio en la nube, y necesitan los datos sobre modelo, permisos e instalación manual.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Media Search review",
    "targetKeywords": [
      "reseña media search",
      "búsqueda semántica sin conexión android",
      "búsqueda de fotos en el dispositivo android",
      "app embeddinggemma android",
      "buscar documentos por significado android"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Media Search es una app de Android gratuita con licencia Apache-2.0 que indexa tus fotos, vídeos, audios y documentos con un modelo EmbeddingGemma 2 en el dispositivo y permite buscarlos por significado; según el proyecto, la app nunca usa la red después de la descarga única del modelo.** El modelo es una descarga aparte de unos 462 MiB, la app necesita el permiso de acceso a todos los archivos y se distribuye como APK desde GitHub, no a través de una tienda.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Media Search ejecuta su modelo de IA en el teléfono?",
        "answer": "Sí, según el proyecto. El README dice que un modelo de embeddings, EmbeddingGemma 2, se ejecuta en el dispositivo, usa la GPU por defecto y recurre a la CPU, y que tras la descarga única del modelo la app nunca usa la red. El modelo es un archivo de unos 462 MiB que la app descarga de Hugging Face y comprueba con un hash SHA-256.",
        "bullets": [
          "Gratuita y de código abierto con licencia Apache-2.0; no se menciona ninguna cuenta.",
          "Android 12 o posterior en un teléfono ARM de 64 bits, con unos 500 MiB de almacenamiento libre para el modelo.",
          "Última versión leída: 0.1.1, publicada el 30 de noviembre de 2026."
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "Respuesta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Conseguir Media Search",
        "anchor": "get-it"
      },
      {
        "label": "Cómo instalar Media Search",
        "anchor": "setup"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Requisitos de hardware",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Qué hace",
        "anchor": "what-is-media-search"
      },
      {
        "label": "Modelo e indexación",
        "anchor": "model-and-indexing"
      },
      {
        "label": "Ejemplos de uso",
        "anchor": "usage-examples"
      },
      {
        "label": "Privacidad, permisos y límites",
        "anchor": "privacy"
      },
      {
        "label": "Errores frecuentes",
        "anchor": "common-mistakes"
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
            "text": "Media Search es una app de Android gratuita que encuentra tus fotos, vídeos, audios y documentos por significado, con un modelo de embeddings que, según el proyecto, se ejecuta en tu teléfono."
          },
          {
            "type": "plain-terms",
            "text": "La app descarga un modelo una vez y luego indexa las carpetas que actives. Escribes una descripción, grabas un clip de voz, eliges archivos similares o apuntas la cámara, y muestra las coincidencias más cercanas de tus propios archivos. Según el proyecto, no usa la red tras la descarga del modelo."
          }
        ],
        "items": [
          "App de Android gratuita con licencia Apache-2.0 para Android 12 o posterior en teléfonos ARM de 64 bits; el proyecto llama a la línea actual 0.1.x.",
          "Busca en fotos, vídeos (fotogramas clave muestreados), audios y documentos como PDF, DOCX, XLSX, TXT, Markdown y JSON.",
          "El modelo EmbeddingGemma 2 es una descarga aparte de unos 462 MiB; según el proyecto, la búsqueda y la indexación funcionan después sin conexión.",
          "La app necesita acceso a todos los archivos para leer las carpetas locales, y según el README las compilaciones de versión se firman por defecto con la clave de depuración."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Sin prueba propia: esta reseña se basa en el repositorio, el README, las versiones y las incidencias, leídos por última vez el 1 de enero de 2027."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Conseguir Media Search",
        "content": [
          "**Descarga el APK desde la página de versiones de GitHub.** El README ofrece el APK directamente y un enlace de Obtainium; no menciona un sitio web ni una ficha en una tienda de apps."
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Sitio web",
            "Enlace": "[github.com/sohamw03/media-search](https://github.com/sohamw03/media-search)"
          },
          {
            "Elemento": "Descarga para Android",
            "Enlace": "[Descarga para Android](https://github.com/sohamw03/media-search/releases/latest)"
          },
          {
            "Elemento": "Licencia",
            "Enlace": "[Licencia](https://github.com/sohamw03/media-search/blob/main/LICENSE)"
          },
          {
            "Elemento": "Documentación",
            "Enlace": "[Documentación](https://github.com/sohamw03/media-search#readme)"
          },
          {
            "Elemento": "Código fuente",
            "Enlace": "[Código fuente](https://github.com/sohamw03/media-search)"
          },
          {
            "Elemento": "Versiones",
            "Enlace": "[Versiones](https://github.com/sohamw03/media-search/releases)"
          }
        ],
        "note": "Según el README, la app tiene licencia Apache-2.0 y no menciona un plan de pago. Dice que el código se extrajo y adaptó originalmente de la función Smart Album de Google AI Edge Gallery."
      },
      "setup": {
        "id": "setup",
        "title": "Cómo instalar Media Search",
        "content": [
          "**El orden sigue los [primeros pasos del README](https://github.com/sohamw03/media-search#first-launch).**"
        ],
        "numberedItems": [
          "Descarga el APK de la página de versiones e instálalo.",
          "Concede **acceso a todos los archivos** para que la app explore las carpetas.",
          "Descarga el modelo EmbeddingGemma 2 (unos 462 MiB, reanudable y verificado con SHA-256).",
          "Abre **Media sources**, activa las carpetas a indexar y toca **Apply**; las nuevas vienen desactivadas.",
          "Busca en cuanto empiece la indexación."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Atributo",
          "Media Search"
        ],
        "rows": [
          {
            "Atributo": "Versión",
            "Media Search": "0.1.1"
          },
          {
            "Atributo": "Publicada",
            "Media Search": "30 de noviembre de 2026"
          },
          {
            "Atributo": "Última actualización",
            "Media Search": "Versión del 30 de noviembre de 2026"
          },
          {
            "Atributo": "Licencia",
            "Media Search": "Apache-2.0"
          },
          {
            "Atributo": "Plataforma",
            "Media Search": "Android 12 o posterior, arm64"
          },
          {
            "Atributo": "Precio",
            "Media Search": "Gratis"
          },
          {
            "Atributo": "Creador",
            "Media Search": "Soham Waghmare (según LICENSE)"
          }
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware",
        "items": [
          "Android 12 o superior en un teléfono ARM de 64 bits (arm64-v8a).",
          "Unos 500 MiB libres para el modelo, más unos MB por cada 1.000 elementos indexados.",
          "En dispositivos compatibles usa la GPU por defecto; las GPU Exynos y Mali antiguas pasan a la CPU.",
          "La codificación de audio se hace en la CPU."
        ]
      },
      "whatIs": {
        "id": "what-is-media-search",
        "title": "Qué hace Media Search",
        "content": [
          "**Media Search crea un índice local de tus archivos y los encuentra por significado: escribes una descripción, grabas un clip de voz, das hasta 10 fotos o documentos de ejemplo o usas la cámara en vivo.** Según el README, las fotos se incrustan directamente, los vídeos se muestrean con 3 a 14 fotogramas clave y los audios se indexan en ventanas de 8 segundos; la pista de audio de los vídeos se ignora.",
          "Según el README, lee documentos PDF, DOCX, XLSX, TXT, Markdown y JSON, indexa solo las primeras 10 páginas de un PDF y permite activar o desactivar carpetas, exportar o importar archivos de índice y seguir buscando mientras la indexación se ejecuta en segundo plano."
        ]
      },
      "details": {
        "id": "model-and-indexing",
        "title": "Modelo e indexación",
        "content": [
          "**El modelo es EmbeddingGemma 2, un archivo de unos 462 MiB que la app descarga una vez y verifica con SHA-256.** Según el README, los embeddings son vectores de 768 dimensiones guardados en una base de datos SQLite local en el teléfono, y la app se ejecuta por defecto en la GPU y cambia a la CPU en GPU Exynos y Mali antiguas o si falla el delegado de GPU.",
          "El README indica la revisión fija de Hugging Face y el nombre de archivo del modelo."
        ],
        "columns": [
          "Parte",
          "Lo que dice el proyecto"
        ],
        "rows": [
          {
            "Parte": "Modelo",
            "Lo que dice el proyecto": "EmbeddingGemma 2, unos 462 MiB"
          },
          {
            "Parte": "Descarga",
            "Lo que dice el proyecto": "Una vez, reanudable, con SHA-256"
          },
          {
            "Parte": "Índice",
            "Lo que dice el proyecto": "Almacén vectorial SQLite local"
          },
          {
            "Parte": "Cálculo",
            "Lo que dice el proyecto": "GPU por defecto, CPU de reserva"
          },
          {
            "Parte": "Teléfono",
            "Lo que dice el proyecto": "Android 12+, arm64-v8a"
          },
          {
            "Parte": "Almacenamiento",
            "Lo que dice el proyecto": "Unos 500 MiB más unos MB por cada 1000 elementos"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Ejemplos de uso",
        "items": [
          "**Descríbelo.** Escribe lo que hay en la foto o el documento que buscas.",
          "**Dilo.** Graba un clip de voz y busca con él.",
          "**Buscar parecidos.** Elige hasta 10 fotos o documentos de ejemplo.",
          "**Apunta con la cámara.** La búsqueda en vivo encuentra archivos parecidos.",
          "**Mover un índice.** Exporta o importa índices `.db`, o mantén varios y cambia entre ellos."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad, permisos y límites",
        "content": [
          "**Según el proyecto, tras la descarga única del modelo la app nunca usa la red, y tu índice permanece en el almacenamiento local del teléfono.** El proyecto no tiene una política de privacidad ni unos términos aparte."
        ],
        "items": [
          "La descarga del modelo viene de Hugging Face cuando la inicias; el AndroidManifest del repositorio también declara el permiso de internet, que esa descarga necesita.",
          "La app necesita acceso a todos los archivos para explorar e indexar carpetas locales; el manifiesto también declara permisos de cámara, micrófono y notificaciones para la búsqueda con cámara en vivo, la búsqueda por voz y el progreso de la indexación.",
          "Según el README, las compilaciones de versión se firman por defecto con la clave de depuración, y la app se distribuye como APK desde GitHub y mediante Obtainium; comprueba qué instalas y quién lo publicó.",
          "Límites que cita el README: los PDF solo indexan sus primeras 10 páginas, las páginas escaneadas se indexan como imágenes, se ignoran las pistas de audio de los vídeos y se omiten los PDF protegidos con contraseña."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores frecuentes",
        "items": [
          "**Ninguna carpeta activada.** Las nuevas vienen desactivadas: nada se indexa hasta activarlas y tocar **Apply**.",
          "**Esperar transcripción.** El [registro de incidencias](https://github.com/sohamw03/media-search/issues/30) del autor indica que la voz se compara como audio, sin transcribir.",
          "**Buscar una foto por su nombre de archivo.** Una [incidencia abierta](https://github.com/sohamw03/media-search/issues/23) indica que no se buscan los nombres de fotos, vídeos ni audios.",
          "**Texto de PDF en Android 12 a 14.** Las páginas se indexan como imágenes; la extracción requiere Android 15.",
          "**Descargar con datos móviles.** Una [incidencia abierta](https://github.com/sohamw03/media-search/issues/27) señala que no se comprueban las redes medidas."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Media Search frente a alternativas",
        "content": [
          "Estas herramientas de búsqueda de fotos y archivos también están en el directorio."
        ],
        "columns": [
          "Herramienta",
          "Elígela si",
          "Precio"
        ],
        "rows": [
          {
            "Herramienta": "Media Search",
            "Elígela si": "Quieres búsqueda gratuita en el dispositivo de archivos locales en un teléfono Android",
            "Precio": "Gratis; Apache-2.0"
          },
          {
            "Herramienta": "[Immich](/es/power-local-llm/immich-review)",
            "Elígela si": "Quieres una biblioteca de fotos autoalojada con apps para iPhone y Android",
            "Precio": "Gratis; AGPL-3.0"
          },
          {
            "Herramienta": "[Ente Photos](/es/power-local-llm/ente-photos-review)",
            "Elígela si": "Quieres copia de fotos cifrada con búsqueda opcional en el dispositivo",
            "Precio": "Freemium; AGPL-3.0"
          },
          {
            "Herramienta": "[PixaFind](/es/power-local-llm/pixafind-review)",
            "Elígela si": "Quieres búsqueda de archivos por significado en un PC de escritorio",
            "Precio": "Freemium; propietario"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Media Search es gratuita?",
            "a": "Sí, según el README: la app tiene licencia Apache-2.0 y no se menciona un plan de pago. El modelo es una descarga aparte de unos 462 MiB y tiene sus propios términos en su página de Hugging Face."
          },
          {
            "q": "¿Media Search funciona sin conexión?",
            "a": "Según el README, sí tras la configuración: una vez descargado el modelo, la app nunca usa la red. El primer arranque necesita conexión para descargar el modelo."
          },
          {
            "q": "¿Qué archivos puede buscar?",
            "a": "Según el README, fotos, vídeos (fotogramas clave muestreados), audios y documentos PDF, DOCX, XLSX, TXT, Markdown y JSON. Los PDF solo indexan las primeras 10 páginas, y la pista de audio de un vídeo se ignora."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "Media Search encaja con usuarios de Android con un teléfono ARM de 64 bits reciente que quieren buscar por significado en sus propias fotos, vídeos, audios y documentos, que se sienten cómodos instalando un APK de GitHub y que aceptan conceder acceso a todos los archivos.",
          "Las reservas: es una versión temprana 0.1.x de un único creador, se distribuye como APK y no a través de una tienda, según el README las compilaciones de versión usan por defecto la clave de depuración, necesita una descarga de modelo de 462 MiB y un acceso amplio a los archivos, es solo para Android."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Repositorio de GitHub y README](https://github.com/sohamw03/media-search) — funciones, requisitos, modelo, compilación.",
          "[Licencia Apache-2.0](https://github.com/sohamw03/media-search/blob/main/LICENSE) — licencia y titular de los derechos.",
          "[Versión 0.1.1](https://github.com/sohamw03/media-search/releases/tag/v0.1.1) — notas de la versión y APK.",
          "[AndroidManifest.xml](https://github.com/sohamw03/media-search/blob/main/app/src/main/AndroidManifest.xml) — permisos declarados.",
          "[EmbeddingGemma 2 en Hugging Face](https://huggingface.co/litert-community/embeddinggemma-2-740m-litert-lm) — archivo del modelo que descarga la app.",
          "[Google AI Edge Gallery](https://github.com/google-ai-edge/gallery) — proyecto del que se adaptó la función Smart Album."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de Immich](/es/power-local-llm/immich-review) — una biblioteca de fotos autoalojada con búsqueda inteligente.",
          "[Reseña de Ente Photos](/es/power-local-llm/ente-photos-review) — una copia de fotos cifrada con búsqueda en el dispositivo.",
          "[Directorio de apps de IA local](/es/directory) — más herramientas de IA local."
        ]
      }
    }
  },
  "fr": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/media-search-review-hero-fr.webp",
    "title": "Avis Media Search : recherche IA hors ligne de photos, vidéos et documents sur Android",
    "seoTitle": "Avis Media Search : recherche IA hors ligne",
    "intro": "Media Search est une appli Android gratuite sous licence Apache-2.0 qui cherche dans vos photos, vidéos, fichiers audio et documents par le sens plutôt que par le nom de fichier. Un modèle d’embeddings, EmbeddingGemma 2, tourne sur le téléphone ; vous cherchez par texte, extrait vocal, fichiers similaires ou caméra en direct. Selon le projet, l’appli n’utilise jamais le réseau après le téléchargement unique du modèle. Cet avis couvre le modèle, les autorisations et les limites.",
    "metaDescription": "Media Search retrouve photos, vidéos, audio et documents par le sens sur Android, avec un modèle local. Gratuit, Apache-2.0. Installation et limites.",
    "twitterDescription": "Avis Media Search : appli Android gratuite Apache-2.0 qui retrouve photos, vidéos, audio et documents par le sens avec un modèle local, hors ligne après configuration selon le projet.",
    "audience": "Utilisateurs Android avec un téléphone ARM 64 bits récent qui veulent chercher par le sens dans leurs propres photos, vidéos, fichiers audio et documents sans service cloud, et qui ont besoin des faits sur le modèle, les autorisations et l’installation manuelle.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Media Search review",
    "targetKeywords": [
      "test media search",
      "recherche sémantique hors ligne android",
      "recherche de photos sur l’appareil android",
      "appli embeddinggemma android",
      "chercher des documents par le sens android"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Media Search est une appli Android gratuite sous licence Apache-2.0 qui indexe vos photos, vidéos, fichiers audio et documents avec un modèle EmbeddingGemma 2 sur l’appareil et permet de les chercher par le sens ; selon le projet, l’appli n’utilise jamais le réseau après le téléchargement unique du modèle.** Le modèle est un téléchargement séparé d’environ 462 Mio, l’appli exige l’autorisation d’accès à tous les fichiers et elle est distribuée en APK depuis GitHub, pas via une boutique.",
    "quickAnswerTop": {
      "fr": {
        "question": "Media Search exécute-t-elle son modèle d’IA sur le téléphone ?",
        "answer": "Oui, selon le projet. Le README indique qu’un modèle d’embeddings, EmbeddingGemma 2, tourne sur l’appareil, utilise le GPU par défaut et bascule sur le CPU, et qu’après le téléchargement unique du modèle l’appli n’utilise jamais le réseau. Le modèle est un fichier d’environ 462 Mio que l’appli télécharge depuis Hugging Face et vérifie par SHA-256.",
        "bullets": [
          "Gratuite et open source sous licence Apache-2.0 ; aucun compte n’est mentionné.",
          "Android 12 ou ultérieur sur un téléphone ARM 64 bits, avec environ 500 Mio d’espace libre pour le modèle.",
          "Dernière version lue : 0.1.1, publiée le 30 novembre 2026."
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "Réponse rapide",
        "anchor": "quick-answer"
      },
      {
        "label": "Obtenir Media Search",
        "anchor": "get-it"
      },
      {
        "label": "Installer Media Search",
        "anchor": "setup"
      },
      {
        "label": "En un coup d’œil",
        "anchor": "at-a-glance"
      },
      {
        "label": "Configuration matérielle",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Ce qu’elle fait",
        "anchor": "what-is-media-search"
      },
      {
        "label": "Modèle et indexation",
        "anchor": "model-and-indexing"
      },
      {
        "label": "Exemples d’utilisation",
        "anchor": "usage-examples"
      },
      {
        "label": "Confidentialité, autorisations et limites",
        "anchor": "privacy"
      },
      {
        "label": "Erreurs fréquentes",
        "anchor": "common-mistakes"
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
            "text": "Media Search est une appli Android gratuite qui retrouve vos photos, vidéos, fichiers audio et documents par le sens, avec un modèle d’embeddings qui, selon le projet, tourne sur votre téléphone."
          },
          {
            "type": "plain-terms",
            "text": "L’appli télécharge un modèle une fois, puis indexe les dossiers que vous activez. Vous tapez une description, enregistrez un extrait vocal, choisissez des fichiers similaires ou pointez la caméra, et elle affiche les résultats les plus proches parmi vos propres fichiers. Selon le projet, elle n’utilise pas le réseau après le téléchargement du modèle."
          }
        ],
        "items": [
          "Appli Android gratuite sous licence Apache-2.0 pour Android 12 ou ultérieur sur téléphones ARM 64 bits ; le projet qualifie la version actuelle de 0.1.x.",
          "Elle cherche dans les photos, vidéos (images clés échantillonnées), fichiers audio et documents comme PDF, DOCX, XLSX, TXT, Markdown et JSON.",
          "Le modèle EmbeddingGemma 2 est un téléchargement séparé d’environ 462 Mio ; selon le projet, la recherche et l’indexation fonctionnent ensuite hors ligne.",
          "L’appli exige l’accès à tous les fichiers pour lire les dossiers locaux, et selon le README les builds de version sont signés par défaut avec la clé de débogage."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Non testée par nous : cet avis s’appuie sur le dépôt, le README, les versions et le suivi des tickets, lus pour la dernière fois le 1er janvier 2027."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir Media Search",
        "content": [
          "**Téléchargez l’APK depuis la page des versions GitHub.** Le README propose l’APK directement et un lien Obtainium ; il ne mentionne ni site web ni fiche de boutique d’applis."
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Site web",
            "Lien": "[github.com/sohamw03/media-search](https://github.com/sohamw03/media-search)"
          },
          {
            "Élément": "Téléchargement Android",
            "Lien": "[Téléchargement Android](https://github.com/sohamw03/media-search/releases/latest)"
          },
          {
            "Élément": "Licence",
            "Lien": "[Licence](https://github.com/sohamw03/media-search/blob/main/LICENSE)"
          },
          {
            "Élément": "Documentation",
            "Lien": "[Documentation](https://github.com/sohamw03/media-search#readme)"
          },
          {
            "Élément": "Code source",
            "Lien": "[Code source](https://github.com/sohamw03/media-search)"
          },
          {
            "Élément": "Versions",
            "Lien": "[Versions](https://github.com/sohamw03/media-search/releases)"
          }
        ],
        "note": "Selon le README, l’appli est sous licence Apache-2.0 et aucun forfait payant n’est mentionné. Il indique que le code a d’abord été extrait puis adapté de la fonction Smart Album de Google AI Edge Gallery."
      },
      "setup": {
        "id": "setup",
        "title": "Installer Media Search",
        "content": [
          "**L’ordre suit les [premiers pas du README](https://github.com/sohamw03/media-search#first-launch).**"
        ],
        "numberedItems": [
          "Télécharger l’APK depuis la page des versions et l’installer.",
          "Autoriser **l’accès à tous les fichiers** pour parcourir les dossiers locaux.",
          "Télécharger le modèle EmbeddingGemma 2 (environ 462 Mio, reprise possible, vérifié SHA-256).",
          "Ouvrir **Media sources**, activer les dossiers à indexer et toucher **Apply** ; les nouveaux dossiers sont désactivés.",
          "Chercher dès que l’indexation commence."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En un coup d’œil",
        "columns": [
          "Attribut",
          "Media Search"
        ],
        "rows": [
          {
            "Attribut": "Version",
            "Media Search": "0.1.1"
          },
          {
            "Attribut": "Publiée le",
            "Media Search": "30 novembre 2026"
          },
          {
            "Attribut": "Dernière mise à jour",
            "Media Search": "Version du 30 novembre 2026"
          },
          {
            "Attribut": "Licence",
            "Media Search": "Apache-2.0"
          },
          {
            "Attribut": "Plateforme",
            "Media Search": "Android 12 ou ultérieur, arm64"
          },
          {
            "Attribut": "Prix",
            "Media Search": "Gratuit"
          },
          {
            "Attribut": "Éditeur",
            "Media Search": "Soham Waghmare (selon LICENSE)"
          }
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Configuration matérielle",
        "items": [
          "Android 12 ou plus sur un téléphone ARM 64 bits (arm64-v8a).",
          "Environ 500 Mio libres pour le modèle, plus quelques Mo pour 1 000 éléments indexés.",
          "Le GPU est utilisé par défaut sur les appareils compatibles ; les anciens GPU Exynos et Mali basculent sur le CPU.",
          "L’encodage audio se fait sur le CPU."
        ]
      },
      "whatIs": {
        "id": "what-is-media-search",
        "title": "Ce que fait Media Search",
        "content": [
          "**Media Search construit un index local de vos fichiers et les retrouve par le sens : vous tapez une description, enregistrez un extrait vocal, donnez jusqu’à 10 photos ou documents d’exemple ou utilisez la caméra en direct.** Selon le README, les photos sont intégrées directement, les vidéos sont échantillonnées en 3 à 14 images clés et les fichiers audio sont indexés par fenêtres de 8 secondes ; la piste audio des vidéos est ignorée.",
          "Selon le README, l’appli lit les documents PDF, DOCX, XLSX, TXT, Markdown et JSON, n’indexe que les 10 premières pages d’un PDF et permet d’activer ou désactiver des dossiers, d’exporter ou d’importer des fichiers d’index et de continuer à chercher pendant que l’indexation tourne en arrière-plan."
        ]
      },
      "details": {
        "id": "model-and-indexing",
        "title": "Modèle et indexation",
        "content": [
          "**Le modèle est EmbeddingGemma 2, un fichier d’environ 462 Mio que l’appli télécharge une fois et vérifie par SHA-256.** Selon le README, les embeddings sont des vecteurs à 768 dimensions stockés dans une base SQLite locale sur le téléphone, et l’appli utilise le GPU par défaut et bascule sur le CPU sur les anciens GPU Exynos et Mali ou si le délégué GPU échoue.",
          "Le README indique la révision Hugging Face figée et le nom de fichier du modèle."
        ],
        "columns": [
          "Élément",
          "Ce que dit le projet"
        ],
        "rows": [
          {
            "Élément": "Modèle",
            "Ce que dit le projet": "EmbeddingGemma 2, environ 462 Mio"
          },
          {
            "Élément": "Téléchargement",
            "Ce que dit le projet": "Une fois, reprenable, vérifié SHA-256"
          },
          {
            "Élément": "Index",
            "Ce que dit le projet": "Magasin vectoriel SQLite local"
          },
          {
            "Élément": "Calcul",
            "Ce que dit le projet": "GPU par défaut, repli sur CPU"
          },
          {
            "Élément": "Téléphone",
            "Ce que dit le projet": "Android 12+, arm64-v8a"
          },
          {
            "Élément": "Stockage",
            "Ce que dit le projet": "Environ 500 Mio plus quelques Mo par 1 000 éléments"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemples d’utilisation",
        "items": [
          "**Décrire.** Saisissez ce que contient l’image ou le document recherché.",
          "**Dicter.** Enregistrez un extrait vocal et cherchez avec lui.",
          "**Trouver du similaire.** Choisissez jusqu’à 10 photos ou documents en exemple.",
          "**Viser avec la caméra.** La recherche en direct trouve les fichiers correspondants.",
          "**Déplacer un index.** Exportez ou importez des index `.db`, ou gardez-en plusieurs."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité, autorisations et limites",
        "content": [
          "**Selon le projet, après le téléchargement unique du modèle l’appli n’utilise jamais le réseau, et votre index reste dans le stockage local du téléphone.** Le projet n’a ni politique de confidentialité ni conditions d’utilisation distinctes."
        ],
        "items": [
          "Le modèle est téléchargé depuis Hugging Face quand vous le lancez ; le AndroidManifest du dépôt déclare aussi l’autorisation internet, dont ce téléchargement a besoin.",
          "L’appli exige l’accès à tous les fichiers pour parcourir et indexer les dossiers locaux ; le manifeste déclare aussi les autorisations caméra, micro et notifications pour la recherche par caméra en direct, la recherche vocale et la progression de l’indexation.",
          "Selon le README, les builds de version sont signés par défaut avec la clé de débogage, et l’appli est distribuée en APK depuis GitHub et via Obtainium ; vérifiez ce que vous installez et qui l’a publié.",
          "Limites citées par le README : les PDF n’indexent que leurs 10 premières pages, les pages numérisées sont indexées comme images, les pistes audio des vidéos sont ignorées et les PDF protégés par mot de passe sont ignorés."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs fréquentes",
        "items": [
          "**Aucun dossier activé.** Les nouveaux dossiers sont désactivés : rien n’est indexé avant activation et **Apply**.",
          "**Attendre une transcription.** Le [suivi des tickets](https://github.com/sohamw03/media-search/issues/30) du développeur précise que la voix est comparée comme son, sans transcription.",
          "**Chercher une photo par son nom de fichier.** Un [ticket ouvert](https://github.com/sohamw03/media-search/issues/23) indique que les noms des fichiers photo, vidéo et audio ne sont pas pris en compte.",
          "**Texte des PDF sur Android 12 à 14.** Les pages sont indexées comme images ; l’extraction exige Android 15.",
          "**Télécharger en données mobiles.** Un [ticket ouvert](https://github.com/sohamw03/media-search/issues/27) signale l’absence de contrôle des connexions limitées."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Media Search face aux alternatives",
        "content": [
          "Ces outils de recherche de photos et de fichiers figurent aussi dans l’annuaire."
        ],
        "columns": [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        "rows": [
          {
            "Outil": "Media Search",
            "À choisir si": "Vous voulez une recherche gratuite sur l’appareil dans vos fichiers locaux sur un téléphone Android",
            "Prix": "Gratuit ; Apache-2.0"
          },
          {
            "Outil": "[Immich](/fr/power-local-llm/immich-review)",
            "À choisir si": "Vous voulez une photothèque auto-hébergée avec applis iPhone et Android",
            "Prix": "Gratuit ; AGPL-3.0"
          },
          {
            "Outil": "[Ente Photos](/fr/power-local-llm/ente-photos-review)",
            "À choisir si": "Vous voulez une sauvegarde de photos chiffrée avec recherche facultative sur l’appareil",
            "Prix": "Freemium ; AGPL-3.0"
          },
          {
            "Outil": "[PixaFind](/fr/power-local-llm/pixafind-review)",
            "À choisir si": "Vous voulez une recherche de fichiers par le sens sur un PC de bureau",
            "Prix": "Freemium ; propriétaire"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Media Search est-elle gratuite ?",
            "a": "Oui, selon le README : l’appli est sous licence Apache-2.0 et aucun forfait payant n’est mentionné. Le modèle est un téléchargement séparé d’environ 462 Mio et a ses propres conditions sur sa page Hugging Face."
          },
          {
            "q": "Media Search fonctionne-t-elle hors ligne ?",
            "a": "Selon le README, oui après la configuration : une fois le modèle téléchargé, l’appli n’utilise jamais le réseau. Le premier lancement exige une connexion pour télécharger le modèle."
          },
          {
            "q": "Quels fichiers peut-elle chercher ?",
            "a": "Selon le README, les photos, vidéos (images clés échantillonnées), fichiers audio et documents PDF, DOCX, XLSX, TXT, Markdown et JSON. Les PDF n’indexent que les 10 premières pages, et la piste audio d’une vidéo est ignorée."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Media Search convient aux utilisateurs Android avec un téléphone ARM 64 bits récent qui veulent chercher par le sens dans leurs propres photos, vidéos, fichiers audio et documents, qui sont à l’aise pour installer un APK depuis GitHub et qui acceptent d’accorder l’accès à tous les fichiers.",
          "Les réserves : c’est une version précoce 0.1.x d’un seul auteur, distribuée en APK et non via une boutique, selon le README les builds de version utilisent par défaut la clé de débogage, elle exige un modèle de 462 Mio et un large accès aux fichiers, elle n’existe que pour Android."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Dépôt GitHub et README](https://github.com/sohamw03/media-search) — fonctions, prérequis, modèle, compilation.",
          "[Licence Apache-2.0](https://github.com/sohamw03/media-search/blob/main/LICENSE) — licence et titulaire des droits.",
          "[Version 0.1.1](https://github.com/sohamw03/media-search/releases/tag/v0.1.1) — notes de version et APK.",
          "[AndroidManifest.xml](https://github.com/sohamw03/media-search/blob/main/app/src/main/AndroidManifest.xml) — autorisations déclarées.",
          "[EmbeddingGemma 2 sur Hugging Face](https://huggingface.co/litert-community/embeddinggemma-2-740m-litert-lm) — fichier du modèle téléchargé par l’appli.",
          "[Google AI Edge Gallery](https://github.com/google-ai-edge/gallery) — projet dont la fonction Smart Album a été adaptée."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lectures associées",
        "items": [
          "[Test d’Immich](/fr/power-local-llm/immich-review) — une photothèque auto-hébergée avec recherche intelligente.",
          "[Test d’Ente Photos](/fr/power-local-llm/ente-photos-review) — une sauvegarde de photos chiffrée avec recherche sur l’appareil.",
          "[Annuaire des applis d’IA locale](/fr/directory) — d’autres outils d’IA locale."
        ]
      }
    }
  },
  "ja": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/media-search-review-hero-ja.webp",
    "title": "Media Searchレビュー：Androidで写真・動画・文書を探すオフラインAI検索",
    "seoTitle": "Media Searchレビュー：AndroidのAI検索",
    "intro": "Media Searchは、写真、動画、音声、文書をファイル名ではなく意味で検索する、無料のApache-2.0ライセンスのAndroidアプリです。埋め込みモデルのEmbeddingGemma 2がスマートフォン上で動作し、テキスト、音声クリップ、類似ファイル、ライブカメラで検索できます。プロジェクトによると、アプリは1回限りのモデルダウンロード後はネットワークを使いません。本レビューではモデル、権限、制限を扱います。",
    "metaDescription": "Media Searchは写真・動画・音声・文書を端末内モデルでオフライン意味検索する無料Apache-2.0のAndroidアプリ。権限と制限を確認済み。",
    "twitterDescription": "Media Searchレビュー：端末内モデルで写真・動画・音声・文書を意味検索する無料Apache-2.0のAndroidアプリ。プロジェクトによると設定後はオフライン。",
    "audience": "最近の64ビットARMスマートフォンで、クラウドサービスなしに自分の写真、動画、音声、文書を意味で検索したいAndroidユーザーで、モデル、権限、サイドロードの事実を知りたい方。",
    "readTime": "5分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Media Search review",
    "targetKeywords": [
      "media search レビュー",
      "android オフライン 意味検索",
      "android 端末内 写真検索",
      "embeddinggemma android アプリ",
      "android 文書 意味検索"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Media Searchは、端末内のEmbeddingGemma 2モデルで写真、動画、音声、文書をインデックス化し、意味で検索できる無料のApache-2.0ライセンスのAndroidアプリです。プロジェクトによると、アプリは1回限りのモデルダウンロード後はネットワークを使いません。** モデルは約462 MiBの別ダウンロードで、アプリには「すべてのファイルへのアクセス」権限が必要で、ストアではなくGitHubのAPKとして配布されています。",
    "quickAnswerTop": {
      "ja": {
        "question": "Media SearchのAIモデルはスマートフォン上で動きますか？",
        "answer": "プロジェクトによると、はい。READMEによれば、埋め込みモデルのEmbeddingGemma 2は端末上で動作し、既定でGPUを使い、CPUに切り替わることがあり、1回限りのモデルダウンロード後はアプリがネットワークを使いません。モデルは約462 MiBのファイルで、アプリがHugging Faceからダウンロードし、SHA-256で検証します。",
        "bullets": [
          "Apache-2.0の無料オープンソース。アカウントへの言及はありません。",
          "64ビットARMのAndroid 12以降が対象で、モデル用に約500 MiBの空き容量が必要です。",
          "確認した最新リリース：0.1.1（2026年11月30日公開）。"
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "簡単な答え",
        "anchor": "quick-answer"
      },
      {
        "label": "Media Searchの入手",
        "anchor": "get-it"
      },
      {
        "label": "Media Searchのセットアップ",
        "anchor": "setup"
      },
      {
        "label": "概要",
        "anchor": "at-a-glance"
      },
      {
        "label": "ハードウェア要件",
        "anchor": "hardware-requirements"
      },
      {
        "label": "できること",
        "anchor": "what-is-media-search"
      },
      {
        "label": "モデルとインデックス",
        "anchor": "model-and-indexing"
      },
      {
        "label": "使用例",
        "anchor": "usage-examples"
      },
      {
        "label": "プライバシー、権限、制限",
        "anchor": "privacy"
      },
      {
        "label": "よくある失敗",
        "anchor": "common-mistakes"
      },
      {
        "label": "代替アプリ",
        "anchor": "vs-alternatives"
      },
      {
        "label": "よくある質問",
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
            "text": "Media Searchは、プロジェクトによるとスマートフォン上で動く埋め込みモデルで、写真、動画、音声、文書を意味で探せる無料のAndroidアプリです。"
          },
          {
            "type": "plain-terms",
            "text": "アプリはモデルを1回ダウンロードし、オンにしたフォルダをインデックス化します。説明文の入力、音声クリップの録音、類似ファイルの選択、カメラの利用で検索すると、自分のファイルから近い結果を表示します。プロジェクトによると、モデルのダウンロード後はネットワークを使いません。"
          }
        ],
        "items": [
          "64ビットARMのAndroid 12以降向けの無料Apache-2.0アプリ。プロジェクトは現行バージョンを0.1.xとしています。",
          "写真、動画（サンプリングしたキーフレーム）、音声ファイル、PDF、DOCX、XLSX、TXT、Markdown、JSONなどの文書を検索します。",
          "EmbeddingGemma 2モデルは約462 MiBの別ダウンロードで、プロジェクトによるとその後の検索とインデックス作成はオフラインで動作します。",
          "ローカルフォルダの読み取りに「すべてのファイルへのアクセス」が必要で、READMEによるとリリースビルドは既定でデバッグキーストアで署名されます。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "実機での検証はしていません。リポジトリ、README、リリース、Issueを2027年1月1日に最終確認した内容です。"
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Media Searchの入手",
        "content": [
          "**APKはGitHubのリリースページからダウンロードします。** READMEはAPKを直接提供し、Obtainiumのリンクも案内しています。READMEにWebサイトやアプリストアの掲載はありません。"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "Webサイト",
            "リンク": "[github.com/sohamw03/media-search](https://github.com/sohamw03/media-search)"
          },
          {
            "項目": "Androidダウンロード",
            "リンク": "[Androidダウンロード](https://github.com/sohamw03/media-search/releases/latest)"
          },
          {
            "項目": "ライセンス",
            "リンク": "[ライセンス](https://github.com/sohamw03/media-search/blob/main/LICENSE)"
          },
          {
            "項目": "ドキュメント",
            "リンク": "[ドキュメント](https://github.com/sohamw03/media-search#readme)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[ソースコード](https://github.com/sohamw03/media-search)"
          },
          {
            "項目": "リリース",
            "リンク": "[リリース](https://github.com/sohamw03/media-search/releases)"
          }
        ],
        "note": "READMEによるとアプリはApache-2.0ライセンスで、有料プランへの言及はありません。コードはもともとGoogle AI Edge GalleryのSmart Album機能から抽出して改変したものだと記載されています。"
      },
      "setup": {
        "id": "setup",
        "title": "Media Searchのセットアップ",
        "content": [
          "**手順は[READMEの初回起動の手順](https://github.com/sohamw03/media-search#first-launch)に沿っています。**"
        ],
        "numberedItems": [
          "リリースページからAPKをダウンロードしてインストールします。",
          "**すべてのファイルへのアクセス**を許可します。",
          "EmbeddingGemma 2モデル（約462 MiB、再開可、SHA-256検証）をダウンロードします。",
          "**Media sources**を開き、索引化するフォルダーをオンにして**Apply**を押します。新しいフォルダーは初期状態でオフです。",
          "索引化が始まれば検索できます。"
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概要",
        "columns": [
          "項目",
          "Media Search"
        ],
        "rows": [
          {
            "項目": "バージョン",
            "Media Search": "0.1.1"
          },
          {
            "項目": "公開日",
            "Media Search": "2026年11月30日"
          },
          {
            "項目": "最終更新",
            "Media Search": "リリース 2026年11月30日"
          },
          {
            "項目": "ライセンス",
            "Media Search": "Apache-2.0"
          },
          {
            "項目": "対応",
            "Media Search": "Android 12以降、arm64"
          },
          {
            "項目": "料金",
            "Media Search": "無料"
          },
          {
            "項目": "開発元",
            "Media Search": "Soham Waghmare（LICENSEより）"
          }
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "ハードウェア要件",
        "items": [
          "Android 12以降の64ビットARM（arm64-v8a）端末。",
          "モデル用に約500 MiB、索引1,000件ごとに数MBの空きが必要です。",
          "対応端末は既定でGPUを使い、古いExynosやMali GPUではCPUに切り替わります。",
          "音声のエンコードはCPUで行います。"
        ]
      },
      "whatIs": {
        "id": "what-is-media-search",
        "title": "Media Searchでできること",
        "content": [
          "**Media Searchはファイルのローカルインデックスを作り、意味で見つけます。説明文を入力する、音声クリップを録音する、例となる写真や文書を最大10件指定する、ライブカメラを使う、といった方法があります。** READMEによると、写真はそのまま埋め込み、動画は3〜14枚のキーフレームをサンプリングし、音声ファイルは8秒ごとのウィンドウでインデックス化します。動画の音声トラックは無視されます。",
          "READMEによると、PDF、DOCX、XLSX、TXT、Markdown、JSONの文書を読み取り、PDFは最初の10ページだけをインデックス化します。フォルダのオン／オフ、インデックスファイルのエクスポート／インポート、バックグラウンドでのインデックス作成中の検索継続が可能です。"
        ]
      },
      "details": {
        "id": "model-and-indexing",
        "title": "モデルとインデックス",
        "content": [
          "**モデルはEmbeddingGemma 2で、約462 MiBのファイルをアプリが1回ダウンロードし、SHA-256で検証します。** READMEによると、埋め込みは768次元のベクトルで、スマートフォン上のローカルSQLiteデータベースに保存されます。アプリは既定でGPUで動作し、古いExynosやMali GPUの場合やGPUデリゲートが失敗した場合はCPUに切り替わります。",
          "READMEにはモデルの固定されたHugging Faceのリビジョンとファイル名が記載されています。"
        ],
        "columns": [
          "項目",
          "プロジェクトの説明"
        ],
        "rows": [
          {
            "項目": "モデル",
            "プロジェクトの説明": "EmbeddingGemma 2、約462 MiB"
          },
          {
            "項目": "ダウンロード",
            "プロジェクトの説明": "1回、再開可、SHA-256検証"
          },
          {
            "項目": "インデックス",
            "プロジェクトの説明": "ローカルSQLiteベクトルストア"
          },
          {
            "項目": "計算",
            "プロジェクトの説明": "既定はGPU、CPUに切替"
          },
          {
            "項目": "スマホ",
            "プロジェクトの説明": "Android 12以降、arm64-v8a"
          },
          {
            "項目": "容量",
            "プロジェクトの説明": "約500 MiB＋1,000件ごとに数MB"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用例",
        "items": [
          "**言葉で探す。** 探している写真や文書の内容を入力します。",
          "**声で探す。** 音声クリップを録って検索します。",
          "**似たものを探す。** 写真や文書を最大10件、例として選びます。",
          "**カメラを向ける。** ライブカメラ検索で合うファイルを探します。",
          "**索引を移す。** `.db`の索引を書き出し、読み込み、切り替えて使えます。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシー、権限、制限",
        "content": [
          "**プロジェクトによると、1回限りのモデルダウンロード後、アプリはネットワークを使わず、インデックスはスマートフォンのローカルストレージに残ります。** プロジェクトに独立したプライバシーポリシーや利用規約のページはありません。"
        ],
        "items": [
          "モデルのダウンロードは開始時にHugging Faceから行われます。リポジトリのAndroidManifestには、そのダウンロードに必要なインターネット権限も宣言されています。",
          "ローカルフォルダの閲覧とインデックス化には「すべてのファイルへのアクセス」が必要です。マニフェストには、ライブカメラ検索、音声検索、インデックス進捗のためのカメラ、マイク、通知の権限も宣言されています。",
          "READMEによるとリリースビルドは既定でデバッグキーストアで署名され、アプリはGitHubのAPKとObtainium経由で配布されます。何をインストールするか、誰が公開したかを確認してください。",
          "READMEに記載の制限：PDFは最初の10ページのみ、スキャンしたページは画像としてインデックス化、動画の音声トラックは無視、パスワード保護されたPDFはスキップされます。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくある失敗",
        "items": [
          "**フォルダーをオンにしていない。** 新しいフォルダーはオフなので、有効にして**Apply**を押すまで索引化されません。",
          "**文字起こしを期待する。** 開発者の[Issue](https://github.com/sohamw03/media-search/issues/30)によると、音声は書き起こさず音として比較されます。",
          "**写真をファイル名で探す。** [未解決のIssue](https://github.com/sohamw03/media-search/issues/23)によると、写真、動画、音声のファイル名は検索対象外です。",
          "**Android 12〜14のPDF本文。** ページは画像として索引化され、本文の抽出にはAndroid 15が必要です。",
          "**モバイル回線でダウンロード。** [未解決のIssue](https://github.com/sohamw03/media-search/issues/27)は従量制回線の確認がないと指摘しています。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Media Searchと代替アプリの比較",
        "content": [
          "次の写真・ファイル検索ツールもディレクトリに掲載しています。"
        ],
        "columns": [
          "ツール",
          "向いている人",
          "料金"
        ],
        "rows": [
          {
            "ツール": "Media Search",
            "向いている人": "Androidスマホ上でローカルファイルを無料で端末内検索したい",
            "料金": "無料、Apache-2.0"
          },
          {
            "ツール": "[Immich](/ja/power-local-llm/immich-review)",
            "向いている人": "iPhone/Android対応のセルフホスト写真ライブラリが欲しい",
            "料金": "無料、AGPL-3.0"
          },
          {
            "ツール": "[Ente Photos](/ja/power-local-llm/ente-photos-review)",
            "向いている人": "端末内検索を選べる暗号化写真バックアップが欲しい",
            "料金": "フリーミアム、AGPL-3.0"
          },
          {
            "ツール": "[PixaFind](/ja/power-local-llm/pixafind-review)",
            "向いている人": "デスクトップPCで意味によるファイル検索がしたい",
            "料金": "フリーミアム、プロプライエタリ"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Media Searchは無料ですか？",
            "a": "はい、READMEによるとアプリはApache-2.0ライセンスで、有料プランへの言及はありません。モデルは約462 MiBの別ダウンロードで、モデルにはHugging Faceのページに独自の条件があります。"
          },
          {
            "q": "Media Searchはオフラインで使えますか？",
            "a": "READMEによると、設定後は使えます。モデルをダウンロードしたあと、アプリはネットワークを使いません。初回起動時はモデルのダウンロードに接続が必要です。"
          },
          {
            "q": "どんなファイルを検索できますか？",
            "a": "READMEによると、写真、動画（サンプリングしたキーフレーム）、音声ファイル、PDF、DOCX、XLSX、TXT、Markdown、JSONの文書です。PDFは最初の10ページのみで、動画の音声トラックは無視されます。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "総評",
        "content": [
          "Media Searchは、最近の64ビットARMスマートフォンで自分の写真、動画、音声、文書を意味で検索したく、GitHubからAPKをインストールすることに抵抗がなく、「すべてのファイルへのアクセス」を許可できるAndroidユーザーに向いています。",
          "留意点：1人の開発者による初期の0.1.xリリースで、ストアではなくAPKで配布され、READMEによるとリリースビルドは既定でデバッグキーストアを使い、462 MiBのモデルのダウンロードと広いファイルアクセスが必要で、Android専用です。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "情報源",
        "items": [
          "[GitHubリポジトリとREADME](https://github.com/sohamw03/media-search) — 機能、要件、モデル、ビルド。",
          "[Apache-2.0ライセンス](https://github.com/sohamw03/media-search/blob/main/LICENSE) — ライセンスと著作権者。",
          "[リリース0.1.1](https://github.com/sohamw03/media-search/releases/tag/v0.1.1) — リリースノートとAPK。",
          "[AndroidManifest.xml](https://github.com/sohamw03/media-search/blob/main/app/src/main/AndroidManifest.xml) — 宣言されている権限。",
          "[Hugging FaceのEmbeddingGemma 2](https://huggingface.co/litert-community/embeddinggemma-2-740m-litert-lm) — アプリがダウンロードするモデルファイル。",
          "[Google AI Edge Gallery](https://github.com/google-ai-edge/gallery) — Smart Album機能の改変元プロジェクト。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Immichレビュー](/ja/power-local-llm/immich-review) — スマート検索付きのセルフホスト写真ライブラリ。",
          "[Ente Photosレビュー](/ja/power-local-llm/ente-photos-review) — 端末内検索を備えた暗号化写真バックアップ。",
          "[ローカルAIアプリディレクトリ](/ja/directory) — ほかのローカルAIツール。"
        ]
      }
    }
  },
  "zh": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/media-search-review-hero-zh.webp",
    "title": "Media Search 评测：Android 上离线 AI 搜索照片、视频和文档",
    "seoTitle": "Media Search 评测：Android 离线 AI 搜索",
    "intro": "Media Search 是一款免费的 Apache-2.0 许可 Android 应用，按含义而不是文件名搜索你的照片、视频、音频和文档。嵌入模型 EmbeddingGemma 2 在手机上运行；你可以用文字、语音片段、相似文件或实时相机搜索。据项目介绍，应用在一次性下载模型后不再使用网络。本评测介绍模型、权限与限制。",
    "metaDescription": "Media Search 是免费的 Apache-2.0 Android 应用，用本地模型离线按含义搜索照片、视频、音频和文档。已核对权限与限制。",
    "twitterDescription": "Media Search 评测：免费 Apache-2.0 Android 应用，用本地模型按含义查找照片、视频、音频和文档，据项目介绍设置后可离线使用。",
    "audience": "使用较新 64 位 ARM 手机、想在不依赖云服务的情况下按含义搜索自己的照片、视频、音频和文档的 Android 用户，需要了解模型、权限和侧载方面的事实。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Media Search review",
    "targetKeywords": [
      "media search 评测",
      "android 离线语义搜索",
      "android 本地照片搜索",
      "embeddinggemma android 应用",
      "android 按含义搜索文档"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Media Search 是一款免费的 Apache-2.0 许可 Android 应用，用设备上的 EmbeddingGemma 2 模型为你的照片、视频、音频和文档建立索引，并按含义搜索；据项目介绍，应用在一次性下载模型后不再使用网络。** 模型需要另外下载，约 462 MiB；应用需要“所有文件访问”权限，并以 APK 形式从 GitHub 分发，而不是通过应用商店。",
    "quickAnswerTop": {
      "zh": {
        "question": "Media Search 的 AI 模型在手机上运行吗？",
        "answer": "据项目介绍，是的。README 称嵌入模型 EmbeddingGemma 2 在设备上运行，默认使用 GPU，并可回退到 CPU，一次性下载模型后应用不再使用网络。模型是一个约 462 MiB 的文件，应用从 Hugging Face 下载并用 SHA-256 校验。",
        "bullets": [
          "免费开源，采用 Apache-2.0 许可；未提及账号。",
          "需要 64 位 ARM 手机上的 Android 12 或更高版本，模型需要约 500 MiB 可用存储空间。",
          "已查阅的最新版本：0.1.1，发布于 2026 年 11 月 30 日。"
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "快速回答",
        "anchor": "quick-answer"
      },
      {
        "label": "获取 Media Search",
        "anchor": "get-it"
      },
      {
        "label": "如何安装 Media Search",
        "anchor": "setup"
      },
      {
        "label": "一览",
        "anchor": "at-a-glance"
      },
      {
        "label": "硬件要求",
        "anchor": "hardware-requirements"
      },
      {
        "label": "功能",
        "anchor": "what-is-media-search"
      },
      {
        "label": "模型与索引",
        "anchor": "model-and-indexing"
      },
      {
        "label": "使用示例",
        "anchor": "usage-examples"
      },
      {
        "label": "隐私、权限与限制",
        "anchor": "privacy"
      },
      {
        "label": "常见错误",
        "anchor": "common-mistakes"
      },
      {
        "label": "替代方案",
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
            "text": "Media Search 是一款免费的 Android 应用，据项目介绍，它用在手机上运行的嵌入模型按含义查找你的照片、视频、音频和文档。"
          },
          {
            "type": "plain-terms",
            "text": "应用先一次性下载模型，然后为你开启的文件夹建立索引。你可以输入描述、录一段语音、选择相似文件或对准相机，它会从你自己的文件中显示最接近的结果。据项目介绍，下载模型后它不再使用网络。"
          }
        ],
        "items": [
          "免费的 Apache-2.0 Android 应用，适用于 64 位 ARM 手机上的 Android 12 或更高版本；项目称当前版本为 0.1.x。",
          "可搜索照片、视频（抽取关键帧）、音频文件，以及 PDF、DOCX、XLSX、TXT、Markdown 和 JSON 等文档。",
          "EmbeddingGemma 2 模型需另外下载，约 462 MiB；据项目介绍，之后的搜索和索引均可离线运行。",
          "应用需要“所有文件访问”权限来读取本地文件夹，README 称发布版构建默认使用调试密钥库签名。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "未实机测试：本评测依据代码仓库、README、版本发布和问题列表，最后读取于 2027 年 1 月 1 日。"
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取 Media Search",
        "content": [
          "**请从 GitHub 发布页下载 APK。** README 直接提供 APK 和 Obtainium 链接；README 中没有网站，也没有应用商店页面。"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "网站",
            "链接": "[github.com/sohamw03/media-search](https://github.com/sohamw03/media-search)"
          },
          {
            "项目": "Android 下载",
            "链接": "[Android 下载](https://github.com/sohamw03/media-search/releases/latest)"
          },
          {
            "项目": "许可证",
            "链接": "[许可证](https://github.com/sohamw03/media-search/blob/main/LICENSE)"
          },
          {
            "项目": "文档",
            "链接": "[文档](https://github.com/sohamw03/media-search#readme)"
          },
          {
            "项目": "源代码",
            "链接": "[源代码](https://github.com/sohamw03/media-search)"
          },
          {
            "项目": "发布页",
            "链接": "[发布页](https://github.com/sohamw03/media-search/releases)"
          }
        ],
        "note": "据 README，应用采用 Apache-2.0 许可，未提及付费方案。README 称代码最初提取并改编自 Google AI Edge Gallery 的 Smart Album 功能。"
      },
      "setup": {
        "id": "setup",
        "title": "如何安装 Media Search",
        "content": [
          "**步骤依照 [README 首次启动说明](https://github.com/sohamw03/media-search#first-launch)。**"
        ],
        "numberedItems": [
          "从版本发布页下载 APK 并安装。",
          "授予**所有文件访问**权限，让应用能浏览本地文件夹。",
          "下载 EmbeddingGemma 2 模型（约 462 MiB，可续传，经 SHA-256 校验）。",
          "打开 **Media sources**，开启要索引的文件夹并点 **Apply**；新文件夹默认关闭。",
          "索引开始后即可搜索。"
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "一览",
        "columns": [
          "属性",
          "Media Search"
        ],
        "rows": [
          {
            "属性": "版本",
            "Media Search": "0.1.1"
          },
          {
            "属性": "发布日期",
            "Media Search": "2026 年 11 月 30 日"
          },
          {
            "属性": "最近更新",
            "Media Search": "发布版 2026 年 11 月 30 日"
          },
          {
            "属性": "许可证",
            "Media Search": "Apache-2.0"
          },
          {
            "属性": "平台",
            "Media Search": "Android 12 或更高版本，arm64"
          },
          {
            "属性": "价格",
            "Media Search": "免费"
          },
          {
            "属性": "开发者",
            "Media Search": "Soham Waghmare（据 LICENSE）"
          }
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "硬件要求",
        "items": [
          "Android 12 及以上的 64 位 ARM（arm64-v8a）手机。",
          "模型约需 500 MiB 空间，每 1,000 个索引项另需几 MB。",
          "支持的设备默认用 GPU；较旧的 Exynos 和 Mali GPU 改用 CPU。",
          "音频编码在 CPU 上运行。"
        ]
      },
      "whatIs": {
        "id": "what-is-media-search",
        "title": "Media Search 的功能",
        "content": [
          "**Media Search 为你的文件建立本地索引并按含义查找：输入描述、录制语音片段、给出最多 10 张示例照片或文档，或使用实时相机。** 据 README，照片直接嵌入，视频抽取 3 到 14 个关键帧，音频文件按 8 秒窗口建立索引；视频的音轨会被忽略。",
          "据 README，它可读取 PDF、DOCX、XLSX、TXT、Markdown 和 JSON 文档，PDF 只索引前 10 页，并支持开关文件夹、导出或导入索引文件，以及在后台建立索引的同时继续搜索。"
        ]
      },
      "details": {
        "id": "model-and-indexing",
        "title": "模型与索引",
        "content": [
          "**模型是 EmbeddingGemma 2，一个约 462 MiB 的文件，应用只下载一次并用 SHA-256 校验。** 据 README，嵌入向量为 768 维，存储在手机本地的 SQLite 数据库中；应用默认在 GPU 上运行，在较旧的 Exynos 和 Mali GPU 上或 GPU 代理失败时切换到 CPU。",
          "README 列出了模型固定的 Hugging Face 版本和文件名。"
        ],
        "columns": [
          "部分",
          "项目的说法"
        ],
        "rows": [
          {
            "部分": "模型",
            "项目的说法": "EmbeddingGemma 2，约 462 MiB"
          },
          {
            "部分": "下载",
            "项目的说法": "一次，可续传，SHA-256 校验"
          },
          {
            "部分": "索引",
            "项目的说法": "本地 SQLite 向量库"
          },
          {
            "部分": "计算",
            "项目的说法": "默认 GPU，回退 CPU"
          },
          {
            "部分": "手机",
            "项目的说法": "Android 12+，arm64-v8a"
          },
          {
            "部分": "存储",
            "项目的说法": "约 500 MiB，另加每千项几 MB"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用示例",
        "items": [
          "**用文字描述。** 输入要找的照片或文档里有什么。",
          "**用语音。** 录一段语音来搜索。",
          "**查找相似。** 最多选 10 张照片或文档作为示例。",
          "**用相机。** 实时相机搜索可找出匹配的文件。",
          "**迁移索引。** 可导出、导入 `.db` 索引，也可保存多个并切换。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私、权限与限制",
        "content": [
          "**据项目介绍，一次性下载模型后应用不再使用网络，索引保存在手机的本地存储中。** 项目没有单独的隐私政策或条款页面。"
        ],
        "items": [
          "模型在你启动下载时从 Hugging Face 获取；仓库中的 AndroidManifest 还声明了该下载所需的互联网权限。",
          "应用需要“所有文件访问”权限来浏览和索引本地文件夹；清单还声明了相机、麦克风和通知权限，用于实时相机搜索、语音搜索和索引进度。",
          "据 README，发布版构建默认使用调试密钥库签名，应用以 GitHub 上的 APK 和 Obtainium 分发；请确认你安装的是什么以及发布者是谁。",
          "README 列出的限制：PDF 只索引前 10 页，扫描页按图像索引，视频音轨被忽略，受密码保护的 PDF 会被跳过。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "items": [
          "**没有开启文件夹。** 新文件夹默认关闭，开启并点 **Apply** 后才会索引。",
          "**以为会转写语音。** 开发者的[问题记录](https://github.com/sohamw03/media-search/issues/30)说明，语音按声音比较，不做转写。",
          "**按文件名找照片。** 一条[未解决问题](https://github.com/sohamw03/media-search/issues/23)指出，照片、视频和音频的文件名不参与搜索。",
          "**Android 12 至 14 上的 PDF 文字。** 页面按图片索引，提取文字需要 Android 15。",
          "**用移动网络下载。** 一条[未解决问题](https://github.com/sohamw03/media-search/issues/27)指出没有按流量计费网络的检查。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Media Search 与替代方案",
        "content": [
          "以下照片和文件搜索工具同样收录在目录中。"
        ],
        "columns": [
          "工具",
          "适合在以下情况选择",
          "价格"
        ],
        "rows": [
          {
            "工具": "Media Search",
            "适合在以下情况选择": "想在 Android 手机上免费本地搜索本机文件",
            "价格": "免费；Apache-2.0"
          },
          {
            "工具": "[Immich](/zh/power-local-llm/immich-review)",
            "适合在以下情况选择": "想要带 iPhone 和 Android 应用的自托管相册",
            "价格": "免费；AGPL-3.0"
          },
          {
            "工具": "[Ente Photos](/zh/power-local-llm/ente-photos-review)",
            "适合在以下情况选择": "想要可选设备端搜索的加密照片备份",
            "价格": "免费增值；AGPL-3.0"
          },
          {
            "工具": "[PixaFind](/zh/power-local-llm/pixafind-review)",
            "适合在以下情况选择": "想在桌面电脑上按含义搜索文件",
            "价格": "免费增值；专有"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Media Search 免费吗？",
            "a": "是的，据 README，应用采用 Apache-2.0 许可，未提及付费方案。模型需另外下载，约 462 MiB，模型在其 Hugging Face 页面上有自己的条款。"
          },
          {
            "q": "Media Search 可以离线使用吗？",
            "a": "据 README，设置完成后可以：模型下载后，应用不再使用网络。首次启动需要联网下载模型。"
          },
          {
            "q": "它可以搜索哪些文件？",
            "a": "据 README，包括照片、视频（抽取关键帧）、音频文件，以及 PDF、DOCX、XLSX、TXT、Markdown 和 JSON 文档。PDF 只索引前 10 页，视频的音轨会被忽略。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "Media Search 适合使用较新 64 位 ARM 手机、想按含义搜索自己的照片、视频、音频和文档、愿意从 GitHub 安装 APK 并能授予“所有文件访问”权限的 Android 用户。",
          "需要注意：这是单个开发者的早期 0.1.x 版本，以 APK 而非应用商店分发，据 README 发布版构建默认使用调试密钥库，需要下载 462 MiB 的模型并获得广泛的文件访问权限，仅支持 Android，"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "资料来源",
        "items": [
          "[GitHub 仓库与 README](https://github.com/sohamw03/media-search) — 功能、要求、模型、构建。",
          "[Apache-2.0 许可证](https://github.com/sohamw03/media-search/blob/main/LICENSE) — 许可证与版权持有人。",
          "[0.1.1 发布版](https://github.com/sohamw03/media-search/releases/tag/v0.1.1) — 发布说明和 APK。",
          "[AndroidManifest.xml](https://github.com/sohamw03/media-search/blob/main/app/src/main/AndroidManifest.xml) — 声明的权限。",
          "[Hugging Face 上的 EmbeddingGemma 2](https://huggingface.co/litert-community/embeddinggemma-2-740m-litert-lm) — 应用下载的模型文件。",
          "[Google AI Edge Gallery](https://github.com/google-ai-edge/gallery) — Smart Album 功能的改编来源项目。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Immich 评测](/zh/power-local-llm/immich-review) — 带智能搜索的自托管相册。",
          "[Ente Photos 评测](/zh/power-local-llm/ente-photos-review) — 带设备端搜索的加密照片备份。",
          "[本地 AI 应用目录](/zh/directory) — 更多本地 AI 工具。"
        ]
      }
    }
  },
  "pt": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/media-search-review-hero-pt.webp",
    "title": "Análise do Media Search: busca com IA offline de fotos, vídeos e documentos no Android",
    "seoTitle": "Análise do Media Search: busca com IA offline",
    "intro": "O Media Search é um app Android gratuito com licença Apache-2.0 que busca em suas fotos, vídeos, áudios e documentos pelo significado, e não pelo nome do arquivo. Um modelo de embeddings, o EmbeddingGemma 2, roda no celular; você busca por texto, clipe de voz, arquivos semelhantes ou câmera ao vivo. Segundo o projeto, o app nunca usa a rede depois do download único do modelo. Esta análise cobre o modelo, as permissões e os limites.",
    "metaDescription": "O Media Search acha fotos, vídeos, áudios e documentos pelo significado no Android, com modelo local. Grátis, Apache-2.0. Instalação e limites.",
    "twitterDescription": "Análise do Media Search: app Android gratuito Apache-2.0 que encontra fotos, vídeos, áudios e documentos por significado com um modelo local, offline após a configuração segundo o projeto.",
    "audience": "Usuários de Android com um celular ARM de 64 bits recente que querem buscar por significado em suas próprias fotos, vídeos, áudios e documentos sem um serviço em nuvem, e precisam dos fatos sobre modelo, permissões e instalação manual.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Media Search review",
    "targetKeywords": [
      "análise media search",
      "busca semântica offline android",
      "busca de fotos no dispositivo android",
      "app embeddinggemma android",
      "buscar documentos por significado android"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O Media Search é um app Android gratuito com licença Apache-2.0 que indexa suas fotos, vídeos, áudios e documentos com um modelo EmbeddingGemma 2 no dispositivo e permite buscá-los pelo significado; segundo o projeto, o app nunca usa a rede depois do download único do modelo.** O modelo é um download separado de cerca de 462 MiB, o app precisa da permissão de acesso a todos os arquivos e é distribuído como APK pelo GitHub, não por uma loja de apps.",
    "quickAnswerTop": {
      "pt": {
        "question": "O Media Search roda o modelo de IA no celular?",
        "answer": "Sim, segundo o projeto. O README diz que um modelo de embeddings, o EmbeddingGemma 2, roda no dispositivo, usa a GPU por padrão e recorre à CPU, e que depois do download único do modelo o app nunca usa a rede. O modelo é um arquivo de cerca de 462 MiB que o app baixa do Hugging Face e confere com um hash SHA-256.",
        "bullets": [
          "Gratuito e open source com licença Apache-2.0; nenhuma conta é mencionada.",
          "Android 12 ou superior em um celular ARM de 64 bits, com cerca de 500 MiB de armazenamento livre para o modelo.",
          "Última versão lida: 0.1.1, publicada em 30 de novembro de 2026."
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "Resposta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Obter o Media Search",
        "anchor": "get-it"
      },
      {
        "label": "Como instalar o Media Search",
        "anchor": "setup"
      },
      {
        "label": "Visão geral",
        "anchor": "at-a-glance"
      },
      {
        "label": "Requisitos de hardware",
        "anchor": "hardware-requirements"
      },
      {
        "label": "O que ele faz",
        "anchor": "what-is-media-search"
      },
      {
        "label": "Modelo e indexação",
        "anchor": "model-and-indexing"
      },
      {
        "label": "Exemplos de uso",
        "anchor": "usage-examples"
      },
      {
        "label": "Privacidade, permissões e limites",
        "anchor": "privacy"
      },
      {
        "label": "Erros comuns",
        "anchor": "common-mistakes"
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
            "text": "O Media Search é um app Android gratuito que encontra suas fotos, vídeos, áudios e documentos pelo significado, com um modelo de embeddings que, segundo o projeto, roda no seu celular."
          },
          {
            "type": "plain-terms",
            "text": "O app baixa um modelo uma vez e depois indexa as pastas que você ativar. Você digita uma descrição, grava um clipe de voz, escolhe arquivos semelhantes ou aponta a câmera, e ele mostra as correspondências mais próximas entre seus próprios arquivos. Segundo o projeto, ele não usa a rede depois do download do modelo."
          }
        ],
        "items": [
          "App Android gratuito com licença Apache-2.0 para Android 12 ou superior em celulares ARM de 64 bits; o projeto chama a linha atual de 0.1.x.",
          "Ele busca em fotos, vídeos (quadros-chave amostrados), áudios e documentos como PDF, DOCX, XLSX, TXT, Markdown e JSON.",
          "O modelo EmbeddingGemma 2 é um download separado de cerca de 462 MiB; segundo o projeto, a busca e a indexação funcionam depois offline.",
          "O app precisa de acesso a todos os arquivos para ler as pastas locais, e segundo o README as compilações de versão são assinadas por padrão com a chave de depuração."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Sem teste próprio: esta análise se baseia no repositório, no README, nas versões e nas issues, lidos pela última vez em 1º de janeiro de 2027."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obter o Media Search",
        "content": [
          "**Baixe o APK na página de versões do GitHub.** O README oferece o APK diretamente e um link do Obtainium; ele não menciona site nem página em loja de apps."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Site",
            "Link": "[github.com/sohamw03/media-search](https://github.com/sohamw03/media-search)"
          },
          {
            "Item": "Download para Android",
            "Link": "[Download para Android](https://github.com/sohamw03/media-search/releases/latest)"
          },
          {
            "Item": "Licença",
            "Link": "[Licença](https://github.com/sohamw03/media-search/blob/main/LICENSE)"
          },
          {
            "Item": "Documentação",
            "Link": "[Documentação](https://github.com/sohamw03/media-search#readme)"
          },
          {
            "Item": "Código-fonte",
            "Link": "[Código-fonte](https://github.com/sohamw03/media-search)"
          },
          {
            "Item": "Versões",
            "Link": "[Versões](https://github.com/sohamw03/media-search/releases)"
          }
        ],
        "note": "Segundo o README, o app tem licença Apache-2.0 e não menciona plano pago. Ele diz que o código foi originalmente extraído e adaptado do recurso Smart Album do Google AI Edge Gallery."
      },
      "setup": {
        "id": "setup",
        "title": "Como instalar o Media Search",
        "content": [
          "**A ordem segue os [primeiros passos do README](https://github.com/sohamw03/media-search#first-launch).**"
        ],
        "numberedItems": [
          "Baixe o APK na página de versões e instale.",
          "Conceda **acesso a todos os arquivos** para o app navegar pelas pastas.",
          "Baixe o modelo EmbeddingGemma 2 (cerca de 462 MiB, retomável e verificado por SHA-256).",
          "Abra **Media sources**, ative as pastas a indexar e toque em **Apply**; pastas novas vêm desligadas.",
          "Pesquise assim que a indexação começar."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Visão geral",
        "columns": [
          "Atributo",
          "Media Search"
        ],
        "rows": [
          {
            "Atributo": "Versão",
            "Media Search": "0.1.1"
          },
          {
            "Atributo": "Publicada em",
            "Media Search": "30 de novembro de 2026"
          },
          {
            "Atributo": "Última atualização",
            "Media Search": "Versão de 30 de novembro de 2026"
          },
          {
            "Atributo": "Licença",
            "Media Search": "Apache-2.0"
          },
          {
            "Atributo": "Plataforma",
            "Media Search": "Android 12 ou superior, arm64"
          },
          {
            "Atributo": "Preço",
            "Media Search": "Grátis"
          },
          {
            "Atributo": "Criador",
            "Media Search": "Soham Waghmare (segundo o LICENSE)"
          }
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware",
        "items": [
          "Android 12 ou mais novo em um celular ARM de 64 bits (arm64-v8a).",
          "Cerca de 500 MiB livres para o modelo, mais alguns MB a cada 1.000 itens indexados.",
          "Em aparelhos compatíveis a GPU é usada por padrão; GPUs Exynos e Mali antigas passam para a CPU.",
          "A codificação de áudio roda na CPU."
        ]
      },
      "whatIs": {
        "id": "what-is-media-search",
        "title": "O que o Media Search faz",
        "content": [
          "**O Media Search cria um índice local dos seus arquivos e os encontra pelo significado: você digita uma descrição, grava um clipe de voz, informa até 10 fotos ou documentos de exemplo ou usa a câmera ao vivo.** Segundo o README, as fotos são incorporadas diretamente, os vídeos são amostrados em 3 a 14 quadros-chave e os áudios são indexados em janelas de 8 segundos; a trilha de áudio dos vídeos é ignorada.",
          "Segundo o README, ele lê documentos PDF, DOCX, XLSX, TXT, Markdown e JSON, indexa só as primeiras 10 páginas de um PDF e permite ativar ou desativar pastas, exportar ou importar arquivos de índice e continuar buscando enquanto a indexação roda em segundo plano."
        ]
      },
      "details": {
        "id": "model-and-indexing",
        "title": "Modelo e indexação",
        "content": [
          "**O modelo é o EmbeddingGemma 2, um arquivo de cerca de 462 MiB que o app baixa uma vez e verifica com SHA-256.** Segundo o README, os embeddings são vetores de 768 dimensões guardados em um banco SQLite local no celular, e o app roda na GPU por padrão e muda para a CPU em GPUs Exynos e Mali mais antigas ou se o delegate de GPU falhar.",
          "O README informa a revisão fixa do Hugging Face e o nome do arquivo do modelo."
        ],
        "columns": [
          "Parte",
          "O que o projeto diz"
        ],
        "rows": [
          {
            "Parte": "Modelo",
            "O que o projeto diz": "EmbeddingGemma 2, cerca de 462 MiB"
          },
          {
            "Parte": "Download",
            "O que o projeto diz": "Uma vez, retomável, com SHA-256"
          },
          {
            "Parte": "Índice",
            "O que o projeto diz": "Armazenamento vetorial SQLite local"
          },
          {
            "Parte": "Cálculo",
            "O que o projeto diz": "GPU por padrão, CPU como reserva"
          },
          {
            "Parte": "Celular",
            "O que o projeto diz": "Android 12+, arm64-v8a"
          },
          {
            "Parte": "Armazenamento",
            "O que o projeto diz": "Cerca de 500 MiB mais alguns MB por 1.000 itens"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemplos de uso",
        "items": [
          "**Descreva.** Digite o que aparece na foto ou no documento procurado.",
          "**Fale.** Grave um clipe de voz e pesquise com ele.",
          "**Achar parecidos.** Escolha até 10 fotos ou documentos como exemplo.",
          "**Aponte a câmera.** A busca ao vivo encontra arquivos parecidos.",
          "**Levar um índice.** Exporte ou importe índices `.db`, ou mantenha vários e alterne."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade, permissões e limites",
        "content": [
          "**Segundo o projeto, depois do download único do modelo o app nunca usa a rede, e seu índice fica no armazenamento local do celular.** O projeto não tem política de privacidade nem termos separados."
        ],
        "items": [
          "O download do modelo vem do Hugging Face quando você o inicia; o AndroidManifest do repositório também declara a permissão de internet, de que esse download precisa.",
          "O app precisa de acesso a todos os arquivos para navegar e indexar pastas locais; o manifesto também declara permissões de câmera, microfone e notificações para a busca com câmera ao vivo, a busca por voz e o progresso da indexação.",
          "Segundo o README, as compilações de versão são assinadas por padrão com a chave de depuração, e o app é distribuído como APK pelo GitHub e pelo Obtainium; confira o que você instala e quem publicou.",
          "Limites citados no README: os PDFs indexam só as 10 primeiras páginas, páginas digitalizadas são indexadas como imagens, trilhas de áudio de vídeos são ignoradas e PDFs protegidos por senha são pulados."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "items": [
          "**Nenhuma pasta ativada.** Pastas novas vêm desligadas: nada é indexado antes de ativar e tocar em **Apply**.",
          "**Esperar transcrição.** O [registro de issues](https://github.com/sohamw03/media-search/issues/30) do autor informa que a voz é comparada como áudio, sem transcrição.",
          "**Buscar uma foto pelo nome do arquivo.** Uma [issue aberta](https://github.com/sohamw03/media-search/issues/23) diz que nomes de fotos, vídeos e áudios não são pesquisados.",
          "**Texto de PDF no Android 12 a 14.** As páginas são indexadas como imagens; a extração exige Android 15.",
          "**Baixar em dados móveis.** Uma [issue aberta](https://github.com/sohamw03/media-search/issues/27) aponta que não há verificação de rede tarifada."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Media Search e alternativas",
        "content": [
          "Estas ferramentas de busca de fotos e arquivos também estão no diretório."
        ],
        "columns": [
          "Ferramenta",
          "Escolha se",
          "Preço"
        ],
        "rows": [
          {
            "Ferramenta": "Media Search",
            "Escolha se": "Você quer busca gratuita no dispositivo em arquivos locais de um celular Android",
            "Preço": "Grátis; Apache-2.0"
          },
          {
            "Ferramenta": "[Immich](/pt/power-local-llm/immich-review)",
            "Escolha se": "Você quer uma biblioteca de fotos auto-hospedada com apps para iPhone e Android",
            "Preço": "Grátis; AGPL-3.0"
          },
          {
            "Ferramenta": "[Ente Photos](/pt/power-local-llm/ente-photos-review)",
            "Escolha se": "Você quer backup de fotos criptografado com busca opcional no dispositivo",
            "Preço": "Freemium; AGPL-3.0"
          },
          {
            "Ferramenta": "[PixaFind](/pt/power-local-llm/pixafind-review)",
            "Escolha se": "Você quer busca de arquivos por significado em um PC de mesa",
            "Preço": "Freemium; proprietário"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Media Search é gratuito?",
            "a": "Sim, segundo o README: o app tem licença Apache-2.0 e não menciona plano pago. O modelo é um download separado de cerca de 462 MiB e tem termos próprios na página dele no Hugging Face."
          },
          {
            "q": "O Media Search funciona offline?",
            "a": "Segundo o README, sim depois da configuração: uma vez baixado o modelo, o app nunca usa a rede. A primeira inicialização precisa de conexão para baixar o modelo."
          },
          {
            "q": "Quais arquivos ele consegue buscar?",
            "a": "Segundo o README, fotos, vídeos (quadros-chave amostrados), áudios e documentos PDF, DOCX, XLSX, TXT, Markdown e JSON. Os PDFs indexam só as 10 primeiras páginas, e a trilha de áudio de um vídeo é ignorada."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O Media Search serve para usuários de Android com um celular ARM de 64 bits recente que querem buscar por significado em suas próprias fotos, vídeos, áudios e documentos, que se sentem à vontade para instalar um APK do GitHub e que aceitam conceder acesso a todos os arquivos.",
          "As ressalvas: é uma versão inicial 0.1.x de um único criador, distribuída como APK e não por uma loja, segundo o README as compilações de versão usam por padrão a chave de depuração, exige o download de um modelo de 462 MiB e amplo acesso a arquivos, é só para Android."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Repositório do GitHub e README](https://github.com/sohamw03/media-search) — funções, requisitos, modelo, compilação.",
          "[Licença Apache-2.0](https://github.com/sohamw03/media-search/blob/main/LICENSE) — licença e titular dos direitos.",
          "[Versão 0.1.1](https://github.com/sohamw03/media-search/releases/tag/v0.1.1) — notas da versão e APK.",
          "[AndroidManifest.xml](https://github.com/sohamw03/media-search/blob/main/app/src/main/AndroidManifest.xml) — permissões declaradas.",
          "[EmbeddingGemma 2 no Hugging Face](https://huggingface.co/litert-community/embeddinggemma-2-740m-litert-lm) — arquivo do modelo que o app baixa.",
          "[Google AI Edge Gallery](https://github.com/google-ai-edge/gallery) — projeto do qual o recurso Smart Album foi adaptado."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Análise do Immich](/pt/power-local-llm/immich-review) — uma biblioteca de fotos auto-hospedada com busca inteligente.",
          "[Análise do Ente Photos](/pt/power-local-llm/ente-photos-review) — um backup de fotos criptografado com busca no dispositivo.",
          "[Diretório de apps de IA local](/pt/directory) — mais ferramentas de IA local."
        ]
      }
    }
  },
  "ar": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/media-search-review-hero-ar.webp",
    "title": "مراجعة Media Search: بحث بالذكاء الاصطناعي دون اتصال في الصور والفيديو والمستندات على Android",
    "seoTitle": "مراجعة Media Search: بحث ذكي دون اتصال لـ Android",
    "intro": "Media Search تطبيق Android مجاني برخصة Apache-2.0 يبحث في صورك ومقاطع الفيديو والملفات الصوتية والمستندات بحسب المعنى لا باسم الملف. يعمل نموذج تضمين هو EmbeddingGemma 2 على الهاتف؛ وتبحث بالنص أو بمقطع صوتي أو بملفات مشابهة أو بالكاميرا المباشرة. بحسب المشروع، لا يستخدم التطبيق الشبكة بعد التنزيل لمرة واحدة للنموذج. تتناول هذه المراجعة النموذج والأذونات والحدود.",
    "metaDescription": "Media Search تطبيق Android مجاني برخصة Apache-2.0 للبحث بالمعنى في الصور والفيديو والصوت والمستندات دون اتصال بنموذج محلي. الأذونات والحدود مراجَعة.",
    "twitterDescription": "مراجعة Media Search: تطبيق Android مجاني برخصة Apache-2.0 يجد الصور والفيديو والصوت والمستندات بالمعنى بنموذج محلي، ودون اتصال بعد الإعداد بحسب المشروع.",
    "audience": "مستخدمو Android بهواتف ARM حديثة بمعالج 64 بت الذين يريدون البحث بالمعنى في صورهم ومقاطعهم وملفاتهم الصوتية ومستنداتهم دون خدمة سحابية، ويحتاجون إلى حقائق النموذج والأذونات والتثبيت اليدوي.",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Media Search review",
    "targetKeywords": [
      "مراجعة media search",
      "بحث دلالي دون اتصال android",
      "بحث الصور على الجهاز android",
      "تطبيق embeddinggemma android",
      "البحث في المستندات بالمعنى android"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Media Search تطبيق Android مجاني برخصة Apache-2.0 يفهرس صورك ومقاطع الفيديو والملفات الصوتية والمستندات بنموذج EmbeddingGemma 2 على الجهاز ويتيح البحث فيها بالمعنى؛ بحسب المشروع، لا يستخدم التطبيق الشبكة بعد التنزيل لمرة واحدة للنموذج.** النموذج تنزيل منفصل بحجم نحو 462 MiB، ويحتاج التطبيق إلى إذن الوصول إلى جميع الملفات، ويُوزَّع بصيغة APK من GitHub لا عبر متجر تطبيقات.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يشغّل Media Search نموذج الذكاء الاصطناعي على الهاتف؟",
        "answer": "نعم، بحسب المشروع. يقول README إن نموذج التضمين EmbeddingGemma 2 يعمل على الجهاز، ويستخدم وحدة GPU افتراضيًا ويعود إلى وحدة CPU، وإن التطبيق لا يستخدم الشبكة أبدًا بعد التنزيل لمرة واحدة للنموذج. والنموذج ملف بحجم نحو 462 MiB ينزّله التطبيق من Hugging Face ويتحقق منه بتجزئة SHA-256.",
        "bullets": [
          "مجاني ومفتوح المصدر برخصة Apache-2.0؛ ولا يُذكر حساب.",
          "يتطلب Android 12 أو أحدث على هاتف ARM بمعالج 64 بت، ونحو 500 MiB من المساحة الحرة للنموذج.",
          "آخر إصدار اطلعنا عليه: 0.1.1، نُشر في 30 نوفمبر 2026."
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "إجابة سريعة",
        "anchor": "quick-answer"
      },
      {
        "label": "الحصول على Media Search",
        "anchor": "get-it"
      },
      {
        "label": "كيفية إعداد Media Search",
        "anchor": "setup"
      },
      {
        "label": "لمحة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "متطلبات العتاد",
        "anchor": "hardware-requirements"
      },
      {
        "label": "ما الذي يفعله",
        "anchor": "what-is-media-search"
      },
      {
        "label": "النموذج والفهرسة",
        "anchor": "model-and-indexing"
      },
      {
        "label": "أمثلة الاستخدام",
        "anchor": "usage-examples"
      },
      {
        "label": "الخصوصية والأذونات والحدود",
        "anchor": "privacy"
      },
      {
        "label": "أخطاء شائعة",
        "anchor": "common-mistakes"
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
            "text": "Media Search تطبيق Android مجاني يجد صورك ومقاطع الفيديو والملفات الصوتية والمستندات بالمعنى، بنموذج تضمين يعمل على هاتفك بحسب المشروع."
          },
          {
            "type": "plain-terms",
            "text": "ينزّل التطبيق نموذجًا مرة واحدة ثم يفهرس المجلدات التي تشغّلها. تكتب وصفًا أو تسجّل مقطعًا صوتيًا أو تختار ملفات مشابهة أو توجّه الكاميرا، فيعرض أقرب النتائج من ملفاتك أنت. بحسب المشروع، لا يستخدم الشبكة بعد تنزيل النموذج."
          }
        ],
        "items": [
          "تطبيق Android مجاني برخصة Apache-2.0 لنظام Android 12 أو أحدث على هواتف ARM بمعالج 64 بت؛ ويسمّي المشروع الخط الحالي 0.1.x.",
          "يبحث في الصور والفيديو (إطارات رئيسية مأخوذة بعينات) والملفات الصوتية والمستندات مثل PDF وDOCX وXLSX وTXT وMarkdown وJSON.",
          "نموذج EmbeddingGemma 2 تنزيل منفصل بحجم نحو 462 MiB؛ وبحسب المشروع يعمل البحث والفهرسة بعده دون اتصال.",
          "يحتاج التطبيق إلى إذن الوصول إلى جميع الملفات لقراءة المجلدات المحلية، ويقول README إن إصدارات النشر تُوقَّع افتراضيًا بمخزن مفاتيح التنقيح."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "لم نختبره بأنفسنا: تستند المراجعة إلى المستودع وREADME والإصدارات وسجل المشكلات، وقُرئت آخر مرة في 1 يناير 2027."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على Media Search",
        "content": [
          "**نزّل ملف APK من صفحة الإصدارات على GitHub.** يقدّم README ملف APK مباشرة ورابط Obtainium؛ ولا يذكر موقعًا إلكترونيًا ولا صفحة في متجر تطبيقات."
        ],
        "columns": [
          "العنصر",
          "الرابط"
        ],
        "rows": [
          {
            "العنصر": "الموقع",
            "الرابط": "[github.com/sohamw03/media-search](https://github.com/sohamw03/media-search)"
          },
          {
            "العنصر": "تنزيل Android",
            "الرابط": "[تنزيل Android](https://github.com/sohamw03/media-search/releases/latest)"
          },
          {
            "العنصر": "الرخصة",
            "الرابط": "[الرخصة](https://github.com/sohamw03/media-search/blob/main/LICENSE)"
          },
          {
            "العنصر": "التوثيق",
            "الرابط": "[التوثيق](https://github.com/sohamw03/media-search#readme)"
          },
          {
            "العنصر": "الشيفرة المصدرية",
            "الرابط": "[الشيفرة المصدرية](https://github.com/sohamw03/media-search)"
          },
          {
            "العنصر": "الإصدارات",
            "الرابط": "[الإصدارات](https://github.com/sohamw03/media-search/releases)"
          }
        ],
        "note": "بحسب README، التطبيق برخصة Apache-2.0 ولا يذكر خطة مدفوعة. ويقول إن الشيفرة استُخرجت أصلًا وعُدّلت من ميزة Smart Album في Google AI Edge Gallery."
      },
      "setup": {
        "id": "setup",
        "title": "كيفية إعداد Media Search",
        "content": [
          "**الترتيب يتبع [خطوات التشغيل الأول في README](https://github.com/sohamw03/media-search#first-launch).**"
        ],
        "numberedItems": [
          "نزّل ملف APK من صفحة الإصدارات وثبّته.",
          "امنح **الوصول إلى جميع الملفات** ليتصفح التطبيق المجلدات.",
          "نزّل نموذج EmbeddingGemma 2 (نحو 462 MiB، قابل للاستئناف ومتحقق بـ SHA-256).",
          "افتح **Media sources** وفعّل المجلدات المراد فهرستها واضغط **Apply**؛ المجلدات الجديدة معطلة.",
          "ابحث بمجرد بدء الفهرسة."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "لمحة سريعة",
        "columns": [
          "الخاصية",
          "Media Search"
        ],
        "rows": [
          {
            "الخاصية": "الإصدار",
            "Media Search": "0.1.1"
          },
          {
            "الخاصية": "تاريخ النشر",
            "Media Search": "30 نوفمبر 2026"
          },
          {
            "الخاصية": "آخر تحديث",
            "Media Search": "إصدار 30 نوفمبر 2026"
          },
          {
            "الخاصية": "الرخصة",
            "Media Search": "Apache-2.0"
          },
          {
            "الخاصية": "المنصة",
            "Media Search": "Android 12 أو أحدث، arm64"
          },
          {
            "الخاصية": "السعر",
            "Media Search": "مجاني"
          },
          {
            "الخاصية": "الجهة المطوِّرة",
            "Media Search": "Soham Waghmare (بحسب LICENSE)"
          }
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "متطلبات العتاد",
        "items": [
          "Android 12 أو أحدث على هاتف ARM بمعمارية 64 بت (arm64-v8a).",
          "نحو 500 MiB للنموذج، مع بضعة ميغابايت لكل 1000 عنصر مفهرس.",
          "يُستخدم GPU افتراضيًا على الأجهزة المدعومة، وتنتقل معالجات Exynos وMali الأقدم إلى CPU.",
          "ترميز الصوت يعمل على CPU."
        ]
      },
      "whatIs": {
        "id": "what-is-media-search",
        "title": "ما الذي يفعله Media Search",
        "content": [
          "**يبني Media Search فهرسًا محليًا لملفاتك ويجدها بالمعنى: تكتب وصفًا، أو تسجّل مقطعًا صوتيًا، أو تعطيه حتى 10 صور أو مستندات نموذجية، أو تستخدم الكاميرا المباشرة.** بحسب README، تُضمَّن الصور مباشرة، وتُؤخذ من مقاطع الفيديو عينات من 3 إلى 14 إطارًا رئيسيًا، وتُفهرس الملفات الصوتية في نوافذ مدة كل منها 8 ثوانٍ؛ ويُتجاهل المسار الصوتي في الفيديو.",
          "بحسب README، يقرأ مستندات PDF وDOCX وXLSX وTXT وMarkdown وJSON، ويفهرس أول 10 صفحات فقط من ملف PDF، ويتيح تشغيل المجلدات أو إيقافها وتصدير ملفات الفهرس أو استيرادها ومواصلة البحث أثناء عمل الفهرسة في الخلفية."
        ]
      },
      "details": {
        "id": "model-and-indexing",
        "title": "النموذج والفهرسة",
        "content": [
          "**النموذج هو EmbeddingGemma 2، ملف بحجم نحو 462 MiB ينزّله التطبيق مرة واحدة ويتحقق منه بـ SHA-256.** بحسب README، التضمينات متجهات من 768 بُعدًا مخزنة في قاعدة بيانات SQLite محلية على الهاتف، ويعمل التطبيق على GPU افتراضيًا ويتحول إلى CPU على وحدات Exynos وMali الأقدم أو عند فشل مفوّض GPU.",
          "ويذكر README مراجعة Hugging Face الثابتة واسم ملف النموذج."
        ],
        "columns": [
          "الجزء",
          "ما يقوله المشروع"
        ],
        "rows": [
          {
            "الجزء": "النموذج",
            "ما يقوله المشروع": "EmbeddingGemma 2، نحو 462 MiB"
          },
          {
            "الجزء": "التنزيل",
            "ما يقوله المشروع": "مرة واحدة، قابل للاستئناف، SHA-256"
          },
          {
            "الجزء": "الفهرس",
            "ما يقوله المشروع": "مخزن متجهات SQLite محلي"
          },
          {
            "الجزء": "الحوسبة",
            "ما يقوله المشروع": "GPU افتراضيًا، CPU احتياطًا"
          },
          {
            "الجزء": "الهاتف",
            "ما يقوله المشروع": "Android 12+، arm64-v8a"
          },
          {
            "الجزء": "التخزين",
            "ما يقوله المشروع": "نحو 500 MiB وبضعة MB لكل 1000 عنصر"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "أمثلة الاستخدام",
        "items": [
          "**صِف.** اكتب ما في الصورة أو المستند الذي تبحث عنه.",
          "**تحدّث.** سجّل مقطعًا صوتيًا وابحث به.",
          "**ابحث عن المشابه.** اختر حتى 10 صور أو مستندات مثالًا.",
          "**وجّه الكاميرا.** يجد البحث المباشر الملفات المطابقة.",
          "**انقل الفهرس.** صدّر أو استورد ملفات `.db` أو احتفظ بعدة فهارس."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية والأذونات والحدود",
        "content": [
          "**بحسب المشروع، لا يستخدم التطبيق الشبكة أبدًا بعد التنزيل لمرة واحدة للنموذج، ويبقى فهرسك في التخزين المحلي للهاتف.** ليس للمشروع سياسة خصوصية أو صفحة شروط مستقلة."
        ],
        "items": [
          "يأتي تنزيل النموذج من Hugging Face عند بدئه؛ ويعلن AndroidManifest في المستودع أيضًا إذن الإنترنت الذي يحتاجه ذلك التنزيل.",
          "يحتاج التطبيق إلى إذن الوصول إلى جميع الملفات لتصفح المجلدات المحلية وفهرستها؛ ويعلن البيان أيضًا أذونات الكاميرا والميكروفون والإشعارات للبحث بالكاميرا المباشرة والبحث الصوتي وتقدم الفهرسة.",
          "بحسب README، تُوقَّع إصدارات النشر افتراضيًا بمخزن مفاتيح التنقيح، ويُوزَّع التطبيق بصيغة APK من GitHub وعبر Obtainium؛ تحقق مما تثبّته ومن ناشره.",
          "الحدود المذكورة في README: تُفهرس ملفات PDF أول 10 صفحات فقط، وتُفهرس الصفحات الممسوحة ضوئيًا كصور، وتُتجاهل المسارات الصوتية في الفيديو، وتُتخطى ملفات PDF المحمية بكلمة مرور."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "items": [
          "**عدم تفعيل أي مجلد.** المجلدات الجديدة معطلة، ولا يُفهرس شيء قبل تفعيلها والضغط على **Apply**.",
          "**توقع تحويل الكلام إلى نص.** يذكر [سجل المشكلات](https://github.com/sohamw03/media-search/issues/30) لدى المطوّر أن الصوت يُقارن كصوت دون تفريغ.",
          "**البحث عن صورة باسم ملفها.** تفيد [مشكلة مفتوحة](https://github.com/sohamw03/media-search/issues/23) بأن أسماء ملفات الصور والفيديو والصوت لا يشملها البحث.",
          "**نص PDF على Android 12 إلى 14.** تُفهرس الصفحات كصور، واستخراج النص يتطلب Android 15.",
          "**التنزيل عبر بيانات الهاتف.** تشير [مشكلة مفتوحة](https://github.com/sohamw03/media-search/issues/27) إلى غياب فحص الشبكات المحدودة."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Media Search مقابل البدائل",
        "content": [
          "أدوات البحث عن الصور والملفات هذه موجودة أيضًا في الدليل."
        ],
        "columns": [
          "الأداة",
          "اخترها عندما",
          "السعر"
        ],
        "rows": [
          {
            "الأداة": "Media Search",
            "اخترها عندما": "تريد بحثًا مجانيًا على الجهاز في الملفات المحلية على هاتف Android",
            "السعر": "مجاني؛ Apache-2.0"
          },
          {
            "الأداة": "[Immich](/ar/power-local-llm/immich-review)",
            "اخترها عندما": "تريد مكتبة صور مستضافة ذاتيًا بتطبيقين لـ iPhone وAndroid",
            "السعر": "مجاني؛ AGPL-3.0"
          },
          {
            "الأداة": "[Ente Photos](/ar/power-local-llm/ente-photos-review)",
            "اخترها عندما": "تريد نسخًا احتياطيًا مشفرًا للصور مع بحث اختياري على الجهاز",
            "السعر": "فريميوم؛ AGPL-3.0"
          },
          {
            "الأداة": "[PixaFind](/ar/power-local-llm/pixafind-review)",
            "اخترها عندما": "تريد بحثًا بالمعنى في الملفات على حاسوب مكتبي",
            "السعر": "فريميوم؛ مملوك"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل Media Search مجاني؟",
            "a": "نعم، بحسب README: التطبيق برخصة Apache-2.0 ولا يُذكر أي خطة مدفوعة. والنموذج تنزيل منفصل بحجم نحو 462 MiB وله شروطه الخاصة في صفحته على Hugging Face."
          },
          {
            "q": "هل يعمل Media Search دون اتصال؟",
            "a": "بحسب README، نعم بعد الإعداد: متى نُزّل النموذج لا يستخدم التطبيق الشبكة أبدًا. ويحتاج التشغيل الأول إلى اتصال لتنزيل النموذج."
          },
          {
            "q": "ما الملفات التي يستطيع البحث فيها؟",
            "a": "بحسب README: الصور والفيديو (إطارات رئيسية مأخوذة بعينات) والملفات الصوتية ومستندات PDF وDOCX وXLSX وTXT وMarkdown وJSON. وتُفهرس ملفات PDF أول 10 صفحات فقط، ويُتجاهل المسار الصوتي للفيديو."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": [
          "يناسب Media Search مستخدمي Android بهاتف ARM حديث بمعالج 64 بت الذين يريدون البحث بالمعنى في صورهم ومقاطعهم وملفاتهم الصوتية ومستنداتهم، ولا يمانعون تثبيت ملف APK من GitHub، ويقبلون منح إذن الوصول إلى جميع الملفات.",
          "التحفظات: إصدار مبكر 0.1.x من مطوّر واحد، يُوزَّع بصيغة APK لا عبر متجر، وبحسب README تستخدم إصدارات النشر افتراضيًا مخزن مفاتيح التنقيح، ويحتاج إلى تنزيل نموذج بحجم 462 MiB وإلى وصول واسع إلى الملفات، ويعمل على Android فقط."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[مستودع GitHub وREADME](https://github.com/sohamw03/media-search) — الميزات والمتطلبات والنموذج والبناء.",
          "[رخصة Apache-2.0](https://github.com/sohamw03/media-search/blob/main/LICENSE) — الرخصة وصاحب حقوق النشر.",
          "[الإصدار 0.1.1](https://github.com/sohamw03/media-search/releases/tag/v0.1.1) — ملاحظات الإصدار وملف APK.",
          "[AndroidManifest.xml](https://github.com/sohamw03/media-search/blob/main/app/src/main/AndroidManifest.xml) — الأذونات المعلنة.",
          "[EmbeddingGemma 2 على Hugging Face](https://huggingface.co/litert-community/embeddinggemma-2-740m-litert-lm) — ملف النموذج الذي ينزّله التطبيق.",
          "[Google AI Edge Gallery](https://github.com/google-ai-edge/gallery) — المشروع الذي عُدّلت منه ميزة Smart Album."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة Immich](/ar/power-local-llm/immich-review) — مكتبة صور مستضافة ذاتيًا مع بحث ذكي.",
          "[مراجعة Ente Photos](/ar/power-local-llm/ente-photos-review) — نسخ احتياطي مشفر للصور مع بحث على الجهاز.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — مزيد من أدوات الذكاء الاصطناعي المحلي."
        ]
      }
    }
  },
  "ko": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/media-search-review-hero-ko.webp",
    "title": "Media Search 리뷰: Android에서 사진, 영상, 문서를 찾는 오프라인 AI 검색",
    "seoTitle": "Media Search 리뷰: Android 오프라인 AI 검색",
    "intro": "Media Search는 사진, 영상, 오디오, 문서를 파일 이름이 아니라 의미로 검색하는 무료 Apache-2.0 라이선스 Android 앱입니다. 임베딩 모델 EmbeddingGemma 2가 휴대폰에서 실행되며, 텍스트, 음성 클립, 비슷한 파일, 실시간 카메라로 검색할 수 있습니다. 프로젝트에 따르면 앱은 1회성 모델 다운로드 이후 네트워크를 사용하지 않습니다. 이 리뷰는 모델, 권한, 한계를 다룹니다.",
    "metaDescription": "Media Search는 온디바이스 모델로 사진, 영상, 오디오, 문서를 오프라인에서 의미 검색하는 무료 Apache-2.0 Android 앱입니다. 권한과 한계를 확인했습니다.",
    "twitterDescription": "Media Search 리뷰: 온디바이스 모델로 사진, 영상, 오디오, 문서를 의미로 찾는 무료 Apache-2.0 Android 앱. 프로젝트에 따르면 설정 후 오프라인.",
    "audience": "최신 64비트 ARM 휴대폰에서 클라우드 서비스 없이 자신의 사진, 영상, 오디오, 문서를 의미로 검색하려는 Android 사용자로, 모델, 권한, 사이드로딩에 관한 사실이 필요한 분.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Media Search review",
    "targetKeywords": [
      "media search 리뷰",
      "android 오프라인 의미 검색",
      "android 온디바이스 사진 검색",
      "embeddinggemma android 앱",
      "android 문서 의미 검색"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Media Search는 기기 내 EmbeddingGemma 2 모델로 사진, 영상, 오디오, 문서를 색인하고 의미로 검색하게 해 주는 무료 Apache-2.0 라이선스 Android 앱입니다. 프로젝트에 따르면 앱은 1회성 모델 다운로드 이후 네트워크를 사용하지 않습니다.** 모델은 약 462 MiB의 별도 다운로드이고, 앱에는 모든 파일 액세스 권한이 필요하며, 앱 스토어가 아니라 GitHub의 APK로 배포됩니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "Media Search의 AI 모델은 휴대폰에서 실행됩니까?",
        "answer": "프로젝트에 따르면 그렇습니다. README는 임베딩 모델 EmbeddingGemma 2가 기기에서 실행되고 기본적으로 GPU를 사용하며 CPU로 전환할 수 있고, 1회성 모델 다운로드 이후에는 앱이 네트워크를 사용하지 않는다고 설명합니다. 모델은 약 462 MiB의 파일로, 앱이 Hugging Face에서 내려받아 SHA-256으로 검증합니다.",
        "bullets": [
          "Apache-2.0 무료 오픈소스이며 계정은 언급되지 않습니다.",
          "64비트 ARM 휴대폰의 Android 12 이상이 필요하고, 모델용으로 약 500 MiB의 여유 저장공간이 필요합니다.",
          "확인한 최신 릴리스: 0.1.1(2026년 11월 30일 공개)."
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "빠른 답변",
        "anchor": "quick-answer"
      },
      {
        "label": "Media Search 받기",
        "anchor": "get-it"
      },
      {
        "label": "Media Search 설치 방법",
        "anchor": "setup"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "하드웨어 요구 사항",
        "anchor": "hardware-requirements"
      },
      {
        "label": "주요 기능",
        "anchor": "what-is-media-search"
      },
      {
        "label": "모델과 색인",
        "anchor": "model-and-indexing"
      },
      {
        "label": "사용 예시",
        "anchor": "usage-examples"
      },
      {
        "label": "개인정보, 권한, 한계",
        "anchor": "privacy"
      },
      {
        "label": "흔한 실수",
        "anchor": "common-mistakes"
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
            "text": "Media Search는 프로젝트에 따르면 휴대폰에서 실행되는 임베딩 모델로 사진, 영상, 오디오, 문서를 의미로 찾아 주는 무료 Android 앱입니다."
          },
          {
            "type": "plain-terms",
            "text": "앱은 모델을 한 번 내려받은 뒤 켜 둔 폴더를 색인합니다. 설명을 입력하거나 음성 클립을 녹음하거나 비슷한 파일을 고르거나 카메라를 비추면, 내 파일 중 가장 가까운 결과를 보여 줍니다. 프로젝트에 따르면 모델 다운로드 이후에는 네트워크를 사용하지 않습니다."
          }
        ],
        "items": [
          "64비트 ARM 휴대폰의 Android 12 이상용 무료 Apache-2.0 앱이며, 프로젝트는 현재 버전을 0.1.x로 부릅니다.",
          "사진, 영상(샘플링한 키프레임), 오디오 파일, PDF, DOCX, XLSX, TXT, Markdown, JSON 같은 문서를 검색합니다.",
          "EmbeddingGemma 2 모델은 약 462 MiB의 별도 다운로드이며, 프로젝트에 따르면 이후 검색과 색인은 오프라인으로 실행됩니다.",
          "로컬 폴더를 읽으려면 모든 파일 액세스가 필요하고, README에 따르면 릴리스 빌드는 기본적으로 디버그 키스토어로 서명됩니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "직접 시험하지 않았습니다. 저장소, README, 릴리스, 이슈 목록을 2027년 1월 1일에 마지막으로 확인한 내용입니다."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Media Search 받기",
        "content": [
          "**APK는 GitHub 릴리스 페이지에서 내려받습니다.** README는 APK를 직접 제공하고 Obtainium 링크도 안내하며, 웹사이트나 앱 스토어 등록 정보는 언급하지 않습니다."
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "링크": "[github.com/sohamw03/media-search](https://github.com/sohamw03/media-search)"
          },
          {
            "항목": "Android 다운로드",
            "링크": "[Android 다운로드](https://github.com/sohamw03/media-search/releases/latest)"
          },
          {
            "항목": "라이선스",
            "링크": "[라이선스](https://github.com/sohamw03/media-search/blob/main/LICENSE)"
          },
          {
            "항목": "문서",
            "링크": "[문서](https://github.com/sohamw03/media-search#readme)"
          },
          {
            "항목": "소스 코드",
            "링크": "[소스 코드](https://github.com/sohamw03/media-search)"
          },
          {
            "항목": "릴리스",
            "링크": "[릴리스](https://github.com/sohamw03/media-search/releases)"
          }
        ],
        "note": "README에 따르면 앱은 Apache-2.0 라이선스이며 유료 요금제는 언급되지 않습니다. 코드는 원래 Google AI Edge Gallery의 Smart Album 기능에서 추출해 수정한 것이라고 밝힙니다."
      },
      "setup": {
        "id": "setup",
        "title": "Media Search 설치 방법",
        "content": [
          "**순서는 [README의 첫 실행 안내](https://github.com/sohamw03/media-search#first-launch)를 따릅니다.**"
        ],
        "numberedItems": [
          "릴리스 페이지에서 APK를 내려받아 설치합니다.",
          "로컬 폴더를 탐색하도록 **모든 파일 액세스**를 허용합니다.",
          "EmbeddingGemma 2 모델(약 462 MiB, 이어받기 가능, SHA-256 검증)을 내려받습니다.",
          "**Media sources**를 열어 색인할 폴더를 켜고 **Apply**를 누릅니다. 새 폴더는 꺼져 있습니다.",
          "색인이 시작되면 검색할 수 있습니다."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "항목",
          "Media Search"
        ],
        "rows": [
          {
            "항목": "버전",
            "Media Search": "0.1.1"
          },
          {
            "항목": "공개일",
            "Media Search": "2026년 11월 30일"
          },
          {
            "항목": "최종 업데이트",
            "Media Search": "릴리스 2026년 11월 30일"
          },
          {
            "항목": "라이선스",
            "Media Search": "Apache-2.0"
          },
          {
            "항목": "플랫폼",
            "Media Search": "Android 12 이상, arm64"
          },
          {
            "항목": "가격",
            "Media Search": "무료"
          },
          {
            "항목": "개발자",
            "Media Search": "Soham Waghmare(LICENSE 기준)"
          }
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "하드웨어 요구 사항",
        "items": [
          "Android 12 이상, 64비트 ARM(arm64-v8a) 휴대폰.",
          "모델용 약 500 MiB와 색인 1,000건당 몇 MB의 여유 공간.",
          "지원 기기는 기본으로 GPU를 쓰고, 구형 Exynos와 Mali GPU는 CPU로 전환합니다.",
          "오디오 인코딩은 CPU에서 실행됩니다."
        ]
      },
      "whatIs": {
        "id": "what-is-media-search",
        "title": "Media Search의 기능",
        "content": [
          "**Media Search는 파일의 로컬 색인을 만들고 의미로 찾습니다. 설명을 입력하거나, 음성 클립을 녹음하거나, 예시 사진이나 문서를 최대 10개 지정하거나, 실시간 카메라를 사용할 수 있습니다.** README에 따르면 사진은 그대로 임베딩하고, 영상은 3~14개의 키프레임을 샘플링하며, 오디오 파일은 8초 단위 구간으로 색인합니다. 영상의 오디오 트랙은 무시됩니다.",
          "README에 따르면 PDF, DOCX, XLSX, TXT, Markdown, JSON 문서를 읽고, PDF는 처음 10쪽만 색인하며, 폴더 켜기/끄기, 색인 파일 내보내기/가져오기, 백그라운드 색인 중 검색 계속이 가능합니다."
        ]
      },
      "details": {
        "id": "model-and-indexing",
        "title": "모델과 색인",
        "content": [
          "**모델은 EmbeddingGemma 2로, 앱이 한 번 내려받아 SHA-256으로 검증하는 약 462 MiB의 파일입니다.** README에 따르면 임베딩은 768차원 벡터로 휴대폰의 로컬 SQLite 데이터베이스에 저장되며, 앱은 기본적으로 GPU에서 실행되고 오래된 Exynos와 Mali GPU이거나 GPU 델리게이트가 실패하면 CPU로 전환됩니다.",
          "README에는 모델의 고정된 Hugging Face 리비전과 파일 이름이 나와 있습니다."
        ],
        "columns": [
          "부분",
          "프로젝트의 설명"
        ],
        "rows": [
          {
            "부분": "모델",
            "프로젝트의 설명": "EmbeddingGemma 2, 약 462 MiB"
          },
          {
            "부분": "다운로드",
            "프로젝트의 설명": "1회, 이어받기, SHA-256 검증"
          },
          {
            "부분": "색인",
            "프로젝트의 설명": "로컬 SQLite 벡터 저장소"
          },
          {
            "부분": "연산",
            "프로젝트의 설명": "기본 GPU, CPU로 전환"
          },
          {
            "부분": "휴대폰",
            "프로젝트의 설명": "Android 12+, arm64-v8a"
          },
          {
            "부분": "저장공간",
            "프로젝트의 설명": "약 500 MiB + 1,000개당 수 MB"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "사용 예시",
        "items": [
          "**설명하기.** 찾는 사진이나 문서의 내용을 입력합니다.",
          "**말하기.** 음성 클립을 녹음해 검색합니다.",
          "**비슷한 것 찾기.** 사진이나 문서를 최대 10개까지 예시로 고릅니다.",
          "**카메라 비추기.** 실시간 카메라 검색으로 일치하는 파일을 찾습니다.",
          "**색인 옮기기.** `.db` 색인을 내보내고 가져오거나 여러 개를 두고 전환합니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보, 권한, 한계",
        "content": [
          "**프로젝트에 따르면 1회성 모델 다운로드 이후 앱은 네트워크를 사용하지 않으며, 색인은 휴대폰의 로컬 저장소에 남습니다.** 프로젝트에는 별도의 개인정보 처리방침이나 이용약관 페이지가 없습니다."
        ],
        "items": [
          "모델 다운로드는 시작할 때 Hugging Face에서 이루어지며, 저장소의 AndroidManifest에는 그 다운로드에 필요한 인터넷 권한도 선언되어 있습니다.",
          "로컬 폴더를 탐색하고 색인하려면 모든 파일 액세스가 필요합니다. 매니페스트에는 실시간 카메라 검색, 음성 검색, 색인 진행 표시를 위한 카메라, 마이크, 알림 권한도 선언되어 있습니다.",
          "README에 따르면 릴리스 빌드는 기본적으로 디버그 키스토어로 서명되고, 앱은 GitHub의 APK와 Obtainium을 통해 배포됩니다. 무엇을 설치하는지, 누가 게시했는지 확인하십시오.",
          "README에 명시된 한계: PDF는 처음 10쪽만 색인하고, 스캔한 쪽은 이미지로 색인하며, 영상의 오디오 트랙은 무시하고, 비밀번호로 보호된 PDF는 건너뜁니다."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "흔한 실수",
        "items": [
          "**폴더를 켜지 않음.** 새 폴더는 꺼져 있어 켜고 **Apply**를 눌러야 색인됩니다.",
          "**음성 받아쓰기를 기대함.** 개발자의 [이슈 목록](https://github.com/sohamw03/media-search/issues/30)에 따르면 음성은 받아쓰지 않고 소리로 비교합니다.",
          "**파일 이름으로 사진 찾기.** [열린 이슈](https://github.com/sohamw03/media-search/issues/23)에 따르면 사진, 영상, 오디오의 파일 이름은 검색되지 않습니다.",
          "**Android 12~14의 PDF 본문.** 페이지는 이미지로 색인되며 텍스트 추출에는 Android 15가 필요합니다.",
          "**모바일 데이터로 내려받기.** [열린 이슈](https://github.com/sohamw03/media-search/issues/27)는 종량제 네트워크 확인이 없다고 지적합니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Media Search와 대안 비교",
        "content": [
          "다음 사진 및 파일 검색 도구도 디렉터리에 있습니다."
        ],
        "columns": [
          "도구",
          "이럴 때 선택",
          "가격"
        ],
        "rows": [
          {
            "도구": "Media Search",
            "이럴 때 선택": "Android 휴대폰에서 로컬 파일을 무료로 기기 내 검색하고 싶을 때",
            "가격": "무료, Apache-2.0"
          },
          {
            "도구": "[Immich](/ko/power-local-llm/immich-review)",
            "이럴 때 선택": "iPhone·Android 앱이 있는 자체 호스팅 사진 라이브러리를 원할 때",
            "가격": "무료, AGPL-3.0"
          },
          {
            "도구": "[Ente Photos](/ko/power-local-llm/ente-photos-review)",
            "이럴 때 선택": "선택형 기기 내 검색이 있는 암호화 사진 백업을 원할 때",
            "가격": "프리미엄, AGPL-3.0"
          },
          {
            "도구": "[PixaFind](/ko/power-local-llm/pixafind-review)",
            "이럴 때 선택": "데스크톱 PC에서 의미 기반 파일 검색을 원할 때",
            "가격": "프리미엄, 독점"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Media Search는 무료입니까?",
            "a": "네, README에 따르면 앱은 Apache-2.0 라이선스이며 유료 요금제는 언급되지 않습니다. 모델은 약 462 MiB의 별도 다운로드이고, 모델에는 Hugging Face 페이지에 별도의 조건이 있습니다."
          },
          {
            "q": "Media Search는 오프라인에서 작동합니까?",
            "a": "README에 따르면 설정 후에는 그렇습니다. 모델을 내려받은 뒤 앱은 네트워크를 사용하지 않습니다. 처음 실행할 때는 모델 다운로드를 위해 연결이 필요합니다."
          },
          {
            "q": "어떤 파일을 검색할 수 있습니까?",
            "a": "README에 따르면 사진, 영상(샘플링한 키프레임), 오디오 파일, PDF, DOCX, XLSX, TXT, Markdown, JSON 문서입니다. PDF는 처음 10쪽만 색인하며 영상의 오디오 트랙은 무시됩니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "총평",
        "content": [
          "Media Search는 최신 64비트 ARM 휴대폰에서 자신의 사진, 영상, 오디오, 문서를 의미로 검색하고 싶고, GitHub에서 APK를 설치하는 데 거부감이 없으며, 모든 파일 액세스를 허용할 수 있는 Android 사용자에게 맞습니다.",
          "유의할 점: 한 명의 개발자가 만든 초기 0.1.x 릴리스이고, 스토어가 아니라 APK로 배포되며, README에 따르면 릴리스 빌드는 기본적으로 디버그 키스토어를 사용하고, 462 MiB 모델 다운로드와 넓은 파일 접근이 필요하며, Android 전용이고."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[GitHub 저장소와 README](https://github.com/sohamw03/media-search) — 기능, 요구 사항, 모델, 빌드.",
          "[Apache-2.0 라이선스](https://github.com/sohamw03/media-search/blob/main/LICENSE) — 라이선스와 저작권자.",
          "[릴리스 0.1.1](https://github.com/sohamw03/media-search/releases/tag/v0.1.1) — 릴리스 노트와 APK.",
          "[AndroidManifest.xml](https://github.com/sohamw03/media-search/blob/main/app/src/main/AndroidManifest.xml) — 선언된 권한.",
          "[Hugging Face의 EmbeddingGemma 2](https://huggingface.co/litert-community/embeddinggemma-2-740m-litert-lm) — 앱이 내려받는 모델 파일.",
          "[Google AI Edge Gallery](https://github.com/google-ai-edge/gallery) — Smart Album 기능을 수정해 온 원본 프로젝트."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Immich 리뷰](/ko/power-local-llm/immich-review) — 스마트 검색이 있는 자체 호스팅 사진 라이브러리.",
          "[Ente Photos 리뷰](/ko/power-local-llm/ente-photos-review) — 기기 내 검색이 있는 암호화 사진 백업.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  }
}
