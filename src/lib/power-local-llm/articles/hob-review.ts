// Hob (Frigade) Review. Slug: hob-review. Sources read 2026-12-25, no hands-on testing: hob.chat, GitHub README, docs/README.md,
// docs/plugins/connectors.md, catalog/catalog.json, app/src/main/updates.ts, releases API (v0.2.6, 2026-10-30), issue tracker.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  "en": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Easiest Desktop Apps",
    "originalSource": "https://github.com/FrigadeHQ/wainscot",
    "nugget": {
      "angle": "Local AI for Your Files",
      "fact": "The app checks your hardware, sets up a fitting local model and works on your files with approval and undo, per the project; it was renamed from Hob to Wainscot on 30 December 2026.",
      "sourceUrl": "https://github.com/FrigadeHQ/wainscot",
      "readDate": "2027-01-01"
    },
    "title": "Hob Review: Local AI for Your Files, Now Named Wainscot",
    "seoTitle": "Hob (Now Wainscot) Review: Local AI for Your Files",
    "intro": "[Wainscot](https://github.com/FrigadeHQ/wainscot), formerly Hob, is a free, MIT-licensed desktop assistant from Frigade that runs open-weight models on your own computer and works on your documents, spreadsheets, PDFs and photos. The latest release, 0.2.6 of 30 October 2026, still carries the Hob name. This review rests on the repository, documentation and issue tracker, read on 25 December 2026 and 1 January 2027.",
    "metaDescription": "Hob, now called Wainscot, picks a model for your computer and works on your files locally, free under MIT. Setup, memory, privacy and connectors.",
    "twitterDescription": "Hob, now Wainscot: a free local AI assistant that picks a model for your computer and works on your files.",
    "audience": "People who want a local AI assistant that works on their files without setting up models by hand.",
    "readTime": "6 min read",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "hob review",
    "targetKeywords": [
      "hob review",
      "hob chat app",
      "hob frigade",
      "local ai assistant for files",
      "offline ai coworker",
      "local chatgpt alternative",
      "hob mcp",
      "wainscot"
    ],
    "current_models_mentioned": [
      "Gemma 4",
      "gpt-oss",
      "Qwen3-VL"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon Mac",
      "Windows PC",
      "Linux PC",
      "8 GB RAM"
    ],
    "leadAnswerBlock": "**Wainscot, the desktop assistant called Hob until 30 December 2026, checks your hardware, sets up a local model and works on your files, with approval before changes and undo for tasks.** **It is free and MIT-licensed; MCP servers you add as connectors run outside the code sandbox, and the app says so before you connect one.**",
    "quickAnswerTop": {
      "en": {
        "question": "Does Wainscot run offline?",
        "answer": "Chats and work with files already there can run offline; model downloads, web search, package installs and online connectors need a connection. Its draw is that it picks and sets up a model for your computer, per the project.",
        "bullets": [
          "Free, with no account or subscription.",
          "Runs on llama.cpp on your own hardware.",
          "At least 8 GB of memory, per the former website."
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
        "label": "Before You Install Hob",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is Hob?",
        "anchor": "what-is-hob"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "How to Set Up Wainscot",
        "anchor": "setup"
      },
      {
        "label": "Hardware Requirements",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Local Model Support",
        "anchor": "local-models"
      },
      {
        "label": "Features Stated by the Project",
        "anchor": "key-features"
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
            "text": "Wainscot is a desktop assistant that runs open-weight models locally and can read, create and change files in folders you share with it."
          },
          {
            "type": "plain-terms",
            "text": "You tell it what to do with your documents, and a model on your own computer does the work instead of a cloud service."
          }
        ],
        "items": [
          "Name and maintenance: the project renamed Hob to Wainscot on 30 December 2026; the latest release is 0.2.6 of 30 October 2026.",
          "Maker: Frigade, per the README.",
          "Licence: MIT; the catalog lists its models as Apache 2.0.",
          "Hardware: 8 GB of memory or more; Macs need Apple silicon."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum has not hands-on tested Wainscot (formerly Hob). This review rests on the repository, documentation and issue tracker; answer quality and speed are the project’s claims."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install Wainscot",
        "content": "**Check your memory and disk space, and decide which connectors you trust.**",
        "items": [
          "Memory and disk: the former hob.chat website (read 25 December 2026) asked for at least 8 GB of RAM and 10 to 25 GB of free space, or about 75 GB for the largest model.",
          "Connectors: the [connector documentation](https://github.com/FrigadeHQ/wainscot/blob/main/docs/plugins/connectors.md) says MCP servers are not sandboxed; add only servers you trust.",
          "Windows sandbox, as a user report: an [open issue](https://github.com/FrigadeHQ/wainscot/issues/25) says the Python code sandbox can keep administrator rights when the app itself is started as administrator; do not run it that way.",
          "Windows: the former website said the app was not yet signed with a Microsoft certificate, so Windows may warn on first launch.",
          "Known problems, as user reports: open issues describe [chat errors on Windows 11](https://github.com/FrigadeHQ/wainscot/issues/18) and [web search failing on Windows 11](https://github.com/FrigadeHQ/wainscot/issues/24).",
          "Alternatives: [Jan](/power-local-llm/jan-review) for a chat app with local models, [GPT4All](/power-local-llm/gpt4all-review) for chat over local documents, [LM Studio](/power-local-llm/lm-studio-review) to choose and serve models yourself."
        ],
        "note": "An issue report is a user’s account, not a confirmed defect."
      },
      "overview": {
        "id": "what-is-hob",
        "title": "What Is Wainscot?",
        "content": [
          "**Wainscot is meant to do tasks, not only chat:** it works on attached files and on project folders, runs Python, draws charts, reads PDFs and looks at images.",
          "It checks your hardware and downloads a model from a curated list, among them Gemma 4 on most computers and gpt-oss 120B on workstations. On 30 December 2026 the project renamed the app from Hob to Wainscot; existing chats, settings and model downloads carry over, per the README."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**Wainscot is distributed as a ready-made download for Apple silicon Macs, Windows and Linux.**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "macOS",
            "How to get it": "[Hob-mac-arm64.dmg](https://github.com/FrigadeHQ/wainscot/releases/latest), Apple silicon only"
          },
          {
            "Option": "Windows",
            "How to get it": "[Hob-windows-x64.exe](https://github.com/FrigadeHQ/wainscot/releases/latest)"
          },
          {
            "Option": "Linux",
            "How to get it": "[Hob-linux-x86_64.AppImage](https://github.com/FrigadeHQ/wainscot/releases/latest)"
          },
          {
            "Option": "Price",
            "How to get it": "Free, MIT"
          },
          {
            "Option": "Source code",
            "How to get it": "[FrigadeHQ/wainscot](https://github.com/FrigadeHQ/wainscot), MIT"
          }
        ],
        "note": "The model is downloaded after the app. Files in release 0.2.6 are still named Hob-…"
      },
      "setup": {
        "id": "setup",
        "title": "How to Set Up Wainscot",
        "numberedItems": [
          "Download the file for your system from the latest release; in 0.2.6 it is still named Hob.",
          "Install and start the app. No account is needed.",
          "On the first screen, on Windows and Linux, change the download drive if needed.",
          "Let the app check your hardware and download the model it recommends.",
          "Attach a file or open a project folder and describe the task.",
          "Review each proposed change before approving it."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Hardware Requirements",
        "items": [
          "**Memory:** at least 8 GB, per the former website; 16 GB or 24 GB unlock larger models.",
          "**Disk:** 10 to 25 GB free, about 75 GB for the largest model (former website).",
          "**Mac:** Apple silicon only.",
          "**Windows and Linux:** llama.cpp with CUDA or Vulkan."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Local Model Support",
        "columns": [
          "Computer memory",
          "Model the app picks",
          "Engine"
        ],
        "rows": [
          {
            "Computer memory": "8 GB Mac",
            "Model the app picks": "Gemma 4 E4B Compact",
            "Engine": "llama.cpp"
          },
          {
            "Computer memory": "16 GB",
            "Model the app picks": "Gemma 4 E4B",
            "Engine": "llama.cpp"
          },
          {
            "Computer memory": "24 GB and up",
            "Model the app picks": "Gemma 4 26B",
            "Engine": "llama.cpp"
          },
          {
            "Computer memory": "Workstations",
            "Model the app picks": "gpt-oss 120B",
            "Engine": "llama.cpp"
          }
        ],
        "note": "From the project README. A small Qwen3-VL model for images is downloaded after the main one."
      },
      "features": {
        "id": "key-features",
        "title": "Features Stated by the Project",
        "content": [
          "**These are the project’s descriptions.**"
        ],
        "items": [
          "**Files and projects:** work on attached files or folders, with approval before changes and undo for tasks.",
          "**Code:** Python with common data libraries, sandboxed to the chat’s folder.",
          "**Images and PDFs:** reads photos, screenshots and scanned PDFs; form filling on Mac.",
          "**Web:** searches through a metasearch engine that runs on your computer.",
          "**Dictation and languages:** speech to text on the device, and an interface in 32 languages.",
          "**Plugins:** skills, Python tools and MCP connectors, including .mcpb bundles."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Usage Examples",
        "items": [
          "**Fill in a PDF form** (Mac).",
          "**Work through a spreadsheet:** the app runs Python in a sandbox limited to the chat’s folder.",
          "**Read a receipt or screenshot** by pasting it in.",
          "**Research with Web access** through a search engine that runs on your computer; turn it off when nothing may go out."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "items": [
          "**Deleting only the app.** On Mac and Linux the models stay behind; use Settings → Files & storage → Remove.",
          "**Deleting folders still named Hob.** The README says to leave them in place.",
          "**Adding an untrusted MCP server.** Connectors are not sandboxed.",
          "**Expecting to load your own model files.** The app picks from a curated list."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**According to the [documentation](https://github.com/FrigadeHQ/wainscot/blob/main/docs/README.md), chats and files stay on your machine and there is no telemetry.** Wainscot goes online to download models and check for new ones, and, while Web access is on, to search, fetch data for code and install Python packages from PyPI.",
          "The [update code](https://github.com/FrigadeHQ/wainscot/blob/main/app/src/main/updates.ts) also checks GitHub for new versions, downloads them in the background and installs them when you quit. Connectors you add go online when used."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competitors and Alternatives",
        "columns": [
          "App",
          "Platforms",
          "Price / license",
          "Key difference"
        ],
        "rows": [
          {
            "App": "[Jan](/power-local-llm/jan-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / license": "Free / Apache 2.0 (variant)",
            "Key difference": "Chat app with a choice of local models and optional cloud providers"
          },
          {
            "App": "[GPT4All](/power-local-llm/gpt4all-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / license": "Free / MIT",
            "Key difference": "Chat over local documents; no repository update since May 2025"
          },
          {
            "App": "[LM Studio](/power-local-llm/lm-studio-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / license": "Free / proprietary",
            "Key difference": "Model browser and local server; closed source"
          }
        ],
        "note": "Based on our own reviews of those apps."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is Wainscot free?",
            "a": "Yes. The app is MIT-licensed, with no account or subscription; services you connect may charge their own fees."
          },
          {
            "q": "Which computers does it support?",
            "a": "Apple silicon Macs, Windows PCs and Linux, with at least 8 GB of memory according to the former website."
          },
          {
            "q": "How do I remove it?",
            "a": "Use Settings, Files & storage, Remove Wainscot. On Mac and Linux, deleting only the app leaves the models behind."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Wainscot fits people who want a local assistant that works on files and do not want to choose models themselves. Add connectors with care, and turn Web access off if nothing may go out. It is not for Intel Macs or for people who want to run their own model files."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Repository README](https://github.com/FrigadeHQ/wainscot#readme) and [documentation](https://github.com/FrigadeHQ/wainscot/blob/main/docs/README.md), read 1 January 2027; the former hob.chat website, read 25 December 2026.",
          "[README](https://github.com/FrigadeHQ/wainscot#readme), [documentation](https://github.com/FrigadeHQ/wainscot/blob/main/docs/README.md) and [connector documentation](https://github.com/FrigadeHQ/wainscot/blob/main/docs/plugins/connectors.md).",
          "[Release list](https://github.com/FrigadeHQ/wainscot/releases) and [open issues](https://github.com/FrigadeHQ/wainscot/issues)."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Jan](/power-local-llm/jan-review) — desktop chat with local models.",
          "[GPT4All](/power-local-llm/gpt4all-review) — chat over local documents.",
          "[LM Studio](/power-local-llm/lm-studio-review) — local model browser and server.",
          "[Local AI Software Directory](/directory) — more local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Hob Review: Local AI for Your Files, Now Named Wainscot",
      "description": "Hob, now called Wainscot, picks a model for your computer and works on your files locally, free under MIT. Setup, memory, privacy and connectors.",
      "url": "https://www.promptquorum.com/power-local-llm/hob-review",
      "inLanguage": "en",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "author": authorRef(),
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Beginner",
      "proficiencyLevel": "Beginner",
      "about": [
        {
          "@type": "Thing",
          "name": "Hob"
        },
        {
          "@type": "Thing",
          "name": "Local AI assistant"
        },
        {
          "@type": "Thing",
          "name": "llama.cpp"
        },
        {
          "@type": "Thing",
          "name": "Model Context Protocol"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/hob-review"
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
          "name": "Hob Review",
          "item": "https://www.promptquorum.com/power-local-llm/hob-review"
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
    "theme": "Easiest Desktop Apps",
    "title": "Hob Review: lokale KI für Ihre Dateien, jetzt Wainscot",
    "seoTitle": "Hob (jetzt Wainscot) Review: lokale KI für Dateien",
    "intro": "[Wainscot](https://github.com/FrigadeHQ/wainscot), früher Hob, ist ein kostenloser, MIT-lizenzierter Desktop-Assistent von Frigade, der offene Modelle auf Ihrem Rechner ausführt und an Dokumenten, Tabellen, PDFs und Fotos arbeitet. Die neueste Version 0.2.6 vom 30. Oktober 2026 trägt noch den Namen Hob. Diese Rezension stützt sich auf Repository, Dokumentation und Issue-Tracker, gelesen am 25. Dezember 2026 und 1. Januar 2027.",
    "metaDescription": "Hob heißt jetzt Wainscot: Die App wählt ein Modell für Ihren Rechner und bearbeitet Dateien lokal, kostenlos (MIT). Einrichtung und Datenschutz.",
    "twitterDescription": "Hob, jetzt Wainscot: kostenloser lokaler KI-Assistent, der ein Modell für Ihren Rechner wählt.",
    "audience": "Menschen, die einen lokalen KI-Assistenten für ihre Dateien wollen, ohne Modelle selbst einzurichten.",
    "readTime": "6 Min. Lesezeit",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "hob review",
    "targetKeywords": [
      "hob review",
      "hob chat app",
      "hob frigade",
      "lokaler ki assistent dateien",
      "offline ki assistent",
      "chatgpt alternative lokal",
      "hob mcp",
      "wainscot"
    ],
    "current_models_mentioned": [
      "Gemma 4",
      "gpt-oss",
      "Qwen3-VL"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon Mac",
      "Windows PC",
      "Linux PC",
      "8 GB RAM"
    ],
    "leadAnswerBlock": "**Wainscot, der Desktop-Assistent, der bis zum 30. Dezember 2026 Hob hieß, prüft Ihre Hardware, richtet ein lokales Modell ein und arbeitet an Ihren Dateien, mit Freigabe vor Änderungen und Rückgängig für Aufgaben.** **Er ist kostenlos und MIT-lizenziert; MCP-Server, die Sie als Konnektoren hinzufügen, laufen außerhalb der Code-Sandbox, und die App sagt das vor dem Verbinden.**",
    "quickAnswerTop": {
      "de": {
        "question": "Läuft Wainscot offline?",
        "answer": "Chats und Arbeit mit vorhandenen Dateien laufen offline; Modelldownloads, Websuche, Paketinstallationen und Online-Konnektoren brauchen eine Verbindung. Der Reiz: Laut Projekt wählt und richtet die App ein Modell für Ihren Rechner ein.",
        "bullets": [
          "Kostenlos, ohne Konto und Abo.",
          "Läuft mit llama.cpp auf eigener Hardware.",
          "Laut früherer Website mindestens 8 GB Arbeitsspeicher."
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
        "label": "Vor der Installation von Hob",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist Hob?",
        "anchor": "what-is-hob"
      },
      {
        "label": "Download und Installation",
        "anchor": "get-it"
      },
      {
        "label": "Wainscot einrichten",
        "anchor": "setup"
      },
      {
        "label": "Hardwareanforderungen",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Lokale Modelle",
        "anchor": "local-models"
      },
      {
        "label": "Funktionen laut Projekt",
        "anchor": "key-features"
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
        "label": "Datenfluss und Datenschutz",
        "anchor": "privacy"
      },
      {
        "label": "Konkurrenten und Alternativen",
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
        "label": "Weiterlesen",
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
            "text": "Wainscot ist ein Desktop-Assistent, der offene Modelle lokal ausführt und Dateien in freigegebenen Ordnern lesen, erstellen und ändern kann."
          },
          {
            "type": "plain-terms",
            "text": "Sie sagen, was mit Ihren Unterlagen passieren soll, und ein Modell auf Ihrem Rechner erledigt es statt eines Cloud-Dienstes."
          }
        ],
        "items": [
          "Name und Pflege: Das Projekt hat Hob am 30. Dezember 2026 in Wainscot umbenannt; neueste Version ist 0.2.6 vom 30. Oktober 2026.",
          "Hersteller: Frigade laut README.",
          "Lizenz: MIT; der Katalog führt seine Modelle unter Apache 2.0.",
          "Hardware: ab 8 GB Arbeitsspeicher; Macs brauchen Apple Silicon."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum hat Wainscot (früher Hob) nicht selbst praktisch getestet. Diese Rezension stützt sich auf Repository, Dokumentation und Issue-Tracker; Angaben zu Qualität und Tempo stammen vom Projekt."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation von Wainscot",
        "content": "**Prüfen Sie Arbeitsspeicher und Speicherplatz und entscheiden Sie, welchen Konnektoren Sie trauen.**",
        "items": [
          "Speicher: Die frühere Website hob.chat (gelesen am 25. Dezember 2026) verlangte mindestens 8 GB RAM und 10 bis 25 GB freien Platz, für das größte Modell etwa 75 GB.",
          "Konnektoren: Laut [Konnektor-Dokumentation](https://github.com/FrigadeHQ/wainscot/blob/main/docs/plugins/connectors.md) laufen MCP-Server ohne Sandbox; binden Sie nur vertrauenswürdige an.",
          "Windows-Sandbox, laut Nutzerbericht: Ein [offenes Issue](https://github.com/FrigadeHQ/wainscot/issues/25) meldet, dass die Python-Sandbox Administratorrechte behalten kann, wenn die App selbst als Administrator gestartet wird; starten Sie sie nicht so.",
          "Windows: Laut früherer Website war die App noch nicht mit einem Microsoft-Zertifikat signiert, sodass Windows beim ersten Start warnen kann.",
          "Bekannte Probleme laut Nutzerberichten: Offene Issues melden [Chatfehler unter Windows 11](https://github.com/FrigadeHQ/wainscot/issues/18) und eine [ausfallende Websuche unter Windows 11](https://github.com/FrigadeHQ/wainscot/issues/24).",
          "Alternativen: [Jan](/de/power-local-llm/jan-review) als Chat-App mit lokalen Modellen, [GPT4All](/de/power-local-llm/gpt4all-review) für Chat mit lokalen Dokumenten, [LM Studio](/de/power-local-llm/lm-studio-review), um Modelle selbst zu wählen und bereitzustellen."
        ],
        "note": "Ein Issue ist der Bericht eines Nutzers, kein bestätigter Fehler."
      },
      "overview": {
        "id": "what-is-hob",
        "title": "Was ist Wainscot?",
        "content": [
          "**Wainscot soll Aufgaben erledigen, nicht nur chatten:** Es arbeitet mit angehängten Dateien und Projektordnern, führt Python aus, zeichnet Diagramme, liest PDFs und betrachtet Bilder.",
          "Es prüft Ihre Hardware und lädt ein Modell aus einer kuratierten Liste, darunter Gemma 4 für die meisten Rechner und gpt-oss 120B für Workstations. Am 30. Dezember 2026 hat das Projekt die App von Hob in Wainscot umbenannt; laut README bleiben Chats, Einstellungen und Modelldownloads erhalten."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Download und Installation",
        "content": [
          "**Wainscot wird als fertiger Download für Macs mit Apple Silicon, Windows und Linux angeboten.**"
        ],
        "columns": [
          "Option",
          "So erhalten Sie es"
        ],
        "rows": [
          {
            "Option": "macOS",
            "So erhalten Sie es": "[Hob-mac-arm64.dmg](https://github.com/FrigadeHQ/wainscot/releases/latest), nur Apple Silicon"
          },
          {
            "Option": "Windows",
            "So erhalten Sie es": "[Hob-windows-x64.exe](https://github.com/FrigadeHQ/wainscot/releases/latest)"
          },
          {
            "Option": "Linux",
            "So erhalten Sie es": "[Hob-linux-x86_64.AppImage](https://github.com/FrigadeHQ/wainscot/releases/latest)"
          },
          {
            "Option": "Preis",
            "So erhalten Sie es": "Kostenlos, MIT"
          },
          {
            "Option": "Quellcode",
            "So erhalten Sie es": "[FrigadeHQ/wainscot](https://github.com/FrigadeHQ/wainscot), MIT"
          }
        ],
        "note": "Das Modell wird nach der App geladen. Die Dateien in Release 0.2.6 heißen noch Hob-…"
      },
      "setup": {
        "id": "setup",
        "title": "Wainscot einrichten",
        "numberedItems": [
          "Die Datei für Ihr System aus dem neuesten Release laden; in 0.2.6 heißt sie noch Hob.",
          "App installieren und starten. Ein Konto ist nicht nötig.",
          "Unter Windows und Linux auf dem ersten Bildschirm bei Bedarf das Download-Laufwerk ändern.",
          "Die App die Hardware prüfen und das empfohlene Modell laden lassen.",
          "Eine Datei anhängen oder einen Projektordner öffnen und die Aufgabe beschreiben.",
          "Jede vorgeschlagene Änderung vor der Freigabe prüfen."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Hardwareanforderungen",
        "items": [
          "**Arbeitsspeicher:** laut früherer Website mindestens 8 GB; 16 oder 24 GB erlauben größere Modelle.",
          "**Speicherplatz:** 10 bis 25 GB frei, für das größte Modell etwa 75 GB (frühere Website).",
          "**Mac:** nur Apple Silicon.",
          "**Windows und Linux:** llama.cpp mit CUDA oder Vulkan."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Lokale Modelle",
        "columns": [
          "Arbeitsspeicher",
          "Gewähltes Modell",
          "Engine"
        ],
        "rows": [
          {
            "Arbeitsspeicher": "8-GB-Mac",
            "Gewähltes Modell": "Gemma 4 E4B Compact",
            "Engine": "llama.cpp"
          },
          {
            "Arbeitsspeicher": "16 GB",
            "Gewähltes Modell": "Gemma 4 E4B",
            "Engine": "llama.cpp"
          },
          {
            "Arbeitsspeicher": "ab 24 GB",
            "Gewähltes Modell": "Gemma 4 26B",
            "Engine": "llama.cpp"
          },
          {
            "Arbeitsspeicher": "Workstations",
            "Gewähltes Modell": "gpt-oss 120B",
            "Engine": "llama.cpp"
          }
        ],
        "note": "Aus dem README des Projekts. Ein kleines Qwen3-VL-Modell für Bilder wird nach dem Hauptmodell geladen."
      },
      "features": {
        "id": "key-features",
        "title": "Funktionen laut Projekt",
        "content": [
          "**Das sind die Beschreibungen des Projekts.**"
        ],
        "items": [
          "**Dateien und Projekte:** Arbeit mit Anhängen oder Ordnern, mit Rückfrage vor Änderungen und Rückgängig je Aufgabe.",
          "**Code:** Python mit gängigen Datenbibliotheken, auf den Ordner des Chats beschränkt.",
          "**Bilder und PDFs:** liest Fotos, Screenshots und gescannte PDFs; Formulare ausfüllen auf dem Mac.",
          "**Web:** Suche über eine Metasuchmaschine, die auf Ihrem Rechner läuft.",
          "**Diktat und Sprachen:** Spracherkennung auf dem Gerät und eine Oberfläche in 32 Sprachen.",
          "**Plugins:** Skills, Python-Werkzeuge und MCP-Konnektoren, auch .mcpb-Pakete."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Anwendungsbeispiele",
        "items": [
          "**PDF-Formular ausfüllen** (Mac).",
          "**Tabellen bearbeiten:** Die App führt Python in einer auf den Chat-Ordner begrenzten Sandbox aus.",
          "**Beleg oder Screenshot lesen**, indem Sie ihn einfügen.",
          "**Recherche mit Webzugriff** über eine Suchmaschine auf Ihrem Rechner; abschalten, wenn nichts nach außen darf."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "items": [
          "**Nur die App löschen.** Auf Mac und Linux bleiben die Modelle liegen; Einstellungen → Dateien & Speicher → Entfernen nutzen.",
          "**Ordner namens Hob löschen.** Laut README sollen sie bleiben.",
          "**Nicht vertrauenswürdige MCP-Server hinzufügen.** Konnektoren laufen ohne Sandbox.",
          "**Eigene Modelldateien laden wollen.** Die App wählt aus einer kuratierten Liste."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Laut [Dokumentation](https://github.com/FrigadeHQ/wainscot/blob/main/docs/README.md) bleiben Chats und Dateien auf Ihrem Rechner, ohne Telemetrie.** Online geht Wainscot, um Modelle zu laden und neue zu prüfen, und bei aktivem Webzugriff für Suche, Daten für Code und Python-Pakete von PyPI.",
          "Der [Update-Code](https://github.com/FrigadeHQ/wainscot/blob/main/app/src/main/updates.ts) fragt zudem GitHub nach neuen Versionen, lädt sie im Hintergrund und installiert sie beim Beenden. Hinzugefügte Konnektoren gehen bei Nutzung online."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Konkurrenten und Alternativen",
        "columns": [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Wichtigster Unterschied"
        ],
        "rows": [
          {
            "App": "[Jan](/de/power-local-llm/jan-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / Apache 2.0 (Variante)",
            "Wichtigster Unterschied": "Chat-App mit Wahl lokaler Modelle und optionalen Cloud-Anbietern"
          },
          {
            "App": "[GPT4All](/de/power-local-llm/gpt4all-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wichtigster Unterschied": "Chat mit lokalen Dokumenten; seit Mai 2025 kein Repository-Update"
          },
          {
            "App": "[LM Studio](/de/power-local-llm/lm-studio-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / proprietär",
            "Wichtigster Unterschied": "Modellbrowser und lokaler Server; nicht quelloffen"
          }
        ],
        "note": "Grundlage sind unsere eigenen Rezensionen dieser Apps."
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist Wainscot kostenlos?",
            "a": "Ja. Die App steht unter MIT, ohne Konto und Abo; angebundene Dienste können eigene Gebühren verlangen."
          },
          {
            "q": "Welche Rechner werden unterstützt?",
            "a": "Macs mit Apple Silicon, Windows-PCs und Linux, laut früherer Website ab 8 GB Arbeitsspeicher."
          },
          {
            "q": "Wie entferne ich Wainscot?",
            "a": "Über Einstellungen, Dateien und Speicher, Wainscot entfernen. Auf Mac und Linux bleiben beim bloßen Löschen der App die Modelle zurück."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "Wainscot passt zu Menschen, die einen lokalen Assistenten für Dateien wollen und Modelle nicht selbst wählen möchten. Konnektoren mit Bedacht hinzufügen und den Webzugriff abschalten, wenn nichts hinausgehen darf. Nichts für Intel-Macs oder eigene Modelldateien."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[README](https://github.com/FrigadeHQ/wainscot#readme) und [Dokumentation](https://github.com/FrigadeHQ/wainscot/blob/main/docs/README.md), gelesen am 1. Januar 2027; frühere Website hob.chat, gelesen am 25. Dezember 2026.",
          "[README](https://github.com/FrigadeHQ/wainscot#readme), [Dokumentation](https://github.com/FrigadeHQ/wainscot/blob/main/docs/README.md) und [Konnektor-Dokumentation](https://github.com/FrigadeHQ/wainscot/blob/main/docs/plugins/connectors.md).",
          "[Release-Liste](https://github.com/FrigadeHQ/wainscot/releases) und [offene Issues](https://github.com/FrigadeHQ/wainscot/issues)."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Jan](/de/power-local-llm/jan-review) — Desktop-Chat mit lokalen Modellen.",
          "[GPT4All](/de/power-local-llm/gpt4all-review) — Chat mit lokalen Dokumenten.",
          "[LM Studio](/de/power-local-llm/lm-studio-review) — Lokaler Modellbrowser und Server.",
          "[Verzeichnis für lokale KI-Software](/de/directory) — weitere Werkzeuge für lokale KI."
        ]
      }
    },
    "originalSource": "https://github.com/FrigadeHQ/wainscot"
  },
  "fr": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Easiest Desktop Apps",
    "title": "Hob : avis, une IA locale pour vos fichiers, devenue Wainscot",
    "seoTitle": "Hob (devenu Wainscot) : avis, IA locale pour fichiers",
    "intro": "[Wainscot](https://github.com/FrigadeHQ/wainscot), anciennement Hob, est un assistant de bureau gratuit sous licence MIT de Frigade qui exécute des modèles ouverts sur votre ordinateur et travaille sur documents, tableurs, PDF et photos. La dernière version, 0.2.6 du 30 octobre 2026, porte encore le nom Hob. Cet article s’appuie sur le dépôt, la documentation et les tickets, consultés le 25 décembre 2026 et le 1er janvier 2027.",
    "metaDescription": "Hob s’appelle désormais Wainscot : il choisit un modèle pour votre ordinateur et traite vos fichiers en local, gratuit (MIT). Installation et sécurité.",
    "twitterDescription": "Hob, devenu Wainscot : assistant IA local gratuit qui choisit un modèle pour votre ordinateur.",
    "audience": "Personnes qui veulent un assistant d’IA local pour leurs fichiers sans configurer elles-mêmes des modèles.",
    "readTime": "6 min de lecture",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "hob avis",
    "targetKeywords": [
      "hob avis",
      "hob chat application",
      "hob frigade",
      "assistant ia local fichiers",
      "assistant ia hors ligne",
      "alternative locale chatgpt",
      "hob mcp",
      "wainscot"
    ],
    "current_models_mentioned": [
      "Gemma 4",
      "gpt-oss",
      "Qwen3-VL"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon Mac",
      "Windows PC",
      "Linux PC",
      "8 GB RAM"
    ],
    "leadAnswerBlock": "**Wainscot, l’assistant de bureau appelé Hob jusqu’au 30 décembre 2026, analyse votre matériel, installe un modèle local et travaille sur vos fichiers, avec approbation avant modification et annulation des tâches.** **Il est gratuit sous licence MIT ; les serveurs MCP ajoutés comme connecteurs s’exécutent hors du bac à sable, et l’application le signale avant la connexion.**",
    "quickAnswerTop": {
      "fr": {
        "question": "Wainscot fonctionne-t-il hors ligne ?",
        "answer": "Les discussions et fichiers déjà présents fonctionnent hors ligne ; téléchargements, recherche web, paquets et connecteurs en ligne demandent une connexion. Son atout : selon le projet, il choisit et installe un modèle pour votre machine.",
        "bullets": [
          "Gratuit, sans compte ni abonnement.",
          "S’appuie sur llama.cpp sur votre matériel.",
          "Au moins 8 Go de mémoire, selon l’ancien site."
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
        "label": "Avant d’installer Hob",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que Hob ?",
        "anchor": "what-is-hob"
      },
      {
        "label": "Téléchargement et installation",
        "anchor": "get-it"
      },
      {
        "label": "Installer Wainscot",
        "anchor": "setup"
      },
      {
        "label": "Configuration matérielle requise",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Modèles locaux",
        "anchor": "local-models"
      },
      {
        "label": "Fonctions annoncées par le projet",
        "anchor": "key-features"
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
        "label": "Circulation des données et confidentialité",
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
            "text": "Wainscot est un assistant de bureau qui exécute des modèles ouverts en local et peut lire, créer et modifier des fichiers dans les dossiers partagés."
          },
          {
            "type": "plain-terms",
            "text": "Vous dites quoi faire de vos documents, et un modèle sur votre ordinateur s’en charge au lieu d’un service cloud."
          }
        ],
        "items": [
          "Nom et maintenance : le projet a renommé Hob en Wainscot le 30 décembre 2026 ; la dernière version est la 0.2.6 du 30 octobre 2026.",
          "Éditeur : Frigade, selon le README.",
          "Licence : MIT ; le catalogue classe ses modèles sous Apache 2.0.",
          "Matériel : 8 Go de mémoire au moins ; Mac avec Apple Silicon."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum n’a pas pris en main Wainscot (ex-Hob). Cet article s’appuie sur le dépôt, la documentation et les tickets ; qualité et vitesse sont les affirmations du projet."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer Wainscot",
        "content": "**Vérifiez mémoire et disque, et décidez à quels connecteurs vous faites confiance.**",
        "items": [
          "Mémoire et disque : l’ancien site hob.chat (consulté le 25 décembre 2026) demandait au moins 8 Go de RAM et 10 à 25 Go libres, environ 75 Go pour le plus gros modèle.",
          "Connecteurs : la [documentation des connecteurs](https://github.com/FrigadeHQ/wainscot/blob/main/docs/plugins/connectors.md) indique que les serveurs MCP ne sont pas isolés ; n’ajoutez que des serveurs fiables.",
          "Bac à sable sous Windows, selon un utilisateur : un [ticket ouvert](https://github.com/FrigadeHQ/wainscot/issues/25) signale que le bac à sable Python peut conserver les droits d’administrateur quand l’application est elle-même lancée en administrateur ; ne la lancez pas ainsi.",
          "Windows : l’ancien site indiquait que l’application n’était pas encore signée avec un certificat Microsoft ; Windows peut donc avertir au premier lancement.",
          "Problèmes connus, signalés par des utilisateurs : des tickets ouverts décrivent des [erreurs de conversation sous Windows 11](https://github.com/FrigadeHQ/wainscot/issues/18) et une [recherche web en échec sous Windows 11](https://github.com/FrigadeHQ/wainscot/issues/24).",
          "Alternatives : [Jan](/fr/power-local-llm/jan-review) pour discuter avec des modèles locaux, [GPT4All](/fr/power-local-llm/gpt4all-review) pour vos documents locaux, [LM Studio](/fr/power-local-llm/lm-studio-review) pour choisir et servir les modèles."
        ],
        "note": "Un ticket est le récit d’un utilisateur, pas un défaut confirmé."
      },
      "overview": {
        "id": "what-is-hob",
        "title": "Qu’est-ce que Wainscot ?",
        "content": [
          "**Wainscot vise à accomplir des tâches, pas seulement à discuter :** il travaille sur des pièces jointes et des dossiers de projet, exécute du Python, trace des graphiques, lit les PDF et regarde les images.",
          "Il examine votre matériel et télécharge un modèle d’une liste choisie, dont Gemma 4 sur la plupart des machines et gpt-oss 120B sur les stations de travail. Le 30 décembre 2026, le projet a renommé l’application Hob en Wainscot ; selon le README, discussions, réglages et modèles sont conservés."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Téléchargement et installation",
        "content": [
          "**Wainscot est distribué en téléchargement prêt à l’emploi pour Mac Apple Silicon, Windows et Linux.**"
        ],
        "columns": [
          "Option",
          "Comment l’obtenir"
        ],
        "rows": [
          {
            "Option": "macOS",
            "Comment l’obtenir": "[Hob-mac-arm64.dmg](https://github.com/FrigadeHQ/wainscot/releases/latest), Apple Silicon uniquement"
          },
          {
            "Option": "Windows",
            "Comment l’obtenir": "[Hob-windows-x64.exe](https://github.com/FrigadeHQ/wainscot/releases/latest)"
          },
          {
            "Option": "Linux",
            "Comment l’obtenir": "[Hob-linux-x86_64.AppImage](https://github.com/FrigadeHQ/wainscot/releases/latest)"
          },
          {
            "Option": "Prix",
            "Comment l’obtenir": "Gratuit, MIT"
          },
          {
            "Option": "Code source",
            "Comment l’obtenir": "[FrigadeHQ/wainscot](https://github.com/FrigadeHQ/wainscot), MIT"
          }
        ],
        "note": "Le modèle se télécharge après l’application. Les fichiers de la version 0.2.6 s’appellent encore Hob-…"
      },
      "setup": {
        "id": "setup",
        "title": "Installer Wainscot",
        "numberedItems": [
          "Téléchargez le fichier de votre système depuis la dernière version ; en 0.2.6, il s’appelle encore Hob.",
          "Installez et lancez l’application. Aucun compte requis.",
          "Sous Windows et Linux, changez le disque de téléchargement au premier écran si besoin.",
          "Laissez l’application analyser le matériel et télécharger le modèle recommandé.",
          "Joignez un fichier ou ouvrez un dossier de projet et décrivez la tâche.",
          "Vérifiez chaque modification proposée avant de l’approuver."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Configuration matérielle requise",
        "items": [
          "**Mémoire :** au moins 8 Go selon l’ancien site ; 16 ou 24 Go permettent de plus grands modèles.",
          "**Disque :** 10 à 25 Go libres, environ 75 Go pour le plus gros modèle (ancien site).",
          "**Mac :** Apple Silicon uniquement.",
          "**Windows et Linux :** llama.cpp avec CUDA ou Vulkan."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Modèles locaux",
        "columns": [
          "Mémoire",
          "Modèle choisi",
          "Moteur"
        ],
        "rows": [
          {
            "Mémoire": "Mac 8 Go",
            "Modèle choisi": "Gemma 4 E4B Compact",
            "Moteur": "llama.cpp"
          },
          {
            "Mémoire": "16 Go",
            "Modèle choisi": "Gemma 4 E4B",
            "Moteur": "llama.cpp"
          },
          {
            "Mémoire": "24 Go et plus",
            "Modèle choisi": "Gemma 4 26B",
            "Moteur": "llama.cpp"
          },
          {
            "Mémoire": "Stations de travail",
            "Modèle choisi": "gpt-oss 120B",
            "Moteur": "llama.cpp"
          }
        ],
        "note": "D’après le README du projet. Un petit modèle Qwen3-VL pour les images est téléchargé ensuite."
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions annoncées par le projet",
        "content": [
          "**Ce sont les descriptions du projet.**"
        ],
        "items": [
          "**Fichiers et projets :** travail sur des pièces jointes ou des dossiers, avec accord avant modification et annulation par tâche.",
          "**Code :** Python avec les bibliothèques de données courantes, limité au dossier de la conversation.",
          "**Images et PDF :** lit photos, captures et PDF numérisés ; remplissage de formulaires sur Mac.",
          "**Web :** recherche via un métamoteur qui tourne sur votre ordinateur.",
          "**Dictée et langues :** reconnaissance vocale sur l’appareil et interface en 32 langues.",
          "**Extensions :** skills, outils Python et connecteurs MCP, paquets .mcpb compris."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemples d’utilisation",
        "items": [
          "**Remplir un formulaire PDF** (Mac).",
          "**Traiter un tableur :** Python s’exécute dans un bac à sable limité au dossier de la discussion.",
          "**Lire un reçu ou une capture** en la collant.",
          "**Rechercher avec l’accès web** via un moteur qui tourne sur votre machine ; désactivez-le si rien ne doit sortir."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs fréquentes",
        "items": [
          "**Ne supprimer que l’application.** Sur Mac et Linux les modèles restent ; utilisez Réglages → Fichiers et stockage → Supprimer.",
          "**Effacer les dossiers encore nommés Hob.** Le README demande de les garder.",
          "**Ajouter un serveur MCP douteux.** Les connecteurs ne sont pas isolés.",
          "**Vouloir charger ses propres modèles.** L’application choisit dans une liste."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Circulation des données et confidentialité",
        "content": [
          "**Selon la [documentation](https://github.com/FrigadeHQ/wainscot/blob/main/docs/README.md), conversations et fichiers restent sur votre machine, sans télémétrie.** Wainscot va en ligne pour télécharger des modèles et en chercher de nouveaux et, si l’accès web est activé, pour la recherche, les données du code et les paquets PyPI.",
          "Le [code de mise à jour](https://github.com/FrigadeHQ/wainscot/blob/main/app/src/main/updates.ts) interroge aussi GitHub, télécharge les nouvelles versions en arrière-plan et les installe à la fermeture. Les connecteurs ajoutés vont en ligne à l’usage."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concurrents et alternatives",
        "columns": [
          "Application",
          "Plateformes",
          "Prix / licence",
          "Différence principale"
        ],
        "rows": [
          {
            "Application": "[Jan](/fr/power-local-llm/jan-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / Apache 2.0 (variante)",
            "Différence principale": "Chat avec choix de modèles locaux et fournisseurs cloud en option"
          },
          {
            "Application": "[GPT4All](/fr/power-local-llm/gpt4all-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Chat sur documents locaux ; dépôt inchangé depuis mai 2025"
          },
          {
            "Application": "[LM Studio](/fr/power-local-llm/lm-studio-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / propriétaire",
            "Différence principale": "Explorateur de modèles et serveur local ; code fermé"
          }
        ],
        "note": "Fondé sur nos propres avis sur ces applications."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Wainscot est-il gratuit ?",
            "a": "Oui. L’application est sous MIT, sans compte ni abonnement ; les services connectés peuvent facturer leurs frais."
          },
          {
            "q": "Quelles machines sont prises en charge ?",
            "a": "Les Mac Apple Silicon, les PC Windows et Linux, avec au moins 8 Go de mémoire selon l’ancien site."
          },
          {
            "q": "Comment le désinstaller ?",
            "a": "Réglages, Fichiers et stockage, Supprimer Wainscot. Sur Mac et Linux, supprimer seulement l’application laisse les modèles."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Wainscot convient à qui veut un assistant local pour ses fichiers sans choisir soi-même les modèles. Ajoutez les connecteurs avec prudence et coupez l’accès web si rien ne doit sortir. Ce n’est pas pour les Mac Intel ni pour vos propres fichiers de modèles."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[README](https://github.com/FrigadeHQ/wainscot#readme) et [documentation](https://github.com/FrigadeHQ/wainscot/blob/main/docs/README.md), consultés le 1er janvier 2027 ; ancien site hob.chat, consulté le 25 décembre 2026.",
          "[README](https://github.com/FrigadeHQ/wainscot#readme), [documentation](https://github.com/FrigadeHQ/wainscot/blob/main/docs/README.md) et [documentation des connecteurs](https://github.com/FrigadeHQ/wainscot/blob/main/docs/plugins/connectors.md).",
          "[Liste des versions](https://github.com/FrigadeHQ/wainscot/releases) et [tickets ouverts](https://github.com/FrigadeHQ/wainscot/issues)."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Jan](/fr/power-local-llm/jan-review) — chat de bureau avec modèles locaux.",
          "[GPT4All](/fr/power-local-llm/gpt4all-review) — chat sur documents locaux.",
          "[LM Studio](/fr/power-local-llm/lm-studio-review) — explorateur de modèles et serveur local.",
          "[Annuaire des logiciels d’IA locale](/fr/directory) — d’autres outils d’IA locale."
        ]
      }
    },
    "originalSource": "https://github.com/FrigadeHQ/wainscot"
  },
  "es": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Easiest Desktop Apps",
    "title": "Hob (ahora Wainscot): reseña, IA local para tus archivos",
    "seoTitle": "Hob (ahora Wainscot): reseña de IA local",
    "intro": "[Wainscot](https://github.com/FrigadeHQ/wainscot), antes Hob, es un asistente de escritorio gratuito con licencia MIT de Frigade que ejecuta modelos abiertos en tu ordenador y trabaja con documentos, hojas de cálculo, PDF y fotos. La última versión, 0.2.6 del 30 de octubre de 2026, aún lleva el nombre Hob. Esta reseña se basa en el repositorio, la documentación y las incidencias, consultados el 25 de diciembre de 2026 y el 1 de enero de 2027.",
    "metaDescription": "Hob ahora se llama Wainscot: elige un modelo para tu equipo y trabaja con tus archivos en local, gratis (MIT). Instalación, memoria y privacidad.",
    "twitterDescription": "Hob, ahora Wainscot: asistente de IA local gratuito que elige un modelo para tu equipo.",
    "audience": "Quien quiere un asistente de IA local para sus archivos sin configurar modelos a mano.",
    "readTime": "6 min de lectura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "hob reseña",
    "targetKeywords": [
      "hob reseña",
      "hob chat app",
      "hob frigade",
      "asistente ia local archivos",
      "asistente ia sin conexión",
      "alternativa local a chatgpt",
      "hob mcp",
      "wainscot"
    ],
    "current_models_mentioned": [
      "Gemma 4",
      "gpt-oss",
      "Qwen3-VL"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon Mac",
      "Windows PC",
      "Linux PC",
      "8 GB RAM"
    ],
    "leadAnswerBlock": "**Wainscot, el asistente de escritorio llamado Hob hasta el 30 de diciembre de 2026, revisa tu hardware, instala un modelo local y trabaja con tus archivos, con aprobación antes de cambios y deshacer en las tareas.** **Es gratuito con licencia MIT; los servidores MCP que añadas como conectores se ejecutan fuera del entorno aislado, y la app lo avisa antes de conectarlos.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Funciona Wainscot sin conexión?",
        "answer": "Los chats y archivos ya presentes funcionan sin conexión; descargas de modelos, búsqueda web, paquetes y conectores en línea necesitan red. Su atractivo: según el proyecto, elige e instala un modelo para tu equipo.",
        "bullets": [
          "Gratis, sin cuenta ni suscripción.",
          "Funciona con llama.cpp en tu hardware.",
          "Al menos 8 GB de memoria, según la antigua web."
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
        "label": "Antes de instalar Hob",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es Hob?",
        "anchor": "what-is-hob"
      },
      {
        "label": "Descarga e instalación",
        "anchor": "get-it"
      },
      {
        "label": "Cómo configurar Wainscot",
        "anchor": "setup"
      },
      {
        "label": "Requisitos de hardware",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Soporte de modelos locales",
        "anchor": "local-models"
      },
      {
        "label": "Funciones que declara el proyecto",
        "anchor": "key-features"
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
            "text": "Wainscot es un asistente de escritorio que ejecuta modelos abiertos en local y puede leer, crear y cambiar archivos en las carpetas que compartas."
          },
          {
            "type": "plain-terms",
            "text": "Le dices qué hacer con tus documentos y un modelo en tu ordenador lo hace en lugar de un servicio en la nube."
          }
        ],
        "items": [
          "Nombre y mantenimiento: el proyecto renombró Hob a Wainscot el 30 de diciembre de 2026; la última versión es la 0.2.6 del 30 de octubre de 2026.",
          "Autor: Frigade, según el README.",
          "Licencia: MIT; el catálogo marca sus modelos como Apache 2.0.",
          "Hardware: 8 GB de memoria o más; los Mac necesitan Apple Silicon."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum no ha probado Wainscot (antes Hob) de forma práctica. Esta reseña se basa en el repositorio, la documentación y las incidencias; calidad y velocidad son afirmaciones del proyecto."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar Wainscot",
        "content": "**Revisa memoria y disco y decide en qué conectores confías.**",
        "items": [
          "Memoria y disco: la antigua web hob.chat (consultada el 25 de diciembre de 2026) pedía al menos 8 GB de RAM y 10 a 25 GB libres, unos 75 GB para el modelo mayor.",
          "Conectores: la [documentación de conectores](https://github.com/FrigadeHQ/wainscot/blob/main/docs/plugins/connectors.md) dice que los servidores MCP no van en sandbox; añade solo los de confianza.",
          "Sandbox en Windows, según un usuario: una [incidencia abierta](https://github.com/FrigadeHQ/wainscot/issues/25) dice que el sandbox de Python puede conservar permisos de administrador si la propia app se inicia como administrador; no la ejecutes así.",
          "Windows: la antigua web indicaba que la app aún no estaba firmada con un certificado de Microsoft, por lo que Windows puede avisar al abrirla.",
          "Problemas conocidos, según usuarios: hay incidencias abiertas sobre [errores de chat en Windows 11](https://github.com/FrigadeHQ/wainscot/issues/18) y [fallos de la búsqueda web en Windows 11](https://github.com/FrigadeHQ/wainscot/issues/24).",
          "Alternativas: [Jan](/es/power-local-llm/jan-review) para chatear con modelos locales, [GPT4All](/es/power-local-llm/gpt4all-review) para tus documentos, [LM Studio](/es/power-local-llm/lm-studio-review) para elegir y servir modelos tú mismo."
        ],
        "note": "Una incidencia es el relato de un usuario, no un fallo confirmado."
      },
      "overview": {
        "id": "what-is-hob",
        "title": "¿Qué es Wainscot?",
        "content": [
          "**Wainscot busca hacer tareas, no solo conversar:** trabaja con archivos adjuntos y carpetas de proyecto, ejecuta Python, dibuja gráficos, lee PDF y mira imágenes.",
          "Analiza tu hardware y descarga un modelo de una lista seleccionada, entre ellos Gemma 4 en la mayoría de equipos y gpt-oss 120B en estaciones de trabajo. El 30 de diciembre de 2026 el proyecto cambió el nombre de Hob a Wainscot; según el README, chats, ajustes y modelos descargados se conservan."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Descarga e instalación",
        "content": [
          "**Wainscot se distribuye como descarga lista para Mac con Apple Silicon, Windows y Linux.**"
        ],
        "columns": [
          "Opción",
          "Cómo conseguirlo"
        ],
        "rows": [
          {
            "Opción": "macOS",
            "Cómo conseguirlo": "[Hob-mac-arm64.dmg](https://github.com/FrigadeHQ/wainscot/releases/latest), solo Apple Silicon"
          },
          {
            "Opción": "Windows",
            "Cómo conseguirlo": "[Hob-windows-x64.exe](https://github.com/FrigadeHQ/wainscot/releases/latest)"
          },
          {
            "Opción": "Linux",
            "Cómo conseguirlo": "[Hob-linux-x86_64.AppImage](https://github.com/FrigadeHQ/wainscot/releases/latest)"
          },
          {
            "Opción": "Precio",
            "Cómo conseguirlo": "Gratis, MIT"
          },
          {
            "Opción": "Código fuente",
            "Cómo conseguirlo": "[FrigadeHQ/wainscot](https://github.com/FrigadeHQ/wainscot), MIT"
          }
        ],
        "note": "El modelo se descarga después de la app. Los archivos de la versión 0.2.6 aún se llaman Hob-…"
      },
      "setup": {
        "id": "setup",
        "title": "Cómo configurar Wainscot",
        "numberedItems": [
          "Descarga el archivo de tu sistema en la última versión; en la 0.2.6 aún se llama Hob.",
          "Instala y abre la app. No necesitas cuenta.",
          "En Windows y Linux, cambia el disco de descarga en la primera pantalla si hace falta.",
          "Deja que la app revise el hardware y descargue el modelo recomendado.",
          "Adjunta un archivo o abre una carpeta de proyecto y describe la tarea.",
          "Revisa cada cambio propuesto antes de aprobarlo."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware",
        "items": [
          "**Memoria:** al menos 8 GB según la antigua web; 16 o 24 GB permiten modelos mayores.",
          "**Disco:** 10 a 25 GB libres, unos 75 GB para el modelo mayor (antigua web).",
          "**Mac:** solo Apple Silicon.",
          "**Windows y Linux:** llama.cpp con CUDA o Vulkan."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Soporte de modelos locales",
        "columns": [
          "Memoria del equipo",
          "Modelo elegido",
          "Motor"
        ],
        "rows": [
          {
            "Memoria del equipo": "Mac de 8 GB",
            "Modelo elegido": "Gemma 4 E4B Compact",
            "Motor": "llama.cpp"
          },
          {
            "Memoria del equipo": "16 GB",
            "Modelo elegido": "Gemma 4 E4B",
            "Motor": "llama.cpp"
          },
          {
            "Memoria del equipo": "24 GB o más",
            "Modelo elegido": "Gemma 4 26B",
            "Motor": "llama.cpp"
          },
          {
            "Memoria del equipo": "Estaciones de trabajo",
            "Modelo elegido": "gpt-oss 120B",
            "Motor": "llama.cpp"
          }
        ],
        "note": "Según el README del proyecto. Un pequeño modelo Qwen3-VL para imágenes se descarga después."
      },
      "features": {
        "id": "key-features",
        "title": "Funciones que declara el proyecto",
        "content": [
          "**Son las descripciones del proyecto.**"
        ],
        "items": [
          "**Archivos y proyectos:** trabajo con adjuntos o carpetas, con aprobación antes de cambiar y deshacer por tarea.",
          "**Código:** Python con las bibliotecas de datos habituales, limitado a la carpeta del chat.",
          "**Imágenes y PDF:** lee fotos, capturas y PDF escaneados; rellena formularios en Mac.",
          "**Web:** busca con un metabuscador que se ejecuta en tu ordenador.",
          "**Dictado e idiomas:** voz a texto en el equipo e interfaz en 32 idiomas.",
          "**Complementos:** skills, herramientas Python y conectores MCP, incluidos paquetes .mcpb."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Ejemplos de uso",
        "items": [
          "**Rellenar un formulario PDF** (Mac).",
          "**Trabajar con hojas de cálculo:** ejecuta Python en un entorno aislado limitado a la carpeta del chat.",
          "**Leer un recibo o captura** pegándolo.",
          "**Investigar con acceso web** mediante un buscador en tu equipo; desactívalo si nada debe salir."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores comunes",
        "items": [
          "**Borrar solo la app.** En Mac y Linux quedan los modelos; usa Ajustes → Archivos y almacenamiento → Eliminar.",
          "**Borrar carpetas aún llamadas Hob.** El README pide conservarlas.",
          "**Añadir un servidor MCP no fiable.** Los conectores no están aislados.",
          "**Querer cargar tus propios modelos.** La app elige de una lista."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**Según la [documentación](https://github.com/FrigadeHQ/wainscot/blob/main/docs/README.md), chats y archivos se quedan en tu equipo y no hay telemetría.** Wainscot se conecta para descargar modelos y buscar nuevos y, con el acceso web activado, para buscar, obtener datos para el código e instalar paquetes de PyPI.",
          "El [código de actualización](https://github.com/FrigadeHQ/wainscot/blob/main/app/src/main/updates.ts) además consulta GitHub, descarga las versiones nuevas en segundo plano y las instala al cerrar. Los conectores que añadas salen a internet al usarse."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competidores y alternativas",
        "columns": [
          "Aplicación",
          "Plataformas",
          "Precio / licencia",
          "Diferencia principal"
        ],
        "rows": [
          {
            "Aplicación": "[Jan](/es/power-local-llm/jan-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / Apache 2.0 (variante)",
            "Diferencia principal": "Chat con modelos locales a elegir y proveedores en la nube opcionales"
          },
          {
            "Aplicación": "[GPT4All](/es/power-local-llm/gpt4all-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia principal": "Chat con documentos locales; repositorio sin cambios desde mayo de 2025"
          },
          {
            "Aplicación": "[LM Studio](/es/power-local-llm/lm-studio-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / propietaria",
            "Diferencia principal": "Explorador de modelos y servidor local; código cerrado"
          }
        ],
        "note": "Basado en nuestras propias reseñas de esas apps."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Es gratis Wainscot?",
            "a": "Sí. La app es MIT, sin cuenta ni suscripción; los servicios que conectes pueden cobrar lo suyo."
          },
          {
            "q": "¿Qué equipos admite?",
            "a": "Mac con Apple Silicon, PC con Windows y Linux, con al menos 8 GB de memoria según la antigua web."
          },
          {
            "q": "¿Cómo lo elimino?",
            "a": "En Ajustes, Archivos y almacenamiento, Eliminar Wainscot. En Mac y Linux, borrar solo la app deja los modelos."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "Wainscot encaja si quieres un asistente local para tus archivos sin elegir modelos. Añade conectores con cuidado y desactiva el acceso web si nada debe salir. No es para Mac con Intel ni para usar tus propios archivos de modelo."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[README](https://github.com/FrigadeHQ/wainscot#readme) y [documentación](https://github.com/FrigadeHQ/wainscot/blob/main/docs/README.md), consultados el 1 de enero de 2027; antigua web hob.chat, consultada el 25 de diciembre de 2026.",
          "[README](https://github.com/FrigadeHQ/wainscot#readme), [documentación](https://github.com/FrigadeHQ/wainscot/blob/main/docs/README.md) y [documentación de conectores](https://github.com/FrigadeHQ/wainscot/blob/main/docs/plugins/connectors.md).",
          "[Lista de versiones](https://github.com/FrigadeHQ/wainscot/releases) e [incidencias abiertas](https://github.com/FrigadeHQ/wainscot/issues)."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Jan](/es/power-local-llm/jan-review) — chat de escritorio con modelos locales.",
          "[GPT4All](/es/power-local-llm/gpt4all-review) — chat con documentos locales.",
          "[LM Studio](/es/power-local-llm/lm-studio-review) — explorador de modelos y servidor local.",
          "[Directorio de software de IA local](/es/directory) — más herramientas de IA local."
        ]
      }
    },
    "originalSource": "https://github.com/FrigadeHQ/wainscot"
  },
  "pt": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Easiest Desktop Apps",
    "title": "Hob (agora Wainscot): análise, IA local para seus arquivos",
    "seoTitle": "Hob (agora Wainscot): análise de IA local",
    "intro": "[Wainscot](https://github.com/FrigadeHQ/wainscot), antes Hob, é um assistente de desktop grátis sob licença MIT, da Frigade, que executa modelos abertos no seu computador e trabalha com documentos, planilhas, PDFs e fotos. A versão mais recente, 0.2.6 de 30 de outubro de 2026, ainda leva o nome Hob. Esta análise se baseia no repositório, na documentação e nas issues, lidos em 25 de dezembro de 2026 e 1 de janeiro de 2027.",
    "metaDescription": "O Hob agora se chama Wainscot: escolhe um modelo para seu computador e trabalha nos arquivos localmente, grátis (MIT). Instalação e privacidade.",
    "twitterDescription": "Hob, agora Wainscot: assistente de IA local grátis que escolhe um modelo para seu computador.",
    "audience": "Quem quer um assistente de IA local para os próprios arquivos sem configurar modelos manualmente.",
    "readTime": "6 min de leitura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "hob análise",
    "targetKeywords": [
      "hob análise",
      "hob chat app",
      "hob frigade",
      "assistente ia local arquivos",
      "assistente ia offline",
      "alternativa local ao chatgpt",
      "hob mcp",
      "wainscot"
    ],
    "current_models_mentioned": [
      "Gemma 4",
      "gpt-oss",
      "Qwen3-VL"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon Mac",
      "Windows PC",
      "Linux PC",
      "8 GB RAM"
    ],
    "leadAnswerBlock": "**O Wainscot, o assistente de desktop chamado Hob até 30 de dezembro de 2026, verifica seu hardware, instala um modelo local e trabalha nos seus arquivos, com aprovação antes de mudanças e desfazer nas tarefas.** **É grátis sob licença MIT; servidores MCP adicionados como conectores rodam fora do sandbox de código, e o app avisa antes de conectar.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O Wainscot funciona offline?",
        "answer": "Conversas e arquivos já presentes funcionam offline; downloads de modelos, busca na web, pacotes e conectores online precisam de conexão. O atrativo: segundo o projeto, ele escolhe e instala um modelo para sua máquina.",
        "bullets": [
          "Grátis, sem conta nem assinatura.",
          "Roda com llama.cpp no seu hardware.",
          "Ao menos 8 GB de memória, segundo o antigo site."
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
        "label": "Antes de instalar o Hob",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o Hob?",
        "anchor": "what-is-hob"
      },
      {
        "label": "Download e instalação",
        "anchor": "get-it"
      },
      {
        "label": "Como configurar o Wainscot",
        "anchor": "setup"
      },
      {
        "label": "Requisitos de hardware",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Suporte a modelos locais",
        "anchor": "local-models"
      },
      {
        "label": "Recursos declarados pelo projeto",
        "anchor": "key-features"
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
        "label": "Leia também",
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
            "text": "O Wainscot é um assistente de desktop que roda modelos abertos localmente e pode ler, criar e alterar arquivos nas pastas que você compartilhar."
          },
          {
            "type": "plain-terms",
            "text": "Você diz o que fazer com seus documentos e um modelo no seu computador faz o trabalho no lugar de um serviço de nuvem."
          }
        ],
        "items": [
          "Nome e manutenção: o projeto renomeou o Hob para Wainscot em 30 de dezembro de 2026; a versão mais recente é a 0.2.6 de 30 de outubro de 2026.",
          "Criador: Frigade, segundo o README.",
          "Licença: MIT; o catálogo lista os modelos como Apache 2.0.",
          "Hardware: 8 GB de memória ou mais; no Mac, Apple Silicon."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "O PromptQuorum não fez testes práticos do Wainscot (antes Hob). Esta análise se baseia no repositório, documentação e issues; qualidade e velocidade são afirmações do projeto."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o Wainscot",
        "content": "**Confira memória e disco e decida em quais conectores você confia.**",
        "items": [
          "Memória e disco: o antigo site hob.chat (lido em 25 de dezembro de 2026) pedia ao menos 8 GB de RAM e 10 a 25 GB livres, cerca de 75 GB para o maior modelo.",
          "Conectores: a [documentação de conectores](https://github.com/FrigadeHQ/wainscot/blob/main/docs/plugins/connectors.md) diz que servidores MCP não rodam em sandbox; adicione só os confiáveis.",
          "Sandbox no Windows, segundo um usuário: uma [issue aberta](https://github.com/FrigadeHQ/wainscot/issues/25) diz que o sandbox de Python pode manter privilégios de administrador quando o próprio app é iniciado como administrador; não o execute assim.",
          "Windows: o antigo site dizia que o app ainda não era assinado com certificado da Microsoft, então o Windows pode avisar na primeira execução.",
          "Problemas conhecidos, relatados por usuários: há issues abertas sobre [erros de chat no Windows 11](https://github.com/FrigadeHQ/wainscot/issues/18) e [falha na busca web no Windows 11](https://github.com/FrigadeHQ/wainscot/issues/24).",
          "Alternativas: [Jan](/pt/power-local-llm/jan-review) para conversar com modelos locais, [GPT4All](/pt/power-local-llm/gpt4all-review) para seus documentos, [LM Studio](/pt/power-local-llm/lm-studio-review) para escolher e servir modelos você mesmo."
        ],
        "note": "Uma issue é o relato de um usuário, não um defeito confirmado."
      },
      "overview": {
        "id": "what-is-hob",
        "title": "O que é o Wainscot?",
        "content": [
          "**O Wainscot quer cumprir tarefas, não só conversar:** trabalha com anexos e pastas de projeto, executa Python, desenha gráficos, lê PDFs e olha imagens.",
          "Ele avalia o hardware e baixa um modelo de uma lista selecionada, entre eles o Gemma 4 na maioria dos computadores e o gpt-oss 120B em estações de trabalho. Em 30 de dezembro de 2026 o projeto renomeou o app de Hob para Wainscot; segundo o README, conversas, ajustes e modelos são mantidos."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Download e instalação",
        "content": [
          "**O Wainscot é distribuído como download pronto para Mac com Apple Silicon, Windows e Linux.**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "macOS",
            "Como obter": "[Hob-mac-arm64.dmg](https://github.com/FrigadeHQ/wainscot/releases/latest), só Apple Silicon"
          },
          {
            "Opção": "Windows",
            "Como obter": "[Hob-windows-x64.exe](https://github.com/FrigadeHQ/wainscot/releases/latest)"
          },
          {
            "Opção": "Linux",
            "Como obter": "[Hob-linux-x86_64.AppImage](https://github.com/FrigadeHQ/wainscot/releases/latest)"
          },
          {
            "Opção": "Preço",
            "Como obter": "Grátis, MIT"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[FrigadeHQ/wainscot](https://github.com/FrigadeHQ/wainscot), MIT"
          }
        ],
        "note": "O modelo é baixado depois do app. Os arquivos da versão 0.2.6 ainda se chamam Hob-…"
      },
      "setup": {
        "id": "setup",
        "title": "Como configurar o Wainscot",
        "numberedItems": [
          "Baixe o arquivo do seu sistema na versão mais recente; na 0.2.6 ainda se chama Hob.",
          "Instale e abra o app. Não é preciso conta.",
          "No Windows e Linux, mude o disco de download na primeira tela se precisar.",
          "Deixe o app verificar o hardware e baixar o modelo recomendado.",
          "Anexe um arquivo ou abra uma pasta de projeto e descreva a tarefa.",
          "Revise cada mudança proposta antes de aprovar."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware",
        "items": [
          "**Memória:** ao menos 8 GB segundo o antigo site; 16 ou 24 GB permitem modelos maiores.",
          "**Disco:** 10 a 25 GB livres, cerca de 75 GB para o maior modelo (antigo site).",
          "**Mac:** apenas Apple Silicon.",
          "**Windows e Linux:** llama.cpp com CUDA ou Vulkan."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Suporte a modelos locais",
        "columns": [
          "Memória do computador",
          "Modelo escolhido",
          "Motor"
        ],
        "rows": [
          {
            "Memória do computador": "Mac de 8 GB",
            "Modelo escolhido": "Gemma 4 E4B Compact",
            "Motor": "llama.cpp"
          },
          {
            "Memória do computador": "16 GB",
            "Modelo escolhido": "Gemma 4 E4B",
            "Motor": "llama.cpp"
          },
          {
            "Memória do computador": "24 GB ou mais",
            "Modelo escolhido": "Gemma 4 26B",
            "Motor": "llama.cpp"
          },
          {
            "Memória do computador": "Estações de trabalho",
            "Modelo escolhido": "gpt-oss 120B",
            "Motor": "llama.cpp"
          }
        ],
        "note": "Segundo o README do projeto. Um pequeno modelo Qwen3-VL para imagens é baixado depois."
      },
      "features": {
        "id": "key-features",
        "title": "Recursos declarados pelo projeto",
        "content": [
          "**São as descrições do projeto.**"
        ],
        "items": [
          "**Arquivos e projetos:** trabalho com anexos ou pastas, com aprovação antes de mudar e desfazer por tarefa.",
          "**Código:** Python com as bibliotecas de dados comuns, restrito à pasta da conversa.",
          "**Imagens e PDFs:** lê fotos, capturas e PDFs digitalizados; preenche formulários no Mac.",
          "**Web:** busca por um metabuscador que roda no seu computador.",
          "**Ditado e idiomas:** fala para texto no aparelho e interface em 32 idiomas.",
          "**Plugins:** skills, ferramentas Python e conectores MCP, incluindo pacotes .mcpb."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemplos de uso",
        "items": [
          "**Preencher um formulário PDF** (Mac).",
          "**Trabalhar com planilhas:** o app roda Python em um sandbox limitado à pasta da conversa.",
          "**Ler um recibo ou captura** colando-o.",
          "**Pesquisar com acesso à web** por um buscador no seu computador; desligue se nada puder sair."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "items": [
          "**Apagar só o app.** No Mac e Linux os modelos ficam; use Ajustes → Arquivos e armazenamento → Remover.",
          "**Apagar pastas ainda chamadas Hob.** O README pede para mantê-las.",
          "**Adicionar um servidor MCP não confiável.** Conectores não são isolados.",
          "**Querer carregar seus próprios modelos.** O app escolhe de uma lista."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**Segundo a [documentação](https://github.com/FrigadeHQ/wainscot/blob/main/docs/README.md), conversas e arquivos ficam na máquina e não há telemetria.** O Wainscot vai à rede para baixar modelos e procurar novos e, com o acesso web ligado, para buscar, obter dados para código e instalar pacotes do PyPI.",
          "O [código de atualização](https://github.com/FrigadeHQ/wainscot/blob/main/app/src/main/updates.ts) também consulta o GitHub, baixa versões novas em segundo plano e as instala ao fechar. Conectores adicionados acessam a rede quando usados."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concorrentes e alternativas",
        "columns": [
          "Aplicativo",
          "Plataformas",
          "Preço / licença",
          "Principal diferença"
        ],
        "rows": [
          {
            "Aplicativo": "[Jan](/pt/power-local-llm/jan-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Grátis / Apache 2.0 (variante)",
            "Principal diferença": "Chat com modelos locais à escolha e nuvem opcional"
          },
          {
            "Aplicativo": "[GPT4All](/pt/power-local-llm/gpt4all-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "Chat com documentos locais; repositório sem mudanças desde maio de 2025"
          },
          {
            "Aplicativo": "[LM Studio](/pt/power-local-llm/lm-studio-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Grátis / proprietária",
            "Principal diferença": "Navegador de modelos e servidor local; código fechado"
          }
        ],
        "note": "Baseado em nossas próprias análises desses apps."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Wainscot é grátis?",
            "a": "Sim. O app é MIT, sem conta nem assinatura; serviços conectados podem cobrar suas próprias taxas."
          },
          {
            "q": "Quais computadores são aceitos?",
            "a": "Mac com Apple Silicon, PCs com Windows e Linux, com ao menos 8 GB de memória segundo o antigo site."
          },
          {
            "q": "Como remover?",
            "a": "Em Configurações, Arquivos e armazenamento, Remover Wainscot. No Mac e no Linux, apagar só o app deixa os modelos."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O Wainscot serve para quem quer um assistente local para arquivos sem escolher modelos. Adicione conectores com cuidado e desligue o acesso web se nada puder sair. Não é para Mac com Intel nem para usar seus próprios arquivos de modelo."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[README](https://github.com/FrigadeHQ/wainscot#readme) e [documentação](https://github.com/FrigadeHQ/wainscot/blob/main/docs/README.md), lidos em 1 de janeiro de 2027; antigo site hob.chat, lido em 25 de dezembro de 2026.",
          "[README](https://github.com/FrigadeHQ/wainscot#readme), [documentação](https://github.com/FrigadeHQ/wainscot/blob/main/docs/README.md) e [documentação de conectores](https://github.com/FrigadeHQ/wainscot/blob/main/docs/plugins/connectors.md).",
          "[Lista de versões](https://github.com/FrigadeHQ/wainscot/releases) e [issues abertas](https://github.com/FrigadeHQ/wainscot/issues)."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leia também",
        "items": [
          "[Jan](/pt/power-local-llm/jan-review) — chat de desktop com modelos locais.",
          "[GPT4All](/pt/power-local-llm/gpt4all-review) — chat com documentos locais.",
          "[LM Studio](/pt/power-local-llm/lm-studio-review) — navegador de modelos e servidor local.",
          "[Diretório de software de IA local](/pt/directory) — mais ferramentas de IA local."
        ]
      }
    },
    "originalSource": "https://github.com/FrigadeHQ/wainscot"
  },
  "ja": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Easiest Desktop Apps",
    "title": "Hobレビュー：ファイル作業向けローカルAI（現Wainscot）",
    "seoTitle": "Hob（現Wainscot）レビュー",
    "intro": "[Wainscot](https://github.com/FrigadeHQ/wainscot)（旧称 Hob）は Frigade の無料の MIT ライセンス・デスクトップアシスタントで、自分の PC でオープンウェイトモデルを動かし、文書、表、PDF、写真を扱います。最新版の 0.2.6（2026年10月30日）はまだ Hob の名前です。本記事はリポジトリ、文書、issue を2026年12月25日と2027年1月1日に確認した内容に基づきます。",
    "metaDescription": "Hob は Wainscot に改名。PC に合うモデルを選び、ファイル作業を端末内で行う無料（MIT）アプリ。導入手順、必要環境、注意点。",
    "twitterDescription": "Hob（現 Wainscot）：PC に合うモデルを選ぶ無料のローカル AI アシスタント。",
    "audience": "モデルを自分で設定せずに、手元のファイルを扱うローカルAIアシスタントがほしい人。",
    "readTime": "6分で読める",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Hob レビュー",
    "targetKeywords": [
      "Hob レビュー",
      "Hob チャットアプリ",
      "Hob Frigade",
      "ローカルAIアシスタント ファイル",
      "オフライン AI アシスタント",
      "ChatGPT 代替 ローカル",
      "Hob MCP",
      "wainscot"
    ],
    "current_models_mentioned": [
      "Gemma 4",
      "gpt-oss",
      "Qwen3-VL"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon Mac",
      "Windows PC",
      "Linux PC",
      "8 GB RAM"
    ],
    "leadAnswerBlock": "**2026年12月30日まで Hob と呼ばれていた Wainscot は、ハードウェアを確認してローカルモデルを設定し、変更前の承認と作業の取り消しを備えてファイル作業を行うデスクトップアシスタントです。** **MIT ライセンスで無料です。コネクターとして追加する MCP サーバーはコードのサンドボックス外で動き、接続前にアプリがその旨を示します。**",
    "quickAnswerTop": {
      "ja": {
        "question": "Wainscotはオフラインで動きますか？",
        "answer": "端末内のファイルとチャットはオフラインで使え、モデルのダウンロード、Web 検索、パッケージ導入、オンラインコネクターには接続が必要です。魅力は、プロジェクトによると PC に合うモデルを選んで設定してくれる点です。",
        "bullets": [
          "無料で、アカウントもサブスクもありません。",
          "llama.cppで手元のハードウェアを使います。",
          "以前のサイトではメモリ8GB以上です。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "クイック回答",
        "anchor": "quick-answer"
      },
      {
        "label": "Hobをインストールする前に",
        "anchor": "before-you-install"
      },
      {
        "label": "Hobとは？",
        "anchor": "what-is-hob"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "Wainscot の設定手順",
        "anchor": "setup"
      },
      {
        "label": "ハードウェア要件",
        "anchor": "hardware-requirements"
      },
      {
        "label": "ローカルモデル対応",
        "anchor": "local-models"
      },
      {
        "label": "プロジェクトが示す機能",
        "anchor": "key-features"
      },
      {
        "label": "使用例",
        "anchor": "usage-examples"
      },
      {
        "label": "よくある失敗",
        "anchor": "common-mistakes"
      },
      {
        "label": "データの流れとプライバシー",
        "anchor": "privacy"
      },
      {
        "label": "競合と代替ツール",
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
        "title": "重要ポイント",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Wainscotはオープンモデルをローカルで動かし、共有したフォルダー内のファイルを読み、作成し、変更できるデスクトップアシスタントです。"
          },
          {
            "type": "plain-terms",
            "text": "書類に何をしたいか伝えると、クラウドではなく自分のPC上のモデルが作業します。"
          }
        ],
        "items": [
          "名称と更新：プロジェクトは2026年12月30日に Hob を Wainscot に改名しました。最新版は2026年10月30日の 0.2.6 です。",
          "開発元：READMEによるとFrigade。",
          "ライセンス：MIT。カタログ上のモデルはApache 2.0。",
          "推奨環境：メモリ8GB以上。MacはApple Siliconが必要。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum は Wainscot（旧 Hob）を実機で試していません。本記事はリポジトリ、文書、issue に基づき、品質と速度はプロジェクトの説明です。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Wainscotをインストールする前に",
        "content": "**メモリと空き容量を確認し、どのコネクタを信頼するか決めてください。**",
        "items": [
          "メモリと空き容量：以前の hob.chat（2026年12月25日確認）は RAM 8 GB 以上、空き 10〜25 GB（最大モデルは約75 GB）を求めていました。",
          "コネクタ：[コネクタの説明](https://github.com/FrigadeHQ/wainscot/blob/main/docs/plugins/connectors.md)にはMCPサーバーはサンドボックス化されないとあります。信頼できるものだけ追加してください。",
          "Windowsのサンドボックス（ユーザー報告）：[未解決のIssue](https://github.com/FrigadeHQ/wainscot/issues/25)によると、アプリを管理者として起動すると、Pythonのサンドボックスが管理者権限を引き継ぐ場合があります。管理者として実行しないでください。",
          "Windows：以前のサイトはアプリが Microsoft の証明書で署名されていないとしていたため、初回起動時に警告が出る場合があります。",
          "利用者報告の既知の問題：[Windows 11での会話エラー](https://github.com/FrigadeHQ/wainscot/issues/18)と[ウェブ検索の失敗](https://github.com/FrigadeHQ/wainscot/issues/24)が未解決です。",
          "代替：ローカルモデルと会話するなら[Jan](/ja/power-local-llm/jan-review)、手元の文書なら[GPT4All](/ja/power-local-llm/gpt4all-review)、モデルを自分で選んで配信するなら[LM Studio](/ja/power-local-llm/lm-studio-review)。"
        ],
        "note": "Issueは利用者の報告であり、確認済みの不具合ではありません。"
      },
      "overview": {
        "id": "what-is-hob",
        "title": "Wainscotとは？",
        "content": [
          "**Wainscotは会話だけでなく作業をこなすことを目指します。**添付ファイルやプロジェクトフォルダーを扱い、Pythonを実行し、グラフを描き、PDFや画像を読みます。",
          "ハードウェアを調べ、厳選リストからモデルを取得します。多くのPCではGemma 4、ワークステーションではgpt-oss 120Bなどです。2026年12月30日にアプリ名が Hob から Wainscot に変わりました。README によると、チャット、設定、ダウンロード済みモデルは引き継がれます。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**WainscotはApple Silicon搭載Mac、Windows、Linux向けの配布ファイルで提供されています。**"
        ],
        "columns": [
          "項目",
          "入手先・内容"
        ],
        "rows": [
          {
            "項目": "macOS",
            "入手先・内容": "[Hob-mac-arm64.dmg](https://github.com/FrigadeHQ/wainscot/releases/latest)（Apple Siliconのみ）"
          },
          {
            "項目": "Windows",
            "入手先・内容": "[Hob-windows-x64.exe](https://github.com/FrigadeHQ/wainscot/releases/latest)"
          },
          {
            "項目": "Linux",
            "入手先・内容": "[Hob-linux-x86_64.AppImage](https://github.com/FrigadeHQ/wainscot/releases/latest)"
          },
          {
            "項目": "価格",
            "入手先・内容": "無料、MIT"
          },
          {
            "項目": "ソースコード",
            "入手先・内容": "[FrigadeHQ/wainscot](https://github.com/FrigadeHQ/wainscot), MIT"
          }
        ],
        "note": "モデルはアプリの後にダウンロードされます。0.2.6 のファイル名はまだ Hob-… です。"
      },
      "setup": {
        "id": "setup",
        "title": "Wainscot の設定手順",
        "numberedItems": [
          "最新リリースから自分の OS 用ファイルを入手します。0.2.6 ではまだ Hob という名前です。",
          "インストールして起動します。アカウントは不要です。",
          "Windows と Linux では、必要なら最初の画面でダウンロード先ドライブを変更します。",
          "ハードウェア確認と推奨モデルのダウンロードを待ちます。",
          "ファイルを添付するかプロジェクトフォルダーを開き、作業を説明します。",
          "提案された変更を確認してから承認します。"
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "ハードウェア要件",
        "items": [
          "**メモリ：** 以前のサイトでは 8 GB 以上。16 GB や 24 GB で大きいモデルが使えます。",
          "**ディスク：** 空き 10〜25 GB、最大モデルは約75 GB（以前のサイト）。",
          "**Mac：** Apple シリコンのみ。",
          "**Windows と Linux：** CUDA または Vulkan の llama.cpp。"
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "ローカルモデル対応",
        "columns": [
          "PC のメモリ",
          "選ばれるモデル",
          "エンジン"
        ],
        "rows": [
          {
            "PC のメモリ": "8 GB の Mac",
            "選ばれるモデル": "Gemma 4 E4B Compact",
            "エンジン": "llama.cpp"
          },
          {
            "PC のメモリ": "16 GB",
            "選ばれるモデル": "Gemma 4 E4B",
            "エンジン": "llama.cpp"
          },
          {
            "PC のメモリ": "24 GB 以上",
            "選ばれるモデル": "Gemma 4 26B",
            "エンジン": "llama.cpp"
          },
          {
            "PC のメモリ": "ワークステーション",
            "選ばれるモデル": "gpt-oss 120B",
            "エンジン": "llama.cpp"
          }
        ],
        "note": "プロジェクト README より。画像用の小型 Qwen3-VL は本体モデルの後にダウンロードされます。"
      },
      "features": {
        "id": "key-features",
        "title": "プロジェクトが示す機能",
        "content": [
          "**以下はプロジェクトの説明です。**"
        ],
        "items": [
          "**ファイルとプロジェクト：**添付やフォルダーを扱い、変更前に承認を求め、作業は元に戻せます。",
          "**コード：**一般的なデータ系ライブラリ付きのPythonを、会話のフォルダーに限定して実行。",
          "**画像とPDF：**写真、画面、スキャンPDFを読み取り、Macではフォーム入力も可能。",
          "**ウェブ：**PC上で動くメタ検索エンジンで検索。",
          "**音声入力と言語：**端末上の音声認識と、32言語の画面表示。",
          "**プラグイン：**スキル、Pythonツール、MCPコネクタ（.mcpbを含む）。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用例",
        "items": [
          "**PDF フォームの記入**（Mac）。",
          "**表計算の処理：** チャットのフォルダーに限定したサンドボックスで Python を実行します。",
          "**レシートや画面写真の読み取り：** 貼り付けるだけです。",
          "**Web アクセスでの調査：** 端末上の検索エンジンを使います。外部送信を避けるならオフにします。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくある失敗",
        "items": [
          "**アプリだけを削除する。** Mac と Linux ではモデルが残ります。設定→ファイルとストレージ→削除を使います。",
          "**Hob という名前のフォルダーを消す。** README は残すよう求めています。",
          "**信頼できない MCP サーバーを追加する。** コネクターはサンドボックス化されません。",
          "**自分のモデルファイルを読み込もうとする。** 用意された一覧から選ばれます。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**[ドキュメント](https://github.com/FrigadeHQ/wainscot/blob/main/docs/README.md)によると、会話とファイルは手元に残り、テレメトリーはありません。** モデルの取得と新着確認のため、またウェブアクセスが有効な間は検索、コードのデータ取得、PyPIのパッケージ導入のために通信します。",
          "[更新のコード](https://github.com/FrigadeHQ/wainscot/blob/main/app/src/main/updates.ts)はGitHubで新版も確認し、裏で取得して終了時に適用します。追加したコネクタは使用時に通信します。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合と代替ツール",
        "columns": [
          "アプリ",
          "対応環境",
          "価格／ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[Jan](/ja/power-local-llm/jan-review)",
            "対応環境": "Mac、Windows、Linux",
            "価格／ライセンス": "無料／Apache 2.0（派生）",
            "主な違い": "ローカルモデルを選べる会話アプリ（クラウドは任意）"
          },
          {
            "アプリ": "[GPT4All](/ja/power-local-llm/gpt4all-review)",
            "対応環境": "Mac、Windows、Linux",
            "価格／ライセンス": "無料／MIT",
            "主な違い": "手元の文書と会話。2025年5月以降リポジトリ更新なし"
          },
          {
            "アプリ": "[LM Studio](/ja/power-local-llm/lm-studio-review)",
            "対応環境": "Mac、Windows、Linux",
            "価格／ライセンス": "無料／プロプライエタリ",
            "主な違い": "モデル閲覧とローカルサーバー（ソース非公開）"
          }
        ],
        "note": "当サイトの各アプリのレビューに基づきます。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Wainscotは無料ですか？",
            "a": "はい。MITライセンスで、アカウントもサブスクもありません。接続する外部サービスには別途料金がかかる場合があります。"
          },
          {
            "q": "対応するPCは？",
            "a": "Apple Silicon搭載Mac、Windows、Linuxで、以前のサイトではメモリ8GB以上とされています。"
          },
          {
            "q": "削除するには？",
            "a": "設定の「ファイルと保存」からWainscotを削除します。MacとLinuxではアプリを消すだけではモデルが残ります。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": "手元のファイルを扱うローカルアシスタントがほしく、モデル選びは任せたい人に向きます。コネクタは慎重に追加し、外に何も出したくなければウェブアクセスを切ってください。Intel Macや自作モデルを使いたい人には向きません。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[README](https://github.com/FrigadeHQ/wainscot#readme) と [ドキュメント](https://github.com/FrigadeHQ/wainscot/blob/main/docs/README.md)（2027年1月1日確認）、以前の hob.chat（2026年12月25日確認）。",
          "[README](https://github.com/FrigadeHQ/wainscot#readme)、[ドキュメント](https://github.com/FrigadeHQ/wainscot/blob/main/docs/README.md)、[コネクタの説明](https://github.com/FrigadeHQ/wainscot/blob/main/docs/plugins/connectors.md)。",
          "[リリース一覧](https://github.com/FrigadeHQ/wainscot/releases)と[未解決のIssue](https://github.com/FrigadeHQ/wainscot/issues)。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Jan](/ja/power-local-llm/jan-review)：ローカルモデルのデスクトップ会話アプリ。",
          "[GPT4All](/ja/power-local-llm/gpt4all-review)：手元の文書と会話。",
          "[LM Studio](/ja/power-local-llm/lm-studio-review)：ローカルのモデル閲覧とサーバー。",
          "[ローカルAIソフトウェア一覧](/ja/directory)：ほかのローカルAIツール。"
        ]
      }
    },
    "originalSource": "https://github.com/FrigadeHQ/wainscot"
  },
  "zh": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Easiest Desktop Apps",
    "title": "Hob 评测：处理文件的本地 AI（现名 Wainscot）",
    "seoTitle": "Hob（现名 Wainscot）评测",
    "intro": "[Wainscot](https://github.com/FrigadeHQ/wainscot)（原名 Hob）是 Frigade 推出的免费 MIT 许可桌面助手，在你的电脑上运行开放权重模型，处理文档、表格、PDF 和照片。最新版本 0.2.6（2026 年 10 月 30 日）仍沿用 Hob 名称。本文依据仓库、文档和问题列表撰写，查阅时间为 2026 年 12 月 25 日和 2027 年 1 月 1 日。",
    "metaDescription": "Hob 现更名为 Wainscot：为你的电脑挑选模型并在本地处理文件，免费（MIT）。介绍安装、内存要求和隐私。",
    "twitterDescription": "Hob（现名 Wainscot）：为你的电脑挑选模型的免费本地 AI 助手。",
    "audience": "想要一个能处理自己文件的本地AI助手，又不想手动配置模型的人。",
    "readTime": "阅读约6分钟",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Hob评测",
    "targetKeywords": [
      "Hob评测",
      "Hob聊天应用",
      "Hob Frigade",
      "本地AI助手 文件",
      "离线AI助手",
      "本地ChatGPT替代",
      "Hob MCP",
      "wainscot"
    ],
    "current_models_mentioned": [
      "Gemma 4",
      "gpt-oss",
      "Qwen3-VL"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon Mac",
      "Windows PC",
      "Linux PC",
      "8 GB RAM"
    ],
    "leadAnswerBlock": "**Wainscot（2026 年 12 月 30 日之前名为 Hob）会检查硬件、配置本地模型并处理你的文件，修改前需确认，任务可撤销。** **它采用 MIT 许可且免费；作为连接器添加的 MCP 服务器在代码沙箱之外运行，应用会在连接前提示。**",
    "quickAnswerTop": {
      "zh": {
        "question": "Wainscot能离线运行吗？",
        "answer": "本地已有文件和聊天可离线使用；下载模型、网页搜索、安装软件包和在线连接器需要联网。亮点是据项目介绍它会为你的电脑挑选并配置模型。",
        "bullets": [
          "免费，无需账号或订阅。",
          "用llama.cpp在你的硬件上运行。",
          "原网站要求内存至少8GB。"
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
        "label": "安装Hob之前",
        "anchor": "before-you-install"
      },
      {
        "label": "Hob是什么？",
        "anchor": "what-is-hob"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "Wainscot 安装步骤",
        "anchor": "setup"
      },
      {
        "label": "硬件要求",
        "anchor": "hardware-requirements"
      },
      {
        "label": "本地模型支持",
        "anchor": "local-models"
      },
      {
        "label": "项目声明的功能",
        "anchor": "key-features"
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
        "label": "数据流向与隐私",
        "anchor": "privacy"
      },
      {
        "label": "同类工具与替代选择",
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
            "text": "Wainscot是在本地运行开放模型的桌面助手，可读取、创建和修改你共享文件夹中的文件。"
          },
          {
            "type": "plain-terms",
            "text": "告诉它要对文档做什么，由你电脑上的模型完成，而不是云服务。"
          }
        ],
        "items": [
          "名称与维护：项目于 2026 年 12 月 30 日将 Hob 更名为 Wainscot；最新版本为 2026 年 10 月 30 日的 0.2.6。",
          "开发方：README称为Frigade。",
          "许可证：MIT；模型目录将模型标为Apache 2.0。",
          "硬件：内存8GB以上；Mac需要Apple Silicon。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum 没有实际上手测试 Wainscot（原 Hob）。本文依据仓库、文档和问题列表；质量与速度为项目方说法。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装Wainscot之前",
        "content": "**先确认内存和磁盘空间，并想好信任哪些连接器。**",
        "items": [
          "内存与磁盘：原 hob.chat 网站（2026 年 12 月 25 日查阅）要求至少 8 GB 内存和 10 至 25 GB 可用空间，最大模型约需 75 GB。",
          "连接器：[连接器文档](https://github.com/FrigadeHQ/wainscot/blob/main/docs/plugins/connectors.md)称MCP服务器没有沙箱隔离，只添加可信的服务器。",
          "Windows 沙箱（用户反馈）：一个[未关闭的 issue](https://github.com/FrigadeHQ/wainscot/issues/25)称，若以管理员身份启动应用，Python 沙箱可能保留管理员权限；请不要以管理员身份运行。",
          "Windows：原网站称应用尚未用 Microsoft 证书签名，首次启动时 Windows 可能提示警告。",
          "用户报告的已知问题：有未关闭的Issue描述[Windows 11上的聊天错误](https://github.com/FrigadeHQ/wainscot/issues/18)和[网页搜索失败](https://github.com/FrigadeHQ/wainscot/issues/24)。",
          "替代方案：与本地模型聊天可看[Jan](/zh/power-local-llm/jan-review)，处理本地文档看[GPT4All](/zh/power-local-llm/gpt4all-review)，自行挑选和部署模型看[LM Studio](/zh/power-local-llm/lm-studio-review)。"
        ],
        "note": "Issue是用户描述，并非已确认缺陷。"
      },
      "overview": {
        "id": "what-is-hob",
        "title": "Wainscot是什么？",
        "content": [
          "**Wainscot的目标是完成任务，而不只是聊天：**它处理附件和项目文件夹，运行Python，绘制图表，读取PDF和图片。",
          "它检测硬件后从精选清单下载模型，多数电脑使用Gemma 4，工作站可用gpt-oss 120B。2026 年 12 月 30 日，项目将应用从 Hob 更名为 Wainscot；据 README，已有聊天、设置和模型下载会保留。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**Wainscot为Apple Silicon Mac、Windows和Linux提供现成的下载文件。**"
        ],
        "columns": [
          "项目",
          "获取方式或说明"
        ],
        "rows": [
          {
            "项目": "macOS",
            "获取方式或说明": "[Hob-mac-arm64.dmg](https://github.com/FrigadeHQ/wainscot/releases/latest)（仅Apple Silicon）"
          },
          {
            "项目": "Windows",
            "获取方式或说明": "[Hob-windows-x64.exe](https://github.com/FrigadeHQ/wainscot/releases/latest)"
          },
          {
            "项目": "Linux",
            "获取方式或说明": "[Hob-linux-x86_64.AppImage](https://github.com/FrigadeHQ/wainscot/releases/latest)"
          },
          {
            "项目": "价格",
            "获取方式或说明": "免费，MIT"
          },
          {
            "项目": "源代码",
            "获取方式或说明": "[FrigadeHQ/wainscot](https://github.com/FrigadeHQ/wainscot), MIT"
          }
        ],
        "note": "模型在应用安装后下载。0.2.6 版本的文件仍以 Hob-… 命名。"
      },
      "setup": {
        "id": "setup",
        "title": "Wainscot 安装步骤",
        "numberedItems": [
          "从最新版本下载适合你系统的文件；0.2.6 中仍名为 Hob。",
          "安装并启动应用，无需账号。",
          "Windows 和 Linux 如有需要，可在首屏更改下载盘。",
          "让应用检查硬件并下载推荐模型。",
          "添加文件或打开项目文件夹并描述任务。",
          "批准前逐项检查拟修改内容。"
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "硬件要求",
        "items": [
          "**内存：** 原网站要求至少 8 GB；16 GB 或 24 GB 可用更大模型。",
          "**磁盘：** 10 至 25 GB 可用空间，最大模型约 75 GB（原网站）。",
          "**Mac：** 仅支持 Apple 芯片。",
          "**Windows 与 Linux：** 使用 CUDA 或 Vulkan 的 llama.cpp。"
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "本地模型支持",
        "columns": [
          "电脑内存",
          "应用选用的模型",
          "引擎"
        ],
        "rows": [
          {
            "电脑内存": "8 GB Mac",
            "应用选用的模型": "Gemma 4 E4B Compact",
            "引擎": "llama.cpp"
          },
          {
            "电脑内存": "16 GB",
            "应用选用的模型": "Gemma 4 E4B",
            "引擎": "llama.cpp"
          },
          {
            "电脑内存": "24 GB 及以上",
            "应用选用的模型": "Gemma 4 26B",
            "引擎": "llama.cpp"
          },
          {
            "电脑内存": "工作站",
            "应用选用的模型": "gpt-oss 120B",
            "引擎": "llama.cpp"
          }
        ],
        "note": "来自项目 README。用于图像的小型 Qwen3-VL 模型在主模型之后下载。"
      },
      "features": {
        "id": "key-features",
        "title": "项目声明的功能",
        "content": [
          "**以下为项目方描述。**"
        ],
        "items": [
          "**文件与项目：**处理附件或文件夹，修改前请求确认，任务可撤销。",
          "**代码：**运行带常用数据库的Python，限制在对话文件夹内。",
          "**图片与PDF：**读取照片、截图和扫描件；在Mac上可填写表单。",
          "**网页：**通过在本机运行的元搜索引擎搜索。",
          "**听写与语言：**设备端语音转文字，界面支持32种语言。",
          "**插件：**技能、Python工具和MCP连接器，含.mcpb包。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用示例",
        "items": [
          "**填写 PDF 表单**（Mac）。",
          "**处理表格：** 应用在限定于聊天文件夹的沙箱中运行 Python。",
          "**识别票据或截图：** 粘贴即可。",
          "**联网调研：** 通过在本机运行的搜索引擎；不允许外发时请关闭。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "items": [
          "**只删除应用。** Mac 和 Linux 上模型会残留，请用设置→文件与存储→移除。",
          "**删除仍叫 Hob 的文件夹。** README 要求保留。",
          "**添加不可信的 MCP 服务器。** 连接器没有沙箱。",
          "**想加载自己的模型文件。** 应用从精选列表中挑选。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**按[文档](https://github.com/FrigadeHQ/wainscot/blob/main/docs/README.md)，聊天和文件留在本机，没有遥测。** Wainscot会联网下载模型和检查新模型；网页访问开启时还会搜索、为代码获取数据，并从PyPI安装软件包。",
          "[更新代码](https://github.com/FrigadeHQ/wainscot/blob/main/app/src/main/updates.ts)还会向GitHub查询新版本，在后台下载并在退出时安装。添加的连接器在使用时联网。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "同类工具与替代选择",
        "columns": [
          "应用",
          "平台",
          "价格／许可证",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[Jan](/zh/power-local-llm/jan-review)",
            "平台": "Mac、Windows、Linux",
            "价格／许可证": "免费／Apache 2.0（变体）",
            "主要区别": "可选本地模型的聊天应用，云服务可选"
          },
          {
            "应用": "[GPT4All](/zh/power-local-llm/gpt4all-review)",
            "平台": "Mac、Windows、Linux",
            "价格／许可证": "免费／MIT",
            "主要区别": "与本地文档对话；仓库自2025年5月后未更新"
          },
          {
            "应用": "[LM Studio](/zh/power-local-llm/lm-studio-review)",
            "平台": "Mac、Windows、Linux",
            "价格／许可证": "免费／专有",
            "主要区别": "模型浏览与本地服务器；闭源"
          }
        ],
        "note": "基于我们对这些应用的评测。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Wainscot免费吗？",
            "a": "是的。MIT许可，无需账号或订阅；你接入的服务可能另行收费。"
          },
          {
            "q": "支持哪些电脑？",
            "a": "Apple Silicon Mac、Windows电脑和Linux，原官网称内存至少8GB。"
          },
          {
            "q": "如何卸载？",
            "a": "在设置的“文件与存储”中选择删除Wainscot。在Mac和Linux上只删应用会留下模型。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "想要处理文件的本地助手、又不想自己选模型的人适合Wainscot。谨慎添加连接器，若不允许任何数据外出，请关闭网页访问。不适合Intel Mac用户或想使用自有模型文件的人。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[README](https://github.com/FrigadeHQ/wainscot#readme) 与[文档](https://github.com/FrigadeHQ/wainscot/blob/main/docs/README.md)，2027 年 1 月 1 日查阅；原 hob.chat 网站，2026 年 12 月 25 日查阅。",
          "[README](https://github.com/FrigadeHQ/wainscot#readme)、[文档](https://github.com/FrigadeHQ/wainscot/blob/main/docs/README.md)与[连接器文档](https://github.com/FrigadeHQ/wainscot/blob/main/docs/plugins/connectors.md)。",
          "[版本列表](https://github.com/FrigadeHQ/wainscot/releases)与[未关闭的Issue](https://github.com/FrigadeHQ/wainscot/issues)。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Jan](/zh/power-local-llm/jan-review)：本地模型桌面聊天应用。",
          "[GPT4All](/zh/power-local-llm/gpt4all-review)：与本地文档对话。",
          "[LM Studio](/zh/power-local-llm/lm-studio-review)：本地模型浏览与服务器。",
          "[本地AI软件目录](/zh/directory)：更多本地AI工具。"
        ]
      }
    },
    "originalSource": "https://github.com/FrigadeHQ/wainscot"
  },
  "ar": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Easiest Desktop Apps",
    "title": "مراجعة Hob: ذكاء محلي لملفاتك، واسمه الآن Wainscot",
    "seoTitle": "مراجعة Hob (الآن Wainscot)",
    "intro": "[Wainscot](https://github.com/FrigadeHQ/wainscot)، المعروف سابقاً باسم Hob، مساعد سطح مكتب مجاني برخصة MIT من Frigade يشغّل نماذج مفتوحة الأوزان على حاسوبك ويعمل على المستندات والجداول وملفات PDF والصور. أحدث إصدار 0.2.6 بتاريخ 30 أكتوبر 2026 ما زال يحمل اسم Hob. تعتمد هذه المراجعة على المستودع والوثائق والمشكلات، وقد قُرئت في 25 ديسمبر 2026 و1 يناير 2027.",
    "metaDescription": "صار اسم Hob الآن Wainscot: يختار نموذجاً لحاسوبك ويعمل على ملفاتك محلياً مجاناً (MIT). التثبيت والذاكرة والخصوصية.",
    "twitterDescription": "Hob، الآن Wainscot: مساعد ذكاء اصطناعي محلي مجاني يختار نموذجاً لحاسوبك.",
    "audience": "من يريد مساعدًا محليًا للعمل على ملفاته دون إعداد النماذج يدويًا.",
    "readTime": "6 دقائق للقراءة",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة Hob",
    "targetKeywords": [
      "مراجعة Hob",
      "تطبيق Hob",
      "Hob Frigade",
      "مساعد ذكاء اصطناعي محلي للملفات",
      "مساعد دون اتصال",
      "بديل محلي لـ ChatGPT",
      "Hob MCP",
      "wainscot"
    ],
    "current_models_mentioned": [
      "Gemma 4",
      "gpt-oss",
      "Qwen3-VL"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon Mac",
      "Windows PC",
      "Linux PC",
      "8 GB RAM"
    ],
    "leadAnswerBlock": "**Wainscot، المساعد المكتبي الذي كان اسمه Hob حتى 30 ديسمبر 2026، يفحص عتادك ويجهّز نموذجاً محلياً ويعمل على ملفاتك مع موافقة قبل التغيير وإمكانية التراجع عن المهام.** **وهو مجاني برخصة MIT؛ أما خوادم MCP التي تضيفها كموصلات فتعمل خارج صندوق الكود المعزول، ويخبرك التطبيق بذلك قبل الاتصال.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يعمل Wainscot دون اتصال؟",
        "answer": "تعمل المحادثات والملفات الموجودة دون اتصال، أما تنزيل النماذج والبحث على الويب وتثبيت الحزم والموصلات الإلكترونية فتحتاج إلى اتصال. ميزته أنه وفق المشروع يختار ويجهّز نموذجاً لحاسوبك.",
        "bullets": [
          "مجاني دون حساب أو اشتراك.",
          "يعمل عبر llama.cpp على عتادك.",
          "8 غيغابايت ذاكرة على الأقل وفق الموقع السابق."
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
        "label": "قبل تثبيت Hob",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو Hob؟",
        "anchor": "what-is-hob"
      },
      {
        "label": "التنزيل والتثبيت",
        "anchor": "get-it"
      },
      {
        "label": "إعداد Wainscot",
        "anchor": "setup"
      },
      {
        "label": "متطلبات العتاد",
        "anchor": "hardware-requirements"
      },
      {
        "label": "دعم النماذج المحلية",
        "anchor": "local-models"
      },
      {
        "label": "الميزات كما يذكرها المشروع",
        "anchor": "key-features"
      },
      {
        "label": "أمثلة الاستخدام",
        "anchor": "usage-examples"
      },
      {
        "label": "أخطاء شائعة",
        "anchor": "common-mistakes"
      },
      {
        "label": "مسار البيانات والخصوصية",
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
            "text": "Wainscot مساعد سطح مكتب يشغّل نماذج مفتوحة محليًا ويمكنه قراءة الملفات وإنشاؤها وتعديلها في المجلدات التي تشاركها."
          },
          {
            "type": "plain-terms",
            "text": "تقول له ما تريد فعله بمستنداتك، فينجزه نموذج على حاسوبك بدلًا من خدمة سحابية."
          }
        ],
        "items": [
          "الاسم والصيانة: غيّر المشروع اسم Hob إلى Wainscot في 30 ديسمبر 2026؛ وأحدث إصدار 0.2.6 بتاريخ 30 أكتوبر 2026.",
          "المطوّر: Frigade وفق README.",
          "الترخيص: MIT، ويُدرج الفهرس النماذج بترخيص Apache 2.0.",
          "العتاد: ذاكرة 8 غيغابايت فأكثر، وأجهزة Mac تحتاج Apple Silicon."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "لم يختبر PromptQuorum تطبيق Wainscot (سابقاً Hob) عملياً. تعتمد المراجعة على المستودع والوثائق والمشكلات، والجودة والسرعة من أقوال المشروع."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت Wainscot",
        "content": "**تحقق من الذاكرة ومساحة القرص، وقرّر أي الموصلات تثق بها.**",
        "items": [
          "الذاكرة والقرص: طلب موقع hob.chat السابق (قُرئ في 25 ديسمبر 2026) 8 غيغابايت RAM على الأقل و10 إلى 25 غيغابايت فارغة، ونحو 75 غيغابايت لأكبر نموذج.",
          "الموصلات: يقول [توثيق الموصلات](https://github.com/FrigadeHQ/wainscot/blob/main/docs/plugins/connectors.md) إن خوادم MCP لا تعمل ضمن عزل، فأضف الموثوقة فقط.",
          "عزل Windows (بلاغ من مستخدم): تقول [مشكلة مفتوحة](https://github.com/FrigadeHQ/wainscot/issues/25) إن صندوق Python المعزول قد يحتفظ بصلاحيات المسؤول إذا شُغّل التطبيق نفسه كمسؤول؛ فلا تشغّله بهذه الطريقة.",
          "Windows: ذكر الموقع السابق أن التطبيق لم يُوقَّع بعد بشهادة من Microsoft، وقد يحذّر Windows عند أول تشغيل.",
          "مشكلات معروفة وفق مستخدمين: مسائل مفتوحة تصف [أخطاء المحادثة على Windows 11](https://github.com/FrigadeHQ/wainscot/issues/18) و[تعطل البحث على الويب](https://github.com/FrigadeHQ/wainscot/issues/24).",
          "البدائل: [Jan](/ar/power-local-llm/jan-review) للمحادثة مع نماذج محلية، و[GPT4All](/ar/power-local-llm/gpt4all-review) لمستنداتك، و[LM Studio](/ar/power-local-llm/lm-studio-review) لاختيار النماذج وتقديمها بنفسك."
        ],
        "note": "البلاغ رواية مستخدم وليس عيبًا مؤكدًا."
      },
      "overview": {
        "id": "what-is-hob",
        "title": "ما هو Wainscot؟",
        "content": [
          "**يهدف Wainscot إلى إنجاز المهام لا المحادثة فقط:** يعمل على المرفقات ومجلدات المشاريع، ويشغّل Python، ويرسم المخططات، ويقرأ PDF والصور.",
          "يفحص عتادك وينزّل نموذجًا من قائمة مختارة، منها Gemma 4 لمعظم الأجهزة وgpt-oss 120B لمحطات العمل. في 30 ديسمبر 2026 غيّر المشروع اسم التطبيق من Hob إلى Wainscot؛ ووفق README تبقى المحادثات والإعدادات والنماذج."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "التنزيل والتثبيت",
        "content": [
          "**يُوزَّع Wainscot كملف تنزيل جاهز لأجهزة Mac بمعالج Apple Silicon ولأنظمة Windows وLinux.**"
        ],
        "columns": [
          "الخيار",
          "طريقة الحصول عليه"
        ],
        "rows": [
          {
            "الخيار": "macOS",
            "طريقة الحصول عليه": "[Hob-mac-arm64.dmg](https://github.com/FrigadeHQ/wainscot/releases/latest)، Apple Silicon فقط"
          },
          {
            "الخيار": "Windows",
            "طريقة الحصول عليه": "[Hob-windows-x64.exe](https://github.com/FrigadeHQ/wainscot/releases/latest)"
          },
          {
            "الخيار": "Linux",
            "طريقة الحصول عليه": "[Hob-linux-x86_64.AppImage](https://github.com/FrigadeHQ/wainscot/releases/latest)"
          },
          {
            "الخيار": "السعر",
            "طريقة الحصول عليه": "مجاني، MIT"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "طريقة الحصول عليه": "[FrigadeHQ/wainscot](https://github.com/FrigadeHQ/wainscot), MIT"
          }
        ],
        "note": "يُنزّل النموذج بعد التطبيق. ملفات الإصدار 0.2.6 ما زالت باسم Hob-…"
      },
      "setup": {
        "id": "setup",
        "title": "إعداد Wainscot",
        "numberedItems": [
          "نزّل ملف نظامك من أحدث إصدار؛ وفي 0.2.6 ما زال اسمه Hob.",
          "ثبّت التطبيق وشغّله. لا حاجة إلى حساب.",
          "على Windows وLinux غيّر قرص التنزيل في الشاشة الأولى إن لزم.",
          "دع التطبيق يفحص العتاد وينزّل النموذج الموصى به.",
          "أرفق ملفاً أو افتح مجلد مشروع وصف المهمة.",
          "راجع كل تغيير مقترح قبل الموافقة."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "متطلبات العتاد",
        "items": [
          "**الذاكرة:** 8 غيغابايت على الأقل وفق الموقع السابق؛ وتتيح 16 أو 24 غيغابايت نماذج أكبر.",
          "**القرص:** 10 إلى 25 غيغابايت فارغة، ونحو 75 لأكبر نموذج (الموقع السابق).",
          "**Mac:** شرائح Apple silicon فقط.",
          "**Windows وLinux:** llama.cpp مع CUDA أو Vulkan."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "دعم النماذج المحلية",
        "columns": [
          "ذاكرة الحاسوب",
          "النموذج المختار",
          "المحرك"
        ],
        "rows": [
          {
            "ذاكرة الحاسوب": "Mac بذاكرة 8 غيغابايت",
            "النموذج المختار": "Gemma 4 E4B Compact",
            "المحرك": "llama.cpp"
          },
          {
            "ذاكرة الحاسوب": "16 غيغابايت",
            "النموذج المختار": "Gemma 4 E4B",
            "المحرك": "llama.cpp"
          },
          {
            "ذاكرة الحاسوب": "24 غيغابايت فأكثر",
            "النموذج المختار": "Gemma 4 26B",
            "المحرك": "llama.cpp"
          },
          {
            "ذاكرة الحاسوب": "محطات العمل",
            "النموذج المختار": "gpt-oss 120B",
            "المحرك": "llama.cpp"
          }
        ],
        "note": "من README المشروع. يُنزّل نموذج Qwen3-VL صغير للصور بعد النموذج الرئيسي."
      },
      "features": {
        "id": "key-features",
        "title": "الميزات كما يذكرها المشروع",
        "content": [
          "**هذه أوصاف المشروع.**"
        ],
        "items": [
          "**الملفات والمشاريع:** العمل على المرفقات أو المجلدات، مع موافقة قبل التغيير وتراجع لكل مهمة.",
          "**الشيفرة:** Python مع مكتبات البيانات الشائعة، محصورة في مجلد المحادثة.",
          "**الصور وPDF:** قراءة الصور ولقطات الشاشة والملفات الممسوحة، وتعبئة النماذج على Mac.",
          "**الويب:** البحث بمحرك بحث تجميعي يعمل على حاسوبك.",
          "**الإملاء واللغات:** تحويل الكلام إلى نص على الجهاز وواجهة بـ32 لغة.",
          "**الإضافات:** مهارات وأدوات Python وموصلات MCP، ومنها حزم .mcpb."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "أمثلة الاستخدام",
        "items": [
          "**تعبئة نموذج PDF** (Mac).",
          "**معالجة الجداول:** يشغّل Python في صندوق معزول محدود بمجلد المحادثة.",
          "**قراءة إيصال أو لقطة شاشة** بلصقها.",
          "**البحث مع الوصول إلى الويب** عبر محرك يعمل على حاسوبك؛ أوقفه إن لم يجز خروج أي شيء."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "items": [
          "**حذف التطبيق فقط.** على Mac وLinux تبقى النماذج؛ استخدم الإعدادات ← الملفات والتخزين ← إزالة.",
          "**حذف المجلدات التي ما زالت باسم Hob.** يطلب README إبقاءها.",
          "**إضافة خادم MCP غير موثوق.** الموصلات غير معزولة.",
          "**توقّع تحميل ملفات نماذجك.** يختار التطبيق من قائمة منتقاة."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "مسار البيانات والخصوصية",
        "content": [
          "**وفق [التوثيق](https://github.com/FrigadeHQ/wainscot/blob/main/docs/README.md) تبقى المحادثات والملفات على جهازك ولا توجد قياسات عن بُعد.** يتصل Wainscot لتنزيل النماذج والبحث عن الجديد منها، وعند تفعيل الويب للبحث وجلب بيانات للشيفرة وتثبيت حزم PyPI.",
          "كما تستعلم [شيفرة التحديث](https://github.com/FrigadeHQ/wainscot/blob/main/app/src/main/updates.ts) من GitHub عن إصدارات جديدة وتنزلها في الخلفية وتثبتها عند الإغلاق. الموصلات المضافة تتصل عند استخدامها."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "المنافسون والبدائل",
        "columns": [
          "التطبيق",
          "المنصات",
          "السعر / الترخيص",
          "الفرق الرئيسي"
        ],
        "rows": [
          {
            "التطبيق": "[Jan](/ar/power-local-llm/jan-review)",
            "المنصات": "Mac وWindows وLinux",
            "السعر / الترخيص": "مجاني / Apache 2.0 (معدّل)",
            "الفرق الرئيسي": "تطبيق محادثة باختيار النماذج المحلية ومزوّدين سحابيين اختياريين"
          },
          {
            "التطبيق": "[GPT4All](/ar/power-local-llm/gpt4all-review)",
            "المنصات": "Mac وWindows وLinux",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الرئيسي": "محادثة مع المستندات المحلية، ولا تحديث للمستودع منذ مايو 2025"
          },
          {
            "التطبيق": "[LM Studio](/ar/power-local-llm/lm-studio-review)",
            "المنصات": "Mac وWindows وLinux",
            "السعر / الترخيص": "مجاني / احتكاري",
            "الفرق الرئيسي": "متصفح نماذج وخادم محلي، غير مفتوح المصدر"
          }
        ],
        "note": "استناداً إلى مراجعاتنا لتلك التطبيقات."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل Wainscot مجاني؟",
            "a": "نعم. التطبيق بترخيص MIT دون حساب أو اشتراك، وقد تتقاضى الخدمات المتصلة رسومها."
          },
          {
            "q": "ما الأجهزة المدعومة؟",
            "a": "Mac بمعالج Apple Silicon وحواسيب Windows وLinux، مع 8 غيغابايت ذاكرة على الأقل وفق الموقع السابق."
          },
          {
            "q": "كيف أزيله؟",
            "a": "من الإعدادات ثم الملفات والتخزين ثم إزالة Wainscot. على Mac وLinux يترك حذف التطبيق وحده النماذج."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يناسب Wainscot من يريد مساعدًا محليًا للملفات دون اختيار النماذج بنفسه. أضف الموصلات بحذر، وأوقف الوصول إلى الويب إن لم يُسمح بخروج أي شيء. لا يناسب أجهزة Intel Mac أو من يريد تشغيل ملفات نماذجه."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[README](https://github.com/FrigadeHQ/wainscot#readme) و[الوثائق](https://github.com/FrigadeHQ/wainscot/blob/main/docs/README.md)، قُرئت في 1 يناير 2027؛ وموقع hob.chat السابق في 25 ديسمبر 2026.",
          "[README](https://github.com/FrigadeHQ/wainscot#readme) و[التوثيق](https://github.com/FrigadeHQ/wainscot/blob/main/docs/README.md) و[توثيق الموصلات](https://github.com/FrigadeHQ/wainscot/blob/main/docs/plugins/connectors.md).",
          "[قائمة الإصدارات](https://github.com/FrigadeHQ/wainscot/releases) و[المسائل المفتوحة](https://github.com/FrigadeHQ/wainscot/issues)."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[Jan](/ar/power-local-llm/jan-review) — محادثة سطح مكتب مع نماذج محلية.",
          "[GPT4All](/ar/power-local-llm/gpt4all-review) — محادثة مع المستندات المحلية.",
          "[LM Studio](/ar/power-local-llm/lm-studio-review) — متصفح نماذج وخادم محلي.",
          "[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory) — المزيد من أدوات الذكاء الاصطناعي المحلي."
        ]
      }
    },
    "originalSource": "https://github.com/FrigadeHQ/wainscot"
  },
  "ko": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Easiest Desktop Apps",
    "title": "Hob 리뷰: 파일 작업용 로컬 AI, 이제 Wainscot",
    "seoTitle": "Hob(현 Wainscot) 리뷰",
    "intro": "[Wainscot](https://github.com/FrigadeHQ/wainscot)(이전 이름 Hob)은 Frigade의 무료 MIT 라이선스 데스크톱 비서로, 내 컴퓨터에서 오픈 웨이트 모델을 실행해 문서, 스프레드시트, PDF, 사진을 다룹니다. 최신 릴리스 0.2.6(2026년 10월 30일)은 아직 Hob 이름입니다. 이 리뷰는 2026년 12월 25일과 2027년 1월 1일에 읽은 저장소, 문서, 이슈를 바탕으로 합니다.",
    "metaDescription": "Hob은 이제 Wainscot입니다. 내 컴퓨터에 맞는 모델을 골라 파일을 로컬에서 처리하는 무료(MIT) 앱. 설치, 메모리, 개인정보.",
    "twitterDescription": "Hob(현 Wainscot): 내 컴퓨터에 맞는 모델을 고르는 무료 로컬 AI 비서.",
    "audience": "모델을 직접 설정하지 않고 내 파일을 다루는 로컬 AI 비서를 원하는 사람.",
    "readTime": "6분 읽기",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Hob 리뷰",
    "targetKeywords": [
      "Hob 리뷰",
      "Hob 채팅 앱",
      "Hob Frigade",
      "로컬 AI 비서 파일",
      "오프라인 AI 비서",
      "로컬 ChatGPT 대안",
      "Hob MCP",
      "wainscot"
    ],
    "current_models_mentioned": [
      "Gemma 4",
      "gpt-oss",
      "Qwen3-VL"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon Mac",
      "Windows PC",
      "Linux PC",
      "8 GB RAM"
    ],
    "leadAnswerBlock": "**2026년 12월 30일까지 Hob이던 Wainscot은 하드웨어를 확인해 로컬 모델을 설정하고, 변경 전 승인과 작업 되돌리기를 지원하며 파일 작업을 처리하는 데스크톱 비서입니다.** **MIT 라이선스 무료이며, 커넥터로 추가한 MCP 서버는 코드 샌드박스 밖에서 실행되고 연결 전에 앱이 알려 줍니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "Wainscot은 오프라인에서 작동합니까?",
        "answer": "이미 있는 파일과 채팅은 오프라인으로 쓸 수 있고 모델 다운로드, 웹 검색, 패키지 설치, 온라인 커넥터는 연결이 필요합니다. 장점은 프로젝트에 따르면 내 컴퓨터에 맞는 모델을 고르고 설정해 준다는 점입니다.",
        "bullets": [
          "무료이며 계정과 구독이 없습니다.",
          "llama.cpp로 내 하드웨어에서 실행됩니다.",
          "이전 웹사이트 기준 메모리 8GB 이상입니다."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "빠른 답변",
        "anchor": "quick-answer"
      },
      {
        "label": "Hob 설치 전에 확인할 것",
        "anchor": "before-you-install"
      },
      {
        "label": "Hob란 무엇입니까?",
        "anchor": "what-is-hob"
      },
      {
        "label": "받는 방법",
        "anchor": "get-it"
      },
      {
        "label": "Wainscot 설정하기",
        "anchor": "setup"
      },
      {
        "label": "하드웨어 요구 사항",
        "anchor": "hardware-requirements"
      },
      {
        "label": "로컬 모델 지원",
        "anchor": "local-models"
      },
      {
        "label": "프로젝트가 밝힌 기능",
        "anchor": "key-features"
      },
      {
        "label": "사용 예시",
        "anchor": "usage-examples"
      },
      {
        "label": "흔한 실수",
        "anchor": "common-mistakes"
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
        "label": "함께 읽기",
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
            "text": "Wainscot은 오픈 모델을 로컬에서 실행하며 공유한 폴더의 파일을 읽고 만들고 바꿀 수 있는 데스크톱 비서입니다."
          },
          {
            "type": "plain-terms",
            "text": "문서로 무엇을 할지 말하면 클라우드 대신 내 컴퓨터의 모델이 처리합니다."
          }
        ],
        "items": [
          "이름과 유지 관리: 프로젝트는 2026년 12월 30일 Hob을 Wainscot으로 바꿨으며 최신 버전은 2026년 10월 30일의 0.2.6입니다.",
          "개발사: README에 따르면 Frigade.",
          "라이선스: MIT, 카탈로그의 모델은 Apache 2.0.",
          "하드웨어: 메모리 8GB 이상, Mac은 Apple Silicon 필요."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum은 Wainscot(이전 Hob)을 직접 테스트하지 않았습니다. 이 리뷰는 저장소, 문서, 이슈를 바탕으로 하며 품질과 속도는 프로젝트의 설명입니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Wainscot 설치 전에 확인할 것",
        "content": "**메모리와 저장 공간을 확인하고 어떤 커넥터를 신뢰할지 정하십시오.**",
        "items": [
          "메모리와 디스크: 이전 hob.chat(2026년 12월 25일 확인)은 RAM 8GB 이상과 여유 10~25GB(가장 큰 모델은 약 75GB)를 요구했습니다.",
          "커넥터: [커넥터 문서](https://github.com/FrigadeHQ/wainscot/blob/main/docs/plugins/connectors.md)는 MCP 서버가 샌드박스 처리되지 않는다고 밝힙니다. 신뢰하는 서버만 추가하십시오.",
          "Windows 샌드박스(사용자 보고): [열린 이슈](https://github.com/FrigadeHQ/wainscot/issues/25)에 따르면 앱을 관리자 권한으로 실행하면 Python 샌드박스가 관리자 권한을 유지할 수 있습니다. 관리자 권한으로 실행하지 마십시오.",
          "Windows: 이전 사이트는 앱이 아직 Microsoft 인증서로 서명되지 않았다고 했으므로 첫 실행 때 경고가 뜰 수 있습니다.",
          "사용자가 보고한 알려진 문제: [Windows 11의 대화 오류](https://github.com/FrigadeHQ/wainscot/issues/18)와 [웹 검색 실패](https://github.com/FrigadeHQ/wainscot/issues/24)가 열린 이슈로 있습니다.",
          "대안: 로컬 모델 대화는 [Jan](/ko/power-local-llm/jan-review), 내 문서 대화는 [GPT4All](/ko/power-local-llm/gpt4all-review), 모델을 직접 고르고 서비스하려면 [LM Studio](/ko/power-local-llm/lm-studio-review)."
        ],
        "note": "이슈는 사용자의 보고이며 확인된 결함이 아닙니다."
      },
      "overview": {
        "id": "what-is-hob",
        "title": "Wainscot란 무엇입니까?",
        "content": [
          "**Wainscot은 대화뿐 아니라 작업 수행을 목표로 합니다.** 첨부 파일과 프로젝트 폴더를 다루고 Python을 실행하며 차트를 그리고 PDF와 이미지를 읽습니다.",
          "하드웨어를 확인해 선별된 목록에서 모델을 내려받습니다. 대부분의 컴퓨터에는 Gemma 4, 워크스테이션에는 gpt-oss 120B 등입니다. 2026년 12월 30일 앱 이름이 Hob에서 Wainscot으로 바뀌었으며 README에 따르면 채팅, 설정, 내려받은 모델은 유지됩니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": [
          "**Wainscot은 Apple Silicon Mac, Windows, Linux용 설치 파일로 제공됩니다.**"
        ],
        "columns": [
          "항목",
          "받는 곳과 설명"
        ],
        "rows": [
          {
            "항목": "macOS",
            "받는 곳과 설명": "[Hob-mac-arm64.dmg](https://github.com/FrigadeHQ/wainscot/releases/latest), Apple Silicon 전용"
          },
          {
            "항목": "Windows",
            "받는 곳과 설명": "[Hob-windows-x64.exe](https://github.com/FrigadeHQ/wainscot/releases/latest)"
          },
          {
            "항목": "Linux",
            "받는 곳과 설명": "[Hob-linux-x86_64.AppImage](https://github.com/FrigadeHQ/wainscot/releases/latest)"
          },
          {
            "항목": "가격",
            "받는 곳과 설명": "무료, MIT"
          },
          {
            "항목": "소스 코드",
            "받는 곳과 설명": "[FrigadeHQ/wainscot](https://github.com/FrigadeHQ/wainscot), MIT"
          }
        ],
        "note": "모델은 앱 설치 후 내려받습니다. 0.2.6 파일은 아직 Hob-… 이름입니다."
      },
      "setup": {
        "id": "setup",
        "title": "Wainscot 설정하기",
        "numberedItems": [
          "최신 릴리스에서 내 시스템용 파일을 받습니다. 0.2.6에서는 아직 Hob 이름입니다.",
          "설치 후 실행합니다. 계정은 필요 없습니다.",
          "Windows와 Linux는 필요하면 첫 화면에서 다운로드 드라이브를 바꿉니다.",
          "앱이 하드웨어를 확인하고 권장 모델을 내려받게 합니다.",
          "파일을 첨부하거나 프로젝트 폴더를 열고 작업을 설명합니다.",
          "제안된 변경을 확인한 뒤 승인합니다."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "하드웨어 요구 사항",
        "items": [
          "**메모리:** 이전 사이트 기준 8GB 이상, 16GB나 24GB면 더 큰 모델을 씁니다.",
          "**디스크:** 여유 10~25GB, 가장 큰 모델은 약 75GB(이전 사이트).",
          "**Mac:** Apple 실리콘만.",
          "**Windows와 Linux:** CUDA 또는 Vulkan을 쓰는 llama.cpp."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "로컬 모델 지원",
        "columns": [
          "컴퓨터 메모리",
          "선택되는 모델",
          "엔진"
        ],
        "rows": [
          {
            "컴퓨터 메모리": "8GB Mac",
            "선택되는 모델": "Gemma 4 E4B Compact",
            "엔진": "llama.cpp"
          },
          {
            "컴퓨터 메모리": "16GB",
            "선택되는 모델": "Gemma 4 E4B",
            "엔진": "llama.cpp"
          },
          {
            "컴퓨터 메모리": "24GB 이상",
            "선택되는 모델": "Gemma 4 26B",
            "엔진": "llama.cpp"
          },
          {
            "컴퓨터 메모리": "워크스테이션",
            "선택되는 모델": "gpt-oss 120B",
            "엔진": "llama.cpp"
          }
        ],
        "note": "프로젝트 README 기준. 이미지용 소형 Qwen3-VL 모델은 본 모델 다음에 내려받습니다."
      },
      "features": {
        "id": "key-features",
        "title": "프로젝트가 밝힌 기능",
        "content": [
          "**아래는 프로젝트의 설명입니다.**"
        ],
        "items": [
          "**파일과 프로젝트:** 첨부나 폴더를 다루며 변경 전 승인을 받고 작업을 되돌릴 수 있습니다.",
          "**코드:** 일반적인 데이터 라이브러리를 갖춘 Python을 대화 폴더 안에서 실행합니다.",
          "**이미지와 PDF:** 사진, 화면 캡처, 스캔 PDF를 읽고 Mac에서는 양식을 채웁니다.",
          "**웹:** 내 컴퓨터에서 실행되는 메타 검색 엔진으로 검색합니다.",
          "**받아쓰기와 언어:** 기기에서 음성을 글로 바꾸며 화면은 32개 언어를 지원합니다.",
          "**플러그인:** 스킬, Python 도구, .mcpb를 포함한 MCP 커넥터."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "사용 예시",
        "items": [
          "**PDF 양식 작성**(Mac).",
          "**스프레드시트 처리:** 채팅 폴더로 제한된 샌드박스에서 Python을 실행합니다.",
          "**영수증이나 스크린샷 읽기:** 붙여 넣으면 됩니다.",
          "**웹 접근 조사:** 내 컴퓨터의 검색 엔진을 사용합니다. 외부 전송이 안 되면 끕니다."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "흔한 실수",
        "items": [
          "**앱만 삭제.** Mac과 Linux에는 모델이 남습니다. 설정 → 파일 및 저장소 → 제거를 쓰세요.",
          "**Hob이라는 폴더 삭제.** README는 그대로 두라고 합니다.",
          "**신뢰할 수 없는 MCP 서버 추가.** 커넥터는 샌드박스가 아닙니다.",
          "**내 모델 파일 불러오기 기대.** 선별된 목록에서 고릅니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**[문서](https://github.com/FrigadeHQ/wainscot/blob/main/docs/README.md)에 따르면 대화와 파일은 내 컴퓨터에 남고 원격 측정이 없습니다.** Wainscot은 모델을 받고 새 모델을 확인할 때, 웹 접속이 켜져 있으면 검색, 코드용 데이터, PyPI 패키지 설치를 위해 통신합니다.",
          "[업데이트 코드](https://github.com/FrigadeHQ/wainscot/blob/main/app/src/main/updates.ts)는 GitHub에서 새 버전도 확인하고 백그라운드로 받아 종료할 때 설치합니다. 추가한 커넥터는 사용할 때 통신합니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "경쟁 도구와 대안",
        "columns": [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "주요 차이"
        ],
        "rows": [
          {
            "앱": "[Jan](/ko/power-local-llm/jan-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / Apache 2.0(변형)",
            "주요 차이": "로컬 모델을 고를 수 있는 채팅 앱, 클라우드는 선택"
          },
          {
            "앱": "[GPT4All](/ko/power-local-llm/gpt4all-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / MIT",
            "주요 차이": "로컬 문서 대화, 2025년 5월 이후 저장소 업데이트 없음"
          },
          {
            "앱": "[LM Studio](/ko/power-local-llm/lm-studio-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / 독점",
            "주요 차이": "모델 탐색기와 로컬 서버, 소스 비공개"
          }
        ],
        "note": "해당 앱에 대한 자체 리뷰를 바탕으로 합니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Wainscot은 무료입니까?",
            "a": "네. MIT 라이선스이며 계정과 구독이 없습니다. 연결한 서비스에는 별도 요금이 있을 수 있습니다."
          },
          {
            "q": "어떤 컴퓨터를 지원합니까?",
            "a": "Apple Silicon Mac, Windows PC, Linux이며 이전 웹사이트는 메모리 8GB 이상을 안내합니다."
          },
          {
            "q": "어떻게 삭제합니까?",
            "a": "설정의 파일 및 저장 공간에서 Wainscot 제거를 선택합니다. Mac과 Linux에서 앱만 지우면 모델이 남습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "모델을 직접 고르지 않고 파일을 다루는 로컬 비서를 원하는 사람에게 맞습니다. 커넥터는 신중히 추가하고 아무것도 나가면 안 된다면 웹 접속을 끄십시오. Intel Mac이나 직접 가진 모델 파일을 쓰려는 사람에게는 맞지 않습니다."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[README](https://github.com/FrigadeHQ/wainscot#readme)와 [문서](https://github.com/FrigadeHQ/wainscot/blob/main/docs/README.md), 2027년 1월 1일 확인; 이전 hob.chat, 2026년 12월 25일 확인.",
          "[README](https://github.com/FrigadeHQ/wainscot#readme), [문서](https://github.com/FrigadeHQ/wainscot/blob/main/docs/README.md), [커넥터 문서](https://github.com/FrigadeHQ/wainscot/blob/main/docs/plugins/connectors.md).",
          "[릴리스 목록](https://github.com/FrigadeHQ/wainscot/releases)과 [열린 이슈](https://github.com/FrigadeHQ/wainscot/issues)."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "함께 읽기",
        "items": [
          "[Jan](/ko/power-local-llm/jan-review) — 로컬 모델 데스크톱 채팅.",
          "[GPT4All](/ko/power-local-llm/gpt4all-review) — 로컬 문서 대화.",
          "[LM Studio](/ko/power-local-llm/lm-studio-review) — 로컬 모델 탐색기와 서버.",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory) — 다른 로컬 AI 도구."
        ]
      }
    },
    "originalSource": "https://github.com/FrigadeHQ/wainscot"
  }
}
