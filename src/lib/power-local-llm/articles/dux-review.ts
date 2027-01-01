// dux Review: DuckDB desktop app with a local AI model that answers questions about your data files
// Slug: dux-review
// Facts read 2026-12-22 from github.com/duckdb/dux (README incl. Privacy and security, LICENSE, GitHub API, releases v0.4.1 and v0.4.0, commits) and duckdb.org/foundation. dux has no separate website; the README is the product page. Not hands-on tested, no network capture.
// Stale-project warning is OFF (newest commit and release v0.4.1 on 2026-12-16, 6 days before the run). HQ flag NL: duckdb.org footer "DuckDB Foundation, Amsterdam NL"; LICENSE names Stichting DuckDB Foundation. The project calls itself a preview.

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
    "heroImage": "/images/dux-review-hero-en.webp",
    "title": "dux DuckDB Review: Ask Your Files, See Every SQL Query",
    "seoTitle": "dux DuckDB Review: Ask Your Files, See Every SQL Query",
    "intro": "dux is a free, MIT-licensed desktop app from the DuckDB Foundation for looking at and analysing your own data files. You ask questions in plain language and a model on your own computer answers with DuckDB queries; you can also write SQL or use the DuckDB command line in the same window. According to the project, nothing leaves your computer and the app has no telemetry. This review covers the model, privacy and limits.",
    "metaDescription": "dux review: free MIT app from the DuckDB Foundation. Ask CSV, Parquet or Excel files questions with a local model and see every SQL query it ran.",
    "twitterDescription": "dux review: ask your data files questions on your own computer and check the SQL behind every answer. Setup, models and memory needs.",
    "audience": "Analysts, developers and data-curious users on a Mac or Windows PC who want to question CSV, Parquet, JSON or Excel files with a local model and need to know the hardware, privacy and licence facts.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "dux review",
    "targetKeywords": [
      "dux review",
      "dux duckdb app",
      "duckdb local ai",
      "chat with csv locally",
      "duckdb desktop app ask mode"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**dux is a free DuckDB Foundation desktop app that answers plain-language questions about CSV, Parquet or Excel files with a local model, and lists the SQL queries behind every answer so you can check them.** According to the project, your data stays on your computer; the model is a separate download from about 2.7 GB and Ask needs 16 GB of memory.",
    "quickAnswerTop": {
      "en": {
        "question": "Does dux run its AI model locally?",
        "answer": "Yes, according to the project. The model is a file on your disk that runs in a helper process listening only on the loopback address, and the README says there is no cloud inference. On a Mac with Apple silicon and 16 GB it offers Qwen3.5 9B (about 5.7 GB); the Windows version offers the smaller Qwen3.5 4B.",
        "bullets": [
          "Free and open source under the MIT licence; no account.",
          "The model file is not part of the download; below 16 GB of memory no model is offered, but the SQL editor and terminal still work.",
          "Latest release read: 0.4.1, published on 16 December 2026."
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
        "label": "Get dux",
        "anchor": "get-it"
      },
      {
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "How to Set Up dux",
        "anchor": "setup"
      },
      {
        "label": "What It Does",
        "anchor": "what-is-dux"
      },
      {
        "label": "Editions and AI",
        "anchor": "ask-mode-and-model"
      },
      {
        "label": "Hardware Requirements",
        "anchor": "hardware-requirements"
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
            "text": "dux is a free DuckDB desktop app for Mac and Windows that answers plain-language questions about your data files with a language model running on your own computer."
          },
          {
            "type": "plain-terms",
            "text": "You drop in a CSV, Parquet, JSON or Excel file and type a question. A downloaded model writes DuckDB queries, the app runs them and shows the answer with the result tables; you can also write SQL yourself."
          }
        ],
        "items": [
          "Free, MIT-licensed desktop app from the DuckDB Foundation for macOS 13 or later and Windows 11; the project calls it a preview.",
          "Ask mode uses a local model file that you download once (Qwen3.5 4B, 9B, 27B or 35B-A3B depending on your memory); no model is offered below 16 GB of memory.",
          "According to the project there is no telemetry, no account and no cloud inference; the app checks for updates about once a day and you can switch that off.",
          "The model only reads: statements that change data are shown as proposals and run only when you press Run This."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Based on the repository and the foundation website; not hands-on tested."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get dux",
        "content": [
          "**Download dux from the GitHub releases page.** The README offers a disk image for Mac (macOS 13 or later, Apple silicon or Intel) and installers for Windows 11 on x64 and ARM64; the Windows app is newer and lacks some Mac features."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Website",
            "Link": "[github.com/duckdb/dux](https://github.com/duckdb/dux)"
          },
          {
            "Item": "Desktop download",
            "Link": "[Desktop download](https://github.com/duckdb/dux/releases/latest)"
          },
          {
            "Item": "Licence",
            "Link": "[Licence](https://github.com/duckdb/dux/blob/main/LICENSE)"
          },
          {
            "Item": "Documentation",
            "Link": "[Documentation](https://github.com/duckdb/dux#privacy-and-security)"
          },
          {
            "Item": "Source code",
            "Link": "[Source code](https://github.com/duckdb/dux)"
          },
          {
            "Item": "Releases",
            "Link": "[Releases](https://github.com/duckdb/dux/releases)"
          }
        ],
        "note": "The README says the app is free, MIT licensed and signed with the Developer ID of the Stichting DuckDB Foundation. No paid plan is mentioned."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "dux"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "dux": "0.4.1"
          },
          {
            "Attribute": "Released",
            "dux": "16 December 2026"
          },
          {
            "Attribute": "Last updated",
            "dux": "Last commit 16 December 2026"
          },
          {
            "Attribute": "Licence",
            "dux": "MIT"
          },
          {
            "Attribute": "Platform",
            "dux": "macOS 13 or later (Apple silicon, Intel); Windows 11 (x64, ARM64)"
          },
          {
            "Attribute": "Price",
            "dux": "Free"
          },
          {
            "Attribute": "Maker",
            "dux": "Stichting DuckDB Foundation (DuckDB)"
          }
        ]
      },
      "setup": {
        "id": "setup",
        "title": "How to Set Up dux",
        "content": [
          "**The steps follow the README.**"
        ],
        "numberedItems": [
          "Download `dux.dmg` for Mac, or the x64 or ARM64 installer for Windows 11, from the releases page.",
          "On a Mac, drag dux to Applications; on Windows, run the installer, which needs no administrator.",
          "Open dux and press Get a Model… to download the model offered for your computer, or import a GGUF file.",
          "Drop files or a folder on the start page, or try the bundled Palmer penguins sample.",
          "Type a question in Ask mode and open the listed steps to read the SQL."
        ]
      },
      "whatIs": {
        "id": "what-is-dux",
        "title": "What dux Does",
        "content": [
          "**dux is an app for looking at and analysing data files with DuckDB, in three modes of one window: Ask, SQL and Terminal.** Ask takes plain-language questions, SQL is an editor with live preview and column statistics, and Terminal is the DuckDB command line client.",
          "According to the README it understands CSV, Parquet, JSON and Excel files, archives and DuckDB databases, can draw charts on request and answers questions about DuckDB itself from a copy of the documentation inside the app."
        ]
      },
      "details": {
        "id": "ask-mode-and-model",
        "title": "Ask Mode and the Local Model",
        "content": [
          "**Ask mode needs a model file that is not part of the download; the app offers one that fits your computer.** The README says the model runs in a helper process, writes DuckDB queries that run in a read-only transaction with limits on rows and time, and that you can import your own GGUF file."
        ],
        "columns": [
          "Item",
          "What the project says"
        ],
        "rows": [
          {
            "Item": "Mac (Apple silicon)",
            "What the project says": "Qwen3.5 9B, about 5.7 GB, from 16 GB memory"
          },
          {
            "Item": "Mac 32 GB or more",
            "What the project says": "Qwen3.5 27B; 48 GB or more: 35B-A3B"
          },
          {
            "Item": "Windows",
            "What the project says": "Qwen3.5 4B, about 2.7 GB, runs on the CPU"
          },
          {
            "Item": "Under 16 GB memory",
            "What the project says": "No model offered; SQL and Terminal work"
          },
          {
            "Item": "Own model",
            "What the project says": "A GGUF file you already have can be imported"
          }
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Hardware Requirements",
        "content": [
          "**Ask needs 16 GB of memory or more; the SQL editor and terminal work with less.**"
        ],
        "items": [
          "**System:** macOS 13 or later on Apple silicon or Intel, or Windows 11 on x64 (AVX2) or ARM64.",
          "**Memory for the model:** per the README, Qwen3.5 9B needs about 7.5 GB and the larger models 20.5 and 24 GB.",
          "**Disk:** model downloads range from 2.7 GB (4B) to 22 GB (35B-A3B)."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Usage Examples",
        "items": [
          "**Question a file.** Drop a CSV and ask which species is the heaviest.",
          "**Ask for a chart.** For example: plot body mass against flipper length.",
          "**Learn DuckDB.** Ask how to read a CSV file that uses semicolons; the answer comes from documentation inside the app."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "items": [
          "**Trusting an answer without its SQL.** The README says the small local model makes mistakes; read the listed queries.",
          "**Model does not fit.** Close other apps or choose a smaller model under Models….",
          "**Expecting a change to your files.** The model only reads; changes run only when you press Run This.",
          "**Assuming nothing goes online.** Remote files and extensions are fetched when a query needs them; set the preview to Ask first or Off."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Limits",
        "content": [
          "**According to the project, everything the app does with your data happens on your computer, with no telemetry, analytics, crash reporter or account.** The README then lists what does use the network."
        ],
        "items": [
          "The model download comes from Hugging Face when you press Download; the request carries the app name and version, and the file is checked against a SHA-256.",
          "Update checks go to GitHub about once a day and can be switched off in Settings; updates install only with your agreement and only if signed.",
          "DuckDB extensions and remote files (https, s3) are fetched only when a query needs them; the request names DuckDB, its version and the kind of computer, and the remote preview can be set to Ask first or Off."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "dux vs. Alternatives",
        "content": [
          "These data tools are also in the directory."
        ],
        "columns": [
          "Tool",
          "Pick it when",
          "Price"
        ],
        "rows": [
          {
            "Tool": "dux",
            "Pick it when": "You want a free MIT desktop app that asks a local model about your files with DuckDB",
            "Price": "Free; MIT"
          },
          {
            "Tool": "[Chat2DB](/power-local-llm/chat2db-review)",
            "Pick it when": "You want an AI SQL client for many databases",
            "Price": "Freemium; source-available"
          },
          {
            "Tool": "[Grist](/power-local-llm/grist-review)",
            "Pick it when": "You want a self-hosted spreadsheet-database with an AI assistant",
            "Price": "Freemium; Apache-2.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is dux free?",
            "a": "Yes, according to the README: it is MIT licensed and there is no account. Model files are separate downloads, and the model licences are not covered by the app licence."
          },
          {
            "q": "What computer do I need for Ask mode?",
            "a": "According to the README, 16 GB of memory or more: below that no model is offered. On Apple silicon the offered models run on the graphics processor; on Windows they run on the processor, so the smallest model is offered and, per the README, gets queries wrong more often."
          },
          {
            "q": "Does dux change my files?",
            "a": "The README says the model only reads, in a read-only transaction with row and time limits, and that statements that change data are proposals that run only when you press Run This. The README says nothing is written into your files for the conversation views."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "dux suits people on a recent Mac or a Windows 11 PC who want to question their own CSV, Parquet or Excel files with a local model, free and without an account, and who also use SQL.",
          "The reservations: the project calls it a preview, the Windows version is newer and lacks some Mac features, Ask needs 16 GB of memory plus a multi-gigabyte model download, the small Windows model gets queries wrong more often per the README."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[GitHub repository and README](https://github.com/duckdb/dux) — install, modes, privacy and security, models.",
          "[MIT licence](https://github.com/duckdb/dux/blob/main/LICENSE) — MIT licence, copyright Stichting DuckDB Foundation.",
          "[Releases](https://github.com/duckdb/dux/releases) — version history and installers.",
          "[DuckDB Foundation](https://duckdb.org/foundation/) — foundation behind DuckDB, Amsterdam."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Chat2DB review](/power-local-llm/chat2db-review) — an AI SQL client.",
          "[Local AI App Directory](/directory) — more local AI tools."
        ]
      }
    },
    "nugget": {
      "angle": "every SQL query shown with the answer",
      "fact": "Every Ask answer lists the DuckDB queries it ran, per the README.",
      "sourceUrl": "https://github.com/duckdb/dux",
      "readDate": "2027-01-01"
    },
    "originalSource": "https://github.com/duckdb/dux"
  },
  "de": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/dux-review-hero-de.webp",
    "title": "dux DuckDB Review: Dateien befragen, SQL immer sehen",
    "seoTitle": "dux DuckDB Review: Dateien befragen, SQL immer sehen",
    "intro": "dux ist eine kostenlose, MIT-lizenzierte Desktop-App der DuckDB Foundation zum Ansehen und Analysieren eigener Datendateien. Sie stellen Fragen in normaler Sprache, ein Modell auf Ihrem Rechner antwortet mit DuckDB-Abfragen; im selben Fenster können Sie auch SQL schreiben oder die DuckDB-Kommandozeile nutzen. Laut Projekt verlässt nichts den Rechner, und die App hat keine Telemetrie. Die Rezension behandelt Modell, Datenschutz und Grenzen.",
    "metaDescription": "dux Review: freie MIT-App der DuckDB Foundation. Fragen an CSV, Parquet oder Excel per lokalem Modell, mit allen SQL-Abfragen zur Kontrolle.",
    "twitterDescription": "dux Review: Datendateien am eigenen Rechner befragen und das SQL hinter jeder Antwort prüfen. Einrichtung, Modelle und Arbeitsspeicher.",
    "audience": "Analysten, Entwickler und Daten-Interessierte auf Mac oder Windows-PC, die CSV-, Parquet-, JSON- oder Excel-Dateien mit einem lokalen Modell befragen wollen und Hardware-, Datenschutz- und Lizenzfakten brauchen.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "dux review",
    "targetKeywords": [
      "dux test",
      "dux duckdb app",
      "duckdb lokale ki",
      "mit csv chatten lokal",
      "duckdb desktop app ask-modus"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**dux ist eine kostenlose Desktop-App der DuckDB Foundation, die Fragen in normaler Sprache zu CSV-, Parquet- oder Excel-Dateien mit einem lokalen Modell beantwortet und zu jeder Antwort die SQL-Abfragen auflistet.** Laut Projekt bleiben die Daten auf Ihrem Rechner; das Modell ist ein separater Download ab etwa 2,7 GB und Ask braucht 16 GB Arbeitsspeicher.",
    "quickAnswerTop": {
      "de": {
        "question": "Läuft das KI-Modell von dux lokal?",
        "answer": "Ja, laut Projekt. Das Modell ist eine Datei auf Ihrer Festplatte, die in einem Hilfsprozess läuft, der nur auf der Loopback-Adresse lauscht; laut README gibt es keine Cloud-Inferenz. Auf einem Mac mit Apple Silicon und 16 GB bietet die App Qwen3.5 9B (etwa 5,7 GB) an, die Windows-Version das kleinere Qwen3.5 4B.",
        "bullets": [
          "Kostenlos und Open Source unter der MIT-Lizenz; kein Konto.",
          "Die Modelldatei gehört nicht zum Download; unter 16 GB Arbeitsspeicher wird kein Modell angeboten, SQL-Editor und Terminal funktionieren trotzdem.",
          "Zuletzt gelesenes Release: 0.4.1 vom 16. Dezember 2026."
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
        "label": "dux holen",
        "anchor": "get-it"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "dux einrichten",
        "anchor": "setup"
      },
      {
        "label": "Was die App kann",
        "anchor": "what-is-dux"
      },
      {
        "label": "Editionen und KI",
        "anchor": "ask-mode-and-model"
      },
      {
        "label": "Hardware-Anforderungen",
        "anchor": "hardware-requirements"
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
            "text": "dux ist eine kostenlose DuckDB-Desktop-App für Mac und Windows, die Fragen zu Ihren Datendateien in normaler Sprache mit einem Sprachmodell auf Ihrem eigenen Rechner beantwortet."
          },
          {
            "type": "plain-terms",
            "text": "Sie ziehen eine CSV-, Parquet-, JSON- oder Excel-Datei in die App und tippen eine Frage. Ein heruntergeladenes Modell schreibt DuckDB-Abfragen, die App führt sie aus und zeigt die Antwort mit den Ergebnistabellen; SQL können Sie auch selbst schreiben."
          }
        ],
        "items": [
          "Kostenlose, MIT-lizenzierte Desktop-App der DuckDB Foundation für macOS 13 oder neuer und Windows 11; das Projekt nennt sie eine Vorschau.",
          "Der Ask-Modus nutzt eine lokale Modelldatei, die Sie einmal laden (Qwen3.5 4B, 9B, 27B oder 35B-A3B je nach Speicher); unter 16 GB Arbeitsspeicher wird kein Modell angeboten.",
          "Laut Projekt gibt es keine Telemetrie, kein Konto und keine Cloud-Inferenz; die App prüft etwa einmal täglich auf Updates, was sich abschalten lässt.",
          "Das Modell liest nur: Anweisungen, die Daten ändern, werden als Vorschlag gezeigt und erst mit „Run This“ ausgeführt."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Grundlage sind Repository und Website der Stiftung; nicht praktisch getestet."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "dux bekommen",
        "content": [
          "**Laden Sie dux von der GitHub-Releases-Seite.** Die README bietet ein Disk-Image für den Mac (macOS 13 oder neuer, Apple Silicon oder Intel) und Installer für Windows 11 (x64 und ARM64); die Windows-App ist neuer und hat nicht alle Mac-Funktionen."
        ],
        "columns": [
          "Angebot",
          "Link"
        ],
        "rows": [
          {
            "Angebot": "Website",
            "Link": "[github.com/duckdb/dux](https://github.com/duckdb/dux)"
          },
          {
            "Angebot": "Desktop-Download",
            "Link": "[Desktop-Download](https://github.com/duckdb/dux/releases/latest)"
          },
          {
            "Angebot": "Lizenz",
            "Link": "[Lizenz](https://github.com/duckdb/dux/blob/main/LICENSE)"
          },
          {
            "Angebot": "Dokumentation",
            "Link": "[Dokumentation](https://github.com/duckdb/dux#privacy-and-security)"
          },
          {
            "Angebot": "Quellcode",
            "Link": "[Quellcode](https://github.com/duckdb/dux)"
          },
          {
            "Angebot": "Releases",
            "Link": "[Releases](https://github.com/duckdb/dux/releases)"
          }
        ],
        "note": "Laut README ist die App kostenlos, MIT-lizenziert und mit der Developer ID der Stichting DuckDB Foundation signiert. Ein kostenpflichtiger Tarif wird nicht erwähnt."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "dux"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "dux": "0.4.1"
          },
          {
            "Merkmal": "Veröffentlicht",
            "dux": "16. Dezember 2026"
          },
          {
            "Merkmal": "Zuletzt aktualisiert",
            "dux": "Letzter Commit 16. Dezember 2026"
          },
          {
            "Merkmal": "Lizenz",
            "dux": "MIT"
          },
          {
            "Merkmal": "Plattform",
            "dux": "macOS 13 oder neuer (Apple Silicon, Intel); Windows 11 (x64, ARM64)"
          },
          {
            "Merkmal": "Preis",
            "dux": "Kostenlos"
          },
          {
            "Merkmal": "Entwickler",
            "dux": "Stichting DuckDB Foundation (DuckDB)"
          }
        ]
      },
      "setup": {
        "id": "setup",
        "title": "dux einrichten",
        "content": [
          "**Die Schritte folgen der README.**"
        ],
        "numberedItems": [
          "`dux.dmg` für den Mac oder den x64- bzw. ARM64-Installer für Windows 11 von der Release-Seite laden.",
          "Am Mac dux in den Programme-Ordner ziehen; unter Windows den Installer starten, er braucht keine Administratorrechte.",
          "dux öffnen und über Get a Model… das angebotene Modell laden oder eine GGUF-Datei importieren.",
          "Dateien oder Ordner auf die Startseite ziehen oder das Beispiel Palmer Penguins nutzen.",
          "Im Modus Ask eine Frage stellen und die aufgelisteten Schritte mit dem SQL ansehen."
        ]
      },
      "whatIs": {
        "id": "what-is-dux",
        "title": "Was dux kann",
        "content": [
          "**dux ist eine App zum Ansehen und Analysieren von Datendateien mit DuckDB, in drei Modi eines Fensters: Ask, SQL und Terminal.** Ask nimmt Fragen in normaler Sprache entgegen, SQL ist ein Editor mit Live-Vorschau und Spaltenstatistik, Terminal ist der DuckDB-Kommandozeilenclient.",
          "Laut README versteht die App CSV-, Parquet-, JSON- und Excel-Dateien, Archive und DuckDB-Datenbanken, zeichnet auf Wunsch Diagramme und beantwortet Fragen zu DuckDB selbst aus einer in die App eingebauten Kopie der Dokumentation."
        ]
      },
      "details": {
        "id": "ask-mode-and-model",
        "title": "Ask-Modus und lokales Modell",
        "content": [
          "**Der Ask-Modus braucht eine Modelldatei, die nicht zum Download gehört; die App bietet eine passend zu Ihrem Rechner an.** Laut README läuft das Modell in einem Hilfsprozess, schreibt DuckDB-Abfragen, die in einer schreibgeschützten Transaktion mit Zeilen- und Zeitlimit laufen, und eine eigene GGUF-Datei lässt sich importieren."
        ],
        "columns": [
          "Punkt",
          "Laut Projekt"
        ],
        "rows": [
          {
            "Punkt": "Mac (Apple Silicon)",
            "Laut Projekt": "Qwen3.5 9B, etwa 5,7 GB, ab 16 GB Speicher"
          },
          {
            "Punkt": "Mac ab 32 GB",
            "Laut Projekt": "Qwen3.5 27B; ab 48 GB: 35B-A3B"
          },
          {
            "Punkt": "Windows",
            "Laut Projekt": "Qwen3.5 4B, etwa 2,7 GB, läuft auf der CPU"
          },
          {
            "Punkt": "Unter 16 GB Speicher",
            "Laut Projekt": "Kein Modell angeboten; SQL und Terminal laufen"
          },
          {
            "Punkt": "Eigenes Modell",
            "Laut Projekt": "Vorhandene GGUF-Datei lässt sich importieren"
          }
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Hardware-Anforderungen",
        "content": [
          "**Ask braucht mindestens 16 GB Arbeitsspeicher; SQL-Editor und Terminal laufen auch mit weniger.**"
        ],
        "items": [
          "**System:** macOS 13 oder neuer (Apple Silicon oder Intel) oder Windows 11 auf x64 (AVX2) bzw. ARM64.",
          "**Speicher für das Modell:** Laut README braucht Qwen3.5 9B etwa 7,5 GB, die größeren Modelle 20,5 und 24 GB.",
          "**Festplatte:** Modell-Downloads von 2,7 GB (4B) bis 22 GB (35B-A3B)."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Anwendungsbeispiele",
        "items": [
          "**Eine Datei befragen.** CSV ablegen und nach der schwersten Art fragen.",
          "**Diagramm anfordern.** Zum Beispiel Körpermasse gegen Flossenlänge darstellen.",
          "**DuckDB lernen.** Fragen, wie man eine CSV mit Semikolons liest; die Antwort kommt aus der Dokumentation in der App."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "items": [
          "**Antwort ohne SQL glauben.** Laut README macht das kleine lokale Modell Fehler; lesen Sie die Abfragen.",
          "**Modell passt nicht.** Andere Apps schließen oder unter Models… ein kleineres Modell wählen.",
          "**Änderungen an Dateien erwarten.** Das Modell liest nur; Änderungen laufen erst nach Run This.",
          "**Annehmen, nichts gehe online.** Entfernte Dateien und Erweiterungen werden bei Bedarf geladen; Vorschau auf Ask first oder Off stellen."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und Grenzen",
        "content": [
          "**Laut Projekt geschieht alles, was die App mit Ihren Daten tut, auf Ihrem Rechner, ohne Telemetrie, Analysen, Absturzberichte oder Konto.** Die README listet dann auf, was das Netz nutzt."
        ],
        "items": [
          "Der Modell-Download kommt von Hugging Face, wenn Sie auf „Download“ klicken; die Anfrage enthält App-Name und Version, die Datei wird gegen eine SHA-256-Prüfsumme geprüft.",
          "Update-Prüfungen gehen etwa einmal täglich an GitHub und lassen sich in den Einstellungen abschalten; Updates werden nur mit Ihrer Zustimmung und nur signiert installiert.",
          "DuckDB-Erweiterungen und Remote-Dateien (https, s3) werden nur geladen, wenn eine Abfrage sie braucht; die Anfrage nennt DuckDB, Version und Rechnertyp, die Remote-Vorschau lässt sich auf „Ask first“ oder „Off“ stellen."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "dux im Vergleich",
        "content": [
          "Diese Datenwerkzeuge stehen ebenfalls im Verzeichnis."
        ],
        "columns": [
          "Tool",
          "Wählen, wenn",
          "Preis"
        ],
        "rows": [
          {
            "Tool": "dux",
            "Wählen, wenn": "Sie wollen eine kostenlose MIT-Desktop-App, die ein lokales Modell zu Ihren Dateien mit DuckDB befragt",
            "Preis": "Kostenlos; MIT"
          },
          {
            "Tool": "[Chat2DB](/de/power-local-llm/chat2db-review)",
            "Wählen, wenn": "Sie wollen einen KI-SQL-Client für viele Datenbanken",
            "Preis": "Freemium; Source-available"
          },
          {
            "Tool": "[Grist](/de/power-local-llm/grist-review)",
            "Wählen, wenn": "Sie wollen eine selbst gehostete Tabellen-Datenbank mit KI-Assistent",
            "Preis": "Freemium; Apache-2.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist dux kostenlos?",
            "a": "Ja, laut README: Es steht unter der MIT-Lizenz, ein Konto gibt es nicht. Modelldateien sind separate Downloads, deren Lizenzen die App-Lizenz nicht abdeckt."
          },
          {
            "q": "Welchen Rechner brauche ich für den Ask-Modus?",
            "a": "Laut README mindestens 16 GB Arbeitsspeicher: darunter wird kein Modell angeboten. Auf Apple Silicon laufen die angebotenen Modelle auf der Grafikeinheit; unter Windows laufen sie auf dem Prozessor, daher wird das kleinste Modell angeboten, das laut README Abfragen häufiger falsch beantwortet."
          },
          {
            "q": "Ändert dux meine Dateien?",
            "a": "Laut README liest das Modell nur, in einer schreibgeschützten Transaktion mit Zeilen- und Zeitlimit; Anweisungen, die Daten ändern, sind Vorschläge und laufen erst mit „Run This“. In Ihre Dateien wird laut README für die Konversationsansichten nichts geschrieben."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "dux eignet sich für Menschen mit aktuellem Mac oder Windows-11-PC, die eigene CSV-, Parquet- oder Excel-Dateien mit lokalem Modell befragen wollen, kostenlos und ohne Konto, und die auch SQL nutzen.",
          "Die Vorbehalte: Das Projekt nennt es eine Vorschau, die Windows-Version ist neuer und hat weniger Funktionen als die Mac-Version, Ask braucht 16 GB Arbeitsspeicher und einen Modell-Download von mehreren Gigabyte, das kleine Windows-Modell antwortet laut README öfter falsch."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[GitHub-Repository und README](https://github.com/duckdb/dux) — Installation, Modi, Datenschutz und Sicherheit, Modelle.",
          "[MIT-Lizenz](https://github.com/duckdb/dux/blob/main/LICENSE) — MIT-Lizenz, Copyright Stichting DuckDB Foundation.",
          "[Releases](https://github.com/duckdb/dux/releases) — Versionsverlauf und Installer.",
          "[DuckDB Foundation](https://duckdb.org/foundation/) — Stiftung hinter DuckDB, Amsterdam."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Chat2DB Review](/de/power-local-llm/chat2db-review) — ein KI-SQL-Client.",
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
    "heroImage": "/images/dux-review-hero-es.webp",
    "title": "dux DuckDB Review: pregunta a tus archivos y mira el SQL",
    "seoTitle": "dux DuckDB Review: pregunta a tus archivos y mira el SQL",
    "intro": "dux es una app de escritorio gratuita con licencia MIT de la DuckDB Foundation para ver y analizar tus propios archivos de datos. Haces preguntas en lenguaje natural y un modelo en tu equipo responde con consultas de DuckDB; en la misma ventana también puedes escribir SQL o usar la línea de comandos de DuckDB. Según el proyecto, nada sale de tu equipo y la app no tiene telemetría. Esta reseña cubre el modelo, la privacidad y los límites.",
    "metaDescription": "dux Review: app MIT gratuita de la DuckDB Foundation. Pregunta a tus CSV o Excel con un modelo local y revisa cada consulta SQL que ejecuta.",
    "twitterDescription": "dux Review: pregunta a tus archivos en tu equipo y comprueba el SQL de cada respuesta. Instalación, modelos y memoria.",
    "audience": "Analistas, desarrolladores y curiosos de los datos con Mac o PC con Windows que quieren consultar archivos CSV, Parquet, JSON o Excel con un modelo local y necesitan datos de hardware, privacidad y licencia.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "dux review",
    "targetKeywords": [
      "reseña dux",
      "dux app duckdb",
      "duckdb ia local",
      "chatear con csv en local",
      "duckdb app de escritorio modo ask"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**dux es una app de escritorio gratuita de la DuckDB Foundation que responde preguntas en lenguaje natural sobre archivos CSV, Parquet o Excel con un modelo local, y muestra las consultas SQL de cada respuesta para que las compruebes.** Según el proyecto, tus datos se quedan en tu equipo; el modelo se descarga aparte (desde unos 2,7 GB) y Ask necesita 16 GB de memoria.",
    "quickAnswerTop": {
      "es": {
        "question": "¿dux ejecuta su modelo de IA en local?",
        "answer": "Sí, según el proyecto. El modelo es un archivo en tu disco que se ejecuta en un proceso auxiliar que solo escucha en la dirección de bucle local, y el README dice que no hay inferencia en la nube. En un Mac con Apple silicon y 16 GB ofrece Qwen3.5 9B (unos 5,7 GB); la versión para Windows ofrece el más pequeño, Qwen3.5 4B.",
        "bullets": [
          "Gratis y de código abierto con licencia MIT; sin cuenta.",
          "El archivo del modelo no forma parte de la descarga; con menos de 16 GB de memoria no se ofrece modelo, pero el editor SQL y el terminal siguen funcionando.",
          "Última versión leída: 0.4.1, publicada el 16 de diciembre de 2026."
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
        "label": "Obtener dux",
        "anchor": "get-it"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Cómo instalar dux",
        "anchor": "setup"
      },
      {
        "label": "Qué hace",
        "anchor": "what-is-dux"
      },
      {
        "label": "Ediciones e IA",
        "anchor": "ask-mode-and-model"
      },
      {
        "label": "Requisitos de hardware",
        "anchor": "hardware-requirements"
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
            "text": "dux es una app de escritorio de DuckDB gratuita para Mac y Windows que responde a preguntas en lenguaje natural sobre tus archivos de datos con un modelo de lenguaje que se ejecuta en tu propio equipo."
          },
          {
            "type": "plain-terms",
            "text": "Arrastras un archivo CSV, Parquet, JSON o Excel y escribes una pregunta. Un modelo descargado escribe consultas de DuckDB, la app las ejecuta y muestra la respuesta con las tablas de resultados; también puedes escribir SQL tú mismo."
          }
        ],
        "items": [
          "App de escritorio gratuita con licencia MIT de la DuckDB Foundation para macOS 13 o posterior y Windows 11; el proyecto la llama versión preliminar.",
          "El modo Ask usa un archivo de modelo local que descargas una vez (Qwen3.5 4B, 9B, 27B o 35B-A3B según tu memoria); con menos de 16 GB de memoria no se ofrece modelo.",
          "Según el proyecto no hay telemetría, cuenta ni inferencia en la nube; la app busca actualizaciones una vez al día aproximadamente y puedes desactivarlo.",
          "El modelo solo lee: las sentencias que cambian datos se muestran como propuesta y solo se ejecutan al pulsar «Run This»."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Basado en el repositorio y la web de la fundación; no probado en la práctica."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Conseguir dux",
        "content": [
          "**Descarga dux desde la página de versiones de GitHub.** El README ofrece una imagen de disco para Mac (macOS 13 o posterior, Apple silicon o Intel) e instaladores para Windows 11 (x64 y ARM64); la app de Windows es más reciente y no tiene todas las funciones de la de Mac."
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Sitio web",
            "Enlace": "[github.com/duckdb/dux](https://github.com/duckdb/dux)"
          },
          {
            "Elemento": "Descarga de escritorio",
            "Enlace": "[Descarga de escritorio](https://github.com/duckdb/dux/releases/latest)"
          },
          {
            "Elemento": "Licencia",
            "Enlace": "[Licencia](https://github.com/duckdb/dux/blob/main/LICENSE)"
          },
          {
            "Elemento": "Documentación",
            "Enlace": "[Documentación](https://github.com/duckdb/dux#privacy-and-security)"
          },
          {
            "Elemento": "Código fuente",
            "Enlace": "[Código fuente](https://github.com/duckdb/dux)"
          },
          {
            "Elemento": "Versiones",
            "Enlace": "[Versiones](https://github.com/duckdb/dux/releases)"
          }
        ],
        "note": "El README indica que la app es gratuita, con licencia MIT y firmada con el Developer ID de la Stichting DuckDB Foundation. No se menciona ningún plan de pago."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Atributo",
          "dux"
        ],
        "rows": [
          {
            "Atributo": "Versión",
            "dux": "0.4.1"
          },
          {
            "Atributo": "Publicada",
            "dux": "16 de diciembre de 2026"
          },
          {
            "Atributo": "Última actualización",
            "dux": "Último commit el 16 de diciembre de 2026"
          },
          {
            "Atributo": "Licencia",
            "dux": "MIT"
          },
          {
            "Atributo": "Plataforma",
            "dux": "macOS 13 o posterior (Apple silicon, Intel); Windows 11 (x64, ARM64)"
          },
          {
            "Atributo": "Precio",
            "dux": "Gratis"
          },
          {
            "Atributo": "Autor",
            "dux": "Stichting DuckDB Foundation (DuckDB)"
          }
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Cómo instalar dux",
        "content": [
          "**Los pasos siguen el README.**"
        ],
        "numberedItems": [
          "Descarga `dux.dmg` para Mac, o el instalador x64 o ARM64 para Windows 11, desde la página de versiones.",
          "En Mac, arrastra dux a Aplicaciones; en Windows, ejecuta el instalador, sin permisos de administrador.",
          "Abre dux y pulsa Get a Model… para el modelo que ofrece, o importa un archivo GGUF.",
          "Suelta archivos o una carpeta en la página de inicio, o prueba el ejemplo Palmer penguins.",
          "Escribe una pregunta en modo Ask y abre los pasos para leer el SQL."
        ]
      },
      "whatIs": {
        "id": "what-is-dux",
        "title": "Qué hace dux",
        "content": [
          "**dux es una app para ver y analizar archivos de datos con DuckDB, en tres modos de una misma ventana: Ask, SQL y Terminal.** Ask recibe preguntas en lenguaje natural, SQL es un editor con vista previa en vivo y estadísticas de columnas, y Terminal es el cliente de línea de comandos de DuckDB.",
          "Según el README entiende archivos CSV, Parquet, JSON y Excel, archivos comprimidos y bases de datos DuckDB, dibuja gráficos si se lo pides y responde preguntas sobre el propio DuckDB desde una copia de la documentación incluida en la app."
        ]
      },
      "details": {
        "id": "ask-mode-and-model",
        "title": "Modo Ask y modelo local",
        "content": [
          "**El modo Ask necesita un archivo de modelo que no forma parte de la descarga; la app ofrece uno adecuado a tu equipo.** Según el README, el modelo se ejecuta en un proceso auxiliar, escribe consultas de DuckDB que corren en una transacción de solo lectura con límites de filas y tiempo, y puedes importar tu propio archivo GGUF."
        ],
        "columns": [
          "Elemento",
          "Qué dice el proyecto"
        ],
        "rows": [
          {
            "Elemento": "Mac (Apple silicon)",
            "Qué dice el proyecto": "Qwen3.5 9B, unos 5,7 GB, desde 16 GB de memoria"
          },
          {
            "Elemento": "Mac con 32 GB o más",
            "Qué dice el proyecto": "Qwen3.5 27B; desde 48 GB: 35B-A3B"
          },
          {
            "Elemento": "Windows",
            "Qué dice el proyecto": "Qwen3.5 4B, unos 2,7 GB, se ejecuta en la CPU"
          },
          {
            "Elemento": "Menos de 16 GB",
            "Qué dice el proyecto": "No se ofrece modelo; SQL y Terminal funcionan"
          },
          {
            "Elemento": "Modelo propio",
            "Qué dice el proyecto": "Se puede importar un archivo GGUF que ya tengas"
          }
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware",
        "content": [
          "**Ask necesita al menos 16 GB de memoria; el editor SQL y el terminal funcionan con menos.**"
        ],
        "items": [
          "**Sistema:** macOS 13 o posterior (Apple Silicon o Intel), o Windows 11 en x64 (AVX2) o ARM64.",
          "**Memoria del modelo:** según el README, Qwen3.5 9B necesita unos 7,5 GB y los mayores 20,5 y 24 GB.",
          "**Disco:** descargas de 2,7 GB (4B) a 22 GB (35B-A3B)."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Ejemplos de uso",
        "items": [
          "**Preguntar a un archivo.** Suelta un CSV y pregunta qué especie pesa más.",
          "**Pedir un gráfico.** Por ejemplo, masa corporal frente a longitud de la aleta.",
          "**Aprender DuckDB.** Pregunta cómo leer un CSV con punto y coma; la respuesta sale de la documentación de la app."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores comunes",
        "items": [
          "**Creer una respuesta sin su SQL.** Según el README, el modelo local pequeño comete errores; lee las consultas.",
          "**El modelo no cabe.** Cierra otras apps o elige uno menor en Models….",
          "**Esperar cambios en tus archivos.** El modelo solo lee; los cambios se ejecutan al pulsar Run This.",
          "**Dar por hecho que nada sale a la red.** Los archivos remotos y las extensiones se descargan si hace falta; pon la vista previa en Ask first u Off."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y límites",
        "content": [
          "**Según el proyecto, todo lo que la app hace con tus datos ocurre en tu equipo, sin telemetría, analítica, informes de fallos ni cuenta.** El README enumera después qué usa la red."
        ],
        "items": [
          "La descarga del modelo viene de Hugging Face cuando pulsas Download; la solicitud lleva el nombre y la versión de la app y el archivo se comprueba con un SHA-256.",
          "Las comprobaciones de actualizaciones van a GitHub aproximadamente una vez al día y se pueden desactivar en Ajustes; las actualizaciones solo se instalan con tu acuerdo y si están firmadas.",
          "Las extensiones de DuckDB y los archivos remotos (https, s3) solo se descargan cuando una consulta los necesita; la solicitud indica DuckDB, su versión y el tipo de equipo, y la vista previa remota puede ponerse en «Ask first» u «Off»."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "dux frente a las alternativas",
        "content": [
          "Estas herramientas de datos también están en el directorio."
        ],
        "columns": [
          "Herramienta",
          "Elígela cuando",
          "Precio"
        ],
        "rows": [
          {
            "Herramienta": "dux",
            "Elígela cuando": "Quieres una app de escritorio MIT gratuita que pregunte a un modelo local sobre tus archivos con DuckDB",
            "Precio": "Gratis; MIT"
          },
          {
            "Herramienta": "[Chat2DB](/es/power-local-llm/chat2db-review)",
            "Elígela cuando": "Quieres un cliente SQL con IA para muchas bases de datos",
            "Precio": "Freemium; código disponible"
          },
          {
            "Herramienta": "[Grist](/es/power-local-llm/grist-review)",
            "Elígela cuando": "Quieres una hoja de cálculo-base de datos autoalojada con asistente de IA",
            "Precio": "Freemium; Apache-2.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿dux es gratis?",
            "a": "Sí, según el README: tiene licencia MIT y no hay cuenta. Los archivos de modelo son descargas aparte y sus licencias no están cubiertas por la licencia de la app."
          },
          {
            "q": "¿Qué equipo necesito para el modo Ask?",
            "a": "Según el README, 16 GB de memoria o más: por debajo no se ofrece modelo. En Apple silicon los modelos ofrecidos se ejecutan en la GPU; en Windows se ejecutan en el procesador, por lo que se ofrece el modelo más pequeño, que según el README falla más al escribir consultas."
          },
          {
            "q": "¿dux modifica mis archivos?",
            "a": "Según el README, el modelo solo lee, en una transacción de solo lectura con límites de filas y tiempo; las sentencias que cambian datos son propuestas que solo se ejecutan al pulsar «Run This». El README dice que no se escribe nada en tus archivos para las vistas de la conversación."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "dux encaja con quienes tienen un Mac reciente o un PC con Windows 11 y quieren consultar sus propios archivos CSV, Parquet o Excel con un modelo local, gratis y sin cuenta, y que además usan SQL.",
          "Las reservas: el proyecto lo llama versión preliminar, la versión de Windows es más reciente y le faltan funciones de la de Mac, Ask exige 16 GB de memoria y una descarga de varios gigabytes."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Repositorio de GitHub y README](https://github.com/duckdb/dux) — instalación, modos, privacidad y seguridad, modelos.",
          "[Licencia MIT](https://github.com/duckdb/dux/blob/main/LICENSE) — licencia MIT, copyright Stichting DuckDB Foundation.",
          "[Versiones](https://github.com/duckdb/dux/releases) — historial de versiones e instaladores.",
          "[DuckDB Foundation](https://duckdb.org/foundation/) — fundación detrás de DuckDB, Ámsterdam."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de Chat2DB](/es/power-local-llm/chat2db-review) — un cliente SQL con IA.",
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
    "heroImage": "/images/dux-review-hero-fr.webp",
    "title": "dux DuckDB Review : interrogez vos fichiers, voyez le SQL",
    "seoTitle": "dux DuckDB Review : interrogez vos fichiers, voyez le SQL",
    "intro": "dux est une appli de bureau gratuite sous licence MIT de la DuckDB Foundation pour consulter et analyser vos propres fichiers de données. Vous posez des questions en langage naturel et un modèle sur votre ordinateur répond par des requêtes DuckDB ; dans la même fenêtre, vous pouvez aussi écrire du SQL ou utiliser la ligne de commande DuckDB. Selon le projet, rien ne quitte votre ordinateur et l’appli n’a pas de télémétrie. Cet article couvre le modèle, la confidentialité et les limites.",
    "metaDescription": "dux Review : appli MIT gratuite de la DuckDB Foundation. Posez des questions à vos CSV ou Excel avec un modèle local et voyez chaque requête SQL.",
    "twitterDescription": "dux Review : interrogez vos fichiers sur votre ordinateur et vérifiez le SQL de chaque réponse. Installation, modèles et mémoire.",
    "audience": "Analystes, développeurs et curieux des données sur Mac ou PC Windows qui veulent interroger des fichiers CSV, Parquet, JSON ou Excel avec un modèle local et ont besoin des faits sur le matériel, la confidentialité et la licence.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "dux review",
    "targetKeywords": [
      "test dux",
      "dux appli duckdb",
      "duckdb ia locale",
      "discuter avec un csv en local",
      "duckdb appli de bureau mode ask"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**dux est une application de bureau gratuite de la DuckDB Foundation qui répond en langage courant aux questions sur vos fichiers CSV, Parquet ou Excel avec un modèle local, et affiche les requêtes SQL de chaque réponse.** Selon le projet, vos données restent sur votre ordinateur ; le modèle se télécharge à part (dès 2,7 Go environ) et Ask exige 16 Go de mémoire.",
    "quickAnswerTop": {
      "fr": {
        "question": "dux exécute-t-il son modèle d’IA en local ?",
        "answer": "Oui, selon le projet. Le modèle est un fichier sur votre disque qui tourne dans un processus auxiliaire n’écoutant que l’adresse de bouclage, et le README indique qu’il n’y a pas d’inférence dans le cloud. Sur un Mac Apple silicon avec 16 Go, l’appli propose Qwen3.5 9B (environ 5,7 Go) ; la version Windows propose le plus petit, Qwen3.5 4B.",
        "bullets": [
          "Gratuit et open source sous licence MIT ; pas de compte.",
          "Le fichier du modèle ne fait pas partie du téléchargement ; sous 16 Go de mémoire aucun modèle n’est proposé, mais l’éditeur SQL et le terminal fonctionnent.",
          "Dernière version lue : 0.4.1, publiée le 16 décembre 2026."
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
        "label": "Obtenir dux",
        "anchor": "get-it"
      },
      {
        "label": "En bref",
        "anchor": "at-a-glance"
      },
      {
        "label": "Installer dux",
        "anchor": "setup"
      },
      {
        "label": "Ce que fait l’appli",
        "anchor": "what-is-dux"
      },
      {
        "label": "Éditions et IA",
        "anchor": "ask-mode-and-model"
      },
      {
        "label": "Configuration matérielle",
        "anchor": "hardware-requirements"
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
            "text": "dux est une appli de bureau DuckDB gratuite pour Mac et Windows qui répond en langage naturel à des questions sur vos fichiers de données avec un modèle de langage exécuté sur votre propre ordinateur."
          },
          {
            "type": "plain-terms",
            "text": "Vous déposez un fichier CSV, Parquet, JSON ou Excel et tapez une question. Un modèle téléchargé écrit des requêtes DuckDB, l’appli les exécute et affiche la réponse avec les tableaux de résultats ; vous pouvez aussi écrire du SQL vous-même."
          }
        ],
        "items": [
          "Appli de bureau gratuite sous licence MIT de la DuckDB Foundation pour macOS 13 ou plus récent et Windows 11 ; le projet la qualifie de préversion.",
          "Le mode Ask utilise un fichier de modèle local téléchargé une fois (Qwen3.5 4B, 9B, 27B ou 35B-A3B selon la mémoire) ; sous 16 Go de mémoire, aucun modèle n’est proposé.",
          "Selon le projet, il n’y a ni télémétrie, ni compte, ni inférence dans le cloud ; l’appli cherche des mises à jour environ une fois par jour, ce qui peut être désactivé.",
          "Le modèle ne fait que lire : les instructions qui modifient des données sont présentées comme proposition et ne s’exécutent qu’avec « Run This »."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "D’après le dépôt et le site de la fondation ; non testé en pratique."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir dux",
        "content": [
          "**Téléchargez dux depuis la page des versions de GitHub.** Le README propose une image disque pour Mac (macOS 13 ou plus récent, Apple silicon ou Intel) et des installateurs pour Windows 11 (x64 et ARM64) ; l’appli Windows est plus récente et n’a pas toutes les fonctions de la version Mac."
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Site web",
            "Lien": "[github.com/duckdb/dux](https://github.com/duckdb/dux)"
          },
          {
            "Élément": "Téléchargement de bureau",
            "Lien": "[Téléchargement de bureau](https://github.com/duckdb/dux/releases/latest)"
          },
          {
            "Élément": "Licence",
            "Lien": "[Licence](https://github.com/duckdb/dux/blob/main/LICENSE)"
          },
          {
            "Élément": "Documentation",
            "Lien": "[Documentation](https://github.com/duckdb/dux#privacy-and-security)"
          },
          {
            "Élément": "Code source",
            "Lien": "[Code source](https://github.com/duckdb/dux)"
          },
          {
            "Élément": "Versions",
            "Lien": "[Versions](https://github.com/duckdb/dux/releases)"
          }
        ],
        "note": "Le README indique que l’appli est gratuite, sous licence MIT et signée avec le Developer ID de la Stichting DuckDB Foundation. Aucune offre payante n’est mentionnée."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En bref",
        "columns": [
          "Critère",
          "dux"
        ],
        "rows": [
          {
            "Critère": "Version",
            "dux": "0.4.1"
          },
          {
            "Critère": "Publiée le",
            "dux": "16 décembre 2026"
          },
          {
            "Critère": "Dernière mise à jour",
            "dux": "Dernier commit le 16 décembre 2026"
          },
          {
            "Critère": "Licence",
            "dux": "MIT"
          },
          {
            "Critère": "Plateforme",
            "dux": "macOS 13 ou plus récent (Apple silicon, Intel) ; Windows 11 (x64, ARM64)"
          },
          {
            "Critère": "Prix",
            "dux": "Gratuit"
          },
          {
            "Critère": "Auteur",
            "dux": "Stichting DuckDB Foundation (DuckDB)"
          }
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Installer dux",
        "content": [
          "**Les étapes suivent le README.**"
        ],
        "numberedItems": [
          "Téléchargez `dux.dmg` pour Mac, ou l’installateur x64 ou ARM64 pour Windows 11, depuis la page des versions.",
          "Sur Mac, glissez dux dans Applications ; sous Windows, lancez l’installateur, sans droits administrateur.",
          "Ouvrez dux et choisissez Get a Model… pour le modèle proposé, ou importez un fichier GGUF.",
          "Déposez des fichiers ou un dossier sur la page d’accueil, ou essayez l’exemple Palmer penguins.",
          "Posez une question en mode Ask et ouvrez les étapes pour lire le SQL."
        ]
      },
      "whatIs": {
        "id": "what-is-dux",
        "title": "Ce que fait dux",
        "content": [
          "**dux est une appli pour consulter et analyser des fichiers de données avec DuckDB, en trois modes d’une même fenêtre : Ask, SQL et Terminal.** Ask accepte des questions en langage naturel, SQL est un éditeur avec aperçu en direct et statistiques de colonnes, et Terminal est le client en ligne de commande DuckDB.",
          "Selon le README, elle comprend les fichiers CSV, Parquet, JSON et Excel, les archives et les bases DuckDB, trace des graphiques sur demande et répond aux questions sur DuckDB lui-même à partir d’une copie de la documentation intégrée à l’appli."
        ]
      },
      "details": {
        "id": "ask-mode-and-model",
        "title": "Mode Ask et modèle local",
        "content": [
          "**Le mode Ask exige un fichier de modèle qui ne fait pas partie du téléchargement ; l’appli en propose un adapté à votre ordinateur.** Selon le README, le modèle tourne dans un processus auxiliaire, écrit des requêtes DuckDB exécutées dans une transaction en lecture seule avec limites de lignes et de temps, et vous pouvez importer votre propre fichier GGUF."
        ],
        "columns": [
          "Élément",
          "Selon le projet"
        ],
        "rows": [
          {
            "Élément": "Mac (Apple silicon)",
            "Selon le projet": "Qwen3.5 9B, environ 5,7 Go, dès 16 Go de mémoire"
          },
          {
            "Élément": "Mac 32 Go ou plus",
            "Selon le projet": "Qwen3.5 27B ; dès 48 Go : 35B-A3B"
          },
          {
            "Élément": "Windows",
            "Selon le projet": "Qwen3.5 4B, environ 2,7 Go, tourne sur le processeur"
          },
          {
            "Élément": "Moins de 16 Go",
            "Selon le projet": "Aucun modèle proposé ; SQL et Terminal fonctionnent"
          },
          {
            "Élément": "Modèle personnel",
            "Selon le projet": "Un fichier GGUF existant peut être importé"
          }
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Configuration matérielle",
        "content": [
          "**Ask demande au moins 16 Go de mémoire ; l’éditeur SQL et le terminal marchent avec moins.**"
        ],
        "items": [
          "**Système :** macOS 13 ou plus (Apple Silicon ou Intel), ou Windows 11 en x64 (AVX2) ou ARM64.",
          "**Mémoire du modèle :** selon le README, Qwen3.5 9B demande environ 7,5 Go, les plus grands 20,5 et 24 Go.",
          "**Disque :** de 2,7 Go (4B) à 22 Go (35B-A3B) de téléchargement."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemples d’utilisation",
        "items": [
          "**Interroger un fichier.** Déposez un CSV et demandez quelle espèce est la plus lourde.",
          "**Demander un graphique.** Par exemple la masse en fonction de la longueur de la nageoire.",
          "**Apprendre DuckDB.** Demandez comment lire un CSV à points-virgules ; la réponse vient de la documentation intégrée."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs fréquentes",
        "items": [
          "**Croire une réponse sans son SQL.** Selon le README, le petit modèle local se trompe ; lisez les requêtes.",
          "**Modèle trop gros.** Fermez d’autres applications ou choisissez un modèle plus petit dans Models….",
          "**Attendre une modification des fichiers.** Le modèle ne fait que lire ; un changement ne s’exécute qu’avec Run This.",
          "**Penser que rien ne passe en ligne.** Les fichiers distants et extensions sont chargés au besoin ; réglez l’aperçu sur Ask first ou Off."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et limites",
        "content": [
          "**Selon le projet, tout ce que l’appli fait de vos données se passe sur votre ordinateur, sans télémétrie, analyse d’usage, rapport de plantage ni compte.** Le README liste ensuite ce qui utilise le réseau."
        ],
        "items": [
          "Le téléchargement du modèle vient de Hugging Face quand vous cliquez sur Download ; la requête porte le nom et la version de l’appli, et le fichier est vérifié par SHA-256.",
          "Les vérifications de mise à jour vont vers GitHub environ une fois par jour et peuvent être désactivées dans les réglages ; une mise à jour ne s’installe qu’avec votre accord et si elle est signée.",
          "Les extensions DuckDB et les fichiers distants (https, s3) ne sont récupérés que si une requête en a besoin ; la requête indique DuckDB, sa version et le type d’ordinateur, et l’aperçu distant peut être réglé sur « Ask first » ou « Off »."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "dux face aux alternatives",
        "content": [
          "Ces outils de données figurent aussi dans l’annuaire."
        ],
        "columns": [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        "rows": [
          {
            "Outil": "dux",
            "À choisir si": "Vous voulez une appli de bureau MIT gratuite qui interroge un modèle local sur vos fichiers avec DuckDB",
            "Prix": "Gratuit ; MIT"
          },
          {
            "Outil": "[Chat2DB](/fr/power-local-llm/chat2db-review)",
            "À choisir si": "Vous voulez un client SQL à IA pour de nombreuses bases",
            "Prix": "Freemium ; code disponible"
          },
          {
            "Outil": "[Grist](/fr/power-local-llm/grist-review)",
            "À choisir si": "Vous voulez un tableur-base de données auto-hébergé avec assistant d’IA",
            "Prix": "Freemium ; Apache-2.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "dux est-il gratuit ?",
            "a": "Oui, selon le README : il est sous licence MIT et il n’y a pas de compte. Les fichiers de modèle sont des téléchargements à part dont les licences ne sont pas couvertes par celle de l’appli."
          },
          {
            "q": "De quel ordinateur ai-je besoin pour le mode Ask ?",
            "a": "Selon le README, de 16 Go de mémoire ou plus : en dessous, aucun modèle n’est proposé. Sur Apple silicon, les modèles proposés tournent sur le processeur graphique ; sous Windows, ils tournent sur le processeur, donc le plus petit modèle est proposé et, selon le README, se trompe plus souvent dans les requêtes."
          },
          {
            "q": "dux modifie-t-il mes fichiers ?",
            "a": "Selon le README, le modèle ne fait que lire, dans une transaction en lecture seule avec limites de lignes et de temps ; les instructions qui modifient des données sont des propositions qui ne s’exécutent qu’avec « Run This ». Le README indique que rien n’est écrit dans vos fichiers pour les vues de conversation."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "dux convient aux personnes avec un Mac récent ou un PC Windows 11 qui veulent interroger leurs propres fichiers CSV, Parquet ou Excel avec un modèle local, gratuitement et sans compte, et qui utilisent aussi le SQL.",
          "Les réserves : le projet parle de préversion, la version Windows est plus récente et manque de fonctions de la version Mac, Ask exige 16 Go de mémoire et un téléchargement de plusieurs gigaoctets, le petit modèle Windows se trompe plus souvent selon le README."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Dépôt GitHub et README](https://github.com/duckdb/dux) — installation, modes, confidentialité et sécurité, modèles.",
          "[Licence MIT](https://github.com/duckdb/dux/blob/main/LICENSE) — licence MIT, copyright Stichting DuckDB Foundation.",
          "[Versions](https://github.com/duckdb/dux/releases) — historique des versions et installateurs.",
          "[DuckDB Foundation](https://duckdb.org/foundation/) — fondation derrière DuckDB, Amsterdam."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lectures associées",
        "items": [
          "[Test de Chat2DB](/fr/power-local-llm/chat2db-review) — un client SQL à IA.",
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
    "heroImage": "/images/dux-review-hero-ja.webp",
    "title": "dux DuckDBレビュー：ファイルに質問し、SQLを確認",
    "seoTitle": "dux DuckDBレビュー：ファイルに質問し、SQLを確認",
    "intro": "duxは、DuckDB Foundationが提供する無料のMITライセンスのデスクトップアプリで、手元のデータファイルを見て分析するためのものです。自然な言葉で質問すると、自分のコンピューター上のモデルがDuckDBのクエリで答えます。同じウィンドウでSQLを書いたり、DuckDBのコマンドラインを使うこともできます。プロジェクトによると、データは端末の外に出ず、テレメトリもありません。このレビューでは、モデル、プライバシー、制約を確認します。",
    "metaDescription": "duxレビュー：DuckDB Foundationの無料MITアプリ。ローカルモデルでCSVやExcelに質問し、実行されたSQLをすべて確認できます。",
    "twitterDescription": "duxレビュー：自分のPCでデータファイルに質問し、回答のSQLを確認。導入手順、モデル、必要メモリ。",
    "audience": "MacまたはWindows PCで、CSV、Parquet、JSON、Excelのファイルをローカルモデルで問い合わせたく、ハードウェア、プライバシー、ライセンスの事実を知りたいアナリスト、開発者、データに関心のある方。",
    "readTime": "読了5分",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "dux review",
    "targetKeywords": [
      "dux レビュー",
      "dux duckdb アプリ",
      "duckdb ローカルAI",
      "csv ローカル チャット",
      "duckdb デスクトップ askモード"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**duxはDuckDB Foundationの無料デスクトップアプリで、CSV・Parquet・Excelへの質問にローカルモデルが答え、各回答の裏で実行したSQLクエリを一覧表示するので自分で確かめられます。**プロジェクトによると、データは端末内にとどまります。モデルは別途ダウンロード（約2.7 GBから）で、Askには16 GBのメモリが必要です。",
    "quickAnswerTop": {
      "ja": {
        "question": "duxはAIモデルをローカルで動かしますか？",
        "answer": "はい、プロジェクトによるとそうです。モデルはディスク上のファイルで、ループバックアドレスのみで待ち受けるヘルパープロセスで動作し、READMEにはクラウド推論はないとあります。メモリ16 GBのApple siliconのMacではQwen3.5 9B（約5.7 GB）が提案され、Windows版ではより小さいQwen3.5 4Bが提案されます。",
        "bullets": [
          "MITライセンスで無料のオープンソース、アカウント不要。",
          "モデルファイルはダウンロードに含まれず、メモリ16 GB未満ではモデルは提案されませんが、SQLエディタとターミナルは使えます。",
          "確認した最新リリース：0.4.1（2026年12月16日公開）。"
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "すぐ分かる答え",
        "anchor": "quick-answer"
      },
      {
        "label": "duxの入手",
        "anchor": "get-it"
      },
      {
        "label": "概要表",
        "anchor": "at-a-glance"
      },
      {
        "label": "duxの導入手順",
        "anchor": "setup"
      },
      {
        "label": "できること",
        "anchor": "what-is-dux"
      },
      {
        "label": "エディションとAI",
        "anchor": "ask-mode-and-model"
      },
      {
        "label": "必要なハードウェア",
        "anchor": "hardware-requirements"
      },
      {
        "label": "使い方の例",
        "anchor": "usage-examples"
      },
      {
        "label": "よくある間違い",
        "anchor": "common-mistakes"
      },
      {
        "label": "プライバシーと制約",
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
            "text": "duxは、自分のコンピューター上で動く言語モデルで、データファイルへの自然な言葉の質問に答える、MacとWindows向けの無料のDuckDBデスクトップアプリです。"
          },
          {
            "type": "plain-terms",
            "text": "CSV、Parquet、JSON、Excelのファイルをドロップして質問を入力します。ダウンロードしたモデルがDuckDBのクエリを書き、アプリが実行して結果の表付きで回答を表示します。SQLを自分で書くこともできます。"
          }
        ],
        "items": [
          "DuckDB Foundationの無料MITライセンスのデスクトップアプリ。macOS 13以降とWindows 11に対応し、プロジェクトはプレビュー版としています。",
          "Askモードは一度ダウンロードするローカルのモデルファイルを使います（メモリに応じてQwen3.5 4B、9B、27B、35B-A3B）。メモリ16 GB未満ではモデルは提案されません。",
          "プロジェクトによると、テレメトリ、アカウント、クラウド推論はなく、アプリは1日に約1回アップデートを確認します（オフにできます）。",
          "モデルは読み取りのみ。データを変更する文は提案として表示され、「Run This」を押したときだけ実行されます。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "リポジトリと財団のサイトに基づく内容で、実機テストはしていません。"
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "duxを入手する",
        "content": [
          "**duxはGitHubのリリースページからダウンロードします。** READMEには、Mac用のディスクイメージ（macOS 13以降、Apple siliconまたはIntel）と、Windows 11（x64、ARM64）用のインストーラーがあります。Windows版は新しく、Mac版の機能すべてはありません。"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "リンク": "[github.com/duckdb/dux](https://github.com/duckdb/dux)"
          },
          {
            "項目": "デスクトップ版",
            "リンク": "[デスクトップ版](https://github.com/duckdb/dux/releases/latest)"
          },
          {
            "項目": "ライセンス",
            "リンク": "[ライセンス](https://github.com/duckdb/dux/blob/main/LICENSE)"
          },
          {
            "項目": "ドキュメント",
            "リンク": "[ドキュメント](https://github.com/duckdb/dux#privacy-and-security)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[ソースコード](https://github.com/duckdb/dux)"
          },
          {
            "項目": "リリース",
            "リンク": "[リリース](https://github.com/duckdb/dux/releases)"
          }
        ],
        "note": "READMEによると、アプリは無料でMITライセンスであり、Stichting DuckDB FoundationのDeveloper IDで署名されています。有料プランの記載はありません。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概要表",
        "columns": [
          "項目",
          "dux"
        ],
        "rows": [
          {
            "項目": "バージョン",
            "dux": "0.4.1"
          },
          {
            "項目": "公開日",
            "dux": "2026年12月16日"
          },
          {
            "項目": "最終更新",
            "dux": "最終コミット 2026年12月16日"
          },
          {
            "項目": "ライセンス",
            "dux": "MIT"
          },
          {
            "項目": "プラットフォーム",
            "dux": "macOS 13以降（Apple silicon、Intel）、Windows 11（x64、ARM64）"
          },
          {
            "項目": "価格",
            "dux": "無料"
          },
          {
            "項目": "作者",
            "dux": "Stichting DuckDB Foundation (DuckDB)"
          }
        ]
      },
      "setup": {
        "id": "setup",
        "title": "duxの導入手順",
        "content": [
          "**手順はREADMEに沿っています。**"
        ],
        "numberedItems": [
          "リリースページからMac用`dux.dmg`、またはWindows 11用のx64かARM64インストーラーを入手します。",
          "Macは`アプリケーション`へドラッグ、Windowsはインストーラーを実行します（管理者権限は不要）。",
          "duxを開き、Get a Model…で提示されたモデルを取得するか、GGUFファイルを取り込みます。",
          "開始画面にファイルやフォルダをドロップするか、付属のPalmer penguinsを試します。",
          "Askモードで質問し、手順を開いてSQLを確認します。"
        ]
      },
      "whatIs": {
        "id": "what-is-dux",
        "title": "duxでできること",
        "content": [
          "**duxは、DuckDBでデータファイルを見て分析するアプリで、1つのウィンドウにAsk、SQL、Terminalの3つのモードがあります。** Askは自然な言葉の質問を受け付け、SQLはライブプレビューと列統計を備えたエディタ、TerminalはDuckDBのコマンドラインクライアントです。",
          "READMEによると、CSV、Parquet、JSON、Excelのファイル、アーカイブ、DuckDBデータベースを扱え、依頼に応じてグラフを描き、DuckDB自体への質問にはアプリ内蔵のドキュメントのコピーから答えます。"
        ]
      },
      "details": {
        "id": "ask-mode-and-model",
        "title": "Askモードとローカルモデル",
        "content": [
          "**Askモードにはダウンロードに含まれないモデルファイルが必要で、アプリがコンピューターに合うものを提案します。** READMEによると、モデルはヘルパープロセスで動き、行数と時間に上限のある読み取り専用トランザクションで実行されるDuckDBクエリを書き、手持ちのGGUFファイルをインポートすることもできます。"
        ],
        "columns": [
          "項目",
          "プロジェクトの説明"
        ],
        "rows": [
          {
            "項目": "Mac（Apple silicon）",
            "プロジェクトの説明": "Qwen3.5 9B、約5.7 GB、メモリ16 GB以上"
          },
          {
            "項目": "メモリ32 GB以上のMac",
            "プロジェクトの説明": "Qwen3.5 27B、48 GB以上は35B-A3B"
          },
          {
            "項目": "Windows",
            "プロジェクトの説明": "Qwen3.5 4B、約2.7 GB、CPUで動作"
          },
          {
            "項目": "メモリ16 GB未満",
            "プロジェクトの説明": "モデルは提案されず、SQLとTerminalは使用可"
          },
          {
            "項目": "自分のモデル",
            "プロジェクトの説明": "手持ちのGGUFファイルをインポート可能"
          }
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "必要なハードウェア",
        "content": [
          "**Askには16 GB以上のメモリが必要です。SQLエディタとターミナルはそれ未満でも使えます。**"
        ],
        "items": [
          "**OS：**macOS 13以降（Apple SiliconかIntel）、またはWindows 11（x64はAVX2、ARM64）。",
          "**モデルのメモリ：**READMEによるとQwen3.5 9Bは約7.5 GB、より大きいモデルは20.5 GBと24 GB。",
          "**ディスク：**モデルは2.7 GB（4B）〜22 GB（35B-A3B）。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使い方の例",
        "items": [
          "**ファイルに質問。**CSVを置き、最も重い種を尋ねます。",
          "**グラフを依頼。**体重と翼の長さの散布図などです。",
          "**DuckDBを学ぶ。**セミコロン区切りCSVの読み方を尋ねると、アプリ内の文書から答えます。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくある間違い",
        "items": [
          "**SQLを見ずに信じる。**READMEによると小型のローカルモデルは誤ります。クエリを読んでください。",
          "**モデルが入らない。**他のアプリを閉じるか、Models…で小さいモデルを選びます。",
          "**ファイルが変わると思う。**モデルは読むだけで、変更はRun Thisを押すと実行されます。",
          "**何もオンラインに出ないと思う。**リモートファイルや拡張は必要時に取得します。プレビューをAsk firstかOffに。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシーと制約",
        "content": [
          "**プロジェクトによると、アプリがデータに対して行うことはすべて自分のコンピューター上で行われ、テレメトリ、分析、クラッシュレポート、アカウントはありません。** READMEには、ネットワークを使う場面が一覧されています。"
        ],
        "items": [
          "モデルのダウンロードは「Download」を押したときにHugging Faceから行われます。リクエストにはアプリ名とバージョンが含まれ、ファイルはSHA-256で検証されます。",
          "アップデートの確認は1日に約1回GitHubへ送られ、設定でオフにできます。アップデートは同意があり、署名されている場合のみインストールされます。",
          "DuckDB拡張機能とリモートファイル（https、s3）は、クエリが必要としたときだけ取得されます。リクエストにはDuckDB、そのバージョン、コンピューターの種類が含まれ、リモートプレビューは「Ask first」や「Off」に設定できます。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "duxと他のツールの比較",
        "content": [
          "次のデータ関連ツールもディレクトリに掲載しています。"
        ],
        "columns": [
          "ツール",
          "こんなときに",
          "価格"
        ],
        "rows": [
          {
            "ツール": "dux",
            "こんなときに": "DuckDBでファイルについてローカルモデルに質問できる無料のMITデスクトップアプリがほしいとき",
            "価格": "無料、MIT"
          },
          {
            "ツール": "[Chat2DB](/ja/power-local-llm/chat2db-review)",
            "こんなときに": "多数のデータベースに対応したAI搭載SQLクライアントがほしいとき",
            "価格": "フリーミアム、ソース公開"
          },
          {
            "ツール": "[Grist](/ja/power-local-llm/grist-review)",
            "こんなときに": "AIアシスタント付きのセルフホスト型スプレッドシート兼データベースがほしいとき",
            "価格": "フリーミアム、Apache-2.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "duxは無料ですか？",
            "a": "はい、READMEによるとMITライセンスで、アカウントはありません。モデルファイルは別ダウンロードで、そのライセンスはアプリのライセンスの対象外です。"
          },
          {
            "q": "Askモードにはどんなコンピューターが必要ですか？",
            "a": "READMEによるとメモリ16 GB以上で、それ未満ではモデルは提案されません。Apple siliconでは提案されるモデルはグラフィックスプロセッサで動き、WindowsではCPUで動くため最小のモデルが提案され、READMEによるとクエリを間違える頻度が高くなります。"
          },
          {
            "q": "duxは自分のファイルを変更しますか？",
            "a": "READMEによると、モデルは行数と時間に上限のある読み取り専用トランザクションで読むだけで、データを変更する文は提案として表示され、「Run This」を押したときだけ実行されます。会話のビューのためにファイルへ書き込むことはない、とREADMEにあります。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": [
          "duxは、新しめのMacまたはWindows 11のPCで、自分のCSV、Parquet、Excelファイルをローカルモデルで、無料かつアカウントなしで問い合わせたい人、SQLも使う人に向いています。",
          "留意点：プロジェクト自身がプレビュー版としていること、Windows版は新しくMac版の機能が一部ないこと、Askにはメモリ16 GBと数GBのモデルダウンロードが必要なこと、READMEによるとWindowsの小さなモデルはクエリを間違えやすいことです。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[GitHubリポジトリとREADME](https://github.com/duckdb/dux) — インストール、モード、プライバシーとセキュリティ、モデル。",
          "[MITライセンス](https://github.com/duckdb/dux/blob/main/LICENSE) — MITライセンス、著作権はStichting DuckDB Foundation。",
          "[リリース](https://github.com/duckdb/dux/releases) — バージョン履歴とインストーラー。",
          "[DuckDB Foundation](https://duckdb.org/foundation/) — DuckDBを支える財団（アムステルダム）。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Chat2DBレビュー](/ja/power-local-llm/chat2db-review) — AI搭載SQLクライアント。",
          "[ローカルAIアプリ一覧](/ja/directory) — ほかのローカルAIツール。"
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
    "heroImage": "/images/dux-review-hero-zh.webp",
    "title": "dux DuckDB 评测：向文件提问，看到每条 SQL",
    "seoTitle": "dux DuckDB 评测：向文件提问，看到每条 SQL",
    "intro": "dux 是 DuckDB Foundation 推出的免费 MIT 许可桌面应用，用于查看和分析你自己的数据文件。你用自然语言提问，本机上的模型用 DuckDB 查询来回答；同一窗口里也可以写 SQL 或使用 DuckDB 命令行。据项目介绍，数据不会离开你的电脑，应用也没有遥测。本文介绍模型、隐私和局限。",
    "metaDescription": "dux 评测：DuckDB Foundation 免费 MIT 应用。用本地模型向 CSV 或 Excel 提问，并查看执行的每条 SQL。",
    "twitterDescription": "dux 评测：在自己电脑上向数据文件提问，核对每个回答背后的 SQL。安装、模型与内存需求。",
    "audience": "使用 Mac 或 Windows 电脑、想用本地模型查询 CSV、Parquet、JSON 或 Excel 文件，并需要了解硬件、隐私和许可证事实的分析师、开发者和数据爱好者。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "dux review",
    "targetKeywords": [
      "dux 评测",
      "dux duckdb 应用",
      "duckdb 本地 AI",
      "本地与 csv 对话",
      "duckdb 桌面应用 ask 模式"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**dux 是 DuckDB Foundation 推出的免费桌面应用，用本地模型回答你对 CSV、Parquet 或 Excel 文件的自然语言提问，并列出每个回答背后的 SQL 查询供你核对。**据项目介绍，数据留在你的电脑上；模型需另行下载（约 2.7 GB 起），Ask 需要 16 GB 内存。",
    "quickAnswerTop": {
      "zh": {
        "question": "dux 的 AI 模型在本地运行吗？",
        "answer": "是的，据项目介绍。模型是磁盘上的文件，运行在只监听回环地址的辅助进程中，README 称没有云端推理。在 16 GB 内存的 Apple 芯片 Mac 上，应用提供 Qwen3.5 9B（约 5.7 GB）；Windows 版提供更小的 Qwen3.5 4B。",
        "bullets": [
          "MIT 许可，免费开源，无需账号。",
          "模型文件不含在下载包中；内存低于 16 GB 时不提供模型，但 SQL 编辑器和终端仍可使用。",
          "已核对的最新版本：0.4.1，发布于2026年12月16日。"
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
        "label": "获取 dux",
        "anchor": "get-it"
      },
      {
        "label": "概览",
        "anchor": "at-a-glance"
      },
      {
        "label": "如何安装 dux",
        "anchor": "setup"
      },
      {
        "label": "功能概览",
        "anchor": "what-is-dux"
      },
      {
        "label": "版本与 AI",
        "anchor": "ask-mode-and-model"
      },
      {
        "label": "硬件要求",
        "anchor": "hardware-requirements"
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
            "text": "dux 是面向 Mac 和 Windows 的免费 DuckDB 桌面应用，用运行在你自己电脑上的语言模型回答关于数据文件的自然语言问题。"
          },
          {
            "type": "plain-terms",
            "text": "你把 CSV、Parquet、JSON 或 Excel 文件拖进应用并输入问题。下载好的模型编写 DuckDB 查询，应用执行并显示带结果表的答案；你也可以自己写 SQL。"
          }
        ],
        "items": [
          "DuckDB Foundation 的免费 MIT 许可桌面应用，支持 macOS 13 或更高版本和 Windows 11；项目称其为预览版。",
          "Ask 模式使用只需下载一次的本地模型文件（按内存为 Qwen3.5 4B、9B、27B 或 35B-A3B）；内存低于 16 GB 时不提供模型。",
          "据项目介绍，没有遥测、账号和云端推理；应用约每天检查一次更新，可以关闭。",
          "模型只读：会更改数据的语句只作为建议显示，按下“Run This”才会执行。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "依据仓库和基金会网站，未做实际测试。"
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取 dux",
        "content": [
          "**从 GitHub 发布页下载 dux。** README 提供 Mac 磁盘映像（macOS 13 或更高版本，Apple 芯片或 Intel）以及 Windows 11（x64 和 ARM64）安装包；Windows 版较新，缺少部分 Mac 版功能。"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "官网",
            "链接": "[github.com/duckdb/dux](https://github.com/duckdb/dux)"
          },
          {
            "项目": "桌面版下载",
            "链接": "[桌面版下载](https://github.com/duckdb/dux/releases/latest)"
          },
          {
            "项目": "许可证",
            "链接": "[许可证](https://github.com/duckdb/dux/blob/main/LICENSE)"
          },
          {
            "项目": "文档",
            "链接": "[文档](https://github.com/duckdb/dux#privacy-and-security)"
          },
          {
            "项目": "源代码",
            "链接": "[源代码](https://github.com/duckdb/dux)"
          },
          {
            "项目": "发布版本",
            "链接": "[发布版本](https://github.com/duckdb/dux/releases)"
          }
        ],
        "note": "据 README，应用免费、采用 MIT 许可，并用 Stichting DuckDB Foundation 的 Developer ID 签名。未提及付费方案。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概览",
        "columns": [
          "项目",
          "dux"
        ],
        "rows": [
          {
            "项目": "版本",
            "dux": "0.4.1"
          },
          {
            "项目": "发布日期",
            "dux": "2026年12月16日"
          },
          {
            "项目": "最近更新",
            "dux": "最近一次提交：2026年12月16日"
          },
          {
            "项目": "许可证",
            "dux": "MIT"
          },
          {
            "项目": "平台",
            "dux": "macOS 13 或更高版本（Apple 芯片、Intel）；Windows 11（x64、ARM64）"
          },
          {
            "项目": "价格",
            "dux": "免费"
          },
          {
            "项目": "作者",
            "dux": "Stichting DuckDB Foundation (DuckDB)"
          }
        ]
      },
      "setup": {
        "id": "setup",
        "title": "如何安装 dux",
        "content": [
          "**步骤依据 README。**"
        ],
        "numberedItems": [
          "从发布页下载 Mac 用的 `dux.dmg`，或 Windows 11 的 x64 / ARM64 安装包。",
          "Mac 上把 dux 拖到“应用程序”；Windows 上运行安装包，无需管理员。",
          "打开 dux，点击 Get a Model… 下载推荐模型，或导入 GGUF 文件。",
          "把文件或文件夹拖到起始页，或试用自带的 Palmer penguins 示例。",
          "在 Ask 模式提问，展开步骤查看 SQL。"
        ]
      },
      "whatIs": {
        "id": "what-is-dux",
        "title": "dux 能做什么",
        "content": [
          "**dux 是用 DuckDB 查看和分析数据文件的应用，同一窗口有三种模式：Ask、SQL 和 Terminal。** Ask 接受自然语言提问，SQL 是带实时预览和列统计的编辑器，Terminal 是 DuckDB 命令行客户端。",
          "据 README，它能读取 CSV、Parquet、JSON 和 Excel 文件、压缩包和 DuckDB 数据库，可按要求绘制图表，并用应用内置的文档副本回答有关 DuckDB 本身的问题。"
        ]
      },
      "details": {
        "id": "ask-mode-and-model",
        "title": "Ask 模式与本地模型",
        "content": [
          "**Ask 模式需要不含在下载包中的模型文件，应用会提供适合你电脑的模型。** 据 README，模型运行在辅助进程中，编写在只读事务中执行、并限制行数和时间的 DuckDB 查询，你也可以导入自己的 GGUF 文件。"
        ],
        "columns": [
          "项目",
          "项目的说法"
        ],
        "rows": [
          {
            "项目": "Mac（Apple 芯片）",
            "项目的说法": "Qwen3.5 9B，约 5.7 GB，内存 16 GB 起"
          },
          {
            "项目": "内存 32 GB 以上的 Mac",
            "项目的说法": "Qwen3.5 27B；48 GB 以上：35B-A3B"
          },
          {
            "项目": "Windows",
            "项目的说法": "Qwen3.5 4B，约 2.7 GB，在 CPU 上运行"
          },
          {
            "项目": "内存低于 16 GB",
            "项目的说法": "不提供模型；SQL 和终端可用"
          },
          {
            "项目": "自己的模型",
            "项目的说法": "可导入已有的 GGUF 文件"
          }
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "硬件要求",
        "content": [
          "**Ask 需要至少 16 GB 内存；SQL 编辑器和终端在更少内存下也可用。**"
        ],
        "items": [
          "**系统：**macOS 13 或更新（Apple 芯片或 Intel），或 Windows 11 x64（AVX2）/ ARM64。",
          "**模型内存：**README 称 Qwen3.5 9B 约需 7.5 GB，更大的模型需 20.5 和 24 GB。",
          "**磁盘：**模型下载从 2.7 GB（4B）到 22 GB（35B-A3B）。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用示例",
        "items": [
          "**向文件提问。**拖入 CSV，问哪个物种最重。",
          "**要图表。**例如绘制体重与鳍长的关系。",
          "**学习 DuckDB。**问如何读取分号分隔的 CSV，答案来自应用内置文档。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "items": [
          "**不看 SQL 就相信答案。**README 称小型本地模型会出错，请阅读查询。",
          "**模型放不下。**关闭其他应用，或在 Models… 中选更小的模型。",
          "**以为会修改文件。**模型只读；改动只有点 Run This 才执行。",
          "**以为完全不联网。**远程文件和扩展按需下载；可将预览设为 Ask first 或 Off。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私与限制",
        "content": [
          "**据项目介绍，应用对你数据所做的一切都发生在你的电脑上，没有遥测、分析、崩溃报告或账号。** README 随后列出了会用到网络的情形。"
        ],
        "items": [
          "点击 Download 时，模型从 Hugging Face 下载；请求包含应用名称和版本，文件用 SHA-256 校验。",
          "更新检查约每天一次发往 GitHub，可在设置中关闭；更新只有在你同意且签名有效时才会安装。",
          "DuckDB 扩展和远程文件（https、s3）只在查询需要时才获取；请求包含 DuckDB 名称、版本和电脑类型，远程预览可设为“Ask first”或“Off”。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "dux 与其他工具对比",
        "content": [
          "以下数据工具也收录在目录中。"
        ],
        "columns": [
          "工具",
          "适合选它的情况",
          "价格"
        ],
        "rows": [
          {
            "工具": "dux",
            "适合选它的情况": "想要用 DuckDB 让本地模型回答文件问题的免费 MIT 桌面应用",
            "价格": "免费；MIT"
          },
          {
            "工具": "[Chat2DB](/zh/power-local-llm/chat2db-review)",
            "适合选它的情况": "想要支持多种数据库的 AI SQL 客户端",
            "价格": "免费增值；源码可见"
          },
          {
            "工具": "[Grist](/zh/power-local-llm/grist-review)",
            "适合选它的情况": "想要带 AI 助手的自托管电子表格数据库",
            "价格": "免费增值；Apache-2.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "dux 免费吗？",
            "a": "是的，据 README：采用 MIT 许可，无需账号。模型文件需另行下载，其许可证不在应用许可证范围内。"
          },
          {
            "q": "Ask 模式需要什么样的电脑？",
            "a": "据 README，需要 16 GB 或更多内存，低于此则不提供模型。在 Apple 芯片上，提供的模型在图形处理器上运行；在 Windows 上则在处理器上运行，因此提供最小的模型，据 README，它写错查询的概率更高。"
          },
          {
            "q": "dux 会修改我的文件吗？",
            "a": "据 README，模型只读，在限制行数和时间的只读事务中运行；会更改数据的语句只是建议，按下“Run This”才会执行。README 称不会为对话视图向你的文件写入任何内容。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "dux 适合拥有较新 Mac 或 Windows 11 电脑、想免费且无账号地用本地模型查询自己的 CSV、Parquet 或 Excel 文件、同时也使用 SQL 的用户。",
          "需要注意：项目自称预览版；Windows 版较新，缺少部分 Mac 版功能；Ask 需要 16 GB 内存和数 GB 的模型下载；据 README，Windows 上的小模型更容易写错查询。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[GitHub 仓库与 README](https://github.com/duckdb/dux) — 安装、模式、隐私与安全、模型。",
          "[MIT 许可证](https://github.com/duckdb/dux/blob/main/LICENSE) — MIT 许可证，版权归 Stichting DuckDB Foundation。",
          "[发布版本](https://github.com/duckdb/dux/releases) — 版本历史与安装包。",
          "[DuckDB Foundation](https://duckdb.org/foundation/) — DuckDB 背后的基金会，位于阿姆斯特丹。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Chat2DB 评测](/zh/power-local-llm/chat2db-review) — 一款 AI SQL 客户端。",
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
    "heroImage": "/images/dux-review-hero-pt.webp",
    "title": "dux DuckDB Review: pergunte aos arquivos e veja o SQL",
    "seoTitle": "dux DuckDB Review: pergunte aos arquivos e veja o SQL",
    "intro": "O dux é um app de desktop gratuito com licença MIT da DuckDB Foundation para ver e analisar seus próprios arquivos de dados. Você faz perguntas em linguagem natural e um modelo no seu computador responde com consultas do DuckDB; na mesma janela também dá para escrever SQL ou usar a linha de comando do DuckDB. Segundo o projeto, nada sai do seu computador e o app não tem telemetria. Esta análise cobre o modelo, a privacidade e os limites.",
    "metaDescription": "dux Review: app MIT gratuito da DuckDB Foundation. Pergunte aos seus CSV ou Excel com um modelo local e veja cada consulta SQL executada.",
    "twitterDescription": "dux Review: pergunte aos seus arquivos no seu computador e confira o SQL de cada resposta. Instalação, modelos e memória.",
    "audience": "Analistas, desenvolvedores e curiosos de dados com Mac ou PC com Windows que querem consultar arquivos CSV, Parquet, JSON ou Excel com um modelo local e precisam saber o hardware, a privacidade e a licença.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "dux review",
    "targetKeywords": [
      "análise dux",
      "dux app duckdb",
      "duckdb ia local",
      "conversar com csv localmente",
      "duckdb app de desktop modo ask"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O dux é um app de desktop gratuito da DuckDB Foundation que responde em linguagem natural sobre arquivos CSV, Parquet ou Excel com um modelo local e lista as consultas SQL de cada resposta para você conferir.** Segundo o projeto, os dados ficam no seu computador; o modelo é baixado à parte (a partir de cerca de 2,7 GB) e o Ask precisa de 16 GB de memória.",
    "quickAnswerTop": {
      "pt": {
        "question": "O dux executa seu modelo de IA localmente?",
        "answer": "Sim, segundo o projeto. O modelo é um arquivo no seu disco que roda em um processo auxiliar que só escuta no endereço de loopback, e o README diz que não há inferência na nuvem. Em um Mac com Apple silicon e 16 GB, o app oferece o Qwen3.5 9B (cerca de 5,7 GB); a versão para Windows oferece o menor, Qwen3.5 4B.",
        "bullets": [
          "Grátis e de código aberto sob a licença MIT; sem conta.",
          "O arquivo do modelo não faz parte do download; abaixo de 16 GB de memória nenhum modelo é oferecido, mas o editor SQL e o terminal funcionam.",
          "Última versão lida: 0.4.1, publicada em 16 de dezembro de 2026."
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
        "label": "Obter o dux",
        "anchor": "get-it"
      },
      {
        "label": "Visão geral",
        "anchor": "at-a-glance"
      },
      {
        "label": "Como instalar o dux",
        "anchor": "setup"
      },
      {
        "label": "O que faz",
        "anchor": "what-is-dux"
      },
      {
        "label": "Edições e IA",
        "anchor": "ask-mode-and-model"
      },
      {
        "label": "Requisitos de hardware",
        "anchor": "hardware-requirements"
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
            "text": "O dux é um app de desktop do DuckDB gratuito para Mac e Windows que responde em linguagem natural a perguntas sobre seus arquivos de dados com um modelo de linguagem que roda no seu próprio computador."
          },
          {
            "type": "plain-terms",
            "text": "Você solta um arquivo CSV, Parquet, JSON ou Excel no app e digita uma pergunta. Um modelo baixado escreve consultas do DuckDB, o app as executa e mostra a resposta com as tabelas de resultado; você também pode escrever SQL."
          }
        ],
        "items": [
          "App de desktop gratuito com licença MIT da DuckDB Foundation para macOS 13 ou mais recente e Windows 11; o projeto o chama de prévia.",
          "O modo Ask usa um arquivo de modelo local que você baixa uma vez (Qwen3.5 4B, 9B, 27B ou 35B-A3B conforme a memória); abaixo de 16 GB de memória nenhum modelo é oferecido.",
          "Segundo o projeto não há telemetria, conta nem inferência na nuvem; o app procura atualizações cerca de uma vez por dia, o que dá para desativar.",
          "O modelo só lê: instruções que alteram dados aparecem como proposta e só rodam ao clicar em \"Run This\"."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Baseado no repositório e no site da fundação; não testado na prática."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Baixar o dux",
        "content": [
          "**Baixe o dux na página de versões do GitHub.** O README oferece uma imagem de disco para Mac (macOS 13 ou mais recente, Apple silicon ou Intel) e instaladores para Windows 11 (x64 e ARM64); o app para Windows é mais novo e não tem todos os recursos do Mac."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Site",
            "Link": "[github.com/duckdb/dux](https://github.com/duckdb/dux)"
          },
          {
            "Item": "Download para desktop",
            "Link": "[Download para desktop](https://github.com/duckdb/dux/releases/latest)"
          },
          {
            "Item": "Licença",
            "Link": "[Licença](https://github.com/duckdb/dux/blob/main/LICENSE)"
          },
          {
            "Item": "Documentação",
            "Link": "[Documentação](https://github.com/duckdb/dux#privacy-and-security)"
          },
          {
            "Item": "Código-fonte",
            "Link": "[Código-fonte](https://github.com/duckdb/dux)"
          },
          {
            "Item": "Versões",
            "Link": "[Versões](https://github.com/duckdb/dux/releases)"
          }
        ],
        "note": "O README informa que o app é gratuito, com licença MIT e assinado com o Developer ID da Stichting DuckDB Foundation. Nenhum plano pago é mencionado."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Visão geral",
        "columns": [
          "Atributo",
          "dux"
        ],
        "rows": [
          {
            "Atributo": "Versão",
            "dux": "0.4.1"
          },
          {
            "Atributo": "Publicada em",
            "dux": "16 de dezembro de 2026"
          },
          {
            "Atributo": "Última atualização",
            "dux": "Último commit em 16 de dezembro de 2026"
          },
          {
            "Atributo": "Licença",
            "dux": "MIT"
          },
          {
            "Atributo": "Plataforma",
            "dux": "macOS 13 ou mais recente (Apple silicon, Intel); Windows 11 (x64, ARM64)"
          },
          {
            "Atributo": "Preço",
            "dux": "Grátis"
          },
          {
            "Atributo": "Autor",
            "dux": "Stichting DuckDB Foundation (DuckDB)"
          }
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Como instalar o dux",
        "content": [
          "**Os passos seguem o README.**"
        ],
        "numberedItems": [
          "Baixe `dux.dmg` para Mac, ou o instalador x64 ou ARM64 para Windows 11, na página de versões.",
          "No Mac, arraste o dux para Aplicativos; no Windows, rode o instalador, sem exigir administrador.",
          "Abra o dux e clique em Get a Model… para o modelo oferecido, ou importe um arquivo GGUF.",
          "Solte arquivos ou uma pasta na tela inicial, ou teste o exemplo Palmer penguins.",
          "Faça uma pergunta no modo Ask e abra as etapas para ler o SQL."
        ]
      },
      "whatIs": {
        "id": "what-is-dux",
        "title": "O que o dux faz",
        "content": [
          "**O dux é um app para ver e analisar arquivos de dados com o DuckDB, em três modos de uma mesma janela: Ask, SQL e Terminal.** O Ask recebe perguntas em linguagem natural, o SQL é um editor com prévia ao vivo e estatísticas de colunas, e o Terminal é o cliente de linha de comando do DuckDB.",
          "Segundo o README, ele entende arquivos CSV, Parquet, JSON e Excel, arquivos compactados e bancos DuckDB, desenha gráficos quando pedido e responde perguntas sobre o próprio DuckDB a partir de uma cópia da documentação dentro do app."
        ]
      },
      "details": {
        "id": "ask-mode-and-model",
        "title": "Modo Ask e modelo local",
        "content": [
          "**O modo Ask precisa de um arquivo de modelo que não faz parte do download; o app oferece um adequado ao seu computador.** Segundo o README, o modelo roda em um processo auxiliar, escreve consultas do DuckDB executadas em uma transação somente leitura com limites de linhas e de tempo, e você pode importar seu próprio arquivo GGUF."
        ],
        "columns": [
          "Item",
          "O que o projeto diz"
        ],
        "rows": [
          {
            "Item": "Mac (Apple silicon)",
            "O que o projeto diz": "Qwen3.5 9B, cerca de 5,7 GB, a partir de 16 GB de memória"
          },
          {
            "Item": "Mac com 32 GB ou mais",
            "O que o projeto diz": "Qwen3.5 27B; a partir de 48 GB: 35B-A3B"
          },
          {
            "Item": "Windows",
            "O que o projeto diz": "Qwen3.5 4B, cerca de 2,7 GB, roda na CPU"
          },
          {
            "Item": "Menos de 16 GB",
            "O que o projeto diz": "Nenhum modelo oferecido; SQL e Terminal funcionam"
          },
          {
            "Item": "Modelo próprio",
            "O que o projeto diz": "Um arquivo GGUF que você já tem pode ser importado"
          }
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware",
        "content": [
          "**O Ask precisa de pelo menos 16 GB de memória; o editor SQL e o terminal funcionam com menos.**"
        ],
        "items": [
          "**Sistema:** macOS 13 ou mais recente (Apple Silicon ou Intel), ou Windows 11 em x64 (AVX2) ou ARM64.",
          "**Memória do modelo:** segundo o README, o Qwen3.5 9B precisa de cerca de 7,5 GB e os maiores de 20,5 e 24 GB.",
          "**Disco:** downloads de 2,7 GB (4B) a 22 GB (35B-A3B)."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemplos de uso",
        "items": [
          "**Perguntar a um arquivo.** Solte um CSV e pergunte qual espécie é a mais pesada.",
          "**Pedir um gráfico.** Por exemplo, massa corporal em função do comprimento da nadadeira.",
          "**Aprender DuckDB.** Pergunte como ler um CSV com ponto e vírgula; a resposta vem da documentação do app."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "items": [
          "**Acreditar numa resposta sem ver o SQL.** Segundo o README, o modelo local pequeno erra; leia as consultas.",
          "**O modelo não cabe.** Feche outros apps ou escolha um menor em Models….",
          "**Esperar mudanças nos arquivos.** O modelo só lê; mudanças só rodam ao clicar em Run This.",
          "**Supor que nada vai à rede.** Arquivos remotos e extensões são baixados quando preciso; ajuste a prévia para Ask first ou Off."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e limites",
        "content": [
          "**Segundo o projeto, tudo que o app faz com seus dados acontece no seu computador, sem telemetria, análises, relatórios de falhas nem conta.** O README lista então o que usa a rede."
        ],
        "items": [
          "O download do modelo vem do Hugging Face quando você clica em Download; a solicitação leva o nome e a versão do app e o arquivo é verificado por SHA-256.",
          "As verificações de atualização vão ao GitHub cerca de uma vez por dia e podem ser desativadas nas configurações; atualizações só são instaladas com seu aval e se forem assinadas.",
          "Extensões do DuckDB e arquivos remotos (https, s3) só são buscados quando uma consulta precisa deles; a solicitação indica o DuckDB, a versão e o tipo de computador, e a prévia remota pode ficar em \"Ask first\" ou \"Off\"."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "dux e as alternativas",
        "content": [
          "Estas ferramentas de dados também estão no diretório."
        ],
        "columns": [
          "Ferramenta",
          "Escolha quando",
          "Preço"
        ],
        "rows": [
          {
            "Ferramenta": "dux",
            "Escolha quando": "Você quer um app de desktop MIT gratuito que pergunte a um modelo local sobre seus arquivos com DuckDB",
            "Preço": "Grátis; MIT"
          },
          {
            "Ferramenta": "[Chat2DB](/pt/power-local-llm/chat2db-review)",
            "Escolha quando": "Você quer um cliente SQL com IA para muitos bancos de dados",
            "Preço": "Freemium; código disponível"
          },
          {
            "Ferramenta": "[Grist](/pt/power-local-llm/grist-review)",
            "Escolha quando": "Você quer uma planilha-banco de dados auto-hospedada com assistente de IA",
            "Preço": "Freemium; Apache-2.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O dux é gratuito?",
            "a": "Sim, segundo o README: tem licença MIT e não há conta. Os arquivos de modelo são downloads separados e suas licenças não são cobertas pela licença do app."
          },
          {
            "q": "Que computador preciso para o modo Ask?",
            "a": "Segundo o README, 16 GB de memória ou mais: abaixo disso nenhum modelo é oferecido. No Apple silicon os modelos oferecidos rodam na GPU; no Windows rodam no processador, então o menor modelo é oferecido e, segundo o README, erra mais as consultas."
          },
          {
            "q": "O dux altera meus arquivos?",
            "a": "Segundo o README, o modelo só lê, em uma transação somente leitura com limites de linhas e de tempo; instruções que alteram dados são propostas que só rodam ao clicar em \"Run This\". O README diz que nada é gravado nos seus arquivos para as visões da conversa."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O dux serve a quem tem um Mac recente ou um PC com Windows 11 e quer consultar seus próprios arquivos CSV, Parquet ou Excel com um modelo local, de graça e sem conta, e que também usa SQL.",
          "As ressalvas: o projeto o chama de prévia, a versão para Windows é mais nova e não tem alguns recursos do Mac, o Ask exige 16 GB de memória e um download de vários gigabytes."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Repositório do GitHub e README](https://github.com/duckdb/dux) — instalação, modos, privacidade e segurança, modelos.",
          "[Licença MIT](https://github.com/duckdb/dux/blob/main/LICENSE) — licença MIT, copyright Stichting DuckDB Foundation.",
          "[Versões](https://github.com/duckdb/dux/releases) — histórico de versões e instaladores.",
          "[DuckDB Foundation](https://duckdb.org/foundation/) — fundação por trás do DuckDB, Amsterdã."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Análise do Chat2DB](/pt/power-local-llm/chat2db-review) — um cliente SQL com IA.",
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
    "heroImage": "/images/dux-review-hero-ar.webp",
    "title": "مراجعة dux وDuckDB: اسأل ملفاتك وشاهد كل استعلام SQL",
    "seoTitle": "مراجعة dux وDuckDB: اسأل ملفاتك وشاهد كل استعلام SQL",
    "intro": "dux تطبيق سطح مكتب مجاني برخصة MIT من مؤسسة DuckDB لعرض ملفات بياناتك وتحليلها. تطرح أسئلة بلغة عادية فيجيب نموذج على حاسوبك باستعلامات DuckDB؛ ويمكنك في النافذة نفسها كتابة SQL أو استخدام سطر أوامر DuckDB. بحسب المشروع لا يغادر شيء حاسوبك ولا يوجد قياس عن بُعد. تغطي المراجعة النموذج والخصوصية والحدود.",
    "metaDescription": "مراجعة dux: تطبيق MIT مجاني من DuckDB Foundation. اسأل ملفات CSV أو Excel بنموذج محلي وشاهد كل استعلام SQL نفّذه.",
    "twitterDescription": "مراجعة dux: اسأل ملفات بياناتك على حاسوبك وتحقق من SQL وراء كل إجابة. الإعداد والنماذج والذاكرة.",
    "audience": "المحللون والمطوّرون ومحبو البيانات على Mac أو حاسوب Windows ممن يريدون الاستعلام عن ملفات CSV وParquet وJSON وExcel بنموذج محلي ويحتاجون إلى حقائق العتاد والخصوصية والترخيص.",
    "readTime": "قراءة 5 دقائق",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "dux review",
    "targetKeywords": [
      "مراجعة dux",
      "تطبيق dux duckdb",
      "duckdb ذكاء اصطناعي محلي",
      "محادثة مع csv محليًا",
      "duckdb تطبيق سطح المكتب وضع ask"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**dux تطبيق مكتبي مجاني من DuckDB Foundation يجيب بنموذج محلي عن أسئلتك بلغة طبيعية حول ملفات CSV وParquet وExcel، ويعرض استعلامات SQL وراء كل إجابة لتتحقق منها.** بحسب المشروع تبقى بياناتك على حاسوبك؛ ويُنزَّل النموذج على حدة (من نحو 2.7 GB) ويتطلب Ask ذاكرة 16 GB.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يشغّل dux نموذج الذكاء الاصطناعي محليًا؟",
        "answer": "نعم، بحسب المشروع. النموذج ملف على قرصك يعمل في عملية مساعدة تستمع على عنوان الحلقة المحلية فقط، ويذكر README أنه لا يوجد استدلال سحابي. على Mac بمعالج Apple وذاكرة 16 جيجابايت يعرض التطبيق Qwen3.5 9B (نحو 5.7 جيجابايت)، وتعرض نسخة Windows النموذج الأصغر Qwen3.5 4B.",
        "bullets": [
          "مجاني ومفتوح المصدر برخصة MIT؛ دون حساب.",
          "ملف النموذج ليس جزءًا من التنزيل؛ وتحت 16 جيجابايت من الذاكرة لا يُعرض نموذج، لكن محرر SQL والطرفية يعملان.",
          "آخر إصدار تمت قراءته: 0.4.1، نُشر في 16 ديسمبر 2026."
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
        "label": "الحصول على dux",
        "anchor": "get-it"
      },
      {
        "label": "نظرة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "طريقة إعداد dux",
        "anchor": "setup"
      },
      {
        "label": "ما الذي يفعله",
        "anchor": "what-is-dux"
      },
      {
        "label": "الإصدارات والذكاء",
        "anchor": "ask-mode-and-model"
      },
      {
        "label": "متطلبات العتاد",
        "anchor": "hardware-requirements"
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
            "text": "dux تطبيق DuckDB مجاني لسطح المكتب على Mac وWindows يجيب بلغة عادية عن أسئلة ملفات بياناتك بنموذج لغوي يعمل على حاسوبك."
          },
          {
            "type": "plain-terms",
            "text": "تسقط ملف CSV أو Parquet أو JSON أو Excel في التطبيق وتكتب سؤالًا. يكتب نموذج منزَّل استعلامات DuckDB وينفذها التطبيق ويعرض الإجابة مع جداول النتائج؛ ويمكنك أيضًا كتابة SQL بنفسك."
          }
        ],
        "items": [
          "تطبيق سطح مكتب مجاني برخصة MIT من مؤسسة DuckDB لنظامي macOS 13 أو أحدث وWindows 11؛ ويصفه المشروع بأنه نسخة تجريبية.",
          "يستخدم وضع Ask ملف نموذج محليًا تنزّله مرة واحدة (Qwen3.5 4B أو 9B أو 27B أو 35B-A3B بحسب الذاكرة)؛ وتحت 16 جيجابايت لا يُعرض نموذج.",
          "بحسب المشروع لا يوجد قياس عن بُعد ولا حساب ولا استدلال سحابي؛ ويبحث التطبيق عن التحديثات مرة يوميًا تقريبًا ويمكن إيقاف ذلك.",
          "النموذج يقرأ فقط: العبارات التي تغيّر البيانات تظهر كاقتراح ولا تُنفَّذ إلا بالضغط على «Run This»."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "استنادًا إلى المستودع وموقع المؤسسة؛ ولم يُختبر عمليًا."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على dux",
        "content": [
          "**نزّل dux من صفحة الإصدارات على GitHub.** يقدّم README صورة قرص لنظام Mac (macOS 13 أو أحدث، معالج Apple أو Intel) ومثبّتات لنظام Windows 11 (x64 وARM64)؛ وتطبيق Windows أحدث وينقصه بعض ميزات نسخة Mac."
        ],
        "columns": [
          "البند",
          "الرابط"
        ],
        "rows": [
          {
            "البند": "الموقع",
            "الرابط": "[github.com/duckdb/dux](https://github.com/duckdb/dux)"
          },
          {
            "البند": "تنزيل سطح المكتب",
            "الرابط": "[تنزيل سطح المكتب](https://github.com/duckdb/dux/releases/latest)"
          },
          {
            "البند": "الترخيص",
            "الرابط": "[الترخيص](https://github.com/duckdb/dux/blob/main/LICENSE)"
          },
          {
            "البند": "التوثيق",
            "الرابط": "[التوثيق](https://github.com/duckdb/dux#privacy-and-security)"
          },
          {
            "البند": "الشيفرة المصدرية",
            "الرابط": "[الشيفرة المصدرية](https://github.com/duckdb/dux)"
          },
          {
            "البند": "الإصدارات",
            "الرابط": "[الإصدارات](https://github.com/duckdb/dux/releases)"
          }
        ],
        "note": "يذكر README أن التطبيق مجاني برخصة MIT وموقّع بمعرّف المطوّر الخاص بـ Stichting DuckDB Foundation. ولا تُذكر خطة مدفوعة."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "نظرة سريعة",
        "columns": [
          "البند",
          "dux"
        ],
        "rows": [
          {
            "البند": "الإصدار",
            "dux": "0.4.1"
          },
          {
            "البند": "تاريخ النشر",
            "dux": "16 ديسمبر 2026"
          },
          {
            "البند": "آخر تحديث",
            "dux": "آخر commit في 16 ديسمبر 2026"
          },
          {
            "البند": "الترخيص",
            "dux": "MIT"
          },
          {
            "البند": "المنصة",
            "dux": "macOS 13 أو أحدث (معالج Apple وIntel)؛ Windows 11 (x64 وARM64)"
          },
          {
            "البند": "السعر",
            "dux": "مجاني"
          },
          {
            "البند": "المطوّر",
            "dux": "Stichting DuckDB Foundation (DuckDB)"
          }
        ]
      },
      "setup": {
        "id": "setup",
        "title": "طريقة إعداد dux",
        "content": [
          "**الخطوات بحسب README.**"
        ],
        "numberedItems": [
          "نزّل `dux.dmg` لنظام Mac أو مثبّت x64 أو ARM64 لـ Windows 11 من صفحة الإصدارات.",
          "على Mac اسحب dux إلى التطبيقات؛ وعلى Windows شغّل المثبّت دون صلاحيات مسؤول.",
          "افتح dux واضغط Get a Model… لتنزيل النموذج المقترح، أو استورد ملف GGUF.",
          "أفلت ملفات أو مجلدًا على صفحة البدء أو جرّب مثال Palmer penguins المرفق.",
          "اكتب سؤالًا في وضع Ask وافتح الخطوات لقراءة SQL."
        ]
      },
      "whatIs": {
        "id": "what-is-dux",
        "title": "ما الذي يفعله dux",
        "content": [
          "**dux تطبيق لعرض ملفات البيانات وتحليلها باستخدام DuckDB، في ثلاثة أوضاع ضمن نافذة واحدة: Ask وSQL وTerminal.** يتلقى Ask أسئلة بلغة عادية، وSQL محرر مع معاينة مباشرة وإحصاءات للأعمدة، وTerminal هو عميل سطر أوامر DuckDB.",
          "بحسب README يفهم ملفات CSV وParquet وJSON وExcel والأرشيفات وقواعد بيانات DuckDB، ويرسم مخططات عند الطلب، ويجيب عن الأسئلة حول DuckDB نفسه من نسخة من التوثيق داخل التطبيق."
        ]
      },
      "details": {
        "id": "ask-mode-and-model",
        "title": "وضع Ask والنموذج المحلي",
        "content": [
          "**يحتاج وضع Ask إلى ملف نموذج ليس جزءًا من التنزيل، ويعرض التطبيق ما يناسب حاسوبك.** بحسب README يعمل النموذج في عملية مساعدة ويكتب استعلامات DuckDB تُنفَّذ في معاملة للقراءة فقط مع حدود للصفوف والوقت، ويمكنك استيراد ملف GGUF خاص بك."
        ],
        "columns": [
          "البند",
          "ما يقوله المشروع"
        ],
        "rows": [
          {
            "البند": "Mac (معالج Apple)",
            "ما يقوله المشروع": "Qwen3.5 9B، نحو 5.7 جيجابايت، من 16 جيجابايت ذاكرة"
          },
          {
            "البند": "Mac بذاكرة 32 جيجابايت أو أكثر",
            "ما يقوله المشروع": "Qwen3.5 27B؛ من 48 جيجابايت: 35B-A3B"
          },
          {
            "البند": "Windows",
            "ما يقوله المشروع": "Qwen3.5 4B، نحو 2.7 جيجابايت، يعمل على المعالج"
          },
          {
            "البند": "أقل من 16 جيجابايت",
            "ما يقوله المشروع": "لا يُعرض نموذج؛ SQL وTerminal يعملان"
          },
          {
            "البند": "نموذجك الخاص",
            "ما يقوله المشروع": "يمكن استيراد ملف GGUF موجود لديك"
          }
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "متطلبات العتاد",
        "content": [
          "**يتطلب Ask ذاكرة 16 GB على الأقل؛ ويعمل محرر SQL والطرفية بأقل.**"
        ],
        "items": [
          "**النظام:** macOS 13 أو أحدث (Apple silicon أو Intel)، أو Windows 11 على x64 (مع AVX2) أو ARM64.",
          "**ذاكرة النموذج:** بحسب README يحتاج Qwen3.5 9B إلى نحو 7.5 GB والنماذج الأكبر إلى 20.5 و24 GB.",
          "**القرص:** تنزيلات النماذج من 2.7 GB (4B) إلى 22 GB (35B-A3B)."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "أمثلة على الاستخدام",
        "items": [
          "**اسأل ملفًا.** أفلت CSV واسأل أي الأنواع أثقل.",
          "**اطلب رسمًا.** مثلًا كتلة الجسم مقابل طول الزعنفة.",
          "**تعلّم DuckDB.** اسأل كيف تقرأ CSV بفواصل منقوطة؛ تأتي الإجابة من وثائق داخل التطبيق."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "items": [
          "**تصديق الإجابة دون SQL.** بحسب README يخطئ النموذج المحلي الصغير؛ اقرأ الاستعلامات.",
          "**النموذج لا يتسع.** أغلق تطبيقات أخرى أو اختر نموذجًا أصغر من Models….",
          "**توقع تغيير ملفاتك.** النموذج يقرأ فقط؛ ولا يُنفَّذ أي تغيير إلا بالضغط على Run This.",
          "**افتراض أن لا شيء يخرج للشبكة.** تُنزَّل الملفات البعيدة والإضافات عند الحاجة؛ اضبط المعاينة على Ask first أو Off."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية والحدود",
        "content": [
          "**بحسب المشروع يحدث كل ما يفعله التطبيق ببياناتك على حاسوبك، دون قياس عن بُعد أو تحليلات أو تقارير أعطال أو حساب.** ثم يسرد README ما يستخدم الشبكة."
        ],
        "items": [
          "يأتي تنزيل النموذج من Hugging Face عند الضغط على Download؛ ويحمل الطلب اسم التطبيق وإصداره، ويُتحقق من الملف بـ SHA-256.",
          "تذهب فحوص التحديث إلى GitHub مرة يوميًا تقريبًا ويمكن إيقافها من الإعدادات؛ ولا تُثبَّت التحديثات إلا بموافقتك وإذا كانت موقّعة.",
          "لا تُجلب إضافات DuckDB والملفات البعيدة (https وs3) إلا عندما يحتاج إليها استعلام؛ ويذكر الطلب DuckDB وإصداره ونوع الحاسوب، ويمكن ضبط المعاينة البعيدة على «Ask first» أو «Off»."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "dux مقابل البدائل",
        "content": [
          "أدوات البيانات هذه موجودة أيضًا في الدليل."
        ],
        "columns": [
          "الأداة",
          "اختَرها عندما",
          "السعر"
        ],
        "rows": [
          {
            "الأداة": "dux",
            "اختَرها عندما": "تريد تطبيق سطح مكتب مجانيًا برخصة MIT يسأل نموذجًا محليًا عن ملفاتك عبر DuckDB",
            "السعر": "مجاني؛ MIT"
          },
          {
            "الأداة": "[Chat2DB](/ar/power-local-llm/chat2db-review)",
            "اختَرها عندما": "تريد عميل SQL بالذكاء الاصطناعي لقواعد بيانات كثيرة",
            "السعر": "فريميوم؛ شيفرة متاحة"
          },
          {
            "الأداة": "[Grist](/ar/power-local-llm/grist-review)",
            "اختَرها عندما": "تريد جدول بيانات وقاعدة بيانات مستضافة ذاتيًا مع مساعد ذكاء اصطناعي",
            "السعر": "فريميوم؛ Apache-2.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل dux مجاني؟",
            "a": "نعم، بحسب README: برخصة MIT ولا يوجد حساب. ملفات النماذج تنزيلات منفصلة وتراخيصها غير مشمولة بترخيص التطبيق."
          },
          {
            "q": "ما الحاسوب اللازم لوضع Ask؟",
            "a": "بحسب README ذاكرة 16 جيجابايت أو أكثر: وتحت ذلك لا يُعرض نموذج. على معالجات Apple تعمل النماذج المعروضة على وحدة الرسوميات؛ وعلى Windows تعمل على المعالج، لذا يُعرض أصغر نموذج، وبحسب README يخطئ في الاستعلامات أكثر."
          },
          {
            "q": "هل يغيّر dux ملفاتي؟",
            "a": "بحسب README يقرأ النموذج فقط، في معاملة للقراءة فقط مع حدود للصفوف والوقت؛ والعبارات التي تغيّر البيانات اقتراحات لا تُنفَّذ إلا بالضغط على «Run This». ويذكر README أنه لا يُكتب شيء في ملفاتك من أجل عروض المحادثة."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": [
          "يناسب dux من لديهم Mac حديث أو حاسوب Windows 11 ويريدون الاستعلام عن ملفات CSV وParquet وExcel الخاصة بهم بنموذج محلي، مجانًا ودون حساب، ويستخدمون SQL أيضًا.",
          "التحفظات: يصفه المشروع بأنه نسخة تجريبية، ونسخة Windows أحدث وينقصها بعض ميزات Mac، ويتطلب Ask ذاكرة 16 جيجابايت وتنزيل نموذج بعدة جيجابايت، وبحسب README يخطئ نموذج Windows الصغير أكثر في الاستعلامات."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[مستودع GitHub وREADME](https://github.com/duckdb/dux) — التثبيت والأوضاع والخصوصية والأمان والنماذج.",
          "[رخصة MIT](https://github.com/duckdb/dux/blob/main/LICENSE) — رخصة MIT وحقوق النشر لـ Stichting DuckDB Foundation.",
          "[الإصدارات](https://github.com/duckdb/dux/releases) — سجل الإصدارات والمثبّتات.",
          "[مؤسسة DuckDB](https://duckdb.org/foundation/) — المؤسسة الداعمة لـ DuckDB في أمستردام."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة Chat2DB](/ar/power-local-llm/chat2db-review) — عميل SQL بالذكاء الاصطناعي.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلية](/ar/directory) — مزيد من أدوات الذكاء الاصطناعي المحلية."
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
    "heroImage": "/images/dux-review-hero-ko.webp",
    "title": "dux DuckDB 리뷰: 파일에 질문하고 SQL까지 확인",
    "seoTitle": "dux DuckDB 리뷰: 파일에 질문하고 SQL까지 확인",
    "intro": "dux는 DuckDB Foundation이 만든 무료 MIT 라이선스 데스크톱 앱으로, 내 데이터 파일을 보고 분석하는 도구입니다. 자연어로 질문하면 내 컴퓨터의 모델이 DuckDB 쿼리로 답하고, 같은 창에서 SQL을 쓰거나 DuckDB 명령줄을 쓸 수도 있습니다. 프로젝트에 따르면 데이터는 컴퓨터 밖으로 나가지 않고 텔레메트리도 없습니다. 이 리뷰는 모델, 개인정보, 한계를 다룹니다.",
    "metaDescription": "dux 리뷰: DuckDB Foundation의 무료 MIT 앱. 로컬 모델로 CSV나 Excel에 질문하고 실행된 모든 SQL을 확인합니다.",
    "twitterDescription": "dux 리뷰: 내 컴퓨터에서 데이터 파일에 질문하고 답변 뒤의 SQL을 확인합니다. 설치, 모델, 메모리.",
    "audience": "Mac 또는 Windows PC에서 CSV, Parquet, JSON, Excel 파일을 로컬 모델로 질의하고 싶고, 하드웨어, 개인정보, 라이선스 사실을 알아야 하는 분석가, 개발자, 데이터에 관심 있는 사용자.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "dux review",
    "targetKeywords": [
      "dux 리뷰",
      "dux duckdb 앱",
      "duckdb 로컬 AI",
      "csv 로컬 대화",
      "duckdb 데스크톱 ask 모드"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**dux는 DuckDB Foundation의 무료 데스크톱 앱으로, CSV·Parquet·Excel 파일에 대한 자연어 질문에 로컬 모델이 답하고 각 답변의 SQL 쿼리를 보여 주어 직접 확인할 수 있습니다.** 프로젝트에 따르면 데이터는 컴퓨터에 남습니다. 모델은 별도 다운로드(약 2.7 GB부터)이며 Ask에는 메모리 16 GB가 필요합니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "dux는 AI 모델을 로컬에서 실행합니까?",
        "answer": "네, 프로젝트에 따르면 그렇습니다. 모델은 디스크의 파일이며 루프백 주소에서만 대기하는 보조 프로세스에서 실행되고, README는 클라우드 추론이 없다고 밝힙니다. 메모리 16 GB의 Apple silicon Mac에서는 Qwen3.5 9B(약 5.7 GB)를 제안하고, Windows 버전은 더 작은 Qwen3.5 4B를 제안합니다.",
        "bullets": [
          "MIT 라이선스의 무료 오픈소스이며 계정이 필요 없습니다.",
          "모델 파일은 다운로드에 포함되지 않으며, 메모리 16 GB 미만에서는 모델이 제안되지 않지만 SQL 편집기와 터미널은 쓸 수 있습니다.",
          "확인한 최신 릴리스: 0.4.1(2026년 12월 16일 공개)."
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "빠른 답",
        "anchor": "quick-answer"
      },
      {
        "label": "dux 받기",
        "anchor": "get-it"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "dux 설치 방법",
        "anchor": "setup"
      },
      {
        "label": "하는 일",
        "anchor": "what-is-dux"
      },
      {
        "label": "에디션과 AI",
        "anchor": "ask-mode-and-model"
      },
      {
        "label": "하드웨어 요구 사항",
        "anchor": "hardware-requirements"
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
            "text": "dux는 내 컴퓨터에서 실행되는 언어 모델로 데이터 파일에 대한 자연어 질문에 답하는, Mac과 Windows용 무료 DuckDB 데스크톱 앱입니다."
          },
          {
            "type": "plain-terms",
            "text": "CSV, Parquet, JSON, Excel 파일을 앱에 끌어다 놓고 질문을 입력합니다. 내려받은 모델이 DuckDB 쿼리를 쓰고 앱이 실행해 결과 표와 함께 답을 보여 주며, SQL을 직접 쓸 수도 있습니다."
          }
        ],
        "items": [
          "DuckDB Foundation의 무료 MIT 라이선스 데스크톱 앱으로 macOS 13 이상과 Windows 11을 지원하며, 프로젝트는 프리뷰라고 밝힙니다.",
          "Ask 모드는 한 번 내려받는 로컬 모델 파일을 씁니다(메모리에 따라 Qwen3.5 4B, 9B, 27B, 35B-A3B). 메모리 16 GB 미만에서는 모델이 제안되지 않습니다.",
          "프로젝트에 따르면 텔레메트리, 계정, 클라우드 추론이 없으며, 앱은 하루에 한 번 정도 업데이트를 확인하고 이를 끌 수 있습니다.",
          "모델은 읽기만 합니다. 데이터를 바꾸는 문장은 제안으로 표시되고 「Run This」를 눌러야 실행됩니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "저장소와 재단 웹사이트를 바탕으로 하며 직접 테스트하지는 않았습니다."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "dux 받기",
        "content": [
          "**dux는 GitHub 릴리스 페이지에서 내려받습니다.** README는 Mac용 디스크 이미지(macOS 13 이상, Apple silicon 또는 Intel)와 Windows 11(x64, ARM64)용 설치 프로그램을 제공하며, Windows 앱은 더 새롭고 Mac 앱의 일부 기능이 없습니다."
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "링크": "[github.com/duckdb/dux](https://github.com/duckdb/dux)"
          },
          {
            "항목": "데스크톱 다운로드",
            "링크": "[데스크톱 다운로드](https://github.com/duckdb/dux/releases/latest)"
          },
          {
            "항목": "라이선스",
            "링크": "[라이선스](https://github.com/duckdb/dux/blob/main/LICENSE)"
          },
          {
            "항목": "문서",
            "링크": "[문서](https://github.com/duckdb/dux#privacy-and-security)"
          },
          {
            "항목": "소스 코드",
            "링크": "[소스 코드](https://github.com/duckdb/dux)"
          },
          {
            "항목": "릴리스",
            "링크": "[릴리스](https://github.com/duckdb/dux/releases)"
          }
        ],
        "note": "README에 따르면 앱은 무료이고 MIT 라이선스이며 Stichting DuckDB Foundation의 Developer ID로 서명되어 있습니다. 유료 요금제는 언급되지 않습니다."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "항목",
          "dux"
        ],
        "rows": [
          {
            "항목": "버전",
            "dux": "0.4.1"
          },
          {
            "항목": "공개일",
            "dux": "2026년 12월 16일"
          },
          {
            "항목": "최근 업데이트",
            "dux": "마지막 커밋 2026년 12월 16일"
          },
          {
            "항목": "라이선스",
            "dux": "MIT"
          },
          {
            "항목": "플랫폼",
            "dux": "macOS 13 이상(Apple silicon, Intel), Windows 11(x64, ARM64)"
          },
          {
            "항목": "가격",
            "dux": "무료"
          },
          {
            "항목": "개발자",
            "dux": "Stichting DuckDB Foundation (DuckDB)"
          }
        ]
      },
      "setup": {
        "id": "setup",
        "title": "dux 설치 방법",
        "content": [
          "**단계는 README를 따릅니다.**"
        ],
        "numberedItems": [
          "릴리스 페이지에서 Mac용 `dux.dmg` 또는 Windows 11용 x64/ARM64 설치 파일을 받습니다.",
          "Mac은 응용 프로그램 폴더로 끌어다 놓고, Windows는 설치 파일을 실행합니다(관리자 권한 불필요).",
          "dux를 열고 Get a Model…로 추천 모델을 받거나 GGUF 파일을 가져옵니다.",
          "시작 화면에 파일이나 폴더를 끌어다 놓거나 내장 Palmer penguins 예제를 써 봅니다.",
          "Ask 모드에서 질문하고 단계를 열어 SQL을 읽습니다."
        ]
      },
      "whatIs": {
        "id": "what-is-dux",
        "title": "dux로 할 수 있는 일",
        "content": [
          "**dux는 DuckDB로 데이터 파일을 보고 분석하는 앱으로, 한 창에 Ask, SQL, Terminal 세 가지 모드가 있습니다.** Ask는 자연어 질문을 받고, SQL은 실시간 미리보기와 열 통계가 있는 편집기이며, Terminal은 DuckDB 명령줄 클라이언트입니다.",
          "README에 따르면 CSV, Parquet, JSON, Excel 파일, 압축 파일, DuckDB 데이터베이스를 이해하고, 요청하면 차트를 그리며, DuckDB 자체에 대한 질문에는 앱 안에 든 문서 사본으로 답합니다."
        ]
      },
      "details": {
        "id": "ask-mode-and-model",
        "title": "Ask 모드와 로컬 모델",
        "content": [
          "**Ask 모드에는 다운로드에 포함되지 않은 모델 파일이 필요하며, 앱이 내 컴퓨터에 맞는 모델을 제안합니다.** README에 따르면 모델은 보조 프로세스에서 실행되고, 행 수와 시간에 제한이 있는 읽기 전용 트랜잭션에서 실행되는 DuckDB 쿼리를 쓰며, 가지고 있는 GGUF 파일을 가져올 수도 있습니다."
        ],
        "columns": [
          "항목",
          "프로젝트의 설명"
        ],
        "rows": [
          {
            "항목": "Mac(Apple silicon)",
            "프로젝트의 설명": "Qwen3.5 9B, 약 5.7 GB, 메모리 16 GB부터"
          },
          {
            "항목": "메모리 32 GB 이상 Mac",
            "프로젝트의 설명": "Qwen3.5 27B, 48 GB 이상은 35B-A3B"
          },
          {
            "항목": "Windows",
            "프로젝트의 설명": "Qwen3.5 4B, 약 2.7 GB, CPU에서 실행"
          },
          {
            "항목": "메모리 16 GB 미만",
            "프로젝트의 설명": "모델 제안 없음, SQL과 Terminal은 사용 가능"
          },
          {
            "항목": "내 모델",
            "프로젝트의 설명": "가지고 있는 GGUF 파일 가져오기 가능"
          }
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "하드웨어 요구 사항",
        "content": [
          "**Ask에는 메모리 16 GB 이상이 필요합니다. SQL 편집기와 터미널은 그보다 적어도 동작합니다.**"
        ],
        "items": [
          "**시스템:** macOS 13 이상(Apple 실리콘 또는 Intel), 또는 Windows 11 x64(AVX2)/ARM64.",
          "**모델 메모리:** README에 따르면 Qwen3.5 9B는 약 7.5 GB, 더 큰 모델은 20.5 GB와 24 GB입니다.",
          "**디스크:** 모델 다운로드는 2.7 GB(4B)부터 22 GB(35B-A3B)까지입니다."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "사용 예시",
        "items": [
          "**파일에 질문.** CSV를 놓고 가장 무거운 종을 묻습니다.",
          "**차트 요청.** 예를 들어 체중과 지느러미 길이의 관계를 그립니다.",
          "**DuckDB 배우기.** 세미콜론 CSV를 읽는 법을 물으면 앱 내 문서에서 답합니다."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "흔한 실수",
        "items": [
          "**SQL을 보지 않고 믿기.** README에 따르면 작은 로컬 모델은 틀릴 수 있습니다. 쿼리를 확인하세요.",
          "**모델이 안 들어감.** 다른 앱을 닫거나 Models…에서 더 작은 모델을 고릅니다.",
          "**파일이 바뀔 것으로 기대.** 모델은 읽기만 하며 변경은 Run This를 눌러야 실행됩니다.",
          "**아무것도 온라인으로 안 나간다고 생각.** 원격 파일과 확장은 필요할 때 받습니다. 미리보기를 Ask first나 Off로 설정하세요."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보와 한계",
        "content": [
          "**프로젝트에 따르면 앱이 데이터로 하는 모든 일은 내 컴퓨터에서 이루어지며, 텔레메트리, 분석, 충돌 보고, 계정이 없습니다.** README는 이어서 네트워크를 쓰는 경우를 나열합니다."
        ],
        "items": [
          "Download를 누르면 모델이 Hugging Face에서 내려받아지며, 요청에는 앱 이름과 버전이 담기고 파일은 SHA-256으로 검증됩니다.",
          "업데이트 확인은 하루에 한 번 정도 GitHub로 가며 설정에서 끌 수 있고, 업데이트는 동의했고 서명된 경우에만 설치됩니다.",
          "DuckDB 확장과 원격 파일(https, s3)은 쿼리가 필요로 할 때만 가져오며, 요청에는 DuckDB 이름과 버전, 컴퓨터 종류가 담기고 원격 미리보기는 「Ask first」나 「Off」로 설정할 수 있습니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "dux와 대안 비교",
        "content": [
          "다음 데이터 도구도 디렉터리에 있습니다."
        ],
        "columns": [
          "도구",
          "이럴 때 선택",
          "가격"
        ],
        "rows": [
          {
            "도구": "dux",
            "이럴 때 선택": "DuckDB로 로컬 모델에게 내 파일에 대해 묻는 무료 MIT 데스크톱 앱을 원할 때",
            "가격": "무료, MIT"
          },
          {
            "도구": "[Chat2DB](/ko/power-local-llm/chat2db-review)",
            "이럴 때 선택": "여러 데이터베이스를 지원하는 AI SQL 클라이언트를 원할 때",
            "가격": "프리미엄, 소스 공개"
          },
          {
            "도구": "[Grist](/ko/power-local-llm/grist-review)",
            "이럴 때 선택": "AI 어시스턴트가 있는 자체 호스팅 스프레드시트 데이터베이스를 원할 때",
            "가격": "프리미엄, Apache-2.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "dux는 무료입니까?",
            "a": "예, README에 따르면 MIT 라이선스이며 계정이 없습니다. 모델 파일은 별도 다운로드이고 그 라이선스는 앱 라이선스에 포함되지 않습니다."
          },
          {
            "q": "Ask 모드에는 어떤 컴퓨터가 필요합니까?",
            "a": "README에 따르면 메모리 16 GB 이상이며, 그 미만에서는 모델이 제안되지 않습니다. Apple silicon에서는 제안된 모델이 그래픽 프로세서에서, Windows에서는 프로세서에서 실행되므로 가장 작은 모델이 제안되며, README에 따르면 쿼리를 더 자주 틀립니다."
          },
          {
            "q": "dux가 내 파일을 바꿉니까?",
            "a": "README에 따르면 모델은 행 수와 시간에 제한이 있는 읽기 전용 트랜잭션에서 읽기만 하며, 데이터를 바꾸는 문장은 제안이고 「Run This」를 눌러야 실행됩니다. 대화 뷰를 위해 내 파일에 쓰는 일은 없다고 README는 밝힙니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": [
          "dux는 비교적 새로운 Mac이나 Windows 11 PC에서 내 CSV, Parquet, Excel 파일을 로컬 모델로, 무료이고 계정 없이 질의하고 싶으며 SQL도 쓰는 사람에게 맞습니다.",
          "유의할 점은 다음과 같습니다. 프로젝트가 프리뷰라고 밝히고, Windows 버전은 더 새롭고 Mac 기능 일부가 없으며, Ask에는 메모리 16 GB와 수 GB의 모델 다운로드가 필요하고, README에 따르면 Windows의 작은 모델은 쿼리를 더 자주 틀립니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[GitHub 저장소와 README](https://github.com/duckdb/dux) — 설치, 모드, 개인정보 및 보안, 모델.",
          "[MIT 라이선스](https://github.com/duckdb/dux/blob/main/LICENSE) — MIT 라이선스, 저작권은 Stichting DuckDB Foundation.",
          "[릴리스](https://github.com/duckdb/dux/releases) — 버전 기록과 설치 프로그램.",
          "[DuckDB Foundation](https://duckdb.org/foundation/) — DuckDB를 운영하는 재단(암스테르담)."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Chat2DB 리뷰](/ko/power-local-llm/chat2db-review) — AI SQL 클라이언트.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  }
}
