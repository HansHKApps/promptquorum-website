// SQLBot Review: self-hosted text-to-SQL chat from the DataEase team (dataease/SQLBot)
// Sources (all read 2026-12-25, no hands-on testing): GitHub README (Chinese and English), LICENSE, docker-compose.yaml, installer files,
// backend/apps/db/constant.py, frontend model supplier list and form, release v1.10.4, commits up to 2026-12-25.
// sqlbot.org refused the automated request (403), so no page of that site was read.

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
    "theme": "Overview & Reference",
    "originalSource": "https://github.com/dataease/SQLBot",
    "nugget": {
      "angle": "default install",
      "fact": "The one-line install in the README runs the container in privileged mode with a published default admin password.",
      "sourceUrl": "https://github.com/dataease/SQLBot/blob/main/docs/README.en.md",
      "readDate": "2026-12-25"
    },
    "title": "SQLBot Review: Change the Default Install Settings",
    "seoTitle": "SQLBot Review: Change the Default Install Settings",
    "intro": "SQLBot is a self-hosted tool from the DataEase team at FIT2CLOUD that turns plain-language questions into SQL queries and charts. This review is based on the [README](https://github.com/dataease/SQLBot/blob/main/docs/README.en.md), licence, code and release notes on GitHub, read on 25 December 2026. PromptQuorum has not installed or tested it.",
    "metaDescription": "SQLBot review: self-hosted text-to-SQL chat with charts. The one-line Docker install runs privileged with a default password, so change both.",
    "twitterDescription": "SQLBot turns questions into SQL and charts on your own server. Its one-line install runs privileged with a default password. Check that first.",
    "audience": "Teams that want to ask questions of their own databases without writing SQL.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "sqlbot review",
    "targetKeywords": [
      "sqlbot review",
      "sqlbot docker",
      "sqlbot default password",
      "sqlbot local llm",
      "self hosted text to sql",
      "chatbi open source",
      "sqlbot vs wren ai"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**SQLBot is a self-hosted web app that answers questions about your databases by generating SQL and charts with a language model you choose.** **The one-line install in its README runs the container in privileged mode with a published admin password, so tighten both before real data goes in.**",
    "quickAnswerTop": {
      "en": {
        "question": "Can SQLBot use a local model?",
        "answer": "Yes, through its generic OpenAI-compatible provider, which takes your own server address and does not require an API key in the form. The provider list has no active Ollama preset.",
        "bullets": [
          "Runs as a Docker container with a web interface on port 8000.",
          "Connects to common databases and to Excel or CSV files.",
          "Latest release: v1.10.4; update, as it lists many security fixes."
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
        "label": "Before You Install",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is SQLBot?",
        "anchor": "what-is"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "Features the Sources Describe",
        "anchor": "key-features"
      },
      {
        "label": "Who Should Use It",
        "anchor": "who-should-use"
      },
      {
        "label": "Limits and What We Could Not Verify",
        "anchor": "limits"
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
            "text": "SQLBot is a chat interface for your databases: you ask in plain language and it returns SQL results and charts."
          },
          {
            "type": "plain-terms",
            "text": "You run it on a server, connect a database and a language model, then type questions instead of writing queries."
          }
        ],
        "items": [
          "Last upstream commit read: 25 December 2026; release v1.10.4 dates from 26 November 2026. No stale-project warning applies.",
          "Databases include MySQL, PostgreSQL, SQL Server, Oracle, ClickHouse and Excel/CSV.",
          "Privacy depends on the model: a cloud provider receives your question and the context SQLBot sends with it.",
          "Licence: FIT2CLOUD Open Source License, a modified GPLv3 with logo and copyright conditions."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "This review rests on public repository material. The project website refused our automated request, so it was not read, and SQL accuracy was not tested."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install",
        "content": "**Do not expose the quick-start container to a network as it is.**",
        "items": [
          "Privileges: the [README command](https://github.com/dataease/SQLBot/blob/main/docs/README.en.md) starts the container with `--privileged=true`, which gives it broad access to the host.",
          "Login: the same page publishes the user name admin with the password SQLBot@123456. Change it at first sign-in.",
          "Database password: the [Compose file](https://github.com/dataease/SQLBot/blob/main/docker-compose.yaml) also presets one, and requires you to set your own SECRET_KEY.",
          "Database access: connect SQLBot with a read-only database account, because a model writes the queries."
        ]
      },
      "overview": {
        "id": "what-is",
        "title": "What Is SQLBot?",
        "content": [
          "**SQLBot uses a language model plus retrieval to generate SQL from questions.** The README describes workspaces with isolated resources, fine-grained data permissions, a terminology library and stored SQL examples to correct answers.",
          "It can be embedded in other web pages or called through MCP from tools such as n8n, Dify and MaxKB."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**Installation is a Docker container, a 1Panel app or an offline package.**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "Requirements",
            "How to get it": "A Linux server with Docker, per the README"
          },
          {
            "Option": "Install",
            "How to get it": "One `docker run` command, Docker Compose, or the 1Panel app store"
          },
          {
            "Option": "Price",
            "How to get it": "Source code free to use under its licence; commercial licensing by contacting FIT2CLOUD"
          },
          {
            "Option": "Website",
            "How to get it": "[sqlbot.org](https://sqlbot.org/) (not read: it refused our automated request)"
          },
          {
            "Option": "Privacy policy",
            "How to get it": "Not checked"
          },
          {
            "Option": "Source code",
            "How to get it": "[GitHub](https://github.com/dataease/SQLBot)"
          }
        ],
        "note": "Ports 8000 (web) and 8001 are published by the README command."
      },
      "features": {
        "id": "key-features",
        "title": "Features the Sources Describe",
        "content": [
          "**Taken from the repository; none was tested.**"
        ],
        "items": [
          "**Natural-language questions** turned into SQL, tables and charts.",
          "**Data sources** including relational databases, analytical engines, Elasticsearch and Excel/CSV.",
          "**Accuracy aids** such as custom prompts, terminology and SQL examples.",
          "**Permissions** per workspace and at data level.",
          "**Integration** through web embedding and an MCP server."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Who Should Use It",
        "items": [
          "**Data teams** that want colleagues to self-serve simple questions.",
          "**Organisations** that need the query tool on their own server.",
          "**Builders** who want to add database answers to another app."
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "Limits and What We Could Not Verify",
        "items": [
          "**Generated SQL can be wrong.** Check results that matter.",
          "**No Ollama preset.** Local servers go through the generic OpenAI-compatible entry, and inside a container 127.0.0.1 means the container itself.",
          "**Recent security fixes.** The [v1.10.4 notes](https://github.com/dataease/SQLBot/releases/tag/v1.10.4) list path traversal, injection and weak password storage fixes, so do not run older versions.",
          "**Licence terms.** You may not remove the SQLBot logo or copyright notices."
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
            "App": "[Chat2DB](/power-local-llm/chat2db-review)",
            "Platforms": "Desktop and self-hosted",
            "License": "Modified Apache 2.0 source-available, freemium",
            "Key difference": "Database client with AI features"
          },
          {
            "App": "[Wren AI](/power-local-llm/wren-ai-review)",
            "Platforms": "Self-hosted package",
            "License": "Apache-2.0 open core, freemium",
            "Key difference": "Semantic layer for agents rather than a chat screen"
          },
          {
            "App": "[Dux](/power-local-llm/dux-review)",
            "Platforms": "Mac and Windows",
            "License": "MIT, free",
            "Key difference": "Desktop questions on local data files"
          },
          {
            "App": "[Kangaroo](/power-local-llm/kangaroo-review)",
            "Platforms": "Mac, Windows, Linux",
            "License": "Proprietary, paid",
            "Key difference": "Database client with an AI assistant"
          }
        ],
        "note": "Pick SQLBot if several people need a shared web interface. None of these was tested side by side; check each licence."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is SQLBot open source?",
            "a": "The code is public under a modified GPLv3 with extra conditions on the logo, copyright notices and contributions."
          },
          {
            "q": "Who makes it?",
            "a": "The README names the DataEase open-source team; the licence is held by FIT2CLOUD."
          },
          {
            "q": "Can it read Excel files?",
            "a": "Yes, Excel and CSV are listed as a data source in the code."
          },
          {
            "q": "Does it work offline?",
            "a": "The README offers an offline installation package for intranets; answers then need a model reachable inside that network."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "SQLBot is a broad self-hosted option for asking databases questions in a shared web interface. Harden the install, update to v1.10.4 or later, use a read-only database account and check the SQL. PromptQuorum has not tested it."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[SQLBot README (English)](https://github.com/dataease/SQLBot/blob/main/docs/README.en.md) — features, providers, install command and default login.",
          "[Licence file](https://github.com/dataease/SQLBot/blob/main/LICENSE) — modified GPLv3 conditions.",
          "[Release v1.10.4 notes](https://github.com/dataease/SQLBot/releases/tag/v1.10.4) — security fixes and release date.",
          "[Model provider list in the code](https://github.com/dataease/SQLBot/blob/main/frontend/src/entity/supplier.ts) — generic OpenAI-compatible entry.",
          "[Docker Compose file](https://github.com/dataease/SQLBot/blob/main/docker-compose.yaml) — ports and preset database password."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Chat2DB](/power-local-llm/chat2db-review) — an AI database client.",
          "[Wren AI](/power-local-llm/wren-ai-review) — a semantic layer for data agents.",
          "[Dux](/power-local-llm/dux-review) — local data questions on the desktop.",
          "[Kangaroo](/power-local-llm/kangaroo-review) — a database client with an assistant.",
          "[Local LLM Software Directory](/directory) — the catalogue of local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle","author":authorRef(),
      "headline": "SQLBot Review: Change the Default Install Settings",
      "description": "SQLBot review: self-hosted text-to-SQL chat with charts. The one-line Docker install runs privileged with a default password, so change both.",
      "url": "https://www.promptquorum.com/power-local-llm/sqlbot-review",
      "inLanguage": "en",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Intermediate",
      "proficiencyLevel": "Intermediate",
      "audience": {
        "@type": "Audience",
        "audienceType": "Teams that want to query their databases in plain language on their own server"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "SQLBot"
        },
        {
          "@type": "Thing",
          "name": "Text-to-SQL"
        },
        {
          "@type": "Thing",
          "name": "Business intelligence"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/sqlbot-review"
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
          "name": "SQLBot Review",
          "item": "https://www.promptquorum.com/power-local-llm/sqlbot-review"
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
    "theme": "Overview & Reference",
    "title": "SQLBot Review: Standardeinstellungen unbedingt ändern",
    "seoTitle": "SQLBot Review: Standardeinstellungen jetzt ändern",
    "intro": "SQLBot ist ein selbst gehostetes Werkzeug des DataEase-Teams bei FIT2CLOUD, das Fragen in Alltagssprache in SQL-Abfragen und Diagramme übersetzt. Grundlage sind die [README](https://github.com/dataease/SQLBot/blob/main/docs/README.en.md), Lizenz, Code und Versionshinweise auf GitHub, gelesen am 25. Dezember 2026. PromptQuorum hat es weder installiert noch getestet.",
    "metaDescription": "SQLBot im Test: selbst gehosteter Text-to-SQL-Chat mit Diagrammen. Der Docker-Einzeiler läuft privilegiert mit Standardpasswort – bitte ändern.",
    "twitterDescription": "SQLBot macht aus Fragen SQL und Diagramme auf Ihrem Server. Der Einzeiler läuft privilegiert mit Standardpasswort. Zuerst prüfen.",
    "audience": "Teams, die ihre eigenen Datenbanken befragen wollen, ohne SQL zu schreiben.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "sqlbot test",
    "targetKeywords": [
      "sqlbot test",
      "sqlbot docker",
      "sqlbot standardpasswort",
      "sqlbot lokales llm",
      "text to sql selbst hosten",
      "chatbi open source",
      "sqlbot oder wren ai"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**SQLBot ist eine selbst gehostete Web-App, die Fragen zu Ihren Datenbanken beantwortet, indem ein Sprachmodell Ihrer Wahl SQL und Diagramme erzeugt.** **Der Einzeiler aus der README startet den Container privilegiert mit öffentlich bekanntem Admin-Passwort; ändern Sie beides, bevor echte Daten hineinkommen.**",
    "quickAnswerTop": {
      "de": {
        "question": "Kann SQLBot ein lokales Modell nutzen?",
        "answer": "Ja, über den generischen OpenAI-kompatiblen Anbieter, dem Sie Ihre Serveradresse geben und der im Formular keinen API-Key verlangt. Eine aktive Ollama-Vorlage gibt es in der Anbieterliste nicht.",
        "bullets": [
          "Läuft als Docker-Container mit Weboberfläche auf Port 8000.",
          "Verbindet gängige Datenbanken sowie Excel- und CSV-Dateien.",
          "Neueste Version: v1.10.4; aktualisieren Sie, sie behebt viele Sicherheitsprobleme."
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
        "label": "Vor der Installation",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist SQLBot?",
        "anchor": "what-is"
      },
      {
        "label": "Bezugsquelle",
        "anchor": "get-it"
      },
      {
        "label": "Funktionen laut den Quellen",
        "anchor": "key-features"
      },
      {
        "label": "Für wen sich die App eignet",
        "anchor": "who-should-use"
      },
      {
        "label": "Grenzen und Ungeprüftes",
        "anchor": "limits"
      },
      {
        "label": "Wettbewerber und Alternativen",
        "anchor": "vs-alternatives"
      },
      {
        "label": "Häufig gestellte Fragen",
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
        "id": "tldr",
        "title": "Zusammenfassung",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "SQLBot ist eine Chat-Oberfläche für Datenbanken: Sie fragen in Alltagssprache und erhalten SQL-Ergebnisse und Diagramme."
          },
          {
            "type": "plain-terms",
            "text": "Sie betreiben es auf einem Server, verbinden Datenbank und Sprachmodell und tippen Fragen statt Abfragen."
          }
        ],
        "items": [
          "Letzter gelesener Commit: 25. Dezember 2026; Version v1.10.4 stammt vom 26. November 2026. Ein Veraltungshinweis entfällt.",
          "Datenquellen: unter anderem MySQL, PostgreSQL, SQL Server, Oracle, ClickHouse und Excel/CSV.",
          "Der Datenschutz hängt vom Modell ab: Ein Cloud-Anbieter erhält Ihre Frage und den mitgeschickten Kontext.",
          "Lizenz: FIT2CLOUD Open Source License, eine angepasste GPLv3 mit Auflagen zu Logo und Urheberhinweis."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Diese Rezension beruht auf öffentlichem Repository-Material. Die Projektwebsite wies unsere automatische Anfrage ab und wurde nicht gelesen; die SQL-Genauigkeit wurde nicht getestet."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation",
        "content": "**Stellen Sie den Schnellstart-Container so nicht ins Netz.**",
        "items": [
          "Rechte: Der [README-Befehl](https://github.com/dataease/SQLBot/blob/main/docs/README.en.md) startet den Container mit `--privileged=true`, also mit weitem Zugriff auf den Host.",
          "Anmeldung: Dieselbe Seite nennt den Benutzer admin mit dem Passwort SQLBot@123456. Ändern Sie es sofort.",
          "Datenbankpasswort: Auch die [Compose-Datei](https://github.com/dataease/SQLBot/blob/main/docker-compose.yaml) gibt eines vor und verlangt einen eigenen SECRET_KEY.",
          "Datenbankzugriff: Nutzen Sie ein Konto mit reinen Leserechten, denn ein Modell schreibt die Abfragen."
        ]
      },
      "overview": {
        "id": "what-is",
        "title": "Was ist SQLBot?",
        "content": [
          "**SQLBot erzeugt mit Sprachmodell und Retrieval SQL aus Fragen.** Die README beschreibt getrennte Arbeitsbereiche, feine Datenberechtigungen, ein Begriffsverzeichnis und gespeicherte SQL-Beispiele zur Korrektur.",
          "Es lässt sich in andere Webseiten einbetten oder per MCP aus n8n, Dify oder MaxKB aufrufen."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquelle",
        "content": [
          "**Installation als Docker-Container, 1Panel-App oder Offline-Paket.**"
        ],
        "columns": [
          "Option",
          "Bezug"
        ],
        "rows": [
          {
            "Option": "Voraussetzungen",
            "Bezug": "Linux-Server mit Docker laut README"
          },
          {
            "Option": "Installation",
            "Bezug": "Ein `docker run`-Befehl, Docker Compose oder der 1Panel-App-Store"
          },
          {
            "Option": "Preis",
            "Bezug": "Quellcode unter seiner Lizenz kostenlos nutzbar; kommerzielle Lizenz auf Anfrage bei FIT2CLOUD"
          },
          {
            "Option": "Website",
            "Bezug": "[sqlbot.org](https://sqlbot.org/) (nicht gelesen: automatische Anfrage abgewiesen)"
          },
          {
            "Option": "Datenschutzerklärung",
            "Bezug": "Nicht geprüft"
          },
          {
            "Option": "Quellcode",
            "Bezug": "[GitHub](https://github.com/dataease/SQLBot)"
          }
        ],
        "note": "Der README-Befehl veröffentlicht die Ports 8000 (Web) und 8001."
      },
      "features": {
        "id": "key-features",
        "title": "Funktionen laut den Quellen",
        "content": [
          "**Aus dem Repository entnommen; nichts davon wurde getestet.**"
        ],
        "items": [
          "**Fragen in Alltagssprache** werden zu SQL, Tabellen und Diagrammen.",
          "**Datenquellen** wie relationale Datenbanken, Analyse-Engines, Elasticsearch und Excel/CSV.",
          "**Genauigkeitshilfen** wie eigene Prompts, Begriffe und SQL-Beispiele.",
          "**Berechtigungen** je Arbeitsbereich und auf Datenebene.",
          "**Integration** per Web-Einbettung und MCP-Server."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Für wen sich die App eignet",
        "items": [
          "**Datenteams**, die Kollegen einfache Fragen selbst beantworten lassen wollen.",
          "**Organisationen**, die das Werkzeug auf eigenem Server brauchen.",
          "**Entwickler**, die Datenbankantworten in eine andere App holen wollen."
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "Grenzen und Ungeprüftes",
        "items": [
          "**Erzeugtes SQL kann falsch sein.** Prüfen Sie wichtige Ergebnisse.",
          "**Keine Ollama-Vorlage.** Lokale Server laufen über den generischen OpenAI-kompatiblen Eintrag; im Container meint 127.0.0.1 den Container selbst.",
          "**Jüngste Sicherheitsfixes.** Die [Hinweise zu v1.10.4](https://github.com/dataease/SQLBot/releases/tag/v1.10.4) nennen Path Traversal, Injection und schwache Passwortspeicherung; keine älteren Versionen nutzen.",
          "**Lizenzauflage.** Logo und Urheberhinweise dürfen nicht entfernt werden."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Wettbewerber und Alternativen",
        "columns": [
          "App",
          "Plattformen",
          "Lizenz",
          "Wichtigster Unterschied"
        ],
        "rows": [
          {
            "App": "[Chat2DB](/de/power-local-llm/chat2db-review)",
            "Plattformen": "Desktop und selbst gehostet",
            "Lizenz": "Angepasste Apache 2.0, quelloffen einsehbar, Freemium",
            "Wichtigster Unterschied": "Datenbank-Client mit KI-Funktionen"
          },
          {
            "App": "[Wren AI](/de/power-local-llm/wren-ai-review)",
            "Plattformen": "Selbst gehostetes Paket",
            "Lizenz": "Apache-2.0 Open Core, Freemium",
            "Wichtigster Unterschied": "Semantische Schicht für Agenten statt Chatfenster"
          },
          {
            "App": "[Dux](/de/power-local-llm/dux-review)",
            "Plattformen": "Mac und Windows",
            "Lizenz": "MIT, kostenlos",
            "Wichtigster Unterschied": "Desktop-Fragen an lokale Datendateien"
          },
          {
            "App": "[Kangaroo](/de/power-local-llm/kangaroo-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Lizenz": "Proprietär, kostenpflichtig",
            "Wichtigster Unterschied": "Datenbank-Client mit KI-Assistent"
          }
        ],
        "note": "SQLBot passt, wenn mehrere Personen eine gemeinsame Weboberfläche brauchen. Keines wurde im direkten Vergleich getestet; prüfen Sie die Lizenzen."
      },
      "faq": {
        "id": "faq",
        "title": "Häufig gestellte Fragen",
        "faqs": [
          {
            "q": "Ist SQLBot Open Source?",
            "a": "Der Code ist öffentlich unter einer angepassten GPLv3 mit Zusatzauflagen zu Logo, Urheberhinweisen und Beiträgen."
          },
          {
            "q": "Wer entwickelt es?",
            "a": "Die README nennt das DataEase-Open-Source-Team; die Lizenz liegt bei FIT2CLOUD."
          },
          {
            "q": "Liest es Excel-Dateien?",
            "a": "Ja, Excel und CSV sind im Code als Datenquelle geführt."
          },
          {
            "q": "Funktioniert es offline?",
            "a": "Die README bietet ein Offline-Paket für Intranets; das Modell muss dann in diesem Netz erreichbar sein."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "SQLBot ist eine breit angelegte selbst gehostete Lösung, um Datenbanken über eine gemeinsame Weboberfläche zu befragen. Härten Sie die Installation, nutzen Sie mindestens v1.10.4 und ein Lesekonto und prüfen Sie das SQL. PromptQuorum hat es nicht getestet."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[SQLBot README (English)](https://github.com/dataease/SQLBot/blob/main/docs/README.en.md) — Funktionen, Anbieter, Installationsbefehl und Standard-Login.",
          "[Licence file](https://github.com/dataease/SQLBot/blob/main/LICENSE) — Auflagen der angepassten GPLv3.",
          "[Release v1.10.4 notes](https://github.com/dataease/SQLBot/releases/tag/v1.10.4) — Sicherheitsfixes und Versionsdatum.",
          "[Model provider list in the code](https://github.com/dataease/SQLBot/blob/main/frontend/src/entity/supplier.ts) — generischer OpenAI-kompatibler Eintrag.",
          "[Docker Compose file](https://github.com/dataease/SQLBot/blob/main/docker-compose.yaml) — Ports und voreingestelltes Datenbankpasswort."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterführende Artikel",
        "items": [
          "[Chat2DB](/de/power-local-llm/chat2db-review) — ein KI-Datenbank-Client.",
          "[Wren AI](/de/power-local-llm/wren-ai-review) — eine semantische Schicht für Datenagenten.",
          "[Dux](/de/power-local-llm/dux-review) — Fragen an lokale Daten am Desktop.",
          "[Kangaroo](/de/power-local-llm/kangaroo-review) — ein Datenbank-Client mit Assistent.",
          "[Verzeichnis lokaler LLM-Software](/de/directory) — der Katalog für lokale KI-Werkzeuge."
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
    "theme": "Overview & Reference",
    "title": "Test de SQLBot : changez les réglages d’installation",
    "seoTitle": "Test de SQLBot : changez les réglages par défaut",
    "intro": "SQLBot est un outil auto-hébergé de l’équipe DataEase de FIT2CLOUD qui transforme des questions en langage courant en requêtes SQL et en graphiques. Cet article s’appuie sur le [README](https://github.com/dataease/SQLBot/blob/main/docs/README.en.md), la licence, le code et les notes de version sur GitHub, lus le 25 décembre 2026. PromptQuorum ne l’a ni installé ni testé.",
    "metaDescription": "Test de SQLBot : chat texte-vers-SQL auto-hébergé avec graphiques. La commande Docker tourne en mode privilégié avec un mot de passe par défaut.",
    "twitterDescription": "SQLBot transforme vos questions en SQL et graphiques sur votre serveur. La commande rapide est privilégiée avec un mot de passe par défaut.",
    "audience": "Équipes souhaitant interroger leurs bases de données sans écrire de SQL.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "sqlbot avis",
    "targetKeywords": [
      "sqlbot avis",
      "sqlbot docker",
      "sqlbot mot de passe par défaut",
      "sqlbot llm local",
      "text to sql auto-hébergé",
      "chatbi open source",
      "sqlbot ou wren ai"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**SQLBot est une application web auto-hébergée qui répond aux questions sur vos bases en générant du SQL et des graphiques avec le modèle de votre choix.** **La commande du README lance le conteneur en mode privilégié avec un mot de passe admin public : corrigez les deux avant d’y mettre de vraies données.**",
    "quickAnswerTop": {
      "fr": {
        "question": "SQLBot peut-il utiliser un modèle local ?",
        "answer": "Oui, via le fournisseur générique compatible OpenAI, auquel vous donnez l’adresse de votre serveur et qui n’exige pas de clé API dans le formulaire. La liste ne propose aucun préréglage Ollama actif.",
        "bullets": [
          "Tourne dans un conteneur Docker avec une interface web sur le port 8000.",
          "Se connecte aux bases courantes et aux fichiers Excel ou CSV.",
          "Dernière version : v1.10.4 ; mettez à jour, elle corrige de nombreuses failles."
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
        "label": "Avant d'installer",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu'est-ce que SQLBot ?",
        "anchor": "what-is"
      },
      {
        "label": "Où l’obtenir",
        "anchor": "get-it"
      },
      {
        "label": "Fonctions décrites par les sources",
        "anchor": "key-features"
      },
      {
        "label": "À qui l’application convient",
        "anchor": "who-should-use"
      },
      {
        "label": "Limites et points non vérifiés",
        "anchor": "limits"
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
            "text": "SQLBot est une interface de discussion pour vos bases : vous posez une question et obtenez résultats SQL et graphiques."
          },
          {
            "type": "plain-terms",
            "text": "Vous l’installez sur un serveur, reliez une base et un modèle, puis posez des questions au lieu d’écrire des requêtes."
          }
        ],
        "items": [
          "Dernier commit lu : 25 décembre 2026 ; la version v1.10.4 date du 26 novembre 2026. Aucun avertissement d’abandon.",
          "Sources de données : MySQL, PostgreSQL, SQL Server, Oracle, ClickHouse, Excel/CSV, entre autres.",
          "La confidentialité dépend du modèle : un fournisseur cloud reçoit votre question et le contexte envoyé avec.",
          "Licence : FIT2CLOUD Open Source License, une GPLv3 modifiée avec conditions sur le logo et les mentions de droits."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Cet article repose sur le dépôt public. Le site du projet a refusé notre requête automatisée et n’a pas été lu ; la justesse du SQL n’a pas été testée."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d'installer",
        "content": "**N’exposez pas le conteneur de démarrage rapide tel quel sur un réseau.**",
        "items": [
          "Privilèges : la [commande du README](https://github.com/dataease/SQLBot/blob/main/docs/README.en.md) démarre le conteneur avec `--privileged=true`, donc avec un large accès à l’hôte.",
          "Connexion : la même page publie l’utilisateur admin et le mot de passe SQLBot@123456. Changez-le dès la première connexion.",
          "Base interne : le [fichier Compose](https://github.com/dataease/SQLBot/blob/main/docker-compose.yaml) en prédéfinit aussi le mot de passe et vous impose votre propre SECRET_KEY.",
          "Accès aux données : utilisez un compte en lecture seule, car c’est un modèle qui écrit les requêtes."
        ]
      },
      "overview": {
        "id": "what-is",
        "title": "Qu'est-ce que SQLBot ?",
        "content": [
          "**SQLBot combine modèle de langage et recherche pour produire du SQL.** Le README décrit des espaces de travail isolés, des droits fins sur les données, un lexique métier et des exemples SQL pour corriger les réponses.",
          "Il peut être intégré dans d’autres pages ou appelé via MCP depuis n8n, Dify ou MaxKB."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Où l’obtenir",
        "content": [
          "**Installation par conteneur Docker, application 1Panel ou paquet hors ligne.**"
        ],
        "columns": [
          "Option",
          "Comment l’obtenir"
        ],
        "rows": [
          {
            "Option": "Prérequis",
            "Comment l’obtenir": "Un serveur Linux avec Docker, selon le README"
          },
          {
            "Option": "Installation",
            "Comment l’obtenir": "Une commande `docker run`, Docker Compose ou la boutique 1Panel"
          },
          {
            "Option": "Prix",
            "Comment l’obtenir": "Code utilisable gratuitement selon sa licence ; licence commerciale sur demande à FIT2CLOUD"
          },
          {
            "Option": "Site web",
            "Comment l’obtenir": "[sqlbot.org](https://sqlbot.org/) (non lu : requête automatisée refusée)"
          },
          {
            "Option": "Politique de confidentialité",
            "Comment l’obtenir": "Non vérifiée"
          },
          {
            "Option": "Code source",
            "Comment l’obtenir": "[GitHub](https://github.com/dataease/SQLBot)"
          }
        ],
        "note": "La commande du README publie les ports 8000 (web) et 8001."
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions décrites par les sources",
        "content": [
          "**Tiré du dépôt ; rien n’a été testé.**"
        ],
        "items": [
          "**Questions en langage courant** converties en SQL, tableaux et graphiques.",
          "**Sources de données** : bases relationnelles, moteurs analytiques, Elasticsearch, Excel/CSV.",
          "**Aides à la précision** : prompts personnalisés, lexique et exemples SQL.",
          "**Droits** par espace de travail et au niveau des données.",
          "**Intégration** web et serveur MCP."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "À qui l’application convient",
        "items": [
          "**Équipes data** voulant rendre leurs collègues autonomes sur les questions simples.",
          "**Organisations** qui exigent l’outil sur leur serveur.",
          "**Développeurs** ajoutant des réponses issues des bases à une autre application."
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "Limites et points non vérifiés",
        "items": [
          "**Le SQL généré peut être faux.** Vérifiez les résultats importants.",
          "**Pas de préréglage Ollama.** Les serveurs locaux passent par l’entrée générique compatible OpenAI ; dans un conteneur, 127.0.0.1 désigne le conteneur.",
          "**Correctifs de sécurité récents.** Les [notes v1.10.4](https://github.com/dataease/SQLBot/releases/tag/v1.10.4) citent traversée de chemin, injection et stockage faible des mots de passe : évitez les versions antérieures.",
          "**Condition de licence.** Le logo et les mentions de droits ne peuvent pas être retirés."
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
          "Différence principale"
        ],
        "rows": [
          {
            "Application": "[Chat2DB](/fr/power-local-llm/chat2db-review)",
            "Plateformes": "Bureau et auto-hébergé",
            "Licence": "Apache 2.0 modifiée, code consultable, freemium",
            "Différence principale": "Client de bases de données avec IA"
          },
          {
            "Application": "[Wren AI](/fr/power-local-llm/wren-ai-review)",
            "Plateformes": "Paquet auto-hébergé",
            "Licence": "Apache-2.0 open core, freemium",
            "Différence principale": "Couche sémantique pour agents, sans écran de chat"
          },
          {
            "Application": "[Dux](/fr/power-local-llm/dux-review)",
            "Plateformes": "Mac et Windows",
            "Licence": "MIT, gratuit",
            "Différence principale": "Questions sur des fichiers locaux au bureau"
          },
          {
            "Application": "[Kangaroo](/fr/power-local-llm/kangaroo-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Licence": "Propriétaire, payant",
            "Différence principale": "Client de bases avec assistant IA"
          }
        ],
        "note": "Choisissez SQLBot si plusieurs personnes ont besoin d’une interface web commune. Aucun n’a été comparé par des essais ; vérifiez les licences."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "SQLBot est-il open source ?",
            "a": "Le code est public sous une GPLv3 modifiée, avec des conditions sur le logo, les mentions et les contributions."
          },
          {
            "q": "Qui le développe ?",
            "a": "Le README cite l’équipe open source DataEase ; la licence est détenue par FIT2CLOUD."
          },
          {
            "q": "Lit-il les fichiers Excel ?",
            "a": "Oui, Excel et CSV figurent parmi les sources dans le code."
          },
          {
            "q": "Fonctionne-t-il hors ligne ?",
            "a": "Le README propose un paquet hors ligne pour intranet ; le modèle doit alors être joignable dans ce réseau."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "SQLBot est une solution auto-hébergée large pour interroger des bases via une interface web partagée. Durcissez l’installation, utilisez au moins la v1.10.4 et un compte en lecture seule, et relisez le SQL. PromptQuorum ne l’a pas testé."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[SQLBot README (English)](https://github.com/dataease/SQLBot/blob/main/docs/README.en.md) — fonctions, fournisseurs, commande et identifiant par défaut.",
          "[Licence file](https://github.com/dataease/SQLBot/blob/main/LICENSE) — conditions de la GPLv3 modifiée.",
          "[Release v1.10.4 notes](https://github.com/dataease/SQLBot/releases/tag/v1.10.4) — correctifs de sécurité et date de version.",
          "[Model provider list in the code](https://github.com/dataease/SQLBot/blob/main/frontend/src/entity/supplier.ts) — entrée générique compatible OpenAI.",
          "[Docker Compose file](https://github.com/dataease/SQLBot/blob/main/docker-compose.yaml) — ports et mot de passe de base prédéfini."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Chat2DB](/fr/power-local-llm/chat2db-review) — un client de bases de données avec IA.",
          "[Wren AI](/fr/power-local-llm/wren-ai-review) — une couche sémantique pour agents de données.",
          "[Dux](/fr/power-local-llm/dux-review) — des questions sur des données locales.",
          "[Kangaroo](/fr/power-local-llm/kangaroo-review) — un client de bases avec assistant.",
          "[Annuaire des logiciels LLM locaux](/fr/directory) — le catalogue des outils d’IA locale."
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
    "theme": "Overview & Reference",
    "title": "Análisis de SQLBot: cambia la instalación por defecto",
    "seoTitle": "Análisis de SQLBot: cambia los ajustes por defecto",
    "intro": "SQLBot es una herramienta autoalojada del equipo DataEase de FIT2CLOUD que convierte preguntas en lenguaje normal en consultas SQL y gráficos. Este análisis se basa en el [README](https://github.com/dataease/SQLBot/blob/main/docs/README.en.md), la licencia, el código y las notas de versión en GitHub, leídos el 25 de diciembre de 2026. PromptQuorum no la ha instalado ni probado.",
    "metaDescription": "Análisis de SQLBot: chat de texto a SQL autoalojado con gráficos. El comando Docker se ejecuta con privilegios y una contraseña por defecto.",
    "twitterDescription": "SQLBot convierte preguntas en SQL y gráficos en tu servidor. El comando rápido usa modo privilegiado y contraseña por defecto. Revísalo.",
    "audience": "Equipos que quieren consultar sus bases de datos sin escribir SQL.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "sqlbot análisis",
    "targetKeywords": [
      "sqlbot análisis",
      "sqlbot docker",
      "sqlbot contraseña por defecto",
      "sqlbot llm local",
      "texto a sql autoalojado",
      "chatbi código abierto",
      "sqlbot o wren ai"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**SQLBot es una aplicación web autoalojada que responde preguntas sobre tus bases generando SQL y gráficos con el modelo que elijas.** **El comando del README arranca el contenedor en modo privilegiado con una contraseña de administrador publicada: corrige ambas cosas antes de usar datos reales.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿SQLBot puede usar un modelo local?",
        "answer": "Sí, mediante el proveedor genérico compatible con OpenAI, al que indicas la dirección de tu servidor y que no exige clave API en el formulario. La lista no tiene un ajuste predefinido de Ollama activo.",
        "bullets": [
          "Funciona como contenedor Docker con interfaz web en el puerto 8000.",
          "Se conecta a bases habituales y a archivos Excel o CSV.",
          "Última versión: v1.10.4; actualiza, porque corrige muchos fallos de seguridad."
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
        "label": "Antes de instalar",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es SQLBot?",
        "anchor": "what-is"
      },
      {
        "label": "Cómo conseguirlo",
        "anchor": "get-it"
      },
      {
        "label": "Funciones que describen las fuentes",
        "anchor": "key-features"
      },
      {
        "label": "Para quién es",
        "anchor": "who-should-use"
      },
      {
        "label": "Límites y lo que no pudimos verificar",
        "anchor": "limits"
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
            "text": "SQLBot es un chat para tus bases de datos: preguntas en lenguaje normal y recibes resultados SQL y gráficos."
          },
          {
            "type": "plain-terms",
            "text": "Lo instalas en un servidor, conectas una base y un modelo, y escribes preguntas en lugar de consultas."
          }
        ],
        "items": [
          "Último commit leído: 25 de diciembre de 2026; la versión v1.10.4 es del 26 de noviembre de 2026. No hay aviso de abandono.",
          "Fuentes de datos: MySQL, PostgreSQL, SQL Server, Oracle, ClickHouse y Excel/CSV, entre otras.",
          "La privacidad depende del modelo: un proveedor en la nube recibe tu pregunta y el contexto que la acompaña.",
          "Licencia: FIT2CLOUD Open Source License, una GPLv3 modificada con condiciones sobre el logotipo y el copyright."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Este análisis se apoya en el repositorio público. La web del proyecto rechazó nuestra petición automatizada y no se leyó; no se probó la exactitud del SQL."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar",
        "content": "**No expongas a la red el contenedor del arranque rápido tal cual.**",
        "items": [
          "Privilegios: el [comando del README](https://github.com/dataease/SQLBot/blob/main/docs/README.en.md) inicia el contenedor con `--privileged=true`, con amplio acceso al equipo anfitrión.",
          "Acceso: la misma página publica el usuario admin y la contraseña SQLBot@123456. Cámbiala al primer inicio.",
          "Base interna: el [archivo Compose](https://github.com/dataease/SQLBot/blob/main/docker-compose.yaml) también trae una contraseña y exige que definas tu SECRET_KEY.",
          "Acceso a datos: usa una cuenta de solo lectura, porque las consultas las escribe un modelo."
        ]
      },
      "overview": {
        "id": "what-is",
        "title": "¿Qué es SQLBot?",
        "content": [
          "**SQLBot combina un modelo de lenguaje con recuperación para generar SQL.** El README describe espacios de trabajo aislados, permisos finos sobre datos, un glosario y ejemplos SQL para corregir respuestas.",
          "Puede incrustarse en otras páginas o invocarse por MCP desde n8n, Dify o MaxKB."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "content": [
          "**Se instala como contenedor Docker, app de 1Panel o paquete sin conexión.**"
        ],
        "columns": [
          "Opción",
          "Cómo conseguirlo"
        ],
        "rows": [
          {
            "Opción": "Requisitos",
            "Cómo conseguirlo": "Un servidor Linux con Docker, según el README"
          },
          {
            "Opción": "Instalación",
            "Cómo conseguirlo": "Un comando `docker run`, Docker Compose o la tienda de 1Panel"
          },
          {
            "Opción": "Precio",
            "Cómo conseguirlo": "Código de uso gratuito según su licencia; licencia comercial consultando a FIT2CLOUD"
          },
          {
            "Opción": "Sitio web",
            "Cómo conseguirlo": "[sqlbot.org](https://sqlbot.org/) (no leído: rechazó la petición automatizada)"
          },
          {
            "Opción": "Política de privacidad",
            "Cómo conseguirlo": "No comprobada"
          },
          {
            "Opción": "Código fuente",
            "Cómo conseguirlo": "[GitHub](https://github.com/dataease/SQLBot)"
          }
        ],
        "note": "El comando del README publica los puertos 8000 (web) y 8001."
      },
      "features": {
        "id": "key-features",
        "title": "Funciones que describen las fuentes",
        "content": [
          "**Tomado del repositorio; nada se ha probado.**"
        ],
        "items": [
          "**Preguntas en lenguaje normal** convertidas en SQL, tablas y gráficos.",
          "**Fuentes de datos**: bases relacionales, motores analíticos, Elasticsearch y Excel/CSV.",
          "**Ayudas de precisión** como prompts propios, glosario y ejemplos SQL.",
          "**Permisos** por espacio de trabajo y a nivel de datos.",
          "**Integración** web y servidor MCP."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quién es",
        "items": [
          "**Equipos de datos** que quieren que otros resuelvan preguntas sencillas solos.",
          "**Organizaciones** que necesitan la herramienta en su servidor.",
          "**Desarrolladores** que quieren añadir respuestas de bases de datos a otra app."
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "Límites y lo que no pudimos verificar",
        "items": [
          "**El SQL generado puede ser erróneo.** Comprueba los resultados importantes.",
          "**Sin ajuste de Ollama.** Los servidores locales usan la entrada genérica compatible con OpenAI; dentro de un contenedor, 127.0.0.1 es el propio contenedor.",
          "**Correcciones de seguridad recientes.** Las [notas de v1.10.4](https://github.com/dataease/SQLBot/releases/tag/v1.10.4) citan recorrido de rutas, inyección y almacenamiento débil de contraseñas: no uses versiones anteriores.",
          "**Condición de licencia.** No se puede quitar el logotipo ni el copyright."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competidores y alternativas",
        "columns": [
          "Aplicación",
          "Plataformas",
          "Licencia",
          "Diferencia principal"
        ],
        "rows": [
          {
            "Aplicación": "[Chat2DB](/es/power-local-llm/chat2db-review)",
            "Plataformas": "Escritorio y autoalojado",
            "Licencia": "Apache 2.0 modificada, código visible, freemium",
            "Diferencia principal": "Cliente de bases de datos con IA"
          },
          {
            "Aplicación": "[Wren AI](/es/power-local-llm/wren-ai-review)",
            "Plataformas": "Paquete autoalojado",
            "Licencia": "Apache-2.0 open core, freemium",
            "Diferencia principal": "Capa semántica para agentes, sin pantalla de chat"
          },
          {
            "Aplicación": "[Dux](/es/power-local-llm/dux-review)",
            "Plataformas": "Mac y Windows",
            "Licencia": "MIT, gratis",
            "Diferencia principal": "Preguntas sobre archivos locales en el escritorio"
          },
          {
            "Aplicación": "[Kangaroo](/es/power-local-llm/kangaroo-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Licencia": "Propietaria, de pago",
            "Diferencia principal": "Cliente de bases con asistente de IA"
          }
        ],
        "note": "Elige SQLBot si varias personas necesitan una interfaz web común. No se han probado entre sí; revisa las licencias."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿SQLBot es de código abierto?",
            "a": "El código es público bajo una GPLv3 modificada con condiciones sobre logotipo, copyright y contribuciones."
          },
          {
            "q": "¿Quién lo desarrolla?",
            "a": "El README cita al equipo de código abierto DataEase; la licencia es de FIT2CLOUD."
          },
          {
            "q": "¿Lee archivos Excel?",
            "a": "Sí, Excel y CSV figuran como fuente de datos en el código."
          },
          {
            "q": "¿Funciona sin conexión?",
            "a": "El README ofrece un paquete sin conexión para intranet; el modelo debe ser accesible dentro de esa red."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "SQLBot es una opción autoalojada amplia para preguntar a bases de datos desde una web compartida. Endurece la instalación, usa al menos la v1.10.4 y una cuenta de solo lectura, y revisa el SQL. PromptQuorum no lo ha probado."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[SQLBot README (English)](https://github.com/dataease/SQLBot/blob/main/docs/README.en.md) — funciones, proveedores, comando y acceso por defecto.",
          "[Licence file](https://github.com/dataease/SQLBot/blob/main/LICENSE) — condiciones de la GPLv3 modificada.",
          "[Release v1.10.4 notes](https://github.com/dataease/SQLBot/releases/tag/v1.10.4) — correcciones de seguridad y fecha de versión.",
          "[Model provider list in the code](https://github.com/dataease/SQLBot/blob/main/frontend/src/entity/supplier.ts) — entrada genérica compatible con OpenAI.",
          "[Docker Compose file](https://github.com/dataease/SQLBot/blob/main/docker-compose.yaml) — puertos y contraseña de base predefinida."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Chat2DB](/es/power-local-llm/chat2db-review) — un cliente de bases de datos con IA.",
          "[Wren AI](/es/power-local-llm/wren-ai-review) — una capa semántica para agentes de datos.",
          "[Dux](/es/power-local-llm/dux-review) — preguntas sobre datos locales.",
          "[Kangaroo](/es/power-local-llm/kangaroo-review) — un cliente de bases con asistente.",
          "[Directorio de software LLM local](/es/directory) — el catálogo de herramientas de IA local."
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
    "theme": "Overview & Reference",
    "title": "Análise do SQLBot: mude a instalação padrão antes",
    "seoTitle": "Análise do SQLBot: mude antes as configurações padrão",
    "intro": "O SQLBot é uma ferramenta auto-hospedada da equipe DataEase da FIT2CLOUD que transforma perguntas em linguagem comum em consultas SQL e gráficos. Esta análise usa o [README](https://github.com/dataease/SQLBot/blob/main/docs/README.en.md), a licença, o código e as notas de versão no GitHub, lidos em 25 de dezembro de 2026. A PromptQuorum não o instalou nem testou.",
    "metaDescription": "Análise do SQLBot: chat de texto para SQL auto-hospedado com gráficos. O comando Docker do README roda em modo privilegiado e com senha padrão.",
    "twitterDescription": "O SQLBot transforma perguntas em SQL e gráficos no seu servidor. O comando rápido usa modo privilegiado e senha padrão. Confira antes.",
    "audience": "Equipes que querem consultar os próprios bancos de dados sem escrever SQL.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "sqlbot análise",
    "targetKeywords": [
      "sqlbot análise",
      "sqlbot docker",
      "sqlbot senha padrão",
      "sqlbot llm local",
      "texto para sql auto-hospedado",
      "chatbi código aberto",
      "sqlbot ou wren ai"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O SQLBot é um aplicativo web auto-hospedado que responde perguntas sobre seus bancos gerando SQL e gráficos com o modelo que você escolher.** **O comando do README inicia o contêiner em modo privilegiado com uma senha de administrador publicada: corrija as duas coisas antes de usar dados reais.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O SQLBot usa modelo local?",
        "answer": "Sim, pelo provedor genérico compatível com OpenAI, no qual você informa o endereço do seu servidor e que não exige chave de API no formulário. A lista não tem uma predefinição ativa do Ollama.",
        "bullets": [
          "Roda em um contêiner Docker com interface web na porta 8000.",
          "Conecta-se a bancos comuns e a arquivos Excel ou CSV.",
          "Última versão: v1.10.4; atualize, pois ela corrige muitas falhas de segurança."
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
        "label": "Antes de instalar",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o SQLBot?",
        "anchor": "what-is"
      },
      {
        "label": "Como obter",
        "anchor": "get-it"
      },
      {
        "label": "Recursos descritos nas fontes",
        "anchor": "key-features"
      },
      {
        "label": "Para quem é",
        "anchor": "who-should-use"
      },
      {
        "label": "Limites e o que não verificamos",
        "anchor": "limits"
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
        "label": "Leitura relacionada",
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
            "text": "O SQLBot é um chat para seus bancos de dados: você pergunta em linguagem comum e recebe resultados SQL e gráficos."
          },
          {
            "type": "plain-terms",
            "text": "Você instala em um servidor, conecta um banco e um modelo e digita perguntas em vez de escrever consultas."
          }
        ],
        "items": [
          "Último commit lido: 25 de dezembro de 2026; a versão v1.10.4 é de 26 de novembro de 2026. Não há aviso de abandono.",
          "Fontes de dados: MySQL, PostgreSQL, SQL Server, Oracle, ClickHouse e Excel/CSV, entre outras.",
          "A privacidade depende do modelo: um provedor na nuvem recebe sua pergunta e o contexto enviado junto.",
          "Licença: FIT2CLOUD Open Source License, uma GPLv3 modificada com condições sobre logotipo e direitos autorais."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Esta análise se baseia no repositório público. O site do projeto recusou nossa requisição automatizada e não foi lido; a precisão do SQL não foi testada."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar",
        "content": "**Não exponha à rede o contêiner do início rápido do jeito que está.**",
        "items": [
          "Privilégios: o [comando do README](https://github.com/dataease/SQLBot/blob/main/docs/README.en.md) inicia o contêiner com `--privileged=true`, com amplo acesso ao host.",
          "Login: a mesma página publica o usuário admin com a senha SQLBot@123456. Troque no primeiro acesso.",
          "Banco interno: o [arquivo Compose](https://github.com/dataease/SQLBot/blob/main/docker-compose.yaml) também define uma senha e exige que você crie sua SECRET_KEY.",
          "Acesso aos dados: use uma conta somente leitura, pois quem escreve as consultas é um modelo."
        ]
      },
      "overview": {
        "id": "what-is",
        "title": "O que é o SQLBot?",
        "content": [
          "**O SQLBot combina modelo de linguagem e recuperação para gerar SQL.** O README descreve espaços de trabalho isolados, permissões detalhadas de dados, um glossário e exemplos de SQL para corrigir respostas.",
          "Ele pode ser incorporado a outras páginas ou chamado por MCP a partir de n8n, Dify ou MaxKB."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": [
          "**A instalação é via contêiner Docker, app do 1Panel ou pacote offline.**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "Requisitos",
            "Como obter": "Um servidor Linux com Docker, segundo o README"
          },
          {
            "Opção": "Instalação",
            "Como obter": "Um comando `docker run`, Docker Compose ou a loja do 1Panel"
          },
          {
            "Opção": "Preço",
            "Como obter": "Código de uso gratuito conforme a licença; licença comercial mediante contato com a FIT2CLOUD"
          },
          {
            "Opção": "Site",
            "Como obter": "[sqlbot.org](https://sqlbot.org/) (não lido: recusou a requisição automatizada)"
          },
          {
            "Opção": "Política de privacidade",
            "Como obter": "Não verificada"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[GitHub](https://github.com/dataease/SQLBot)"
          }
        ],
        "note": "O comando do README publica as portas 8000 (web) e 8001."
      },
      "features": {
        "id": "key-features",
        "title": "Recursos descritos nas fontes",
        "content": [
          "**Retirado do repositório; nada foi testado.**"
        ],
        "items": [
          "**Perguntas em linguagem comum** viram SQL, tabelas e gráficos.",
          "**Fontes de dados**: bancos relacionais, motores analíticos, Elasticsearch e Excel/CSV.",
          "**Ajudas de precisão** como prompts próprios, glossário e exemplos de SQL.",
          "**Permissões** por espaço de trabalho e no nível dos dados.",
          "**Integração** web e servidor MCP."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quem é",
        "items": [
          "**Equipes de dados** que querem dar autonomia em perguntas simples.",
          "**Organizações** que precisam da ferramenta no próprio servidor.",
          "**Desenvolvedores** que querem levar respostas do banco para outro app."
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "Limites e o que não verificamos",
        "items": [
          "**O SQL gerado pode estar errado.** Confira resultados importantes.",
          "**Sem predefinição do Ollama.** Servidores locais usam a entrada genérica compatível com OpenAI; dentro de um contêiner, 127.0.0.1 é o próprio contêiner.",
          "**Correções de segurança recentes.** As [notas da v1.10.4](https://github.com/dataease/SQLBot/releases/tag/v1.10.4) citam travessia de caminho, injeção e armazenamento fraco de senhas: não use versões anteriores.",
          "**Condição da licença.** Não é permitido remover o logotipo nem os avisos de direitos autorais."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concorrentes e alternativas",
        "columns": [
          "Aplicativo",
          "Plataformas",
          "Licença",
          "Principal diferença"
        ],
        "rows": [
          {
            "Aplicativo": "[Chat2DB](/pt/power-local-llm/chat2db-review)",
            "Plataformas": "Desktop e auto-hospedado",
            "Licença": "Apache 2.0 modificada, código visível, freemium",
            "Principal diferença": "Cliente de banco de dados com IA"
          },
          {
            "Aplicativo": "[Wren AI](/pt/power-local-llm/wren-ai-review)",
            "Plataformas": "Pacote auto-hospedado",
            "Licença": "Apache-2.0 open core, freemium",
            "Principal diferença": "Camada semântica para agentes, sem tela de chat"
          },
          {
            "Aplicativo": "[Dux](/pt/power-local-llm/dux-review)",
            "Plataformas": "Mac e Windows",
            "Licença": "MIT, grátis",
            "Principal diferença": "Perguntas sobre arquivos locais no desktop"
          },
          {
            "Aplicativo": "[Kangaroo](/pt/power-local-llm/kangaroo-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Licença": "Proprietário, pago",
            "Principal diferença": "Cliente de banco com assistente de IA"
          }
        ],
        "note": "Escolha o SQLBot se várias pessoas precisam de uma interface web comum. Eles não foram testados lado a lado; confira as licenças."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O SQLBot é de código aberto?",
            "a": "O código é público sob uma GPLv3 modificada, com condições sobre logotipo, avisos de direitos e contribuições."
          },
          {
            "q": "Quem desenvolve?",
            "a": "O README cita a equipe de código aberto DataEase; a licença pertence à FIT2CLOUD."
          },
          {
            "q": "Lê arquivos Excel?",
            "a": "Sim, Excel e CSV aparecem como fonte de dados no código."
          },
          {
            "q": "Funciona offline?",
            "a": "O README oferece um pacote offline para intranet; o modelo precisa estar acessível nessa rede."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O SQLBot é uma opção auto-hospedada ampla para consultar bancos de dados por uma web compartilhada. Reforce a instalação, use ao menos a v1.10.4 e uma conta somente leitura e revise o SQL. A PromptQuorum não o testou."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[SQLBot README (English)](https://github.com/dataease/SQLBot/blob/main/docs/README.en.md) — recursos, provedores, comando e login padrão.",
          "[Licence file](https://github.com/dataease/SQLBot/blob/main/LICENSE) — condições da GPLv3 modificada.",
          "[Release v1.10.4 notes](https://github.com/dataease/SQLBot/releases/tag/v1.10.4) — correções de segurança e data da versão.",
          "[Model provider list in the code](https://github.com/dataease/SQLBot/blob/main/frontend/src/entity/supplier.ts) — entrada genérica compatível com OpenAI.",
          "[Docker Compose file](https://github.com/dataease/SQLBot/blob/main/docker-compose.yaml) — portas e senha predefinida do banco."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[Chat2DB](/pt/power-local-llm/chat2db-review) — um cliente de banco de dados com IA.",
          "[Wren AI](/pt/power-local-llm/wren-ai-review) — uma camada semântica para agentes de dados.",
          "[Dux](/pt/power-local-llm/dux-review) — perguntas sobre dados locais.",
          "[Kangaroo](/pt/power-local-llm/kangaroo-review) — um cliente de banco com assistente.",
          "[Diretório de software LLM local](/pt/directory) — o catálogo de ferramentas de IA local."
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
    "theme": "Overview & Reference",
    "title": "SQLBotレビュー：初期設定は必ず変更",
    "seoTitle": "SQLBotレビュー：導入後は初期設定を必ず変更",
    "intro": "SQLBotは、FIT2CLOUDのDataEaseチームによる自前運用ツールで、ふだんの言葉の質問をSQLとグラフに変換します。本記事はGitHubの[README](https://github.com/dataease/SQLBot/blob/main/docs/README.en.md)、ライセンス、コード、リリースノートを2026年12月25日に読んで作成しました。PromptQuorumは導入も検証もしていません。",
    "metaDescription": "SQLBotレビュー。グラフも出せる自前運用のText-to-SQLチャットです。READMEのDockerコマンドは特権モードと公開された初期パスワードで起動するため、本番データを入れる前に変更が必要です。",
    "twitterDescription": "SQLBotは自分のサーバーで質問をSQLとグラフにします。簡易コマンドは特権モードと初期パスワードなので、先に確認してください。",
    "audience": "SQLを書かずに自社のデータベースへ質問したいチーム。",
    "readTime": "5分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "sqlbot レビュー",
    "targetKeywords": [
      "sqlbot レビュー",
      "sqlbot docker",
      "sqlbot 初期パスワード",
      "sqlbot ローカルLLM",
      "text to sql セルフホスト",
      "chatbi オープンソース",
      "sqlbot wren ai 違い"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**SQLBotは、選んだ言語モデルでSQLとグラフを生成し、データベースへの質問に答える自前運用のWebアプリです。** **READMEの1行コマンドは特権モードと公開済みの管理者パスワードでコンテナを起動するため、実データを入れる前に両方を見直してください。**",
    "quickAnswerTop": {
      "ja": {
        "question": "SQLBotはローカルモデルを使えますか",
        "answer": "はい。汎用のOpenAI互換プロバイダーに自分のサーバーのアドレスを指定します。入力画面でAPIキーは必須ではありません。一覧に有効なOllama専用の項目はありません。",
        "bullets": [
          "ポート8000のWeb画面を持つDockerコンテナで動きます。",
          "主要なデータベースとExcel・CSVに接続します。",
          "最新版はv1.10.4で、多くのセキュリティ修正が含まれます。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "簡潔な回答",
        "anchor": "quick-answer"
      },
      {
        "label": "インストール前の確認",
        "anchor": "before-you-install"
      },
      {
        "label": "SQLBotとは",
        "anchor": "what-is"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "情報源が示す機能",
        "anchor": "key-features"
      },
      {
        "label": "向いている人",
        "anchor": "who-should-use"
      },
      {
        "label": "制約と未確認の点",
        "anchor": "limits"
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
            "text": "SQLBotはデータベース用のチャット画面で、言葉で質問するとSQLの結果とグラフが返ります。"
          },
          {
            "type": "plain-terms",
            "text": "サーバーに導入してデータベースとモデルを接続し、クエリを書く代わりに質問を入力します。"
          }
        ],
        "items": [
          "確認した最新コミットは2026年12月25日、v1.10.4は2026年11月26日公開です。更新停止の警告は対象外です。",
          "データ元はMySQL、PostgreSQL、SQL Server、Oracle、ClickHouse、Excel/CSVなどです。",
          "プライバシーはモデル次第で、クラウド提供元には質問と一緒に送る文脈が届きます。",
          "ライセンスはFIT2CLOUD Open Source License（ロゴと著作権表示の条件を加えた改変GPLv3）です。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "本記事は公開リポジトリに基づきます。公式サイトは自動アクセスを拒否したため読んでおらず、SQLの正確さも検証していません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "インストール前の確認",
        "content": "**簡易手順のコンテナをそのままネットワークに公開しないでください。**",
        "items": [
          "権限：[READMEのコマンド](https://github.com/dataease/SQLBot/blob/main/docs/README.en.md)は`--privileged=true`で起動し、ホストへ広い権限を与えます。",
          "ログイン：同じページがユーザー名adminとパスワードSQLBot@123456を公開しています。初回に変更してください。",
          "内部DB：[Composeファイル](https://github.com/dataease/SQLBot/blob/main/docker-compose.yaml)にも既定パスワードがあり、SECRET_KEYは自分で設定する必要があります。",
          "データ権限：クエリはモデルが書くため、読み取り専用のアカウントで接続してください。"
        ]
      },
      "overview": {
        "id": "what-is",
        "title": "SQLBotとは",
        "content": [
          "**SQLBotは言語モデルと検索拡張でSQLを生成します。** READMEは、分離されたワークスペース、細かなデータ権限、用語集、回答を補正するSQL例を説明しています。",
          "他のWebページへの埋め込みや、n8n・Dify・MaxKBなどからのMCP呼び出しもできます。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**Dockerコンテナ、1Panelアプリ、オフラインパッケージで導入します。**"
        ],
        "columns": [
          "項目",
          "入手方法"
        ],
        "rows": [
          {
            "項目": "要件",
            "入手方法": "READMEによるとDockerを入れたLinuxサーバー"
          },
          {
            "項目": "導入",
            "入手方法": "`docker run`の1行、Docker Compose、または1Panelのストア"
          },
          {
            "項目": "価格",
            "入手方法": "ソースはライセンスの範囲で無料。商用ライセンスはFIT2CLOUDへ問い合わせ"
          },
          {
            "項目": "公式サイト",
            "入手方法": "[sqlbot.org](https://sqlbot.org/)（自動アクセス拒否のため未読）"
          },
          {
            "項目": "プライバシーポリシー",
            "入手方法": "未確認"
          },
          {
            "項目": "ソースコード",
            "入手方法": "[GitHub](https://github.com/dataease/SQLBot)"
          }
        ],
        "note": "READMEのコマンドはポート8000（Web）と8001を公開します。"
      },
      "features": {
        "id": "key-features",
        "title": "情報源が示す機能",
        "content": [
          "**リポジトリの記載で、検証はしていません。**"
        ],
        "items": [
          "**自然な言葉の質問**をSQL、表、グラフに変換。",
          "**データ元**：リレーショナルDB、分析エンジン、Elasticsearch、Excel/CSV。",
          "**精度の補助**：独自プロンプト、用語集、SQL例。",
          "**権限管理**：ワークスペース単位とデータ単位。",
          "**連携**：Web埋め込みとMCPサーバー。"
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "向いている人",
        "items": [
          "**簡単な質問を各自で解決してほしいデータチーム**。",
          "**ツールを自社サーバーに置く必要がある組織**。",
          "**別のアプリにデータベース回答を組み込みたい開発者**。"
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "制約と未確認の点",
        "items": [
          "**生成されるSQLは誤ることがあります。** 重要な結果は確認してください。",
          "**Ollama専用の項目がない**：ローカルサーバーは汎用のOpenAI互換項目を使います。コンテナ内の127.0.0.1はコンテナ自身です。",
          "**最近のセキュリティ修正**：[v1.10.4のノート](https://github.com/dataease/SQLBot/releases/tag/v1.10.4)はパストラバーサル、インジェクション、弱いパスワード保存の修正を挙げています。古い版は使わないでください。",
          "**ライセンス条件**：ロゴと著作権表示は削除できません。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合と代替ツール",
        "columns": [
          "アプリ",
          "対応環境",
          "ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[Chat2DB](/ja/power-local-llm/chat2db-review)",
            "対応環境": "デスクトップとセルフホスト",
            "ライセンス": "改変Apache 2.0のソース公開・フリーミアム",
            "主な違い": "AI機能付きのDBクライアント"
          },
          {
            "アプリ": "[Wren AI](/ja/power-local-llm/wren-ai-review)",
            "対応環境": "セルフホストのパッケージ",
            "ライセンス": "Apache-2.0オープンコア・フリーミアム",
            "主な違い": "チャット画面ではなくエージェント向けの意味層"
          },
          {
            "アプリ": "[Dux](/ja/power-local-llm/dux-review)",
            "対応環境": "MacとWindows",
            "ライセンス": "MIT・無料",
            "主な違い": "手元のデータファイルへの質問"
          },
          {
            "アプリ": "[Kangaroo](/ja/power-local-llm/kangaroo-review)",
            "対応環境": "Mac・Windows・Linux",
            "ライセンス": "独自ライセンス・有料",
            "主な違い": "AIアシスタント付きDBクライアント"
          }
        ],
        "note": "複数人で共通のWeb画面が必要ならSQLBotが候補です。比較テストはしていないため、ライセンスを確認してください。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "オープンソースですか",
            "a": "コードは公開されていますが、ロゴ、著作権表示、貢献に追加条件がある改変GPLv3です。"
          },
          {
            "q": "開発元はどこですか",
            "a": "READMEはDataEaseのオープンソースチームを挙げ、ライセンスの権利者はFIT2CLOUDです。"
          },
          {
            "q": "Excelは読めますか",
            "a": "はい。コード上、ExcelとCSVがデータ元です。"
          },
          {
            "q": "オフラインで使えますか",
            "a": "READMEはイントラネット向けのオフラインパッケージを案内しています。モデルも同じ網内で到達できる必要があります。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "評価",
        "content": "SQLBotは、共有のWeb画面からデータベースに質問できる幅広いセルフホスト型の選択肢です。導入を堅牢にし、v1.10.4以降と読み取り専用アカウントを使い、SQLを確認してください。PromptQuorumは検証していません。"
      },
      "sources": {
        "id": "sources",
        "title": "情報源",
        "items": [
          "[SQLBot README (English)](https://github.com/dataease/SQLBot/blob/main/docs/README.en.md) — 機能、提供元、導入コマンド、初期ログイン。",
          "[Licence file](https://github.com/dataease/SQLBot/blob/main/LICENSE) — 改変GPLv3の条件。",
          "[Release v1.10.4 notes](https://github.com/dataease/SQLBot/releases/tag/v1.10.4) — セキュリティ修正と公開日。",
          "[Model provider list in the code](https://github.com/dataease/SQLBot/blob/main/frontend/src/entity/supplier.ts) — 汎用のOpenAI互換項目。",
          "[Docker Compose file](https://github.com/dataease/SQLBot/blob/main/docker-compose.yaml) — ポートと既定のDBパスワード。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Chat2DB](/ja/power-local-llm/chat2db-review) — AI対応のDBクライアント。",
          "[Wren AI](/ja/power-local-llm/wren-ai-review) — データエージェント向けの意味層。",
          "[Dux](/ja/power-local-llm/dux-review) — 手元のデータへの質問。",
          "[Kangaroo](/ja/power-local-llm/kangaroo-review) — アシスタント付きDBクライアント。",
          "[ローカルLLMソフトウェア一覧](/ja/directory) — ローカルAIツールのカタログ。"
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
    "theme": "Overview & Reference",
    "title": "SQLBot 评测：务必修改默认设置",
    "seoTitle": "SQLBot 评测：部署完成后务必先修改默认设置",
    "intro": "SQLBot 是飞致云 DataEase 团队推出的自托管工具，可把日常语言提问转换成 SQL 查询和图表。本文依据 GitHub 上的 [README](https://github.com/dataease/SQLBot#readme)、许可证、代码和版本说明撰写，均于 2026 年 12 月 25 日阅读。PromptQuorum 未安装或测试过它。",
    "metaDescription": "SQLBot 评测：可自托管、带图表的智能问数工具。README 的一键 Docker 命令以特权模式运行并使用公开的默认密码，接入真实数据前务必修改。",
    "twitterDescription": "SQLBot 在您自己的服务器上把提问变成 SQL 和图表。快速命令使用特权模式和默认密码，请先检查。",
    "audience": "想不写 SQL 就能查询自有数据库的团队。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "sqlbot 评测",
    "targetKeywords": [
      "sqlbot 评测",
      "sqlbot docker 部署",
      "sqlbot 默认密码",
      "sqlbot 本地大模型",
      "智能问数 私有化部署",
      "chatbi 开源",
      "sqlbot 和 wren ai 区别"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**SQLBot 是一款自托管网页应用，用您选择的大模型生成 SQL 和图表来回答数据库问题。** **README 的一行命令以特权模式启动容器并使用公开的管理员密码，接入真实数据前请两项都处理。**",
    "quickAnswerTop": {
      "zh": {
        "question": "SQLBot 能用本地模型吗？",
        "answer": "可以，通过通用 OpenAI 兼容供应商填写自己的服务器地址，表单中不强制要求 API 密钥。供应商列表中没有启用的 Ollama 预设。",
        "bullets": [
          "以 Docker 容器运行，网页端口 8000。",
          "支持常见数据库以及 Excel、CSV 文件。",
          "最新版本 v1.10.4 含多项安全修复，应升级。"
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
        "label": "安装前须知",
        "anchor": "before-you-install"
      },
      {
        "label": "什么是 SQLBot？",
        "anchor": "what-is"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "资料中描述的功能",
        "anchor": "key-features"
      },
      {
        "label": "适合谁",
        "anchor": "who-should-use"
      },
      {
        "label": "局限与未能核实的内容",
        "anchor": "limits"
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
        "id": "tldr",
        "title": "核心要点",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "SQLBot 是数据库的对话界面：用日常语言提问，得到 SQL 结果和图表。"
          },
          {
            "type": "plain-terms",
            "text": "部署到服务器，接入数据库和模型，然后直接提问而不必写查询。"
          }
        ],
        "items": [
          "读到的最新提交在 2026 年 12 月 25 日，v1.10.4 发布于 2026 年 11 月 26 日，不适用停更警告。",
          "数据源包括 MySQL、PostgreSQL、SQL Server、Oracle、ClickHouse、Excel/CSV 等。",
          "隐私取决于模型：云端厂商会收到您的问题以及随之发送的上下文。",
          "许可证：FIT2CLOUD Open Source License，即附带 Logo 与版权声明条件的修改版 GPLv3。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "本文基于公开仓库。项目官网拒绝了我们的自动访问，因此未阅读；SQL 准确率未经测试。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装前须知",
        "content": "**不要把快速部署的容器原样暴露到网络上。**",
        "items": [
          "权限：[README 命令](https://github.com/dataease/SQLBot#readme)使用 `--privileged=true` 启动容器，使其对宿主机拥有广泛权限。",
          "登录：同一页面公开了用户名 admin 和密码 SQLBot@123456，首次登录即应修改。",
          "内置数据库：[Compose 文件](https://github.com/dataease/SQLBot/blob/main/docker-compose.yaml)也预设了密码，并要求您设置自己的 SECRET_KEY。",
          "数据权限：查询由模型编写，请使用只读账号连接数据库。"
        ]
      },
      "overview": {
        "id": "what-is",
        "title": "什么是 SQLBot？",
        "content": [
          "**SQLBot 结合大模型与 RAG 生成 SQL。** README 介绍了隔离的工作空间、细粒度数据权限、术语库以及用于校准回答的 SQL 示例。",
          "还可嵌入其他网页，或从 n8n、Dify、MaxKB 等通过 MCP 调用。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**可用 Docker 容器、1Panel 应用或离线安装包部署。**"
        ],
        "columns": [
          "项目",
          "获取方式"
        ],
        "rows": [
          {
            "项目": "环境要求",
            "获取方式": "按 README，需安装 Docker 的 Linux 服务器"
          },
          {
            "项目": "安装",
            "获取方式": "一行 `docker run` 命令、Docker Compose 或 1Panel 应用商店"
          },
          {
            "项目": "价格",
            "获取方式": "源码按许可证免费使用；商业授权需联系飞致云"
          },
          {
            "项目": "官网",
            "获取方式": "[sqlbot.org](https://sqlbot.org/)（拒绝自动访问，未阅读）"
          },
          {
            "项目": "隐私政策",
            "获取方式": "未核实"
          },
          {
            "项目": "源代码",
            "获取方式": "[GitHub](https://github.com/dataease/SQLBot)"
          }
        ],
        "note": "README 命令对外发布 8000（网页）和 8001 端口。"
      },
      "features": {
        "id": "key-features",
        "title": "资料中描述的功能",
        "content": [
          "**以下摘自仓库，均未测试。**"
        ],
        "items": [
          "**自然语言提问**转为 SQL、表格和图表。",
          "**数据源**：关系型数据库、分析引擎、Elasticsearch 和 Excel/CSV。",
          "**提升准确率**：自定义提示词、术语库和 SQL 示例。",
          "**权限管理**：工作空间级和数据级。",
          "**集成**：网页嵌入和 MCP 服务。"
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "适合谁",
        "items": [
          "**希望同事自助解决简单问题的数据团队**。",
          "**需要把工具部署在自有服务器的组织**。",
          "**想在其他应用中加入数据库问答的开发者**。"
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "局限与未能核实的内容",
        "items": [
          "**生成的 SQL 可能出错**，重要结果请复核。",
          "**没有 Ollama 预设**：本地模型服务走通用 OpenAI 兼容项；容器内的 127.0.0.1 指容器自身。",
          "**近期安全修复**：[v1.10.4 说明](https://github.com/dataease/SQLBot/releases/tag/v1.10.4)列出路径穿越、注入和弱密码存储等修复，请勿使用旧版本。",
          "**许可条件**：不得移除 Logo 和版权信息。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "竞品与替代方案",
        "columns": [
          "应用",
          "平台",
          "许可证",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[Chat2DB](/zh/power-local-llm/chat2db-review)",
            "平台": "桌面端与自托管",
            "许可证": "修改版 Apache 2.0 源码可见，免费增值",
            "主要区别": "带 AI 功能的数据库客户端"
          },
          {
            "应用": "[Wren AI](/zh/power-local-llm/wren-ai-review)",
            "平台": "自托管软件包",
            "许可证": "Apache-2.0 开放核心，免费增值",
            "主要区别": "面向智能体的语义层，而非对话界面"
          },
          {
            "应用": "[Dux](/zh/power-local-llm/dux-review)",
            "平台": "Mac 和 Windows",
            "许可证": "MIT，免费",
            "主要区别": "在桌面上查询本地数据文件"
          },
          {
            "应用": "[Kangaroo](/zh/power-local-llm/kangaroo-review)",
            "平台": "Mac、Windows、Linux",
            "许可证": "专有软件，付费",
            "主要区别": "带 AI 助手的数据库客户端"
          }
        ],
        "note": "如果多人需要共用网页界面，可选 SQLBot。以上产品未做对比测试，请核对许可证。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "SQLBot 开源吗？",
            "a": "代码公开，采用修改版 GPLv3，对 Logo、版权信息和贡献附加条件。"
          },
          {
            "q": "开发者是谁？",
            "a": "README 标明由 DataEase 开源项目组出品，许可证权利人为飞致云。"
          },
          {
            "q": "能读取 Excel 吗？",
            "a": "可以，代码中 Excel 和 CSV 属于数据源。"
          },
          {
            "q": "可以离线使用吗？",
            "a": "README 提供内网离线安装包；模型也需在内网可访问。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "SQLBot 是一个功能较广的自托管方案，可让多人在网页上向数据库提问。请加固部署、使用 v1.10.4 或更新版本和只读账号，并复核 SQL。PromptQuorum 未测试过它。"
      },
      "sources": {
        "id": "sources",
        "title": "资料来源",
        "items": [
          "[SQLBot README (English)](https://github.com/dataease/SQLBot/blob/main/docs/README.en.md) — 功能、供应商、安装命令与默认账号。",
          "[Licence file](https://github.com/dataease/SQLBot/blob/main/LICENSE) — 修改版 GPLv3 的条件。",
          "[Release v1.10.4 notes](https://github.com/dataease/SQLBot/releases/tag/v1.10.4) — 安全修复与发布日期。",
          "[Model provider list in the code](https://github.com/dataease/SQLBot/blob/main/frontend/src/entity/supplier.ts) — 通用 OpenAI 兼容项。",
          "[Docker Compose file](https://github.com/dataease/SQLBot/blob/main/docker-compose.yaml) — 端口与预设数据库密码。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Chat2DB](/zh/power-local-llm/chat2db-review) — AI 数据库客户端。",
          "[Wren AI](/zh/power-local-llm/wren-ai-review) — 数据智能体的语义层。",
          "[Dux](/zh/power-local-llm/dux-review) — 桌面端查询本地数据。",
          "[Kangaroo](/zh/power-local-llm/kangaroo-review) — 带助手的数据库客户端。",
          "[本地 LLM 软件目录](/zh/directory) — 本地 AI 工具合集。"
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
    "theme": "Overview & Reference",
    "title": "مراجعة SQLBot: غيّر إعدادات التثبيت الافتراضية",
    "seoTitle": "مراجعة SQLBot: غيّر أولاً إعدادات التثبيت الافتراضية",
    "intro": "SQLBot أداة تستضيفها بنفسك من فريق DataEase في FIT2CLOUD، تحوّل الأسئلة باللغة العادية إلى استعلامات SQL ورسوم بيانية. تستند المراجعة إلى [ملف README](https://github.com/dataease/SQLBot/blob/main/docs/README.en.md) والرخصة والشيفرة وملاحظات الإصدار على GitHub، وقد قُرئت في 25 ديسمبر 2026. لم تثبّتها PromptQuorum ولم تختبرها.",
    "metaDescription": "مراجعة SQLBot: محادثة تحوّل النص إلى SQL على خادمك مع رسوم بيانية. أمر Docker السريع يعمل بصلاحيات مرتفعة وكلمة مرور افتراضية.",
    "twitterDescription": "SQLBot يحوّل أسئلتك إلى SQL ورسوم على خادمك. الأمر السريع يعمل بصلاحيات مرتفعة وكلمة مرور افتراضية، فتحقق أولاً.",
    "audience": "الفرق التي تريد سؤال قواعد بياناتها دون كتابة SQL.",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة sqlbot",
    "targetKeywords": [
      "مراجعة sqlbot",
      "sqlbot docker",
      "كلمة المرور الافتراضية sqlbot",
      "sqlbot نموذج محلي",
      "تحويل النص إلى sql باستضافة ذاتية",
      "chatbi مفتوح المصدر",
      "sqlbot مقابل wren ai"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**SQLBot تطبيق ويب تستضيفه بنفسك يجيب عن أسئلة قواعد بياناتك بتوليد SQL ورسوم بيانية عبر النموذج اللغوي الذي تختاره.** **يشغّل الأمر الوارد في README الحاوية بوضع الصلاحيات المرتفعة وبكلمة مرور مشرف منشورة، فعالج الأمرين قبل إدخال بيانات حقيقية.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يستخدم SQLBot نموذجاً محلياً؟",
        "answer": "نعم، عبر المزود العام المتوافق مع OpenAI حيث تُدخل عنوان خادمك ولا يشترط النموذج مفتاح API. ولا تتضمن القائمة إعداداً مفعّلاً لـ Ollama.",
        "bullets": [
          "يعمل في حاوية Docker بواجهة ويب على المنفذ 8000.",
          "يتصل بقواعد البيانات الشائعة وملفات Excel وCSV.",
          "آخر إصدار v1.10.4، وحدّث إليه لأنه يصلح ثغرات أمنية عديدة."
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
        "label": "قبل التثبيت",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو SQLBot؟",
        "anchor": "what-is"
      },
      {
        "label": "طريقة الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "الميزات كما تصفها المصادر",
        "anchor": "key-features"
      },
      {
        "label": "لمن يناسب",
        "anchor": "who-should-use"
      },
      {
        "label": "الحدود وما لم نتمكن من التحقق منه",
        "anchor": "limits"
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
            "text": "SQLBot واجهة محادثة لقواعد البيانات: تسأل بلغة عادية فتحصل على نتائج SQL ورسوم."
          },
          {
            "type": "plain-terms",
            "text": "تشغّله على خادم وتربط قاعدة بيانات ونموذجاً ثم تكتب أسئلة بدل الاستعلامات."
          }
        ],
        "items": [
          "آخر إيداع قُرئ في 25 ديسمبر 2026، والإصدار v1.10.4 بتاريخ 26 نوفمبر 2026، فلا ينطبق تحذير التوقف.",
          "مصادر البيانات تشمل MySQL وPostgreSQL وSQL Server وOracle وClickHouse وExcel/CSV.",
          "تعتمد الخصوصية على النموذج: المزود السحابي يتلقى سؤالك والسياق المرسل معه.",
          "الترخيص: FIT2CLOUD Open Source License، وهي GPLv3 معدّلة بشروط على الشعار وحقوق النشر."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "تعتمد المراجعة على المستودع العام. رفض موقع المشروع طلبنا الآلي فلم يُقرأ، ولم تُختبر دقة SQL."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل التثبيت",
        "content": "**لا تعرض حاوية التشغيل السريع على الشبكة كما هي.**",
        "items": [
          "الصلاحيات: [أمر README](https://github.com/dataease/SQLBot/blob/main/docs/README.en.md) يشغّل الحاوية بالخيار `--privileged=true` فيمنحها وصولاً واسعاً إلى المضيف.",
          "الدخول: تنشر الصفحة نفسها المستخدم admin وكلمة المرور SQLBot@123456. غيّرها عند أول دخول.",
          "قاعدة البيانات الداخلية: [ملف Compose](https://github.com/dataease/SQLBot/blob/main/docker-compose.yaml) يحدد كلمة مرور مسبقة ويشترط أن تضبط SECRET_KEY بنفسك.",
          "الوصول إلى البيانات: استخدم حساباً للقراءة فقط، لأن النموذج هو من يكتب الاستعلامات."
        ]
      },
      "overview": {
        "id": "what-is",
        "title": "ما هو SQLBot؟",
        "content": [
          "**يجمع SQLBot بين نموذج لغوي والاسترجاع لتوليد SQL.** يصف README مساحات عمل معزولة وصلاحيات بيانات دقيقة ومسرد مصطلحات وأمثلة SQL لتصحيح الإجابات.",
          "ويمكن تضمينه في صفحات أخرى أو استدعاؤه عبر MCP من n8n وDify وMaxKB."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طريقة الحصول عليه",
        "content": [
          "**يُثبَّت كحاوية Docker أو تطبيق 1Panel أو حزمة دون اتصال.**"
        ],
        "columns": [
          "البند",
          "طريقة الحصول"
        ],
        "rows": [
          {
            "البند": "المتطلبات",
            "طريقة الحصول": "خادم Linux مع Docker بحسب README"
          },
          {
            "البند": "التثبيت",
            "طريقة الحصول": "أمر `docker run` واحد أو Docker Compose أو متجر 1Panel"
          },
          {
            "البند": "السعر",
            "طريقة الحصول": "الشيفرة مجانية الاستخدام وفق رخصتها، والترخيص التجاري بالتواصل مع FIT2CLOUD"
          },
          {
            "البند": "الموقع",
            "طريقة الحصول": "[sqlbot.org](https://sqlbot.org/) (لم يُقرأ: رفض الطلب الآلي)"
          },
          {
            "البند": "سياسة الخصوصية",
            "طريقة الحصول": "لم تُفحص"
          },
          {
            "البند": "الشيفرة المصدرية",
            "طريقة الحصول": "[GitHub](https://github.com/dataease/SQLBot)"
          }
        ],
        "note": "ينشر أمر README المنفذين 8000 (الويب) و8001."
      },
      "features": {
        "id": "key-features",
        "title": "الميزات كما تصفها المصادر",
        "content": [
          "**مأخوذة من المستودع ولم يُختبر أي منها.**"
        ],
        "items": [
          "**أسئلة بلغة عادية** تتحول إلى SQL وجداول ورسوم.",
          "**مصادر البيانات**: قواعد علائقية ومحركات تحليلية وElasticsearch وExcel/CSV.",
          "**مساعدات الدقة**: تعليمات مخصصة ومسرد وأمثلة SQL.",
          "**الصلاحيات** على مستوى مساحة العمل والبيانات.",
          "**التكامل** بالتضمين في الويب وخادم MCP."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "لمن يناسب",
        "items": [
          "**فرق البيانات** التي تريد أن يجيب الزملاء عن الأسئلة البسيطة بأنفسهم.",
          "**المؤسسات** التي تحتاج الأداة على خادمها.",
          "**المطورون** الراغبون في إضافة إجابات قاعدة البيانات إلى تطبيق آخر."
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "الحدود وما لم نتمكن من التحقق منه",
        "items": [
          "**قد يكون SQL المولَّد خاطئاً.** تحقق من النتائج المهمة.",
          "**لا إعداد لـ Ollama.** تمر الخوادم المحلية عبر المدخل العام المتوافق مع OpenAI، وداخل الحاوية يعني 127.0.0.1 الحاوية نفسها.",
          "**إصلاحات أمنية حديثة.** تذكر [ملاحظات v1.10.4](https://github.com/dataease/SQLBot/releases/tag/v1.10.4) إصلاحات لاجتياز المسارات والحقن وتخزين ضعيف لكلمات المرور، فلا تستخدم إصدارات أقدم.",
          "**شرط الرخصة.** لا يجوز إزالة الشعار أو إشعارات حقوق النشر."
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
            "التطبيق": "[Chat2DB](/ar/power-local-llm/chat2db-review)",
            "المنصات": "سطح المكتب واستضافة ذاتية",
            "الترخيص": "Apache 2.0 معدّلة بشيفرة متاحة، مجاني مع خطط مدفوعة",
            "الفرق الأساسي": "عميل قواعد بيانات بميزات ذكاء اصطناعي"
          },
          {
            "التطبيق": "[Wren AI](/ar/power-local-llm/wren-ai-review)",
            "المنصات": "حزمة باستضافة ذاتية",
            "الترخيص": "Apache-2.0 نواة مفتوحة، مجاني مع خطط مدفوعة",
            "الفرق الأساسي": "طبقة دلالية للوكلاء لا شاشة محادثة"
          },
          {
            "التطبيق": "[Dux](/ar/power-local-llm/dux-review)",
            "المنصات": "Mac وWindows",
            "الترخيص": "MIT، مجاني",
            "الفرق الأساسي": "أسئلة على ملفات بيانات محلية"
          },
          {
            "التطبيق": "[Kangaroo](/ar/power-local-llm/kangaroo-review)",
            "المنصات": "Mac وWindows وLinux",
            "الترخيص": "تجاري مغلق، مدفوع",
            "الفرق الأساسي": "عميل قواعد بيانات مع مساعد ذكي"
          }
        ],
        "note": "اختر SQLBot إذا احتاج عدة أشخاص إلى واجهة ويب مشتركة. لم تُقارن هذه الأدوات باختبارات، فراجع التراخيص."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل SQLBot مفتوح المصدر؟",
            "a": "الشيفرة عامة برخصة GPLv3 معدّلة بشروط إضافية على الشعار وحقوق النشر والمساهمات."
          },
          {
            "q": "من يطوّره؟",
            "a": "يذكر README فريق DataEase مفتوح المصدر، وصاحب الرخصة FIT2CLOUD."
          },
          {
            "q": "هل يقرأ ملفات Excel؟",
            "a": "نعم، تَرِد Excel وCSV مصدرَ بيانات في الشيفرة."
          },
          {
            "q": "هل يعمل دون اتصال؟",
            "a": "يوفر README حزمة دون اتصال للشبكات الداخلية، ويجب أن يكون النموذج متاحاً داخلها."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "SQLBot خيار واسع باستضافة ذاتية لسؤال قواعد البيانات من واجهة ويب مشتركة. حصّن التثبيت واستخدم v1.10.4 أو أحدث وحساباً للقراءة فقط وراجع SQL. لم تختبره PromptQuorum."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[SQLBot README (English)](https://github.com/dataease/SQLBot/blob/main/docs/README.en.md) — الميزات والمزودون وأمر التثبيت والدخول الافتراضي.",
          "[Licence file](https://github.com/dataease/SQLBot/blob/main/LICENSE) — شروط GPLv3 المعدّلة.",
          "[Release v1.10.4 notes](https://github.com/dataease/SQLBot/releases/tag/v1.10.4) — الإصلاحات الأمنية وتاريخ الإصدار.",
          "[Model provider list in the code](https://github.com/dataease/SQLBot/blob/main/frontend/src/entity/supplier.ts) — المدخل العام المتوافق مع OpenAI.",
          "[Docker Compose file](https://github.com/dataease/SQLBot/blob/main/docker-compose.yaml) — المنافذ وكلمة مرور قاعدة البيانات المسبقة."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[Chat2DB](/ar/power-local-llm/chat2db-review) — عميل قواعد بيانات بالذكاء الاصطناعي.",
          "[Wren AI](/ar/power-local-llm/wren-ai-review) — طبقة دلالية لوكلاء البيانات.",
          "[Dux](/ar/power-local-llm/dux-review) — أسئلة على بيانات محلية.",
          "[Kangaroo](/ar/power-local-llm/kangaroo-review) — عميل قواعد بيانات مع مساعد.",
          "[دليل برمجيات LLM المحلية](/ar/directory) — فهرس أدوات الذكاء الاصطناعي المحلي."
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
    "theme": "Overview & Reference",
    "title": "SQLBot 리뷰: 기본 설치 설정부터 바꾸세요",
    "seoTitle": "SQLBot 리뷰: 기본 설치 설정은 반드시 바꾸세요",
    "intro": "SQLBot은 FIT2CLOUD의 DataEase 팀이 만든 자체 호스팅 도구로, 일상 언어 질문을 SQL 쿼리와 차트로 바꿉니다. 이 글은 GitHub의 [README](https://github.com/dataease/SQLBot/blob/main/docs/README.en.md), 라이선스, 코드, 릴리스 노트를 2026년 12월 25일에 읽고 작성했습니다. PromptQuorum은 설치하거나 테스트하지 않았습니다.",
    "metaDescription": "SQLBot 리뷰: 차트를 제공하는 자체 호스팅 Text-to-SQL 채팅입니다. 한 줄 Docker 명령은 특권 모드와 기본 비밀번호로 실행되니 바꾸십시오.",
    "twitterDescription": "SQLBot은 내 서버에서 질문을 SQL과 차트로 바꿉니다. 빠른 명령은 특권 모드와 기본 비밀번호를 쓰므로 먼저 확인하세요.",
    "audience": "SQL을 작성하지 않고 자체 데이터베이스에 질문하려는 팀.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "sqlbot 리뷰",
    "targetKeywords": [
      "sqlbot 리뷰",
      "sqlbot docker",
      "sqlbot 기본 비밀번호",
      "sqlbot 로컬 LLM",
      "자체 호스팅 text to sql",
      "chatbi 오픈소스",
      "sqlbot wren ai 비교"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**SQLBot은 선택한 언어 모델로 SQL과 차트를 생성해 데이터베이스 질문에 답하는 자체 호스팅 웹 앱입니다.** **README의 한 줄 명령은 컨테이너를 특권 모드와 공개된 관리자 비밀번호로 실행하므로, 실제 데이터를 넣기 전에 둘 다 조치하십시오.**",
    "quickAnswerTop": {
      "ko": {
        "question": "SQLBot은 로컬 모델을 쓸 수 있습니까?",
        "answer": "네. 범용 OpenAI 호환 제공자에 내 서버 주소를 입력하면 되고 입력 화면에서 API 키는 필수가 아닙니다. 목록에 활성화된 Ollama 전용 항목은 없습니다.",
        "bullets": [
          "8000 포트의 웹 화면을 가진 Docker 컨테이너로 실행합니다.",
          "주요 데이터베이스와 Excel·CSV 파일에 연결합니다.",
          "최신 버전 v1.10.4에는 보안 수정이 많으므로 업데이트하십시오."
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
        "label": "설치 전 확인",
        "anchor": "before-you-install"
      },
      {
        "label": "SQLBot란?",
        "anchor": "what-is"
      },
      {
        "label": "받는 방법",
        "anchor": "get-it"
      },
      {
        "label": "자료에서 설명하는 기능",
        "anchor": "key-features"
      },
      {
        "label": "적합한 사용자",
        "anchor": "who-should-use"
      },
      {
        "label": "한계와 확인하지 못한 점",
        "anchor": "limits"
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
            "text": "SQLBot은 데이터베이스용 채팅 화면으로, 말로 질문하면 SQL 결과와 차트를 돌려줍니다."
          },
          {
            "type": "plain-terms",
            "text": "서버에 설치해 데이터베이스와 모델을 연결한 뒤 쿼리 대신 질문을 입력합니다."
          }
        ],
        "items": [
          "확인한 최신 커밋은 2026년 12월 25일, v1.10.4는 2026년 11월 26일 공개입니다. 업데이트 중단 경고 대상이 아닙니다.",
          "데이터 소스: MySQL, PostgreSQL, SQL Server, Oracle, ClickHouse, Excel/CSV 등.",
          "개인정보 보호는 모델에 달려 있으며, 클라우드 제공자는 질문과 함께 보낸 문맥을 받습니다.",
          "라이선스: 로고와 저작권 표시 조건이 있는 수정 GPLv3인 FIT2CLOUD Open Source License."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "이 글은 공개 저장소에 근거합니다. 프로젝트 웹사이트는 자동 요청을 거부해 읽지 못했고, SQL 정확도는 테스트하지 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "설치 전 확인",
        "content": "**빠른 설치 컨테이너를 그대로 네트워크에 노출하지 마십시오.**",
        "items": [
          "권한: [README 명령](https://github.com/dataease/SQLBot/blob/main/docs/README.en.md)은 `--privileged=true`로 컨테이너를 실행해 호스트에 폭넓은 권한을 줍니다.",
          "로그인: 같은 페이지에 사용자 admin, 비밀번호 SQLBot@123456이 공개되어 있습니다. 첫 로그인 때 바꾸십시오.",
          "내부 DB: [Compose 파일](https://github.com/dataease/SQLBot/blob/main/docker-compose.yaml)에도 기본 비밀번호가 있으며 SECRET_KEY는 직접 설정해야 합니다.",
          "데이터 접근: 쿼리를 모델이 작성하므로 읽기 전용 계정으로 연결하십시오."
        ]
      },
      "overview": {
        "id": "what-is",
        "title": "SQLBot란?",
        "content": [
          "**SQLBot은 언어 모델과 검색 증강으로 SQL을 생성합니다.** README는 분리된 작업 공간, 세밀한 데이터 권한, 용어집, 답변을 보정하는 SQL 예시를 설명합니다.",
          "다른 웹페이지에 삽입하거나 n8n, Dify, MaxKB 등에서 MCP로 호출할 수 있습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": [
          "**Docker 컨테이너, 1Panel 앱 또는 오프라인 패키지로 설치합니다.**"
        ],
        "columns": [
          "항목",
          "받는 방법"
        ],
        "rows": [
          {
            "항목": "요구 사항",
            "받는 방법": "README 기준 Docker가 설치된 Linux 서버"
          },
          {
            "항목": "설치",
            "받는 방법": "`docker run` 한 줄, Docker Compose 또는 1Panel 앱 스토어"
          },
          {
            "항목": "가격",
            "받는 방법": "소스 코드는 라이선스에 따라 무료 사용, 상용 라이선스는 FIT2CLOUD에 문의"
          },
          {
            "항목": "웹사이트",
            "받는 방법": "[sqlbot.org](https://sqlbot.org/) (자동 요청 거부로 읽지 않음)"
          },
          {
            "항목": "개인정보 처리방침",
            "받는 방법": "확인하지 않음"
          },
          {
            "항목": "소스 코드",
            "받는 방법": "[GitHub](https://github.com/dataease/SQLBot)"
          }
        ],
        "note": "README 명령은 8000(웹)과 8001 포트를 공개합니다."
      },
      "features": {
        "id": "key-features",
        "title": "자료에서 설명하는 기능",
        "content": [
          "**저장소 내용이며 테스트하지 않았습니다.**"
        ],
        "items": [
          "**일상 언어 질문**을 SQL, 표, 차트로 변환.",
          "**데이터 소스**: 관계형 DB, 분석 엔진, Elasticsearch, Excel/CSV.",
          "**정확도 보조**: 사용자 프롬프트, 용어집, SQL 예시.",
          "**권한**: 작업 공간 단위와 데이터 단위.",
          "**연동**: 웹 삽입과 MCP 서버."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "적합한 사용자",
        "items": [
          "**간단한 질문을 동료가 직접 해결하길 원하는 데이터 팀**.",
          "**도구를 자체 서버에 두어야 하는 조직**.",
          "**다른 앱에 데이터베이스 답변을 넣으려는 개발자**."
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "한계와 확인하지 못한 점",
        "items": [
          "**생성된 SQL은 틀릴 수 있습니다.** 중요한 결과는 확인하십시오.",
          "**Ollama 전용 항목 없음**: 로컬 서버는 범용 OpenAI 호환 항목을 쓰며, 컨테이너 안의 127.0.0.1은 컨테이너 자신입니다.",
          "**최근 보안 수정**: [v1.10.4 노트](https://github.com/dataease/SQLBot/releases/tag/v1.10.4)에 경로 탐색, 인젝션, 취약한 비밀번호 저장 수정이 있으므로 이전 버전은 쓰지 마십시오.",
          "**라이선스 조건**: 로고와 저작권 표시는 제거할 수 없습니다."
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
            "앱": "[Chat2DB](/ko/power-local-llm/chat2db-review)",
            "플랫폼": "데스크톱·자체 호스팅",
            "라이선스": "수정 Apache 2.0 소스 공개, 부분 유료",
            "핵심 차이": "AI 기능이 있는 DB 클라이언트"
          },
          {
            "앱": "[Wren AI](/ko/power-local-llm/wren-ai-review)",
            "플랫폼": "자체 호스팅 패키지",
            "라이선스": "Apache-2.0 오픈 코어, 부분 유료",
            "핵심 차이": "채팅 화면이 아닌 에이전트용 의미 계층"
          },
          {
            "앱": "[Dux](/ko/power-local-llm/dux-review)",
            "플랫폼": "Mac, Windows",
            "라이선스": "MIT, 무료",
            "핵심 차이": "로컬 데이터 파일에 질문"
          },
          {
            "앱": "[Kangaroo](/ko/power-local-llm/kangaroo-review)",
            "플랫폼": "Mac, Windows, Linux",
            "라이선스": "독점, 유료",
            "핵심 차이": "AI 어시스턴트가 있는 DB 클라이언트"
          }
        ],
        "note": "여러 사람이 공용 웹 화면을 써야 한다면 SQLBot을 고려하십시오. 비교 테스트는 하지 않았으니 라이선스를 확인하십시오."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "SQLBot은 오픈소스입니까?",
            "a": "코드는 공개되어 있으며 로고, 저작권 표시, 기여에 추가 조건이 있는 수정 GPLv3입니다."
          },
          {
            "q": "누가 만듭니까?",
            "a": "README는 DataEase 오픈소스 팀을 명시하며 라이선스 권리자는 FIT2CLOUD입니다."
          },
          {
            "q": "Excel 파일을 읽습니까?",
            "a": "네, 코드에 Excel과 CSV가 데이터 소스로 있습니다."
          },
          {
            "q": "오프라인에서 동작합니까?",
            "a": "README는 내부망용 오프라인 패키지를 안내하며, 모델도 그 망 안에서 접근할 수 있어야 합니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "총평",
        "content": "SQLBot은 공용 웹 화면에서 데이터베이스에 질문할 수 있는 폭넓은 자체 호스팅 선택지입니다. 설치를 강화하고 v1.10.4 이상과 읽기 전용 계정을 쓰며 SQL을 확인하십시오. PromptQuorum은 테스트하지 않았습니다."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[SQLBot README (English)](https://github.com/dataease/SQLBot/blob/main/docs/README.en.md) — 기능, 제공자, 설치 명령, 기본 로그인.",
          "[Licence file](https://github.com/dataease/SQLBot/blob/main/LICENSE) — 수정 GPLv3 조건.",
          "[Release v1.10.4 notes](https://github.com/dataease/SQLBot/releases/tag/v1.10.4) — 보안 수정과 릴리스 날짜.",
          "[Model provider list in the code](https://github.com/dataease/SQLBot/blob/main/frontend/src/entity/supplier.ts) — 범용 OpenAI 호환 항목.",
          "[Docker Compose file](https://github.com/dataease/SQLBot/blob/main/docker-compose.yaml) — 포트와 기본 DB 비밀번호."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Chat2DB](/ko/power-local-llm/chat2db-review) — AI DB 클라이언트.",
          "[Wren AI](/ko/power-local-llm/wren-ai-review) — 데이터 에이전트용 의미 계층.",
          "[Dux](/ko/power-local-llm/dux-review) — 로컬 데이터에 질문.",
          "[Kangaroo](/ko/power-local-llm/kangaroo-review) — 어시스턴트가 있는 DB 클라이언트.",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 목록입니다."
        ]
      }
    }
  },
}
