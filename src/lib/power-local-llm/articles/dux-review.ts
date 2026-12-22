// dux Review: DuckDB desktop app with a local AI model that answers questions about your data files
// Slug: dux-review
// Facts read 2026-12-22 from github.com/duckdb/dux (README incl. Privacy and security, LICENSE, GitHub API, releases v0.4.1 and v0.4.0, commits) and duckdb.org/foundation. dux has no separate website; the README is the product page. Not hands-on tested, no network capture.
// Stale-project warning is OFF (newest commit and release v0.4.1 on 2026-12-16, 6 days before the run). HQ flag NL: duckdb.org footer "DuckDB Foundation, Amsterdam NL"; LICENSE names Stichting DuckDB Foundation. The project calls itself a preview.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/dux-review-hero-en.webp",
    "title": "dux Review: DuckDB Desktop App with a Local AI Model for Asking Questions About Your Data",
    "seoTitle": "dux Review: Local AI for Your Data Files, DuckDB App",
    "intro": "dux is a free, MIT-licensed desktop app from the DuckDB Foundation for looking at and analysing your own data files. You ask questions in plain language and a model on your own computer answers with DuckDB queries; you can also write SQL or use the DuckDB command line in the same window. According to the project, nothing leaves your computer and the app has no telemetry. This review covers the model, privacy and limits.",
    "metaDescription": "dux is a free MIT desktop app from the DuckDB Foundation: ask questions about CSV, Parquet or Excel files and a local AI model answers with DuckDB queries. Model, privacy and limits checked.",
    "twitterDescription": "dux review: free MIT DuckDB desktop app that answers questions about your data files with a local AI model, no telemetry according to the project. Sources checked, not hands-on tested.",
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
    "leadAnswerBlock": "**dux is a free, MIT-licensed desktop app from the DuckDB Foundation in which a model on your own computer answers plain-language questions about your data files with DuckDB queries; according to the project, your data, questions and answers never leave the computer and the app has no telemetry.** The model is a separate download, from about 2.7 GB, and the app offers none on computers with less than 16 GB of memory. This review rests on the repository and the foundation website, not on hands-on testing.",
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
        "label": "What It Does",
        "anchor": "what-is-dux"
      },
      {
        "label": "Editions and AI",
        "anchor": "ask-mode-and-model"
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
          "**Ask mode needs a model file that is not part of the download; the app offers one that fits your computer.** The README says the model runs in a helper process, writes DuckDB queries that run in a read-only transaction with limits on rows and time, and that you can import your own GGUF file.",
          "PromptQuorum did not install dux or run a model with it."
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
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Limits",
        "content": [
          "**According to the project, everything the app does with your data happens on your computer, with no telemetry, analytics, crash reporter or account.** The README then lists what does use the network."
        ],
        "items": [
          "The model download comes from Hugging Face when you press Download; the request carries the app name and version, and the file is checked against a SHA-256.",
          "Update checks go to GitHub about once a day and can be switched off in Settings; updates install only with your agreement and only if signed.",
          "DuckDB extensions and remote files (https, s3) are fetched only when a query needs them; the request names DuckDB, its version and the kind of computer, and the remote preview can be set to Ask first or Off.",
          "PromptQuorum did not inspect network traffic or verify these statements."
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
          "The reservations: the project calls it a preview, the Windows version is newer and lacks some Mac features, Ask needs 16 GB of memory plus a multi-gigabyte model download, the small Windows model gets queries wrong more often per the README, and it was not hands-on tested."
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
    }
  },
  de: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/dux-review-hero-de.webp",
    "title": "dux im Test: DuckDB-Desktop-App mit lokalem KI-Modell für Fragen an Ihre Daten",
    "seoTitle": "dux im Test: Lokale KI für Ihre Datendateien, DuckDB",
    "intro": "dux ist eine kostenlose, MIT-lizenzierte Desktop-App der DuckDB Foundation zum Ansehen und Analysieren eigener Datendateien. Sie stellen Fragen in normaler Sprache, ein Modell auf Ihrem Rechner antwortet mit DuckDB-Abfragen; im selben Fenster können Sie auch SQL schreiben oder die DuckDB-Kommandozeile nutzen. Laut Projekt verlässt nichts den Rechner, und die App hat keine Telemetrie. Der Test behandelt Modell, Datenschutz und Grenzen.",
    "metaDescription": "dux ist eine kostenlose MIT-Desktop-App der DuckDB Foundation: Fragen zu CSV-, Parquet- oder Excel-Dateien beantwortet ein lokales KI-Modell mit DuckDB-Abfragen. Modell, Datenschutz und Grenzen geprüft.",
    "twitterDescription": "dux im Test: kostenlose MIT-DuckDB-Desktop-App, die Fragen zu Ihren Datendateien mit lokalem KI-Modell beantwortet, laut Projekt ohne Telemetrie. Quellen geprüft, nicht praktisch getestet.",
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
    "leadAnswerBlock": "**dux ist eine kostenlose, MIT-lizenzierte Desktop-App der DuckDB Foundation, in der ein Modell auf Ihrem eigenen Rechner Fragen zu Ihren Datendateien mit DuckDB-Abfragen beantwortet; laut Projekt verlassen Daten, Fragen und Antworten den Rechner nie, und die App hat keine Telemetrie.** Das Modell ist ein separater Download ab etwa 2,7 GB, und auf Rechnern mit weniger als 16 GB Arbeitsspeicher bietet die App keines an. Der Test beruht auf Repository und Stiftungs-Website, nicht auf einem praktischen Test.",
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
        "label": "Was die App kann",
        "anchor": "what-is-dux"
      },
      {
        "label": "Editionen und KI",
        "anchor": "ask-mode-and-model"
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
          "**Der Ask-Modus braucht eine Modelldatei, die nicht zum Download gehört; die App bietet eine passend zu Ihrem Rechner an.** Laut README läuft das Modell in einem Hilfsprozess, schreibt DuckDB-Abfragen, die in einer schreibgeschützten Transaktion mit Zeilen- und Zeitlimit laufen, und eine eigene GGUF-Datei lässt sich importieren.",
          "PromptQuorum hat dux nicht installiert und kein Modell damit betrieben."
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
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und Grenzen",
        "content": [
          "**Laut Projekt geschieht alles, was die App mit Ihren Daten tut, auf Ihrem Rechner, ohne Telemetrie, Analysen, Absturzberichte oder Konto.** Die README listet dann auf, was das Netz nutzt."
        ],
        "items": [
          "Der Modell-Download kommt von Hugging Face, wenn Sie auf „Download“ klicken; die Anfrage enthält App-Name und Version, die Datei wird gegen eine SHA-256-Prüfsumme geprüft.",
          "Update-Prüfungen gehen etwa einmal täglich an GitHub und lassen sich in den Einstellungen abschalten; Updates werden nur mit Ihrer Zustimmung und nur signiert installiert.",
          "DuckDB-Erweiterungen und Remote-Dateien (https, s3) werden nur geladen, wenn eine Abfrage sie braucht; die Anfrage nennt DuckDB, Version und Rechnertyp, die Remote-Vorschau lässt sich auf „Ask first“ oder „Off“ stellen.",
          "PromptQuorum hat den Netzwerkverkehr nicht untersucht und diese Angaben nicht überprüft."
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
          "Die Vorbehalte: Das Projekt nennt es eine Vorschau, die Windows-Version ist neuer und hat weniger Funktionen als die Mac-Version, Ask braucht 16 GB Arbeitsspeicher und einen Modell-Download von mehreren Gigabyte, das kleine Windows-Modell antwortet laut README öfter falsch, und es wurde nicht praktisch getestet."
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
          "[Chat2DB im Test](/de/power-local-llm/chat2db-review) — ein KI-SQL-Client.",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — weitere lokale KI-Tools."
        ]
      }
    }
  },
  es: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/dux-review-hero-es.webp",
    "title": "Reseña de dux: app de escritorio de DuckDB con modelo de IA local para preguntar sobre tus datos",
    "seoTitle": "Reseña de dux: IA local para tus archivos de datos, DuckDB",
    "intro": "dux es una app de escritorio gratuita con licencia MIT de la DuckDB Foundation para ver y analizar tus propios archivos de datos. Haces preguntas en lenguaje natural y un modelo en tu equipo responde con consultas de DuckDB; en la misma ventana también puedes escribir SQL o usar la línea de comandos de DuckDB. Según el proyecto, nada sale de tu equipo y la app no tiene telemetría. Esta reseña cubre el modelo, la privacidad y los límites.",
    "metaDescription": "dux es una app de escritorio MIT gratuita de la DuckDB Foundation: haz preguntas sobre archivos CSV, Parquet o Excel y un modelo de IA local responde con consultas de DuckDB. Modelo, privacidad y límites revisados.",
    "twitterDescription": "Reseña de dux: app de escritorio MIT de DuckDB que responde preguntas sobre tus archivos de datos con un modelo de IA local, sin telemetría según el proyecto. Fuentes revisadas, sin prueba práctica.",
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
    "leadAnswerBlock": "**dux es una app de escritorio gratuita con licencia MIT de la DuckDB Foundation en la que un modelo de tu propio equipo responde con consultas de DuckDB a preguntas en lenguaje natural sobre tus archivos de datos; según el proyecto, tus datos, preguntas y respuestas nunca salen del equipo y la app no tiene telemetría.** El modelo es una descarga aparte, desde unos 2,7 GB, y la app no ofrece ninguno en equipos con menos de 16 GB de memoria. Esta reseña se basa en el repositorio y el sitio de la fundación, no en pruebas prácticas.",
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
        "label": "Qué hace",
        "anchor": "what-is-dux"
      },
      {
        "label": "Ediciones e IA",
        "anchor": "ask-mode-and-model"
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
          "**El modo Ask necesita un archivo de modelo que no forma parte de la descarga; la app ofrece uno adecuado a tu equipo.** Según el README, el modelo se ejecuta en un proceso auxiliar, escribe consultas de DuckDB que corren en una transacción de solo lectura con límites de filas y tiempo, y puedes importar tu propio archivo GGUF.",
          "PromptQuorum no instaló dux ni ejecutó ningún modelo con él."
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
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y límites",
        "content": [
          "**Según el proyecto, todo lo que la app hace con tus datos ocurre en tu equipo, sin telemetría, analítica, informes de fallos ni cuenta.** El README enumera después qué usa la red."
        ],
        "items": [
          "La descarga del modelo viene de Hugging Face cuando pulsas Download; la solicitud lleva el nombre y la versión de la app y el archivo se comprueba con un SHA-256.",
          "Las comprobaciones de actualizaciones van a GitHub aproximadamente una vez al día y se pueden desactivar en Ajustes; las actualizaciones solo se instalan con tu acuerdo y si están firmadas.",
          "Las extensiones de DuckDB y los archivos remotos (https, s3) solo se descargan cuando una consulta los necesita; la solicitud indica DuckDB, su versión y el tipo de equipo, y la vista previa remota puede ponerse en «Ask first» u «Off».",
          "PromptQuorum no inspeccionó el tráfico de red ni verificó estas afirmaciones."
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
          "Las reservas: el proyecto lo llama versión preliminar, la versión de Windows es más reciente y le faltan funciones de la de Mac, Ask exige 16 GB de memoria y una descarga de varios gigabytes, el modelo pequeño de Windows falla más en las consultas según el README y no se probó en la práctica."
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
  fr: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/dux-review-hero-fr.webp",
    "title": "Test de dux : appli de bureau DuckDB avec modèle d’IA local pour interroger vos données",
    "seoTitle": "Test de dux : IA locale pour vos fichiers de données, DuckDB",
    "intro": "dux est une appli de bureau gratuite sous licence MIT de la DuckDB Foundation pour consulter et analyser vos propres fichiers de données. Vous posez des questions en langage naturel et un modèle sur votre ordinateur répond par des requêtes DuckDB ; dans la même fenêtre, vous pouvez aussi écrire du SQL ou utiliser la ligne de commande DuckDB. Selon le projet, rien ne quitte votre ordinateur et l’appli n’a pas de télémétrie. Ce test couvre le modèle, la confidentialité et les limites.",
    "metaDescription": "dux est une appli de bureau MIT gratuite de la DuckDB Foundation : posez des questions sur des fichiers CSV, Parquet ou Excel et un modèle d’IA local répond par des requêtes DuckDB. Modèle, confidentialité et limites vérifiés.",
    "twitterDescription": "Test de dux : appli de bureau MIT de DuckDB qui répond aux questions sur vos fichiers de données avec un modèle d’IA local, sans télémétrie selon le projet. Sources vérifiées, non testé en pratique.",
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
    "leadAnswerBlock": "**dux est une appli de bureau gratuite sous licence MIT de la DuckDB Foundation dans laquelle un modèle de votre propre ordinateur répond par des requêtes DuckDB à des questions en langage naturel sur vos fichiers de données ; selon le projet, vos données, vos questions et les réponses ne quittent jamais l’ordinateur et l’appli n’a pas de télémétrie.** Le modèle est un téléchargement à part, à partir d’environ 2,7 Go, et l’appli n’en propose aucun sur les ordinateurs de moins de 16 Go de mémoire. Ce test repose sur le dépôt et le site de la fondation, pas sur un test pratique.",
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
        "label": "Ce que fait l’appli",
        "anchor": "what-is-dux"
      },
      {
        "label": "Éditions et IA",
        "anchor": "ask-mode-and-model"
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
          "**Le mode Ask exige un fichier de modèle qui ne fait pas partie du téléchargement ; l’appli en propose un adapté à votre ordinateur.** Selon le README, le modèle tourne dans un processus auxiliaire, écrit des requêtes DuckDB exécutées dans une transaction en lecture seule avec limites de lignes et de temps, et vous pouvez importer votre propre fichier GGUF.",
          "PromptQuorum n’a pas installé dux ni fait tourner de modèle avec."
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
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et limites",
        "content": [
          "**Selon le projet, tout ce que l’appli fait de vos données se passe sur votre ordinateur, sans télémétrie, analyse d’usage, rapport de plantage ni compte.** Le README liste ensuite ce qui utilise le réseau."
        ],
        "items": [
          "Le téléchargement du modèle vient de Hugging Face quand vous cliquez sur Download ; la requête porte le nom et la version de l’appli, et le fichier est vérifié par SHA-256.",
          "Les vérifications de mise à jour vont vers GitHub environ une fois par jour et peuvent être désactivées dans les réglages ; une mise à jour ne s’installe qu’avec votre accord et si elle est signée.",
          "Les extensions DuckDB et les fichiers distants (https, s3) ne sont récupérés que si une requête en a besoin ; la requête indique DuckDB, sa version et le type d’ordinateur, et l’aperçu distant peut être réglé sur « Ask first » ou « Off ».",
          "PromptQuorum n’a pas inspecté le trafic réseau ni vérifié ces affirmations."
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
          "Les réserves : le projet parle de préversion, la version Windows est plus récente et manque de fonctions de la version Mac, Ask exige 16 Go de mémoire et un téléchargement de plusieurs gigaoctets, le petit modèle Windows se trompe plus souvent selon le README, et il n’a pas été testé en pratique."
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
  ja: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/dux-review-hero-ja.webp",
    "title": "duxレビュー：データについて質問できるローカルAIモデル搭載のDuckDBデスクトップアプリ",
    "seoTitle": "duxレビュー：データファイル向けローカルAI、DuckDB",
    "intro": "duxは、DuckDB Foundationが提供する無料のMITライセンスのデスクトップアプリで、手元のデータファイルを見て分析するためのものです。自然な言葉で質問すると、自分のコンピューター上のモデルがDuckDBのクエリで答えます。同じウィンドウでSQLを書いたり、DuckDBのコマンドラインを使うこともできます。プロジェクトによると、データは端末の外に出ず、テレメトリもありません。このレビューでは、モデル、プライバシー、制約を確認します。",
    "metaDescription": "duxはDuckDB Foundationの無料MITデスクトップアプリ。CSV、Parquet、Excelファイルについて質問すると、ローカルAIモデルがDuckDBクエリで回答します。モデル、プライバシー、制約を確認。",
    "twitterDescription": "duxレビュー：データファイルへの質問にローカルAIモデルで答える、無料のMITのDuckDBデスクトップアプリ。プロジェクトによるとテレメトリなし。出典を確認済み、実機テストは未実施。",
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
    "leadAnswerBlock": "**duxは、DuckDB Foundationが提供する無料のMITライセンスのデスクトップアプリで、自分のコンピューター上のモデルがデータファイルへの自然な言葉の質問にDuckDBのクエリで答えます。プロジェクトによると、データ、質問、回答は端末の外に出ず、テレメトリもありません。** モデルは別ダウンロードで約2.7 GBから、メモリが16 GB未満のコンピューターではアプリはモデルを提案しません。このレビューはリポジトリと財団のサイトに基づいており、実機テストは行っていません。",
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
        "label": "できること",
        "anchor": "what-is-dux"
      },
      {
        "label": "エディションとAI",
        "anchor": "ask-mode-and-model"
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
          "**Askモードにはダウンロードに含まれないモデルファイルが必要で、アプリがコンピューターに合うものを提案します。** READMEによると、モデルはヘルパープロセスで動き、行数と時間に上限のある読み取り専用トランザクションで実行されるDuckDBクエリを書き、手持ちのGGUFファイルをインポートすることもできます。",
          "PromptQuorumはduxをインストールしておらず、モデルを動かしてもいません。"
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
      "privacy": {
        "id": "privacy",
        "title": "プライバシーと制約",
        "content": [
          "**プロジェクトによると、アプリがデータに対して行うことはすべて自分のコンピューター上で行われ、テレメトリ、分析、クラッシュレポート、アカウントはありません。** READMEには、ネットワークを使う場面が一覧されています。"
        ],
        "items": [
          "モデルのダウンロードは「Download」を押したときにHugging Faceから行われます。リクエストにはアプリ名とバージョンが含まれ、ファイルはSHA-256で検証されます。",
          "アップデートの確認は1日に約1回GitHubへ送られ、設定でオフにできます。アップデートは同意があり、署名されている場合のみインストールされます。",
          "DuckDB拡張機能とリモートファイル（https、s3）は、クエリが必要としたときだけ取得されます。リクエストにはDuckDB、そのバージョン、コンピューターの種類が含まれ、リモートプレビューは「Ask first」や「Off」に設定できます。",
          "PromptQuorumはネットワーク通信を検査しておらず、これらの記述も検証していません。"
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
          "留意点：プロジェクト自身がプレビュー版としていること、Windows版は新しくMac版の機能が一部ないこと、Askにはメモリ16 GBと数GBのモデルダウンロードが必要なこと、READMEによるとWindowsの小さなモデルはクエリを間違えやすいこと、そして実機テストを行っていないことです。"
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
  zh: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/dux-review-hero-zh.webp",
    "title": "dux 评测：自带本地 AI 模型、可就数据提问的 DuckDB 桌面应用",
    "seoTitle": "dux 评测：数据文件的本地 AI，DuckDB 应用",
    "intro": "dux 是 DuckDB Foundation 推出的免费 MIT 许可桌面应用，用于查看和分析你自己的数据文件。你用自然语言提问，本机上的模型用 DuckDB 查询来回答；同一窗口里也可以写 SQL 或使用 DuckDB 命令行。据项目介绍，数据不会离开你的电脑，应用也没有遥测。本文介绍模型、隐私和局限。",
    "metaDescription": "dux 是 DuckDB Foundation 的免费 MIT 桌面应用：就 CSV、Parquet 或 Excel 文件提问，本地 AI 模型用 DuckDB 查询作答。已核对模型、隐私和局限。",
    "twitterDescription": "dux 评测：免费 MIT 的 DuckDB 桌面应用，用本地 AI 模型回答关于数据文件的问题，据项目介绍无遥测。已核对来源，未实际测试。",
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
    "leadAnswerBlock": "**dux 是 DuckDB Foundation 推出的免费 MIT 许可桌面应用，由你自己电脑上的模型用 DuckDB 查询回答关于数据文件的自然语言问题；据项目介绍，你的数据、问题和答案不会离开电脑，应用也没有遥测。** 模型需另行下载，约 2.7 GB 起，内存低于 16 GB 的电脑上应用不会提供模型。本文依据代码仓库和基金会网站，未做实际测试。",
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
        "label": "功能概览",
        "anchor": "what-is-dux"
      },
      {
        "label": "版本与 AI",
        "anchor": "ask-mode-and-model"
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
          "**Ask 模式需要不含在下载包中的模型文件，应用会提供适合你电脑的模型。** 据 README，模型运行在辅助进程中，编写在只读事务中执行、并限制行数和时间的 DuckDB 查询，你也可以导入自己的 GGUF 文件。",
          "PromptQuorum 没有安装 dux，也没有用它运行模型。"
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
      "privacy": {
        "id": "privacy",
        "title": "隐私与限制",
        "content": [
          "**据项目介绍，应用对你数据所做的一切都发生在你的电脑上，没有遥测、分析、崩溃报告或账号。** README 随后列出了会用到网络的情形。"
        ],
        "items": [
          "点击 Download 时，模型从 Hugging Face 下载；请求包含应用名称和版本，文件用 SHA-256 校验。",
          "更新检查约每天一次发往 GitHub，可在设置中关闭；更新只有在你同意且签名有效时才会安装。",
          "DuckDB 扩展和远程文件（https、s3）只在查询需要时才获取；请求包含 DuckDB 名称、版本和电脑类型，远程预览可设为“Ask first”或“Off”。",
          "PromptQuorum 没有检查网络流量，也没有验证这些说法。"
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
          "需要注意：项目自称预览版；Windows 版较新，缺少部分 Mac 版功能；Ask 需要 16 GB 内存和数 GB 的模型下载；据 README，Windows 上的小模型更容易写错查询；且没有实际测试。"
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
  pt: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/dux-review-hero-pt.webp",
    "title": "Análise do dux: app de desktop do DuckDB com modelo de IA local para perguntar sobre seus dados",
    "seoTitle": "Análise do dux: IA local para seus arquivos de dados, DuckDB",
    "intro": "O dux é um app de desktop gratuito com licença MIT da DuckDB Foundation para ver e analisar seus próprios arquivos de dados. Você faz perguntas em linguagem natural e um modelo no seu computador responde com consultas do DuckDB; na mesma janela também dá para escrever SQL ou usar a linha de comando do DuckDB. Segundo o projeto, nada sai do seu computador e o app não tem telemetria. Esta análise cobre o modelo, a privacidade e os limites.",
    "metaDescription": "O dux é um app de desktop MIT gratuito da DuckDB Foundation: pergunte sobre arquivos CSV, Parquet ou Excel e um modelo de IA local responde com consultas do DuckDB. Modelo, privacidade e limites conferidos.",
    "twitterDescription": "Análise do dux: app de desktop MIT do DuckDB que responde perguntas sobre seus arquivos de dados com um modelo de IA local, sem telemetria segundo o projeto. Fontes conferidas, sem teste prático.",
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
    "leadAnswerBlock": "**O dux é um app de desktop gratuito com licença MIT da DuckDB Foundation em que um modelo do seu próprio computador responde com consultas do DuckDB a perguntas em linguagem natural sobre seus arquivos de dados; segundo o projeto, seus dados, perguntas e respostas nunca saem do computador e o app não tem telemetria.** O modelo é um download separado, a partir de cerca de 2,7 GB, e o app não oferece nenhum em computadores com menos de 16 GB de memória. Esta análise se baseia no repositório e no site da fundação, não em testes práticos.",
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
        "label": "O que faz",
        "anchor": "what-is-dux"
      },
      {
        "label": "Edições e IA",
        "anchor": "ask-mode-and-model"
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
          "**O modo Ask precisa de um arquivo de modelo que não faz parte do download; o app oferece um adequado ao seu computador.** Segundo o README, o modelo roda em um processo auxiliar, escreve consultas do DuckDB executadas em uma transação somente leitura com limites de linhas e de tempo, e você pode importar seu próprio arquivo GGUF.",
          "O PromptQuorum não instalou o dux nem rodou um modelo com ele."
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
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e limites",
        "content": [
          "**Segundo o projeto, tudo que o app faz com seus dados acontece no seu computador, sem telemetria, análises, relatórios de falhas nem conta.** O README lista então o que usa a rede."
        ],
        "items": [
          "O download do modelo vem do Hugging Face quando você clica em Download; a solicitação leva o nome e a versão do app e o arquivo é verificado por SHA-256.",
          "As verificações de atualização vão ao GitHub cerca de uma vez por dia e podem ser desativadas nas configurações; atualizações só são instaladas com seu aval e se forem assinadas.",
          "Extensões do DuckDB e arquivos remotos (https, s3) só são buscados quando uma consulta precisa deles; a solicitação indica o DuckDB, a versão e o tipo de computador, e a prévia remota pode ficar em \"Ask first\" ou \"Off\".",
          "O PromptQuorum não inspecionou o tráfego de rede nem verificou essas afirmações."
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
          "As ressalvas: o projeto o chama de prévia, a versão para Windows é mais nova e não tem alguns recursos do Mac, o Ask exige 16 GB de memória e um download de vários gigabytes, o modelo pequeno do Windows erra mais consultas segundo o README e não foi testado na prática."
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
  ar: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/dux-review-hero-ar.webp",
    "title": "مراجعة dux: تطبيق DuckDB لسطح المكتب مع نموذج ذكاء اصطناعي محلي للاستعلام عن بياناتك",
    "seoTitle": "مراجعة dux: ذكاء اصطناعي محلي لملفات بياناتك مع DuckDB",
    "intro": "dux تطبيق سطح مكتب مجاني برخصة MIT من مؤسسة DuckDB لعرض ملفات بياناتك وتحليلها. تطرح أسئلة بلغة عادية فيجيب نموذج على حاسوبك باستعلامات DuckDB؛ ويمكنك في النافذة نفسها كتابة SQL أو استخدام سطر أوامر DuckDB. بحسب المشروع لا يغادر شيء حاسوبك ولا يوجد قياس عن بُعد. تغطي المراجعة النموذج والخصوصية والحدود.",
    "metaDescription": "dux تطبيق سطح مكتب مجاني برخصة MIT من مؤسسة DuckDB: اطرح أسئلة عن ملفات CSV أو Parquet أو Excel فيجيب نموذج ذكاء اصطناعي محلي باستعلامات DuckDB. تم فحص النموذج والخصوصية والحدود.",
    "twitterDescription": "مراجعة dux: تطبيق DuckDB مجاني برخصة MIT يجيب عن أسئلة ملفات بياناتك بنموذج ذكاء اصطناعي محلي، دون قياس عن بُعد بحسب المشروع. المصادر مفحوصة دون اختبار عملي.",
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
    "leadAnswerBlock": "**dux تطبيق سطح مكتب مجاني برخصة MIT من مؤسسة DuckDB يجيب فيه نموذج على حاسوبك نفسه عن أسئلة بلغة عادية حول ملفات بياناتك باستعلامات DuckDB؛ وبحسب المشروع لا تغادر بياناتك وأسئلتك وإجاباتك الحاسوب ولا يوجد قياس عن بُعد.** النموذج تنزيل منفصل يبدأ من نحو 2.7 جيجابايت، ولا يعرض التطبيق أي نموذج على الحواسيب ذات الذاكرة الأقل من 16 جيجابايت. تستند المراجعة إلى المستودع وموقع المؤسسة، لا إلى اختبار عملي.",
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
        "label": "ما الذي يفعله",
        "anchor": "what-is-dux"
      },
      {
        "label": "الإصدارات والذكاء",
        "anchor": "ask-mode-and-model"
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
          "**يحتاج وضع Ask إلى ملف نموذج ليس جزءًا من التنزيل، ويعرض التطبيق ما يناسب حاسوبك.** بحسب README يعمل النموذج في عملية مساعدة ويكتب استعلامات DuckDB تُنفَّذ في معاملة للقراءة فقط مع حدود للصفوف والوقت، ويمكنك استيراد ملف GGUF خاص بك.",
          "لم تثبّت PromptQuorum تطبيق dux ولم تشغّل نموذجًا به."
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
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية والحدود",
        "content": [
          "**بحسب المشروع يحدث كل ما يفعله التطبيق ببياناتك على حاسوبك، دون قياس عن بُعد أو تحليلات أو تقارير أعطال أو حساب.** ثم يسرد README ما يستخدم الشبكة."
        ],
        "items": [
          "يأتي تنزيل النموذج من Hugging Face عند الضغط على Download؛ ويحمل الطلب اسم التطبيق وإصداره، ويُتحقق من الملف بـ SHA-256.",
          "تذهب فحوص التحديث إلى GitHub مرة يوميًا تقريبًا ويمكن إيقافها من الإعدادات؛ ولا تُثبَّت التحديثات إلا بموافقتك وإذا كانت موقّعة.",
          "لا تُجلب إضافات DuckDB والملفات البعيدة (https وs3) إلا عندما يحتاج إليها استعلام؛ ويذكر الطلب DuckDB وإصداره ونوع الحاسوب، ويمكن ضبط المعاينة البعيدة على «Ask first» أو «Off».",
          "لم تفحص PromptQuorum حركة الشبكة ولم تتحقق من هذه الأقوال."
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
          "التحفظات: يصفه المشروع بأنه نسخة تجريبية، ونسخة Windows أحدث وينقصها بعض ميزات Mac، ويتطلب Ask ذاكرة 16 جيجابايت وتنزيل نموذج بعدة جيجابايت، وبحسب README يخطئ نموذج Windows الصغير أكثر في الاستعلامات، ولم يُختبر عمليًا."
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
  ko: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/dux-review-hero-ko.webp",
    "title": "dux 리뷰: 데이터에 질문할 수 있는 로컬 AI 모델을 갖춘 DuckDB 데스크톱 앱",
    "seoTitle": "dux 리뷰: 데이터 파일용 로컬 AI, DuckDB 앱",
    "intro": "dux는 DuckDB Foundation이 만든 무료 MIT 라이선스 데스크톱 앱으로, 내 데이터 파일을 보고 분석하는 도구입니다. 자연어로 질문하면 내 컴퓨터의 모델이 DuckDB 쿼리로 답하고, 같은 창에서 SQL을 쓰거나 DuckDB 명령줄을 쓸 수도 있습니다. 프로젝트에 따르면 데이터는 컴퓨터 밖으로 나가지 않고 텔레메트리도 없습니다. 이 리뷰는 모델, 개인정보, 한계를 다룹니다.",
    "metaDescription": "dux는 DuckDB Foundation의 무료 MIT 데스크톱 앱으로, CSV, Parquet, Excel 파일에 질문하면 로컬 AI 모델이 DuckDB 쿼리로 답합니다. 모델, 개인정보, 한계를 확인했습니다.",
    "twitterDescription": "dux 리뷰: 데이터 파일에 대한 질문에 로컬 AI 모델로 답하는 무료 MIT DuckDB 데스크톱 앱, 프로젝트에 따르면 텔레메트리 없음. 출처 확인, 직접 테스트하지 않았습니다.",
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
    "leadAnswerBlock": "**dux는 DuckDB Foundation이 만든 무료 MIT 라이선스 데스크톱 앱으로, 내 컴퓨터의 모델이 데이터 파일에 대한 자연어 질문에 DuckDB 쿼리로 답합니다. 프로젝트에 따르면 데이터, 질문, 답변은 컴퓨터 밖으로 나가지 않고 텔레메트리도 없습니다.** 모델은 별도 다운로드로 약 2.7 GB부터이며, 메모리가 16 GB 미만인 컴퓨터에서는 앱이 모델을 제안하지 않습니다. 이 리뷰는 저장소와 재단 웹사이트를 근거로 했으며 직접 테스트하지 않았습니다.",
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
        "label": "하는 일",
        "anchor": "what-is-dux"
      },
      {
        "label": "에디션과 AI",
        "anchor": "ask-mode-and-model"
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
          "**Ask 모드에는 다운로드에 포함되지 않은 모델 파일이 필요하며, 앱이 내 컴퓨터에 맞는 모델을 제안합니다.** README에 따르면 모델은 보조 프로세스에서 실행되고, 행 수와 시간에 제한이 있는 읽기 전용 트랜잭션에서 실행되는 DuckDB 쿼리를 쓰며, 가지고 있는 GGUF 파일을 가져올 수도 있습니다.",
          "PromptQuorum은 dux를 설치하지 않았고 모델도 실행하지 않았습니다."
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
      "privacy": {
        "id": "privacy",
        "title": "개인정보와 한계",
        "content": [
          "**프로젝트에 따르면 앱이 데이터로 하는 모든 일은 내 컴퓨터에서 이루어지며, 텔레메트리, 분석, 충돌 보고, 계정이 없습니다.** README는 이어서 네트워크를 쓰는 경우를 나열합니다."
        ],
        "items": [
          "Download를 누르면 모델이 Hugging Face에서 내려받아지며, 요청에는 앱 이름과 버전이 담기고 파일은 SHA-256으로 검증됩니다.",
          "업데이트 확인은 하루에 한 번 정도 GitHub로 가며 설정에서 끌 수 있고, 업데이트는 동의했고 서명된 경우에만 설치됩니다.",
          "DuckDB 확장과 원격 파일(https, s3)은 쿼리가 필요로 할 때만 가져오며, 요청에는 DuckDB 이름과 버전, 컴퓨터 종류가 담기고 원격 미리보기는 「Ask first」나 「Off」로 설정할 수 있습니다.",
          "PromptQuorum은 네트워크 트래픽을 검사하지 않았고 이 설명들을 검증하지 않았습니다."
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
          "유의할 점은 다음과 같습니다. 프로젝트가 프리뷰라고 밝히고, Windows 버전은 더 새롭고 Mac 기능 일부가 없으며, Ask에는 메모리 16 GB와 수 GB의 모델 다운로드가 필요하고, README에 따르면 Windows의 작은 모델은 쿼리를 더 자주 틀리며, 직접 테스트하지 않았습니다."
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
  },
}
