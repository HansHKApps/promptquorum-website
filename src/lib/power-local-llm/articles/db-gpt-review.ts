// DB-GPT Review: open-source agentic data assistant (eosphoros-ai)
// Sources read 2026-12-25; no hands-on testing. No pictures (owner rule 2026-12-25). No founder badge.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "originalSource": "http://docs.dbgpt.cn",
    "nugget": {
      "angle": "no built-in login",
      "fact": "The project disclaimer says it intentionally did not integrate any user login, authentication or authorization mechanism.",
      "sourceUrl": "https://github.com/eosphoros-ai/DB-GPT/blob/main/DISCKAIMER.md",
      "readDate": "2026-12-25"
    },
    "title": "DB-GPT Has No Built-In Login: Check Before You Deploy",
    "seoTitle": "DB-GPT Has No Built-In Login: Check Before Deploying",
    "intro": "DB-GPT is an open-source data assistant from the eosphoros-ai organization that connects databases, writes queries and builds reports and dashboards with AI agents. Release 0.8.3 is dated 17 November 2026. This review rests on the README, documentation, disclaimer and configuration files; PromptQuorum has not installed or tested DB-GPT.",
    "metaDescription": "DB-GPT review: an open-source data agent for your databases. Its disclaimer says there is no login, and local models need their own configuration.",
    "twitterDescription": "DB-GPT review: a self-hosted data agent. Check the missing login and the model setup before you connect a database.",
    "audience": "Analysts and developers who want a self-hosted assistant for database questions and need to know the security and model defaults.",
    "readTime": "6 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "DB-GPT review",
    "targetKeywords": [
      "DB-GPT review",
      "DB-GPT install",
      "DB-GPT Ollama",
      "text to SQL open source",
      "self-hosted data agent",
      "DB-GPT security"
    ],
    "current_models_mentioned": [
      "Ollama",
      "vLLM",
      "llama.cpp"
    ],
    "current_hardware_mentioned": [
      "NVIDIA GPU",
      "CPU"
    ],
    "leadAnswerBlock": "**DB-GPT is an open-source agent that turns data questions into queries, reports and dashboards on your own server.** **Its disclaimer says there is no built-in login, so put access control in front of it.**",
    "quickAnswerTop": {
      "en": {
        "question": "Can DB-GPT run with local models?",
        "answer": "Yes. The repository has configurations for Ollama, vLLM and llama.cpp. The installer profiles named in the script are built around cloud provider API keys, so local use is a separate configuration.",
        "bullets": [
          "Web interface on port 5670 by default.",
          "MIT licence for the code.",
          "Connects to database servers and files.",
          "Installer script for macOS and Linux."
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
        "label": "Before You Install DB-GPT",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is DB-GPT?",
        "anchor": "what-is-db-gpt"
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
        "label": "Features Confirmed by the Sources",
        "anchor": "key-features"
      },
      {
        "label": "Data Flow and Privacy",
        "anchor": "privacy"
      },
      {
        "label": "Who Should Use It",
        "anchor": "who-should-use"
      },
      {
        "label": "What We Could Not Verify",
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
            "text": "DB-GPT is a self-hosted data assistant that lets AI agents query your databases and prepare reports."
          },
          {
            "type": "plain-terms",
            "text": "You connect a database, ask a question in plain language, and review the query, chart or report it produces."
          }
        ],
        "items": [
          "Latest release: 0.8.3, dated 17 November 2026, last commit on 23 December 2026, so no stale-project warning applies.",
          "Price: free under the MIT licence.",
          "Data sources: the README names MySQL, PostgreSQL, SQLite, DuckDB, ClickHouse and Oracle among others.",
          "Hardware: the docs suggest 4 CPU cores and 8 GB RAM for hosted models, and a GPU with 24 GB or more for local models.",
          "Safety: the README says local execution is not container isolation."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Based on repository sources read on 25 December 2026. PromptQuorum has not installed or tested DB-GPT."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install DB-GPT",
        "content": "**Treat DB-GPT as a service with access to your data and secure it accordingly.**",
        "items": [
          "Not said up front: the [disclaimer](https://github.com/eosphoros-ai/DB-GPT/blob/main/DISCKAIMER.md) says the project intentionally has no user login, authentication or authorization, and recommends adding your own for production.",
          "Known limit: a catalogue entry for a data source is not proof of a working connection; drivers and credentials must be present.",
          "Be careful: the Ollama example configuration binds the web server to 0.0.0.0 and ships a placeholder encryption key that you should change.",
          "Alternatives: [Wren AI](/power-local-llm/wren-ai-review), [Chat2DB](/power-local-llm/chat2db-review) or [Dux](/power-local-llm/dux-review).",
          "What this page adds: the access-control point and the local-model route in one place."
        ],
        "note": "This page is not a security audit."
      },
      "overview": {
        "id": "what-is-db-gpt",
        "title": "What Is DB-GPT?",
        "content": [
          "**DB-GPT brings data connections, business definitions, expert skills and agent workflows together.** The README describes query tables, charts, analytical reports and editable dashboards as outputs.",
          "It is published at [eosphoros-ai/DB-GPT](https://github.com/eosphoros-ai/DB-GPT), with documentation at [docs.dbgpt.cn](http://docs.dbgpt.cn)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**The README offers an installer script, PyPI and source builds.**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "Installer (macOS, Linux)",
            "How to get it": "`curl -fsSL https://raw.githubusercontent.com/eosphoros-ai/DB-GPT/main/scripts/install/install.sh -o install.sh`, `less install.sh`, `bash install.sh`"
          },
          {
            "Option": "PyPI",
            "How to get it": "`pip install dbgpt-app` then `dbgpt start`, Python 3.10 or newer"
          },
          {
            "Option": "Docker Compose",
            "How to get it": "A compose file is in the repository; its example uses a SiliconFlow key"
          },
          {
            "Option": "Website",
            "How to get it": "[docs.dbgpt.cn](http://docs.dbgpt.cn)"
          },
          {
            "Option": "Source code",
            "How to get it": "[GitHub](https://github.com/eosphoros-ai/DB-GPT)"
          }
        ],
        "note": "Read the script before running it, as the README itself advises."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Requirements",
        "content": [
          "**Requirements depend on where the model runs.**"
        ],
        "columns": [
          "Item",
          "What the sources say"
        ],
        "rows": [
          {
            "Item": "Hosted model",
            "What the sources say": "4 CPU cores and 8 GB RAM, no GPU"
          },
          {
            "Item": "Local model",
            "What the sources say": "8 CPU cores, 32 GB RAM and a 24 GB GPU or larger per the docs"
          },
          {
            "Item": "Python",
            "What the sources say": "3.10 or newer for the PyPI route"
          },
          {
            "Item": "Database access",
            "What the sources say": "Drivers and credentials for your source"
          }
        ],
        "note": "The figures are the documentation's guidance, not measurements."
      },
      "features": {
        "id": "key-features",
        "title": "Features Confirmed by the Sources",
        "content": [
          "**The points below come from the project's documentation and were not tested.**"
        ],
        "items": [
          "**Semantic center.** Keeps metric definitions and table meanings with published versions.",
          "**Plugins and skills.** Experts for queries, analysis, SQL optimization and finance.",
          "**Dashboards.** Plan, generate and edit, with review before changes apply.",
          "**Workflows.** A visual editor for agent steps and branches.",
          "**Scheduled tasks.** Repeat work or refresh results while the services stay online."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**Where prompts and data go depends on the model you configure.** A local provider keeps model calls on your own machine; a cloud provider receives the prompt and whatever data the agent includes.",
          "The README recommends read-only, least-privilege database credentials and independent review of important numbers. The installer script states it collects no telemetry."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "These are project statements; PromptQuorum did not inspect network traffic."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Who Should Use It",
        "items": [
          "**Data teams** who can operate a server and add their own login layer.",
          "**Developers** building data applications on an agent framework.",
          "**Analysts with a GPU** who want local models on sensitive data."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "What We Could Not Verify",
        "items": [
          "**Answer accuracy.** Generated SQL and reports were not checked.",
          "**Isolation.** Sandbox behaviour was not tested.",
          "**Network traffic.** The telemetry statement was not verified."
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
            "App": "[Wren AI](/power-local-llm/wren-ai-review)",
            "Platforms": "Self-hosted",
            "Price / license": "Open core / Apache-2.0",
            "Key difference": "Semantic layer and CLI for your own AI agents"
          },
          {
            "App": "[Chat2DB](/power-local-llm/chat2db-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / license": "Freemium / source-available",
            "Key difference": "SQL client with an AI assistant"
          },
          {
            "App": "[Dux](/power-local-llm/dux-review)",
            "Platforms": "Mac, Windows",
            "Price / license": "Free / MIT",
            "Key difference": "Desktop app that asks local questions of data files"
          }
        ],
        "note": "None of these was tested against DB-GPT."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is DB-GPT safe to expose to the internet?",
            "a": "Not without protection: the project states there is no built-in login, so use an authentication service and network limits."
          },
          {
            "q": "Does DB-GPT need a GPU?",
            "a": "Not for hosted models. For local models the documentation suggests a 24 GB GPU or larger."
          },
          {
            "q": "Which web address does it use?",
            "a": "The README opens the interface at localhost port 5670 after the server starts."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "DB-GPT suits teams that want a broad data-agent platform on their own infrastructure and can secure it themselves. Add login and use read-only database accounts before connecting real data. PromptQuorum ran no tests."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[DB-GPT documentation](http://docs.dbgpt.cn) — read on 25 December 2026",
          "[DB-GPT README](https://github.com/eosphoros-ai/DB-GPT) — read on 25 December 2026",
          "[Disclaimer](https://github.com/eosphoros-ai/DB-GPT/blob/main/DISCKAIMER.md) — read on 25 December 2026",
          "[Ollama configuration](https://github.com/eosphoros-ai/DB-GPT/blob/main/configs/dbgpt-proxy-ollama.toml) — read on 25 December 2026",
          "[Installation from source (hardware)](https://github.com/eosphoros-ai/DB-GPT/blob/main/docs/docs/installation/sourcecode.md) — read on 25 December 2026",
          "[Installer script](https://github.com/eosphoros-ai/DB-GPT/blob/main/scripts/install/install.sh) — read on 25 December 2026",
          "[Release v0.8.3](https://github.com/eosphoros-ai/DB-GPT/releases/tag/v0.8.3) — read on 25 December 2026"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Wren AI Review](/power-local-llm/wren-ai-review) — Semantic layer and CLI for your own AI agents",
          "[Chat2DB Review](/power-local-llm/chat2db-review) — SQL client with an AI assistant",
          "[Dux Review](/power-local-llm/dux-review) — Desktop app that asks local questions of data files",
          "[Local LLM Software Directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "DB-GPT Has No Built-In Login: Check Before Deploying",
      "description": "DB-GPT review: an open-source data agent for your databases. Its disclaimer says there is no login, and local models need their own configuration.",
      "url": "https://www.promptquorum.com/power-local-llm/db-gpt-review",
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
      "audience": {
        "@type": "Audience",
        "audienceType": "Analysts and developers who want a self-hosted assistant for database questions and need to know the security and model defaults."
      },
      "about": [
        {
          "@type": "Thing",
          "name": "DB-GPT"
        },
        {
          "@type": "Thing",
          "name": "Text-to-SQL"
        },
        {
          "@type": "Thing",
          "name": "Data assistant"
        },
        {
          "@type": "Thing",
          "name": "Self-hosted software"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/db-gpt-review"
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
          "name": "DB-GPT Review",
          "item": "https://www.promptquorum.com/power-local-llm/db-gpt-review"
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
    "theme": "Local AI Agents & Tool Use",
    "title": "DB-GPT ohne eigenen Login: vor dem Einsatz prüfen",
    "seoTitle": "DB-GPT ohne eigenen Login: vor dem Einsatz prüfen",
    "intro": "DB-GPT ist ein Open-Source-Datenassistent der Organisation eosphoros-ai, der Datenbanken anbindet, Abfragen schreibt und mit KI-Agenten Berichte und Dashboards erstellt. Version 0.8.3 ist vom 17. November 2026. Grundlage sind README, Dokumentation, Haftungsausschluss und Konfigurationsdateien; PromptQuorum hat DB-GPT nicht installiert oder getestet.",
    "metaDescription": "DB-GPT-Rezension: Open-Source-Datenagent für eigene Datenbanken. Laut Disclaimer ohne Login; lokale Modelle brauchen eine eigene Konfiguration.",
    "twitterDescription": "DB-GPT-Rezension: selbst gehosteter Datenagent. Fehlenden Login und Modell-Setup vor der Datenbankanbindung prüfen.",
    "audience": "Analysten und Entwickler, die einen selbst gehosteten Assistenten für Datenbankfragen wollen und Sicherheits- und Modellvorgaben kennen müssen.",
    "readTime": "6 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "DB-GPT Rezension",
    "targetKeywords": [
      "DB-GPT Rezension",
      "DB-GPT installieren",
      "DB-GPT Ollama",
      "Text-to-SQL Open Source",
      "selbst gehosteter Datenagent",
      "DB-GPT Sicherheit"
    ],
    "current_models_mentioned": [
      "Ollama",
      "vLLM",
      "llama.cpp"
    ],
    "current_hardware_mentioned": [
      "NVIDIA GPU",
      "CPU"
    ],
    "leadAnswerBlock": "**DB-GPT ist ein Open-Source-Agent, der Datenfragen auf Ihrem Server in Abfragen, Berichte und Dashboards verwandelt.** **Laut Haftungsausschluss gibt es keinen eingebauten Login; setzen Sie daher eine Zugriffskontrolle davor.**",
    "quickAnswerTop": {
      "de": {
        "question": "Läuft DB-GPT mit lokalen Modellen?",
        "answer": "Ja. Das Repository enthält Konfigurationen für Ollama, vLLM und llama.cpp. Die im Installationsskript genannten Profile setzen auf API-Schlüssel von Cloud-Anbietern; lokal ist also eine eigene Konfiguration.",
        "bullets": [
          "Weboberfläche standardmäßig auf Port 5670.",
          "MIT-Lizenz für den Code.",
          "Anbindung an Datenbankserver und Dateien.",
          "Installationsskript für macOS und Linux."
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
        "label": "Bevor Sie DB-GPT installieren",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist DB-GPT?",
        "anchor": "what-is-db-gpt"
      },
      {
        "label": "Bezugsquellen",
        "anchor": "get-it"
      },
      {
        "label": "Anforderungen",
        "anchor": "requirements"
      },
      {
        "label": "Von den Quellen belegte Funktionen",
        "anchor": "key-features"
      },
      {
        "label": "Datenfluss und Datenschutz",
        "anchor": "privacy"
      },
      {
        "label": "Für wen geeignet",
        "anchor": "who-should-use"
      },
      {
        "label": "Was wir nicht prüfen konnten",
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
            "text": "DB-GPT ist ein selbst gehosteter Datenassistent, in dem KI-Agenten Ihre Datenbanken abfragen und Berichte vorbereiten."
          },
          {
            "type": "plain-terms",
            "text": "Sie verbinden eine Datenbank, fragen in normaler Sprache und prüfen die erzeugte Abfrage, das Diagramm oder den Bericht."
          }
        ],
        "items": [
          "Neueste Version 0.8.3 vom 17. November 2026, letzter Commit am 23. Dezember 2026, daher keine Warnung zu veralteten Projekten.",
          "Preis: kostenlos unter MIT-Lizenz.",
          "Datenquellen: das README nennt unter anderem MySQL, PostgreSQL, SQLite, DuckDB, ClickHouse und Oracle.",
          "Hardware: Die Doku empfiehlt 4 CPU-Kerne und 8 GB RAM für gehostete Modelle und eine GPU ab 24 GB für lokale Modelle.",
          "Sicherheit: Laut README ist lokale Ausführung keine Container-Isolation."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Grundlage sind Repository-Quellen, gelesen am 25. Dezember 2026. PromptQuorum hat DB-GPT nicht installiert oder getestet."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Bevor Sie DB-GPT installieren",
        "content": "**Behandeln Sie DB-GPT wie einen Dienst mit Zugriff auf Ihre Daten und sichern Sie ihn entsprechend.**",
        "items": [
          "Nicht vorab gesagt: Laut [Haftungsausschluss](https://github.com/eosphoros-ai/DB-GPT/blob/main/DISCKAIMER.md) hat das Projekt bewusst keinen Benutzer-Login, keine Authentifizierung oder Autorisierung und empfiehlt für die Produktion eine eigene Lösung.",
          "Bekannte Grenze: Ein Eintrag im Datenquellenkatalog belegt keine funktionierende Verbindung; Treiber und Zugangsdaten müssen vorhanden sein.",
          "Vorsicht: Die Ollama-Beispielkonfiguration bindet den Webserver an 0.0.0.0 und enthält einen Platzhalter-Schlüssel, den Sie ändern sollten.",
          "Alternativen: [Wren AI](/de/power-local-llm/wren-ai-review), [Chat2DB](/de/power-local-llm/chat2db-review) oder [Dux](/de/power-local-llm/dux-review).",
          "Was diese Seite ergänzt: Zugriffskontrolle und den Weg zu lokalen Modellen an einer Stelle."
        ],
        "note": "Diese Seite ist kein Sicherheitsaudit."
      },
      "overview": {
        "id": "what-is-db-gpt",
        "title": "Was ist DB-GPT?",
        "content": [
          "**DB-GPT verbindet Datenquellen, Geschäftsdefinitionen, Experten-Skills und Agenten-Workflows.** Als Ergebnisse nennt das README Abfragetabellen, Diagramme, Analyseberichte und bearbeitbare Dashboards.",
          "Veröffentlicht unter [eosphoros-ai/DB-GPT](https://github.com/eosphoros-ai/DB-GPT), Dokumentation auf [docs.dbgpt.cn](http://docs.dbgpt.cn)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquellen",
        "content": [
          "**Das README bietet ein Installationsskript, PyPI und den Bau aus dem Quellcode.**"
        ],
        "columns": [
          "Option",
          "So erhalten Sie es"
        ],
        "rows": [
          {
            "Option": "Installer (macOS, Linux)",
            "So erhalten Sie es": "`curl -fsSL https://raw.githubusercontent.com/eosphoros-ai/DB-GPT/main/scripts/install/install.sh -o install.sh`, `less install.sh`, `bash install.sh`"
          },
          {
            "Option": "PyPI",
            "So erhalten Sie es": "`pip install dbgpt-app`, dann `dbgpt start`, Python 3.10 oder neuer"
          },
          {
            "Option": "Docker Compose",
            "So erhalten Sie es": "Eine Compose-Datei liegt im Repository; ihr Beispiel nutzt einen SiliconFlow-Schlüssel"
          },
          {
            "Option": "Website",
            "So erhalten Sie es": "[docs.dbgpt.cn](http://docs.dbgpt.cn)"
          },
          {
            "Option": "Quellcode",
            "So erhalten Sie es": "[GitHub](https://github.com/eosphoros-ai/DB-GPT)"
          }
        ],
        "note": "Lesen Sie das Skript vor dem Ausführen, wie es das README selbst rät."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Anforderungen",
        "content": [
          "**Die Anforderungen hängen davon ab, wo das Modell läuft.**"
        ],
        "columns": [
          "Punkt",
          "Was die Quellen sagen"
        ],
        "rows": [
          {
            "Punkt": "Gehostetes Modell",
            "Was die Quellen sagen": "4 CPU-Kerne und 8 GB RAM, keine GPU"
          },
          {
            "Punkt": "Lokales Modell",
            "Was die Quellen sagen": "laut Doku 8 CPU-Kerne, 32 GB RAM und eine GPU ab 24 GB"
          },
          {
            "Punkt": "Python",
            "Was die Quellen sagen": "3.10 oder neuer für PyPI"
          },
          {
            "Punkt": "Datenbankzugriff",
            "Was die Quellen sagen": "Treiber und Zugangsdaten für Ihre Quelle"
          }
        ],
        "note": "Die Werte sind Empfehlungen der Dokumentation, keine Messungen."
      },
      "features": {
        "id": "key-features",
        "title": "Von den Quellen belegte Funktionen",
        "content": [
          "**Die folgenden Punkte stammen aus der Projektdokumentation und wurden nicht getestet.**"
        ],
        "items": [
          "**Semantic Center.** Pflegt Kennzahlen und Tabellenbedeutungen mit veröffentlichten Versionen.",
          "**Plugins und Skills.** Experten für Abfragen, Analyse, SQL-Optimierung und Finanzen.",
          "**Dashboards.** Planen, erzeugen und bearbeiten, mit Prüfung vor der Übernahme.",
          "**Workflows.** Ein visueller Editor für Agentenschritte und Verzweigungen.",
          "**Geplante Aufgaben.** Wiederholen Arbeiten, solange die Dienste online bleiben."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Wohin Prompts und Daten gehen, hängt vom konfigurierten Modell ab.** Ein lokaler Anbieter hält Modellaufrufe auf Ihrem Rechner; ein Cloud-Anbieter erhält den Prompt und die vom Agenten mitgegebenen Daten.",
          "Das README empfiehlt lesende Datenbankkonten mit minimalen Rechten und eine unabhängige Prüfung wichtiger Zahlen. Das Installationsskript gibt an, keine Telemetrie zu erheben."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Das sind Angaben des Projekts; PromptQuorum hat den Netzwerkverkehr nicht geprüft."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Für wen geeignet",
        "items": [
          "**Datenteams,** die einen Server betreiben und einen eigenen Login ergänzen können.",
          "**Entwickler** von Datenanwendungen auf einem Agenten-Framework.",
          "**Analysten mit GPU,** die lokale Modelle für sensible Daten wollen."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Was wir nicht prüfen konnten",
        "items": [
          "**Antwortqualität.** Erzeugtes SQL und Berichte wurden nicht geprüft.",
          "**Isolation.** Das Sandbox-Verhalten wurde nicht getestet.",
          "**Netzwerkverkehr.** Die Telemetrie-Angabe wurde nicht verifiziert."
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
          "Wesentlicher Unterschied"
        ],
        "rows": [
          {
            "App": "[Wren AI](/de/power-local-llm/wren-ai-review)",
            "Plattformen": "Self-hosted",
            "Preis / Lizenz": "Open Core / Apache-2.0",
            "Wesentlicher Unterschied": "Semantische Schicht und CLI für eigene KI-Agenten"
          },
          {
            "App": "[Chat2DB](/de/power-local-llm/chat2db-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Freemium / Quellcode einsehbar",
            "Wesentlicher Unterschied": "SQL-Client mit KI-Assistent"
          },
          {
            "App": "[Dux](/de/power-local-llm/dux-review)",
            "Plattformen": "Mac, Windows",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wesentlicher Unterschied": "Desktop-App für lokale Fragen an Datendateien"
          }
        ],
        "note": "Keines davon wurde gegen DB-GPT getestet."
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Kann DB-GPT ins Internet gestellt werden?",
            "a": "Nicht ohne Schutz: Laut Projekt gibt es keinen eingebauten Login, also Authentifizierungsdienst und Netzwerkgrenzen nutzen."
          },
          {
            "q": "Braucht DB-GPT eine GPU?",
            "a": "Nicht für gehostete Modelle. Für lokale Modelle empfiehlt die Dokumentation eine GPU ab 24 GB."
          },
          {
            "q": "Welche Webadresse nutzt es?",
            "a": "Laut README läuft die Oberfläche nach dem Serverstart auf localhost, Port 5670."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "DB-GPT passt zu Teams, die eine breite Datenagenten-Plattform auf eigener Infrastruktur wollen und sie selbst absichern können. Ergänzen Sie einen Login und nutzen Sie lesende Datenbankkonten, bevor Sie echte Daten anbinden. PromptQuorum hat nichts getestet."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[DB-GPT documentation](http://docs.dbgpt.cn) — gelesen am 25. Dezember 2026",
          "[DB-GPT README](https://github.com/eosphoros-ai/DB-GPT) — gelesen am 25. Dezember 2026",
          "[Disclaimer](https://github.com/eosphoros-ai/DB-GPT/blob/main/DISCKAIMER.md) — gelesen am 25. Dezember 2026",
          "[Ollama configuration](https://github.com/eosphoros-ai/DB-GPT/blob/main/configs/dbgpt-proxy-ollama.toml) — gelesen am 25. Dezember 2026",
          "[Installation from source (hardware)](https://github.com/eosphoros-ai/DB-GPT/blob/main/docs/docs/installation/sourcecode.md) — gelesen am 25. Dezember 2026",
          "[Installer script](https://github.com/eosphoros-ai/DB-GPT/blob/main/scripts/install/install.sh) — gelesen am 25. Dezember 2026",
          "[Release v0.8.3](https://github.com/eosphoros-ai/DB-GPT/releases/tag/v0.8.3) — gelesen am 25. Dezember 2026"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Wren AI Rezension](/de/power-local-llm/wren-ai-review) — Semantische Schicht und CLI für eigene KI-Agenten",
          "[Chat2DB Rezension](/de/power-local-llm/chat2db-review) — SQL-Client mit KI-Assistent",
          "[Dux Rezension](/de/power-local-llm/dux-review) — Desktop-App für lokale Fragen an Datendateien",
          "[Verzeichnis für lokale LLM-Software](/de/directory) — alle lokalen KI-Werkzeuge im Überblick."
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
    "theme": "Local AI Agents & Tool Use",
    "title": "DB-GPT no trae login: revísalo antes de desplegar",
    "seoTitle": "DB-GPT no trae login: revísalo antes de desplegar",
    "intro": "DB-GPT es un asistente de datos de código abierto de la organización eosphoros-ai que conecta bases de datos, escribe consultas y crea informes y paneles con agentes de IA. La versión 0.8.3 es del 17 de noviembre de 2026. Se basa en el README, la documentación, el descargo y los archivos de configuración; PromptQuorum no lo ha instalado ni probado.",
    "metaDescription": "Análisis de DB-GPT: agente de datos abierto para tus bases de datos. Según su descargo no tiene login y los modelos locales requieren configuración.",
    "twitterDescription": "DB-GPT: agente de datos autoalojado. Revisa la falta de login y la configuración de modelos antes de conectar una base.",
    "audience": "Analistas y desarrolladores que quieren un asistente autoalojado para preguntas sobre bases de datos y conocer su seguridad y modelos.",
    "readTime": "6 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "DB-GPT análisis",
    "targetKeywords": [
      "DB-GPT análisis",
      "instalar DB-GPT",
      "DB-GPT Ollama",
      "texto a SQL open source",
      "agente de datos autoalojado",
      "DB-GPT seguridad"
    ],
    "current_models_mentioned": [
      "Ollama",
      "vLLM",
      "llama.cpp"
    ],
    "current_hardware_mentioned": [
      "NVIDIA GPU",
      "CPU"
    ],
    "leadAnswerBlock": "**DB-GPT es un agente abierto que convierte preguntas sobre datos en consultas, informes y paneles en tu servidor.** **Su descargo dice que no hay login integrado, así que ponle control de acceso delante.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Puede DB-GPT usar modelos locales?",
        "answer": "Sí. El repositorio incluye configuraciones para Ollama, vLLM y llama.cpp. Los perfiles que nombra el instalador se basan en claves de proveedores en la nube, así que lo local requiere su propia configuración.",
        "bullets": [
          "Interfaz web en el puerto 5670 por defecto.",
          "Licencia MIT para el código.",
          "Conecta con servidores de bases y archivos.",
          "Script de instalación para macOS y Linux."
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
        "label": "Antes de instalar DB-GPT",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es DB-GPT?",
        "anchor": "what-is-db-gpt"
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
        "label": "Funciones confirmadas por las fuentes",
        "anchor": "key-features"
      },
      {
        "label": "Flujo de datos y privacidad",
        "anchor": "privacy"
      },
      {
        "label": "Para quién es",
        "anchor": "who-should-use"
      },
      {
        "label": "Lo que no pudimos verificar",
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
            "text": "DB-GPT es un asistente de datos autoalojado en el que agentes de IA consultan tus bases y preparan informes."
          },
          {
            "type": "plain-terms",
            "text": "Conectas una base, preguntas en lenguaje natural y revisas la consulta, el gráfico o el informe."
          }
        ],
        "items": [
          "Última versión 0.8.3, del 17 de noviembre de 2026, último cambio el 23 de diciembre de 2026: no hay aviso de proyecto parado.",
          "Precio: gratis con licencia MIT.",
          "Fuentes de datos: el README cita MySQL, PostgreSQL, SQLite, DuckDB, ClickHouse y Oracle, entre otras.",
          "Hardware: la documentación sugiere 4 núcleos y 8 GB de RAM para modelos alojados y una GPU de 24 GB o más para locales.",
          "Seguridad: según el README, la ejecución local no es aislamiento en contenedor."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Basado en fuentes del repositorio consultadas el 25 de diciembre de 2026. PromptQuorum no ha instalado ni probado DB-GPT."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar DB-GPT",
        "content": "**Trata DB-GPT como un servicio con acceso a tus datos y protégelo.**",
        "items": [
          "No se dice de entrada: el [descargo](https://github.com/eosphoros-ai/DB-GPT/blob/main/DISCKAIMER.md) afirma que el proyecto no tiene a propósito login, autenticación ni autorización, y recomienda añadirlos en producción.",
          "Límite conocido: que una fuente figure en el catálogo no prueba que conecte; hacen falta controladores y credenciales.",
          "Precaución: la configuración de ejemplo para Ollama expone el servidor web en 0.0.0.0 y trae una clave de cifrado de relleno que conviene cambiar.",
          "Alternativas: [Wren AI](/es/power-local-llm/wren-ai-review), [Chat2DB](/es/power-local-llm/chat2db-review) o [Dux](/es/power-local-llm/dux-review).",
          "Lo que añade esta página: el control de acceso y la vía de modelos locales juntos."
        ],
        "note": "Esta página no es una auditoría de seguridad."
      },
      "overview": {
        "id": "what-is-db-gpt",
        "title": "¿Qué es DB-GPT?",
        "content": [
          "**DB-GPT reúne conexiones de datos, definiciones de negocio, habilidades expertas y flujos de agentes.** El README describe como resultados tablas, gráficos, informes analíticos y paneles editables.",
          "Se publica en [eosphoros-ai/DB-GPT](https://github.com/eosphoros-ai/DB-GPT), con documentación en [docs.dbgpt.cn](http://docs.dbgpt.cn)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "content": [
          "**El README ofrece un instalador, PyPI y compilación desde el código.**"
        ],
        "columns": [
          "Opción",
          "Cómo obtenerlo"
        ],
        "rows": [
          {
            "Opción": "Instalador (macOS, Linux)",
            "Cómo obtenerlo": "`curl -fsSL https://raw.githubusercontent.com/eosphoros-ai/DB-GPT/main/scripts/install/install.sh -o install.sh`, `less install.sh`, `bash install.sh`"
          },
          {
            "Opción": "PyPI",
            "Cómo obtenerlo": "`pip install dbgpt-app` y luego `dbgpt start`, con Python 3.10 o posterior"
          },
          {
            "Opción": "Docker Compose",
            "Cómo obtenerlo": "Hay un archivo compose en el repositorio; su ejemplo usa una clave de SiliconFlow"
          },
          {
            "Opción": "Sitio web",
            "Cómo obtenerlo": "[docs.dbgpt.cn](http://docs.dbgpt.cn)"
          },
          {
            "Opción": "Código fuente",
            "Cómo obtenerlo": "[GitHub](https://github.com/eosphoros-ai/DB-GPT)"
          }
        ],
        "note": "Lee el script antes de ejecutarlo, como aconseja el propio README."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Requisitos",
        "content": [
          "**Los requisitos dependen de dónde corra el modelo.**"
        ],
        "columns": [
          "Aspecto",
          "Qué dicen las fuentes"
        ],
        "rows": [
          {
            "Aspecto": "Modelo alojado",
            "Qué dicen las fuentes": "4 núcleos y 8 GB de RAM, sin GPU"
          },
          {
            "Aspecto": "Modelo local",
            "Qué dicen las fuentes": "según la documentación, 8 núcleos, 32 GB de RAM y GPU de 24 GB o más"
          },
          {
            "Aspecto": "Python",
            "Qué dicen las fuentes": "3.10 o posterior por PyPI"
          },
          {
            "Aspecto": "Acceso a datos",
            "Qué dicen las fuentes": "Controladores y credenciales de tu fuente"
          }
        ],
        "note": "Son orientaciones de la documentación, no mediciones."
      },
      "features": {
        "id": "key-features",
        "title": "Funciones confirmadas por las fuentes",
        "content": [
          "**Lo siguiente sale de la documentación y no se ha probado.**"
        ],
        "items": [
          "**Centro semántico.** Mantiene métricas y significados de tablas con versiones publicadas.",
          "**Complementos y habilidades.** Expertos en consultas, análisis, optimización SQL y finanzas.",
          "**Paneles.** Planificar, generar y editar, con revisión antes de aplicar.",
          "**Flujos.** Editor visual de pasos y ramas de agentes.",
          "**Tareas programadas.** Repiten trabajos mientras los servicios sigan activos."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**El destino de tus datos depende del modelo configurado.** Un proveedor local mantiene las llamadas en tu máquina; uno en la nube recibe la petición y los datos que el agente incluya.",
          "El README recomienda cuentas de solo lectura y privilegios mínimos y revisar las cifras importantes. El script de instalación declara no recoger telemetría."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Son declaraciones del proyecto; PromptQuorum no inspeccionó el tráfico."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quién es",
        "items": [
          "**Equipos de datos** que operen un servidor y añadan su propio login.",
          "**Desarrolladores** de aplicaciones de datos sobre agentes.",
          "**Analistas con GPU** que quieran modelos locales para datos sensibles."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Lo que no pudimos verificar",
        "items": [
          "**Exactitud.** No se revisó SQL ni informes generados.",
          "**Aislamiento.** No se probó el entorno de ejecución.",
          "**Tráfico.** No se verificó la declaración sobre telemetría."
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
            "Aplicación": "[Wren AI](/es/power-local-llm/wren-ai-review)",
            "Plataformas": "Self-hosted",
            "Precio / licencia": "Núcleo abierto / Apache-2.0",
            "Diferencia principal": "Capa semántica y CLI para tus agentes"
          },
          {
            "Aplicación": "[Chat2DB](/es/power-local-llm/chat2db-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Freemium / código disponible",
            "Diferencia principal": "Cliente SQL con asistente de IA"
          },
          {
            "Aplicación": "[Dux](/es/power-local-llm/dux-review)",
            "Plataformas": "Mac, Windows",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia principal": "App de escritorio para preguntar a archivos de datos en local"
          }
        ],
        "note": "Ninguno se ha probado frente a DB-GPT."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Puedo exponerlo a internet?",
            "a": "No sin protección: el proyecto indica que no hay login integrado; usa un servicio de autenticación y límites de red."
          },
          {
            "q": "¿Necesita GPU?",
            "a": "No con modelos alojados. Para modelos locales la documentación sugiere GPU de 24 GB o más."
          },
          {
            "q": "¿Qué dirección usa?",
            "a": "Según el README, la interfaz se abre en localhost, puerto 5670, tras arrancar el servidor."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "DB-GPT encaja con equipos que quieren una plataforma amplia de agentes de datos en su infraestructura y saben protegerla. Añade login y usa cuentas de solo lectura antes de conectar datos reales. PromptQuorum no ha hecho pruebas."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[DB-GPT documentation](http://docs.dbgpt.cn) — consultado el 25 de diciembre de 2026",
          "[DB-GPT README](https://github.com/eosphoros-ai/DB-GPT) — consultado el 25 de diciembre de 2026",
          "[Disclaimer](https://github.com/eosphoros-ai/DB-GPT/blob/main/DISCKAIMER.md) — consultado el 25 de diciembre de 2026",
          "[Ollama configuration](https://github.com/eosphoros-ai/DB-GPT/blob/main/configs/dbgpt-proxy-ollama.toml) — consultado el 25 de diciembre de 2026",
          "[Installation from source (hardware)](https://github.com/eosphoros-ai/DB-GPT/blob/main/docs/docs/installation/sourcecode.md) — consultado el 25 de diciembre de 2026",
          "[Installer script](https://github.com/eosphoros-ai/DB-GPT/blob/main/scripts/install/install.sh) — consultado el 25 de diciembre de 2026",
          "[Release v0.8.3](https://github.com/eosphoros-ai/DB-GPT/releases/tag/v0.8.3) — consultado el 25 de diciembre de 2026"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Wren AI Análisis](/es/power-local-llm/wren-ai-review) — Capa semántica y CLI para tus agentes",
          "[Chat2DB Análisis](/es/power-local-llm/chat2db-review) — Cliente SQL con asistente de IA",
          "[Dux Análisis](/es/power-local-llm/dux-review) — App de escritorio para preguntar a archivos de datos en local",
          "[Directorio de software para LLM locales](/es/directory) — el catálogo completo de herramientas de IA local."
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
    "theme": "Local AI Agents & Tool Use",
    "title": "DB-GPT sans authentification intégrée : à vérifier",
    "seoTitle": "DB-GPT sans authentification intégrée : à vérifier",
    "intro": "DB-GPT est un assistant de données open source de l’organisation eosphoros-ai qui relie des bases, écrit des requêtes et produit rapports et tableaux de bord avec des agents d’IA. La version 0.8.3 date du 17 novembre 2026. Analyse fondée sur le README, la documentation, l’avertissement et les fichiers de configuration ; PromptQuorum ne l’a ni installé ni testé.",
    "metaDescription": "DB-GPT : agent de données open source pour vos bases. Son avertissement indique aucune connexion intégrée et les modèles locaux à configurer.",
    "twitterDescription": "DB-GPT : agent de données auto-hébergé. Vérifiez l’absence d’authentification et la configuration des modèles avant tout branchement.",
    "audience": "Analystes et développeurs voulant un assistant auto-hébergé pour interroger des bases et connaître ses réglages de sécurité et de modèles.",
    "readTime": "6 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "DB-GPT avis",
    "targetKeywords": [
      "DB-GPT avis",
      "installer DB-GPT",
      "DB-GPT Ollama",
      "texte vers SQL open source",
      "agent de données auto-hébergé",
      "DB-GPT sécurité"
    ],
    "current_models_mentioned": [
      "Ollama",
      "vLLM",
      "llama.cpp"
    ],
    "current_hardware_mentioned": [
      "NVIDIA GPU",
      "CPU"
    ],
    "leadAnswerBlock": "**DB-GPT est un agent open source qui transforme des questions de données en requêtes, rapports et tableaux de bord sur votre serveur.** **Son avertissement indique qu’il n’y a pas de connexion intégrée : placez un contrôle d’accès devant.**",
    "quickAnswerTop": {
      "fr": {
        "question": "DB-GPT fonctionne-t-il avec des modèles locaux ?",
        "answer": "Oui. Le dépôt contient des configurations pour Ollama, vLLM et llama.cpp. Les profils cités par le script d’installation reposent sur des clés de fournisseurs cloud : le local se configure à part.",
        "bullets": [
          "Interface web sur le port 5670 par défaut.",
          "Licence MIT pour le code.",
          "Connexion à des serveurs de bases et à des fichiers.",
          "Script d’installation pour macOS et Linux."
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
        "label": "Avant d’installer DB-GPT",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que DB-GPT ?",
        "anchor": "what-is-db-gpt"
      },
      {
        "label": "Se procurer le logiciel",
        "anchor": "get-it"
      },
      {
        "label": "Configuration requise",
        "anchor": "requirements"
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
        "label": "À qui s’adresse-t-il",
        "anchor": "who-should-use"
      },
      {
        "label": "Ce que nous n’avons pas pu vérifier",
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
            "text": "DB-GPT est un assistant de données auto-hébergé où des agents d’IA interrogent vos bases et préparent des rapports."
          },
          {
            "type": "plain-terms",
            "text": "Vous reliez une base, posez une question en langage courant et relisez la requête, le graphique ou le rapport."
          }
        ],
        "items": [
          "Dernière version 0.8.3 du 17 novembre 2026, dernier commit le 23 décembre 2026 : pas d’avertissement de projet à l’arrêt.",
          "Prix : gratuit sous licence MIT.",
          "Sources : le README cite notamment MySQL, PostgreSQL, SQLite, DuckDB, ClickHouse et Oracle.",
          "Matériel : la documentation propose 4 cœurs et 8 Go de RAM pour des modèles hébergés et un GPU d’au moins 24 Go pour le local.",
          "Sécurité : selon le README, l’exécution locale n’est pas une isolation par conteneur."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Sources du dépôt consultées le 25 décembre 2026. PromptQuorum n’a pas installé ni testé DB-GPT."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer DB-GPT",
        "content": "**Considérez DB-GPT comme un service ayant accès à vos données et protégez-le.**",
        "items": [
          "Pas dit d’emblée : l’[avertissement](https://github.com/eosphoros-ai/DB-GPT/blob/main/DISCKAIMER.md) indique que le projet n’intègre volontairement ni connexion, ni authentification, ni autorisation, et recommande d’en ajouter en production.",
          "Limite connue : une source au catalogue ne prouve pas qu’elle fonctionne ; pilotes et identifiants sont nécessaires.",
          "Attention : la configuration d’exemple pour Ollama expose le serveur web sur 0.0.0.0 et contient une clé de chiffrement factice à changer.",
          "Alternatives : [Wren AI](/fr/power-local-llm/wren-ai-review), [Chat2DB](/fr/power-local-llm/chat2db-review) ou [Dux](/fr/power-local-llm/dux-review).",
          "Ce que cette page ajoute : le contrôle d’accès et la voie des modèles locaux réunis."
        ],
        "note": "Cette page n’est pas un audit de sécurité."
      },
      "overview": {
        "id": "what-is-db-gpt",
        "title": "Qu’est-ce que DB-GPT ?",
        "content": [
          "**DB-GPT réunit connexions de données, définitions métier, compétences expertes et flux d’agents.** Le README cite des tableaux de résultats, graphiques, rapports d’analyse et tableaux de bord modifiables.",
          "Publié sur [eosphoros-ai/DB-GPT](https://github.com/eosphoros-ai/DB-GPT), documentation sur [docs.dbgpt.cn](http://docs.dbgpt.cn)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Se procurer le logiciel",
        "content": [
          "**Le README propose un script d’installation, PyPI et la compilation depuis les sources.**"
        ],
        "columns": [
          "Option",
          "Comment l’obtenir"
        ],
        "rows": [
          {
            "Option": "Installateur (macOS, Linux)",
            "Comment l’obtenir": "`curl -fsSL https://raw.githubusercontent.com/eosphoros-ai/DB-GPT/main/scripts/install/install.sh -o install.sh`, `less install.sh`, `bash install.sh`"
          },
          {
            "Option": "PyPI",
            "Comment l’obtenir": "`pip install dbgpt-app` puis `dbgpt start`, avec Python 3.10 ou plus"
          },
          {
            "Option": "Docker Compose",
            "Comment l’obtenir": "Un fichier compose figure dans le dépôt ; son exemple utilise une clé SiliconFlow"
          },
          {
            "Option": "Site web",
            "Comment l’obtenir": "[docs.dbgpt.cn](http://docs.dbgpt.cn)"
          },
          {
            "Option": "Code source",
            "Comment l’obtenir": "[GitHub](https://github.com/eosphoros-ai/DB-GPT)"
          }
        ],
        "note": "Lisez le script avant de l’exécuter, comme le conseille le README."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Configuration requise",
        "content": [
          "**Les prérequis dépendent de l’endroit où tourne le modèle.**"
        ],
        "columns": [
          "Élément",
          "Ce que disent les sources"
        ],
        "rows": [
          {
            "Élément": "Modèle hébergé",
            "Ce que disent les sources": "4 cœurs et 8 Go de RAM, sans GPU"
          },
          {
            "Élément": "Modèle local",
            "Ce que disent les sources": "selon la documentation, 8 cœurs, 32 Go de RAM et un GPU de 24 Go ou plus"
          },
          {
            "Élément": "Python",
            "Ce que disent les sources": "3.10 ou plus pour PyPI"
          },
          {
            "Élément": "Accès aux données",
            "Ce que disent les sources": "Pilotes et identifiants de votre source"
          }
        ],
        "note": "Ce sont des indications de la documentation, pas des mesures."
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions confirmées par les sources",
        "content": [
          "**Ces points viennent de la documentation et n’ont pas été testés.**"
        ],
        "items": [
          "**Centre sémantique.** Conserve métriques et sens des tables avec des versions publiées.",
          "**Plugins et compétences.** Experts en requêtes, analyse, optimisation SQL et finance.",
          "**Tableaux de bord.** Planifier, générer et modifier, avec relecture avant application.",
          "**Flux.** Éditeur visuel d’étapes et de branches d’agents.",
          "**Tâches planifiées.** Rejouent les travaux tant que les services restent en ligne."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**La destination des données dépend du modèle configuré.** Un fournisseur local garde les appels sur votre machine ; un fournisseur cloud reçoit la requête et les données que l’agent y joint.",
          "Le README conseille des comptes en lecture seule à privilèges minimaux et la vérification des chiffres importants. Le script d’installation déclare ne collecter aucune télémétrie."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Ce sont les déclarations du projet ; PromptQuorum n’a pas inspecté le trafic."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "À qui s’adresse-t-il",
        "items": [
          "**Équipes data** capables d’exploiter un serveur et d’ajouter leur authentification.",
          "**Développeurs** d’applications de données à base d’agents.",
          "**Analystes avec GPU** voulant des modèles locaux pour des données sensibles."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Ce que nous n’avons pas pu vérifier",
        "items": [
          "**Exactitude.** Ni le SQL ni les rapports générés n’ont été vérifiés.",
          "**Isolation.** Le comportement du bac à sable n’a pas été testé.",
          "**Trafic réseau.** La déclaration sur la télémétrie n’a pas été vérifiée."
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
            "Application": "[Wren AI](/fr/power-local-llm/wren-ai-review)",
            "Plateformes": "Self-hosted",
            "Prix / licence": "Open core / Apache-2.0",
            "Différence principale": "Couche sémantique et CLI pour vos agents"
          },
          {
            "Application": "[Chat2DB](/fr/power-local-llm/chat2db-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Freemium / code disponible",
            "Différence principale": "Client SQL avec assistant IA"
          },
          {
            "Application": "[Dux](/fr/power-local-llm/dux-review)",
            "Plateformes": "Mac, Windows",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Application de bureau pour interroger des fichiers en local"
          }
        ],
        "note": "Aucun n’a été testé face à DB-GPT."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Peut-on l’exposer sur internet ?",
            "a": "Pas sans protection : le projet indique qu’il n’y a pas de connexion intégrée ; ajoutez une authentification et des limites réseau."
          },
          {
            "q": "Faut-il un GPU ?",
            "a": "Pas avec des modèles hébergés. En local, la documentation suggère un GPU de 24 Go ou plus."
          },
          {
            "q": "Quelle adresse web utilise-t-il ?",
            "a": "Selon le README, l’interface s’ouvre sur localhost, port 5670, après le démarrage."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "DB-GPT convient aux équipes qui veulent une vaste plateforme d’agents de données sur leur infrastructure et savent la sécuriser. Ajoutez une authentification et des comptes en lecture seule avant de brancher des données réelles. PromptQuorum n’a rien testé."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[DB-GPT documentation](http://docs.dbgpt.cn) — consulté le 25 décembre 2026",
          "[DB-GPT README](https://github.com/eosphoros-ai/DB-GPT) — consulté le 25 décembre 2026",
          "[Disclaimer](https://github.com/eosphoros-ai/DB-GPT/blob/main/DISCKAIMER.md) — consulté le 25 décembre 2026",
          "[Ollama configuration](https://github.com/eosphoros-ai/DB-GPT/blob/main/configs/dbgpt-proxy-ollama.toml) — consulté le 25 décembre 2026",
          "[Installation from source (hardware)](https://github.com/eosphoros-ai/DB-GPT/blob/main/docs/docs/installation/sourcecode.md) — consulté le 25 décembre 2026",
          "[Installer script](https://github.com/eosphoros-ai/DB-GPT/blob/main/scripts/install/install.sh) — consulté le 25 décembre 2026",
          "[Release v0.8.3](https://github.com/eosphoros-ai/DB-GPT/releases/tag/v0.8.3) — consulté le 25 décembre 2026"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Wren AI Test et analyse](/fr/power-local-llm/wren-ai-review) — Couche sémantique et CLI pour vos agents",
          "[Chat2DB Test et analyse](/fr/power-local-llm/chat2db-review) — Client SQL avec assistant IA",
          "[Dux Test et analyse](/fr/power-local-llm/dux-review) — Application de bureau pour interroger des fichiers en local",
          "[Annuaire des logiciels LLM locaux](/fr/directory) — le catalogue complet des outils d’IA locale."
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
    "theme": "Local AI Agents & Tool Use",
    "title": "DB-GPTはログイン機能なし：導入前に確認を",
    "seoTitle": "DB-GPTにはログイン機能なし：導入前に確認を",
    "intro": "DB-GPTはeosphoros-ai組織のオープンソースのデータアシスタントです。データベースに接続し、AIエージェントでクエリ、レポート、ダッシュボードを作ります。バージョン0.8.3は2026年11月17日付です。本稿はREADME、文書、免責事項、設定ファイルに基づき、PromptQuorumは検証していません。",
    "metaDescription": "DB-GPTレビュー：自社データベース向けのオープンソースエージェント。免責事項ではログイン機能がなく、ローカルモデルは別途設定が必要です。",
    "twitterDescription": "DB-GPTレビュー：自前運用のデータエージェント。ログインの欠如とモデル設定を接続前に確認。",
    "audience": "データベースへの質問用に自前運用のアシスタントが欲しく、セキュリティとモデルの初期値を知りたい分析者や開発者です。",
    "readTime": "6分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "DB-GPT レビュー",
    "targetKeywords": [
      "DB-GPT レビュー",
      "DB-GPT インストール",
      "DB-GPT Ollama",
      "Text-to-SQL オープンソース",
      "セルフホスト データエージェント",
      "DB-GPT セキュリティ"
    ],
    "current_models_mentioned": [
      "Ollama",
      "vLLM",
      "llama.cpp"
    ],
    "current_hardware_mentioned": [
      "NVIDIA GPU",
      "CPU"
    ],
    "leadAnswerBlock": "**DB-GPTはデータへの質問を自前のサーバーでクエリやレポート、ダッシュボードにするオープンソースのエージェントです。** **免責事項は組み込みのログインがないと述べているため、前段にアクセス制御が必要です。**",
    "quickAnswerTop": {
      "ja": {
        "question": "ローカルモデルで使えますか？",
        "answer": "使えます。リポジトリにOllama、vLLM、llama.cpp向けの設定があります。インストールスクリプトのプロファイルはクラウドのAPIキー前提で、ローカル利用は別の設定です。",
        "bullets": [
          "Web画面は標準で5670番ポートです。",
          "コードはMITライセンスです。",
          "データベースサーバーやファイルに接続します。",
          "macOSとLinux向けのスクリプトがあります。"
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
        "label": "DB-GPTをインストールする前に",
        "anchor": "before-you-install"
      },
      {
        "label": "DB-GPTとは",
        "anchor": "what-is-db-gpt"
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
        "label": "資料で確認できる機能",
        "anchor": "key-features"
      },
      {
        "label": "データの流れとプライバシー",
        "anchor": "privacy"
      },
      {
        "label": "向いている人",
        "anchor": "who-should-use"
      },
      {
        "label": "確認できなかったこと",
        "anchor": "who-should-not-use"
      },
      {
        "label": "競合と代替候補",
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
        "id": "tldr",
        "title": "重要ポイント",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "DB-GPTはAIエージェントがデータベースを照会しレポートを準備する、自前運用のデータアシスタントです。"
          },
          {
            "type": "plain-terms",
            "text": "データベースをつないで自然な言葉で質問し、生成されたクエリやグラフ、レポートを確認します。"
          }
        ],
        "items": [
          "最新版は2026年11月17日の0.8.3で、最終コミットは2026年12月23日で、放置警告はありません。",
          "価格は無料で、MITライセンスです。",
          "READMEはMySQL、PostgreSQL、SQLite、DuckDB、ClickHouse、Oracleなどを挙げています。",
          "文書の目安は、外部モデルならCPU4コアと8GBメモリ、ローカルモデルなら24GB以上のGPUです。",
          "READMEはローカル実行がコンテナ隔離ではないとしています。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "2026年12月25日に確認したリポジトリ資料に基づきます。PromptQuorumはDB-GPTを検証していません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "DB-GPTをインストールする前に",
        "content": "**DB-GPTはデータに触れるサービスとして扱い、守りを固めましょう。**",
        "items": [
          "前面に出ない点：[免責事項](https://github.com/eosphoros-ai/DB-GPT/blob/main/DISCKAIMER.md)は、ログイン、認証、認可の仕組みを意図的に組み込んでいないと述べ、本番では独自の追加を勧めています。",
          "制限：データソース一覧にあっても接続できる証明ではなく、ドライバーと認証情報が必要です。",
          "注意：Ollama用の設定例はWebサーバーを0.0.0.0で公開し、仮の暗号鍵が入っているため変更してください。",
          "代替：[Wren AI](/ja/power-local-llm/wren-ai-review)、[Chat2DB](/ja/power-local-llm/chat2db-review)、[Dux](/ja/power-local-llm/dux-review)。",
          "本ページの追加点：アクセス制御とローカルモデルの使い方をまとめます。"
        ],
        "note": "本ページはセキュリティ監査ではありません。"
      },
      "overview": {
        "id": "what-is-db-gpt",
        "title": "DB-GPTとは",
        "content": [
          "**DB-GPTはデータ接続、業務定義、専門スキル、エージェントの流れをまとめます。** READMEは結果表、グラフ、分析レポート、編集できるダッシュボードを挙げています。",
          "公開先は[eosphoros-ai/DB-GPT](https://github.com/eosphoros-ai/DB-GPT)、文書は[docs.dbgpt.cn](http://docs.dbgpt.cn)です。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**READMEはスクリプト、PyPI、ソースからの構築を案内します。**"
        ],
        "columns": [
          "項目",
          "入手先・方法"
        ],
        "rows": [
          {
            "項目": "インストーラー（macOS、Linux）",
            "入手先・方法": "`curl -fsSL https://raw.githubusercontent.com/eosphoros-ai/DB-GPT/main/scripts/install/install.sh -o install.sh`, `less install.sh`, `bash install.sh`"
          },
          {
            "項目": "PyPI",
            "入手先・方法": "`pip install dbgpt-app`の後に`dbgpt start`。Python 3.10以上"
          },
          {
            "項目": "Docker Compose",
            "入手先・方法": "リポジトリにcomposeファイルがあり、例はSiliconFlowのキーを使います"
          },
          {
            "項目": "公式サイト",
            "入手先・方法": "[docs.dbgpt.cn](http://docs.dbgpt.cn)"
          },
          {
            "項目": "ソースコード",
            "入手先・方法": "[GitHub](https://github.com/eosphoros-ai/DB-GPT/blob/main/README.ja.md)"
          }
        ],
        "note": "READMEの勧めのとおり、実行前にスクリプトを読んでください。"
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "動作要件",
        "content": [
          "**要件はモデルの実行場所で変わります。**"
        ],
        "columns": [
          "要件",
          "資料の記載"
        ],
        "rows": [
          {
            "要件": "外部モデル",
            "資料の記載": "CPU4コアと8GBメモリ、GPU不要"
          },
          {
            "要件": "ローカルモデル",
            "資料の記載": "文書ではCPU8コア、32GBメモリ、24GB以上のGPU"
          },
          {
            "要件": "Python",
            "資料の記載": "PyPIは3.10以上"
          },
          {
            "要件": "データ接続",
            "資料の記載": "接続先のドライバーと認証情報"
          }
        ],
        "note": "文書の目安であり、測定値ではありません。"
      },
      "features": {
        "id": "key-features",
        "title": "資料で確認できる機能",
        "content": [
          "**以下は文書の記載で、動作は未検証です。**"
        ],
        "items": [
          "**意味層センター。** 指標と表の意味を版管理します。",
          "**プラグインとスキル。** 照会、分析、SQL最適化、財務の専門機能。",
          "**ダッシュボード。** 計画、生成、編集し、適用前に確認できます。",
          "**ワークフロー。** エージェントの手順と分岐を視覚的に編集。",
          "**定期実行。** サービスが稼働する間、作業を繰り返します。",
          "**日本語。** リポジトリに日本語版README（README.ja.md）があります。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**データの行き先は設定するモデルで決まります。** ローカル提供元は呼び出しが手元に留まり、クラウド提供元は指示とエージェントが含めたデータを受け取ります。",
          "READMEは読み取り専用で最小権限のアカウントと重要な数値の確認を勧めます。インストールスクリプトはテレメトリを収集しないと記しています。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "開発元の説明であり、通信内容は確認していません。"
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "向いている人",
        "items": [
          "**サーバー運用と独自ログインを追加できる**データチーム。",
          "**エージェント上にデータアプリを作る**開発者。",
          "**機密データにローカルモデルを使いたい**GPU所有の分析者。"
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "確認できなかったこと",
        "items": [
          "**回答の正確さ。** 生成されたSQLやレポートは確認していません。",
          "**隔離。** サンドボックスの動作は検証していません。",
          "**通信。** テレメトリの記述は確かめていません。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合と代替候補",
        "columns": [
          "アプリ",
          "プラットフォーム",
          "価格／ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[Wren AI](/ja/power-local-llm/wren-ai-review)",
            "プラットフォーム": "Self-hosted",
            "価格／ライセンス": "オープンコア／Apache-2.0",
            "主な違い": "自分のAIエージェント向けの意味層とCLI"
          },
          {
            "アプリ": "[Chat2DB](/ja/power-local-llm/chat2db-review)",
            "プラットフォーム": "Mac, Windows, Linux",
            "価格／ライセンス": "フリーミアム／ソース公開型",
            "主な違い": "AIアシスタント付きSQLクライアント"
          },
          {
            "アプリ": "[Dux](/ja/power-local-llm/dux-review)",
            "プラットフォーム": "Mac, Windows",
            "価格／ライセンス": "無料／MIT",
            "主な違い": "データファイルにローカルで質問するデスクトップアプリ"
          }
        ],
        "note": "DB-GPTと比較検証したものではありません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "インターネットに公開できますか？",
            "a": "対策なしでは勧められません。組み込みログインがないため、認証サービスとネットワーク制限を使ってください。"
          },
          {
            "q": "GPUは必要ですか？",
            "a": "外部モデルなら不要です。ローカルモデルは24GB以上が目安です。"
          },
          {
            "q": "どのアドレスを使いますか？",
            "a": "READMEではサーバー起動後にlocalhostの5670番ポートを開きます。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "総評",
        "content": "DB-GPTは自社基盤で幅広いデータエージェントを使い、自分で守れるチームに向きます。実データを接続する前にログインと読み取り専用アカウントを用意してください。PromptQuorumは検証していません。"
      },
      "sources": {
        "id": "sources",
        "title": "情報源",
        "items": [
          "[DB-GPT documentation](http://docs.dbgpt.cn) — 2026年12月25日に確認",
          "[DB-GPT README](https://github.com/eosphoros-ai/DB-GPT) — 2026年12月25日に確認",
          "[Disclaimer](https://github.com/eosphoros-ai/DB-GPT/blob/main/DISCKAIMER.md) — 2026年12月25日に確認",
          "[Ollama configuration](https://github.com/eosphoros-ai/DB-GPT/blob/main/configs/dbgpt-proxy-ollama.toml) — 2026年12月25日に確認",
          "[Installation from source (hardware)](https://github.com/eosphoros-ai/DB-GPT/blob/main/docs/docs/installation/sourcecode.md) — 2026年12月25日に確認",
          "[Installer script](https://github.com/eosphoros-ai/DB-GPT/blob/main/scripts/install/install.sh) — 2026年12月25日に確認",
          "[Release v0.8.3](https://github.com/eosphoros-ai/DB-GPT/releases/tag/v0.8.3) — 2026年12月25日に確認"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Wren AI レビュー](/ja/power-local-llm/wren-ai-review) — 自分のAIエージェント向けの意味層とCLI",
          "[Chat2DB レビュー](/ja/power-local-llm/chat2db-review) — AIアシスタント付きSQLクライアント",
          "[Dux レビュー](/ja/power-local-llm/dux-review) — データファイルにローカルで質問するデスクトップアプリ",
          "[ローカルLLMソフトウェア一覧](/ja/directory) — ローカルAIツールの総合カタログ。"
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
    "theme": "Local AI Agents & Tool Use",
    "title": "DB-GPT não tem login próprio: confira antes de usar",
    "seoTitle": "DB-GPT não tem login próprio: confira antes de usar",
    "intro": "O DB-GPT é um assistente de dados de código aberto da organização eosphoros-ai que conecta bancos de dados, escreve consultas e cria relatórios e painéis com agentes de IA. A versão 0.8.3 é de 17 de novembro de 2026. A análise se baseia no README, na documentação, no aviso legal e nas configurações; a PromptQuorum não o instalou nem testou.",
    "metaDescription": "DB-GPT: agente de dados de código aberto para seus bancos de dados. O aviso do projeto diz não haver login, e modelos locais pedem configuração à parte.",
    "twitterDescription": "DB-GPT: agente de dados auto-hospedado. Confira a falta de login e a configuração de modelos antes de conectar um banco.",
    "audience": "Analistas e desenvolvedores que querem um assistente auto-hospedado para perguntas sobre bancos e conhecer segurança e modelos padrão.",
    "readTime": "6 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "DB-GPT análise",
    "targetKeywords": [
      "DB-GPT análise",
      "instalar DB-GPT",
      "DB-GPT Ollama",
      "texto para SQL código aberto",
      "agente de dados auto-hospedado",
      "DB-GPT segurança"
    ],
    "current_models_mentioned": [
      "Ollama",
      "vLLM",
      "llama.cpp"
    ],
    "current_hardware_mentioned": [
      "NVIDIA GPU",
      "CPU"
    ],
    "leadAnswerBlock": "**O DB-GPT é um agente aberto que transforma perguntas sobre dados em consultas, relatórios e painéis no seu servidor.** **O aviso do projeto diz não haver login integrado; coloque controle de acesso à frente.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O DB-GPT usa modelos locais?",
        "answer": "Sim. O repositório tem configurações para Ollama, vLLM e llama.cpp. Os perfis citados no instalador se baseiam em chaves de provedores na nuvem, então o local exige configuração própria.",
        "bullets": [
          "Interface web na porta 5670 por padrão.",
          "Licença MIT para o código.",
          "Conecta a servidores de banco e arquivos.",
          "Script de instalação para macOS e Linux."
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
        "label": "Antes de instalar o DB-GPT",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o DB-GPT?",
        "anchor": "what-is-db-gpt"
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
        "label": "Recursos confirmados pelas fontes",
        "anchor": "key-features"
      },
      {
        "label": "Fluxo de dados e privacidade",
        "anchor": "privacy"
      },
      {
        "label": "Para quem é",
        "anchor": "who-should-use"
      },
      {
        "label": "O que não conseguimos verificar",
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
            "text": "O DB-GPT é um assistente de dados auto-hospedado em que agentes de IA consultam seus bancos e preparam relatórios."
          },
          {
            "type": "plain-terms",
            "text": "Você conecta um banco, pergunta em linguagem comum e revisa a consulta, o gráfico ou o relatório."
          }
        ],
        "items": [
          "Versão atual 0.8.3, de 17 de novembro de 2026, último commit em 23 de dezembro de 2026, sem aviso de projeto parado.",
          "Preço: gratuito sob licença MIT.",
          "Fontes: o README cita MySQL, PostgreSQL, SQLite, DuckDB, ClickHouse e Oracle, entre outras.",
          "Hardware: a documentação sugere 4 núcleos e 8 GB de RAM para modelos hospedados e GPU de 24 GB ou mais para locais.",
          "Segurança: segundo o README, execução local não é isolamento em contêiner."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Baseado em fontes do repositório consultadas em 25 de dezembro de 2026. A PromptQuorum não instalou nem testou o DB-GPT."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o DB-GPT",
        "content": "**Trate o DB-GPT como um serviço com acesso aos seus dados e proteja-o.**",
        "items": [
          "Não é dito de cara: o [aviso legal](https://github.com/eosphoros-ai/DB-GPT/blob/main/DISCKAIMER.md) diz que o projeto intencionalmente não tem login, autenticação nem autorização, e recomenda adicionar isso em produção.",
          "Limite conhecido: uma fonte no catálogo não prova conexão funcional; são necessários drivers e credenciais.",
          "Cuidado: a configuração de exemplo para Ollama expõe o servidor web em 0.0.0.0 e traz uma chave de criptografia de exemplo que deve ser trocada.",
          "Alternativas: [Wren AI](/pt/power-local-llm/wren-ai-review), [Chat2DB](/pt/power-local-llm/chat2db-review) ou [Dux](/pt/power-local-llm/dux-review).",
          "O que esta página acrescenta: controle de acesso e o caminho para modelos locais juntos."
        ],
        "note": "Esta página não é uma auditoria de segurança."
      },
      "overview": {
        "id": "what-is-db-gpt",
        "title": "O que é o DB-GPT?",
        "content": [
          "**O DB-GPT reúne conexões de dados, definições de negócio, habilidades especialistas e fluxos de agentes.** O README cita tabelas, gráficos, relatórios analíticos e painéis editáveis.",
          "É publicado em [eosphoros-ai/DB-GPT](https://github.com/eosphoros-ai/DB-GPT), com documentação em [docs.dbgpt.cn](http://docs.dbgpt.cn)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": [
          "**O README oferece instalador, PyPI e compilação pelo código.**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "Instalador (macOS, Linux)",
            "Como obter": "`curl -fsSL https://raw.githubusercontent.com/eosphoros-ai/DB-GPT/main/scripts/install/install.sh -o install.sh`, `less install.sh`, `bash install.sh`"
          },
          {
            "Opção": "PyPI",
            "Como obter": "`pip install dbgpt-app` e depois `dbgpt start`, com Python 3.10 ou mais"
          },
          {
            "Opção": "Docker Compose",
            "Como obter": "Há um arquivo compose no repositório; o exemplo usa uma chave SiliconFlow"
          },
          {
            "Opção": "Site",
            "Como obter": "[docs.dbgpt.cn](http://docs.dbgpt.cn)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[GitHub](https://github.com/eosphoros-ai/DB-GPT)"
          }
        ],
        "note": "Leia o script antes de executar, como o próprio README aconselha."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Requisitos",
        "content": [
          "**Os requisitos dependem de onde o modelo roda.**"
        ],
        "columns": [
          "Item",
          "O que as fontes dizem"
        ],
        "rows": [
          {
            "Item": "Modelo hospedado",
            "O que as fontes dizem": "4 núcleos e 8 GB de RAM, sem GPU"
          },
          {
            "Item": "Modelo local",
            "O que as fontes dizem": "segundo a documentação, 8 núcleos, 32 GB de RAM e GPU de 24 GB ou mais"
          },
          {
            "Item": "Python",
            "O que as fontes dizem": "3.10 ou mais via PyPI"
          },
          {
            "Item": "Acesso aos dados",
            "O que as fontes dizem": "Drivers e credenciais da sua fonte"
          }
        ],
        "note": "São orientações da documentação, não medições."
      },
      "features": {
        "id": "key-features",
        "title": "Recursos confirmados pelas fontes",
        "content": [
          "**Os pontos abaixo vêm da documentação e não foram testados.**"
        ],
        "items": [
          "**Centro semântico.** Mantém métricas e significados de tabelas com versões publicadas.",
          "**Plugins e habilidades.** Especialistas em consultas, análise, otimização SQL e finanças.",
          "**Painéis.** Planejar, gerar e editar, com revisão antes de aplicar.",
          "**Fluxos.** Editor visual de etapas e ramificações de agentes.",
          "**Tarefas agendadas.** Repetem trabalhos enquanto os serviços estiverem no ar."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**O destino dos dados depende do modelo configurado.** Um provedor local mantém as chamadas na sua máquina; um na nuvem recebe o pedido e os dados que o agente incluir.",
          "O README recomenda contas somente leitura com privilégio mínimo e revisão de números importantes. O instalador declara não coletar telemetria."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "São declarações do projeto; a PromptQuorum não inspecionou o tráfego."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quem é",
        "items": [
          "**Equipes de dados** que operem um servidor e adicionem seu login.",
          "**Desenvolvedores** de aplicações de dados com agentes.",
          "**Analistas com GPU** que querem modelos locais para dados sensíveis."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "O que não conseguimos verificar",
        "items": [
          "**Exatidão.** SQL e relatórios gerados não foram conferidos.",
          "**Isolamento.** O ambiente de execução não foi testado.",
          "**Tráfego.** A declaração sobre telemetria não foi verificada."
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
            "Aplicativo": "[Wren AI](/pt/power-local-llm/wren-ai-review)",
            "Plataformas": "Self-hosted",
            "Preço / licença": "Núcleo aberto / Apache-2.0",
            "Principal diferença": "Camada semântica e CLI para seus agentes"
          },
          {
            "Aplicativo": "[Chat2DB](/pt/power-local-llm/chat2db-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Freemium / código disponível",
            "Principal diferença": "Cliente SQL com assistente de IA"
          },
          {
            "Aplicativo": "[Dux](/pt/power-local-llm/dux-review)",
            "Plataformas": "Mac, Windows",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "App de desktop que consulta arquivos de dados localmente"
          }
        ],
        "note": "Nenhum foi testado contra o DB-GPT."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "Posso expor na internet?",
            "a": "Não sem proteção: o projeto informa que não há login integrado; use um serviço de autenticação e limites de rede."
          },
          {
            "q": "Precisa de GPU?",
            "a": "Não com modelos hospedados. Para locais, a documentação sugere GPU de 24 GB ou mais."
          },
          {
            "q": "Que endereço ele usa?",
            "a": "Segundo o README, a interface abre em localhost, porta 5670, após iniciar o servidor."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O DB-GPT serve a equipes que querem uma plataforma ampla de agentes de dados na própria infraestrutura e sabem protegê-la. Adicione login e use contas somente leitura antes de conectar dados reais. A PromptQuorum não fez testes."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[DB-GPT documentation](http://docs.dbgpt.cn) — consultado em 25 de dezembro de 2026",
          "[DB-GPT README](https://github.com/eosphoros-ai/DB-GPT) — consultado em 25 de dezembro de 2026",
          "[Disclaimer](https://github.com/eosphoros-ai/DB-GPT/blob/main/DISCKAIMER.md) — consultado em 25 de dezembro de 2026",
          "[Ollama configuration](https://github.com/eosphoros-ai/DB-GPT/blob/main/configs/dbgpt-proxy-ollama.toml) — consultado em 25 de dezembro de 2026",
          "[Installation from source (hardware)](https://github.com/eosphoros-ai/DB-GPT/blob/main/docs/docs/installation/sourcecode.md) — consultado em 25 de dezembro de 2026",
          "[Installer script](https://github.com/eosphoros-ai/DB-GPT/blob/main/scripts/install/install.sh) — consultado em 25 de dezembro de 2026",
          "[Release v0.8.3](https://github.com/eosphoros-ai/DB-GPT/releases/tag/v0.8.3) — consultado em 25 de dezembro de 2026"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leia também",
        "items": [
          "[Wren AI Análise](/pt/power-local-llm/wren-ai-review) — Camada semântica e CLI para seus agentes",
          "[Chat2DB Análise](/pt/power-local-llm/chat2db-review) — Cliente SQL com assistente de IA",
          "[Dux Análise](/pt/power-local-llm/dux-review) — App de desktop que consulta arquivos de dados localmente",
          "[Diretório de software para LLM local](/pt/directory) — o catálogo completo de ferramentas de IA local."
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
    "theme": "Local AI Agents & Tool Use",
    "title": "DB-GPT دون تسجيل دخول مدمج: تحقق قبل النشر",
    "seoTitle": "DB-GPT دون تسجيل دخول مدمج: تحقق جيدًا قبل النشر",
    "intro": "DB-GPT مساعد بيانات مفتوح المصدر من منظمة eosphoros-ai يتصل بقواعد البيانات ويكتب الاستعلامات ويعد التقارير ولوحات المتابعة بوكلاء ذكاء اصطناعي. الإصدار 0.8.3 بتاريخ 17 نوفمبر 2026. تعتمد المراجعة على README والوثائق وإخلاء المسؤولية وملفات الإعداد؛ ولم تثبّته PromptQuorum أو تختبره.",
    "metaDescription": "مراجعة DB-GPT: وكيل بيانات مفتوح لقواعدك. يقول إخلاء المسؤولية إنه بلا تسجيل دخول، والنماذج المحلية تحتاج إعدادًا خاصًا.",
    "twitterDescription": "مراجعة DB-GPT: وكيل بيانات ذاتي الاستضافة. تحقق من غياب تسجيل الدخول وإعداد النماذج قبل ربط قاعدة بيانات.",
    "audience": "المحللون والمطورون الراغبون في مساعد ذاتي الاستضافة لأسئلة قواعد البيانات ومعرفة إعدادات الأمان والنماذج.",
    "readTime": "6 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة DB-GPT",
    "targetKeywords": [
      "مراجعة DB-GPT",
      "تثبيت DB-GPT",
      "DB-GPT مع Ollama",
      "تحويل النص إلى SQL مفتوح المصدر",
      "وكيل بيانات ذاتي الاستضافة",
      "أمان DB-GPT"
    ],
    "current_models_mentioned": [
      "Ollama",
      "vLLM",
      "llama.cpp"
    ],
    "current_hardware_mentioned": [
      "NVIDIA GPU",
      "CPU"
    ],
    "leadAnswerBlock": "**DB-GPT وكيل مفتوح المصدر يحوّل أسئلة البيانات إلى استعلامات وتقارير ولوحات على خادمك.** **ويقول إخلاء المسؤولية إنه بلا تسجيل دخول مدمج، فضع أمامه تحكمًا في الوصول.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يعمل DB-GPT مع نماذج محلية؟",
        "answer": "نعم. يتضمن المستودع إعدادات لـ Ollama وvLLM وllama.cpp. أما ملفات التثبيت المذكورة في السكربت فتعتمد على مفاتيح مزودين سحابيين، لذا يحتاج الاستخدام المحلي إلى إعداد منفصل.",
        "bullets": [
          "الواجهة على المنفذ 5670 افتراضيًا.",
          "ترخيص MIT للشيفرة.",
          "يتصل بخوادم قواعد البيانات والملفات.",
          "سكربت تثبيت لـ macOS وLinux."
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
        "label": "قبل تثبيت DB-GPT",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو DB-GPT؟",
        "anchor": "what-is-db-gpt"
      },
      {
        "label": "كيفية الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "المتطلبات",
        "anchor": "requirements"
      },
      {
        "label": "الميزات المؤكدة من المصادر",
        "anchor": "key-features"
      },
      {
        "label": "تدفق البيانات والخصوصية",
        "anchor": "privacy"
      },
      {
        "label": "لمن يناسب",
        "anchor": "who-should-use"
      },
      {
        "label": "ما لم نتمكن من التحقق منه",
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
        "label": "مقالات ذات صلة",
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
            "text": "DB-GPT مساعد بيانات ذاتي الاستضافة تستعلم فيه وكلاء الذكاء الاصطناعي عن قواعدك وتعد التقارير."
          },
          {
            "type": "plain-terms",
            "text": "تربط قاعدة بيانات وتسأل بلغة عادية ثم تراجع الاستعلام أو الرسم أو التقرير."
          }
        ],
        "items": [
          "الإصدار 0.8.3 بتاريخ 17 نوفمبر 2026 وآخر تعديل في 23 ديسمبر 2026، فلا ينطبق تنبيه المشروع المتوقف.",
          "السعر: مجاني بترخيص MIT.",
          "يذكر README مصادر مثل MySQL وPostgreSQL وSQLite وDuckDB وClickHouse وOracle.",
          "تقترح الوثائق 4 أنوية و8 غيغابايت ذاكرة للنماذج المستضافة، وبطاقة 24 غيغابايت أو أكثر للمحلية.",
          "يقول README إن التنفيذ المحلي ليس عزلًا بالحاويات."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "تعتمد على مصادر المستودع المقروءة في 25 ديسمبر 2026. لم تثبّت PromptQuorum أداة DB-GPT أو تختبرها."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت DB-GPT",
        "content": "**عامل DB-GPT كخدمة تصل إلى بياناتك وأمّنها على هذا الأساس.**",
        "items": [
          "ما لا يُقال في البداية: يذكر [إخلاء المسؤولية](https://github.com/eosphoros-ai/DB-GPT/blob/main/DISCKAIMER.md) أن المشروع لم يدمج عمدًا تسجيل دخول ولا مصادقة ولا صلاحيات، ويوصي بإضافتها في بيئة الإنتاج.",
          "قيد معروف: ورود مصدر في الفهرس لا يثبت أنه يتصل؛ يلزم توفر المشغلات وبيانات الدخول.",
          "انتبه: ملف الإعداد التجريبي لـ Ollama يعرض خادم الويب على 0.0.0.0 ويتضمن مفتاح تشفير وهميًا يجب تغييره.",
          "البدائل: [Wren AI](/ar/power-local-llm/wren-ai-review) أو [Chat2DB](/ar/power-local-llm/chat2db-review) أو [Dux](/ar/power-local-llm/dux-review).",
          "ما تضيفه هذه الصفحة: التحكم في الوصول وطريق النماذج المحلية معًا."
        ],
        "note": "هذه الصفحة ليست تدقيقًا أمنيًا."
      },
      "overview": {
        "id": "what-is-db-gpt",
        "title": "ما هو DB-GPT؟",
        "content": [
          "**يجمع DB-GPT اتصالات البيانات وتعريفات العمل والمهارات المتخصصة وتدفقات الوكلاء.** ويذكر README جداول النتائج والرسوم والتقارير ولوحات قابلة للتحرير.",
          "منشور في [eosphoros-ai/DB-GPT](https://github.com/eosphoros-ai/DB-GPT)، والوثائق في [docs.dbgpt.cn](http://docs.dbgpt.cn)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "كيفية الحصول عليه",
        "content": [
          "**يقدم README سكربت تثبيت وPyPI والبناء من المصدر.**"
        ],
        "columns": [
          "الخيار",
          "طريقة الحصول"
        ],
        "rows": [
          {
            "الخيار": "المثبّت (macOS وLinux)",
            "طريقة الحصول": "`curl -fsSL https://raw.githubusercontent.com/eosphoros-ai/DB-GPT/main/scripts/install/install.sh -o install.sh`, `less install.sh`, `bash install.sh`"
          },
          {
            "الخيار": "PyPI",
            "طريقة الحصول": "`pip install dbgpt-app` ثم `dbgpt start` مع Python 3.10 أو أحدث"
          },
          {
            "الخيار": "Docker Compose",
            "طريقة الحصول": "يوجد ملف compose في المستودع ويستخدم مثاله مفتاح SiliconFlow"
          },
          {
            "الخيار": "الموقع الرسمي",
            "طريقة الحصول": "[docs.dbgpt.cn](http://docs.dbgpt.cn)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "طريقة الحصول": "[GitHub](https://github.com/eosphoros-ai/DB-GPT)"
          }
        ],
        "note": "اقرأ السكربت قبل تشغيله كما ينصح README نفسه."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "المتطلبات",
        "content": [
          "**تعتمد المتطلبات على مكان تشغيل النموذج.**"
        ],
        "columns": [
          "البند",
          "ما تقوله المصادر"
        ],
        "rows": [
          {
            "البند": "نموذج مستضاف",
            "ما تقوله المصادر": "4 أنوية و8 غيغابايت ذاكرة دون GPU"
          },
          {
            "البند": "نموذج محلي",
            "ما تقوله المصادر": "حسب الوثائق 8 أنوية و32 غيغابايت ذاكرة وبطاقة 24 غيغابايت أو أكثر"
          },
          {
            "البند": "Python",
            "ما تقوله المصادر": "3.10 أو أحدث عبر PyPI"
          },
          {
            "البند": "الوصول إلى البيانات",
            "ما تقوله المصادر": "مشغلات وبيانات دخول لمصدرك"
          }
        ],
        "note": "هذه توجيهات من الوثائق وليست قياسات."
      },
      "features": {
        "id": "key-features",
        "title": "الميزات المؤكدة من المصادر",
        "content": [
          "**النقاط التالية من الوثائق ولم تُختبر.**"
        ],
        "items": [
          "**المركز الدلالي.** يحفظ المقاييس ومعاني الجداول بإصدارات منشورة.",
          "**الإضافات والمهارات.** خبراء للاستعلام والتحليل وتحسين SQL والمالية.",
          "**لوحات المتابعة.** تخطيط وتوليد وتحرير مع المراجعة قبل التطبيق.",
          "**التدفقات.** محرر مرئي لخطوات الوكلاء وتفرعاتها.",
          "**المهام المجدولة.** تكرر العمل ما دامت الخدمات متاحة."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والخصوصية",
        "content": [
          "**تتوقف وجهة البيانات على النموذج المضبوط.** المزود المحلي يبقي الطلبات على جهازك، أما السحابي فيتلقى الطلب وما يضمنه الوكيل من بيانات.",
          "يوصي README بحسابات للقراءة فقط بأقل الصلاحيات ومراجعة الأرقام المهمة. ويذكر سكربت التثبيت أنه لا يجمع قياسات عن بعد."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "هذه تصريحات المشروع، ولم تفحص PromptQuorum حركة الشبكة."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "لمن يناسب",
        "items": [
          "**فرق البيانات** القادرة على تشغيل خادم وإضافة تسجيل دخول.",
          "**المطورون** الذين يبنون تطبيقات بيانات بالوكلاء.",
          "**المحللون أصحاب GPU** الراغبون في نماذج محلية لبيانات حساسة."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "ما لم نتمكن من التحقق منه",
        "items": [
          "**دقة الإجابات.** لم تُراجع الاستعلامات والتقارير المولدة.",
          "**العزل.** لم يُختبر سلوك بيئة التنفيذ.",
          "**حركة الشبكة.** لم يُتحقق من بيان القياس عن بعد."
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
          "الفرق الأساسي"
        ],
        "rows": [
          {
            "التطبيق": "[Wren AI](/ar/power-local-llm/wren-ai-review)",
            "المنصات": "Self-hosted",
            "السعر / الترخيص": "نواة مفتوحة / Apache-2.0",
            "الفرق الأساسي": "طبقة دلالية وسطر أوامر لوكلائك"
          },
          {
            "التطبيق": "[Chat2DB](/ar/power-local-llm/chat2db-review)",
            "المنصات": "Mac, Windows, Linux",
            "السعر / الترخيص": "freemium / المصدر متاح",
            "الفرق الأساسي": "عميل SQL مع مساعد ذكاء اصطناعي"
          },
          {
            "التطبيق": "[Dux](/ar/power-local-llm/dux-review)",
            "المنصات": "Mac, Windows",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الأساسي": "تطبيق مكتبي لسؤال ملفات البيانات محليًا"
          }
        ],
        "note": "لم يُختبر أي منها مقابل DB-GPT."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل يمكن إتاحته على الإنترنت؟",
            "a": "ليس دون حماية؛ يذكر المشروع أنه بلا تسجيل دخول مدمج، فاستخدم خدمة مصادقة وقيودًا على الشبكة."
          },
          {
            "q": "هل يحتاج إلى GPU؟",
            "a": "ليس مع النماذج المستضافة، أما المحلية فتقترح الوثائق 24 غيغابايت أو أكثر."
          },
          {
            "q": "ما العنوان الذي يستخدمه؟",
            "a": "بحسب README تُفتح الواجهة على localhost بالمنفذ 5670 بعد تشغيل الخادم."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يناسب DB-GPT الفرق التي تريد منصة واسعة لوكلاء البيانات على بنيتها ويمكنها تأمينها. أضف تسجيل دخول وحسابات للقراءة فقط قبل ربط بيانات حقيقية. لم تُجرِ PromptQuorum أي اختبار."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[DB-GPT documentation](http://docs.dbgpt.cn) — اطُّلع عليه في 25 ديسمبر 2026",
          "[DB-GPT README](https://github.com/eosphoros-ai/DB-GPT) — اطُّلع عليه في 25 ديسمبر 2026",
          "[Disclaimer](https://github.com/eosphoros-ai/DB-GPT/blob/main/DISCKAIMER.md) — اطُّلع عليه في 25 ديسمبر 2026",
          "[Ollama configuration](https://github.com/eosphoros-ai/DB-GPT/blob/main/configs/dbgpt-proxy-ollama.toml) — اطُّلع عليه في 25 ديسمبر 2026",
          "[Installation from source (hardware)](https://github.com/eosphoros-ai/DB-GPT/blob/main/docs/docs/installation/sourcecode.md) — اطُّلع عليه في 25 ديسمبر 2026",
          "[Installer script](https://github.com/eosphoros-ai/DB-GPT/blob/main/scripts/install/install.sh) — اطُّلع عليه في 25 ديسمبر 2026",
          "[Release v0.8.3](https://github.com/eosphoros-ai/DB-GPT/releases/tag/v0.8.3) — اطُّلع عليه في 25 ديسمبر 2026"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "مقالات ذات صلة",
        "items": [
          "[Wren AI مراجعة](/ar/power-local-llm/wren-ai-review) — طبقة دلالية وسطر أوامر لوكلائك",
          "[Chat2DB مراجعة](/ar/power-local-llm/chat2db-review) — عميل SQL مع مساعد ذكاء اصطناعي",
          "[Dux مراجعة](/ar/power-local-llm/dux-review) — تطبيق مكتبي لسؤال ملفات البيانات محليًا",
          "[دليل برامج LLM المحلية](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي."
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
    "theme": "Local AI Agents & Tool Use",
    "title": "DB-GPT 没有内置登录：部署前请先确认",
    "seoTitle": "DB-GPT 没有内置登录功能：部署到服务器前请先确认",
    "intro": "DB-GPT 是 eosphoros-ai 组织的开源数据助手，可连接数据库，借助 AI 智能体编写查询、生成报告和仪表盘。0.8.3 版本日期为 2026年11月17日。本文依据 README、文档、免责声明和配置文件撰写；PromptQuorum 没有安装或测试 DB-GPT。",
    "metaDescription": "DB-GPT 评测：面向数据库的开源数据智能体，可生成查询、报告和仪表盘。其免责声明称没有内置登录、认证或授权机制，使用本地模型也需要单独配置，连接真实数据和部署前请先确认这些要点。",
    "twitterDescription": "DB-GPT 评测：自建数据智能体。连接数据库前先确认缺少登录功能以及模型配置。",
    "audience": "想自建数据库问答助手、并需要了解安全与模型默认设置的分析师和开发者。",
    "readTime": "阅读约6分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "DB-GPT 评测",
    "targetKeywords": [
      "DB-GPT 评测",
      "DB-GPT 安装",
      "DB-GPT Ollama",
      "开源 Text-to-SQL",
      "自建数据智能体",
      "DB-GPT 安全"
    ],
    "current_models_mentioned": [
      "Ollama",
      "vLLM",
      "llama.cpp"
    ],
    "current_hardware_mentioned": [
      "NVIDIA GPU",
      "CPU"
    ],
    "leadAnswerBlock": "**DB-GPT 是在你自己的服务器上把数据问题变成查询、报告和仪表盘的开源智能体。** **其免责声明称没有内置登录，因此应在前面加访问控制。**",
    "quickAnswerTop": {
      "zh": {
        "question": "DB-GPT 能用本地模型吗？",
        "answer": "能。仓库提供 Ollama、vLLM 和 llama.cpp 配置。安装脚本列出的配置档以云端服务商 API 密钥为主，本地使用需另行配置。",
        "bullets": [
          "网页界面默认使用 5670 端口。",
          "代码采用 MIT 许可证。",
          "可连接数据库服务器和文件。",
          "提供 macOS 与 Linux 安装脚本。"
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
        "label": "安装 DB-GPT 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "DB-GPT 是什么？",
        "anchor": "what-is-db-gpt"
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
        "label": "资料可确认的功能",
        "anchor": "key-features"
      },
      {
        "label": "数据流向与隐私",
        "anchor": "privacy"
      },
      {
        "label": "适合谁用",
        "anchor": "who-should-use"
      },
      {
        "label": "我们无法核实的内容",
        "anchor": "who-should-not-use"
      },
      {
        "label": "竞品与替代方案",
        "anchor": "vs-alternatives"
      },
      {
        "label": "常见问题",
        "anchor": "faq"
      },
      {
        "label": "总结",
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
        "id": "tldr",
        "title": "核心要点",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "DB-GPT 是让 AI 智能体查询你的数据库并准备报告的自建数据助手。"
          },
          {
            "type": "plain-terms",
            "text": "连接数据库，用自然语言提问，再检查生成的查询、图表或报告。"
          }
        ],
        "items": [
          "最新版本为 2026年11月17日的 0.8.3，最后一次提交为 2026年12月23日，不触发停滞警告。",
          "价格：MIT 许可下免费。",
          "README 列出 MySQL、PostgreSQL、SQLite、DuckDB、ClickHouse、Oracle 等数据源。",
          "文档建议：托管模型需 4 核 CPU 与 8GB 内存，本地模型需 24GB 及以上显卡。",
          "README 指出本地执行不等于容器隔离。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "依据 2026年12月25日查阅的仓库资料。PromptQuorum 未安装或测试 DB-GPT。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 DB-GPT 之前",
        "content": "**把 DB-GPT 当作能接触数据的服务来加固。**",
        "items": [
          "不易注意：[免责声明](https://github.com/eosphoros-ai/DB-GPT/blob/main/DISCKAIMER.md)称项目有意不集成任何用户登录、认证或授权机制，并建议生产环境自行添加。",
          "已知限制：目录中出现数据源不代表能连通，需要驱动和凭据。",
          "注意：Ollama 示例配置让网页服务监听 0.0.0.0，并带有占位加密密钥，应当修改。",
          "替代选择：[Wren AI](/zh/power-local-llm/wren-ai-review)、[Chat2DB](/zh/power-local-llm/chat2db-review) 或 [Dux](/zh/power-local-llm/dux-review)。",
          "本页补充：访问控制与本地模型路径放在一起说明。"
        ],
        "note": "本页不是安全审计。"
      },
      "overview": {
        "id": "what-is-db-gpt",
        "title": "DB-GPT 是什么？",
        "content": [
          "**DB-GPT 整合数据连接、业务定义、专家技能和智能体流程。** README 列出查询结果表、图表、分析报告和可编辑仪表盘。",
          "发布在 [eosphoros-ai/DB-GPT](https://github.com/eosphoros-ai/DB-GPT)，文档见 [docs.dbgpt.cn](http://docs.dbgpt.cn/zh-CN/)。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**README 提供安装脚本、PyPI 和源码构建。**"
        ],
        "columns": [
          "选项",
          "获取途径"
        ],
        "rows": [
          {
            "选项": "安装脚本（macOS、Linux）",
            "获取途径": "`curl -fsSL https://raw.githubusercontent.com/eosphoros-ai/DB-GPT/main/scripts/install/install.sh -o install.sh`, `less install.sh`, `bash install.sh`"
          },
          {
            "选项": "PyPI",
            "获取途径": "`pip install dbgpt-app` 后执行 `dbgpt start`，需 Python 3.10 及以上"
          },
          {
            "选项": "Docker Compose",
            "获取途径": "仓库含 compose 文件，示例使用 SiliconFlow 密钥"
          },
          {
            "选项": "官方网站",
            "获取途径": "[docs.dbgpt.cn/zh-CN](http://docs.dbgpt.cn/zh-CN/)"
          },
          {
            "选项": "源代码",
            "获取途径": "[GitHub](https://github.com/eosphoros-ai/DB-GPT/blob/main/README.zh.md)"
          }
        ],
        "note": "按 README 建议，运行前先阅读脚本。"
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "系统要求",
        "content": [
          "**要求取决于模型在哪里运行。**"
        ],
        "columns": [
          "项目",
          "资料的说法"
        ],
        "rows": [
          {
            "项目": "托管模型",
            "资料的说法": "4 核 CPU、8GB 内存，无需显卡"
          },
          {
            "项目": "本地模型",
            "资料的说法": "文档建议 8 核 CPU、32GB 内存和 24GB 及以上显卡"
          },
          {
            "项目": "Python",
            "资料的说法": "PyPI 方式需 3.10 及以上"
          },
          {
            "项目": "数据访问",
            "资料的说法": "数据源的驱动和凭据"
          }
        ],
        "note": "以上为文档建议，并非实测。"
      },
      "features": {
        "id": "key-features",
        "title": "资料可确认的功能",
        "content": [
          "**以下内容来自文档，未经测试。**"
        ],
        "items": [
          "**语义中心。** 维护指标定义和表含义并记录发布版本。",
          "**插件与技能。** 查询、分析、SQL 优化和财务专家。",
          "**仪表盘。** 规划、生成、编辑，应用前可复核。",
          "**工作流。** 可视化编排智能体步骤与分支。",
          "**定时任务。** 服务在线时重复执行。",
          "**中文资料。** 仓库有中文 README，文档提供中文版。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**数据去向取决于所配置的模型。** 本地服务商使模型调用留在本机；云端服务商会收到提示词和智能体附带的数据。",
          "README 建议使用只读、最小权限账号并核对重要数字。安装脚本声明不收集遥测。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "以上为项目声明，PromptQuorum 未检查网络流量。"
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "适合谁用",
        "items": [
          "**能运维服务器并加装登录**的数据团队。",
          "**基于智能体开发数据应用**的开发者。",
          "**有显卡、想对敏感数据用本地模型**的分析师。"
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "我们无法核实的内容",
        "items": [
          "**回答准确性。** 未核查生成的 SQL 与报告。",
          "**隔离。** 未测试沙箱行为。",
          "**网络流量。** 未验证遥测声明。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "竞品与替代方案",
        "columns": [
          "应用",
          "平台",
          "价格／许可证",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[Wren AI](/zh/power-local-llm/wren-ai-review)",
            "平台": "Self-hosted",
            "价格／许可证": "开放核心／Apache-2.0",
            "主要区别": "为你的智能体提供语义层和命令行"
          },
          {
            "应用": "[Chat2DB](/zh/power-local-llm/chat2db-review)",
            "平台": "Mac, Windows, Linux",
            "价格／许可证": "免费增值／源码可见",
            "主要区别": "带 AI 助手的 SQL 客户端"
          },
          {
            "应用": "[Dux](/zh/power-local-llm/dux-review)",
            "平台": "Mac, Windows",
            "价格／许可证": "免费／MIT",
            "主要区别": "在本地向数据文件提问的桌面应用"
          }
        ],
        "note": "以上均未与 DB-GPT 做对比测试。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "能直接暴露到公网吗？",
            "a": "不加保护不可以：项目说明没有内置登录，应使用认证服务并限制网络。"
          },
          {
            "q": "需要显卡吗？",
            "a": "托管模型不需要；本地模型文档建议 24GB 及以上显卡。"
          },
          {
            "q": "使用哪个网址？",
            "a": "README 称服务启动后在 localhost 的 5670 端口打开界面。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "总结",
        "content": "DB-GPT 适合想在自有设施上使用功能广泛的数据智能体平台、并能自行加固的团队。接入真实数据前请添加登录并使用只读账号。PromptQuorum 没有做任何测试。"
      },
      "sources": {
        "id": "sources",
        "title": "资料来源",
        "items": [
          "[DB-GPT documentation](http://docs.dbgpt.cn/zh-CN/) — 2026年12月25日查阅",
          "[DB-GPT README](https://github.com/eosphoros-ai/DB-GPT) — 2026年12月25日查阅",
          "[Disclaimer](https://github.com/eosphoros-ai/DB-GPT/blob/main/DISCKAIMER.md) — 2026年12月25日查阅",
          "[Ollama configuration](https://github.com/eosphoros-ai/DB-GPT/blob/main/configs/dbgpt-proxy-ollama.toml) — 2026年12月25日查阅",
          "[Installation from source (hardware)](https://github.com/eosphoros-ai/DB-GPT/blob/main/docs/docs/installation/sourcecode.md) — 2026年12月25日查阅",
          "[Installer script](https://github.com/eosphoros-ai/DB-GPT/blob/main/scripts/install/install.sh) — 2026年12月25日查阅",
          "[Release v0.8.3](https://github.com/eosphoros-ai/DB-GPT/releases/tag/v0.8.3) — 2026年12月25日查阅"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Wren AI 评测](/zh/power-local-llm/wren-ai-review) — 为你的智能体提供语义层和命令行",
          "[Chat2DB 评测](/zh/power-local-llm/chat2db-review) — 带 AI 助手的 SQL 客户端",
          "[Dux 评测](/zh/power-local-llm/dux-review) — 在本地向数据文件提问的桌面应用",
          "[本地 LLM 软件目录](/zh/directory) — 本地 AI 工具完整目录。"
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
    "theme": "Local AI Agents & Tool Use",
    "title": "DB-GPT는 자체 로그인 없음: 배포 전 확인",
    "seoTitle": "DB-GPT는 자체 로그인이 없으니 배포 전에 확인",
    "intro": "DB-GPT는 eosphoros-ai 조직의 오픈소스 데이터 어시스턴트입니다. 데이터베이스를 연결하고 AI 에이전트로 쿼리, 보고서, 대시보드를 만듭니다. 버전 0.8.3은 2026년 11월 17일 자입니다. 이 글은 README, 문서, 면책 조항, 설정 파일을 바탕으로 하며 PromptQuorum은 테스트하지 않았습니다.",
    "metaDescription": "DB-GPT 리뷰: 내 데이터베이스용 오픈소스 데이터 에이전트. 면책 조항상 내장 로그인이 없으며 로컬 모델은 별도 설정이 필요합니다.",
    "twitterDescription": "DB-GPT 리뷰: 직접 호스팅하는 데이터 에이전트. 데이터베이스 연결 전에 로그인 부재와 모델 설정을 확인하십시오.",
    "audience": "데이터베이스 질의용 자체 호스팅 어시스턴트를 원하고 보안과 모델 기본값을 알아야 하는 분석가와 개발자입니다.",
    "readTime": "6분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "DB-GPT 리뷰",
    "targetKeywords": [
      "DB-GPT 리뷰",
      "DB-GPT 설치",
      "DB-GPT Ollama",
      "오픈소스 Text-to-SQL",
      "셀프 호스팅 데이터 에이전트",
      "DB-GPT 보안"
    ],
    "current_models_mentioned": [
      "Ollama",
      "vLLM",
      "llama.cpp"
    ],
    "current_hardware_mentioned": [
      "NVIDIA GPU",
      "CPU"
    ],
    "leadAnswerBlock": "**DB-GPT는 데이터 질문을 내 서버에서 쿼리, 보고서, 대시보드로 바꾸는 오픈소스 에이전트입니다.** **면책 조항은 내장 로그인이 없다고 밝히므로 앞단에 접근 통제가 필요합니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "로컬 모델로 사용할 수 있습니까?",
        "answer": "가능합니다. 저장소에 Ollama, vLLM, llama.cpp 설정이 있습니다. 설치 스크립트의 프로필은 클라우드 업체 API 키 중심이므로 로컬은 별도 설정입니다.",
        "bullets": [
          "웹 화면은 기본 5670 포트입니다.",
          "코드는 MIT 라이선스입니다.",
          "데이터베이스 서버와 파일에 연결합니다.",
          "macOS·Linux용 설치 스크립트가 있습니다."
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
        "label": "DB-GPT 설치 전에 확인할 사항",
        "anchor": "before-you-install"
      },
      {
        "label": "DB-GPT란 무엇인가",
        "anchor": "what-is-db-gpt"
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
        "label": "자료로 확인되는 기능",
        "anchor": "key-features"
      },
      {
        "label": "데이터 흐름과 개인정보",
        "anchor": "privacy"
      },
      {
        "label": "적합한 사용자",
        "anchor": "who-should-use"
      },
      {
        "label": "확인하지 못한 사항",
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
        "id": "tldr",
        "title": "핵심 내용",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "DB-GPT는 AI 에이전트가 내 데이터베이스를 조회하고 보고서를 준비하는 자체 호스팅 데이터 어시스턴트입니다."
          },
          {
            "type": "plain-terms",
            "text": "데이터베이스를 연결하고 일상어로 묻고 생성된 쿼리, 차트, 보고서를 검토합니다."
          }
        ],
        "items": [
          "최신 버전은 2026년 11월 17일의 0.8.3이며 마지막 커밋은 2026년 12월 23일이어서 방치 경고 대상이 아닙니다.",
          "가격은 MIT 라이선스 무료입니다.",
          "README는 MySQL, PostgreSQL, SQLite, DuckDB, ClickHouse, Oracle 등을 안내합니다.",
          "문서 권장 사양은 호스팅 모델에 CPU 4코어와 8GB RAM, 로컬 모델에 24GB 이상 GPU입니다.",
          "README는 로컬 실행이 컨테이너 격리가 아니라고 밝힙니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "2026년 12월 25일에 확인한 저장소 자료 기준이며 PromptQuorum은 DB-GPT를 테스트하지 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "DB-GPT 설치 전에 확인할 사항",
        "content": "**DB-GPT는 데이터에 접근하는 서비스로 보고 그에 맞게 보호하십시오.**",
        "items": [
          "눈에 띄지 않는 점: [면책 조항](https://github.com/eosphoros-ai/DB-GPT/blob/main/DISCKAIMER.md)은 로그인, 인증, 권한 관리 기능을 의도적으로 넣지 않았다고 밝히며 운영 환경에서는 직접 추가하라고 권합니다.",
          "알려진 제한: 데이터 소스 목록에 있다고 연결이 보장되지 않으며 드라이버와 자격 증명이 필요합니다.",
          "주의: Ollama 예제 설정은 웹 서버를 0.0.0.0에 열고 자리표시용 암호화 키를 담고 있으니 바꾸십시오.",
          "대안: [Wren AI](/ko/power-local-llm/wren-ai-review), [Chat2DB](/ko/power-local-llm/chat2db-review), [Dux](/ko/power-local-llm/dux-review).",
          "이 글이 더하는 것: 접근 통제와 로컬 모델 경로를 한곳에 정리했습니다."
        ],
        "note": "이 글은 보안 감사가 아닙니다."
      },
      "overview": {
        "id": "what-is-db-gpt",
        "title": "DB-GPT란 무엇인가",
        "content": [
          "**DB-GPT는 데이터 연결, 업무 정의, 전문 스킬, 에이전트 흐름을 하나로 묶습니다.** README는 결과 표, 차트, 분석 보고서, 편집 가능한 대시보드를 소개합니다.",
          "[eosphoros-ai/DB-GPT](https://github.com/eosphoros-ai/DB-GPT)에서 공개하며 문서는 [docs.dbgpt.cn](http://docs.dbgpt.cn)에 있습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": [
          "**README는 설치 스크립트, PyPI, 소스 빌드를 제공합니다.**"
        ],
        "columns": [
          "항목",
          "받는 곳"
        ],
        "rows": [
          {
            "항목": "설치 스크립트(macOS, Linux)",
            "받는 곳": "`curl -fsSL https://raw.githubusercontent.com/eosphoros-ai/DB-GPT/main/scripts/install/install.sh -o install.sh`, `less install.sh`, `bash install.sh`"
          },
          {
            "항목": "PyPI",
            "받는 곳": "`pip install dbgpt-app` 후 `dbgpt start`, Python 3.10 이상"
          },
          {
            "항목": "Docker Compose",
            "받는 곳": "저장소에 compose 파일이 있으며 예시는 SiliconFlow 키를 씁니다"
          },
          {
            "항목": "공식 웹사이트",
            "받는 곳": "[docs.dbgpt.cn](http://docs.dbgpt.cn)"
          },
          {
            "항목": "소스 코드",
            "받는 곳": "[GitHub](https://github.com/eosphoros-ai/DB-GPT)"
          }
        ],
        "note": "README 권고대로 실행 전에 스크립트를 읽으십시오."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "요구 사항",
        "content": [
          "**요건은 모델이 어디서 돌아가는지에 달려 있습니다.**"
        ],
        "columns": [
          "구분",
          "자료의 설명"
        ],
        "rows": [
          {
            "구분": "호스팅 모델",
            "자료의 설명": "CPU 4코어, RAM 8GB, GPU 불필요"
          },
          {
            "구분": "로컬 모델",
            "자료의 설명": "문서 기준 CPU 8코어, RAM 32GB, 24GB 이상 GPU"
          },
          {
            "구분": "Python",
            "자료의 설명": "PyPI 방식은 3.10 이상"
          },
          {
            "구분": "데이터 접근",
            "자료의 설명": "소스용 드라이버와 자격 증명"
          }
        ],
        "note": "문서의 권장값이며 측정치가 아닙니다."
      },
      "features": {
        "id": "key-features",
        "title": "자료로 확인되는 기능",
        "content": [
          "**다음은 문서 내용이며 테스트하지 않았습니다.**"
        ],
        "items": [
          "**시맨틱 센터.** 지표와 테이블 의미를 게시 버전으로 관리합니다.",
          "**플러그인과 스킬.** 조회, 분석, SQL 최적화, 금융 전문 기능.",
          "**대시보드.** 계획, 생성, 편집하며 적용 전에 검토합니다.",
          "**워크플로.** 에이전트 단계와 분기를 시각적으로 편집합니다.",
          "**예약 작업.** 서비스가 켜져 있는 동안 반복합니다.",
          "**한국어 확인.** 저장소 README는 영어, 중국어, 일본어 등이며 한국어판은 확인되지 않았습니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**데이터가 가는 곳은 설정한 모델에 달려 있습니다.** 로컬 제공자는 호출이 내 기기에 남고 클라우드 제공자는 프롬프트와 에이전트가 담은 데이터를 받습니다.",
          "README는 읽기 전용 최소 권한 계정과 중요한 수치의 검토를 권합니다. 설치 스크립트는 원격 측정을 수집하지 않는다고 밝힙니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "프로젝트의 설명이며 PromptQuorum은 트래픽을 확인하지 않았습니다."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "적합한 사용자",
        "items": [
          "**서버를 운영하고 로그인을 덧붙일 수 있는** 데이터 팀.",
          "**에이전트 기반 데이터 앱을 만드는** 개발자.",
          "**GPU가 있고 민감한 데이터에 로컬 모델을 쓰려는** 분석가."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "확인하지 못한 사항",
        "items": [
          "**답변 정확도.** 생성된 SQL과 보고서를 확인하지 않았습니다.",
          "**격리.** 샌드박스 동작을 테스트하지 않았습니다.",
          "**네트워크 트래픽.** 원격 측정 설명을 검증하지 않았습니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "경쟁 제품과 대안",
        "columns": [
          "앱",
          "플랫폼",
          "가격／라이선스",
          "주요 차이"
        ],
        "rows": [
          {
            "앱": "[Wren AI](/ko/power-local-llm/wren-ai-review)",
            "플랫폼": "Self-hosted",
            "가격／라이선스": "오픈 코어／Apache-2.0",
            "주요 차이": "내 AI 에이전트를 위한 시맨틱 계층과 CLI"
          },
          {
            "앱": "[Chat2DB](/ko/power-local-llm/chat2db-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격／라이선스": "프리미엄 혼합／소스 공개형",
            "주요 차이": "AI 어시스턴트가 있는 SQL 클라이언트"
          },
          {
            "앱": "[Dux](/ko/power-local-llm/dux-review)",
            "플랫폼": "Mac, Windows",
            "가격／라이선스": "무료／MIT",
            "주요 차이": "데이터 파일에 로컬로 질문하는 데스크톱 앱"
          }
        ],
        "note": "DB-GPT와 비교 테스트한 적은 없습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "인터넷에 공개해도 됩니까?",
            "a": "보호 없이는 안 됩니다. 내장 로그인이 없으므로 인증 서비스와 네트워크 제한을 두십시오."
          },
          {
            "q": "GPU가 필요합니까?",
            "a": "호스팅 모델은 필요 없고, 로컬 모델은 문서상 24GB 이상을 권합니다."
          },
          {
            "q": "어떤 주소를 씁니까?",
            "a": "README에 따르면 서버 시작 후 localhost의 5670 포트에서 엽니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "총평",
        "content": "DB-GPT는 자체 인프라에서 폭넓은 데이터 에이전트 플랫폼을 원하고 직접 보호할 수 있는 팀에 맞습니다. 실제 데이터를 연결하기 전에 로그인을 추가하고 읽기 전용 계정을 쓰십시오. PromptQuorum은 테스트하지 않았습니다."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[DB-GPT documentation](http://docs.dbgpt.cn) — 2026년 12월 25일 확인",
          "[DB-GPT README](https://github.com/eosphoros-ai/DB-GPT) — 2026년 12월 25일 확인",
          "[Disclaimer](https://github.com/eosphoros-ai/DB-GPT/blob/main/DISCKAIMER.md) — 2026년 12월 25일 확인",
          "[Ollama configuration](https://github.com/eosphoros-ai/DB-GPT/blob/main/configs/dbgpt-proxy-ollama.toml) — 2026년 12월 25일 확인",
          "[Installation from source (hardware)](https://github.com/eosphoros-ai/DB-GPT/blob/main/docs/docs/installation/sourcecode.md) — 2026년 12월 25일 확인",
          "[Installer script](https://github.com/eosphoros-ai/DB-GPT/blob/main/scripts/install/install.sh) — 2026년 12월 25일 확인",
          "[Release v0.8.3](https://github.com/eosphoros-ai/DB-GPT/releases/tag/v0.8.3) — 2026년 12월 25일 확인"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Wren AI 리뷰](/ko/power-local-llm/wren-ai-review) — 내 AI 에이전트를 위한 시맨틱 계층과 CLI",
          "[Chat2DB 리뷰](/ko/power-local-llm/chat2db-review) — AI 어시스턴트가 있는 SQL 클라이언트",
          "[Dux 리뷰](/ko/power-local-llm/dux-review) — 데이터 파일에 로컬로 질문하는 데스크톱 앱",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록."
        ]
      }
    }
  },
}
