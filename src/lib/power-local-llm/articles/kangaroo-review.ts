// Kangaroo Review: AI-assisted desktop SQL client (closed source, paid licence)
// Slug: kangaroo-review
// Facts read 2026-12-22 from datatable.online (home, download, buy, release notes, feature list, privacy policy, end user licence agreement) and the dbkangaroo/kangaroo GitHub repository (README, LICENSE, releases, GitHub API). Not hands-on tested, no network capture.
// Stale-project warning is OFF (version 27.0.0 released 2026-12-31, last commit 2027-01-01). Updated 2027-01-01: release, changelog,
// download, buy, install guides and system requirements re-read.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-22",
    dateModified: "2026-12-22",
    next_refresh_due: "2027-06-22",
    theme: "Overview & Reference",
    heroImage: "/images/kangaroo-review-hero-en.webp",
    title: "Kangaroo Review: AI-Assisted SQL Client for Eight Databases",
    seoTitle: "Kangaroo Review: AI SQL Client for Eight Databases",
    intro: "Kangaroo is a paid, closed-source desktop SQL client for MariaDB, MongoDB, MySQL, Oracle, PostgreSQL, Redis, SQLite and SQL Server, with an AI assistant that works through the model providers you configure. This review covers downloads, price, AI providers and privacy.",
    metaDescription: "Kangaroo review: a native SQL client for eight databases with an AI assistant, MCP and ACP agents on Windows, macOS and Linux. Setup, price and privacy.",
    twitterDescription: "Kangaroo review: a native SQL client for eight databases with an AI assistant, MCP and ACP agents on Windows, macOS and Linux. Setup, price and privacy.",
    audience: "Developers and database administrators who want one desktop client for several database engines plus an AI assistant, and who accept a paid, closed-source licence.",
    readTime: "5 min read",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "kangaroo review",
    targetKeywords: [
      "kangaroo sql client review",
      "kangaroo database tool",
      "kangaroo ai sql client",
      "kangaroo datatable.online",
      "desktop sql client text to sql"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Kangaroo puts an AI assistant with MCP tools and ACP agents inside one native SQL client for eight database engines.** It is paid, closed-source desktop software for Windows, macOS and Linux, and the assistant calls the model providers you set up.",
    quickAnswerTop: {
      en: {
        question: "Does Kangaroo run its AI locally?",
        answer: "The release notes name no local model engine. Kangaroo’s AI assistant uses the providers you configure: the notes name DeepSeek, Google Gemini and Anthropic Claude API support plus MCP and Agent Client Protocol agents.",
        bullets: [
          "According to the README, Kangaroo is not open source and its GitHub repository is only for translations and user feedback.",
          "According to the buy page, non-commercial subscriptions start at $19 a year for a single-database edition.",
          "The privacy policy says anonymous usage data is sent only if you enable that option in the preferences."
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "Quick Answer",
        anchor: "quick-answer"
      },
      {
        label: "Get Kangaroo",
        anchor: "get-it"
      },
      {
        label: "At a Glance",
        anchor: "at-a-glance"
      },
      {
        label: "What It Does",
        anchor: "what-is-kangaroo"
      },
      {
        label: "Set Up Kangaroo",
        anchor: "setup"
      },
      {
        label: "Hardware Requirements",
        anchor: "hardware-requirements"
      },
      {
        label: "AI and Providers",
        anchor: "ai-and-providers"
      },
      {
        label: "Usage Examples",
        anchor: "usage-examples"
      },
      {
        label: "Common Mistakes",
        anchor: "common-mistakes"
      },
      {
        label: "Price, Licence and Privacy",
        anchor: "privacy"
      },
      {
        label: "Alternatives",
        anchor: "vs-alternatives"
      },
      {
        label: "FAQ",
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
        id: "key-takeaways",
        title: "TL;DR",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Kangaroo is a native desktop SQL client for eight database engines with an AI assistant that talks to model providers you configure."
          },
          {
            type: "plain-terms",
            text: "You connect your databases, write or generate SQL, design tables and data models, and ask the AI assistant for help; the AI part needs a provider."
          }
        ],
        items: [
          "According to the project, it supports MariaDB, MongoDB, MySQL, Oracle, PostgreSQL, Redis, SQLite and SQL Server, plus ADBC with Flight SQL since version 9.9.1.",
          "The feature list names text to SQL, SQL formatting, schema and file translation, analysis and diagnosis, and an AI chat.",
          "The release notes name DeepSeek, Google Gemini and Anthropic Claude API support, MCP tools and Agent Client Protocol agents.",
          "It is paid software with one licence per device; the end user licence agreement mentions a trial version and a 14-day evaluation before a commercial licence is needed.",
          "It is closed source: the GitHub repository is for translations and feedback only.",
          "Version 27.0.0, dated 31 December 2026, adds Android, iOS and HarmonyOS platform support according to the release notes."
        ],
        callouts: [
          {
            type: "note",
            text: "Not hands-on tested: PromptQuorum has not installed or run Kangaroo. Based on the website, release notes and policies, read on 1 January 2027."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get Kangaroo",
        content: [
          "**Download the installer for Windows, macOS or Linux from the [project website](https://www.datatable.online/en/download/); the files are hosted on GitHub Releases.** A licence is bought separately on the buy page."
        ],
        columns: [
          "Item",
          "Link"
        ],
        rows: [
          {
            Item: "Website",
            Link: "[datatable.online](https://www.datatable.online/en/)"
          },
          {
            Item: "Desktop download",
            Link: "[Download page](https://www.datatable.online/en/download/)"
          },
          {
            Item: "Price and licences",
            Link: "[Buy page](https://www.datatable.online/en/buy.html)"
          },
          {
            Item: "Release notes",
            Link: "[Release notes](https://www.datatable.online/en/document/changelog.html)"
          },
          {
            Item: "GitHub repository",
            Link: "[Kangaroo on GitHub](https://github.com/dbkangaroo/kangaroo)"
          },
          {
            Item: "Licence terms",
            Link: "[End user licence agreement](https://www.datatable.online/en/license/service-agreement.html)"
          },
          {
            Item: "Privacy policy",
            Link: "[Privacy policy](https://www.datatable.online/en/license/privacy-policy.html)"
          }
        ],
        note: "Version 27.0.0 files on [GitHub Releases](https://github.com/dbkangaroo/kangaroo/releases): Windows x64 .exe, macOS .dmg for Apple Silicon (arm64), Linux x86-64 AppImage, .deb and Arch package. The [macOS install guide](https://www.datatable.online/en/document/install-macos.html) describes the app as unsigned; the 9.7.1 release notes add digital signatures for Windows."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "At a Glance",
        columns: [
          "Attribute",
          "Kangaroo"
        ],
        rows: [
          {
            Attribute: "Version",
            Kangaroo: "27.0.0 (released 31 December 2026)"
          },
          {
            Attribute: "Last updated",
            Kangaroo: "1 January 2027"
          },
          {
            Attribute: "Licence",
            Kangaroo: "Proprietary (custom end user licence agreement)"
          },
          {
            Attribute: "Platform",
            Kangaroo: "Windows, macOS, Linux; release notes add Android, iOS, HarmonyOS"
          },
          {
            Attribute: "AI",
            Kangaroo: "Provider-based AI assistant (DeepSeek, Gemini and Claude APIs named), MCP and ACP; no local engine named"
          },
          {
            Attribute: "Price",
            Kangaroo: "Paid: from $19 a year (one database, non-commercial) or $99 a year (commercial); buy page, 1 January 2027"
          },
          {
            Attribute: "Maker",
            Kangaroo: "Taozuhong (datatable.online)"
          }
        ]
      },
      whatIs: {
        id: "what-is-kangaroo",
        title: "What Kangaroo Does",
        content: [
          "**Kangaroo is a native desktop SQL client and database admin tool written in Vala with GTK and libadwaita.** The website says it focuses on performance and a simple interface.",
          "The feature list names grid, form, text and map views for data, a SQL editor with completion, a visual SQL builder, designers for tables, views and routines, logical and physical data models with forward engineering, import and export (CSV, JSON, XML, Markdown, HTML) and structure and data sync between connections.",
          "It also lists SSH tunnels, SSL/TLS and HTTP(S) or WebSocket tunnels, grouped connections, ODBC drivers and, since 9.9.1, ADBC with Flight SQL.",
          "According to the README, versions and packages are updated monthly. The latest release is version 27.0.0 of 31 December 2026."
        ]
      },
      setup: {
        id: "setup",
        title: "Set Up Kangaroo",
        content: [
          "**Install it, connect a database, then add an AI provider.**"
        ],
        numberedItems: [
          "Download the installer from the [download page](https://www.datatable.online/en/download/) or, on Windows, run `winget install Taozuhong.KangarooMultiple` (see the [Windows guide](https://www.datatable.online/en/document/install-windows.html)).",
          "On macOS the app is unsigned, so follow the [install guide](https://www.datatable.online/en/document/install-macos.html) to open it; check that you downloaded it from the project.",
          "Create a connection to your database; SSH tunnels and SSL/TLS are supported.",
          "Open **Preferences** and configure an AI provider before using the assistant.",
          "For commercial use, buy a licence on the [buy page](https://www.datatable.online/en/buy.html) after the 14-day evaluation."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Hardware Requirements",
        content: [
          "**The vendor lists 1 GB of RAM for the application itself.**"
        ],
        items: [
          "**Memory:** 1 GB RAM on Windows, macOS and Linux ([system requirements](https://www.datatable.online/en/document/system-requirements.html), last updated 2023).",
          "**Windows:** the install guide recommends 64-bit Windows 10 or later.",
          "**macOS:** the 27.0.0 files are for Apple Silicon (arm64) only.",
          "**Linux:** x86-64."
        ]
      },
      details: {
        id: "ai-and-providers",
        title: "AI and Providers: Cloud APIs Named, Local Models Not Documented",
        content: [
          "**Kangaroo has no model of its own; the AI assistant uses the provider you configure in the preferences.** The feature list names text to SQL, formatting and minifying SQL, schema and file translation, analysis and diagnosis, and an AI chat.",
          "The release notes name DeepSeek, Google Gemini and Anthropic Claude API support, model pulling through API compatibility, MCP tools and an MCP and ACP registry. They name no local engine such as Ollama."
        ],
        columns: [
          "Setting",
          "What the documents say"
        ],
        rows: [
          {
            Setting: "AI assistant",
            "What the documents say": "Text to SQL, SQL formatting, schema and file translation, analysis and diagnosis, chat"
          },
          {
            Setting: "Providers named in release notes",
            "What the documents say": "DeepSeek, Google Gemini API, Anthropic Claude Messages API"
          },
          {
            Setting: "Agents and tools",
            "What the documents say": "Agent Client Protocol (ACP) agents and registry; MCP registry and tools (version 9.9.1)"
          },
          {
            Setting: "Local models",
            "What the documents say": "Not named in the release notes or on the website"
          },
          {
            Setting: "Where AI requests go",
            "What the documents say": "Not described: the privacy policy does not mention the AI feature"
          }
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Usage Examples",
        items: [
          "**Text to SQL:** describe the report you need, then read the generated SQL before you run it.",
          "**Clean up a query:** let the assistant format or minify a long statement.",
          "**Translate a schema or file:** use the assistant’s schema and file translation and review the result.",
          "**Sync connections:** compare and sync structure or data between two connections."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        items: [
          "**Buying one database edition for several engines:** the Multiple edition is the one for several engines.",
          "**Counting on one licence for two computers:** each licence covers one device.",
          "**Expecting a refund:** the buy page says virtual goods are non-refundable.",
          "**Reading “one-time” as lifetime upgrades:** it includes one year of upgrades.",
          "**Expecting a local model:** no local engine is named."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Price, Licence and Privacy",
        content: [
          "**Kangaroo is paid, closed-source software.** The repository README says the GitHub project is only for localisation and user feedback, and the LICENSE file points to the end user licence agreement."
        ],
        items: [
          "According to the buy page, non-commercial subscriptions start at $19 a year for a single-database edition and $49 a year for the Multiple edition; commercial subscriptions start at $99 and $249. Prices are in USD without VAT and cover one device.",
          "The buy page lists quarterly, yearly, one-time and perpetual options. It says a one-time licence includes one year of upgrades and that virtual goods are non-refundable.",
          "The end user licence agreement forbids reverse engineering and says a commercial licence is needed after a 14-day evaluation.",
          "The privacy policy says anonymous usage data is sent only if you enable \"Send Anonymous Usage Info\" in the preferences. It then covers version, operating system, screen resolution, locale, country from the IP address, operation names, usage time and error stack traces.",
          "The policy says backups stay on your computer and that it does not share data with third-party companies. It was last updated in 2023 and does not mention the AI feature.",
          "The policy and the agreement name no company address or governing law."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Kangaroo vs. Alternatives",
        content: [
          "These data tools are also in the directory."
        ],
        columns: [
          "Tool",
          "Pick it when",
          "Price"
        ],
        rows: [
          {
            Tool: "Kangaroo",
            "Pick it when": "You want one native desktop client for eight database engines with an AI assistant",
            Price: "Paid licence"
          },
          {
            Tool: "[Chat2DB](/power-local-llm/chat2db-review)",
            "Pick it when": "You want a free community edition and your own AI model",
            Price: "Freemium"
          },
          {
            Tool: "[Grist](/power-local-llm/grist-review)",
            "Pick it when": "You want a relational spreadsheet you can host yourself rather than a database client",
            Price: "Freemium"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Is Kangaroo open source?",
            a: "No. The GitHub README says Kangaroo is a non-open-source project and that the repository is only for localisation and user feedback."
          },
          {
            q: "Can Kangaroo use local AI models?",
            a: "The release notes name DeepSeek, Google Gemini and Anthropic Claude APIs, not a local engine."
          },
          {
            q: "Which databases does Kangaroo support?",
            a: "According to the project: MariaDB, MongoDB, MySQL, Oracle, PostgreSQL, Redis, SQLite and SQL Server, plus ADBC with Flight SQL from version 9.9.1."
          },
          {
            q: "Is there a free version?",
            a: "The buy page lists only paid plans. The end user licence agreement describes a trial version and a 14-day evaluation before a commercial licence is needed."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: [
          "Kangaroo suits database developers who want one native client for several engines and an optional AI assistant, and who accept a paid, closed-source licence.",
          "Keep in mind: local models are not documented, the privacy policy does not mention the AI feature and no company address or country is given."
        ]
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[datatable.online](https://www.datatable.online/en/) — product site, features and downloads.",
          "[Buy page](https://www.datatable.online/en/buy.html) — plans and prices.",
          "[Release notes](https://www.datatable.online/en/document/changelog.html) — version 27.0.0 and AI features.",
          "[GitHub](https://github.com/dbkangaroo/kangaroo) — README and releases.",
          "[Privacy policy](https://www.datatable.online/en/license/privacy-policy.html) and [licence agreement](https://www.datatable.online/en/license/service-agreement.html) — data and licence terms.",
          "[System requirements](https://www.datatable.online/en/document/system-requirements.html), [macOS install guide](https://www.datatable.online/en/document/install-macos.html) and [Windows install guide](https://www.datatable.online/en/document/install-windows.html), read 1 January 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[Chat2DB Review](/power-local-llm/chat2db-review) — an AI database client.",
          "[Local AI App Directory](/directory) — more local AI tools."
        ]
      }
    },
    nugget: {
      angle: "AI assistant with MCP and ACP agents in a native SQL client",
      fact: "Kangaroo 9.x release notes add MCP tools and Agent Client Protocol agents to its AI assistant for eight database engines.",
      sourceUrl: "https://www.datatable.online/en/document/changelog.html",
      readDate: "2027-01-01"
    }
  },
  de: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-22",
    dateModified: "2026-12-22",
    next_refresh_due: "2027-06-22",
    theme: "Overview & Reference",
    heroImage: "/images/kangaroo-review-hero-de.webp",
    title: "Kangaroo Rezension: SQL-Client mit KI für acht Datenbanken",
    seoTitle: "Kangaroo Rezension: SQL-Client mit KI für acht Datenbanken",
    intro: "Kangaroo ist ein kostenpflichtiger, nicht quelloffener Desktop-SQL-Client für MariaDB, MongoDB, MySQL, Oracle, PostgreSQL, Redis, SQLite und SQL Server, mit einem KI-Assistenten, der über die von Ihnen eingerichteten Modellanbieter arbeitet. Diese Rezension behandelt Downloads, Preis, KI-Anbieter und Datenschutz.",
    metaDescription: "Kangaroo Rezension: nativer SQL-Client für acht Datenbanken mit KI-Assistent, MCP und ACP-Agenten für Windows, macOS und Linux. Einrichtung und Preis.",
    twitterDescription: "Kangaroo Rezension: nativer SQL-Client für acht Datenbanken mit KI-Assistent, MCP und ACP-Agenten für Windows, macOS und Linux. Einrichtung und Preis.",
    audience: "Entwickler und Datenbankadministratoren, die einen Desktop-Client für mehrere Datenbanksysteme samt KI-Assistent möchten und eine kostenpflichtige, nicht quelloffene Lizenz akzeptieren.",
    readTime: "5 Min. Lesezeit",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "kangaroo review",
    targetKeywords: [
      "kangaroo sql client test",
      "kangaroo datenbank tool",
      "kangaroo ki sql client",
      "kangaroo datatable.online",
      "desktop sql client text to sql"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Kangaroo bringt einen KI-Assistenten mit MCP-Werkzeugen und ACP-Agenten in einen nativen SQL-Client für acht Datenbanksysteme.** Es ist kostenpflichtige, nicht quelloffene Desktop-Software für Windows, macOS und Linux, und der Assistent ruft die von Ihnen eingerichteten Modellanbieter auf.",
    quickAnswerTop: {
      de: {
        question: "Führt Kangaroo seine KI lokal aus?",
        answer: "Die Release Notes nennen keine lokale Modell-Engine. Der KI-Assistent von Kangaroo nutzt die Anbieter, die Sie einrichten: Genannt werden die APIs von DeepSeek, Google Gemini und Anthropic Claude sowie MCP- und Agent-Client-Protocol-Agenten.",
        bullets: [
          "Laut README ist Kangaroo nicht quelloffen, und das GitHub-Repository dient nur Übersetzungen und Nutzerfeedback.",
          "Laut Kaufseite beginnen nicht kommerzielle Abonnements bei 19 $ pro Jahr für eine Edition mit einer Datenbank.",
          "Laut Datenschutzerklärung werden anonyme Nutzungsdaten nur gesendet, wenn Sie diese Option in den Einstellungen aktivieren."
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "Kurzantwort",
        anchor: "quick-answer"
      },
      {
        label: "Kangaroo holen",
        anchor: "get-it"
      },
      {
        label: "Auf einen Blick",
        anchor: "at-a-glance"
      },
      {
        label: "Funktionen",
        anchor: "what-is-kangaroo"
      },
      {
        label: "Kangaroo einrichten",
        anchor: "setup"
      },
      {
        label: "Hardwareanforderungen",
        anchor: "hardware-requirements"
      },
      {
        label: "KI und Anbieter",
        anchor: "ai-and-providers"
      },
      {
        label: "Anwendungsbeispiele",
        anchor: "usage-examples"
      },
      {
        label: "Häufige Fehler",
        anchor: "common-mistakes"
      },
      {
        label: "Preis, Lizenz und Datenschutz",
        anchor: "privacy"
      },
      {
        label: "Alternativen",
        anchor: "vs-alternatives"
      },
      {
        label: "FAQ",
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
        label: "Weiterlesen",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "key-takeaways",
        title: "Zusammenfassung",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Kangaroo ist ein nativer Desktop-SQL-Client für acht Datenbanksysteme mit einem KI-Assistenten, der mit den von Ihnen eingerichteten Modellanbietern spricht."
          },
          {
            type: "plain-terms",
            text: "Sie verbinden Ihre Datenbanken, schreiben oder erzeugen SQL, entwerfen Tabellen und Datenmodelle und fragen den KI-Assistenten um Hilfe; der KI-Teil braucht einen Anbieter."
          }
        ],
        items: [
          "Laut Projekt werden MariaDB, MongoDB, MySQL, Oracle, PostgreSQL, Redis, SQLite und SQL Server unterstützt, seit Version 9.9.1 zusätzlich ADBC mit Flight SQL.",
          "Die Funktionsliste nennt Text-to-SQL, SQL-Formatierung, Übersetzung von Schemas und Dateien, Analyse und Diagnose sowie einen KI-Chat.",
          "Die Release Notes nennen Unterstützung für die APIs von DeepSeek, Google Gemini und Anthropic Claude, MCP-Werkzeuge und Agent-Client-Protocol-Agenten.",
          "Es ist kostenpflichtige Software mit einer Lizenz pro Gerät; die Endbenutzer-Lizenzvereinbarung erwähnt eine Testversion und eine 14-tägige Evaluierung, bevor für die kommerzielle Nutzung eine Lizenz nötig ist.",
          "Es ist nicht quelloffen: Das GitHub-Repository dient nur Übersetzungen und Feedback.",
          "Version 27.0.0 vom 31. Dezember 2026 ergänzt laut Release Notes die Plattformen Android, iOS und HarmonyOS."
        ],
        callouts: [
          {
            type: "note",
            text: "Nicht selbst ausprobiert: PromptQuorum hat Kangaroo weder installiert noch ausgeführt. Grundlage sind Website, Release Notes und Richtlinien, gelesen am 1. Januar 2027."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Kangaroo herunterladen",
        content: [
          "**Laden Sie den Installer für Windows, macOS oder Linux von der [Projektwebsite](https://www.datatable.online/en/download/) herunter; die Dateien liegen auf GitHub Releases.** Eine Lizenz kaufen Sie separat auf der Kaufseite."
        ],
        columns: [
          "Angebot",
          "Link"
        ],
        rows: [
          {
            Angebot: "Website",
            Link: "[datatable.online](https://www.datatable.online/en/)"
          },
          {
            Angebot: "Desktop-Download",
            Link: "[Download-Seite](https://www.datatable.online/en/download/)"
          },
          {
            Angebot: "Preis und Lizenzen",
            Link: "[Kaufseite](https://www.datatable.online/en/buy.html)"
          },
          {
            Angebot: "Release Notes",
            Link: "[Release Notes](https://www.datatable.online/en/document/changelog.html)"
          },
          {
            Angebot: "GitHub-Repository",
            Link: "[Kangaroo auf GitHub](https://github.com/dbkangaroo/kangaroo)"
          },
          {
            Angebot: "Lizenzbedingungen",
            Link: "[Endbenutzer-Lizenzvereinbarung](https://www.datatable.online/en/license/service-agreement.html)"
          },
          {
            Angebot: "Datenschutzerklärung",
            Link: "[Datenschutzerklärung](https://www.datatable.online/en/license/privacy-policy.html)"
          }
        ],
        note: "Dateien der Version 27.0.0 auf [GitHub Releases](https://github.com/dbkangaroo/kangaroo/releases): Windows-x64-.exe, macOS-.dmg für Apple Silicon (arm64), Linux-x86-64-AppImage, -.deb und Arch-Paket. Die [macOS-Installationsanleitung](https://www.datatable.online/en/document/install-macos.html) beschreibt die App als nicht signiert; die Release Notes zu 9.7.1 fügen digitale Signaturen für Windows hinzu."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "Auf einen Blick",
        columns: [
          "Merkmal",
          "Kangaroo"
        ],
        rows: [
          {
            Merkmal: "Version",
            Kangaroo: "27.0.0 (veröffentlicht am 31. Dezember 2026)"
          },
          {
            Merkmal: "Zuletzt aktualisiert",
            Kangaroo: "1. Januar 2027"
          },
          {
            Merkmal: "Lizenz",
            Kangaroo: "Proprietär (eigene Endbenutzer-Lizenzvereinbarung)"
          },
          {
            Merkmal: "Plattform",
            Kangaroo: "Windows, macOS, Linux; Release Notes ergänzen Android, iOS, HarmonyOS"
          },
          {
            Merkmal: "KI",
            Kangaroo: "KI-Assistent über Anbieter (APIs von DeepSeek, Gemini und Claude genannt), MCP und ACP; keine lokale Engine genannt"
          },
          {
            Merkmal: "Preis",
            Kangaroo: "Kostenpflichtig: ab 19 $ pro Jahr (eine Datenbank, nicht kommerziell) oder 99 $ pro Jahr (kommerziell); Kaufseite, 1. Januar 2027"
          },
          {
            Merkmal: "Entwickler",
            Kangaroo: "Taozuhong (datatable.online)"
          }
        ]
      },
      whatIs: {
        id: "what-is-kangaroo",
        title: "Was Kangaroo leistet",
        content: [
          "**Kangaroo ist ein nativer Desktop-SQL-Client und Datenbank-Admin-Tool, geschrieben in Vala mit GTK und libadwaita.** Laut Website liegt der Schwerpunkt auf Leistung und einer einfachen Oberfläche.",
          "Die Funktionsliste nennt Raster-, Formular-, Text- und Kartenansichten für Daten, einen SQL-Editor mit Vervollständigung, einen visuellen SQL-Builder, Designer für Tabellen, Views und Routinen, logische und physische Datenmodelle mit Forward Engineering, Import und Export (CSV, JSON, XML, Markdown, HTML) sowie Struktur- und Datenabgleich zwischen Verbindungen.",
          "Außerdem genannt werden SSH-Tunnel, SSL/TLS und HTTP(S)- oder WebSocket-Tunnel, gruppierte Verbindungen, ODBC-Treiber und seit 9.9.1 ADBC mit Flight SQL.",
          "Laut README werden Versionen und Pakete monatlich aktualisiert. Das neueste Release ist Version 27.0.0 vom 31. Dezember 2026."
        ]
      },
      setup: {
        id: "setup",
        title: "Kangaroo einrichten",
        content: [
          "**Installieren, Datenbank verbinden, dann einen KI-Anbieter hinzufügen.**"
        ],
        numberedItems: [
          "Laden Sie den Installer von der [Download-Seite](https://www.datatable.online/en/download/) oder führen Sie unter Windows `winget install Taozuhong.KangarooMultiple` aus (siehe [Windows-Anleitung](https://www.datatable.online/en/document/install-windows.html)).",
          "Unter macOS ist die App nicht signiert; folgen Sie zum Öffnen der [Installationsanleitung](https://www.datatable.online/en/document/install-macos.html) und prüfen Sie, dass die Datei vom Projekt stammt.",
          "Legen Sie eine Verbindung zu Ihrer Datenbank an; SSH-Tunnel und SSL/TLS werden unterstützt.",
          "Richten Sie in den **Einstellungen** einen KI-Anbieter ein, bevor Sie den Assistenten nutzen.",
          "Für die kommerzielle Nutzung kaufen Sie nach der 14-tägigen Evaluierung eine Lizenz auf der [Kaufseite](https://www.datatable.online/en/buy.html)."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Hardwareanforderungen",
        content: [
          "**Der Hersteller nennt 1 GB RAM für die Anwendung selbst.**"
        ],
        items: [
          "**Arbeitsspeicher:** 1 GB RAM unter Windows, macOS und Linux ([Systemanforderungen](https://www.datatable.online/en/document/system-requirements.html), zuletzt 2023 aktualisiert).",
          "**Windows:** Die Installationsanleitung empfiehlt 64-Bit-Windows 10 oder neuer.",
          "**macOS:** Die Dateien von 27.0.0 sind nur für Apple Silicon (arm64).",
          "**Linux:** x86-64."
        ]
      },
      details: {
        id: "ai-and-providers",
        title: "KI und Anbieter: Cloud-APIs genannt, lokale Modelle nicht dokumentiert",
        content: [
          "**Kangaroo hat kein eigenes Modell; der KI-Assistent nutzt den Anbieter, den Sie in den Einstellungen einrichten.** Die Funktionsliste nennt Text-to-SQL, Formatieren und Minimieren von SQL, Übersetzung von Schemas und Dateien, Analyse und Diagnose sowie einen KI-Chat.",
          "Die Release Notes nennen Unterstützung für die APIs von DeepSeek, Google Gemini und Anthropic Claude, das Laden von Modellen über API-Kompatibilität, MCP-Werkzeuge und eine MCP- und ACP-Registry. Eine lokale Engine wie Ollama nennen sie nicht."
        ],
        columns: [
          "Einstellung",
          "Was die Dokumente sagen"
        ],
        rows: [
          {
            Einstellung: "KI-Assistent",
            "Was die Dokumente sagen": "Text-to-SQL, SQL-Formatierung, Übersetzung von Schemas und Dateien, Analyse und Diagnose, Chat"
          },
          {
            Einstellung: "In den Release Notes genannte Anbieter",
            "Was die Dokumente sagen": "DeepSeek, Google-Gemini-API, Anthropic-Claude-Messages-API"
          },
          {
            Einstellung: "Agenten und Werkzeuge",
            "Was die Dokumente sagen": "Agent-Client-Protocol-Agenten (ACP) und Registry; MCP-Registry und -Werkzeuge (Version 9.9.1)"
          },
          {
            Einstellung: "Lokale Modelle",
            "Was die Dokumente sagen": "Weder in den Release Notes noch auf der Website genannt"
          },
          {
            Einstellung: "Wohin KI-Anfragen gehen",
            "Was die Dokumente sagen": "Nicht beschrieben: Die Datenschutzerklärung erwähnt die KI-Funktion nicht"
          }
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Anwendungsbeispiele",
        items: [
          "**Text zu SQL:** Beschreiben Sie den gewünschten Bericht und lesen Sie das erzeugte SQL, bevor Sie es ausführen.",
          "**Abfrage aufräumen:** Lassen Sie eine lange Anweisung formatieren oder verdichten.",
          "**Schema oder Datei übersetzen:** Nutzen Sie die Übersetzungsfunktion des Assistenten und prüfen Sie das Ergebnis.",
          "**Verbindungen abgleichen:** Vergleichen und synchronisieren Sie Struktur oder Daten zwischen zwei Verbindungen."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        items: [
          "**Eine Einzeledition für mehrere Systeme kaufen:** Für mehrere Systeme gibt es die Edition Multiple.",
          "**Eine Lizenz für zwei Rechner einplanen:** Jede Lizenz gilt für ein Gerät.",
          "**Auf Erstattung hoffen:** Laut Kaufseite sind digitale Waren nicht erstattungsfähig.",
          "**„Einmalzahlung“ als lebenslange Updates lesen:** Enthalten ist ein Jahr Upgrades.",
          "**Ein lokales Modell erwarten:** Keine lokale Engine wird genannt."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Preis, Lizenz und Datenschutz",
        content: [
          "**Kangaroo ist kostenpflichtige, nicht quelloffene Software.** Das Repository-README sagt, das GitHub-Projekt diene nur der Lokalisierung und dem Nutzerfeedback, und die LICENSE-Datei verweist auf die Endbenutzer-Lizenzvereinbarung."
        ],
        items: [
          "Laut Kaufseite beginnen nicht kommerzielle Abonnements bei 19 $ pro Jahr für eine Edition mit einer Datenbank und bei 49 $ pro Jahr für die Edition Multiple; kommerzielle Abonnements beginnen bei 99 $ und 249 $. Die Preise gelten in USD ohne MwSt. für ein Gerät. Preise in Deutschland können abweichen.",
          "Die Kaufseite nennt vierteljährliche, jährliche, einmalige und unbefristete Optionen. Sie sagt, eine einmalige Lizenz umfasse ein Jahr Upgrades und digitale Waren seien nicht erstattungsfähig.",
          "Die Endbenutzer-Lizenzvereinbarung verbietet Reverse Engineering und sagt, nach einer 14-tägigen Evaluierung sei für die kommerzielle Nutzung eine Lizenz nötig.",
          "Laut Datenschutzerklärung werden anonyme Nutzungsdaten nur gesendet, wenn Sie „Send Anonymous Usage Info“ in den Einstellungen aktivieren. Erfasst werden dann Version, Betriebssystem, Bildschirmauflösung, Gebietsschema, Land anhand der IP-Adresse, Namen von Aktionen, Nutzungsdauer und Fehler-Stacktraces.",
          "Laut Erklärung bleiben Backups auf Ihrem Computer, und es werden keine Daten an Drittunternehmen weitergegeben. Sie wurde zuletzt im Jahr 2023 aktualisiert und erwähnt die KI-Funktion nicht.",
          "Erklärung und Vertrag nennen weder eine Firmenanschrift noch anwendbares Recht."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Kangaroo im Vergleich",
        content: [
          "Diese Datenwerkzeuge stehen ebenfalls im Verzeichnis."
        ],
        columns: [
          "Tool",
          "Geeignet, wenn",
          "Preis"
        ],
        rows: [
          {
            Tool: "Kangaroo",
            "Geeignet, wenn": "Sie einen nativen Desktop-Client für acht Datenbanksysteme mit KI-Assistent wollen",
            Preis: "Kostenpflichtige Lizenz"
          },
          {
            Tool: "[Chat2DB](/de/power-local-llm/chat2db-review)",
            "Geeignet, wenn": "Sie eine kostenlose Community-Edition und ein eigenes KI-Modell wollen",
            Preis: "Freemium"
          },
          {
            Tool: "[Grist](/de/power-local-llm/grist-review)",
            "Geeignet, wenn": "Sie eine selbst hostbare relationale Tabellenkalkulation statt eines Datenbank-Clients wollen",
            Preis: "Freemium"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Häufige Fragen",
        faqs: [
          {
            q: "Ist Kangaroo Open Source?",
            a: "Nein. Das GitHub-README sagt, Kangaroo sei ein nicht quelloffenes Projekt und das Repository diene nur der Lokalisierung und dem Nutzerfeedback."
          },
          {
            q: "Kann Kangaroo lokale KI-Modelle nutzen?",
            a: "Die Release Notes nennen die APIs von DeepSeek, Google Gemini und Anthropic Claude, keine lokale Engine."
          },
          {
            q: "Welche Datenbanken unterstützt Kangaroo?",
            a: "Laut Projekt: MariaDB, MongoDB, MySQL, Oracle, PostgreSQL, Redis, SQLite und SQL Server, ab Version 9.9.1 zusätzlich ADBC mit Flight SQL."
          },
          {
            q: "Gibt es eine kostenlose Version?",
            a: "Die Kaufseite führt nur kostenpflichtige Pläne auf. Die Lizenzvereinbarung beschreibt eine Testversion und eine 14-tägige Evaluierung, bevor eine kommerzielle Lizenz nötig ist."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: [
          "Kangaroo eignet sich für Datenbankentwickler, die einen nativen Client für mehrere Systeme und einen optionalen KI-Assistenten möchten und eine kostenpflichtige, nicht quelloffene Lizenz akzeptieren.",
          "Zu beachten: Lokale Modelle sind nicht dokumentiert, die Datenschutzerklärung erwähnt die KI-Funktion nicht, und es wird weder eine Firmenanschrift noch ein Land genannt."
        ]
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[datatable.online](https://www.datatable.online/en/) — Produktwebsite, Funktionen und Downloads.",
          "[Kaufseite](https://www.datatable.online/en/buy.html) — Tarife und Preise.",
          "[Release Notes](https://www.datatable.online/en/document/changelog.html) — Version 27.0.0 und KI-Funktionen.",
          "[GitHub](https://github.com/dbkangaroo/kangaroo) — README und Releases.",
          "[Datenschutzerklärung](https://www.datatable.online/en/license/privacy-policy.html) und [Lizenzvereinbarung](https://www.datatable.online/en/license/service-agreement.html) — Daten- und Lizenzbedingungen.",
          "[Systemanforderungen](https://www.datatable.online/en/document/system-requirements.html), [macOS-Anleitung](https://www.datatable.online/en/document/install-macos.html) und [Windows-Anleitung](https://www.datatable.online/en/document/install-windows.html), gelesen am 1. Januar 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterlesen",
        items: [
          "[Chat2DB Rezension](/de/power-local-llm/chat2db-review) — ein KI-Datenbank-Client.",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — mehr lokale KI-Tools."
        ]
      }
    }
  },
  es: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-22",
    dateModified: "2026-12-22",
    next_refresh_due: "2027-06-22",
    theme: "Overview & Reference",
    heroImage: "/images/kangaroo-review-hero-es.webp",
    title: "Reseña de Kangaroo: cliente SQL con asistente de IA para ocho bases de datos",
    seoTitle: "Kangaroo: cliente SQL con IA para ocho bases de datos",
    intro: "Kangaroo es un cliente SQL de escritorio de pago y de código cerrado para MariaDB, MongoDB, MySQL, Oracle, PostgreSQL, Redis, SQLite y SQL Server, con un asistente de IA que funciona a través de los proveedores de modelos que configures. Esta reseña cubre descargas, precio, proveedores de IA y privacidad.",
    metaDescription: "Reseña de Kangaroo: cliente SQL nativo para ocho bases de datos con asistente de IA, MCP y agentes ACP en Windows, macOS y Linux. Instalación y precio.",
    twitterDescription: "Reseña de Kangaroo: cliente SQL nativo para ocho bases de datos con asistente de IA, MCP y agentes ACP en Windows, macOS y Linux. Instalación y precio.",
    audience: "Desarrolladores y administradores de bases de datos que quieren un cliente de escritorio para varios motores de bases de datos y un asistente de IA, y que aceptan una licencia de pago y de código cerrado.",
    readTime: "5 min de lectura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "kangaroo review",
    targetKeywords: [
      "reseña kangaroo cliente sql",
      "kangaroo herramienta de bases de datos",
      "kangaroo cliente sql con ia",
      "kangaroo datatable.online",
      "cliente sql de escritorio text to sql"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Kangaroo reúne un asistente de IA, herramientas MCP y agentes ACP en un cliente SQL nativo para ocho motores de bases de datos.** Es software de escritorio de pago y código cerrado para Windows, macOS y Linux, y el asistente llama a los proveedores de modelos que configures.",
    quickAnswerTop: {
      es: {
        question: "¿Kangaroo ejecuta su IA en local?",
        answer: "Las notas de versión no citan ningún motor de modelos local. El asistente de IA de Kangaroo usa los proveedores que configures: las notas citan las API de DeepSeek, Google Gemini y Anthropic Claude, además de agentes MCP y Agent Client Protocol.",
        bullets: [
          "Según el README, Kangaroo no es de código abierto y su repositorio de GitHub solo sirve para traducciones y comentarios de usuarios.",
          "Según la página de compra, las suscripciones no comerciales empiezan en 19 USD al año para una edición de una sola base de datos.",
          "La política de privacidad dice que los datos de uso anónimos solo se envían si activas esa opción en las preferencias."
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "Respuesta rápida",
        anchor: "quick-answer"
      },
      {
        label: "Obtener Kangaroo",
        anchor: "get-it"
      },
      {
        label: "De un vistazo",
        anchor: "at-a-glance"
      },
      {
        label: "Qué hace",
        anchor: "what-is-kangaroo"
      },
      {
        label: "Instalar y configurar Kangaroo",
        anchor: "setup"
      },
      {
        label: "Requisitos de hardware",
        anchor: "hardware-requirements"
      },
      {
        label: "IA y proveedores",
        anchor: "ai-and-providers"
      },
      {
        label: "Ejemplos de uso",
        anchor: "usage-examples"
      },
      {
        label: "Errores comunes",
        anchor: "common-mistakes"
      },
      {
        label: "Precio, licencia y privacidad",
        anchor: "privacy"
      },
      {
        label: "Alternativas",
        anchor: "vs-alternatives"
      },
      {
        label: "FAQ",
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
        id: "key-takeaways",
        title: "Puntos clave",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Kangaroo es un cliente SQL de escritorio nativo para ocho motores de bases de datos, con un asistente de IA que habla con los proveedores de modelos que configures."
          },
          {
            type: "plain-terms",
            text: "Conectas tus bases de datos, escribes o generas SQL, diseñas tablas y modelos de datos y pides ayuda al asistente de IA; la parte de IA necesita un proveedor."
          }
        ],
        items: [
          "Según el proyecto, admite MariaDB, MongoDB, MySQL, Oracle, PostgreSQL, Redis, SQLite y SQL Server, y desde la versión 9.9.1 también ADBC con Flight SQL.",
          "La lista de funciones cita text-to-SQL, formato de SQL, traducción de esquemas y archivos, análisis y diagnóstico, y un chat de IA.",
          "Las notas de versión citan compatibilidad con las API de DeepSeek, Google Gemini y Anthropic Claude, herramientas MCP y agentes del Agent Client Protocol.",
          "Es software de pago con una licencia por dispositivo; el contrato de licencia de usuario final menciona una versión de prueba y una evaluación de 14 días antes de que haga falta una licencia comercial.",
          "Es de código cerrado: el repositorio de GitHub es solo para traducciones y comentarios.",
          "La versión 27.0.0, del 31 de diciembre de 2026, añade compatibilidad con Android, iOS y HarmonyOS según las notas de versión."
        ],
        callouts: [
          {
            type: "note",
            text: "Sin prueba propia: PromptQuorum no ha instalado ni ejecutado Kangaroo. Base: la web, las notas de versión y las políticas, consultadas el 1 de enero de 2027."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Cómo obtener Kangaroo",
        content: [
          "**Descarga el instalador para Windows, macOS o Linux desde la [web del proyecto](https://www.datatable.online/en/download/); los archivos están en GitHub Releases.** La licencia se compra aparte en la página de compra."
        ],
        columns: [
          "Elemento",
          "Enlace"
        ],
        rows: [
          {
            Elemento: "Sitio web",
            Enlace: "[datatable.online](https://www.datatable.online/en/)"
          },
          {
            Elemento: "Descarga de escritorio",
            Enlace: "[Página de descarga](https://www.datatable.online/en/download/)"
          },
          {
            Elemento: "Precio y licencias",
            Enlace: "[Página de compra](https://www.datatable.online/en/buy.html)"
          },
          {
            Elemento: "Notas de versión",
            Enlace: "[Notas de versión](https://www.datatable.online/en/document/changelog.html)"
          },
          {
            Elemento: "Repositorio de GitHub",
            Enlace: "[Kangaroo en GitHub](https://github.com/dbkangaroo/kangaroo)"
          },
          {
            Elemento: "Condiciones de licencia",
            Enlace: "[Contrato de licencia de usuario final](https://www.datatable.online/en/license/service-agreement.html)"
          },
          {
            Elemento: "Política de privacidad",
            Enlace: "[Política de privacidad](https://www.datatable.online/en/license/privacy-policy.html)"
          }
        ],
        note: "Archivos de la versión 27.0.0 en [GitHub Releases](https://github.com/dbkangaroo/kangaroo/releases): .exe de Windows x64, .dmg de macOS para Apple Silicon (arm64) y AppImage, .deb y paquete de Arch para Linux x86-64. La [guía de instalación de macOS](https://www.datatable.online/en/document/install-macos.html) describe la app como no firmada; las notas de la 9.7.1 añaden firmas digitales para Windows."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "De un vistazo",
        columns: [
          "Atributo",
          "Kangaroo"
        ],
        rows: [
          {
            Atributo: "Versión",
            Kangaroo: "27.0.0 (publicada el 31 de diciembre de 2026)"
          },
          {
            Atributo: "Última actualización",
            Kangaroo: "1 de enero de 2027"
          },
          {
            Atributo: "Licencia",
            Kangaroo: "Propietaria (contrato de licencia de usuario final propio)"
          },
          {
            Atributo: "Plataforma",
            Kangaroo: "Windows, macOS, Linux; las notas añaden Android, iOS, HarmonyOS"
          },
          {
            Atributo: "IA",
            Kangaroo: "Asistente de IA mediante proveedores (se citan las API de DeepSeek, Gemini y Claude), MCP y ACP; no se cita ningún motor local"
          },
          {
            Atributo: "Precio",
            Kangaroo: "De pago: desde 19 USD al año (una base de datos, uso no comercial) o 99 USD al año (comercial); página de compra, 1 de enero de 2027"
          },
          {
            Atributo: "Autor",
            Kangaroo: "Taozuhong (datatable.online)"
          }
        ]
      },
      whatIs: {
        id: "what-is-kangaroo",
        title: "Qué hace Kangaroo",
        content: [
          "**Kangaroo es un cliente SQL de escritorio nativo y herramienta de administración de bases de datos escrita en Vala con GTK y libadwaita.** El sitio web dice que se centra en el rendimiento y en una interfaz sencilla.",
          "La lista de funciones cita vistas de cuadrícula, formulario, texto y mapa para los datos, un editor SQL con autocompletado, un constructor visual de SQL, diseñadores de tablas, vistas y rutinas, modelos de datos lógicos y físicos con ingeniería directa, importación y exportación (CSV, JSON, XML, Markdown, HTML) y sincronización de estructura y datos entre conexiones.",
          "También cita túneles SSH, SSL/TLS y túneles HTTP(S) o WebSocket, conexiones agrupadas, controladores ODBC y, desde la 9.9.1, ADBC con Flight SQL.",
          "Según el README, las versiones y paquetes se actualizan cada mes. La versión más reciente es la 27.0.0, del 31 de diciembre de 2026."
        ]
      },
      setup: {
        id: "setup",
        title: "Instalar y configurar Kangaroo",
        content: [
          "**Instálalo, conecta una base de datos y añade un proveedor de IA.**"
        ],
        numberedItems: [
          "Descarga el instalador en la [página de descargas](https://www.datatable.online/en/download/) o, en Windows, ejecuta `winget install Taozuhong.KangarooMultiple` (ver la [guía de Windows](https://www.datatable.online/en/document/install-windows.html)).",
          "En macOS la app no está firmada: sigue la [guía de instalación](https://www.datatable.online/en/document/install-macos.html) para abrirla y comprueba que la descargaste del proyecto.",
          "Crea una conexión a tu base de datos; se admiten túneles SSH y SSL/TLS.",
          "Abre **Preferencias** y configura un proveedor de IA antes de usar el asistente.",
          "Para uso comercial, compra una licencia en la [página de compra](https://www.datatable.online/en/buy.html) tras la evaluación de 14 días."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Requisitos de hardware",
        content: [
          "**El fabricante indica 1 GB de RAM para la aplicación.**"
        ],
        items: [
          "**Memoria:** 1 GB de RAM en Windows, macOS y Linux ([requisitos del sistema](https://www.datatable.online/en/document/system-requirements.html), actualizados en 2023).",
          "**Windows:** la guía de instalación recomienda Windows 10 de 64 bits o posterior.",
          "**macOS:** los archivos 27.0.0 son solo para Apple Silicon (arm64).",
          "**Linux:** x86-64."
        ]
      },
      details: {
        id: "ai-and-providers",
        title: "IA y proveedores: API en la nube citadas, modelos locales sin documentar",
        content: [
          "**Kangaroo no tiene un modelo propio; el asistente de IA usa el proveedor que configures en las preferencias.** La lista de funciones cita text-to-SQL, formato y minimización de SQL, traducción de esquemas y archivos, análisis y diagnóstico, y un chat de IA.",
          "Las notas de versión citan las API de DeepSeek, Google Gemini y Anthropic Claude, la descarga de modelos por compatibilidad de API, herramientas MCP y un registro MCP y ACP. No citan ningún motor local como Ollama."
        ],
        columns: [
          "Ajuste",
          "Qué dicen los documentos"
        ],
        rows: [
          {
            Ajuste: "Asistente de IA",
            "Qué dicen los documentos": "Text-to-SQL, formato de SQL, traducción de esquemas y archivos, análisis y diagnóstico, chat"
          },
          {
            Ajuste: "Proveedores citados en las notas de versión",
            "Qué dicen los documentos": "DeepSeek, API de Google Gemini, API Messages de Anthropic Claude"
          },
          {
            Ajuste: "Agentes y herramientas",
            "Qué dicen los documentos": "Agentes y registro del Agent Client Protocol (ACP); registro y herramientas MCP (versión 9.9.1)"
          },
          {
            Ajuste: "Modelos locales",
            "Qué dicen los documentos": "No se mencionan en las notas de versión ni en la web"
          },
          {
            Ajuste: "Adónde van las peticiones de IA",
            "Qué dicen los documentos": "No se describe: la política de privacidad no menciona la función de IA"
          }
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Ejemplos de uso",
        items: [
          "**Texto a SQL:** describe el informe que necesitas y lee el SQL generado antes de ejecutarlo.",
          "**Ordenar una consulta:** pide que formatee o compacte una sentencia larga.",
          "**Traducir un esquema o archivo:** usa la traducción del asistente y revisa el resultado.",
          "**Sincronizar conexiones:** compara y sincroniza estructura o datos entre dos conexiones."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores comunes",
        items: [
          "**Comprar la edición de una base para varios motores:** para varios motores está la edición Multiple.",
          "**Contar con una licencia para dos equipos:** cada licencia sirve para un dispositivo.",
          "**Esperar un reembolso:** la página de compra dice que los bienes virtuales no son reembolsables.",
          "**Entender «pago único» como actualizaciones de por vida:** incluye un año de actualizaciones.",
          "**Esperar un modelo local:** no se menciona ningún motor local."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Precio, licencia y privacidad",
        content: [
          "**Kangaroo es software de pago y de código cerrado.** El README del repositorio dice que el proyecto de GitHub solo sirve para la localización y los comentarios de usuarios, y el archivo LICENSE remite al contrato de licencia de usuario final."
        ],
        items: [
          "Según la página de compra, las suscripciones no comerciales empiezan en 19 USD al año para una edición de una sola base de datos y en 49 USD al año para la edición Multiple; las comerciales empiezan en 99 y 249 USD. Los precios están en USD sin IVA y cubren un dispositivo. Los precios en tu país pueden variar.",
          "La página de compra lista opciones trimestrales, anuales, de pago único y perpetuas. Dice que una licencia de pago único incluye un año de actualizaciones y que los bienes virtuales no son reembolsables.",
          "El contrato de licencia de usuario final prohíbe la ingeniería inversa y dice que tras una evaluación de 14 días hace falta una licencia comercial.",
          "La política de privacidad dice que los datos de uso anónimos solo se envían si activas «Send Anonymous Usage Info» en las preferencias. Entonces incluyen versión, sistema operativo, resolución de pantalla, configuración regional, país según la dirección IP, nombres de operaciones, tiempo de uso y trazas de errores.",
          "La política dice que las copias de seguridad se quedan en tu equipo y que no comparte datos con terceros. Se actualizó por última vez en 2023 y no menciona la función de IA.",
          "La política y el contrato no indican dirección de la empresa ni ley aplicable."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Kangaroo frente a alternativas",
        content: [
          "Estas herramientas de datos también están en el directorio."
        ],
        columns: [
          "Herramienta",
          "Elígela si",
          "Precio"
        ],
        rows: [
          {
            Herramienta: "Kangaroo",
            "Elígela si": "Quieres un cliente de escritorio nativo para ocho motores de bases de datos con asistente de IA",
            Precio: "Licencia de pago"
          },
          {
            Herramienta: "[Chat2DB](/es/power-local-llm/chat2db-review)",
            "Elígela si": "Quieres una edición comunitaria gratuita y tu propio modelo de IA",
            Precio: "Freemium"
          },
          {
            Herramienta: "[Grist](/es/power-local-llm/grist-review)",
            "Elígela si": "Quieres una hoja de cálculo relacional que puedas alojar tú mismo en vez de un cliente de bases de datos",
            Precio: "Freemium"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Kangaroo es de código abierto?",
            a: "No. El README de GitHub dice que Kangaroo es un proyecto de código no abierto y que el repositorio solo sirve para la localización y los comentarios de usuarios."
          },
          {
            q: "¿Puede Kangaroo usar modelos de IA locales?",
            a: "Las notas de versión citan las API de DeepSeek, Google Gemini y Anthropic Claude, y ningún motor local."
          },
          {
            q: "¿Qué bases de datos admite Kangaroo?",
            a: "Según el proyecto: MariaDB, MongoDB, MySQL, Oracle, PostgreSQL, Redis, SQLite y SQL Server, y desde la versión 9.9.1 también ADBC con Flight SQL."
          },
          {
            q: "¿Hay una versión gratuita?",
            a: "La página de compra solo ofrece planes de pago. El contrato de licencia describe una versión de prueba y una evaluación de 14 días antes de necesitar licencia comercial."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: [
          "Kangaroo encaja con desarrolladores de bases de datos que quieren un cliente nativo para varios motores y un asistente de IA opcional, y que aceptan una licencia de pago y de código cerrado.",
          "Ten en cuenta: los modelos locales no están documentados, la política de privacidad no menciona la función de IA y no se indica dirección de empresa ni país."
        ]
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[datatable.online](https://www.datatable.online/en/) — sitio del producto, funciones y descargas.",
          "[Página de compra](https://www.datatable.online/en/buy.html) — planes y precios.",
          "[Notas de versión](https://www.datatable.online/en/document/changelog.html) — versión 27.0.0 y funciones de IA.",
          "[GitHub](https://github.com/dbkangaroo/kangaroo) — README y versiones.",
          "[Política de privacidad](https://www.datatable.online/en/license/privacy-policy.html) y [contrato de licencia](https://www.datatable.online/en/license/service-agreement.html) — condiciones de datos y licencia.",
          "[Requisitos del sistema](https://www.datatable.online/en/document/system-requirements.html), [guía de macOS](https://www.datatable.online/en/document/install-macos.html) y [guía de Windows](https://www.datatable.online/en/document/install-windows.html), consultados el 1 de enero de 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Reseña de Chat2DB](/es/power-local-llm/chat2db-review) — un cliente de bases de datos con IA.",
          "[Directorio de apps de IA local](/es/directory) — más herramientas de IA local."
        ]
      }
    }
  },
  fr: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-22",
    dateModified: "2026-12-22",
    next_refresh_due: "2027-06-22",
    theme: "Overview & Reference",
    heroImage: "/images/kangaroo-review-hero-fr.webp",
    title: "Kangaroo : avis sur le client SQL IA pour 8 bases",
    seoTitle: "Kangaroo : avis sur le client SQL IA pour 8 bases",
    intro: "Kangaroo est un client SQL de bureau payant et à code fermé pour MariaDB, MongoDB, MySQL, Oracle, PostgreSQL, Redis, SQLite et SQL Server, avec un assistant IA qui passe par les fournisseurs de modèles que vous configurez. Ce test couvre les téléchargements, le prix, les fournisseurs d’IA et la confidentialité.",
    metaDescription: "Avis sur Kangaroo : client SQL natif pour huit bases de données avec assistant IA, MCP et agents ACP sous Windows, macOS et Linux. Installation et prix.",
    twitterDescription: "Avis sur Kangaroo : client SQL natif pour huit bases de données avec assistant IA, MCP et agents ACP sous Windows, macOS et Linux. Installation et prix.",
    audience: "Développeurs et administrateurs de bases de données qui veulent un client de bureau pour plusieurs moteurs de bases de données et un assistant IA, et qui acceptent une licence payante à code fermé.",
    readTime: "5 min de lecture",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "kangaroo review",
    targetKeywords: [
      "test kangaroo client sql",
      "kangaroo outil base de données",
      "kangaroo client sql ia",
      "kangaroo datatable.online",
      "client sql de bureau text to sql"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Kangaroo réunit un assistant IA, des outils MCP et des agents ACP dans un client SQL natif pour huit moteurs de bases de données.** C’est un logiciel de bureau payant à code fermé pour Windows, macOS et Linux, dont l’assistant appelle les fournisseurs de modèles que vous configurez.",
    quickAnswerTop: {
      fr: {
        question: "Kangaroo exécute-t-il son IA en local ?",
        answer: "Les notes de version ne citent aucun moteur de modèle local. L’assistant IA de Kangaroo utilise les fournisseurs que vous configurez : les notes citent les API de DeepSeek, Google Gemini et Anthropic Claude ainsi que des agents MCP et Agent Client Protocol.",
        bullets: [
          "Selon le README, Kangaroo n’est pas open source et son dépôt GitHub ne sert qu’aux traductions et aux retours des utilisateurs.",
          "Selon la page d’achat, les abonnements non commerciaux commencent à 19 $ par an pour une édition à une seule base de données.",
          "La politique de confidentialité indique que les données d’usage anonymes ne sont envoyées que si vous activez cette option dans les préférences."
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "Réponse rapide",
        anchor: "quick-answer"
      },
      {
        label: "Obtenir Kangaroo",
        anchor: "get-it"
      },
      {
        label: "En bref",
        anchor: "at-a-glance"
      },
      {
        label: "Fonctionnalités",
        anchor: "what-is-kangaroo"
      },
      {
        label: "Installer et configurer Kangaroo",
        anchor: "setup"
      },
      {
        label: "Configuration matérielle requise",
        anchor: "hardware-requirements"
      },
      {
        label: "IA et fournisseurs",
        anchor: "ai-and-providers"
      },
      {
        label: "Exemples d’utilisation",
        anchor: "usage-examples"
      },
      {
        label: "Erreurs courantes",
        anchor: "common-mistakes"
      },
      {
        label: "Prix, licence et confidentialité",
        anchor: "privacy"
      },
      {
        label: "Alternatives",
        anchor: "vs-alternatives"
      },
      {
        label: "FAQ",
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
        label: "Lectures associées",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "key-takeaways",
        title: "Points clés",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Kangaroo est un client SQL de bureau natif pour huit moteurs de bases de données, avec un assistant IA qui dialogue avec les fournisseurs de modèles que vous configurez."
          },
          {
            type: "plain-terms",
            text: "Vous connectez vos bases de données, écrivez ou générez du SQL, concevez des tables et des modèles de données et demandez de l’aide à l’assistant IA ; la partie IA nécessite un fournisseur."
          }
        ],
        items: [
          "Selon le projet, il prend en charge MariaDB, MongoDB, MySQL, Oracle, PostgreSQL, Redis, SQLite et SQL Server, ainsi qu’ADBC avec Flight SQL depuis la version 9.9.1.",
          "La liste des fonctionnalités cite le text-to-SQL, le formatage SQL, la traduction de schémas et de fichiers, l’analyse et le diagnostic, et un chat IA.",
          "Les notes de version citent la prise en charge des API de DeepSeek, Google Gemini et Anthropic Claude, des outils MCP et des agents Agent Client Protocol.",
          "C’est un logiciel payant, avec une licence par appareil ; le contrat de licence utilisateur final mentionne une version d’essai et une évaluation de 14 jours avant qu’une licence commerciale soit nécessaire.",
          "Son code est fermé : le dépôt GitHub ne sert qu’aux traductions et aux retours.",
          "La version 27.0.0 du 31 décembre 2026 ajoute la prise en charge d’Android, d’iOS et de HarmonyOS selon les notes de version."
        ],
        callouts: [
          {
            type: "note",
            text: "Pas essayé par nous : PromptQuorum n’a ni installé ni exécuté Kangaroo. Base : le site, les notes de version et les politiques, consultés le 1er janvier 2027."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Obtenir Kangaroo",
        content: [
          "**Téléchargez l’installateur pour Windows, macOS ou Linux sur le [site du projet](https://www.datatable.online/en/download/) ; les fichiers sont hébergés sur GitHub Releases.** La licence s’achète séparément sur la page d’achat."
        ],
        columns: [
          "Élément",
          "Lien"
        ],
        rows: [
          {
            "Élément": "Site web",
            Lien: "[datatable.online](https://www.datatable.online/en/)"
          },
          {
            "Élément": "Téléchargement de bureau",
            Lien: "[Page de téléchargement](https://www.datatable.online/en/download/)"
          },
          {
            "Élément": "Prix et licences",
            Lien: "[Page d’achat](https://www.datatable.online/en/buy.html)"
          },
          {
            "Élément": "Notes de version",
            Lien: "[Notes de version](https://www.datatable.online/en/document/changelog.html)"
          },
          {
            "Élément": "Dépôt GitHub",
            Lien: "[Kangaroo sur GitHub](https://github.com/dbkangaroo/kangaroo)"
          },
          {
            "Élément": "Conditions de licence",
            Lien: "[Contrat de licence utilisateur final](https://www.datatable.online/en/license/service-agreement.html)"
          },
          {
            "Élément": "Politique de confidentialité",
            Lien: "[Politique de confidentialité](https://www.datatable.online/en/license/privacy-policy.html)"
          }
        ],
        note: "Fichiers de la version 27.0.0 sur [GitHub Releases](https://github.com/dbkangaroo/kangaroo/releases) : .exe Windows x64, .dmg macOS pour Apple Silicon (arm64), AppImage, .deb et paquet Arch pour Linux x86-64. Le [guide d’installation macOS](https://www.datatable.online/en/document/install-macos.html) décrit l’application comme non signée ; les notes de la 9.7.1 ajoutent des signatures numériques pour Windows."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "En bref",
        columns: [
          "Critère",
          "Kangaroo"
        ],
        rows: [
          {
            "Critère": "Version",
            Kangaroo: "27.0.0 (publiée le 31 décembre 2026)"
          },
          {
            "Critère": "Dernière mise à jour",
            Kangaroo: "1er janvier 2027"
          },
          {
            "Critère": "Licence",
            Kangaroo: "Propriétaire (contrat de licence utilisateur final spécifique)"
          },
          {
            "Critère": "Plateforme",
            Kangaroo: "Windows, macOS, Linux ; les notes ajoutent Android, iOS, HarmonyOS"
          },
          {
            "Critère": "IA",
            Kangaroo: "Assistant IA via des fournisseurs (API DeepSeek, Gemini et Claude citées), MCP et ACP ; aucun moteur local cité"
          },
          {
            "Critère": "Prix",
            Kangaroo: "Payant : à partir de 19 $ par an (une base de données, non commercial) ou 99 $ par an (commercial) ; page d’achat, 1er janvier 2027"
          },
          {
            "Critère": "Auteur",
            Kangaroo: "Taozuhong (datatable.online)"
          }
        ]
      },
      whatIs: {
        id: "what-is-kangaroo",
        title: "Ce que fait Kangaroo",
        content: [
          "**Kangaroo est un client SQL de bureau natif et un outil d’administration de bases de données écrit en Vala avec GTK et libadwaita.** Le site web dit qu’il vise la performance et une interface simple.",
          "La liste des fonctionnalités cite des vues grille, formulaire, texte et carte pour les données, un éditeur SQL avec complétion, un constructeur SQL visuel, des concepteurs de tables, de vues et de routines, des modèles de données logiques et physiques avec génération directe, l’import et l’export (CSV, JSON, XML, Markdown, HTML) et la synchronisation de la structure et des données entre connexions.",
          "Elle cite aussi des tunnels SSH, SSL/TLS et HTTP(S) ou WebSocket, des connexions groupées, des pilotes ODBC et, depuis la 9.9.1, ADBC avec Flight SQL.",
          "Selon le README, les versions et paquets sont mis à jour chaque mois. La dernière version est la 27.0.0 du 31 décembre 2026."
        ]
      },
      setup: {
        id: "setup",
        title: "Installer et configurer Kangaroo",
        content: [
          "**Installez-le, connectez une base, puis ajoutez un fournisseur IA.**"
        ],
        numberedItems: [
          "Téléchargez l’installateur sur la [page de téléchargement](https://www.datatable.online/en/download/) ou, sous Windows, lancez `winget install Taozuhong.KangarooMultiple` (voir le [guide Windows](https://www.datatable.online/en/document/install-windows.html)).",
          "Sous macOS l’application n’est pas signée : suivez le [guide d’installation](https://www.datatable.online/en/document/install-macos.html) pour l’ouvrir et vérifiez qu’elle provient bien du projet.",
          "Créez une connexion à votre base ; les tunnels SSH et SSL/TLS sont pris en charge.",
          "Ouvrez les **préférences** et configurez un fournisseur IA avant d’utiliser l’assistant.",
          "Pour un usage commercial, achetez une licence sur la [page d’achat](https://www.datatable.online/en/buy.html) après l’évaluation de 14 jours."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Configuration matérielle requise",
        content: [
          "**L’éditeur indique 1 Go de RAM pour l’application elle-même.**"
        ],
        items: [
          "**Mémoire :** 1 Go de RAM sous Windows, macOS et Linux ([configuration requise](https://www.datatable.online/en/document/system-requirements.html), mise à jour en 2023).",
          "**Windows :** le guide d’installation recommande Windows 10 64 bits ou plus récent.",
          "**macOS :** les fichiers 27.0.0 sont réservés à Apple Silicon (arm64).",
          "**Linux :** x86-64."
        ]
      },
      details: {
        id: "ai-and-providers",
        title: "IA et fournisseurs : API cloud citées, modèles locaux non documentés",
        content: [
          "**Kangaroo n’a pas de modèle propre ; l’assistant IA utilise le fournisseur que vous configurez dans les préférences.** La liste des fonctionnalités cite le text-to-SQL, le formatage et la minification du SQL, la traduction de schémas et de fichiers, l’analyse et le diagnostic, et un chat IA.",
          "Les notes de version citent les API de DeepSeek, Google Gemini et Anthropic Claude, la récupération de modèles par compatibilité d’API, des outils MCP et un registre MCP et ACP. Elles ne citent aucun moteur local comme Ollama."
        ],
        columns: [
          "Réglage",
          "Ce que disent les documents"
        ],
        rows: [
          {
            "Réglage": "Assistant IA",
            "Ce que disent les documents": "Text-to-SQL, formatage SQL, traduction de schémas et de fichiers, analyse et diagnostic, chat"
          },
          {
            "Réglage": "Fournisseurs cités dans les notes de version",
            "Ce que disent les documents": "DeepSeek, API Google Gemini, API Messages d’Anthropic Claude"
          },
          {
            "Réglage": "Agents et outils",
            "Ce que disent les documents": "Agents et registre Agent Client Protocol (ACP) ; registre et outils MCP (version 9.9.1)"
          },
          {
            "Réglage": "Modèles locaux",
            "Ce que disent les documents": "Non mentionnés dans les notes de version ni sur le site"
          },
          {
            "Réglage": "Où vont les requêtes IA",
            "Ce que disent les documents": "Non décrit : la politique de confidentialité ne mentionne pas la fonction IA"
          }
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemples d’utilisation",
        items: [
          "**Texte vers SQL :** décrivez le rapport voulu et relisez le SQL généré avant de l’exécuter.",
          "**Nettoyer une requête :** faites formater ou compacter une longue instruction.",
          "**Traduire un schéma ou un fichier :** utilisez la traduction de l’assistant et vérifiez le résultat.",
          "**Synchroniser des connexions :** comparez et synchronisez structure ou données entre deux connexions."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs courantes",
        items: [
          "**Acheter l’édition d’une seule base pour plusieurs moteurs :** l’édition Multiple est prévue pour plusieurs moteurs.",
          "**Compter sur une licence pour deux ordinateurs :** chaque licence vaut pour un appareil.",
          "**Attendre un remboursement :** la page d’achat indique que les biens virtuels ne sont pas remboursables.",
          "**Lire « paiement unique » comme mises à jour à vie :** elle inclut un an de mises à niveau.",
          "**Attendre un modèle local :** aucun moteur local n’est mentionné."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Prix, licence et confidentialité",
        content: [
          "**Kangaroo est un logiciel payant à code fermé.** Le README du dépôt dit que le projet GitHub ne sert qu’à la localisation et aux retours des utilisateurs, et le fichier LICENSE renvoie au contrat de licence utilisateur final."
        ],
        items: [
          "Selon la page d’achat, les abonnements non commerciaux commencent à 19 $ par an pour une édition à une seule base de données et à 49 $ par an pour l’édition Multiple ; les abonnements commerciaux commencent à 99 $ et 249 $. Les prix sont en USD hors TVA et valent pour un appareil. Les prix en France peuvent varier.",
          "La page d’achat liste des options trimestrielles, annuelles, à paiement unique et perpétuelles. Elle dit qu’une licence à paiement unique inclut un an de mises à niveau et que les biens virtuels ne sont pas remboursables.",
          "Le contrat de licence utilisateur final interdit la rétro-ingénierie et dit qu’une licence commerciale est nécessaire après une évaluation de 14 jours.",
          "La politique de confidentialité indique que les données d’usage anonymes ne sont envoyées que si vous activez « Send Anonymous Usage Info » dans les préférences. Elles portent alors sur la version, le système d’exploitation, la résolution d’écran, les paramètres régionaux, le pays d’après l’adresse IP, les noms d’opérations, la durée d’utilisation et les traces d’erreur.",
          "La politique dit que les sauvegardes restent sur votre ordinateur et qu’elle ne partage pas de données avec des sociétés tierces. Elle a été mise à jour pour la dernière fois en 2023 et ne mentionne pas la fonction IA.",
          "La politique et le contrat n’indiquent ni adresse d’entreprise ni droit applicable."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Kangaroo face aux alternatives",
        content: [
          "Ces outils de données figurent aussi dans l’annuaire."
        ],
        columns: [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        rows: [
          {
            Outil: "Kangaroo",
            "À choisir si": "Vous voulez un client de bureau natif pour huit moteurs de bases de données avec assistant IA",
            Prix: "Licence payante"
          },
          {
            Outil: "[Chat2DB](/fr/power-local-llm/chat2db-review)",
            "À choisir si": "Vous voulez une édition communautaire gratuite et votre propre modèle d’IA",
            Prix: "Freemium"
          },
          {
            Outil: "[Grist](/fr/power-local-llm/grist-review)",
            "À choisir si": "Vous voulez un tableur relationnel que vous pouvez héberger vous-même plutôt qu’un client de bases de données",
            Prix: "Freemium"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "Kangaroo est-il open source ?",
            a: "Non. Le README GitHub dit que Kangaroo est un projet non open source et que le dépôt ne sert qu’à la localisation et aux retours des utilisateurs."
          },
          {
            q: "Kangaroo peut-il utiliser des modèles d’IA locaux ?",
            a: "Les notes de version citent les API de DeepSeek, Google Gemini et Anthropic Claude, et aucun moteur local."
          },
          {
            q: "Quelles bases de données Kangaroo prend-il en charge ?",
            a: "Selon le projet : MariaDB, MongoDB, MySQL, Oracle, PostgreSQL, Redis, SQLite et SQL Server, ainsi qu’ADBC avec Flight SQL depuis la version 9.9.1."
          },
          {
            q: "Existe-t-il une version gratuite ?",
            a: "La page d’achat ne propose que des formules payantes. Le contrat de licence décrit une version d’essai et une évaluation de 14 jours avant qu’une licence commerciale soit nécessaire."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: [
          "Kangaroo convient aux développeurs de bases de données qui veulent un client natif pour plusieurs moteurs et un assistant IA facultatif, et qui acceptent une licence payante à code fermé.",
          "À noter : les modèles locaux ne sont pas documentés, la politique de confidentialité ne mentionne pas la fonction IA et aucune adresse ni aucun pays d’entreprise n’est indiqué."
        ]
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[datatable.online](https://www.datatable.online/en/) — site du produit, fonctionnalités et téléchargements.",
          "[Page d’achat](https://www.datatable.online/en/buy.html) — formules et prix.",
          "[Notes de version](https://www.datatable.online/en/document/changelog.html) — version 27.0.0 et fonctions IA.",
          "[GitHub](https://github.com/dbkangaroo/kangaroo) — README et versions.",
          "[Politique de confidentialité](https://www.datatable.online/en/license/privacy-policy.html) et [contrat de licence](https://www.datatable.online/en/license/service-agreement.html) — conditions relatives aux données et à la licence.",
          "[Configuration requise](https://www.datatable.online/en/document/system-requirements.html), [guide macOS](https://www.datatable.online/en/document/install-macos.html) et [guide Windows](https://www.datatable.online/en/document/install-windows.html), consultés le 1er janvier 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lectures associées",
        items: [
          "[Avis sur Chat2DB](/fr/power-local-llm/chat2db-review) — un client de bases de données avec IA.",
          "[Annuaire des applications d’IA locale](/fr/directory) — plus d’outils d’IA locale."
        ]
      }
    }
  },
  ja: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-22",
    dateModified: "2026-12-22",
    next_refresh_due: "2027-06-22",
    theme: "Overview & Reference",
    heroImage: "/images/kangaroo-review-hero-ja.webp",
    title: "Kangarooレビュー：8種DB対応のAI搭載SQL",
    seoTitle: "Kangarooレビュー：8種DB対応のAI搭載SQL",
    intro: "Kangarooは、MariaDB、MongoDB、MySQL、Oracle、PostgreSQL、Redis、SQLite、SQL Serverに対応する有料のクローズドソースのデスクトップSQLクライアントで、設定したモデルプロバイダー経由で動くAIアシスタントを備えています。このレビューではダウンロード、価格、AIプロバイダー、プライバシーを扱います。",
    metaDescription: "Kangarooレビュー。8種類のデータベース対応のネイティブSQLクライアントで、AIアシスタント、MCP、ACPエージェントを搭載。導入手順、価格、プライバシーを解説。",
    twitterDescription: "Kangarooレビュー。8種類のデータベース対応のネイティブSQLクライアントで、AIアシスタント、MCP、ACPエージェントを搭載。導入手順、価格、プライバシーを解説。",
    audience: "複数のデータベースエンジンを1つのデスクトップクライアントで扱い、AIアシスタントも使いたく、有料でクローズドソースのライセンスを受け入れられる開発者やデータベース管理者。",
    readTime: "読了5分",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "kangaroo review",
    targetKeywords: [
      "kangaroo sql クライアント レビュー",
      "kangaroo データベースツール",
      "kangaroo ai sql クライアント",
      "kangaroo datatable.online",
      "デスクトップ sql クライアント text to sql"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Kangarooは、AIアシスタント、MCPツール、ACPエージェントを、8種類のデータベースに対応する1つのネイティブSQLクライアントにまとめています。** Windows、macOS、Linux向けの有料のクローズドソースのデスクトップソフトで、アシスタントは設定したモデルプロバイダーを呼び出します。",
    quickAnswerTop: {
      ja: {
        question: "KangarooはAIをローカルで実行しますか？",
        answer: "リリースノートにローカルのモデルエンジンは挙げられていません。KangarooのAIアシスタントは設定したプロバイダーを使い、リリースノートにはDeepSeek、Google Gemini、Anthropic ClaudeのAPIと、MCPおよびAgent Client Protocolのエージェントが挙げられています。",
        bullets: [
          "READMEによると、Kangarooはオープンソースではなく、GitHubリポジトリは翻訳とユーザーからのフィードバック専用です。",
          "購入ページによると、非商用のサブスクリプションは単一データベース版で年額19ドルからです。",
          "プライバシーポリシーによると、匿名の利用データは設定でそのオプションを有効にした場合にのみ送信されます。"
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "すぐ分かる答え",
        anchor: "quick-answer"
      },
      {
        label: "Kangarooの入手",
        anchor: "get-it"
      },
      {
        label: "概要表",
        anchor: "at-a-glance"
      },
      {
        label: "主な機能",
        anchor: "what-is-kangaroo"
      },
      {
        label: "Kangarooの導入手順",
        anchor: "setup"
      },
      {
        label: "動作環境",
        anchor: "hardware-requirements"
      },
      {
        label: "AIとプロバイダー",
        anchor: "ai-and-providers"
      },
      {
        label: "使い方の例",
        anchor: "usage-examples"
      },
      {
        label: "よくある間違い",
        anchor: "common-mistakes"
      },
      {
        label: "価格、ライセンス、プライバシー",
        anchor: "privacy"
      },
      {
        label: "代替候補",
        anchor: "vs-alternatives"
      },
      {
        label: "よくある質問",
        anchor: "faq"
      },
      {
        label: "結論",
        anchor: "verdict"
      },
      {
        label: "出典",
        anchor: "sources"
      },
      {
        label: "関連記事",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "key-takeaways",
        title: "重要ポイント",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Kangarooは、設定したモデルプロバイダーと連携するAIアシスタントを備えた、8種類のデータベースエンジン向けのネイティブなデスクトップSQLクライアントです。"
          },
          {
            type: "plain-terms",
            text: "データベースに接続し、SQLを書くか生成し、テーブルやデータモデルを設計し、AIアシスタントに質問できます。AI部分にはプロバイダーが必要です。"
          }
        ],
        items: [
          "プロジェクトによると、MariaDB、MongoDB、MySQL、Oracle、PostgreSQL、Redis、SQLite、SQL Serverに対応し、バージョン9.9.1からはADBC（Flight SQL）にも対応します。",
          "機能一覧には、text-to-SQL、SQLの整形、スキーマとファイルの翻訳、分析と診断、AIチャットが挙げられています。",
          "リリースノートにはDeepSeek、Google Gemini、Anthropic ClaudeのAPI対応、MCPツール、Agent Client Protocolのエージェントが挙げられています。",
          "1デバイスにつき1ライセンスの有料ソフトで、エンドユーザーライセンス契約には試用版と、商用ライセンスが必要になるまでの14日間の評価期間が記載されています。",
          "クローズドソースで、GitHubリポジトリは翻訳とフィードバック専用です。",
          "リリースノートによると、2026年12月31日付のバージョン27.0.0でAndroid、iOS、HarmonyOSへの対応が追加されました。"
        ],
        callouts: [
          {
            type: "note",
            text: "実機では試していません。PromptQuorumはKangarooをインストールも実行もしていません。根拠は2027年1月1日に読んだ公式サイト、リリースノート、ポリシーです。"
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Kangarooを入手する",
        content: [
          "**[公式サイト](https://www.datatable.online/en/download/)からWindows、macOS、Linux向けのインストーラーをダウンロードします。ファイルはGitHub Releasesにあります。** ライセンスは購入ページで別途購入します。"
        ],
        columns: [
          "項目",
          "リンク"
        ],
        rows: [
          {
            "項目": "公式サイト",
            "リンク": "[datatable.online](https://www.datatable.online/en/)"
          },
          {
            "項目": "デスクトップ版",
            "リンク": "[ダウンロードページ](https://www.datatable.online/en/download/)"
          },
          {
            "項目": "価格とライセンス",
            "リンク": "[購入ページ](https://www.datatable.online/en/buy.html)"
          },
          {
            "項目": "リリースノート",
            "リンク": "[リリースノート](https://www.datatable.online/en/document/changelog.html)"
          },
          {
            "項目": "GitHubリポジトリ",
            "リンク": "[GitHubのKangaroo](https://github.com/dbkangaroo/kangaroo)"
          },
          {
            "項目": "ライセンス条件",
            "リンク": "[エンドユーザーライセンス契約](https://www.datatable.online/en/license/service-agreement.html)"
          },
          {
            "項目": "プライバシーポリシー",
            "リンク": "[プライバシーポリシー](https://www.datatable.online/en/license/privacy-policy.html)"
          }
        ],
        note: "[GitHub Releases](https://github.com/dbkangaroo/kangaroo/releases)のバージョン27.0.0のファイル：Windows x64の.exe、Apple Silicon（arm64）向けmacOSの.dmg、Linux x86-64のAppImage、.deb、Archパッケージ。[macOSのインストールガイド](https://www.datatable.online/en/document/install-macos.html)はアプリを未署名と説明しています。9.7.1のリリースノートでWindows向けのデジタル署名が追加されました。"
      },
      atAGlance: {
        id: "at-a-glance",
        title: "概要表",
        columns: [
          "項目",
          "Kangaroo"
        ],
        rows: [
          {
            "項目": "バージョン",
            Kangaroo: "27.0.0（2026年12月31日公開）"
          },
          {
            "項目": "最終更新",
            Kangaroo: "2027年1月1日"
          },
          {
            "項目": "ライセンス",
            Kangaroo: "プロプライエタリ（独自のエンドユーザーライセンス契約）"
          },
          {
            "項目": "プラットフォーム",
            Kangaroo: "Windows、macOS、Linux。リリースノートでAndroid、iOS、HarmonyOSを追加"
          },
          {
            "項目": "AI",
            Kangaroo: "プロバイダー経由のAIアシスタント（DeepSeek、Gemini、ClaudeのAPIを記載）、MCP、ACP。ローカルエンジンの記載なし"
          },
          {
            "項目": "価格",
            Kangaroo: "有料：年額19ドルから（単一データベース、非商用）、商用は年額99ドルから。購入ページ、2027年1月1日"
          },
          {
            "項目": "作者",
            Kangaroo: "Taozuhong（datatable.online）"
          }
        ]
      },
      whatIs: {
        id: "what-is-kangaroo",
        title: "Kangarooの主な機能",
        content: [
          "**Kangarooは、GTKとlibadwaitaを使ってValaで書かれた、ネイティブのデスクトップSQLクライアント兼データベース管理ツールです。** ウェブサイトによると、性能とシンプルな画面に重点を置いています。",
          "機能一覧には、データのグリッド、フォーム、テキスト、マップ表示、補完付きSQLエディター、ビジュアルSQLビルダー、テーブル・ビュー・ルーチンのデザイナー、フォワードエンジニアリング付きの論理・物理データモデル、インポートとエクスポート（CSV、JSON、XML、Markdown、HTML）、接続間の構造とデータの同期が挙げられています。",
          "SSHトンネル、SSL/TLS、HTTP(S)またはWebSocketトンネル、接続のグループ化、ODBCドライバー、9.9.1以降のADBC（Flight SQL）も挙げられています。",
          "READMEによると、バージョンとパッケージは毎月更新されます。最新リリースは2026年12月31日のバージョン27.0.0です。"
        ]
      },
      setup: {
        id: "setup",
        title: "Kangarooの導入手順",
        content: [
          "**インストールし、データベースに接続して、AIプロバイダーを追加します。**"
        ],
        numberedItems: [
          "[ダウンロードページ](https://www.datatable.online/en/download/)からインストーラーを入手するか、Windowsでは`winget install Taozuhong.KangarooMultiple`を実行します（[Windowsのガイド](https://www.datatable.online/en/document/install-windows.html)を参照）。",
          "macOS版は未署名です。[インストールガイド](https://www.datatable.online/en/document/install-macos.html)の手順で開き、公式の配布元から入手したことを確認してください。",
          "データベースへの接続を作成します。SSHトンネルとSSL/TLSに対応しています。",
          "**設定**を開き、アシスタントを使う前にAIプロバイダーを設定します。",
          "商用利用は、14日間の評価後に[購入ページ](https://www.datatable.online/en/buy.html)でライセンスを購入します。"
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "動作環境",
        content: [
          "**開発元はアプリ自体の動作にRAM 1 GBを挙げています。**"
        ],
        items: [
          "**メモリ：** Windows、macOS、LinuxでRAM 1 GB（[システム要件](https://www.datatable.online/en/document/system-requirements.html)、2023年更新）。",
          "**Windows：** インストールガイドは64ビット版のWindows 10以降を推奨しています。",
          "**macOS：** 27.0.0のファイルはApple Silicon（arm64）向けのみです。",
          "**Linux：** x86-64。"
        ]
      },
      details: {
        id: "ai-and-providers",
        title: "AIとプロバイダー：クラウドAPIの記載あり、ローカルモデルは記載なし",
        content: [
          "**Kangaroo自体にモデルはなく、AIアシスタントは設定でお客様が指定したプロバイダーを使います。** 機能一覧には、text-to-SQL、SQLの整形と圧縮、スキーマとファイルの翻訳、分析と診断、AIチャットが挙げられています。",
          "リリースノートにはDeepSeek、Google Gemini、Anthropic ClaudeのAPI対応、API互換によるモデルの取得、MCPツール、MCPとACPのレジストリが挙げられています。Ollamaのようなローカルエンジンは挙げられていません。"
        ],
        columns: [
          "設定",
          "ドキュメントの記載"
        ],
        rows: [
          {
            "設定": "AIアシスタント",
            "ドキュメントの記載": "text-to-SQL、SQLの整形、スキーマとファイルの翻訳、分析と診断、チャット"
          },
          {
            "設定": "リリースノートに記載のプロバイダー",
            "ドキュメントの記載": "DeepSeek、Google Gemini API、Anthropic Claude Messages API"
          },
          {
            "設定": "エージェントとツール",
            "ドキュメントの記載": "Agent Client Protocol（ACP）のエージェントとレジストリ、MCPのレジストリとツール（バージョン9.9.1）"
          },
          {
            "設定": "ローカルモデル",
            "ドキュメントの記載": "リリースノートにも公式サイトにも記載なし"
          },
          {
            "設定": "AIリクエストの送信先",
            "ドキュメントの記載": "記載なし：プライバシーポリシーはAI機能に触れていません"
          }
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使い方の例",
        items: [
          "**テキストからSQL：** 欲しいレポートを説明し、生成されたSQLを読んでから実行します。",
          "**クエリの整理：** 長い文を整形または圧縮してもらいます。",
          "**スキーマやファイルの翻訳：** アシスタントの翻訳機能を使い、結果を確認します。",
          "**接続の同期：** 2つの接続間で構造やデータを比較して同期します。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくある間違い",
        items: [
          "**1種類向けの版を複数エンジン用に買う：** 複数エンジン向けにはMultiple版があります。",
          "**1つのライセンスで2台使うつもりになる：** ライセンスは1台分です。",
          "**返金を期待する：** 購入ページはデジタル商品を返金不可としています。",
          "**「買い切り」を永久アップグレードと読む：** 含まれるアップグレードは1年分です。",
          "**ローカルモデルを期待する：** ローカルエンジンの記載はありません。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "価格、ライセンス、プライバシー",
        content: [
          "**Kangarooは有料のクローズドソースソフトウェアです。** リポジトリのREADMEによると、GitHubプロジェクトはローカライズとユーザーからのフィードバック専用で、LICENSEファイルはエンドユーザーライセンス契約を指しています。"
        ],
        items: [
          "購入ページによると、非商用のサブスクリプションは単一データベース版で年額19ドルから、Multiple版で年額49ドルからです。商用は99ドルと249ドルからです。価格は税抜きのUSDで、1デバイス分です。価格は地域により異なります。",
          "購入ページには四半期、年額、買い切り、永久ライセンスの選択肢があります。買い切りライセンスには1年分のアップグレードが含まれ、デジタル商品は返金不可と記載されています。",
          "エンドユーザーライセンス契約はリバースエンジニアリングを禁じ、14日間の評価の後は商用ライセンスが必要としています。",
          "プライバシーポリシーによると、匿名の利用データは設定で「Send Anonymous Usage Info」を有効にした場合にのみ送信されます。その場合、バージョン、OS、画面解像度、ロケール、IPアドレスに基づく国、操作名、利用時間、エラーのスタックトレースが対象です。",
          "ポリシーによると、バックアップはお使いのコンピューターに保存され、第三者の企業とはデータを共有しません。最終更新は2023年で、AI機能には触れていません。",
          "ポリシーと契約には、会社の住所も準拠法も記載がありません。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Kangarooと代替ツールの比較",
        content: [
          "これらのデータツールもディレクトリに掲載されています。"
        ],
        columns: [
          "ツール",
          "選ぶ場面",
          "価格"
        ],
        rows: [
          {
            "ツール": "Kangaroo",
            "選ぶ場面": "AIアシスタント付きで8種類のデータベースエンジンに対応するネイティブなデスクトップクライアントがほしいとき",
            "価格": "有料ライセンス"
          },
          {
            "ツール": "[Chat2DB](/ja/power-local-llm/chat2db-review)",
            "選ぶ場面": "無料のコミュニティ版と自分のAIモデルを使いたいとき",
            "価格": "フリーミアム"
          },
          {
            "ツール": "[Grist](/ja/power-local-llm/grist-review)",
            "選ぶ場面": "データベースクライアントではなく、自分でホストできるリレーショナル表計算がほしいとき",
            "価格": "フリーミアム"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "Kangarooはオープンソースですか？",
            a: "いいえ。GitHubのREADMEは、Kangarooはオープンソースではないプロジェクトで、リポジトリはローカライズとユーザーからのフィードバック専用だとしています。"
          },
          {
            q: "KangarooでローカルのAIモデルを使えますか？",
            a: "リリースノートに挙げられているのはDeepSeek、Google Gemini、Anthropic ClaudeのAPIで、ローカルエンジンはありません。"
          },
          {
            q: "Kangarooはどのデータベースに対応していますか？",
            a: "プロジェクトによると、MariaDB、MongoDB、MySQL、Oracle、PostgreSQL、Redis、SQLite、SQL Serverに対応し、バージョン9.9.1からはADBC（Flight SQL）にも対応します。"
          },
          {
            q: "無料版はありますか？",
            a: "購入ページにあるのは有料プランだけです。ライセンス契約には試用版と14日間の評価が記載されており、その後の商用利用にはライセンスが必要です。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "結論",
        content: [
          "Kangarooは、複数のエンジンに対応するネイティブクライアントと任意のAIアシスタントを求め、有料でクローズドソースのライセンスを受け入れられるデータベース開発者に向いています。",
          "留意点：ローカルモデルの記載がなく、プライバシーポリシーはAI機能に触れておらず、会社の住所も国も示されていません。"
        ]
      },
      sources: {
        id: "sources",
        title: "出典",
        items: [
          "[datatable.online](https://www.datatable.online/en/) — 製品サイト、機能、ダウンロード。",
          "[購入ページ](https://www.datatable.online/en/buy.html) — プランと価格。",
          "[リリースノート](https://www.datatable.online/en/document/changelog.html)：バージョン27.0.0とAI機能。",
          "[GitHub](https://github.com/dbkangaroo/kangaroo) — READMEとリリース。",
          "[プライバシーポリシー](https://www.datatable.online/en/license/privacy-policy.html)と[ライセンス契約](https://www.datatable.online/en/license/service-agreement.html) — データとライセンスの条件。",
          "[システム要件](https://www.datatable.online/en/document/system-requirements.html)、[macOSガイド](https://www.datatable.online/en/document/install-macos.html)、[Windowsガイド](https://www.datatable.online/en/document/install-windows.html)（2027年1月1日閲覧）。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[Chat2DBレビュー](/ja/power-local-llm/chat2db-review) — AI対応のデータベースクライアント。",
          "[ローカルAIアプリディレクトリ](/ja/directory) — そのほかのローカルAIツール。"
        ]
      }
    }
  },
  zh: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-22",
    dateModified: "2026-12-22",
    next_refresh_due: "2027-06-22",
    theme: "Overview & Reference",
    heroImage: "/images/kangaroo-review-hero-zh.webp",
    title: "Kangaroo 评测：支持八种数据库的 AI SQL 客户端",
    seoTitle: "Kangaroo 评测：支持八种数据库的 AI SQL 客户端",
    intro: "Kangaroo 是一款付费、闭源的桌面 SQL 客户端，支持 MariaDB、MongoDB、MySQL、Oracle、PostgreSQL、Redis、SQLite 和 SQL Server，其 AI 助手通过你配置的模型服务商工作。本评测涵盖下载、价格、AI 服务商和隐私。",
    metaDescription: "Kangaroo 评测：支持八种数据库的原生 SQL 客户端，内置 AI 助手、MCP 与 ACP 代理，支持 Windows、macOS、Linux。介绍安装步骤、价格与隐私。",
    twitterDescription: "Kangaroo 评测：支持八种数据库的原生 SQL 客户端，内置 AI 助手、MCP 与 ACP 代理，支持 Windows、macOS、Linux。介绍安装步骤、价格与隐私。",
    audience: "希望用一个桌面客户端管理多种数据库引擎并使用 AI 助手，且能接受付费闭源许可证的开发者和数据库管理员。",
    readTime: "阅读约5分钟",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "kangaroo review",
    targetKeywords: [
      "kangaroo sql 客户端 评测",
      "kangaroo 数据库工具",
      "kangaroo ai sql 客户端",
      "kangaroo datatable.online",
      "桌面 sql 客户端 text to sql"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Kangaroo 把 AI 助手、MCP 工具和 ACP 代理装进一个支持八种数据库的原生 SQL 客户端。** 它是付费、闭源的桌面软件，支持 Windows、macOS 和 Linux，助手调用你自己配置的模型服务商。",
    quickAnswerTop: {
      zh: {
        question: "Kangaroo 会在本地运行 AI 吗？",
        answer: "发行说明没有提到本地模型引擎。Kangaroo 的 AI 助手使用你配置的服务商：发行说明提到 DeepSeek、Google Gemini、Anthropic Claude 的 API 以及 MCP 和 Agent Client Protocol 代理。",
        bullets: [
          "据 README，Kangaroo 不是开源软件，其 GitHub 仓库只用于翻译和用户反馈。",
          "据购买页面，非商业订阅从单一数据库版每年 19 美元起。",
          "隐私政策称，只有在偏好设置中启用该选项后，才会发送匿名使用数据。"
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "快速回答",
        anchor: "quick-answer"
      },
      {
        label: "获取 Kangaroo",
        anchor: "get-it"
      },
      {
        label: "概览",
        anchor: "at-a-glance"
      },
      {
        label: "主要功能",
        anchor: "what-is-kangaroo"
      },
      {
        label: "Kangaroo 安装与设置",
        anchor: "setup"
      },
      {
        label: "硬件要求",
        anchor: "hardware-requirements"
      },
      {
        label: "AI 与服务商",
        anchor: "ai-and-providers"
      },
      {
        label: "使用示例",
        anchor: "usage-examples"
      },
      {
        label: "常见错误",
        anchor: "common-mistakes"
      },
      {
        label: "价格、许可证与隐私",
        anchor: "privacy"
      },
      {
        label: "同类工具",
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
        label: "来源",
        anchor: "sources"
      },
      {
        label: "相关阅读",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "key-takeaways",
        title: "核心要点",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Kangaroo 是支持八种数据库引擎的原生桌面 SQL 客户端，其 AI 助手与你配置的模型服务商对话。"
          },
          {
            type: "plain-terms",
            text: "你可以连接数据库、编写或生成 SQL、设计表和数据模型，并向 AI 助手求助；AI 部分需要服务商。"
          }
        ],
        items: [
          "据项目介绍，它支持 MariaDB、MongoDB、MySQL、Oracle、PostgreSQL、Redis、SQLite 和 SQL Server，自 9.9.1 版起还支持 ADBC 与 Flight SQL。",
          "功能列表提到 text-to-SQL、SQL 格式化、架构与文件翻译、分析与诊断，以及 AI 对话。",
          "发布说明提到支持 DeepSeek、Google Gemini 和 Anthropic Claude 的 API、MCP 工具和 Agent Client Protocol 智能体。",
          "这是按设备授权的付费软件；最终用户许可协议提到试用版，以及需要商业许可证之前的 14 天评估期。",
          "它是闭源软件：GitHub 仓库只用于翻译和反馈。",
          "发行说明称，2026 年 12 月 31 日的 27.0.0 版增加了对 Android、iOS 和 HarmonyOS 的支持。"
        ],
        callouts: [
          {
            type: "note",
            text: "未经实机试用：PromptQuorum 未安装或运行过 Kangaroo。依据为 2027 年 1 月 1 日阅读的官网、发行说明和政策文件。"
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "获取 Kangaroo",
        content: [
          "**从[项目网站](https://www.datatable.online/en/download/)下载 Windows、macOS 或 Linux 安装包；文件托管在 GitHub Releases。** 许可证需在购买页面另行购买。"
        ],
        columns: [
          "项目",
          "链接"
        ],
        rows: [
          {
            "项目": "官网",
            "链接": "[datatable.online](https://www.datatable.online/en/)"
          },
          {
            "项目": "桌面版下载",
            "链接": "[下载页面](https://www.datatable.online/en/download/)"
          },
          {
            "项目": "价格与许可证",
            "链接": "[购买页面](https://www.datatable.online/en/buy.html)"
          },
          {
            "项目": "发布说明",
            "链接": "[发布说明](https://www.datatable.online/en/document/changelog.html)"
          },
          {
            "项目": "GitHub 仓库",
            "链接": "[GitHub 上的 Kangaroo](https://github.com/dbkangaroo/kangaroo)"
          },
          {
            "项目": "许可条款",
            "链接": "[最终用户许可协议](https://www.datatable.online/en/license/service-agreement.html)"
          },
          {
            "项目": "隐私政策",
            "链接": "[隐私政策](https://www.datatable.online/en/license/privacy-policy.html)"
          }
        ],
        note: "[GitHub Releases](https://github.com/dbkangaroo/kangaroo/releases) 上的 27.0.0 版文件：Windows x64 的 .exe、面向 Apple Silicon（arm64）的 macOS .dmg，以及 Linux x86-64 的 AppImage、.deb 和 Arch 包。[macOS 安装指南](https://www.datatable.online/en/document/install-macos.html)称该应用未签名；9.7.1 发行说明为 Windows 增加了数字签名。"
      },
      atAGlance: {
        id: "at-a-glance",
        title: "概览",
        columns: [
          "项目",
          "Kangaroo"
        ],
        rows: [
          {
            "项目": "版本",
            Kangaroo: "27.0.0（2026 年 12 月 31 日发布）"
          },
          {
            "项目": "最近更新",
            Kangaroo: "2027 年 1 月 1 日"
          },
          {
            "项目": "许可证",
            Kangaroo: "专有（自有的最终用户许可协议）"
          },
          {
            "项目": "平台",
            Kangaroo: "Windows、macOS、Linux；发行说明新增 Android、iOS、HarmonyOS"
          },
          {
            "项目": "AI",
            Kangaroo: "通过服务商使用的 AI 助手（提到 DeepSeek、Gemini 和 Claude 的 API）、MCP 和 ACP；未提到本地引擎"
          },
          {
            "项目": "价格",
            Kangaroo: "付费：非商业（单一数据库）每年 19 美元起，商业每年 99 美元起；购买页面，2027年1月1日"
          },
          {
            "项目": "作者",
            Kangaroo: "Taozuhong（datatable.online）"
          }
        ]
      },
      whatIs: {
        id: "what-is-kangaroo",
        title: "Kangaroo 的功能",
        content: [
          "**Kangaroo 是用 Vala 配合 GTK 和 libadwaita 编写的原生桌面 SQL 客户端兼数据库管理工具。** 官网称其注重性能和简洁的界面。",
          "功能列表提到数据的网格、表单、文本和地图视图，带补全的 SQL 编辑器，可视化 SQL 构建器，表、视图和例程的设计器，带正向工程的逻辑与物理数据模型，导入导出（CSV、JSON、XML、Markdown、HTML），以及连接之间的结构与数据同步。",
          "它还提到 SSH 隧道、SSL/TLS 和 HTTP(S) 或 WebSocket 隧道、连接分组、ODBC 驱动，以及自 9.9.1 起的 ADBC 与 Flight SQL。",
          "README 称版本和软件包每月更新。最新版本是 2026 年 12 月 31 日的 27.0.0。"
        ]
      },
      setup: {
        id: "setup",
        title: "Kangaroo 安装与设置",
        content: [
          "**安装软件，连接数据库，再添加 AI 服务商。**"
        ],
        numberedItems: [
          "从[下载页面](https://www.datatable.online/en/download/)下载安装包，或在 Windows 上运行 `winget install Taozuhong.KangarooMultiple`（见 [Windows 指南](https://www.datatable.online/en/document/install-windows.html)）。",
          "macOS 版未签名，请按[安装指南](https://www.datatable.online/en/document/install-macos.html)打开，并确认文件来自项目官方。",
          "创建到数据库的连接；支持 SSH 隧道和 SSL/TLS。",
          "打开**偏好设置**，在使用助手前配置 AI 服务商。",
          "商业使用请在 14 天评估期后到[购买页面](https://www.datatable.online/en/buy.html)购买许可证。"
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "硬件要求",
        content: [
          "**开发方给出的应用内存要求是 1 GB。**"
        ],
        items: [
          "**内存：**Windows、macOS、Linux 均为 1 GB（[系统要求](https://www.datatable.online/en/document/system-requirements.html)，更新于 2023 年）。",
          "**Windows：**安装指南推荐 64 位 Windows 10 及以上。",
          "**macOS：**27.0.0 版文件仅支持 Apple Silicon（arm64）。",
          "**Linux：**x86-64。"
        ]
      },
      details: {
        id: "ai-and-providers",
        title: "AI 与服务商：提到云端 API，本地模型无文档说明",
        content: [
          "**Kangaroo 自身没有模型；AI 助手使用你在偏好设置中配置的服务商。** 功能列表提到 text-to-SQL、SQL 格式化与压缩、架构与文件翻译、分析与诊断，以及 AI 对话。",
          "发行说明提到 DeepSeek、Google Gemini 和 Anthropic Claude 的 API 支持、通过 API 兼容方式拉取模型、MCP 工具以及 MCP 和 ACP 注册表，没有提到 Ollama 之类的本地引擎。"
        ],
        columns: [
          "设置",
          "文档说明"
        ],
        rows: [
          {
            "设置": "AI 助手",
            "文档说明": "text-to-SQL、SQL 格式化、架构与文件翻译、分析与诊断、对话"
          },
          {
            "设置": "发布说明中提到的服务商",
            "文档说明": "DeepSeek、Google Gemini API、Anthropic Claude Messages API"
          },
          {
            "设置": "智能体与工具",
            "文档说明": "Agent Client Protocol（ACP）智能体与注册表；MCP 注册表与工具（9.9.1 版）"
          },
          {
            "设置": "本地模型",
            "文档说明": "发行说明和官网均未提及"
          },
          {
            "设置": "AI 请求发往何处",
            "文档说明": "未说明：隐私政策没有提到 AI 功能"
          }
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使用示例",
        items: [
          "**文本生成 SQL：**描述需要的报表，执行前先阅读生成的 SQL。",
          "**整理查询：**让它格式化或压缩长语句。",
          "**翻译模式或文件：**使用助手的翻译功能，并检查结果。",
          "**同步连接：**比较并同步两个连接之间的结构或数据。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        items: [
          "**为多种数据库购买单库版本：**多引擎请选 Multiple 版。",
          "**以为一个许可证能用于两台电脑：**每个许可证限一台设备。",
          "**指望退款：**购买页面称虚拟商品不可退款。",
          "**把“一次性”理解为终身升级：**只含一年升级。",
          "**指望本地模型：**没有提到任何本地引擎。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "价格、许可证与隐私",
        content: [
          "**Kangaroo 是付费的闭源软件。** 仓库 README 称 GitHub 项目只用于本地化和用户反馈，LICENSE 文件指向最终用户许可协议。"
        ],
        items: [
          "据购买页面，非商业订阅从单一数据库版每年 19 美元、Multiple 版每年 49 美元起；商业订阅从 99 美元和 249 美元起。价格以美元计、不含增值税，适用于一台设备。",
          "购买页面列出按季度、按年、一次性和永久授权的选项。页面称一次性许可证包含一年升级，虚拟商品不可退款。",
          "最终用户许可协议禁止逆向工程，并称 14 天评估期后需要商业许可证。",
          "隐私政策称，只有在偏好设置中启用“Send Anonymous Usage Info”后才会发送匿名使用数据。启用后涵盖版本、操作系统、屏幕分辨率、区域设置、根据 IP 地址判断的国家、操作名称、使用时长和错误堆栈跟踪。",
          "政策称备份保存在你的电脑上，也不会与第三方公司共享数据。它最后更新于 2023 年，没有提到 AI 功能。",
          "政策和协议都没有给出公司地址或适用法律。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Kangaroo 与替代方案",
        content: [
          "这些数据工具也收录在目录中。"
        ],
        columns: [
          "工具",
          "适合场景",
          "价格"
        ],
        rows: [
          {
            "工具": "Kangaroo",
            "适合场景": "想要带 AI 助手、支持八种数据库引擎的原生桌面客户端",
            "价格": "付费许可证"
          },
          {
            "工具": "[Chat2DB](/zh/power-local-llm/chat2db-review)",
            "适合场景": "想要免费社区版和自己的 AI 模型",
            "价格": "免费增值"
          },
          {
            "工具": "[Grist](/zh/power-local-llm/grist-review)",
            "适合场景": "想要可自行托管的关系型电子表格，而不是数据库客户端",
            "价格": "免费增值"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "Kangaroo 是开源软件吗？",
            a: "不是。GitHub 的 README 称 Kangaroo 是非开源项目，仓库只用于本地化和用户反馈。"
          },
          {
            q: "Kangaroo 能使用本地 AI 模型吗？",
            a: "发行说明提到的是 DeepSeek、Google Gemini 和 Anthropic Claude 的 API，没有本地引擎。"
          },
          {
            q: "Kangaroo 支持哪些数据库？",
            a: "据项目介绍：MariaDB、MongoDB、MySQL、Oracle、PostgreSQL、Redis、SQLite 和 SQL Server，自 9.9.1 版起还支持 ADBC 与 Flight SQL。"
          },
          {
            q: "有免费版吗？",
            a: "购买页面只列出付费方案。许可协议描述了试用版和 14 天评估期，之后的商业使用需要许可证。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: [
          "Kangaroo 适合希望用一个原生客户端管理多种引擎、并可选用 AI 助手，且能接受付费闭源许可证的数据库开发者。",
          "需要留意：本地模型没有文档说明，隐私政策没有提到 AI 功能，也没有给出公司地址或国家。"
        ]
      },
      sources: {
        id: "sources",
        title: "来源",
        items: [
          "[datatable.online](https://www.datatable.online/en/) — 产品官网、功能与下载。",
          "[购买页面](https://www.datatable.online/en/buy.html) — 方案与价格。",
          "[发行说明](https://www.datatable.online/en/document/changelog.html)：27.0.0 版与 AI 功能。",
          "[GitHub](https://github.com/dbkangaroo/kangaroo) — README 与发行版。",
          "[隐私政策](https://www.datatable.online/en/license/privacy-policy.html)和[许可协议](https://www.datatable.online/en/license/service-agreement.html) — 数据与许可条款。",
          "[系统要求](https://www.datatable.online/en/document/system-requirements.html)、[macOS 指南](https://www.datatable.online/en/document/install-macos.html)和 [Windows 指南](https://www.datatable.online/en/document/install-windows.html)，2027 年 1 月 1 日阅读。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
          "[Chat2DB 评测](/zh/power-local-llm/chat2db-review) — 一款 AI 数据库客户端。",
          "[本地 AI 应用目录](/zh/directory) — 更多本地 AI 工具。"
        ]
      }
    }
  },
  pt: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-22",
    dateModified: "2026-12-22",
    next_refresh_due: "2027-06-22",
    theme: "Overview & Reference",
    heroImage: "/images/kangaroo-review-hero-pt.webp",
    title: "Análise do Kangaroo: cliente SQL com assistente de IA para oito bancos de dados",
    seoTitle: "Kangaroo: cliente SQL com IA para oito bancos de dados",
    intro: "O Kangaroo é um cliente SQL de desktop pago e de código fechado para MariaDB, MongoDB, MySQL, Oracle, PostgreSQL, Redis, SQLite e SQL Server, com um assistente de IA que funciona por meio dos provedores de modelos que você configurar. Esta análise cobre downloads, preço, provedores de IA e privacidade.",
    metaDescription: "Análise do Kangaroo: cliente SQL nativo para oito bancos de dados com assistente de IA, MCP e agentes ACP no Windows, macOS e Linux. Instalação e preço.",
    twitterDescription: "Análise do Kangaroo: cliente SQL nativo para oito bancos de dados com assistente de IA, MCP e agentes ACP no Windows, macOS e Linux. Instalação e preço.",
    audience: "Desenvolvedores e administradores de bancos de dados que querem um cliente de desktop para vários mecanismos de banco de dados e um assistente de IA, e que aceitam uma licença paga e de código fechado.",
    readTime: "5 min de leitura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "kangaroo review",
    targetKeywords: [
      "análise kangaroo cliente sql",
      "kangaroo ferramenta de banco de dados",
      "kangaroo cliente sql com ia",
      "kangaroo datatable.online",
      "cliente sql desktop text to sql"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**O Kangaroo reúne um assistente de IA, ferramentas MCP e agentes ACP em um cliente SQL nativo para oito bancos de dados.** É um software de desktop pago e de código fechado para Windows, macOS e Linux, e o assistente chama os provedores de modelos que você configurar.",
    quickAnswerTop: {
      pt: {
        question: "O Kangaroo executa a IA localmente?",
        answer: "As notas de versão não citam nenhum mecanismo de modelo local. O assistente de IA do Kangaroo usa os provedores que você configurar: as notas citam as APIs da DeepSeek, do Google Gemini e da Anthropic Claude, além de agentes MCP e Agent Client Protocol.",
        bullets: [
          "Segundo o README, o Kangaroo não é de código aberto e seu repositório no GitHub serve apenas para traduções e feedback dos usuários.",
          "Segundo a página de compra, as assinaturas não comerciais começam em US$ 19 por ano para uma edição de um único banco de dados.",
          "A política de privacidade diz que os dados de uso anônimos só são enviados se você ativar essa opção nas preferências."
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "Resposta rápida",
        anchor: "quick-answer"
      },
      {
        label: "Obter o Kangaroo",
        anchor: "get-it"
      },
      {
        label: "Visão geral",
        anchor: "at-a-glance"
      },
      {
        label: "O que faz",
        anchor: "what-is-kangaroo"
      },
      {
        label: "Instalar e configurar o Kangaroo",
        anchor: "setup"
      },
      {
        label: "Requisitos de hardware",
        anchor: "hardware-requirements"
      },
      {
        label: "IA e provedores",
        anchor: "ai-and-providers"
      },
      {
        label: "Exemplos de uso",
        anchor: "usage-examples"
      },
      {
        label: "Erros comuns",
        anchor: "common-mistakes"
      },
      {
        label: "Preço, licença e privacidade",
        anchor: "privacy"
      },
      {
        label: "Alternativas",
        anchor: "vs-alternatives"
      },
      {
        label: "FAQ",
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
        label: "Leituras relacionadas",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "key-takeaways",
        title: "Pontos principais",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "O Kangaroo é um cliente SQL de desktop nativo para oito mecanismos de banco de dados, com um assistente de IA que conversa com os provedores de modelos que você configurar."
          },
          {
            type: "plain-terms",
            text: "Você conecta seus bancos de dados, escreve ou gera SQL, projeta tabelas e modelos de dados e pede ajuda ao assistente de IA; a parte de IA precisa de um provedor."
          }
        ],
        items: [
          "Segundo o projeto, ele oferece suporte a MariaDB, MongoDB, MySQL, Oracle, PostgreSQL, Redis, SQLite e SQL Server, além de ADBC com Flight SQL desde a versão 9.9.1.",
          "A lista de recursos cita text-to-SQL, formatação de SQL, tradução de esquemas e arquivos, análise e diagnóstico e um chat de IA.",
          "As notas de versão citam suporte às APIs da DeepSeek, do Google Gemini e da Anthropic Claude, ferramentas MCP e agentes do Agent Client Protocol.",
          "É software pago, com uma licença por dispositivo; o contrato de licença do usuário final menciona uma versão de teste e uma avaliação de 14 dias antes de ser necessária uma licença comercial.",
          "O código é fechado: o repositório do GitHub serve apenas para traduções e feedback.",
          "A versão 27.0.0, de 31 de dezembro de 2026, adiciona suporte a Android, iOS e HarmonyOS, segundo as notas de versão."
        ],
        callouts: [
          {
            type: "note",
            text: "Sem teste próprio: a PromptQuorum não instalou nem executou o Kangaroo. Base: o site, as notas de versão e as políticas, lidos em 1º de janeiro de 2027."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Como obter o Kangaroo",
        content: [
          "**Baixe o instalador para Windows, macOS ou Linux no [site do projeto](https://www.datatable.online/en/download/); os arquivos ficam no GitHub Releases.** A licença é comprada à parte na página de compra."
        ],
        columns: [
          "Item",
          "Link"
        ],
        rows: [
          {
            Item: "Site",
            Link: "[datatable.online](https://www.datatable.online/en/)"
          },
          {
            Item: "Download para desktop",
            Link: "[Página de download](https://www.datatable.online/en/download/)"
          },
          {
            Item: "Preço e licenças",
            Link: "[Página de compra](https://www.datatable.online/en/buy.html)"
          },
          {
            Item: "Notas de versão",
            Link: "[Notas de versão](https://www.datatable.online/en/document/changelog.html)"
          },
          {
            Item: "Repositório do GitHub",
            Link: "[Kangaroo no GitHub](https://github.com/dbkangaroo/kangaroo)"
          },
          {
            Item: "Termos da licença",
            Link: "[Contrato de licença do usuário final](https://www.datatable.online/en/license/service-agreement.html)"
          },
          {
            Item: "Política de privacidade",
            Link: "[Política de privacidade](https://www.datatable.online/en/license/privacy-policy.html)"
          }
        ],
        note: "Arquivos da versão 27.0.0 no [GitHub Releases](https://github.com/dbkangaroo/kangaroo/releases): .exe para Windows x64, .dmg de macOS para Apple Silicon (arm64) e AppImage, .deb e pacote Arch para Linux x86-64. O [guia de instalação do macOS](https://www.datatable.online/en/document/install-macos.html) descreve o app como não assinado; as notas da 9.7.1 adicionam assinaturas digitais para Windows."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "Visão geral",
        columns: [
          "Atributo",
          "Kangaroo"
        ],
        rows: [
          {
            Atributo: "Versão",
            Kangaroo: "27.0.0 (lançada em 31 de dezembro de 2026)"
          },
          {
            Atributo: "Última atualização",
            Kangaroo: "1º de janeiro de 2027"
          },
          {
            Atributo: "Licença",
            Kangaroo: "Proprietária (contrato de licença do usuário final próprio)"
          },
          {
            Atributo: "Plataforma",
            Kangaroo: "Windows, macOS, Linux; as notas adicionam Android, iOS, HarmonyOS"
          },
          {
            Atributo: "IA",
            Kangaroo: "Assistente de IA por provedores (APIs da DeepSeek, Gemini e Claude citadas), MCP e ACP; nenhum mecanismo local citado"
          },
          {
            Atributo: "Preço",
            Kangaroo: "Pago: a partir de US$ 19 por ano (um banco de dados, uso não comercial) ou US$ 99 por ano (comercial); página de compra, 1º de janeiro de 2027"
          },
          {
            Atributo: "Autor",
            Kangaroo: "Taozuhong (datatable.online)"
          }
        ]
      },
      whatIs: {
        id: "what-is-kangaroo",
        title: "O que o Kangaroo faz",
        content: [
          "**O Kangaroo é um cliente SQL de desktop nativo e ferramenta de administração de bancos de dados escrita em Vala com GTK e libadwaita.** O site diz que o foco é desempenho e uma interface simples.",
          "A lista de recursos cita visualizações em grade, formulário, texto e mapa para os dados, um editor SQL com autocompletar, um construtor visual de SQL, designers de tabelas, views e rotinas, modelos de dados lógicos e físicos com engenharia direta, importação e exportação (CSV, JSON, XML, Markdown, HTML) e sincronização de estrutura e dados entre conexões.",
          "Cita também túneis SSH, SSL/TLS e HTTP(S) ou WebSocket, conexões agrupadas, drivers ODBC e, desde a 9.9.1, ADBC com Flight SQL.",
          "Segundo o README, as versões e pacotes são atualizados todo mês. A versão mais recente é a 27.0.0, de 31 de dezembro de 2026."
        ]
      },
      setup: {
        id: "setup",
        title: "Instalar e configurar o Kangaroo",
        content: [
          "**Instale, conecte um banco de dados e adicione um provedor de IA.**"
        ],
        numberedItems: [
          "Baixe o instalador na [página de download](https://www.datatable.online/en/download/) ou, no Windows, execute `winget install Taozuhong.KangarooMultiple` (veja o [guia do Windows](https://www.datatable.online/en/document/install-windows.html)).",
          "No macOS o app não é assinado: siga o [guia de instalação](https://www.datatable.online/en/document/install-macos.html) para abri-lo e confira se o arquivo veio do projeto.",
          "Crie uma conexão com o seu banco; túneis SSH e SSL/TLS são suportados.",
          "Abra **Preferências** e configure um provedor de IA antes de usar o assistente.",
          "Para uso comercial, compre uma licença na [página de compra](https://www.datatable.online/en/buy.html) após os 14 dias de avaliação."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Requisitos de hardware",
        content: [
          "**O fabricante indica 1 GB de RAM para o aplicativo.**"
        ],
        items: [
          "**Memória:** 1 GB de RAM no Windows, macOS e Linux ([requisitos do sistema](https://www.datatable.online/en/document/system-requirements.html), atualizados em 2023).",
          "**Windows:** o guia de instalação recomenda Windows 10 de 64 bits ou posterior.",
          "**macOS:** os arquivos 27.0.0 são somente para Apple Silicon (arm64).",
          "**Linux:** x86-64."
        ]
      },
      details: {
        id: "ai-and-providers",
        title: "IA e provedores: APIs na nuvem citadas, modelos locais sem documentação",
        content: [
          "**O Kangaroo não tem modelo próprio; o assistente de IA usa o provedor que você configurar nas preferências.** A lista de recursos cita text-to-SQL, formatação e minificação de SQL, tradução de esquemas e arquivos, análise e diagnóstico e um chat de IA.",
          "As notas de versão citam as APIs da DeepSeek, do Google Gemini e da Anthropic Claude, o download de modelos por compatibilidade de API, ferramentas MCP e um registro MCP e ACP. Não citam nenhum mecanismo local como o Ollama."
        ],
        columns: [
          "Configuração",
          "O que dizem os documentos"
        ],
        rows: [
          {
            "Configuração": "Assistente de IA",
            "O que dizem os documentos": "Text-to-SQL, formatação de SQL, tradução de esquemas e arquivos, análise e diagnóstico, chat"
          },
          {
            "Configuração": "Provedores citados nas notas de versão",
            "O que dizem os documentos": "DeepSeek, API do Google Gemini, API Messages da Anthropic Claude"
          },
          {
            "Configuração": "Agentes e ferramentas",
            "O que dizem os documentos": "Agentes e registro do Agent Client Protocol (ACP); registro e ferramentas MCP (versão 9.9.1)"
          },
          {
            "Configuração": "Modelos locais",
            "O que dizem os documentos": "Não citados nas notas de versão nem no site"
          },
          {
            "Configuração": "Para onde vão as solicitações de IA",
            "O que dizem os documentos": "Não descrito: a política de privacidade não menciona o recurso de IA"
          }
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemplos de uso",
        items: [
          "**Texto para SQL:** descreva o relatório desejado e leia o SQL gerado antes de executar.",
          "**Organizar uma consulta:** peça para formatar ou compactar uma instrução longa.",
          "**Traduzir um esquema ou arquivo:** use a tradução do assistente e revise o resultado.",
          "**Sincronizar conexões:** compare e sincronize estrutura ou dados entre duas conexões."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        items: [
          "**Comprar a edição de um banco para vários mecanismos:** para vários mecanismos existe a edição Multiple.",
          "**Contar com uma licença para dois computadores:** cada licença vale para um dispositivo.",
          "**Esperar reembolso:** a página de compra diz que bens virtuais não são reembolsáveis.",
          "**Entender “pagamento único” como atualizações vitalícias:** inclui um ano de atualizações.",
          "**Esperar um modelo local:** nenhum mecanismo local é citado."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Preço, licença e privacidade",
        content: [
          "**O Kangaroo é software pago e de código fechado.** O README do repositório diz que o projeto no GitHub serve apenas para localização e feedback dos usuários, e o arquivo LICENSE remete ao contrato de licença do usuário final."
        ],
        items: [
          "Segundo a página de compra, as assinaturas não comerciais começam em US$ 19 por ano para uma edição de um único banco de dados e em US$ 49 por ano para a edição Multiple; as comerciais começam em US$ 99 e US$ 249. Os preços estão em USD sem impostos e valem para um dispositivo. Os preços no Brasil podem variar.",
          "A página de compra lista opções trimestrais, anuais, de pagamento único e perpétuas. Ela diz que uma licença de pagamento único inclui um ano de atualizações e que bens virtuais não são reembolsáveis.",
          "O contrato de licença do usuário final proíbe engenharia reversa e diz que uma licença comercial é necessária após uma avaliação de 14 dias.",
          "A política de privacidade diz que os dados de uso anônimos só são enviados se você ativar “Send Anonymous Usage Info” nas preferências. Nesse caso, abrangem versão, sistema operacional, resolução de tela, localidade, país pelo endereço IP, nomes de operações, tempo de uso e rastreamentos de erro.",
          "A política diz que os backups ficam no seu computador e que ela não compartilha dados com empresas terceiras. Foi atualizada pela última vez em 2023 e não menciona o recurso de IA.",
          "A política e o contrato não informam endereço da empresa nem lei aplicável."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Kangaroo e alternativas",
        content: [
          "Estas ferramentas de dados também estão no diretório."
        ],
        columns: [
          "Ferramenta",
          "Escolha se",
          "Preço"
        ],
        rows: [
          {
            Ferramenta: "Kangaroo",
            "Escolha se": "Você quer um cliente de desktop nativo para oito mecanismos de banco de dados com assistente de IA",
            "Preço": "Licença paga"
          },
          {
            Ferramenta: "[Chat2DB](/pt/power-local-llm/chat2db-review)",
            "Escolha se": "Você quer uma edição comunitária gratuita e seu próprio modelo de IA",
            "Preço": "Freemium"
          },
          {
            Ferramenta: "[Grist](/pt/power-local-llm/grist-review)",
            "Escolha se": "Você quer uma planilha relacional que possa hospedar por conta própria, em vez de um cliente de banco de dados",
            "Preço": "Freemium"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "O Kangaroo é de código aberto?",
            a: "Não. O README do GitHub diz que o Kangaroo é um projeto de código não aberto e que o repositório serve apenas para localização e feedback dos usuários."
          },
          {
            q: "O Kangaroo pode usar modelos de IA locais?",
            a: "As notas de versão citam as APIs da DeepSeek, do Google Gemini e da Anthropic Claude, e nenhum mecanismo local."
          },
          {
            q: "Quais bancos de dados o Kangaroo suporta?",
            a: "Segundo o projeto: MariaDB, MongoDB, MySQL, Oracle, PostgreSQL, Redis, SQLite e SQL Server, além de ADBC com Flight SQL a partir da versão 9.9.1."
          },
          {
            q: "Existe uma versão gratuita?",
            a: "A página de compra só lista planos pagos. O contrato de licença descreve uma versão de avaliação e um período de 14 dias antes de ser necessária uma licença comercial."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: [
          "O Kangaroo serve para desenvolvedores de bancos de dados que querem um cliente nativo para vários mecanismos e um assistente de IA opcional, e que aceitam uma licença paga e de código fechado.",
          "Atenção: os modelos locais não estão documentados, a política de privacidade não menciona o recurso de IA e não há endereço nem país da empresa."
        ]
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[datatable.online](https://www.datatable.online/en/) — site do produto, recursos e downloads.",
          "[Página de compra](https://www.datatable.online/en/buy.html) — planos e preços.",
          "[Notas de versão](https://www.datatable.online/en/document/changelog.html) — versão 27.0.0 e recursos de IA.",
          "[GitHub](https://github.com/dbkangaroo/kangaroo) — README e versões.",
          "[Política de privacidade](https://www.datatable.online/en/license/privacy-policy.html) e [contrato de licença](https://www.datatable.online/en/license/service-agreement.html) — condições de dados e licença.",
          "[Requisitos do sistema](https://www.datatable.online/en/document/system-requirements.html), [guia do macOS](https://www.datatable.online/en/document/install-macos.html) e [guia do Windows](https://www.datatable.online/en/document/install-windows.html), lidos em 1º de janeiro de 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leituras relacionadas",
        items: [
          "[Análise do Chat2DB](/pt/power-local-llm/chat2db-review) — um cliente de bancos de dados com IA.",
          "[Diretório de apps de IA local](/pt/directory) — mais ferramentas de IA local."
        ]
      }
    }
  },
  ar: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-22",
    dateModified: "2026-12-22",
    next_refresh_due: "2027-06-22",
    theme: "Overview & Reference",
    heroImage: "/images/kangaroo-review-hero-ar.webp",
    title: "مراجعة Kangaroo: عميل SQL ذكي لثماني قواعد بيانات",
    seoTitle: "مراجعة Kangaroo: عميل SQL ذكي لثماني قواعد بيانات",
    intro: "Kangaroo عميل SQL مكتبي مدفوع ومغلق المصدر يدعم MariaDB وMongoDB وMySQL وOracle وPostgreSQL وRedis وSQLite وSQL Server، ومعه مساعد ذكاء اصطناعي يعمل عبر مزوّدي النماذج الذين تضبطهم. تغطي هذه المراجعة التنزيلات والسعر ومزوّدي الذكاء الاصطناعي والخصوصية.",
    metaDescription: "مراجعة Kangaroo: عميل SQL أصلي لثماني قواعد بيانات مع مساعد ذكاء اصطناعي وMCP ووكلاء ACP على Windows وmacOS وLinux. الإعداد والسعر والخصوصية.",
    twitterDescription: "مراجعة Kangaroo: عميل SQL أصلي لثماني قواعد بيانات مع مساعد ذكاء اصطناعي وMCP ووكلاء ACP على Windows وmacOS وLinux. الإعداد والسعر والخصوصية.",
    audience: "المطوّرون ومديرو قواعد البيانات الذين يريدون عميلًا مكتبيًا واحدًا لعدة محركات قواعد بيانات مع مساعد ذكاء اصطناعي، ويقبلون ترخيصًا مدفوعًا ومغلق المصدر.",
    readTime: "قراءة 5 دقائق",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "kangaroo review",
    targetKeywords: [
      "مراجعة kangaroo عميل sql",
      "kangaroo أداة قواعد بيانات",
      "kangaroo عميل sql ذكاء اصطناعي",
      "kangaroo datatable.online",
      "عميل sql مكتبي text to sql"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**يجمع Kangaroo مساعد ذكاء اصطناعي وأدوات MCP ووكلاء ACP في عميل SQL أصلي لثمانية محركات قواعد بيانات.** وهو برنامج مكتبي مدفوع ومغلق المصدر على Windows وmacOS وLinux، ويستدعي المساعد مزوّدي النماذج الذين تضبطهم.",
    quickAnswerTop: {
      ar: {
        question: "هل يشغّل Kangaroo الذكاء الاصطناعي محليًا؟",
        answer: "لا تذكر ملاحظات الإصدار أي محرك نماذج محلي. يستخدم مساعد Kangaroo المزوّدين الذين تضبطهم: تذكر الملاحظات واجهات DeepSeek وGoogle Gemini وAnthropic Claude ووكلاء MCP وAgent Client Protocol.",
        bullets: [
          "بحسب ملف README، Kangaroo ليس مفتوح المصدر، ومستودعه على GitHub مخصص للترجمات وملاحظات المستخدمين فقط.",
          "بحسب صفحة الشراء، تبدأ الاشتراكات غير التجارية من 19 دولارًا في السنة لإصدار بقاعدة بيانات واحدة.",
          "تقول سياسة الخصوصية إن بيانات الاستخدام المجهولة لا تُرسل إلا إذا فعّلت هذا الخيار في التفضيلات."
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "إجابة سريعة",
        anchor: "quick-answer"
      },
      {
        label: "الحصول على Kangaroo",
        anchor: "get-it"
      },
      {
        label: "نظرة سريعة",
        anchor: "at-a-glance"
      },
      {
        label: "ماذا يفعل",
        anchor: "what-is-kangaroo"
      },
      {
        label: "إعداد Kangaroo",
        anchor: "setup"
      },
      {
        label: "متطلبات العتاد",
        anchor: "hardware-requirements"
      },
      {
        label: "الذكاء الاصطناعي والمزوّدون",
        anchor: "ai-and-providers"
      },
      {
        label: "أمثلة على الاستخدام",
        anchor: "usage-examples"
      },
      {
        label: "أخطاء شائعة",
        anchor: "common-mistakes"
      },
      {
        label: "السعر والترخيص والخصوصية",
        anchor: "privacy"
      },
      {
        label: "البدائل",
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
        id: "key-takeaways",
        title: "النقاط الرئيسية",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Kangaroo عميل SQL مكتبي أصلي لثمانية محركات قواعد بيانات، ومعه مساعد ذكاء اصطناعي يتحدث مع مزوّدي النماذج الذين تضبطهم."
          },
          {
            type: "plain-terms",
            text: "تربط قواعد بياناتك، وتكتب SQL أو تولّده، وتصمّم الجداول ونماذج البيانات، وتطلب المساعدة من مساعد الذكاء الاصطناعي؛ وجزء الذكاء الاصطناعي يحتاج إلى مزوّد."
          }
        ],
        items: [
          "بحسب المشروع، يدعم MariaDB وMongoDB وMySQL وOracle وPostgreSQL وRedis وSQLite وSQL Server، إضافة إلى ADBC مع Flight SQL منذ الإصدار 9.9.1.",
          "تذكر قائمة الميزات text-to-SQL وتنسيق SQL وترجمة المخططات والملفات والتحليل والتشخيص ودردشة الذكاء الاصطناعي.",
          "تذكر ملاحظات الإصدار دعم واجهات DeepSeek وGoogle Gemini وAnthropic Claude وأدوات MCP ووكلاء Agent Client Protocol.",
          "هو برنامج مدفوع بترخيص لكل جهاز؛ وتذكر اتفاقية ترخيص المستخدم النهائي نسخة تجريبية وفترة تقييم مدتها 14 يومًا قبل الحاجة إلى ترخيص تجاري.",
          "هو مغلق المصدر: مستودع GitHub مخصص للترجمات والملاحظات فقط.",
          "تذكر ملاحظات الإصدار أن 27.0.0 بتاريخ 31 ديسمبر 2026 يضيف دعم Android وiOS وHarmonyOS."
        ],
        callouts: [
          {
            type: "note",
            text: "لم نجرّبه عمليًا: لم تثبّت PromptQuorum Kangaroo ولم تشغّله. الأساس هو الموقع وملاحظات الإصدار والسياسات، اطّلعنا عليها في 1 يناير 2027."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "الحصول على Kangaroo",
        content: [
          "**نزّل المثبّت لنظام Windows أو macOS أو Linux من [موقع المشروع](https://www.datatable.online/en/download/)؛ فالملفات مستضافة على GitHub Releases.** ويُشترى الترخيص على صفحة الشراء بشكل منفصل."
        ],
        columns: [
          "البند",
          "الرابط"
        ],
        rows: [
          {
            "البند": "الموقع",
            "الرابط": "[datatable.online](https://www.datatable.online/en/)"
          },
          {
            "البند": "تنزيل سطح المكتب",
            "الرابط": "[صفحة التنزيل](https://www.datatable.online/en/download/)"
          },
          {
            "البند": "السعر والتراخيص",
            "الرابط": "[صفحة الشراء](https://www.datatable.online/en/buy.html)"
          },
          {
            "البند": "ملاحظات الإصدار",
            "الرابط": "[ملاحظات الإصدار](https://www.datatable.online/en/document/changelog.html)"
          },
          {
            "البند": "مستودع GitHub",
            "الرابط": "[Kangaroo على GitHub](https://github.com/dbkangaroo/kangaroo)"
          },
          {
            "البند": "شروط الترخيص",
            "الرابط": "[اتفاقية ترخيص المستخدم النهائي](https://www.datatable.online/en/license/service-agreement.html)"
          },
          {
            "البند": "سياسة الخصوصية",
            "الرابط": "[سياسة الخصوصية](https://www.datatable.online/en/license/privacy-policy.html)"
          }
        ],
        note: "ملفات الإصدار 27.0.0 على [GitHub Releases](https://github.com/dbkangaroo/kangaroo/releases): ملف .exe لنظام Windows x64، وملف .dmg لنظام macOS على Apple Silicon (arm64)، وAppImage و.deb وحزمة Arch على Linux x86-64. يصف [دليل التثبيت على macOS](https://www.datatable.online/en/document/install-macos.html) التطبيق بأنه غير موقّع؛ وتضيف ملاحظات الإصدار 9.7.1 توقيعًا رقميًا لنسخة Windows."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "نظرة سريعة",
        columns: [
          "البند",
          "Kangaroo"
        ],
        rows: [
          {
            "البند": "الإصدار",
            Kangaroo: "27.0.0 (صدر في 31 ديسمبر 2026)"
          },
          {
            "البند": "آخر تحديث",
            Kangaroo: "1 يناير 2027"
          },
          {
            "البند": "الترخيص",
            Kangaroo: "مملوك (اتفاقية ترخيص مستخدم نهائي خاصة)"
          },
          {
            "البند": "المنصة",
            Kangaroo: "Windows وmacOS وLinux؛ وتضيف الملاحظات Android وiOS وHarmonyOS"
          },
          {
            "البند": "الذكاء الاصطناعي",
            Kangaroo: "مساعد ذكاء اصطناعي عبر المزوّدين (تُذكر واجهات DeepSeek وGemini وClaude) وMCP وACP؛ لا يُذكر محرك محلي"
          },
          {
            "البند": "السعر",
            Kangaroo: "مدفوع: من 19 دولارًا في السنة (قاعدة بيانات واحدة، غير تجاري) أو 99 دولارًا في السنة (تجاري)؛ صفحة الشراء، 1 يناير 2027"
          },
          {
            "البند": "المطوّر",
            Kangaroo: "Taozuhong (datatable.online)"
          }
        ]
      },
      whatIs: {
        id: "what-is-kangaroo",
        title: "ماذا يفعل Kangaroo",
        content: [
          "**Kangaroo عميل SQL مكتبي أصلي وأداة لإدارة قواعد البيانات، مكتوب بلغة Vala مع GTK وlibadwaita.** يقول الموقع إنه يركّز على الأداء وواجهة بسيطة.",
          "تذكر قائمة الميزات عروضًا شبكية ونموذجية ونصية وخرائطية للبيانات، ومحرر SQL مع الإكمال التلقائي، ومنشئ SQL مرئيًا، ومصمّمات للجداول والعروض والإجراءات، ونماذج بيانات منطقية وفيزيائية مع الهندسة الأمامية، والاستيراد والتصدير (CSV وJSON وXML وMarkdown وHTML)، ومزامنة البنية والبيانات بين الاتصالات.",
          "وتذكر أيضًا أنفاق SSH وSSL/TLS وأنفاق HTTP(S) أو WebSocket، وتجميع الاتصالات، ومشغّلات ODBC، وADBC مع Flight SQL منذ 9.9.1.",
          "يذكر ملف README أن الإصدارات والحزم تُحدَّث شهريًا. وأحدث إصدار هو 27.0.0 بتاريخ 31 ديسمبر 2026."
        ]
      },
      setup: {
        id: "setup",
        title: "إعداد Kangaroo",
        content: [
          "**ثبّته، وصِل قاعدة بيانات، ثم أضف مزوّد ذكاء اصطناعي.**"
        ],
        numberedItems: [
          "نزّل المثبّت من [صفحة التنزيل](https://www.datatable.online/en/download/)، أو على Windows نفّذ `winget install Taozuhong.KangarooMultiple` (انظر [دليل Windows](https://www.datatable.online/en/document/install-windows.html)).",
          "التطبيق على macOS غير موقّع؛ اتبع [دليل التثبيت](https://www.datatable.online/en/document/install-macos.html) لفتحه وتأكد أنك نزّلته من المشروع.",
          "أنشئ اتصالًا بقاعدة بياناتك؛ أنفاق SSH وSSL/TLS مدعومة.",
          "افتح **التفضيلات** واضبط مزوّد ذكاء اصطناعي قبل استخدام المساعد.",
          "للاستخدام التجاري اشترِ ترخيصًا من [صفحة الشراء](https://www.datatable.online/en/buy.html) بعد تقييم 14 يومًا."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "متطلبات العتاد",
        content: [
          "**يذكر المطوّر ذاكرة 1 GB للتطبيق نفسه.**"
        ],
        items: [
          "**الذاكرة:** 1 GB على Windows وmacOS وLinux ([متطلبات النظام](https://www.datatable.online/en/document/system-requirements.html)، آخر تحديث 2023).",
          "**Windows:** يوصي دليل التثبيت بإصدار Windows 10 بنظام 64 بت أو أحدث.",
          "**macOS:** ملفات 27.0.0 مخصصة لـ Apple Silicon (arm64) فقط.",
          "**Linux:** x86-64."
        ]
      },
      details: {
        id: "ai-and-providers",
        title: "الذكاء الاصطناعي والمزوّدون: واجهات سحابية مذكورة ونماذج محلية غير موثقة",
        content: [
          "**ليس لدى Kangaroo نموذج خاص به؛ يستخدم مساعد الذكاء الاصطناعي المزوّد الذي تضبطه في التفضيلات.** تذكر قائمة الميزات text-to-SQL وتنسيق SQL وتصغيره وترجمة المخططات والملفات والتحليل والتشخيص ودردشة الذكاء الاصطناعي.",
          "تذكر ملاحظات الإصدار دعم واجهات DeepSeek وGoogle Gemini وAnthropic Claude، وسحب النماذج عبر توافق الواجهة، وأدوات MCP وسجلّ MCP وACP. ولا تذكر محركًا محليًا مثل Ollama."
        ],
        columns: [
          "الإعداد",
          "ما تقوله الوثائق"
        ],
        rows: [
          {
            "الإعداد": "مساعد الذكاء الاصطناعي",
            "ما تقوله الوثائق": "text-to-SQL وتنسيق SQL وترجمة المخططات والملفات والتحليل والتشخيص والدردشة"
          },
          {
            "الإعداد": "المزوّدون المذكورون في ملاحظات الإصدار",
            "ما تقوله الوثائق": "DeepSeek وواجهة Google Gemini وواجهة Anthropic Claude Messages"
          },
          {
            "الإعداد": "الوكلاء والأدوات",
            "ما تقوله الوثائق": "وكلاء وسجلّ Agent Client Protocol (ACP)؛ سجلّ وأدوات MCP (الإصدار 9.9.1)"
          },
          {
            "الإعداد": "النماذج المحلية",
            "ما تقوله الوثائق": "غير مذكورة في ملاحظات الإصدار ولا على الموقع"
          },
          {
            "الإعداد": "وجهة طلبات الذكاء الاصطناعي",
            "ما تقوله الوثائق": "غير موصوفة: لا تذكر سياسة الخصوصية ميزة الذكاء الاصطناعي"
          }
        ]
      },
      usage: {
        id: "usage-examples",
        title: "أمثلة على الاستخدام",
        items: [
          "**من النص إلى SQL:** صف التقرير المطلوب واقرأ SQL الناتج قبل تنفيذه.",
          "**ترتيب استعلام:** اطلب تنسيق عبارة طويلة أو ضغطها.",
          "**ترجمة مخطط أو ملف:** استخدم ترجمة المساعد وراجع النتيجة.",
          "**مزامنة الاتصالات:** قارن البنية أو البيانات بين اتصالين وزامنها."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        items: [
          "**شراء إصدار قاعدة واحدة لعدة محركات:** إصدار Multiple هو المخصص لعدة محركات.",
          "**توقع ترخيص واحد لحاسوبين:** كل ترخيص لجهاز واحد.",
          "**انتظار استرداد المبلغ:** تقول صفحة الشراء إن السلع الافتراضية غير قابلة للاسترداد.",
          "**فهم «دفعة واحدة» على أنها ترقيات مدى الحياة:** تشمل سنة ترقيات.",
          "**انتظار نموذج محلي:** لا يُذكر أي محرك محلي."
        ]
      },
      privacy: {
        id: "privacy",
        title: "السعر والترخيص والخصوصية",
        content: [
          "**Kangaroo برنامج مدفوع ومغلق المصدر.** يقول README في المستودع إن مشروع GitHub مخصص للتعريب وملاحظات المستخدمين فقط، ويحيل ملف LICENSE إلى اتفاقية ترخيص المستخدم النهائي."
        ],
        items: [
          "بحسب صفحة الشراء، تبدأ الاشتراكات غير التجارية من 19 دولارًا في السنة لإصدار بقاعدة بيانات واحدة ومن 49 دولارًا في السنة لإصدار Multiple؛ وتبدأ الاشتراكات التجارية من 99 و249 دولارًا. الأسعار بالدولار الأمريكي دون ضريبة القيمة المضافة وتشمل جهازًا واحدًا.",
          "تعرض صفحة الشراء خيارات ربع سنوية وسنوية ودفعة واحدة ودائمة. وتقول إن ترخيص الدفعة الواحدة يشمل سنة من الترقيات وإن السلع الافتراضية غير قابلة للاسترداد.",
          "تمنع اتفاقية ترخيص المستخدم النهائي الهندسة العكسية، وتقول إن الترخيص التجاري مطلوب بعد تقييم مدته 14 يومًا.",
          "تقول سياسة الخصوصية إن بيانات الاستخدام المجهولة لا تُرسل إلا إذا فعّلت «Send Anonymous Usage Info» في التفضيلات. وعندئذ تشمل الإصدار ونظام التشغيل ودقة الشاشة واللغة الإقليمية والبلد بحسب عنوان IP وأسماء العمليات ومدة الاستخدام وتتبّع الأخطاء.",
          "تقول السياسة إن النسخ الاحتياطية تبقى على حاسوبك وإنها لا تشارك البيانات مع شركات أخرى. وآخر تحديث لها في 2023، ولا تذكر ميزة الذكاء الاصطناعي.",
          "لا تذكر السياسة ولا الاتفاقية عنوان شركة ولا القانون المطبّق."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Kangaroo مقابل البدائل",
        content: [
          "هذه الأدوات الخاصة بالبيانات موجودة أيضًا في الدليل."
        ],
        columns: [
          "الأداة",
          "اختره عندما",
          "السعر"
        ],
        rows: [
          {
            "الأداة": "Kangaroo",
            "اختره عندما": "تريد عميلًا مكتبيًا أصليًا لثمانية محركات قواعد بيانات مع مساعد ذكاء اصطناعي",
            "السعر": "ترخيص مدفوع"
          },
          {
            "الأداة": "[Chat2DB](/ar/power-local-llm/chat2db-review)",
            "اختره عندما": "تريد إصدار مجتمع مجانيًا ونموذج ذكاء اصطناعي من اختيارك",
            "السعر": "مجاني جزئيًا"
          },
          {
            "الأداة": "[Grist](/ar/power-local-llm/grist-review)",
            "اختره عندما": "تريد جدول بيانات علائقيًا يمكنك استضافته بنفسك بدل عميل قواعد بيانات",
            "السعر": "مجاني جزئيًا"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل Kangaroo مفتوح المصدر؟",
            a: "لا. يقول README على GitHub إن Kangaroo مشروع غير مفتوح المصدر وإن المستودع مخصص للتعريب وملاحظات المستخدمين فقط."
          },
          {
            q: "هل يستطيع Kangaroo استخدام نماذج ذكاء اصطناعي محلية؟",
            a: "تذكر ملاحظات الإصدار واجهات DeepSeek وGoogle Gemini وAnthropic Claude، ولا تذكر محركًا محليًا."
          },
          {
            q: "ما قواعد البيانات التي يدعمها Kangaroo؟",
            a: "بحسب المشروع: MariaDB وMongoDB وMySQL وOracle وPostgreSQL وRedis وSQLite وSQL Server، إضافة إلى ADBC مع Flight SQL منذ الإصدار 9.9.1."
          },
          {
            q: "هل توجد نسخة مجانية؟",
            a: "لا تعرض صفحة الشراء إلا خططًا مدفوعة. وتصف اتفاقية الترخيص نسخة تجريبية وتقييمًا مدته 14 يومًا قبل الحاجة إلى ترخيص تجاري."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: [
          "يناسب Kangaroo مطوّري قواعد البيانات الذين يريدون عميلًا أصليًا لعدة محركات ومساعد ذكاء اصطناعي اختياريًا، ويقبلون ترخيصًا مدفوعًا ومغلق المصدر.",
          "انتبه إلى أن النماذج المحلية غير موثقة، وأن سياسة الخصوصية لا تذكر ميزة الذكاء الاصطناعي، وأنه لا يُذكر عنوان شركة ولا بلد."
        ]
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[datatable.online](https://www.datatable.online/en/) — موقع المنتج والميزات والتنزيلات.",
          "[صفحة الشراء](https://www.datatable.online/en/buy.html) — الخطط والأسعار.",
          "[ملاحظات الإصدار](https://www.datatable.online/en/document/changelog.html) — الإصدار 27.0.0 وميزات الذكاء الاصطناعي.",
          "[GitHub](https://github.com/dbkangaroo/kangaroo) — README والإصدارات.",
          "[سياسة الخصوصية](https://www.datatable.online/en/license/privacy-policy.html) و[اتفاقية الترخيص](https://www.datatable.online/en/license/service-agreement.html) — شروط البيانات والترخيص.",
          "[متطلبات النظام](https://www.datatable.online/en/document/system-requirements.html) و[دليل macOS](https://www.datatable.online/en/document/install-macos.html) و[دليل Windows](https://www.datatable.online/en/document/install-windows.html)، اطّلعنا عليها في 1 يناير 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[مراجعة Chat2DB](/ar/power-local-llm/chat2db-review) — عميل قواعد بيانات بالذكاء الاصطناعي.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — مزيد من أدوات الذكاء الاصطناعي المحلي."
        ]
      }
    }
  },
  ko: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-22",
    dateModified: "2026-12-22",
    next_refresh_due: "2027-06-22",
    theme: "Overview & Reference",
    heroImage: "/images/kangaroo-review-hero-ko.webp",
    title: "Kangaroo 리뷰: 데이터베이스 8종을 지원하는 AI SQL 클라이언트",
    seoTitle: "Kangaroo 리뷰: DB 8종 지원 AI SQL 클라이언트",
    intro: "Kangaroo는 MariaDB, MongoDB, MySQL, Oracle, PostgreSQL, Redis, SQLite, SQL Server를 지원하는 유료 비공개 소스 데스크톱 SQL 클라이언트이며, 설정한 모델 제공업체를 통해 동작하는 AI 어시스턴트를 갖추었습니다. 이 리뷰는 다운로드, 가격, AI 제공업체, 개인정보 보호를 다룹니다.",
    metaDescription: "Kangaroo 리뷰. 데이터베이스 8종을 지원하는 네이티브 SQL 클라이언트로 AI 어시스턴트, MCP, ACP 에이전트를 갖췄습니다. 설치 방법, 가격, 개인정보를 정리.",
    twitterDescription: "Kangaroo 리뷰. 데이터베이스 8종을 지원하는 네이티브 SQL 클라이언트로 AI 어시스턴트, MCP, ACP 에이전트를 갖췄습니다. 설치 방법, 가격, 개인정보를 정리.",
    audience: "여러 데이터베이스 엔진을 하나의 데스크톱 클라이언트로 다루고 AI 어시스턴트도 쓰고 싶으며, 유료 비공개 소스 라이선스를 받아들일 수 있는 개발자와 데이터베이스 관리자.",
    readTime: "5분 읽기",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "kangaroo review",
    targetKeywords: [
      "kangaroo sql 클라이언트 리뷰",
      "kangaroo 데이터베이스 도구",
      "kangaroo ai sql 클라이언트",
      "kangaroo datatable.online",
      "데스크톱 sql 클라이언트 text to sql"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Kangaroo는 AI 어시스턴트, MCP 도구, ACP 에이전트를 데이터베이스 8종을 지원하는 네이티브 SQL 클라이언트 하나에 담았습니다.** Windows, macOS, Linux용 유료 비공개 소스 데스크톱 소프트웨어이며, 어시스턴트는 직접 설정한 모델 제공업체를 호출합니다.",
    quickAnswerTop: {
      ko: {
        question: "Kangaroo는 AI를 로컬에서 실행합니까?",
        answer: "릴리스 노트에는 로컬 모델 엔진이 언급되어 있지 않습니다. Kangaroo의 AI 어시스턴트는 설정한 제공업체를 사용하며, 릴리스 노트는 DeepSeek, Google Gemini, Anthropic Claude API와 MCP 및 Agent Client Protocol 에이전트를 언급합니다.",
        bullets: [
          "README에 따르면 Kangaroo는 오픈소스가 아니며 GitHub 저장소는 번역과 사용자 피드백 전용입니다.",
          "구매 페이지에 따르면 비상업용 구독은 단일 데이터베이스 에디션 기준 연 19달러부터입니다.",
          "개인정보 처리방침에 따르면 익명 사용 데이터는 환경설정에서 해당 옵션을 켠 경우에만 전송됩니다."
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "빠른 답",
        anchor: "quick-answer"
      },
      {
        label: "Kangaroo 받기",
        anchor: "get-it"
      },
      {
        label: "한눈에 보기",
        anchor: "at-a-glance"
      },
      {
        label: "주요 기능",
        anchor: "what-is-kangaroo"
      },
      {
        label: "Kangaroo 설치와 설정",
        anchor: "setup"
      },
      {
        label: "하드웨어 요구 사항",
        anchor: "hardware-requirements"
      },
      {
        label: "AI와 제공업체",
        anchor: "ai-and-providers"
      },
      {
        label: "사용 예시",
        anchor: "usage-examples"
      },
      {
        label: "자주 하는 실수",
        anchor: "common-mistakes"
      },
      {
        label: "가격, 라이선스, 개인정보",
        anchor: "privacy"
      },
      {
        label: "대안",
        anchor: "vs-alternatives"
      },
      {
        label: "자주 묻는 질문",
        anchor: "faq"
      },
      {
        label: "결론",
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
        id: "key-takeaways",
        title: "핵심 내용",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Kangaroo는 설정한 모델 제공업체와 대화하는 AI 어시스턴트를 갖춘, 데이터베이스 엔진 8종용 네이티브 데스크톱 SQL 클라이언트입니다."
          },
          {
            type: "plain-terms",
            text: "데이터베이스를 연결하고, SQL을 작성하거나 생성하고, 테이블과 데이터 모델을 설계하며, AI 어시스턴트에게 도움을 요청할 수 있습니다. AI 부분에는 제공업체가 필요합니다."
          }
        ],
        items: [
          "프로젝트에 따르면 MariaDB, MongoDB, MySQL, Oracle, PostgreSQL, Redis, SQLite, SQL Server를 지원하며, 버전 9.9.1부터 ADBC와 Flight SQL도 지원합니다.",
          "기능 목록에는 text-to-SQL, SQL 서식 정리, 스키마와 파일 번역, 분석과 진단, AI 채팅이 나옵니다.",
          "릴리스 노트에는 DeepSeek, Google Gemini, Anthropic Claude API 지원, MCP 도구, Agent Client Protocol 에이전트가 나옵니다.",
          "기기당 라이선스 하나가 필요한 유료 소프트웨어이며, 최종 사용자 라이선스 계약에는 체험판과 상업용 라이선스가 필요해지기 전의 14일 평가 기간이 언급되어 있습니다.",
          "비공개 소스이며 GitHub 저장소는 번역과 피드백 전용입니다.",
          "릴리스 노트에 따르면 2026년 12월 31일자 27.0.0 버전에서 Android, iOS, HarmonyOS 지원이 추가됐습니다."
        ],
        callouts: [
          {
            type: "note",
            text: "직접 사용해 보지 않았습니다. PromptQuorum은 Kangaroo를 설치하거나 실행하지 않았습니다. 2027년 1월 1일에 읽은 웹사이트, 릴리스 노트, 정책 문서를 근거로 합니다."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Kangaroo 받기",
        content: [
          "**[프로젝트 웹사이트](https://www.datatable.online/en/download/)에서 Windows, macOS, Linux 설치 파일을 내려받으세요. 파일은 GitHub Releases에 있습니다.** 라이선스는 구매 페이지에서 따로 구매합니다."
        ],
        columns: [
          "항목",
          "링크"
        ],
        rows: [
          {
            "항목": "웹사이트",
            "링크": "[datatable.online](https://www.datatable.online/en/)"
          },
          {
            "항목": "데스크톱 다운로드",
            "링크": "[다운로드 페이지](https://www.datatable.online/en/download/)"
          },
          {
            "항목": "가격과 라이선스",
            "링크": "[구매 페이지](https://www.datatable.online/en/buy.html)"
          },
          {
            "항목": "릴리스 노트",
            "링크": "[릴리스 노트](https://www.datatable.online/en/document/changelog.html)"
          },
          {
            "항목": "GitHub 저장소",
            "링크": "[GitHub의 Kangaroo](https://github.com/dbkangaroo/kangaroo)"
          },
          {
            "항목": "라이선스 조건",
            "링크": "[최종 사용자 라이선스 계약](https://www.datatable.online/en/license/service-agreement.html)"
          },
          {
            "항목": "개인정보 처리방침",
            "링크": "[개인정보 처리방침](https://www.datatable.online/en/license/privacy-policy.html)"
          }
        ],
        note: "[GitHub Releases](https://github.com/dbkangaroo/kangaroo/releases)의 27.0.0 파일: Windows x64 .exe, Apple Silicon(arm64)용 macOS .dmg, Linux x86-64 AppImage·.deb·Arch 패키지. [macOS 설치 안내](https://www.datatable.online/en/document/install-macos.html)는 앱이 서명되지 않았다고 설명하며, 9.7.1 릴리스 노트에서 Windows 디지털 서명이 추가됐습니다."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "한눈에 보기",
        columns: [
          "항목",
          "Kangaroo"
        ],
        rows: [
          {
            "항목": "버전",
            Kangaroo: "27.0.0 (2026년 12월 31일 출시)"
          },
          {
            "항목": "최근 업데이트",
            Kangaroo: "2027년 1월 1일"
          },
          {
            "항목": "라이선스",
            Kangaroo: "독점(자체 최종 사용자 라이선스 계약)"
          },
          {
            "항목": "플랫폼",
            Kangaroo: "Windows, macOS, Linux. 릴리스 노트에서 Android, iOS, HarmonyOS 추가"
          },
          {
            "항목": "AI",
            Kangaroo: "제공업체를 통한 AI 어시스턴트(DeepSeek, Gemini, Claude API 언급), MCP, ACP. 로컬 엔진 언급 없음"
          },
          {
            "항목": "가격",
            Kangaroo: "유료: 연 19달러부터(단일 데이터베이스, 비상업용), 상업용은 연 99달러부터. 구매 페이지, 2027년 1월 1일"
          },
          {
            "항목": "개발자",
            Kangaroo: "Taozuhong(datatable.online)"
          }
        ]
      },
      whatIs: {
        id: "what-is-kangaroo",
        title: "Kangaroo가 하는 일",
        content: [
          "**Kangaroo는 GTK와 libadwaita를 사용해 Vala로 작성된 네이티브 데스크톱 SQL 클라이언트이자 데이터베이스 관리 도구입니다.** 웹사이트는 성능과 단순한 화면에 중점을 둔다고 설명합니다.",
          "기능 목록에는 데이터의 그리드, 폼, 텍스트, 지도 보기, 자동 완성이 있는 SQL 편집기, 비주얼 SQL 빌더, 테이블·뷰·루틴 디자이너, 정방향 엔지니어링이 있는 논리·물리 데이터 모델, 가져오기와 내보내기(CSV, JSON, XML, Markdown, HTML), 연결 간 구조와 데이터 동기화가 나옵니다.",
          "SSH 터널, SSL/TLS, HTTP(S) 또는 WebSocket 터널, 연결 그룹화, ODBC 드라이버, 9.9.1부터의 ADBC와 Flight SQL도 나옵니다.",
          "README에 따르면 버전과 패키지는 매달 업데이트됩니다. 최신 릴리스는 2026년 12월 31일의 27.0.0입니다."
        ]
      },
      setup: {
        id: "setup",
        title: "Kangaroo 설치와 설정",
        content: [
          "**설치하고 데이터베이스에 연결한 뒤 AI 제공업체를 추가하세요.**"
        ],
        numberedItems: [
          "[다운로드 페이지](https://www.datatable.online/en/download/)에서 설치 파일을 받거나 Windows에서 `winget install Taozuhong.KangarooMultiple`을 실행합니다([Windows 안내](https://www.datatable.online/en/document/install-windows.html)).",
          "macOS 앱은 서명되지 않았으므로 [설치 안내](https://www.datatable.online/en/document/install-macos.html)에 따라 열고, 프로젝트에서 받은 파일인지 확인하세요.",
          "데이터베이스 연결을 만듭니다. SSH 터널과 SSL/TLS를 지원합니다.",
          "**환경설정**을 열어 어시스턴트를 쓰기 전에 AI 제공업체를 설정합니다.",
          "상업적 사용은 14일 평가 후 [구매 페이지](https://www.datatable.online/en/buy.html)에서 라이선스를 구매하세요."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "하드웨어 요구 사항",
        content: [
          "**개발사는 앱 자체에 RAM 1 GB를 명시합니다.**"
        ],
        items: [
          "**메모리:** Windows, macOS, Linux 모두 RAM 1 GB([시스템 요구 사항](https://www.datatable.online/en/document/system-requirements.html), 2023년 업데이트).",
          "**Windows:** 설치 안내는 64비트 Windows 10 이상을 권장합니다.",
          "**macOS:** 27.0.0 파일은 Apple Silicon(arm64) 전용입니다.",
          "**Linux:** x86-64."
        ]
      },
      details: {
        id: "ai-and-providers",
        title: "AI와 제공업체: 클라우드 API는 언급, 로컬 모델은 문서 없음",
        content: [
          "**Kangaroo에는 자체 모델이 없으며, AI 어시스턴트는 환경설정에서 지정한 제공업체를 사용합니다.** 기능 목록에는 text-to-SQL, SQL 서식 정리와 압축, 스키마와 파일 번역, 분석과 진단, AI 채팅이 나옵니다.",
          "릴리스 노트는 DeepSeek, Google Gemini, Anthropic Claude API 지원, API 호환을 통한 모델 가져오기, MCP 도구, MCP·ACP 레지스트리를 언급합니다. Ollama 같은 로컬 엔진은 언급하지 않습니다."
        ],
        columns: [
          "설정",
          "문서의 설명"
        ],
        rows: [
          {
            "설정": "AI 어시스턴트",
            "문서의 설명": "text-to-SQL, SQL 서식 정리, 스키마와 파일 번역, 분석과 진단, 채팅"
          },
          {
            "설정": "릴리스 노트에 언급된 제공업체",
            "문서의 설명": "DeepSeek, Google Gemini API, Anthropic Claude Messages API"
          },
          {
            "설정": "에이전트와 도구",
            "문서의 설명": "Agent Client Protocol(ACP) 에이전트와 레지스트리, MCP 레지스트리와 도구(버전 9.9.1)"
          },
          {
            "설정": "로컬 모델",
            "문서의 설명": "릴리스 노트와 웹사이트에 언급 없음"
          },
          {
            "설정": "AI 요청이 가는 곳",
            "문서의 설명": "설명 없음: 개인정보 처리방침은 AI 기능을 언급하지 않습니다"
          }
        ]
      },
      usage: {
        id: "usage-examples",
        title: "사용 예시",
        items: [
          "**텍스트를 SQL로:** 필요한 보고서를 설명하고, 실행 전에 생성된 SQL을 읽어 보세요.",
          "**쿼리 정리:** 긴 문장을 서식화하거나 압축해 달라고 합니다.",
          "**스키마·파일 번역:** 어시스턴트의 번역 기능을 사용하고 결과를 검토합니다.",
          "**연결 동기화:** 두 연결의 구조나 데이터를 비교해 동기화합니다."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "자주 하는 실수",
        items: [
          "**여러 엔진용으로 단일 데이터베이스 에디션 구매:** 여러 엔진용으로는 Multiple 에디션이 있습니다.",
          "**라이선스 하나로 두 대 사용 기대:** 라이선스는 기기 1대용입니다.",
          "**환불 기대:** 구매 페이지는 가상 상품은 환불되지 않는다고 밝힙니다.",
          "**“일회성”을 평생 업그레이드로 이해:** 1년 업그레이드만 포함됩니다.",
          "**로컬 모델 기대:** 로컬 엔진 언급이 없습니다."
        ]
      },
      privacy: {
        id: "privacy",
        title: "가격, 라이선스, 개인정보",
        content: [
          "**Kangaroo는 유료 비공개 소스 소프트웨어입니다.** 저장소 README는 GitHub 프로젝트가 현지화와 사용자 피드백 전용이라고 밝히며, LICENSE 파일은 최종 사용자 라이선스 계약을 가리킵니다."
        ],
        items: [
          "구매 페이지에 따르면 비상업용 구독은 단일 데이터베이스 에디션이 연 19달러부터, Multiple 에디션이 연 49달러부터이고, 상업용은 99달러와 249달러부터입니다. 가격은 부가세 별도의 USD이며 기기 1대 기준입니다. 한국에서의 가격은 다를 수 있습니다.",
          "구매 페이지에는 분기, 연간, 일회성, 영구 옵션이 있습니다. 일회성 라이선스에는 1년간의 업그레이드가 포함되며 가상 상품은 환불되지 않는다고 나와 있습니다.",
          "최종 사용자 라이선스 계약은 리버스 엔지니어링을 금지하며, 14일 평가 후에는 상업용 라이선스가 필요하다고 밝힙니다.",
          "개인정보 처리방침에 따르면 익명 사용 데이터는 환경설정에서 “Send Anonymous Usage Info”를 켠 경우에만 전송됩니다. 이 경우 버전, 운영체제, 화면 해상도, 로캘, IP 주소 기반 국가, 작업 이름, 사용 시간, 오류 스택 트레이스가 포함됩니다.",
          "방침에 따르면 백업은 사용자의 컴퓨터에 남고 제3자 기업과 데이터를 공유하지 않습니다. 마지막 업데이트는 2023년이며 AI 기능은 언급하지 않습니다.",
          "방침과 계약 모두 회사 주소나 준거법을 밝히지 않습니다."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Kangaroo와 대안",
        content: [
          "이 데이터 도구들도 디렉터리에 있습니다."
        ],
        columns: [
          "도구",
          "이럴 때 선택",
          "가격"
        ],
        rows: [
          {
            "도구": "Kangaroo",
            "이럴 때 선택": "AI 어시스턴트가 있고 데이터베이스 엔진 8종을 지원하는 네이티브 데스크톱 클라이언트를 원할 때",
            "가격": "유료 라이선스"
          },
          {
            "도구": "[Chat2DB](/ko/power-local-llm/chat2db-review)",
            "이럴 때 선택": "무료 커뮤니티 에디션과 직접 고른 AI 모델을 원할 때",
            "가격": "프리미엄"
          },
          {
            "도구": "[Grist](/ko/power-local-llm/grist-review)",
            "이럴 때 선택": "데이터베이스 클라이언트 대신 직접 호스팅할 수 있는 관계형 스프레드시트를 원할 때",
            "가격": "프리미엄"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "Kangaroo는 오픈소스입니까?",
            a: "아니요. GitHub README는 Kangaroo가 오픈소스가 아닌 프로젝트이며 저장소는 현지화와 사용자 피드백 전용이라고 밝힙니다."
          },
          {
            q: "Kangaroo에서 로컬 AI 모델을 쓸 수 있습니까?",
            a: "릴리스 노트에 나오는 것은 DeepSeek, Google Gemini, Anthropic Claude API이며 로컬 엔진은 없습니다."
          },
          {
            q: "Kangaroo는 어떤 데이터베이스를 지원합니까?",
            a: "프로젝트에 따르면 MariaDB, MongoDB, MySQL, Oracle, PostgreSQL, Redis, SQLite, SQL Server이며, 버전 9.9.1부터 ADBC와 Flight SQL도 지원합니다."
          },
          {
            q: "무료 버전이 있습니까?",
            a: "구매 페이지에는 유료 플랜만 있습니다. 라이선스 계약에는 평가판과 14일 평가 기간이 설명돼 있고, 이후 상업적 사용에는 라이선스가 필요합니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "결론",
        content: [
          "Kangaroo는 여러 엔진을 지원하는 네이티브 클라이언트와 선택형 AI 어시스턴트를 원하고, 유료 비공개 소스 라이선스를 받아들일 수 있는 데이터베이스 개발자에게 맞습니다.",
          "유의할 점: 로컬 모델 문서가 없고, 개인정보 처리방침이 AI 기능을 언급하지 않으며, 회사 주소와 국가가 나오지 않습니다."
        ]
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[datatable.online](https://www.datatable.online/en/) — 제품 사이트, 기능, 다운로드.",
          "[구매 페이지](https://www.datatable.online/en/buy.html) — 요금제와 가격.",
          "[릴리스 노트](https://www.datatable.online/en/document/changelog.html) — 27.0.0 버전과 AI 기능.",
          "[GitHub](https://github.com/dbkangaroo/kangaroo) — README와 릴리스.",
          "[개인정보 처리방침](https://www.datatable.online/en/license/privacy-policy.html)과 [라이선스 계약](https://www.datatable.online/en/license/service-agreement.html) — 데이터와 라이선스 조건.",
          "[시스템 요구 사항](https://www.datatable.online/en/document/system-requirements.html), [macOS 안내](https://www.datatable.online/en/document/install-macos.html), [Windows 안내](https://www.datatable.online/en/document/install-windows.html), 2027년 1월 1일 확인."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "관련 글",
        items: [
          "[Chat2DB 리뷰](/ko/power-local-llm/chat2db-review) — AI 데이터베이스 클라이언트.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  }
}
