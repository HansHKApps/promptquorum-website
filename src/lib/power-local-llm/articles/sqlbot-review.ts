// SQLBot Review: self-hosted text-to-SQL chat from the DataEase team (dataease/SQLBot)
// Sources (all read 2026-12-25, no hands-on testing): GitHub README (Chinese and English), LICENSE, docker-compose.yaml, installer files,
// backend/apps/db/constant.py, frontend model supplier list and form, release v1.10.4, commits up to 2026-12-25.
// sqlbot.org refused the automated request (403), so no page of that site was read.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Overview & Reference",
    originalSource: "https://github.com/dataease/SQLBot",
    nugget: {
      angle: "database chat you can teach your terms",
      fact: "The README lists customizable prompts, a terminology library and maintainable SQL examples that calibrate how questions are turned into SQL.",
      sourceUrl: "https://github.com/dataease/SQLBot/blob/main/docs/README.en.md",
      readDate: "2027-01-01"
    },
    title: "SQLBot Review: Database Chat You Can Teach Your Terms",
    seoTitle: "SQLBot Review: Database Chat You Can Teach Your Terms",
    intro: "SQLBot is a self-hosted tool from the DataEase team at FIT2CLOUD that turns plain-language questions into SQL queries and charts. This review draws on the [README](https://github.com/dataease/SQLBot/blob/main/docs/README.en.md), licence, code and release notes on GitHub.",
    metaDescription: "SQLBot review: self-hosted text-to-SQL chat with charts that you teach with your own terms and SQL examples. Setup, local models and safer defaults.",
    twitterDescription: "SQLBot review: self-hosted text-to-SQL chat with charts that you teach with your own terms and SQL examples. Setup, local models and safer defaults.",
    audience: "Teams that want to ask questions of their own databases without writing SQL.",
    readTime: "5 min read",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "sqlbot review",
    targetKeywords: [
      "sqlbot review",
      "sqlbot docker",
      "sqlbot default password",
      "sqlbot local llm",
      "self hosted text to sql",
      "chatbi open source",
      "sqlbot vs wren ai"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**SQLBot answers questions about your databases with SQL and charts, and you can teach it your own business terms and example queries.** **You host it and choose the model; the one-line install in its README runs the container in privileged mode with a published admin password, so tighten both before real data goes in.**",
    quickAnswerTop: {
      en: {
        question: "Can SQLBot use a local model?",
        answer: "Yes, through its generic OpenAI-compatible provider, which takes your own server address and does not require an API key in the form. The provider list has no active Ollama preset.",
        bullets: [
          "Runs as a Docker container with a web interface on port 8000.",
          "Connects to common databases and to Excel or CSV files.",
          "Use v1.10.5 or later: its notes list many security fixes."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Quick Answer",
        anchor: "quick-answer"
      },
      {
        label: "Before You Install",
        anchor: "before-you-install"
      },
      {
        label: "What Is SQLBot?",
        anchor: "what-is"
      },
      {
        label: "Get It",
        anchor: "get-it"
      },
      {
        label: "How to Set Up SQLBot",
        anchor: "setup"
      },
      {
        label: "Hardware Requirements",
        anchor: "hardware"
      },
      {
        label: "Local Model Support",
        anchor: "local-models"
      },
      {
        label: "Usage Examples",
        anchor: "usage-examples"
      },
      {
        label: "Main Features",
        anchor: "key-features"
      },
      {
        label: "Common Mistakes",
        anchor: "common-mistakes"
      },
      {
        label: "Who Should Use It",
        anchor: "who-should-use"
      },
      {
        label: "Limits to Know",
        anchor: "limits"
      },
      {
        label: "Competitors and Alternatives",
        anchor: "vs-alternatives"
      },
      {
        label: "Frequently Asked Questions",
        anchor: "faq"
      },
      {
        label: "Verdict",
        anchor: "verdict"
      },
      {
        label: "Sources",
        anchor: "sources"
      },
      {
        label: "Related Reading",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "TL;DR",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "SQLBot is a chat interface for your databases: you ask in plain language and it returns SQL results and charts."
          },
          {
            type: "plain-terms",
            text: "You run it on a server, connect a database and a language model, then type questions instead of writing queries."
          }
        ],
        items: [
          "Maintenance: release v1.10.5 is dated 31 December 2026.",
          "Databases include MySQL, PostgreSQL, SQL Server, Oracle, ClickHouse and Excel/CSV.",
          "Privacy depends on the model: a cloud provider receives your question and the context SQLBot sends with it.",
          "Licence: FIT2CLOUD Open Source License, a modified GPLv3 with logo and copyright conditions."
        ],
        callouts: [
          {
            type: "note",
            text: "Not hands-on tested: this review rests on the public repository files."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Before You Install",
        content: "**Do not expose the quick-start container to a network as it is.**",
        items: [
          "Privileges: the [README command](https://github.com/dataease/SQLBot/blob/main/docs/README.en.md) starts the container with `--privileged=true`, which gives it broad access to the host.",
          "Login: the same page publishes the user name admin with the password SQLBot@123456. Change it at first sign-in.",
          "Database password: the [Compose file](https://github.com/dataease/SQLBot/blob/main/docker-compose.yaml) also presets one, and requires you to set your own SECRET_KEY.",
          "Database access: connect SQLBot with a read-only database account, because a model writes the queries."
        ]
      },
      overview: {
        id: "what-is",
        title: "What Is SQLBot?",
        content: [
          "**SQLBot uses a language model plus retrieval to generate SQL from questions.** The README describes workspaces with isolated resources, fine-grained data permissions, a terminology library and stored SQL examples to correct answers.",
          "It can be embedded in other web pages or called through MCP from tools such as n8n, Dify and MaxKB."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get It",
        content: [
          "**Installation is a Docker container, a 1Panel app or an offline package.**"
        ],
        columns: [
          "Option",
          "How to get it"
        ],
        rows: [
          {
            Option: "Requirements",
            "How to get it": "A Linux server with Docker, per the README"
          },
          {
            Option: "Install",
            "How to get it": "One `docker run` command, Docker Compose, or the 1Panel app store"
          },
          {
            Option: "Price",
            "How to get it": "Source code free to use under its licence; commercial licensing by contacting FIT2CLOUD"
          },
          {
            Option: "Website",
            "How to get it": "[sqlbot.org](https://sqlbot.org/)"
          },
          {
            Option: "Source code",
            "How to get it": "[GitHub](https://github.com/dataease/SQLBot)"
          }
        ],
        note: "Ports 8000 (web) and 8001 are published by the README command."
      },
      setup: {
        id: "setup",
        title: "How to Set Up SQLBot",
        content: [
          "**The README route takes a Linux server with Docker.**"
        ],
        numberedItems: [
          "Prepare a Linux server and install Docker.",
          "Start SQLBot with the `docker run` command in the [README](https://github.com/dataease/SQLBot/blob/main/docs/README.en.md), or with Docker Compose after setting your own `SECRET_KEY` in `.env`.",
          "Open `http://<your server IP>:8000/` and sign in as admin with the published password.",
          "Change that password at once.",
          "Add a language model in the settings.",
          "Connect a data source with a read-only database account and ask a first question."
        ]
      },
      hardware: {
        id: "hardware",
        title: "Hardware Requirements",
        content: [
          "**The README asks for a Linux server with Docker and gives no CPU, memory or graphics card figure.**"
        ],
        items: [
          "A local model needs its own memory on top, and how much depends on the model you pick."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Local Model Support",
        content: [
          "**A local model connects through the generic OpenAI-compatible provider.**"
        ],
        items: [
          "The [provider list in the code](https://github.com/dataease/SQLBot/blob/main/frontend/src/entity/supplier.ts) has no active Ollama or vLLM preset.",
          "Enter the address of your own server; the form does not require an API key for this provider.",
          "Inside the container, `127.0.0.1` is the container itself, so use an address the container can reach."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Usage Examples",
        items: [
          "**Ask in plain language:** for example, monthly sales by region as a chart.",
          "**Teach your vocabulary:** add business terms and example SQL so that later questions follow your definitions.",
          "**Reuse it elsewhere:** embed the chat in a web page, or call it through MCP from tools such as n8n, Dify or MaxKB."
        ]
      },
      features: {
        id: "key-features",
        title: "Main Features",
        content: [
          "**These functions come from the README.**"
        ],
        items: [
          "**Natural-language questions** turned into SQL, tables and charts.",
          "**Data sources** including relational databases, analytical engines, Elasticsearch and Excel/CSV.",
          "**Accuracy aids** such as custom prompts, terminology and SQL examples.",
          "**Permissions** per workspace and at data level.",
          "**Integration** through web embedding and an MCP server."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        items: [
          "**Keeping the default password.** It is printed in the public README.",
          "**Starting Compose without `SECRET_KEY`.** The Compose file stops with a message until you set one.",
          "**Entering `127.0.0.1` for a model on the host.** The container cannot reach it that way.",
          "**Using a very small model.** In a [user report](https://github.com/dataease/SQLBot/issues/327) with `qwen3:4b` the answer could not be parsed, and a reply on the issue suggested a larger model.",
          "**Staying on an old version.** Update to v1.10.5 or later."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Who Should Use It",
        items: [
          "**Data teams** that want colleagues to self-serve simple questions.",
          "**Organisations** that need the query tool on their own server.",
          "**Builders** who want to add database answers to another app."
        ]
      },
      whoShouldNotUse: {
        id: "limits",
        title: "Limits to Know",
        items: [
          "**Generated SQL can be wrong.** Check results that matter.",
          "**No Ollama preset.** Local servers go through the generic OpenAI-compatible entry.",
          "**Recent security fixes.** The [v1.10.5 notes](https://github.com/dataease/SQLBot/releases/tag/v1.10.5) list fixes for access to other users’ chats, an authentication bypass, reading server files through connection settings and a bypass of the read-only SQL check, so do not run older versions.",
          "**Licence terms.** You may not remove the SQLBot logo or copyright notices, and derivative works follow GPLv3."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Competitors and Alternatives",
        columns: [
          "App",
          "Platforms",
          "License",
          "Key difference"
        ],
        rows: [
          {
            App: "[Chat2DB](/power-local-llm/chat2db-review)",
            Platforms: "Desktop and self-hosted",
            License: "Modified Apache 2.0 source-available, freemium",
            "Key difference": "Database client with AI features"
          },
          {
            App: "[Wren AI](/power-local-llm/wren-ai-review)",
            Platforms: "Self-hosted package",
            License: "Apache-2.0 open core, freemium",
            "Key difference": "Semantic layer for agents rather than a chat screen"
          },
          {
            App: "[Dux](/power-local-llm/dux-review)",
            Platforms: "Mac and Windows",
            License: "MIT, free",
            "Key difference": "Desktop questions on local data files"
          },
          {
            App: "[Kangaroo](/power-local-llm/kangaroo-review)",
            Platforms: "Mac, Windows, Linux",
            License: "Proprietary, paid",
            "Key difference": "Database client with an AI assistant"
          }
        ],
        note: "Pick SQLBot if several people need a shared web interface. Check each licence."
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Is SQLBot open source?",
            a: "The code is public under a modified GPLv3 with extra conditions on the logo, copyright notices and contributions."
          },
          {
            q: "Who makes it?",
            a: "The README names the DataEase open-source team; the licence is held by FIT2CLOUD."
          },
          {
            q: "Can it read Excel files?",
            a: "Yes, Excel and CSV are listed as a data source in the code."
          },
          {
            q: "Does it work offline?",
            a: "The README offers an offline installation package for intranets; answers then need a model reachable inside that network."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "SQLBot is a broad self-hosted option for asking databases questions in a shared web interface, with terms and SQL examples to steer the answers. Harden the install, run v1.10.5 or later, use a read-only database account and check the SQL."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[SQLBot README (English)](https://github.com/dataease/SQLBot/blob/main/docs/README.en.md) — features, providers, install command and default login.",
          "[Licence file](https://github.com/dataease/SQLBot/blob/main/LICENSE) — modified GPLv3 conditions.",
          "[Release v1.10.4 notes](https://github.com/dataease/SQLBot/releases/tag/v1.10.4) — security fixes and release date.",
          "[Model provider list in the code](https://github.com/dataease/SQLBot/blob/main/frontend/src/entity/supplier.ts) — generic OpenAI-compatible entry.",
          "[Docker Compose file](https://github.com/dataease/SQLBot/blob/main/docker-compose.yaml) — ports and preset database password.",
          "[Release v1.10.5 notes](https://github.com/dataease/SQLBot/releases/tag/v1.10.5) — security fixes and release date, read 1 January 2027.",
          "[Issue 327](https://github.com/dataease/SQLBot/issues/327) — user report on a small local model, read 1 January 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[Chat2DB](/power-local-llm/chat2db-review) — an AI database client.",
          "[Wren AI](/power-local-llm/wren-ai-review) — a semantic layer for data agents.",
          "[Dux](/power-local-llm/dux-review) — local data questions on the desktop.",
          "[Kangaroo](/power-local-llm/kangaroo-review) — a database client with an assistant.",
          "[Local LLM Software Directory](/directory) — the catalogue of local AI tools."
        ]
      }
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      author: authorRef(),
      headline: "SQLBot Review: Database Chat You Can Teach Your Terms",
      description: "SQLBot review: self-hosted text-to-SQL chat with charts that you teach with your own terms and SQL examples. Setup, local models and safer defaults.",
      url: "https://www.promptquorum.com/power-local-llm/sqlbot-review",
      inLanguage: "en",
      datePublished: "2026-12-25",
      dateModified: "2026-12-25",
      publisher: {
        "@type": "Organization",
        name: "PromptQuorum",
        url: "https://www.promptquorum.com"
      },
      educationalLevel: "Intermediate",
      proficiencyLevel: "Intermediate",
      audience: {
        "@type": "Audience",
        audienceType: "Teams that want to query their databases in plain language on their own server"
      },
      about: [
        {
          "@type": "Thing",
          name: "SQLBot"
        },
        {
          "@type": "Thing",
          name: "Text-to-SQL"
        },
        {
          "@type": "Thing",
          name: "Business intelligence"
        }
      ],
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/sqlbot-review"
      }
    },
    breadcrumbSchema: {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.promptquorum.com"
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Power Local LLM",
          item: "https://www.promptquorum.com/power-local-llm"
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "SQLBot Review",
          item: "https://www.promptquorum.com/power-local-llm/sqlbot-review"
        }
      ]
    }
  },
  de: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Overview & Reference",
    title: "SQLBot Review: Datenbank-Chat, der Ihre Begriffe lernt",
    seoTitle: "SQLBot Review: Datenbank-Chat, der Ihre Begriffe lernt",
    intro: "SQLBot ist ein selbst gehostetes Werkzeug des DataEase-Teams bei FIT2CLOUD, das Fragen in Alltagssprache in SQL-Abfragen und Diagramme übersetzt. Diese Rezension stützt sich auf [README](https://github.com/dataease/SQLBot/blob/main/docs/README.en.md), Lizenz, Code und Versionshinweise auf GitHub.",
    metaDescription: "SQLBot Review: selbst gehosteter Text-zu-SQL-Chat mit Diagrammen, dem Sie eigene Begriffe und SQL-Beispiele beibringen. Einrichtung und lokale Modelle.",
    twitterDescription: "SQLBot Review: selbst gehosteter Text-zu-SQL-Chat mit Diagrammen, dem Sie eigene Begriffe und SQL-Beispiele beibringen. Einrichtung und lokale Modelle.",
    audience: "Teams, die ihre eigenen Datenbanken befragen wollen, ohne SQL zu schreiben.",
    readTime: "5 Min. Lesezeit",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "sqlbot test",
    targetKeywords: [
      "sqlbot test",
      "sqlbot docker",
      "sqlbot standardpasswort",
      "sqlbot lokales llm",
      "text to sql selbst hosten",
      "chatbi open source",
      "sqlbot oder wren ai"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**SQLBot beantwortet Fragen zu Ihren Datenbanken mit SQL und Diagrammen, und Sie können ihm Ihre Fachbegriffe und Beispielabfragen beibringen.** **Sie hosten es selbst und wählen das Modell; der Ein-Zeilen-Befehl im README startet den Container privilegiert mit öffentlich bekanntem Admin-Passwort, härten Sie beides, bevor echte Daten hineinkommen.**",
    quickAnswerTop: {
      de: {
        question: "Kann SQLBot ein lokales Modell nutzen?",
        answer: "Ja, über den generischen OpenAI-kompatiblen Anbieter, dem Sie Ihre Serveradresse geben und der im Formular keinen API-Key verlangt. Eine aktive Ollama-Vorlage gibt es in der Anbieterliste nicht.",
        bullets: [
          "Läuft als Docker-Container mit Weboberfläche auf Port 8000.",
          "Verbindet gängige Datenbanken sowie Excel- und CSV-Dateien.",
          "Nutzen Sie v1.10.5 oder neuer: Die Hinweise nennen viele Sicherheitskorrekturen."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Kurzantwort",
        anchor: "quick-answer"
      },
      {
        label: "Vor der Installation",
        anchor: "before-you-install"
      },
      {
        label: "Was ist SQLBot?",
        anchor: "what-is"
      },
      {
        label: "Bezugsquelle",
        anchor: "get-it"
      },
      {
        label: "SQLBot einrichten",
        anchor: "setup"
      },
      {
        label: "Hardware-Anforderungen",
        anchor: "hardware"
      },
      {
        label: "Unterstützung lokaler Modelle",
        anchor: "local-models"
      },
      {
        label: "Anwendungsbeispiele",
        anchor: "usage-examples"
      },
      {
        label: "Wichtigste Funktionen",
        anchor: "key-features"
      },
      {
        label: "Häufige Fehler",
        anchor: "common-mistakes"
      },
      {
        label: "Für wen sich die App eignet",
        anchor: "who-should-use"
      },
      {
        label: "Grenzen, die Sie kennen sollten",
        anchor: "limits"
      },
      {
        label: "Wettbewerber und Alternativen",
        anchor: "vs-alternatives"
      },
      {
        label: "Häufig gestellte Fragen",
        anchor: "faq"
      },
      {
        label: "Fazit",
        anchor: "verdict"
      },
      {
        label: "Quellen",
        anchor: "sources"
      },
      {
        label: "Weiterführende Artikel",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "Zusammenfassung",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "SQLBot ist eine Chat-Oberfläche für Datenbanken: Sie fragen in Alltagssprache und erhalten SQL-Ergebnisse und Diagramme."
          },
          {
            type: "plain-terms",
            text: "Sie betreiben es auf einem Server, verbinden Datenbank und Sprachmodell und tippen Fragen statt Abfragen."
          }
        ],
        items: [
          "Pflege: Version v1.10.5 ist auf den 31. Dezember 2026 datiert.",
          "Datenbanken sind unter anderem MySQL, PostgreSQL, SQL Server, Oracle, ClickHouse und Excel/CSV.",
          "Der Datenschutz hängt vom Modell ab: Ein Cloud-Anbieter erhält Ihre Frage und den mitgesendeten Kontext.",
          "Lizenz: FIT2CLOUD Open Source License, eine abgewandelte GPLv3 mit Logo- und Urheberrechtsauflagen."
        ],
        callouts: [
          {
            type: "note",
            text: "Nicht selbst getestet: Diese Rezension stützt sich auf die öffentlichen Dateien im Repository."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Vor der Installation",
        content: "**Stellen Sie den Schnellstart-Container so nicht ins Netz.**",
        items: [
          "Rechte: Der [README-Befehl](https://github.com/dataease/SQLBot/blob/main/docs/README.en.md) startet den Container mit `--privileged=true`, also mit weitem Zugriff auf den Host.",
          "Anmeldung: Dieselbe Seite nennt den Benutzer admin mit dem Passwort SQLBot@123456. Ändern Sie es sofort.",
          "Datenbankpasswort: Auch die [Compose-Datei](https://github.com/dataease/SQLBot/blob/main/docker-compose.yaml) gibt eines vor und verlangt einen eigenen SECRET_KEY.",
          "Datenbankzugriff: Nutzen Sie ein Konto mit reinen Leserechten, denn ein Modell schreibt die Abfragen."
        ]
      },
      overview: {
        id: "what-is",
        title: "Was ist SQLBot?",
        content: [
          "**SQLBot erzeugt mit Sprachmodell und Retrieval SQL aus Fragen.** Die README beschreibt getrennte Arbeitsbereiche, feine Datenberechtigungen, ein Begriffsverzeichnis und gespeicherte SQL-Beispiele zur Korrektur.",
          "Es lässt sich in andere Webseiten einbetten oder per MCP aus n8n, Dify oder MaxKB aufrufen."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Bezugsquelle",
        content: [
          "**Installation als Docker-Container, 1Panel-App oder Offline-Paket.**"
        ],
        columns: [
          "Option",
          "Bezug"
        ],
        rows: [
          {
            Option: "Voraussetzungen",
            Bezug: "Linux-Server mit Docker laut README"
          },
          {
            Option: "Installation",
            Bezug: "Ein `docker run`-Befehl, Docker Compose oder der 1Panel-App-Store"
          },
          {
            Option: "Preis",
            Bezug: "Quellcode unter seiner Lizenz kostenlos nutzbar; kommerzielle Lizenz auf Anfrage bei FIT2CLOUD"
          },
          {
            Option: "Website",
            Bezug: "[sqlbot.org](https://sqlbot.org/)"
          },
          {
            Option: "Quellcode",
            Bezug: "[GitHub](https://github.com/dataease/SQLBot)"
          }
        ],
        note: "Der README-Befehl veröffentlicht die Ports 8000 (Web) und 8001."
      },
      setup: {
        id: "setup",
        title: "SQLBot einrichten",
        content: [
          "**Der Weg laut README braucht einen Linux-Server mit Docker.**"
        ],
        numberedItems: [
          "Linux-Server vorbereiten und Docker installieren.",
          "SQLBot mit dem `docker run`-Befehl aus dem [README](https://github.com/dataease/SQLBot/blob/main/docs/README.en.md) starten oder mit Docker Compose, nachdem Sie in `.env` einen eigenen `SECRET_KEY` gesetzt haben.",
          "`http://<Server-IP>:8000/` öffnen und als admin mit dem veröffentlichten Passwort anmelden.",
          "Dieses Passwort sofort ändern.",
          "In den Einstellungen ein Sprachmodell hinzufügen.",
          "Eine Datenquelle mit einem Nur-Lese-Konto verbinden und die erste Frage stellen."
        ]
      },
      hardware: {
        id: "hardware",
        title: "Hardware-Anforderungen",
        content: [
          "**Das README verlangt einen Linux-Server mit Docker und nennt keine Werte für CPU, Arbeitsspeicher oder Grafikkarte.**"
        ],
        items: [
          "Ein lokales Modell braucht zusätzlich eigenen Speicher, wie viel, hängt vom Modell ab."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Unterstützung lokaler Modelle",
        content: [
          "**Ein lokales Modell wird über den allgemeinen OpenAI-kompatiblen Anbieter angebunden.**"
        ],
        items: [
          "Die [Anbieterliste im Code](https://github.com/dataease/SQLBot/blob/main/frontend/src/entity/supplier.ts) hat keine aktive Vorlage für Ollama oder vLLM.",
          "Geben Sie die Adresse Ihres Servers an; ein API-Schlüssel ist für diesen Anbieter im Formular nicht Pflicht.",
          "Im Container ist `127.0.0.1` der Container selbst, verwenden Sie daher eine von dort erreichbare Adresse."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Anwendungsbeispiele",
        items: [
          "**In Alltagssprache fragen:** zum Beispiel Monatsumsatz je Region als Diagramm.",
          "**Ihr Vokabular beibringen:** Fachbegriffe und SQL-Beispiele hinterlegen, damit spätere Fragen Ihren Definitionen folgen.",
          "**Weiterverwenden:** den Chat in eine Webseite einbetten oder per MCP aus Werkzeugen wie n8n, Dify oder MaxKB aufrufen."
        ]
      },
      features: {
        id: "key-features",
        title: "Wichtigste Funktionen",
        content: [
          "**Diese Funktionen stammen aus dem README.**"
        ],
        items: [
          "**Fragen in Alltagssprache** werden zu SQL, Tabellen und Diagrammen.",
          "**Datenquellen** wie relationale Datenbanken, Analyse-Engines, Elasticsearch und Excel/CSV.",
          "**Genauigkeitshilfen** wie eigene Prompts, Begriffe und SQL-Beispiele.",
          "**Berechtigungen** je Arbeitsbereich und auf Datenebene.",
          "**Integration** per Web-Einbettung und MCP-Server."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        items: [
          "**Das Standardpasswort behalten.** Es steht im öffentlichen README.",
          "**Compose ohne `SECRET_KEY` starten.** Die Compose-Datei bricht mit einer Meldung ab, bis einer gesetzt ist.",
          "**`127.0.0.1` für ein Modell auf dem Host eintragen.** So erreicht es der Container nicht.",
          "**Ein sehr kleines Modell nutzen.** In einem [Nutzerbericht](https://github.com/dataease/SQLBot/issues/327) mit `qwen3:4b` ließ sich die Antwort nicht auswerten; eine Antwort im Issue riet zu einem größeren Modell.",
          "**Bei einer alten Version bleiben.** Aktualisieren Sie auf v1.10.5 oder neuer."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Für wen sich die App eignet",
        items: [
          "**Datenteams**, die Kollegen einfache Fragen selbst beantworten lassen wollen.",
          "**Organisationen**, die das Werkzeug auf eigenem Server brauchen.",
          "**Entwickler**, die Datenbankantworten in eine andere App holen wollen."
        ]
      },
      whoShouldNotUse: {
        id: "limits",
        title: "Grenzen, die Sie kennen sollten",
        items: [
          "**Erzeugtes SQL kann falsch sein.** Prüfen Sie wichtige Ergebnisse.",
          "**Keine Ollama-Vorlage.** Lokale Server laufen über den allgemeinen OpenAI-kompatiblen Eintrag.",
          "**Neue Sicherheitskorrekturen.** Die [Hinweise zu v1.10.5](https://github.com/dataease/SQLBot/releases/tag/v1.10.5) nennen Korrekturen für den Zugriff auf fremde Chats, eine Umgehung der Anmeldung, das Lesen von Serverdateien über Verbindungseinstellungen und eine Umgehung der Nur-Lese-Prüfung für SQL; betreiben Sie keine älteren Versionen.",
          "**Lizenzauflagen.** Logo und Urheberrechtshinweise von SQLBot dürfen nicht entfernt werden, abgeleitete Werke folgen der GPLv3."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Wettbewerber und Alternativen",
        columns: [
          "App",
          "Plattformen",
          "Lizenz",
          "Wichtigster Unterschied"
        ],
        rows: [
          {
            App: "[Chat2DB](/de/power-local-llm/chat2db-review)",
            Plattformen: "Desktop und selbst gehostet",
            Lizenz: "Angepasste Apache 2.0, quelloffen einsehbar, Freemium",
            "Wichtigster Unterschied": "Datenbank-Client mit KI-Funktionen"
          },
          {
            App: "[Wren AI](/de/power-local-llm/wren-ai-review)",
            Plattformen: "Selbst gehostetes Paket",
            Lizenz: "Apache-2.0 Open Core, Freemium",
            "Wichtigster Unterschied": "Semantische Schicht für Agenten statt Chatfenster"
          },
          {
            App: "[Dux](/de/power-local-llm/dux-review)",
            Plattformen: "Mac und Windows",
            Lizenz: "MIT, kostenlos",
            "Wichtigster Unterschied": "Desktop-Fragen an lokale Datendateien"
          },
          {
            App: "[Kangaroo](/de/power-local-llm/kangaroo-review)",
            Plattformen: "Mac, Windows, Linux",
            Lizenz: "Proprietär, kostenpflichtig",
            "Wichtigster Unterschied": "Datenbank-Client mit KI-Assistent"
          }
        ],
        note: "SQLBot passt, wenn mehrere Personen eine gemeinsame Weboberfläche brauchen. Prüfen Sie jeweils die Lizenz."
      },
      faq: {
        id: "faq",
        title: "Häufig gestellte Fragen",
        faqs: [
          {
            q: "Ist SQLBot Open Source?",
            a: "Der Code ist öffentlich unter einer angepassten GPLv3 mit Zusatzauflagen zu Logo, Urheberhinweisen und Beiträgen."
          },
          {
            q: "Wer entwickelt es?",
            a: "Die README nennt das DataEase-Open-Source-Team; die Lizenz liegt bei FIT2CLOUD."
          },
          {
            q: "Liest es Excel-Dateien?",
            a: "Ja, Excel und CSV sind im Code als Datenquelle geführt."
          },
          {
            q: "Funktioniert es offline?",
            a: "Die README bietet ein Offline-Paket für Intranets; das Modell muss dann in diesem Netz erreichbar sein."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: "SQLBot ist eine breit angelegte, selbst gehostete Wahl, um Datenbanken in einer gemeinsamen Weboberfläche zu befragen, mit Begriffen und SQL-Beispielen zur Steuerung. Härten Sie die Installation, nutzen Sie v1.10.5 oder neuer und ein Nur-Lese-Konto, und prüfen Sie das SQL."
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[SQLBot README (English)](https://github.com/dataease/SQLBot/blob/main/docs/README.en.md) — Funktionen, Anbieter, Installationsbefehl und Standard-Login.",
          "[Licence file](https://github.com/dataease/SQLBot/blob/main/LICENSE) — Auflagen der angepassten GPLv3.",
          "[Release v1.10.4 notes](https://github.com/dataease/SQLBot/releases/tag/v1.10.4) — Sicherheitsfixes und Versionsdatum.",
          "[Model provider list in the code](https://github.com/dataease/SQLBot/blob/main/frontend/src/entity/supplier.ts) — generischer OpenAI-kompatibler Eintrag.",
          "[Docker Compose file](https://github.com/dataease/SQLBot/blob/main/docker-compose.yaml) — Ports und voreingestelltes Datenbankpasswort.",
          "[Hinweise zu v1.10.5](https://github.com/dataease/SQLBot/releases/tag/v1.10.5) — Sicherheitskorrekturen und Datum, gelesen am 1. Januar 2027.",
          "[Issue 327](https://github.com/dataease/SQLBot/issues/327) — Nutzerbericht zu einem kleinen lokalen Modell, gelesen am 1. Januar 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterführende Artikel",
        items: [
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
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Overview & Reference",
    title: "Avis SQLBot : un chat de données qui apprend vos termes",
    seoTitle: "Avis SQLBot : un chat de données qui apprend vos termes",
    intro: "SQLBot est un outil auto-hébergé de l’équipe DataEase chez FIT2CLOUD qui transforme des questions en langage courant en requêtes SQL et graphiques. Cet avis s’appuie sur le [README](https://github.com/dataease/SQLBot/blob/main/docs/README.en.md), la licence, le code et les notes de version sur GitHub.",
    metaDescription: "Avis SQLBot : chat texte-vers-SQL auto-hébergé avec graphiques, auquel vous apprenez vos termes et exemples SQL. Installation et modèles locaux.",
    twitterDescription: "Avis SQLBot : chat texte-vers-SQL auto-hébergé avec graphiques, auquel vous apprenez vos termes et exemples SQL. Installation et modèles locaux.",
    audience: "Équipes souhaitant interroger leurs bases de données sans écrire de SQL.",
    readTime: "5 min de lecture",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "sqlbot avis",
    targetKeywords: [
      "sqlbot avis",
      "sqlbot docker",
      "sqlbot mot de passe par défaut",
      "sqlbot llm local",
      "text to sql auto-hébergé",
      "chatbi open source",
      "sqlbot ou wren ai"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**SQLBot répond aux questions sur vos bases de données en SQL et en graphiques, et vous pouvez lui apprendre vos termes métier et des requêtes d’exemple.** **Vous l’hébergez et choisissez le modèle ; la commande d’une ligne du README lance le conteneur en mode privilégié avec un mot de passe admin public, renforcez les deux avant d’y mettre de vraies données.**",
    quickAnswerTop: {
      fr: {
        question: "SQLBot peut-il utiliser un modèle local ?",
        answer: "Oui, via le fournisseur générique compatible OpenAI, auquel vous donnez l’adresse de votre serveur et qui n’exige pas de clé API dans le formulaire. La liste ne propose aucun préréglage Ollama actif.",
        bullets: [
          "Fonctionne en conteneur Docker avec une interface web sur le port 8000.",
          "Se connecte aux bases courantes et aux fichiers Excel ou CSV.",
          "Utilisez la v1.10.5 ou ultérieure : ses notes listent de nombreux correctifs de sécurité."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Réponse rapide",
        anchor: "quick-answer"
      },
      {
        label: "Avant d'installer",
        anchor: "before-you-install"
      },
      {
        label: "Qu'est-ce que SQLBot ?",
        anchor: "what-is"
      },
      {
        label: "Où l’obtenir",
        anchor: "get-it"
      },
      {
        label: "Installer SQLBot",
        anchor: "setup"
      },
      {
        label: "Configuration matérielle requise",
        anchor: "hardware"
      },
      {
        label: "Prise en charge des modèles locaux",
        anchor: "local-models"
      },
      {
        label: "Exemples d’utilisation",
        anchor: "usage-examples"
      },
      {
        label: "Fonctions principales",
        anchor: "key-features"
      },
      {
        label: "Erreurs fréquentes",
        anchor: "common-mistakes"
      },
      {
        label: "À qui l’application convient",
        anchor: "who-should-use"
      },
      {
        label: "Limites à connaître",
        anchor: "limits"
      },
      {
        label: "Concurrents et alternatives",
        anchor: "vs-alternatives"
      },
      {
        label: "Questions fréquentes",
        anchor: "faq"
      },
      {
        label: "Verdict",
        anchor: "verdict"
      },
      {
        label: "Sources",
        anchor: "sources"
      },
      {
        label: "À lire aussi",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "Points clés",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "SQLBot est une interface de discussion pour vos bases : vous posez une question et obtenez résultats SQL et graphiques."
          },
          {
            type: "plain-terms",
            text: "Vous l’installez sur un serveur, reliez une base et un modèle, puis posez des questions au lieu d’écrire des requêtes."
          }
        ],
        items: [
          "Maintenance : la version v1.10.5 est datée du 31 décembre 2026.",
          "Bases prises en charge, entre autres : MySQL, PostgreSQL, SQL Server, Oracle, ClickHouse et Excel/CSV.",
          "La confidentialité dépend du modèle : un fournisseur cloud reçoit votre question et le contexte envoyé avec elle.",
          "Licence : FIT2CLOUD Open Source License, une GPLv3 modifiée avec des conditions sur le logo et le copyright."
        ],
        callouts: [
          {
            type: "note",
            text: "Non testé par nos soins : cet avis repose sur les fichiers publics du dépôt."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Avant d'installer",
        content: "**N’exposez pas le conteneur de démarrage rapide tel quel sur un réseau.**",
        items: [
          "Privilèges : la [commande du README](https://github.com/dataease/SQLBot/blob/main/docs/README.en.md) démarre le conteneur avec `--privileged=true`, donc avec un large accès à l’hôte.",
          "Connexion : la même page publie l’utilisateur admin et le mot de passe SQLBot@123456. Changez-le dès la première connexion.",
          "Base interne : le [fichier Compose](https://github.com/dataease/SQLBot/blob/main/docker-compose.yaml) en prédéfinit aussi le mot de passe et vous impose votre propre SECRET_KEY.",
          "Accès aux données : utilisez un compte en lecture seule, car c’est un modèle qui écrit les requêtes."
        ]
      },
      overview: {
        id: "what-is",
        title: "Qu'est-ce que SQLBot ?",
        content: [
          "**SQLBot combine modèle de langage et recherche pour produire du SQL.** Le README décrit des espaces de travail isolés, des droits fins sur les données, un lexique métier et des exemples SQL pour corriger les réponses.",
          "Il peut être intégré dans d’autres pages ou appelé via MCP depuis n8n, Dify ou MaxKB."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Où l’obtenir",
        content: [
          "**Installation par conteneur Docker, application 1Panel ou paquet hors ligne.**"
        ],
        columns: [
          "Option",
          "Comment l’obtenir"
        ],
        rows: [
          {
            Option: "Prérequis",
            "Comment l’obtenir": "Un serveur Linux avec Docker, selon le README"
          },
          {
            Option: "Installation",
            "Comment l’obtenir": "Une commande `docker run`, Docker Compose ou la boutique 1Panel"
          },
          {
            Option: "Prix",
            "Comment l’obtenir": "Code utilisable gratuitement selon sa licence ; licence commerciale sur demande à FIT2CLOUD"
          },
          {
            Option: "Site web",
            "Comment l’obtenir": "[sqlbot.org](https://sqlbot.org/)"
          },
          {
            Option: "Code source",
            "Comment l’obtenir": "[GitHub](https://github.com/dataease/SQLBot)"
          }
        ],
        note: "La commande du README publie les ports 8000 (web) et 8001."
      },
      setup: {
        id: "setup",
        title: "Installer SQLBot",
        content: [
          "**La voie du README demande un serveur Linux avec Docker.**"
        ],
        numberedItems: [
          "Préparez un serveur Linux et installez Docker.",
          "Lancez SQLBot avec la commande `docker run` du [README](https://github.com/dataease/SQLBot/blob/main/docs/README.en.md), ou avec Docker Compose après avoir défini votre propre `SECRET_KEY` dans `.env`.",
          "Ouvrez `http://<IP du serveur>:8000/` et connectez-vous en admin avec le mot de passe publié.",
          "Changez ce mot de passe immédiatement.",
          "Ajoutez un modèle de langage dans les réglages.",
          "Connectez une source de données avec un compte en lecture seule et posez une première question."
        ]
      },
      hardware: {
        id: "hardware",
        title: "Configuration matérielle requise",
        content: [
          "**Le README demande un serveur Linux avec Docker et ne donne aucun chiffre de processeur, de mémoire ou de carte graphique.**"
        ],
        items: [
          "Un modèle local a besoin de sa propre mémoire en plus, selon le modèle choisi."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Prise en charge des modèles locaux",
        content: [
          "**Un modèle local se branche via le fournisseur générique compatible OpenAI.**"
        ],
        items: [
          "La [liste des fournisseurs dans le code](https://github.com/dataease/SQLBot/blob/main/frontend/src/entity/supplier.ts) ne contient aucun préréglage actif pour Ollama ou vLLM.",
          "Saisissez l’adresse de votre serveur ; le formulaire n’exige pas de clé API pour ce fournisseur.",
          "Dans le conteneur, `127.0.0.1` désigne le conteneur lui-même : utilisez une adresse joignable depuis celui-ci."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemples d’utilisation",
        items: [
          "**Interroger en langage courant :** par exemple les ventes mensuelles par région sous forme de graphique.",
          "**Apprendre votre vocabulaire :** ajoutez des termes métier et des exemples SQL pour que les questions suivantes suivent vos définitions.",
          "**Réutiliser ailleurs :** intégrez le chat dans une page web, ou appelez-le par MCP depuis des outils comme n8n, Dify ou MaxKB."
        ]
      },
      features: {
        id: "key-features",
        title: "Fonctions principales",
        content: [
          "**Ces fonctions proviennent du README.**"
        ],
        items: [
          "**Questions en langage courant** converties en SQL, tableaux et graphiques.",
          "**Sources de données** : bases relationnelles, moteurs analytiques, Elasticsearch, Excel/CSV.",
          "**Aides à la précision** : prompts personnalisés, lexique et exemples SQL.",
          "**Droits** par espace de travail et au niveau des données.",
          "**Intégration** web et serveur MCP."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs fréquentes",
        items: [
          "**Garder le mot de passe par défaut.** Il figure dans le README public.",
          "**Lancer Compose sans `SECRET_KEY`.** Le fichier Compose s’arrête avec un message tant qu’elle n’est pas définie.",
          "**Saisir `127.0.0.1` pour un modèle sur l’hôte.** Le conteneur ne l’atteint pas ainsi.",
          "**Utiliser un très petit modèle.** Dans un [signalement d’utilisateur](https://github.com/dataease/SQLBot/issues/327) avec `qwen3:4b`, la réponse n’a pas pu être analysée ; une réponse à l’issue conseillait un modèle plus grand.",
          "**Rester sur une ancienne version.** Passez à la v1.10.5 ou plus."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "À qui l’application convient",
        items: [
          "**Équipes data** voulant rendre leurs collègues autonomes sur les questions simples.",
          "**Organisations** qui exigent l’outil sur leur serveur.",
          "**Développeurs** ajoutant des réponses issues des bases à une autre application."
        ]
      },
      whoShouldNotUse: {
        id: "limits",
        title: "Limites à connaître",
        items: [
          "**Le SQL généré peut être faux.** Vérifiez les résultats importants.",
          "**Pas de préréglage Ollama.** Les serveurs locaux passent par l’entrée générique compatible OpenAI.",
          "**Correctifs de sécurité récents.** Les [notes de la v1.10.5](https://github.com/dataease/SQLBot/releases/tag/v1.10.5) listent des correctifs pour l’accès aux conversations d’autrui, un contournement de l’authentification, la lecture de fichiers du serveur via les paramètres de connexion et un contournement du contrôle SQL en lecture seule ; n’exécutez pas de version plus ancienne.",
          "**Conditions de licence.** Le logo et les mentions de copyright de SQLBot ne doivent pas être retirés, et les œuvres dérivées suivent la GPLv3."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Concurrents et alternatives",
        columns: [
          "Application",
          "Plateformes",
          "Licence",
          "Différence principale"
        ],
        rows: [
          {
            Application: "[Chat2DB](/fr/power-local-llm/chat2db-review)",
            Plateformes: "Bureau et auto-hébergé",
            Licence: "Apache 2.0 modifiée, code consultable, freemium",
            "Différence principale": "Client de bases de données avec IA"
          },
          {
            Application: "[Wren AI](/fr/power-local-llm/wren-ai-review)",
            Plateformes: "Paquet auto-hébergé",
            Licence: "Apache-2.0 open core, freemium",
            "Différence principale": "Couche sémantique pour agents, sans écran de chat"
          },
          {
            Application: "[Dux](/fr/power-local-llm/dux-review)",
            Plateformes: "Mac et Windows",
            Licence: "MIT, gratuit",
            "Différence principale": "Questions sur des fichiers locaux au bureau"
          },
          {
            Application: "[Kangaroo](/fr/power-local-llm/kangaroo-review)",
            Plateformes: "Mac, Windows, Linux",
            Licence: "Propriétaire, payant",
            "Différence principale": "Client de bases avec assistant IA"
          }
        ],
        note: "Choisissez SQLBot si plusieurs personnes ont besoin d’une interface web commune. Vérifiez chaque licence."
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "SQLBot est-il open source ?",
            a: "Le code est public sous une GPLv3 modifiée, avec des conditions sur le logo, les mentions et les contributions."
          },
          {
            q: "Qui le développe ?",
            a: "Le README cite l’équipe open source DataEase ; la licence est détenue par FIT2CLOUD."
          },
          {
            q: "Lit-il les fichiers Excel ?",
            a: "Oui, Excel et CSV figurent parmi les sources dans le code."
          },
          {
            q: "Fonctionne-t-il hors ligne ?",
            a: "Le README propose un paquet hors ligne pour intranet ; le modèle doit alors être joignable dans ce réseau."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "SQLBot est une option auto-hébergée complète pour interroger des bases de données dans une interface web partagée, avec des termes et des exemples SQL pour guider les réponses. Durcissez l’installation, utilisez la v1.10.5 ou plus et un compte en lecture seule, et vérifiez le SQL."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[SQLBot README (English)](https://github.com/dataease/SQLBot/blob/main/docs/README.en.md) — fonctions, fournisseurs, commande et identifiant par défaut.",
          "[Licence file](https://github.com/dataease/SQLBot/blob/main/LICENSE) — conditions de la GPLv3 modifiée.",
          "[Release v1.10.4 notes](https://github.com/dataease/SQLBot/releases/tag/v1.10.4) — correctifs de sécurité et date de version.",
          "[Model provider list in the code](https://github.com/dataease/SQLBot/blob/main/frontend/src/entity/supplier.ts) — entrée générique compatible OpenAI.",
          "[Docker Compose file](https://github.com/dataease/SQLBot/blob/main/docker-compose.yaml) — ports et mot de passe de base prédéfini.",
          "[Notes de la v1.10.5](https://github.com/dataease/SQLBot/releases/tag/v1.10.5) — correctifs de sécurité et date, lu le 1er janvier 2027.",
          "[Issue 327](https://github.com/dataease/SQLBot/issues/327) — signalement sur un petit modèle local, lu le 1er janvier 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "À lire aussi",
        items: [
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
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Overview & Reference",
    title: "Reseña SQLBot: chat de datos que aprende tus términos",
    seoTitle: "Reseña SQLBot: chat de datos que aprende tus términos",
    intro: "SQLBot es una herramienta autoalojada del equipo DataEase de FIT2CLOUD que convierte preguntas en lenguaje corriente en consultas SQL y gráficos. Esta reseña se basa en el [README](https://github.com/dataease/SQLBot/blob/main/docs/README.en.md), la licencia, el código y las notas de versión en GitHub.",
    metaDescription: "Reseña de SQLBot: chat de texto a SQL autoalojado, con gráficos, al que enseñas tus términos y ejemplos SQL. Instalación y modelos locales.",
    twitterDescription: "Reseña de SQLBot: chat de texto a SQL autoalojado, con gráficos, al que enseñas tus términos y ejemplos SQL. Instalación y modelos locales.",
    audience: "Equipos que quieren consultar sus bases de datos sin escribir SQL.",
    readTime: "5 min de lectura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "sqlbot análisis",
    targetKeywords: [
      "sqlbot análisis",
      "sqlbot docker",
      "sqlbot contraseña por defecto",
      "sqlbot llm local",
      "texto a sql autoalojado",
      "chatbi código abierto",
      "sqlbot o wren ai"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**SQLBot responde preguntas sobre tus bases de datos con SQL y gráficos, y puedes enseñarle tus términos de negocio y consultas de ejemplo.** **Lo alojas tú y eliges el modelo; el comando de una línea del README arranca el contenedor en modo privilegiado con una contraseña de admin publicada, así que endurece ambas cosas antes de usar datos reales.**",
    quickAnswerTop: {
      es: {
        question: "¿SQLBot puede usar un modelo local?",
        answer: "Sí, mediante el proveedor genérico compatible con OpenAI, al que indicas la dirección de tu servidor y que no exige clave API en el formulario. La lista no tiene un ajuste predefinido de Ollama activo.",
        bullets: [
          "Funciona como contenedor Docker con interfaz web en el puerto 8000.",
          "Se conecta a bases de datos habituales y a archivos Excel o CSV.",
          "Usa la v1.10.5 o posterior: sus notas recogen muchas correcciones de seguridad."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Respuesta rápida",
        anchor: "quick-answer"
      },
      {
        label: "Antes de instalar",
        anchor: "before-you-install"
      },
      {
        label: "¿Qué es SQLBot?",
        anchor: "what-is"
      },
      {
        label: "Cómo conseguirlo",
        anchor: "get-it"
      },
      {
        label: "Cómo instalar SQLBot",
        anchor: "setup"
      },
      {
        label: "Requisitos de hardware",
        anchor: "hardware"
      },
      {
        label: "Compatibilidad con modelos locales",
        anchor: "local-models"
      },
      {
        label: "Ejemplos de uso",
        anchor: "usage-examples"
      },
      {
        label: "Funciones principales",
        anchor: "key-features"
      },
      {
        label: "Errores frecuentes",
        anchor: "common-mistakes"
      },
      {
        label: "Para quién es",
        anchor: "who-should-use"
      },
      {
        label: "Límites a tener en cuenta",
        anchor: "limits"
      },
      {
        label: "Competidores y alternativas",
        anchor: "vs-alternatives"
      },
      {
        label: "Preguntas frecuentes",
        anchor: "faq"
      },
      {
        label: "Veredicto",
        anchor: "verdict"
      },
      {
        label: "Fuentes",
        anchor: "sources"
      },
      {
        label: "Lecturas relacionadas",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "Puntos clave",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "SQLBot es un chat para tus bases de datos: preguntas en lenguaje normal y recibes resultados SQL y gráficos."
          },
          {
            type: "plain-terms",
            text: "Lo instalas en un servidor, conectas una base y un modelo, y escribes preguntas en lugar de consultas."
          }
        ],
        items: [
          "Mantenimiento: la versión v1.10.5 está fechada el 31 de diciembre de 2026.",
          "Bases de datos como MySQL, PostgreSQL, SQL Server, Oracle, ClickHouse y Excel/CSV.",
          "La privacidad depende del modelo: un proveedor en la nube recibe tu pregunta y el contexto que SQLBot envía con ella.",
          "Licencia: FIT2CLOUD Open Source License, una GPLv3 modificada con condiciones sobre logotipo y copyright."
        ],
        callouts: [
          {
            type: "note",
            text: "Sin pruebas propias: esta reseña se basa en los archivos públicos del repositorio."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar",
        content: "**No expongas a la red el contenedor del arranque rápido tal cual.**",
        items: [
          "Privilegios: el [comando del README](https://github.com/dataease/SQLBot/blob/main/docs/README.en.md) inicia el contenedor con `--privileged=true`, con amplio acceso al equipo anfitrión.",
          "Acceso: la misma página publica el usuario admin y la contraseña SQLBot@123456. Cámbiala al primer inicio.",
          "Base interna: el [archivo Compose](https://github.com/dataease/SQLBot/blob/main/docker-compose.yaml) también trae una contraseña y exige que definas tu SECRET_KEY.",
          "Acceso a datos: usa una cuenta de solo lectura, porque las consultas las escribe un modelo."
        ]
      },
      overview: {
        id: "what-is",
        title: "¿Qué es SQLBot?",
        content: [
          "**SQLBot combina un modelo de lenguaje con recuperación para generar SQL.** El README describe espacios de trabajo aislados, permisos finos sobre datos, un glosario y ejemplos SQL para corregir respuestas.",
          "Puede incrustarse en otras páginas o invocarse por MCP desde n8n, Dify o MaxKB."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Cómo conseguirlo",
        content: [
          "**Se instala como contenedor Docker, app de 1Panel o paquete sin conexión.**"
        ],
        columns: [
          "Opción",
          "Cómo conseguirlo"
        ],
        rows: [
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
            "Cómo conseguirlo": "[sqlbot.org](https://sqlbot.org/)"
          },
          {
            "Opción": "Código fuente",
            "Cómo conseguirlo": "[GitHub](https://github.com/dataease/SQLBot)"
          }
        ],
        note: "El comando del README publica los puertos 8000 (web) y 8001."
      },
      setup: {
        id: "setup",
        title: "Cómo instalar SQLBot",
        content: [
          "**La vía del README pide un servidor Linux con Docker.**"
        ],
        numberedItems: [
          "Prepara un servidor Linux e instala Docker.",
          "Arranca SQLBot con el comando `docker run` del [README](https://github.com/dataease/SQLBot/blob/main/docs/README.en.md) o con Docker Compose tras definir tu propia `SECRET_KEY` en `.env`.",
          "Abre `http://<IP del servidor>:8000/` y entra como admin con la contraseña publicada.",
          "Cambia esa contraseña de inmediato.",
          "Añade un modelo de lenguaje en los ajustes.",
          "Conecta una fuente de datos con una cuenta de solo lectura y haz una primera pregunta."
        ]
      },
      hardware: {
        id: "hardware",
        title: "Requisitos de hardware",
        content: [
          "**El README pide un servidor Linux con Docker y no da cifras de CPU, memoria ni tarjeta gráfica.**"
        ],
        items: [
          "Un modelo local necesita además su propia memoria, según el que elijas."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Compatibilidad con modelos locales",
        content: [
          "**Un modelo local se conecta mediante el proveedor genérico compatible con OpenAI.**"
        ],
        items: [
          "La [lista de proveedores del código](https://github.com/dataease/SQLBot/blob/main/frontend/src/entity/supplier.ts) no tiene ningún ajuste predefinido activo para Ollama ni vLLM.",
          "Escribe la dirección de tu servidor; el formulario no exige clave de API para este proveedor.",
          "Dentro del contenedor, `127.0.0.1` es el propio contenedor: usa una dirección que este pueda alcanzar."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Ejemplos de uso",
        items: [
          "**Preguntar en lenguaje corriente:** por ejemplo, ventas mensuales por región en un gráfico.",
          "**Enseñar tu vocabulario:** añade términos de negocio y ejemplos SQL para que las siguientes preguntas sigan tus definiciones.",
          "**Reutilizarlo:** incrusta el chat en una web o llámalo por MCP desde herramientas como n8n, Dify o MaxKB."
        ]
      },
      features: {
        id: "key-features",
        title: "Funciones principales",
        content: [
          "**Estas funciones proceden del README.**"
        ],
        items: [
          "**Preguntas en lenguaje normal** convertidas en SQL, tablas y gráficos.",
          "**Fuentes de datos**: bases relacionales, motores analíticos, Elasticsearch y Excel/CSV.",
          "**Ayudas de precisión** como prompts propios, glosario y ejemplos SQL.",
          "**Permisos** por espacio de trabajo y a nivel de datos.",
          "**Integración** web y servidor MCP."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores frecuentes",
        items: [
          "**Conservar la contraseña por defecto.** Está en el README público.",
          "**Arrancar Compose sin `SECRET_KEY`.** El archivo Compose se detiene con un aviso hasta que la definas.",
          "**Poner `127.0.0.1` para un modelo en el host.** El contenedor no lo alcanza así.",
          "**Usar un modelo muy pequeño.** En un [informe de un usuario](https://github.com/dataease/SQLBot/issues/327) con `qwen3:4b` la respuesta no se pudo interpretar, y una respuesta en la incidencia sugirió un modelo mayor.",
          "**Quedarse en una versión antigua.** Actualiza a la v1.10.5 o posterior."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quién es",
        items: [
          "**Equipos de datos** que quieren que otros resuelvan preguntas sencillas solos.",
          "**Organizaciones** que necesitan la herramienta en su servidor.",
          "**Desarrolladores** que quieren añadir respuestas de bases de datos a otra app."
        ]
      },
      whoShouldNotUse: {
        id: "limits",
        title: "Límites a tener en cuenta",
        items: [
          "**El SQL generado puede fallar.** Revisa los resultados importantes.",
          "**Sin ajuste predefinido para Ollama.** Los servidores locales pasan por la entrada genérica compatible con OpenAI.",
          "**Correcciones de seguridad recientes.** Las [notas de la v1.10.5](https://github.com/dataease/SQLBot/releases/tag/v1.10.5) recogen arreglos para el acceso a chats ajenos, una elusión de la autenticación, la lectura de archivos del servidor mediante ajustes de conexión y una elusión del control SQL de solo lectura; no ejecutes versiones anteriores.",
          "**Condiciones de licencia.** No puedes quitar el logotipo ni los avisos de copyright de SQLBot, y las obras derivadas siguen la GPLv3."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Competidores y alternativas",
        columns: [
          "Aplicación",
          "Plataformas",
          "Licencia",
          "Diferencia principal"
        ],
        rows: [
          {
            "Aplicación": "[Chat2DB](/es/power-local-llm/chat2db-review)",
            Plataformas: "Escritorio y autoalojado",
            Licencia: "Apache 2.0 modificada, código visible, freemium",
            "Diferencia principal": "Cliente de bases de datos con IA"
          },
          {
            "Aplicación": "[Wren AI](/es/power-local-llm/wren-ai-review)",
            Plataformas: "Paquete autoalojado",
            Licencia: "Apache-2.0 open core, freemium",
            "Diferencia principal": "Capa semántica para agentes, sin pantalla de chat"
          },
          {
            "Aplicación": "[Dux](/es/power-local-llm/dux-review)",
            Plataformas: "Mac y Windows",
            Licencia: "MIT, gratis",
            "Diferencia principal": "Preguntas sobre archivos locales en el escritorio"
          },
          {
            "Aplicación": "[Kangaroo](/es/power-local-llm/kangaroo-review)",
            Plataformas: "Mac, Windows, Linux",
            Licencia: "Propietaria, de pago",
            "Diferencia principal": "Cliente de bases con asistente de IA"
          }
        ],
        note: "Elige SQLBot si varias personas necesitan una interfaz web común. Revisa cada licencia."
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿SQLBot es de código abierto?",
            a: "El código es público bajo una GPLv3 modificada con condiciones sobre logotipo, copyright y contribuciones."
          },
          {
            q: "¿Quién lo desarrolla?",
            a: "El README cita al equipo de código abierto DataEase; la licencia es de FIT2CLOUD."
          },
          {
            q: "¿Lee archivos Excel?",
            a: "Sí, Excel y CSV figuran como fuente de datos en el código."
          },
          {
            q: "¿Funciona sin conexión?",
            a: "El README ofrece un paquete sin conexión para intranet; el modelo debe ser accesible dentro de esa red."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "SQLBot es una opción autoalojada amplia para preguntar a bases de datos desde una interfaz web compartida, con términos y ejemplos SQL que orientan las respuestas. Endurece la instalación, usa la v1.10.5 o posterior y una cuenta de solo lectura, y revisa el SQL."
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[SQLBot README (English)](https://github.com/dataease/SQLBot/blob/main/docs/README.en.md) — funciones, proveedores, comando y acceso por defecto.",
          "[Licence file](https://github.com/dataease/SQLBot/blob/main/LICENSE) — condiciones de la GPLv3 modificada.",
          "[Release v1.10.4 notes](https://github.com/dataease/SQLBot/releases/tag/v1.10.4) — correcciones de seguridad y fecha de versión.",
          "[Model provider list in the code](https://github.com/dataease/SQLBot/blob/main/frontend/src/entity/supplier.ts) — entrada genérica compatible con OpenAI.",
          "[Docker Compose file](https://github.com/dataease/SQLBot/blob/main/docker-compose.yaml) — puertos y contraseña de base predefinida.",
          "[Notas de la v1.10.5](https://github.com/dataease/SQLBot/releases/tag/v1.10.5) — correcciones de seguridad y fecha, leído el 1 de enero de 2027.",
          "[Incidencia 327](https://github.com/dataease/SQLBot/issues/327) — informe sobre un modelo local pequeño, leído el 1 de enero de 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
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
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Overview & Reference",
    title: "Análise SQLBot: chat de dados que aprende seus termos",
    seoTitle: "Análise SQLBot: chat de dados que aprende seus termos",
    intro: "O SQLBot é uma ferramenta auto-hospedada da equipe DataEase, da FIT2CLOUD, que transforma perguntas em linguagem comum em consultas SQL e gráficos. Esta análise se baseia no [README](https://github.com/dataease/SQLBot/blob/main/docs/README.en.md), na licença, no código e nas notas de versão no GitHub.",
    metaDescription: "Análise do SQLBot: chat de texto para SQL auto-hospedado, com gráficos, ao qual você ensina seus termos e exemplos SQL. Instalação e modelos locais.",
    twitterDescription: "Análise do SQLBot: chat de texto para SQL auto-hospedado, com gráficos, ao qual você ensina seus termos e exemplos SQL. Instalação e modelos locais.",
    audience: "Equipes que querem consultar os próprios bancos de dados sem escrever SQL.",
    readTime: "5 min de leitura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "sqlbot análise",
    targetKeywords: [
      "sqlbot análise",
      "sqlbot docker",
      "sqlbot senha padrão",
      "sqlbot llm local",
      "texto para sql auto-hospedado",
      "chatbi código aberto",
      "sqlbot ou wren ai"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**O SQLBot responde perguntas sobre seus bancos de dados com SQL e gráficos, e você pode ensinar a ele seus termos de negócio e consultas de exemplo.** **Você o hospeda e escolhe o modelo; o comando de uma linha do README sobe o contêiner em modo privilegiado com uma senha de admin publicada, então reforce os dois antes de usar dados reais.**",
    quickAnswerTop: {
      pt: {
        question: "O SQLBot usa modelo local?",
        answer: "Sim, pelo provedor genérico compatível com OpenAI, no qual você informa o endereço do seu servidor e que não exige chave de API no formulário. A lista não tem uma predefinição ativa do Ollama.",
        bullets: [
          "Roda como contêiner Docker com interface web na porta 8000.",
          "Conecta-se a bancos comuns e a arquivos Excel ou CSV.",
          "Use a v1.10.5 ou mais nova: as notas listam muitas correções de segurança."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Resposta rápida",
        anchor: "quick-answer"
      },
      {
        label: "Antes de instalar",
        anchor: "before-you-install"
      },
      {
        label: "O que é o SQLBot?",
        anchor: "what-is"
      },
      {
        label: "Como obter",
        anchor: "get-it"
      },
      {
        label: "Como instalar o SQLBot",
        anchor: "setup"
      },
      {
        label: "Requisitos de hardware",
        anchor: "hardware"
      },
      {
        label: "Suporte a modelos locais",
        anchor: "local-models"
      },
      {
        label: "Exemplos de uso",
        anchor: "usage-examples"
      },
      {
        label: "Principais funções",
        anchor: "key-features"
      },
      {
        label: "Erros comuns",
        anchor: "common-mistakes"
      },
      {
        label: "Para quem é",
        anchor: "who-should-use"
      },
      {
        label: "Limites a conhecer",
        anchor: "limits"
      },
      {
        label: "Concorrentes e alternativas",
        anchor: "vs-alternatives"
      },
      {
        label: "Perguntas frequentes",
        anchor: "faq"
      },
      {
        label: "Veredito",
        anchor: "verdict"
      },
      {
        label: "Fontes",
        anchor: "sources"
      },
      {
        label: "Leitura relacionada",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "Pontos principais",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "O SQLBot é um chat para seus bancos de dados: você pergunta em linguagem comum e recebe resultados SQL e gráficos."
          },
          {
            type: "plain-terms",
            text: "Você instala em um servidor, conecta um banco e um modelo e digita perguntas em vez de escrever consultas."
          }
        ],
        items: [
          "Manutenção: a versão v1.10.5 é datada de 31 de dezembro de 2026.",
          "Bancos como MySQL, PostgreSQL, SQL Server, Oracle, ClickHouse e Excel/CSV.",
          "A privacidade depende do modelo: um provedor na nuvem recebe sua pergunta e o contexto que o SQLBot envia junto.",
          "Licença: FIT2CLOUD Open Source License, uma GPLv3 modificada com condições sobre logotipo e copyright."
        ],
        callouts: [
          {
            type: "note",
            text: "Sem teste prático próprio: esta análise se baseia nos arquivos públicos do repositório."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar",
        content: "**Não exponha à rede o contêiner do início rápido do jeito que está.**",
        items: [
          "Privilégios: o [comando do README](https://github.com/dataease/SQLBot/blob/main/docs/README.en.md) inicia o contêiner com `--privileged=true`, com amplo acesso ao host.",
          "Login: a mesma página publica o usuário admin com a senha SQLBot@123456. Troque no primeiro acesso.",
          "Banco interno: o [arquivo Compose](https://github.com/dataease/SQLBot/blob/main/docker-compose.yaml) também define uma senha e exige que você crie sua SECRET_KEY.",
          "Acesso aos dados: use uma conta somente leitura, pois quem escreve as consultas é um modelo."
        ]
      },
      overview: {
        id: "what-is",
        title: "O que é o SQLBot?",
        content: [
          "**O SQLBot combina modelo de linguagem e recuperação para gerar SQL.** O README descreve espaços de trabalho isolados, permissões detalhadas de dados, um glossário e exemplos de SQL para corrigir respostas.",
          "Ele pode ser incorporado a outras páginas ou chamado por MCP a partir de n8n, Dify ou MaxKB."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Como obter",
        content: [
          "**A instalação é via contêiner Docker, app do 1Panel ou pacote offline.**"
        ],
        columns: [
          "Opção",
          "Como obter"
        ],
        rows: [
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
            "Como obter": "[sqlbot.org](https://sqlbot.org/)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[GitHub](https://github.com/dataease/SQLBot)"
          }
        ],
        note: "O comando do README publica as portas 8000 (web) e 8001."
      },
      setup: {
        id: "setup",
        title: "Como instalar o SQLBot",
        content: [
          "**O caminho do README pede um servidor Linux com Docker.**"
        ],
        numberedItems: [
          "Prepare um servidor Linux e instale o Docker.",
          "Inicie o SQLBot com o comando `docker run` do [README](https://github.com/dataease/SQLBot/blob/main/docs/README.en.md) ou com Docker Compose, depois de definir sua própria `SECRET_KEY` no `.env`.",
          "Abra `http://<IP do servidor>:8000/` e entre como admin com a senha publicada.",
          "Troque essa senha imediatamente.",
          "Adicione um modelo de linguagem nas configurações.",
          "Conecte uma fonte de dados com uma conta somente leitura e faça a primeira pergunta."
        ]
      },
      hardware: {
        id: "hardware",
        title: "Requisitos de hardware",
        content: [
          "**O README pede um servidor Linux com Docker e não informa CPU, memória ou placa de vídeo.**"
        ],
        items: [
          "Um modelo local precisa de memória própria além disso, conforme o modelo escolhido."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Suporte a modelos locais",
        content: [
          "**Um modelo local se conecta pelo provedor genérico compatível com OpenAI.**"
        ],
        items: [
          "A [lista de provedores no código](https://github.com/dataease/SQLBot/blob/main/frontend/src/entity/supplier.ts) não tem predefinição ativa para Ollama nem vLLM.",
          "Informe o endereço do seu servidor; o formulário não exige chave de API para esse provedor.",
          "Dentro do contêiner, `127.0.0.1` é o próprio contêiner: use um endereço que ele alcance."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemplos de uso",
        items: [
          "**Perguntar em linguagem comum:** por exemplo, vendas mensais por região em um gráfico.",
          "**Ensinar seu vocabulário:** adicione termos de negócio e exemplos de SQL para que as próximas perguntas sigam suas definições.",
          "**Reaproveitar:** incorpore o chat em uma página ou chame-o por MCP a partir de ferramentas como n8n, Dify ou MaxKB."
        ]
      },
      features: {
        id: "key-features",
        title: "Principais funções",
        content: [
          "**Estas funções vêm do README.**"
        ],
        items: [
          "**Perguntas em linguagem comum** viram SQL, tabelas e gráficos.",
          "**Fontes de dados**: bancos relacionais, motores analíticos, Elasticsearch e Excel/CSV.",
          "**Ajudas de precisão** como prompts próprios, glossário e exemplos de SQL.",
          "**Permissões** por espaço de trabalho e no nível dos dados.",
          "**Integração** web e servidor MCP."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        items: [
          "**Manter a senha padrão.** Ela está no README público.",
          "**Subir o Compose sem `SECRET_KEY`.** O arquivo Compose para com um aviso até você definir uma.",
          "**Informar `127.0.0.1` para um modelo no host.** O contêiner não o alcança assim.",
          "**Usar um modelo muito pequeno.** Em um [relato de usuário](https://github.com/dataease/SQLBot/issues/327) com `qwen3:4b` a resposta não pôde ser interpretada, e um comentário sugeriu um modelo maior.",
          "**Ficar em versão antiga.** Atualize para a v1.10.5 ou mais nova."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quem é",
        items: [
          "**Equipes de dados** que querem dar autonomia em perguntas simples.",
          "**Organizações** que precisam da ferramenta no próprio servidor.",
          "**Desenvolvedores** que querem levar respostas do banco para outro app."
        ]
      },
      whoShouldNotUse: {
        id: "limits",
        title: "Limites a conhecer",
        items: [
          "**O SQL gerado pode estar errado.** Confira resultados importantes.",
          "**Sem predefinição para Ollama.** Servidores locais passam pela entrada genérica compatível com OpenAI.",
          "**Correções de segurança recentes.** As [notas da v1.10.5](https://github.com/dataease/SQLBot/releases/tag/v1.10.5) listam correções para acesso a conversas alheias, um desvio de autenticação, leitura de arquivos do servidor via parâmetros de conexão e um desvio da checagem de SQL somente leitura; não use versões anteriores.",
          "**Condições da licença.** Não é permitido remover o logotipo nem os avisos de copyright do SQLBot, e obras derivadas seguem a GPLv3."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Concorrentes e alternativas",
        columns: [
          "Aplicativo",
          "Plataformas",
          "Licença",
          "Principal diferença"
        ],
        rows: [
          {
            Aplicativo: "[Chat2DB](/pt/power-local-llm/chat2db-review)",
            Plataformas: "Desktop e auto-hospedado",
            "Licença": "Apache 2.0 modificada, código visível, freemium",
            "Principal diferença": "Cliente de banco de dados com IA"
          },
          {
            Aplicativo: "[Wren AI](/pt/power-local-llm/wren-ai-review)",
            Plataformas: "Pacote auto-hospedado",
            "Licença": "Apache-2.0 open core, freemium",
            "Principal diferença": "Camada semântica para agentes, sem tela de chat"
          },
          {
            Aplicativo: "[Dux](/pt/power-local-llm/dux-review)",
            Plataformas: "Mac e Windows",
            "Licença": "MIT, grátis",
            "Principal diferença": "Perguntas sobre arquivos locais no desktop"
          },
          {
            Aplicativo: "[Kangaroo](/pt/power-local-llm/kangaroo-review)",
            Plataformas: "Mac, Windows, Linux",
            "Licença": "Proprietário, pago",
            "Principal diferença": "Cliente de banco com assistente de IA"
          }
        ],
        note: "Escolha o SQLBot se várias pessoas precisam de uma interface web comum. Confira cada licença."
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "O SQLBot é de código aberto?",
            a: "O código é público sob uma GPLv3 modificada, com condições sobre logotipo, avisos de direitos e contribuições."
          },
          {
            q: "Quem desenvolve?",
            a: "O README cita a equipe de código aberto DataEase; a licença pertence à FIT2CLOUD."
          },
          {
            q: "Lê arquivos Excel?",
            a: "Sim, Excel e CSV aparecem como fonte de dados no código."
          },
          {
            q: "Funciona offline?",
            a: "O README oferece um pacote offline para intranet; o modelo precisa estar acessível nessa rede."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: "O SQLBot é uma opção auto-hospedada abrangente para perguntar a bancos de dados em uma interface web compartilhada, com termos e exemplos SQL para guiar as respostas. Endureça a instalação, use a v1.10.5 ou mais nova e uma conta somente leitura, e confira o SQL."
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[SQLBot README (English)](https://github.com/dataease/SQLBot/blob/main/docs/README.en.md) — recursos, provedores, comando e login padrão.",
          "[Licence file](https://github.com/dataease/SQLBot/blob/main/LICENSE) — condições da GPLv3 modificada.",
          "[Release v1.10.4 notes](https://github.com/dataease/SQLBot/releases/tag/v1.10.4) — correções de segurança e data da versão.",
          "[Model provider list in the code](https://github.com/dataease/SQLBot/blob/main/frontend/src/entity/supplier.ts) — entrada genérica compatível com OpenAI.",
          "[Docker Compose file](https://github.com/dataease/SQLBot/blob/main/docker-compose.yaml) — portas e senha predefinida do banco.",
          "[Notas da v1.10.5](https://github.com/dataease/SQLBot/releases/tag/v1.10.5) — correções de segurança e data, lido em 1º de janeiro de 2027.",
          "[Issue 327](https://github.com/dataease/SQLBot/issues/327) — relato sobre um modelo local pequeno, lido em 1º de janeiro de 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leitura relacionada",
        items: [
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
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Overview & Reference",
    title: "SQLBotレビュー：用語を教えられるDBチャット",
    seoTitle: "SQLBotレビュー：用語を教えられるDBチャット",
    intro: "SQLBotはFIT2CLOUDのDataEaseチームによる自前運用ツールで、普段の言葉の質問をSQLクエリとグラフに変換します。本レビューはGitHub上の[README](https://github.com/dataease/SQLBot/blob/main/docs/README.en.md)、ライセンス、コード、リリースノートに基づきます。",
    metaDescription: "SQLBotレビュー：自社の用語やSQL例を教えられる、自前運用のtext-to-SQLチャット。グラフ表示、導入手順、ローカルモデルの接続を解説します。",
    twitterDescription: "SQLBotレビュー：自社の用語やSQL例を教えられる、自前運用のtext-to-SQLチャット。グラフ表示、導入手順、ローカルモデルの接続を解説します。",
    audience: "SQLを書かずに自社のデータベースへ質問したいチーム。",
    readTime: "5分で読める",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "sqlbot レビュー",
    targetKeywords: [
      "sqlbot レビュー",
      "sqlbot docker",
      "sqlbot 初期パスワード",
      "sqlbot ローカルLLM",
      "text to sql セルフホスト",
      "chatbi オープンソース",
      "sqlbot wren ai 違い"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**SQLBotはデータベースへの質問にSQLとグラフで答え、業務用語や例となるクエリを教えられます。** **自前で運用しモデルを選べますが、READMEの1行コマンドはコンテナを特権モードで、公開済みの管理者パスワードのまま起動するため、実データを入れる前に両方を見直してください。**",
    quickAnswerTop: {
      ja: {
        question: "SQLBotはローカルモデルを使えますか",
        answer: "はい。汎用のOpenAI互換プロバイダーに自分のサーバーのアドレスを指定します。入力画面でAPIキーは必須ではありません。一覧に有効なOllama専用の項目はありません。",
        bullets: [
          "Dockerコンテナで動き、Web画面はポート8000です。",
          "一般的なデータベースとExcel・CSVファイルに接続します。",
          "v1.10.5以降を使ってください。多数のセキュリティ修正が記載されています。"
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "簡潔な回答",
        anchor: "quick-answer"
      },
      {
        label: "インストール前の確認",
        anchor: "before-you-install"
      },
      {
        label: "SQLBotとは",
        anchor: "what-is"
      },
      {
        label: "入手方法",
        anchor: "get-it"
      },
      {
        label: "SQLBotの導入手順",
        anchor: "setup"
      },
      {
        label: "ハードウェア要件",
        anchor: "hardware"
      },
      {
        label: "ローカルモデル対応",
        anchor: "local-models"
      },
      {
        label: "使用例",
        anchor: "usage-examples"
      },
      {
        label: "主な機能",
        anchor: "key-features"
      },
      {
        label: "よくある失敗",
        anchor: "common-mistakes"
      },
      {
        label: "向いている人",
        anchor: "who-should-use"
      },
      {
        label: "知っておきたい制限",
        anchor: "limits"
      },
      {
        label: "競合と代替ツール",
        anchor: "vs-alternatives"
      },
      {
        label: "よくある質問",
        anchor: "faq"
      },
      {
        label: "評価",
        anchor: "verdict"
      },
      {
        label: "情報源",
        anchor: "sources"
      },
      {
        label: "関連記事",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "重要ポイント",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "SQLBotはデータベース用のチャット画面で、言葉で質問するとSQLの結果とグラフが返ります。"
          },
          {
            type: "plain-terms",
            text: "サーバーに導入してデータベースとモデルを接続し、クエリを書く代わりに質問を入力します。"
          }
        ],
        items: [
          "メンテナンス：v1.10.5の日付は2026年12月31日です。",
          "対応DBはMySQL、PostgreSQL、SQL Server、Oracle、ClickHouse、Excel/CSVなどです。",
          "プライバシーはモデル次第です。クラウド提供元には質問とSQLBotが添える文脈が送られます。",
          "ライセンス：FIT2CLOUD Open Source License（ロゴと著作権表示の条件を加えた改変GPLv3）。"
        ],
        callouts: [
          {
            type: "note",
            text: "実機では試していません。本レビューは公開リポジトリのファイルに基づきます。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "インストール前の確認",
        content: "**簡易手順のコンテナをそのままネットワークに公開しないでください。**",
        items: [
          "権限：[READMEのコマンド](https://github.com/dataease/SQLBot/blob/main/docs/README.en.md)は`--privileged=true`で起動し、ホストへ広い権限を与えます。",
          "ログイン：同じページがユーザー名adminとパスワードSQLBot@123456を公開しています。初回に変更してください。",
          "内部DB：[Composeファイル](https://github.com/dataease/SQLBot/blob/main/docker-compose.yaml)にも既定パスワードがあり、SECRET_KEYは自分で設定する必要があります。",
          "データ権限：クエリはモデルが書くため、読み取り専用のアカウントで接続してください。"
        ]
      },
      overview: {
        id: "what-is",
        title: "SQLBotとは",
        content: [
          "**SQLBotは言語モデルと検索拡張でSQLを生成します。** READMEは、分離されたワークスペース、細かなデータ権限、用語集、回答を補正するSQL例を説明しています。",
          "他のWebページへの埋め込みや、n8n・Dify・MaxKBなどからのMCP呼び出しもできます。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "入手方法",
        content: [
          "**Dockerコンテナ、1Panelアプリ、オフラインパッケージで導入します。**"
        ],
        columns: [
          "項目",
          "入手方法"
        ],
        rows: [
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
            "入手方法": "[sqlbot.org](https://sqlbot.org/)"
          },
          {
            "項目": "ソースコード",
            "入手方法": "[GitHub](https://github.com/dataease/SQLBot)"
          }
        ],
        note: "READMEのコマンドはポート8000（Web）と8001を公開します。"
      },
      setup: {
        id: "setup",
        title: "SQLBotの導入手順",
        content: [
          "**READMEの方法にはDockerを入れたLinuxサーバーが必要です。**"
        ],
        numberedItems: [
          "Linuxサーバーを用意してDockerを入れます。",
          "[README](https://github.com/dataease/SQLBot/blob/main/docs/README.en.md)の`docker run`コマンドで起動します。Docker Composeなら`.env`に独自の`SECRET_KEY`を設定してから起動します。",
          "`http://<サーバーIP>:8000/`を開き、公開されているパスワードでadminとしてログインします。",
          "そのパスワードをすぐ変更します。",
          "設定で言語モデルを追加します。",
          "読み取り専用アカウントでデータソースを接続し、最初の質問をします。"
        ]
      },
      hardware: {
        id: "hardware",
        title: "ハードウェア要件",
        content: [
          "**READMEが求めるのはDockerを入れたLinuxサーバーで、CPU・メモリ・GPUの数値はありません。**"
        ],
        items: [
          "ローカルモデルには別途メモリが必要で、量はモデルによります。"
        ]
      },
      localModels: {
        id: "local-models",
        title: "ローカルモデル対応",
        content: [
          "**ローカルモデルは汎用のOpenAI互換プロバイダーで接続します。**"
        ],
        items: [
          "[コード上の提供元一覧](https://github.com/dataease/SQLBot/blob/main/frontend/src/entity/supplier.ts)に、OllamaやvLLMの有効なプリセットはありません。",
          "自分のサーバーのアドレスを入力します。この提供元ではAPIキーは必須ではありません。",
          "コンテナ内の`127.0.0.1`はコンテナ自身なので、コンテナから届くアドレスを指定します。"
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使用例",
        items: [
          "**普段の言葉で質問：** 例：地域別の月間売上をグラフで。",
          "**用語を教える：** 業務用語とSQL例を登録すると、以後の質問がその定義に沿います。",
          "**他で再利用：** Webページに埋め込むか、MCP経由でn8n、Dify、MaxKBなどから呼び出します。"
        ]
      },
      features: {
        id: "key-features",
        title: "主な機能",
        content: [
          "**以下の機能はREADMEの記載です。**"
        ],
        items: [
          "**自然な言葉の質問**をSQL、表、グラフに変換。",
          "**データ元**：リレーショナルDB、分析エンジン、Elasticsearch、Excel/CSV。",
          "**精度の補助**：独自プロンプト、用語集、SQL例。",
          "**権限管理**：ワークスペース単位とデータ単位。",
          "**連携**：Web埋め込みとMCPサーバー。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくある失敗",
        items: [
          "**初期パスワードのまま使う。** 公開READMEに記載されています。",
          "**`SECRET_KEY`なしでComposeを起動する。** 設定するまでメッセージを出して止まります。",
          "**ホスト上のモデルに`127.0.0.1`を指定する。** コンテナからは届きません。",
          "**非常に小さいモデルを使う。** `qwen3:4b`を使った[利用者の報告](https://github.com/dataease/SQLBot/issues/327)では回答を解析できず、返信で大きいモデルが勧められました。",
          "**古い版を使い続ける。** v1.10.5以降に更新してください。"
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "向いている人",
        items: [
          "**簡単な質問を各自で解決してほしいデータチーム**。",
          "**ツールを自社サーバーに置く必要がある組織**。",
          "**別のアプリにデータベース回答を組み込みたい開発者**。"
        ]
      },
      whoShouldNotUse: {
        id: "limits",
        title: "知っておきたい制限",
        items: [
          "**生成されたSQLは誤ることがあります。** 重要な結果は確認してください。",
          "**Ollamaのプリセットはありません。** ローカルサーバーは汎用のOpenAI互換項目で接続します。",
          "**最近のセキュリティ修正。** [v1.10.5のノート](https://github.com/dataease/SQLBot/releases/tag/v1.10.5)には、他人の会話へのアクセス、認証の回避、接続設定を使ったサーバー内ファイルの読み取り、読み取り専用SQLチェックの回避の修正が挙がっています。古い版は使わないでください。",
          "**ライセンス条件。** SQLBotのロゴと著作権表示は削除できず、派生物はGPLv3に従います。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "競合と代替ツール",
        columns: [
          "アプリ",
          "対応環境",
          "ライセンス",
          "主な違い"
        ],
        rows: [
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
        note: "複数人で共通のWeb画面が必要ならSQLBotです。各ライセンスを確認してください。"
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "オープンソースですか",
            a: "コードは公開されていますが、ロゴ、著作権表示、貢献に追加条件がある改変GPLv3です。"
          },
          {
            q: "開発元はどこですか",
            a: "READMEはDataEaseのオープンソースチームを挙げ、ライセンスの権利者はFIT2CLOUDです。"
          },
          {
            q: "Excelは読めますか",
            a: "はい。コード上、ExcelとCSVがデータ元です。"
          },
          {
            q: "オフラインで使えますか",
            a: "READMEはイントラネット向けのオフラインパッケージを案内しています。モデルも同じ網内で到達できる必要があります。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "評価",
        content: "SQLBotは、用語やSQL例で回答を導きながら、共有のWeb画面でデータベースに質問できる自前運用の選択肢です。導入を堅くし、v1.10.5以降と読み取り専用アカウントを使い、SQLを確認してください。"
      },
      sources: {
        id: "sources",
        title: "情報源",
        items: [
          "[SQLBot README (English)](https://github.com/dataease/SQLBot/blob/main/docs/README.en.md) — 機能、提供元、導入コマンド、初期ログイン。",
          "[Licence file](https://github.com/dataease/SQLBot/blob/main/LICENSE) — 改変GPLv3の条件。",
          "[Release v1.10.4 notes](https://github.com/dataease/SQLBot/releases/tag/v1.10.4) — セキュリティ修正と公開日。",
          "[Model provider list in the code](https://github.com/dataease/SQLBot/blob/main/frontend/src/entity/supplier.ts) — 汎用のOpenAI互換項目。",
          "[Docker Compose file](https://github.com/dataease/SQLBot/blob/main/docker-compose.yaml) — ポートと既定のDBパスワード。",
          "[v1.10.5のリリースノート](https://github.com/dataease/SQLBot/releases/tag/v1.10.5) — セキュリティ修正と日付（2027年1月1日確認）。",
          "[Issue 327](https://github.com/dataease/SQLBot/issues/327) — 小型ローカルモデルの利用者報告（2027年1月1日確認）。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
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
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Overview & Reference",
    title: "SQLBot评测：能学习你业务术语的数据库对话工具",
    seoTitle: "SQLBot评测：能学习你业务术语的数据库对话工具",
    intro: "SQLBot是FIT2CLOUD旗下DataEase团队的自托管工具，把日常语言提问变成SQL查询和图表。本评测依据GitHub上的[README](https://github.com/dataease/SQLBot/blob/main/docs/README.en.md)、许可证、代码和版本说明。",
    metaDescription: "SQLBot评测：可自托管的问数工具，能用你的业务术语和SQL示例进行调教，并生成图表。本文介绍安装步骤、本地模型接入和更安全的默认设置。",
    twitterDescription: "SQLBot评测：可自托管的问数工具，能用你的业务术语和SQL示例进行调教，并生成图表。本文介绍安装步骤、本地模型接入和更安全的默认设置。",
    audience: "想不写 SQL 就能查询自有数据库的团队。",
    readTime: "阅读约5分钟",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "sqlbot 评测",
    targetKeywords: [
      "sqlbot 评测",
      "sqlbot docker 部署",
      "sqlbot 默认密码",
      "sqlbot 本地大模型",
      "智能问数 私有化部署",
      "chatbi 开源",
      "sqlbot 和 wren ai 区别"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**SQLBot用SQL和图表回答关于你数据库的问题，并可学习你的业务术语和示例查询。** **由你自行托管并选择模型；README中的一行命令会以特权模式启动容器，管理员密码是公开的，放入真实数据前请两项都加固。**",
    quickAnswerTop: {
      zh: {
        question: "SQLBot 能用本地模型吗？",
        answer: "可以，通过通用 OpenAI 兼容供应商填写自己的服务器地址，表单中不强制要求 API 密钥。供应商列表中没有启用的 Ollama 预设。",
        bullets: [
          "以Docker容器运行，网页界面在8000端口。",
          "连接常见数据库以及Excel、CSV文件。",
          "请使用v1.10.5或更新版本：其说明列出多项安全修复。"
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "快速回答",
        anchor: "quick-answer"
      },
      {
        label: "安装前须知",
        anchor: "before-you-install"
      },
      {
        label: "什么是 SQLBot？",
        anchor: "what-is"
      },
      {
        label: "获取方式",
        anchor: "get-it"
      },
      {
        label: "如何安装SQLBot",
        anchor: "setup"
      },
      {
        label: "硬件要求",
        anchor: "hardware"
      },
      {
        label: "本地模型支持",
        anchor: "local-models"
      },
      {
        label: "使用示例",
        anchor: "usage-examples"
      },
      {
        label: "主要功能",
        anchor: "key-features"
      },
      {
        label: "常见错误",
        anchor: "common-mistakes"
      },
      {
        label: "适合谁",
        anchor: "who-should-use"
      },
      {
        label: "需要了解的限制",
        anchor: "limits"
      },
      {
        label: "竞品与替代方案",
        anchor: "vs-alternatives"
      },
      {
        label: "常见问题",
        anchor: "faq"
      },
      {
        label: "结论",
        anchor: "verdict"
      },
      {
        label: "资料来源",
        anchor: "sources"
      },
      {
        label: "相关阅读",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "核心要点",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "SQLBot 是数据库的对话界面：用日常语言提问，得到 SQL 结果和图表。"
          },
          {
            type: "plain-terms",
            text: "部署到服务器，接入数据库和模型，然后直接提问而不必写查询。"
          }
        ],
        items: [
          "维护情况：v1.10.5版本日期为2026年12月31日。",
          "支持的数据源包括MySQL、PostgreSQL、SQL Server、Oracle、ClickHouse和Excel/CSV。",
          "隐私取决于模型：云端提供方会收到你的问题以及SQLBot随附的上下文。",
          "许可证：FIT2CLOUD Open Source License，即附加徽标和版权条件的修改版GPLv3。"
        ],
        callouts: [
          {
            type: "note",
            text: "未经实机测试：本评测依据公开仓库中的文件。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "安装前须知",
        content: "**不要把快速部署的容器原样暴露到网络上。**",
        items: [
          "权限：[README 命令](https://github.com/dataease/SQLBot#readme)使用 `--privileged=true` 启动容器，使其对宿主机拥有广泛权限。",
          "登录：同一页面公开了用户名 admin 和密码 SQLBot@123456，首次登录即应修改。",
          "内置数据库：[Compose 文件](https://github.com/dataease/SQLBot/blob/main/docker-compose.yaml)也预设了密码，并要求您设置自己的 SECRET_KEY。",
          "数据权限：查询由模型编写，请使用只读账号连接数据库。"
        ]
      },
      overview: {
        id: "what-is",
        title: "什么是 SQLBot？",
        content: [
          "**SQLBot 结合大模型与 RAG 生成 SQL。** README 介绍了隔离的工作空间、细粒度数据权限、术语库以及用于校准回答的 SQL 示例。",
          "还可嵌入其他网页，或从 n8n、Dify、MaxKB 等通过 MCP 调用。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "获取方式",
        content: [
          "**可用 Docker 容器、1Panel 应用或离线安装包部署。**"
        ],
        columns: [
          "项目",
          "获取方式"
        ],
        rows: [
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
            "获取方式": "[sqlbot.org](https://sqlbot.org/)"
          },
          {
            "项目": "源代码",
            "获取方式": "[GitHub](https://github.com/dataease/SQLBot)"
          }
        ],
        note: "README 命令对外发布 8000（网页）和 8001 端口。"
      },
      setup: {
        id: "setup",
        title: "如何安装SQLBot",
        content: [
          "**README的方式需要一台装有Docker的Linux服务器。**"
        ],
        numberedItems: [
          "准备Linux服务器并安装Docker。",
          "用[README](https://github.com/dataease/SQLBot/blob/main/docs/README.en.md)里的`docker run`命令启动，或在`.env`中设置自己的`SECRET_KEY`后用Docker Compose启动。",
          "打开`http://<服务器IP>:8000/`，用公开的密码以admin登录。",
          "立即修改该密码。",
          "在设置中添加大语言模型。",
          "用只读数据库账号连接数据源并提出第一个问题。"
        ]
      },
      hardware: {
        id: "hardware",
        title: "硬件要求",
        content: [
          "**README要求装有Docker的Linux服务器，未给出CPU、内存或显卡数值。**"
        ],
        items: [
          "本地模型还需要额外内存，具体取决于所选模型。"
        ]
      },
      localModels: {
        id: "local-models",
        title: "本地模型支持",
        content: [
          "**本地模型通过通用的OpenAI兼容提供方接入。**"
        ],
        items: [
          "[代码中的提供方列表](https://github.com/dataease/SQLBot/blob/main/frontend/src/entity/supplier.ts)没有启用Ollama或vLLM预设。",
          "填写你自己服务器的地址；该提供方的表单不强制要求API密钥。",
          "容器内的`127.0.0.1`指容器本身，请使用容器能访问到的地址。"
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使用示例",
        items: [
          "**用日常语言提问：** 例如按地区统计月度销售额并生成图表。",
          "**教会它你的术语：** 添加业务术语和SQL示例，让之后的提问遵循你的定义。",
          "**在别处复用：** 嵌入网页，或通过MCP在n8n、Dify、MaxKB等工具中调用。"
        ]
      },
      features: {
        id: "key-features",
        title: "主要功能",
        content: [
          "**以下功能来自README。**"
        ],
        items: [
          "**自然语言提问**转为 SQL、表格和图表。",
          "**数据源**：关系型数据库、分析引擎、Elasticsearch 和 Excel/CSV。",
          "**提升准确率**：自定义提示词、术语库和 SQL 示例。",
          "**权限管理**：工作空间级和数据级。",
          "**集成**：网页嵌入和 MCP 服务。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        items: [
          "**保留默认密码。** 该密码写在公开的README中。",
          "**不设`SECRET_KEY`就启动Compose。** Compose文件会提示并停止，直到设置完成。",
          "**给宿主机上的模型填`127.0.0.1`。** 容器无法这样访问。",
          "**使用很小的模型。** 一位用户在[问题报告](https://github.com/dataease/SQLBot/issues/327)中使用`qwen3:4b`时回答无法解析，回复建议换更大的模型。",
          "**停留在旧版本。** 请升级到v1.10.5或更新版本。"
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "适合谁",
        items: [
          "**希望同事自助解决简单问题的数据团队**。",
          "**需要把工具部署在自有服务器的组织**。",
          "**想在其他应用中加入数据库问答的开发者**。"
        ]
      },
      whoShouldNotUse: {
        id: "limits",
        title: "需要了解的限制",
        items: [
          "**生成的SQL可能出错。** 重要结果请核对。",
          "**没有Ollama预设。** 本地服务器走通用OpenAI兼容项。",
          "**近期安全修复。** [v1.10.5说明](https://github.com/dataease/SQLBot/releases/tag/v1.10.5)列出了访问他人对话、认证绕过、通过连接参数读取服务器文件以及绕过只读SQL检查的修复，请勿运行旧版本。",
          "**许可条件。** 不得移除SQLBot的徽标和版权信息，衍生作品须遵循GPLv3。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "竞品与替代方案",
        columns: [
          "应用",
          "平台",
          "许可证",
          "主要区别"
        ],
        rows: [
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
        note: "如果多人需要共用网页界面，可选SQLBot。请核对各自的许可证。"
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "SQLBot 开源吗？",
            a: "代码公开，采用修改版 GPLv3，对 Logo、版权信息和贡献附加条件。"
          },
          {
            q: "开发者是谁？",
            a: "README 标明由 DataEase 开源项目组出品，许可证权利人为飞致云。"
          },
          {
            q: "能读取 Excel 吗？",
            a: "可以，代码中 Excel 和 CSV 属于数据源。"
          },
          {
            q: "可以离线使用吗？",
            a: "README 提供内网离线安装包；模型也需在内网可访问。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: "SQLBot是功能较全的自托管方案，可在共享网页界面中向数据库提问，并用术语和SQL示例引导回答。请加固安装，使用v1.10.5或更新版本和只读账号，并核对SQL。"
      },
      sources: {
        id: "sources",
        title: "资料来源",
        items: [
          "[SQLBot README (English)](https://github.com/dataease/SQLBot/blob/main/docs/README.en.md) — 功能、供应商、安装命令与默认账号。",
          "[Licence file](https://github.com/dataease/SQLBot/blob/main/LICENSE) — 修改版 GPLv3 的条件。",
          "[Release v1.10.4 notes](https://github.com/dataease/SQLBot/releases/tag/v1.10.4) — 安全修复与发布日期。",
          "[Model provider list in the code](https://github.com/dataease/SQLBot/blob/main/frontend/src/entity/supplier.ts) — 通用 OpenAI 兼容项。",
          "[Docker Compose file](https://github.com/dataease/SQLBot/blob/main/docker-compose.yaml) — 端口与预设数据库密码。",
          "[v1.10.5发布说明](https://github.com/dataease/SQLBot/releases/tag/v1.10.5) — 安全修复与日期，2027年1月1日读取。",
          "[Issue 327](https://github.com/dataease/SQLBot/issues/327) — 关于小型本地模型的用户报告，2027年1月1日读取。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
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
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Overview & Reference",
    title: "مراجعة SQLBot: محادثة بيانات تتعلم مصطلحاتك",
    seoTitle: "مراجعة SQLBot: محادثة بيانات تتعلم مصطلحاتك",
    intro: "SQLBot أداة تستضيفها بنفسك من فريق DataEase في FIT2CLOUD، تحوّل الأسئلة باللغة العادية إلى استعلامات SQL ورسوم بيانية. تستند هذه المراجعة إلى [README](https://github.com/dataease/SQLBot/blob/main/docs/README.en.md) والرخصة والشيفرة وملاحظات الإصدارات على GitHub.",
    metaDescription: "مراجعة SQLBot: محادثة نص إلى SQL تستضيفها بنفسك، مع رسوم بيانية، وتعلّمها مصطلحاتك وأمثلة SQL. خطوات التثبيت والنماذج المحلية.",
    twitterDescription: "مراجعة SQLBot: محادثة نص إلى SQL تستضيفها بنفسك، مع رسوم بيانية، وتعلّمها مصطلحاتك وأمثلة SQL. خطوات التثبيت والنماذج المحلية.",
    audience: "الفرق التي تريد سؤال قواعد بياناتها دون كتابة SQL.",
    readTime: "5 دقائق للقراءة",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "مراجعة sqlbot",
    targetKeywords: [
      "مراجعة sqlbot",
      "sqlbot docker",
      "كلمة المرور الافتراضية sqlbot",
      "sqlbot نموذج محلي",
      "تحويل النص إلى sql باستضافة ذاتية",
      "chatbi مفتوح المصدر",
      "sqlbot مقابل wren ai"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**يجيب SQLBot عن أسئلة قواعد بياناتك بـ SQL ورسوم بيانية، ويمكنك تعليمه مصطلحات عملك واستعلامات نموذجية.** **أنت من يستضيفه ويختار النموذج؛ أمر السطر الواحد في README يشغّل الحاوية في وضع الامتيازات بكلمة مرور مدير منشورة، فشدّد الأمرين قبل إدخال بيانات حقيقية.**",
    quickAnswerTop: {
      ar: {
        question: "هل يستخدم SQLBot نموذجاً محلياً؟",
        answer: "نعم، عبر المزود العام المتوافق مع OpenAI حيث تُدخل عنوان خادمك ولا يشترط النموذج مفتاح API. ولا تتضمن القائمة إعداداً مفعّلاً لـ Ollama.",
        bullets: [
          "يعمل كحاوية Docker بواجهة ويب على المنفذ 8000.",
          "يتصل بقواعد البيانات الشائعة وبملفات Excel أو CSV.",
          "استخدم v1.10.5 أو أحدث: ملاحظاته تسرد إصلاحات أمنية كثيرة."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "إجابة سريعة",
        anchor: "quick-answer"
      },
      {
        label: "قبل التثبيت",
        anchor: "before-you-install"
      },
      {
        label: "ما هو SQLBot؟",
        anchor: "what-is"
      },
      {
        label: "طريقة الحصول عليه",
        anchor: "get-it"
      },
      {
        label: "طريقة تثبيت SQLBot",
        anchor: "setup"
      },
      {
        label: "متطلبات العتاد",
        anchor: "hardware"
      },
      {
        label: "دعم النماذج المحلية",
        anchor: "local-models"
      },
      {
        label: "أمثلة على الاستخدام",
        anchor: "usage-examples"
      },
      {
        label: "الوظائف الرئيسية",
        anchor: "key-features"
      },
      {
        label: "أخطاء شائعة",
        anchor: "common-mistakes"
      },
      {
        label: "لمن يناسب",
        anchor: "who-should-use"
      },
      {
        label: "حدود ينبغي معرفتها",
        anchor: "limits"
      },
      {
        label: "المنافسون والبدائل",
        anchor: "vs-alternatives"
      },
      {
        label: "الأسئلة الشائعة",
        anchor: "faq"
      },
      {
        label: "الخلاصة",
        anchor: "verdict"
      },
      {
        label: "المصادر",
        anchor: "sources"
      },
      {
        label: "قراءات ذات صلة",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "النقاط الرئيسية",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "SQLBot واجهة محادثة لقواعد البيانات: تسأل بلغة عادية فتحصل على نتائج SQL ورسوم."
          },
          {
            type: "plain-terms",
            text: "تشغّله على خادم وتربط قاعدة بيانات ونموذجاً ثم تكتب أسئلة بدل الاستعلامات."
          }
        ],
        items: [
          "الصيانة: الإصدار v1.10.5 مؤرخ في 31 ديسمبر 2026.",
          "قواعد البيانات تشمل MySQL وPostgreSQL وSQL Server وOracle وClickHouse وExcel/CSV.",
          "تعتمد الخصوصية على النموذج: المزوّد السحابي يتلقى سؤالك والسياق الذي يرسله SQLBot معه.",
          "الرخصة: FIT2CLOUD Open Source License، وهي GPLv3 معدّلة بشروط تخص الشعار وحقوق النشر."
        ],
        callouts: [
          {
            type: "note",
            text: "لم نختبره عمليًا: تستند هذه المراجعة إلى الملفات العامة في المستودع."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "قبل التثبيت",
        content: "**لا تعرض حاوية التشغيل السريع على الشبكة كما هي.**",
        items: [
          "الصلاحيات: [أمر README](https://github.com/dataease/SQLBot/blob/main/docs/README.en.md) يشغّل الحاوية بالخيار `--privileged=true` فيمنحها وصولاً واسعاً إلى المضيف.",
          "الدخول: تنشر الصفحة نفسها المستخدم admin وكلمة المرور SQLBot@123456. غيّرها عند أول دخول.",
          "قاعدة البيانات الداخلية: [ملف Compose](https://github.com/dataease/SQLBot/blob/main/docker-compose.yaml) يحدد كلمة مرور مسبقة ويشترط أن تضبط SECRET_KEY بنفسك.",
          "الوصول إلى البيانات: استخدم حساباً للقراءة فقط، لأن النموذج هو من يكتب الاستعلامات."
        ]
      },
      overview: {
        id: "what-is",
        title: "ما هو SQLBot؟",
        content: [
          "**يجمع SQLBot بين نموذج لغوي والاسترجاع لتوليد SQL.** يصف README مساحات عمل معزولة وصلاحيات بيانات دقيقة ومسرد مصطلحات وأمثلة SQL لتصحيح الإجابات.",
          "ويمكن تضمينه في صفحات أخرى أو استدعاؤه عبر MCP من n8n وDify وMaxKB."
        ]
      },
      getIt: {
        id: "get-it",
        title: "طريقة الحصول عليه",
        content: [
          "**يُثبَّت كحاوية Docker أو تطبيق 1Panel أو حزمة دون اتصال.**"
        ],
        columns: [
          "البند",
          "طريقة الحصول"
        ],
        rows: [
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
            "طريقة الحصول": "[sqlbot.org](https://sqlbot.org/)"
          },
          {
            "البند": "الشيفرة المصدرية",
            "طريقة الحصول": "[GitHub](https://github.com/dataease/SQLBot)"
          }
        ],
        note: "ينشر أمر README المنفذين 8000 (الويب) و8001."
      },
      setup: {
        id: "setup",
        title: "طريقة تثبيت SQLBot",
        content: [
          "**يتطلب مسار README خادم Linux مثبّتًا عليه Docker.**"
        ],
        numberedItems: [
          "جهّز خادم Linux وثبّت Docker.",
          "شغّل SQLBot بأمر `docker run` من [README](https://github.com/dataease/SQLBot/blob/main/docs/README.en.md)، أو عبر Docker Compose بعد ضبط `SECRET_KEY` خاص بك في `.env`.",
          "افتح `http://<عنوان الخادم>:8000/` وسجّل الدخول باسم admin بكلمة المرور المنشورة.",
          "غيّر كلمة المرور فورًا.",
          "أضف نموذجًا لغويًا من الإعدادات.",
          "اربط مصدر بيانات بحساب للقراءة فقط واطرح سؤالك الأول."
        ]
      },
      hardware: {
        id: "hardware",
        title: "متطلبات العتاد",
        content: [
          "**يطلب README خادم Linux مع Docker ولا يذكر أرقامًا للمعالج أو الذاكرة أو بطاقة الرسوم.**"
        ],
        items: [
          "النموذج المحلي يحتاج ذاكرة إضافية تعتمد على النموذج المختار."
        ]
      },
      localModels: {
        id: "local-models",
        title: "دعم النماذج المحلية",
        content: [
          "**يتصل النموذج المحلي عبر المزوّد العام المتوافق مع OpenAI.**"
        ],
        items: [
          "[قائمة المزوّدين في الشيفرة](https://github.com/dataease/SQLBot/blob/main/frontend/src/entity/supplier.ts) لا تتضمن إعدادًا مفعّلًا لـ Ollama أو vLLM.",
          "أدخل عنوان خادمك؛ لا يشترط النموذج مفتاح API لهذا المزوّد.",
          "داخل الحاوية يعني `127.0.0.1` الحاوية نفسها، فاستخدم عنوانًا تصل إليه."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "أمثلة على الاستخدام",
        items: [
          "**السؤال بلغة عادية:** مثل المبيعات الشهرية حسب المنطقة في رسم بياني.",
          "**تعليمه مفرداتك:** أضف مصطلحات العمل وأمثلة SQL لتتبع الأسئلة اللاحقة تعريفاتك.",
          "**إعادة استخدامه:** ضمّن المحادثة في صفحة ويب أو استدعها عبر MCP من أدوات مثل n8n أو Dify أو MaxKB."
        ]
      },
      features: {
        id: "key-features",
        title: "الوظائف الرئيسية",
        content: [
          "**هذه الوظائف مأخوذة من README.**"
        ],
        items: [
          "**أسئلة بلغة عادية** تتحول إلى SQL وجداول ورسوم.",
          "**مصادر البيانات**: قواعد علائقية ومحركات تحليلية وElasticsearch وExcel/CSV.",
          "**مساعدات الدقة**: تعليمات مخصصة ومسرد وأمثلة SQL.",
          "**الصلاحيات** على مستوى مساحة العمل والبيانات.",
          "**التكامل** بالتضمين في الويب وخادم MCP."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        items: [
          "**الإبقاء على كلمة المرور الافتراضية.** هي منشورة في README.",
          "**تشغيل Compose دون `SECRET_KEY`.** يتوقف ملف Compose برسالة حتى تضبطه.",
          "**كتابة `127.0.0.1` لنموذج على المضيف.** لا تصل إليه الحاوية هكذا.",
          "**استخدام نموذج صغير جدًا.** في [بلاغ مستخدم](https://github.com/dataease/SQLBot/issues/327) مع `qwen3:4b` تعذّر تحليل الإجابة، واقترح أحد الردود نموذجًا أكبر.",
          "**البقاء على إصدار قديم.** حدّث إلى v1.10.5 أو أحدث."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "لمن يناسب",
        items: [
          "**فرق البيانات** التي تريد أن يجيب الزملاء عن الأسئلة البسيطة بأنفسهم.",
          "**المؤسسات** التي تحتاج الأداة على خادمها.",
          "**المطورون** الراغبون في إضافة إجابات قاعدة البيانات إلى تطبيق آخر."
        ]
      },
      whoShouldNotUse: {
        id: "limits",
        title: "حدود ينبغي معرفتها",
        items: [
          "**قد يكون SQL المولّد خاطئًا.** تحقّق من النتائج المهمة.",
          "**لا يوجد إعداد جاهز لـ Ollama.** الخوادم المحلية تمر عبر المدخل العام المتوافق مع OpenAI.",
          "**إصلاحات أمنية حديثة.** تسرد [ملاحظات v1.10.5](https://github.com/dataease/SQLBot/releases/tag/v1.10.5) إصلاحات للوصول إلى محادثات الآخرين، وتجاوز المصادقة، وقراءة ملفات الخادم عبر إعدادات الاتصال، وتجاوز فحص SQL للقراءة فقط؛ لا تشغّل إصدارات أقدم.",
          "**شروط الرخصة.** لا يجوز إزالة شعار SQLBot أو إشعارات حقوق النشر، والأعمال المشتقة تخضع لـ GPLv3."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "المنافسون والبدائل",
        columns: [
          "التطبيق",
          "المنصات",
          "الترخيص",
          "الفرق الأساسي"
        ],
        rows: [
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
        note: "اختر SQLBot إذا احتاج عدة أشخاص إلى واجهة ويب مشتركة. راجع رخصة كل أداة."
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل SQLBot مفتوح المصدر؟",
            a: "الشيفرة عامة برخصة GPLv3 معدّلة بشروط إضافية على الشعار وحقوق النشر والمساهمات."
          },
          {
            q: "من يطوّره؟",
            a: "يذكر README فريق DataEase مفتوح المصدر، وصاحب الرخصة FIT2CLOUD."
          },
          {
            q: "هل يقرأ ملفات Excel؟",
            a: "نعم، تَرِد Excel وCSV مصدرَ بيانات في الشيفرة."
          },
          {
            q: "هل يعمل دون اتصال؟",
            a: "يوفر README حزمة دون اتصال للشبكات الداخلية، ويجب أن يكون النموذج متاحاً داخلها."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: "SQLBot خيار واسع تستضيفه بنفسك لطرح الأسئلة على قواعد البيانات من واجهة ويب مشتركة، مع مصطلحات وأمثلة SQL توجّه الإجابات. شدّد التثبيت، واستخدم v1.10.5 أو أحدث وحساب قراءة فقط، وراجع SQL."
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[SQLBot README (English)](https://github.com/dataease/SQLBot/blob/main/docs/README.en.md) — الميزات والمزودون وأمر التثبيت والدخول الافتراضي.",
          "[Licence file](https://github.com/dataease/SQLBot/blob/main/LICENSE) — شروط GPLv3 المعدّلة.",
          "[Release v1.10.4 notes](https://github.com/dataease/SQLBot/releases/tag/v1.10.4) — الإصلاحات الأمنية وتاريخ الإصدار.",
          "[Model provider list in the code](https://github.com/dataease/SQLBot/blob/main/frontend/src/entity/supplier.ts) — المدخل العام المتوافق مع OpenAI.",
          "[Docker Compose file](https://github.com/dataease/SQLBot/blob/main/docker-compose.yaml) — المنافذ وكلمة مرور قاعدة البيانات المسبقة.",
          "[ملاحظات الإصدار v1.10.5](https://github.com/dataease/SQLBot/releases/tag/v1.10.5) — الإصلاحات الأمنية والتاريخ، قُرئ في 1 يناير 2027.",
          "[البلاغ 327](https://github.com/dataease/SQLBot/issues/327) — بلاغ مستخدم عن نموذج محلي صغير، قُرئ في 1 يناير 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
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
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Overview & Reference",
    title: "SQLBot 리뷰: 업무 용어를 가르치는 데이터베이스 채팅",
    seoTitle: "SQLBot 리뷰: 업무 용어를 가르치는 데이터베이스 채팅",
    intro: "SQLBot은 FIT2CLOUD의 DataEase 팀이 만든 자체 호스팅 도구로, 일상어 질문을 SQL 쿼리와 차트로 바꿉니다. 이 리뷰는 GitHub의 [README](https://github.com/dataease/SQLBot/blob/main/docs/README.en.md), 라이선스, 코드, 릴리스 노트를 바탕으로 합니다.",
    metaDescription: "SQLBot 리뷰: 업무 용어와 SQL 예시를 가르칠 수 있는 자체 호스팅 text-to-SQL 채팅. 차트 생성, 설치 단계, 로컬 모델 연결을 정리했습니다.",
    twitterDescription: "SQLBot 리뷰: 업무 용어와 SQL 예시를 가르칠 수 있는 자체 호스팅 text-to-SQL 채팅. 차트 생성, 설치 단계, 로컬 모델 연결을 정리했습니다.",
    audience: "SQL을 작성하지 않고 자체 데이터베이스에 질문하려는 팀.",
    readTime: "5분 읽기",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "sqlbot 리뷰",
    targetKeywords: [
      "sqlbot 리뷰",
      "sqlbot docker",
      "sqlbot 기본 비밀번호",
      "sqlbot 로컬 LLM",
      "자체 호스팅 text to sql",
      "chatbi 오픈소스",
      "sqlbot wren ai 비교"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**SQLBot은 데이터베이스 질문에 SQL과 차트로 답하며, 업무 용어와 예시 쿼리를 가르칠 수 있습니다.** **직접 호스팅하고 모델을 고를 수 있지만, README의 한 줄 명령은 컨테이너를 특권 모드로, 공개된 관리자 비밀번호 상태로 실행하므로 실제 데이터를 넣기 전에 두 가지를 모두 강화하십시오.**",
    quickAnswerTop: {
      ko: {
        question: "SQLBot은 로컬 모델을 쓸 수 있습니까?",
        answer: "네. 범용 OpenAI 호환 제공자에 내 서버 주소를 입력하면 되고 입력 화면에서 API 키는 필수가 아닙니다. 목록에 활성화된 Ollama 전용 항목은 없습니다.",
        bullets: [
          "Docker 컨테이너로 실행되며 웹 화면은 8000 포트입니다.",
          "일반 데이터베이스와 Excel·CSV 파일에 연결합니다.",
          "v1.10.5 이상을 사용하십시오. 릴리스 노트에 많은 보안 수정이 있습니다."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "빠른 답변",
        anchor: "quick-answer"
      },
      {
        label: "설치 전 확인",
        anchor: "before-you-install"
      },
      {
        label: "SQLBot란?",
        anchor: "what-is"
      },
      {
        label: "받는 방법",
        anchor: "get-it"
      },
      {
        label: "SQLBot 설치 방법",
        anchor: "setup"
      },
      {
        label: "하드웨어 요구 사항",
        anchor: "hardware"
      },
      {
        label: "로컬 모델 지원",
        anchor: "local-models"
      },
      {
        label: "사용 예시",
        anchor: "usage-examples"
      },
      {
        label: "주요 기능",
        anchor: "key-features"
      },
      {
        label: "자주 하는 실수",
        anchor: "common-mistakes"
      },
      {
        label: "적합한 사용자",
        anchor: "who-should-use"
      },
      {
        label: "알아 둘 제한",
        anchor: "limits"
      },
      {
        label: "경쟁 제품과 대안",
        anchor: "vs-alternatives"
      },
      {
        label: "자주 묻는 질문",
        anchor: "faq"
      },
      {
        label: "총평",
        anchor: "verdict"
      },
      {
        label: "출처",
        anchor: "sources"
      },
      {
        label: "관련 글",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "핵심 내용",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "SQLBot은 데이터베이스용 채팅 화면으로, 말로 질문하면 SQL 결과와 차트를 돌려줍니다."
          },
          {
            type: "plain-terms",
            text: "서버에 설치해 데이터베이스와 모델을 연결한 뒤 쿼리 대신 질문을 입력합니다."
          }
        ],
        items: [
          "유지보수: v1.10.5 릴리스 날짜는 2026년 12월 31일입니다.",
          "MySQL, PostgreSQL, SQL Server, Oracle, ClickHouse, Excel/CSV 등을 지원합니다.",
          "개인정보는 모델에 달려 있습니다. 클라우드 제공자는 질문과 SQLBot이 함께 보내는 문맥을 받습니다.",
          "라이선스: FIT2CLOUD Open Source License(로고·저작권 조건을 더한 수정 GPLv3)."
        ],
        callouts: [
          {
            type: "note",
            text: "직접 사용해 보지 않았습니다. 이 리뷰는 공개 저장소의 파일을 바탕으로 합니다."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "설치 전 확인",
        content: "**빠른 설치 컨테이너를 그대로 네트워크에 노출하지 마십시오.**",
        items: [
          "권한: [README 명령](https://github.com/dataease/SQLBot/blob/main/docs/README.en.md)은 `--privileged=true`로 컨테이너를 실행해 호스트에 폭넓은 권한을 줍니다.",
          "로그인: 같은 페이지에 사용자 admin, 비밀번호 SQLBot@123456이 공개되어 있습니다. 첫 로그인 때 바꾸십시오.",
          "내부 DB: [Compose 파일](https://github.com/dataease/SQLBot/blob/main/docker-compose.yaml)에도 기본 비밀번호가 있으며 SECRET_KEY는 직접 설정해야 합니다.",
          "데이터 접근: 쿼리를 모델이 작성하므로 읽기 전용 계정으로 연결하십시오."
        ]
      },
      overview: {
        id: "what-is",
        title: "SQLBot란?",
        content: [
          "**SQLBot은 언어 모델과 검색 증강으로 SQL을 생성합니다.** README는 분리된 작업 공간, 세밀한 데이터 권한, 용어집, 답변을 보정하는 SQL 예시를 설명합니다.",
          "다른 웹페이지에 삽입하거나 n8n, Dify, MaxKB 등에서 MCP로 호출할 수 있습니다."
        ]
      },
      getIt: {
        id: "get-it",
        title: "받는 방법",
        content: [
          "**Docker 컨테이너, 1Panel 앱 또는 오프라인 패키지로 설치합니다.**"
        ],
        columns: [
          "항목",
          "받는 방법"
        ],
        rows: [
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
            "받는 방법": "[sqlbot.org](https://sqlbot.org/)"
          },
          {
            "항목": "소스 코드",
            "받는 방법": "[GitHub](https://github.com/dataease/SQLBot)"
          }
        ],
        note: "README 명령은 8000(웹)과 8001 포트를 공개합니다."
      },
      setup: {
        id: "setup",
        title: "SQLBot 설치 방법",
        content: [
          "**README 방식에는 Docker가 설치된 Linux 서버가 필요합니다.**"
        ],
        numberedItems: [
          "Linux 서버를 준비하고 Docker를 설치합니다.",
          "[README](https://github.com/dataease/SQLBot/blob/main/docs/README.en.md)의 `docker run` 명령으로 실행하거나, `.env`에 자체 `SECRET_KEY`를 설정한 뒤 Docker Compose로 실행합니다.",
          "`http://<서버 IP>:8000/`을 열고 공개된 비밀번호로 admin에 로그인합니다.",
          "그 비밀번호를 즉시 변경합니다.",
          "설정에서 언어 모델을 추가합니다.",
          "읽기 전용 계정으로 데이터 소스를 연결하고 첫 질문을 합니다."
        ]
      },
      hardware: {
        id: "hardware",
        title: "하드웨어 요구 사항",
        content: [
          "**README는 Docker가 설치된 Linux 서버를 요구하며 CPU, 메모리, 그래픽 카드 수치는 없습니다.**"
        ],
        items: [
          "로컬 모델에는 별도의 메모리가 필요하며 크기는 모델에 따라 다릅니다."
        ]
      },
      localModels: {
        id: "local-models",
        title: "로컬 모델 지원",
        content: [
          "**로컬 모델은 범용 OpenAI 호환 제공자로 연결합니다.**"
        ],
        items: [
          "[코드의 제공자 목록](https://github.com/dataease/SQLBot/blob/main/frontend/src/entity/supplier.ts)에는 Ollama나 vLLM의 활성 프리셋이 없습니다.",
          "본인 서버 주소를 입력하십시오. 이 제공자는 API 키가 필수가 아닙니다.",
          "컨테이너 안의 `127.0.0.1`은 컨테이너 자체이므로 컨테이너에서 닿는 주소를 쓰십시오."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "사용 예시",
        items: [
          "**일상어로 질문:** 예: 지역별 월 매출을 차트로.",
          "**용어 가르치기:** 업무 용어와 SQL 예시를 등록하면 이후 질문이 그 정의를 따릅니다.",
          "**다른 곳에서 활용:** 웹 페이지에 삽입하거나 MCP로 n8n, Dify, MaxKB 등에서 호출합니다."
        ]
      },
      features: {
        id: "key-features",
        title: "주요 기능",
        content: [
          "**다음 기능은 README에 나온 내용입니다.**"
        ],
        items: [
          "**일상 언어 질문**을 SQL, 표, 차트로 변환.",
          "**데이터 소스**: 관계형 DB, 분석 엔진, Elasticsearch, Excel/CSV.",
          "**정확도 보조**: 사용자 프롬프트, 용어집, SQL 예시.",
          "**권한**: 작업 공간 단위와 데이터 단위.",
          "**연동**: 웹 삽입과 MCP 서버."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "자주 하는 실수",
        items: [
          "**기본 비밀번호 유지.** 공개 README에 적혀 있습니다.",
          "**`SECRET_KEY` 없이 Compose 실행.** 설정할 때까지 메시지를 내고 멈춥니다.",
          "**호스트의 모델에 `127.0.0.1` 입력.** 컨테이너에서는 닿지 않습니다.",
          "**아주 작은 모델 사용.** `qwen3:4b`를 쓴 [사용자 보고](https://github.com/dataease/SQLBot/issues/327)에서는 답변을 해석하지 못했고, 댓글에서 더 큰 모델을 권했습니다.",
          "**구버전 유지.** v1.10.5 이상으로 업데이트하십시오."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "적합한 사용자",
        items: [
          "**간단한 질문을 동료가 직접 해결하길 원하는 데이터 팀**.",
          "**도구를 자체 서버에 두어야 하는 조직**.",
          "**다른 앱에 데이터베이스 답변을 넣으려는 개발자**."
        ]
      },
      whoShouldNotUse: {
        id: "limits",
        title: "알아 둘 제한",
        items: [
          "**생성된 SQL이 틀릴 수 있습니다.** 중요한 결과는 확인하십시오.",
          "**Ollama 프리셋이 없습니다.** 로컬 서버는 범용 OpenAI 호환 항목을 사용합니다.",
          "**최근 보안 수정.** [v1.10.5 노트](https://github.com/dataease/SQLBot/releases/tag/v1.10.5)는 타인의 대화 접근, 인증 우회, 연결 설정을 통한 서버 파일 읽기, 읽기 전용 SQL 검사 우회를 수정했다고 밝힙니다. 이전 버전은 사용하지 마십시오.",
          "**라이선스 조건.** SQLBot 로고와 저작권 표시는 제거할 수 없으며, 파생 저작물은 GPLv3를 따릅니다."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "경쟁 제품과 대안",
        columns: [
          "앱",
          "플랫폼",
          "라이선스",
          "핵심 차이"
        ],
        rows: [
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
        note: "여러 사람이 공용 웹 화면을 써야 한다면 SQLBot이 맞습니다. 각 라이선스를 확인하십시오."
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "SQLBot은 오픈소스입니까?",
            a: "코드는 공개되어 있으며 로고, 저작권 표시, 기여에 추가 조건이 있는 수정 GPLv3입니다."
          },
          {
            q: "누가 만듭니까?",
            a: "README는 DataEase 오픈소스 팀을 명시하며 라이선스 권리자는 FIT2CLOUD입니다."
          },
          {
            q: "Excel 파일을 읽습니까?",
            a: "네, 코드에 Excel과 CSV가 데이터 소스로 있습니다."
          },
          {
            q: "오프라인에서 동작합니까?",
            a: "README는 내부망용 오프라인 패키지를 안내하며, 모델도 그 망 안에서 접근할 수 있어야 합니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "총평",
        content: "SQLBot은 용어와 SQL 예시로 답변을 이끌며 공용 웹 화면에서 데이터베이스에 질문할 수 있는 폭넓은 자체 호스팅 선택지입니다. 설치를 강화하고 v1.10.5 이상과 읽기 전용 계정을 쓰며 SQL을 확인하십시오."
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[SQLBot README (English)](https://github.com/dataease/SQLBot/blob/main/docs/README.en.md) — 기능, 제공자, 설치 명령, 기본 로그인.",
          "[Licence file](https://github.com/dataease/SQLBot/blob/main/LICENSE) — 수정 GPLv3 조건.",
          "[Release v1.10.4 notes](https://github.com/dataease/SQLBot/releases/tag/v1.10.4) — 보안 수정과 릴리스 날짜.",
          "[Model provider list in the code](https://github.com/dataease/SQLBot/blob/main/frontend/src/entity/supplier.ts) — 범용 OpenAI 호환 항목.",
          "[Docker Compose file](https://github.com/dataease/SQLBot/blob/main/docker-compose.yaml) — 포트와 기본 DB 비밀번호.",
          "[v1.10.5 릴리스 노트](https://github.com/dataease/SQLBot/releases/tag/v1.10.5) — 보안 수정과 날짜, 2027년 1월 1일 확인.",
          "[이슈 327](https://github.com/dataease/SQLBot/issues/327) — 소형 로컬 모델 사용자 보고, 2027년 1월 1일 확인."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "관련 글",
        items: [
          "[Chat2DB](/ko/power-local-llm/chat2db-review) — AI DB 클라이언트.",
          "[Wren AI](/ko/power-local-llm/wren-ai-review) — 데이터 에이전트용 의미 계층.",
          "[Dux](/ko/power-local-llm/dux-review) — 로컬 데이터에 질문.",
          "[Kangaroo](/ko/power-local-llm/kangaroo-review) — 어시스턴트가 있는 DB 클라이언트.",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 목록입니다."
        ]
      }
    }
  }
}
