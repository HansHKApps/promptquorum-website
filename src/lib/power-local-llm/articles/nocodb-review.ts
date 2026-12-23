// NocoDB Review: self-hostable no-code database; AI angle = NocoAI + AI fields/buttons/workflow steps through an OpenAI-compatible model connection (self-hosted AI: Business plan and above per the docs)
// Slug: nocodb-review
// Facts read 2026-12-23 from nocodb.com (home/platform AI page, OpenAI-compatible integration page, pricing, privacy, terms, docs: noco-ai, self-hosting, environment variables, 16 Dec 2026 incident report),
// the GitHub repo and API (nocodb/nocodb: LICENSE.md Sustainable Use License, release 2026.12.0 published 2026-12-18, last push 2026-12-22, README) and the App Store listing id6845404260.
// Not hands-on tested; no local model was connected. Stale-project warning is OFF (repo updated 2026-12-22).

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
    "heroImage": "/images/nocodb-review-hero-en.webp",
    "title": "NocoDB Review: No-Code Database with Self-Hosted AI Options",
    "seoTitle": "NocoDB Review: No-Code Database and Its Self-Hosted AI",
    "intro": "NocoDB is a no-code platform that puts tables, internal apps, workflows and an AI assistant on top of your own database. It is not a local AI app: its AI features call a model you connect, which can be an endpoint you host yourself. This review covers the AI angle, what self-hosting changes and what to compare.",
    "metaDescription": "NocoDB is a no-code database you self-host with Docker. Its AI features use OpenAI-compatible model endpoints, including self-hosted ones, on licensed self-hosted plans.",
    "twitterDescription": "NocoDB review: self-hostable no-code database whose AI features can use your own OpenAI-compatible endpoint. Sources checked, not hands-on tested.",
    "audience": "Teams and self-hosters who run internal data tools and want to know whether NocoDB's AI features can use a model they host themselves.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "nocodb review",
    "targetKeywords": [
      "nocodb review",
      "nocodb ai",
      "nocodb self hosted",
      "nocodb openai compatible",
      "self hosted airtable alternative"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**NocoDB is a self-hostable no-code database whose AI features call a model you connect, which can be a model you host yourself.** It is a database tool first, and the documentation says self-hosted AI needs a Business plan or above. This review is based on the website, documentation and repository, not on hands-on testing.",
    "quickAnswerTop": {
      "en": {
        "question": "Can NocoDB use a local model?",
        "answer": "According to NocoDB, its OpenAI-compatible integration accepts any endpoint that speaks the OpenAI API, including models you host yourself; the docs do not name Ollama, and PromptQuorum did not test one.",
        "bullets": [
          "Runs with Docker; the Community edition is free to self-host.",
          "The docs say self-hosted deployments (Business plan and above) must configure their own AI integration.",
          "Per the docs, telemetry is on by default and an environment variable turns it off."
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
        "label": "Get NocoDB",
        "anchor": "get-it"
      },
      {
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "What It Does",
        "anchor": "what-is-nocodb"
      },
      {
        "label": "AI and Model Options",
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
            "text": "NocoDB is a no-code platform that turns a database into tables, views, internal apps, workflows and AI features."
          },
          {
            "type": "plain-terms",
            "text": "You run it on your own server, connect a database, and add an AI model through a base URL and API key if you want the AI features."
          }
        ],
        "items": [
          "The AI features are the NocoAI assistant, AI fields and buttons, workflow generation steps and a built-in MCP server.",
          "Model connections take a base URL, an API key and a model list; the platform page names OpenAI, Claude, Gemini, Azure, Bedrock and Mistral among the providers.",
          "The Community edition license allows internal business and personal or non-commercial use, with limits on offering NocoDB to others.",
          "NocoDB itself needs at least 2 vCPU, 2 GB RAM and 10 GB disk; a local model needs its own hardware.",
          "Prebuilt binaries are no longer published, so installation goes through Docker."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get NocoDB",
        "content": [
          "**Run NocoDB with Docker: one `docker run` command starts it with SQLite on port 8080, and a one-line installer sets up a Linux server with PostgreSQL and Redis.** A terminal and Docker are required."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Website",
            "Link": "[nocodb.com](https://nocodb.com/)"
          },
          {
            "Item": "Quickstart",
            "Link": "[Self-hosting docs](https://nocodb.com/docs/self-hosting)"
          },
          {
            "Item": "iPhone and iPad",
            "Link": "[NocoDB on the App Store](https://apps.apple.com/app/id6845404260)"
          },
          {
            "Item": "Source code",
            "Link": "[NocoDB on GitHub](https://github.com/nocodb/nocodb)"
          },
          {
            "Item": "AI documentation",
            "Link": "[NocoAI docs](https://nocodb.com/docs/product-docs/noco-ai)"
          },
          {
            "Item": "Model connection",
            "Link": "[OpenAI-compatible integration](https://nocodb.com/platform/integrations/openai-compatible)"
          },
          {
            "Item": "Privacy policy",
            "Link": "[NocoDB privacy policy](https://nocodb.com/privacy)"
          },
          {
            "Item": "License",
            "Link": "[License text](https://github.com/nocodb/nocodb/blob/develop/LICENSE.md)"
          }
        ],
        "note": "The iPhone and iPad app signs in to NocoDB Cloud or to your own server; the README lists an Android app as coming soon."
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
            "SnapOtter": "2026.12.0"
          },
          {
            "Attribute": "Last updated",
            "SnapOtter": "22 December 2026"
          },
          {
            "Attribute": "License",
            "SnapOtter": "Sustainable Use License (fair-code)"
          },
          {
            "Attribute": "Platform",
            "SnapOtter": "Docker on Linux, macOS, Windows; iPhone and iPad app"
          },
          {
            "Attribute": "Hardware",
            "SnapOtter": "Minimum 2 vCPU, 2 GB RAM, 10 GB disk, without a model"
          },
          {
            "Attribute": "GPU",
            "SnapOtter": "Not used by NocoDB; a local model needs its own"
          },
          {
            "Attribute": "Price",
            "SnapOtter": "Community edition free; paid self-hosted plans per seat"
          },
          {
            "Attribute": "Company",
            "SnapOtter": "NocoDB Inc, Delaware (United States)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-nocodb",
        "title": "What NocoDB Does",
        "content": [
          "**NocoDB turns a database into spreadsheet-style tables with grid, kanban, calendar, gallery and form views, plus internal apps, dashboards and automations.** You can start with its own tables or connect an existing PostgreSQL, MySQL, SQL Server or Oracle database and work on the live tables, according to the README.",
          "Workflows, scripts and webhooks handle automation, and REST APIs, an SDK and a built-in MCP server let other tools and AI agents read and write the data. Roles and row-level permissions control who sees what.",
          "The pricing page says the Community edition is free to self-host at any size; self-hosted Business and Scale plans are charged per seat, and Enterprise adds SCIM, air-gapped installation and white labelling."
        ]
      },
      "details": {
        "id": "local-ai-tools",
        "title": "AI Features and Model Connections",
        "content": [
          "**NocoDB's AI features call a model you connect; no model runs inside NocoDB itself.** NocoAI is an assistant that builds tables, fields, views, workflows and dashboards, answers questions about your data and edits records, and asks for approval before destructive actions or publishing.",
          "The OpenAI-compatible integration takes an API base URL and an API key, then you choose which models to offer. NocoDB says it works with any endpoint that speaks the OpenAI API, including models you host yourself; its docs do not name Ollama, vLLM or LM Studio, and PromptQuorum did not test a local model.",
          "On NocoDB Cloud, NocoAI needs a Plus plan or above and runs on included credits or your own key. For self-hosted deployments the docs say you must configure your own AI integration, and they put that at the Business plan and above."
        ],
        "columns": [
          "Feature",
          "What it does"
        ],
        "rows": [
          {
            "Feature": "NocoAI assistant",
            "What it does": "Builds and edits bases from plain-language requests"
          },
          {
            "Feature": "AI fields",
            "What it does": "Write or extract a value for each record"
          },
          {
            "Feature": "AI buttons",
            "What it does": "Act on the record you have open"
          },
          {
            "Feature": "Workflow steps",
            "What it does": "Generate text or structured data"
          },
          {
            "Feature": "MCP server",
            "What it does": "Lets your own agents read and write bases"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Limits",
        "content": [
          "**On a self-hosted install your records stay in your own database; whether prompts leave it depends on the model endpoint you configure.** PromptQuorum did not inspect the traffic, and the docs do not say what NocoDB sends to the endpoint."
        ],
        "items": [
          "Telemetry is on by default; the environment-variable docs say NC_DISABLE_TELE turns it off, and ask users to leave it on.",
          "The same docs list NC_DISABLE_MANAGED_GATEWAY, which turns off all NocoDB-hosted services for an install; hosted services are on by default for licensed installs.",
          "NocoDB's privacy policy says AI observability and quality-assurance providers may process conversation content, inputs and outputs, and refers readers to the NocoAI Terms, which PromptQuorum did not read.",
          "In its report of 16 December 2026, NocoDB says an attacker reached parts of NocoDB Cloud's infrastructure; license details for some self-hosted installs were exposed and are being reissued, and no published Docker image was altered. The 2026.12.0 release notes recommend upgrading.",
          "Offering NocoDB to third parties as a hosted service may need a commercial license, according to the self-hosting docs."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "NocoDB vs. Alternatives",
        "content": [
          "These no-code database tools overlap on tables and AI fields."
        ],
        "columns": [
          "Tool",
          "Pick it when",
          "Price"
        ],
        "rows": [
          {
            "Tool": "NocoDB",
            "Pick it when": "You want spreadsheet-style views, internal apps and an MCP server on your own database",
            "Price": "Free Community edition; paid plans"
          },
          {
            "Tool": "[Baserow](/power-local-llm/baserow-review)",
            "Pick it when": "You want an AI field that can run on a local Ollama model",
            "Price": "Free; paid plans"
          },
          {
            "Tool": "[Grist](/power-local-llm/grist-review)",
            "Pick it when": "You want a relational spreadsheet with Python formulas",
            "Price": "Free; paid plans"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is NocoDB open source?",
            "a": "NocoDB uses the Sustainable Use License, which its docs describe as fair-code: free for internal business and personal or non-commercial use, with limits on offering it to others."
          },
          {
            "q": "Does NocoDB need a GPU?",
            "a": "No. NocoDB does not run models itself; a local model needs its own hardware on a separate server."
          },
          {
            "q": "Is there a mobile app?",
            "a": "Yes for iPhone and iPad; the App Store app connects to NocoDB Cloud or your own server. The README lists Android as coming soon."
          },
          {
            "q": "Can it run without internet?",
            "a": "The self-hosting docs describe standard, air-gapped and fully offline license activation, but they do not say how the AI features behave without a network."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "NocoDB suits teams that want a self-hosted no-code database and may add AI features later through a model endpoint they control.",
          "The reservations: self-hosted AI needs a paid plan per the docs, Ollama and other local servers are not documented by name, the docs say telemetry is on by default, the license limits use to internal business and non-commercial purposes, and NocoDB reported an incident in its cloud infrastructure in December 2026."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[GitHub](https://github.com/nocodb/nocodb) — README, license text, releases.",
          "[NocoDB website](https://nocodb.com/) and [pricing](https://nocodb.com/pricing) — editions and plans.",
          "[Self-hosting docs](https://nocodb.com/docs/self-hosting) — install options, requirements and licensing.",
          "[NocoAI docs](https://nocodb.com/docs/product-docs/noco-ai) — assistant features and plan notes.",
          "[OpenAI-compatible integration](https://nocodb.com/platform/integrations/openai-compatible) — model connections.",
          "[Environment variables](https://nocodb.com/docs/self-hosting/environment-variables) — telemetry and hosted-service switches.",
          "[Privacy policy](https://nocodb.com/privacy) and [terms](https://nocodb.com/terms-of-service) — company details and AI data handling.",
          "[Incident report](https://nocodb.com/blog/security-disclosure-december-16-2026) and [release 2026.12.0](https://github.com/nocodb/nocodb/releases/tag/2026.12.0) — security notes and version."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Baserow Review](/power-local-llm/baserow-review) — a no-code database with an AI field for local models.",
          "[Grist Review](/power-local-llm/grist-review) — a relational spreadsheet with an AI assistant.",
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
    "heroImage": "/images/nocodb-review-hero-de.webp",
    "title": "NocoDB Test: No-Code-Datenbank mit KI-Optionen für Selbsthoster",
    "seoTitle": "NocoDB Test: No-Code-Datenbank und ihre selbst gehostete KI",
    "intro": "NocoDB ist eine No-Code-Plattform, die Tabellen, interne Apps, Workflows und einen KI-Assistenten auf Ihre eigene Datenbank setzt. Es ist keine App für lokale KI: Die KI-Funktionen rufen ein Modell auf, das Sie anbinden und das auch ein selbst betriebener Endpunkt sein kann. Dieser Test zeigt die KI-Seite, was Selbsthosting ändert und was sich zum Vergleichen lohnt.",
    "metaDescription": "NocoDB ist eine No-Code-Datenbank zum Selbsthosten mit Docker. Die KI-Funktionen nutzen OpenAI-kompatible Modell-Endpunkte, auch selbst betriebene, in lizenzierten Tarifen.",
    "twitterDescription": "NocoDB im Test: selbst hostbare No-Code-Datenbank, deren KI-Funktionen einen eigenen OpenAI-kompatiblen Endpunkt nutzen können. Quellen geprüft, nicht selbst getestet.",
    "audience": "Teams und Selbsthoster mit internen Datenwerkzeugen, die wissen wollen, ob die KI-Funktionen von NocoDB ein selbst betriebenes Modell nutzen können.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "nocodb review",
    "targetKeywords": [
      "nocodb test",
      "nocodb ki",
      "nocodb selbst gehostet",
      "nocodb openai kompatibel",
      "selbst gehostete airtable alternative"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**NocoDB ist eine selbst hostbare No-Code-Datenbank, deren KI-Funktionen ein von Ihnen angebundenes Modell aufrufen, das auch selbst betrieben sein kann.** Es ist zuerst ein Datenbankwerkzeug, und laut Dokumentation braucht KI beim Selbsthosting einen Business-Tarif oder höher. Dieser Test stützt sich auf Website, Dokumentation und Repository, nicht auf eigene Praxistests.",
    "quickAnswerTop": {
      "de": {
        "question": "Kann NocoDB ein lokales Modell nutzen?",
        "answer": "Laut NocoDB akzeptiert die OpenAI-kompatible Integration jeden Endpunkt, der die OpenAI-API spricht, auch selbst betriebene Modelle; die Doku nennt Ollama nicht, und PromptQuorum hat keines getestet.",
        "bullets": [
          "Läuft mit Docker; die Community-Edition ist zum Selbsthosten kostenlos.",
          "Laut Doku müssen selbst gehostete Installationen (ab Business-Tarif) ihre eigene KI-Anbindung einrichten.",
          "Laut Doku ist Telemetrie standardmäßig an und lässt sich per Umgebungsvariable abschalten."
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
        "label": "NocoDB holen",
        "anchor": "get-it"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Funktionen",
        "anchor": "what-is-nocodb"
      },
      {
        "label": "KI und Modelloptionen",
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
            "text": "NocoDB ist eine No-Code-Plattform, die aus einer Datenbank Tabellen, Ansichten, interne Apps, Workflows und KI-Funktionen macht."
          },
          {
            "type": "plain-terms",
            "text": "Sie betreiben es auf Ihrem eigenen Server, binden eine Datenbank an und fügen für die KI-Funktionen bei Bedarf ein Modell über Basis-URL und API-Schlüssel hinzu."
          }
        ],
        "items": [
          "Die KI-Funktionen sind der NocoAI-Assistent, KI-Felder und -Schaltflächen, Generierungsschritte in Workflows und ein integrierter MCP-Server.",
          "Modellverbindungen brauchen Basis-URL, API-Schlüssel und Modellliste; die Plattformseite nennt unter den Anbietern OpenAI, Claude, Gemini, Azure, Bedrock und Mistral.",
          "Die Lizenz der Community-Edition erlaubt interne geschäftliche sowie persönliche oder nichtkommerzielle Nutzung, mit Grenzen beim Anbieten an Dritte.",
          "NocoDB selbst braucht mindestens 2 vCPU, 2 GB RAM und 10 GB Speicher; ein lokales Modell braucht eigene Hardware.",
          "Fertige Binärdateien werden nicht mehr veröffentlicht, die Installation läuft über Docker."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "NocoDB holen",
        "content": [
          "**Starten Sie NocoDB mit Docker: Ein `docker run`-Befehl startet es mit SQLite auf Port 8080, und ein Einzeiler richtet einen Linux-Server mit PostgreSQL und Redis ein.** Terminal und Docker sind nötig."
        ],
        "columns": [
          "Angebot",
          "Link"
        ],
        "rows": [
          {
            "Angebot": "Website",
            "Link": "[nocodb.com](https://nocodb.com/)"
          },
          {
            "Angebot": "Schnellstart",
            "Link": "[Selfhosting-Doku](https://nocodb.com/docs/self-hosting)"
          },
          {
            "Angebot": "iPhone und iPad",
            "Link": "[NocoDB im App Store](https://apps.apple.com/app/id6845404260)"
          },
          {
            "Angebot": "Quellcode",
            "Link": "[NocoDB auf GitHub](https://github.com/nocodb/nocodb)"
          },
          {
            "Angebot": "KI-Dokumentation",
            "Link": "[NocoAI-Doku](https://nocodb.com/docs/product-docs/noco-ai)"
          },
          {
            "Angebot": "Modellanbindung",
            "Link": "[OpenAI-kompatible Integration](https://nocodb.com/platform/integrations/openai-compatible)"
          },
          {
            "Angebot": "Datenschutzerklärung",
            "Link": "[Datenschutzerklärung von NocoDB](https://nocodb.com/privacy)"
          },
          {
            "Angebot": "Lizenz",
            "Link": "[Lizenztext](https://github.com/nocodb/nocodb/blob/develop/LICENSE.md)"
          }
        ],
        "note": "Die App für iPhone und iPad meldet sich bei NocoDB Cloud oder an Ihrem eigenen Server an; laut README ist eine Android-App in Vorbereitung."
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
            "SnapOtter": "2026.12.0"
          },
          {
            "Merkmal": "Letztes Update",
            "SnapOtter": "22. Dezember 2026"
          },
          {
            "Merkmal": "Lizenz",
            "SnapOtter": "Sustainable Use License (Fair-Code)"
          },
          {
            "Merkmal": "Plattform",
            "SnapOtter": "Docker unter Linux, macOS, Windows; App für iPhone und iPad"
          },
          {
            "Merkmal": "Hardware",
            "SnapOtter": "Mindestens 2 vCPU, 2 GB RAM, 10 GB Speicher, ohne Modell"
          },
          {
            "Merkmal": "GPU",
            "SnapOtter": "Von NocoDB nicht genutzt; ein lokales Modell braucht eigene"
          },
          {
            "Merkmal": "Preis",
            "SnapOtter": "Community-Edition kostenlos; bezahlte Selfhosted-Tarife pro Platz"
          },
          {
            "Merkmal": "Firma",
            "SnapOtter": "NocoDB Inc, Delaware (USA)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-nocodb",
        "title": "Was NocoDB kann",
        "content": [
          "**NocoDB macht aus einer Datenbank tabellenartige Ansichten als Grid, Kanban, Kalender, Galerie und Formular, dazu interne Apps, Dashboards und Automatisierungen.** Laut README können Sie mit eigenen Tabellen beginnen oder eine bestehende PostgreSQL-, MySQL-, SQL-Server- oder Oracle-Datenbank anbinden und auf den Live-Tabellen arbeiten.",
          "Workflows, Skripte und Webhooks übernehmen die Automatisierung, und REST-APIs, ein SDK und ein integrierter MCP-Server lassen andere Werkzeuge und KI-Agenten die Daten lesen und schreiben. Rollen und Berechtigungen auf Zeilenebene steuern, wer was sieht.",
          "Laut Preisseite ist die Community-Edition in jeder Größe kostenlos selbst zu hosten; selbst gehostete Business- und Scale-Tarife werden pro Platz berechnet, und Enterprise ergänzt SCIM, Air-Gap-Installation und White-Labeling."
        ]
      },
      "details": {
        "id": "local-ai-tools",
        "title": "KI-Funktionen und Modellanbindung",
        "content": [
          "**Die KI-Funktionen von NocoDB rufen ein von Ihnen angebundenes Modell auf; in NocoDB selbst läuft kein Modell.** NocoAI ist ein Assistent, der Tabellen, Felder, Ansichten, Workflows und Dashboards baut, Fragen zu Ihren Daten beantwortet und Datensätze bearbeitet, und der vor zerstörerischen Aktionen oder dem Veröffentlichen um Freigabe bittet.",
          "Die OpenAI-kompatible Integration braucht eine API-Basis-URL und einen API-Schlüssel, danach wählen Sie die angebotenen Modelle. NocoDB sagt, sie funktioniere mit jedem Endpunkt, der die OpenAI-API spricht, auch mit selbst betriebenen Modellen; die Doku nennt weder Ollama noch vLLM oder LM Studio, und PromptQuorum hat kein lokales Modell getestet.",
          "In NocoDB Cloud braucht NocoAI einen Plus-Tarif oder höher und läuft mit enthaltenen Credits oder Ihrem eigenen Schlüssel. Für selbst gehostete Installationen müssen Sie laut Doku Ihre eigene KI-Anbindung einrichten, und sie verortet das beim Business-Tarif und darüber."
        ],
        "columns": [
          "Funktion",
          "Was sie tut"
        ],
        "rows": [
          {
            "Funktion": "NocoAI-Assistent",
            "Was sie tut": "Baut und bearbeitet Bases aus Anfragen in normaler Sprache"
          },
          {
            "Funktion": "KI-Felder",
            "Was sie tut": "Schreiben oder extrahieren einen Wert je Datensatz"
          },
          {
            "Funktion": "KI-Schaltflächen",
            "Was sie tut": "Wirken auf den geöffneten Datensatz"
          },
          {
            "Funktion": "Workflow-Schritte",
            "Was sie tut": "Erzeugen Text oder strukturierte Daten"
          },
          {
            "Funktion": "MCP-Server",
            "Was sie tut": "Lässt eigene Agenten Bases lesen und schreiben"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und Grenzen",
        "content": [
          "**Bei einer selbst gehosteten Installation bleiben Ihre Datensätze in Ihrer eigenen Datenbank; ob Prompts sie verlassen, hängt vom konfigurierten Modell-Endpunkt ab.** PromptQuorum hat den Datenverkehr nicht geprüft, und die Doku sagt nicht, was NocoDB an den Endpunkt sendet."
        ],
        "items": [
          "Telemetrie ist standardmäßig aktiv; laut Doku zu den Umgebungsvariablen schaltet NC_DISABLE_TELE sie ab, und sie bittet, sie eingeschaltet zu lassen.",
          "Dieselbe Doku nennt NC_DISABLE_MANAGED_GATEWAY, das alle von NocoDB gehosteten Dienste für eine Installation abschaltet; bei lizenzierten Installationen sind diese Dienste standardmäßig aktiv.",
          "Laut Datenschutzerklärung von NocoDB können Anbieter für KI-Beobachtung und Qualitätssicherung Gesprächsinhalte, Eingaben und Ausgaben verarbeiten; sie verweist auf die NocoAI-Bedingungen, die PromptQuorum nicht gelesen hat.",
          "In seinem Bericht vom 16. Dezember 2026 schreibt NocoDB, ein Angreifer habe Teile der Infrastruktur von NocoDB Cloud erreicht; Lizenzdaten einiger selbst gehosteter Installationen seien offengelegt worden und würden neu ausgestellt, und kein veröffentlichtes Docker-Image sei verändert worden. Die Release Notes zu 2026.12.0 empfehlen das Update.",
          "Wer NocoDB Dritten als gehosteten Dienst anbietet, braucht laut Selfhosting-Doku womöglich eine kommerzielle Lizenz."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "NocoDB im Vergleich zu Alternativen",
        "content": [
          "Diese No-Code-Datenbanken überschneiden sich bei Tabellen und KI-Feldern."
        ],
        "columns": [
          "Werkzeug",
          "Sinnvoll, wenn",
          "Preis"
        ],
        "rows": [
          {
            "Werkzeug": "NocoDB",
            "Sinnvoll, wenn": "Sie wollen tabellenartige Ansichten, interne Apps und einen MCP-Server auf Ihrer eigenen Datenbank",
            "Preis": "Community-Edition kostenlos; bezahlte Tarife"
          },
          {
            "Werkzeug": "[Baserow](/de/power-local-llm/baserow-review)",
            "Sinnvoll, wenn": "Sie wollen ein KI-Feld, das mit einem lokalen Ollama-Modell laufen kann",
            "Preis": "Kostenlos; bezahlte Tarife"
          },
          {
            "Werkzeug": "[Grist](/de/power-local-llm/grist-review)",
            "Sinnvoll, wenn": "Sie wollen eine relationale Tabellenkalkulation mit Python-Formeln",
            "Preis": "Kostenlos; bezahlte Tarife"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist NocoDB Open Source?",
            "a": "NocoDB nutzt die Sustainable Use License, die laut Doku Fair-Code ist: kostenlos für interne geschäftliche sowie persönliche oder nichtkommerzielle Nutzung, mit Grenzen beim Anbieten an andere."
          },
          {
            "q": "Braucht NocoDB eine GPU?",
            "a": "Nein. NocoDB führt selbst keine Modelle aus; ein lokales Modell braucht eigene Hardware auf einem separaten Server."
          },
          {
            "q": "Gibt es eine mobile App?",
            "a": "Ja für iPhone und iPad; die App aus dem App Store verbindet sich mit NocoDB Cloud oder Ihrem eigenen Server. Android ist laut README in Vorbereitung."
          },
          {
            "q": "Läuft es ohne Internet?",
            "a": "Die Selfhosting-Doku beschreibt Standard-, Air-Gap- und vollständige Offline-Lizenzaktivierung, sagt aber nicht, wie sich die KI-Funktionen ohne Netzwerk verhalten."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "NocoDB passt zu Teams, die eine selbst gehostete No-Code-Datenbank wollen und später KI-Funktionen über einen selbst kontrollierten Modell-Endpunkt ergänzen könnten.",
          "Die Vorbehalte: KI beim Selbsthosting braucht laut Doku einen Bezahltarif, Ollama und andere lokale Server sind nicht namentlich dokumentiert, laut Doku ist Telemetrie standardmäßig an, die Lizenz beschränkt die Nutzung auf interne geschäftliche und nichtkommerzielle Zwecke, und NocoDB meldete im Dezember 2026 einen Vorfall in seiner Cloud-Infrastruktur."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[GitHub](https://github.com/nocodb/nocodb) — README, Lizenztext, Releases.",
          "[NocoDB-Website](https://nocodb.com/) und [Preise](https://nocodb.com/pricing) — Editionen und Tarife.",
          "[Selfhosting-Doku](https://nocodb.com/docs/self-hosting) — Installationsoptionen, Anforderungen und Lizenzierung.",
          "[NocoAI-Doku](https://nocodb.com/docs/product-docs/noco-ai) — Assistentenfunktionen und Tarifhinweise.",
          "[OpenAI-kompatible Integration](https://nocodb.com/platform/integrations/openai-compatible) — Modellanbindungen.",
          "[Umgebungsvariablen](https://nocodb.com/docs/self-hosting/environment-variables) — Schalter für Telemetrie und gehostete Dienste.",
          "[Datenschutzerklärung](https://nocodb.com/privacy) und [Nutzungsbedingungen](https://nocodb.com/terms-of-service) — Firmenangaben und Umgang mit KI-Daten.",
          "[Vorfallbericht](https://nocodb.com/blog/security-disclosure-december-16-2026) und [Release 2026.12.0](https://github.com/nocodb/nocodb/releases/tag/2026.12.0) — Sicherheitshinweise und Version."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Baserow Test](/de/power-local-llm/baserow-review) — eine No-Code-Datenbank mit KI-Feld für lokale Modelle.",
          "[Grist Test](/de/power-local-llm/grist-review) — eine relationale Tabellenkalkulation mit KI-Assistent.",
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
    "heroImage": "/images/nocodb-review-hero-es.webp",
    "title": "Reseña de NocoDB: base de datos sin código con opciones de IA autoalojada",
    "seoTitle": "NocoDB: base de datos sin código y su IA autoalojada",
    "intro": "NocoDB es una plataforma sin código que añade tablas, aplicaciones internas, flujos de trabajo y un asistente de IA sobre tu propia base de datos. No es una app de IA local: sus funciones de IA llaman a un modelo que tú conectas, que puede ser un endpoint alojado por ti. Esta reseña cubre el enfoque de IA, qué cambia al autoalojarla y con qué compararla.",
    "metaDescription": "NocoDB es una base de datos sin código que se autoaloja con Docker. Sus funciones de IA usan endpoints compatibles con OpenAI, también propios, en planes autoalojados con licencia.",
    "twitterDescription": "Reseña de NocoDB: base de datos sin código autoalojable cuyas funciones de IA pueden usar tu propio endpoint compatible con OpenAI. Fuentes revisadas, sin prueba práctica.",
    "audience": "Equipos y personas que alojan sus propias herramientas de datos internas y quieren saber si la IA de NocoDB puede usar un modelo alojado por ellos.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "nocodb review",
    "targetKeywords": [
      "reseña nocodb",
      "nocodb ia",
      "nocodb autoalojado",
      "nocodb compatible con openai",
      "alternativa autoalojada a airtable"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**NocoDB es una base de datos sin código autoalojable cuyas funciones de IA llaman a un modelo que tú conectas, que puede ser un modelo alojado por ti.** Es sobre todo una herramienta de bases de datos, y la documentación dice que la IA autoalojada requiere un plan Business o superior. Esta reseña se basa en el sitio web, la documentación y el repositorio, no en pruebas prácticas.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Puede NocoDB usar un modelo local?",
        "answer": "Según NocoDB, su integración compatible con OpenAI acepta cualquier endpoint que hable la API de OpenAI, incluidos modelos que alojes tú; la documentación no nombra Ollama y PromptQuorum no probó ninguno.",
        "bullets": [
          "Se ejecuta con Docker; la edición Community es gratuita para autoalojar.",
          "La documentación dice que las instalaciones autoalojadas (plan Business o superior) deben configurar su propia integración de IA.",
          "Según la documentación, la telemetría viene activada por defecto y una variable de entorno la desactiva."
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
        "label": "Obtener NocoDB",
        "anchor": "get-it"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Qué hace",
        "anchor": "what-is-nocodb"
      },
      {
        "label": "IA y opciones de modelo",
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
            "text": "NocoDB es una plataforma sin código que convierte una base de datos en tablas, vistas, aplicaciones internas, flujos de trabajo y funciones de IA."
          },
          {
            "type": "plain-terms",
            "text": "La ejecutas en tu propio servidor, conectas una base de datos y, si quieres las funciones de IA, añades un modelo mediante una URL base y una clave de API."
          }
        ],
        "items": [
          "Las funciones de IA son el asistente NocoAI, campos y botones de IA, pasos de generación en los flujos de trabajo y un servidor MCP integrado.",
          "Las conexiones de modelos piden una URL base, una clave de API y una lista de modelos; la página de la plataforma cita OpenAI, Claude, Gemini, Azure, Bedrock y Mistral entre los proveedores.",
          "La licencia de la edición Community permite uso empresarial interno y uso personal o no comercial, con límites para ofrecer NocoDB a terceros.",
          "NocoDB necesita como mínimo 2 vCPU, 2 GB de RAM y 10 GB de disco; un modelo local necesita su propio hardware.",
          "Ya no se publican binarios precompilados, así que la instalación pasa por Docker."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtener NocoDB",
        "content": [
          "**Ejecuta NocoDB con Docker: un solo comando `docker run` lo inicia con SQLite en el puerto 8080, y un instalador de una línea prepara un servidor Linux con PostgreSQL y Redis.** Hacen falta un terminal y Docker."
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Sitio web",
            "Enlace": "[nocodb.com](https://nocodb.com/)"
          },
          {
            "Elemento": "Inicio rápido",
            "Enlace": "[Documentación de autoalojamiento](https://nocodb.com/docs/self-hosting)"
          },
          {
            "Elemento": "iPhone y iPad",
            "Enlace": "[NocoDB en la App Store](https://apps.apple.com/app/id6845404260)"
          },
          {
            "Elemento": "Código fuente",
            "Enlace": "[NocoDB en GitHub](https://github.com/nocodb/nocodb)"
          },
          {
            "Elemento": "Documentación de IA",
            "Enlace": "[Documentación de NocoAI](https://nocodb.com/docs/product-docs/noco-ai)"
          },
          {
            "Elemento": "Conexión de modelos",
            "Enlace": "[Integración compatible con OpenAI](https://nocodb.com/platform/integrations/openai-compatible)"
          },
          {
            "Elemento": "Política de privacidad",
            "Enlace": "[Política de privacidad de NocoDB](https://nocodb.com/privacy)"
          },
          {
            "Elemento": "Licencia",
            "Enlace": "[Texto de la licencia](https://github.com/nocodb/nocodb/blob/develop/LICENSE.md)"
          }
        ],
        "note": "La app para iPhone y iPad inicia sesión en NocoDB Cloud o en tu propio servidor; el README indica que una app de Android llegará pronto."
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
            "SnapOtter": "2026.12.0"
          },
          {
            "Atributo": "Última actualización",
            "SnapOtter": "22 de diciembre de 2026"
          },
          {
            "Atributo": "Licencia",
            "SnapOtter": "Sustainable Use License (fair-code)"
          },
          {
            "Atributo": "Plataforma",
            "SnapOtter": "Docker en Linux, macOS, Windows; app para iPhone y iPad"
          },
          {
            "Atributo": "Hardware",
            "SnapOtter": "Mínimo 2 vCPU, 2 GB de RAM y 10 GB de disco, sin modelo"
          },
          {
            "Atributo": "GPU",
            "SnapOtter": "NocoDB no la usa; un modelo local necesita la suya"
          },
          {
            "Atributo": "Precio",
            "SnapOtter": "Edición Community gratis; planes autoalojados de pago por usuario"
          },
          {
            "Atributo": "Empresa",
            "SnapOtter": "NocoDB Inc, Delaware (Estados Unidos)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-nocodb",
        "title": "Qué hace NocoDB",
        "content": [
          "**NocoDB convierte una base de datos en tablas al estilo hoja de cálculo con vistas de cuadrícula, kanban, calendario, galería y formulario, además de aplicaciones internas, paneles y automatizaciones.** Según el README, puedes empezar con sus propias tablas o conectar una base PostgreSQL, MySQL, SQL Server u Oracle existente y trabajar sobre las tablas reales.",
          "Los flujos de trabajo, los scripts y los webhooks se encargan de la automatización, y las API REST, un SDK y un servidor MCP integrado permiten que otras herramientas y agentes de IA lean y escriban los datos. Los roles y los permisos por fila controlan quién ve qué.",
          "La página de precios dice que la edición Community es gratuita para autoalojar a cualquier escala; los planes autoalojados Business y Scale se cobran por usuario, y Enterprise añade SCIM, instalación aislada de la red y marca blanca."
        ]
      },
      "details": {
        "id": "local-ai-tools",
        "title": "Funciones de IA y conexiones de modelos",
        "content": [
          "**Las funciones de IA de NocoDB llaman a un modelo que tú conectas; ningún modelo se ejecuta dentro de NocoDB.** NocoAI es un asistente que crea tablas, campos, vistas, flujos de trabajo y paneles, responde preguntas sobre tus datos y edita registros, y pide aprobación antes de acciones destructivas o de publicar.",
          "La integración compatible con OpenAI pide una URL base de API y una clave de API, y luego eliges qué modelos ofrecer. NocoDB dice que funciona con cualquier endpoint que hable la API de OpenAI, incluidos modelos que alojes tú; su documentación no nombra Ollama, vLLM ni LM Studio, y PromptQuorum no probó ningún modelo local.",
          "En NocoDB Cloud, NocoAI requiere un plan Plus o superior y funciona con créditos incluidos o con tu propia clave. Para instalaciones autoalojadas, la documentación dice que debes configurar tu propia integración de IA, y lo sitúa en el plan Business y superiores."
        ],
        "columns": [
          "Función",
          "Qué hace"
        ],
        "rows": [
          {
            "Función": "Asistente NocoAI",
            "Qué hace": "Crea y edita bases a partir de peticiones en lenguaje natural"
          },
          {
            "Función": "Campos de IA",
            "Qué hace": "Escriben o extraen un valor para cada registro"
          },
          {
            "Función": "Botones de IA",
            "Qué hace": "Actúan sobre el registro que tienes abierto"
          },
          {
            "Función": "Pasos de flujo de trabajo",
            "Qué hace": "Generan texto o datos estructurados"
          },
          {
            "Función": "Servidor MCP",
            "Qué hace": "Permite que tus propios agentes lean y escriban bases"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y límites",
        "content": [
          "**En una instalación autoalojada, tus registros permanecen en tu propia base de datos; que los prompts salgan de ella depende del endpoint de modelo que configures.** PromptQuorum no inspeccionó el tráfico, y la documentación no dice qué envía NocoDB al endpoint."
        ],
        "items": [
          "La telemetría viene activada por defecto; según la documentación de variables de entorno, NC_DISABLE_TELE la desactiva, y pide mantenerla activada.",
          "La misma documentación incluye NC_DISABLE_MANAGED_GATEWAY, que desactiva todos los servicios alojados por NocoDB en una instalación; en las instalaciones con licencia, esos servicios vienen activados por defecto.",
          "La política de privacidad de NocoDB dice que proveedores de observabilidad y control de calidad de la IA pueden procesar el contenido de las conversaciones, las entradas y las salidas, y remite a las condiciones de NocoAI, que PromptQuorum no leyó.",
          "En su informe del 16 de diciembre de 2026, NocoDB dice que un atacante accedió a partes de la infraestructura de NocoDB Cloud; se expusieron datos de licencia de algunas instalaciones autoalojadas, que se están reemitiendo, y ninguna imagen de Docker publicada fue alterada. Las notas de la versión 2026.12.0 recomiendan actualizar.",
          "Ofrecer NocoDB a terceros como servicio alojado puede requerir una licencia comercial, según la documentación de autoalojamiento."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "NocoDB frente a alternativas",
        "content": [
          "Estas bases de datos sin código coinciden en tablas y campos de IA."
        ],
        "columns": [
          "Herramienta",
          "Elígela si",
          "Precio"
        ],
        "rows": [
          {
            "Herramienta": "NocoDB",
            "Elígela si": "Quieres vistas al estilo hoja de cálculo, aplicaciones internas y un servidor MCP sobre tu propia base de datos",
            "Precio": "Edición Community gratis; planes de pago"
          },
          {
            "Herramienta": "[Baserow](/es/power-local-llm/baserow-review)",
            "Elígela si": "Quieres un campo de IA que pueda funcionar con un modelo local de Ollama",
            "Precio": "Gratis; planes de pago"
          },
          {
            "Herramienta": "[Grist](/es/power-local-llm/grist-review)",
            "Elígela si": "Quieres una hoja de cálculo relacional con fórmulas de Python",
            "Precio": "Gratis; planes de pago"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿NocoDB es de código abierto?",
            "a": "NocoDB usa la Sustainable Use License, que su documentación describe como fair-code: gratuita para uso empresarial interno y uso personal o no comercial, con límites para ofrecerla a otros."
          },
          {
            "q": "¿NocoDB necesita una GPU?",
            "a": "No. NocoDB no ejecuta modelos por sí mismo; un modelo local necesita su propio hardware en un servidor aparte."
          },
          {
            "q": "¿Hay app móvil?",
            "a": "Sí para iPhone y iPad; la app de la App Store se conecta a NocoDB Cloud o a tu propio servidor. El README indica que Android llegará pronto."
          },
          {
            "q": "¿Funciona sin internet?",
            "a": "La documentación de autoalojamiento describe la activación de licencia estándar, aislada de la red y totalmente sin conexión, pero no dice cómo se comportan las funciones de IA sin red."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "NocoDB encaja con equipos que quieren una base de datos sin código autoalojada y que quizá añadan funciones de IA más adelante con un endpoint de modelo que controlen.",
          "Las reservas: según la documentación, la IA autoalojada requiere un plan de pago, Ollama y otros servidores locales no se documentan por nombre, según la documentación la telemetría viene activada por defecto, la licencia limita el uso a fines empresariales internos y no comerciales, y NocoDB comunicó en diciembre de 2026 un incidente en su infraestructura en la nube."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[GitHub](https://github.com/nocodb/nocodb) — README, texto de la licencia, versiones.",
          "[Sitio web de NocoDB](https://nocodb.com/) y [precios](https://nocodb.com/pricing) — ediciones y planes.",
          "[Documentación de autoalojamiento](https://nocodb.com/docs/self-hosting) — opciones de instalación, requisitos y licencias.",
          "[Documentación de NocoAI](https://nocodb.com/docs/product-docs/noco-ai) — funciones del asistente y notas de planes.",
          "[Integración compatible con OpenAI](https://nocodb.com/platform/integrations/openai-compatible) — conexiones de modelos.",
          "[Variables de entorno](https://nocodb.com/docs/self-hosting/environment-variables) — interruptores de telemetría y servicios alojados.",
          "[Política de privacidad](https://nocodb.com/privacy) y [condiciones](https://nocodb.com/terms-of-service) — datos de la empresa y tratamiento de datos de IA.",
          "[Informe del incidente](https://nocodb.com/blog/security-disclosure-december-16-2026) y [versión 2026.12.0](https://github.com/nocodb/nocodb/releases/tag/2026.12.0) — notas de seguridad y versión."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de Baserow](/es/power-local-llm/baserow-review) — una base de datos sin código con campo de IA para modelos locales.",
          "[Reseña de Grist](/es/power-local-llm/grist-review) — una hoja de cálculo relacional con asistente de IA.",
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
    "heroImage": "/images/nocodb-review-hero-fr.webp",
    "title": "NocoDB : test de la base de données sans code et de ses options d’IA auto-hébergée",
    "seoTitle": "NocoDB : base sans code et son IA auto-hébergée",
    "intro": "NocoDB est une plateforme sans code qui ajoute tables, applications internes, workflows et un assistant d’IA au-dessus de votre propre base de données. Ce n’est pas une application d’IA locale : ses fonctions d’IA appellent un modèle que vous connectez, qui peut être un point d’accès que vous hébergez vous-même. Ce test couvre l’aspect IA, ce que change l’auto-hébergement et ce qu’il faut comparer.",
    "metaDescription": "NocoDB est une base de données sans code auto-hébergeable avec Docker. Ses fonctions d’IA utilisent des points d’accès compatibles OpenAI, y compris auto-hébergés, dans les offres sous licence.",
    "twitterDescription": "Test de NocoDB : base sans code auto-hébergeable dont les fonctions d’IA peuvent utiliser votre propre point d’accès compatible OpenAI. Sources vérifiées, sans essai pratique.",
    "audience": "Équipes et auto-hébergeurs qui exploitent des outils de données internes et veulent savoir si l’IA de NocoDB peut utiliser un modèle qu’ils hébergent eux-mêmes.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "nocodb review",
    "targetKeywords": [
      "test nocodb",
      "nocodb ia",
      "nocodb auto-hébergé",
      "nocodb compatible openai",
      "alternative auto-hébergée à airtable"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**NocoDB est une base de données sans code auto-hébergeable dont les fonctions d’IA appellent un modèle que vous connectez, qui peut être un modèle que vous hébergez.** C’est d’abord un outil de base de données, et la documentation indique que l’IA auto-hébergée exige une offre Business ou supérieure. Ce test s’appuie sur le site web, la documentation et le dépôt, pas sur un essai pratique.",
    "quickAnswerTop": {
      "fr": {
        "question": "NocoDB peut-il utiliser un modèle local ?",
        "answer": "Selon NocoDB, son intégration compatible OpenAI accepte tout point d’accès qui parle l’API OpenAI, y compris des modèles que vous hébergez ; la documentation ne cite pas Ollama et PromptQuorum n’en a pas testé.",
        "bullets": [
          "Fonctionne avec Docker ; l’édition Community est gratuite à auto-héberger.",
          "La documentation indique que les déploiements auto-hébergés (offre Business et au-delà) doivent configurer leur propre intégration d’IA.",
          "Selon la documentation, la télémétrie est activée par défaut et une variable d’environnement la désactive."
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
        "label": "Obtenir NocoDB",
        "anchor": "get-it"
      },
      {
        "label": "En bref",
        "anchor": "at-a-glance"
      },
      {
        "label": "Fonctions",
        "anchor": "what-is-nocodb"
      },
      {
        "label": "IA et options de modèle",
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
            "text": "NocoDB est une plateforme sans code qui transforme une base de données en tables, vues, applications internes, workflows et fonctions d’IA."
          },
          {
            "type": "plain-terms",
            "text": "Vous l’exécutez sur votre propre serveur, connectez une base de données et, pour les fonctions d’IA, ajoutez un modèle via une URL de base et une clé d’API."
          }
        ],
        "items": [
          "Les fonctions d’IA sont l’assistant NocoAI, des champs et boutons d’IA, des étapes de génération dans les workflows et un serveur MCP intégré.",
          "Les connexions de modèles demandent une URL de base, une clé d’API et une liste de modèles ; la page de la plateforme cite OpenAI, Claude, Gemini, Azure, Bedrock et Mistral parmi les fournisseurs.",
          "La licence de l’édition Community autorise l’usage professionnel interne et l’usage personnel ou non commercial, avec des limites pour proposer NocoDB à des tiers.",
          "NocoDB lui-même exige au moins 2 vCPU, 2 Go de RAM et 10 Go de disque ; un modèle local a besoin de son propre matériel.",
          "Les binaires précompilés ne sont plus publiés : l’installation passe par Docker."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir NocoDB",
        "content": [
          "**Lancez NocoDB avec Docker : une seule commande `docker run` le démarre avec SQLite sur le port 8080, et un installateur d’une ligne configure un serveur Linux avec PostgreSQL et Redis.** Un terminal et Docker sont nécessaires."
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Site web",
            "Lien": "[nocodb.com](https://nocodb.com/)"
          },
          {
            "Élément": "Démarrage rapide",
            "Lien": "[Documentation d’auto-hébergement](https://nocodb.com/docs/self-hosting)"
          },
          {
            "Élément": "iPhone et iPad",
            "Lien": "[NocoDB sur l’App Store](https://apps.apple.com/app/id6845404260)"
          },
          {
            "Élément": "Code source",
            "Lien": "[NocoDB sur GitHub](https://github.com/nocodb/nocodb)"
          },
          {
            "Élément": "Documentation IA",
            "Lien": "[Documentation NocoAI](https://nocodb.com/docs/product-docs/noco-ai)"
          },
          {
            "Élément": "Connexion de modèles",
            "Lien": "[Intégration compatible OpenAI](https://nocodb.com/platform/integrations/openai-compatible)"
          },
          {
            "Élément": "Politique de confidentialité",
            "Lien": "[Politique de confidentialité de NocoDB](https://nocodb.com/privacy)"
          },
          {
            "Élément": "Licence",
            "Lien": "[Texte de la licence](https://github.com/nocodb/nocodb/blob/develop/LICENSE.md)"
          }
        ],
        "note": "L’application pour iPhone et iPad se connecte à NocoDB Cloud ou à votre propre serveur ; le README annonce une application Android prochainement."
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
            "SnapOtter": "2026.12.0"
          },
          {
            "Critère": "Dernière mise à jour",
            "SnapOtter": "22 décembre 2026"
          },
          {
            "Critère": "Licence",
            "SnapOtter": "Sustainable Use License (fair-code)"
          },
          {
            "Critère": "Plateforme",
            "SnapOtter": "Docker sous Linux, macOS, Windows ; application iPhone et iPad"
          },
          {
            "Critère": "Matériel",
            "SnapOtter": "Minimum 2 vCPU, 2 Go de RAM, 10 Go de disque, sans modèle"
          },
          {
            "Critère": "GPU",
            "SnapOtter": "Non utilisé par NocoDB ; un modèle local a besoin du sien"
          },
          {
            "Critère": "Prix",
            "SnapOtter": "Édition Community gratuite ; offres auto-hébergées payantes par utilisateur"
          },
          {
            "Critère": "Société",
            "SnapOtter": "NocoDB Inc, Delaware (États-Unis)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-nocodb",
        "title": "Ce que fait NocoDB",
        "content": [
          "**NocoDB transforme une base de données en tables façon tableur avec des vues grille, kanban, calendrier, galerie et formulaire, ainsi que des applications internes, des tableaux de bord et des automatisations.** Selon le README, vous pouvez commencer avec ses propres tables ou connecter une base PostgreSQL, MySQL, SQL Server ou Oracle existante et travailler sur les tables réelles.",
          "Les workflows, les scripts et les webhooks gèrent l’automatisation, et des API REST, un SDK et un serveur MCP intégré permettent à d’autres outils et à des agents d’IA de lire et d’écrire les données. Les rôles et les permissions au niveau des lignes contrôlent qui voit quoi.",
          "La page des tarifs indique que l’édition Community est gratuite à auto-héberger à n’importe quelle échelle ; les offres auto-hébergées Business et Scale sont facturées par utilisateur, et Enterprise ajoute SCIM, l’installation isolée du réseau et la marque blanche."
        ]
      },
      "details": {
        "id": "local-ai-tools",
        "title": "Fonctions d’IA et connexions de modèles",
        "content": [
          "**Les fonctions d’IA de NocoDB appellent un modèle que vous connectez ; aucun modèle ne tourne dans NocoDB lui-même.** NocoAI est un assistant qui crée des tables, champs, vues, workflows et tableaux de bord, répond aux questions sur vos données et modifie des enregistrements, et demande une validation avant les actions destructrices ou la publication.",
          "L’intégration compatible OpenAI demande une URL de base d’API et une clé d’API, puis vous choisissez les modèles proposés. NocoDB affirme qu’elle fonctionne avec tout point d’accès qui parle l’API OpenAI, y compris des modèles que vous hébergez ; sa documentation ne cite ni Ollama, ni vLLM, ni LM Studio, et PromptQuorum n’a testé aucun modèle local.",
          "Sur NocoDB Cloud, NocoAI exige une offre Plus ou supérieure et fonctionne avec des crédits inclus ou votre propre clé. Pour les déploiements auto-hébergés, la documentation indique que vous devez configurer votre propre intégration d’IA, et la situe à partir de l’offre Business."
        ],
        "columns": [
          "Fonction",
          "Ce qu’elle fait"
        ],
        "rows": [
          {
            "Fonction": "Assistant NocoAI",
            "Ce qu’elle fait": "Crée et modifie des bases à partir de demandes en langage naturel"
          },
          {
            "Fonction": "Champs d’IA",
            "Ce qu’elle fait": "Écrivent ou extraient une valeur pour chaque enregistrement"
          },
          {
            "Fonction": "Boutons d’IA",
            "Ce qu’elle fait": "Agissent sur l’enregistrement ouvert"
          },
          {
            "Fonction": "Étapes de workflow",
            "Ce qu’elle fait": "Génèrent du texte ou des données structurées"
          },
          {
            "Fonction": "Serveur MCP",
            "Ce qu’elle fait": "Permet à vos propres agents de lire et d’écrire des bases"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et limites",
        "content": [
          "**Sur une installation auto-hébergée, vos enregistrements restent dans votre propre base ; que les prompts la quittent dépend du point d’accès de modèle que vous configurez.** PromptQuorum n’a pas inspecté le trafic, et la documentation ne dit pas ce que NocoDB envoie au point d’accès."
        ],
        "items": [
          "La télémétrie est activée par défaut ; selon la documentation des variables d’environnement, NC_DISABLE_TELE la désactive, et elle demande de la laisser active.",
          "La même documentation cite NC_DISABLE_MANAGED_GATEWAY, qui désactive tous les services hébergés par NocoDB pour une installation ; pour les installations sous licence, ces services sont activés par défaut.",
          "La politique de confidentialité de NocoDB indique que des prestataires d’observabilité et d’assurance qualité de l’IA peuvent traiter le contenu des conversations, les entrées et les sorties, et renvoie aux conditions de NocoAI, que PromptQuorum n’a pas lues.",
          "Dans son rapport du 16 décembre 2026, NocoDB indique qu’un attaquant a atteint une partie de l’infrastructure de NocoDB Cloud ; des données de licence de certaines installations auto-hébergées ont été exposées et sont réémises, et aucune image Docker publiée n’a été modifiée. Les notes de la version 2026.12.0 recommandent la mise à jour.",
          "Proposer NocoDB à des tiers comme service hébergé peut exiger une licence commerciale, selon la documentation d’auto-hébergement."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "NocoDB face aux alternatives",
        "content": [
          "Ces bases de données sans code se recoupent sur les tables et les champs d’IA."
        ],
        "columns": [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        "rows": [
          {
            "Outil": "NocoDB",
            "À choisir si": "Vous voulez des vues façon tableur, des applications internes et un serveur MCP sur votre propre base",
            "Prix": "Édition Community gratuite ; offres payantes"
          },
          {
            "Outil": "[Baserow](/fr/power-local-llm/baserow-review)",
            "À choisir si": "Vous voulez un champ d’IA pouvant fonctionner avec un modèle Ollama local",
            "Prix": "Gratuit ; offres payantes"
          },
          {
            "Outil": "[Grist](/fr/power-local-llm/grist-review)",
            "À choisir si": "Vous voulez un tableur relationnel avec des formules Python",
            "Prix": "Gratuit ; offres payantes"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "NocoDB est-il open source ?",
            "a": "NocoDB utilise la Sustainable Use License, que sa documentation qualifie de fair-code : gratuite pour l’usage professionnel interne et l’usage personnel ou non commercial, avec des limites pour la proposer à d’autres."
          },
          {
            "q": "NocoDB a-t-il besoin d’un GPU ?",
            "a": "Non. NocoDB n’exécute pas de modèles lui-même ; un modèle local a besoin de son propre matériel sur un serveur distinct."
          },
          {
            "q": "Existe-t-il une application mobile ?",
            "a": "Oui pour iPhone et iPad ; l’application de l’App Store se connecte à NocoDB Cloud ou à votre propre serveur. Le README annonce Android prochainement."
          },
          {
            "q": "Peut-il fonctionner sans internet ?",
            "a": "La documentation d’auto-hébergement décrit l’activation de licence standard, isolée du réseau et entièrement hors ligne, mais ne dit pas comment les fonctions d’IA se comportent sans réseau."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "NocoDB convient aux équipes qui veulent une base de données sans code auto-hébergée et qui pourront ajouter des fonctions d’IA plus tard via un point d’accès de modèle qu’elles contrôlent.",
          "Les réserves : selon la documentation, l’IA auto-hébergée exige une offre payante, Ollama et les autres serveurs locaux ne sont pas documentés nommément, selon la documentation la télémétrie est activée par défaut, la licence limite l’usage aux fins professionnelles internes et non commerciales, et NocoDB a signalé en décembre 2026 un incident dans son infrastructure cloud."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[GitHub](https://github.com/nocodb/nocodb) — README, texte de la licence, versions.",
          "[Site web de NocoDB](https://nocodb.com/) et [tarifs](https://nocodb.com/pricing) — éditions et offres.",
          "[Documentation d’auto-hébergement](https://nocodb.com/docs/self-hosting) — options d’installation, prérequis et licences.",
          "[Documentation NocoAI](https://nocodb.com/docs/product-docs/noco-ai) — fonctions de l’assistant et notes sur les offres.",
          "[Intégration compatible OpenAI](https://nocodb.com/platform/integrations/openai-compatible) — connexions de modèles.",
          "[Variables d’environnement](https://nocodb.com/docs/self-hosting/environment-variables) — commutateurs de télémétrie et de services hébergés.",
          "[Politique de confidentialité](https://nocodb.com/privacy) et [conditions](https://nocodb.com/terms-of-service) — informations sur la société et traitement des données d’IA.",
          "[Rapport d’incident](https://nocodb.com/blog/security-disclosure-december-16-2026) et [version 2026.12.0](https://github.com/nocodb/nocodb/releases/tag/2026.12.0) — notes de sécurité et version."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lectures associées",
        "items": [
          "[Test de Baserow](/fr/power-local-llm/baserow-review) — une base sans code avec un champ d’IA pour modèles locaux.",
          "[Test de Grist](/fr/power-local-llm/grist-review) — un tableur relationnel avec assistant d’IA.",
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
    "heroImage": "/images/nocodb-review-hero-ja.webp",
    "title": "NocoDBレビュー：セルフホストAIの選択肢があるノーコードデータベース",
    "seoTitle": "NocoDBレビュー：ノーコードDBとセルフホストAIの選択肢",
    "intro": "NocoDBは、自分のデータベースの上にテーブル、社内アプリ、ワークフロー、AIアシスタントを重ねるノーコードプラットフォームです。ローカルAIアプリではなく、AI機能は自分で接続したモデルを呼び出し、そのモデルは自前で運用するエンドポイントでも構いません。このレビューでは、AIの位置づけ、セルフホストで変わる点、比較先を扱います。",
    "metaDescription": "NocoDBはDockerでセルフホストできるノーコードデータベース。AI機能はOpenAI互換のモデルエンドポイント（自前運用も可）を使い、ライセンス付きのセルフホストプランで利用できます。",
    "twitterDescription": "NocoDBレビュー：セルフホストできるノーコードデータベース。AI機能は自前のOpenAI互換エンドポイントを使えます。情報源を確認、実機テストは未実施。",
    "audience": "社内のデータツールを運用していて、NocoDBのAI機能が自前で動かすモデルを使えるかどうか知りたいチームやセルフホスターに向けた内容です。",
    "readTime": "読了5分",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "nocodb review",
    "targetKeywords": [
      "nocodb レビュー",
      "nocodb ai",
      "nocodb セルフホスト",
      "nocodb openai互換",
      "airtable 代替 セルフホスト"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**NocoDBはセルフホストできるノーコードデータベースで、AI機能は自分で接続したモデルを呼び出します。そのモデルは自前で運用してもかまいません。** まずデータベースツールであり、ドキュメントによればセルフホストでAIを使うにはBusinessプラン以上が必要です。このレビューは公式サイト、ドキュメント、リポジトリに基づくもので、実機テストはしていません。",
    "quickAnswerTop": {
      "ja": {
        "question": "NocoDBはローカルモデルを使えますか？",
        "answer": "NocoDBによれば、OpenAI互換の連携はOpenAI APIで話せるエンドポイントなら何でも受け付け、自前で運用するモデルも含まれます。ドキュメントにOllamaの記載はなく、PromptQuorumも試していません。",
        "bullets": [
          "Dockerで動作し、Communityエディションはセルフホストなら無料です。",
          "ドキュメントによれば、セルフホスト環境（Businessプラン以上）では自前のAI連携を設定する必要があります。",
          "ドキュメントによれば、テレメトリは初期状態で有効で、環境変数で無効にできます。"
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
        "label": "NocoDBの入手方法",
        "anchor": "get-it"
      },
      {
        "label": "概要表",
        "anchor": "at-a-glance"
      },
      {
        "label": "できること",
        "anchor": "what-is-nocodb"
      },
      {
        "label": "AIとモデルの選択肢",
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
            "text": "NocoDBは、データベースをテーブル、ビュー、社内アプリ、ワークフロー、AI機能に変えるノーコードプラットフォームです。"
          },
          {
            "type": "plain-terms",
            "text": "自分のサーバーで動かしてデータベースをつなぎ、AI機能が必要ならベースURLとAPIキーでモデルを追加します。"
          }
        ],
        "items": [
          "AI機能は、NocoAIアシスタント、AIフィールドとAIボタン、ワークフローの生成ステップ、組み込みのMCPサーバーです。",
          "モデル接続にはベースURL、APIキー、モデル一覧が必要で、プラットフォームのページにはOpenAI、Claude、Gemini、Azure、Bedrock、Mistralなどがプロバイダーとして挙がっています。",
          "Communityエディションのライセンスは社内業務での利用と個人・非商用利用を認め、第三者への提供には制限があります。",
          "NocoDB自体に必要なのは最低2 vCPU、RAM 2 GB、ディスク10 GBで、ローカルモデルには別のハードウェアが要ります。",
          "ビルド済みバイナリは公開されなくなり、導入はDocker経由です。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "NocoDBの入手方法",
        "content": [
          "**NocoDBはDockerで動かします。`docker run`のコマンド1つでSQLite付きでポート8080に起動でき、1行のインストーラーでPostgreSQLとRedis付きのLinuxサーバーを構築できます。** ターミナルとDockerが必要です。"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "リンク": "[nocodb.com](https://nocodb.com/)"
          },
          {
            "項目": "クイックスタート",
            "リンク": "[セルフホストのドキュメント](https://nocodb.com/docs/self-hosting)"
          },
          {
            "項目": "iPhoneとiPad",
            "リンク": "[App StoreのNocoDB](https://apps.apple.com/app/id6845404260)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[GitHubのNocoDB](https://github.com/nocodb/nocodb)"
          },
          {
            "項目": "AIのドキュメント",
            "リンク": "[NocoAIのドキュメント](https://nocodb.com/docs/product-docs/noco-ai)"
          },
          {
            "項目": "モデル接続",
            "リンク": "[OpenAI互換の連携](https://nocodb.com/platform/integrations/openai-compatible)"
          },
          {
            "項目": "プライバシーポリシー",
            "リンク": "[NocoDBのプライバシーポリシー](https://nocodb.com/privacy)"
          },
          {
            "項目": "ライセンス",
            "リンク": "[ライセンス本文](https://github.com/nocodb/nocodb/blob/develop/LICENSE.md)"
          }
        ],
        "note": "iPhone・iPad用アプリはNocoDB Cloudか自分のサーバーにサインインして使います。READMEではAndroidアプリは近日公開とされています。"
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
            "SnapOtter": "2026.12.0"
          },
          {
            "項目": "最終更新",
            "SnapOtter": "2026年12月22日"
          },
          {
            "項目": "ライセンス",
            "SnapOtter": "Sustainable Use License（フェアコード）"
          },
          {
            "項目": "対応環境",
            "SnapOtter": "DockerでLinux・macOS・Windows、iPhone・iPad用アプリ"
          },
          {
            "項目": "必要環境",
            "SnapOtter": "モデルなしで最低2 vCPU・RAM 2 GB・ディスク10 GB"
          },
          {
            "項目": "GPU",
            "SnapOtter": "NocoDBは使用せず、ローカルモデルには別途必要"
          },
          {
            "項目": "料金",
            "SnapOtter": "Communityエディションは無料、セルフホストの有料プランは1席ごと"
          },
          {
            "項目": "運営会社",
            "SnapOtter": "NocoDB Inc（米国デラウェア州）"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-nocodb",
        "title": "NocoDBでできること",
        "content": [
          "**NocoDBは、データベースを表計算風のテーブルに変え、グリッド・カンバン・カレンダー・ギャラリー・フォームの各ビューに加え、社内アプリ、ダッシュボード、自動化を提供します。** READMEによれば、独自のテーブルから始めることも、既存のPostgreSQL・MySQL・SQL Server・Oracleをつないで実際のテーブルを扱うこともできます。",
          "自動化はワークフロー、スクリプト、Webhookで行い、REST API、SDK、組み込みのMCPサーバーによって、他のツールやAIエージェントがデータを読み書きできます。ロールと行単位の権限で、誰が何を見られるかを制御します。",
          "料金ページによれば、Communityエディションはどの規模でも無料でセルフホストできます。セルフホストのBusinessとScaleは1席ごとの課金で、EnterpriseにはSCIM、エアギャップ導入、ホワイトラベルが加わります。"
        ]
      },
      "details": {
        "id": "local-ai-tools",
        "title": "AI機能とモデル接続",
        "content": [
          "**NocoDBのAI機能は、自分で接続したモデルを呼び出します。モデルがNocoDBの中で動くことはありません。** NocoAIは、テーブル・フィールド・ビュー・ワークフロー・ダッシュボードを作り、データに関する質問に答え、レコードを編集するアシスタントで、破壊的な操作や公開の前には承認を求めます。",
          "OpenAI互換の連携では、APIのベースURLとAPIキーを入力し、提供するモデルを選びます。NocoDBによれば、OpenAI APIで話せるエンドポイントなら、自前で運用するモデルを含め何でも使えます。ドキュメントにOllama、vLLM、LM Studioの記載はなく、PromptQuorumはローカルモデルを試していません。",
          "NocoDB CloudではNocoAIにPlus以上のプランが必要で、付属のクレジットか自分のキーで動きます。セルフホスト環境では、ドキュメントによれば自前のAI連携を設定する必要があり、それはBusinessプラン以上とされています。"
        ],
        "columns": [
          "機能",
          "内容"
        ],
        "rows": [
          {
            "機能": "NocoAIアシスタント",
            "内容": "自然な言葉の依頼からベースを作成・編集"
          },
          {
            "機能": "AIフィールド",
            "内容": "レコードごとの値を書く、または抽出する"
          },
          {
            "機能": "AIボタン",
            "内容": "開いているレコードに対して実行"
          },
          {
            "機能": "ワークフローのステップ",
            "内容": "テキストや構造化データを生成"
          },
          {
            "機能": "MCPサーバー",
            "内容": "自分のエージェントがベースを読み書きできる"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシーと制限",
        "content": [
          "**セルフホスト環境では、レコードは自分のデータベースに残ります。プロンプトがそこから出るかどうかは、設定したモデルのエンドポイント次第です。** PromptQuorumは通信内容を検査しておらず、NocoDBがエンドポイントに何を送るかはドキュメントに書かれていません。"
        ],
        "items": [
          "テレメトリは初期状態で有効です。環境変数のドキュメントによればNC_DISABLE_TELEで無効にでき、有効のままにするよう求めています。",
          "同じドキュメントにNC_DISABLE_MANAGED_GATEWAYがあり、これを設定するとその環境でNocoDBがホストするサービスをすべて無効にできます。ライセンス付きの環境では、こうしたサービスは初期状態で有効です。",
          "NocoDBのプライバシーポリシーによれば、AIの監視・品質保証を担う事業者が会話の内容、入力、出力を処理することがあり、詳細はNocoAI利用規約を参照するよう案内しています。PromptQuorumはその規約を読んでいません。",
          "2026年12月16日の報告で、NocoDBは攻撃者がNocoDB Cloudのインフラの一部に到達したと述べています。一部のセルフホスト環境のライセンス情報が流出して再発行中であり、公開済みのDockerイメージは改ざんされていないとのことです。2026.12.0のリリースノートはアップデートを推奨しています。",
          "セルフホストのドキュメントによれば、NocoDBをホスティングサービスとして第三者に提供するには商用ライセンスが必要になる場合があります。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "NocoDBと代替候補",
        "content": [
          "いずれもテーブルとAIフィールドの面で重なるノーコードデータベースです。"
        ],
        "columns": [
          "ツール",
          "向いている場合",
          "料金"
        ],
        "rows": [
          {
            "ツール": "NocoDB",
            "向いている場合": "自分のデータベース上で、表計算風のビュー、社内アプリ、MCPサーバーを使いたい場合",
            "料金": "Communityは無料、有料プランあり"
          },
          {
            "ツール": "[Baserow](/ja/power-local-llm/baserow-review)",
            "向いている場合": "ローカルのOllamaモデルでも動くAIフィールドがほしい場合",
            "料金": "無料、有料プランあり"
          },
          {
            "ツール": "[Grist](/ja/power-local-llm/grist-review)",
            "向いている場合": "Pythonの数式が使えるリレーショナルな表計算がほしい場合",
            "料金": "無料、有料プランあり"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "NocoDBはオープンソースですか？",
            "a": "NocoDBはSustainable Use Licenseを採用しており、ドキュメントはこれをフェアコードと説明しています。社内業務や個人・非商用なら無料で、第三者への提供には制限があります。"
          },
          {
            "q": "NocoDBにGPUは必要ですか？",
            "a": "いいえ。NocoDBは自分でモデルを動かさず、ローカルモデルには別のサーバーに専用のハードウェアが必要です。"
          },
          {
            "q": "モバイルアプリはありますか？",
            "a": "iPhoneとiPad用はあり、App StoreのアプリはNocoDB Cloudか自分のサーバーに接続します。READMEではAndroid版は近日公開とされています。"
          },
          {
            "q": "インターネットなしで動きますか？",
            "a": "セルフホストのドキュメントには、標準、エアギャップ、完全オフラインのライセンス認証方法が書かれていますが、ネットワークなしでAI機能がどう動くかは書かれていません。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": [
          "NocoDBは、セルフホストのノーコードデータベースがほしく、将来は自分で管理するモデルエンドポイントでAI機能を足すかもしれないチームに向いています。",
          "留意点は、ドキュメントによればセルフホストでのAIには有料プランが必要なこと、Ollamaなどのローカルサーバーが名指しで記載されていないこと、ドキュメントによればテレメトリが初期状態で有効なこと、ライセンスが社内業務と非商用に用途を限っていること、2026年12月にNocoDBがクラウドインフラでのインシデントを報告したことです。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[GitHub](https://github.com/nocodb/nocodb) — README、ライセンス本文、リリース。",
          "[NocoDB公式サイト](https://nocodb.com/)と[料金](https://nocodb.com/pricing) — エディションとプラン。",
          "[セルフホストのドキュメント](https://nocodb.com/docs/self-hosting) — 導入方法、要件、ライセンス。",
          "[NocoAIのドキュメント](https://nocodb.com/docs/product-docs/noco-ai) — アシスタントの機能とプランの注記。",
          "[OpenAI互換の連携](https://nocodb.com/platform/integrations/openai-compatible) — モデル接続。",
          "[環境変数](https://nocodb.com/docs/self-hosting/environment-variables) — テレメトリとホスト型サービスの切り替え。",
          "[プライバシーポリシー](https://nocodb.com/privacy)と[利用規約](https://nocodb.com/terms-of-service) — 会社情報とAIデータの扱い。",
          "[インシデント報告](https://nocodb.com/blog/security-disclosure-december-16-2026)と[リリース2026.12.0](https://github.com/nocodb/nocodb/releases/tag/2026.12.0) — セキュリティの注記とバージョン。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Baserowレビュー](/ja/power-local-llm/baserow-review) — ローカルモデル向けAIフィールドを持つノーコードデータベース。",
          "[Gristレビュー](/ja/power-local-llm/grist-review) — AIアシスタント付きのリレーショナルな表計算。",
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
    "heroImage": "/images/nocodb-review-hero-zh.webp",
    "title": "NocoDB 评测：带自托管 AI 选项的无代码数据库",
    "seoTitle": "NocoDB 评测：无代码数据库及其自托管 AI 选项",
    "intro": "NocoDB 是一个无代码平台，在你自己的数据库之上提供表格、内部应用、工作流和 AI 助手。它不是本地 AI 应用：其 AI 功能会调用你接入的模型，这个模型可以是你自己托管的接口。本评测介绍 AI 方面的定位、自托管带来的变化以及可对比的同类工具。",
    "metaDescription": "NocoDB 是可用 Docker 自托管的无代码数据库。其 AI 功能使用兼容 OpenAI 的模型接口（含自托管接口），适用于带许可的自托管方案。",
    "twitterDescription": "NocoDB 评测：可自托管的无代码数据库，AI 功能可使用你自己的兼容 OpenAI 的接口。已核对来源，未做实机测试。",
    "audience": "运行内部数据工具、想知道 NocoDB 的 AI 功能能否使用自己托管的模型的团队和自托管用户。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "nocodb review",
    "targetKeywords": [
      "nocodb 评测",
      "nocodb ai",
      "nocodb 自托管",
      "nocodb 兼容 openai",
      "自托管 airtable 替代品"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**NocoDB 是可自托管的无代码数据库，其 AI 功能会调用你接入的模型，这个模型可以由你自己托管。** 它首先是数据库工具，文档称自托管使用 AI 需要 Business 及以上方案。本评测依据官网、文档和代码仓库，未做实机测试。",
    "quickAnswerTop": {
      "zh": {
        "question": "NocoDB 能使用本地模型吗？",
        "answer": "据 NocoDB 介绍，其兼容 OpenAI 的集成接受任何支持 OpenAI API 的接口，包括你自己托管的模型；文档没有提到 Ollama，PromptQuorum 也没有测试过。",
        "bullets": [
          "用 Docker 运行；Community 版自托管免费。",
          "文档称自托管部署（Business 及以上方案）需要自行配置 AI 集成。",
          "据文档，遥测默认开启，可用环境变量关闭。"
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
        "label": "获取 NocoDB",
        "anchor": "get-it"
      },
      {
        "label": "概览",
        "anchor": "at-a-glance"
      },
      {
        "label": "功能",
        "anchor": "what-is-nocodb"
      },
      {
        "label": "AI 与模型选项",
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
            "text": "NocoDB 是一个无代码平台，把数据库变成表格、视图、内部应用、工作流和 AI 功能。"
          },
          {
            "type": "plain-terms",
            "text": "你在自己的服务器上运行它、连接数据库；如需 AI 功能，再通过基础 URL 和 API 密钥添加模型。"
          }
        ],
        "items": [
          "AI 功能包括 NocoAI 助手、AI 字段和按钮、工作流中的生成步骤，以及内置的 MCP 服务器。",
          "模型连接需要基础 URL、API 密钥和模型列表；平台页面把 OpenAI、Claude、Gemini、Azure、Bedrock 和 Mistral 列为提供商。",
          "Community 版的许可允许内部商业用途以及个人或非商业用途，向他人提供 NocoDB 有限制。",
          "NocoDB 本身至少需要 2 vCPU、2 GB 内存和 10 GB 磁盘；本地模型需要自己的硬件。",
          "不再发布预编译二进制文件，安装需通过 Docker。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取 NocoDB",
        "content": [
          "**用 Docker 运行 NocoDB：一条 `docker run` 命令即可在 8080 端口启动并使用 SQLite，一行安装脚本可配置带 PostgreSQL 和 Redis 的 Linux 服务器。** 需要终端和 Docker。"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "官网",
            "链接": "[nocodb.com](https://nocodb.com/)"
          },
          {
            "项目": "快速入门",
            "链接": "[自托管文档](https://nocodb.com/docs/self-hosting)"
          },
          {
            "项目": "iPhone 和 iPad",
            "链接": "[App Store 上的 NocoDB](https://apps.apple.com/app/id6845404260)"
          },
          {
            "项目": "源代码",
            "链接": "[GitHub 上的 NocoDB](https://github.com/nocodb/nocodb)"
          },
          {
            "项目": "AI 文档",
            "链接": "[NocoAI 文档](https://nocodb.com/docs/product-docs/noco-ai)"
          },
          {
            "项目": "模型连接",
            "链接": "[兼容 OpenAI 的集成](https://nocodb.com/platform/integrations/openai-compatible)"
          },
          {
            "项目": "隐私政策",
            "链接": "[NocoDB 隐私政策](https://nocodb.com/privacy)"
          },
          {
            "项目": "许可证",
            "链接": "[许可证全文](https://github.com/nocodb/nocodb/blob/develop/LICENSE.md)"
          }
        ],
        "note": "iPhone 和 iPad 应用可登录 NocoDB Cloud 或你自己的服务器；README 称 Android 应用即将推出。"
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
            "SnapOtter": "2026.12.0"
          },
          {
            "项目": "最后更新",
            "SnapOtter": "2026年12月22日"
          },
          {
            "项目": "许可证",
            "SnapOtter": "Sustainable Use License（fair-code）"
          },
          {
            "项目": "平台",
            "SnapOtter": "Docker（Linux、macOS、Windows）；iPhone 和 iPad 应用"
          },
          {
            "项目": "硬件",
            "SnapOtter": "不含模型时至少 2 vCPU、2 GB 内存、10 GB 磁盘"
          },
          {
            "项目": "GPU",
            "SnapOtter": "NocoDB 不使用；本地模型需自备"
          },
          {
            "项目": "价格",
            "SnapOtter": "Community 版免费；自托管付费方案按席位计费"
          },
          {
            "项目": "公司",
            "SnapOtter": "NocoDB Inc（美国特拉华州）"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-nocodb",
        "title": "NocoDB 能做什么",
        "content": [
          "**NocoDB 把数据库变成类似电子表格的表格，提供网格、看板、日历、画廊和表单视图，并支持内部应用、仪表板和自动化。** 据 README，你可以从它自己的表格开始，也可以连接现有的 PostgreSQL、MySQL、SQL Server 或 Oracle 数据库，直接处理真实数据表。",
          "工作流、脚本和 Webhook 负责自动化，REST API、SDK 和内置 MCP 服务器让其他工具和 AI 智能体读写数据。角色和行级权限控制谁能看到什么。",
          "据定价页面，Community 版可在任意规模下免费自托管；自托管的 Business 和 Scale 方案按席位收费，Enterprise 增加 SCIM、气隙安装和白标。"
        ]
      },
      "details": {
        "id": "local-ai-tools",
        "title": "AI 功能与模型连接",
        "content": [
          "**NocoDB 的 AI 功能会调用你接入的模型，NocoDB 自身不运行任何模型。** NocoAI 是一个助手，可创建表格、字段、视图、工作流和仪表板，回答关于数据的问题并编辑记录，并在执行破坏性操作或发布前请求确认。",
          "兼容 OpenAI 的集成需要填写 API 基础 URL 和 API 密钥，然后选择要提供的模型。NocoDB 称它适用于任何支持 OpenAI API 的接口，包括你自己托管的模型；文档没有提到 Ollama、vLLM 或 LM Studio，PromptQuorum 也没有测试过本地模型。",
          "在 NocoDB Cloud 上，NocoAI 需要 Plus 及以上方案，使用包含的积分或你自己的密钥。对于自托管部署，文档称你必须配置自己的 AI 集成，并把这一条放在 Business 及以上方案。"
        ],
        "columns": [
          "功能",
          "作用"
        ],
        "rows": [
          {
            "功能": "NocoAI 助手",
            "作用": "根据自然语言请求创建和编辑 Base"
          },
          {
            "功能": "AI 字段",
            "作用": "为每条记录写入或提取一个值"
          },
          {
            "功能": "AI 按钮",
            "作用": "对当前打开的记录执行操作"
          },
          {
            "功能": "工作流步骤",
            "作用": "生成文本或结构化数据"
          },
          {
            "功能": "MCP 服务器",
            "作用": "让你自己的智能体读写 Base"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私与限制",
        "content": [
          "**自托管时，你的记录保存在自己的数据库中；提示词是否离开，取决于你配置的模型接口。** PromptQuorum 未检查网络流量，文档也没有说明 NocoDB 会向接口发送什么。"
        ],
        "items": [
          "遥测默认开启；据环境变量文档，NC_DISABLE_TELE 可将其关闭，文档同时请用户保持开启。",
          "同一文档列出了 NC_DISABLE_MANAGED_GATEWAY，可关闭该安装的全部 NocoDB 托管服务；对有许可的安装，这些服务默认开启。",
          "NocoDB 的隐私政策称，AI 可观测性和质量保证服务商可能处理对话内容、输入和输出，并指引读者查看 NocoAI 条款，PromptQuorum 没有读过这些条款。",
          "在 2026 年 12 月 16 日的报告中，NocoDB 称有攻击者访问了 NocoDB Cloud 基础设施的一部分；部分自托管安装的许可信息被暴露，正在重新签发，已发布的 Docker 镜像未被改动。2026.12.0 的发布说明建议升级。",
          "据自托管文档，把 NocoDB 作为托管服务提供给第三方，可能需要商业许可。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "NocoDB 与同类工具",
        "content": [
          "这些无代码数据库在表格和 AI 字段上有重叠。"
        ],
        "columns": [
          "工具",
          "适合场景",
          "价格"
        ],
        "rows": [
          {
            "工具": "NocoDB",
            "适合场景": "想在自己的数据库上使用类似电子表格的视图、内部应用和 MCP 服务器时",
            "价格": "Community 版免费；另有付费方案"
          },
          {
            "工具": "[Baserow](/zh/power-local-llm/baserow-review)",
            "适合场景": "想要可以用本地 Ollama 模型运行的 AI 字段时",
            "价格": "免费；另有付费方案"
          },
          {
            "工具": "[Grist](/zh/power-local-llm/grist-review)",
            "适合场景": "想要支持 Python 公式的关系型电子表格时",
            "价格": "免费；另有付费方案"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "NocoDB 是开源的吗？",
            "a": "NocoDB 使用 Sustainable Use License，文档称其为 fair-code：内部商业用途以及个人或非商业用途免费，向他人提供则有限制。"
          },
          {
            "q": "NocoDB 需要 GPU 吗？",
            "a": "不需要。NocoDB 自己不运行模型；本地模型需要在另一台服务器上配备自己的硬件。"
          },
          {
            "q": "有手机应用吗？",
            "a": "有 iPhone 和 iPad 版，App Store 应用可连接 NocoDB Cloud 或你自己的服务器。README 称 Android 版即将推出。"
          },
          {
            "q": "能离线运行吗？",
            "a": "自托管文档介绍了标准、气隙和完全离线的许可证激活方式，但没有说明 AI 功能在没有网络时如何工作。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "如果你想要自托管的无代码数据库，并且以后可能通过自己掌控的模型接口添加 AI 功能，NocoDB 值得考虑。",
          "需要留意：据文档，自托管使用 AI 需要付费方案；Ollama 等本地服务器没有被点名记录；据文档遥测默认开启；许可证把用途限定为内部商业和非商业目的；NocoDB 还在 2026 年 12 月报告了其云基础设施的一起安全事件。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[GitHub](https://github.com/nocodb/nocodb) — README、许可证全文、发布版本。",
          "[NocoDB 官网](https://nocodb.com/)和[定价](https://nocodb.com/pricing) — 版本与方案。",
          "[自托管文档](https://nocodb.com/docs/self-hosting) — 安装方式、要求与许可。",
          "[NocoAI 文档](https://nocodb.com/docs/product-docs/noco-ai) — 助手功能和方案说明。",
          "[兼容 OpenAI 的集成](https://nocodb.com/platform/integrations/openai-compatible) — 模型连接。",
          "[环境变量](https://nocodb.com/docs/self-hosting/environment-variables) — 遥测和托管服务开关。",
          "[隐私政策](https://nocodb.com/privacy)和[服务条款](https://nocodb.com/terms-of-service) — 公司信息与 AI 数据处理。",
          "[事件报告](https://nocodb.com/blog/security-disclosure-december-16-2026)和[发布版本 2026.12.0](https://github.com/nocodb/nocodb/releases/tag/2026.12.0) — 安全说明与版本。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Baserow 评测](/zh/power-local-llm/baserow-review) — 带本地模型 AI 字段的无代码数据库。",
          "[Grist 评测](/zh/power-local-llm/grist-review) — 带 AI 助手的关系型电子表格。",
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
    "heroImage": "/images/nocodb-review-hero-pt.webp",
    "title": "Análise do NocoDB: banco de dados no-code com opções de IA auto-hospedada",
    "seoTitle": "NocoDB: banco de dados no-code e sua IA auto-hospedada",
    "intro": "O NocoDB é uma plataforma no-code que coloca tabelas, aplicativos internos, fluxos de trabalho e um assistente de IA sobre o seu próprio banco de dados. Não é um app de IA local: os recursos de IA chamam um modelo que você conecta, que pode ser um endpoint hospedado por você. Esta análise cobre o lado da IA, o que muda ao auto-hospedar e com o que comparar.",
    "metaDescription": "O NocoDB é um banco de dados no-code que você auto-hospeda com Docker. Os recursos de IA usam endpoints compatíveis com OpenAI, inclusive próprios, em planos auto-hospedados com licença.",
    "twitterDescription": "Análise do NocoDB: banco de dados no-code auto-hospedável cujos recursos de IA podem usar seu próprio endpoint compatível com OpenAI. Fontes verificadas, sem teste prático.",
    "audience": "Equipes e pessoas que hospedam as próprias ferramentas de dados internas e querem saber se a IA do NocoDB pode usar um modelo hospedado por elas.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "nocodb review",
    "targetKeywords": [
      "análise nocodb",
      "nocodb ia",
      "nocodb auto-hospedado",
      "nocodb compatível com openai",
      "alternativa auto-hospedada ao airtable"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O NocoDB é um banco de dados no-code auto-hospedável cujos recursos de IA chamam um modelo que você conecta, que pode ser um modelo hospedado por você.** É antes de tudo uma ferramenta de banco de dados, e a documentação diz que a IA auto-hospedada exige o plano Business ou superior. Esta análise se baseia no site, na documentação e no repositório, não em testes práticos.",
    "quickAnswerTop": {
      "pt": {
        "question": "O NocoDB pode usar um modelo local?",
        "answer": "Segundo o NocoDB, a integração compatível com OpenAI aceita qualquer endpoint que fale a API da OpenAI, inclusive modelos que você hospede; a documentação não cita o Ollama e o PromptQuorum não testou nenhum.",
        "bullets": [
          "Roda com Docker; a edição Community é gratuita para auto-hospedar.",
          "A documentação diz que instalações auto-hospedadas (plano Business ou superior) precisam configurar a própria integração de IA.",
          "Segundo a documentação, a telemetria vem ativada por padrão e uma variável de ambiente a desativa."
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
        "label": "Obter o NocoDB",
        "anchor": "get-it"
      },
      {
        "label": "Visão geral",
        "anchor": "at-a-glance"
      },
      {
        "label": "O que faz",
        "anchor": "what-is-nocodb"
      },
      {
        "label": "IA e opções de modelo",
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
            "text": "O NocoDB é uma plataforma no-code que transforma um banco de dados em tabelas, visualizações, aplicativos internos, fluxos de trabalho e recursos de IA."
          },
          {
            "type": "plain-terms",
            "text": "Você o executa no seu próprio servidor, conecta um banco de dados e, se quiser os recursos de IA, adiciona um modelo por meio de uma URL base e uma chave de API."
          }
        ],
        "items": [
          "Os recursos de IA são o assistente NocoAI, campos e botões de IA, etapas de geração nos fluxos de trabalho e um servidor MCP integrado.",
          "As conexões de modelos pedem URL base, chave de API e lista de modelos; a página da plataforma cita OpenAI, Claude, Gemini, Azure, Bedrock e Mistral entre os provedores.",
          "A licença da edição Community permite uso empresarial interno e uso pessoal ou não comercial, com limites para oferecer o NocoDB a terceiros.",
          "O NocoDB em si exige no mínimo 2 vCPU, 2 GB de RAM e 10 GB de disco; um modelo local precisa do próprio hardware.",
          "Binários prontos não são mais publicados, então a instalação passa pelo Docker."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obter o NocoDB",
        "content": [
          "**Execute o NocoDB com Docker: um único comando `docker run` o inicia com SQLite na porta 8080, e um instalador de uma linha configura um servidor Linux com PostgreSQL e Redis.** São necessários um terminal e o Docker."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Site",
            "Link": "[nocodb.com](https://nocodb.com/)"
          },
          {
            "Item": "Início rápido",
            "Link": "[Documentação de auto-hospedagem](https://nocodb.com/docs/self-hosting)"
          },
          {
            "Item": "iPhone e iPad",
            "Link": "[NocoDB na App Store](https://apps.apple.com/app/id6845404260)"
          },
          {
            "Item": "Código-fonte",
            "Link": "[NocoDB no GitHub](https://github.com/nocodb/nocodb)"
          },
          {
            "Item": "Documentação de IA",
            "Link": "[Documentação do NocoAI](https://nocodb.com/docs/product-docs/noco-ai)"
          },
          {
            "Item": "Conexão de modelos",
            "Link": "[Integração compatível com OpenAI](https://nocodb.com/platform/integrations/openai-compatible)"
          },
          {
            "Item": "Política de privacidade",
            "Link": "[Política de privacidade do NocoDB](https://nocodb.com/privacy)"
          },
          {
            "Item": "Licença",
            "Link": "[Texto da licença](https://github.com/nocodb/nocodb/blob/develop/LICENSE.md)"
          }
        ],
        "note": "O app para iPhone e iPad entra no NocoDB Cloud ou no seu próprio servidor; o README informa que um app Android está chegando."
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
            "SnapOtter": "2026.12.0"
          },
          {
            "Atributo": "Última atualização",
            "SnapOtter": "22 de dezembro de 2026"
          },
          {
            "Atributo": "Licença",
            "SnapOtter": "Sustainable Use License (fair-code)"
          },
          {
            "Atributo": "Plataforma",
            "SnapOtter": "Docker em Linux, macOS, Windows; app para iPhone e iPad"
          },
          {
            "Atributo": "Hardware",
            "SnapOtter": "Mínimo de 2 vCPU, 2 GB de RAM e 10 GB de disco, sem modelo"
          },
          {
            "Atributo": "GPU",
            "SnapOtter": "Não usada pelo NocoDB; um modelo local precisa da sua"
          },
          {
            "Atributo": "Preço",
            "SnapOtter": "Edição Community grátis; planos auto-hospedados pagos por usuário"
          },
          {
            "Atributo": "Empresa",
            "SnapOtter": "NocoDB Inc, Delaware (Estados Unidos)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-nocodb",
        "title": "O que o NocoDB faz",
        "content": [
          "**O NocoDB transforma um banco de dados em tabelas no estilo planilha, com visualizações em grade, kanban, calendário, galeria e formulário, além de aplicativos internos, painéis e automações.** Segundo o README, você pode começar com as tabelas dele ou conectar um banco PostgreSQL, MySQL, SQL Server ou Oracle existente e trabalhar nas tabelas reais.",
          "Fluxos de trabalho, scripts e webhooks cuidam da automação, e APIs REST, um SDK e um servidor MCP integrado permitem que outras ferramentas e agentes de IA leiam e gravem os dados. Funções e permissões por linha controlam quem vê o quê.",
          "A página de preços diz que a edição Community é gratuita para auto-hospedar em qualquer escala; os planos auto-hospedados Business e Scale são cobrados por usuário, e o Enterprise acrescenta SCIM, instalação isolada da rede e marca própria."
        ]
      },
      "details": {
        "id": "local-ai-tools",
        "title": "Recursos de IA e conexões de modelos",
        "content": [
          "**Os recursos de IA do NocoDB chamam um modelo que você conecta; nenhum modelo roda dentro do próprio NocoDB.** O NocoAI é um assistente que cria tabelas, campos, visualizações, fluxos de trabalho e painéis, responde perguntas sobre seus dados e edita registros, e pede aprovação antes de ações destrutivas ou de publicar.",
          "A integração compatível com OpenAI pede uma URL base da API e uma chave de API, e depois você escolhe quais modelos oferecer. O NocoDB diz que ela funciona com qualquer endpoint que fale a API da OpenAI, inclusive modelos que você hospede; a documentação não cita Ollama, vLLM nem LM Studio, e o PromptQuorum não testou nenhum modelo local.",
          "No NocoDB Cloud, o NocoAI exige o plano Plus ou superior e usa créditos incluídos ou sua própria chave. Para instalações auto-hospedadas, a documentação diz que você precisa configurar a própria integração de IA, e a coloca no plano Business e acima."
        ],
        "columns": [
          "Recurso",
          "O que faz"
        ],
        "rows": [
          {
            "Recurso": "Assistente NocoAI",
            "O que faz": "Cria e edita bases a partir de pedidos em linguagem natural"
          },
          {
            "Recurso": "Campos de IA",
            "O que faz": "Escrevem ou extraem um valor para cada registro"
          },
          {
            "Recurso": "Botões de IA",
            "O que faz": "Agem sobre o registro que está aberto"
          },
          {
            "Recurso": "Etapas de fluxo de trabalho",
            "O que faz": "Geram texto ou dados estruturados"
          },
          {
            "Recurso": "Servidor MCP",
            "O que faz": "Permite que seus próprios agentes leiam e gravem bases"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e limites",
        "content": [
          "**Em uma instalação auto-hospedada, seus registros ficam no seu próprio banco de dados; se os prompts saem dele depende do endpoint de modelo que você configurar.** O PromptQuorum não inspecionou o tráfego, e a documentação não diz o que o NocoDB envia ao endpoint."
        ],
        "items": [
          "A telemetria vem ativada por padrão; segundo a documentação das variáveis de ambiente, NC_DISABLE_TELE a desativa, e pede que ela seja mantida ativa.",
          "A mesma documentação lista NC_DISABLE_MANAGED_GATEWAY, que desativa todos os serviços hospedados pelo NocoDB em uma instalação; em instalações licenciadas, esses serviços vêm ativados por padrão.",
          "A política de privacidade do NocoDB diz que provedores de observabilidade e garantia de qualidade da IA podem processar o conteúdo das conversas, as entradas e as saídas, e remete aos termos do NocoAI, que o PromptQuorum não leu.",
          "No relatório de 16 de dezembro de 2026, o NocoDB diz que um invasor alcançou partes da infraestrutura do NocoDB Cloud; dados de licença de algumas instalações auto-hospedadas foram expostos e estão sendo reemitidos, e nenhuma imagem Docker publicada foi alterada. As notas da versão 2026.12.0 recomendam atualizar.",
          "Oferecer o NocoDB a terceiros como serviço hospedado pode exigir uma licença comercial, segundo a documentação de auto-hospedagem."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "NocoDB frente às alternativas",
        "content": [
          "Estes bancos de dados no-code se sobrepõem em tabelas e campos de IA."
        ],
        "columns": [
          "Ferramenta",
          "Escolha se",
          "Preço"
        ],
        "rows": [
          {
            "Ferramenta": "NocoDB",
            "Escolha se": "Você quer visualizações no estilo planilha, aplicativos internos e um servidor MCP sobre o seu próprio banco",
            "Preço": "Edição Community grátis; planos pagos"
          },
          {
            "Ferramenta": "[Baserow](/pt/power-local-llm/baserow-review)",
            "Escolha se": "Você quer um campo de IA que possa rodar com um modelo local do Ollama",
            "Preço": "Grátis; planos pagos"
          },
          {
            "Ferramenta": "[Grist](/pt/power-local-llm/grist-review)",
            "Escolha se": "Você quer uma planilha relacional com fórmulas em Python",
            "Preço": "Grátis; planos pagos"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O NocoDB é código aberto?",
            "a": "O NocoDB usa a Sustainable Use License, que a documentação descreve como fair-code: gratuita para uso empresarial interno e uso pessoal ou não comercial, com limites para oferecê-la a outros."
          },
          {
            "q": "O NocoDB precisa de GPU?",
            "a": "Não. O NocoDB não executa modelos por conta própria; um modelo local precisa do próprio hardware em um servidor separado."
          },
          {
            "q": "Existe app móvel?",
            "a": "Sim, para iPhone e iPad; o app da App Store se conecta ao NocoDB Cloud ou ao seu próprio servidor. O README informa que o Android está chegando."
          },
          {
            "q": "Funciona sem internet?",
            "a": "A documentação de auto-hospedagem descreve a ativação de licença padrão, isolada da rede e totalmente offline, mas não diz como os recursos de IA se comportam sem rede."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O NocoDB serve a equipes que querem um banco de dados no-code auto-hospedado e talvez adicionem recursos de IA depois, por um endpoint de modelo que controlem.",
          "As ressalvas: segundo a documentação, a IA auto-hospedada exige um plano pago, Ollama e outros servidores locais não são documentados pelo nome, segundo a documentação a telemetria vem ativada por padrão, a licença limita o uso a fins empresariais internos e não comerciais, e o NocoDB relatou em dezembro de 2026 um incidente em sua infraestrutura de nuvem."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[GitHub](https://github.com/nocodb/nocodb) — README, texto da licença, versões.",
          "[Site do NocoDB](https://nocodb.com/) e [preços](https://nocodb.com/pricing) — edições e planos.",
          "[Documentação de auto-hospedagem](https://nocodb.com/docs/self-hosting) — opções de instalação, requisitos e licenciamento.",
          "[Documentação do NocoAI](https://nocodb.com/docs/product-docs/noco-ai) — recursos do assistente e notas sobre planos.",
          "[Integração compatível com OpenAI](https://nocodb.com/platform/integrations/openai-compatible) — conexões de modelos.",
          "[Variáveis de ambiente](https://nocodb.com/docs/self-hosting/environment-variables) — chaves de telemetria e serviços hospedados.",
          "[Política de privacidade](https://nocodb.com/privacy) e [termos](https://nocodb.com/terms-of-service) — dados da empresa e tratamento de dados de IA.",
          "[Relatório do incidente](https://nocodb.com/blog/security-disclosure-december-16-2026) e [versão 2026.12.0](https://github.com/nocodb/nocodb/releases/tag/2026.12.0) — notas de segurança e versão."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Análise do Baserow](/pt/power-local-llm/baserow-review) — um banco de dados no-code com campo de IA para modelos locais.",
          "[Análise do Grist](/pt/power-local-llm/grist-review) — uma planilha relacional com assistente de IA.",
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
    "heroImage": "/images/nocodb-review-hero-ar.webp",
    "title": "مراجعة NocoDB: قاعدة بيانات بلا كود مع خيارات ذكاء اصطناعي ذاتية الاستضافة",
    "seoTitle": "مراجعة NocoDB: قاعدة بيانات بلا كود وذكاؤها ذاتي الاستضافة",
    "intro": "NocoDB منصة بلا كود تضع الجداول والتطبيقات الداخلية وسير العمل ومساعد ذكاء اصطناعي فوق قاعدة بياناتك الخاصة. وهي ليست تطبيق ذكاء اصطناعي محليًا: تستدعي ميزاتها نموذجًا تربطه بنفسك، ويمكن أن يكون نقطة وصول تستضيفها أنت. تتناول هذه المراجعة جانب الذكاء الاصطناعي وما يتغير بالاستضافة الذاتية وما يمكن مقارنته.",
    "metaDescription": "NocoDB قاعدة بيانات بلا كود تستضيفها بنفسك بـ Docker. تستخدم ميزاتها نقاط نماذج متوافقة مع OpenAI، ومنها المستضافة ذاتيًا، في خطط الاستضافة الذاتية المرخّصة.",
    "twitterDescription": "مراجعة NocoDB: قاعدة بيانات بلا كود قابلة للاستضافة الذاتية يمكن لميزاتها استخدام نقطة وصول متوافقة مع OpenAI خاصة بك. المصادر مراجعة دون تجربة عملية.",
    "audience": "فرق ومستخدمو استضافة ذاتية يشغّلون أدوات بيانات داخلية ويريدون معرفة هل تستطيع ميزات NocoDB استخدام نموذج يستضيفونه بأنفسهم.",
    "readTime": "قراءة 5 دقائق",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "nocodb review",
    "targetKeywords": [
      "مراجعة nocodb",
      "nocodb ذكاء اصطناعي",
      "nocodb استضافة ذاتية",
      "nocodb متوافق مع openai",
      "بديل airtable ذاتي الاستضافة"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**NocoDB قاعدة بيانات بلا كود قابلة للاستضافة الذاتية، وتستدعي ميزاتها نموذجًا تربطه بنفسك، ويمكن أن يكون نموذجًا تستضيفه أنت.** هي أداة قواعد بيانات أولًا، ويقول التوثيق إن الذكاء الاصطناعي في الاستضافة الذاتية يتطلب خطة Business أو أعلى. تستند هذه المراجعة إلى الموقع والتوثيق والمستودع، لا إلى تجربة عملية.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يستطيع NocoDB استخدام نموذج محلي؟",
        "answer": "بحسب NocoDB، يقبل تكاملها المتوافق مع OpenAI أي نقطة وصول تتحدث بواجهة OpenAI، بما فيها النماذج التي تستضيفها بنفسك؛ ولا يذكر التوثيق Ollama، ولم تجرّب PromptQuorum أيًّا منها.",
        "bullets": [
          "يعمل بـ Docker؛ وإصدار Community مجاني للاستضافة الذاتية.",
          "يقول التوثيق إن عمليات النشر ذاتية الاستضافة (خطة Business وما فوقها) تُعدّ تكامل الذكاء الاصطناعي بنفسها.",
          "بحسب التوثيق، القياس عن بُعد مفعّل افتراضيًا ويوقفه متغير بيئة."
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
        "label": "الحصول على NocoDB",
        "anchor": "get-it"
      },
      {
        "label": "نظرة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "ماذا يفعل",
        "anchor": "what-is-nocodb"
      },
      {
        "label": "الذكاء الاصطناعي والنماذج",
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
            "text": "NocoDB منصة بلا كود تحوّل قاعدة البيانات إلى جداول وطرق عرض وتطبيقات داخلية وسير عمل وميزات ذكاء اصطناعي."
          },
          {
            "type": "plain-terms",
            "text": "تشغّله على خادمك وتربط قاعدة بيانات، وإذا أردت ميزات الذكاء الاصطناعي تضيف نموذجًا بعنوان أساسي ومفتاح API."
          }
        ],
        "items": [
          "ميزات الذكاء الاصطناعي هي المساعد NocoAI وحقول وأزرار الذكاء الاصطناعي وخطوات التوليد في سير العمل وخادم MCP مدمج.",
          "تحتاج اتصالات النماذج إلى عنوان أساسي ومفتاح API وقائمة نماذج؛ وتذكر صفحة المنصة من المزوّدين OpenAI وClaude وGemini وAzure وBedrock وMistral.",
          "يسمح ترخيص إصدار Community بالاستخدام التجاري الداخلي والاستخدام الشخصي أو غير التجاري، مع قيود على تقديم NocoDB للآخرين.",
          "يحتاج NocoDB نفسه إلى 2 vCPU و2 GB ذاكرة و10 GB قرص على الأقل؛ والنموذج المحلي يحتاج عتادًا خاصًا به.",
          "لم تعد الملفات التنفيذية الجاهزة تُنشر، فيتم التثبيت عبر Docker."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على NocoDB",
        "content": [
          "**شغّل NocoDB بـ Docker: أمر `docker run` واحد يبدؤه مع SQLite على المنفذ 8080، ومثبّت من سطر واحد يجهّز خادم Linux مع PostgreSQL وRedis.** يلزم سطر أوامر وDocker."
        ],
        "columns": [
          "البند",
          "الرابط"
        ],
        "rows": [
          {
            "البند": "الموقع",
            "الرابط": "[nocodb.com](https://nocodb.com/)"
          },
          {
            "البند": "البدء السريع",
            "الرابط": "[توثيق الاستضافة الذاتية](https://nocodb.com/docs/self-hosting)"
          },
          {
            "البند": "iPhone وiPad",
            "الرابط": "[NocoDB على App Store](https://apps.apple.com/app/id6845404260)"
          },
          {
            "البند": "الشيفرة المصدرية",
            "الرابط": "[NocoDB على GitHub](https://github.com/nocodb/nocodb)"
          },
          {
            "البند": "توثيق الذكاء الاصطناعي",
            "الرابط": "[توثيق NocoAI](https://nocodb.com/docs/product-docs/noco-ai)"
          },
          {
            "البند": "ربط النماذج",
            "الرابط": "[التكامل المتوافق مع OpenAI](https://nocodb.com/platform/integrations/openai-compatible)"
          },
          {
            "البند": "سياسة الخصوصية",
            "الرابط": "[سياسة خصوصية NocoDB](https://nocodb.com/privacy)"
          },
          {
            "البند": "الترخيص",
            "الرابط": "[نص الترخيص](https://github.com/nocodb/nocodb/blob/develop/LICENSE.md)"
          }
        ],
        "note": "يسجّل تطبيق iPhone وiPad الدخول إلى NocoDB Cloud أو إلى خادمك الخاص؛ ويذكر README أن تطبيق Android قادم قريبًا."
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
            "SnapOtter": "2026.12.0"
          },
          {
            "البند": "آخر تحديث",
            "SnapOtter": "22 ديسمبر 2026"
          },
          {
            "البند": "الرخصة",
            "SnapOtter": "Sustainable Use License (fair-code)"
          },
          {
            "البند": "المنصة",
            "SnapOtter": "Docker على Linux وmacOS وWindows؛ تطبيق iPhone وiPad"
          },
          {
            "البند": "العتاد",
            "SnapOtter": "حدّ أدنى 2 vCPU و2 GB ذاكرة و10 GB قرص، دون نموذج"
          },
          {
            "البند": "GPU",
            "SnapOtter": "لا يستخدمها NocoDB؛ والنموذج المحلي يحتاج وحدة خاصة به"
          },
          {
            "البند": "السعر",
            "SnapOtter": "إصدار Community مجاني؛ خطط الاستضافة الذاتية المدفوعة لكل مقعد"
          },
          {
            "البند": "الشركة",
            "SnapOtter": "NocoDB Inc، ديلاوير (الولايات المتحدة)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-nocodb",
        "title": "ماذا يفعل NocoDB",
        "content": [
          "**يحوّل NocoDB قاعدة البيانات إلى جداول تشبه الجداول الإلكترونية بعروض شبكية وكانبان وتقويم ومعرض ونماذج، إضافة إلى تطبيقات داخلية ولوحات معلومات وأتمتة.** بحسب README يمكنك البدء بجداوله الخاصة أو ربط قاعدة PostgreSQL أو MySQL أو SQL Server أو Oracle قائمة والعمل على جداولها الفعلية.",
          "تتولى سير العمل والنصوص البرمجية وWebhooks الأتمتة، وتتيح واجهات REST وSDK وخادم MCP مدمج لأدوات أخرى ولوكلاء الذكاء الاصطناعي قراءة البيانات وكتابتها. وتتحكم الأدوار وصلاحيات مستوى الصف فيمن يرى ماذا.",
          "تقول صفحة الأسعار إن إصدار Community مجاني للاستضافة الذاتية بأي حجم؛ أما خطتا Business وScale للاستضافة الذاتية فتُحتسبان لكل مقعد، ويضيف Enterprise إلى ذلك SCIM والتثبيت المعزول عن الشبكة والعلامة البيضاء."
        ]
      },
      "details": {
        "id": "local-ai-tools",
        "title": "ميزات الذكاء الاصطناعي واتصالات النماذج",
        "content": [
          "**تستدعي ميزات الذكاء الاصطناعي في NocoDB نموذجًا تربطه بنفسك، ولا يعمل أي نموذج داخل NocoDB نفسه.** NocoAI مساعد ينشئ الجداول والحقول وطرق العرض وسير العمل ولوحات المعلومات، ويجيب عن أسئلة حول بياناتك ويعدّل السجلات، ويطلب موافقتك قبل الإجراءات المدمّرة أو النشر.",
          "يطلب التكامل المتوافق مع OpenAI عنوانًا أساسيًا لواجهة API ومفتاح API، ثم تختار النماذج التي تُعرض. يقول NocoDB إنه يعمل مع أي نقطة وصول تتحدث بواجهة OpenAI، بما فيها النماذج التي تستضيفها بنفسك؛ ولا يذكر التوثيق Ollama ولا vLLM ولا LM Studio، ولم تجرّب PromptQuorum نموذجًا محليًا.",
          "في NocoDB Cloud يتطلب NocoAI خطة Plus أو أعلى ويعمل برصيد مضمّن أو بمفتاحك الخاص. وفي عمليات النشر ذاتية الاستضافة يقول التوثيق إنه عليك إعداد تكامل الذكاء الاصطناعي بنفسك، ويضع ذلك عند خطة Business وما فوقها."
        ],
        "columns": [
          "الميزة",
          "ما تفعله"
        ],
        "rows": [
          {
            "الميزة": "مساعد NocoAI",
            "ما تفعله": "ينشئ القواعد ويعدّلها من طلبات بلغة طبيعية"
          },
          {
            "الميزة": "حقول الذكاء الاصطناعي",
            "ما تفعله": "تكتب قيمة لكل سجل أو تستخرجها"
          },
          {
            "الميزة": "أزرار الذكاء الاصطناعي",
            "ما تفعله": "تعمل على السجل المفتوح"
          },
          {
            "الميزة": "خطوات سير العمل",
            "ما تفعله": "تولّد نصًا أو بيانات منظمة"
          },
          {
            "الميزة": "خادم MCP",
            "ما تفعله": "يتيح لوكلائك قراءة القواعد وكتابتها"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية والقيود",
        "content": [
          "**في التثبيت ذاتي الاستضافة تبقى سجلاتك في قاعدة بياناتك؛ وخروج المطالبات منها يعتمد على نقطة وصول النموذج التي تضبطها.** لم تفحص PromptQuorum حركة الشبكة، ولا يوضح التوثيق ما الذي يرسله NocoDB إلى نقطة الوصول."
        ],
        "items": [
          "القياس عن بُعد مفعّل افتراضيًا؛ وبحسب توثيق متغيرات البيئة يوقفه NC_DISABLE_TELE، ويطلب إبقاءه مفعّلًا.",
          "يذكر التوثيق نفسه NC_DISABLE_MANAGED_GATEWAY الذي يوقف كل الخدمات التي يستضيفها NocoDB لهذا التثبيت؛ وهذه الخدمات مفعّلة افتراضيًا في التثبيتات المرخّصة.",
          "تقول سياسة خصوصية NocoDB إن مزوّدي مراقبة الذكاء الاصطناعي وضمان الجودة قد يعالجون محتوى المحادثات والمدخلات والمخرجات، وتحيل إلى شروط NocoAI التي لم تقرأها PromptQuorum.",
          "في تقريره المؤرخ 16 ديسمبر 2026 يقول NocoDB إن مهاجمًا وصل إلى أجزاء من بنية NocoDB Cloud التحتية؛ وانكشفت بيانات ترخيص لبعض التثبيتات ذاتية الاستضافة ويجري إعادة إصدارها، ولم تُعدَّل أي صورة Docker منشورة. وتوصي ملاحظات الإصدار 2026.12.0 بالتحديث.",
          "قد يتطلب تقديم NocoDB لأطراف ثالثة كخدمة مستضافة ترخيصًا تجاريًا، بحسب توثيق الاستضافة الذاتية."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "NocoDB مقابل البدائل",
        "content": [
          "تتقاطع قواعد البيانات بلا كود هذه في الجداول وحقول الذكاء الاصطناعي."
        ],
        "columns": [
          "الأداة",
          "اخترها إذا",
          "السعر"
        ],
        "rows": [
          {
            "الأداة": "NocoDB",
            "اخترها إذا": "تريد عروضًا تشبه الجداول الإلكترونية وتطبيقات داخلية وخادم MCP فوق قاعدة بياناتك",
            "السعر": "Community مجاني؛ وخطط مدفوعة"
          },
          {
            "الأداة": "[Baserow](/ar/power-local-llm/baserow-review)",
            "اخترها إذا": "تريد حقل ذكاء اصطناعي يعمل مع نموذج Ollama محلي",
            "السعر": "مجاني؛ وخطط مدفوعة"
          },
          {
            "الأداة": "[Grist](/ar/power-local-llm/grist-review)",
            "اخترها إذا": "تريد جدولًا إلكترونيًا علائقيًا بمعادلات Python",
            "السعر": "مجاني؛ وخطط مدفوعة"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل NocoDB مفتوح المصدر؟",
            "a": "يستخدم NocoDB رخصة Sustainable Use License التي يصفها توثيقه بأنها fair-code: مجانية للاستخدام التجاري الداخلي والشخصي أو غير التجاري، مع قيود على تقديمه للآخرين."
          },
          {
            "q": "هل يحتاج NocoDB إلى GPU؟",
            "a": "لا. لا ينفّذ NocoDB النماذج بنفسه؛ والنموذج المحلي يحتاج عتادًا خاصًا به على خادم منفصل."
          },
          {
            "q": "هل يوجد تطبيق جوال؟",
            "a": "نعم لـ iPhone وiPad؛ ويتصل تطبيق App Store بـ NocoDB Cloud أو بخادمك. ويذكر README أن Android قادم قريبًا."
          },
          {
            "q": "هل يعمل دون إنترنت؟",
            "a": "يصف توثيق الاستضافة الذاتية تفعيل الترخيص القياسي والمعزول عن الشبكة وغير المتصل كليًا، لكنه لا يوضح كيف تتصرف ميزات الذكاء الاصطناعي دون شبكة."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": [
          "يناسب NocoDB الفرق التي تريد قاعدة بيانات بلا كود ذاتية الاستضافة وقد تضيف لاحقًا ميزات ذكاء اصطناعي عبر نقطة نموذج تتحكم بها.",
          "التحفظات: بحسب التوثيق يتطلب الذكاء الاصطناعي في الاستضافة الذاتية خطة مدفوعة، ولا يُذكر Ollama وغيره من الخوادم المحلية بالاسم، وبحسب التوثيق القياس عن بُعد مفعّل افتراضيًا، ويقيّد الترخيص الاستخدام بالأغراض التجارية الداخلية وغير التجارية، وأبلغ NocoDB في ديسمبر 2026 عن حادثة في بنيته السحابية التحتية."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[GitHub](https://github.com/nocodb/nocodb) — README ونص الترخيص والإصدارات.",
          "[موقع NocoDB](https://nocodb.com/) و[الأسعار](https://nocodb.com/pricing) — الإصدارات والخطط.",
          "[توثيق الاستضافة الذاتية](https://nocodb.com/docs/self-hosting) — خيارات التثبيت والمتطلبات والترخيص.",
          "[توثيق NocoAI](https://nocodb.com/docs/product-docs/noco-ai) — ميزات المساعد وملاحظات الخطط.",
          "[التكامل المتوافق مع OpenAI](https://nocodb.com/platform/integrations/openai-compatible) — اتصالات النماذج.",
          "[متغيرات البيئة](https://nocodb.com/docs/self-hosting/environment-variables) — مفاتيح القياس عن بُعد والخدمات المستضافة.",
          "[سياسة الخصوصية](https://nocodb.com/privacy) و[الشروط](https://nocodb.com/terms-of-service) — بيانات الشركة والتعامل مع بيانات الذكاء الاصطناعي.",
          "[تقرير الحادثة](https://nocodb.com/blog/security-disclosure-december-16-2026) و[الإصدار 2026.12.0](https://github.com/nocodb/nocodb/releases/tag/2026.12.0) — ملاحظات الأمان والإصدار."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة Baserow](/ar/power-local-llm/baserow-review) — قاعدة بيانات بلا كود بحقل ذكاء اصطناعي للنماذج المحلية.",
          "[مراجعة Grist](/ar/power-local-llm/grist-review) — جدول إلكتروني علائقي بمساعد ذكاء اصطناعي.",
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
    "heroImage": "/images/nocodb-review-hero-ko.webp",
    "title": "NocoDB 리뷰: 자체 호스팅 AI 옵션이 있는 노코드 데이터베이스",
    "seoTitle": "NocoDB 리뷰: 노코드 DB와 자체 호스팅 AI 옵션",
    "intro": "NocoDB는 내 데이터베이스 위에 테이블, 내부 앱, 워크플로, AI 어시스턴트를 얹는 노코드 플랫폼입니다. 로컬 AI 앱은 아니며, AI 기능은 직접 연결한 모델을 호출하고 그 모델은 직접 운영하는 엔드포인트일 수도 있습니다. 이 리뷰는 AI 측면, 자체 호스팅으로 달라지는 점, 비교 대상을 다룹니다.",
    "metaDescription": "NocoDB는 Docker로 자체 호스팅하는 노코드 데이터베이스입니다. AI 기능은 OpenAI 호환 모델 엔드포인트(자체 운영 포함)를 사용하며 라이선스가 있는 자체 호스팅 플랜에서 쓸 수 있습니다.",
    "twitterDescription": "NocoDB 리뷰: 자체 호스팅 가능한 노코드 데이터베이스이며 AI 기능은 직접 운영하는 OpenAI 호환 엔드포인트를 쓸 수 있습니다. 출처 확인, 직접 테스트는 하지 않았습니다.",
    "audience": "내부 데이터 도구를 운영하면서 NocoDB의 AI 기능이 직접 호스팅하는 모델을 쓸 수 있는지 알고 싶은 팀과 자체 호스팅 사용자를 위한 글입니다.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "nocodb review",
    "targetKeywords": [
      "nocodb 리뷰",
      "nocodb ai",
      "nocodb 자체 호스팅",
      "nocodb openai 호환",
      "airtable 대안 자체 호스팅"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**NocoDB는 자체 호스팅 가능한 노코드 데이터베이스이며, AI 기능은 직접 연결한 모델을 호출하고 그 모델은 직접 호스팅할 수도 있습니다.** 우선은 데이터베이스 도구이고, 문서에 따르면 자체 호스팅 환경에서 AI를 쓰려면 Business 플랜 이상이 필요합니다. 이 리뷰는 웹사이트, 문서, 저장소를 바탕으로 하며 직접 테스트한 것은 아닙니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "NocoDB는 로컬 모델을 쓸 수 있습니까?",
        "answer": "NocoDB에 따르면 OpenAI 호환 통합은 OpenAI API로 통신하는 모든 엔드포인트를 받으며, 직접 호스팅하는 모델도 포함됩니다. 문서에는 Ollama가 언급되지 않으며 PromptQuorum도 시험하지 않았습니다.",
        "bullets": [
          "Docker로 실행하며 Community 에디션은 자체 호스팅 시 무료입니다.",
          "문서에 따르면 자체 호스팅 환경(Business 플랜 이상)에서는 자체 AI 통합을 설정해야 합니다.",
          "문서에 따르면 텔레메트리는 기본으로 켜져 있으며 환경 변수로 끌 수 있습니다."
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
        "label": "NocoDB 받기",
        "anchor": "get-it"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "주요 기능",
        "anchor": "what-is-nocodb"
      },
      {
        "label": "AI와 모델 옵션",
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
            "text": "NocoDB는 데이터베이스를 테이블, 뷰, 내부 앱, 워크플로, AI 기능으로 바꾸는 노코드 플랫폼입니다."
          },
          {
            "type": "plain-terms",
            "text": "내 서버에서 실행해 데이터베이스를 연결하고, AI 기능이 필요하면 기본 URL과 API 키로 모델을 추가합니다."
          }
        ],
        "items": [
          "AI 기능은 NocoAI 어시스턴트, AI 필드와 버튼, 워크플로의 생성 단계, 기본 제공 MCP 서버입니다.",
          "모델 연결에는 기본 URL, API 키, 모델 목록이 필요하며, 플랫폼 페이지는 OpenAI, Claude, Gemini, Azure, Bedrock, Mistral 등을 제공업체로 듭니다.",
          "Community 에디션 라이선스는 내부 업무용과 개인·비상업적 사용을 허용하며, 제3자에게 제공하는 데에는 제한이 있습니다.",
          "NocoDB 자체에는 최소 2 vCPU, RAM 2 GB, 디스크 10 GB가 필요하며, 로컬 모델에는 별도 하드웨어가 필요합니다.",
          "미리 빌드된 바이너리는 더 이상 배포되지 않아 설치는 Docker로 합니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "NocoDB 받기",
        "content": [
          "**NocoDB는 Docker로 실행합니다. `docker run` 명령 하나로 SQLite와 함께 8080 포트에서 시작되고, 한 줄 설치 스크립트로 PostgreSQL과 Redis가 포함된 Linux 서버를 구성할 수 있습니다.** 터미널과 Docker가 필요합니다."
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "링크": "[nocodb.com](https://nocodb.com/)"
          },
          {
            "항목": "빠른 시작",
            "링크": "[자체 호스팅 문서](https://nocodb.com/docs/self-hosting)"
          },
          {
            "항목": "iPhone 및 iPad",
            "링크": "[App Store의 NocoDB](https://apps.apple.com/app/id6845404260)"
          },
          {
            "항목": "소스 코드",
            "링크": "[GitHub의 NocoDB](https://github.com/nocodb/nocodb)"
          },
          {
            "항목": "AI 문서",
            "링크": "[NocoAI 문서](https://nocodb.com/docs/product-docs/noco-ai)"
          },
          {
            "항목": "모델 연결",
            "링크": "[OpenAI 호환 통합](https://nocodb.com/platform/integrations/openai-compatible)"
          },
          {
            "항목": "개인정보 처리방침",
            "링크": "[NocoDB 개인정보 처리방침](https://nocodb.com/privacy)"
          },
          {
            "항목": "라이선스",
            "링크": "[라이선스 전문](https://github.com/nocodb/nocodb/blob/develop/LICENSE.md)"
          }
        ],
        "note": "iPhone·iPad 앱은 NocoDB Cloud 또는 내 서버에 로그인해 사용하며, README는 Android 앱이 곧 나온다고 밝힙니다."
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
            "SnapOtter": "2026.12.0"
          },
          {
            "항목": "최근 업데이트",
            "SnapOtter": "2026년 12월 22일"
          },
          {
            "항목": "라이선스",
            "SnapOtter": "Sustainable Use License(fair-code)"
          },
          {
            "항목": "플랫폼",
            "SnapOtter": "Docker(Linux, macOS, Windows), iPhone·iPad 앱"
          },
          {
            "항목": "사양",
            "SnapOtter": "모델 제외 최소 2 vCPU, RAM 2 GB, 디스크 10 GB"
          },
          {
            "항목": "GPU",
            "SnapOtter": "NocoDB는 사용하지 않음, 로컬 모델은 별도 필요"
          },
          {
            "항목": "가격",
            "SnapOtter": "Community 에디션 무료, 자체 호스팅 유료 플랜은 좌석당"
          },
          {
            "항목": "회사",
            "SnapOtter": "NocoDB Inc(미국 델라웨어주)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-nocodb",
        "title": "NocoDB가 하는 일",
        "content": [
          "**NocoDB는 데이터베이스를 스프레드시트처럼 보이는 테이블로 바꾸고, 그리드·칸반·캘린더·갤러리·폼 뷰와 함께 내부 앱, 대시보드, 자동화를 제공합니다.** README에 따르면 자체 테이블로 시작하거나 기존 PostgreSQL, MySQL, SQL Server, Oracle 데이터베이스를 연결해 실제 테이블을 그대로 다룰 수 있습니다.",
          "자동화는 워크플로, 스크립트, 웹훅이 맡고, REST API, SDK, 기본 제공 MCP 서버를 통해 다른 도구와 AI 에이전트가 데이터를 읽고 쓸 수 있습니다. 역할과 행 단위 권한으로 누가 무엇을 보는지 제어합니다.",
          "가격 페이지에 따르면 Community 에디션은 어떤 규모에서도 자체 호스팅이 무료이며, 자체 호스팅 Business와 Scale 플랜은 좌석당 과금되고, Enterprise에는 SCIM, 망 분리 설치, 화이트 라벨링이 추가됩니다."
        ]
      },
      "details": {
        "id": "local-ai-tools",
        "title": "AI 기능과 모델 연결",
        "content": [
          "**NocoDB의 AI 기능은 직접 연결한 모델을 호출하며, NocoDB 안에서 모델이 실행되지는 않습니다.** NocoAI는 테이블, 필드, 뷰, 워크플로, 대시보드를 만들고 데이터에 관한 질문에 답하며 레코드를 편집하는 어시스턴트로, 파괴적인 작업이나 게시 전에 승인을 요청합니다.",
          "OpenAI 호환 통합에는 API 기본 URL과 API 키를 입력한 뒤 제공할 모델을 고릅니다. NocoDB는 OpenAI API로 통신하는 모든 엔드포인트와 작동하며 직접 호스팅하는 모델도 포함된다고 설명합니다. 문서에는 Ollama, vLLM, LM Studio가 언급되지 않으며 PromptQuorum도 로컬 모델을 시험하지 않았습니다.",
          "NocoDB Cloud에서는 NocoAI에 Plus 플랜 이상이 필요하며 포함된 크레딧이나 내 키로 동작합니다. 자체 호스팅 환경에서는 문서에 따르면 자체 AI 통합을 설정해야 하며, 이를 Business 플랜 이상으로 안내합니다."
        ],
        "columns": [
          "기능",
          "하는 일"
        ],
        "rows": [
          {
            "기능": "NocoAI 어시스턴트",
            "하는 일": "자연어 요청으로 베이스를 만들고 편집"
          },
          {
            "기능": "AI 필드",
            "하는 일": "레코드마다 값을 쓰거나 추출"
          },
          {
            "기능": "AI 버튼",
            "하는 일": "열려 있는 레코드에 대해 실행"
          },
          {
            "기능": "워크플로 단계",
            "하는 일": "텍스트나 구조화된 데이터를 생성"
          },
          {
            "기능": "MCP 서버",
            "하는 일": "내 에이전트가 베이스를 읽고 쓸 수 있게 함"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보와 한계",
        "content": [
          "**자체 호스팅 설치에서는 레코드가 내 데이터베이스에 남으며, 프롬프트가 밖으로 나가는지는 설정한 모델 엔드포인트에 달려 있습니다.** PromptQuorum은 네트워크 트래픽을 검사하지 않았으며, NocoDB가 엔드포인트로 무엇을 보내는지는 문서에 나와 있지 않습니다."
        ],
        "items": [
          "텔레메트리는 기본으로 켜져 있습니다. 환경 변수 문서에 따르면 NC_DISABLE_TELE로 끌 수 있으며, 문서는 켜 두기를 권합니다.",
          "같은 문서에 NC_DISABLE_MANAGED_GATEWAY가 있으며, 이를 설정하면 해당 설치에서 NocoDB가 호스팅하는 모든 서비스가 꺼집니다. 라이선스가 있는 설치에서는 이 서비스들이 기본으로 켜져 있습니다.",
          "NocoDB의 개인정보 처리방침에 따르면 AI 관측·품질 보증 업체가 대화 내용, 입력, 출력을 처리할 수 있으며, 자세한 내용은 NocoAI 약관을 참조하라고 안내합니다. PromptQuorum은 이 약관을 읽지 않았습니다.",
          "2026년 12월 16일 보고서에서 NocoDB는 공격자가 NocoDB Cloud 인프라 일부에 접근했다고 밝혔습니다. 일부 자체 호스팅 설치의 라이선스 정보가 노출되어 재발급 중이며, 게시된 Docker 이미지는 변경되지 않았다고 합니다. 2026.12.0 릴리스 노트는 업데이트를 권장합니다.",
          "자체 호스팅 문서에 따르면 NocoDB를 호스팅 서비스로 제3자에게 제공하려면 상용 라이선스가 필요할 수 있습니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "NocoDB와 대안 비교",
        "content": [
          "아래 노코드 데이터베이스는 테이블과 AI 필드에서 겹칩니다."
        ],
        "columns": [
          "도구",
          "이럴 때 선택",
          "가격"
        ],
        "rows": [
          {
            "도구": "NocoDB",
            "이럴 때 선택": "내 데이터베이스 위에서 스프레드시트형 뷰, 내부 앱, MCP 서버를 쓰고 싶을 때",
            "가격": "Community 무료, 유료 플랜 있음"
          },
          {
            "도구": "[Baserow](/ko/power-local-llm/baserow-review)",
            "이럴 때 선택": "로컬 Ollama 모델로도 동작하는 AI 필드가 필요할 때",
            "가격": "무료, 유료 플랜 있음"
          },
          {
            "도구": "[Grist](/ko/power-local-llm/grist-review)",
            "이럴 때 선택": "Python 수식을 쓰는 관계형 스프레드시트가 필요할 때",
            "가격": "무료, 유료 플랜 있음"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "NocoDB는 오픈소스입니까?",
            "a": "NocoDB는 Sustainable Use License를 사용하며 문서는 이를 fair-code라고 설명합니다. 내부 업무용과 개인·비상업적 사용은 무료이고, 다른 사람에게 제공하는 데에는 제한이 있습니다."
          },
          {
            "q": "NocoDB에 GPU가 필요합니까?",
            "a": "아니요. NocoDB는 모델을 직접 실행하지 않으며, 로컬 모델에는 별도 서버의 전용 하드웨어가 필요합니다."
          },
          {
            "q": "모바일 앱이 있습니까?",
            "a": "iPhone과 iPad용이 있으며 App Store 앱은 NocoDB Cloud 또는 내 서버에 연결됩니다. README는 Android 앱이 곧 나온다고 밝힙니다."
          },
          {
            "q": "인터넷 없이 동작합니까?",
            "a": "자체 호스팅 문서는 표준, 망 분리, 완전 오프라인 라이선스 활성화 방식을 설명하지만, 네트워크 없이 AI 기능이 어떻게 동작하는지는 밝히지 않습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": [
          "NocoDB는 자체 호스팅 노코드 데이터베이스를 원하고, 나중에 직접 관리하는 모델 엔드포인트로 AI 기능을 추가할 수도 있는 팀에 맞습니다.",
          "유의할 점은 문서에 따르면 자체 호스팅 AI에 유료 플랜이 필요하다는 것, Ollama 등 로컬 서버가 이름으로 문서화되어 있지 않다는 것, 문서에 따르면 텔레메트리가 기본으로 켜져 있다는 것, 라이선스가 내부 업무와 비상업적 목적으로 사용을 제한한다는 것, 그리고 NocoDB가 2026년 12월 클라우드 인프라 사고를 보고했다는 것입니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[GitHub](https://github.com/nocodb/nocodb) — README, 라이선스 전문, 릴리스.",
          "[NocoDB 웹사이트](https://nocodb.com/)와 [가격](https://nocodb.com/pricing) — 에디션과 플랜.",
          "[자체 호스팅 문서](https://nocodb.com/docs/self-hosting) — 설치 옵션, 요구 사항, 라이선스.",
          "[NocoAI 문서](https://nocodb.com/docs/product-docs/noco-ai) — 어시스턴트 기능과 플랜 안내.",
          "[OpenAI 호환 통합](https://nocodb.com/platform/integrations/openai-compatible) — 모델 연결.",
          "[환경 변수](https://nocodb.com/docs/self-hosting/environment-variables) — 텔레메트리와 호스팅 서비스 스위치.",
          "[개인정보 처리방침](https://nocodb.com/privacy)과 [이용약관](https://nocodb.com/terms-of-service) — 회사 정보와 AI 데이터 처리.",
          "[사고 보고서](https://nocodb.com/blog/security-disclosure-december-16-2026)와 [릴리스 2026.12.0](https://github.com/nocodb/nocodb/releases/tag/2026.12.0) — 보안 안내와 버전."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Baserow 리뷰](/ko/power-local-llm/baserow-review) — 로컬 모델용 AI 필드가 있는 노코드 데이터베이스.",
          "[Grist 리뷰](/ko/power-local-llm/grist-review) — AI 어시스턴트가 있는 관계형 스프레드시트.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  },
}
