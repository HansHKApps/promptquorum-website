// Rollfilm Review: desktop photo manager and RAW editor with local photo search (MIT)
// Slug: rollfilm-review
// Sources (all read 2026-12-25, no hands-on testing): rollfilm.org (home, llms.txt, changelog, impressum, datenschutz),
// github.com/pasqualkreher/Rollfilm (README, LICENSE, release v0.2.6, commits).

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
    "theme": "Image & Video Generation",
    "originalSource": "https://rollfilm.org/",
    "nugget": {
      "angle": "find photos by describing them, locally",
      "fact": "Natural-language search uses CLIP embeddings stored in a local SQLite database, with no tags, cloud API or upload.",
      "sourceUrl": "https://github.com/pasqualkreher/Rollfilm#readme",
      "readDate": "2027-01-01"
    },
    "title": "Rollfilm Review: Find Your Photos by Describing Them",
    "seoTitle": "Rollfilm Review: Find Your Photos by Describing Them",
    "intro": "Rollfilm is a free, MIT-licensed desktop app by one developer that imports, sorts, searches, edits and lays out photos on macOS, Windows and Linux. Its strongest point: you find a photo by describing it, and the search model runs on your own computer.",
    "metaDescription": "Rollfilm Review: type what you remember and find the photo with a local CLIP model. Free photo manager and RAW editor. Setup, hardware and tips.",
    "twitterDescription": "Rollfilm Review: describe a shot and find it on your own computer, then cull and edit RAW files in the same free app. Setup and common pitfalls.",
    "audience": "Photographers who want to cull, search and edit a local library without an account or subscription.",
    "readTime": "6 min read",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Rollfilm review",
    "targetKeywords": [
      "Rollfilm review",
      "Rollfilm app",
      "local photo manager",
      "offline photo search by description",
      "free RAW editor",
      "Immich desktop sync"
    ],
    "current_models_mentioned": [
      "CLIP",
      "SegFormer"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "x86-64 PC"
    ],
    "leadAnswerBlock": "**With Rollfilm you find a photo by typing what you remember, such as \"dog in the snow\", without tagging anything and without uploading your library ([README](https://github.com/pasqualkreher/Rollfilm#readme)).** It also culls straight from the memory card and edits RAW files. This review covers version 0.2.6, released on 17 November 2026.",
    "quickAnswerTop": {
      "en": {
        "question": "Can Rollfilm search my photos by description without a cloud service?",
        "answer": "Yes. A CLIP model downloaded on first start searches your library locally, so a phrase like \"sunset at the beach\" finds matching shots. The project says there is no account or cloud service.",
        "bullets": [
          "Needs macOS 12 or later on Apple silicon, Windows 10 or later, or Linux.",
          "Installers are not code-signed, so macOS and Windows warn at first launch.",
          "Immich sync is optional and also passes deletions on to the server."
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
        "label": "Before You Install Rollfilm",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is Rollfilm?",
        "anchor": "what-is"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "How to Install Rollfilm",
        "anchor": "setup"
      },
      {
        "label": "Hardware Requirements",
        "anchor": "hardware"
      },
      {
        "label": "Features at a Glance",
        "anchor": "key-features"
      },
      {
        "label": "Which Local Models Rollfilm Uses",
        "anchor": "local-models"
      },
      {
        "label": "Data Flow and Privacy",
        "anchor": "privacy"
      },
      {
        "label": "Usage Examples",
        "anchor": "usage-examples"
      },
      {
        "label": "Common Mistakes and Fixes",
        "anchor": "common-mistakes"
      },
      {
        "label": "Who Should Look Elsewhere",
        "anchor": "who-should-not-use"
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
            "text": "With Rollfilm you find a photo by typing what you remember, such as \"dog in the snow\", without tagging anything and without uploading your library."
          },
          {
            "type": "plain-terms",
            "text": "You point it at a memory card or folder, pick the good shots, find them again by describing them and edit them without changing the originals."
          }
        ],
        "items": [
          "Highlight: search by describing a photo, with the CLIP model running on your computer.",
          "Latest release: v0.2.6 on 17 November 2026, so no stale-project warning applies.",
          "Editing includes masks, lens correction, noise reduction and 132 film looks.",
          "Optional sync mirrors the library to a self-hosted Immich server."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum has not hands-on tested Rollfilm. This review is based on the maker's website, repository and releases."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install Rollfilm",
        "content": "**Read the platform notes and the Immich sync rules before you move a real library in.**",
        "items": [
          "Platform note: the [README](https://github.com/pasqualkreher/Rollfilm#readme) says the interface is mainly exercised on macOS, so try it on Windows or Linux with a copy of your photos first.",
          "Known limit: it is single-user, with no web interface or mobile app, and macOS needs Apple silicon.",
          "Be careful: the Immich sync carries deletions across, so choose the sync mode deliberately and keep a backup.",
          "Alternatives: [digiKam](/power-local-llm/digikam-review) for a long-established desktop manager, or [Immich](/power-local-llm/immich-review) for a server with phone apps."
        ]
      },
      "overview": {
        "id": "what-is",
        "title": "What Is Rollfilm?",
        "content": [
          "**Rollfilm is a one-person project by developer Pasqual Kreher that covers the path from memory card to finished picture.** Imports are staged on a light table, the project says originals are never modified, and edits, ratings and tags are stored in a database beside the files.",
          "Ratings, keywords and captions written by Lightroom, Bridge, darktable or digiKam are read on import, according to the [repository](https://github.com/pasqualkreher/Rollfilm), and optional XMP sidecars carry them out again."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**Download the installer for your system from GitHub Releases.**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "macOS",
            "How to get it": "[.dmg for Apple silicon](https://github.com/pasqualkreher/Rollfilm/releases/latest)"
          },
          {
            "Option": "Windows",
            "How to get it": "Setup .exe; SmartScreen: More info, Run anyway"
          },
          {
            "Option": "Linux",
            "How to get it": "AppImage; mark it executable and run"
          },
          {
            "Option": "Website",
            "How to get it": "[rollfilm.org](https://rollfilm.org/)"
          },
          {
            "Option": "Privacy policy",
            "How to get it": "[rollfilm.org/datenschutz](https://rollfilm.org/datenschutz.html) (in German)"
          },
          {
            "Option": "Source and releases",
            "How to get it": "[GitHub](https://github.com/pasqualkreher/Rollfilm/releases)"
          }
        ],
        "note": "The app is free, with optional donations. On a Mac you approve it under System Settings, Privacy and Security, or remove the quarantine flag with the command in the README. Do either only for a download from the official release page. On 1 January 2027 the website still listed version 0.2.4, while GitHub had 0.2.6."
      },
      "setup": {
        "id": "setup",
        "title": "How to Install Rollfilm",
        "numberedItems": [
          "Download the installer for your system from the [latest release](https://github.com/pasqualkreher/Rollfilm/releases/latest): dmg (Apple silicon), Setup exe (Windows) or AppImage (Linux). Each has a .sha256 file for checking the download.",
          "Mac: drag Rollfilm into Applications. If macOS blocks it, open it once, then click **Open Anyway** under System Settings, Privacy and Security.",
          "Windows: run the installer; at the SmartScreen warning choose **More info**, then **Run anyway**. Linux: run `chmod +x` on the AppImage and start it.",
          "Start the app while online: it downloads the CLIP search model once, and search works offline afterwards.",
          "Plug in a memory card or point Rollfilm at a folder, then choose to copy the photos or leave them in place.",
          "Optional: enter your Immich server URL and API key under Settings, Immich, and pick a sync mode."
        ]
      },
      "hardware": {
        "id": "hardware",
        "title": "Hardware Requirements",
        "items": [
          "Mac: Apple silicon with macOS 12 or later; there is no Intel build.",
          "PC: Windows 10 or later, or Linux using the AppImage.",
          "Download size of release 0.2.6: about 390 MB for Windows, 456 MB for Mac, 621 MB for Linux.",
          "The README names no minimum RAM or graphics card, and the editor preview can be set to 100%, 70% or 50% for slower machines."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Features at a Glance",
        "content": [
          "**At a glance, based on the README and site:**"
        ],
        "items": [
          "**Search by description** with a local CLIP model, plus find-similar, map and timeline views.",
          "**Non-destructive editor** with masks that can select sky, water, greenery, people, buildings or ground.",
          "**RAW support** for common camera formats, with 20 Fujifilm simulations and 112 film stocks.",
          "**Canvas** for photo book pages, posters and contact sheets with PDF export."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Which Local Models Rollfilm Uses",
        "columns": [
          "Model",
          "What it does"
        ],
        "rows": [
          {
            "Model": "CLIP (OpenCLIP ViT-B-32)",
            "What it does": "Search by description and find-similar"
          },
          {
            "Model": "CLIP, k-nearest neighbour",
            "What it does": "Auto develop learned from your own edits"
          },
          {
            "Model": "SegFormer",
            "What it does": "AI selection of sky, water, people and buildings"
          }
        ],
        "note": "According to the README these run on your computer."
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**The maker says there is no account, cloud service, telemetry or analytics.** The app goes online to fetch the search model, to update itself and to reach your own Immich server if you set one up."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Usage Examples",
        "items": [
          "Search a phrase such as \"red bicycle against a wall\".",
          "Start from one photo with **Find similar** and steer it with a phrase.",
          "Cull from the card on the light table while files copy; end the session later and it continues where you stopped.",
          "Put photos on a canvas page and export a PDF for a print shop.",
          "Press **Auto** in the editor to get settings based on similar photos you edited before."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes and Fixes",
        "items": [
          "Mac blocks the first start: the **Open Anyway** button appears only after one blocked attempt.",
          "Deleting with Immich sync on: deletions carry across to the server, so choose the sync mode deliberately and keep a backup.",
          "Updates do not install on a Mac: drag the app into Applications instead of running it from the disk image; `updater.log` in the logs folder shows why.",
          "Expecting a shared library: there is one user, no web interface and no mobile app.",
          "Skipping backups: use the built-in one-zip backup, and keep a copy of your originals elsewhere."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Who Should Look Elsewhere",
        "items": [
          "**Intel Mac owners:** only an Apple silicon build is offered.",
          "**Teams or families sharing one library:** there are no user accounts or server mode.",
          "**Anyone who requires signed, commercially supported software:** the installers are unsigned."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competitors and Alternatives",
        "columns": [
          "App",
          "Platforms",
          "License",
          "Key difference"
        ],
        "rows": [
          {
            "App": "[digiKam](/power-local-llm/digikam-review)",
            "Platforms": "Windows, macOS, Linux",
            "License": "GPL-2.0-or-later",
            "Key difference": "Long-established desktop manager with local face recognition and auto-tags"
          },
          {
            "App": "[Immich](/power-local-llm/immich-review)",
            "Platforms": "Docker server, iOS, Android, web",
            "License": "AGPL-3.0",
            "Key difference": "Self-hosted server with phone apps, smart search and face recognition"
          }
        ],
        "note": "Immich is also a sync target for Rollfilm, not only an alternative."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Does Rollfilm work offline?",
            "a": "According to the README it does, once the search model has been downloaded on first start."
          },
          {
            "q": "Does it change my original photos?",
            "a": "The project says originals are never modified; edits and tags are kept in its own database."
          },
          {
            "q": "Do I have to run Immich?",
            "a": "No. Sync is optional, and the app works as a standalone library without it."
          },
          {
            "q": "Which photo formats does Rollfilm open?",
            "a": "According to the project: JPEG, PNG and RAW files including CR2, CR3, NEF, ARW, DNG, RAF, ORF, RW2, PEF and SRW."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Rollfilm suits photographers who want description search, culling and RAW editing in one free app with the library on their own disk. It is most exercised on macOS; on Windows or Linux, start with a copy of your photos."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Rollfilm website](https://rollfilm.org/) — features and impressum, checked 25 December 2026.",
          "[README](https://github.com/pasqualkreher/Rollfilm#readme) — platforms, installation, Immich sync and limits.",
          "[MIT licence](https://github.com/pasqualkreher/Rollfilm/blob/main/LICENSE) in the repository.",
          "[Release v0.2.6](https://github.com/pasqualkreher/Rollfilm/releases/tag/v0.2.6) — dated 17 November 2026.",
          "[llms.txt on rollfilm.org](https://rollfilm.org/llms.txt) — supported systems and formats, checked 1 January 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[digiKam](/power-local-llm/digikam-review) — Long-established desktop manager with local face recognition and auto-tags",
          "[Immich](/power-local-llm/immich-review) — Self-hosted server with phone apps, smart search and face recognition",
          "[Local LLM Software Directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "author": authorRef(),
      "headline": "Rollfilm Review: Find Your Photos by Describing Them",
      "description": "Rollfilm Review: type what you remember and find the photo with a local CLIP model. Free photo manager and RAW editor. Setup, hardware and tips.",
      "url": "https://www.promptquorum.com/power-local-llm/rollfilm-review",
      "inLanguage": "en",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Beginner",
      "proficiencyLevel": "Beginner",
      "audience": {
        "@type": "Audience",
        "audienceType": "Photographers who keep their photo library on their own computer"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "Rollfilm"
        },
        {
          "@type": "Thing",
          "name": "Photo management"
        },
        {
          "@type": "Thing",
          "name": "RAW editing"
        },
        {
          "@type": "Thing",
          "name": "Semantic search"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/rollfilm-review"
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
          "name": "Rollfilm Review",
          "item": "https://www.promptquorum.com/power-local-llm/rollfilm-review"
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
    "title": "Rollfilm Review: Fotos per Beschreibung wiederfinden",
    "seoTitle": "Rollfilm Review: Fotos per Beschreibung wiederfinden",
    "intro": "Rollfilm ist eine kostenlose Desktop-App unter MIT-Lizenz von einem Einzelentwickler, die Fotos unter macOS, Windows und Linux importiert, sortiert, durchsucht, bearbeitet und anordnet. Die große Stärke: Sie finden ein Foto, indem Sie es beschreiben, und das Suchmodell läuft auf Ihrem Rechner.",
    "metaDescription": "Rollfilm Review: Beschreiben Sie das Motiv und ein lokales CLIP-Modell findet das Foto. Kostenlose Fotoverwaltung mit RAW-Editor. Einrichtung und Tipps.",
    "twitterDescription": "Rollfilm Review: Motiv beschreiben und das Foto auf dem eigenen Rechner finden, dann RAW-Dateien in derselben kostenlosen App sichten und bearbeiten.",
    "audience": "Fotografierende, die eine lokale Sammlung ohne Konto und Abo sichten, durchsuchen und bearbeiten wollen.",
    "readTime": "6 Min. Lesezeit",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Rollfilm Test",
    "targetKeywords": [
      "Rollfilm Test",
      "Rollfilm App",
      "lokale Fotoverwaltung",
      "Fotosuche offline per Beschreibung",
      "kostenloser RAW-Editor",
      "Immich Desktop-Sync"
    ],
    "current_models_mentioned": [
      "CLIP",
      "SegFormer"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "x86-64 PC"
    ],
    "leadAnswerBlock": "**Mit Rollfilm finden Sie ein Foto, indem Sie eintippen, woran Sie sich erinnern, etwa „dog in the snow“, ohne Verschlagwortung und ohne Upload der Sammlung ([README](https://github.com/pasqualkreher/Rollfilm#readme)).** Die App sichtet außerdem direkt von der Speicherkarte und bearbeitet RAW-Dateien. Dieses Review behandelt Version 0.2.6 vom 17. November 2026.",
    "quickAnswerTop": {
      "de": {
        "question": "Kann Rollfilm Fotos per Beschreibung ohne Cloud-Dienst durchsuchen?",
        "answer": "Ja. Ein beim ersten Start geladenes CLIP-Modell durchsucht die Sammlung lokal, sodass eine Phrase wie „sunset at the beach“ passende Aufnahmen findet. Laut Projekt gibt es weder Konto noch Cloud-Dienst.",
        "bullets": [
          "Benötigt macOS 12 oder neuer auf Apple Silicon, Windows 10 oder neuer oder Linux.",
          "Die Installer sind nicht code-signiert, daher warnen macOS und Windows beim ersten Start.",
          "Der Immich-Sync ist optional und gibt auch Löschungen an den Server weiter."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "Kurzantwort",
        "anchor": "quick-answer"
      },
      {
        "label": "Bevor Sie Rollfilm installieren",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist Rollfilm?",
        "anchor": "what-is"
      },
      {
        "label": "Bezugsquelle",
        "anchor": "get-it"
      },
      {
        "label": "So installieren Sie Rollfilm",
        "anchor": "setup"
      },
      {
        "label": "Hardware-Anforderungen",
        "anchor": "hardware"
      },
      {
        "label": "Funktionen im Überblick",
        "anchor": "key-features"
      },
      {
        "label": "Welche lokalen Modelle Rollfilm nutzt",
        "anchor": "local-models"
      },
      {
        "label": "Datenfluss und Datenschutz",
        "anchor": "privacy"
      },
      {
        "label": "Anwendungsbeispiele",
        "anchor": "usage-examples"
      },
      {
        "label": "Häufige Fehler und Lösungen",
        "anchor": "common-mistakes"
      },
      {
        "label": "Für wen es nicht passt",
        "anchor": "who-should-not-use"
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
            "text": "Mit Rollfilm finden Sie ein Foto, indem Sie eintippen, woran Sie sich erinnern, etwa „dog in the snow“, ohne Verschlagwortung und ohne Upload der Sammlung."
          },
          {
            "type": "plain-terms",
            "text": "Sie wählen eine Speicherkarte oder einen Ordner, suchen die guten Aufnahmen aus, finden sie per Beschreibung wieder und bearbeiten sie, ohne die Originale zu ändern."
          }
        ],
        "items": [
          "Stärke: Fotos per Beschreibung finden, das CLIP-Modell läuft auf Ihrem Rechner.",
          "Neueste Version: v0.2.6 vom 17. November 2026, daher keine Warnung wegen Inaktivität.",
          "Zur Bearbeitung gehören Masken, Objektivkorrektur, Rauschminderung und 132 Filmlooks.",
          "Optional spiegelt ein Sync die Sammlung auf einen eigenen Immich-Server."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum hat Rollfilm nicht praktisch getestet. Dieses Review beruht auf Website, Repository und Releases des Entwicklers."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Bevor Sie Rollfilm installieren",
        "content": "**Lesen Sie die Plattformhinweise und die Immich-Regeln, bevor Sie eine echte Sammlung übernehmen.**",
        "items": [
          "Hinweis zur Plattform: Laut [README](https://github.com/pasqualkreher/Rollfilm#readme) wird die Oberfläche vor allem unter macOS genutzt. Testen Sie sie unter Windows oder Linux zuerst mit einer Kopie Ihrer Fotos.",
          "Bekannte Grenze: ein Benutzer, keine Weboberfläche, keine Handy-App; auf dem Mac ist Apple Silicon nötig.",
          "Vorsicht: Der Immich-Sync überträgt Löschungen, wählen Sie den Modus bewusst und halten Sie ein Backup.",
          "Alternativen: [digiKam](/de/power-local-llm/digikam-review) als lange etablierte Desktop-Verwaltung oder [Immich](/de/power-local-llm/immich-review) als Server mit Handy-Apps."
        ]
      },
      "overview": {
        "id": "what-is",
        "title": "Was ist Rollfilm?",
        "content": [
          "**Rollfilm ist ein Ein-Personen-Projekt des Entwicklers Pasqual Kreher, das den Weg von der Speicherkarte bis zum fertigen Bild abdeckt.** Importe landen zuerst auf einem Leuchttisch, Originale werden laut Projekt nicht verändert, Bearbeitungen, Bewertungen und Tags stehen in einer Datenbank neben den Dateien.",
          "Bewertungen, Stichwörter und Bildunterschriften aus Lightroom, Bridge, darktable oder digiKam werden laut [Repository](https://github.com/pasqualkreher/Rollfilm) beim Import gelesen; optionale XMP-Dateien geben sie wieder aus."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquelle",
        "content": [
          "**Laden Sie den Installer für Ihr System von den GitHub-Releases.**"
        ],
        "columns": [
          "Option",
          "So bekommen Sie es"
        ],
        "rows": [
          {
            "Option": "macOS",
            "So bekommen Sie es": "[.dmg für Apple Silicon](https://github.com/pasqualkreher/Rollfilm/releases/latest)"
          },
          {
            "Option": "Windows",
            "So bekommen Sie es": "Setup-.exe; SmartScreen: Weitere Infos, Ausführen"
          },
          {
            "Option": "Linux",
            "So bekommen Sie es": "AppImage ausführbar machen und starten"
          },
          {
            "Option": "Website",
            "So bekommen Sie es": "[rollfilm.org](https://rollfilm.org/)"
          },
          {
            "Option": "Datenschutzerklärung",
            "So bekommen Sie es": "[rollfilm.org/datenschutz](https://rollfilm.org/datenschutz.html) (auf Deutsch)"
          },
          {
            "Option": "Quellcode und Releases",
            "So bekommen Sie es": "[GitHub](https://github.com/pasqualkreher/Rollfilm/releases)"
          }
        ],
        "note": "Die App ist kostenlos, Spenden sind freiwillig. Auf dem Mac erlauben Sie sie unter Systemeinstellungen, Datenschutz und Sicherheit, oder entfernen das Quarantäne-Attribut mit dem Befehl aus dem README. Tun Sie beides nur bei einem Download von der offiziellen Release-Seite. Am 1. Januar 2027 nannte die Website noch Version 0.2.4, GitHub hatte 0.2.6."
      },
      "setup": {
        "id": "setup",
        "title": "So installieren Sie Rollfilm",
        "numberedItems": [
          "Laden Sie den Installer für Ihr System aus dem [neuesten Release](https://github.com/pasqualkreher/Rollfilm/releases/latest): dmg (Apple Silicon), Setup-exe (Windows) oder AppImage (Linux). Zu jedem gibt es eine .sha256-Datei zur Prüfung.",
          "Mac: Ziehen Sie Rollfilm in den Ordner Programme. Blockiert macOS den Start, öffnen Sie die App einmal und klicken dann unter Systemeinstellungen, Datenschutz und Sicherheit, auf **Dennoch öffnen**.",
          "Windows: Installer starten, bei der SmartScreen-Warnung **Weitere Informationen** und **Trotzdem ausführen** wählen. Linux: das AppImage mit `chmod +x` ausführbar machen und starten.",
          "Starten Sie die App mit Internetverbindung: Sie lädt einmalig das CLIP-Suchmodell, danach funktioniert die Suche offline.",
          "Speicherkarte einstecken oder einen Ordner wählen und entscheiden, ob die Fotos kopiert werden oder liegen bleiben.",
          "Optional: Unter Einstellungen, Immich, Server-URL und API-Schlüssel eintragen und einen Sync-Modus wählen."
        ]
      },
      "hardware": {
        "id": "hardware",
        "title": "Hardware-Anforderungen",
        "items": [
          "Mac: Apple Silicon mit macOS 12 oder neuer; eine Intel-Version gibt es nicht.",
          "PC: Windows 10 oder neuer oder Linux mit dem AppImage.",
          "Downloadgröße von Release 0.2.6: etwa 390 MB für Windows, 456 MB für den Mac, 621 MB für Linux.",
          "Das README nennt weder Mindest-RAM noch Grafikkarte; die Editor-Vorschau lässt sich für langsamere Rechner auf 100, 70 oder 50 % stellen."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Funktionen im Überblick",
        "content": [
          "**Überblick nach README und Website:**"
        ],
        "items": [
          "**Suche per Beschreibung** mit lokalem CLIP-Modell, dazu Ähnlichkeitssuche, Karte und Zeitleiste.",
          "**Nicht-destruktiver Editor** mit Masken für Himmel, Wasser, Grün, Menschen, Gebäude oder Boden.",
          "**RAW-Unterstützung** für gängige Kameraformate, dazu 20 Fujifilm-Simulationen und 112 Filmtypen.",
          "**Canvas** für Fotobuchseiten, Poster und Kontaktbögen mit PDF-Export."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Welche lokalen Modelle Rollfilm nutzt",
        "columns": [
          "Modell",
          "Aufgabe"
        ],
        "rows": [
          {
            "Modell": "CLIP (OpenCLIP ViT-B-32)",
            "Aufgabe": "Beschreibungssuche und ähnliche Bilder"
          },
          {
            "Modell": "CLIP, k-nearest neighbour",
            "Aufgabe": "Auto-Entwicklung aus eigenen Bearbeitungen"
          },
          {
            "Modell": "SegFormer",
            "Aufgabe": "KI-Auswahl von Himmel, Wasser, Personen, Gebäuden"
          }
        ],
        "note": "Laut README laufen sie auf Ihrem Rechner."
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Laut Entwickler gibt es kein Konto, keinen Cloud-Dienst, keine Telemetrie und keine Analyse.** Online geht die App für das Suchmodell, für Updates und zu Ihrem eigenen Immich-Server, falls eingerichtet."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Anwendungsbeispiele",
        "items": [
          "Suchen Sie nach einer Phrase wie „red bicycle against a wall“.",
          "Starten Sie mit **Ähnliche finden** bei einem Foto und lenken Sie die Suche mit einer Phrase.",
          "Sichten Sie am Leuchttisch, während die Karte noch kopiert; eine Sitzung lässt sich später fortsetzen.",
          "Legen Sie Fotos auf eine Canvas-Seite und exportieren Sie ein PDF für die Druckerei.",
          "**Auto** im Editor schlägt Einstellungen nach ähnlichen, früher bearbeiteten Fotos vor."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler und Lösungen",
        "items": [
          "Mac blockiert den ersten Start: Die Schaltfläche **Dennoch öffnen** erscheint erst nach einem blockierten Versuch.",
          "Löschen bei aktivem Immich-Sync: Löschungen gehen an den Server weiter, wählen Sie den Modus bewusst und halten Sie ein Backup.",
          "Updates werden auf dem Mac nicht installiert: Ziehen Sie die App in Programme, statt sie vom Image zu starten; `updater.log` im Logs-Ordner nennt den Grund.",
          "Gemeinsame Bibliothek erwartet: Es gibt einen Benutzer, keine Weboberfläche und keine Handy-App.",
          "Ohne Backup arbeiten: Nutzen Sie das eingebaute Zip-Backup und bewahren Sie Originale zusätzlich anderswo auf."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Für wen es nicht passt",
        "items": [
          "**Besitzer von Intel-Macs:** Es gibt nur eine Version für Apple Silicon.",
          "**Teams oder Familien mit gemeinsamer Sammlung:** keine Benutzerkonten, kein Servermodus.",
          "**Wer signierte Software mit kommerziellem Support braucht:** Die Installer sind unsigniert."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Konkurrenten und Alternativen",
        "columns": [
          "App",
          "Plattformen",
          "Lizenz",
          "Hauptunterschied"
        ],
        "rows": [
          {
            "App": "[digiKam](/de/power-local-llm/digikam-review)",
            "Plattformen": "Windows, macOS, Linux",
            "Lizenz": "GPL-2.0-or-later",
            "Hauptunterschied": "Lange etablierte Desktop-Verwaltung mit lokaler Gesichtserkennung und Auto-Tags"
          },
          {
            "App": "[Immich](/de/power-local-llm/immich-review)",
            "Plattformen": "Docker server, iOS, Android, web",
            "Lizenz": "AGPL-3.0",
            "Hauptunterschied": "Selbst gehosteter Server mit Handy-Apps, Smart-Suche und Gesichtserkennung"
          }
        ],
        "note": "Immich ist auch ein Sync-Ziel für Rollfilm, nicht nur eine Alternative."
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Funktioniert Rollfilm offline?",
            "a": "Laut README ja, sobald das Suchmodell beim ersten Start geladen wurde."
          },
          {
            "q": "Werden meine Originalfotos verändert?",
            "a": "Laut Projekt nie; Bearbeitungen und Tags liegen in der eigenen Datenbank."
          },
          {
            "q": "Muss ich Immich betreiben?",
            "a": "Nein. Der Sync ist optional, die App funktioniert auch allein."
          },
          {
            "q": "Welche Fotoformate öffnet Rollfilm?",
            "a": "Laut Projekt JPEG, PNG und RAW-Dateien, darunter CR2, CR3, NEF, ARW, DNG, RAF, ORF, RW2, PEF und SRW."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "Rollfilm passt zu Fotografierenden, die Beschreibungssuche, Sichten und RAW-Bearbeitung in einer kostenlosen App mit der Sammlung auf der eigenen Platte wollen. Am meisten erprobt ist sie unter macOS; unter Windows oder Linux beginnen Sie mit einer Kopie Ihrer Fotos."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Rollfilm-Website](https://rollfilm.org/) — Funktionen und Impressum, geprüft am 25. Dezember 2026.",
          "[README](https://github.com/pasqualkreher/Rollfilm#readme) — Plattformen, Installation, Immich-Sync und Grenzen.",
          "[MIT-Lizenz](https://github.com/pasqualkreher/Rollfilm/blob/main/LICENSE) im Repository.",
          "[Release v0.2.6](https://github.com/pasqualkreher/Rollfilm/releases/tag/v0.2.6) — vom 17. November 2026.",
          "[llms.txt auf rollfilm.org](https://rollfilm.org/llms.txt) — unterstützte Systeme und Formate, geprüft am 1. Januar 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[digiKam](/de/power-local-llm/digikam-review) — Lange etablierte Desktop-Verwaltung mit lokaler Gesichtserkennung und Auto-Tags",
          "[Immich](/de/power-local-llm/immich-review) — Selbst gehosteter Server mit Handy-Apps, Smart-Suche und Gesichtserkennung",
          "[Verzeichnis für lokale LLM-Software](/de/directory) — der Gesamtkatalog lokaler KI-Tools."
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
    "title": "Rollfilm Review: app de fotos que busca por descripción",
    "seoTitle": "Rollfilm Review: app de fotos que busca por descripción",
    "intro": "Rollfilm es una app de escritorio gratuita con licencia MIT, hecha por una sola persona, que importa, ordena, busca, edita y maqueta fotos en macOS, Windows y Linux. Su punto fuerte: encuentras una foto describiéndola, y el modelo de búsqueda se ejecuta en tu propio ordenador.",
    "metaDescription": "Rollfilm Review: escribe lo que recuerdas y un modelo CLIP local encuentra la foto. Gestor de fotos y editor RAW gratis. Instalación, requisitos y fallos.",
    "twitterDescription": "Rollfilm Review: describe una imagen y encuéntrala en tu ordenador; luego selecciona y edita archivos RAW en la misma app gratuita.",
    "audience": "Fotógrafos que quieren clasificar, buscar y editar una fototeca local sin cuenta ni suscripción.",
    "readTime": "6 min de lectura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "reseña de Rollfilm",
    "targetKeywords": [
      "reseña de Rollfilm",
      "app Rollfilm",
      "gestor de fotos local",
      "buscar fotos por descripción sin conexión",
      "editor RAW gratis",
      "sincronizar con Immich"
    ],
    "current_models_mentioned": [
      "CLIP",
      "SegFormer"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "x86-64 PC"
    ],
    "leadAnswerBlock": "**Con Rollfilm encuentras una foto escribiendo lo que recuerdas, como «dog in the snow», sin etiquetar nada y sin subir tu fototeca ([README](https://github.com/pasqualkreher/Rollfilm#readme)).** También selecciona directamente desde la tarjeta y edita archivos RAW. Esta review cubre la versión 0.2.6, del 17 de noviembre de 2026.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Rollfilm puede buscar fotos por descripción sin un servicio en la nube?",
        "answer": "Sí. Un modelo CLIP descargado en el primer arranque busca en tu fototeca de forma local, así que una frase como «sunset at the beach» encuentra las tomas. Según el proyecto no hay cuenta ni nube.",
        "bullets": [
          "Necesita macOS 12 o posterior con Apple silicon, Windows 10 o posterior, o Linux.",
          "Los instaladores no están firmados, por lo que macOS y Windows avisan al primer arranque.",
          "La sincronización con Immich es opcional y también propaga los borrados."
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
        "label": "Antes de instalar Rollfilm",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es Rollfilm?",
        "anchor": "what-is"
      },
      {
        "label": "Cómo conseguirlo",
        "anchor": "get-it"
      },
      {
        "label": "Cómo instalar Rollfilm",
        "anchor": "setup"
      },
      {
        "label": "Requisitos de hardware",
        "anchor": "hardware"
      },
      {
        "label": "Funciones de un vistazo",
        "anchor": "key-features"
      },
      {
        "label": "Qué modelos locales usa Rollfilm",
        "anchor": "local-models"
      },
      {
        "label": "Flujo de datos y privacidad",
        "anchor": "privacy"
      },
      {
        "label": "Ejemplos de uso",
        "anchor": "usage-examples"
      },
      {
        "label": "Errores comunes y soluciones",
        "anchor": "common-mistakes"
      },
      {
        "label": "Para quién no es",
        "anchor": "who-should-not-use"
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
            "text": "Con Rollfilm encuentras una foto escribiendo lo que recuerdas, como «dog in the snow», sin etiquetar nada y sin subir tu fototeca."
          },
          {
            "type": "plain-terms",
            "text": "Eliges una tarjeta o carpeta, seleccionas las buenas, las encuentras describiéndolas y las editas sin tocar los originales."
          }
        ],
        "items": [
          "Punto fuerte: buscar una foto describiéndola, con el modelo CLIP en tu ordenador.",
          "Última versión: v0.2.6 del 17 de noviembre de 2026, así que no hay aviso de proyecto abandonado.",
          "La edición incluye máscaras, corrección de objetivo, reducción de ruido y 132 estilos de película.",
          "Una sincronización opcional replica la fototeca en tu servidor Immich."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum no ha probado Rollfilm en la práctica. Esta review se basa en el sitio, el repositorio y las versiones publicadas por el autor."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar Rollfilm",
        "content": "**Lee las notas de plataforma y las reglas de Immich antes de meter una fototeca real.**",
        "items": [
          "Nota de plataforma: según el [README](https://github.com/pasqualkreher/Rollfilm#readme), la interfaz se usa sobre todo en macOS; en Windows o Linux, pruébala antes con una copia de tus fotos.",
          "Límite conocido: un solo usuario, sin interfaz web ni app móvil, y en Mac exige Apple silicon.",
          "Precaución: la sincronización con Immich traslada los borrados, así que elige el modo con cuidado y ten copia de seguridad.",
          "Alternativas: [digiKam](/es/power-local-llm/digikam-review) como gestor de escritorio consolidado o [Immich](/es/power-local-llm/immich-review) como servidor con apps móviles."
        ]
      },
      "overview": {
        "id": "what-is",
        "title": "¿Qué es Rollfilm?",
        "content": [
          "**Rollfilm es un proyecto unipersonal del desarrollador Pasqual Kreher que cubre el camino de la tarjeta a la foto terminada.** Las importaciones pasan por una mesa de luz, según el proyecto los originales no se modifican, y las ediciones, valoraciones y etiquetas van en una base de datos junto a los archivos.",
          "Según el [repositorio](https://github.com/pasqualkreher/Rollfilm), al importar se leen valoraciones, palabras clave y pies de Lightroom, Bridge, darktable o digiKam, y unos archivos XMP opcionales las devuelven."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "content": [
          "**Descarga el instalador de tu sistema desde las versiones de GitHub.**"
        ],
        "columns": [
          "Opción",
          "Cómo obtenerlo"
        ],
        "rows": [
          {
            "Opción": "macOS",
            "Cómo obtenerlo": "[.dmg para Apple silicon](https://github.com/pasqualkreher/Rollfilm/releases/latest)"
          },
          {
            "Opción": "Windows",
            "Cómo obtenerlo": "Setup .exe; SmartScreen: Más información"
          },
          {
            "Opción": "Linux",
            "Cómo obtenerlo": "AppImage: hazlo ejecutable y ábrelo"
          },
          {
            "Opción": "Sitio web",
            "Cómo obtenerlo": "[rollfilm.org](https://rollfilm.org/)"
          },
          {
            "Opción": "Privacidad",
            "Cómo obtenerlo": "[rollfilm.org/datenschutz](https://rollfilm.org/datenschutz.html) (en alemán)"
          },
          {
            "Opción": "Código y versiones",
            "Cómo obtenerlo": "[GitHub](https://github.com/pasqualkreher/Rollfilm/releases)"
          }
        ],
        "note": "La app es gratuita, con donaciones opcionales. En Mac se autoriza en Ajustes del Sistema, Privacidad y seguridad, o quitando la marca de cuarentena con el comando del README. Haz cualquiera de las dos solo con una descarga de la página oficial de versiones. El 1 de enero de 2027 la web aún indicaba la versión 0.2.4, y GitHub tenía la 0.2.6."
      },
      "setup": {
        "id": "setup",
        "title": "Cómo instalar Rollfilm",
        "numberedItems": [
          "Descarga el instalador de tu sistema de la [última versión](https://github.com/pasqualkreher/Rollfilm/releases/latest): dmg (Apple silicon), exe (Windows) o AppImage (Linux). Cada uno tiene un archivo .sha256 para comprobarlo.",
          "Mac: arrastra Rollfilm a Aplicaciones. Si macOS lo bloquea, ábrelo una vez y pulsa **Abrir igualmente** en Ajustes del Sistema, Privacidad y seguridad.",
          "Windows: ejecuta el instalador y, ante el aviso de SmartScreen, elige **Más información** y **Ejecutar de todas formas**. Linux: dale permiso con `chmod +x` al AppImage y ejecútalo.",
          "Arranca la app con conexión: descarga una vez el modelo CLIP y después la búsqueda funciona sin internet.",
          "Conecta una tarjeta o elige una carpeta y decide si copiar las fotos o dejarlas donde están.",
          "Opcional: en Ajustes, Immich, escribe la URL y la clave API del servidor y elige el modo de sincronización."
        ]
      },
      "hardware": {
        "id": "hardware",
        "title": "Requisitos de hardware",
        "items": [
          "Mac: Apple silicon con macOS 12 o posterior; no hay versión para Intel.",
          "PC: Windows 10 o posterior, o Linux con el AppImage.",
          "Tamaño de descarga de la versión 0.2.6: unos 390 MB en Windows, 456 MB en Mac y 621 MB en Linux.",
          "El README no indica RAM mínima ni tarjeta gráfica, y la vista previa del editor puede ponerse al 100, 70 o 50 % en equipos lentos."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Funciones de un vistazo",
        "content": [
          "**De un vistazo, según el README y el sitio:**"
        ],
        "items": [
          "**Búsqueda por descripción** con un modelo CLIP local, además de similares, mapa y cronología.",
          "**Editor no destructivo** con máscaras para cielo, agua, vegetación, personas, edificios o suelo.",
          "**RAW** de los formatos de cámara habituales, con 20 simulaciones Fujifilm y 112 películas.",
          "**Lienzo** para páginas de fotolibro, pósteres y hojas de contacto con exportación PDF."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Qué modelos locales usa Rollfilm",
        "columns": [
          "Modelo",
          "Para qué sirve"
        ],
        "rows": [
          {
            "Modelo": "CLIP (OpenCLIP ViT-B-32)",
            "Para qué sirve": "Búsqueda por descripción y fotos similares"
          },
          {
            "Modelo": "CLIP, k-nearest neighbour",
            "Para qué sirve": "Revelado automático aprendido de tus ediciones"
          },
          {
            "Modelo": "SegFormer",
            "Para qué sirve": "Selección por IA de cielo, agua, personas y edificios"
          }
        ],
        "note": "Según el README se ejecutan en tu ordenador."
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**El autor afirma que no hay cuenta, servicio en la nube, telemetría ni analítica.** La app se conecta para bajar el modelo de búsqueda, para actualizarse y para hablar con tu servidor Immich si lo configuras."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Ejemplos de uso",
        "items": [
          "Busca una frase como «red bicycle against a wall».",
          "Parte de una foto con **Buscar similares** y oriéntala con una frase.",
          "Selecciona en la mesa de luz mientras la tarjeta se copia; la sesión se puede retomar después.",
          "Coloca fotos en una página de lienzo y exporta un PDF para la imprenta.",
          "Pulsa **Auto** en el editor para obtener ajustes basados en fotos parecidas que ya editaste."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores comunes y soluciones",
        "items": [
          "El Mac bloquea el primer arranque: el botón **Abrir igualmente** solo aparece después de un intento bloqueado.",
          "Borrar con Immich activado: los borrados llegan al servidor, así que elige el modo con cuidado y ten copia de seguridad.",
          "Las actualizaciones no se instalan en Mac: arrastra la app a Aplicaciones en vez de abrirla desde la imagen; `updater.log` explica el motivo.",
          "Esperar una biblioteca compartida: hay un solo usuario, sin interfaz web ni app móvil.",
          "No hacer copias: usa la copia de seguridad en un zip que incluye la app y guarda los originales también en otro sitio."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Para quién no es",
        "items": [
          "**Dueños de Mac con Intel:** solo hay versión para Apple silicon.",
          "**Equipos o familias con una fototeca compartida:** no hay cuentas de usuario ni modo servidor.",
          "**Quien exija software firmado y con soporte comercial:** los instaladores no están firmados."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competidores y alternativas",
        "columns": [
          "App",
          "Plataformas",
          "Licencia",
          "Diferencia clave"
        ],
        "rows": [
          {
            "App": "[digiKam](/es/power-local-llm/digikam-review)",
            "Plataformas": "Windows, macOS, Linux",
            "Licencia": "GPL-2.0-or-later",
            "Diferencia clave": "Gestor de escritorio consolidado con reconocimiento facial local y etiquetas automáticas"
          },
          {
            "App": "[Immich](/es/power-local-llm/immich-review)",
            "Plataformas": "Docker server, iOS, Android, web",
            "Licencia": "AGPL-3.0",
            "Diferencia clave": "Servidor autoalojado con apps móviles, búsqueda inteligente y rostros"
          }
        ],
        "note": "Immich es también un destino de sincronización de Rollfilm, no solo una alternativa."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Rollfilm funciona sin conexión?",
            "a": "Según el README sí, una vez descargado el modelo de búsqueda en el primer arranque."
          },
          {
            "q": "¿Modifica mis fotos originales?",
            "a": "El proyecto dice que nunca; ediciones y etiquetas van en su propia base de datos."
          },
          {
            "q": "¿Tengo que usar Immich?",
            "a": "No. La sincronización es opcional y la app funciona sola como fototeca."
          },
          {
            "q": "¿Qué formatos de foto abre Rollfilm?",
            "a": "Según el proyecto, JPEG, PNG y archivos RAW como CR2, CR3, NEF, ARW, DNG, RAF, ORF, RW2, PEF y SRW."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "Rollfilm encaja con fotógrafos que quieran búsqueda por descripción, selección y edición RAW en una app gratuita con la fototeca en su propio disco. Donde más se ha usado es en macOS; en Windows o Linux, empieza con una copia de tus fotos."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Sitio de Rollfilm](https://rollfilm.org/) — funciones y aviso legal, revisado el 25 de diciembre de 2026.",
          "[README](https://github.com/pasqualkreher/Rollfilm#readme) — plataformas, instalación, Immich y límites.",
          "[Licencia MIT](https://github.com/pasqualkreher/Rollfilm/blob/main/LICENSE) en el repositorio.",
          "[Versión v0.2.6](https://github.com/pasqualkreher/Rollfilm/releases/tag/v0.2.6) — del 17 de noviembre de 2026.",
          "[llms.txt en rollfilm.org](https://rollfilm.org/llms.txt) — sistemas y formatos admitidos, revisado el 1 de enero de 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[digiKam](/es/power-local-llm/digikam-review) — Gestor de escritorio consolidado con reconocimiento facial local y etiquetas automáticas",
          "[Immich](/es/power-local-llm/immich-review) — Servidor autoalojado con apps móviles, búsqueda inteligente y rostros",
          "[Directorio de software de LLM local](/es/directory) — el catálogo completo de herramientas de IA local."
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
    "title": "Rollfilm Review : retrouver vos photos en les décrivant",
    "seoTitle": "Rollfilm Review : retrouver vos photos en les décrivant",
    "intro": "Rollfilm est une application de bureau gratuite sous licence MIT, développée par une seule personne, qui importe, trie, recherche, retouche et met en page vos photos sous macOS, Windows et Linux. Son atout : vous retrouvez une photo en la décrivant, et le modèle de recherche tourne sur votre ordinateur.",
    "metaDescription": "Rollfilm Review : décrivez une scène et un modèle CLIP local retrouve la photo. Gestionnaire de photos et éditeur RAW gratuit. Installation et astuces.",
    "twitterDescription": "Rollfilm Review : décrivez une image et retrouvez-la sur votre ordinateur, puis triez et retouchez vos fichiers RAW dans la même application gratuite.",
    "audience": "Photographes qui veulent trier, chercher et retoucher une photothèque locale sans compte ni abonnement.",
    "readTime": "6 min de lecture",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "test Rollfilm",
    "targetKeywords": [
      "test Rollfilm",
      "application Rollfilm",
      "gestionnaire de photos local",
      "recherche de photos par description hors ligne",
      "éditeur RAW gratuit",
      "synchronisation Immich"
    ],
    "current_models_mentioned": [
      "CLIP",
      "SegFormer"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "x86-64 PC"
    ],
    "leadAnswerBlock": "**Avec Rollfilm, vous retrouvez une photo en tapant ce dont vous vous souvenez, par exemple « dog in the snow », sans rien étiqueter ni envoyer votre photothèque en ligne ([README](https://github.com/pasqualkreher/Rollfilm#readme)).** L’application trie aussi depuis la carte mémoire et retouche les fichiers RAW. Cette review porte sur la version 0.2.6 du 17 novembre 2026.",
    "quickAnswerTop": {
      "fr": {
        "question": "Rollfilm peut-il chercher des photos par description sans cloud ?",
        "answer": "Oui. Un modèle CLIP téléchargé au premier lancement explore votre photothèque localement : une phrase comme « sunset at the beach » retrouve les clichés. Le projet indique qu’il n’y a ni compte ni cloud.",
        "bullets": [
          "Nécessite macOS 12 ou plus sur Apple silicon, Windows 10 ou plus, ou Linux.",
          "Les installateurs ne sont pas signés : macOS et Windows alertent au premier lancement.",
          "La synchro Immich est facultative et propage aussi les suppressions."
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
        "label": "Avant d’installer Rollfilm",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que Rollfilm ?",
        "anchor": "what-is"
      },
      {
        "label": "Où le télécharger",
        "anchor": "get-it"
      },
      {
        "label": "Comment installer Rollfilm",
        "anchor": "setup"
      },
      {
        "label": "Configuration requise",
        "anchor": "hardware"
      },
      {
        "label": "Fonctions en bref",
        "anchor": "key-features"
      },
      {
        "label": "Quels modèles locaux utilise Rollfilm",
        "anchor": "local-models"
      },
      {
        "label": "Flux de données et confidentialité",
        "anchor": "privacy"
      },
      {
        "label": "Exemples d’utilisation",
        "anchor": "usage-examples"
      },
      {
        "label": "Erreurs courantes et solutions",
        "anchor": "common-mistakes"
      },
      {
        "label": "À qui il ne convient pas",
        "anchor": "who-should-not-use"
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
            "text": "Avec Rollfilm, vous retrouvez une photo en tapant ce dont vous vous souvenez, par exemple « dog in the snow », sans rien étiqueter ni envoyer votre photothèque en ligne."
          },
          {
            "type": "plain-terms",
            "text": "Vous désignez une carte ou un dossier, choisissez les bonnes images, les retrouvez en les décrivant et les retouchez sans toucher aux originaux."
          }
        ],
        "items": [
          "Atout : retrouver une photo en la décrivant, avec le modèle CLIP sur votre ordinateur.",
          "Dernière version : v0.2.6 du 17 novembre 2026, donc aucun avertissement d’inactivité.",
          "La retouche comprend masques, correction d’objectif, réduction du bruit et 132 rendus argentiques.",
          "Une synchro facultative réplique la photothèque sur votre serveur Immich."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum n’a pas testé Rollfilm en pratique. Cette review s’appuie sur le site, le dépôt et les versions publiées par l’auteur."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer Rollfilm",
        "content": "**Lisez les notes sur les plateformes et les règles Immich avant d’y confier une vraie photothèque.**",
        "items": [
          "Plateformes : selon le [README](https://github.com/pasqualkreher/Rollfilm#readme), l’interface est surtout utilisée sous macOS ; sous Windows ou Linux, essayez d’abord sur une copie de vos photos.",
          "Limite connue : un seul utilisateur, ni interface web ni application mobile, et Apple silicon obligatoire sur Mac.",
          "Prudence : la synchro Immich transmet les suppressions ; choisissez le mode avec soin et gardez une sauvegarde.",
          "Alternatives : [digiKam](/fr/power-local-llm/digikam-review), gestionnaire de bureau bien établi, ou [Immich](/fr/power-local-llm/immich-review), serveur avec applications mobiles."
        ]
      },
      "overview": {
        "id": "what-is",
        "title": "Qu’est-ce que Rollfilm ?",
        "content": [
          "**Rollfilm est le projet d’une seule personne, le développeur Pasqual Kreher, qui couvre le trajet de la carte mémoire à l’image finie.** Les importations passent par une table lumineuse, selon le projet les originaux ne sont pas modifiés, et retouches, notes et mots-clés sont stockés dans une base à côté des fichiers.",
          "Selon le [dépôt](https://github.com/pasqualkreher/Rollfilm), les notes, mots-clés et légendes de Lightroom, Bridge, darktable ou digiKam sont lus à l’import, et des fichiers XMP facultatifs les réexportent."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Où le télécharger",
        "content": [
          "**Téléchargez l’installateur de votre système depuis les versions GitHub.**"
        ],
        "columns": [
          "Option",
          "Comment l’obtenir"
        ],
        "rows": [
          {
            "Option": "macOS",
            "Comment l’obtenir": "[.dmg pour Apple silicon](https://github.com/pasqualkreher/Rollfilm/releases/latest)"
          },
          {
            "Option": "Windows",
            "Comment l’obtenir": "Setup .exe ; SmartScreen : Informations"
          },
          {
            "Option": "Linux",
            "Comment l’obtenir": "AppImage : rendez-le exécutable et lancez-le"
          },
          {
            "Option": "Site web",
            "Comment l’obtenir": "[rollfilm.org](https://rollfilm.org/)"
          },
          {
            "Option": "Confidentialité",
            "Comment l’obtenir": "[rollfilm.org/datenschutz](https://rollfilm.org/datenschutz.html) (en allemand)"
          },
          {
            "Option": "Code et versions",
            "Comment l’obtenir": "[GitHub](https://github.com/pasqualkreher/Rollfilm/releases)"
          }
        ],
        "note": "L’application est gratuite, les dons facultatifs. Sur Mac, autorisez-la dans Réglages Système, Confidentialité et sécurité, ou retirez l’attribut de quarantaine avec la commande du README. Ne le faites que pour un fichier téléchargé depuis la page officielle des versions. Le 1er janvier 2027, le site affichait encore la version 0.2.4 alors que GitHub avait la 0.2.6."
      },
      "setup": {
        "id": "setup",
        "title": "Comment installer Rollfilm",
        "numberedItems": [
          "Téléchargez l’installateur de votre système depuis la [dernière version](https://github.com/pasqualkreher/Rollfilm/releases/latest) : dmg (Apple silicon), exe (Windows) ou AppImage (Linux). Chacun a un fichier .sha256 de contrôle.",
          "Mac : glissez Rollfilm dans Applications. Si macOS le bloque, ouvrez-le une fois puis cliquez sur **Ouvrir quand même** dans Réglages Système, Confidentialité et sécurité.",
          "Windows : lancez l’installateur et, à l’alerte SmartScreen, choisissez **Informations complémentaires** puis **Exécuter quand même**. Linux : rendez l’AppImage exécutable (`chmod +x`) et lancez-la.",
          "Lancez l’application en ligne : elle télécharge une fois le modèle CLIP, puis la recherche fonctionne hors ligne.",
          "Branchez une carte mémoire ou choisissez un dossier, et décidez de copier les photos ou de les laisser en place.",
          "Facultatif : dans Réglages, Immich, saisissez l’URL et la clé API du serveur et choisissez le mode de synchro."
        ]
      },
      "hardware": {
        "id": "hardware",
        "title": "Configuration requise",
        "items": [
          "Mac : Apple silicon avec macOS 12 ou plus ; pas de version Intel.",
          "PC : Windows 10 ou plus, ou Linux avec l’AppImage.",
          "Taille du téléchargement de la version 0.2.6 : environ 390 Mo sous Windows, 456 Mo sur Mac, 621 Mo sous Linux.",
          "Le README ne cite ni RAM minimale ni carte graphique ; l’aperçu de l’éditeur peut être réglé sur 100, 70 ou 50 % pour les machines lentes."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions en bref",
        "content": [
          "**En bref, d’après le README et le site :**"
        ],
        "items": [
          "**Recherche par description** avec un modèle CLIP local, plus images similaires, carte et frise.",
          "**Éditeur non destructif** avec masques pour ciel, eau, végétation, personnes, bâtiments ou sol.",
          "**Prise en charge RAW** des formats courants, avec 20 simulations Fujifilm et 112 pellicules.",
          "**Canevas** pour pages de livre photo, affiches et planches-contacts avec export PDF."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Quels modèles locaux utilise Rollfilm",
        "columns": [
          "Modèle",
          "Fonction"
        ],
        "rows": [
          {
            "Modèle": "CLIP (OpenCLIP ViT-B-32)",
            "Fonction": "Recherche par description et photos similaires"
          },
          {
            "Modèle": "CLIP, k-nearest neighbour",
            "Fonction": "Développement auto appris de vos retouches"
          },
          {
            "Modèle": "SegFormer",
            "Fonction": "Sélection IA du ciel, de l’eau, des personnes, etc."
          }
        ],
        "note": "Selon le README, ils s’exécutent sur votre ordinateur."
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**L’auteur affirme qu’il n’y a ni compte, ni service cloud, ni télémétrie, ni analyse d’audience.** L’application se connecte pour récupérer le modèle de recherche, se mettre à jour et joindre votre serveur Immich s’il est configuré."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemples d’utilisation",
        "items": [
          "Cherchez une phrase comme « red bicycle against a wall ».",
          "Partez d’une photo avec **Rechercher similaires** et orientez le résultat par une phrase.",
          "Triez sur la table lumineuse pendant la copie de la carte ; la session peut être reprise plus tard.",
          "Placez des photos sur une page de canevas et exportez un PDF pour l’imprimeur.",
          "Cliquez sur **Auto** dans l’éditeur pour des réglages inspirés de photos proches déjà retouchées."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs courantes et solutions",
        "items": [
          "Le Mac bloque le premier lancement : le bouton **Ouvrir quand même** n’apparaît qu’après un essai bloqué.",
          "Supprimer avec la synchro Immich : les suppressions atteignent le serveur, choisissez le mode avec soin et gardez une sauvegarde.",
          "Les mises à jour ne s’installent pas sur Mac : glissez l’application dans Applications au lieu de la lancer depuis l’image ; `updater.log` en donne la raison.",
          "Attendre une photothèque partagée : il n’y a qu’un utilisateur, ni interface web ni application mobile.",
          "Travailler sans sauvegarde : utilisez la sauvegarde zip intégrée et conservez aussi les originaux ailleurs."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "À qui il ne convient pas",
        "items": [
          "**Possesseurs de Mac Intel :** seule une version Apple silicon existe.",
          "**Équipes ou familles partageant une photothèque :** ni comptes utilisateur ni mode serveur.",
          "**Ceux qui exigent un logiciel signé avec support commercial :** les installateurs ne sont pas signés."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concurrents et alternatives",
        "columns": [
          "Application",
          "Plateformes",
          "Licence",
          "Différence clé"
        ],
        "rows": [
          {
            "Application": "[digiKam](/fr/power-local-llm/digikam-review)",
            "Plateformes": "Windows, macOS, Linux",
            "Licence": "GPL-2.0-or-later",
            "Différence clé": "Gestionnaire de bureau bien établi avec reconnaissance faciale locale et mots-clés auto"
          },
          {
            "Application": "[Immich](/fr/power-local-llm/immich-review)",
            "Plateformes": "Docker server, iOS, Android, web",
            "Licence": "AGPL-3.0",
            "Différence clé": "Serveur auto-hébergé avec applications mobiles, recherche intelligente et visages"
          }
        ],
        "note": "Immich est aussi une destination de synchro pour Rollfilm, pas seulement une alternative."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Rollfilm fonctionne-t-il hors ligne ?",
            "a": "Selon le README, oui, une fois le modèle de recherche téléchargé au premier lancement."
          },
          {
            "q": "Modifie-t-il mes photos originales ?",
            "a": "Le projet dit que non ; retouches et mots-clés restent dans sa propre base."
          },
          {
            "q": "Faut-il utiliser Immich ?",
            "a": "Non. La synchro est facultative et l’application fonctionne seule."
          },
          {
            "q": "Quels formats de photo Rollfilm ouvre-t-il ?",
            "a": "Selon le projet : JPEG, PNG et fichiers RAW dont CR2, CR3, NEF, ARW, DNG, RAF, ORF, RW2, PEF et SRW."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Rollfilm convient aux photographes qui veulent la recherche par description, le tri et la retouche RAW dans une application gratuite, avec la photothèque sur leur propre disque. Elle est surtout éprouvée sous macOS ; sous Windows ou Linux, commencez avec une copie de vos photos."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site de Rollfilm](https://rollfilm.org/) — fonctions et mentions légales, consulté le 25 décembre 2026.",
          "[README](https://github.com/pasqualkreher/Rollfilm#readme) — plateformes, installation, Immich et limites.",
          "[Licence MIT](https://github.com/pasqualkreher/Rollfilm/blob/main/LICENSE) dans le dépôt.",
          "[Version v0.2.6](https://github.com/pasqualkreher/Rollfilm/releases/tag/v0.2.6) — datée du 17 novembre 2026.",
          "[llms.txt sur rollfilm.org](https://rollfilm.org/llms.txt) — systèmes et formats pris en charge, consulté le 1er janvier 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[digiKam](/fr/power-local-llm/digikam-review) — Gestionnaire de bureau bien établi avec reconnaissance faciale locale et mots-clés auto",
          "[Immich](/fr/power-local-llm/immich-review) — Serveur auto-hébergé avec applications mobiles, recherche intelligente et visages",
          "[Annuaire des logiciels LLM locaux](/fr/directory) — le catalogue complet des outils d’IA locale."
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
    "title": "Rollfilm Review：言葉で写真を探せるアプリ",
    "seoTitle": "Rollfilm Review：言葉で写真を探せるアプリ",
    "intro": "Rollfilmは一人の開発者が作るMITライセンスの無料デスクトップアプリで、macOS、Windows、Linuxで写真の取り込み、選別、検索、編集、レイアウトができます。最大の魅力は、写真を言葉で説明して探せることと、その検索モデルが自分のパソコンで動くことです。",
    "metaDescription": "Rollfilm Review：覚えている光景を入力すると、ローカルのCLIPモデルが写真を探します。無料の写真管理・RAW編集アプリの導入手順と注意点を解説。",
    "twitterDescription": "Rollfilm Review：写真の内容を言葉で入力すれば自分のPC内で見つかり、同じ無料アプリで選別とRAW編集もできます。",
    "audience": "アカウントや定額課金なしで、手元の写真ライブラリを選別・検索・編集したい人向け。",
    "readTime": "6分で読める",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Rollfilm レビュー",
    "targetKeywords": [
      "Rollfilm レビュー",
      "Rollfilm アプリ",
      "ローカル 写真管理",
      "写真 説明文 検索 オフライン",
      "無料 RAW現像",
      "Immich 同期"
    ],
    "current_models_mentioned": [
      "CLIP",
      "SegFormer"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "x86-64 PC"
    ],
    "leadAnswerBlock": "**Rollfilmなら「dog in the snow」のように覚えている内容を入力するだけで写真が見つかり、タグ付けもライブラリのアップロードも不要です（[README](https://github.com/pasqualkreher/Rollfilm#readme)）。**メモリーカードからの選別やRAW編集にも対応します。本レビューは2026年11月17日公開の0.2.6が対象です。",
    "quickAnswerTop": {
      "ja": {
        "question": "Rollfilmはクラウドなしで言葉による写真検索ができますか？",
        "answer": "できます。初回起動時に取得するCLIPモデルがライブラリを端末内で検索し、「sunset at the beach」のような文で該当の写真が見つかります。アカウントもクラウドもないとされます。",
        "bullets": [
          "Appleシリコンの macOS 12以降、Windows 10以降、またはLinuxが必要です。",
          "インストーラーはコード署名がなく、初回起動でmacOSとWindowsが警告します。",
          "Immich同期は任意で、削除もサーバーに反映されます。"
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
        "label": "Rollfilmをインストールする前に",
        "anchor": "before-you-install"
      },
      {
        "label": "Rollfilmとは",
        "anchor": "what-is"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "Rollfilmのインストール方法",
        "anchor": "setup"
      },
      {
        "label": "動作環境とハードウェア",
        "anchor": "hardware"
      },
      {
        "label": "主な機能",
        "anchor": "key-features"
      },
      {
        "label": "Rollfilmが使うローカルモデル",
        "anchor": "local-models"
      },
      {
        "label": "データの流れとプライバシー",
        "anchor": "privacy"
      },
      {
        "label": "使い方の例",
        "anchor": "usage-examples"
      },
      {
        "label": "よくある失敗と対処",
        "anchor": "common-mistakes"
      },
      {
        "label": "向いていない人",
        "anchor": "who-should-not-use"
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
        "label": "評価",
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
            "text": "Rollfilmなら「dog in the snow」のように覚えている内容を入力するだけで写真が見つかり、タグ付けもライブラリのアップロードも不要です。"
          },
          {
            "type": "plain-terms",
            "text": "メモリーカードやフォルダを指定して良い写真を選び、言葉で探し、元データを変えずに編集します。"
          }
        ],
        "items": [
          "魅力：写真を言葉で説明して検索でき、CLIPモデルは自分のPCで動きます。",
          "最新版は2026年11月17日のv0.2.6で、更新停止の警告はありません。",
          "編集はマスク、レンズ補正、ノイズ低減、132種のフィルムルックに対応します。",
          "任意の同期で自分のImmichサーバーにライブラリを複製できます。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorumはRollfilmを実機テストしていません。本レビューは開発者の公式サイト、リポジトリ、リリースに基づきます。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Rollfilmをインストールする前に",
        "content": "**大事なライブラリを入れる前に、対応OSの注意とImmichの仕様を読んでください。**",
        "items": [
          "対応OSについて：[README](https://github.com/pasqualkreher/Rollfilm#readme)によるとUIは主にmacOSで使われているため、WindowsやLinuxではまず写真のコピーで試してください。",
          "既知の制限：利用者は一人で、Web画面もスマホアプリもありません。MacはAppleシリコンが必要です。",
          "注意：Immich同期は削除を反映するため、モードを選んでバックアップを取ってください。",
          "代替：定番のデスクトップ管理なら[digiKam](/ja/power-local-llm/digikam-review)、スマホアプリつきのサーバーなら[Immich](/ja/power-local-llm/immich-review)。"
        ]
      },
      "overview": {
        "id": "what-is",
        "title": "Rollfilmとは",
        "content": [
          "**Rollfilmは開発者Pasqual Kreher氏の個人プロジェクトで、メモリーカードから仕上げまでを扱います。** 取り込みはライトテーブルで確認し、開発元によれば元の写真は変更せず、編集内容や評価、タグはファイルと並ぶデータベースに保存します。",
          "[リポジトリ](https://github.com/pasqualkreher/Rollfilm)によると、Lightroom、Bridge、darktable、digiKamの評価やキーワード、キャプションを取り込み時に読み、任意のXMPで書き戻せます。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**GitHubリリースからOSに合ったインストーラーを取得します。**"
        ],
        "columns": [
          "項目",
          "入手先"
        ],
        "rows": [
          {
            "項目": "macOS",
            "入手先": "[Appleシリコン用.dmg](https://github.com/pasqualkreher/Rollfilm/releases/latest)"
          },
          {
            "項目": "Windows",
            "入手先": "Setup .exe。SmartScreenは「詳細情報」から実行"
          },
          {
            "項目": "Linux",
            "入手先": "AppImageに実行権限を付けて起動"
          },
          {
            "項目": "公式サイト",
            "入手先": "[rollfilm.org](https://rollfilm.org/)"
          },
          {
            "項目": "プライバシーポリシー",
            "入手先": "[rollfilm.org/datenschutz](https://rollfilm.org/datenschutz.html) （ドイツ語）"
          },
          {
            "項目": "ソースとリリース",
            "入手先": "[GitHub](https://github.com/pasqualkreher/Rollfilm/releases)"
          }
        ],
        "note": "アプリは無料で寄付は任意です。Macでは「システム設定」の「プライバシーとセキュリティ」で許可するか、READMEのコマンドで隔離属性を外します。どちらも公式リリースページから入手した場合に限ってください。2027年1月1日時点でサイトは0.2.4のまま、GitHubは0.2.6でした。"
      },
      "setup": {
        "id": "setup",
        "title": "Rollfilmのインストール方法",
        "numberedItems": [
          "[最新リリース](https://github.com/pasqualkreher/Rollfilm/releases/latest)からOSに合うインストーラーを取得します。dmg（Appleシリコン）、Setup exe（Windows）、AppImage（Linux）で、確認用の.sha256も付属します。",
          "Mac：Rollfilmを「アプリケーション」へドラッグします。ブロックされたら一度開いてから、「システム設定」の「プライバシーとセキュリティ」で**このまま開く**を選びます。",
          "Windows：インストーラーを実行し、SmartScreenの警告で**詳細情報**、**実行**を選びます。LinuxはAppImageに`chmod +x`して起動します。",
          "ネット接続した状態で起動すると、CLIP検索モデルを一度だけ取得し、以後の検索はオフラインで使えます。",
          "メモリーカードを挿すかフォルダーを指定し、コピーするかそのまま登録するかを選びます。",
          "任意：設定のImmichでサーバーURLとAPIキーを入力し、同期モードを選びます。"
        ]
      },
      "hardware": {
        "id": "hardware",
        "title": "動作環境とハードウェア",
        "items": [
          "Mac：macOS 12以降のAppleシリコン。Intel版はありません。",
          "PC：Windows 10以降、またはAppImageを使うLinux。",
          "0.2.6のダウンロード容量：Windows約390MB、Mac約456MB、Linux約621MB。",
          "READMEに最小RAMやGPUの指定はありません。非力な機種では編集プレビューを100%、70%、50%から選べます。"
        ]
      },
      "features": {
        "id": "key-features",
        "title": "主な機能",
        "content": [
          "**READMEとサイトによる概要：**"
        ],
        "items": [
          "**説明文検索**はローカルのCLIPモデルで行い、類似検索、地図、タイムラインもあります。",
          "**非破壊編集**では空、水、緑、人物、建物、地面をマスクで選べます。",
          "**RAW対応**は主要なカメラ形式で、富士フイルム風20種と112のフィルムを収録します。",
          "**キャンバス**でフォトブックやポスター、コンタクトシートを作りPDFに書き出せます。"
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Rollfilmが使うローカルモデル",
        "columns": [
          "モデル",
          "役割"
        ],
        "rows": [
          {
            "モデル": "CLIP (OpenCLIP ViT-B-32)",
            "役割": "言葉での検索と類似写真"
          },
          {
            "モデル": "CLIP, k-nearest neighbour",
            "役割": "自分の編集から学ぶ自動現像"
          },
          {
            "モデル": "SegFormer",
            "役割": "空、水、人物、建物などのAI選択"
          }
        ],
        "note": "READMEによると、いずれもパソコン内で動作します。"
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**開発者はアカウント、クラウドサービス、テレメトリ、解析はないとしています。** 通信するのは検索モデルの取得、アプリの更新、設定した場合の自分のImmichサーバーです。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使い方の例",
        "items": [
          "「red bicycle against a wall」のような文で検索します。",
          "**類似を検索**で1枚から探し、言葉で方向を指定します。",
          "カードのコピー中にライトテーブルで選別します。セッションは後で再開できます。",
          "キャンバスのページに写真を配置し、印刷用PDFを書き出します。",
          "編集画面の**Auto**で、過去に編集した似た写真に基づく設定を適用します。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくある失敗と対処",
        "items": [
          "Macが初回起動を止める：**このまま開く**は一度ブロックされた後にだけ表示されます。",
          "Immich同期中の削除：削除はサーバーにも反映されます。モードを確認し、バックアップを取ってください。",
          "Macで更新が適用されない：ディスクイメージから起動せず「アプリケーション」に入れます。理由はログの`updater.log`で確認できます。",
          "共有ライブラリを期待する：利用者は一人で、Web画面もスマホアプリもありません。",
          "バックアップをしない：内蔵のzipバックアップを使い、元の写真は別の場所にも保管してください。"
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "向いていない人",
        "items": [
          "**Intel Macの利用者**：Appleシリコン版のみです。",
          "**ライブラリを共有するチームや家族**：ユーザーアカウントもサーバーモードもありません。",
          "**署名済みで商用サポートが必要な人**：インストーラーは未署名です。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合と代替ツール",
        "columns": [
          "アプリ",
          "対応OS",
          "ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[digiKam](/ja/power-local-llm/digikam-review)",
            "対応OS": "Windows, macOS, Linux",
            "ライセンス": "GPL-2.0-or-later",
            "主な違い": "ローカル顔認識と自動タグを備えた定番のデスクトップ管理ソフト"
          },
          {
            "アプリ": "[Immich](/ja/power-local-llm/immich-review)",
            "対応OS": "Docker server, iOS, Android, web",
            "ライセンス": "AGPL-3.0",
            "主な違い": "スマホアプリ、スマート検索、顔認識を備えた自己ホスト型サーバー"
          }
        ],
        "note": "ImmichはRollfilmの代替であると同時に同期先にもなります。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "オフラインで使えますか？",
            "a": "READMEによると、初回に検索モデルを取得した後はオフラインで動きます。"
          },
          {
            "q": "元の写真は変更されますか？",
            "a": "開発元は変更しないとしています。編集やタグは独自のデータベースに保存されます。"
          },
          {
            "q": "Immichは必須ですか？",
            "a": "いいえ。同期は任意で、単体でも写真ライブラリとして使えます。"
          },
          {
            "q": "Rollfilmはどの写真形式に対応していますか？",
            "a": "プロジェクトによるとJPEG、PNGと、CR2、CR3、NEF、ARW、DNG、RAF、ORF、RW2、PEF、SRWなどのRAWです。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "評価",
        "content": "Rollfilmは、言葉での検索、選別、RAW編集を無料の一つのアプリで行い、写真を自分のディスクに置きたい人に向きます。利用実績が多いのはmacOSなので、WindowsやLinuxでは写真のコピーから始めてください。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[Rollfilm公式サイト](https://rollfilm.org/) — 機能と運営者情報（2026年12月25日確認）。",
          "[README](https://github.com/pasqualkreher/Rollfilm#readme) — 対応OS、導入、Immich同期、制限。",
          "リポジトリの[MITライセンス](https://github.com/pasqualkreher/Rollfilm/blob/main/LICENSE)。",
          "[リリースv0.2.6](https://github.com/pasqualkreher/Rollfilm/releases/tag/v0.2.6) — 2026年11月17日付。",
          "[rollfilm.orgのllms.txt](https://rollfilm.org/llms.txt) — 対応OSと形式、2027年1月1日確認。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[digiKam](/ja/power-local-llm/digikam-review) — ローカル顔認識と自動タグを備えた定番のデスクトップ管理ソフト",
          "[Immich](/ja/power-local-llm/immich-review) — スマホアプリ、スマート検索、顔認識を備えた自己ホスト型サーバー",
          "[ローカルLLMソフトウェア一覧](/ja/directory) — ローカルAIツールの総合カタログ。"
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
    "title": "Rollfilm Review: encontre fotos apenas descrevendo-as",
    "seoTitle": "Rollfilm Review: encontre fotos apenas descrevendo-as",
    "intro": "O Rollfilm é um app de desktop gratuito, com licença MIT e feito por uma única pessoa, que importa, organiza, pesquisa, edita e diagrama fotos no macOS, no Windows e no Linux. O destaque: você encontra uma foto descrevendo-a, e o modelo de busca roda no seu próprio computador.",
    "metaDescription": "Rollfilm Review: digite o que você lembra e um modelo CLIP local acha a foto. Gerenciador de fotos e editor RAW grátis. Instalação, requisitos e erros.",
    "twitterDescription": "Rollfilm Review: descreva uma cena e encontre a foto no seu computador; depois selecione e edite arquivos RAW no mesmo app gratuito.",
    "audience": "Fotógrafos que querem selecionar, pesquisar e editar uma biblioteca local sem conta nem assinatura.",
    "readTime": "6 min de leitura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "análise do Rollfilm",
    "targetKeywords": [
      "análise do Rollfilm",
      "app Rollfilm",
      "gerenciador de fotos local",
      "buscar fotos por descrição offline",
      "editor RAW grátis",
      "sincronizar com Immich"
    ],
    "current_models_mentioned": [
      "CLIP",
      "SegFormer"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "x86-64 PC"
    ],
    "leadAnswerBlock": "**Com o Rollfilm você encontra uma foto digitando o que lembra, como “dog in the snow”, sem criar tags e sem enviar sua biblioteca para a nuvem ([README](https://github.com/pasqualkreher/Rollfilm#readme)).** Ele também faz a seleção direto do cartão e edita arquivos RAW. Esta review cobre a versão 0.2.6, de 17 de novembro de 2026.",
    "quickAnswerTop": {
      "pt": {
        "question": "O Rollfilm busca fotos por descrição sem serviço na nuvem?",
        "answer": "Sim. Um modelo CLIP baixado na primeira abertura pesquisa sua biblioteca localmente, então uma frase como “sunset at the beach” acha as fotos. Segundo o projeto, não há conta nem nuvem.",
        "bullets": [
          "Precisa de macOS 12 ou mais recente em Apple silicon, Windows 10 ou mais recente, ou Linux.",
          "Os instaladores não são assinados, então macOS e Windows alertam na primeira abertura.",
          "A sincronização com o Immich é opcional e também repassa exclusões."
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
        "label": "Antes de instalar o Rollfilm",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o Rollfilm?",
        "anchor": "what-is"
      },
      {
        "label": "Onde baixar",
        "anchor": "get-it"
      },
      {
        "label": "Como instalar o Rollfilm",
        "anchor": "setup"
      },
      {
        "label": "Requisitos de hardware",
        "anchor": "hardware"
      },
      {
        "label": "Recursos em resumo",
        "anchor": "key-features"
      },
      {
        "label": "Quais modelos locais o Rollfilm usa",
        "anchor": "local-models"
      },
      {
        "label": "Fluxo de dados e privacidade",
        "anchor": "privacy"
      },
      {
        "label": "Exemplos de uso",
        "anchor": "usage-examples"
      },
      {
        "label": "Erros comuns e soluções",
        "anchor": "common-mistakes"
      },
      {
        "label": "Para quem não serve",
        "anchor": "who-should-not-use"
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
            "text": "Com o Rollfilm você encontra uma foto digitando o que lembra, como “dog in the snow”, sem criar tags e sem enviar sua biblioteca para a nuvem."
          },
          {
            "type": "plain-terms",
            "text": "Você aponta um cartão ou pasta, escolhe as boas, encontra-as descrevendo e edita sem mexer nos originais."
          }
        ],
        "items": [
          "Destaque: encontrar uma foto descrevendo-a, com o modelo CLIP no seu computador.",
          "Última versão: v0.2.6, de 17 de novembro de 2026, então não há aviso de projeto parado.",
          "A edição inclui máscaras, correção de lente, redução de ruído e 132 visuais de filme.",
          "Uma sincronização opcional espelha a biblioteca no seu servidor Immich."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "A PromptQuorum não testou o Rollfilm na prática. Esta review se baseia no site, no repositório e nas releases do autor."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o Rollfilm",
        "content": "**Leia as notas de plataforma e as regras do Immich antes de colocar uma biblioteca de verdade.**",
        "items": [
          "Sobre plataformas: segundo o [README](https://github.com/pasqualkreher/Rollfilm#readme), a interface é usada principalmente no macOS; no Windows ou no Linux, teste antes com uma cópia das fotos.",
          "Limite conhecido: um usuário, sem interface web nem app móvel, e no Mac exige Apple silicon.",
          "Atenção: a sincronização com o Immich leva as exclusões junto; escolha o modo com cuidado e tenha backup.",
          "Alternativas: [digiKam](/pt/power-local-llm/digikam-review), gerenciador de desktop consolidado, ou [Immich](/pt/power-local-llm/immich-review), servidor com apps de celular."
        ]
      },
      "overview": {
        "id": "what-is",
        "title": "O que é o Rollfilm?",
        "content": [
          "**O Rollfilm é um projeto de uma pessoa só, o desenvolvedor Pasqual Kreher, que cobre o caminho do cartão até a foto pronta.** As importações passam por uma mesa de luz, segundo o projeto os originais não são alterados, e edições, notas e tags ficam em um banco de dados ao lado dos arquivos.",
          "Segundo o [repositório](https://github.com/pasqualkreher/Rollfilm), notas, palavras-chave e legendas do Lightroom, Bridge, darktable ou digiKam são lidas na importação, e arquivos XMP opcionais as devolvem."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Onde baixar",
        "content": [
          "**Baixe o instalador do seu sistema nas releases do GitHub.**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "macOS",
            "Como obter": "[.dmg para Apple silicon](https://github.com/pasqualkreher/Rollfilm/releases/latest)"
          },
          {
            "Opção": "Windows",
            "Como obter": "Setup .exe; SmartScreen: Mais informações"
          },
          {
            "Opção": "Linux",
            "Como obter": "AppImage: torne executável e abra"
          },
          {
            "Opção": "Site",
            "Como obter": "[rollfilm.org](https://rollfilm.org/)"
          },
          {
            "Opção": "Privacidade",
            "Como obter": "[rollfilm.org/datenschutz](https://rollfilm.org/datenschutz.html) (em alemão)"
          },
          {
            "Opção": "Código e versões",
            "Como obter": "[GitHub](https://github.com/pasqualkreher/Rollfilm/releases)"
          }
        ],
        "note": "O app é gratuito, com doações opcionais. No Mac, libere em Ajustes do Sistema, Privacidade e Segurança, ou remova a marca de quarentena com o comando do README. Faça isso apenas com um download da página oficial de releases. Em 1º de janeiro de 2027 o site ainda citava a 0.2.4, e o GitHub já tinha a 0.2.6."
      },
      "setup": {
        "id": "setup",
        "title": "Como instalar o Rollfilm",
        "numberedItems": [
          "Baixe o instalador do seu sistema na [release mais recente](https://github.com/pasqualkreher/Rollfilm/releases/latest): dmg (Apple silicon), exe (Windows) ou AppImage (Linux). Cada um tem um arquivo .sha256 para conferência.",
          "Mac: arraste o Rollfilm para Aplicativos. Se o macOS bloquear, abra uma vez e clique em **Abrir Mesmo Assim** em Ajustes do Sistema, Privacidade e Segurança.",
          "Windows: execute o instalador e, no aviso do SmartScreen, escolha **Mais informações** e **Executar assim mesmo**. Linux: rode `chmod +x` no AppImage e abra.",
          "Abra o app com internet: ele baixa o modelo CLIP uma vez e depois a busca funciona offline.",
          "Conecte um cartão ou escolha uma pasta e decida se quer copiar as fotos ou deixá-las onde estão.",
          "Opcional: em Configurações, Immich, informe a URL e a chave de API do servidor e escolha o modo de sincronização."
        ]
      },
      "hardware": {
        "id": "hardware",
        "title": "Requisitos de hardware",
        "items": [
          "Mac: Apple silicon com macOS 12 ou mais recente; não há versão para Intel.",
          "PC: Windows 10 ou mais recente, ou Linux com o AppImage.",
          "Tamanho do download da versão 0.2.6: cerca de 390 MB no Windows, 456 MB no Mac e 621 MB no Linux.",
          "O README não cita RAM mínima nem placa de vídeo, e a prévia do editor pode ficar em 100, 70 ou 50% em máquinas lentas."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Recursos em resumo",
        "content": [
          "**Em resumo, pelo README e pelo site:**"
        ],
        "items": [
          "**Busca por descrição** com modelo CLIP local, além de fotos similares, mapa e linha do tempo.",
          "**Editor não destrutivo** com máscaras para céu, água, vegetação, pessoas, prédios ou chão.",
          "**RAW** dos formatos comuns de câmera, com 20 simulações Fujifilm e 112 filmes.",
          "**Tela** para páginas de fotolivro, pôsteres e folhas de contato com exportação em PDF."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Quais modelos locais o Rollfilm usa",
        "columns": [
          "Modelo",
          "O que faz"
        ],
        "rows": [
          {
            "Modelo": "CLIP (OpenCLIP ViT-B-32)",
            "O que faz": "Busca por descrição e fotos parecidas"
          },
          {
            "Modelo": "CLIP, k-nearest neighbour",
            "O que faz": "Revelação automática aprendida das suas edições"
          },
          {
            "Modelo": "SegFormer",
            "O que faz": "Seleção por IA de céu, água, pessoas e prédios"
          }
        ],
        "note": "Segundo o README, eles rodam no seu computador."
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**O autor afirma que não há conta, serviço na nuvem, telemetria nem análise de uso.** O app se conecta para baixar o modelo de busca, se atualizar e falar com o seu servidor Immich, se configurado."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemplos de uso",
        "items": [
          "Pesquise uma frase como “red bicycle against a wall”.",
          "Parta de uma foto com **Encontrar semelhantes** e direcione o resultado com uma frase.",
          "Faça a seleção na mesa de luz enquanto o cartão é copiado; a sessão pode ser retomada depois.",
          "Monte fotos em uma página de canvas e exporte um PDF para a gráfica.",
          "Clique em **Auto** no editor para ajustes baseados em fotos parecidas que você já editou."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns e soluções",
        "items": [
          "O Mac bloqueia a primeira abertura: o botão **Abrir Mesmo Assim** só aparece depois de uma tentativa bloqueada.",
          "Apagar com o Immich ativo: as exclusões chegam ao servidor; escolha o modo com cuidado e tenha backup.",
          "Atualizações não instalam no Mac: arraste o app para Aplicativos em vez de abrir pela imagem; o `updater.log` explica o motivo.",
          "Esperar biblioteca compartilhada: há um único usuário, sem interface web nem app de celular.",
          "Ficar sem backup: use o backup em zip do próprio app e guarde os originais também em outro lugar."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Para quem não serve",
        "items": [
          "**Donos de Mac com Intel:** só há versão para Apple silicon.",
          "**Equipes ou famílias com biblioteca compartilhada:** não há contas de usuário nem modo servidor.",
          "**Quem exige software assinado com suporte comercial:** os instaladores não são assinados."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concorrentes e alternativas",
        "columns": [
          "App",
          "Plataformas",
          "Licença",
          "Diferença principal"
        ],
        "rows": [
          {
            "App": "[digiKam](/pt/power-local-llm/digikam-review)",
            "Plataformas": "Windows, macOS, Linux",
            "Licença": "GPL-2.0-or-later",
            "Diferença principal": "Gerenciador de desktop consolidado com reconhecimento facial local e tags automáticas"
          },
          {
            "App": "[Immich](/pt/power-local-llm/immich-review)",
            "Plataformas": "Docker server, iOS, Android, web",
            "Licença": "AGPL-3.0",
            "Diferença principal": "Servidor auto-hospedado com apps de celular, busca inteligente e rostos"
          }
        ],
        "note": "O Immich também é destino de sincronização do Rollfilm, não só alternativa."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Rollfilm funciona offline?",
            "a": "Segundo o README, sim, depois que o modelo de busca é baixado na primeira abertura."
          },
          {
            "q": "Ele altera minhas fotos originais?",
            "a": "O projeto diz que nunca; edições e tags ficam no banco de dados próprio."
          },
          {
            "q": "Preciso usar o Immich?",
            "a": "Não. A sincronização é opcional e o app funciona sozinho."
          },
          {
            "q": "Quais formatos de foto o Rollfilm abre?",
            "a": "Segundo o projeto: JPEG, PNG e arquivos RAW como CR2, CR3, NEF, ARW, DNG, RAF, ORF, RW2, PEF e SRW."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O Rollfilm serve a fotógrafos que querem busca por descrição, seleção e edição RAW em um app grátis, com a biblioteca no próprio disco. É mais usado no macOS; no Windows ou no Linux, comece com uma cópia das fotos."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site do Rollfilm](https://rollfilm.org/) — recursos e expediente, consultado em 25 de dezembro de 2026.",
          "[README](https://github.com/pasqualkreher/Rollfilm#readme) — plataformas, instalação, Immich e limites.",
          "[Licença MIT](https://github.com/pasqualkreher/Rollfilm/blob/main/LICENSE) no repositório.",
          "[Release v0.2.6](https://github.com/pasqualkreher/Rollfilm/releases/tag/v0.2.6) — de 17 de novembro de 2026.",
          "[llms.txt em rollfilm.org](https://rollfilm.org/llms.txt) — sistemas e formatos aceitos, consultado em 1º de janeiro de 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leia também",
        "items": [
          "[digiKam](/pt/power-local-llm/digikam-review) — Gerenciador de desktop consolidado com reconhecimento facial local e tags automáticas",
          "[Immich](/pt/power-local-llm/immich-review) — Servidor auto-hospedado com apps de celular, busca inteligente e rostos",
          "[Diretório de software de LLM local](/pt/directory) — o catálogo completo de ferramentas de IA local."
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
    "title": "Rollfilm Review: اعثر على صورك بمجرد وصفها",
    "seoTitle": "Rollfilm Review: اعثر على صورك بمجرد وصفها",
    "intro": "Rollfilm تطبيق سطح مكتب مجاني برخصة MIT يطوّره شخص واحد، يستورد الصور ويفرزها ويبحث فيها ويحررها ويرتبها على macOS وWindows وLinux. أبرز ما فيه أنك تجد الصورة بوصفها، ونموذج البحث يعمل على حاسوبك.",
    "metaDescription": "Rollfilm Review: اكتب ما تتذكره فيعثر نموذج CLIP المحلي على الصورة. مدير صور ومحرر RAW مجاني، مع خطوات التثبيت ومتطلبات العتاد والأخطاء وحلولها.",
    "twitterDescription": "Rollfilm Review: صف المشهد فتجد الصورة على حاسوبك، ثم افرز ملفات RAW وحررها في التطبيق المجاني نفسه.",
    "audience": "المصورون الذين يريدون فرز مكتبة محلية والبحث فيها وتحريرها بلا حساب ولا اشتراك.",
    "readTime": "6 دقائق للقراءة",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة Rollfilm",
    "targetKeywords": [
      "مراجعة Rollfilm",
      "تطبيق Rollfilm",
      "مدير صور محلي",
      "البحث في الصور بالوصف دون اتصال",
      "محرر RAW مجاني",
      "مزامنة Immich"
    ],
    "current_models_mentioned": [
      "CLIP",
      "SegFormer"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "x86-64 PC"
    ],
    "leadAnswerBlock": "**مع Rollfilm تجد الصورة بكتابة ما تتذكره، مثل «dog in the snow»، دون وسوم ودون رفع مكتبتك ([README](https://github.com/pasqualkreher/Rollfilm#readme)).** ويفرز الصور مباشرة من بطاقة الذاكرة ويحرر ملفات RAW. تتناول هذه المراجعة الإصدار 0.2.6 الصادر في 17 نوفمبر 2026.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يبحث Rollfilm في الصور بالوصف دون خدمة سحابية؟",
        "answer": "نعم. نموذج CLIP يُنزَّل عند أول تشغيل ويبحث في مكتبتك محلياً، فتعثر عبارة مثل «sunset at the beach» على اللقطات. ويقول المشروع إنه لا حساب ولا سحابة.",
        "bullets": [
          "يتطلب macOS 12 أو أحدث على شرائح Apple، أو Windows 10 أو أحدث، أو Linux.",
          "المثبتات غير موقّعة برمجياً، لذا يحذّر macOS وWindows عند أول تشغيل.",
          "مزامنة Immich اختيارية وتنقل عمليات الحذف أيضاً إلى الخادم."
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
        "label": "قبل تثبيت Rollfilm",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو Rollfilm؟",
        "anchor": "what-is"
      },
      {
        "label": "كيفية الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "كيفية تثبيت Rollfilm",
        "anchor": "setup"
      },
      {
        "label": "متطلبات العتاد",
        "anchor": "hardware"
      },
      {
        "label": "الميزات باختصار",
        "anchor": "key-features"
      },
      {
        "label": "النماذج المحلية التي يستخدمها Rollfilm",
        "anchor": "local-models"
      },
      {
        "label": "تدفق البيانات والخصوصية",
        "anchor": "privacy"
      },
      {
        "label": "أمثلة على الاستخدام",
        "anchor": "usage-examples"
      },
      {
        "label": "أخطاء شائعة وحلولها",
        "anchor": "common-mistakes"
      },
      {
        "label": "لمن لا يناسبه",
        "anchor": "who-should-not-use"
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
            "text": "مع Rollfilm تجد الصورة بكتابة ما تتذكره، مثل «dog in the snow»، دون وسوم ودون رفع مكتبتك."
          },
          {
            "type": "plain-terms",
            "text": "تختار بطاقة ذاكرة أو مجلداً، وتنتقي الصور الجيدة، وتعثر عليها بوصفها، وتحررها دون المساس بالأصل."
          }
        ],
        "items": [
          "أبرز ميزة: البحث عن الصورة بوصفها، ونموذج CLIP يعمل على حاسوبك.",
          "أحدث إصدار: v0.2.6 بتاريخ 17 نوفمبر 2026، لذا لا ينطبق تحذير توقف المشروع.",
          "يشمل التحرير الأقنعة وتصحيح العدسة وتقليل الضجيج و132 مظهراً سينمائياً.",
          "مزامنة اختيارية تنسخ المكتبة إلى خادم Immich الخاص بك."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "لم يختبر PromptQuorum تطبيق Rollfilm عملياً. تستند هذه المراجعة إلى موقع المطوّر ومستودعه وإصداراته."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت Rollfilm",
        "content": "**اقرأ ملاحظات المنصات وقواعد Immich قبل نقل مكتبة حقيقية.**",
        "items": [
          "ملاحظة عن المنصات: يذكر [ملف README](https://github.com/pasqualkreher/Rollfilm#readme) أن الواجهة تُستخدم أساساً على macOS، فجرّبه على Windows أو Linux أولاً بنسخة من صورك.",
          "قيد معروف: مستخدم واحد، بلا واجهة ويب أو تطبيق هاتف، ويلزم على Mac شريحة Apple.",
          "تنبيه: مزامنة Immich تنقل الحذف، فاختر وضعها بعناية واحتفظ بنسخة احتياطية.",
          "البدائل: [digiKam](/ar/power-local-llm/digikam-review) مدير سطح مكتب راسخ، أو [Immich](/ar/power-local-llm/immich-review) خادم مع تطبيقات للهاتف."
        ]
      },
      "overview": {
        "id": "what-is",
        "title": "ما هو Rollfilm؟",
        "content": [
          "**Rollfilm مشروع فردي للمطوّر Pasqual Kreher يغطي الطريق من بطاقة الذاكرة إلى الصورة النهائية.** تمر عمليات الاستيراد على طاولة ضوئية، ويقول المشروع إن الأصول لا تُعدَّل، وتُحفظ التعديلات والتقييمات والوسوم في قاعدة بيانات بجوار الملفات.",
          "وفق [المستودع](https://github.com/pasqualkreher/Rollfilm) تُقرأ عند الاستيراد تقييمات وكلمات مفتاحية وتعليقات من Lightroom وBridge وdarktable وdigiKam، وتعيدها ملفات XMP اختيارية."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "كيفية الحصول عليه",
        "content": [
          "**نزّل مثبّت نظامك من إصدارات GitHub.**"
        ],
        "columns": [
          "الخيار",
          "طريقة الحصول"
        ],
        "rows": [
          {
            "الخيار": "macOS",
            "طريقة الحصول": "[‎.dmg لشرائح Apple](https://github.com/pasqualkreher/Rollfilm/releases/latest)"
          },
          {
            "الخيار": "Windows",
            "طريقة الحصول": "مثبّت ‎.exe؛ في SmartScreen اختر المزيد"
          },
          {
            "الخيار": "Linux",
            "طريقة الحصول": "اجعل AppImage قابلاً للتنفيذ وشغّله"
          },
          {
            "الخيار": "الموقع",
            "طريقة الحصول": "[rollfilm.org](https://rollfilm.org/)"
          },
          {
            "الخيار": "سياسة الخصوصية",
            "طريقة الحصول": "[rollfilm.org/datenschutz](https://rollfilm.org/datenschutz.html) (بالألمانية)"
          },
          {
            "الخيار": "الشيفرة والإصدارات",
            "طريقة الحصول": "[GitHub](https://github.com/pasqualkreher/Rollfilm/releases)"
          }
        ],
        "note": "التطبيق مجاني والتبرع اختياري. على Mac اسمح له من إعدادات النظام، الخصوصية والأمن، أو أزل سمة العزل بالأمر الوارد في README. لا تفعل أياً منهما إلا لملف نُزّل من صفحة الإصدارات الرسمية. في 1 يناير 2027 كان الموقع لا يزال يذكر 0.2.4 بينما على GitHub الإصدار 0.2.6."
      },
      "setup": {
        "id": "setup",
        "title": "كيفية تثبيت Rollfilm",
        "numberedItems": [
          "نزّل مثبت نظامك من [أحدث إصدار](https://github.com/pasqualkreher/Rollfilm/releases/latest): ‏dmg (شرائح Apple) أو Setup exe (‏Windows) أو AppImage (‏Linux). ولكل ملف ملف .sha256 للتحقق.",
          "على Mac: اسحب Rollfilm إلى مجلد التطبيقات. إن حظره النظام فافتحه مرة ثم اضغط **فتح على أي حال** في إعدادات النظام، الخصوصية والأمن.",
          "على Windows: شغّل المثبت وعند تحذير SmartScreen اختر **مزيد من المعلومات** ثم **التشغيل على أي حال**. على Linux نفّذ `chmod +x` على ملف AppImage وشغّله.",
          "شغّل التطبيق مع اتصال بالإنترنت: ينزّل نموذج CLIP مرة واحدة ثم يعمل البحث دون اتصال.",
          "أدخل بطاقة ذاكرة أو اختر مجلداً، وقرر نسخ الصور أو تركها في مكانها.",
          "اختياري: في الإعدادات ثم Immich أدخل عنوان الخادم ومفتاح API واختر وضع المزامنة."
        ]
      },
      "hardware": {
        "id": "hardware",
        "title": "متطلبات العتاد",
        "items": [
          "Mac: شريحة Apple مع macOS 12 أو أحدث؛ لا يوجد إصدار لمعالجات Intel.",
          "الحاسوب: Windows 10 أو أحدث، أو Linux باستخدام AppImage.",
          "حجم تنزيل الإصدار 0.2.6: نحو 390 MB على Windows و456 MB على Mac و621 MB على Linux.",
          "لا يحدد README حداً أدنى للذاكرة ولا بطاقة رسوميات، ويمكن ضبط معاينة المحرر على 100 أو 70 أو 50% للأجهزة البطيئة."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "الميزات باختصار",
        "content": [
          "**نظرة سريعة وفق README والموقع:**"
        ],
        "items": [
          "**البحث بالوصف** بنموذج CLIP محلي، مع البحث عن المتشابه وخريطة وخط زمني.",
          "**محرر غير متلف** بأقنعة للسماء والماء والنبات والأشخاص والمباني والأرض.",
          "**دعم RAW** لصيغ الكاميرات الشائعة، مع 20 محاكاة Fujifilm و112 نوع فيلم.",
          "**لوحة** لصفحات كتب الصور والملصقات وأوراق التلامس مع تصدير PDF."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "النماذج المحلية التي يستخدمها Rollfilm",
        "columns": [
          "النموذج",
          "الوظيفة"
        ],
        "rows": [
          {
            "النموذج": "CLIP (OpenCLIP ViT-B-32)",
            "الوظيفة": "البحث بالوصف والصور المشابهة"
          },
          {
            "النموذج": "CLIP, k-nearest neighbour",
            "الوظيفة": "تعديل تلقائي يتعلم من تعديلاتك"
          },
          {
            "النموذج": "SegFormer",
            "الوظيفة": "تحديد السماء والماء والأشخاص والمباني بالذكاء"
          }
        ],
        "note": "وفق README تعمل هذه النماذج على حاسوبك."
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والخصوصية",
        "content": [
          "**يقول المطوّر إنه لا حساب ولا خدمة سحابية ولا قياسات عن بُعد ولا تحليلات.** يتصل التطبيق لجلب نموذج البحث ولتحديث نفسه وللوصول إلى خادم Immich الخاص بك إن أعددته."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "أمثلة على الاستخدام",
        "items": [
          "ابحث بعبارة مثل «red bicycle against a wall».",
          "انطلق من صورة عبر **البحث عن مشابه** ووجّه النتيجة بعبارة.",
          "افرز على الطاولة الضوئية أثناء نسخ البطاقة؛ ويمكن استئناف الجلسة لاحقاً.",
          "رتّب الصور على صفحة لوحة وصدّر ملف PDF للمطبعة.",
          "اضغط **Auto** في المحرر لإعدادات مبنية على صور مشابهة عدّلتها سابقاً."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة وحلولها",
        "items": [
          "يحظر Mac أول تشغيل: زر **فتح على أي حال** لا يظهر إلا بعد محاولة محظورة.",
          "الحذف مع تفعيل مزامنة Immich: يصل الحذف إلى الخادم، فاختر الوضع بعناية واحتفظ بنسخة احتياطية.",
          "التحديثات لا تُثبَّت على Mac: اسحب التطبيق إلى مجلد التطبيقات بدل تشغيله من صورة القرص؛ ويوضح `updater.log` السبب.",
          "توقع مكتبة مشتركة: مستخدم واحد فقط، بلا واجهة ويب أو تطبيق هاتف.",
          "العمل دون نسخ احتياطي: استخدم النسخ المدمج في ملف zip واحفظ الأصول في مكان آخر أيضاً."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "لمن لا يناسبه",
        "items": [
          "**أصحاب Mac بمعالج Intel:** لا يتوفر إلا إصدار شرائح Apple.",
          "**الفرق أو العائلات التي تتشارك مكتبة:** لا حسابات مستخدمين ولا وضع خادم.",
          "**من يشترط برنامجاً موقّعاً بدعم تجاري:** المثبتات غير موقّعة."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "المنافسون والبدائل",
        "columns": [
          "التطبيق",
          "المنصات",
          "الترخيص",
          "الفرق الأساسي"
        ],
        "rows": [
          {
            "التطبيق": "[digiKam](/ar/power-local-llm/digikam-review)",
            "المنصات": "Windows, macOS, Linux",
            "الترخيص": "GPL-2.0-or-later",
            "الفرق الأساسي": "مدير سطح مكتب راسخ مع تعرف محلي على الوجوه ووسوم تلقائية"
          },
          {
            "التطبيق": "[Immich](/ar/power-local-llm/immich-review)",
            "المنصات": "Docker server, iOS, Android, web",
            "الترخيص": "AGPL-3.0",
            "الفرق الأساسي": "خادم ذاتي الاستضافة بتطبيقات هاتف وبحث ذكي وتعرف على الوجوه"
          }
        ],
        "note": "Immich وجهة مزامنة لتطبيق Rollfilm أيضاً وليس بديلاً فقط."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل يعمل Rollfilm دون اتصال؟",
            "a": "وفق README نعم، بعد تنزيل نموذج البحث عند أول تشغيل."
          },
          {
            "q": "هل يغيّر صوري الأصلية؟",
            "a": "يقول المشروع إنه لا يغيّرها أبداً؛ التعديلات والوسوم في قاعدة بياناته."
          },
          {
            "q": "هل يجب استخدام Immich؟",
            "a": "لا. المزامنة اختيارية والتطبيق يعمل وحده."
          },
          {
            "q": "ما صيغ الصور التي يفتحها Rollfilm؟",
            "a": "وفق المشروع: JPEG وPNG وملفات RAW مثل CR2 وCR3 وNEF وARW وDNG وRAF وORF وRW2 وPEF وSRW."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يناسب Rollfilm المصورين الذين يريدون البحث بالوصف والفرز وتحرير RAW في تطبيق مجاني مع بقاء المكتبة على أقراصهم. استخدامه الأكبر على macOS؛ وعلى Windows أو Linux ابدأ بنسخة من صورك."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[موقع Rollfilm](https://rollfilm.org/) — الميزات وبيانات الناشر، فُحص في 25 ديسمبر 2026.",
          "[ملف README](https://github.com/pasqualkreher/Rollfilm#readme) — المنصات والتثبيت ومزامنة Immich والقيود.",
          "[رخصة MIT](https://github.com/pasqualkreher/Rollfilm/blob/main/LICENSE) في المستودع.",
          "[الإصدار v0.2.6](https://github.com/pasqualkreher/Rollfilm/releases/tag/v0.2.6) — بتاريخ 17 نوفمبر 2026.",
          "[ملف llms.txt على rollfilm.org](https://rollfilm.org/llms.txt) — الأنظمة والصيغ المدعومة، فُحص في 1 يناير 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[digiKam](/ar/power-local-llm/digikam-review) — مدير سطح مكتب راسخ مع تعرف محلي على الوجوه ووسوم تلقائية",
          "[Immich](/ar/power-local-llm/immich-review) — خادم ذاتي الاستضافة بتطبيقات هاتف وبحث ذكي وتعرف على الوجوه",
          "[دليل برمجيات LLM المحلية](/ar/directory) — الدليل الكامل لأدوات الذكاء الاصطناعي المحلي."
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
    "title": "Rollfilm Review：用一句话找到你的照片",
    "seoTitle": "Rollfilm Review：用一句话找到你的照片",
    "intro": "Rollfilm 是由一名开发者制作、采用 MIT 许可证的免费桌面应用，可在 macOS、Windows 和 Linux 上导入、筛选、搜索、编辑和排版照片。最大亮点是：用一句描述就能找到照片，而且搜索模型运行在你自己的电脑上。",
    "metaDescription": "Rollfilm Review：输入记忆中的画面，本地 CLIP 模型即可找到照片。免费照片管理与 RAW 编辑器，附安装步骤、硬件要求、使用示例与常见问题解决办法。",
    "twitterDescription": "Rollfilm Review：描述画面就能在自己的电脑上找到照片，并在同一款免费应用中选片和编辑 RAW。",
    "audience": "想在不注册账号、不订阅的情况下，对本地照片库进行筛选、搜索和编辑的摄影者。",
    "readTime": "阅读约6分钟",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Rollfilm 评测",
    "targetKeywords": [
      "Rollfilm 评测",
      "Rollfilm 应用",
      "本地照片管理",
      "离线按描述搜索照片",
      "免费 RAW 编辑器",
      "Immich 同步"
    ],
    "current_models_mentioned": [
      "CLIP",
      "SegFormer"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "x86-64 PC"
    ],
    "leadAnswerBlock": "**用 Rollfilm，只要输入记得的内容，例如“dog in the snow”，就能找到照片，无需打标签，也无需上传照片库（[README](https://github.com/pasqualkreher/Rollfilm#readme)）。**它还能直接从存储卡选片并编辑 RAW。本评测针对 2026年11月17日发布的 0.2.6 版。",
    "quickAnswerTop": {
      "zh": {
        "question": "Rollfilm 能在不用云服务的情况下按描述搜索照片吗？",
        "answer": "可以。首次启动时下载的 CLIP 模型在本地搜索照片库，输入“sunset at the beach”之类的句子即可找到画面。项目称没有账号和云服务。",
        "bullets": [
          "需要 Apple 芯片的 macOS 12 及以上、Windows 10 及以上，或 Linux。",
          "安装包没有代码签名，首次启动时 macOS 和 Windows 会提示。",
          "Immich 同步为可选项，删除操作也会传到服务器。"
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
        "label": "安装 Rollfilm 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "Rollfilm 是什么？",
        "anchor": "what-is"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "如何安装 Rollfilm",
        "anchor": "setup"
      },
      {
        "label": "硬件要求",
        "anchor": "hardware"
      },
      {
        "label": "功能一览",
        "anchor": "key-features"
      },
      {
        "label": "Rollfilm 使用哪些本地模型",
        "anchor": "local-models"
      },
      {
        "label": "数据流向与隐私",
        "anchor": "privacy"
      },
      {
        "label": "使用示例",
        "anchor": "usage-examples"
      },
      {
        "label": "常见错误与解决办法",
        "anchor": "common-mistakes"
      },
      {
        "label": "不适合哪些人",
        "anchor": "who-should-not-use"
      },
      {
        "label": "同类与替代方案",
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
        "label": "延伸阅读",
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
            "text": "用 Rollfilm，只要输入记得的内容，例如“dog in the snow”，就能找到照片，无需打标签，也无需上传照片库。"
          },
          {
            "type": "plain-terms",
            "text": "指定存储卡或文件夹，挑出好照片，用文字描述把它们找回来，并在不改动原片的情况下编辑。"
          }
        ],
        "items": [
          "亮点：用描述搜索照片，CLIP 模型在自己的电脑上运行。",
          "最新版本：2026年11月17日的 v0.2.6，因此不适用停更提醒。",
          "编辑功能包括蒙版、镜头校正、降噪和 132 种胶片风格。",
          "可选同步功能把照片库镜像到自建的 Immich 服务器。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum 未实际测试 Rollfilm。本评测依据开发者的官网、代码仓库和版本发布。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 Rollfilm 之前",
        "content": "**导入重要照片库之前，先看平台说明和 Immich 同步规则。**",
        "items": [
          "平台说明：[README](https://github.com/pasqualkreher/Rollfilm#readme) 称界面主要在 macOS 上使用，在 Windows 或 Linux 上请先用照片副本试用。",
          "已知限制：单用户，没有网页界面和手机应用；Mac 需要 Apple 芯片。",
          "注意：Immich 同步会传递删除操作，请谨慎选择同步模式并保留备份。",
          "替代选择：老牌桌面管理工具 [digiKam](/zh/power-local-llm/digikam-review)，或带手机应用的服务器 [Immich](/zh/power-local-llm/immich-review)。"
        ]
      },
      "overview": {
        "id": "what-is",
        "title": "Rollfilm 是什么？",
        "content": [
          "**Rollfilm 是开发者 Pasqual Kreher 的个人项目，覆盖从存储卡到成片的整个流程。** 导入的照片先在看片台上筛选，项目称原片不做改动，编辑、评分和标签保存在文件旁的数据库中。",
          "据[仓库](https://github.com/pasqualkreher/Rollfilm)说明，导入时会读取 Lightroom、Bridge、darktable 或 digiKam 写入的评分、关键词和说明，可选的 XMP 边车文件可再写出。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**从 GitHub Releases 下载对应系统的安装包。**"
        ],
        "columns": [
          "项目",
          "获取方式"
        ],
        "rows": [
          {
            "项目": "macOS",
            "获取方式": "[Apple 芯片版 .dmg](https://github.com/pasqualkreher/Rollfilm/releases/latest)"
          },
          {
            "项目": "Windows",
            "获取方式": "Setup .exe；SmartScreen 选“更多信息”"
          },
          {
            "项目": "Linux",
            "获取方式": "给 AppImage 加执行权限后运行"
          },
          {
            "项目": "官网",
            "获取方式": "[rollfilm.org](https://rollfilm.org/)"
          },
          {
            "项目": "隐私政策",
            "获取方式": "[rollfilm.org/datenschutz](https://rollfilm.org/datenschutz.html) （德语）"
          },
          {
            "项目": "源码与版本",
            "获取方式": "[GitHub](https://github.com/pasqualkreher/Rollfilm/releases)"
          }
        ],
        "note": "应用免费，捐赠自愿。Mac 上可在“系统设置 - 隐私与安全性”中放行，或按 README 的命令去除隔离属性。仅对从官方发布页下载的文件这样做。2027年1月1日官网仍写 0.2.4，GitHub 已是 0.2.6。"
      },
      "setup": {
        "id": "setup",
        "title": "如何安装 Rollfilm",
        "numberedItems": [
          "从[最新发布页](https://github.com/pasqualkreher/Rollfilm/releases/latest)下载对应系统的安装包：dmg（Apple 芯片）、Setup exe（Windows）或 AppImage（Linux），并附带用于校验的 .sha256 文件。",
          "Mac：把 Rollfilm 拖入“应用程序”。若被拦截，先打开一次，再到“系统设置 - 隐私与安全性”点击**仍要打开**。",
          "Windows：运行安装程序，在 SmartScreen 提示中选择**更多信息**和**仍要运行**。Linux：对 AppImage 执行 `chmod +x` 后运行。",
          "联网启动应用：它会下载一次 CLIP 搜索模型，之后可离线搜索。",
          "插入存储卡或选择文件夹，决定复制照片还是原地添加。",
          "可选：在设置的 Immich 中填写服务器地址和 API 密钥，并选择同步模式。"
        ]
      },
      "hardware": {
        "id": "hardware",
        "title": "硬件要求",
        "items": [
          "Mac：Apple 芯片，macOS 12 及以上；没有 Intel 版本。",
          "PC：Windows 10 及以上，或使用 AppImage 的 Linux。",
          "0.2.6 版下载大小：Windows 约 390 MB，Mac 约 456 MB，Linux 约 621 MB。",
          "README 未写明最低内存或显卡要求；性能较弱的电脑可把编辑预览设为 100%、70% 或 50%。"
        ]
      },
      "features": {
        "id": "key-features",
        "title": "功能一览",
        "content": [
          "**依据 README 和官网的功能速览：**"
        ],
        "items": [
          "**按描述搜索**使用本地 CLIP 模型，另有相似照片、地图和时间线。",
          "**非破坏性编辑**，蒙版可选取天空、水面、植物、人物、建筑或地面。",
          "**支持 RAW** 常见相机格式，含 20 种富士胶片模拟和 112 种胶卷。",
          "**画布**用于相册页、海报和缩略样张，可导出 PDF。"
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Rollfilm 使用哪些本地模型",
        "columns": [
          "模型",
          "用途"
        ],
        "rows": [
          {
            "模型": "CLIP (OpenCLIP ViT-B-32)",
            "用途": "按描述搜索与相似照片"
          },
          {
            "模型": "CLIP, k-nearest neighbour",
            "用途": "根据你的修图习惯自动调整"
          },
          {
            "模型": "SegFormer",
            "用途": "天空、水面、人物、建筑等 AI 选区"
          }
        ],
        "note": "据 README，这些模型在你的电脑上运行。"
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**开发者称没有账号、云服务、遥测和分析。** 应用联网用于下载搜索模型、自我更新，以及连接你自行配置的 Immich 服务器。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用示例",
        "items": [
          "搜索“red bicycle against a wall”这样的句子。",
          "用**查找相似**从一张照片出发，并用一句话引导结果。",
          "存储卡复制时就在看片台上选片；会话可以稍后继续。",
          "把照片排到画布页面上，导出 PDF 交给印刷店。",
          "在编辑器里点 **Auto**，根据你以前修过的相似照片给出设置。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误与解决办法",
        "items": [
          "Mac 阻止首次启动：**仍要打开**按钮只在被拦截一次后才出现。",
          "开启 Immich 同步时删除：删除会同步到服务器，请谨慎选择模式并保留备份。",
          "Mac 上更新装不上：把应用拖进“应用程序”，不要从磁盘映像运行；日志目录的 `updater.log` 会说明原因。",
          "以为能多人共享：只支持单用户，没有网页界面和手机应用。",
          "不做备份：使用内置的 zip 备份，并把原片另存一份。"
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "不适合哪些人",
        "items": [
          "**Intel Mac 用户**：只提供 Apple 芯片版本。",
          "**需要共享照片库的团队或家庭**：没有用户账号和服务器模式。",
          "**要求签名软件和商业支持的人**：安装包未签名。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "同类与替代方案",
        "columns": [
          "应用",
          "平台",
          "许可证",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[digiKam](/zh/power-local-llm/digikam-review)",
            "平台": "Windows, macOS, Linux",
            "许可证": "GPL-2.0-or-later",
            "主要区别": "老牌桌面照片管理工具，带本地人脸识别和自动标签"
          },
          {
            "应用": "[Immich](/zh/power-local-llm/immich-review)",
            "平台": "Docker server, iOS, Android, web",
            "许可证": "AGPL-3.0",
            "主要区别": "自托管服务器，带手机应用、智能搜索和人脸识别"
          }
        ],
        "note": "Immich 不只是 Rollfilm 的替代品，也是它的同步目标。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Rollfilm 能离线使用吗？",
            "a": "据 README，首次启动下载搜索模型后即可离线。"
          },
          {
            "q": "会改动我的原片吗？",
            "a": "项目称从不改动；编辑和标签保存在它自己的数据库里。"
          },
          {
            "q": "必须使用 Immich 吗？",
            "a": "不必。同步是可选的，应用单独使用也可以。"
          },
          {
            "q": "Rollfilm 支持哪些照片格式？",
            "a": "项目称支持 JPEG、PNG 以及 CR2、CR3、NEF、ARW、DNG、RAF、ORF、RW2、PEF、SRW 等 RAW 格式。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "Rollfilm 适合想在一款免费应用里完成描述搜索、选片和 RAW 编辑、并把照片库留在自己硬盘上的摄影者。它在 macOS 上使用最多；Windows 或 Linux 用户请先从照片副本开始。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[Rollfilm 官网](https://rollfilm.org/) — 功能与运营者信息，2026年12月25日核对。",
          "[README](https://github.com/pasqualkreher/Rollfilm#readme) — 平台、安装、Immich 同步与限制。",
          "仓库中的 [MIT 许可证](https://github.com/pasqualkreher/Rollfilm/blob/main/LICENSE)。",
          "[v0.2.6 版本](https://github.com/pasqualkreher/Rollfilm/releases/tag/v0.2.6) — 发布于 2026年11月17日。",
          "[rollfilm.org 的 llms.txt](https://rollfilm.org/llms.txt) — 支持的系统与格式，2027年1月1日核对。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "延伸阅读",
        "items": [
          "[digiKam](/zh/power-local-llm/digikam-review) — 老牌桌面照片管理工具，带本地人脸识别和自动标签",
          "[Immich](/zh/power-local-llm/immich-review) — 自托管服务器，带手机应用、智能搜索和人脸识别",
          "[本地 LLM 软件目录](/zh/directory) — 本地 AI 工具完整目录。"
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
    "title": "Rollfilm Review: 말로 설명해 사진을 찾는 앱",
    "seoTitle": "Rollfilm Review: 말로 설명해 사진을 찾는 앱",
    "intro": "Rollfilm은 개발자 한 명이 만드는 MIT 라이선스 무료 데스크톱 앱으로, macOS, Windows, Linux에서 사진을 가져오고 고르고 검색하고 편집하고 배치합니다. 가장 큰 장점은 설명만으로 사진을 찾을 수 있고 검색 모델이 내 컴퓨터에서 실행된다는 점입니다.",
    "metaDescription": "Rollfilm Review: 기억나는 장면을 입력하면 로컬 CLIP 모델이 사진을 찾아 줍니다. 무료 사진 관리·RAW 편집 앱의 설치 방법, 하드웨어 요건, 주의점.",
    "twitterDescription": "Rollfilm Review: 장면을 설명하면 내 컴퓨터에서 사진을 찾고, 같은 무료 앱에서 RAW 파일을 고르고 편집합니다.",
    "audience": "계정이나 구독 없이 로컬 사진 보관함을 고르고 검색하고 편집하려는 사진가.",
    "readTime": "6분 읽기",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Rollfilm 리뷰",
    "targetKeywords": [
      "Rollfilm 리뷰",
      "Rollfilm 앱",
      "로컬 사진 관리",
      "설명으로 사진 검색 오프라인",
      "무료 RAW 편집기",
      "Immich 동기화"
    ],
    "current_models_mentioned": [
      "CLIP",
      "SegFormer"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "x86-64 PC"
    ],
    "leadAnswerBlock": "**Rollfilm은 \"dog in the snow\"처럼 기억나는 내용을 입력하면 사진을 찾아 주며, 태그를 달거나 보관함을 업로드할 필요가 없습니다([README](https://github.com/pasqualkreher/Rollfilm#readme)).** 메모리 카드에서 바로 고르고 RAW 파일도 편집합니다. 이 리뷰는 2026년 11월 17일 나온 0.2.6 버전을 다룹니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "Rollfilm은 클라우드 없이 설명으로 사진을 검색할 수 있나요?",
        "answer": "네. 첫 실행 때 내려받는 CLIP 모델이 보관함을 로컬에서 검색하므로 \"sunset at the beach\" 같은 문장으로 사진을 찾습니다. 프로젝트는 계정과 클라우드가 없다고 밝힙니다.",
        "bullets": [
          "Apple 실리콘의 macOS 12 이상, Windows 10 이상 또는 Linux가 필요합니다.",
          "설치 파일에 코드 서명이 없어 첫 실행 때 macOS와 Windows가 경고합니다.",
          "Immich 동기화는 선택 사항이며 삭제도 서버에 반영합니다."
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
        "label": "Rollfilm 설치 전 확인",
        "anchor": "before-you-install"
      },
      {
        "label": "Rollfilm란?",
        "anchor": "what-is"
      },
      {
        "label": "다운로드",
        "anchor": "get-it"
      },
      {
        "label": "Rollfilm 설치 방법",
        "anchor": "setup"
      },
      {
        "label": "하드웨어 요건",
        "anchor": "hardware"
      },
      {
        "label": "주요 기능",
        "anchor": "key-features"
      },
      {
        "label": "Rollfilm이 쓰는 로컬 모델",
        "anchor": "local-models"
      },
      {
        "label": "데이터 흐름과 개인정보",
        "anchor": "privacy"
      },
      {
        "label": "사용 예",
        "anchor": "usage-examples"
      },
      {
        "label": "흔한 실수와 해결",
        "anchor": "common-mistakes"
      },
      {
        "label": "맞지 않는 경우",
        "anchor": "who-should-not-use"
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
        "title": "핵심 내용",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Rollfilm은 \"dog in the snow\"처럼 기억나는 내용을 입력하면 사진을 찾아 주며, 태그를 달거나 보관함을 업로드할 필요가 없습니다."
          },
          {
            "type": "plain-terms",
            "text": "메모리 카드나 폴더를 지정해 좋은 사진을 고르고, 말로 설명해 다시 찾고, 원본을 바꾸지 않고 편집합니다."
          }
        ],
        "items": [
          "장점: 설명으로 사진을 검색하며 CLIP 모델이 내 컴퓨터에서 실행됩니다.",
          "최신 릴리스는 2026년 11월 17일의 v0.2.6이므로 방치 경고는 해당되지 않습니다.",
          "편집에는 마스크, 렌즈 보정, 노이즈 감소, 132가지 필름 룩이 있습니다.",
          "선택형 동기화로 내 Immich 서버에 보관함을 복제합니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum은 Rollfilm을 직접 테스트하지 않았습니다. 이 리뷰는 개발자의 웹사이트, 저장소, 릴리스를 바탕으로 합니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Rollfilm 설치 전 확인",
        "content": "**실제 보관함을 옮기기 전에 플랫폼 주의사항과 Immich 규칙을 읽으세요.**",
        "items": [
          "플랫폼 참고: [README](https://github.com/pasqualkreher/Rollfilm#readme)에 따르면 인터페이스는 주로 macOS에서 쓰이므로 Windows나 Linux에서는 사진 사본으로 먼저 써 보세요.",
          "알려진 한계: 1인용이며 웹 화면과 휴대폰 앱이 없고, Mac은 Apple 실리콘이 필요합니다.",
          "주의: Immich 동기화는 삭제를 전달하므로 모드를 신중히 고르고 백업해 두세요.",
          "대안: 오래 쓰인 데스크톱 관리 도구 [digiKam](/ko/power-local-llm/digikam-review), 휴대폰 앱이 있는 서버 [Immich](/ko/power-local-llm/immich-review)."
        ]
      },
      "overview": {
        "id": "what-is",
        "title": "Rollfilm란?",
        "content": [
          "**Rollfilm은 개발자 Pasqual Kreher의 1인 프로젝트로 메모리 카드부터 완성 사진까지를 다룹니다.** 가져온 사진은 라이트 테이블에서 검토하고, 프로젝트에 따르면 원본은 수정하지 않으며, 편집·평점·태그는 파일 옆 데이터베이스에 저장합니다.",
          "[저장소](https://github.com/pasqualkreher/Rollfilm)에 따르면 Lightroom, Bridge, darktable, digiKam이 기록한 평점, 키워드, 설명을 가져올 때 읽고 선택형 XMP로 다시 내보냅니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "다운로드",
        "content": [
          "**GitHub 릴리스에서 내 시스템용 설치 파일을 받습니다.**"
        ],
        "columns": [
          "항목",
          "받는 방법"
        ],
        "rows": [
          {
            "항목": "macOS",
            "받는 방법": "[Apple 실리콘용 .dmg](https://github.com/pasqualkreher/Rollfilm/releases/latest)"
          },
          {
            "항목": "Windows",
            "받는 방법": "Setup .exe; SmartScreen에서 추가 정보 선택"
          },
          {
            "항목": "Linux",
            "받는 방법": "AppImage에 실행 권한을 주고 실행"
          },
          {
            "항목": "웹사이트",
            "받는 방법": "[rollfilm.org](https://rollfilm.org/)"
          },
          {
            "항목": "개인정보 처리방침",
            "받는 방법": "[rollfilm.org/datenschutz](https://rollfilm.org/datenschutz.html) (독일어)"
          },
          {
            "항목": "소스와 릴리스",
            "받는 방법": "[GitHub](https://github.com/pasqualkreher/Rollfilm/releases)"
          }
        ],
        "note": "앱은 무료이며 후원은 선택입니다. Mac에서는 시스템 설정의 개인정보 보호 및 보안에서 허용하거나 README의 명령으로 격리 속성을 제거합니다. 두 방법 모두 공식 릴리스 페이지에서 받은 파일에만 사용하세요. 2027년 1월 1일 기준 웹사이트는 여전히 0.2.4, GitHub는 0.2.6이었습니다."
      },
      "setup": {
        "id": "setup",
        "title": "Rollfilm 설치 방법",
        "numberedItems": [
          "[최신 릴리스](https://github.com/pasqualkreher/Rollfilm/releases/latest)에서 운영체제에 맞는 설치 파일을 받습니다. dmg(Apple 실리콘), Setup exe(Windows), AppImage(Linux)이며 확인용 .sha256 파일이 함께 있습니다.",
          "Mac: Rollfilm을 응용 프로그램 폴더로 끌어다 놓습니다. 차단되면 한 번 연 뒤 시스템 설정의 개인정보 보호 및 보안에서 **그래도 열기**를 누릅니다.",
          "Windows: 설치 파일을 실행하고 SmartScreen 경고에서 **추가 정보**, **실행**을 고릅니다. Linux는 AppImage에 `chmod +x` 후 실행합니다.",
          "인터넷에 연결한 채 실행하면 CLIP 검색 모델을 한 번 내려받고 이후에는 오프라인으로 검색합니다.",
          "메모리 카드를 꽂거나 폴더를 지정한 뒤 사진을 복사할지 그대로 둘지 고릅니다.",
          "선택: 설정의 Immich에서 서버 URL과 API 키를 입력하고 동기화 모드를 고릅니다."
        ]
      },
      "hardware": {
        "id": "hardware",
        "title": "하드웨어 요건",
        "items": [
          "Mac: Apple 실리콘과 macOS 12 이상. Intel 버전은 없습니다.",
          "PC: Windows 10 이상 또는 AppImage를 쓰는 Linux.",
          "0.2.6 다운로드 크기: Windows 약 390MB, Mac 약 456MB, Linux 약 621MB.",
          "README에는 최소 RAM이나 그래픽 카드 요건이 없으며, 느린 컴퓨터에서는 편집 미리보기를 100, 70, 50%로 설정할 수 있습니다."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "주요 기능",
        "content": [
          "**README와 사이트 기준 요약:**"
        ],
        "items": [
          "**설명 검색**은 로컬 CLIP 모델로 하며 비슷한 사진, 지도, 타임라인도 있습니다.",
          "**비파괴 편집기**는 하늘, 물, 초목, 사람, 건물, 지면을 고르는 마스크를 제공합니다.",
          "**RAW 지원**: 일반적인 카메라 형식, 후지필름 시뮬레이션 20종과 필름 112종.",
          "**캔버스**로 포토북 페이지, 포스터, 밀착 인화를 만들고 PDF로 내보냅니다."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Rollfilm이 쓰는 로컬 모델",
        "columns": [
          "모델",
          "하는 일"
        ],
        "rows": [
          {
            "모델": "CLIP (OpenCLIP ViT-B-32)",
            "하는 일": "설명 검색과 비슷한 사진 찾기"
          },
          {
            "모델": "CLIP, k-nearest neighbour",
            "하는 일": "내 편집에서 배우는 자동 보정"
          },
          {
            "모델": "SegFormer",
            "하는 일": "하늘, 물, 사람, 건물 등의 AI 선택"
          }
        ],
        "note": "README에 따르면 모두 내 컴퓨터에서 실행됩니다."
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**개발자는 계정, 클라우드 서비스, 원격 측정, 분석이 없다고 밝힙니다.** 앱은 검색 모델 다운로드, 자체 업데이트, 설정한 경우 내 Immich 서버 접속에 네트워크를 씁니다."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "사용 예",
        "items": [
          "\"red bicycle against a wall\" 같은 문장으로 검색합니다.",
          "**비슷한 사진 찾기**로 한 장에서 시작해 문장으로 방향을 정합니다.",
          "카드가 복사되는 동안 라이트 테이블에서 고릅니다. 세션은 나중에 이어 할 수 있습니다.",
          "캔버스 페이지에 사진을 배치하고 인쇄용 PDF를 내보냅니다.",
          "편집기의 **Auto**로 예전에 편집한 비슷한 사진을 바탕으로 설정을 받습니다."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "흔한 실수와 해결",
        "items": [
          "Mac이 첫 실행을 막음: **그래도 열기** 버튼은 한 번 차단된 뒤에만 나타납니다.",
          "Immich 동기화 중 삭제: 삭제가 서버에도 반영되므로 모드를 신중히 고르고 백업하세요.",
          "Mac에서 업데이트가 설치되지 않음: 디스크 이미지에서 실행하지 말고 응용 프로그램 폴더로 옮기세요. 로그 폴더의 `updater.log`에 이유가 남습니다.",
          "공유 보관함 기대: 1인용이며 웹 화면과 휴대폰 앱이 없습니다.",
          "백업 생략: 내장 zip 백업을 사용하고 원본은 다른 곳에도 보관하세요."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "맞지 않는 경우",
        "items": [
          "**Intel Mac 사용자**: Apple 실리콘 버전만 있습니다.",
          "**보관함을 함께 쓰는 팀이나 가족**: 사용자 계정과 서버 모드가 없습니다.",
          "**서명된 상용 지원 소프트웨어가 필요한 사람**: 설치 파일은 서명되지 않았습니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "경쟁 제품과 대안",
        "columns": [
          "앱",
          "플랫폼",
          "라이선스",
          "핵심 차이"
        ],
        "rows": [
          {
            "앱": "[digiKam](/ko/power-local-llm/digikam-review)",
            "플랫폼": "Windows, macOS, Linux",
            "라이선스": "GPL-2.0-or-later",
            "핵심 차이": "로컬 얼굴 인식과 자동 태그를 갖춘 오래 쓰인 데스크톱 관리 도구"
          },
          {
            "앱": "[Immich](/ko/power-local-llm/immich-review)",
            "플랫폼": "Docker server, iOS, Android, web",
            "라이선스": "AGPL-3.0",
            "핵심 차이": "휴대폰 앱, 스마트 검색, 얼굴 인식을 갖춘 자체 호스팅 서버"
          }
        ],
        "note": "Immich는 Rollfilm의 대안일 뿐 아니라 동기화 대상이기도 합니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Rollfilm은 오프라인으로 되나요?",
            "a": "README에 따르면 첫 실행 때 검색 모델을 받은 뒤에는 됩니다."
          },
          {
            "q": "원본 사진을 바꾸나요?",
            "a": "프로젝트는 바꾸지 않는다고 밝힙니다. 편집과 태그는 자체 데이터베이스에 저장됩니다."
          },
          {
            "q": "Immich를 꼭 써야 하나요?",
            "a": "아니요. 동기화는 선택이며 앱 단독으로도 작동합니다."
          },
          {
            "q": "Rollfilm은 어떤 사진 형식을 지원하나요?",
            "a": "프로젝트에 따르면 JPEG, PNG와 CR2, CR3, NEF, ARW, DNG, RAF, ORF, RW2, PEF, SRW 등의 RAW 파일입니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "Rollfilm은 설명 검색, 고르기, RAW 편집을 무료 앱 하나로 하면서 보관함을 자기 디스크에 두려는 사진가에게 맞습니다. macOS에서 가장 많이 쓰이므로 Windows나 Linux에서는 사본으로 시작하세요."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[Rollfilm 웹사이트](https://rollfilm.org/) — 기능과 운영자 정보, 2026년 12월 25일 확인.",
          "[README](https://github.com/pasqualkreher/Rollfilm#readme) — 플랫폼, 설치, Immich 동기화, 한계.",
          "저장소의 [MIT 라이선스](https://github.com/pasqualkreher/Rollfilm/blob/main/LICENSE).",
          "[v0.2.6 릴리스](https://github.com/pasqualkreher/Rollfilm/releases/tag/v0.2.6) — 2026년 11월 17일.",
          "[rollfilm.org의 llms.txt](https://rollfilm.org/llms.txt) — 지원 시스템과 형식, 2027년 1월 1일 확인."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[digiKam](/ko/power-local-llm/digikam-review) — 로컬 얼굴 인식과 자동 태그를 갖춘 오래 쓰인 데스크톱 관리 도구",
          "[Immich](/ko/power-local-llm/immich-review) — 휴대폰 앱, 스마트 검색, 얼굴 인식을 갖춘 자체 호스팅 서버",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록."
        ]
      }
    }
  }
}
