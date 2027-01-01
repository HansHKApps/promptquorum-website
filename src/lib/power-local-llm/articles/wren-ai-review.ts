// Wren AI Review: open-source semantic layer, CLI and MCP server for the user's own AI agents (open core)
// Slug: wren-ai-review
// Facts read 2026-12-23 from github.com/Canner/WrenAI (README, release wren-v0.19.0 of 2026-12-18, last push 2026-12-23), PyPI wrenai 0.19.0 (Apache-2.0, Beta, Python >=3.11.5) and the Wren Cloud privacy policy (getwren.ai/privacy-policy, last modified 2026-07-17).
// HQ: Canner, Inc., Lewes, Delaware, United States (privacy policy) -> hqCountry US. Telemetry of the open-source CLI was NOT checked; the review says so. Not hands-on tested, no network capture.
// Stale-project warning is OFF (last push 2026-12-23). The earlier Docker chat app is "Wren GenBI Classic" on legacy/v1 (frozen); the current OSS is a layer for the user's own agents, not a chat UI.
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  "en": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/wren-ai-review-hero-en.webp",
    "title": "Wren AI Review: Data Definitions in Git for AI Agents",
    "seoTitle": "Wren AI Review: Data Definitions in Git for AI Agents",
    "intro": "Wren AI is an open-source context layer for the AI agents you already run: it describes your data in a semantic model, runs SQL against more than 20 data sources and offers an MCP server, a command line and Python SDKs. It is no longer a chat app of its own. This review covers what the open-source part does, how to install it, where your data goes and what is commercial.",
    "metaDescription": "Wren AI review: keep metric definitions as files in Git and let your own AI agents query 20+ data sources. Setup, common mistakes and alternatives.",
    "twitterDescription": "Wren AI review: keep metric definitions as files in Git and let your own AI agents query 20+ data sources. Setup, common mistakes and alternatives.",
    "audience": "Data engineers, analysts and agent builders who want their AI agents to query company databases through shared metric definitions and who can use Python and the command line.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "wren ai review",
    "targetKeywords": [
      "wren ai review",
      "wren ai",
      "semantic layer for ai agents",
      "open source genbi",
      "mcp server for databases"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Wren keeps your metric definitions and approved joins as YAML and Markdown files you review in Git, and the AI agents you already use query your databases through them.** It is an open-source semantic layer with a CLI, an MCP server and Python SDKs, Apache-2.0 at the core according to the README. The language model is your agent’s own, so questions and results go wherever that agent sends them.",
    "quickAnswerTop": {
      "en": {
        "question": "Does Wren AI run a local AI model?",
        "answer": "The README describes no built-in model: Wren is a layer for agents you already run, such as Claude Code, Cursor or MCP clients, so the model is the one your agent uses. What stays yours are the metric definitions and approved joins, kept as files you can review and version in Git.",
        "bullets": [
          "Engine, CLI, SDKs and skills are Apache-2.0 according to the README; Wren AI Cloud and Enterprise Plus are commercial.",
          "Install with `pip install wrenai`; PyPI lists Python 3.11.5 or newer and marks the package as Beta.",
          "The earlier chat-first Docker app is now Wren GenBI Classic on the `legacy/v1` branch, with no new features or security fixes."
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
        "label": "Get Wren AI",
        "anchor": "get-it"
      },
      {
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "How to Set Up Wren AI",
        "anchor": "setup"
      },
      {
        "label": "What It Does",
        "anchor": "what-is-wren-ai"
      },
      {
        "label": "Models, Data and Open Core",
        "anchor": "models-and-open-core"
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
            "text": "Wren AI is an open-source context layer that gives the AI agents you already use a semantic model of your data, plus a command line, an MCP server and SDKs to query more than 20 data sources."
          },
          {
            "type": "plain-terms",
            "text": "You install a Python package, describe your tables and metrics in version-controlled files, and your own agent asks Wren for query results instead of guessing from the raw schema."
          }
        ],
        "items": [
          "Version 0.19.0 was released on 18 December 2026 and is marked Beta on PyPI.",
          "The core is Apache-2.0; row-level security, the dashboard UI and enterprise features are commercial.",
          "Per the README, the open-source package ships no chat interface; you work through your own agent.",
          "Wren Engine merged into this repository on 7 May 2026."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum has not hands-on tested Wren AI and did not check whether the open-source CLI sends telemetry."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get Wren AI",
        "content": [
          "**Install the command line with `pip install wrenai`, add the agent skill with `npx skills add Canner/WrenAI`, then ask your agent to set up Wren for your database.** PyPI lists Python 3.11.5 or newer; extras such as `wrenai[postgres,memory]` add connectors and memory. The skill is a short stub from which your agent fetches the full guides with `wren skills get`."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Website",
            "Link": "[getwren.ai](https://getwren.ai)"
          },
          {
            "Item": "Source code",
            "Link": "[Canner/WrenAI on GitHub](https://github.com/Canner/WrenAI)"
          },
          {
            "Item": "Package",
            "Link": "[wrenai on PyPI](https://pypi.org/project/wrenai/)"
          },
          {
            "Item": "Documentation",
            "Link": "[docs.getwren.ai](https://docs.getwren.ai)"
          }
        ],
        "note": "PromptQuorum could not confirm which operating systems are supported; the package lists only Python 3 classifiers."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "Wren AI"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "Wren AI": "0.19.0"
          },
          {
            "Attribute": "Last updated",
            "Wren AI": "31 December 2026"
          },
          {
            "Attribute": "License",
            "Wren AI": "Apache-2.0 core (open core)"
          },
          {
            "Attribute": "Platform",
            "Wren AI": "Python 3.11.5+ via pip; OS support not stated"
          },
          {
            "Attribute": "Hardware",
            "Wren AI": "Not stated"
          },
          {
            "Attribute": "Models",
            "Wren AI": "The model of your own agent"
          },
          {
            "Attribute": "Interfaces",
            "Wren AI": "CLI, MCP server, Python SDKs"
          },
          {
            "Attribute": "Price",
            "Wren AI": "Free core; paid Cloud and Enterprise Plus"
          },
          {
            "Attribute": "Company",
            "Wren AI": "Canner, Inc."
          }
        ]
      },
      "setup": {
        "id": "setup",
        "title": "How to Set Up Wren AI",
        "content": [
          "**These steps follow the project’s [installation guide](https://github.com/Canner/WrenAI/blob/main/docs/core/get_started/installation.md) and [quickstart](https://github.com/Canner/WrenAI/blob/main/docs/core/get_started/quickstart.md).**"
        ],
        "numberedItems": [
          "Use Python 3.11.5 or newer and create a virtual environment with `python3 -m venv ~/.venvs/wren`, then activate it.",
          "Run `pip install \"wrenai[memory,main]\"` and add your database’s extra, such as `postgres`; DuckDB is included. `wren version` confirms the install.",
          "Add the agent skill with `npx skills add Canner/WrenAI`; this needs Node.js.",
          "Start a new agent session in your project folder and ask: “Use Wren to set up my Postgres database.”",
          "No database at hand? Ask the agent to use Wren with the bundled `jaffle_shop` sample instead."
        ]
      },
      "whatIs": {
        "id": "what-is-wren-ai",
        "title": "What Wren AI Does",
        "content": [
          "**Wren AI turns your database schema and business definitions into a semantic model that AI agents query instead of guessing SQL.** The model is written in the Modeling Definition Language (MDL) and holds tables, relationships, metrics and context such as enums and approved joins as YAML and Markdown files that you can keep in Git.",
          "According to the README, the engine is based on Apache DataFusion and connects to more than 20 sources, including BigQuery, Snowflake, PostgreSQL, ClickHouse, Redshift, Databricks and DuckDB. It plans queries against the model, checks them with a dry plan, applies row limits and returns structured errors. The project calls this governed SQL.",
          "Your agent talks to Wren through the `wren` command line, an MCP server, or the `wren-langchain` and `wren-pydantic` SDKs. A local LanceDB index keeps memory of context and past queries. For dashboards, the `genbi` skill has the agent build a browser-side app and deploy it to your own Vercel or Cloudflare Pages account.",
          "On 7 May 2026 Wren Engine merged into this repository, and the earlier chat-first BI app became Wren GenBI Classic on the `legacy/v1` branch, which according to the README gets no new features or security fixes. Teams can connect a project to Wren AI Cloud or a self-hosted Enterprise Plus installation with Git Sync."
        ]
      },
      "details": {
        "id": "models-and-open-core",
        "title": "Models, Data and the Open-Core Split",
        "content": [
          "**The README describes no built-in language model: the model is the one your agent uses, so your questions, schema context and query results go to that model's provider or machine.** With an agent that uses a local AI model, that part can stay on your hardware; with a cloud-hosted agent, it follows that agent's data handling.",
          "The README splits the product into an open part and a commercial part. The commercial features are delivered as Wren AI Cloud or as self-hosted Enterprise Plus; PromptQuorum did not check their prices."
        ],
        "columns": [
          "Part",
          "Licence and availability"
        ],
        "rows": [
          {
            "Part": "Engine, CLI, SDKs, skills",
            "Licence and availability": "Apache-2.0, self-hosted (README)"
          },
          {
            "Part": "MCP server, 20+ connectors",
            "Licence and availability": "Apache-2.0 (README)"
          },
          {
            "Part": "Row- and column-level security",
            "Licence and availability": "Commercial (Cloud, Enterprise Plus)"
          },
          {
            "Part": "GenBI UI, dashboards, APIs",
            "Licence and availability": "Commercial (Cloud, Enterprise Plus)"
          },
          {
            "Part": "Audit, SLAs, VPC, air-gapped",
            "Licence and availability": "Commercial (Cloud, Enterprise Plus)"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Usage Examples",
        "items": [
          "**Ask a business question:** “Who are our top 10 customers by sales this quarter?”",
          "**Add business context:** “Enrich my Wren project with the business context in `raw/`.”",
          "**Publish a dashboard:** “Turn that into a dashboard I can filter and share, deployed to Vercel.”",
          "**Connect an MCP client:** run `wren serve mcp` in the project folder."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "items": [
          "**Staying in the old agent session.** Skills load at session start, so open a new one after installing.",
          "**Forgetting the virtual environment.** Activate it again in every new terminal.",
          "**Starting the MCP server too early.** It needs the `mcp` extra and a built `target/mdl.json` (`wren context build`).",
          "**Connecting with a broad database account.** By default a query may name a table the model does not define; the MCP guide says to use a read account limited to what the agent should see, and offers `--strict`."
        ],
        "note": "Sources: [installation](https://github.com/Canner/WrenAI/blob/main/docs/core/get_started/installation.md), [quickstart](https://github.com/Canner/WrenAI/blob/main/docs/core/get_started/quickstart.md) and [MCP guide](https://github.com/Canner/WrenAI/blob/main/docs/core/guides/mcp.md)."
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Limits",
        "content": [
          "**The Wren AI Cloud privacy policy says it does not govern a self-hosted deployment, except for information sent to the company for licensing, telemetry, support, security or other services.** PromptQuorum did not check whether the open-source command line sends telemetry or usage data."
        ],
        "items": [
          "The privacy policy (last modified 17 July 2026) names Canner, Inc., Lewes, Delaware, United States, as the company behind Wren AI Cloud.",
          "According to the README, the Git Sync key is stored in `~/.wren/cloud.yml` with file mode `0600`, and each push uses a token that expires after 600 seconds.",
          "The README lists row limits, dry-plan validation and structured errors as guardrails for agent-written SQL.",
          "The README mentions an `HF_ENDPOINT` setting for slow Hugging Face model downloads, so the command line can download models from Hugging Face.",
          "Dashboards built with the `genbi` skill are deployed to your own Vercel or Cloudflare Pages account, so published pages are hosted there."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Wren AI vs. Alternatives",
        "content": [
          "These cover parts of the same ground."
        ],
        "columns": [
          "Tool",
          "Pick it when",
          "Price"
        ],
        "rows": [
          {
            "Tool": "Wren AI",
            "Pick it when": "You want your own agents to query databases through shared metric definitions",
            "Price": "Free core; paid Cloud"
          },
          {
            "Tool": "[Chat2DB](/power-local-llm/chat2db-review)",
            "Pick it when": "You want a SQL client with a built-in AI assistant",
            "Price": "Freemium"
          },
          {
            "Tool": "[LibreDB Studio](/power-local-llm/libredb-studio-review)",
            "Pick it when": "You want a browser SQL editor with an agent that can use local Ollama",
            "Price": "Free"
          },
          {
            "Tool": "[dux](/power-local-llm/dux-review)",
            "Pick it when": "You want a DuckDB desktop app with a local model for your files",
            "Price": "Free"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is Wren AI free?",
            "a": "The engine, CLI, SDKs and skills are Apache-2.0 and free to self-host according to the README. Wren AI Cloud and Enterprise Plus are commercial and add security, a dashboard UI, auditing and support."
          },
          {
            "q": "Can Wren AI work with a local AI model?",
            "a": "Wren itself describes no built-in model, because it is a layer for agents you already run. If your agent uses a local AI model, the questions stay with that model."
          },
          {
            "q": "Is Wren AI still a chat app?",
            "a": "No. The README calls Wren \"a layer, not another chat UI\". The earlier chat-first Docker app is Wren GenBI Classic on the `legacy/v1` branch and gets no new features or security fixes; the README points to Wren AI Commercial as the hosted version of that experience."
          },
          {
            "q": "Does the open-source version send telemetry?",
            "a": "PromptQuorum did not check the open-source command line. The Wren AI Cloud privacy policy says it does not govern self-hosted deployments, except for information sent to the company for licensing, telemetry, support, security or other services."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Wren AI suits data teams and agent builders who want their own AI agents to query company databases through shared, version-controlled metric definitions and who are comfortable with Python and the command line.",
          "The reservations: the open-source package is Beta and, per the README, has no chat interface, the model and its data handling are those of your own agent, the commercial features sit behind Wren AI Cloud or Enterprise Plus, the older Docker app is frozen, and telemetry of the open-source command line was not checked."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[GitHub README](https://github.com/Canner/WrenAI) — features, install steps, open-core split and the legacy app.",
          "[wrenai on PyPI](https://pypi.org/project/wrenai/) — version, licence, Python requirement and Beta classifier.",
          "[Release wren-v0.19.0](https://github.com/Canner/WrenAI/releases/tag/wren-v0.19.0) — version and release date.",
          "[Wren AI privacy policy](https://www.getwren.ai/privacy-policy) — company name, address and self-hosted scope.",
          "[Installation guide](https://github.com/Canner/WrenAI/blob/main/docs/core/get_started/installation.md), [quickstart](https://github.com/Canner/WrenAI/blob/main/docs/core/get_started/quickstart.md) and [MCP guide](https://github.com/Canner/WrenAI/blob/main/docs/core/guides/mcp.md) — read 2027-01-01."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Chat2DB Review](/power-local-llm/chat2db-review) — a SQL client with an AI assistant.",
          "[dux Review](/power-local-llm/dux-review) — a DuckDB desktop app with a local model.",
          "[BambooAI Review](/power-local-llm/bambooai-review) — an AI data analysis workbench.",
          "[Local AI App Directory](/directory) — more local AI tools."
        ]
      }
    },
    "originalSource": "https://github.com/Canner/WrenAI",
    "nugget": {
      "angle": "Data definitions as files in your Git repo",
      "fact": "Metric definitions, enums, approved joins and examples are versioned YAML and Markdown files in your own repository, used by the AI agents you already run.",
      "sourceUrl": "https://github.com/Canner/WrenAI#readme",
      "readDate": "2027-01-01"
    }
  },
  "de": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/wren-ai-review-hero-de.webp",
    "title": "Wren AI Rezension: Kennzahlen in Git für KI-Agenten",
    "seoTitle": "Wren AI Rezension: Kennzahlen in Git für KI-Agenten",
    "intro": "Wren AI ist eine quelloffene Kontextebene für die KI-Agenten, die Sie bereits nutzen: Sie beschreibt Ihre Daten in einem semantischen Modell, führt SQL gegen mehr als 20 Datenquellen aus und bietet einen MCP-Server, eine Kommandozeile und Python-SDKs. Eine eigene Chat-App ist es nicht mehr. Diese Rezension zeigt, was der quelloffene Teil leistet, wie Sie ihn installieren, wohin Ihre Daten gehen und was kostenpflichtig ist.",
    "metaDescription": "Wren AI Rezension: Kennzahlen als Dateien in Git pflegen und eigene KI-Agenten 20+ Datenquellen abfragen lassen. Einrichtung, Fehler und Alternativen.",
    "twitterDescription": "Wren AI Rezension: Kennzahlen als Dateien in Git pflegen und eigene KI-Agenten 20+ Datenquellen abfragen lassen. Einrichtung, Fehler und Alternativen.",
    "audience": "Dateningenieure, Analysten und Agenten-Entwickler, die ihre KI-Agenten über gemeinsame Kennzahlendefinitionen auf Firmendatenbanken zugreifen lassen wollen und Python sowie die Kommandozeile beherrschen.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "wren ai review",
    "targetKeywords": [
      "wren ai test",
      "wren ai",
      "semantikebene für ki-agenten",
      "open source genbi",
      "mcp-server für datenbanken"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Wren hält Ihre Kennzahlen-Definitionen und freigegebenen Joins als YAML- und Markdown-Dateien fest, die Sie in Git prüfen, und die KI-Agenten, die Sie schon nutzen, fragen Ihre Datenbanken darüber ab.** Es ist eine quelloffene Semantikebene mit CLI, MCP-Server und Python-SDKs, laut README im Kern unter Apache-2.0. Das Sprachmodell ist das Ihres Agenten, Fragen und Ergebnisse gehen also dorthin, wohin er sie sendet.",
    "quickAnswerTop": {
      "de": {
        "question": "Betreibt Wren AI ein lokales KI-Modell?",
        "answer": "Das README beschreibt kein eingebautes Modell: Wren ist eine Ebene für Agenten, die Sie ohnehin nutzen, etwa Claude Code, Cursor oder MCP-Clients; das Modell ist das Ihres Agenten. Bei Ihnen bleiben die Kennzahlen-Definitionen und freigegebenen Joins als Dateien, die Sie in Git prüfen und versionieren.",
        "bullets": [
          "Engine, CLI, SDKs und Skills stehen laut README unter Apache-2.0; Wren AI Cloud und Enterprise Plus sind kommerziell.",
          "Installation mit `pip install wrenai`; PyPI nennt Python 3.11.5 oder neuer und stuft das Paket als Beta ein.",
          "Die frühere Chat-App auf Docker-Basis heißt jetzt Wren GenBI Classic, liegt im Branch `legacy/v1` und erhält keine neuen Funktionen oder Sicherheitsupdates."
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
        "label": "Wren AI holen",
        "anchor": "get-it"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Wren AI einrichten",
        "anchor": "setup"
      },
      {
        "label": "Funktionen",
        "anchor": "what-is-wren-ai"
      },
      {
        "label": "Modelle, Daten und Open Core",
        "anchor": "models-and-open-core"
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
            "text": "Wren AI ist eine quelloffene Kontextebene, die den KI-Agenten, die Sie bereits nutzen, ein semantisches Modell Ihrer Daten sowie Kommandozeile, MCP-Server und SDKs für Abfragen auf mehr als 20 Datenquellen bietet."
          },
          {
            "type": "plain-terms",
            "text": "Sie installieren ein Python-Paket, beschreiben Tabellen und Kennzahlen in versionierten Dateien, und Ihr eigener Agent fragt Wren nach Abfrageergebnissen, statt aus dem rohen Schema zu raten."
          }
        ],
        "items": [
          "Version 0.19.0 erschien am 18. Dezember 2026 und ist auf PyPI als Beta gekennzeichnet.",
          "Der Kern steht unter Apache-2.0; Zugriffsschutz auf Zeilenebene, Dashboard-Oberfläche und Enterprise-Funktionen sind kommerziell.",
          "Laut README liefert das quelloffene Paket keine Chat-Oberfläche; Sie arbeiten über Ihren eigenen Agenten.",
          "Wren Engine ging am 7. Mai 2026 in dieses Repository über."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum hat Wren AI nicht selbst getestet und nicht geprüft, ob die quelloffene CLI Telemetrie sendet."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Wren AI herunterladen",
        "content": [
          "**Installieren Sie die Kommandozeile mit `pip install wrenai`, fügen Sie den Agenten-Skill mit `npx skills add Canner/WrenAI` hinzu und bitten Sie Ihren Agenten, Wren für Ihre Datenbank einzurichten.** PyPI nennt Python 3.11.5 oder neuer; Extras wie `wrenai[postgres,memory]` ergänzen Konnektoren und Speicher. Der Skill ist ein kurzer Platzhalter, aus dem Ihr Agent die vollständigen Anleitungen mit `wren skills get` abruft."
        ],
        "columns": [
          "Angebot",
          "Link"
        ],
        "rows": [
          {
            "Angebot": "Website",
            "Link": "[getwren.ai](https://getwren.ai)"
          },
          {
            "Angebot": "Quellcode",
            "Link": "[Canner/WrenAI auf GitHub](https://github.com/Canner/WrenAI)"
          },
          {
            "Angebot": "Paket",
            "Link": "[wrenai auf PyPI](https://pypi.org/project/wrenai/)"
          },
          {
            "Angebot": "Dokumentation",
            "Link": "[docs.getwren.ai](https://docs.getwren.ai)"
          }
        ],
        "note": "PromptQuorum konnte nicht bestätigen, welche Betriebssysteme unterstützt werden; das Paket nennt nur Python-3-Klassifikatoren."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "Wren AI"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "Wren AI": "0.19.0"
          },
          {
            "Merkmal": "Letztes Update",
            "Wren AI": "31. Dezember 2026"
          },
          {
            "Merkmal": "Lizenz",
            "Wren AI": "Kern unter Apache-2.0 (Open Core)"
          },
          {
            "Merkmal": "Plattform",
            "Wren AI": "Python 3.11.5+ per pip; Betriebssysteme nicht angegeben"
          },
          {
            "Merkmal": "Hardware",
            "Wren AI": "Nicht angegeben"
          },
          {
            "Merkmal": "Modelle",
            "Wren AI": "Das Modell Ihres eigenen Agenten"
          },
          {
            "Merkmal": "Schnittstellen",
            "Wren AI": "CLI, MCP-Server, Python-SDKs"
          },
          {
            "Merkmal": "Preis",
            "Wren AI": "Kern kostenlos; Cloud und Enterprise Plus kostenpflichtig"
          },
          {
            "Merkmal": "Firma",
            "Wren AI": "Canner, Inc."
          }
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Wren AI einrichten",
        "content": [
          "**Die Schritte folgen der [Installationsanleitung](https://github.com/Canner/WrenAI/blob/main/docs/core/get_started/installation.md) und dem [Schnellstart](https://github.com/Canner/WrenAI/blob/main/docs/core/get_started/quickstart.md) des Projekts.**"
        ],
        "numberedItems": [
          "Python 3.11.5 oder neuer verwenden, mit `python3 -m venv ~/.venvs/wren` eine virtuelle Umgebung anlegen und aktivieren.",
          "`pip install \"wrenai[memory,main]\"` ausführen und das Extra Ihrer Datenbank ergänzen, etwa `postgres`; DuckDB ist enthalten. `wren version` bestätigt die Installation.",
          "Den Agenten-Skill mit `npx skills add Canner/WrenAI` hinzufügen; dafür braucht es Node.js.",
          "Im Projektordner eine neue Agentensitzung starten und bitten: „Use Wren to set up my Postgres database.“",
          "Keine Datenbank zur Hand? Den Agenten bitten, Wren mit dem mitgelieferten Beispiel `jaffle_shop` zu nutzen."
        ]
      },
      "whatIs": {
        "id": "what-is-wren-ai",
        "title": "Was Wren AI macht",
        "content": [
          "**Wren AI macht aus Ihrem Datenbankschema und Ihren Geschäftsdefinitionen ein semantisches Modell, das KI-Agenten abfragen, statt SQL zu raten.** Das Modell wird in der Modeling Definition Language (MDL) geschrieben und enthält Tabellen, Beziehungen, Kennzahlen und Kontext wie Aufzählungen und freigegebene Joins als YAML- und Markdown-Dateien, die Sie in Git halten können.",
          "Laut README basiert die Engine auf Apache DataFusion und verbindet sich mit mehr als 20 Quellen, darunter BigQuery, Snowflake, PostgreSQL, ClickHouse, Redshift, Databricks und DuckDB. Sie plant Abfragen gegen das Modell, prüft sie per Dry Plan, wendet Zeilenlimits an und liefert strukturierte Fehler. Das Projekt nennt das „governed SQL“.",
          "Ihr Agent spricht mit Wren über die Kommandozeile `wren`, einen MCP-Server oder die SDKs `wren-langchain` und `wren-pydantic`. Ein lokaler LanceDB-Index speichert Kontext und frühere Abfragen. Für Dashboards lässt der Skill `genbi` den Agenten eine Browser-App bauen und in Ihrem eigenen Vercel- oder Cloudflare-Pages-Konto bereitstellen.",
          "Am 7. Mai 2026 ging Wren Engine in dieses Repository über, und die frühere Chat-BI-App wurde zu Wren GenBI Classic im Branch `legacy/v1`, die laut README keine neuen Funktionen oder Sicherheitsupdates erhält. Teams können ein Projekt per Git Sync mit Wren AI Cloud oder einer selbst gehosteten Enterprise-Plus-Installation verbinden."
        ]
      },
      "details": {
        "id": "models-and-open-core",
        "title": "Modelle, Daten und die Open-Core-Aufteilung",
        "content": [
          "**Das README beschreibt kein eingebautes Sprachmodell: Das Modell ist das Ihres Agenten, Ihre Fragen, der Schema-Kontext und die Abfrageergebnisse gehen also an den Anbieter oder den Rechner dieses Modells.** Bei einem Agenten mit lokalem KI-Modell kann dieser Teil auf Ihrer Hardware bleiben; bei einem in der Cloud gehosteten Agenten gilt dessen Datenverarbeitung.",
          "Das README teilt das Produkt in einen offenen und einen kommerziellen Teil. Die kommerziellen Funktionen gibt es als Wren AI Cloud oder als selbst gehostetes Enterprise Plus; PromptQuorum hat deren Preise nicht geprüft."
        ],
        "columns": [
          "Teil",
          "Lizenz und Verfügbarkeit"
        ],
        "rows": [
          {
            "Teil": "Engine, CLI, SDKs, Skills",
            "Lizenz und Verfügbarkeit": "Apache-2.0, selbst gehostet (README)"
          },
          {
            "Teil": "MCP-Server, 20+ Konnektoren",
            "Lizenz und Verfügbarkeit": "Apache-2.0 (README)"
          },
          {
            "Teil": "Zeilen- und Spaltenzugriffsschutz",
            "Lizenz und Verfügbarkeit": "Kommerziell (Cloud, Enterprise Plus)"
          },
          {
            "Teil": "GenBI-Oberfläche, Dashboards, APIs",
            "Lizenz und Verfügbarkeit": "Kommerziell (Cloud, Enterprise Plus)"
          },
          {
            "Teil": "Audit, SLAs, VPC, Air-Gap",
            "Lizenz und Verfügbarkeit": "Kommerziell (Cloud, Enterprise Plus)"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Anwendungsbeispiele",
        "items": [
          "**Geschäftsfrage stellen:** „Who are our top 10 customers by sales this quarter?“",
          "**Fachwissen ergänzen:** „Enrich my Wren project with the business context in `raw/`.“",
          "**Dashboard veröffentlichen:** „Turn that into a dashboard I can filter and share, deployed to Vercel.“",
          "**MCP-Client anbinden:** im Projektordner `wren serve mcp` starten."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "items": [
          "**In der alten Agentensitzung bleiben.** Skills werden beim Sitzungsstart geladen; nach der Installation eine neue öffnen.",
          "**Die virtuelle Umgebung vergessen.** In jedem neuen Terminal erneut aktivieren.",
          "**Den MCP-Server zu früh starten.** Er braucht das Extra `mcp` und eine gebaute `target/mdl.json` (`wren context build`).",
          "**Ein Datenbankkonto mit zu vielen Rechten verbinden.** Standardmäßig darf eine Abfrage auch Tabellen nennen, die das Modell nicht definiert; laut MCP-Anleitung ein Lesekonto verwenden, das nur sieht, was der Agent sehen soll. Zusätzlich gibt es `--strict`."
        ],
        "note": "Quellen: [Installation](https://github.com/Canner/WrenAI/blob/main/docs/core/get_started/installation.md), [Schnellstart](https://github.com/Canner/WrenAI/blob/main/docs/core/get_started/quickstart.md) und [MCP-Anleitung](https://github.com/Canner/WrenAI/blob/main/docs/core/guides/mcp.md)."
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und Grenzen",
        "content": [
          "**Die Datenschutzerklärung von Wren AI Cloud sagt, dass sie eine selbst gehostete Installation nicht regelt, außer für Informationen, die für Lizenzierung, Telemetrie, Support, Sicherheit oder andere Dienste an das Unternehmen gesendet werden.** PromptQuorum hat nicht geprüft, ob die quelloffene Kommandozeile Telemetrie- oder Nutzungsdaten sendet."
        ],
        "items": [
          "Die Datenschutzerklärung (zuletzt geändert am 17. Juli 2026) nennt Canner, Inc., Lewes, Delaware, USA, als Unternehmen hinter Wren AI Cloud.",
          "Laut README liegt der Git-Sync-Schlüssel in `~/.wren/cloud.yml` mit den Dateirechten `0600`, und jeder Push nutzt ein Token, das nach 600 Sekunden abläuft.",
          "Das README nennt Zeilenlimits, Dry-Plan-Prüfung und strukturierte Fehler als Leitplanken für von Agenten geschriebenes SQL.",
          "Das README erwähnt eine Einstellung `HF_ENDPOINT` für langsame Hugging-Face-Modelldownloads; die Kommandozeile kann also Modelle von Hugging Face laden.",
          "Mit dem Skill `genbi` gebaute Dashboards werden in Ihrem eigenen Vercel- oder Cloudflare-Pages-Konto bereitgestellt; veröffentlichte Seiten liegen also dort."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Wren AI im Vergleich mit Alternativen",
        "content": [
          "Diese Werkzeuge decken Teile desselben Feldes ab."
        ],
        "columns": [
          "Werkzeug",
          "Sinnvoll, wenn",
          "Preis"
        ],
        "rows": [
          {
            "Werkzeug": "Wren AI",
            "Sinnvoll, wenn": "Sie wollen, dass Ihre eigenen Agenten Datenbanken über gemeinsame Kennzahlendefinitionen abfragen",
            "Preis": "Kern kostenlos; Cloud kostenpflichtig"
          },
          {
            "Werkzeug": "[Chat2DB](/de/power-local-llm/chat2db-review)",
            "Sinnvoll, wenn": "Sie wollen einen SQL-Client mit integriertem KI-Assistenten",
            "Preis": "Freemium"
          },
          {
            "Werkzeug": "[LibreDB Studio](/de/power-local-llm/libredb-studio-review)",
            "Sinnvoll, wenn": "Sie wollen einen SQL-Editor im Browser mit einem Agenten, der lokales Ollama nutzen kann",
            "Preis": "Kostenlos"
          },
          {
            "Werkzeug": "[dux](/de/power-local-llm/dux-review)",
            "Sinnvoll, wenn": "Sie wollen eine DuckDB-Desktop-App mit lokalem Modell für Ihre Dateien",
            "Preis": "Kostenlos"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist Wren AI kostenlos?",
            "a": "Engine, CLI, SDKs und Skills stehen laut README unter Apache-2.0 und lassen sich kostenlos selbst hosten. Wren AI Cloud und Enterprise Plus sind kommerziell und ergänzen Zugriffsschutz, eine Dashboard-Oberfläche, Audit und Support."
          },
          {
            "q": "Kann Wren AI mit einem lokalen KI-Modell arbeiten?",
            "a": "Wren selbst beschreibt kein eingebautes Modell, weil es eine Ebene für Agenten ist, die Sie ohnehin nutzen. Verwendet Ihr Agent ein lokales KI-Modell, bleiben die Fragen bei diesem Modell."
          },
          {
            "q": "Ist Wren AI noch eine Chat-App?",
            "a": "Nein. Das README nennt Wren „a layer, not another chat UI“. Die frühere Chat-App auf Docker-Basis ist Wren GenBI Classic im Branch `legacy/v1` und erhält keine neuen Funktionen oder Sicherheitsupdates; als gehostete Version dieses Erlebnisses verweist das README auf Wren AI Commercial."
          },
          {
            "q": "Sendet die quelloffene Version Telemetrie?",
            "a": "PromptQuorum hat die quelloffene Kommandozeile nicht geprüft. Die Datenschutzerklärung von Wren AI Cloud sagt, dass sie selbst gehostete Installationen nicht regelt, außer für Informationen, die für Lizenzierung, Telemetrie, Support, Sicherheit oder andere Dienste an das Unternehmen gesendet werden."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "Wren AI passt zu Datenteams und Agenten-Entwicklern, die ihre eigenen KI-Agenten über gemeinsame, versionierte Kennzahlendefinitionen auf Firmendatenbanken zugreifen lassen wollen und mit Python und der Kommandozeile zurechtkommen.",
          "Die Vorbehalte: Das quelloffene Paket ist Beta und hat laut README keine Chat-Oberfläche, Modell und Datenverarbeitung sind die Ihres eigenen Agenten, die kommerziellen Funktionen stecken hinter Wren AI Cloud oder Enterprise Plus, die ältere Docker-App ist eingefroren, und die Telemetrie der quelloffenen Kommandozeile wurde nicht geprüft."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[GitHub-README](https://github.com/Canner/WrenAI) — Funktionen, Installation, Open-Core-Aufteilung und die Legacy-App.",
          "[wrenai auf PyPI](https://pypi.org/project/wrenai/) — Version, Lizenz, Python-Anforderung und Beta-Einstufung.",
          "[Release wren-v0.19.0](https://github.com/Canner/WrenAI/releases/tag/wren-v0.19.0) — Version und Veröffentlichungsdatum.",
          "[Datenschutzerklärung von Wren AI](https://www.getwren.ai/privacy-policy) — Firmenname, Adresse und Geltungsbereich bei Selbsthosting.",
          "[Installation](https://github.com/Canner/WrenAI/blob/main/docs/core/get_started/installation.md), [Schnellstart](https://github.com/Canner/WrenAI/blob/main/docs/core/get_started/quickstart.md), [MCP-Anleitung](https://github.com/Canner/WrenAI/blob/main/docs/core/guides/mcp.md) — gelesen am 2027-01-01."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Chat2DB Review](/de/power-local-llm/chat2db-review) — ein SQL-Client mit KI-Assistent.",
          "[dux Review](/de/power-local-llm/dux-review) — eine DuckDB-Desktop-App mit lokalem Modell.",
          "[BambooAI Review](/de/power-local-llm/bambooai-review) — eine Umgebung für KI-Datenanalyse.",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — weitere lokale KI-Werkzeuge."
        ]
      }
    }
  },
  "es": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/wren-ai-review-hero-es.webp",
    "title": "Wren AI reseña: definiciones de datos en Git para agentes",
    "seoTitle": "Wren AI reseña: definiciones de datos en Git para agentes",
    "intro": "Wren AI es una capa de contexto de código abierto para los agentes de IA que ya usas: describe tus datos en un modelo semántico, ejecuta SQL contra más de 20 fuentes de datos y ofrece un servidor MCP, una línea de comandos y SDK de Python. Ya no es una app de chat propia. Este análisis cubre qué hace la parte abierta, cómo instalarla, adónde van tus datos y qué es de pago.",
    "metaDescription": "Wren AI, reseña: tus métricas como archivos en Git y consultas de tus agentes de IA a más de 20 fuentes. Instalación, errores comunes y alternativas.",
    "twitterDescription": "Wren AI, reseña: tus métricas como archivos en Git y consultas de tus agentes de IA a más de 20 fuentes. Instalación, errores comunes y alternativas.",
    "audience": "Ingenieros de datos, analistas y desarrolladores de agentes que quieren que sus agentes de IA consulten bases de datos de la empresa con definiciones de métricas compartidas y que dominan Python y la línea de comandos.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "wren ai review",
    "targetKeywords": [
      "análisis wren ai",
      "wren ai",
      "capa semántica para agentes de ia",
      "genbi de código abierto",
      "servidor mcp para bases de datos"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Wren guarda tus definiciones de métricas y uniones aprobadas en archivos YAML y Markdown que revisas en Git, y los agentes de IA que ya usas consultan tus bases de datos a través de ellos.** Es una capa semántica de código abierto con CLI, servidor MCP y SDK de Python, con el núcleo bajo Apache-2.0 según el README. El modelo de lenguaje es el de tu agente, así que preguntas y resultados van adonde él los envíe.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Wren AI ejecuta un modelo de IA local?",
        "answer": "El README no describe ningún modelo integrado: Wren es una capa para agentes que ya usas, como Claude Code, Cursor o clientes MCP, así que el modelo es el de tu agente. Lo que se queda contigo son las definiciones de métricas y las uniones aprobadas, en archivos que revisas y versionas en Git.",
        "bullets": [
          "Motor, CLI, SDK y skills tienen licencia Apache-2.0 según el README; Wren AI Cloud y Enterprise Plus son comerciales.",
          "Se instala con `pip install wrenai`; PyPI indica Python 3.11.5 o superior y marca el paquete como Beta.",
          "La antigua app de chat en Docker es ahora Wren GenBI Classic en la rama `legacy/v1`, sin nuevas funciones ni correcciones de seguridad."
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
        "label": "Obtener Wren AI",
        "anchor": "get-it"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Cómo configurar Wren AI",
        "anchor": "setup"
      },
      {
        "label": "Qué hace",
        "anchor": "what-is-wren-ai"
      },
      {
        "label": "Modelos, datos y open core",
        "anchor": "models-and-open-core"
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
            "text": "Wren AI es una capa de contexto de código abierto que da a los agentes de IA que ya usas un modelo semántico de tus datos, además de una línea de comandos, un servidor MCP y SDK para consultar más de 20 fuentes de datos."
          },
          {
            "type": "plain-terms",
            "text": "Instalas un paquete de Python, describes tus tablas y métricas en archivos con control de versiones, y tu propio agente pide a Wren resultados de consultas en lugar de adivinar a partir del esquema en bruto."
          }
        ],
        "items": [
          "La versión 0.19.0 se publicó el 18 de diciembre de 2026 y figura como Beta en PyPI.",
          "El núcleo tiene licencia Apache-2.0; la seguridad por filas, la interfaz de paneles y las funciones empresariales son comerciales.",
          "Según el README, el paquete de código abierto no incluye interfaz de chat; trabajas a través de tu propio agente.",
          "Wren Engine se fusionó con este repositorio el 7 de mayo de 2026."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum no ha probado Wren AI de forma práctica ni ha comprobado si la CLI de código abierto envía telemetría."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtener Wren AI",
        "content": [
          "**Instala la línea de comandos con `pip install wrenai`, añade la skill del agente con `npx skills add Canner/WrenAI` y pide a tu agente que configure Wren para tu base de datos.** PyPI indica Python 3.11.5 o superior; extras como `wrenai[postgres,memory]` añaden conectores y memoria. La skill es un breve marcador desde el que tu agente obtiene las guías completas con `wren skills get`."
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Sitio web",
            "Enlace": "[getwren.ai](https://getwren.ai)"
          },
          {
            "Elemento": "Código fuente",
            "Enlace": "[Canner/WrenAI en GitHub](https://github.com/Canner/WrenAI)"
          },
          {
            "Elemento": "Paquete",
            "Enlace": "[wrenai en PyPI](https://pypi.org/project/wrenai/)"
          },
          {
            "Elemento": "Documentación",
            "Enlace": "[docs.getwren.ai](https://docs.getwren.ai)"
          }
        ],
        "note": "PromptQuorum no pudo confirmar qué sistemas operativos se admiten; el paquete solo indica clasificadores de Python 3."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Atributo",
          "Wren AI"
        ],
        "rows": [
          {
            "Atributo": "Versión",
            "Wren AI": "0.19.0"
          },
          {
            "Atributo": "Última actualización",
            "Wren AI": "31 de diciembre de 2026"
          },
          {
            "Atributo": "Licencia",
            "Wren AI": "Núcleo Apache-2.0 (open core)"
          },
          {
            "Atributo": "Plataforma",
            "Wren AI": "Python 3.11.5+ con pip; sistemas no indicados"
          },
          {
            "Atributo": "Hardware",
            "Wren AI": "No indicado"
          },
          {
            "Atributo": "Modelos",
            "Wren AI": "El modelo de tu propio agente"
          },
          {
            "Atributo": "Interfaces",
            "Wren AI": "CLI, servidor MCP, SDK de Python"
          },
          {
            "Atributo": "Precio",
            "Wren AI": "Núcleo gratis; Cloud y Enterprise Plus de pago"
          },
          {
            "Atributo": "Empresa",
            "Wren AI": "Canner, Inc."
          }
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Cómo configurar Wren AI",
        "content": [
          "**Estos pasos siguen la [guía de instalación](https://github.com/Canner/WrenAI/blob/main/docs/core/get_started/installation.md) y el [inicio rápido](https://github.com/Canner/WrenAI/blob/main/docs/core/get_started/quickstart.md) del proyecto.**"
        ],
        "numberedItems": [
          "Usa Python 3.11.5 o posterior, crea un entorno virtual con `python3 -m venv ~/.venvs/wren` y actívalo.",
          "Ejecuta `pip install \"wrenai[memory,main]\"` y añade el extra de tu base de datos, como `postgres`; DuckDB viene incluido. `wren version` confirma la instalación.",
          "Añade la skill del agente con `npx skills add Canner/WrenAI`; requiere Node.js.",
          "Abre una sesión nueva del agente en la carpeta del proyecto y pide: «Use Wren to set up my Postgres database.»",
          "¿Sin base de datos a mano? Pide al agente que use Wren con el ejemplo incluido `jaffle_shop`."
        ]
      },
      "whatIs": {
        "id": "what-is-wren-ai",
        "title": "Qué hace Wren AI",
        "content": [
          "**Wren AI convierte el esquema de tu base de datos y tus definiciones de negocio en un modelo semántico que los agentes de IA consultan en lugar de adivinar el SQL.** El modelo se escribe en Modeling Definition Language (MDL) y reúne tablas, relaciones, métricas y contexto, como enumeraciones y joins aprobados, en archivos YAML y Markdown que puedes guardar en Git.",
          "Según el README, el motor se basa en Apache DataFusion y se conecta a más de 20 fuentes, entre ellas BigQuery, Snowflake, PostgreSQL, ClickHouse, Redshift, Databricks y DuckDB. Planifica las consultas contra el modelo, las valida con un plan de prueba, aplica límites de filas y devuelve errores estructurados. El proyecto lo llama SQL gobernado.",
          "Tu agente habla con Wren mediante la línea de comandos `wren`, un servidor MCP o los SDK `wren-langchain` y `wren-pydantic`. Un índice local de LanceDB guarda memoria del contexto y de consultas anteriores. Para paneles, la skill `genbi` hace que el agente cree una app en el navegador y la despliegue en tu propia cuenta de Vercel o Cloudflare Pages.",
          "El 7 de mayo de 2026 Wren Engine se fusionó con este repositorio y la antigua app de BI con chat pasó a ser Wren GenBI Classic en la rama `legacy/v1`, que según el README no recibe nuevas funciones ni correcciones de seguridad. Los equipos pueden conectar un proyecto a Wren AI Cloud o a una instalación autoalojada de Enterprise Plus con Git Sync."
        ]
      },
      "details": {
        "id": "models-and-open-core",
        "title": "Modelos, datos y el reparto open core",
        "content": [
          "**El README no describe ningún modelo de lenguaje integrado: el modelo es el de tu agente, así que tus preguntas, el contexto del esquema y los resultados van al proveedor o al equipo de ese modelo.** Con un agente que usa un modelo de IA local, esa parte puede quedarse en tu equipo; con un agente alojado en la nube, depende del tratamiento de datos de ese agente.",
          "El README divide el producto en una parte abierta y una comercial. Las funciones comerciales se ofrecen como Wren AI Cloud o como Enterprise Plus autoalojado; PromptQuorum no comprobó sus precios."
        ],
        "columns": [
          "Parte",
          "Licencia y disponibilidad"
        ],
        "rows": [
          {
            "Parte": "Motor, CLI, SDK, skills",
            "Licencia y disponibilidad": "Apache-2.0, autoalojado (README)"
          },
          {
            "Parte": "Servidor MCP, 20+ conectores",
            "Licencia y disponibilidad": "Apache-2.0 (README)"
          },
          {
            "Parte": "Seguridad por filas y columnas",
            "Licencia y disponibilidad": "Comercial (Cloud, Enterprise Plus)"
          },
          {
            "Parte": "Interfaz GenBI, paneles, API",
            "Licencia y disponibilidad": "Comercial (Cloud, Enterprise Plus)"
          },
          {
            "Parte": "Auditoría, SLA, VPC, aislado",
            "Licencia y disponibilidad": "Comercial (Cloud, Enterprise Plus)"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Ejemplos de uso",
        "items": [
          "**Hacer una pregunta de negocio:** «Who are our top 10 customers by sales this quarter?»",
          "**Añadir contexto de negocio:** «Enrich my Wren project with the business context in `raw/`.»",
          "**Publicar un panel:** «Turn that into a dashboard I can filter and share, deployed to Vercel.»",
          "**Conectar un cliente MCP:** ejecuta `wren serve mcp` en la carpeta del proyecto."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores comunes",
        "items": [
          "**Seguir en la sesión antigua del agente.** Las skills se cargan al iniciar la sesión; abre una nueva tras instalar.",
          "**Olvidar el entorno virtual.** Actívalo de nuevo en cada terminal nueva.",
          "**Arrancar el servidor MCP demasiado pronto.** Necesita el extra `mcp` y un `target/mdl.json` generado (`wren context build`).",
          "**Conectar una cuenta de base de datos demasiado amplia.** Por defecto, una consulta puede nombrar una tabla que el modelo no define; la guía MCP pide una cuenta de lectura limitada a lo que el agente deba ver y ofrece `--strict`."
        ],
        "note": "Fuentes: [instalación](https://github.com/Canner/WrenAI/blob/main/docs/core/get_started/installation.md), [inicio rápido](https://github.com/Canner/WrenAI/blob/main/docs/core/get_started/quickstart.md) y [guía MCP](https://github.com/Canner/WrenAI/blob/main/docs/core/guides/mcp.md)."
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y límites",
        "content": [
          "**La política de privacidad de Wren AI Cloud dice que no rige una instalación autoalojada, salvo la información enviada a la empresa para licencias, telemetría, soporte, seguridad u otros servicios.** PromptQuorum no comprobó si la línea de comandos de código abierto envía telemetría o datos de uso."
        ],
        "items": [
          "La política de privacidad (última modificación el 17 de julio de 2026) nombra a Canner, Inc., Lewes, Delaware, Estados Unidos, como la empresa detrás de Wren AI Cloud.",
          "Según el README, la clave de Git Sync se guarda en `~/.wren/cloud.yml` con permisos `0600`, y cada push usa un token que caduca a los 600 segundos.",
          "El README enumera límites de filas, validación con plan de prueba y errores estructurados como salvaguardas para el SQL escrito por agentes.",
          "El README menciona un ajuste `HF_ENDPOINT` para descargas lentas de modelos de Hugging Face, por lo que la línea de comandos puede descargar modelos de Hugging Face.",
          "Los paneles creados con la skill `genbi` se despliegan en tu propia cuenta de Vercel o Cloudflare Pages, así que las páginas publicadas se alojan allí."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Wren AI frente a las alternativas",
        "content": [
          "Estas opciones cubren parte del mismo terreno."
        ],
        "columns": [
          "Herramienta",
          "Elígela si",
          "Precio"
        ],
        "rows": [
          {
            "Herramienta": "Wren AI",
            "Elígela si": "Quieres que tus propios agentes consulten bases de datos con definiciones de métricas compartidas",
            "Precio": "Núcleo gratis; Cloud de pago"
          },
          {
            "Herramienta": "[Chat2DB](/es/power-local-llm/chat2db-review)",
            "Elígela si": "Quieres un cliente SQL con asistente de IA integrado",
            "Precio": "Freemium"
          },
          {
            "Herramienta": "[LibreDB Studio](/es/power-local-llm/libredb-studio-review)",
            "Elígela si": "Quieres un editor SQL en el navegador con un agente que puede usar Ollama local",
            "Precio": "Gratis"
          },
          {
            "Herramienta": "[dux](/es/power-local-llm/dux-review)",
            "Elígela si": "Quieres una app de escritorio con DuckDB y un modelo local para tus archivos",
            "Precio": "Gratis"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Wren AI es gratis?",
            "a": "Motor, CLI, SDK y skills tienen licencia Apache-2.0 y se pueden autoalojar gratis según el README. Wren AI Cloud y Enterprise Plus son comerciales y añaden seguridad, una interfaz de paneles, auditoría y soporte."
          },
          {
            "q": "¿Puede Wren AI funcionar con un modelo de IA local?",
            "a": "Wren no describe ningún modelo integrado, porque es una capa para agentes que ya usas. Si tu agente usa un modelo de IA local, las preguntas se quedan con ese modelo."
          },
          {
            "q": "¿Sigue siendo Wren AI una app de chat?",
            "a": "No. El README llama a Wren «a layer, not another chat UI». La antigua app de chat en Docker es Wren GenBI Classic en la rama `legacy/v1` y no recibe nuevas funciones ni correcciones de seguridad; como versión alojada de esa experiencia, el README remite a Wren AI Commercial."
          },
          {
            "q": "¿La versión de código abierto envía telemetría?",
            "a": "PromptQuorum no comprobó la línea de comandos de código abierto. La política de privacidad de Wren AI Cloud dice que no rige las instalaciones autoalojadas, salvo la información enviada a la empresa para licencias, telemetría, soporte, seguridad u otros servicios."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "Wren AI encaja con equipos de datos y desarrolladores de agentes que quieren que sus propios agentes de IA consulten bases de datos de la empresa con definiciones de métricas compartidas y versionadas, y que se manejan con Python y la línea de comandos.",
          "Las reservas: el paquete de código abierto es Beta y, según el README, no tiene interfaz de chat, el modelo y su tratamiento de datos son los de tu propio agente, las funciones comerciales están tras Wren AI Cloud o Enterprise Plus, la antigua app de Docker está congelada y no se comprobó la telemetría de la línea de comandos de código abierto."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[README de GitHub](https://github.com/Canner/WrenAI) — funciones, instalación, reparto open core y la app heredada.",
          "[wrenai en PyPI](https://pypi.org/project/wrenai/) — versión, licencia, requisito de Python y clasificador Beta.",
          "[Release wren-v0.19.0](https://github.com/Canner/WrenAI/releases/tag/wren-v0.19.0) — versión y fecha de publicación.",
          "[Política de privacidad de Wren AI](https://www.getwren.ai/privacy-policy) — nombre de la empresa, dirección y alcance en autoalojamiento.",
          "[Instalación](https://github.com/Canner/WrenAI/blob/main/docs/core/get_started/installation.md), [inicio rápido](https://github.com/Canner/WrenAI/blob/main/docs/core/get_started/quickstart.md), [guía MCP](https://github.com/Canner/WrenAI/blob/main/docs/core/guides/mcp.md) — leídos el 2027-01-01."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Análisis de Chat2DB](/es/power-local-llm/chat2db-review) — un cliente SQL con asistente de IA.",
          "[Análisis de dux](/es/power-local-llm/dux-review) — una app de escritorio con DuckDB y un modelo local.",
          "[Análisis de BambooAI](/es/power-local-llm/bambooai-review) — un banco de trabajo de análisis de datos con IA.",
          "[Directorio de apps de IA local](/es/directory) — más herramientas de IA local."
        ]
      }
    }
  },
  "fr": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/wren-ai-review-hero-fr.webp",
    "title": "Wren AI : avis sur les définitions de données dans Git",
    "seoTitle": "Wren AI : avis sur les définitions de données dans Git",
    "intro": "Wren AI est une couche de contexte open source pour les agents IA que vous utilisez déjà : elle décrit vos données dans un modèle sémantique, exécute du SQL sur plus de 20 sources de données et propose un serveur MCP, une ligne de commande et des SDK Python. Ce n’est plus une application de chat à part entière. Cette review couvre ce que fait la partie open source, son installation, la destination de vos données et ce qui est payant.",
    "metaDescription": "Wren AI, avis : vos indicateurs en fichiers dans Git, interrogés par vos agents IA sur 20+ sources. Installation, erreurs fréquentes et alternatives.",
    "twitterDescription": "Wren AI, avis : vos indicateurs en fichiers dans Git, interrogés par vos agents IA sur 20+ sources. Installation, erreurs fréquentes et alternatives.",
    "audience": "Ingénieurs données, analystes et développeurs d’agents qui veulent que leurs agents IA interrogent les bases de l’entreprise via des définitions de métriques partagées et qui maîtrisent Python et la ligne de commande.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "wren ai review",
    "targetKeywords": [
      "test wren ai",
      "wren ai",
      "couche sémantique pour agents ia",
      "genbi open source",
      "serveur mcp pour bases de données"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Wren conserve vos définitions d’indicateurs et vos jointures validées dans des fichiers YAML et Markdown relus dans Git, et les agents IA que vous utilisez déjà interrogent vos bases à travers eux.** C’est une couche sémantique open source avec CLI, serveur MCP et SDK Python, dont le cœur est sous Apache-2.0 selon le README. Le modèle de langage est celui de votre agent : questions et résultats vont là où il les envoie.",
    "quickAnswerTop": {
      "fr": {
        "question": "Wren AI exécute-t-il un modèle d’IA local ?",
        "answer": "Le README ne décrit aucun modèle intégré : Wren est une couche pour des agents que vous utilisez déjà, comme Claude Code, Cursor ou des clients MCP, et le modèle est celui de votre agent. Ce qui reste chez vous, ce sont les définitions d’indicateurs et les jointures validées, en fichiers versionnés dans Git.",
        "bullets": [
          "Moteur, CLI, SDK et skills sont sous Apache-2.0 selon le README ; Wren AI Cloud et Enterprise Plus sont commerciaux.",
          "Installation avec `pip install wrenai` ; PyPI indique Python 3.11.5 ou plus récent et classe le paquet en Beta.",
          "L’ancienne appli de chat sous Docker est devenue Wren GenBI Classic sur la branche `legacy/v1`, sans nouvelles fonctions ni correctifs de sécurité."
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
        "label": "Obtenir Wren AI",
        "anchor": "get-it"
      },
      {
        "label": "En bref",
        "anchor": "at-a-glance"
      },
      {
        "label": "Installer et configurer Wren AI",
        "anchor": "setup"
      },
      {
        "label": "Fonctions",
        "anchor": "what-is-wren-ai"
      },
      {
        "label": "Modèles, données et open core",
        "anchor": "models-and-open-core"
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
            "text": "Wren AI est une couche de contexte open source qui donne aux agents IA que vous utilisez déjà un modèle sémantique de vos données, ainsi qu’une ligne de commande, un serveur MCP et des SDK pour interroger plus de 20 sources."
          },
          {
            "type": "plain-terms",
            "text": "Vous installez un paquet Python, décrivez vos tables et métriques dans des fichiers versionnés, et votre propre agent demande à Wren des résultats de requêtes au lieu de deviner à partir du schéma brut."
          }
        ],
        "items": [
          "La version 0.19.0 est sortie le 18 décembre 2026 et est classée Beta sur PyPI.",
          "Le cœur est sous Apache-2.0 ; la sécurité par ligne, l’interface de tableaux de bord et les fonctions entreprise sont commerciales.",
          "D’après le README, le paquet open source n’a pas d’interface de chat ; vous passez par votre propre agent.",
          "Wren Engine a fusionné avec ce dépôt le 7 mai 2026."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum n’a pas testé Wren AI en conditions réelles et n’a pas vérifié si la CLI open source envoie de la télémétrie."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir Wren AI",
        "content": [
          "**Installez la ligne de commande avec `pip install wrenai`, ajoutez la skill d’agent avec `npx skills add Canner/WrenAI`, puis demandez à votre agent de configurer Wren pour votre base de données.** PyPI indique Python 3.11.5 ou plus récent ; des extras comme `wrenai[postgres,memory]` ajoutent des connecteurs et la mémoire. La skill est un court gabarit à partir duquel votre agent récupère les guides complets avec `wren skills get`."
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Site web",
            "Lien": "[getwren.ai](https://getwren.ai)"
          },
          {
            "Élément": "Code source",
            "Lien": "[Canner/WrenAI sur GitHub](https://github.com/Canner/WrenAI)"
          },
          {
            "Élément": "Paquet",
            "Lien": "[wrenai sur PyPI](https://pypi.org/project/wrenai/)"
          },
          {
            "Élément": "Documentation",
            "Lien": "[docs.getwren.ai](https://docs.getwren.ai)"
          }
        ],
        "note": "PromptQuorum n’a pas pu confirmer les systèmes d’exploitation pris en charge ; le paquet n’indique que des classificateurs Python 3."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En bref",
        "columns": [
          "Critère",
          "Wren AI"
        ],
        "rows": [
          {
            "Critère": "Version",
            "Wren AI": "0.19.0"
          },
          {
            "Critère": "Dernière mise à jour",
            "Wren AI": "31 décembre 2026"
          },
          {
            "Critère": "Licence",
            "Wren AI": "Cœur sous Apache-2.0 (open core)"
          },
          {
            "Critère": "Plateforme",
            "Wren AI": "Python 3.11.5+ via pip ; systèmes non précisés"
          },
          {
            "Critère": "Matériel",
            "Wren AI": "Non précisé"
          },
          {
            "Critère": "Modèles",
            "Wren AI": "Le modèle de votre propre agent"
          },
          {
            "Critère": "Interfaces",
            "Wren AI": "CLI, serveur MCP, SDK Python"
          },
          {
            "Critère": "Prix",
            "Wren AI": "Cœur gratuit ; Cloud et Enterprise Plus payants"
          },
          {
            "Critère": "Société",
            "Wren AI": "Canner, Inc."
          }
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Installer et configurer Wren AI",
        "content": [
          "**Ces étapes suivent le [guide d’installation](https://github.com/Canner/WrenAI/blob/main/docs/core/get_started/installation.md) et le [démarrage rapide](https://github.com/Canner/WrenAI/blob/main/docs/core/get_started/quickstart.md) du projet.**"
        ],
        "numberedItems": [
          "Utilisez Python 3.11.5 ou plus récent, créez un environnement virtuel avec `python3 -m venv ~/.venvs/wren` et activez-le.",
          "Lancez `pip install \"wrenai[memory,main]\"` avec l’extra de votre base, par exemple `postgres` ; DuckDB est inclus. `wren version` confirme l’installation.",
          "Ajoutez le skill de l’agent avec `npx skills add Canner/WrenAI` ; Node.js est nécessaire.",
          "Ouvrez une nouvelle session d’agent dans le dossier du projet et demandez : « Use Wren to set up my Postgres database. »",
          "Pas de base sous la main ? Demandez à l’agent d’utiliser Wren avec l’exemple fourni `jaffle_shop`."
        ]
      },
      "whatIs": {
        "id": "what-is-wren-ai",
        "title": "Ce que fait Wren AI",
        "content": [
          "**Wren AI transforme le schéma de votre base de données et vos définitions métier en un modèle sémantique que les agents IA interrogent au lieu de deviner le SQL.** Le modèle s’écrit en Modeling Definition Language (MDL) et réunit tables, relations, métriques et contexte, comme les énumérations et les jointures approuvées, dans des fichiers YAML et Markdown que vous pouvez garder dans Git.",
          "Selon le README, le moteur repose sur Apache DataFusion et se connecte à plus de 20 sources, dont BigQuery, Snowflake, PostgreSQL, ClickHouse, Redshift, Databricks et DuckDB. Il planifie les requêtes par rapport au modèle, les valide par un plan à blanc, applique des limites de lignes et renvoie des erreurs structurées. Le projet parle de SQL encadré.",
          "Votre agent parle à Wren par la ligne de commande `wren`, un serveur MCP ou les SDK `wren-langchain` et `wren-pydantic`. Un index LanceDB local conserve la mémoire du contexte et des requêtes passées. Pour les tableaux de bord, la skill `genbi` fait construire par l’agent une appli dans le navigateur et la déploie sur votre propre compte Vercel ou Cloudflare Pages.",
          "Le 7 mai 2026, Wren Engine a fusionné avec ce dépôt, et l’ancienne appli de BI par chat est devenue Wren GenBI Classic sur la branche `legacy/v1`, qui selon le README ne reçoit ni nouvelles fonctions ni correctifs de sécurité. Les équipes peuvent relier un projet à Wren AI Cloud ou à une installation Enterprise Plus auto-hébergée avec Git Sync."
        ]
      },
      "details": {
        "id": "models-and-open-core",
        "title": "Modèles, données et partage open core",
        "content": [
          "**Le README ne décrit aucun modèle de langage intégré : le modèle est celui de votre agent, et vos questions, le contexte du schéma et les résultats vont donc au fournisseur ou à la machine de ce modèle.** Avec un agent qui utilise un modèle d’IA local, cette partie peut rester sur votre matériel ; avec un agent hébergé dans le cloud, elle suit le traitement des données de cet agent.",
          "Le README répartit le produit entre une partie ouverte et une partie commerciale. Les fonctions commerciales sont proposées sous forme de Wren AI Cloud ou d’Enterprise Plus auto-hébergé ; PromptQuorum n’a pas vérifié leurs prix."
        ],
        "columns": [
          "Élément",
          "Licence et disponibilité"
        ],
        "rows": [
          {
            "Élément": "Moteur, CLI, SDK, skills",
            "Licence et disponibilité": "Apache-2.0, auto-hébergé (README)"
          },
          {
            "Élément": "Serveur MCP, 20+ connecteurs",
            "Licence et disponibilité": "Apache-2.0 (README)"
          },
          {
            "Élément": "Sécurité par ligne et colonne",
            "Licence et disponibilité": "Commercial (Cloud, Enterprise Plus)"
          },
          {
            "Élément": "Interface GenBI, tableaux, API",
            "Licence et disponibilité": "Commercial (Cloud, Enterprise Plus)"
          },
          {
            "Élément": "Audit, SLA, VPC, isolé",
            "Licence et disponibilité": "Commercial (Cloud, Enterprise Plus)"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemples d’utilisation",
        "items": [
          "**Poser une question métier :** « Who are our top 10 customers by sales this quarter? »",
          "**Ajouter du contexte métier :** « Enrich my Wren project with the business context in `raw/`. »",
          "**Publier un tableau de bord :** « Turn that into a dashboard I can filter and share, deployed to Vercel. »",
          "**Brancher un client MCP :** lancez `wren serve mcp` dans le dossier du projet."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs fréquentes",
        "items": [
          "**Rester dans l’ancienne session d’agent.** Les skills se chargent au démarrage : ouvrez-en une nouvelle après l’installation.",
          "**Oublier l’environnement virtuel.** Réactivez-le dans chaque nouveau terminal.",
          "**Démarrer le serveur MCP trop tôt.** Il faut l’extra `mcp` et un `target/mdl.json` construit (`wren context build`).",
          "**Connecter un compte de base trop large.** Par défaut, une requête peut nommer une table que le modèle ne définit pas ; le guide MCP recommande un compte en lecture limité à ce que l’agent doit voir, et propose `--strict`."
        ],
        "note": "Sources : [installation](https://github.com/Canner/WrenAI/blob/main/docs/core/get_started/installation.md), [démarrage rapide](https://github.com/Canner/WrenAI/blob/main/docs/core/get_started/quickstart.md) et [guide MCP](https://github.com/Canner/WrenAI/blob/main/docs/core/guides/mcp.md)."
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et limites",
        "content": [
          "**La politique de confidentialité de Wren AI Cloud indique qu’elle ne régit pas une installation auto-hébergée, sauf pour les informations envoyées à l’entreprise pour la licence, la télémétrie, le support, la sécurité ou d’autres services.** PromptQuorum n’a pas vérifié si la ligne de commande open source envoie de la télémétrie ou des données d’usage."
        ],
        "items": [
          "La politique de confidentialité (dernière modification le 17 juillet 2026) nomme Canner, Inc., Lewes, Delaware, États-Unis, comme l’entreprise derrière Wren AI Cloud.",
          "Selon le README, la clé de Git Sync est stockée dans `~/.wren/cloud.yml` avec les droits `0600`, et chaque push utilise un jeton qui expire après 600 secondes.",
          "Le README cite les limites de lignes, la validation par plan à blanc et les erreurs structurées comme garde-fous pour le SQL écrit par les agents.",
          "Le README mentionne un réglage `HF_ENDPOINT` pour les téléchargements lents de modèles Hugging Face ; la ligne de commande peut donc télécharger des modèles depuis Hugging Face.",
          "Les tableaux de bord créés avec la skill `genbi` sont déployés sur votre propre compte Vercel ou Cloudflare Pages ; les pages publiées y sont donc hébergées."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Wren AI face aux alternatives",
        "content": [
          "Ces outils couvrent une partie du même terrain."
        ],
        "columns": [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        "rows": [
          {
            "Outil": "Wren AI",
            "À choisir si": "Vous voulez que vos propres agents interrogent des bases via des définitions de métriques partagées",
            "Prix": "Cœur gratuit ; Cloud payant"
          },
          {
            "Outil": "[Chat2DB](/fr/power-local-llm/chat2db-review)",
            "À choisir si": "Vous voulez un client SQL avec assistant IA intégré",
            "Prix": "Freemium"
          },
          {
            "Outil": "[LibreDB Studio](/fr/power-local-llm/libredb-studio-review)",
            "À choisir si": "Vous voulez un éditeur SQL dans le navigateur avec un agent pouvant utiliser Ollama en local",
            "Prix": "Gratuit"
          },
          {
            "Outil": "[dux](/fr/power-local-llm/dux-review)",
            "À choisir si": "Vous voulez une appli de bureau DuckDB avec un modèle local pour vos fichiers",
            "Prix": "Gratuit"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Wren AI est-il gratuit ?",
            "a": "Moteur, CLI, SDK et skills sont sous Apache-2.0 et s’auto-hébergent gratuitement selon le README. Wren AI Cloud et Enterprise Plus sont commerciaux et ajoutent sécurité, interface de tableaux de bord, audit et support."
          },
          {
            "q": "Wren AI peut-il fonctionner avec un modèle d’IA local ?",
            "a": "Wren ne décrit aucun modèle intégré, car c’est une couche pour des agents que vous utilisez déjà. Si votre agent utilise un modèle d’IA local, les questions restent avec ce modèle."
          },
          {
            "q": "Wren AI est-il encore une appli de chat ?",
            "a": "Non. Le README qualifie Wren de « a layer, not another chat UI ». L’ancienne appli de chat sous Docker est Wren GenBI Classic sur la branche `legacy/v1` et ne reçoit ni nouvelles fonctions ni correctifs de sécurité ; pour la version hébergée de cette expérience, le README renvoie à Wren AI Commercial."
          },
          {
            "q": "La version open source envoie-t-elle de la télémétrie ?",
            "a": "PromptQuorum n’a pas vérifié la ligne de commande open source. La politique de confidentialité de Wren AI Cloud indique qu’elle ne régit pas les installations auto-hébergées, sauf pour les informations envoyées à l’entreprise pour la licence, la télémétrie, le support, la sécurité ou d’autres services."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Wren AI convient aux équipes data et aux développeurs d’agents qui veulent que leurs propres agents IA interrogent les bases de l’entreprise via des définitions de métriques partagées et versionnées, et qui sont à l’aise avec Python et la ligne de commande.",
          "Les réserves : le paquet open source est en Beta et, d’après le README, n’a pas d’interface de chat, le modèle et son traitement des données sont ceux de votre propre agent, les fonctions commerciales sont derrière Wren AI Cloud ou Enterprise Plus, l’ancienne appli Docker est figée et la télémétrie de la ligne de commande open source n’a pas été vérifiée."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[README GitHub](https://github.com/Canner/WrenAI) — fonctions, installation, partage open core et appli héritée.",
          "[wrenai sur PyPI](https://pypi.org/project/wrenai/) — version, licence, exigence Python et classement Beta.",
          "[Release wren-v0.19.0](https://github.com/Canner/WrenAI/releases/tag/wren-v0.19.0) — version et date de sortie.",
          "[Politique de confidentialité de Wren AI](https://www.getwren.ai/privacy-policy) — nom de l’entreprise, adresse et portée en auto-hébergement.",
          "[Installation](https://github.com/Canner/WrenAI/blob/main/docs/core/get_started/installation.md), [démarrage rapide](https://github.com/Canner/WrenAI/blob/main/docs/core/get_started/quickstart.md), [guide MCP](https://github.com/Canner/WrenAI/blob/main/docs/core/guides/mcp.md) — lus le 2027-01-01."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lectures associées",
        "items": [
          "[Chat2DB Review](/fr/power-local-llm/chat2db-review) — un client SQL avec assistant IA.",
          "[dux Review](/fr/power-local-llm/dux-review) — une appli de bureau DuckDB avec un modèle local.",
          "[BambooAI Review](/fr/power-local-llm/bambooai-review) — un atelier d’analyse de données par IA.",
          "[Annuaire des applis d’IA locale](/fr/directory) — d’autres outils d’IA locale."
        ]
      }
    }
  },
  "ja": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/wren-ai-review-hero-ja.webp",
    "title": "Wren AIレビュー：指標の定義をGitで管理できるAI向け層",
    "seoTitle": "Wren AIレビュー：指標の定義をGitで管理できるAI向け層",
    "intro": "Wren AIは、すでに使っているAIエージェント向けのオープンソースのコンテキスト層です。データをセマンティックモデルで記述し、20を超えるデータソースにSQLを実行し、MCPサーバー、コマンドライン、PythonのSDKを提供します。もう独自のチャットアプリではありません。オープンソース部分の機能、インストール、データの行き先、有料部分を整理します。",
    "metaDescription": "Wren AIレビュー。指標の定義をファイルとしてGitで管理し、自分のAIエージェントから20以上のデータソースへ問い合わせる方法、設定手順、よくある失敗、代替候補を紹介します。",
    "twitterDescription": "Wren AIレビュー。指標の定義をファイルとしてGitで管理し、自分のAIエージェントから20以上のデータソースへ問い合わせる方法、設定手順、よくある失敗、代替候補を紹介します。",
    "audience": "AIエージェントに共通の指標定義を通して社内データベースへ問い合わせさせたく、Pythonとコマンドラインを扱えるデータエンジニア、アナリスト、エージェント開発者向けです。",
    "readTime": "読了5分",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "wren ai review",
    "targetKeywords": [
      "wren ai レビュー",
      "wren ai",
      "AIエージェント向けセマンティックレイヤー",
      "オープンソース GenBI",
      "データベース向け MCPサーバー"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Wrenは指標の定義や承認済みの結合条件をYAMLとMarkdownのファイルとしてGitでレビューでき、使い慣れたAIエージェントがそれを通してデータベースに問い合わせます。** CLI、MCPサーバー、Python SDKを備えたオープンソースのセマンティック層で、READMEによれば中核はApache-2.0です。言語モデルはエージェント側のものなので、質問と結果はそのエージェントの送り先に届きます。",
    "quickAnswerTop": {
      "ja": {
        "question": "Wren AIはローカルAIモデルを動かしますか？",
        "answer": "READMEに内蔵モデルの記載はありません。WrenはClaude Code、Cursor、MCPクライアントなど、すでに使っているエージェント向けの層なので、モデルはエージェントが使うものです。手元に残るのは指標の定義と承認済みの結合条件で、Gitでレビューと版管理ができるファイルです。",
        "bullets": [
          "READMEによると、エンジン、CLI、SDK、スキルはApache-2.0です。Wren AI CloudとEnterprise Plusは商用です。",
          "`pip install wrenai`でインストールします。PyPIはPython 3.11.5以降を示し、パッケージをBetaに分類しています。",
          "以前のチャット中心のDockerアプリはWren GenBI Classicとして`legacy/v1`ブランチにあり、新機能もセキュリティ修正もありません。"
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
        "label": "Wren AIの入手",
        "anchor": "get-it"
      },
      {
        "label": "概要表",
        "anchor": "at-a-glance"
      },
      {
        "label": "Wren AIの設定手順",
        "anchor": "setup"
      },
      {
        "label": "できること",
        "anchor": "what-is-wren-ai"
      },
      {
        "label": "モデル、データ、オープンコア",
        "anchor": "models-and-open-core"
      },
      {
        "label": "使い方の例",
        "anchor": "usage-examples"
      },
      {
        "label": "よくある失敗",
        "anchor": "common-mistakes"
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
            "text": "Wren AIは、すでに使っているAIエージェントにデータのセマンティックモデルを与え、20を超えるデータソースへ問い合わせるためのコマンドライン、MCPサーバー、SDKを備えたオープンソースのコンテキスト層です。"
          },
          {
            "type": "plain-terms",
            "text": "Pythonパッケージをインストールし、テーブルと指標をバージョン管理されたファイルに記述すると、自分のエージェントが生のスキーマから推測する代わりにWrenへ問い合わせ結果を求めます。"
          }
        ],
        "items": [
          "バージョン0.19.0は2026年12月18日に公開され、PyPIではBetaと分類されています。",
          "コアはApache-2.0です。行レベルのセキュリティ、ダッシュボードUI、エンタープライズ機能は商用です。",
          "READMEによると、オープンソースのパッケージにはチャット画面がなく、自分のエージェント経由で使います。",
          "Wren Engineは2026年5月7日にこのリポジトリへ統合されました。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorumはWren AIを実機で検証しておらず、オープンソースのCLIがテレメトリーを送るかも確認していません。"
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Wren AIの入手方法",
        "content": [
          "**`pip install wrenai`でコマンドラインをインストールし、`npx skills add Canner/WrenAI`でエージェント用スキルを追加し、エージェントにデータベース向けのWrenのセットアップを頼みます。** PyPIはPython 3.11.5以降を示しており、`wrenai[postgres,memory]`のような追加指定でコネクターやメモリーが加わります。スキルは短い案内役で、エージェントが`wren skills get`で完全なガイドを取得します。"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "リンク": "[getwren.ai](https://getwren.ai)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[GitHubのCanner/WrenAI](https://github.com/Canner/WrenAI)"
          },
          {
            "項目": "パッケージ",
            "リンク": "[PyPIのwrenai](https://pypi.org/project/wrenai/)"
          },
          {
            "項目": "ドキュメント",
            "リンク": "[docs.getwren.ai](https://docs.getwren.ai)"
          }
        ],
        "note": "PromptQuorumは対応OSを確認できませんでした。パッケージにはPython 3の分類子しかありません。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概要表",
        "columns": [
          "項目",
          "Wren AI"
        ],
        "rows": [
          {
            "項目": "バージョン",
            "Wren AI": "0.19.0"
          },
          {
            "項目": "最終更新",
            "Wren AI": "2026年12月31日"
          },
          {
            "項目": "ライセンス",
            "Wren AI": "コアはApache-2.0（オープンコア）"
          },
          {
            "項目": "対応環境",
            "Wren AI": "pip経由のPython 3.11.5以降。対応OSの記載なし"
          },
          {
            "項目": "必要環境",
            "Wren AI": "記載なし"
          },
          {
            "項目": "モデル",
            "Wren AI": "自分のエージェントのモデル"
          },
          {
            "項目": "インターフェース",
            "Wren AI": "CLI、MCPサーバー、Python SDK"
          },
          {
            "項目": "料金",
            "Wren AI": "コアは無料。CloudとEnterprise Plusは有料"
          },
          {
            "項目": "運営会社",
            "Wren AI": "Canner, Inc."
          }
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Wren AIの設定手順",
        "content": [
          "**手順はプロジェクトの[インストールガイド](https://github.com/Canner/WrenAI/blob/main/docs/core/get_started/installation.md)と[クイックスタート](https://github.com/Canner/WrenAI/blob/main/docs/core/get_started/quickstart.md)に沿っています。**"
        ],
        "numberedItems": [
          "Python 3.11.5以降を使い、`python3 -m venv ~/.venvs/wren`で仮想環境を作成して有効化します。",
          "`pip install \"wrenai[memory,main]\"`を実行し、`postgres`などデータベース用の追加パッケージを加えます。DuckDBは同梱です。`wren version`でインストールを確認します。",
          "`npx skills add Canner/WrenAI`でエージェント用スキルを追加します。Node.jsが必要です。",
          "プロジェクトのフォルダーで新しいエージェントセッションを始め、「Use Wren to set up my Postgres database.」と依頼します。",
          "データベースがない場合は、同梱サンプル`jaffle_shop`でWrenを使うようエージェントに依頼します。"
        ]
      },
      "whatIs": {
        "id": "what-is-wren-ai",
        "title": "Wren AIでできること",
        "content": [
          "**Wren AIは、データベースのスキーマと業務上の定義を、AIエージェントがSQLを推測する代わりに問い合わせるセマンティックモデルに変えます。** モデルはModeling Definition Language（MDL）で記述し、テーブル、リレーション、指標、列挙値や承認済みの結合といったコンテキストを、Gitで管理できるYAMLとMarkdownのファイルに持ちます。",
          "READMEによると、エンジンはApache DataFusionをベースにし、BigQuery、Snowflake、PostgreSQL、ClickHouse、Redshift、Databricks、DuckDBなど20を超えるソースに接続します。モデルに沿ってクエリを計画し、ドライプランで検証し、行数の上限を適用し、構造化されたエラーを返します。プロジェクトはこれを統制されたSQLと呼んでいます。",
          "エージェントは、`wren`コマンドライン、MCPサーバー、または`wren-langchain`と`wren-pydantic`のSDKを通してWrenと連携します。ローカルのLanceDBインデックスがコンテキストと過去のクエリを記憶します。ダッシュボードでは、`genbi`スキルによりエージェントがブラウザ側のアプリを作り、自分のVercelまたはCloudflare Pagesのアカウントへデプロイします。",
          "2026年5月7日にWren Engineがこのリポジトリへ統合され、以前のチャット中心のBIアプリは`legacy/v1`ブランチのWren GenBI Classicになりました。READMEによると、新機能もセキュリティ修正もありません。チームはGit SyncでプロジェクトをWren AI Cloudまたはセルフホストの Enterprise Plus に接続できます。"
        ]
      },
      "details": {
        "id": "models-and-open-core",
        "title": "モデル、データ、オープンコアの区分",
        "content": [
          "**READMEに内蔵の言語モデルの記述はなく、モデルは自分のエージェントが使うものです。質問、スキーマのコンテキスト、クエリ結果は、そのモデルの提供元またはマシンに渡ります。** ローカルAIモデルを使うエージェントなら、この部分は自分のハードウェア内にとどめられます。クラウドでホストされるエージェントなら、そのエージェントのデータの扱いに従います。",
          "READMEは製品を公開部分と商用部分に分けています。商用機能はWren AI Cloudまたはセルフホストの Enterprise Plus として提供され、PromptQuorumは料金を確認していません。"
        ],
        "columns": [
          "項目",
          "ライセンスと提供形態"
        ],
        "rows": [
          {
            "項目": "エンジン、CLI、SDK、スキル",
            "ライセンスと提供形態": "Apache-2.0、セルフホスト（README）"
          },
          {
            "項目": "MCPサーバー、20以上のコネクター",
            "ライセンスと提供形態": "Apache-2.0（README）"
          },
          {
            "項目": "行・列レベルのセキュリティ",
            "ライセンスと提供形態": "商用（Cloud、Enterprise Plus）"
          },
          {
            "項目": "GenBI UI、ダッシュボード、API",
            "ライセンスと提供形態": "商用（Cloud、Enterprise Plus）"
          },
          {
            "項目": "監査、SLA、VPC、エアギャップ",
            "ライセンスと提供形態": "商用（Cloud、Enterprise Plus）"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使い方の例",
        "items": [
          "**業務の質問をする：**「Who are our top 10 customers by sales this quarter?」",
          "**業務知識を追加する：**「Enrich my Wren project with the business context in `raw/`.」",
          "**ダッシュボードを公開する：**「Turn that into a dashboard I can filter and share, deployed to Vercel.」",
          "**MCPクライアントをつなぐ：**プロジェクトのフォルダーで`wren serve mcp`を実行します。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくある失敗",
        "items": [
          "**前のエージェントセッションのまま使う。** スキルはセッション開始時に読み込まれるため、インストール後は新しく開きます。",
          "**仮想環境を忘れる。** 新しいターミナルではもう一度有効化します。",
          "**MCPサーバーを早く起動しすぎる。** `mcp`の追加パッケージと、生成済みの`target/mdl.json`（`wren context build`）が必要です。",
          "**権限の広いデータベースアカウントをつなぐ。** 初期設定では、モデルに定義していないテーブルもクエリで指定できます。MCPガイドはエージェントに見せる範囲だけを読めるアカウントを勧めており、`--strict`も用意されています。"
        ],
        "note": "出典：[インストール](https://github.com/Canner/WrenAI/blob/main/docs/core/get_started/installation.md)、[クイックスタート](https://github.com/Canner/WrenAI/blob/main/docs/core/get_started/quickstart.md)、[MCPガイド](https://github.com/Canner/WrenAI/blob/main/docs/core/guides/mcp.md)。"
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシーと制限",
        "content": [
          "**Wren AI Cloudのプライバシーポリシーは、セルフホスト環境には適用されないとしています。ただし、ライセンス、テレメトリー、サポート、セキュリティなどのサービスのために同社へ送られる情報は除きます。** PromptQuorumは、オープンソースのコマンドラインがテレメトリーや利用データを送るかを確認していません。"
        ],
        "items": [
          "プライバシーポリシー（最終更新2026年7月17日）は、Wren AI Cloudを運営する会社としてCanner, Inc.（米国デラウェア州Lewes）を挙げています。",
          "READMEによると、Git Syncの鍵は`~/.wren/cloud.yml`にファイルモード`0600`で保存され、プッシュごとに600秒で失効するトークンを使います。",
          "READMEは、行数の上限、ドライプランの検証、構造化エラーをエージェントが書くSQLのガードレールとして挙げています。",
          "READMEにはHugging Faceのモデルのダウンロードが遅い場合の`HF_ENDPOINT`設定の記述があり、コマンドラインがHugging Faceからモデルをダウンロードすることがわかります。",
          "`genbi`スキルで作ったダッシュボードは自分のVercelまたはCloudflare Pagesのアカウントにデプロイされ、公開ページはそこでホストされます。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Wren AIと代替候補",
        "content": [
          "次のツールは、同じ領域の一部をカバーします。"
        ],
        "columns": [
          "ツール",
          "向いている場合",
          "料金"
        ],
        "rows": [
          {
            "ツール": "Wren AI",
            "向いている場合": "自分のエージェントに共通の指標定義でデータベースへ問い合わせさせたいとき",
            "料金": "コアは無料。Cloudは有料"
          },
          {
            "ツール": "[Chat2DB](/ja/power-local-llm/chat2db-review)",
            "向いている場合": "AIアシスタント内蔵のSQLクライアントが欲しいとき",
            "料金": "フリーミアム"
          },
          {
            "ツール": "[LibreDB Studio](/ja/power-local-llm/libredb-studio-review)",
            "向いている場合": "ローカルのOllamaを使えるエージェント付きのブラウザ版SQLエディターが欲しいとき",
            "料金": "無料"
          },
          {
            "ツール": "[dux](/ja/power-local-llm/dux-review)",
            "向いている場合": "ファイルに使えるローカルモデル付きのDuckDBデスクトップアプリが欲しいとき",
            "料金": "無料"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Wren AIは無料ですか？",
            "a": "READMEによると、エンジン、CLI、SDK、スキルはApache-2.0で、セルフホストは無料です。Wren AI CloudとEnterprise Plusは商用で、セキュリティ、ダッシュボードUI、監査、サポートが加わります。"
          },
          {
            "q": "Wren AIはローカルAIモデルで使えますか？",
            "a": "Wren自体は内蔵モデルを説明しておらず、すでに使っているエージェント向けの層です。エージェントがローカルAIモデルを使うなら、質問はそのモデルにとどまります。"
          },
          {
            "q": "Wren AIは今もチャットアプリですか？",
            "a": "いいえ。READMEはWrenを「a layer, not another chat UI」と呼んでいます。以前のチャット中心のDockerアプリは`legacy/v1`ブランチのWren GenBI Classicで、新機能もセキュリティ修正もありません。READMEはその体験のホスト版としてWren AI Commercialを案内しています。"
          },
          {
            "q": "オープンソース版はテレメトリーを送りますか？",
            "a": "PromptQuorumはオープンソースのコマンドラインを確認していません。Wren AI Cloudのプライバシーポリシーは、ライセンス、テレメトリー、サポート、セキュリティなどのサービスのために同社へ送られる情報を除き、セルフホスト環境には適用されないとしています。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": [
          "Wren AIは、自分のAIエージェントに共通でバージョン管理された指標定義を通して社内データベースへ問い合わせさせたく、Pythonとコマンドラインを扱えるデータチームやエージェント開発者に向いています。",
          "留意点は、オープンソースのパッケージがBetaで、READMEによればチャット画面がないこと、モデルとデータの扱いは自分のエージェントのものになること、商用機能がWren AI CloudやEnterprise Plusの側にあること、旧Dockerアプリが凍結されていること、オープンソースのコマンドラインのテレメトリーが未確認であることです。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[GitHubのREADME](https://github.com/Canner/WrenAI) — 機能、インストール、オープンコアの区分、旧アプリ。",
          "[PyPIのwrenai](https://pypi.org/project/wrenai/) — バージョン、ライセンス、Pythonの要件、Beta分類。",
          "[リリースwren-v0.19.0](https://github.com/Canner/WrenAI/releases/tag/wren-v0.19.0) — バージョンと公開日。",
          "[Wren AIのプライバシーポリシー](https://www.getwren.ai/privacy-policy) — 会社名、住所、セルフホストの適用範囲。",
          "[インストール](https://github.com/Canner/WrenAI/blob/main/docs/core/get_started/installation.md)、[クイックスタート](https://github.com/Canner/WrenAI/blob/main/docs/core/get_started/quickstart.md)、[MCPガイド](https://github.com/Canner/WrenAI/blob/main/docs/core/guides/mcp.md) — 2027-01-01確認。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Chat2DBのレビュー](/ja/power-local-llm/chat2db-review) — AIアシスタント付きのSQLクライアント。",
          "[duxのレビュー](/ja/power-local-llm/dux-review) — ローカルモデル付きのDuckDBデスクトップアプリ。",
          "[BambooAIのレビュー](/ja/power-local-llm/bambooai-review) — AIデータ分析ワークベンチ。",
          "[ローカルAIアプリ一覧](/ja/directory) — ほかのローカルAIツール。"
        ]
      }
    }
  },
  "zh": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/wren-ai-review-hero-zh.webp",
    "title": "Wren AI 评测：指标定义存进 Git 的 AI 语义层",
    "seoTitle": "Wren AI 评测：指标定义存进 Git 的 AI 语义层",
    "intro": "Wren AI 是为你已在使用的 AI 智能体准备的开源上下文层：它用语义模型描述你的数据，对 20 多个数据源执行 SQL，并提供 MCP 服务器、命令行和 Python SDK。它已不再是独立的聊天应用。本文介绍开源部分的功能、安装方式、数据流向以及哪些部分收费。",
    "metaDescription": "Wren AI 评测：把指标定义作为文件保存在 Git 中，让你自己的 AI 智能体查询 20 多个数据源。本文介绍安装设置步骤、常见错误以及可替代的同类工具。",
    "twitterDescription": "Wren AI 评测：把指标定义作为文件保存在 Git 中，让你自己的 AI 智能体查询 20 多个数据源。本文介绍安装设置步骤、常见错误以及可替代的同类工具。",
    "audience": "希望让 AI 智能体通过统一的指标定义查询公司数据库、并能使用 Python 和命令行的数据工程师、分析师和智能体开发者。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "wren ai review",
    "targetKeywords": [
      "wren ai 评测",
      "wren ai",
      "AI 智能体语义层",
      "开源 GenBI",
      "数据库 MCP 服务器"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Wren 把指标定义和经确认的关联关系保存为可在 Git 中审阅的 YAML 与 Markdown 文件，你已经在用的 AI 智能体通过它们查询数据库。** 它是带 CLI、MCP 服务器和 Python SDK 的开源语义层，据 README 核心部分采用 Apache-2.0。语言模型是你的智能体所用的模型，因此问题和结果会送到该智能体发送的地方。",
    "quickAnswerTop": {
      "zh": {
        "question": "Wren AI 会运行本地 AI 模型吗？",
        "answer": "README 没有描述内置模型：Wren 是面向你已在使用的智能体（如 Claude Code、Cursor 或 MCP 客户端）的一层，所以模型就是你的智能体所用的模型。留在你手里的是指标定义和经确认的关联关系，它们是可在 Git 中审阅和做版本管理的文件。",
        "bullets": [
          "据 README，引擎、CLI、SDK 和技能采用 Apache-2.0；Wren AI Cloud 和 Enterprise Plus 是商业版本。",
          "用 `pip install wrenai` 安装；PyPI 标明需要 Python 3.11.5 或更高版本，并将该包归为 Beta。",
          "早先以聊天为主的 Docker 应用现为 `legacy/v1` 分支上的 Wren GenBI Classic，没有新功能，也没有安全修复。"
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
        "label": "获取 Wren AI",
        "anchor": "get-it"
      },
      {
        "label": "概览",
        "anchor": "at-a-glance"
      },
      {
        "label": "如何设置 Wren AI",
        "anchor": "setup"
      },
      {
        "label": "功能",
        "anchor": "what-is-wren-ai"
      },
      {
        "label": "模型、数据与开放核心",
        "anchor": "models-and-open-core"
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
            "text": "Wren AI 是一个开源上下文层，为你已在使用的 AI 智能体提供数据的语义模型，以及用于查询 20 多个数据源的命令行、MCP 服务器和 SDK。"
          },
          {
            "type": "plain-terms",
            "text": "你安装一个 Python 包，在受版本控制的文件中描述表和指标，你自己的智能体就会向 Wren 请求查询结果，而不是根据原始表结构猜测。"
          }
        ],
        "items": [
          "0.19.0 版于 2026年12月18日 发布，在 PyPI 上标为 Beta。",
          "核心采用 Apache-2.0；行级安全、仪表板界面和企业功能是商业版本。",
          "据 README，开源包不提供聊天界面；你通过自己的智能体使用它。",
          "Wren Engine 于 2026年5月7日 并入该仓库。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum 未实际上手测试过 Wren AI，也没有核实开源 CLI 是否发送遥测数据。"
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "如何获取 Wren AI",
        "content": [
          "**用 `pip install wrenai` 安装命令行，用 `npx skills add Canner/WrenAI` 添加智能体技能，然后让你的智能体为你的数据库设置 Wren。** PyPI 标明需要 Python 3.11.5 或更高版本；`wrenai[postgres,memory]` 这类扩展会增加连接器和记忆功能。该技能只是一个简短的引导，智能体会通过 `wren skills get` 获取完整指南。"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "官网",
            "链接": "[getwren.ai](https://getwren.ai)"
          },
          {
            "项目": "源代码",
            "链接": "[GitHub 上的 Canner/WrenAI](https://github.com/Canner/WrenAI)"
          },
          {
            "项目": "软件包",
            "链接": "[PyPI 上的 wrenai](https://pypi.org/project/wrenai/)"
          },
          {
            "项目": "文档",
            "链接": "[docs.getwren.ai](https://docs.getwren.ai)"
          }
        ],
        "note": "PromptQuorum 无法确认支持哪些操作系统；该包只列出了 Python 3 分类。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概览",
        "columns": [
          "项目",
          "Wren AI"
        ],
        "rows": [
          {
            "项目": "版本",
            "Wren AI": "0.19.0"
          },
          {
            "项目": "最后更新",
            "Wren AI": "2026年12月31日"
          },
          {
            "项目": "许可证",
            "Wren AI": "核心为 Apache-2.0（开放核心）"
          },
          {
            "项目": "平台",
            "Wren AI": "通过 pip 安装，Python 3.11.5+；未说明操作系统"
          },
          {
            "项目": "硬件",
            "Wren AI": "未说明"
          },
          {
            "项目": "模型",
            "Wren AI": "你自己的智能体所用的模型"
          },
          {
            "项目": "接口",
            "Wren AI": "CLI、MCP 服务器、Python SDK"
          },
          {
            "项目": "价格",
            "Wren AI": "核心免费；Cloud 和 Enterprise Plus 收费"
          },
          {
            "项目": "公司",
            "Wren AI": "Canner, Inc."
          }
        ]
      },
      "setup": {
        "id": "setup",
        "title": "如何设置 Wren AI",
        "content": [
          "**步骤依据项目的[安装指南](https://github.com/Canner/WrenAI/blob/main/docs/core/get_started/installation.md)和[快速开始](https://github.com/Canner/WrenAI/blob/main/docs/core/get_started/quickstart.md)。**"
        ],
        "numberedItems": [
          "使用 Python 3.11.5 或更高版本，用 `python3 -m venv ~/.venvs/wren` 创建虚拟环境并激活。",
          "运行 `pip install \"wrenai[memory,main]\"`，并加上数据库对应的扩展包，如 `postgres`；DuckDB 已内置。用 `wren version` 确认安装。",
          "用 `npx skills add Canner/WrenAI` 添加智能体技能，需要 Node.js。",
          "在项目文件夹中开启新的智能体会话，并提出：“Use Wren to set up my Postgres database.”",
          "手头没有数据库？让智能体用随附示例 `jaffle_shop` 运行 Wren。"
        ]
      },
      "whatIs": {
        "id": "what-is-wren-ai",
        "title": "Wren AI 的功能",
        "content": [
          "**Wren AI 把你的数据库表结构和业务定义变成语义模型，让 AI 智能体去查询它，而不是猜测 SQL。** 模型用 Modeling Definition Language（MDL）编写，包含表、关系、指标，以及枚举值和已批准的连接等上下文，保存为可放进 Git 的 YAML 和 Markdown 文件。",
          "据 README，引擎基于 Apache DataFusion，可连接 20 多个数据源，包括 BigQuery、Snowflake、PostgreSQL、ClickHouse、Redshift、Databricks 和 DuckDB。它按模型规划查询，用试运行计划校验，应用行数限制并返回结构化错误。项目称之为受控 SQL。",
          "你的智能体通过 `wren` 命令行、MCP 服务器，或 `wren-langchain` 和 `wren-pydantic` SDK 与 Wren 交互。本地 LanceDB 索引保存上下文和过往查询的记忆。对于仪表板，`genbi` 技能会让智能体构建浏览器端应用，并部署到你自己的 Vercel 或 Cloudflare Pages 账号。",
          "2026年5月7日，Wren Engine 并入该仓库，早先以聊天为主的 BI 应用成为 `legacy/v1` 分支上的 Wren GenBI Classic，据 README 没有新功能，也没有安全修复。团队可以通过 Git Sync 把项目连接到 Wren AI Cloud 或自托管的 Enterprise Plus。"
        ]
      },
      "details": {
        "id": "models-and-open-core",
        "title": "模型、数据与开放核心的划分",
        "content": [
          "**README 没有描述内置语言模型：模型就是你的智能体所用的模型，因此你的问题、表结构上下文和查询结果会交给该模型的服务商或所在的机器。** 如果智能体使用本地 AI 模型，这部分可以留在你的硬件上；如果是云端托管的智能体，则取决于该智能体的数据处理方式。",
          "README 把产品分为开放部分和商业部分。商业功能以 Wren AI Cloud 或自托管的 Enterprise Plus 提供；PromptQuorum 没有核实其价格。"
        ],
        "columns": [
          "部分",
          "许可与提供方式"
        ],
        "rows": [
          {
            "部分": "引擎、CLI、SDK、技能",
            "许可与提供方式": "Apache-2.0，自托管（README）"
          },
          {
            "部分": "MCP 服务器、20+ 连接器",
            "许可与提供方式": "Apache-2.0（README）"
          },
          {
            "部分": "行级和列级安全",
            "许可与提供方式": "商业版（Cloud、Enterprise Plus）"
          },
          {
            "部分": "GenBI 界面、仪表板、API",
            "许可与提供方式": "商业版（Cloud、Enterprise Plus）"
          },
          {
            "部分": "审计、SLA、VPC、隔离部署",
            "许可与提供方式": "商业版（Cloud、Enterprise Plus）"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用示例",
        "items": [
          "**提出业务问题：**“Who are our top 10 customers by sales this quarter?”",
          "**补充业务背景：**“Enrich my Wren project with the business context in `raw/`.”",
          "**发布仪表盘：**“Turn that into a dashboard I can filter and share, deployed to Vercel.”",
          "**连接 MCP 客户端：**在项目文件夹中运行 `wren serve mcp`。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "items": [
          "**继续用旧的智能体会话。** 技能在会话开始时加载，安装后请新开一个会话。",
          "**忘记虚拟环境。** 每个新终端都要重新激活。",
          "**过早启动 MCP 服务器。** 它需要 `mcp` 扩展包和已生成的 `target/mdl.json`（`wren context build`）。",
          "**连接权限过大的数据库账号。** 默认情况下，查询可以引用模型未定义的表；MCP 指南建议使用只能读取智能体应看内容的账号，并提供 `--strict`。"
        ],
        "note": "来源：[安装指南](https://github.com/Canner/WrenAI/blob/main/docs/core/get_started/installation.md)、[快速开始](https://github.com/Canner/WrenAI/blob/main/docs/core/get_started/quickstart.md)和 [MCP 指南](https://github.com/Canner/WrenAI/blob/main/docs/core/guides/mcp.md)。"
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私与限制",
        "content": [
          "**Wren AI Cloud 的隐私政策称，它不适用于自托管部署，但为许可、遥测、支持、安全或其他服务发送给公司的信息除外。** PromptQuorum 没有核实开源命令行是否发送遥测或使用数据。"
        ],
        "items": [
          "隐私政策（最近修改于 2026年7月17日）把 Canner, Inc.（美国特拉华州 Lewes）列为 Wren AI Cloud 背后的公司。",
          "据 README，Git Sync 密钥保存在 `~/.wren/cloud.yml`，文件权限为 `0600`，每次推送使用 600 秒后过期的令牌。",
          "README 把行数限制、试运行计划校验和结构化错误列为智能体所写 SQL 的护栏。",
          "README 提到一个 `HF_ENDPOINT` 设置，用于 Hugging Face 模型下载缓慢的情况，所以命令行可以从 Hugging Face 下载模型。",
          "用 `genbi` 技能构建的仪表板会部署到你自己的 Vercel 或 Cloudflare Pages 账号，发布的页面托管在那里。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Wren AI 与同类工具",
        "content": [
          "这些工具覆盖相近领域的一部分。"
        ],
        "columns": [
          "工具",
          "适合场景",
          "价格"
        ],
        "rows": [
          {
            "工具": "Wren AI",
            "适合场景": "想让自己的智能体通过统一指标定义查询数据库",
            "价格": "核心免费；Cloud 收费"
          },
          {
            "工具": "[Chat2DB](/zh/power-local-llm/chat2db-review)",
            "适合场景": "想要内置 AI 助手的 SQL 客户端",
            "价格": "免费增值"
          },
          {
            "工具": "[LibreDB Studio](/zh/power-local-llm/libredb-studio-review)",
            "适合场景": "想要带可使用本地 Ollama 的智能体的浏览器 SQL 编辑器",
            "价格": "免费"
          },
          {
            "工具": "[dux](/zh/power-local-llm/dux-review)",
            "适合场景": "想要带本地模型、可处理文件的 DuckDB 桌面应用",
            "价格": "免费"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Wren AI 免费吗？",
            "a": "据 README，引擎、CLI、SDK 和技能采用 Apache-2.0，可免费自托管。Wren AI Cloud 和 Enterprise Plus 是商业版本，增加安全、仪表板界面、审计和支持。"
          },
          {
            "q": "Wren AI 能配合本地 AI 模型使用吗？",
            "a": "Wren 本身没有描述内置模型，因为它是面向你已在使用的智能体的一层。如果你的智能体使用本地 AI 模型，问题就留在该模型处。"
          },
          {
            "q": "Wren AI 还是聊天应用吗？",
            "a": "不是。README 称 Wren 是“a layer, not another chat UI”。早先以聊天为主的 Docker 应用是 `legacy/v1` 分支上的 Wren GenBI Classic，没有新功能，也没有安全修复；README 把 Wren AI Commercial 作为该体验的托管版本。"
          },
          {
            "q": "开源版本会发送遥测数据吗？",
            "a": "PromptQuorum 没有核实开源命令行。Wren AI Cloud 的隐私政策称，它不适用于自托管部署，但为许可、遥测、支持、安全或其他服务发送给公司的信息除外。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "Wren AI 适合希望让自己的 AI 智能体通过统一、受版本控制的指标定义查询公司数据库、并熟悉 Python 和命令行的数据团队和智能体开发者。",
          "需要注意的是：该开源包是 Beta，且据 README 没有聊天界面，模型及其数据处理方式取决于你自己的智能体，商业功能在 Wren AI Cloud 或 Enterprise Plus 之后，旧的 Docker 应用已冻结，开源命令行的遥测情况未核实。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[GitHub README](https://github.com/Canner/WrenAI) — 功能、安装、开放核心的划分和旧应用。",
          "[PyPI 上的 wrenai](https://pypi.org/project/wrenai/) — 版本、许可、Python 要求和 Beta 分类。",
          "[发布 wren-v0.19.0](https://github.com/Canner/WrenAI/releases/tag/wren-v0.19.0) — 版本和发布日期。",
          "[Wren AI 隐私政策](https://www.getwren.ai/privacy-policy) — 公司名称、地址和自托管适用范围。",
          "[安装指南](https://github.com/Canner/WrenAI/blob/main/docs/core/get_started/installation.md)、[快速开始](https://github.com/Canner/WrenAI/blob/main/docs/core/get_started/quickstart.md)、[MCP 指南](https://github.com/Canner/WrenAI/blob/main/docs/core/guides/mcp.md) — 2027-01-01 阅读。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Chat2DB 评测](/zh/power-local-llm/chat2db-review) — 带 AI 助手的 SQL 客户端。",
          "[dux 评测](/zh/power-local-llm/dux-review) — 带本地模型的 DuckDB 桌面应用。",
          "[BambooAI 评测](/zh/power-local-llm/bambooai-review) — AI 数据分析工作台。",
          "[本地 AI 应用目录](/zh/directory) — 更多本地 AI 工具。"
        ]
      }
    }
  },
  "pt": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/wren-ai-review-hero-pt.webp",
    "title": "Wren AI: análise das definições de dados em Git para IA",
    "seoTitle": "Wren AI: análise das definições de dados em Git para IA",
    "intro": "O Wren AI é uma camada de contexto de código aberto para os agentes de IA que você já usa: descreve seus dados em um modelo semântico, executa SQL em mais de 20 fontes de dados e oferece um servidor MCP, uma linha de comando e SDKs Python. Ele não é mais um app de chat próprio. Esta análise cobre o que a parte aberta faz, como instalar, para onde vão seus dados e o que é pago.",
    "metaDescription": "Wren AI, análise: suas métricas em arquivos no Git e consultas dos seus agentes de IA a mais de 20 fontes. Instalação, erros comuns e alternativas.",
    "twitterDescription": "Wren AI, análise: suas métricas em arquivos no Git e consultas dos seus agentes de IA a mais de 20 fontes. Instalação, erros comuns e alternativas.",
    "audience": "Engenheiros de dados, analistas e desenvolvedores de agentes que querem que seus agentes de IA consultem bancos de dados da empresa com definições de métricas compartilhadas e que sabem usar Python e a linha de comando.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "wren ai review",
    "targetKeywords": [
      "análise wren ai",
      "wren ai",
      "camada semântica para agentes de ia",
      "genbi de código aberto",
      "servidor mcp para bancos de dados"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O Wren guarda suas definições de métricas e junções aprovadas em arquivos YAML e Markdown revisados no Git, e os agentes de IA que você já usa consultam seus bancos de dados por meio deles.** É uma camada semântica de código aberto com CLI, servidor MCP e SDKs Python, com o núcleo sob Apache-2.0 segundo o README. O modelo de linguagem é o do seu agente, então perguntas e resultados vão para onde ele os enviar.",
    "quickAnswerTop": {
      "pt": {
        "question": "O Wren AI executa um modelo de IA local?",
        "answer": "O README não descreve nenhum modelo embutido: o Wren é uma camada para agentes que você já usa, como Claude Code, Cursor ou clientes MCP, então o modelo é o do seu agente. O que fica com você são as definições de métricas e as junções aprovadas, em arquivos revisados e versionados no Git.",
        "bullets": [
          "Motor, CLI, SDKs e skills têm licença Apache-2.0 segundo o README; Wren AI Cloud e Enterprise Plus são comerciais.",
          "Instala-se com `pip install wrenai`; o PyPI indica Python 3.11.5 ou mais recente e classifica o pacote como Beta.",
          "O antigo app de chat em Docker agora é o Wren GenBI Classic no branch `legacy/v1`, sem novos recursos nem correções de segurança."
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
        "label": "Obter o Wren AI",
        "anchor": "get-it"
      },
      {
        "label": "Visão geral",
        "anchor": "at-a-glance"
      },
      {
        "label": "Como configurar o Wren AI",
        "anchor": "setup"
      },
      {
        "label": "O que faz",
        "anchor": "what-is-wren-ai"
      },
      {
        "label": "Modelos, dados e open core",
        "anchor": "models-and-open-core"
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
            "text": "O Wren AI é uma camada de contexto de código aberto que dá aos agentes de IA que você já usa um modelo semântico dos seus dados, além de linha de comando, servidor MCP e SDKs para consultar mais de 20 fontes de dados."
          },
          {
            "type": "plain-terms",
            "text": "Você instala um pacote Python, descreve tabelas e métricas em arquivos versionados, e seu próprio agente pede ao Wren resultados de consultas em vez de adivinhar a partir do esquema bruto."
          }
        ],
        "items": [
          "A versão 0.19.0 saiu em 18 de dezembro de 2026 e está marcada como Beta no PyPI.",
          "O núcleo tem licença Apache-2.0; segurança por linha, interface de painéis e recursos corporativos são comerciais.",
          "Segundo o README, o pacote de código aberto não traz interface de chat; você trabalha pelo seu próprio agente.",
          "O Wren Engine foi incorporado a este repositório em 7 de maio de 2026."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "A PromptQuorum não fez teste prático do Wren AI e não verificou se a CLI de código aberto envia telemetria."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obter o Wren AI",
        "content": [
          "**Instale a linha de comando com `pip install wrenai`, adicione a skill do agente com `npx skills add Canner/WrenAI` e peça ao seu agente que configure o Wren para o seu banco de dados.** O PyPI indica Python 3.11.5 ou mais recente; extras como `wrenai[postgres,memory]` acrescentam conectores e memória. A skill é um breve marcador a partir do qual seu agente busca os guias completos com `wren skills get`."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Site",
            "Link": "[getwren.ai](https://getwren.ai)"
          },
          {
            "Item": "Código-fonte",
            "Link": "[Canner/WrenAI no GitHub](https://github.com/Canner/WrenAI)"
          },
          {
            "Item": "Pacote",
            "Link": "[wrenai no PyPI](https://pypi.org/project/wrenai/)"
          },
          {
            "Item": "Documentação",
            "Link": "[docs.getwren.ai](https://docs.getwren.ai)"
          }
        ],
        "note": "A PromptQuorum não conseguiu confirmar quais sistemas operacionais são aceitos; o pacote lista apenas classificadores de Python 3."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Visão geral",
        "columns": [
          "Atributo",
          "Wren AI"
        ],
        "rows": [
          {
            "Atributo": "Versão",
            "Wren AI": "0.19.0"
          },
          {
            "Atributo": "Última atualização",
            "Wren AI": "31 de dezembro de 2026"
          },
          {
            "Atributo": "Licença",
            "Wren AI": "Núcleo Apache-2.0 (open core)"
          },
          {
            "Atributo": "Plataforma",
            "Wren AI": "Python 3.11.5+ via pip; sistemas não informados"
          },
          {
            "Atributo": "Hardware",
            "Wren AI": "Não informado"
          },
          {
            "Atributo": "Modelos",
            "Wren AI": "O modelo do seu próprio agente"
          },
          {
            "Atributo": "Interfaces",
            "Wren AI": "CLI, servidor MCP, SDKs Python"
          },
          {
            "Atributo": "Preço",
            "Wren AI": "Núcleo grátis; Cloud e Enterprise Plus pagos"
          },
          {
            "Atributo": "Empresa",
            "Wren AI": "Canner, Inc."
          }
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Como configurar o Wren AI",
        "content": [
          "**Os passos seguem o [guia de instalação](https://github.com/Canner/WrenAI/blob/main/docs/core/get_started/installation.md) e o [início rápido](https://github.com/Canner/WrenAI/blob/main/docs/core/get_started/quickstart.md) do projeto.**"
        ],
        "numberedItems": [
          "Use Python 3.11.5 ou mais recente, crie um ambiente virtual com `python3 -m venv ~/.venvs/wren` e ative-o.",
          "Execute `pip install \"wrenai[memory,main]\"` e acrescente o extra do seu banco, como `postgres`; o DuckDB já vem incluído. `wren version` confirma a instalação.",
          "Adicione a skill do agente com `npx skills add Canner/WrenAI`; é preciso ter Node.js.",
          "Abra uma nova sessão do agente na pasta do projeto e peça: “Use Wren to set up my Postgres database.”",
          "Sem banco de dados à mão? Peça ao agente para usar o Wren com o exemplo incluído `jaffle_shop`."
        ]
      },
      "whatIs": {
        "id": "what-is-wren-ai",
        "title": "O que o Wren AI faz",
        "content": [
          "**O Wren AI transforma o esquema do seu banco de dados e suas definições de negócio em um modelo semântico que os agentes de IA consultam em vez de adivinhar o SQL.** O modelo é escrito na Modeling Definition Language (MDL) e reúne tabelas, relações, métricas e contexto, como enumerações e joins aprovados, em arquivos YAML e Markdown que você pode manter no Git.",
          "Segundo o README, o motor é baseado no Apache DataFusion e se conecta a mais de 20 fontes, incluindo BigQuery, Snowflake, PostgreSQL, ClickHouse, Redshift, Databricks e DuckDB. Ele planeja as consultas contra o modelo, valida com um plano de teste, aplica limites de linhas e devolve erros estruturados. O projeto chama isso de SQL governado.",
          "Seu agente fala com o Wren pela linha de comando `wren`, por um servidor MCP ou pelos SDKs `wren-langchain` e `wren-pydantic`. Um índice LanceDB local guarda memória do contexto e de consultas anteriores. Para painéis, a skill `genbi` faz o agente criar um app no navegador e publicá-lo na sua própria conta do Vercel ou do Cloudflare Pages.",
          "Em 7 de maio de 2026, o Wren Engine foi incorporado a este repositório, e o antigo app de BI com chat virou o Wren GenBI Classic no branch `legacy/v1`, que segundo o README não recebe novos recursos nem correções de segurança. Equipes podem conectar um projeto ao Wren AI Cloud ou a uma instalação auto-hospedada do Enterprise Plus com o Git Sync."
        ]
      },
      "details": {
        "id": "models-and-open-core",
        "title": "Modelos, dados e a divisão open core",
        "content": [
          "**O README não descreve nenhum modelo de linguagem embutido: o modelo é o do seu agente, então suas perguntas, o contexto do esquema e os resultados vão para o provedor ou a máquina desse modelo.** Com um agente que usa um modelo de IA local, essa parte pode ficar no seu hardware; com um agente hospedado na nuvem, segue o tratamento de dados desse agente.",
          "O README divide o produto em uma parte aberta e uma comercial. Os recursos comerciais são oferecidos como Wren AI Cloud ou como Enterprise Plus auto-hospedado; a PromptQuorum não verificou os preços."
        ],
        "columns": [
          "Parte",
          "Licença e disponibilidade"
        ],
        "rows": [
          {
            "Parte": "Motor, CLI, SDKs, skills",
            "Licença e disponibilidade": "Apache-2.0, auto-hospedado (README)"
          },
          {
            "Parte": "Servidor MCP, 20+ conectores",
            "Licença e disponibilidade": "Apache-2.0 (README)"
          },
          {
            "Parte": "Segurança por linha e coluna",
            "Licença e disponibilidade": "Comercial (Cloud, Enterprise Plus)"
          },
          {
            "Parte": "Interface GenBI, painéis, APIs",
            "Licença e disponibilidade": "Comercial (Cloud, Enterprise Plus)"
          },
          {
            "Parte": "Auditoria, SLA, VPC, isolado",
            "Licença e disponibilidade": "Comercial (Cloud, Enterprise Plus)"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemplos de uso",
        "items": [
          "**Fazer uma pergunta de negócio:** “Who are our top 10 customers by sales this quarter?”",
          "**Acrescentar contexto de negócio:** “Enrich my Wren project with the business context in `raw/`.”",
          "**Publicar um painel:** “Turn that into a dashboard I can filter and share, deployed to Vercel.”",
          "**Conectar um cliente MCP:** execute `wren serve mcp` na pasta do projeto."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "items": [
          "**Continuar na sessão antiga do agente.** As skills são carregadas no início da sessão; abra outra após instalar.",
          "**Esquecer o ambiente virtual.** Ative-o de novo em cada novo terminal.",
          "**Iniciar o servidor MCP cedo demais.** Ele precisa do extra `mcp` e de um `target/mdl.json` gerado (`wren context build`).",
          "**Conectar uma conta de banco ampla demais.** Por padrão, uma consulta pode citar uma tabela que o modelo não define; o guia MCP pede uma conta de leitura limitada ao que o agente deve ver e oferece `--strict`."
        ],
        "note": "Fontes: [instalação](https://github.com/Canner/WrenAI/blob/main/docs/core/get_started/installation.md), [início rápido](https://github.com/Canner/WrenAI/blob/main/docs/core/get_started/quickstart.md) e [guia MCP](https://github.com/Canner/WrenAI/blob/main/docs/core/guides/mcp.md)."
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e limites",
        "content": [
          "**A política de privacidade do Wren AI Cloud diz que não rege uma instalação auto-hospedada, exceto as informações enviadas à empresa para licenciamento, telemetria, suporte, segurança ou outros serviços.** A PromptQuorum não verificou se a linha de comando de código aberto envia telemetria ou dados de uso."
        ],
        "items": [
          "A política de privacidade (última alteração em 17 de julho de 2026) nomeia a Canner, Inc., Lewes, Delaware, Estados Unidos, como a empresa por trás do Wren AI Cloud.",
          "Segundo o README, a chave do Git Sync fica em `~/.wren/cloud.yml` com permissão `0600`, e cada push usa um token que expira após 600 segundos.",
          "O README lista limites de linhas, validação por plano de teste e erros estruturados como proteções para o SQL escrito por agentes.",
          "O README menciona uma configuração `HF_ENDPOINT` para downloads lentos de modelos do Hugging Face, então a linha de comando pode baixar modelos do Hugging Face.",
          "Painéis criados com a skill `genbi` são publicados na sua própria conta do Vercel ou do Cloudflare Pages, então as páginas publicadas ficam hospedadas lá."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Wren AI e as alternativas",
        "content": [
          "Estas opções cobrem parte do mesmo terreno."
        ],
        "columns": [
          "Ferramenta",
          "Escolha se",
          "Preço"
        ],
        "rows": [
          {
            "Ferramenta": "Wren AI",
            "Escolha se": "Você quer que seus próprios agentes consultem bancos de dados com definições de métricas compartilhadas",
            "Preço": "Núcleo grátis; Cloud pago"
          },
          {
            "Ferramenta": "[Chat2DB](/pt/power-local-llm/chat2db-review)",
            "Escolha se": "Você quer um cliente SQL com assistente de IA integrado",
            "Preço": "Freemium"
          },
          {
            "Ferramenta": "[LibreDB Studio](/pt/power-local-llm/libredb-studio-review)",
            "Escolha se": "Você quer um editor SQL no navegador com um agente que pode usar o Ollama local",
            "Preço": "Grátis"
          },
          {
            "Ferramenta": "[dux](/pt/power-local-llm/dux-review)",
            "Escolha se": "Você quer um app de desktop com DuckDB e um modelo local para seus arquivos",
            "Preço": "Grátis"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Wren AI é gratuito?",
            "a": "Motor, CLI, SDKs e skills têm licença Apache-2.0 e podem ser auto-hospedados de graça, segundo o README. Wren AI Cloud e Enterprise Plus são comerciais e acrescentam segurança, interface de painéis, auditoria e suporte."
          },
          {
            "q": "O Wren AI funciona com um modelo de IA local?",
            "a": "O Wren não descreve nenhum modelo embutido, porque é uma camada para agentes que você já usa. Se o seu agente usa um modelo de IA local, as perguntas ficam com esse modelo."
          },
          {
            "q": "O Wren AI ainda é um app de chat?",
            "a": "Não. O README chama o Wren de “a layer, not another chat UI”. O antigo app de chat em Docker é o Wren GenBI Classic no branch `legacy/v1` e não recebe novos recursos nem correções de segurança; como versão hospedada dessa experiência, o README indica o Wren AI Commercial."
          },
          {
            "q": "A versão de código aberto envia telemetria?",
            "a": "A PromptQuorum não verificou a linha de comando de código aberto. A política de privacidade do Wren AI Cloud diz que não rege instalações auto-hospedadas, exceto as informações enviadas à empresa para licenciamento, telemetria, suporte, segurança ou outros serviços."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O Wren AI combina com equipes de dados e desenvolvedores de agentes que querem que seus próprios agentes de IA consultem bancos de dados da empresa com definições de métricas compartilhadas e versionadas e que se sentem à vontade com Python e a linha de comando.",
          "As ressalvas: o pacote de código aberto é Beta e, segundo o README, não tem interface de chat, o modelo e seu tratamento de dados são os do seu próprio agente, os recursos comerciais ficam atrás do Wren AI Cloud ou do Enterprise Plus, o antigo app Docker está congelado e a telemetria da linha de comando de código aberto não foi verificada."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[README no GitHub](https://github.com/Canner/WrenAI) — recursos, instalação, divisão open core e o app legado.",
          "[wrenai no PyPI](https://pypi.org/project/wrenai/) — versão, licença, requisito de Python e classificação Beta.",
          "[Release wren-v0.19.0](https://github.com/Canner/WrenAI/releases/tag/wren-v0.19.0) — versão e data de lançamento.",
          "[Política de privacidade do Wren AI](https://www.getwren.ai/privacy-policy) — nome da empresa, endereço e alcance no auto-hospedado.",
          "[Instalação](https://github.com/Canner/WrenAI/blob/main/docs/core/get_started/installation.md), [início rápido](https://github.com/Canner/WrenAI/blob/main/docs/core/get_started/quickstart.md), [guia MCP](https://github.com/Canner/WrenAI/blob/main/docs/core/guides/mcp.md) — lidos em 2027-01-01."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Análise do Chat2DB](/pt/power-local-llm/chat2db-review) — um cliente SQL com assistente de IA.",
          "[Análise do dux](/pt/power-local-llm/dux-review) — um app de desktop com DuckDB e um modelo local.",
          "[Análise do BambooAI](/pt/power-local-llm/bambooai-review) — uma bancada de análise de dados com IA.",
          "[Diretório de apps de IA local](/pt/directory) — mais ferramentas de IA local."
        ]
      }
    }
  },
  "ar": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/wren-ai-review-hero-ar.webp",
    "title": "مراجعة Wren AI: تعريفات بياناتك في Git لوكلاء الذكاء",
    "seoTitle": "مراجعة Wren AI: تعريفات بياناتك في Git لوكلاء الذكاء",
    "intro": "Wren AI طبقة سياق مفتوحة المصدر لوكلاء الذكاء الاصطناعي الذين تستخدمهم بالفعل: تصف بياناتك في نموذج دلالي، وتنفّذ SQL على أكثر من 20 مصدر بيانات، وتوفّر خادم MCP وسطر أوامر وحزم Python. لم يعد تطبيق محادثة مستقلًا. تغطي هذه المراجعة ما تفعله الأجزاء المفتوحة المصدر، وطريقة التثبيت، ووجهة بياناتك، وما هو مدفوع.",
    "metaDescription": "مراجعة Wren AI: احفظ تعريفات المقاييس كملفات في Git ودع وكلاء الذكاء الاصطناعي لديك يستعلمون من أكثر من 20 مصدرًا. الإعداد والأخطاء الشائعة والبدائل.",
    "twitterDescription": "مراجعة Wren AI: احفظ تعريفات المقاييس كملفات في Git ودع وكلاء الذكاء الاصطناعي لديك يستعلمون من أكثر من 20 مصدرًا. الإعداد والأخطاء الشائعة والبدائل.",
    "audience": "مهندسو البيانات والمحللون ومطورو الوكلاء الذين يريدون أن يستعلم وكلاؤهم عن قواعد بيانات الشركة عبر تعريفات مقاييس مشتركة، ويستطيعون استخدام Python وسطر الأوامر.",
    "readTime": "قراءة 5 دقائق",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "wren ai review",
    "targetKeywords": [
      "مراجعة wren ai",
      "wren ai",
      "طبقة دلالية لوكلاء الذكاء الاصطناعي",
      "GenBI مفتوح المصدر",
      "خادم MCP لقواعد البيانات"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**يحفظ Wren تعريفات المقاييس وعلاقات الربط المعتمدة في ملفات YAML وMarkdown تراجعها في Git، ويستعلم وكلاء الذكاء الاصطناعي الذين تستخدمهم بالفعل عن قواعد بياناتك من خلالها.** إنه طبقة دلالية مفتوحة المصدر مع CLI وخادم MCP وحزم Python SDK، ونواته برخصة Apache-2.0 وفق README. ونموذج اللغة هو الذي يستخدمه وكيلك، فتذهب الأسئلة والنتائج إلى حيث يرسلها.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يشغّل Wren AI نموذج ذكاء اصطناعي محليًا؟",
        "answer": "لا يصف README نموذجًا مدمجًا: فأداة Wren طبقة للوكلاء الذين تستخدمهم بالفعل، مثل Claude Code وCursor وعملاء MCP، والنموذج هو الذي يستخدمه وكيلك. وما يبقى لديك هو تعريفات المقاييس وعلاقات الربط المعتمدة في ملفات تراجعها وتتتبّع إصداراتها في Git.",
        "bullets": [
          "المحرك وCLI وحزم SDK والمهارات برخصة Apache-2.0 بحسب README؛ أما Wren AI Cloud وEnterprise Plus فتجاريان.",
          "يُثبَّت بالأمر `pip install wrenai`؛ ويذكر PyPI الإصدار 3.11.5 من Python أو أحدث ويصنّف الحزمة Beta.",
          "تطبيق المحادثة السابق على Docker صار Wren GenBI Classic في الفرع `legacy/v1`، بلا ميزات جديدة ولا إصلاحات أمنية."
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
        "label": "الحصول على Wren AI",
        "anchor": "get-it"
      },
      {
        "label": "نظرة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "خطوات إعداد Wren AI",
        "anchor": "setup"
      },
      {
        "label": "ماذا يفعل",
        "anchor": "what-is-wren-ai"
      },
      {
        "label": "النماذج والبيانات والنواة المفتوحة",
        "anchor": "models-and-open-core"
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
            "text": "Wren AI طبقة سياق مفتوحة المصدر تمنح وكلاء الذكاء الاصطناعي الذين تستخدمهم بالفعل نموذجًا دلاليًا لبياناتك، مع سطر أوامر وخادم MCP وحزم SDK للاستعلام من أكثر من 20 مصدر بيانات."
          },
          {
            "type": "plain-terms",
            "text": "تثبّت حزمة Python، وتصف جداولك ومقاييسك في ملفات خاضعة للتحكم في الإصدارات، فيطلب وكيلك من Wren نتائج الاستعلامات بدل التخمين من المخطط الخام."
          }
        ],
        "items": [
          "صدر الإصدار 0.19.0 في 18 ديسمبر 2026 ويُصنَّف Beta على PyPI.",
          "النواة برخصة Apache-2.0؛ أما الأمان على مستوى الصفوف وواجهة اللوحات وميزات المؤسسات فتجارية.",
          "وفق README، لا تأتي الحزمة المفتوحة المصدر بواجهة محادثة؛ تعمل عبر وكيلك الخاص.",
          "اندمج Wren Engine في هذا المستودع في 7 مايو 2026."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "لم تختبر PromptQuorum أداة Wren AI عمليًا، ولم تتحقق مما إذا كانت واجهة CLI المفتوحة المصدر ترسل بيانات قياس عن بُعد."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على Wren AI",
        "content": [
          "**ثبّت سطر الأوامر بالأمر `pip install wrenai`، وأضف مهارة الوكيل بالأمر `npx skills add Canner/WrenAI`، ثم اطلب من وكيلك إعداد Wren لقاعدة بياناتك.** يذكر PyPI الإصدار 3.11.5 من Python أو أحدث؛ وتضيف الإضافات مثل `wrenai[postgres,memory]` موصّلات وذاكرة. المهارة مجرد مقدمة قصيرة يجلب منها وكيلك الأدلة الكاملة بالأمر `wren skills get`."
        ],
        "columns": [
          "البند",
          "الرابط"
        ],
        "rows": [
          {
            "البند": "الموقع",
            "الرابط": "[getwren.ai](https://getwren.ai)"
          },
          {
            "البند": "الشيفرة المصدرية",
            "الرابط": "[Canner/WrenAI على GitHub](https://github.com/Canner/WrenAI)"
          },
          {
            "البند": "الحزمة",
            "الرابط": "[wrenai على PyPI](https://pypi.org/project/wrenai/)"
          },
          {
            "البند": "التوثيق",
            "الرابط": "[docs.getwren.ai](https://docs.getwren.ai)"
          }
        ],
        "note": "لم تتمكن PromptQuorum من تأكيد أنظمة التشغيل المدعومة؛ إذ لا تذكر الحزمة سوى مصنِّفات Python 3."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "نظرة سريعة",
        "columns": [
          "البند",
          "Wren AI"
        ],
        "rows": [
          {
            "البند": "الإصدار",
            "Wren AI": "0.19.0"
          },
          {
            "البند": "آخر تحديث",
            "Wren AI": "31 ديسمبر 2026"
          },
          {
            "البند": "الرخصة",
            "Wren AI": "النواة Apache-2.0 (نواة مفتوحة)"
          },
          {
            "البند": "المنصة",
            "Wren AI": "Python 3.11.5+ عبر pip؛ أنظمة التشغيل غير مذكورة"
          },
          {
            "البند": "العتاد",
            "Wren AI": "غير محدد"
          },
          {
            "البند": "النماذج",
            "Wren AI": "نموذج وكيلك الخاص"
          },
          {
            "البند": "الواجهات",
            "Wren AI": "CLI وخادم MCP وحزم Python SDK"
          },
          {
            "البند": "السعر",
            "Wren AI": "النواة مجانية؛ Cloud وEnterprise Plus مدفوعان"
          },
          {
            "البند": "الشركة",
            "Wren AI": "Canner, Inc."
          }
        ]
      },
      "setup": {
        "id": "setup",
        "title": "خطوات إعداد Wren AI",
        "content": [
          "**تتبع الخطوات [دليل التثبيت](https://github.com/Canner/WrenAI/blob/main/docs/core/get_started/installation.md) و[البدء السريع](https://github.com/Canner/WrenAI/blob/main/docs/core/get_started/quickstart.md) للمشروع.**"
        ],
        "numberedItems": [
          "استخدم Python 3.11.5 أو أحدث، وأنشئ بيئة افتراضية بالأمر `python3 -m venv ~/.venvs/wren` ثم فعّلها.",
          "شغّل `pip install \"wrenai[memory,main]\"` وأضف حزمة قاعدة بياناتك مثل `postgres`؛ أما DuckDB فمضمّن. ويؤكد `wren version` نجاح التثبيت.",
          "أضف مهارة الوكيل بالأمر `npx skills add Canner/WrenAI`، وهو يتطلب Node.js.",
          "ابدأ جلسة وكيل جديدة في مجلد المشروع واطلب: «Use Wren to set up my Postgres database.»",
          "ليست لديك قاعدة بيانات؟ اطلب من الوكيل استخدام Wren مع المثال المرفق `jaffle_shop`."
        ]
      },
      "whatIs": {
        "id": "what-is-wren-ai",
        "title": "ماذا يفعل Wren AI",
        "content": [
          "**يحوّل Wren AI مخطط قاعدة بياناتك وتعريفاتك التجارية إلى نموذج دلالي يستعلم عنه وكلاء الذكاء الاصطناعي بدل تخمين SQL.** يُكتب النموذج بلغة Modeling Definition Language (MDL) ويضم الجداول والعلاقات والمقاييس وسياقًا مثل القيم المعدّدة والربط المعتمد، في ملفات YAML وMarkdown يمكنك حفظها في Git.",
          "بحسب README، يعتمد المحرك على Apache DataFusion ويتصل بأكثر من 20 مصدرًا، منها BigQuery وSnowflake وPostgreSQL وClickHouse وRedshift وDatabricks وDuckDB. يخطط الاستعلامات على النموذج، ويتحقق منها بخطة تجريبية، ويطبّق حدودًا على الصفوف، ويعيد أخطاء منظّمة. يسمي المشروع ذلك SQL منضبطًا.",
          "يتحدث وكيلك مع Wren عبر سطر الأوامر `wren` أو خادم MCP أو حزمتي `wren-langchain` و`wren-pydantic`. ويحتفظ فهرس LanceDB محلي بذاكرة السياق والاستعلامات السابقة. وللوحات المعلومات، تجعل مهارة `genbi` الوكيل يبني تطبيقًا يعمل في المتصفح وينشره على حسابك في Vercel أو Cloudflare Pages.",
          "في 7 مايو 2026 اندمج Wren Engine في هذا المستودع، وصار تطبيق ذكاء الأعمال السابق القائم على المحادثة هو Wren GenBI Classic في الفرع `legacy/v1`، الذي لا يتلقى بحسب README ميزات جديدة ولا إصلاحات أمنية. ويمكن للفرق ربط مشروع بـ Wren AI Cloud أو بتثبيت Enterprise Plus مستضاف ذاتيًا عبر Git Sync."
        ]
      },
      "details": {
        "id": "models-and-open-core",
        "title": "النماذج والبيانات وتقسيم النواة المفتوحة",
        "content": [
          "**لا يصف README أي نموذج لغوي مدمج: النموذج هو الذي يستخدمه وكيلك، فتذهب أسئلتك وسياق المخطط ونتائج الاستعلامات إلى مزوّد ذلك النموذج أو جهازه.** ومع وكيل يستخدم نموذج ذكاء اصطناعي محليًا يمكن أن يبقى هذا الجزء على عتادك؛ أما مع وكيل مستضاف في السحابة فيتبع طريقة تعامل ذلك الوكيل مع البيانات.",
          "يقسّم README المنتج إلى جزء مفتوح وجزء تجاري. وتُقدَّم الميزات التجارية في Wren AI Cloud أو في Enterprise Plus المستضاف ذاتيًا؛ ولم تتحقق PromptQuorum من أسعارها."
        ],
        "columns": [
          "الجزء",
          "الرخصة والتوفر"
        ],
        "rows": [
          {
            "الجزء": "المحرك وCLI وSDK والمهارات",
            "الرخصة والتوفر": "Apache-2.0، مستضاف ذاتيًا (README)"
          },
          {
            "الجزء": "خادم MCP وأكثر من 20 موصّلًا",
            "الرخصة والتوفر": "Apache-2.0 (README)"
          },
          {
            "الجزء": "أمان الصفوف والأعمدة",
            "الرخصة والتوفر": "تجاري (Cloud وEnterprise Plus)"
          },
          {
            "الجزء": "واجهة GenBI واللوحات وAPI",
            "الرخصة والتوفر": "تجاري (Cloud وEnterprise Plus)"
          },
          {
            "الجزء": "التدقيق وSLA وVPC وبيئة معزولة",
            "الرخصة والتوفر": "تجاري (Cloud وEnterprise Plus)"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "أمثلة على الاستخدام",
        "items": [
          "**اطرح سؤال عمل:** «Who are our top 10 customers by sales this quarter?»",
          "**أضف سياق العمل:** «Enrich my Wren project with the business context in `raw/`.»",
          "**انشر لوحة معلومات:** «Turn that into a dashboard I can filter and share, deployed to Vercel.»",
          "**اربط عميل MCP:** شغّل `wren serve mcp` في مجلد المشروع."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "items": [
          "**البقاء في جلسة الوكيل القديمة.** تُحمَّل المهارات عند بدء الجلسة، فافتح جلسة جديدة بعد التثبيت.",
          "**نسيان البيئة الافتراضية.** فعّلها من جديد في كل نافذة طرفية جديدة.",
          "**تشغيل خادم MCP مبكرًا.** يحتاج إلى الحزمة `mcp` وإلى ملف `target/mdl.json` مبني (`wren context build`).",
          "**ربط حساب قاعدة بيانات بصلاحيات واسعة.** يمكن للاستعلام افتراضيًا أن يسمي جدولًا لا يعرّفه النموذج؛ ويوصي دليل MCP بحساب قراءة لا يرى إلا ما ينبغي للوكيل رؤيته، ويوفّر الخيار `--strict`."
        ],
        "note": "المصادر: [التثبيت](https://github.com/Canner/WrenAI/blob/main/docs/core/get_started/installation.md) و[البدء السريع](https://github.com/Canner/WrenAI/blob/main/docs/core/get_started/quickstart.md) و[دليل MCP](https://github.com/Canner/WrenAI/blob/main/docs/core/guides/mcp.md)."
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية والقيود",
        "content": [
          "**تنص سياسة خصوصية Wren AI Cloud على أنها لا تحكم التثبيت المستضاف ذاتيًا، باستثناء المعلومات المرسلة إلى الشركة للترخيص أو القياس عن بُعد أو الدعم أو الأمان أو خدمات أخرى.** لم تتحقق PromptQuorum مما إذا كان سطر الأوامر المفتوح المصدر يرسل بيانات قياس أو استخدام."
        ],
        "items": [
          "تسمّي سياسة الخصوصية (آخر تعديل في 17 يوليو 2026) شركة Canner, Inc. في Lewes بولاية ديلاوير في الولايات المتحدة بوصفها الشركة التي تقف وراء Wren AI Cloud.",
          "بحسب README، يُخزَّن مفتاح Git Sync في `~/.wren/cloud.yml` بأذونات `0600`، وتستخدم كل عملية دفع رمزًا ينتهي بعد 600 ثانية.",
          "يذكر README حدود الصفوف والتحقق بالخطة التجريبية والأخطاء المنظّمة بوصفها ضوابط لـ SQL الذي يكتبه الوكلاء.",
          "يذكر README إعدادًا باسم `HF_ENDPOINT` لحالات بطء تنزيل نماذج Hugging Face، فيمكن لسطر الأوامر تنزيل نماذج من Hugging Face.",
          "تُنشر اللوحات المبنية بمهارة `genbi` على حسابك في Vercel أو Cloudflare Pages، فتُستضاف الصفحات المنشورة هناك."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Wren AI مقارنة بالبدائل",
        "content": [
          "تغطي هذه الأدوات جزءًا من المجال نفسه."
        ],
        "columns": [
          "الأداة",
          "اخترها إذا",
          "السعر"
        ],
        "rows": [
          {
            "الأداة": "Wren AI",
            "اخترها إذا": "تريد أن يستعلم وكلاؤك عن قواعد البيانات عبر تعريفات مقاييس مشتركة",
            "السعر": "النواة مجانية؛ Cloud مدفوع"
          },
          {
            "الأداة": "[Chat2DB](/ar/power-local-llm/chat2db-review)",
            "اخترها إذا": "تريد عميل SQL بمساعد ذكاء اصطناعي مدمج",
            "السعر": "مجاني جزئيًا"
          },
          {
            "الأداة": "[LibreDB Studio](/ar/power-local-llm/libredb-studio-review)",
            "اخترها إذا": "تريد محرر SQL في المتصفح مع وكيل يستطيع استخدام Ollama المحلي",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[dux](/ar/power-local-llm/dux-review)",
            "اخترها إذا": "تريد تطبيق DuckDB مكتبيًا مع نموذج محلي لملفاتك",
            "السعر": "مجاني"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل Wren AI مجاني؟",
            "a": "المحرك وCLI وحزم SDK والمهارات برخصة Apache-2.0 ويمكن استضافتها ذاتيًا مجانًا بحسب README. أما Wren AI Cloud وEnterprise Plus فتجاريان ويضيفان الأمان وواجهة اللوحات والتدقيق والدعم."
          },
          {
            "q": "هل يعمل Wren AI مع نموذج ذكاء اصطناعي محلي؟",
            "a": "لا يصف Wren نفسه أي نموذج مدمج، لأنه طبقة للوكلاء الذين تستخدمهم بالفعل. وإذا استخدم وكيلك نموذج ذكاء اصطناعي محليًا فتبقى الأسئلة عند ذلك النموذج."
          },
          {
            "q": "هل ما زال Wren AI تطبيق محادثة؟",
            "a": "لا. يصف README أداة Wren بأنها «a layer, not another chat UI». وتطبيق المحادثة السابق على Docker هو Wren GenBI Classic في الفرع `legacy/v1` ولا يتلقى ميزات جديدة ولا إصلاحات أمنية؛ ويشير README إلى Wren AI Commercial بوصفه النسخة المستضافة من تلك التجربة."
          },
          {
            "q": "هل ترسل النسخة المفتوحة المصدر بيانات قياس عن بُعد؟",
            "a": "لم تتحقق PromptQuorum من سطر الأوامر المفتوح المصدر. وتنص سياسة خصوصية Wren AI Cloud على أنها لا تحكم التثبيت المستضاف ذاتيًا، باستثناء المعلومات المرسلة إلى الشركة للترخيص أو القياس عن بُعد أو الدعم أو الأمان أو خدمات أخرى."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": [
          "يناسب Wren AI فرق البيانات ومطوري الوكلاء الذين يريدون أن يستعلم وكلاء الذكاء الاصطناعي لديهم عن قواعد بيانات الشركة عبر تعريفات مقاييس مشتركة وخاضعة للتحكم في الإصدارات، ويرتاحون إلى Python وسطر الأوامر.",
          "التحفظات: الحزمة المفتوحة المصدر Beta وبلا واجهة محادثة وفق README، والنموذج وطريقة تعامله مع البيانات هما لوكيلك الخاص، والميزات التجارية خلف Wren AI Cloud أو Enterprise Plus، وتطبيق Docker القديم مجمّد، ولم يُتحقق من القياس عن بُعد في سطر الأوامر المفتوح المصدر."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[README على GitHub](https://github.com/Canner/WrenAI) — الميزات والتثبيت وتقسيم النواة المفتوحة والتطبيق القديم.",
          "[wrenai على PyPI](https://pypi.org/project/wrenai/) — الإصدار والرخصة ومتطلب Python وتصنيف Beta.",
          "[الإصدار wren-v0.19.0](https://github.com/Canner/WrenAI/releases/tag/wren-v0.19.0) — الإصدار وتاريخ النشر.",
          "[سياسة خصوصية Wren AI](https://www.getwren.ai/privacy-policy) — اسم الشركة وعنوانها ونطاق التطبيق عند الاستضافة الذاتية.",
          "[التثبيت](https://github.com/Canner/WrenAI/blob/main/docs/core/get_started/installation.md) و[البدء السريع](https://github.com/Canner/WrenAI/blob/main/docs/core/get_started/quickstart.md) و[دليل MCP](https://github.com/Canner/WrenAI/blob/main/docs/core/guides/mcp.md) — قُرئت في 2027-01-01."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة Chat2DB](/ar/power-local-llm/chat2db-review) — عميل SQL بمساعد ذكاء اصطناعي.",
          "[مراجعة dux](/ar/power-local-llm/dux-review) — تطبيق DuckDB مكتبي مع نموذج محلي.",
          "[مراجعة BambooAI](/ar/power-local-llm/bambooai-review) — منصة لتحليل البيانات بالذكاء الاصطناعي.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — مزيد من أدوات الذكاء الاصطناعي المحلي."
        ]
      }
    }
  },
  "ko": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/wren-ai-review-hero-ko.webp",
    "title": "Wren AI 리뷰: 데이터 정의를 Git에 두는 AI 시맨틱 레이어",
    "seoTitle": "Wren AI 리뷰: 데이터 정의를 Git에 두는 AI 시맨틱 레이어",
    "intro": "Wren AI는 이미 쓰고 있는 AI 에이전트를 위한 오픈소스 컨텍스트 레이어입니다. 데이터를 시맨틱 모델로 설명하고, 20개가 넘는 데이터 소스에 SQL을 실행하며, MCP 서버, 명령줄, Python SDK를 제공합니다. 더 이상 독자적인 채팅 앱이 아닙니다. 오픈소스 부분의 기능, 설치, 데이터가 가는 곳, 유료 부분을 정리합니다.",
    "metaDescription": "Wren AI 리뷰: 지표 정의를 파일로 Git에서 관리하고 내 AI 에이전트가 20개 이상의 데이터 소스를 조회하게 하는 방법, 설정 순서, 자주 하는 실수, 대안을 정리했습니다.",
    "twitterDescription": "Wren AI 리뷰: 지표 정의를 파일로 Git에서 관리하고 내 AI 에이전트가 20개 이상의 데이터 소스를 조회하게 하는 방법, 설정 순서, 자주 하는 실수, 대안을 정리했습니다.",
    "audience": "AI 에이전트가 공통 지표 정의로 회사 데이터베이스를 조회하게 하고 싶으며 Python과 명령줄을 다룰 수 있는 데이터 엔지니어, 분석가, 에이전트 개발자를 위한 도구입니다.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "wren ai review",
    "targetKeywords": [
      "wren ai 리뷰",
      "wren ai",
      "AI 에이전트 시맨틱 레이어",
      "오픈소스 GenBI",
      "데이터베이스용 MCP 서버"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Wren은 지표 정의와 승인된 조인을 Git에서 검토하는 YAML·Markdown 파일로 보관하고, 이미 쓰는 AI 에이전트가 이를 통해 데이터베이스를 조회합니다.** CLI, MCP 서버, Python SDK를 갖춘 오픈소스 시맨틱 레이어이며, README에 따르면 핵심 부분은 Apache-2.0입니다. 언어 모델은 에이전트의 것이므로 질문과 결과는 그 에이전트가 보내는 곳으로 갑니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "Wren AI는 로컬 AI 모델을 실행하나요?",
        "answer": "README에는 내장 모델 설명이 없습니다. Wren은 Claude Code, Cursor, MCP 클라이언트처럼 이미 쓰는 에이전트를 위한 레이어이므로 모델은 에이전트가 쓰는 모델입니다. 내게 남는 것은 지표 정의와 승인된 조인이며, Git에서 검토하고 버전 관리할 수 있는 파일입니다.",
        "bullets": [
          "README에 따르면 엔진, CLI, SDK, 스킬은 Apache-2.0이며, Wren AI Cloud와 Enterprise Plus는 상용입니다.",
          "`pip install wrenai`로 설치하며, PyPI는 Python 3.11.5 이상을 명시하고 패키지를 Beta로 분류합니다.",
          "이전의 채팅 중심 Docker 앱은 `legacy/v1` 브랜치의 Wren GenBI Classic이 되었고 새 기능도 보안 수정도 없습니다."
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
        "label": "Wren AI 받기",
        "anchor": "get-it"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "Wren AI 설정 순서",
        "anchor": "setup"
      },
      {
        "label": "기능",
        "anchor": "what-is-wren-ai"
      },
      {
        "label": "모델, 데이터, 오픈 코어",
        "anchor": "models-and-open-core"
      },
      {
        "label": "사용 예",
        "anchor": "usage-examples"
      },
      {
        "label": "자주 하는 실수",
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
            "text": "Wren AI는 이미 쓰는 AI 에이전트에 데이터의 시맨틱 모델과, 20개가 넘는 데이터 소스를 조회하는 명령줄, MCP 서버, SDK를 제공하는 오픈소스 컨텍스트 레이어입니다."
          },
          {
            "type": "plain-terms",
            "text": "Python 패키지를 설치하고 테이블과 지표를 버전 관리되는 파일에 기술하면, 내 에이전트가 원시 스키마를 추측하는 대신 Wren에 조회 결과를 요청합니다."
          }
        ],
        "items": [
          "0.19.0 버전은 2026년 12월 18일에 공개되었고 PyPI에서 Beta로 분류됩니다.",
          "코어는 Apache-2.0이며, 행 수준 보안, 대시보드 UI, 엔터프라이즈 기능은 상용입니다.",
          "README에 따르면 오픈소스 패키지에는 채팅 화면이 없으며 내 에이전트를 통해 사용합니다.",
          "Wren Engine은 2026년 5월 7일에 이 저장소로 통합되었습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum은 Wren AI를 직접 사용해 시험하지 않았으며, 오픈소스 CLI가 텔레메트리를 보내는지도 확인하지 않았습니다."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Wren AI 받기",
        "content": [
          "**`pip install wrenai`로 명령줄을 설치하고 `npx skills add Canner/WrenAI`로 에이전트 스킬을 추가한 뒤, 에이전트에게 내 데이터베이스용 Wren 설정을 맡깁니다.** PyPI는 Python 3.11.5 이상을 명시하며 `wrenai[postgres,memory]` 같은 추가 옵션으로 커넥터와 메모리를 더할 수 있습니다. 스킬은 짧은 안내용 파일이고, 에이전트가 `wren skills get`으로 전체 가이드를 가져옵니다."
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "링크": "[getwren.ai](https://getwren.ai)"
          },
          {
            "항목": "소스 코드",
            "링크": "[GitHub의 Canner/WrenAI](https://github.com/Canner/WrenAI)"
          },
          {
            "항목": "패키지",
            "링크": "[PyPI의 wrenai](https://pypi.org/project/wrenai/)"
          },
          {
            "항목": "문서",
            "링크": "[docs.getwren.ai](https://docs.getwren.ai)"
          }
        ],
        "note": "PromptQuorum은 지원되는 운영체제를 확인하지 못했습니다. 패키지에는 Python 3 분류자만 있습니다."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "항목",
          "Wren AI"
        ],
        "rows": [
          {
            "항목": "버전",
            "Wren AI": "0.19.0"
          },
          {
            "항목": "최근 업데이트",
            "Wren AI": "2026년 12월 31일"
          },
          {
            "항목": "라이선스",
            "Wren AI": "코어 Apache-2.0(오픈 코어)"
          },
          {
            "항목": "플랫폼",
            "Wren AI": "pip로 설치, Python 3.11.5+, 운영체제 명시 없음"
          },
          {
            "항목": "사양",
            "Wren AI": "명시 없음"
          },
          {
            "항목": "모델",
            "Wren AI": "내 에이전트가 쓰는 모델"
          },
          {
            "항목": "인터페이스",
            "Wren AI": "CLI, MCP 서버, Python SDK"
          },
          {
            "항목": "가격",
            "Wren AI": "코어 무료, Cloud와 Enterprise Plus는 유료"
          },
          {
            "항목": "회사",
            "Wren AI": "Canner, Inc."
          }
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Wren AI 설정 순서",
        "content": [
          "**이 순서는 프로젝트의 [설치 안내](https://github.com/Canner/WrenAI/blob/main/docs/core/get_started/installation.md)와 [빠른 시작](https://github.com/Canner/WrenAI/blob/main/docs/core/get_started/quickstart.md)을 따릅니다.**"
        ],
        "numberedItems": [
          "Python 3.11.5 이상을 사용하고 `python3 -m venv ~/.venvs/wren`으로 가상 환경을 만든 뒤 활성화합니다.",
          "`pip install \"wrenai[memory,main]\"`을 실행하고 `postgres`처럼 데이터베이스용 추가 패키지를 더합니다. DuckDB는 기본 포함입니다. `wren version`으로 설치를 확인합니다.",
          "`npx skills add Canner/WrenAI`로 에이전트 스킬을 추가합니다. Node.js가 필요합니다.",
          "프로젝트 폴더에서 새 에이전트 세션을 열고 “Use Wren to set up my Postgres database.”라고 요청합니다.",
          "데이터베이스가 없다면 함께 제공되는 `jaffle_shop` 예제로 Wren을 쓰도록 에이전트에 요청합니다."
        ]
      },
      "whatIs": {
        "id": "what-is-wren-ai",
        "title": "Wren AI의 기능",
        "content": [
          "**Wren AI는 데이터베이스 스키마와 업무 정의를, AI 에이전트가 SQL을 추측하는 대신 조회하는 시맨틱 모델로 바꿉니다.** 모델은 Modeling Definition Language(MDL)로 작성하며, 테이블, 관계, 지표와 열거형 값, 승인된 조인 같은 컨텍스트를 Git에 보관할 수 있는 YAML과 Markdown 파일로 담습니다.",
          "README에 따르면 엔진은 Apache DataFusion 기반이며 BigQuery, Snowflake, PostgreSQL, ClickHouse, Redshift, Databricks, DuckDB 등 20개가 넘는 소스에 연결됩니다. 모델에 맞춰 쿼리를 계획하고, 드라이 플랜으로 검증하며, 행 수 제한을 적용하고, 구조화된 오류를 돌려줍니다. 프로젝트는 이를 통제된 SQL이라고 부릅니다.",
          "에이전트는 `wren` 명령줄, MCP 서버, 또는 `wren-langchain`과 `wren-pydantic` SDK를 통해 Wren과 대화합니다. 로컬 LanceDB 인덱스가 컨텍스트와 이전 쿼리를 기억합니다. 대시보드의 경우 `genbi` 스킬로 에이전트가 브라우저 쪽 앱을 만들어 내 Vercel 또는 Cloudflare Pages 계정에 배포합니다.",
          "2026년 5월 7일에 Wren Engine이 이 저장소로 통합되었고, 이전의 채팅 중심 BI 앱은 `legacy/v1` 브랜치의 Wren GenBI Classic이 되었으며 README에 따르면 새 기능도 보안 수정도 없습니다. 팀은 Git Sync로 프로젝트를 Wren AI Cloud 또는 자체 호스팅 Enterprise Plus에 연결할 수 있습니다."
        ]
      },
      "details": {
        "id": "models-and-open-core",
        "title": "모델, 데이터, 오픈 코어의 구분",
        "content": [
          "**README에는 내장 언어 모델에 대한 설명이 없고 모델은 내 에이전트가 쓰는 모델입니다. 그래서 질문, 스키마 컨텍스트, 쿼리 결과는 그 모델의 제공업체나 기기로 갑니다.** 로컬 AI 모델을 쓰는 에이전트라면 이 부분을 내 하드웨어에 둘 수 있고, 클라우드에서 호스팅되는 에이전트라면 그 에이전트의 데이터 처리 방식을 따릅니다.",
          "README는 제품을 공개 부분과 상용 부분으로 나눕니다. 상용 기능은 Wren AI Cloud 또는 자체 호스팅 Enterprise Plus로 제공되며, PromptQuorum은 가격을 확인하지 않았습니다."
        ],
        "columns": [
          "구성 요소",
          "라이선스와 제공 형태"
        ],
        "rows": [
          {
            "구성 요소": "엔진, CLI, SDK, 스킬",
            "라이선스와 제공 형태": "Apache-2.0, 자체 호스팅(README)"
          },
          {
            "구성 요소": "MCP 서버, 20개 이상 커넥터",
            "라이선스와 제공 형태": "Apache-2.0(README)"
          },
          {
            "구성 요소": "행·열 수준 보안",
            "라이선스와 제공 형태": "상용(Cloud, Enterprise Plus)"
          },
          {
            "구성 요소": "GenBI UI, 대시보드, API",
            "라이선스와 제공 형태": "상용(Cloud, Enterprise Plus)"
          },
          {
            "구성 요소": "감사, SLA, VPC, 폐쇄망",
            "라이선스와 제공 형태": "상용(Cloud, Enterprise Plus)"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "사용 예",
        "items": [
          "**업무 질문하기:** “Who are our top 10 customers by sales this quarter?”",
          "**업무 맥락 추가하기:** “Enrich my Wren project with the business context in `raw/`.”",
          "**대시보드 게시하기:** “Turn that into a dashboard I can filter and share, deployed to Vercel.”",
          "**MCP 클라이언트 연결하기:** 프로젝트 폴더에서 `wren serve mcp`를 실행합니다."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "자주 하는 실수",
        "items": [
          "**이전 에이전트 세션을 계속 쓰기.** 스킬은 세션 시작 때 불러오므로 설치 후 새 세션을 엽니다.",
          "**가상 환경 잊기.** 새 터미널마다 다시 활성화합니다.",
          "**MCP 서버를 너무 일찍 시작하기.** `mcp` 추가 패키지와 빌드된 `target/mdl.json`(`wren context build`)이 필요합니다.",
          "**권한이 넓은 데이터베이스 계정 연결하기.** 기본 설정에서는 모델에 정의되지 않은 테이블도 쿼리에 쓸 수 있습니다. MCP 안내는 에이전트가 봐야 할 것만 읽는 계정을 권하며 `--strict` 옵션도 있습니다."
        ],
        "note": "출처: [설치 안내](https://github.com/Canner/WrenAI/blob/main/docs/core/get_started/installation.md), [빠른 시작](https://github.com/Canner/WrenAI/blob/main/docs/core/get_started/quickstart.md), [MCP 안내](https://github.com/Canner/WrenAI/blob/main/docs/core/guides/mcp.md)."
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보와 한계",
        "content": [
          "**Wren AI Cloud의 개인정보 처리방침은 자체 호스팅 환경에는 적용되지 않는다고 밝히며, 라이선스, 텔레메트리, 지원, 보안 등 서비스를 위해 회사로 전송되는 정보는 예외로 합니다.** PromptQuorum은 오픈소스 명령줄이 텔레메트리나 사용 데이터를 보내는지 확인하지 않았습니다."
        ],
        "items": [
          "개인정보 처리방침(최종 수정 2026년 7월 17일)은 Wren AI Cloud를 운영하는 회사로 Canner, Inc.(미국 델라웨어주 Lewes)를 명시합니다.",
          "README에 따르면 Git Sync 키는 파일 모드 `0600`으로 `~/.wren/cloud.yml`에 저장되고, 푸시마다 600초 후 만료되는 토큰을 사용합니다.",
          "README는 행 수 제한, 드라이 플랜 검증, 구조화된 오류를 에이전트가 작성한 SQL의 안전장치로 소개합니다.",
          "README에는 Hugging Face 모델 다운로드가 느릴 때 쓰는 `HF_ENDPOINT` 설정이 언급되어 있어, 명령줄이 Hugging Face에서 모델을 내려받을 수 있습니다.",
          "`genbi` 스킬로 만든 대시보드는 내 Vercel 또는 Cloudflare Pages 계정에 배포되므로 공개된 페이지는 그곳에서 호스팅됩니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Wren AI와 대안 비교",
        "content": [
          "다음 도구들은 같은 영역의 일부를 다룹니다."
        ],
        "columns": [
          "도구",
          "이럴 때 선택",
          "가격"
        ],
        "rows": [
          {
            "도구": "Wren AI",
            "이럴 때 선택": "내 에이전트가 공통 지표 정의로 데이터베이스를 조회하게 하고 싶을 때",
            "가격": "코어 무료, Cloud 유료"
          },
          {
            "도구": "[Chat2DB](/ko/power-local-llm/chat2db-review)",
            "이럴 때 선택": "AI 어시스턴트가 내장된 SQL 클라이언트를 원할 때",
            "가격": "프리미엄"
          },
          {
            "도구": "[LibreDB Studio](/ko/power-local-llm/libredb-studio-review)",
            "이럴 때 선택": "로컬 Ollama를 쓸 수 있는 에이전트가 있는 브라우저 SQL 편집기를 원할 때",
            "가격": "무료"
          },
          {
            "도구": "[dux](/ko/power-local-llm/dux-review)",
            "이럴 때 선택": "파일에 쓸 로컬 모델을 갖춘 DuckDB 데스크톱 앱을 원할 때",
            "가격": "무료"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Wren AI는 무료인가요?",
            "a": "README에 따르면 엔진, CLI, SDK, 스킬은 Apache-2.0이며 무료로 자체 호스팅할 수 있습니다. Wren AI Cloud와 Enterprise Plus는 상용이며 보안, 대시보드 UI, 감사, 지원이 추가됩니다."
          },
          {
            "q": "Wren AI를 로컬 AI 모델과 쓸 수 있나요?",
            "a": "Wren 자체는 내장 모델을 설명하지 않으며, 이미 쓰는 에이전트를 위한 레이어입니다. 에이전트가 로컬 AI 모델을 쓰면 질문은 그 모델에 머뭅니다."
          },
          {
            "q": "Wren AI는 아직 채팅 앱인가요?",
            "a": "아니요. README는 Wren을 “a layer, not another chat UI”라고 부릅니다. 이전의 채팅 중심 Docker 앱은 `legacy/v1` 브랜치의 Wren GenBI Classic이며 새 기능도 보안 수정도 없습니다. README는 그 경험의 호스팅 버전으로 Wren AI Commercial을 안내합니다."
          },
          {
            "q": "오픈소스 버전은 텔레메트리를 보내나요?",
            "a": "PromptQuorum은 오픈소스 명령줄을 확인하지 않았습니다. Wren AI Cloud의 개인정보 처리방침은 라이선스, 텔레메트리, 지원, 보안 등 서비스를 위해 회사로 전송되는 정보를 제외하고 자체 호스팅 환경에는 적용되지 않는다고 밝힙니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": [
          "Wren AI는 내 AI 에이전트가 공통의 버전 관리되는 지표 정의로 회사 데이터베이스를 조회하게 하고 싶으며 Python과 명령줄에 익숙한 데이터 팀과 에이전트 개발자에게 맞습니다.",
          "유의할 점은 오픈소스 패키지가 Beta이고 README에 따르면 채팅 화면이 없다는 것, 모델과 데이터 처리가 내 에이전트의 방식을 따른다는 것, 상용 기능이 Wren AI Cloud나 Enterprise Plus 뒤에 있다는 것, 예전 Docker 앱이 동결되었다는 것, 오픈소스 명령줄의 텔레메트리가 확인되지 않았다는 것입니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[GitHub README](https://github.com/Canner/WrenAI) — 기능, 설치, 오픈 코어 구분, 이전 앱.",
          "[PyPI의 wrenai](https://pypi.org/project/wrenai/) — 버전, 라이선스, Python 요구 사항, Beta 분류.",
          "[릴리스 wren-v0.19.0](https://github.com/Canner/WrenAI/releases/tag/wren-v0.19.0) — 버전과 공개 날짜.",
          "[Wren AI 개인정보 처리방침](https://www.getwren.ai/privacy-policy) — 회사 이름, 주소, 자체 호스팅 적용 범위.",
          "[설치 안내](https://github.com/Canner/WrenAI/blob/main/docs/core/get_started/installation.md), [빠른 시작](https://github.com/Canner/WrenAI/blob/main/docs/core/get_started/quickstart.md), [MCP 안내](https://github.com/Canner/WrenAI/blob/main/docs/core/guides/mcp.md) — 2027-01-01 확인."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Chat2DB 리뷰](/ko/power-local-llm/chat2db-review) — AI 어시스턴트가 있는 SQL 클라이언트.",
          "[dux 리뷰](/ko/power-local-llm/dux-review) — 로컬 모델을 갖춘 DuckDB 데스크톱 앱.",
          "[BambooAI 리뷰](/ko/power-local-llm/bambooai-review) — AI 데이터 분석 워크벤치.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  }
}
