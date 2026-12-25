// EverOS Review
// Slug: everos-review
// Sources read 2026-12-25 (no hands-on testing): see docs/name-search-facts/everos.md
// No pictures (owner rule 2026-12-25). No amounts of money are stated, so no currency localisation applies.

import { authorRef } from '@/lib/author'
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "originalSource": "https://github.com/EverMind-AI/EverOS",
    "nugget": {
      "angle": "One LLM Key Gets Keyword Search Only",
      "fact": "The quickstart setup with only an LLM key uses keyword search; embedding and rerank providers are separate optional settings.",
      "sourceUrl": "https://github.com/EverMind-AI/EverOS/blob/main/QUICKSTART.md",
      "readDate": "2026-12-25"
    },
    "title": "EverOS Review: One LLM Key Gets Keyword Search Only",
    "seoTitle": "EverOS Review: One LLM Key Gets Keyword Search Only",
    "intro": "EverOS is an Apache-2.0 memory server for AI agents that keeps memories as Markdown files. This review is based on the [README](https://github.com/EverMind-AI/EverOS), quickstart, release notes and EverMind's policies, checked on 25 December 2026; PromptQuorum has not installed or tested it.",
    "metaDescription": "EverOS stores agent memory as Markdown on your machine. With only an LLM key configured it searches by keyword; semantic search needs more providers.",
    "twitterDescription": "EverOS review: local-first memory for AI agents. With just an LLM key you get keyword search; vector search needs more setup.",
    "audience": "Developers who want their coding agents to remember across sessions, can run a Python service and will decide which model providers see the conversations.",
    "readTime": "7 min read",
    "educationalLevel": "Advanced",
    "affiliateDisclosure": false,
    "primaryTerm": "everos agent memory",
    "targetKeywords": [
      "everos agent memory",
      "everos review",
      "evermind everos",
      "everos ollama",
      "local agent memory server"
    ],
    "current_models_mentioned": [
      "Qwen",
      "Gemini",
      "GPT-4.1 mini"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**EverOS is a local service from EverMind that turns agent conversations into Markdown memory with a searchable local index.** **A single LLM key is enough to start, but that setup searches by keyword only.**",
    "quickAnswerTop": {
      "en": {
        "question": "Can EverOS run with local models?",
        "answer": "The README says it works with any OpenAI-compatible provider or Ollama. The default configuration points at hosted services through OpenRouter and DeepInfra.",
        "bullets": [
          "Version 1.8.0, released 25 November 2026; latest code change 24 December 2026.",
          "Apache 2.0 licence.",
          "Needs Python 3.12 or newer.",
          "A hosted EverOS Cloud exists separately."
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
        "label": "Before You Install EverOS",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is EverOS?",
        "anchor": "what-is-everos"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "Features Stated by the Sources",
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
        "label": "Limits and Open Questions",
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
            "text": "EverOS is a memory layer that lets AI agents recall earlier sessions from files stored on your own computer."
          },
          {
            "type": "plain-terms",
            "text": "Your agent sends conversations to a small local server, a model extracts what matters, and later searches bring it back."
          }
        ],
        "items": [
          "Maintenance: the latest code change is dated 24 December 2026, so no stale-project warning applies.",
          "Storage: Markdown files with a SQLite and LanceDB index, no external database.",
          "Connections: REST API, command line, Python SDK, MCP server and plugins for several coding agents.",
          "Headline benchmark scores are reported by the maker, not by us."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Conversation text is processed by whichever model endpoints you configure."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install EverOS",
        "content": "**Decide which providers you will configure and keep the server off open networks.**",
        "items": [
          "What the headline does not stress: the [quickstart](https://github.com/EverMind-AI/EverOS/blob/main/QUICKSTART.md) configures only an LLM, and that setup uses keyword search; vector and hybrid search need embedding (and reranking) providers.",
          "Extra cost or risk: the default endpoints are hosted, so memories are extracted outside your machine and the providers may bill you.",
          "Known limit: the server has no built-in authentication and listens on 127.0.0.1; the [security policy](https://github.com/EverMind-AI/EverOS/blob/main/SECURITY.md) asks you to put your own gateway in front before exposing it.",
          "Alternatives: [Mem0](/power-local-llm/mem0-review) or [Basic Memory](/power-local-llm/basic-memory-review) if you prefer a library or plain Markdown over MCP.",
          "What this page adds: search modes, default providers and the raw input log in one place."
        ],
        "note": "Read on 25 December 2026; PromptQuorum has not tested EverOS."
      },
      "overview": {
        "id": "what-is-everos",
        "title": "What Is EverOS?",
        "content": [
          "**EverOS describes itself as local-first long-term memory for agents, shared across tools such as Claude Code, Codex, OpenClaw and Hermes.** Memories live as readable Markdown under `~/.everos/`.",
          "The server extracts episodes, user profiles and reusable skills from conversations. The vendor, EverMind, also sells a cloud version."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**Self-hosting is free of licence fees; the cloud has free and paid plans.**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "Self-hosted (Python)",
            "How to get it": "`pip install everos && everos init`, `everos server start`"
          },
          {
            "Option": "MCP server for clients",
            "How to get it": "`uvx everos-mcp`"
          },
          {
            "Option": "EverOS Cloud",
            "How to get it": "[evermind.ai](https://evermind.ai/everos-pricing)"
          },
          {
            "Option": "Website",
            "How to get it": "[evermind.ai/everos](https://evermind.ai/everos)"
          },
          {
            "Option": "Source code",
            "How to get it": "[GitHub](https://github.com/EverMind-AI/EverOS)"
          },
          {
            "Option": "Privacy policy",
            "How to get it": "[evermind.ai](https://evermind.ai/privacy-policy)"
          }
        ],
        "note": "Windows is supported natively or through WSL2 according to the documentation."
      },
      "features": {
        "id": "key-features",
        "title": "Features Stated by the Sources",
        "content": [
          "**Stated by the project; none was tested here.**"
        ],
        "items": [
          "**Search.** Keyword, vector and hybrid search, depending on the configured providers.",
          "**Agent plugins.** One-command setup for several coding agents, plus `everos-mcp` for MCP clients.",
          "**Version 1.8.0.** Browser pages from other sites are refused, and search throughput improved according to the release notes.",
          "**Benchmarks.** The maker reports 94.61% on LoCoMo and 94.00% on LongMemEval under its own setup."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**Files stay on your disk, but text is sent to the model endpoints you configure.** With the default configuration those are hosted providers; local endpoints keep it on your hardware.",
          "Since 1.8.0 every accepted memory-add request is also written to a raw input log, on by default and kept for 30 days; `/memory/delete` with a session id removes the log lines of that session. Execution tracing is optional and off by default. EverMind, Inc. publishes a [privacy policy](https://evermind.ai/privacy-policy) for its services and says it generally provides them from Singapore."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum has not inspected network traffic."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Who Should Use It",
        "items": [
          "**Developers** running several coding agents who want one shared memory.",
          "**Python users** who prefer readable Markdown over a hosted memory service.",
          "**Teams** that can operate their own gateway and model endpoints."
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "Limits and Open Questions",
        "items": [
          "**Setup.** Full search quality needs extra providers.",
          "**Access control.** There is none built in.",
          "**Open reports.** Users have filed issues about [a dropped question in one SDK wrapper](https://github.com/EverMind-AI/EverOS/issues/905) and [weekday schedules](https://github.com/EverMind-AI/EverOS/issues/887).",
          "**Versions.** Features merged after 1.8.0 are only in the main branch."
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
            "App": "[Mem0](/power-local-llm/mem0-review)",
            "Platforms": "macOS / Windows / Linux / self-hosted",
            "License": "Apache-2.0",
            "Key difference": "A memory library or self-hosted server; uses a hosted model unless configured otherwise and has telemetry on by default"
          },
          {
            "App": "[agentmemory](/power-local-llm/agentmemory-review)",
            "Platforms": "macOS / Windows / Linux / self-hosted",
            "License": "Apache-2.0",
            "Key difference": "Local-first memory server for coding agents that records prompts and tool output through hooks"
          },
          {
            "App": "[Basic Memory](/power-local-llm/basic-memory-review)",
            "Platforms": "macOS / Windows / Linux / Web",
            "License": "AGPL-3.0",
            "Key difference": "Markdown knowledge memory over MCP with optional paid cloud sync"
          }
        ],
        "note": "Check each project's page for current licence and behaviour; none was compared by test."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is EverOS free?",
            "a": "The repository is Apache 2.0. Model providers and EverOS Cloud paid plans can cost money."
          },
          {
            "q": "Does it work offline?",
            "a": "Only if every model endpoint you configure runs locally; the defaults are hosted."
          },
          {
            "q": "Where are memories stored?",
            "a": "As Markdown files under `~/.everos/`, indexed with SQLite and LanceDB."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "EverOS fits developers who want file-based memory shared across agents and are prepared to configure more than the minimum. Add embedding and rerank providers if semantic search matters, choose local endpoints if privacy matters, and keep the server on localhost."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[EverOS README](https://github.com/EverMind-AI/EverOS#readme) — features, install, providers and benchmarks",
          "[QUICKSTART](https://github.com/EverMind-AI/EverOS/blob/main/QUICKSTART.md) — what a one-key setup does",
          "[Release v1.8.0](https://github.com/EverMind-AI/EverOS/releases/tag/v1.8.0) — changes and input log",
          "[Security policy](https://github.com/EverMind-AI/EverOS/blob/main/SECURITY.md) — network exposure",
          "[EverMind privacy policy](https://evermind.ai/privacy-policy) — how EverMind handles data",
          "[EverMind terms of service](https://evermind.ai/terms-of-service) — governing law"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Mem0](/power-local-llm/mem0-review) — A memory library or self-hosted server; uses a hosted model unless configured otherwise and has telemetry on by default.",
          "[agentmemory](/power-local-llm/agentmemory-review) — Local-first memory server for coding agents that records prompts and tool output through hooks.",
          "[Basic Memory](/power-local-llm/basic-memory-review) — Markdown knowledge memory over MCP with optional paid cloud sync.",
          "[Local LLM Software Directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "EverOS Review: One LLM Key Gets Keyword Search Only",
      "description": "EverOS stores agent memory as Markdown on your machine. With only an LLM key configured it searches by keyword; semantic search needs more providers.",
      "url": "https://www.promptquorum.com/power-local-llm/everos-review",
      "inLanguage": "en",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Advanced",
      "proficiencyLevel": "Advanced",
      "about": [
        {
          "@type": "Thing",
          "name": "EverOS"
        },
        {
          "@type": "Thing",
          "name": "Agent memory"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/everos-review"
      },
      "author": authorRef()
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
          "name": "EverOS Review",
          "item": "https://www.promptquorum.com/power-local-llm/everos-review"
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
    "title": "EverOS Review: Ein LLM-Schlüssel, nur Stichwortsuche",
    "seoTitle": "EverOS Review: Ein LLM-Schlüssel, nur Stichwortsuche",
    "intro": "EverOS ist ein Gedächtnisserver für KI-Agenten unter Apache 2.0, der Erinnerungen als Markdown-Dateien ablegt. Diese Review stützt sich auf die [README](https://github.com/EverMind-AI/EverOS), den Schnellstart, die Versionshinweise und die Richtlinien von EverMind, geprüft am 25. Dezember 2026. PromptQuorum hat die Software weder installiert noch getestet.",
    "metaDescription": "EverOS speichert Agenten-Gedächtnis als Markdown auf Ihrem Rechner. Nur mit LLM-Schlüssel sucht es nach Stichwörtern, semantische Suche braucht mehr.",
    "twitterDescription": "EverOS Review: lokales Gedächtnis für KI-Agenten. Mit nur einem LLM-Schlüssel gibt es Stichwortsuche, Vektorsuche braucht mehr Einrichtung.",
    "audience": "Für Entwickler, deren Coding-Agenten sich über Sitzungen hinweg erinnern sollen, die einen Python-Dienst betreiben und festlegen, welche Modellanbieter die Gespräche sehen.",
    "readTime": "7 Min. Lesezeit",
    "educationalLevel": "Advanced",
    "affiliateDisclosure": false,
    "primaryTerm": "everos agenten gedächtnis",
    "targetKeywords": [
      "everos agenten gedächtnis",
      "everos review",
      "evermind everos",
      "everos ollama",
      "lokaler gedächtnisserver für agenten"
    ],
    "current_models_mentioned": [
      "Qwen",
      "Gemini",
      "GPT-4.1 mini"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**EverOS ist ein lokaler Dienst von EverMind, der Agentengespräche in Markdown-Erinnerungen mit durchsuchbarem lokalem Index verwandelt.** **Ein einzelner LLM-Schlüssel reicht zum Start, diese Einrichtung sucht jedoch nur nach Stichwörtern.**",
    "quickAnswerTop": {
      "de": {
        "question": "Läuft EverOS mit lokalen Modellen?",
        "answer": "Laut README funktioniert es mit jedem OpenAI-kompatiblen Anbieter oder Ollama. Die Standardkonfiguration zeigt auf gehostete Dienste über OpenRouter und DeepInfra.",
        "bullets": [
          "Version 1.8.0 vom 25. November 2026; letzte Codeänderung am 24. Dezember 2026.",
          "Apache-2.0-Lizenz.",
          "Benötigt Python 3.12 oder neuer.",
          "Daneben gibt es die gehostete EverOS Cloud."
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
        "label": "Vor der Installation von EverOS",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist EverOS?",
        "anchor": "what-is-everos"
      },
      {
        "label": "Bezug und Installation",
        "anchor": "get-it"
      },
      {
        "label": "Funktionen laut den Quellen",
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
        "label": "Grenzen und offene Fragen",
        "anchor": "limits"
      },
      {
        "label": "Konkurrenz und Alternativen",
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
            "text": "EverOS ist eine Gedächtnisschicht, mit der KI-Agenten frühere Sitzungen aus Dateien auf Ihrem Rechner abrufen."
          },
          {
            "type": "plain-terms",
            "text": "Ihr Agent schickt Gespräche an einen kleinen lokalen Server, ein Modell zieht das Wichtige heraus, und spätere Suchen holen es zurück."
          }
        ],
        "items": [
          "Pflege: Die letzte Codeänderung stammt vom 24. Dezember 2026; eine Inaktivitätswarnung ist nicht nötig.",
          "Speicherung: Markdown-Dateien mit SQLite- und LanceDB-Index, keine externe Datenbank.",
          "Anbindung: REST-API, Kommandozeile, Python-SDK, MCP-Server und Plugins für mehrere Coding-Agenten.",
          "Die hervorgehobenen Benchmark-Werte stammen vom Hersteller, nicht von uns."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Gesprächstext wird von den Modell-Endpunkten verarbeitet, die Sie einstellen."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation von EverOS",
        "content": "**Legen Sie die Anbieter fest und halten Sie den Server aus offenen Netzen heraus.**",
        "items": [
          "Was die Überschrift nicht betont: Der [Schnellstart](https://github.com/EverMind-AI/EverOS/blob/main/QUICKSTART.md) richtet nur ein LLM ein, und damit wird nach Stichwörtern gesucht; Vektor- und Hybridsuche brauchen Embedding- (und Rerank-)Anbieter.",
          "Zusatzkosten oder Risiko: Die voreingestellten Endpunkte sind gehostet, Erinnerungen werden also außerhalb Ihres Rechners extrahiert und die Anbieter können abrechnen.",
          "Bekannte Grenze: Der Server hat keine eingebaute Authentifizierung und hört auf 127.0.0.1; die [Sicherheitsrichtlinie](https://github.com/EverMind-AI/EverOS/blob/main/SECURITY.md) verlangt vor einer Freigabe ein eigenes Gateway.",
          "Alternativen: [Mem0](/de/power-local-llm/mem0-review) oder [Basic Memory](/de/power-local-llm/basic-memory-review), wenn Sie eine Bibliothek oder reines Markdown über MCP bevorzugen.",
          "Was diese Seite ergänzt: Suchmodi, voreingestellte Anbieter und das Eingabeprotokoll an einem Ort."
        ],
        "note": "Gelesen am 25. Dezember 2026; PromptQuorum hat EverOS nicht getestet."
      },
      "overview": {
        "id": "what-is-everos",
        "title": "Was ist EverOS?",
        "content": [
          "**EverOS beschreibt sich als lokales Langzeitgedächtnis für Agenten, gemeinsam genutzt von Werkzeugen wie Claude Code, Codex, OpenClaw und Hermes.** Die Erinnerungen liegen als lesbares Markdown unter `~/.everos/`.",
          "Der Server leitet aus Gesprächen Episoden, Nutzerprofile und wiederverwendbare Skills ab. Der Anbieter EverMind verkauft außerdem eine Cloud-Version."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezug und Installation",
        "content": [
          "**Selbsthosting kostet keine Lizenzgebühr; die Cloud hat kostenlose und kostenpflichtige Tarife.**"
        ],
        "columns": [
          "Option",
          "So bekommen Sie es"
        ],
        "rows": [
          {
            "Option": "Selbst gehostet (Python)",
            "So bekommen Sie es": "`pip install everos && everos init`, `everos server start`"
          },
          {
            "Option": "MCP-Server für Clients",
            "So bekommen Sie es": "`uvx everos-mcp`"
          },
          {
            "Option": "EverOS Cloud",
            "So bekommen Sie es": "[evermind.ai](https://evermind.ai/everos-pricing)"
          },
          {
            "Option": "Website",
            "So bekommen Sie es": "[evermind.ai/everos](https://evermind.ai/everos)"
          },
          {
            "Option": "Quellcode",
            "So bekommen Sie es": "[GitHub](https://github.com/EverMind-AI/EverOS)"
          },
          {
            "Option": "Datenschutzerklärung",
            "So bekommen Sie es": "[evermind.ai](https://evermind.ai/privacy-policy)"
          }
        ],
        "note": "Laut Dokumentation läuft es unter Windows nativ oder über WSL2."
      },
      "features": {
        "id": "key-features",
        "title": "Funktionen laut den Quellen",
        "content": [
          "**Angaben des Projekts; nichts davon wurde hier getestet.**"
        ],
        "items": [
          "**Suche.** Stichwort-, Vektor- und Hybridsuche je nach eingerichteten Anbietern.",
          "**Agenten-Plugins.** Einrichtung mit einem Befehl für mehrere Coding-Agenten, dazu `everos-mcp` für MCP-Clients.",
          "**Version 1.8.0.** Browserseiten fremder Herkunft werden abgewiesen, und laut Versionshinweisen wurde die Suche schneller.",
          "**Benchmarks.** Der Hersteller nennt 94,61 % bei LoCoMo und 94,00 % bei LongMemEval unter eigenem Aufbau."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Die Dateien bleiben auf Ihrer Festplatte, der Text geht aber an die eingestellten Modell-Endpunkte.** In der Standardkonfiguration sind das gehostete Anbieter; lokale Endpunkte halten ihn auf Ihrer Hardware.",
          "Seit 1.8.0 wird jede angenommene Anfrage zum Hinzufügen von Erinnerungen zusätzlich in einem Rohprotokoll gespeichert, standardmäßig aktiv und 30 Tage lang; `/memory/delete` mit Sitzungs-ID entfernt die Protokollzeilen dieser Sitzung. Ablaufverfolgung ist optional und standardmäßig aus. EverMind, Inc. veröffentlicht für seine Dienste eine [Datenschutzerklärung](https://evermind.ai/privacy-policy) und erklärt, sie in der Regel von Singapur aus zu erbringen."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum hat den Netzwerkverkehr nicht untersucht."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Für wen geeignet",
        "items": [
          "**Entwickler** mit mehreren Coding-Agenten, die ein gemeinsames Gedächtnis wollen.",
          "**Python-Nutzer**, die lesbares Markdown einem gehosteten Dienst vorziehen.",
          "**Teams**, die eigenes Gateway und eigene Modell-Endpunkte betreiben können."
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "Grenzen und offene Fragen",
        "items": [
          "**Einrichtung.** Die volle Suche braucht zusätzliche Anbieter.",
          "**Zugriffskontrolle.** Es ist keine eingebaut.",
          "**Offene Meldungen.** Nutzer haben [eine verlorene Frage in einem SDK-Wrapper](https://github.com/EverMind-AI/EverOS/issues/905) und [Wochentags-Zeitpläne](https://github.com/EverMind-AI/EverOS/issues/887) gemeldet.",
          "**Versionen.** Nach 1.8.0 ergänzte Funktionen gibt es nur im Hauptzweig."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Konkurrenz und Alternativen",
        "columns": [
          "App",
          "Plattformen",
          "Lizenz",
          "Wichtigster Unterschied"
        ],
        "rows": [
          {
            "App": "[Mem0](/de/power-local-llm/mem0-review)",
            "Plattformen": "macOS / Windows / Linux / selbst gehostet",
            "Lizenz": "Apache-2.0",
            "Wichtigster Unterschied": "Eine Gedächtnisbibliothek oder selbst gehosteter Server; ohne Konfiguration mit gehostetem Modell; Telemetrie ist standardmäßig aktiv"
          },
          {
            "App": "[agentmemory](/de/power-local-llm/agentmemory-review)",
            "Plattformen": "macOS / Windows / Linux / selbst gehostet",
            "Lizenz": "Apache-2.0",
            "Wichtigster Unterschied": "Lokaler Gedächtnisserver für Coding-Agenten, der Eingaben und Werkzeugausgaben über Hooks aufzeichnet"
          },
          {
            "App": "[Basic Memory](/de/power-local-llm/basic-memory-review)",
            "Plattformen": "macOS / Windows / Linux / Web",
            "Lizenz": "AGPL-3.0",
            "Wichtigster Unterschied": "Markdown-Wissensgedächtnis über MCP mit optionalem kostenpflichtigem Cloud-Abgleich"
          }
        ],
        "note": "Aktuelle Lizenz und Verhalten stehen auf den Seiten der Projekte; verglichen wurde nicht per Test."
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist EverOS kostenlos?",
            "a": "Das Repository steht unter Apache 2.0. Modellanbieter und kostenpflichtige Tarife der EverOS Cloud können Geld kosten."
          },
          {
            "q": "Funktioniert es offline?",
            "a": "Nur wenn alle eingestellten Modell-Endpunkte lokal laufen; voreingestellt sind gehostete."
          },
          {
            "q": "Wo liegen die Erinnerungen?",
            "a": "Als Markdown-Dateien unter `~/.everos/`, indexiert mit SQLite und LanceDB."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "EverOS passt zu Entwicklern, die ein dateibasiertes, agentenübergreifendes Gedächtnis wollen und mehr als das Minimum einrichten. Ergänzen Sie Embedding- und Rerank-Anbieter für semantische Suche, wählen Sie lokale Endpunkte für Datenschutz und lassen Sie den Server auf localhost."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[EverOS README](https://github.com/EverMind-AI/EverOS#readme) — Funktionen, Installation, Anbieter und Benchmarks",
          "[QUICKSTART](https://github.com/EverMind-AI/EverOS/blob/main/QUICKSTART.md) — was die Ein-Schlüssel-Einrichtung tut",
          "[Release v1.8.0](https://github.com/EverMind-AI/EverOS/releases/tag/v1.8.0) — Änderungen und Eingabeprotokoll",
          "[Security policy](https://github.com/EverMind-AI/EverOS/blob/main/SECURITY.md) — Netzwerkfreigabe",
          "[EverMind privacy policy](https://evermind.ai/privacy-policy) — wie EverMind Daten verarbeitet",
          "[EverMind terms of service](https://evermind.ai/terms-of-service) — anwendbares Recht"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Mem0](/de/power-local-llm/mem0-review) — Eine Gedächtnisbibliothek oder selbst gehosteter Server; ohne Konfiguration mit gehostetem Modell; Telemetrie ist standardmäßig aktiv.",
          "[agentmemory](/de/power-local-llm/agentmemory-review) — Lokaler Gedächtnisserver für Coding-Agenten, der Eingaben und Werkzeugausgaben über Hooks aufzeichnet.",
          "[Basic Memory](/de/power-local-llm/basic-memory-review) — Markdown-Wissensgedächtnis über MCP mit optionalem kostenpflichtigem Cloud-Abgleich.",
          "[Verzeichnis lokaler LLM-Software](/de/directory) — der komplette Katalog lokaler KI-Werkzeuge."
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
    "title": "EverOS : une seule clé LLM, recherche par mots-clés",
    "seoTitle": "EverOS : une seule clé LLM, recherche par mots-clés",
    "intro": "EverOS est un serveur de mémoire pour agents IA sous licence Apache 2.0, qui conserve les souvenirs en fichiers Markdown. Cet avis s'appuie sur le [README](https://github.com/EverMind-AI/EverOS), le démarrage rapide, les notes de version et les politiques d'EverMind, consultés le 25 décembre 2026. PromptQuorum ne l'a ni installé ni testé.",
    "metaDescription": "EverOS garde la mémoire des agents en Markdown sur votre machine. Avec la seule clé LLM, la recherche est par mots-clés ; le sens exige d'autres services.",
    "twitterDescription": "Avis sur EverOS : mémoire locale pour agents IA. Avec la seule clé LLM, recherche par mots-clés ; la recherche vectorielle demande plus de réglages.",
    "audience": "Pour les développeurs qui veulent que leurs agents de code se souviennent d'une session à l'autre et choisiront quels fournisseurs voient les conversations.",
    "readTime": "7 min de lecture",
    "educationalLevel": "Advanced",
    "affiliateDisclosure": false,
    "primaryTerm": "everos mémoire pour agents",
    "targetKeywords": [
      "everos mémoire pour agents",
      "everos avis",
      "evermind everos",
      "everos ollama",
      "serveur de mémoire locale pour agents"
    ],
    "current_models_mentioned": [
      "Qwen",
      "Gemini",
      "GPT-4.1 mini"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**EverOS est un service local d'EverMind qui transforme les conversations des agents en mémoire Markdown avec un index local consultable.** **Une seule clé LLM suffit pour démarrer, mais cette configuration ne cherche que par mots-clés.**",
    "quickAnswerTop": {
      "fr": {
        "question": "EverOS fonctionne-t-il avec des modèles locaux ?",
        "answer": "Le README indique qu'il fonctionne avec tout fournisseur compatible OpenAI ou avec Ollama. La configuration par défaut pointe vers des services hébergés via OpenRouter et DeepInfra.",
        "bullets": [
          "Version 1.8.0 du 25 novembre 2026 ; dernière modification du code le 24 décembre 2026.",
          "Licence Apache 2.0.",
          "Demande Python 3.12 ou plus récent.",
          "Une offre hébergée, EverOS Cloud, existe à part."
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
        "label": "Avant d'installer EverOS",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu'est-ce que EverOS ?",
        "anchor": "what-is-everos"
      },
      {
        "label": "Où le trouver",
        "anchor": "get-it"
      },
      {
        "label": "Fonctions annoncées par les sources",
        "anchor": "key-features"
      },
      {
        "label": "Flux de données et confidentialité",
        "anchor": "privacy"
      },
      {
        "label": "Pour qui",
        "anchor": "who-should-use"
      },
      {
        "label": "Limites et questions ouvertes",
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
            "text": "EverOS est une couche de mémoire qui permet aux agents IA de retrouver les sessions passées à partir de fichiers sur votre ordinateur."
          },
          {
            "type": "plain-terms",
            "text": "Votre agent envoie les conversations à un petit serveur local, un modèle en extrait l'essentiel, et les recherches suivantes le retrouvent."
          }
        ],
        "items": [
          "Entretien : la dernière modification du code date du 24 décembre 2026 ; aucune alerte de projet inactif.",
          "Stockage : fichiers Markdown avec index SQLite et LanceDB, sans base externe.",
          "Accès : API REST, ligne de commande, SDK Python, serveur MCP et extensions pour plusieurs agents de code.",
          "Les scores de benchmarks mis en avant viennent de l’éditeur, pas de nous."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Le texte des conversations est traité par les points d'accès de modèles que vous configurez."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d'installer EverOS",
        "content": "**Décidez quels fournisseurs configurer et gardez le serveur hors des réseaux ouverts.**",
        "items": [
          "Ce que l'accroche ne met pas en avant : le [démarrage rapide](https://github.com/EverMind-AI/EverOS/blob/main/QUICKSTART.md) ne configure qu'un LLM, et cette configuration cherche par mots-clés ; la recherche vectorielle et hybride demande des fournisseurs d'embeddings (et de reclassement).",
          "Coût ou risque supplémentaire : les points d'accès par défaut sont hébergés ; l'extraction a donc lieu hors de votre machine et les fournisseurs peuvent facturer.",
          "Limite connue : le serveur n'a pas d'authentification intégrée et écoute sur 127.0.0.1 ; la [politique de sécurité](https://github.com/EverMind-AI/EverOS/blob/main/SECURITY.md) demande une passerelle à vous avant toute exposition.",
          "Alternatives : [Mem0](/fr/power-local-llm/mem0-review) ou [Basic Memory](/fr/power-local-llm/basic-memory-review) si vous préférez une bibliothèque ou du Markdown simple via MCP.",
          "L'apport de cette page : modes de recherche, fournisseurs par défaut et journal des entrées au même endroit."
        ],
        "note": "Consulté le 25 décembre 2026 ; PromptQuorum n'a pas testé EverOS."
      },
      "overview": {
        "id": "what-is-everos",
        "title": "Qu'est-ce que EverOS ?",
        "content": [
          "**EverOS se présente comme une mémoire à long terme « local-first » pour agents, partagée entre des outils comme Claude Code, Codex, OpenClaw et Hermes.** Les souvenirs sont des fichiers Markdown lisibles sous `~/.everos/`.",
          "Le serveur tire des conversations des épisodes, des profils d'utilisateur et des compétences réutilisables. L'éditeur, EverMind, vend aussi une version cloud."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Où le trouver",
        "content": [
          "**L'auto-hébergement n'a pas de frais de licence ; le cloud propose des offres gratuites et payantes.**"
        ],
        "columns": [
          "Option",
          "Comment l'obtenir"
        ],
        "rows": [
          {
            "Option": "Auto-hébergé (Python)",
            "Comment l'obtenir": "`pip install everos && everos init`, `everos server start`"
          },
          {
            "Option": "Serveur MCP pour les clients",
            "Comment l'obtenir": "`uvx everos-mcp`"
          },
          {
            "Option": "EverOS Cloud",
            "Comment l'obtenir": "[evermind.ai](https://evermind.ai/everos-pricing)"
          },
          {
            "Option": "Site web",
            "Comment l'obtenir": "[evermind.ai/everos](https://evermind.ai/everos)"
          },
          {
            "Option": "Code source",
            "Comment l'obtenir": "[GitHub](https://github.com/EverMind-AI/EverOS)"
          },
          {
            "Option": "Politique de confidentialité",
            "Comment l'obtenir": "[evermind.ai](https://evermind.ai/privacy-policy)"
          }
        ],
        "note": "Selon la documentation, Windows est pris en charge en natif ou via WSL2."
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions annoncées par les sources",
        "content": [
          "**Annoncé par le projet ; rien n'a été testé ici.**"
        ],
        "items": [
          "**Recherche.** Par mots-clés, vectorielle et hybride selon les fournisseurs configurés.",
          "**Extensions d’agents.** Installation en une commande pour plusieurs agents de code, et `everos-mcp` pour les clients MCP.",
          "**Version 1.8.0.** Les pages web d’autres sites sont refusées et, selon les notes, la recherche est plus rapide.",
          "**Benchmarks.** L'éditeur annonce 94,61 % sur LoCoMo et 94,00 % sur LongMemEval dans ses propres conditions."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**Les fichiers restent sur votre disque, mais le texte part vers les points d'accès de modèles configurés.** Par défaut ce sont des fournisseurs hébergés ; des points d'accès locaux le gardent sur votre matériel.",
          "Depuis la 1.8.0, chaque requête d'ajout acceptée est aussi écrite dans un journal brut, activé par défaut et conservé 30 jours ; `/memory/delete` avec un identifiant de session supprime les lignes de journal de cette session. Le traçage d'exécution est facultatif et désactivé. EverMind, Inc. publie une [politique de confidentialité](https://evermind.ai/privacy-policy) pour ses services et dit les fournir en général depuis Singapour."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum n'a pas examiné le trafic réseau."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Pour qui",
        "items": [
          "**Les développeurs** avec plusieurs agents de code qui veulent une mémoire commune.",
          "**Les utilisateurs de Python** qui préfèrent du Markdown lisible à un service hébergé.",
          "**Les équipes** capables d’exploiter leur passerelle et leurs modèles."
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "Limites et questions ouvertes",
        "items": [
          "**Configuration.** La recherche complète demande des fournisseurs en plus.",
          "**Contrôle d’accès.** Aucun n’est intégré.",
          "**Signalements ouverts.** Des utilisateurs ont signalé [une question perdue dans un wrapper du SDK](https://github.com/EverMind-AI/EverOS/issues/905) et des [planifications hebdomadaires](https://github.com/EverMind-AI/EverOS/issues/887).",
          "**Versions.** Les ajouts postérieurs à la 1.8.0 ne sont que dans la branche principale."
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
            "Application": "[Mem0](/fr/power-local-llm/mem0-review)",
            "Plateformes": "macOS / Windows / Linux / auto-hébergé",
            "Licence": "Apache-2.0",
            "Différence principale": "Bibliothèque de mémoire ou serveur auto-hébergé ; modèle hébergé sauf réglage contraire, télémétrie active par défaut"
          },
          {
            "Application": "[agentmemory](/fr/power-local-llm/agentmemory-review)",
            "Plateformes": "macOS / Windows / Linux / auto-hébergé",
            "Licence": "Apache-2.0",
            "Différence principale": "Serveur de mémoire local pour agents de code qui enregistre prompts et sorties d’outils via des hooks"
          },
          {
            "Application": "[Basic Memory](/fr/power-local-llm/basic-memory-review)",
            "Plateformes": "macOS / Windows / Linux / Web",
            "Licence": "AGPL-3.0",
            "Différence principale": "Mémoire de connaissances en Markdown via MCP, synchronisation cloud payante en option"
          }
        ],
        "note": "Vérifiez licence et comportement sur la page de chaque projet ; aucune comparaison par test."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "EverOS est-il gratuit ?",
            "a": "Le dépôt est sous Apache 2.0. Les fournisseurs de modèles et les offres payantes d'EverOS Cloud peuvent coûter de l'argent."
          },
          {
            "q": "Fonctionne-t-il hors ligne ?",
            "a": "Seulement si tous les points d'accès configurés sont locaux ; les valeurs par défaut sont hébergées."
          },
          {
            "q": "Où sont stockés les souvenirs ?",
            "a": "En fichiers Markdown sous `~/.everos/`, indexés avec SQLite et LanceDB."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "EverOS convient aux développeurs qui veulent une mémoire en fichiers partagée entre agents et acceptent de configurer plus que le minimum. Ajoutez des fournisseurs d'embeddings et de reclassement pour la recherche sémantique, choisissez des points d'accès locaux pour la confidentialité et gardez le serveur en local."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[EverOS README](https://github.com/EverMind-AI/EverOS#readme) — fonctions, installation, fournisseurs et benchmarks",
          "[QUICKSTART](https://github.com/EverMind-AI/EverOS/blob/main/QUICKSTART.md) — ce que fait la configuration à une clé",
          "[Release v1.8.0](https://github.com/EverMind-AI/EverOS/releases/tag/v1.8.0) — changements et journal des entrées",
          "[Security policy](https://github.com/EverMind-AI/EverOS/blob/main/SECURITY.md) — exposition réseau",
          "[EverMind privacy policy](https://evermind.ai/privacy-policy) — traitement des données par EverMind",
          "[EverMind terms of service](https://evermind.ai/terms-of-service) — droit applicable"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Mem0](/fr/power-local-llm/mem0-review) — Bibliothèque de mémoire ou serveur auto-hébergé ; modèle hébergé sauf réglage contraire, télémétrie active par défaut.",
          "[agentmemory](/fr/power-local-llm/agentmemory-review) — Serveur de mémoire local pour agents de code qui enregistre prompts et sorties d’outils via des hooks.",
          "[Basic Memory](/fr/power-local-llm/basic-memory-review) — Mémoire de connaissances en Markdown via MCP, synchronisation cloud payante en option.",
          "[Annuaire des logiciels LLM locaux](/fr/directory) — le catalogue complet des outils d'IA locale."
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
    "title": "EverOS: con una sola clave LLM, búsqueda por palabras",
    "seoTitle": "EverOS: con una sola clave LLM, búsqueda por palabras",
    "intro": "EverOS es un servidor de memoria para agentes de IA con licencia Apache 2.0 que guarda los recuerdos en archivos Markdown. Este análisis se basa en el [README](https://github.com/EverMind-AI/EverOS), el inicio rápido, las notas de versión y las políticas de EverMind, consultados el 25 de diciembre de 2026. PromptQuorum no lo ha instalado ni probado.",
    "metaDescription": "EverOS guarda la memoria de agentes como Markdown en tu equipo. Con solo una clave LLM busca por palabras; la búsqueda semántica exige más proveedores.",
    "twitterDescription": "Análisis de EverOS: memoria local para agentes de IA. Con solo la clave LLM hay búsqueda por palabras; la vectorial pide más ajustes.",
    "audience": "Para desarrolladores que quieren que sus agentes de código recuerden entre sesiones y decidirán qué proveedores de modelos ven las conversaciones.",
    "readTime": "7 min de lectura",
    "educationalLevel": "Advanced",
    "affiliateDisclosure": false,
    "primaryTerm": "everos memoria para agentes",
    "targetKeywords": [
      "everos memoria para agentes",
      "everos análisis",
      "evermind everos",
      "everos ollama",
      "servidor de memoria local para agentes"
    ],
    "current_models_mentioned": [
      "Qwen",
      "Gemini",
      "GPT-4.1 mini"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**EverOS es un servicio local de EverMind que convierte las conversaciones de agentes en memoria Markdown con un índice local consultable.** **Basta una sola clave LLM para empezar, pero esa configuración solo busca por palabras clave.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Funciona EverOS con modelos locales?",
        "answer": "Según el README funciona con cualquier proveedor compatible con OpenAI o con Ollama. La configuración por defecto apunta a servicios alojados mediante OpenRouter y DeepInfra.",
        "bullets": [
          "Versión 1.8.0 del 25 de noviembre de 2026; último cambio de código el 24 de diciembre de 2026.",
          "Licencia Apache 2.0.",
          "Necesita Python 3.12 o superior.",
          "Existe aparte la nube alojada EverOS Cloud."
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
        "label": "Antes de instalar EverOS",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es EverOS?",
        "anchor": "what-is-everos"
      },
      {
        "label": "Cómo conseguirlo",
        "anchor": "get-it"
      },
      {
        "label": "Funciones que indican las fuentes",
        "anchor": "key-features"
      },
      {
        "label": "Flujo de datos y privacidad",
        "anchor": "privacy"
      },
      {
        "label": "A quién le sirve",
        "anchor": "who-should-use"
      },
      {
        "label": "Límites y preguntas abiertas",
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
            "text": "EverOS es una capa de memoria para que los agentes de IA recuerden sesiones anteriores desde archivos en tu equipo."
          },
          {
            "type": "plain-terms",
            "text": "Tu agente envía las conversaciones a un pequeño servidor local, un modelo extrae lo importante y las búsquedas posteriores lo recuperan."
          }
        ],
        "items": [
          "Mantenimiento: el último cambio de código es del 24 de diciembre de 2026; no corresponde aviso de proyecto parado.",
          "Almacenamiento: archivos Markdown con índice SQLite y LanceDB, sin base de datos externa.",
          "Conexiones: API REST, línea de comandos, SDK de Python, servidor MCP y complementos para varios agentes de código.",
          "Las puntuaciones de benchmarks destacadas son del fabricante, no nuestras."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "El texto de las conversaciones lo procesan los endpoints de modelos que configures."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar EverOS",
        "content": "**Decide qué proveedores configurarás y mantén el servidor fuera de redes abiertas.**",
        "items": [
          "Lo que el titular no destaca: el [inicio rápido](https://github.com/EverMind-AI/EverOS/blob/main/QUICKSTART.md) configura solo un LLM, y así se busca por palabras clave; la búsqueda vectorial e híbrida requiere proveedores de embeddings (y reordenación).",
          "Coste o riesgo adicional: los endpoints por defecto son alojados, así que la extracción ocurre fuera de tu equipo y los proveedores pueden cobrar.",
          "Límite conocido: el servidor no tiene autenticación propia y escucha en 127.0.0.1; la [política de seguridad](https://github.com/EverMind-AI/EverOS/blob/main/SECURITY.md) pide poner tu propia pasarela antes de exponerlo.",
          "Alternativas: [Mem0](/es/power-local-llm/mem0-review) o [Basic Memory](/es/power-local-llm/basic-memory-review) si prefieres una biblioteca o Markdown simple mediante MCP.",
          "Lo que aporta esta página: modos de búsqueda, proveedores por defecto y el registro de entradas en un solo sitio."
        ],
        "note": "Consultado el 25 de diciembre de 2026; PromptQuorum no ha probado EverOS."
      },
      "overview": {
        "id": "what-is-everos",
        "title": "¿Qué es EverOS?",
        "content": [
          "**EverOS se describe como memoria a largo plazo local para agentes, compartida entre herramientas como Claude Code, Codex, OpenClaw y Hermes.** Los recuerdos son Markdown legible en `~/.everos/`.",
          "El servidor extrae de las conversaciones episodios, perfiles de usuario y habilidades reutilizables. El fabricante, EverMind, vende además una versión en la nube."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "content": [
          "**Autoalojarlo no tiene coste de licencia; la nube ofrece planes gratuitos y de pago.**"
        ],
        "columns": [
          "Opción",
          "Cómo conseguirlo"
        ],
        "rows": [
          {
            "Opción": "Autoalojado (Python)",
            "Cómo conseguirlo": "`pip install everos && everos init`, `everos server start`"
          },
          {
            "Opción": "Servidor MCP para clientes",
            "Cómo conseguirlo": "`uvx everos-mcp`"
          },
          {
            "Opción": "EverOS Cloud",
            "Cómo conseguirlo": "[evermind.ai](https://evermind.ai/everos-pricing)"
          },
          {
            "Opción": "Sitio web",
            "Cómo conseguirlo": "[evermind.ai/everos](https://evermind.ai/everos)"
          },
          {
            "Opción": "Código fuente",
            "Cómo conseguirlo": "[GitHub](https://github.com/EverMind-AI/EverOS)"
          },
          {
            "Opción": "Política de privacidad",
            "Cómo conseguirlo": "[evermind.ai](https://evermind.ai/privacy-policy)"
          }
        ],
        "note": "Según la documentación, funciona en Windows de forma nativa o con WSL2."
      },
      "features": {
        "id": "key-features",
        "title": "Funciones que indican las fuentes",
        "content": [
          "**Declarado por el proyecto; nada se probó aquí.**"
        ],
        "items": [
          "**Búsqueda.** Por palabras, vectorial e híbrida según los proveedores configurados.",
          "**Complementos de agentes.** Instalación con un comando para varios agentes de código, y `everos-mcp` para clientes MCP.",
          "**Versión 1.8.0.** Rechaza páginas web de otros sitios y, según las notas, la búsqueda es más rápida.",
          "**Benchmarks.** El fabricante indica 94,61 % en LoCoMo y 94,00 % en LongMemEval con su propio montaje."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**Los archivos quedan en tu disco, pero el texto va a los endpoints de modelos configurados.** Por defecto son proveedores alojados; los endpoints locales lo mantienen en tu equipo.",
          "Desde la 1.8.0, cada petición aceptada de añadir memoria se guarda además en un registro en bruto, activo por defecto y conservado 30 días; `/memory/delete` con un identificador de sesión borra las líneas de registro de esa sesión. El rastreo de ejecución es opcional y está desactivado. EverMind, Inc. publica una [política de privacidad](https://evermind.ai/privacy-policy) para sus servicios y dice prestarlos en general desde Singapur."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum no ha inspeccionado el tráfico de red."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "A quién le sirve",
        "items": [
          "**Desarrolladores** con varios agentes de código que quieren una memoria común.",
          "**Usuarios de Python** que prefieren Markdown legible a un servicio alojado.",
          "**Equipos** capaces de operar su pasarela y sus modelos."
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "Límites y preguntas abiertas",
        "items": [
          "**Configuración.** La búsqueda completa necesita proveedores adicionales.",
          "**Control de acceso.** No trae ninguno.",
          "**Incidencias abiertas.** Usuarios han informado de [una pregunta perdida en un envoltorio del SDK](https://github.com/EverMind-AI/EverOS/issues/905) y de [programaciones por día de la semana](https://github.com/EverMind-AI/EverOS/issues/887).",
          "**Versiones.** Lo añadido después de 1.8.0 solo está en la rama principal."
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
            "Aplicación": "[Mem0](/es/power-local-llm/mem0-review)",
            "Plataformas": "macOS / Windows / Linux / autoalojado",
            "Licencia": "Apache-2.0",
            "Diferencia principal": "Biblioteca de memoria o servidor autoalojado; usa un modelo alojado salvo que se configure y tiene la telemetría activada por defecto"
          },
          {
            "Aplicación": "[agentmemory](/es/power-local-llm/agentmemory-review)",
            "Plataformas": "macOS / Windows / Linux / autoalojado",
            "Licencia": "Apache-2.0",
            "Diferencia principal": "Servidor de memoria local para agentes de código que registra prompts y salidas de herramientas con hooks"
          },
          {
            "Aplicación": "[Basic Memory](/es/power-local-llm/basic-memory-review)",
            "Plataformas": "macOS / Windows / Linux / Web",
            "Licencia": "AGPL-3.0",
            "Diferencia principal": "Memoria de conocimiento en Markdown por MCP con sincronización en la nube de pago opcional"
          }
        ],
        "note": "Consulta licencia y comportamiento en la página de cada proyecto; no se comparó con pruebas."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿EverOS es gratis?",
            "a": "El repositorio usa Apache 2.0. Los proveedores de modelos y los planes de pago de EverOS Cloud pueden costar dinero."
          },
          {
            "q": "¿Funciona sin conexión?",
            "a": "Solo si todos los endpoints configurados son locales; los predeterminados son alojados."
          },
          {
            "q": "¿Dónde se guardan los recuerdos?",
            "a": "Como archivos Markdown en `~/.everos/`, indexados con SQLite y LanceDB."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "EverOS encaja con desarrolladores que quieren memoria basada en archivos compartida entre agentes y aceptan configurar más que lo mínimo. Añade proveedores de embeddings y reordenación si importa la búsqueda semántica, elige endpoints locales si importa la privacidad y deja el servidor en localhost."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[EverOS README](https://github.com/EverMind-AI/EverOS#readme) — funciones, instalación, proveedores y benchmarks",
          "[QUICKSTART](https://github.com/EverMind-AI/EverOS/blob/main/QUICKSTART.md) — qué hace la configuración de una clave",
          "[Release v1.8.0](https://github.com/EverMind-AI/EverOS/releases/tag/v1.8.0) — cambios y registro de entradas",
          "[Security policy](https://github.com/EverMind-AI/EverOS/blob/main/SECURITY.md) — exposición en red",
          "[EverMind privacy policy](https://evermind.ai/privacy-policy) — cómo trata los datos EverMind",
          "[EverMind terms of service](https://evermind.ai/terms-of-service) — ley aplicable"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Mem0](/es/power-local-llm/mem0-review) — Biblioteca de memoria o servidor autoalojado; usa un modelo alojado salvo que se configure y tiene la telemetría activada por defecto.",
          "[agentmemory](/es/power-local-llm/agentmemory-review) — Servidor de memoria local para agentes de código que registra prompts y salidas de herramientas con hooks.",
          "[Basic Memory](/es/power-local-llm/basic-memory-review) — Memoria de conocimiento en Markdown por MCP con sincronización en la nube de pago opcional.",
          "[Directorio de software LLM local](/es/directory) — el catálogo completo de herramientas de IA local."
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
    "title": "EverOS: com uma só chave LLM, busca por palavras",
    "seoTitle": "EverOS: com uma só chave LLM, busca por palavras",
    "intro": "O EverOS é um servidor de memória para agentes de IA sob licença Apache 2.0, que guarda as lembranças em arquivos Markdown. Esta análise se baseia no [README](https://github.com/EverMind-AI/EverOS), no início rápido, nas notas de versão e nas políticas da EverMind, consultados em 25 de dezembro de 2026. A PromptQuorum não o instalou nem testou.",
    "metaDescription": "O EverOS guarda a memória de agentes em Markdown no seu computador. Só com a chave de LLM a busca é por palavras; a semântica exige mais provedores.",
    "twitterDescription": "Análise do EverOS: memória local para agentes de IA. Só com a chave de LLM há busca por palavras; a vetorial pede mais ajustes.",
    "audience": "Para desenvolvedores que querem que seus agentes de código lembrem entre sessões e vão escolher quais provedores de modelos veem as conversas.",
    "readTime": "7 min de leitura",
    "educationalLevel": "Advanced",
    "affiliateDisclosure": false,
    "primaryTerm": "everos memória para agentes",
    "targetKeywords": [
      "everos memória para agentes",
      "everos análise",
      "evermind everos",
      "everos ollama",
      "servidor de memória local para agentes"
    ],
    "current_models_mentioned": [
      "Qwen",
      "Gemini",
      "GPT-4.1 mini"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O EverOS é um serviço local da EverMind que transforma conversas de agentes em memória Markdown com um índice local pesquisável.** **Basta uma única chave de LLM para começar, mas essa configuração só busca por palavras-chave.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O EverOS funciona com modelos locais?",
        "answer": "Segundo o README, funciona com qualquer provedor compatível com OpenAI ou com o Ollama. A configuração padrão aponta para serviços hospedados via OpenRouter e DeepInfra.",
        "bullets": [
          "Versão 1.8.0 de 25 de novembro de 2026; última mudança de código em 24 de dezembro de 2026.",
          "Licença Apache 2.0.",
          "Precisa de Python 3.12 ou mais novo.",
          "Existe à parte a nuvem hospedada EverOS Cloud."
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
        "label": "Antes de instalar o EverOS",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o EverOS?",
        "anchor": "what-is-everos"
      },
      {
        "label": "Como obter",
        "anchor": "get-it"
      },
      {
        "label": "Recursos informados pelas fontes",
        "anchor": "key-features"
      },
      {
        "label": "Fluxo de dados e privacidade",
        "anchor": "privacy"
      },
      {
        "label": "Para quem serve",
        "anchor": "who-should-use"
      },
      {
        "label": "Limites e perguntas em aberto",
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
            "text": "O EverOS é uma camada de memória para agentes de IA lembrarem sessões anteriores a partir de arquivos no seu computador."
          },
          {
            "type": "plain-terms",
            "text": "O agente envia as conversas a um pequeno servidor local, um modelo extrai o que importa e buscas futuras trazem de volta."
          }
        ],
        "items": [
          "Manutenção: a última mudança de código é de 24 de dezembro de 2026; não cabe aviso de projeto parado.",
          "Armazenamento: arquivos Markdown com índice SQLite e LanceDB, sem banco externo.",
          "Conexões: API REST, linha de comando, SDK Python, servidor MCP e plugins para vários agentes de código.",
          "As notas de benchmark em destaque são do fabricante, não nossas."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "O texto das conversas é processado pelos endpoints de modelos que você configurar."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o EverOS",
        "content": "**Decida quais provedores configurar e mantenha o servidor fora de redes abertas.**",
        "items": [
          "O que o título não destaca: o [início rápido](https://github.com/EverMind-AI/EverOS/blob/main/QUICKSTART.md) configura só um LLM, e assim a busca é por palavras-chave; a busca vetorial e híbrida exige provedores de embeddings (e reordenação).",
          "Custo ou risco extra: os endpoints padrão são hospedados, então a extração acontece fora do seu computador e os provedores podem cobrar.",
          "Limite conhecido: o servidor não tem autenticação própria e escuta em 127.0.0.1; a [política de segurança](https://github.com/EverMind-AI/EverOS/blob/main/SECURITY.md) pede um gateway seu antes de expô-lo.",
          "Alternativas: [Mem0](/pt/power-local-llm/mem0-review) ou [Basic Memory](/pt/power-local-llm/basic-memory-review), se você prefere uma biblioteca ou Markdown simples via MCP.",
          "O que esta página acrescenta: modos de busca, provedores padrão e o registro de entradas em um só lugar."
        ],
        "note": "Consultado em 25 de dezembro de 2026; a PromptQuorum não testou o EverOS."
      },
      "overview": {
        "id": "what-is-everos",
        "title": "O que é o EverOS?",
        "content": [
          "**O EverOS se descreve como memória de longo prazo local para agentes, compartilhada entre ferramentas como Claude Code, Codex, OpenClaw e Hermes.** As lembranças são Markdown legível em `~/.everos/`.",
          "O servidor extrai das conversas episódios, perfis de usuário e habilidades reutilizáveis. A fabricante, EverMind, também vende uma versão em nuvem."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": [
          "**Hospedar por conta própria não tem taxa de licença; a nuvem tem planos gratuitos e pagos.**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "Auto-hospedado (Python)",
            "Como obter": "`pip install everos && everos init`, `everos server start`"
          },
          {
            "Opção": "Servidor MCP para clientes",
            "Como obter": "`uvx everos-mcp`"
          },
          {
            "Opção": "EverOS Cloud",
            "Como obter": "[evermind.ai](https://evermind.ai/everos-pricing)"
          },
          {
            "Opção": "Site",
            "Como obter": "[evermind.ai/everos](https://evermind.ai/everos)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[GitHub](https://github.com/EverMind-AI/EverOS)"
          },
          {
            "Opção": "Política de privacidade",
            "Como obter": "[evermind.ai](https://evermind.ai/privacy-policy)"
          }
        ],
        "note": "Segundo a documentação, roda no Windows nativamente ou via WSL2."
      },
      "features": {
        "id": "key-features",
        "title": "Recursos informados pelas fontes",
        "content": [
          "**Declarado pelo projeto; nada foi testado aqui.**"
        ],
        "items": [
          "**Busca.** Por palavras, vetorial e híbrida conforme os provedores configurados.",
          "**Plugins de agentes.** Instalação com um comando para vários agentes de código, e `everos-mcp` para clientes MCP.",
          "**Versão 1.8.0.** Recusa páginas web de outros sites e, segundo as notas, a busca ficou mais rápida.",
          "**Benchmarks.** O fabricante informa 94,61 % no LoCoMo e 94,00 % no LongMemEval na própria montagem."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**Os arquivos ficam no seu disco, mas o texto vai para os endpoints de modelos configurados.** Por padrão são provedores hospedados; endpoints locais o mantêm na sua máquina.",
          "Desde a 1.8.0, cada pedido aceito de adicionar memória também é gravado em um registro bruto, ativo por padrão e mantido por 30 dias; `/memory/delete` com o id da sessão remove as linhas de registro dessa sessão. O rastreamento de execução é opcional e vem desligado. A EverMind, Inc. publica uma [política de privacidade](https://evermind.ai/privacy-policy) para seus serviços e diz prestá-los em geral a partir de Singapura."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "A PromptQuorum não inspecionou o tráfego de rede."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quem serve",
        "items": [
          "**Desenvolvedores** com vários agentes de código que querem uma memória comum.",
          "**Usuários de Python** que preferem Markdown legível a um serviço hospedado.",
          "**Equipes** capazes de operar o próprio gateway e os próprios modelos."
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "Limites e perguntas em aberto",
        "items": [
          "**Configuração.** A busca completa pede provedores extras.",
          "**Controle de acesso.** Não há nenhum embutido.",
          "**Relatos abertos.** Usuários registraram [uma pergunta perdida em um wrapper do SDK](https://github.com/EverMind-AI/EverOS/issues/905) e [agendamentos por dia da semana](https://github.com/EverMind-AI/EverOS/issues/887).",
          "**Versões.** O que entrou depois da 1.8.0 está só no ramo principal."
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
            "Aplicativo": "[Mem0](/pt/power-local-llm/mem0-review)",
            "Plataformas": "macOS / Windows / Linux / auto-hospedado",
            "Licença": "Apache-2.0",
            "Principal diferença": "Biblioteca de memória ou servidor auto-hospedado; usa modelo hospedado se não configurado e vem com a telemetria ativada"
          },
          {
            "Aplicativo": "[agentmemory](/pt/power-local-llm/agentmemory-review)",
            "Plataformas": "macOS / Windows / Linux / auto-hospedado",
            "Licença": "Apache-2.0",
            "Principal diferença": "Servidor de memória local para agentes de código que registra prompts e saídas de ferramentas por hooks"
          },
          {
            "Aplicativo": "[Basic Memory](/pt/power-local-llm/basic-memory-review)",
            "Plataformas": "macOS / Windows / Linux / Web",
            "Licença": "AGPL-3.0",
            "Principal diferença": "Memória de conhecimento em Markdown via MCP com sincronização paga opcional na nuvem"
          }
        ],
        "note": "Confira licença e comportamento na página de cada projeto; não houve comparação por teste."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O EverOS é gratuito?",
            "a": "O repositório usa Apache 2.0. Provedores de modelos e planos pagos da EverOS Cloud podem custar dinheiro."
          },
          {
            "q": "Funciona offline?",
            "a": "Só se todos os endpoints configurados forem locais; os padrões são hospedados."
          },
          {
            "q": "Onde as memórias ficam?",
            "a": "Em arquivos Markdown em `~/.everos/`, indexados com SQLite e LanceDB."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O EverOS serve a desenvolvedores que querem memória em arquivos compartilhada entre agentes e aceitam configurar mais que o mínimo. Acrescente provedores de embeddings e reordenação se a busca semântica importa, use endpoints locais se a privacidade importa e mantenha o servidor em localhost."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[EverOS README](https://github.com/EverMind-AI/EverOS#readme) — recursos, instalação, provedores e benchmarks",
          "[QUICKSTART](https://github.com/EverMind-AI/EverOS/blob/main/QUICKSTART.md) — o que faz a configuração de uma chave",
          "[Release v1.8.0](https://github.com/EverMind-AI/EverOS/releases/tag/v1.8.0) — mudanças e registro de entradas",
          "[Security policy](https://github.com/EverMind-AI/EverOS/blob/main/SECURITY.md) — exposição na rede",
          "[EverMind privacy policy](https://evermind.ai/privacy-policy) — como a EverMind trata dados",
          "[EverMind terms of service](https://evermind.ai/terms-of-service) — lei aplicável"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[Mem0](/pt/power-local-llm/mem0-review) — Biblioteca de memória ou servidor auto-hospedado; usa modelo hospedado se não configurado e vem com a telemetria ativada.",
          "[agentmemory](/pt/power-local-llm/agentmemory-review) — Servidor de memória local para agentes de código que registra prompts e saídas de ferramentas por hooks.",
          "[Basic Memory](/pt/power-local-llm/basic-memory-review) — Memória de conhecimento em Markdown via MCP com sincronização paga opcional na nuvem.",
          "[Diretório de software de LLM local](/pt/directory) — o catálogo completo de ferramentas de IA local."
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
    "title": "EverOSレビュー：LLMキーだけではキーワード検索",
    "seoTitle": "EverOSレビュー：LLMキーだけではキーワード検索",
    "intro": "EverOSは、記憶をMarkdownファイルで保持するApache 2.0のAIエージェント向けメモリーサーバーです。このレビューは2026年12月25日に確認した[README](https://github.com/EverMind-AI/EverOS)、クイックスタート、リリースノート、EverMindの各ポリシーに基づきます。PromptQuorumは導入も検証もしていません。",
    "metaDescription": "EverOSはエージェントの記憶をPC上にMarkdownで保存します。LLMキーだけの設定はキーワード検索で、意味検索には追加の提供元が必要です。",
    "twitterDescription": "EverOSレビュー：AIエージェント向けのローカル記憶。LLMキーだけならキーワード検索で、ベクトル検索には追加設定が必要です。",
    "audience": "コーディングエージェントに会話をまたいで記憶させたく、どのモデル提供元に会話を渡すかを自分で決める開発者向けです。",
    "readTime": "7分で読める",
    "educationalLevel": "Advanced",
    "affiliateDisclosure": false,
    "primaryTerm": "everos エージェント 記憶",
    "targetKeywords": [
      "everos エージェント 記憶",
      "everos レビュー",
      "evermind everos",
      "everos ollama",
      "ローカル エージェント メモリーサーバー"
    ],
    "current_models_mentioned": [
      "Qwen",
      "Gemini",
      "GPT-4.1 mini"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**EverOSはEverMindのローカルサービスで、エージェントの会話を検索可能なローカル索引つきのMarkdown記憶に変えます。** **LLMキー1つで始められますが、その構成で使えるのはキーワード検索です。**",
    "quickAnswerTop": {
      "ja": {
        "question": "EverOSはローカルモデルで動きますか？",
        "answer": "READMEによると、OpenAI互換の提供元やOllamaで動作します。既定の設定はOpenRouterとDeepInfra経由のホスト型サービスを指しています。",
        "bullets": [
          "バージョン1.8.0は2026年11月25日公開。最終コード変更は2026年12月24日。",
          "Apache 2.0ライセンス。",
          "Python 3.12以降が必要。",
          "別にホスト型のEverOS Cloudがあります。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "簡易回答",
        "anchor": "quick-answer"
      },
      {
        "label": "EverOSをインストールする前に",
        "anchor": "before-you-install"
      },
      {
        "label": "EverOSとは",
        "anchor": "what-is-everos"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "情報源に記載された機能",
        "anchor": "key-features"
      },
      {
        "label": "データの流れとプライバシー",
        "anchor": "privacy"
      },
      {
        "label": "こんな人向け",
        "anchor": "who-should-use"
      },
      {
        "label": "制限と未解決の点",
        "anchor": "limits"
      },
      {
        "label": "競合と代替",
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
            "text": "EverOSは、AIエージェントが自分のPC上のファイルから過去の会話を思い出せるようにする記憶レイヤーです。"
          },
          {
            "type": "plain-terms",
            "text": "エージェントが会話を小さなローカルサーバーに送り、モデルが要点を抽出して、後の検索で取り出します。"
          }
        ],
        "items": [
          "更新状況：最終コード変更は2026年12月24日で、更新停止の警告は不要です。",
          "保存先：MarkdownファイルとSQLite・LanceDBの索引。外部データベースは不要。",
          "接続：REST API、コマンドライン、Python SDK、MCPサーバー、複数のコーディングエージェント向けプラグイン。",
          "強調されているベンチマーク値は開発元の報告で、当サイトの測定ではありません。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "会話の本文は、設定したモデルの接続先で処理されます。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "EverOSをインストールする前に",
        "content": "**どの提供元を設定するかを決め、サーバーを公開ネットワークに出さないでください。**",
        "items": [
          "見出しで目立たない点：[クイックスタート](https://github.com/EverMind-AI/EverOS/blob/main/QUICKSTART.md)はLLMだけを設定し、その場合はキーワード検索になります。ベクトル検索やハイブリッド検索には埋め込み（と再ランク）の提供元が必要です。",
          "追加の費用とリスク：既定の接続先はホスト型で、抽出処理は自分のPCの外で行われ、提供元から課金される場合があります。",
          "既知の限界：サーバーに認証はなく127.0.0.1で待ち受けます。[セキュリティ方針](https://github.com/EverMind-AI/EverOS/blob/main/SECURITY.md)は公開前に自前のゲートウェイを置くよう求めています。",
          "代替：ライブラリ型やMCP経由の素のMarkdownが好みなら[Mem0](/ja/power-local-llm/mem0-review)や[Basic Memory](/ja/power-local-llm/basic-memory-review)があります。",
          "このページの補足：検索方式、既定の提供元、入力ログを1か所にまとめています。"
        ],
        "note": "2026年12月25日に確認。PromptQuorumはEverOSを検証していません。"
      },
      "overview": {
        "id": "what-is-everos",
        "title": "EverOSとは",
        "content": [
          "**EverOSは、Claude Code、Codex、OpenClaw、Hermesなどで共有できるローカル優先の長期記憶をうたっています。** 記憶は`~/.everos/`に読めるMarkdownとして保存されます。",
          "サーバーは会話からエピソード、ユーザープロファイル、再利用できるスキルを抽出します。開発元のEverMindはクラウド版も提供しています。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**セルフホストはライセンス料がかからず、クラウドには無料と有料のプランがあります。**"
        ],
        "columns": [
          "項目",
          "入手方法"
        ],
        "rows": [
          {
            "項目": "セルフホスト（Python）",
            "入手方法": "`pip install everos && everos init`, `everos server start`"
          },
          {
            "項目": "クライアント向けMCPサーバー",
            "入手方法": "`uvx everos-mcp`"
          },
          {
            "項目": "EverOS Cloud",
            "入手方法": "[evermind.ai](https://evermind.ai/everos-pricing)"
          },
          {
            "項目": "公式サイト",
            "入手方法": "[evermind.ai/everos](https://evermind.ai/everos)"
          },
          {
            "項目": "ソースコード",
            "入手方法": "[GitHub](https://github.com/EverMind-AI/EverOS)"
          },
          {
            "項目": "プライバシーポリシー",
            "入手方法": "[evermind.ai](https://evermind.ai/privacy-policy)"
          }
        ],
        "note": "ドキュメントによると、Windowsはネイティブ実行かWSL2で利用できます。"
      },
      "features": {
        "id": "key-features",
        "title": "情報源に記載された機能",
        "content": [
          "**プロジェクトの記載内容で、当サイトでは検証していません。**"
        ],
        "items": [
          "**検索。** 設定した提供元に応じてキーワード、ベクトル、ハイブリッド検索が使えます。",
          "**エージェント用プラグイン。** 複数のコーディングエージェントを1コマンドで設定。MCPクライアントには`everos-mcp`。",
          "**バージョン1.8.0。** 他サイトのブラウザーページを拒否し、リリースノートによれば検索も高速化しました。",
          "**ベンチマーク。** 開発元は独自の条件でLoCoMo 94.61%、LongMemEval 94.00%と報告しています。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**ファイルは手元のディスクに残りますが、本文は設定したモデルの接続先に送られます。** 既定ではホスト型の提供元で、ローカル接続先にすれば自分の機器内にとどまります。",
          "1.8.0以降、受け付けた記憶追加リクエストは生の入力ログにも書かれ、既定で有効、30日保持されます。セッションIDを指定した`/memory/delete`でそのセッションのログ行を削除できます。実行トレースは任意で既定は無効です。EverMind, Inc.はサービス向けの[プライバシーポリシー](https://evermind.ai/privacy-policy)を公開し、通常はシンガポールから提供するとしています。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorumは通信内容を調べていません。"
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "こんな人向け",
        "items": [
          "**開発者**：複数のコーディングエージェントで記憶を共有したい人。",
          "**Pythonユーザー**：ホスト型より読めるMarkdownを選びたい人。",
          "**チーム**：ゲートウェイとモデル接続先を自分で運用できる場合。"
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "制限と未解決の点",
        "items": [
          "**設定。** 検索機能をすべて使うには追加の提供元が必要です。",
          "**アクセス制御。** 組み込みの仕組みはありません。",
          "**未解決の報告。** [SDKラッパーで質問が欠落する件](https://github.com/EverMind-AI/EverOS/issues/905)と[曜日指定のスケジュール](https://github.com/EverMind-AI/EverOS/issues/887)が報告されています。",
          "**バージョン。** 1.8.0より後の追加はmainブランチのみです。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合と代替",
        "columns": [
          "アプリ",
          "対応環境",
          "ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[Mem0](/ja/power-local-llm/mem0-review)",
            "対応環境": "macOS / Windows / Linux / セルフホスト",
            "ライセンス": "Apache-2.0",
            "主な違い": "記憶ライブラリまたは自己ホストサーバー。未設定ならホスト型モデルを使い、テレメトリは既定で有効"
          },
          {
            "アプリ": "[agentmemory](/ja/power-local-llm/agentmemory-review)",
            "対応環境": "macOS / Windows / Linux / セルフホスト",
            "ライセンス": "Apache-2.0",
            "主な違い": "フックでプロンプトやツール出力を記録する、コーディングエージェント向けのローカル記憶サーバー"
          },
          {
            "アプリ": "[Basic Memory](/ja/power-local-llm/basic-memory-review)",
            "対応環境": "macOS / Windows / Linux / Web",
            "ライセンス": "AGPL-3.0",
            "主な違い": "MCP経由のMarkdown知識メモリー。有料クラウド同期は任意"
          }
        ],
        "note": "ライセンスと挙動は各プロジェクトのページで確認してください。比較検証はしていません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "EverOSは無料ですか？",
            "a": "リポジトリはApache 2.0です。モデル提供元やEverOS Cloudの有料プランは料金がかかる場合があります。"
          },
          {
            "q": "オフラインで動きますか？",
            "a": "設定したモデル接続先がすべてローカルの場合のみです。既定はホスト型です。"
          },
          {
            "q": "記憶はどこに保存されますか？",
            "a": "`~/.everos/`のMarkdownファイルに保存され、SQLiteとLanceDBで索引されます。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "総評",
        "content": "EverOSは、エージェント間で共有するファイルベースの記憶が欲しく、最小構成以上の設定をいとわない開発者向けです。意味検索が必要なら埋め込みと再ランクの提供元を追加し、プライバシーを重視するならローカル接続先を選び、サーバーはlocalhostに置いてください。"
      },
      "sources": {
        "id": "sources",
        "title": "情報源",
        "items": [
          "[EverOS README](https://github.com/EverMind-AI/EverOS#readme) — 機能、導入、提供元、ベンチマーク",
          "[QUICKSTART](https://github.com/EverMind-AI/EverOS/blob/main/QUICKSTART.md) — キー1つの構成でできること",
          "[Release v1.8.0](https://github.com/EverMind-AI/EverOS/releases/tag/v1.8.0) — 変更点と入力ログ",
          "[Security policy](https://github.com/EverMind-AI/EverOS/blob/main/SECURITY.md) — ネットワーク公開",
          "[EverMind privacy policy](https://evermind.ai/privacy-policy) — EverMindのデータの扱い",
          "[EverMind terms of service](https://evermind.ai/terms-of-service) — 準拠法"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Mem0](/ja/power-local-llm/mem0-review) — 記憶ライブラリまたは自己ホストサーバー。未設定ならホスト型モデルを使い、テレメトリは既定で有効。",
          "[agentmemory](/ja/power-local-llm/agentmemory-review) — フックでプロンプトやツール出力を記録する、コーディングエージェント向けのローカル記憶サーバー。",
          "[Basic Memory](/ja/power-local-llm/basic-memory-review) — MCP経由のMarkdown知識メモリー。有料クラウド同期は任意。",
          "[ローカルLLMソフトウェア一覧](/ja/directory) — ローカルAIツールの全カタログ。"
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
    "title": "EverOS 评测：仅配 LLM 密钥只能搜关键词",
    "seoTitle": "EverOS 评测：仅配 LLM 密钥只能搜关键词",
    "intro": "EverOS 是采用 Apache 2.0 许可证的 AI 代理记忆服务器，以 Markdown 文件保存记忆。本评测依据 2026年12月25日 查阅的 [README](https://github.com/EverMind-AI/EverOS/blob/main/README.zh-CN.md)、快速上手、发布说明和 EverMind 的政策文件。PromptQuorum 未安装或测试该软件。",
    "metaDescription": "EverOS 以 Markdown 在本机保存代理记忆。只配置 LLM 密钥时按关键词检索，语义检索需要再接入嵌入和重排序等提供方，默认端点为托管服务。",
    "twitterDescription": "EverOS 评测：面向 AI 代理的本地记忆。只有 LLM 密钥时是关键词检索，向量检索需要更多设置。",
    "audience": "适合希望编程代理跨会话记忆、能运行 Python 服务，并自行决定哪些模型提供方能看到对话的开发者。",
    "readTime": "阅读约7分钟",
    "educationalLevel": "Advanced",
    "affiliateDisclosure": false,
    "primaryTerm": "everos 代理记忆",
    "targetKeywords": [
      "everos 代理记忆",
      "everos 评测",
      "evermind everos",
      "everos ollama",
      "本地 代理记忆服务器"
    ],
    "current_models_mentioned": [
      "Qwen",
      "Gemini",
      "GPT-4.1 mini"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**EverOS 是 EverMind 的本地服务，把代理对话整理成带本地可检索索引的 Markdown 记忆。** **一个 LLM 密钥即可启动，但这种配置只能按关键词检索。**",
    "quickAnswerTop": {
      "zh": {
        "question": "EverOS 能用本地模型吗？",
        "answer": "README 称其支持任何兼容 OpenAI 的提供方或 Ollama。默认配置指向经由 OpenRouter 和 DeepInfra 的托管服务。",
        "bullets": [
          "1.8.0 版发布于 2026年11月25日；最近代码改动为 2026年12月24日。",
          "Apache 2.0 许可证。",
          "需要 Python 3.12 及以上。",
          "另有托管版 EverOS Cloud。"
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
        "label": "安装 EverOS 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "什么是 EverOS？",
        "anchor": "what-is-everos"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "来源中说明的功能",
        "anchor": "key-features"
      },
      {
        "label": "数据流向与隐私",
        "anchor": "privacy"
      },
      {
        "label": "适合谁",
        "anchor": "who-should-use"
      },
      {
        "label": "限制与未解问题",
        "anchor": "limits"
      },
      {
        "label": "同类产品与替代方案",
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
            "text": "EverOS 是一个记忆层，让 AI 代理能从你电脑上的文件中回忆以往会话。"
          },
          {
            "type": "plain-terms",
            "text": "代理把对话发给一个小型本地服务器，模型提取要点，之后的检索再把它找回来。"
          }
        ],
        "items": [
          "维护情况：最近代码改动为 2026年12月24日，无需停更提示。",
          "存储：Markdown 文件加 SQLite 与 LanceDB 索引，无需外部数据库。",
          "接入：REST API、命令行、Python SDK、MCP 服务器以及多款编程代理插件。",
          "宣传的基准分数由厂商报告，并非本站测量。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "对话文本由你配置的模型端点处理。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 EverOS 之前",
        "content": "**先决定要配置哪些提供方，并避免把服务器暴露在开放网络中。**",
        "items": [
          "标题里不显眼的一点：[快速上手](https://github.com/EverMind-AI/EverOS/blob/main/QUICKSTART.md)只配置 LLM，这样使用的是关键词检索；向量和混合检索需要嵌入（以及重排序）提供方。",
          "额外费用与风险：默认端点为托管服务，记忆提取发生在本机之外，提供方可能收费。",
          "已知限制：服务器没有内置身份验证，监听 127.0.0.1；[安全政策](https://github.com/EverMind-AI/EverOS/blob/main/SECURITY.md)要求对外开放前先加自己的网关。",
          "替代方案：若偏好库形式或经 MCP 的纯 Markdown，可看 [Mem0](/zh/power-local-llm/mem0-review) 或 [Basic Memory](/zh/power-local-llm/basic-memory-review)。",
          "本页补充：把检索方式、默认提供方和原始输入日志放在一处说明。"
        ],
        "note": "查阅日期 2026年12月25日；PromptQuorum 未测试 EverOS。"
      },
      "overview": {
        "id": "what-is-everos",
        "title": "什么是 EverOS？",
        "content": [
          "**EverOS 自称是本地优先的代理长期记忆，可在 Claude Code、Codex、OpenClaw、Hermes 等工具之间共享。** 记忆以可读的 Markdown 存放在 `~/.everos/`。",
          "服务器从对话中提取事件片段、用户画像和可复用技能。厂商 EverMind 还销售云端版本。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**自托管无许可费；云端有免费和付费套餐。**"
        ],
        "columns": [
          "项目",
          "获取方式"
        ],
        "rows": [
          {
            "项目": "自托管（Python）",
            "获取方式": "`pip install everos && everos init`, `everos server start`"
          },
          {
            "项目": "供客户端使用的 MCP 服务器",
            "获取方式": "`uvx everos-mcp`"
          },
          {
            "项目": "EverOS Cloud",
            "获取方式": "[evermind.ai](https://evermind.ai/zh/everos-pricing)"
          },
          {
            "项目": "官方网站",
            "获取方式": "[evermind.ai/everos](https://evermind.ai/everos)"
          },
          {
            "项目": "源代码",
            "获取方式": "[GitHub](https://github.com/EverMind-AI/EverOS/blob/main/README.zh-CN.md)"
          },
          {
            "项目": "隐私政策",
            "获取方式": "[evermind.ai](https://evermind.ai/zh/privacy-policy)"
          }
        ],
        "note": "文档称 Windows 可原生运行或通过 WSL2 使用。"
      },
      "features": {
        "id": "key-features",
        "title": "来源中说明的功能",
        "content": [
          "**以下为项目声明，本站未做测试。**"
        ],
        "items": [
          "**检索。** 按配置的提供方使用关键词、向量和混合检索。",
          "**代理插件。** 多款编程代理一条命令接入，MCP 客户端使用 `everos-mcp`。",
          "**1.8.0 版。** 拒绝其他网站的浏览器页面访问，发布说明称检索更快。",
          "**基准。** 厂商称在自己的设置下 LoCoMo 得分 94.61%，LongMemEval 得分 94.00%。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**文件保存在你的磁盘上，但文本会发送到配置的模型端点。** 默认是托管提供方；使用本地端点则留在自己的硬件上。",
          "自 1.8.0 起，每个被接受的记忆添加请求还会写入原始输入日志，默认开启并保留 30 天；用会话 ID 调用 `/memory/delete` 可删除该会话的日志行。执行追踪为可选项，默认关闭。EverMind, Inc. 为其服务发布[隐私政策](https://evermind.ai/zh/privacy-policy)，并称一般从新加坡提供服务。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum 未检查网络流量。"
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "适合谁",
        "items": [
          "**开发者**：同时使用多个编程代理、希望共享记忆。",
          "**Python 用户**：偏好可读的 Markdown 而非托管记忆服务。",
          "**团队**：能自行运维网关和模型端点。"
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "限制与未解问题",
        "items": [
          "**设置。** 完整检索需要额外提供方。",
          "**访问控制。** 没有内置机制。",
          "**未关闭的反馈。** 用户报告过[某 SDK 封装丢失提问](https://github.com/EverMind-AI/EverOS/issues/905)以及[按星期的定时任务](https://github.com/EverMind-AI/EverOS/issues/887)问题。",
          "**版本。** 1.8.0 之后的新增内容仅在 main 分支。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "同类产品与替代方案",
        "columns": [
          "应用",
          "平台",
          "许可证",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[Mem0](/zh/power-local-llm/mem0-review)",
            "平台": "macOS / Windows / Linux / 自托管",
            "许可证": "Apache-2.0",
            "主要区别": "记忆库或自托管服务器；未配置时使用托管模型，遥测默认开启"
          },
          {
            "应用": "[agentmemory](/zh/power-local-llm/agentmemory-review)",
            "平台": "macOS / Windows / Linux / 自托管",
            "许可证": "Apache-2.0",
            "主要区别": "面向编程代理的本地记忆服务器，通过钩子记录提示和工具输出"
          },
          {
            "应用": "[Basic Memory](/zh/power-local-llm/basic-memory-review)",
            "平台": "macOS / Windows / Linux / Web",
            "许可证": "AGPL-3.0",
            "主要区别": "经 MCP 使用的 Markdown 知识记忆，可选付费云同步"
          }
        ],
        "note": "请到各项目页面确认许可证和行为；未做对比测试。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "EverOS 免费吗？",
            "a": "仓库采用 Apache 2.0。模型提供方和 EverOS Cloud 付费套餐可能收费。"
          },
          {
            "q": "可以离线使用吗？",
            "a": "仅当配置的所有模型端点都在本地运行时；默认端点为托管服务。"
          },
          {
            "q": "记忆存放在哪里？",
            "a": "以 Markdown 文件存放在 `~/.everos/`，用 SQLite 和 LanceDB 建索引。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "EverOS 适合想要跨代理共享的文件式记忆、并愿意做超出最低限度配置的开发者。需要语义检索就添加嵌入和重排序提供方，重视隐私就选本地端点，并让服务器只监听 localhost。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[EverOS README](https://github.com/EverMind-AI/EverOS#readme) — 功能、安装、提供方和基准",
          "[QUICKSTART](https://github.com/EverMind-AI/EverOS/blob/main/QUICKSTART.md) — 单密钥配置能做什么",
          "[Release v1.8.0](https://github.com/EverMind-AI/EverOS/releases/tag/v1.8.0) — 变更和输入日志",
          "[Security policy](https://github.com/EverMind-AI/EverOS/blob/main/SECURITY.md) — 网络暴露",
          "[EverMind privacy policy](https://evermind.ai/privacy-policy) — EverMind 如何处理数据",
          "[EverMind terms of service](https://evermind.ai/terms-of-service) — 适用法律"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Mem0](/zh/power-local-llm/mem0-review) — 记忆库或自托管服务器；未配置时使用托管模型，遥测默认开启。",
          "[agentmemory](/zh/power-local-llm/agentmemory-review) — 面向编程代理的本地记忆服务器，通过钩子记录提示和工具输出。",
          "[Basic Memory](/zh/power-local-llm/basic-memory-review) — 经 MCP 使用的 Markdown 知识记忆，可选付费云同步。",
          "[本地 LLM 软件目录](/zh/directory) — 本地 AI 工具的完整目录。"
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
    "title": "مراجعة EverOS: مفتاح LLM واحد يعني بحثاً بالكلمات",
    "seoTitle": "مراجعة EverOS: مفتاح LLM واحد يعني بحثاً بالكلمات",
    "intro": "EverOS خادم ذاكرة لوكلاء الذكاء الاصطناعي بترخيص Apache 2.0 يحفظ الذكريات في ملفات Markdown. تستند هذه المراجعة إلى [ملف README](https://github.com/EverMind-AI/EverOS) ودليل البدء السريع وملاحظات الإصدار وسياسات EverMind، واطُّلع عليها في 25 ديسمبر 2026. لم تثبّت PromptQuorum البرنامج ولم تختبره.",
    "metaDescription": "يحفظ EverOS ذاكرة الوكلاء بصيغة Markdown على جهازك. بمفتاح LLM وحده يبحث بالكلمات المفتاحية، والبحث الدلالي يحتاج إلى مزوّدين إضافيين.",
    "twitterDescription": "مراجعة EverOS: ذاكرة محلية لوكلاء الذكاء الاصطناعي. بمفتاح LLM وحده يكون البحث بالكلمات، والبحث المتجهي يحتاج إلى إعداد إضافي.",
    "audience": "للمطوّرين الذين يريدون أن تتذكر وكلاء البرمجة ما جرى بين الجلسات، ويقررون بأنفسهم أي مزوّدي النماذج يرى المحادثات.",
    "readTime": "7 دقائق للقراءة",
    "educationalLevel": "Advanced",
    "affiliateDisclosure": false,
    "primaryTerm": "ذاكرة وكلاء everos",
    "targetKeywords": [
      "ذاكرة وكلاء everos",
      "مراجعة everos",
      "evermind everos",
      "everos ollama",
      "خادم ذاكرة محلي للوكلاء"
    ],
    "current_models_mentioned": [
      "Qwen",
      "Gemini",
      "GPT-4.1 mini"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**EverOS خدمة محلية من EverMind تحوّل محادثات الوكلاء إلى ذاكرة Markdown مع فهرس محلي قابل للبحث.** **يكفي مفتاح LLM واحد للبدء، لكن هذا الإعداد يبحث بالكلمات المفتاحية فقط.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يعمل EverOS مع نماذج محلية؟",
        "answer": "يقول ملف README إنه يعمل مع أي مزوّد متوافق مع OpenAI أو مع Ollama. والإعداد الافتراضي يشير إلى خدمات مستضافة عبر OpenRouter وDeepInfra.",
        "bullets": [
          "الإصدار 1.8.0 بتاريخ 25 نوفمبر 2026، وآخر تعديل للشيفرة 24 ديسمبر 2026.",
          "ترخيص Apache 2.0.",
          "يتطلب Python 3.12 أو أحدث.",
          "توجد أيضاً خدمة EverOS Cloud المستضافة."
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
        "label": "قبل تثبيت EverOS",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو EverOS؟",
        "anchor": "what-is-everos"
      },
      {
        "label": "طريقة الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "الميزات المذكورة في المصادر",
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
        "label": "الحدود والأسئلة المفتوحة",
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
            "text": "EverOS طبقة ذاكرة تتيح لوكلاء الذكاء الاصطناعي استرجاع الجلسات السابقة من ملفات على جهازك."
          },
          {
            "type": "plain-terms",
            "text": "يرسل الوكيل المحادثات إلى خادم محلي صغير، فيستخلص نموذج المهم، وتستعيده عمليات البحث لاحقاً."
          }
        ],
        "items": [
          "الصيانة: آخر تعديل للشيفرة بتاريخ 24 ديسمبر 2026، فلا حاجة إلى تحذير من توقف المشروع.",
          "التخزين: ملفات Markdown مع فهرس SQLite وLanceDB دون قاعدة بيانات خارجية.",
          "الاتصال: واجهة REST وسطر الأوامر وحزمة Python وخادم MCP وإضافات لعدة وكلاء برمجة.",
          "أرقام الاختبارات المعيارية المبرزة يعلنها المطوّر، وليست من قياسنا."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "يعالج نصَّ المحادثات ما تضبطه من نقاط اتصال النماذج."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت EverOS",
        "content": "**حدّد المزوّدين الذين ستضبطهم وأبعد الخادم عن الشبكات المفتوحة.**",
        "items": [
          "ما لا يبرزه العنوان: [دليل البدء السريع](https://github.com/EverMind-AI/EverOS/blob/main/QUICKSTART.md) يضبط نموذجاً لغوياً فقط، وعندئذ يكون البحث بالكلمات المفتاحية؛ والبحث المتجهي والهجين يحتاج إلى مزوّد للتضمين (ولإعادة الترتيب).",
          "تكلفة أو مخاطرة إضافية: نقاط الاتصال الافتراضية مستضافة، فيتم الاستخلاص خارج جهازك وقد يفرض المزوّدون رسوماً.",
          "قيد معروف: لا يملك الخادم مصادقة مدمجة ويستمع على 127.0.0.1، وتطلب [سياسة الأمان](https://github.com/EverMind-AI/EverOS/blob/main/SECURITY.md) وضع بوابة خاصة بك قبل كشفه.",
          "البدائل: [Mem0](/ar/power-local-llm/mem0-review) أو [Basic Memory](/ar/power-local-llm/basic-memory-review) إن فضّلت مكتبة أو Markdown بسيطاً عبر MCP.",
          "ما تضيفه هذه الصفحة: أنماط البحث والمزوّدون الافتراضيون وسجل المدخلات في مكان واحد."
        ],
        "note": "اطُّلع على المصادر في 25 ديسمبر 2026، ولم تختبر PromptQuorum برنامج EverOS."
      },
      "overview": {
        "id": "what-is-everos",
        "title": "ما هو EverOS؟",
        "content": [
          "**يصف EverOS نفسه بأنه ذاكرة طويلة الأمد محلية أولاً للوكلاء، مشتركة بين أدوات مثل Claude Code وCodex وOpenClaw وHermes.** وتُحفظ الذكريات بصيغة Markdown مقروءة في `~/.everos/`.",
          "يستخلص الخادم من المحادثات الوقائع وملفات المستخدمين والمهارات القابلة لإعادة الاستخدام. وتبيع الشركة EverMind أيضاً نسخة سحابية."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طريقة الحصول عليه",
        "content": [
          "**الاستضافة الذاتية بلا رسوم ترخيص، وللسحابة خطط مجانية ومدفوعة.**"
        ],
        "columns": [
          "الخيار",
          "طريقة الحصول عليه"
        ],
        "rows": [
          {
            "الخيار": "استضافة ذاتية (Python)",
            "طريقة الحصول عليه": "`pip install everos && everos init`, `everos server start`"
          },
          {
            "الخيار": "خادم MCP للعملاء",
            "طريقة الحصول عليه": "`uvx everos-mcp`"
          },
          {
            "الخيار": "EverOS Cloud",
            "طريقة الحصول عليه": "[evermind.ai](https://evermind.ai/everos-pricing)"
          },
          {
            "الخيار": "الموقع الرسمي",
            "طريقة الحصول عليه": "[evermind.ai/everos](https://evermind.ai/everos)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "طريقة الحصول عليه": "[GitHub](https://github.com/EverMind-AI/EverOS)"
          },
          {
            "الخيار": "سياسة الخصوصية",
            "طريقة الحصول عليه": "[evermind.ai](https://evermind.ai/privacy-policy)"
          }
        ],
        "note": "يذكر التوثيق أنه يعمل على Windows مباشرة أو عبر WSL2."
      },
      "features": {
        "id": "key-features",
        "title": "الميزات المذكورة في المصادر",
        "content": [
          "**كما يعلنها المشروع، ولم يُختبر أي منها هنا.**"
        ],
        "items": [
          "**البحث.** بالكلمات أو المتجهات أو الهجين بحسب المزوّدين المضبوطين.",
          "**إضافات الوكلاء.** إعداد بأمر واحد لعدة وكلاء برمجة، و`everos-mcp` لعملاء MCP.",
          "**الإصدار 1.8.0.** يرفض صفحات المتصفح من مواقع أخرى، وتقول ملاحظات الإصدار إن البحث صار أسرع.",
          "**الاختبارات المعيارية.** يعلن المطوّر 94.61% في LoCoMo و94.00% في LongMemEval بإعداده الخاص."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والخصوصية",
        "content": [
          "**تبقى الملفات على قرصك، لكن النص يُرسل إلى نقاط اتصال النماذج المضبوطة.** وهي افتراضياً مزوّدون مستضافون، أما النقاط المحلية فتبقيه على عتادك.",
          "منذ الإصدار 1.8.0 يُكتب كل طلب إضافة ذاكرة مقبول في سجل خام أيضاً، مفعّل افتراضياً ويُحفظ 30 يوماً، ويحذف `/memory/delete` مع معرّف الجلسة أسطر سجل تلك الجلسة. تتبّع التنفيذ اختياري ومعطّل افتراضياً. وتنشر EverMind, Inc. [سياسة خصوصية](https://evermind.ai/privacy-policy) لخدماتها وتقول إنها تقدّمها عموماً من سنغافورة."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "لم تفحص PromptQuorum حركة الشبكة."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "لمن يناسب",
        "items": [
          "**المطوّرون** الذين يشغّلون عدة وكلاء برمجة ويريدون ذاكرة مشتركة.",
          "**مستخدمو Python** الذين يفضّلون Markdown مقروءاً على خدمة مستضافة.",
          "**الفرق** القادرة على تشغيل بوابتها ونقاط نماذجها."
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "الحدود والأسئلة المفتوحة",
        "items": [
          "**الإعداد.** يحتاج البحث الكامل إلى مزوّدين إضافيين.",
          "**التحكم في الوصول.** لا يوجد مدمج.",
          "**بلاغات مفتوحة.** أبلغ مستخدمون عن [ضياع سؤال في أحد أغلفة SDK](https://github.com/EverMind-AI/EverOS/issues/905) وعن [جداول أيام الأسبوع](https://github.com/EverMind-AI/EverOS/issues/887).",
          "**الإصدارات.** ما أضيف بعد 1.8.0 موجود في الفرع الرئيسي فقط."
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
          "الفرق الرئيسي"
        ],
        "rows": [
          {
            "التطبيق": "[Mem0](/ar/power-local-llm/mem0-review)",
            "المنصات": "macOS / Windows / Linux / استضافة ذاتية",
            "الترخيص": "Apache-2.0",
            "الفرق الرئيسي": "مكتبة ذاكرة أو خادم ذاتي الاستضافة؛ يستخدم نموذجاً مستضافاً ما لم يُضبط غير ذلك وقياس الاستخدام مفعّل افتراضياً"
          },
          {
            "التطبيق": "[agentmemory](/ar/power-local-llm/agentmemory-review)",
            "المنصات": "macOS / Windows / Linux / استضافة ذاتية",
            "الترخيص": "Apache-2.0",
            "الفرق الرئيسي": "خادم ذاكرة محلي لوكلاء البرمجة يسجّل الأوامر ومخرجات الأدوات عبر الخطّافات"
          },
          {
            "التطبيق": "[Basic Memory](/ar/power-local-llm/basic-memory-review)",
            "المنصات": "macOS / Windows / Linux / Web",
            "الترخيص": "AGPL-3.0",
            "الفرق الرئيسي": "ذاكرة معرفية بصيغة Markdown عبر MCP مع مزامنة سحابية مدفوعة اختيارية"
          }
        ],
        "note": "تحقّق من الترخيص والسلوك في صفحة كل مشروع؛ لم تُجرَ مقارنة باختبار."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل EverOS مجاني؟",
            "a": "المستودع بترخيص Apache 2.0. وقد يكلّف مزوّدو النماذج وخطط EverOS Cloud المدفوعة مالاً."
          },
          {
            "q": "هل يعمل دون إنترنت؟",
            "a": "فقط إذا كانت كل نقاط النماذج المضبوطة محلية، والافتراضية مستضافة."
          },
          {
            "q": "أين تُحفظ الذكريات؟",
            "a": "في ملفات Markdown داخل `~/.everos/` مفهرسة بواسطة SQLite وLanceDB."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يناسب EverOS المطوّرين الذين يريدون ذاكرة قائمة على الملفات مشتركة بين الوكلاء ولا يمانعون إعداداً يتجاوز الحد الأدنى. أضف مزوّدي التضمين وإعادة الترتيب إن كان البحث الدلالي مهماً، واختر نقاطاً محلية إن كانت الخصوصية مهمة، وأبقِ الخادم على localhost."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[EverOS README](https://github.com/EverMind-AI/EverOS#readme) — الميزات والتثبيت والمزوّدون والاختبارات المعيارية",
          "[QUICKSTART](https://github.com/EverMind-AI/EverOS/blob/main/QUICKSTART.md) — ما يقدّمه إعداد المفتاح الواحد",
          "[Release v1.8.0](https://github.com/EverMind-AI/EverOS/releases/tag/v1.8.0) — التغييرات وسجل المدخلات",
          "[Security policy](https://github.com/EverMind-AI/EverOS/blob/main/SECURITY.md) — كشف الشبكة",
          "[EverMind privacy policy](https://evermind.ai/privacy-policy) — كيف تتعامل EverMind مع البيانات",
          "[EverMind terms of service](https://evermind.ai/terms-of-service) — القانون الواجب التطبيق"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[Mem0](/ar/power-local-llm/mem0-review) — مكتبة ذاكرة أو خادم ذاتي الاستضافة؛ يستخدم نموذجاً مستضافاً ما لم يُضبط غير ذلك وقياس الاستخدام مفعّل افتراضياً.",
          "[agentmemory](/ar/power-local-llm/agentmemory-review) — خادم ذاكرة محلي لوكلاء البرمجة يسجّل الأوامر ومخرجات الأدوات عبر الخطّافات.",
          "[Basic Memory](/ar/power-local-llm/basic-memory-review) — ذاكرة معرفية بصيغة Markdown عبر MCP مع مزامنة سحابية مدفوعة اختيارية.",
          "[دليل برامج النماذج اللغوية المحلية](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي."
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
    "title": "EverOS 리뷰: LLM 키만으론 키워드 검색입니다",
    "seoTitle": "EverOS 리뷰: LLM 키만으론 키워드 검색입니다",
    "intro": "EverOS는 기억을 Markdown 파일로 보관하는 Apache 2.0 라이선스의 AI 에이전트용 메모리 서버입니다. 이 리뷰는 2026년 12월 25일에 확인한 [README](https://github.com/EverMind-AI/EverOS), 빠른 시작, 릴리스 노트, EverMind 정책을 바탕으로 합니다. PromptQuorum은 설치하거나 시험하지 않았습니다.",
    "metaDescription": "EverOS는 에이전트 기억을 내 컴퓨터에 Markdown으로 저장합니다. LLM 키만 설정하면 키워드 검색이며, 의미 검색에는 추가 공급자가 필요합니다.",
    "twitterDescription": "EverOS 리뷰: AI 에이전트용 로컬 기억. LLM 키만 있으면 키워드 검색이며 벡터 검색은 추가 설정이 필요합니다.",
    "audience": "코딩 에이전트가 세션을 넘어 기억하길 원하고, 어느 모델 공급자에게 대화를 보낼지 직접 정하려는 개발자에게 맞습니다.",
    "readTime": "7분 읽기",
    "educationalLevel": "Advanced",
    "affiliateDisclosure": false,
    "primaryTerm": "everos 에이전트 기억",
    "targetKeywords": [
      "everos 에이전트 기억",
      "everos 리뷰",
      "evermind everos",
      "everos ollama",
      "로컬 에이전트 메모리 서버"
    ],
    "current_models_mentioned": [
      "Qwen",
      "Gemini",
      "GPT-4.1 mini"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**EverOS는 EverMind의 로컬 서비스로, 에이전트 대화를 검색 가능한 로컬 색인이 있는 Markdown 기억으로 바꿉니다.** **LLM 키 하나로 시작할 수 있지만 그 설정은 키워드 검색만 합니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "EverOS는 로컬 모델로 실행할 수 있나요?",
        "answer": "README에 따르면 OpenAI 호환 공급자나 Ollama에서 동작합니다. 기본 설정은 OpenRouter와 DeepInfra를 통한 호스팅 서비스를 가리킵니다.",
        "bullets": [
          "버전 1.8.0은 2026년 11월 25일 공개, 최근 코드 변경은 2026년 12월 24일.",
          "Apache 2.0 라이선스.",
          "Python 3.12 이상이 필요합니다.",
          "별도로 호스팅형 EverOS Cloud가 있습니다."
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
        "label": "EverOS 설치 전에",
        "anchor": "before-you-install"
      },
      {
        "label": "EverOS란 무엇입니까?",
        "anchor": "what-is-everos"
      },
      {
        "label": "받는 방법",
        "anchor": "get-it"
      },
      {
        "label": "출처에 명시된 기능",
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
        "label": "한계와 미확인 사항",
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
            "text": "EverOS는 AI 에이전트가 내 컴퓨터의 파일에서 이전 세션을 떠올리게 하는 기억 계층입니다."
          },
          {
            "type": "plain-terms",
            "text": "에이전트가 대화를 작은 로컬 서버로 보내면 모델이 중요한 내용을 뽑고, 나중의 검색이 다시 꺼냅니다."
          }
        ],
        "items": [
          "유지 관리: 최근 코드 변경은 2026년 12월 24일이므로 방치 경고는 해당되지 않습니다.",
          "저장: Markdown 파일과 SQLite·LanceDB 색인, 외부 데이터베이스 불필요.",
          "연결: REST API, 명령줄, Python SDK, MCP 서버, 여러 코딩 에이전트용 플러그인.",
          "강조된 벤치마크 점수는 개발사 보고이며 저희 측정이 아닙니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "대화 내용은 설정한 모델 엔드포인트에서 처리됩니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "EverOS 설치 전에",
        "content": "**어떤 공급자를 설정할지 정하고 서버를 외부 네트워크에 노출하지 마세요.**",
        "items": [
          "눈에 띄지 않는 점: [빠른 시작](https://github.com/EverMind-AI/EverOS/blob/main/QUICKSTART.md)은 LLM만 설정하며 이 경우 키워드 검색입니다. 벡터·하이브리드 검색에는 임베딩(및 재순위화) 공급자가 필요합니다.",
          "추가 비용과 위험: 기본 엔드포인트는 호스팅 서비스라서 추출이 내 컴퓨터 밖에서 이뤄지고 공급자가 과금할 수 있습니다.",
          "알려진 한계: 서버에는 자체 인증이 없고 127.0.0.1에서 대기합니다. [보안 정책](https://github.com/EverMind-AI/EverOS/blob/main/SECURITY.md)은 외부 공개 전에 직접 게이트웨이를 두라고 요구합니다.",
          "대안: 라이브러리형이나 MCP를 통한 단순 Markdown을 원하면 [Mem0](/ko/power-local-llm/mem0-review) 또는 [Basic Memory](/ko/power-local-llm/basic-memory-review)가 있습니다.",
          "이 페이지가 더하는 점: 검색 방식, 기본 공급자, 원본 입력 로그를 한곳에 정리했습니다."
        ],
        "note": "2026년 12월 25일에 확인했으며, PromptQuorum은 EverOS를 시험하지 않았습니다."
      },
      "overview": {
        "id": "what-is-everos",
        "title": "EverOS란 무엇입니까?",
        "content": [
          "**EverOS는 Claude Code, Codex, OpenClaw, Hermes 같은 도구가 함께 쓰는 로컬 우선 장기 기억이라고 소개합니다.** 기억은 `~/.everos/`에 읽을 수 있는 Markdown으로 저장됩니다.",
          "서버는 대화에서 에피소드, 사용자 프로필, 재사용 가능한 스킬을 추출합니다. 개발사 EverMind는 클라우드 버전도 판매합니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": [
          "**셀프 호스팅은 라이선스 비용이 없고 클라우드는 무료와 유료 요금제가 있습니다.**"
        ],
        "columns": [
          "항목",
          "받는 방법"
        ],
        "rows": [
          {
            "항목": "셀프 호스팅 (Python)",
            "받는 방법": "`pip install everos && everos init`, `everos server start`"
          },
          {
            "항목": "클라이언트용 MCP 서버",
            "받는 방법": "`uvx everos-mcp`"
          },
          {
            "항목": "EverOS Cloud",
            "받는 방법": "[evermind.ai](https://evermind.ai/everos-pricing)"
          },
          {
            "항목": "공식 웹사이트",
            "받는 방법": "[evermind.ai/everos](https://evermind.ai/everos)"
          },
          {
            "항목": "소스 코드",
            "받는 방법": "[GitHub](https://github.com/EverMind-AI/EverOS)"
          },
          {
            "항목": "개인정보 처리방침",
            "받는 방법": "[evermind.ai](https://evermind.ai/privacy-policy)"
          }
        ],
        "note": "문서에 따르면 Windows에서 직접 또는 WSL2로 실행할 수 있습니다."
      },
      "features": {
        "id": "key-features",
        "title": "출처에 명시된 기능",
        "content": [
          "**프로젝트가 밝힌 내용이며 여기서 시험하지 않았습니다.**"
        ],
        "items": [
          "**검색.** 설정한 공급자에 따라 키워드, 벡터, 하이브리드 검색을 씁니다.",
          "**에이전트 플러그인.** 여러 코딩 에이전트를 명령 하나로 설정하며, MCP 클라이언트는 `everos-mcp`를 씁니다.",
          "**버전 1.8.0.** 다른 사이트의 브라우저 페이지를 거부하고, 릴리스 노트에 따르면 검색이 빨라졌습니다.",
          "**벤치마크.** 개발사는 자체 구성에서 LoCoMo 94.61%, LongMemEval 94.00%를 보고합니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**파일은 내 디스크에 남지만 내용은 설정한 모델 엔드포인트로 전송됩니다.** 기본값은 호스팅 공급자이며 로컬 엔드포인트를 쓰면 내 장비에 머뭅니다.",
          "1.8.0부터 수락된 기억 추가 요청은 원본 입력 로그에도 기록되며 기본으로 켜져 있고 30일 보관됩니다. 세션 ID를 지정한 `/memory/delete`로 해당 세션의 로그 줄을 지울 수 있습니다. 실행 추적은 선택 사항이며 기본은 꺼짐입니다. EverMind, Inc.는 서비스용 [개인정보 처리방침](https://evermind.ai/privacy-policy)을 게시하며 일반적으로 싱가포르에서 제공한다고 밝힙니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum은 네트워크 트래픽을 조사하지 않았습니다."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "적합한 사용자",
        "items": [
          "**개발자**: 여러 코딩 에이전트가 하나의 기억을 공유하길 원할 때.",
          "**Python 사용자**: 호스팅 서비스보다 읽을 수 있는 Markdown을 선호할 때.",
          "**팀**: 게이트웨이와 모델 엔드포인트를 직접 운영할 수 있을 때."
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "한계와 미확인 사항",
        "items": [
          "**설정.** 전체 검색에는 추가 공급자가 필요합니다.",
          "**접근 제어.** 내장 기능이 없습니다.",
          "**열린 보고.** 사용자가 [SDK 래퍼에서 질문이 누락되는 문제](https://github.com/EverMind-AI/EverOS/issues/905)와 [요일 지정 일정](https://github.com/EverMind-AI/EverOS/issues/887)을 보고했습니다.",
          "**버전.** 1.8.0 이후에 추가된 내용은 main 브랜치에만 있습니다."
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
          "주요 차이"
        ],
        "rows": [
          {
            "앱": "[Mem0](/ko/power-local-llm/mem0-review)",
            "플랫폼": "macOS / Windows / Linux / 셀프 호스팅",
            "라이선스": "Apache-2.0",
            "주요 차이": "기억 라이브러리 또는 셀프 호스팅 서버. 설정하지 않으면 호스팅 모델을 쓰고 텔레메트리가 기본으로 켜져 있음"
          },
          {
            "앱": "[agentmemory](/ko/power-local-llm/agentmemory-review)",
            "플랫폼": "macOS / Windows / Linux / 셀프 호스팅",
            "라이선스": "Apache-2.0",
            "주요 차이": "훅으로 프롬프트와 도구 출력을 기록하는 코딩 에이전트용 로컬 기억 서버"
          },
          {
            "앱": "[Basic Memory](/ko/power-local-llm/basic-memory-review)",
            "플랫폼": "macOS / Windows / Linux / Web",
            "라이선스": "AGPL-3.0",
            "주요 차이": "MCP를 통한 Markdown 지식 기억. 유료 클라우드 동기화는 선택"
          }
        ],
        "note": "라이선스와 동작은 각 프로젝트 페이지에서 확인하세요. 비교 시험은 하지 않았습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "EverOS는 무료인가요?",
            "a": "저장소는 Apache 2.0입니다. 모델 공급자와 EverOS Cloud 유료 요금제는 비용이 들 수 있습니다."
          },
          {
            "q": "오프라인에서 되나요?",
            "a": "설정한 모든 모델 엔드포인트가 로컬일 때만 가능합니다. 기본값은 호스팅입니다."
          },
          {
            "q": "기억은 어디에 저장되나요?",
            "a": "`~/.everos/`의 Markdown 파일이며 SQLite와 LanceDB로 색인합니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "총평",
        "content": "EverOS는 에이전트가 함께 쓰는 파일 기반 기억을 원하고 최소 설정 이상을 감수할 개발자에게 맞습니다. 의미 검색이 중요하면 임베딩과 재순위화 공급자를 추가하고, 개인정보가 중요하면 로컬 엔드포인트를 고르며, 서버는 localhost에 두세요."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[EverOS README](https://github.com/EverMind-AI/EverOS#readme) — 기능, 설치, 공급자, 벤치마크",
          "[QUICKSTART](https://github.com/EverMind-AI/EverOS/blob/main/QUICKSTART.md) — 키 하나 설정의 동작",
          "[Release v1.8.0](https://github.com/EverMind-AI/EverOS/releases/tag/v1.8.0) — 변경 사항과 입력 로그",
          "[Security policy](https://github.com/EverMind-AI/EverOS/blob/main/SECURITY.md) — 네트워크 노출",
          "[EverMind privacy policy](https://evermind.ai/privacy-policy) — EverMind의 데이터 처리",
          "[EverMind terms of service](https://evermind.ai/terms-of-service) — 준거법"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Mem0](/ko/power-local-llm/mem0-review) — 기억 라이브러리 또는 셀프 호스팅 서버. 설정하지 않으면 호스팅 모델을 쓰고 텔레메트리가 기본으로 켜져 있음.",
          "[agentmemory](/ko/power-local-llm/agentmemory-review) — 훅으로 프롬프트와 도구 출력을 기록하는 코딩 에이전트용 로컬 기억 서버.",
          "[Basic Memory](/ko/power-local-llm/basic-memory-review) — MCP를 통한 Markdown 지식 기억. 유료 클라우드 동기화는 선택.",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록."
        ]
      }
    }
  },
}
