// WeKnora Review: self-hosted document Q&A, agents and wiki from Tencent
// Slug: weknora-review
// Facts read 2026-12-22 from weknora.weixin.qq.com (home, installation and configuration docs) and github.com/Tencent/WeKnora (README, LICENSE, docs/LITE.md, GitHub API, releases, commits). Not hands-on tested, no network capture.
// Stale-project warning is OFF (newest commit 2026-12-22, release v0.9.1 on 2026-11-24). No HQ flag: no privacy policy, imprint or terms page naming a country was found.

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
    heroImage: "/images/weknora-review-hero-en.webp",
    title: "WeKnora Review: Self-Hosted Document Q&A, Agents and Wiki from Tencent",
    seoTitle: "WeKnora Review: Self-Hosted Document Q&A with Ollama",
    intro: "WeKnora is Tencent’s open-source platform that answers questions about your documents with cited sources, runs agents and builds a wiki from the same knowledge bases. You host it yourself and can connect a local model through Ollama. This review covers installation, the local model setup, what goes online and what to compare.",
    metaDescription: "WeKnora is an MIT-licensed, self-hosted platform from Tencent for document Q&A with citations, agents and a wiki. Setup with Ollama, data flow and limits.",
    twitterDescription: "WeKnora is an MIT-licensed, self-hosted platform from Tencent for document Q&A with citations, agents and a wiki. Setup with Ollama, data flow and limits.",
    audience: "Teams and self-hosters who want cited answers from their own documents and can run Docker, and who need to know what stays local.",
    readTime: "5 min read",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "weknora review",
    targetKeywords: [
      "weknora review",
      "weknora ollama",
      "weknora self hosted",
      "tencent open source rag",
      "private document q&a"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**WeKnora is Tencent’s self-hosted knowledge platform that turns one set of documents into cited answers, a reasoning agent and an automatically built wiki, with local or cloud models.** It bundles no model, so documents stay local only if you connect a local one such as Ollama.",
    quickAnswerTop: {
      en: {
        question: "Can WeKnora run entirely on local models?",
        answer: "Yes. The same knowledge bases serve cited answers, agents and a wiki, and the documentation names Ollama as the local option and describes a Lite single-binary build that stores data locally. Any cloud model vendor you add receives the questions and passages sent to it.",
        bullets: [
          "MIT licence, free to self-host.",
          "Docker Compose, Helm or a Lite single binary; no desktop installer is published yet.",
          "The standard install starts at 4 CPU cores and 8 GB of RAM, not counting model weights."
        ],
        updatedDate: "2026-12-22"
      }
    },
    toc: [
      {
        label: "Quick Answer",
        anchor: "quick-answer"
      },
      {
        label: "Get WeKnora",
        anchor: "get-it"
      },
      {
        label: "At a Glance",
        anchor: "at-a-glance"
      },
      {
        label: "What It Does",
        anchor: "what-is-weknora"
      },
      {
        label: "Hardware Requirements",
        anchor: "hardware-requirements"
      },
      {
        label: "Local Model Setup",
        anchor: "local-setup"
      },
      {
        label: "How to Set Up WeKnora",
        anchor: "setup"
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
        label: "Privacy and Limits",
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
            text: "WeKnora is an open-source knowledge platform that answers questions about your documents, runs agents and builds a wiki."
          },
          {
            type: "plain-terms",
            text: "You upload files or connect sources, ask questions and get answers that cite the passages they came from."
          }
        ],
        items: [
          "Reads PDF, Word, PowerPoint, Excel, CSV, Markdown, HTML, EPUB, images and more.",
          "Syncs sources such as Feishu, Confluence, GitLab, Notion, Yuque and RSS.",
          "Includes agents with skills in a sandbox, a built-in MCP server and a REST API.",
          "Version 0.9.3 was [released](https://github.com/Tencent/WeKnora/releases/tag/v0.9.3) on 25 December 2026, and the repository had commits on 1 January 2027.",
          "The interface comes in Chinese, English, Japanese, Korean and Russian."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum has not hands-on tested WeKnora. This review rests on the repository and the documentation."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get WeKnora",
        content: [
          "**Clone the repository, copy `.env.example` to `.env`, then run `docker compose pull` and `docker compose up -d`; the web interface opens at `http://localhost`.**"
        ],
        columns: [
          "Item",
          "Link"
        ],
        rows: [
          {
            Item: "Website",
            Link: "[weknora.weixin.qq.com](https://weknora.weixin.qq.com)"
          },
          {
            Item: "Source code",
            Link: "[WeKnora on GitHub](https://github.com/Tencent/WeKnora)"
          },
          {
            Item: "Documentation",
            Link: "[Product documentation](https://weknora.weixin.qq.com/docs/)"
          },
          {
            Item: "Installation guide",
            Link: "[Installation and requirements](https://weknora.weixin.qq.com/docs/01-getting-started/02-installation)"
          },
          {
            Item: "Hosted option",
            Link: "[WeChat Dialog Open Platform](https://chatbot.weixin.qq.com)"
          }
        ],
        note: "A terminal with Docker, Docker Compose and Git is required. The Releases page carries no download files and the README says the desktop app has no published installer yet. Generate `JWT_SECRET` and `SYSTEM_AES_KEY` before the first start and keep them for upgrades."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "At a Glance",
        columns: [
          "Attribute",
          "WeKnora"
        ],
        rows: [
          {
            Attribute: "Version",
            WeKnora: "0.9.3"
          },
          {
            Attribute: "Last updated",
            WeKnora: "1 January 2027"
          },
          {
            Attribute: "Licence",
            WeKnora: "MIT (third-party components excepted)"
          },
          {
            Attribute: "Platform",
            WeKnora: "Self-hosted: Docker Compose, Kubernetes (Helm), Lite binary"
          },
          {
            Attribute: "Local models",
            WeKnora: "Ollama and OpenAI-compatible APIs"
          },
          {
            Attribute: "Price",
            WeKnora: "Free to self-host"
          },
          {
            Attribute: "Maintainer",
            WeKnora: "Tencent (open-source project)"
          }
        ]
      },
      whatIs: {
        id: "what-is-weknora",
        title: "What WeKnora Does",
        content: [
          "**WeKnora turns documents into knowledge bases that you can search, question and keep up to date.** Quick Q&A answers from the knowledge base and cites the sources used; smart reasoning runs an agent that plans steps, reads documents and calls tools and skills.",
          "A wiki mode extracts people, products and concepts into linked pages with source citations, and pages can be edited and rolled back.",
          "Retrieval combines keyword and vector search with reranking, on PostgreSQL with pgvector or on stores such as Elasticsearch, Milvus, Weaviate and Qdrant.",
          "Questions can also come through chat apps such as WeCom, Feishu, Slack and Telegram, a website widget, the command line or MCP clients such as Cursor (now Grok Build) and Claude.",
          "Version 0.9.3 adds model usage budgets with fallback models, stops agents from looping on failing tool calls, lets you resume unfinished wiki builds and imports WPS files, per the [release notes](https://github.com/Tencent/WeKnora/releases/tag/v0.9.3)."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Hardware Requirements",
        content: [
          "**The [installation guide](https://github.com/Tencent/WeKnora/blob/main/website-docs/01-getting-started/02-installation.md) (in Chinese) suggests at least 4 CPU cores and 8 GB of RAM for the standard Docker install.**"
        ],
        items: [
          "Docker 20.10 or newer with Docker Compose v2.",
          "The 8 GB does not include Ollama model weights.",
          "Optional components such as Milvus, OpenSearch or Langfuse need more memory.",
          "Disk space depends on the size of your knowledge bases.",
          "Kubernetes installs need version 1.25 or newer."
        ]
      },
      details: {
        id: "local-setup",
        title: "Local Model Setup with Ollama",
        content: [
          "**Start Ollama first, then add it as a model provider in WeKnora.** The configuration guide covers the Ollama embedding model name, `OLLAMA_BASE_URL` and memory notes."
        ],
        columns: [
          "Setting",
          "Purpose"
        ],
        rows: [
          {
            Setting: "`ollama serve`",
            Purpose: "Starts the local model runtime before WeKnora"
          },
          {
            Setting: "`OLLAMA_BASE_URL`",
            Purpose: "Where your Ollama server answers; the docs name `http://host.docker.internal:11434` as the default"
          },
          {
            Setting: "`OLLAMA_OPTIONAL=true`",
            Purpose: "A missing Ollama only warns instead of stopping the start"
          },
          {
            Setting: "Embedding model",
            Purpose: "Chosen in the configuration; Ollama is among the listed embedding options"
          },
          {
            Setting: "Lite build",
            Purpose: "Single binary with SQLite and an in-memory queue, no separate database"
          }
        ]
      },
      setup: {
        id: "setup",
        title: "How to Set Up WeKnora",
        content: [
          "**The order follows the README and the [installation guide](https://github.com/Tencent/WeKnora/blob/main/website-docs/01-getting-started/02-installation.md).**"
        ],
        numberedItems: [
          "Install Docker, Docker Compose and Git.",
          "Run `git clone https://github.com/Tencent/WeKnora.git` and `cd WeKnora`.",
          "Copy `.env.example` to `.env` and set the database and Redis passwords, `JWT_SECRET` and a 32-byte `SYSTEM_AES_KEY`.",
          "For local models, start Ollama first.",
          "Run `docker compose pull`, then `docker compose up -d`.",
          "Open `http://localhost`, register and add your model and first knowledge base."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Usage Examples",
        items: [
          "**Ask with citations.** Upload files to a knowledge base and ask in Quick Q&A; the answer names its sources.",
          "**Multi-step work.** Use smart reasoning to let an agent search, read documents and call tools.",
          "**Build a wiki.** Enable the wiki mode to get linked pages about people, products and concepts, with rollback.",
          "**From the terminal.** With the [CLI](https://github.com/Tencent/WeKnora/blob/main/cli/README.md): `weknora doc upload notes.md`, then `weknora chat \"summarise the design doc\"`."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        items: [
          "**Changing `SYSTEM_AES_KEY` on upgrade.** Stored credentials can then no longer be decrypted.",
          "**Running only `docker compose up -d` to upgrade.** It reuses cached images; run `docker compose pull` first.",
          "**Using `docker compose restart` after editing `.env`.** It does not reload the variables; recreate the container with `docker compose up -d`.",
          "**Running `docker compose down -v`.** The `-v` also deletes the data volumes.",
          "**Upgrading without a backup.** Before moving to 0.9.3, back up the database, files and keys; the `database_query` tool was removed."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Privacy and Limits",
        content: [
          "**Self-hosting keeps documents on your server only if the models and tools you connect are local too.**"
        ],
        items: [
          "Cloud model vendors you add (the product lists 31, including OpenAI, DeepSeek and Qwen) receive your questions and the passages sent with them.",
          "Web search, data-source sync and the browser extension are optional and contact the services you enable.",
          "The README advises deploying inside a private network and not exposing the service to the public internet.",
          "The optional Docker sandbox needs the Docker socket, which the installation docs equate to root on the host.",
          "The docs describe the Lite build as storing and processing data fully locally and listening on the local machine by default.",
          "A search of the source for analytics or telemetry found only the optional Langfuse tracing stack, whose telemetry flag defaults to false.",
          "No privacy policy for self-hosted use was found; the hosted WeChat Dialog Open Platform is a separate Tencent service.",
          "Check your rights before indexing documents that contain other people’s personal data."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "WeKnora vs. Alternatives",
        content: [
          "These also answer questions from your documents."
        ],
        columns: [
          "Tool",
          "Pick it when",
          "Price"
        ],
        rows: [
          {
            Tool: "WeKnora",
            "Pick it when": "You want agents, a wiki and chat-app channels on top of cited answers",
            Price: "Free, self-hosted"
          },
          {
            Tool: "[DocsGPT](/power-local-llm/docsgpt-review)",
            "Pick it when": "You want a smaller self-hosted platform with an API",
            Price: "Self-host free"
          },
          {
            Tool: "[AnythingLLM](/power-local-llm/anythingllm-review)",
            "Pick it when": "You want a desktop app for chatting with files",
            Price: "Free"
          },
          {
            Tool: "[RAGFlow](/power-local-llm/ragflow-document-understanding-rag-review)",
            "Pick it when": "You want deep parsing of complex document layouts",
            Price: "Free"
          },
          {
            Tool: "[MaxKB](/power-local-llm/maxkb-review)",
            "Pick it when": "You want another self-hosted knowledge-base platform from China",
            Price: "Free community edition"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Is WeKnora free?",
            a: "The code is MIT-licensed and free to self-host. The WeChat Dialog Open Platform and the Tencent Cloud server template are separate Tencent services with their own terms."
          },
          {
            q: "Which languages does it support?",
            a: "The interface is available in Chinese, English, Japanese, Korean and Russian, and the README exists in English, Chinese, Japanese and Korean. The product documentation is mostly in Chinese."
          },
          {
            q: "Does it have an API or an MCP server?",
            a: "Yes. It has a REST API, a `weknora` command-line tool and a built-in MCP server that publishes knowledge bases to clients such as Cursor (now Grok Build) and Claude."
          },
          {
            q: "Can several people use it?",
            a: "The standard edition has workspaces with four roles and an audit log. The Lite build is a single workspace and needs no registration."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: [
          "WeKnora suits teams that want cited document answers plus agents, a wiki and chat-app channels on their own server and are comfortable with Docker.",
          "The reservations: no model is bundled, the standard install is a multi-service Docker stack, the desktop app has no installer yet and most of the documentation is in Chinese."
        ]
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[GitHub](https://github.com/Tencent/WeKnora) — features, licence and quick start.",
          "[Documentation](https://weknora.weixin.qq.com/docs/) — product documentation.",
          "[Installation](https://weknora.weixin.qq.com/docs/01-getting-started/02-installation) — requirements and deployment forms.",
          "[Configuration](https://weknora.weixin.qq.com/docs/01-getting-started/04-configuration) — Ollama and environment variables.",
          "[Lite vs. standard](https://github.com/Tencent/WeKnora/blob/main/docs/LITE.md) — the single-binary build.",
          "[Releases](https://github.com/Tencent/WeKnora/releases/tag/v0.9.3) — version 0.9.3."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[AnythingLLM vs PrivateGPT vs Open WebUI](/power-local-llm/anythingllm-vs-privategpt-vs-openwebui-rag) — document chat options compared.",
          "[RAGFlow Review](/power-local-llm/ragflow-document-understanding-rag-review) — document parsing and retrieval.",
          "[Local AI App Directory](/directory) — more local AI tools."
        ]
      }
    },
    nugget: {
      angle: "one knowledge base gives cited answers, a reasoning agent and an auto-built wiki",
      fact: "WeKnora uses RAG for lookups, an agent for multi-step tasks and a wiki, all three working on the same knowledge bases, per the project.",
      sourceUrl: "https://github.com/Tencent/WeKnora#readme",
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
    heroImage: "/images/weknora-review-hero-de.webp",
    title: "WeKnora Review: Dokumenten-Fragen, Agenten und Wiki",
    seoTitle: "WeKnora Review: Dokumenten-Fragen, Agenten und Wiki",
    intro: "WeKnora ist die Open-Source-Plattform von Tencent, die Fragen zu Ihren Dokumenten mit Quellenangaben beantwortet, Agenten ausführt und aus denselben Wissensdatenbanken ein Wiki erzeugt. Sie hosten sie selbst und können über Ollama ein lokales Modell anbinden. Diese Rezension zeigt Installation, lokale Einrichtung, Datenverkehr und Alternativen.",
    metaDescription: "WeKnora ist eine selbst hostbare MIT-Plattform von Tencent für Dokumentenfragen mit Quellen, Agenten und Wiki. Setup mit Ollama, Datenfluss und Grenzen.",
    twitterDescription: "WeKnora ist eine selbst hostbare MIT-Plattform von Tencent für Dokumentenfragen mit Quellen, Agenten und Wiki. Setup mit Ollama, Datenfluss und Grenzen.",
    audience: "Teams und Selbsthoster, die zitierte Antworten aus eigenen Dokumenten wollen, Docker nutzen können und wissen müssen, was lokal bleibt.",
    readTime: "5 Min. Lesezeit",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "weknora review",
    targetKeywords: [
      "weknora test",
      "weknora ollama",
      "weknora selbst hosten",
      "tencent open source rag",
      "private dokumenten fragen"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**WeKnora ist Tencents selbst gehostete Wissensplattform, die aus einem Dokumentenbestand zitierte Antworten, einen Reasoning-Agenten und ein automatisch erzeugtes Wiki macht, mit lokalen oder Cloud-Modellen.** Es wird kein Modell mitgeliefert; Dokumente bleiben nur lokal, wenn Sie ein lokales Modell wie Ollama anbinden.",
    quickAnswerTop: {
      de: {
        question: "Läuft WeKnora vollständig mit lokalen Modellen?",
        answer: "Ja. Dieselben Wissensdatenbanken liefern zitierte Antworten, Agenten und ein Wiki; die Dokumentation nennt Ollama als lokale Option und beschreibt eine Lite-Variante als einzelne Datei, die Daten lokal speichert. Jeder hinzugefügte Cloud-Modellanbieter erhält die gesendeten Fragen und Textstellen.",
        bullets: [
          "MIT-Lizenz, Selbsthosting kostenlos.",
          "Docker Compose, Helm oder eine Lite-Einzeldatei; ein Desktop-Installer ist noch nicht veröffentlicht.",
          "Die Standardinstallation beginnt bei 4 CPU-Kernen und 8 GB RAM, ohne Modellgewichte."
        ],
        updatedDate: "2026-12-22"
      }
    },
    toc: [
      {
        label: "Kurzantwort",
        anchor: "quick-answer"
      },
      {
        label: "WeKnora holen",
        anchor: "get-it"
      },
      {
        label: "Auf einen Blick",
        anchor: "at-a-glance"
      },
      {
        label: "Funktionen",
        anchor: "what-is-weknora"
      },
      {
        label: "Hardware-Anforderungen",
        anchor: "hardware-requirements"
      },
      {
        label: "Lokales Modell einrichten",
        anchor: "local-setup"
      },
      {
        label: "WeKnora einrichten",
        anchor: "setup"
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
        label: "Datenschutz und Grenzen",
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
            text: "WeKnora ist eine Open-Source-Wissensplattform, die Fragen zu Ihren Dokumenten beantwortet, Agenten ausführt und ein Wiki erzeugt."
          },
          {
            type: "plain-terms",
            text: "Sie laden Dateien hoch oder verbinden Quellen, stellen Fragen und erhalten Antworten mit Verweisen auf die Textstellen."
          }
        ],
        items: [
          "Liest PDF, Word, PowerPoint, Excel, CSV, Markdown, HTML, EPUB, Bilder und mehr.",
          "Synchronisiert Quellen wie Feishu, Confluence, GitLab, Notion, Yuque und RSS.",
          "Bietet Agenten mit Skills in einer Sandbox, einen integrierten MCP-Server und eine REST-API.",
          "Version 0.9.3 wurde am 25. Dezember 2026 [veröffentlicht](https://github.com/Tencent/WeKnora/releases/tag/v0.9.3), und das Repository hatte Commits am 1. Januar 2027.",
          "Die Oberfläche gibt es auf Chinesisch, Englisch, Japanisch, Koreanisch und Russisch."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum hat WeKnora nicht praktisch getestet. Diese Rezension stützt sich auf Repository und Dokumentation."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "WeKnora holen",
        content: [
          "**Klonen Sie das Repository, kopieren Sie `.env.example` nach `.env` und führen Sie `docker compose pull` und `docker compose up -d` aus; die Weboberfläche öffnet sich unter `http://localhost`.**"
        ],
        columns: [
          "Angebot",
          "Link"
        ],
        rows: [
          {
            Angebot: "Website",
            Link: "[weknora.weixin.qq.com](https://weknora.weixin.qq.com)"
          },
          {
            Angebot: "Quellcode",
            Link: "[WeKnora auf GitHub](https://github.com/Tencent/WeKnora)"
          },
          {
            Angebot: "Dokumentation",
            Link: "[Produktdokumentation](https://weknora.weixin.qq.com/docs/)"
          },
          {
            Angebot: "Installationsanleitung",
            Link: "[Installation und Anforderungen](https://weknora.weixin.qq.com/docs/01-getting-started/02-installation)"
          },
          {
            Angebot: "Gehostete Option",
            Link: "[WeChat Dialog Open Platform](https://chatbot.weixin.qq.com)"
          }
        ],
        note: "Nötig sind ein Terminal mit Docker, Docker Compose und Git. Die Releases-Seite enthält keine Download-Dateien, und laut README gibt es für die Desktop-App noch keinen veröffentlichten Installer. Erzeugen Sie `JWT_SECRET` und `SYSTEM_AES_KEY` vor dem ersten Start und bewahren Sie sie für Upgrades auf."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "Auf einen Blick",
        columns: [
          "Merkmal",
          "WeKnora"
        ],
        rows: [
          {
            Merkmal: "Version",
            WeKnora: "0.9.3"
          },
          {
            Merkmal: "Letztes Update",
            WeKnora: "1. Januar 2027"
          },
          {
            Merkmal: "Lizenz",
            WeKnora: "MIT (außer Drittkomponenten)"
          },
          {
            Merkmal: "Plattform",
            WeKnora: "Selbst gehostet: Docker Compose, Kubernetes (Helm), Lite-Datei"
          },
          {
            Merkmal: "Lokale Modelle",
            WeKnora: "Ollama und OpenAI-kompatible APIs"
          },
          {
            Merkmal: "Preis",
            WeKnora: "Selbsthosting kostenlos"
          },
          {
            Merkmal: "Betreiber",
            WeKnora: "Tencent (Open-Source-Projekt)"
          }
        ]
      },
      whatIs: {
        id: "what-is-weknora",
        title: "Was WeKnora macht",
        content: [
          "**WeKnora macht aus Dokumenten Wissensdatenbanken, die Sie durchsuchen, befragen und aktuell halten können.** Das schnelle Q&A antwortet aus der Wissensdatenbank und nennt die verwendeten Quellen; das intelligente Schlussfolgern startet einen Agenten, der Schritte plant, Dokumente liest und Werkzeuge und Skills aufruft.",
          "Ein Wiki-Modus extrahiert Personen, Produkte und Konzepte in verlinkte Seiten mit Quellenangaben; Seiten lassen sich bearbeiten und zurückrollen.",
          "Die Suche kombiniert Stichwort- und Vektorsuche mit Reranking, auf PostgreSQL mit pgvector oder auf Speichern wie Elasticsearch, Milvus, Weaviate und Qdrant.",
          "Fragen können auch über Chat-Apps wie WeCom, Feishu, Slack und Telegram, ein Website-Widget, die Kommandozeile oder MCP-Clients wie Cursor (jetzt Grok Build) und Claude kommen.",
          "Version 0.9.3 bringt laut [Versionshinweisen](https://github.com/Tencent/WeKnora/releases/tag/v0.9.3) Nutzungsbudgets für Modelle mit Ersatzmodellen, stoppt Agenten bei wiederholt fehlschlagenden Tool-Aufrufen, setzt unfertige Wiki-Erstellungen fort und importiert WPS-Dateien."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Hardware-Anforderungen",
        content: [
          "**Die [Installationsanleitung](https://github.com/Tencent/WeKnora/blob/main/website-docs/01-getting-started/02-installation.md) (chinesisch) empfiehlt für die Docker-Standardinstallation mindestens 4 CPU-Kerne und 8 GB RAM.**"
        ],
        items: [
          "Docker 20.10 oder neuer mit Docker Compose v2.",
          "Die 8 GB enthalten keine Ollama-Modellgewichte.",
          "Optionale Komponenten wie Milvus, OpenSearch oder Langfuse brauchen mehr Speicher.",
          "Der Plattenplatz hängt von der Größe der Wissensdatenbanken ab.",
          "Kubernetes-Installationen brauchen Version 1.25 oder neuer."
        ]
      },
      details: {
        id: "local-setup",
        title: "Lokales Modell mit Ollama einrichten",
        content: [
          "**Starten Sie zuerst Ollama und tragen Sie es dann in WeKnora als Modellanbieter ein.** Die Konfigurationsanleitung behandelt den Namen des Ollama-Embedding-Modells, `OLLAMA_BASE_URL` und Hinweise zum Arbeitsspeicher."
        ],
        columns: [
          "Einstellung",
          "Zweck"
        ],
        rows: [
          {
            Einstellung: "`ollama serve`",
            Zweck: "Startet die lokale Modell-Laufzeit vor WeKnora"
          },
          {
            Einstellung: "`OLLAMA_BASE_URL`",
            Zweck: "Adresse Ihres Ollama-Servers; die Doku nennt `http://host.docker.internal:11434` als Standard"
          },
          {
            Einstellung: "`OLLAMA_OPTIONAL=true`",
            Zweck: "Ein fehlendes Ollama löst nur eine Warnung aus und stoppt den Start nicht"
          },
          {
            Einstellung: "Embedding-Modell",
            Zweck: "Wird in der Konfiguration gewählt; Ollama gehört zu den genannten Optionen"
          },
          {
            Einstellung: "Lite-Variante",
            Zweck: "Einzeldatei mit SQLite und In-Memory-Warteschlange, ohne eigene Datenbank"
          }
        ]
      },
      setup: {
        id: "setup",
        title: "WeKnora einrichten",
        content: [
          "**Die Reihenfolge folgt dem README und der [Installationsanleitung](https://github.com/Tencent/WeKnora/blob/main/website-docs/01-getting-started/02-installation.md).**"
        ],
        numberedItems: [
          "Docker, Docker Compose und Git installieren.",
          "`git clone https://github.com/Tencent/WeKnora.git` und `cd WeKnora` ausführen.",
          "`.env.example` nach `.env` kopieren und Datenbank- und Redis-Passwörter, `JWT_SECRET` und einen 32-Byte-`SYSTEM_AES_KEY` setzen.",
          "Für lokale Modelle zuerst Ollama starten.",
          "`docker compose pull`, dann `docker compose up -d` ausführen.",
          "`http://localhost` öffnen, registrieren, Modell und erste Wissensdatenbank anlegen."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Anwendungsbeispiele",
        items: [
          "**Mit Quellen fragen.** Dateien in eine Wissensdatenbank laden und im Quick Q&A fragen; die Antwort nennt ihre Quellen.",
          "**Mehrstufige Aufgaben.** Im Smart Reasoning sucht ein Agent, liest Dokumente und ruft Werkzeuge auf.",
          "**Wiki bauen.** Der Wiki-Modus erzeugt verlinkte Seiten zu Personen, Produkten und Konzepten, mit Zurücksetzen.",
          "**Im Terminal.** Mit der [CLI](https://github.com/Tencent/WeKnora/blob/main/cli/README.md): `weknora doc upload notes.md`, dann `weknora chat \"summarise the design doc\"`."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        items: [
          "**`SYSTEM_AES_KEY` beim Upgrade ändern.** Gespeicherte Zugangsdaten lassen sich dann nicht mehr entschlüsseln.",
          "**Zum Upgrade nur `docker compose up -d` ausführen.** Dabei werden zwischengespeicherte Images genutzt; zuerst `docker compose pull`.",
          "**Nach Änderungen an `.env` `docker compose restart` verwenden.** Das lädt die Variablen nicht neu; Container mit `docker compose up -d` neu erstellen.",
          "**`docker compose down -v` ausführen.** `-v` löscht auch die Datenvolumes.",
          "**Ohne Backup upgraden.** Vor 0.9.3 Datenbank, Dateien und Schlüssel sichern; das Werkzeug `database_query` wurde entfernt."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Datenschutz und Grenzen",
        content: [
          "**Selbsthosting hält Dokumente nur dann auf Ihrem Server, wenn auch die angebundenen Modelle und Werkzeuge lokal sind.**"
        ],
        items: [
          "Cloud-Modellanbieter, die Sie hinzufügen (das Produkt nennt 31, darunter OpenAI, DeepSeek und Qwen), erhalten Ihre Fragen und die mitgesendeten Textstellen.",
          "Websuche, Quellen-Synchronisierung und die Browser-Erweiterung sind optional und kontaktieren die Dienste, die Sie aktivieren.",
          "Die README rät, den Dienst in einem privaten Netz zu betreiben und nicht ins öffentliche Internet zu stellen.",
          "Die optionale Docker-Sandbox braucht den Docker-Socket, den die Installationsdoku mit Root-Rechten auf dem Host gleichsetzt.",
          "Die Doku beschreibt die Lite-Variante so, dass Daten vollständig lokal gespeichert und verarbeitet werden und standardmäßig nur der lokale Rechner lauscht.",
          "Eine Suche im Quellcode nach Analyse- oder Telemetrie-Code fand nur den optionalen Langfuse-Tracing-Stack, dessen Telemetrie-Schalter standardmäßig aus ist.",
          "Eine Datenschutzerklärung für den selbst gehosteten Betrieb war nicht zu finden; die gehostete WeChat Dialog Open Platform ist ein eigener Tencent-Dienst.",
          "Prüfen Sie Ihre Berechtigung, bevor Sie Dokumente mit personenbezogenen Daten Dritter indexieren."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "WeKnora im Vergleich mit Alternativen",
        content: [
          "Auch diese Werkzeuge beantworten Fragen aus Ihren Dokumenten."
        ],
        columns: [
          "Werkzeug",
          "Sinnvoll, wenn",
          "Preis"
        ],
        rows: [
          {
            Werkzeug: "WeKnora",
            "Sinnvoll, wenn": "Sie Agenten, ein Wiki und Chat-App-Kanäle zusätzlich zu zitierten Antworten wollen",
            Preis: "Kostenlos, selbst gehostet"
          },
          {
            Werkzeug: "[DocsGPT](/de/power-local-llm/docsgpt-review)",
            "Sinnvoll, wenn": "Sie eine kleinere selbst gehostete Plattform mit API wollen",
            Preis: "Selbsthosting kostenlos"
          },
          {
            Werkzeug: "[AnythingLLM](/de/power-local-llm/anythingllm-review)",
            "Sinnvoll, wenn": "Sie eine Desktop-App zum Chatten mit Dateien wollen",
            Preis: "Kostenlos"
          },
          {
            Werkzeug: "[RAGFlow](/de/power-local-llm/ragflow-document-understanding-rag-review)",
            "Sinnvoll, wenn": "Sie tiefe Analyse komplexer Dokumentlayouts wollen",
            Preis: "Kostenlos"
          },
          {
            Werkzeug: "[MaxKB](/de/power-local-llm/maxkb-review)",
            "Sinnvoll, wenn": "Sie eine weitere selbst gehostete Wissensdatenbank aus China wollen",
            Preis: "Community-Edition kostenlos"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Häufige Fragen",
        faqs: [
          {
            q: "Ist WeKnora kostenlos?",
            a: "Der Code steht unter MIT-Lizenz und kann kostenlos selbst gehostet werden. Die WeChat Dialog Open Platform und die Tencent-Cloud-Servervorlage sind eigene Tencent-Dienste mit eigenen Bedingungen."
          },
          {
            q: "Welche Sprachen unterstützt es?",
            a: "Die Oberfläche gibt es auf Chinesisch, Englisch, Japanisch, Koreanisch und Russisch, die README auf Englisch, Chinesisch, Japanisch und Koreanisch. Die Produktdokumentation ist überwiegend chinesisch."
          },
          {
            q: "Gibt es eine API oder einen MCP-Server?",
            a: "Ja. Es gibt eine REST-API, das Kommandozeilenwerkzeug `weknora` und einen integrierten MCP-Server, der Wissensdatenbanken für Clients wie Cursor (jetzt Grok Build) und Claude bereitstellt."
          },
          {
            q: "Können mehrere Personen es nutzen?",
            a: "Die Standardversion hat Arbeitsbereiche mit vier Rollen und ein Audit-Protokoll. Die Lite-Variante ist ein einzelner Arbeitsbereich und braucht keine Registrierung."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: [
          "WeKnora passt zu Teams, die zitierte Dokumentenantworten plus Agenten, Wiki und Chat-App-Kanäle auf dem eigenen Server wollen und mit Docker zurechtkommen.",
          "Die Vorbehalte: Es wird kein Modell mitgeliefert, die Standardinstallation ist ein Docker-Stack aus mehreren Diensten, die Desktop-App hat noch keinen Installer, und der Großteil der Dokumentation ist chinesisch."
        ]
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[GitHub](https://github.com/Tencent/WeKnora) — Funktionen, Lizenz und Schnellstart.",
          "[Dokumentation](https://weknora.weixin.qq.com/docs/) — Produktdokumentation.",
          "[Installation](https://weknora.weixin.qq.com/docs/01-getting-started/02-installation) — Anforderungen und Bereitstellungsformen.",
          "[Konfiguration](https://weknora.weixin.qq.com/docs/01-getting-started/04-configuration) — Ollama und Umgebungsvariablen.",
          "[Lite und Standard](https://github.com/Tencent/WeKnora/blob/main/docs/LITE.md) — die Einzeldatei-Variante.",
          "[Releases](https://github.com/Tencent/WeKnora/releases/tag/v0.9.3) — Version 0.9.3."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterlesen",
        items: [
          "[AnythingLLM, PrivateGPT und Open WebUI im Vergleich](/de/power-local-llm/anythingllm-vs-privategpt-vs-openwebui-rag) — Optionen für Dokumentenchat.",
          "[RAGFlow Test](/de/power-local-llm/ragflow-document-understanding-rag-review) — Dokumentenanalyse und Suche.",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — weitere lokale KI-Werkzeuge."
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
    heroImage: "/images/weknora-review-hero-es.webp",
    title: "Reseña de WeKnora: preguntas a documentos, agentes y wiki autoalojados de Tencent",
    seoTitle: "WeKnora: IA para documentos autoalojada con Ollama",
    intro: "WeKnora es la plataforma de código abierto de Tencent que responde preguntas sobre tus documentos con fuentes citadas, ejecuta agentes y genera un wiki a partir de las mismas bases de conocimiento. La alojas tú y puedes conectar un modelo local mediante Ollama. Esta reseña cubre la instalación, la configuración local, qué sale a internet y con qué compararla.",
    metaDescription: "WeKnora, plataforma autoalojada (MIT) de Tencent: respuestas citadas sobre tus documentos, agentes y wiki. Con Ollama, flujo de datos y límites.",
    twitterDescription: "WeKnora, plataforma autoalojada (MIT) de Tencent: respuestas citadas sobre tus documentos, agentes y wiki. Con Ollama, flujo de datos y límites.",
    audience: "Equipos y personas que autoalojan y quieren respuestas citadas de sus propios documentos, saben usar Docker y necesitan saber qué se queda en local.",
    readTime: "5 min de lectura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "weknora review",
    targetKeywords: [
      "reseña weknora",
      "weknora ollama",
      "weknora autoalojado",
      "rag código abierto tencent",
      "preguntas a documentos privadas"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**WeKnora es la plataforma de conocimiento autoalojada de Tencent que convierte un mismo conjunto de documentos en respuestas con citas, un agente de razonamiento y un wiki generado automáticamente, con modelos locales o en la nube.** No incluye ningún modelo, así que los documentos solo se quedan en local si conectas uno local como Ollama.",
    quickAnswerTop: {
      es: {
        question: "¿Puede WeKnora funcionar solo con modelos locales?",
        answer: "Sí. Las mismas bases de conocimiento sirven respuestas citadas, agentes y un wiki; la documentación cita Ollama como opción local y describe una versión Lite de un solo binario que guarda los datos en local. Cualquier proveedor en la nube que añadas recibe las preguntas y fragmentos enviados.",
        bullets: [
          "Licencia MIT, gratis para autoalojar.",
          "Docker Compose, Helm o un binario Lite; todavía no hay instalador de escritorio publicado.",
          "La instalación estándar parte de 4 núcleos de CPU y 8 GB de RAM, sin contar los pesos de los modelos."
        ],
        updatedDate: "2026-12-22"
      }
    },
    toc: [
      {
        label: "Respuesta rápida",
        anchor: "quick-answer"
      },
      {
        label: "Obtener WeKnora",
        anchor: "get-it"
      },
      {
        label: "De un vistazo",
        anchor: "at-a-glance"
      },
      {
        label: "Qué hace",
        anchor: "what-is-weknora"
      },
      {
        label: "Requisitos de hardware",
        anchor: "hardware-requirements"
      },
      {
        label: "Modelo local",
        anchor: "local-setup"
      },
      {
        label: "Cómo configurar WeKnora",
        anchor: "setup"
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
        label: "Privacidad y límites",
        anchor: "privacy"
      },
      {
        label: "Alternativas",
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
        id: "key-takeaways",
        title: "Puntos clave",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "WeKnora es una plataforma de conocimiento de código abierto que responde preguntas sobre tus documentos, ejecuta agentes y genera un wiki."
          },
          {
            type: "plain-terms",
            text: "Subes archivos o conectas fuentes, haces preguntas y recibes respuestas que citan los fragmentos de los que salen."
          }
        ],
        items: [
          "Lee PDF, Word, PowerPoint, Excel, CSV, Markdown, HTML, EPUB, imágenes y más.",
          "Sincroniza fuentes como Feishu, Confluence, GitLab, Notion, Yuque y RSS.",
          "Incluye agentes con skills en un sandbox, un servidor MCP integrado y una API REST.",
          "La versión 0.9.3 se [publicó](https://github.com/Tencent/WeKnora/releases/tag/v0.9.3) el 25 de diciembre de 2026 y el repositorio tuvo commits el 1 de enero de 2027.",
          "La interfaz está en chino, inglés, japonés, coreano y ruso."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum no ha probado WeKnora de primera mano. Esta reseña se basa en el repositorio y la documentación."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Obtener WeKnora",
        content: [
          "**Clona el repositorio, copia `.env.example` a `.env` y ejecuta `docker compose pull` y `docker compose up -d`; la interfaz web se abre en `http://localhost`.**"
        ],
        columns: [
          "Elemento",
          "Enlace"
        ],
        rows: [
          {
            Elemento: "Sitio web",
            Enlace: "[weknora.weixin.qq.com](https://weknora.weixin.qq.com)"
          },
          {
            Elemento: "Código fuente",
            Enlace: "[WeKnora en GitHub](https://github.com/Tencent/WeKnora)"
          },
          {
            Elemento: "Documentación",
            Enlace: "[Documentación del producto](https://weknora.weixin.qq.com/docs/)"
          },
          {
            Elemento: "Guía de instalación",
            Enlace: "[Instalación y requisitos](https://weknora.weixin.qq.com/docs/01-getting-started/02-installation)"
          },
          {
            Elemento: "Opción alojada",
            Enlace: "[WeChat Dialog Open Platform](https://chatbot.weixin.qq.com)"
          }
        ],
        note: "Hace falta una terminal con Docker, Docker Compose y Git. La página de Releases no ofrece archivos de descarga y el README indica que la app de escritorio aún no tiene instalador publicado. Genera `JWT_SECRET` y `SYSTEM_AES_KEY` antes del primer arranque y consérvalas para las actualizaciones."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "De un vistazo",
        columns: [
          "Atributo",
          "WeKnora"
        ],
        rows: [
          {
            Atributo: "Versión",
            WeKnora: "0.9.3"
          },
          {
            Atributo: "Última actualización",
            WeKnora: "1 de enero de 2027"
          },
          {
            Atributo: "Licencia",
            WeKnora: "MIT (salvo componentes de terceros)"
          },
          {
            Atributo: "Plataforma",
            WeKnora: "Autoalojado: Docker Compose, Kubernetes (Helm), binario Lite"
          },
          {
            Atributo: "Modelos locales",
            WeKnora: "Ollama y APIs compatibles con OpenAI"
          },
          {
            Atributo: "Precio",
            WeKnora: "Gratis para autoalojar"
          },
          {
            Atributo: "Mantenedor",
            WeKnora: "Tencent (proyecto de código abierto)"
          }
        ]
      },
      whatIs: {
        id: "what-is-weknora",
        title: "Qué hace WeKnora",
        content: [
          "**WeKnora convierte documentos en bases de conocimiento que puedes buscar, consultar y mantener al día.** El Q&A rápido responde desde la base y cita las fuentes usadas; el razonamiento inteligente ejecuta un agente que planifica pasos, lee documentos y llama a herramientas y skills.",
          "Un modo wiki extrae personas, productos y conceptos en páginas enlazadas con citas de origen; las páginas se pueden editar y revertir.",
          "La recuperación combina búsqueda por palabras clave y vectorial con reordenación, sobre PostgreSQL con pgvector o almacenes como Elasticsearch, Milvus, Weaviate y Qdrant.",
          "Las preguntas también pueden llegar por apps de chat como WeCom, Feishu, Slack y Telegram, un widget web, la línea de comandos o clientes MCP como Cursor (ahora Grok Build) y Claude.",
          "Según las [notas de versión](https://github.com/Tencent/WeKnora/releases/tag/v0.9.3), la 0.9.3 añade presupuestos de uso de modelos con modelos de reserva, detiene agentes que repiten llamadas fallidas a herramientas, permite retomar wikis sin terminar e importa archivos WPS."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Requisitos de hardware",
        content: [
          "**La [guía de instalación](https://github.com/Tencent/WeKnora/blob/main/website-docs/01-getting-started/02-installation.md) (en chino) sugiere al menos 4 núcleos de CPU y 8 GB de RAM para la instalación estándar con Docker.**"
        ],
        items: [
          "Docker 20.10 o posterior con Docker Compose v2.",
          "Los 8 GB no incluyen los pesos de los modelos de Ollama.",
          "Componentes opcionales como Milvus, OpenSearch o Langfuse necesitan más memoria.",
          "El disco depende del tamaño de las bases de conocimiento.",
          "Las instalaciones en Kubernetes requieren la versión 1.25 o posterior."
        ]
      },
      details: {
        id: "local-setup",
        title: "Configurar un modelo local con Ollama",
        content: [
          "**Inicia Ollama primero y luego añádelo como proveedor de modelos en WeKnora.** La guía de configuración explica el nombre del modelo de embeddings de Ollama, `OLLAMA_BASE_URL` y notas sobre memoria."
        ],
        columns: [
          "Ajuste",
          "Para qué sirve"
        ],
        rows: [
          {
            Ajuste: "`ollama serve`",
            "Para qué sirve": "Inicia el entorno de modelos local antes que WeKnora"
          },
          {
            Ajuste: "`OLLAMA_BASE_URL`",
            "Para qué sirve": "Dónde responde tu servidor Ollama; la documentación indica `http://host.docker.internal:11434` por defecto"
          },
          {
            Ajuste: "`OLLAMA_OPTIONAL=true`",
            "Para qué sirve": "Si falta Ollama solo avisa y no detiene el arranque"
          },
          {
            Ajuste: "Modelo de embeddings",
            "Para qué sirve": "Se elige en la configuración; Ollama figura entre las opciones"
          },
          {
            Ajuste: "Versión Lite",
            "Para qué sirve": "Binario único con SQLite y cola en memoria, sin base de datos aparte"
          }
        ]
      },
      setup: {
        id: "setup",
        title: "Cómo configurar WeKnora",
        content: [
          "**El orden sigue el README y la [guía de instalación](https://github.com/Tencent/WeKnora/blob/main/website-docs/01-getting-started/02-installation.md).**"
        ],
        numberedItems: [
          "Instala Docker, Docker Compose y Git.",
          "Ejecuta `git clone https://github.com/Tencent/WeKnora.git` y `cd WeKnora`.",
          "Copia `.env.example` a `.env` y define las contraseñas de la base y de Redis, `JWT_SECRET` y una `SYSTEM_AES_KEY` de 32 bytes.",
          "Para modelos locales, arranca antes Ollama.",
          "Ejecuta `docker compose pull` y después `docker compose up -d`.",
          "Abre `http://localhost`, regístrate y añade un modelo y tu primera base."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Ejemplos de uso",
        items: [
          "**Preguntar con citas.** Sube archivos a una base y pregunta en Quick Q&A; la respuesta indica sus fuentes.",
          "**Tareas de varios pasos.** En razonamiento inteligente un agente busca, lee documentos y llama a herramientas.",
          "**Crear un wiki.** El modo wiki genera páginas enlazadas sobre personas, productos y conceptos, con vuelta atrás.",
          "**Desde la terminal.** Con la [CLI](https://github.com/Tencent/WeKnora/blob/main/cli/README.md): `weknora doc upload notes.md` y luego `weknora chat \"summarise the design doc\"`."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores comunes",
        items: [
          "**Cambiar `SYSTEM_AES_KEY` al actualizar.** Las credenciales guardadas ya no se pueden descifrar.",
          "**Actualizar solo con `docker compose up -d`.** Reutiliza imágenes en caché; ejecuta antes `docker compose pull`.",
          "**Usar `docker compose restart` tras editar `.env`.** No recarga las variables; recrea el contenedor con `docker compose up -d`.",
          "**Ejecutar `docker compose down -v`.** El `-v` también borra los volúmenes de datos.",
          "**Actualizar sin copia de seguridad.** Antes de la 0.9.3 guarda base, archivos y claves; la herramienta `database_query` se ha eliminado."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Privacidad y límites",
        content: [
          "**Autoalojar mantiene los documentos en tu servidor solo si los modelos y herramientas que conectas también son locales.**"
        ],
        items: [
          "Los proveedores de modelos en la nube que añadas (el producto lista 31, entre ellos OpenAI, DeepSeek y Qwen) reciben tus preguntas y los fragmentos que se envían con ellas.",
          "La búsqueda web, la sincronización de fuentes y la extensión del navegador son opcionales y contactan con los servicios que actives.",
          "El README aconseja desplegarlo en una red privada y no exponerlo a internet.",
          "El sandbox de Docker opcional necesita el socket de Docker, que la documentación de instalación equipara a root en el host.",
          "La documentación describe la versión Lite como almacenamiento y procesamiento de datos totalmente locales, escuchando por defecto solo en la máquina local.",
          "Una búsqueda en el código de telemetría o analítica solo encontró la pila opcional de trazas Langfuse, cuyo indicador de telemetría está desactivado por defecto.",
          "No se encontró una política de privacidad para el uso autoalojado; la WeChat Dialog Open Platform alojada es un servicio aparte de Tencent.",
          "Comprueba tus derechos antes de indexar documentos con datos personales de terceros."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "WeKnora frente a las alternativas",
        content: [
          "Estas herramientas también responden preguntas a partir de tus documentos."
        ],
        columns: [
          "Herramienta",
          "Elígela si",
          "Precio"
        ],
        rows: [
          {
            Herramienta: "WeKnora",
            "Elígela si": "Quieres agentes, un wiki y canales de apps de chat además de respuestas citadas",
            Precio: "Gratis, autoalojada"
          },
          {
            Herramienta: "[DocsGPT](/es/power-local-llm/docsgpt-review)",
            "Elígela si": "Quieres una plataforma autoalojada más pequeña con API",
            Precio: "Autoalojada gratis"
          },
          {
            Herramienta: "[AnythingLLM](/es/power-local-llm/anythingllm-review)",
            "Elígela si": "Quieres una app de escritorio para chatear con archivos",
            Precio: "Gratis"
          },
          {
            Herramienta: "[RAGFlow](/es/power-local-llm/ragflow-document-understanding-rag-review)",
            "Elígela si": "Quieres un análisis profundo de diseños de documento complejos",
            Precio: "Gratis"
          },
          {
            Herramienta: "[MaxKB](/es/power-local-llm/maxkb-review)",
            "Elígela si": "Quieres otra plataforma de base de conocimiento autoalojada de China",
            Precio: "Edición comunitaria gratis"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Es gratis WeKnora?",
            a: "El código tiene licencia MIT y se puede autoalojar gratis. La WeChat Dialog Open Platform y la plantilla de servidor de Tencent Cloud son servicios aparte de Tencent con sus propias condiciones."
          },
          {
            q: "¿Qué idiomas admite?",
            a: "La interfaz está en chino, inglés, japonés, coreano y ruso, y el README existe en inglés, chino, japonés y coreano. La documentación del producto está sobre todo en chino."
          },
          {
            q: "¿Tiene API o servidor MCP?",
            a: "Sí. Tiene una API REST, una herramienta de línea de comandos `weknora` y un servidor MCP integrado que publica bases de conocimiento para clientes como Cursor (ahora Grok Build) y Claude."
          },
          {
            q: "¿Pueden usarlo varias personas?",
            a: "La edición estándar tiene espacios de trabajo con cuatro roles y un registro de auditoría. La versión Lite es un único espacio de trabajo y no requiere registro."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: [
          "WeKnora encaja con equipos que quieren respuestas citadas sobre documentos más agentes, wiki y canales de chat en su propio servidor y se manejan con Docker.",
          "Las reservas: no incluye ningún modelo, la instalación estándar es una pila de Docker con varios servicios, la app de escritorio aún no tiene instalador y la mayor parte de la documentación está en chino."
        ]
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[GitHub](https://github.com/Tencent/WeKnora) — funciones, licencia e inicio rápido.",
          "[Documentación](https://weknora.weixin.qq.com/docs/) — documentación del producto.",
          "[Instalación](https://weknora.weixin.qq.com/docs/01-getting-started/02-installation) — requisitos y formas de despliegue.",
          "[Configuración](https://weknora.weixin.qq.com/docs/01-getting-started/04-configuration) — Ollama y variables de entorno.",
          "[Lite y estándar](https://github.com/Tencent/WeKnora/blob/main/docs/LITE.md) — la versión de un solo binario.",
          "[Releases](https://github.com/Tencent/WeKnora/releases/tag/v0.9.3) — versión 0.9.3."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[AnythingLLM, PrivateGPT y Open WebUI comparados](/es/power-local-llm/anythingllm-vs-privategpt-vs-openwebui-rag) — opciones de chat con documentos.",
          "[Reseña de RAGFlow](/es/power-local-llm/ragflow-document-understanding-rag-review) — análisis de documentos y recuperación.",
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
    heroImage: "/images/weknora-review-hero-fr.webp",
    title: "Avis WeKnora : questions sur documents, agents et wiki",
    seoTitle: "Avis WeKnora : questions sur documents, agents et wiki",
    intro: "WeKnora est la plateforme open source de Tencent qui répond aux questions sur vos documents avec des sources citées, exécute des agents et génère un wiki à partir des mêmes bases de connaissances. Vous l’hébergez vous-même et pouvez y brancher un modèle local via Ollama. Cet avis couvre l’installation, la configuration locale, ce qui sort sur Internet et les alternatives.",
    metaDescription: "WeKnora, plateforme auto-hébergée (MIT) de Tencent : réponses citées sur vos documents, agents et wiki. Avec Ollama, flux de données, limites.",
    twitterDescription: "WeKnora, plateforme auto-hébergée (MIT) de Tencent : réponses citées sur vos documents, agents et wiki. Avec Ollama, flux de données, limites.",
    audience: "Équipes et auto-hébergeurs qui veulent des réponses citées à partir de leurs documents, savent utiliser Docker et doivent savoir ce qui reste en local.",
    readTime: "5 min de lecture",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "weknora review",
    targetKeywords: [
      "test weknora",
      "weknora ollama",
      "weknora auto-hébergé",
      "rag open source tencent",
      "questions documents privées"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**WeKnora est la plateforme de connaissances auto-hébergée de Tencent qui tire d’un même fonds documentaire des réponses citées, un agent de raisonnement et un wiki généré automatiquement, avec des modèles locaux ou cloud.** Elle n’embarque aucun modèle : vos documents ne restent en local que si vous branchez un modèle local comme Ollama.",
    quickAnswerTop: {
      fr: {
        question: "WeKnora peut-il fonctionner entièrement avec des modèles locaux ?",
        answer: "Oui. Les mêmes bases de connaissances servent les réponses citées, les agents et un wiki ; la documentation cite Ollama comme option locale et décrit une version Lite en un seul binaire qui stocke les données en local. Tout fournisseur cloud ajouté reçoit les questions et passages envoyés.",
        bullets: [
          "Licence MIT, gratuit à auto-héberger.",
          "Docker Compose, Helm ou un binaire Lite ; aucun installateur de bureau n’est encore publié.",
          "L’installation standard démarre à 4 cœurs de CPU et 8 Go de RAM, hors poids des modèles."
        ],
        updatedDate: "2026-12-22"
      }
    },
    toc: [
      {
        label: "Réponse rapide",
        anchor: "quick-answer"
      },
      {
        label: "Obtenir WeKnora",
        anchor: "get-it"
      },
      {
        label: "En un coup d’œil",
        anchor: "at-a-glance"
      },
      {
        label: "Ce qu’il fait",
        anchor: "what-is-weknora"
      },
      {
        label: "Configuration matérielle",
        anchor: "hardware-requirements"
      },
      {
        label: "Modèle local",
        anchor: "local-setup"
      },
      {
        label: "Installer WeKnora",
        anchor: "setup"
      },
      {
        label: "Exemples d’utilisation",
        anchor: "usage-examples"
      },
      {
        label: "Erreurs fréquentes",
        anchor: "common-mistakes"
      },
      {
        label: "Confidentialité et limites",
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
        label: "À lire aussi",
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
            text: "WeKnora est une plateforme de connaissances open source qui répond aux questions sur vos documents, exécute des agents et génère un wiki."
          },
          {
            type: "plain-terms",
            text: "Vous importez des fichiers ou connectez des sources, posez des questions et obtenez des réponses qui citent les passages d’où elles viennent."
          }
        ],
        items: [
          "Lit PDF, Word, PowerPoint, Excel, CSV, Markdown, HTML, EPUB, images et plus.",
          "Synchronise des sources comme Feishu, Confluence, GitLab, Notion, Yuque et RSS.",
          "Inclut des agents avec des skills dans un bac à sable, un serveur MCP intégré et une API REST.",
          "La version 0.9.3 a été [publiée](https://github.com/Tencent/WeKnora/releases/tag/v0.9.3) le 25 décembre 2026, et le dépôt a reçu des commits le 1er janvier 2027.",
          "L’interface existe en chinois, anglais, japonais, coréen et russe."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum n’a pas essayé WeKnora en main propre. Cet avis s’appuie sur le dépôt et la documentation."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Obtenir WeKnora",
        content: [
          "**Clonez le dépôt, copiez `.env.example` vers `.env`, puis lancez `docker compose pull` et `docker compose up -d` ; l’interface web s’ouvre sur `http://localhost`.**"
        ],
        columns: [
          "Élément",
          "Lien"
        ],
        rows: [
          {
            "Élément": "Site web",
            Lien: "[weknora.weixin.qq.com](https://weknora.weixin.qq.com)"
          },
          {
            "Élément": "Code source",
            Lien: "[WeKnora sur GitHub](https://github.com/Tencent/WeKnora)"
          },
          {
            "Élément": "Documentation",
            Lien: "[Documentation du produit](https://weknora.weixin.qq.com/docs/)"
          },
          {
            "Élément": "Guide d’installation",
            Lien: "[Installation et prérequis](https://weknora.weixin.qq.com/docs/01-getting-started/02-installation)"
          },
          {
            "Élément": "Option hébergée",
            Lien: "[WeChat Dialog Open Platform](https://chatbot.weixin.qq.com)"
          }
        ],
        note: "Un terminal avec Docker, Docker Compose et Git est nécessaire. La page Releases ne propose aucun fichier à télécharger et le README indique que l’application de bureau n’a pas encore d’installateur publié. Générez `JWT_SECRET` et `SYSTEM_AES_KEY` avant le premier démarrage et conservez-les pour les mises à jour."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "En un coup d’œil",
        columns: [
          "Attribut",
          "WeKnora"
        ],
        rows: [
          {
            Attribut: "Version",
            WeKnora: "0.9.3"
          },
          {
            Attribut: "Dernière mise à jour",
            WeKnora: "1er janvier 2027"
          },
          {
            Attribut: "Licence",
            WeKnora: "MIT (hors composants tiers)"
          },
          {
            Attribut: "Plateforme",
            WeKnora: "Auto-hébergé : Docker Compose, Kubernetes (Helm), binaire Lite"
          },
          {
            Attribut: "Modèles locaux",
            WeKnora: "Ollama et API compatibles OpenAI"
          },
          {
            Attribut: "Prix",
            WeKnora: "Gratuit à auto-héberger"
          },
          {
            Attribut: "Mainteneur",
            WeKnora: "Tencent (projet open source)"
          }
        ]
      },
      whatIs: {
        id: "what-is-weknora",
        title: "Ce que fait WeKnora",
        content: [
          "**WeKnora transforme des documents en bases de connaissances que vous pouvez chercher, interroger et tenir à jour.** Le Q&R rapide répond à partir de la base et cite les sources utilisées ; le raisonnement intelligent lance un agent qui planifie des étapes, lit des documents et appelle des outils et des skills.",
          "Un mode wiki extrait personnes, produits et concepts dans des pages liées avec citations de sources ; les pages peuvent être modifiées et restaurées.",
          "La recherche combine mots-clés et vecteurs avec reclassement, sur PostgreSQL avec pgvector ou sur des stockages comme Elasticsearch, Milvus, Weaviate et Qdrant.",
          "Les questions peuvent aussi arriver par des applications de messagerie comme WeCom, Feishu, Slack et Telegram, un widget de site, la ligne de commande ou des clients MCP comme Cursor (désormais Grok Build) et Claude.",
          "Selon les [notes de version](https://github.com/Tencent/WeKnora/releases/tag/v0.9.3), la 0.9.3 ajoute des budgets d’usage des modèles avec modèles de secours, arrête les agents qui bouclent sur des appels d’outils en échec, permet de reprendre un wiki inachevé et importe les fichiers WPS."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Configuration matérielle",
        content: [
          "**Le [guide d’installation](https://github.com/Tencent/WeKnora/blob/main/website-docs/01-getting-started/02-installation.md) (en chinois) conseille au moins 4 cœurs de CPU et 8 Go de RAM pour l’installation Docker standard.**"
        ],
        items: [
          "Docker 20.10 ou plus avec Docker Compose v2.",
          "Les 8 Go ne comptent pas les poids des modèles Ollama.",
          "Les composants optionnels comme Milvus, OpenSearch ou Langfuse demandent plus de mémoire.",
          "L’espace disque dépend de la taille des bases de connaissances.",
          "Les installations Kubernetes exigent la version 1.25 ou plus."
        ]
      },
      details: {
        id: "local-setup",
        title: "Configurer un modèle local avec Ollama",
        content: [
          "**Démarrez d’abord Ollama, puis ajoutez-le comme fournisseur de modèles dans WeKnora.** Le guide de configuration traite du nom du modèle d’embedding Ollama, de `OLLAMA_BASE_URL` et de notes sur la mémoire."
        ],
        columns: [
          "Réglage",
          "Rôle"
        ],
        rows: [
          {
            "Réglage": "`ollama serve`",
            "Rôle": "Démarre l’environnement de modèles local avant WeKnora"
          },
          {
            "Réglage": "`OLLAMA_BASE_URL`",
            "Rôle": "Adresse de votre serveur Ollama ; la doc indique `http://host.docker.internal:11434` par défaut"
          },
          {
            "Réglage": "`OLLAMA_OPTIONAL=true`",
            "Rôle": "Un Ollama absent déclenche seulement un avertissement sans bloquer le démarrage"
          },
          {
            "Réglage": "Modèle d’embedding",
            "Rôle": "Choisi dans la configuration ; Ollama fait partie des options citées"
          },
          {
            "Réglage": "Version Lite",
            "Rôle": "Binaire unique avec SQLite et file en mémoire, sans base de données séparée"
          }
        ]
      },
      setup: {
        id: "setup",
        title: "Installer WeKnora",
        content: [
          "**L’ordre suit le README et le [guide d’installation](https://github.com/Tencent/WeKnora/blob/main/website-docs/01-getting-started/02-installation.md).**"
        ],
        numberedItems: [
          "Installez Docker, Docker Compose et Git.",
          "Lancez `git clone https://github.com/Tencent/WeKnora.git` puis `cd WeKnora`.",
          "Copiez `.env.example` en `.env` et définissez les mots de passe de la base et de Redis, `JWT_SECRET` et une `SYSTEM_AES_KEY` de 32 octets.",
          "Pour des modèles locaux, démarrez d’abord Ollama.",
          "Lancez `docker compose pull`, puis `docker compose up -d`.",
          "Ouvrez `http://localhost`, inscrivez-vous, ajoutez un modèle et une première base."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemples d’utilisation",
        items: [
          "**Interroger avec citations.** Chargez des fichiers dans une base et posez la question en Quick Q&A ; la réponse cite ses sources.",
          "**Travail en plusieurs étapes.** En raisonnement intelligent, un agent cherche, lit les documents et appelle des outils.",
          "**Construire un wiki.** Le mode wiki crée des pages liées sur les personnes, produits et concepts, avec retour en arrière.",
          "**Au terminal.** Avec la [CLI](https://github.com/Tencent/WeKnora/blob/main/cli/README.md) : `weknora doc upload notes.md`, puis `weknora chat \"summarise the design doc\"`."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs fréquentes",
        items: [
          "**Changer `SYSTEM_AES_KEY` lors d’une mise à jour.** Les identifiants stockés ne peuvent plus être déchiffrés.",
          "**Mettre à jour avec seulement `docker compose up -d`.** Les images en cache sont réutilisées ; lancez d’abord `docker compose pull`.",
          "**Utiliser `docker compose restart` après avoir modifié `.env`.** Les variables ne sont pas rechargées ; recréez le conteneur avec `docker compose up -d`.",
          "**Lancer `docker compose down -v`.** Le `-v` supprime aussi les volumes de données.",
          "**Mettre à jour sans sauvegarde.** Avant la 0.9.3, sauvegardez base, fichiers et clés ; l’outil `database_query` a été retiré."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Confidentialité et limites",
        content: [
          "**L’auto-hébergement garde les documents sur votre serveur seulement si les modèles et outils que vous branchez sont eux aussi locaux.**"
        ],
        items: [
          "Les fournisseurs de modèles cloud que vous ajoutez (le produit en liste 31, dont OpenAI, DeepSeek et Qwen) reçoivent vos questions et les passages envoyés avec.",
          "La recherche web, la synchronisation de sources et l’extension de navigateur sont facultatives et contactent les services que vous activez.",
          "Le README conseille de déployer le service dans un réseau privé et de ne pas l’exposer sur Internet.",
          "Le bac à sable Docker facultatif nécessite le socket Docker, que la documentation d’installation assimile à un accès root sur l’hôte.",
          "La documentation décrit la version Lite comme stockant et traitant les données entièrement en local, en n’écoutant par défaut que la machine locale.",
          "Une recherche de code de télémétrie ou d’analyse dans les sources n’a trouvé que la pile de traçage Langfuse facultative, dont l’indicateur de télémétrie est désactivé par défaut.",
          "Aucune politique de confidentialité pour l’usage auto-hébergé n’a été trouvée ; la WeChat Dialog Open Platform hébergée est un service Tencent distinct.",
          "Vérifiez vos droits avant d’indexer des documents contenant des données personnelles de tiers."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "WeKnora face aux alternatives",
        content: [
          "Ces outils répondent aussi aux questions à partir de vos documents."
        ],
        columns: [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        rows: [
          {
            Outil: "WeKnora",
            "À choisir si": "Vous voulez des agents, un wiki et des canaux de messagerie en plus des réponses citées",
            Prix: "Gratuit, auto-hébergé"
          },
          {
            Outil: "[DocsGPT](/fr/power-local-llm/docsgpt-review)",
            "À choisir si": "Vous voulez une plateforme auto-hébergée plus petite avec une API",
            Prix: "Auto-hébergement gratuit"
          },
          {
            Outil: "[AnythingLLM](/fr/power-local-llm/anythingllm-review)",
            "À choisir si": "Vous voulez une application de bureau pour discuter avec des fichiers",
            Prix: "Gratuit"
          },
          {
            Outil: "[RAGFlow](/fr/power-local-llm/ragflow-document-understanding-rag-review)",
            "À choisir si": "Vous voulez une analyse poussée de mises en page complexes",
            Prix: "Gratuit"
          },
          {
            Outil: "[MaxKB](/fr/power-local-llm/maxkb-review)",
            "À choisir si": "Vous voulez une autre plateforme de base de connaissances auto-hébergée venue de Chine",
            Prix: "Édition communautaire gratuite"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "WeKnora est-il gratuit ?",
            a: "Le code est sous licence MIT et peut être auto-hébergé gratuitement. La WeChat Dialog Open Platform et le modèle de serveur Tencent Cloud sont des services Tencent distincts avec leurs propres conditions."
          },
          {
            q: "Quelles langues prend-il en charge ?",
            a: "L’interface existe en chinois, anglais, japonais, coréen et russe, et le README en anglais, chinois, japonais et coréen. La documentation du produit est surtout en chinois."
          },
          {
            q: "A-t-il une API ou un serveur MCP ?",
            a: "Oui. Il dispose d’une API REST, d’un outil en ligne de commande `weknora` et d’un serveur MCP intégré qui publie des bases de connaissances pour des clients comme Cursor (désormais Grok Build) et Claude."
          },
          {
            q: "Plusieurs personnes peuvent-elles l’utiliser ?",
            a: "L’édition standard propose des espaces de travail avec quatre rôles et un journal d’audit. La version Lite est un espace de travail unique et ne demande aucune inscription."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: [
          "WeKnora convient aux équipes qui veulent des réponses citées sur leurs documents, plus des agents, un wiki et des canaux de messagerie sur leur propre serveur, et qui sont à l’aise avec Docker.",
          "Les réserves : aucun modèle n’est fourni, l’installation standard est une pile Docker de plusieurs services, l’application de bureau n’a pas encore d’installateur et l’essentiel de la documentation est en chinois."
        ]
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[GitHub](https://github.com/Tencent/WeKnora) — fonctions, licence et démarrage rapide.",
          "[Documentation](https://weknora.weixin.qq.com/docs/) — documentation du produit.",
          "[Installation](https://weknora.weixin.qq.com/docs/01-getting-started/02-installation) — prérequis et formes de déploiement.",
          "[Configuration](https://weknora.weixin.qq.com/docs/01-getting-started/04-configuration) — Ollama et variables d’environnement.",
          "[Lite et standard](https://github.com/Tencent/WeKnora/blob/main/docs/LITE.md) — la version en un seul binaire.",
          "[Releases](https://github.com/Tencent/WeKnora/releases/tag/v0.9.3) — version 0.9.3."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "À lire aussi",
        items: [
          "[AnythingLLM, PrivateGPT et Open WebUI comparés](/fr/power-local-llm/anythingllm-vs-privategpt-vs-openwebui-rag) — options de chat avec documents.",
          "[Test de RAGFlow](/fr/power-local-llm/ragflow-document-understanding-rag-review) — analyse de documents et recherche.",
          "[Annuaire des apps d’IA locale](/fr/directory) — d’autres outils d’IA locale."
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
    heroImage: "/images/weknora-review-hero-ja.webp",
    title: "WeKnoraレビュー：Tencent製のセルフホスト文書Q&A・エージェント・Wiki",
    seoTitle: "WeKnora：Ollama対応のセルフホスト文書AI",
    intro: "WeKnoraはTencentのオープンソースのプラットフォームで、手元の文書に出典付きで答え、エージェントを動かし、同じナレッジベースからWikiを作ります。自分で運用でき、Ollama経由でローカルモデルにつなげます。このレビューでは、導入方法、ローカルモデルの設定、外部に送られるデータ、比較対象を整理します。",
    metaDescription: "WeKnoraはTencent製のMITライセンスのセルフホスト基盤。出典付き文書Q&A、エージェント、Wikiを備えます。Ollama設定、データの流れ、制約を確認しました。",
    twitterDescription: "WeKnoraはTencent製のMITライセンスのセルフホスト基盤。出典付き文書Q&A、エージェント、Wikiを備えます。Ollama設定、データの流れ、制約を確認しました。",
    audience: "自分の文書から出典付きの回答を得たく、Dockerを使えて、何がローカルに残るかを知りたいチームやセルフホスト利用者向けです。",
    readTime: "5分で読める",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "weknora review",
    targetKeywords: [
      "weknora レビュー",
      "weknora ollama",
      "weknora セルフホスト",
      "tencent オープンソース rag",
      "社内文書 q&a"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**WeKnoraは、同じ文書群から出典付きの回答、推論エージェント、自動生成Wikiを作る、Tencentのセルフホスト型ナレッジ基盤です。ローカルモデルもクラウドモデルも使えます。** モデルは同梱されないため、文書をローカルに留めるにはOllamaなどのローカルモデルを接続する必要があります。",
    quickAnswerTop: {
      ja: {
        question: "WeKnoraはローカルモデルだけで動かせますか。",
        answer: "はい。同じナレッジベースから出典付き回答、エージェント、Wikiを利用できます。ドキュメントはローカルの選択肢としてOllamaを挙げ、データをローカルに保存する単一バイナリのLite版を説明しています。追加したクラウドの提供元には、送った質問と文章の一部が渡ります。",
        bullets: [
          "MITライセンスで、セルフホストは無料です。",
          "Docker Compose、Helm、またはLite版の単一バイナリ。デスクトップ版のインストーラーはまだ公開されていません。",
          "標準構成はCPU 4コア・RAM 8 GBから（モデルの重みは別）です。"
        ],
        updatedDate: "2026-12-22"
      }
    },
    toc: [
      {
        label: "クイックアンサー",
        anchor: "quick-answer"
      },
      {
        label: "WeKnoraの入手",
        anchor: "get-it"
      },
      {
        label: "概要",
        anchor: "at-a-glance"
      },
      {
        label: "主な機能",
        anchor: "what-is-weknora"
      },
      {
        label: "ハードウェア要件",
        anchor: "hardware-requirements"
      },
      {
        label: "ローカルモデルの設定",
        anchor: "local-setup"
      },
      {
        label: "WeKnoraの設定手順",
        anchor: "setup"
      },
      {
        label: "使い方の例",
        anchor: "usage-examples"
      },
      {
        label: "よくある失敗",
        anchor: "common-mistakes"
      },
      {
        label: "プライバシーと制約",
        anchor: "privacy"
      },
      {
        label: "代替ツール",
        anchor: "vs-alternatives"
      },
      {
        label: "よくある質問",
        anchor: "faq"
      },
      {
        label: "総評",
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
        id: "key-takeaways",
        title: "重要ポイント",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "WeKnoraは、文書への質問に答え、エージェントを実行し、Wikiを生成するオープンソースのナレッジ基盤です。"
          },
          {
            type: "plain-terms",
            text: "ファイルをアップロードするか情報源をつなぎ、質問すると、根拠となった箇所を示した回答が返ります。"
          }
        ],
        items: [
          "PDF、Word、PowerPoint、Excel、CSV、Markdown、HTML、EPUB、画像などを読み込みます。",
          "Feishu、Confluence、GitLab、Notion、Yuque、RSSなどの情報源を同期できます。",
          "サンドボックス内でスキルを動かすエージェント、組み込みMCPサーバー、REST APIを備えます。",
          "バージョン0.9.3は2026年12月25日に[公開](https://github.com/Tencent/WeKnora/releases/tag/v0.9.3)され、2027年1月1日にもコミットがありました。",
          "画面は中国語、英語、日本語、韓国語、ロシア語に対応しています。"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorumはWeKnoraを実機で検証していません。本レビューはリポジトリと公式ドキュメントに基づきます。"
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "WeKnoraの入手",
        content: [
          "**リポジトリをクローンし、`.env.example`を`.env`にコピーして、`docker compose pull`と`docker compose up -d`を実行します。Web画面は`http://localhost`で開きます。**"
        ],
        columns: [
          "項目",
          "リンク"
        ],
        rows: [
          {
            "項目": "公式サイト",
            "リンク": "[weknora.weixin.qq.com](https://weknora.weixin.qq.com)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[GitHubのWeKnora](https://github.com/Tencent/WeKnora)"
          },
          {
            "項目": "ドキュメント",
            "リンク": "[製品ドキュメント](https://weknora.weixin.qq.com/docs/)"
          },
          {
            "項目": "インストールガイド",
            "リンク": "[導入手順と要件](https://weknora.weixin.qq.com/docs/01-getting-started/02-installation)"
          },
          {
            "項目": "ホスト型の選択肢",
            "リンク": "[WeChat Dialog Open Platform](https://chatbot.weixin.qq.com)"
          }
        ],
        note: "Docker、Docker Compose、Gitを使えるターミナルが必要です。Releasesページにダウンロード用ファイルはなく、READMEによればデスクトップ版のインストーラーも未公開です。`JWT_SECRET`と`SYSTEM_AES_KEY`は初回起動前に生成し、アップグレード時のために保管してください。"
      },
      atAGlance: {
        id: "at-a-glance",
        title: "概要",
        columns: [
          "項目",
          "WeKnora"
        ],
        rows: [
          {
            "項目": "バージョン",
            WeKnora: "0.9.3"
          },
          {
            "項目": "最終更新",
            WeKnora: "2027年1月1日"
          },
          {
            "項目": "ライセンス",
            WeKnora: "MIT（サードパーティ部品を除く）"
          },
          {
            "項目": "対応環境",
            WeKnora: "セルフホスト：Docker Compose、Kubernetes（Helm）、Lite版バイナリ"
          },
          {
            "項目": "ローカルモデル",
            WeKnora: "OllamaとOpenAI互換API"
          },
          {
            "項目": "価格",
            WeKnora: "セルフホストは無料"
          },
          {
            "項目": "開発元",
            WeKnora: "Tencent（オープンソースプロジェクト）"
          }
        ]
      },
      whatIs: {
        id: "what-is-weknora",
        title: "WeKnoraでできること",
        content: [
          "**WeKnoraは文書を、検索・質問・更新ができるナレッジベースにします。** クイックQ&Aはナレッジベースから答えて使った出典を示し、スマート推論は手順を計画し、文書を読み、ツールやスキルを呼び出すエージェントを動かします。",
          "Wikiモードでは、人物・製品・概念を出典付きのリンク済みページに抽出します。ページは編集でき、ロールバックも可能です。",
          "検索はキーワードとベクトルを組み合わせて再ランキングします。PostgreSQL（pgvector）のほか、Elasticsearch、Milvus、Weaviate、Qdrantなども使えます。",
          "質問はWeCom、Feishu、Slack、Telegramなどのチャットアプリ、Webサイトのウィジェット、コマンドライン、Cursor（現 Grok Build）やClaudeなどのMCPクライアントからも送れます。",
          "[リリースノート](https://github.com/Tencent/WeKnora/releases/tag/v0.9.3)によると、0.9.3ではモデル利用の予算と代替モデル、失敗するツール呼び出しを繰り返すエージェントの停止、未完了のWiki生成の再開、WPSファイルの取り込みが加わりました。"
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "ハードウェア要件",
        content: [
          "**[インストールガイド](https://github.com/Tencent/WeKnora/blob/main/website-docs/01-getting-started/02-installation.md)（中国語）は、標準のDocker構成にCPU 4コア・RAM 8GB以上を勧めています。**"
        ],
        items: [
          "Docker 20.10以上とDocker Compose v2。",
          "8GBにはOllamaのモデルの重みは含まれません。",
          "MilvusやOpenSearch、Langfuseなどの追加部品はより多くのメモリが必要です。",
          "ディスク容量はナレッジベースの規模によります。",
          "Kubernetesへの導入は1.25以上が必要です。"
        ]
      },
      details: {
        id: "local-setup",
        title: "Ollamaでローカルモデルを設定する",
        content: [
          "**先にOllamaを起動し、WeKnoraのモデル提供元として追加します。** 設定ガイドには、Ollamaの埋め込みモデル名、`OLLAMA_BASE_URL`、メモリに関する注意が載っています。"
        ],
        columns: [
          "設定",
          "目的"
        ],
        rows: [
          {
            "設定": "`ollama serve`",
            "目的": "WeKnoraより先にローカルのモデル実行環境を起動する"
          },
          {
            "設定": "`OLLAMA_BASE_URL`",
            "目的": "Ollamaサーバーの宛先。ドキュメントは`http://host.docker.internal:11434`を既定値としている"
          },
          {
            "設定": "`OLLAMA_OPTIONAL=true`",
            "目的": "Ollamaがなくても警告のみで起動を止めない"
          },
          {
            "設定": "埋め込みモデル",
            "目的": "設定画面で選ぶ。Ollamaも選択肢に含まれる"
          },
          {
            "設定": "Lite版",
            "目的": "SQLiteとメモリ内キューを使う単一バイナリで、別のデータベースは不要"
          }
        ]
      },
      setup: {
        id: "setup",
        title: "WeKnoraの設定手順",
        content: [
          "**順序はREADMEと[インストールガイド](https://github.com/Tencent/WeKnora/blob/main/website-docs/01-getting-started/02-installation.md)に沿っています。**"
        ],
        numberedItems: [
          "Docker、Docker Compose、Gitを導入します。",
          "`git clone https://github.com/Tencent/WeKnora.git`の後、`cd WeKnora`を実行します。",
          "`.env.example`を`.env`にコピーし、データベースとRedisのパスワード、`JWT_SECRET`、32バイトの`SYSTEM_AES_KEY`を設定します。",
          "ローカルモデルを使う場合は先にOllamaを起動します。",
          "`docker compose pull`の後、`docker compose up -d`を実行します。",
          "`http://localhost`を開き、登録してモデルと最初のナレッジベースを追加します。"
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使い方の例",
        items: [
          "**出典付きで質問。** ファイルをナレッジベースに入れ、Quick Q&Aで尋ねると出典が示されます。",
          "**複数段階の作業。** スマート推論ではエージェントが検索、文書の読み込み、ツール呼び出しを行います。",
          "**Wikiを作る。** Wikiモードは人物・製品・概念の相互リンクしたページを作り、元に戻せます。",
          "**端末から。** [CLI](https://github.com/Tencent/WeKnora/blob/main/cli/README.md)で`weknora doc upload notes.md`の後、`weknora chat \"summarise the design doc\"`。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくある失敗",
        items: [
          "**アップグレード時に`SYSTEM_AES_KEY`を変える。** 保存した認証情報が復号できなくなります。",
          "**`docker compose up -d`だけで更新する。** キャッシュのイメージが使われます。先に`docker compose pull`を実行します。",
          "**`.env`を編集して`docker compose restart`する。** 環境変数は再読み込みされません。`docker compose up -d`で作り直します。",
          "**`docker compose down -v`を実行する。** `-v`はデータボリュームも削除します。",
          "**バックアップせずに更新する。** 0.9.3の前にDB、ファイル、鍵を保存します。`database_query`ツールは廃止されました。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "プライバシーと制約",
        content: [
          "**セルフホストで文書がサーバー内に留まるのは、接続するモデルやツールもローカルの場合だけです。**"
        ],
        items: [
          "追加したクラウドのモデル提供元（製品はOpenAI、DeepSeek、Qwenなど31社を挙げています）には、質問と一緒に送った文章の一部が渡ります。",
          "Web検索、情報源の同期、ブラウザ拡張は任意で、有効にしたサービスと通信します。",
          "READMEは、公開インターネットに出さず、私設ネットワーク内で運用するよう勧めています。",
          "任意のDockerサンドボックスにはDockerソケットが必要で、導入ドキュメントはこれをホスト上のroot権限と同等としています。",
          "ドキュメントによると、Lite版はデータの保存と処理がすべてローカルで、既定ではローカルマシンのみで待ち受けます。",
          "ソース内でテレメトリや解析のコードを検索したところ、任意のLangfuseトレーシング環境だけが見つかり、そのテレメトリ設定は既定でオフです。",
          "セルフホスト利用向けのプライバシーポリシーは見つかりませんでした。ホスト型のWeChat Dialog Open Platformは別のTencentサービスです。",
          "第三者の個人情報を含む文書を取り込む前に、扱う権限を確認してください。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "WeKnoraと代替ツールの比較",
        content: [
          "次のツールも、手元の文書から質問に答えます。"
        ],
        columns: [
          "ツール",
          "向いている場合",
          "価格"
        ],
        rows: [
          {
            "ツール": "WeKnora",
            "向いている場合": "出典付き回答に加えて、エージェント、Wiki、チャットアプリ連携が欲しい",
            "価格": "無料（セルフホスト）"
          },
          {
            "ツール": "[DocsGPT](/ja/power-local-llm/docsgpt-review)",
            "向いている場合": "APIを備えた、より小さなセルフホスト基盤が欲しい",
            "価格": "セルフホスト無料"
          },
          {
            "ツール": "[AnythingLLM](/ja/power-local-llm/anythingllm-review)",
            "向いている場合": "ファイルと対話するデスクトップアプリが欲しい",
            "価格": "無料"
          },
          {
            "ツール": "[RAGFlow](/ja/power-local-llm/ragflow-document-understanding-rag-review)",
            "向いている場合": "複雑なレイアウトの文書を深く解析したい",
            "価格": "無料"
          },
          {
            "ツール": "[MaxKB](/ja/power-local-llm/maxkb-review)",
            "向いている場合": "中国発の別のセルフホスト型ナレッジ基盤を探している",
            "価格": "コミュニティ版は無料"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "WeKnoraは無料ですか。",
            a: "コードはMITライセンスで、セルフホストは無料です。WeChat Dialog Open PlatformとTencent Cloudのサーバーテンプレートは、別のTencentサービスで、それぞれ独自の条件があります。"
          },
          {
            q: "日本語で使えますか。",
            a: "画面は日本語にも対応しており、READMEにも日本語版があります。画面は中国語、英語、日本語、韓国語、ロシア語に対応しますが、製品ドキュメントは主に中国語です。"
          },
          {
            q: "APIやMCPサーバーはありますか。",
            a: "あります。REST API、コマンドラインツール`weknora`、そしてCursor（現 Grok Build）やClaudeなどのクライアントへナレッジベースを公開する組み込みMCPサーバーを備えます。"
          },
          {
            q: "複数人で使えますか。",
            a: "標準版は4つのロールと監査ログを持つワークスペースを備えます。Lite版は単一のワークスペースで、登録は不要です。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "総評",
        content: [
          "WeKnoraは、出典付きの文書回答に加えて、エージェント、Wiki、チャットアプリ連携を自前のサーバーで使いたく、Dockerに慣れているチームに向きます。",
          "留意点は、モデルが同梱されないこと、標準構成が複数サービスのDocker構成であること、デスクトップ版にインストーラーがまだないこと、ドキュメントの大半が中国語であることです。"
        ]
      },
      sources: {
        id: "sources",
        title: "情報源",
        items: [
          "[GitHub](https://github.com/Tencent/WeKnora) — 機能、ライセンス、クイックスタート。",
          "[ドキュメント](https://weknora.weixin.qq.com/docs/) — 製品ドキュメント。",
          "[インストール](https://weknora.weixin.qq.com/docs/01-getting-started/02-installation) — 要件と展開方法。",
          "[設定](https://weknora.weixin.qq.com/docs/01-getting-started/04-configuration) — Ollamaと環境変数。",
          "[LiteとStandard](https://github.com/Tencent/WeKnora/blob/main/docs/LITE.md) — 単一バイナリ版。",
          "[Releases](https://github.com/Tencent/WeKnora/releases/tag/v0.9.3) — バージョン0.9.3。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[AnythingLLM・PrivateGPT・Open WebUIの比較](/ja/power-local-llm/anythingllm-vs-privategpt-vs-openwebui-rag) — 文書チャットの選択肢。",
          "[RAGFlowレビュー](/ja/power-local-llm/ragflow-document-understanding-rag-review) — 文書解析と検索。",
          "[ローカルAIアプリ ディレクトリ](/ja/directory) — そのほかのローカルAIツール。"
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
    heroImage: "/images/weknora-review-hero-zh.webp",
    title: "WeKnora 评测：腾讯出品的自托管文档问答、智能体与 Wiki",
    seoTitle: "WeKnora 评测：自托管文档问答",
    intro: "WeKnora 是腾讯开源的平台，能基于你的文档给出带引用的回答，运行智能体，并从同一批知识库生成 Wiki。你自己部署，可通过 Ollama 接入本地模型。本评测涵盖安装、本地模型设置、哪些数据会联网，以及可比较的替代方案。",
    metaDescription: "WeKnora 是腾讯开源、MIT 许可的自托管平台，提供带引用的文档问答、智能体和 Wiki。介绍 Ollama 配置、数据流向与限制。",
    twitterDescription: "WeKnora 是腾讯开源、MIT 许可的自托管平台，提供带引用的文档问答、智能体和 Wiki。介绍 Ollama 配置、数据流向与限制。",
    audience: "希望从自有文档获得带引用回答、会用 Docker，并想弄清哪些数据留在本地的团队和自托管用户。",
    readTime: "阅读约5分钟",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "weknora review",
    targetKeywords: [
      "weknora 评测",
      "weknora ollama",
      "weknora 自托管",
      "腾讯 开源 rag",
      "私有文档问答"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**WeKnora 是腾讯的自托管知识平台，能用同一批文档生成带引用的回答、推理智能体和自动构建的 Wiki，可搭配本地或云端模型。** 它不内置模型，只有接入 Ollama 等本地模型，文档才会留在本地。",
    quickAnswerTop: {
      zh: {
        question: "WeKnora 能只用本地模型运行吗？",
        answer: "可以。同一套知识库同时支持带引用的回答、智能体和 Wiki；文档把 Ollama 列为本地选项，并介绍了把数据保存在本地的单文件 Lite 版。你添加的任何云端模型服务商，都会收到发送给它的问题和文本片段。",
        bullets: [
          "MIT 许可，自托管免费。",
          "Docker Compose、Helm 或 Lite 单文件；桌面端安装包尚未发布。",
          "标准部署起步为 4 核 CPU、8 GB 内存，不含模型权重。"
        ],
        updatedDate: "2026-12-22"
      }
    },
    toc: [
      {
        label: "快速回答",
        anchor: "quick-answer"
      },
      {
        label: "获取 WeKnora",
        anchor: "get-it"
      },
      {
        label: "一览",
        anchor: "at-a-glance"
      },
      {
        label: "功能介绍",
        anchor: "what-is-weknora"
      },
      {
        label: "硬件要求",
        anchor: "hardware-requirements"
      },
      {
        label: "本地模型设置",
        anchor: "local-setup"
      },
      {
        label: "如何设置 WeKnora",
        anchor: "setup"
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
        label: "隐私与限制",
        anchor: "privacy"
      },
      {
        label: "替代方案",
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
            text: "WeKnora 是开源知识平台，可回答关于你文档的问题、运行智能体并生成 Wiki。"
          },
          {
            type: "plain-terms",
            text: "你上传文件或连接数据源，提出问题，得到标明出处段落的回答。"
          }
        ],
        items: [
          "可读取 PDF、Word、PowerPoint、Excel、CSV、Markdown、HTML、EPUB、图片等。",
          "可同步飞书、Confluence、GitLab、Notion、语雀和 RSS 等数据源。",
          "提供在沙箱中运行技能的智能体、内置 MCP 服务器和 REST API。",
          "0.9.3 版于 2026 年 12 月 25 日[发布](https://github.com/Tencent/WeKnora/releases/tag/v0.9.3)，代码仓库在 2027 年 1 月 1 日仍有提交。",
          "界面支持中文、英文、日文、韩文和俄文。"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum 未实际上手测试 WeKnora。本评测依据代码仓库和官方文档。"
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "获取 WeKnora",
        content: [
          "**克隆仓库，把 `.env.example` 复制为 `.env`，然后运行 `docker compose pull` 和 `docker compose up -d`；网页界面在 `http://localhost` 打开。**"
        ],
        columns: [
          "项目",
          "链接"
        ],
        rows: [
          {
            "项目": "官网",
            "链接": "[weknora.weixin.qq.com](https://weknora.weixin.qq.com)"
          },
          {
            "项目": "源代码",
            "链接": "[GitHub 上的 WeKnora](https://github.com/Tencent/WeKnora)"
          },
          {
            "项目": "文档",
            "链接": "[产品文档](https://weknora.weixin.qq.com/docs/)"
          },
          {
            "项目": "安装指南",
            "链接": "[安装部署与要求](https://weknora.weixin.qq.com/docs/01-getting-started/02-installation)"
          },
          {
            "项目": "托管选项",
            "链接": "[微信对话开放平台](https://chatbot.weixin.qq.com)"
          }
        ],
        note: "需要装有 Docker、Docker Compose 和 Git 的终端。Releases 页面没有可下载文件，README 也说明桌面应用尚无已发布的安装包。请在首次启动前生成 `JWT_SECRET` 和 `SYSTEM_AES_KEY`，并为升级妥善保存。"
      },
      atAGlance: {
        id: "at-a-glance",
        title: "一览",
        columns: [
          "属性",
          "WeKnora"
        ],
        rows: [
          {
            "属性": "版本",
            WeKnora: "0.9.3"
          },
          {
            "属性": "最近更新",
            WeKnora: "2027年1月1日"
          },
          {
            "属性": "许可证",
            WeKnora: "MIT（第三方组件除外）"
          },
          {
            "属性": "平台",
            WeKnora: "自托管：Docker Compose、Kubernetes（Helm）、Lite 单文件"
          },
          {
            "属性": "本地模型",
            WeKnora: "Ollama 及兼容 OpenAI 的 API"
          },
          {
            "属性": "价格",
            WeKnora: "自托管免费"
          },
          {
            "属性": "维护方",
            WeKnora: "腾讯（开源项目）"
          }
        ]
      },
      whatIs: {
        id: "what-is-weknora",
        title: "WeKnora 能做什么",
        content: [
          "**WeKnora 把文档变成可检索、可提问、可持续更新的知识库。** 快速问答基于知识库作答并标出所用来源；智能推理则运行智能体，规划步骤、阅读文档并调用工具和技能。",
          "Wiki 模式会把人物、产品和概念提取为带来源引用、相互链接的页面；页面可编辑，也可回滚。",
          "检索结合关键词与向量搜索并重排序，可使用带 pgvector 的 PostgreSQL，或 Elasticsearch、Milvus、Weaviate、Qdrant 等存储。",
          "提问也可通过企业微信、飞书、Slack、Telegram 等聊天应用、网站挂件、命令行，或 Cursor（现名 Grok Build）、Claude 等 MCP 客户端发起。",
          "据[版本说明](https://github.com/Tencent/WeKnora/releases/tag/v0.9.3)，0.9.3 新增模型用量预算与备用模型，让反复调用失败工具的智能体停下来，可续建未完成的 Wiki，并支持导入 WPS 文件。"
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "硬件要求",
        content: [
          "**[安装指南](https://github.com/Tencent/WeKnora/blob/main/website-docs/01-getting-started/02-installation.md)建议标准 Docker 部署至少 4 核 CPU、8 GB 内存。**"
        ],
        items: [
          "Docker 20.10 或更高版本，配合 Docker Compose v2。",
          "8 GB 不含 Ollama 模型权重。",
          "Milvus、OpenSearch、Langfuse 等可选组件需要更多内存。",
          "磁盘空间取决于知识库规模。",
          "Kubernetes 部署需要 1.25 或更高版本。"
        ]
      },
      details: {
        id: "local-setup",
        title: "用 Ollama 设置本地模型",
        content: [
          "**先启动 Ollama，再把它作为模型提供商添加到 WeKnora。** 配置指南涵盖 Ollama 嵌入模型名称、`OLLAMA_BASE_URL` 和内存说明。"
        ],
        columns: [
          "设置",
          "用途"
        ],
        rows: [
          {
            "设置": "`ollama serve`",
            "用途": "在 WeKnora 之前启动本地模型运行环境"
          },
          {
            "设置": "`OLLAMA_BASE_URL`",
            "用途": "Ollama 服务器地址；文档给出的默认值为 `http://host.docker.internal:11434`"
          },
          {
            "设置": "`OLLAMA_OPTIONAL=true`",
            "用途": "找不到 Ollama 时仅告警，不阻止启动"
          },
          {
            "设置": "嵌入模型",
            "用途": "在配置中选择；Ollama 在可选项之列"
          },
          {
            "设置": "Lite 版",
            "用途": "单文件，使用 SQLite 和内存队列，无需单独数据库"
          }
        ]
      },
      setup: {
        id: "setup",
        title: "如何设置 WeKnora",
        content: [
          "**步骤顺序依照 README 和[安装指南](https://github.com/Tencent/WeKnora/blob/main/website-docs/01-getting-started/02-installation.md)。**"
        ],
        numberedItems: [
          "安装 Docker、Docker Compose 和 Git。",
          "运行 `git clone https://github.com/Tencent/WeKnora.git` 和 `cd WeKnora`。",
          "把 `.env.example` 复制为 `.env`，设置数据库和 Redis 密码、`JWT_SECRET` 以及 32 字节的 `SYSTEM_AES_KEY`。",
          "使用本地模型时，先启动 Ollama。",
          "运行 `docker compose pull`，再运行 `docker compose up -d`。",
          "打开 `http://localhost`，注册后添加模型和第一个知识库。"
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使用示例",
        items: [
          "**带引用提问。**把文件传入知识库，在 Quick Q&A 中提问，回答会标明来源。",
          "**多步任务。**在智能推理模式下，智能体会检索、阅读文档并调用工具。",
          "**构建 Wiki。**Wiki 模式生成关于人物、产品和概念的互链页面，并可回滚。",
          "**在终端使用。**通过 [CLI](https://github.com/Tencent/WeKnora/blob/main/cli/README.md)：`weknora doc upload notes.md`，再运行 `weknora chat \"summarise the design doc\"`。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        items: [
          "**升级时更换 `SYSTEM_AES_KEY`。**已保存的凭据将无法解密。",
          "**升级时只运行 `docker compose up -d`。**会复用缓存镜像，应先运行 `docker compose pull`。",
          "**改完 `.env` 后用 `docker compose restart`。**环境变量不会重新加载，应用 `docker compose up -d` 重建容器。",
          "**运行 `docker compose down -v`。**`-v` 会连数据卷一起删除。",
          "**不备份就升级。**升级到 0.9.3 前备份数据库、文件和密钥；`database_query` 工具已移除。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "隐私与限制",
        content: [
          "**只有连接的模型和工具也是本地的，自托管才能让文档留在你的服务器上。**"
        ],
        items: [
          "你添加的云端模型服务商（产品列出 31 家，包括 OpenAI、DeepSeek 和通义千问）会收到你的问题及随问题发送的文本片段。",
          "联网搜索、数据源同步和浏览器扩展均为可选项，启用后会联系对应服务。",
          "README 建议部署在内部网络中，不要直接暴露到公网。",
          "可选的 Docker 沙箱需要挂载 Docker socket，安装文档将其等同于宿主机上的 root 权限。",
          "文档称 Lite 版的数据存储和处理完全在本地，默认只监听本机。",
          "在源码中搜索遥测或分析代码，只发现可选的 Langfuse 追踪组件，其遥测开关默认为关闭。",
          "没有找到针对自托管使用的隐私政策；托管的微信对话开放平台是腾讯的另一项服务。",
          "索引含有他人个人信息的文档前，请先确认你有权这样做。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "WeKnora 与替代方案对比",
        content: [
          "这些工具同样能基于你的文档回答问题。"
        ],
        columns: [
          "工具",
          "适合场景",
          "价格"
        ],
        rows: [
          {
            "工具": "WeKnora",
            "适合场景": "除带引用的回答外，还想要智能体、Wiki 和聊天应用渠道",
            "价格": "免费，自托管"
          },
          {
            "工具": "[DocsGPT](/zh/power-local-llm/docsgpt-review)",
            "适合场景": "想要带 API 的更小型自托管平台",
            "价格": "自托管免费"
          },
          {
            "工具": "[AnythingLLM](/zh/power-local-llm/anythingllm-review)",
            "适合场景": "想要能与文件对话的桌面应用",
            "价格": "免费"
          },
          {
            "工具": "[RAGFlow](/zh/power-local-llm/ragflow-document-understanding-rag-review)",
            "适合场景": "想要深度解析复杂版式文档",
            "价格": "免费"
          },
          {
            "工具": "[MaxKB](/zh/power-local-llm/maxkb-review)",
            "适合场景": "想要另一款来自中国的自托管知识库平台",
            "价格": "社区版免费"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "WeKnora 免费吗？",
            a: "代码为 MIT 许可，自托管免费。微信对话开放平台和腾讯云服务器模板是腾讯的独立服务，有各自的条款。"
          },
          {
            q: "支持哪些语言？",
            a: "界面支持中文、英文、日文、韩文和俄文，README 提供英文、中文、日文和韩文版本。产品文档以中文为主。"
          },
          {
            q: "有 API 或 MCP 服务器吗？",
            a: "有。提供 REST API、命令行工具 `weknora`，以及把知识库发布给 Cursor（现名 Grok Build）、Claude 等客户端的内置 MCP 服务器。"
          },
          {
            q: "可以多人使用吗？",
            a: "标准版提供含四种角色和审计日志的工作空间。Lite 版为单一工作空间，无需注册。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: [
          "WeKnora 适合想在自己服务器上同时获得带引用的文档回答、智能体、Wiki 和聊天应用渠道，且熟悉 Docker 的团队。",
          "需要注意：不内置模型，标准部署是由多个服务组成的 Docker 栈，桌面应用尚无安装包，文档以中文为主。"
        ]
      },
      sources: {
        id: "sources",
        title: "来源",
        items: [
          "[GitHub](https://github.com/Tencent/WeKnora) — 功能、许可证和快速开始。",
          "[文档](https://weknora.weixin.qq.com/docs/) — 产品文档。",
          "[安装](https://weknora.weixin.qq.com/docs/01-getting-started/02-installation) — 要求与部署形态。",
          "[配置](https://weknora.weixin.qq.com/docs/01-getting-started/04-configuration) — Ollama 与环境变量。",
          "[Lite 与标准版](https://github.com/Tencent/WeKnora/blob/main/docs/LITE.md) — 单文件版本。",
          "[Releases](https://github.com/Tencent/WeKnora/releases/tag/v0.9.3) — 0.9.3 版。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
          "[AnythingLLM、PrivateGPT 与 Open WebUI 对比](/zh/power-local-llm/anythingllm-vs-privategpt-vs-openwebui-rag) — 文档对话方案对比。",
          "[RAGFlow 评测](/zh/power-local-llm/ragflow-document-understanding-rag-review) — 文档解析与检索。",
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
    heroImage: "/images/weknora-review-hero-pt.webp",
    title: "Análise do WeKnora: perguntas a documentos, agentes e wiki auto-hospedados da Tencent",
    seoTitle: "WeKnora: IA para documentos auto-hospedada com Ollama",
    intro: "O WeKnora é a plataforma de código aberto da Tencent que responde perguntas sobre seus documentos com fontes citadas, executa agentes e gera um wiki a partir das mesmas bases de conhecimento. Você mesmo o hospeda e pode conectar um modelo local pelo Ollama. Esta análise cobre a instalação, a configuração local, o que vai para a internet e com o que comparar.",
    metaDescription: "WeKnora, plataforma auto-hospedada (MIT) da Tencent: respostas citadas sobre seus documentos, agentes e wiki. Com Ollama, fluxo de dados e limites.",
    twitterDescription: "WeKnora, plataforma auto-hospedada (MIT) da Tencent: respostas citadas sobre seus documentos, agentes e wiki. Com Ollama, fluxo de dados e limites.",
    audience: "Equipes e quem auto-hospeda e quer respostas citadas dos próprios documentos, sabe usar Docker e precisa saber o que fica local.",
    readTime: "5 min de leitura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "weknora review",
    targetKeywords: [
      "análise weknora",
      "weknora ollama",
      "weknora auto-hospedado",
      "rag código aberto tencent",
      "perguntas a documentos privadas"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**O WeKnora é a plataforma de conhecimento auto-hospedada da Tencent que transforma o mesmo conjunto de documentos em respostas com citações, um agente de raciocínio e um wiki gerado automaticamente, com modelos locais ou na nuvem.** Ele não inclui nenhum modelo, então os documentos só ficam locais se você conectar um modelo local como o Ollama.",
    quickAnswerTop: {
      pt: {
        question: "O WeKnora pode rodar só com modelos locais?",
        answer: "Sim. As mesmas bases de conhecimento servem respostas citadas, agentes e um wiki; a documentação cita o Ollama como opção local e descreve uma versão Lite de um único binário que guarda os dados localmente. Qualquer provedor na nuvem adicionado recebe as perguntas e trechos enviados.",
        bullets: [
          "Licença MIT, grátis para auto-hospedar.",
          "Docker Compose, Helm ou um binário Lite; ainda não há instalador de desktop publicado.",
          "A instalação padrão começa com 4 núcleos de CPU e 8 GB de RAM, sem contar os pesos dos modelos."
        ],
        updatedDate: "2026-12-22"
      }
    },
    toc: [
      {
        label: "Resposta rápida",
        anchor: "quick-answer"
      },
      {
        label: "Obter o WeKnora",
        anchor: "get-it"
      },
      {
        label: "Visão geral",
        anchor: "at-a-glance"
      },
      {
        label: "O que ele faz",
        anchor: "what-is-weknora"
      },
      {
        label: "Requisitos de hardware",
        anchor: "hardware-requirements"
      },
      {
        label: "Modelo local",
        anchor: "local-setup"
      },
      {
        label: "Como configurar o WeKnora",
        anchor: "setup"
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
        label: "Privacidade e limites",
        anchor: "privacy"
      },
      {
        label: "Alternativas",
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
            text: "O WeKnora é uma plataforma de conhecimento de código aberto que responde perguntas sobre seus documentos, executa agentes e gera um wiki."
          },
          {
            type: "plain-terms",
            text: "Você envia arquivos ou conecta fontes, faz perguntas e recebe respostas que citam os trechos de onde vieram."
          }
        ],
        items: [
          "Lê PDF, Word, PowerPoint, Excel, CSV, Markdown, HTML, EPUB, imagens e mais.",
          "Sincroniza fontes como Feishu, Confluence, GitLab, Notion, Yuque e RSS.",
          "Inclui agentes com skills em um sandbox, um servidor MCP integrado e uma API REST.",
          "A versão 0.9.3 foi [lançada](https://github.com/Tencent/WeKnora/releases/tag/v0.9.3) em 25 de dezembro de 2026 e o repositório teve commits em 1º de janeiro de 2027.",
          "A interface está em chinês, inglês, japonês, coreano e russo."
        ],
        callouts: [
          {
            type: "note",
            text: "A PromptQuorum não fez teste prático do WeKnora. Esta análise se baseia no repositório e na documentação."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Obter o WeKnora",
        content: [
          "**Clone o repositório, copie `.env.example` para `.env` e execute `docker compose pull` e `docker compose up -d`; a interface web abre em `http://localhost`.**"
        ],
        columns: [
          "Item",
          "Link"
        ],
        rows: [
          {
            Item: "Site",
            Link: "[weknora.weixin.qq.com](https://weknora.weixin.qq.com)"
          },
          {
            Item: "Código-fonte",
            Link: "[WeKnora no GitHub](https://github.com/Tencent/WeKnora)"
          },
          {
            Item: "Documentação",
            Link: "[Documentação do produto](https://weknora.weixin.qq.com/docs/)"
          },
          {
            Item: "Guia de instalação",
            Link: "[Instalação e requisitos](https://weknora.weixin.qq.com/docs/01-getting-started/02-installation)"
          },
          {
            Item: "Opção hospedada",
            Link: "[WeChat Dialog Open Platform](https://chatbot.weixin.qq.com)"
          }
        ],
        note: "É preciso um terminal com Docker, Docker Compose e Git. A página de Releases não traz arquivos para baixar e o README informa que o app de desktop ainda não tem instalador publicado. Gere `JWT_SECRET` e `SYSTEM_AES_KEY` antes da primeira inicialização e guarde-os para as atualizações."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "Visão geral",
        columns: [
          "Atributo",
          "WeKnora"
        ],
        rows: [
          {
            Atributo: "Versão",
            WeKnora: "0.9.3"
          },
          {
            Atributo: "Última atualização",
            WeKnora: "1º de janeiro de 2027"
          },
          {
            Atributo: "Licença",
            WeKnora: "MIT (exceto componentes de terceiros)"
          },
          {
            Atributo: "Plataforma",
            WeKnora: "Auto-hospedado: Docker Compose, Kubernetes (Helm), binário Lite"
          },
          {
            Atributo: "Modelos locais",
            WeKnora: "Ollama e APIs compatíveis com OpenAI"
          },
          {
            Atributo: "Preço",
            WeKnora: "Grátis para auto-hospedar"
          },
          {
            Atributo: "Mantenedor",
            WeKnora: "Tencent (projeto de código aberto)"
          }
        ]
      },
      whatIs: {
        id: "what-is-weknora",
        title: "O que o WeKnora faz",
        content: [
          "**O WeKnora transforma documentos em bases de conhecimento que você pode pesquisar, consultar e manter atualizadas.** O Q&A rápido responde a partir da base e cita as fontes usadas; o raciocínio inteligente executa um agente que planeja etapas, lê documentos e chama ferramentas e skills.",
          "Um modo wiki extrai pessoas, produtos e conceitos em páginas ligadas, com citações de origem; as páginas podem ser editadas e revertidas.",
          "A busca combina palavras-chave e vetores com reclassificação, sobre PostgreSQL com pgvector ou armazenamentos como Elasticsearch, Milvus, Weaviate e Qdrant.",
          "As perguntas também podem chegar por apps de chat como WeCom, Feishu, Slack e Telegram, um widget de site, a linha de comando ou clientes MCP como Cursor (agora Grok Build) e Claude.",
          "Segundo as [notas de versão](https://github.com/Tencent/WeKnora/releases/tag/v0.9.3), a 0.9.3 traz orçamentos de uso de modelos com modelos reserva, interrompe agentes presos em chamadas de ferramentas que falham, permite retomar wikis inacabados e importa arquivos WPS."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Requisitos de hardware",
        content: [
          "**O [guia de instalação](https://github.com/Tencent/WeKnora/blob/main/website-docs/01-getting-started/02-installation.md) (em chinês) sugere pelo menos 4 núcleos de CPU e 8 GB de RAM para a instalação padrão com Docker.**"
        ],
        items: [
          "Docker 20.10 ou mais novo com Docker Compose v2.",
          "Os 8 GB não incluem os pesos dos modelos do Ollama.",
          "Componentes opcionais como Milvus, OpenSearch ou Langfuse precisam de mais memória.",
          "O espaço em disco depende do tamanho das bases de conhecimento.",
          "Instalações em Kubernetes exigem a versão 1.25 ou mais nova."
        ]
      },
      details: {
        id: "local-setup",
        title: "Configurar um modelo local com o Ollama",
        content: [
          "**Inicie o Ollama primeiro e depois adicione-o como provedor de modelos no WeKnora.** O guia de configuração trata do nome do modelo de embeddings do Ollama, de `OLLAMA_BASE_URL` e de observações sobre memória."
        ],
        columns: [
          "Ajuste",
          "Finalidade"
        ],
        rows: [
          {
            Ajuste: "`ollama serve`",
            Finalidade: "Inicia o ambiente de modelos local antes do WeKnora"
          },
          {
            Ajuste: "`OLLAMA_BASE_URL`",
            Finalidade: "Onde seu servidor Ollama responde; a documentação indica `http://host.docker.internal:11434` como padrão"
          },
          {
            Ajuste: "`OLLAMA_OPTIONAL=true`",
            Finalidade: "Se o Ollama estiver ausente, apenas avisa e não interrompe a inicialização"
          },
          {
            Ajuste: "Modelo de embeddings",
            Finalidade: "Escolhido na configuração; o Ollama está entre as opções"
          },
          {
            Ajuste: "Versão Lite",
            Finalidade: "Binário único com SQLite e fila em memória, sem banco de dados separado"
          }
        ]
      },
      setup: {
        id: "setup",
        title: "Como configurar o WeKnora",
        content: [
          "**A ordem segue o README e o [guia de instalação](https://github.com/Tencent/WeKnora/blob/main/website-docs/01-getting-started/02-installation.md).**"
        ],
        numberedItems: [
          "Instale Docker, Docker Compose e Git.",
          "Execute `git clone https://github.com/Tencent/WeKnora.git` e `cd WeKnora`.",
          "Copie `.env.example` para `.env` e defina as senhas do banco e do Redis, `JWT_SECRET` e uma `SYSTEM_AES_KEY` de 32 bytes.",
          "Para modelos locais, inicie o Ollama antes.",
          "Execute `docker compose pull` e depois `docker compose up -d`.",
          "Abra `http://localhost`, cadastre-se e adicione um modelo e a primeira base."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemplos de uso",
        items: [
          "**Perguntar com citações.** Envie arquivos a uma base e pergunte no Quick Q&A; a resposta indica as fontes.",
          "**Tarefas em várias etapas.** No raciocínio inteligente, um agente busca, lê documentos e chama ferramentas.",
          "**Criar um wiki.** O modo wiki gera páginas ligadas sobre pessoas, produtos e conceitos, com reversão.",
          "**No terminal.** Com a [CLI](https://github.com/Tencent/WeKnora/blob/main/cli/README.md): `weknora doc upload notes.md` e depois `weknora chat \"summarise the design doc\"`."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        items: [
          "**Trocar a `SYSTEM_AES_KEY` na atualização.** As credenciais salvas deixam de ser descriptografáveis.",
          "**Atualizar só com `docker compose up -d`.** As imagens em cache são reutilizadas; rode antes `docker compose pull`.",
          "**Usar `docker compose restart` depois de editar o `.env`.** As variáveis não são recarregadas; recrie o contêiner com `docker compose up -d`.",
          "**Rodar `docker compose down -v`.** O `-v` apaga também os volumes de dados.",
          "**Atualizar sem backup.** Antes da 0.9.3, salve banco, arquivos e chaves; a ferramenta `database_query` foi removida."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Privacidade e limites",
        content: [
          "**Auto-hospedar mantém os documentos no seu servidor apenas se os modelos e ferramentas que você conecta também forem locais.**"
        ],
        items: [
          "Os provedores de modelos na nuvem que você adicionar (o produto lista 31, entre eles OpenAI, DeepSeek e Qwen) recebem suas perguntas e os trechos enviados com elas.",
          "A busca na web, a sincronização de fontes e a extensão de navegador são opcionais e contatam os serviços que você ativar.",
          "O README recomenda implantar em uma rede privada e não expor o serviço à internet.",
          "O sandbox Docker opcional precisa do socket do Docker, que a documentação de instalação equipara a root no host.",
          "A documentação descreve a versão Lite como armazenando e processando os dados totalmente no local, escutando por padrão apenas a máquina local.",
          "Uma busca no código por telemetria ou análise encontrou apenas a pilha opcional de rastreamento Langfuse, cujo indicador de telemetria vem desativado por padrão.",
          "Não foi encontrada política de privacidade para o uso auto-hospedado; a WeChat Dialog Open Platform hospedada é um serviço separado da Tencent.",
          "Confira seus direitos antes de indexar documentos com dados pessoais de terceiros."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "WeKnora e alternativas",
        content: [
          "Estas ferramentas também respondem perguntas a partir dos seus documentos."
        ],
        columns: [
          "Ferramenta",
          "Escolha se",
          "Preço"
        ],
        rows: [
          {
            Ferramenta: "WeKnora",
            "Escolha se": "Você quer agentes, wiki e canais de apps de chat além de respostas citadas",
            "Preço": "Grátis, auto-hospedado"
          },
          {
            Ferramenta: "[DocsGPT](/pt/power-local-llm/docsgpt-review)",
            "Escolha se": "Você quer uma plataforma auto-hospedada menor, com API",
            "Preço": "Auto-hospedagem grátis"
          },
          {
            Ferramenta: "[AnythingLLM](/pt/power-local-llm/anythingllm-review)",
            "Escolha se": "Você quer um app de desktop para conversar com arquivos",
            "Preço": "Grátis"
          },
          {
            Ferramenta: "[RAGFlow](/pt/power-local-llm/ragflow-document-understanding-rag-review)",
            "Escolha se": "Você quer análise profunda de layouts de documento complexos",
            "Preço": "Grátis"
          },
          {
            Ferramenta: "[MaxKB](/pt/power-local-llm/maxkb-review)",
            "Escolha se": "Você quer outra plataforma de base de conhecimento auto-hospedada da China",
            "Preço": "Edição comunitária grátis"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "O WeKnora é grátis?",
            a: "O código tem licença MIT e pode ser auto-hospedado de graça. A WeChat Dialog Open Platform e o modelo de servidor da Tencent Cloud são serviços separados da Tencent, com termos próprios."
          },
          {
            q: "Quais idiomas ele suporta?",
            a: "A interface está em chinês, inglês, japonês, coreano e russo, e o README existe em inglês, chinês, japonês e coreano. A documentação do produto está sobretudo em chinês."
          },
          {
            q: "Tem API ou servidor MCP?",
            a: "Sim. Tem uma API REST, uma ferramenta de linha de comando `weknora` e um servidor MCP integrado que publica bases de conhecimento para clientes como Cursor (agora Grok Build) e Claude."
          },
          {
            q: "Várias pessoas podem usar?",
            a: "A edição padrão tem espaços de trabalho com quatro papéis e registro de auditoria. A versão Lite é um único espaço de trabalho e não exige cadastro."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: [
          "O WeKnora serve a equipes que querem respostas citadas sobre documentos, mais agentes, wiki e canais de chat no próprio servidor, e que se sentem à vontade com Docker.",
          "As ressalvas: nenhum modelo é incluído, a instalação padrão é uma pilha Docker com vários serviços, o app de desktop ainda não tem instalador e a maior parte da documentação está em chinês."
        ]
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[GitHub](https://github.com/Tencent/WeKnora) — recursos, licença e início rápido.",
          "[Documentação](https://weknora.weixin.qq.com/docs/) — documentação do produto.",
          "[Instalação](https://weknora.weixin.qq.com/docs/01-getting-started/02-installation) — requisitos e formas de implantação.",
          "[Configuração](https://weknora.weixin.qq.com/docs/01-getting-started/04-configuration) — Ollama e variáveis de ambiente.",
          "[Lite e padrão](https://github.com/Tencent/WeKnora/blob/main/docs/LITE.md) — a versão de binário único.",
          "[Releases](https://github.com/Tencent/WeKnora/releases/tag/v0.9.3) — versão 0.9.3."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leituras relacionadas",
        items: [
          "[AnythingLLM, PrivateGPT e Open WebUI comparados](/pt/power-local-llm/anythingllm-vs-privategpt-vs-openwebui-rag) — opções de chat com documentos.",
          "[Análise do RAGFlow](/pt/power-local-llm/ragflow-document-understanding-rag-review) — análise de documentos e recuperação.",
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
    heroImage: "/images/weknora-review-hero-ar.webp",
    title: "مراجعة WeKnora: أسئلة على المستندات ووكلاء وويكي مستضافة ذاتيًا من Tencent",
    seoTitle: "مراجعة WeKnora: ذكاء المستندات المستضاف ذاتيًا",
    intro: "WeKnora منصة مفتوحة المصدر من Tencent تجيب عن أسئلة حول مستنداتك مع ذكر المصادر، وتشغّل وكلاء، وتبني ويكي من قواعد المعرفة نفسها. تستضيفها بنفسك ويمكنك ربط نموذج محلي عبر Ollama. تغطي هذه المراجعة التثبيت وإعداد النموذج المحلي وما يخرج إلى الإنترنت وما يمكن مقارنته به.",
    metaDescription: "WeKnora منصة مستضافة ذاتيًا من Tencent برخصة MIT للأسئلة على المستندات مع الاستشهادات ووكلاء وويكي. الإعداد مع Ollama وتدفق البيانات والقيود.",
    twitterDescription: "WeKnora منصة مستضافة ذاتيًا من Tencent برخصة MIT للأسئلة على المستندات مع الاستشهادات ووكلاء وويكي. الإعداد مع Ollama وتدفق البيانات والقيود.",
    audience: "للفرق ومن يستضيفون ذاتيًا ويريدون إجابات موثقة من مستنداتهم، ويستطيعون استخدام Docker، ويحتاجون إلى معرفة ما يبقى محليًا.",
    readTime: "5 دقائق للقراءة",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "weknora review",
    targetKeywords: [
      "مراجعة weknora",
      "weknora ollama",
      "weknora استضافة ذاتية",
      "rag مفتوح المصدر tencent",
      "أسئلة على المستندات الخاصة"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**WeKnora منصة المعرفة ذاتية الاستضافة من Tencent التي تحوّل مجموعة المستندات نفسها إلى إجابات موثقة ووكيل استدلال وويكي يُبنى تلقائيًا، بنماذج محلية أو سحابية.** لا تتضمن أي نموذج، لذا تبقى المستندات محلية فقط إذا ربطت نموذجًا محليًا مثل Ollama.",
    quickAnswerTop: {
      ar: {
        question: "هل يعمل WeKnora بالكامل بنماذج محلية؟",
        answer: "نعم. تخدم قواعد المعرفة نفسها الإجابات الموثقة والوكلاء والويكي؛ وتذكر الوثائق Ollama خيارًا محليًا وتصف نسخة Lite بملف تنفيذي واحد تخزّن البيانات محليًا. وأي مزوّد سحابي تضيفه يستلم الأسئلة والمقاطع المرسلة إليه.",
        bullets: [
          "رخصة MIT، واستضافته الذاتية مجانية.",
          "Docker Compose أو Helm أو ملف Lite واحد؛ لم يُنشر مثبّت لسطح المكتب بعد.",
          "يبدأ التثبيت القياسي من 4 أنوية معالج و8 GB من الذاكرة، دون احتساب أوزان النماذج."
        ],
        updatedDate: "2026-12-22"
      }
    },
    toc: [
      {
        label: "إجابة سريعة",
        anchor: "quick-answer"
      },
      {
        label: "الحصول على WeKnora",
        anchor: "get-it"
      },
      {
        label: "لمحة سريعة",
        anchor: "at-a-glance"
      },
      {
        label: "ما الذي يفعله",
        anchor: "what-is-weknora"
      },
      {
        label: "متطلبات العتاد",
        anchor: "hardware-requirements"
      },
      {
        label: "إعداد نموذج محلي",
        anchor: "local-setup"
      },
      {
        label: "كيفية إعداد WeKnora",
        anchor: "setup"
      },
      {
        label: "أمثلة الاستخدام",
        anchor: "usage-examples"
      },
      {
        label: "أخطاء شائعة",
        anchor: "common-mistakes"
      },
      {
        label: "الخصوصية والقيود",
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
            text: "WeKnora منصة معرفة مفتوحة المصدر تجيب عن أسئلة حول مستنداتك وتشغّل وكلاء وتبني ويكي."
          },
          {
            type: "plain-terms",
            text: "ترفع ملفات أو تربط مصادر، وتسأل، فتحصل على إجابات تذكر المقاطع التي جاءت منها."
          }
        ],
        items: [
          "يقرأ PDF وWord وPowerPoint وExcel وCSV وMarkdown وHTML وEPUB والصور وغيرها.",
          "يزامن مصادر مثل Feishu وConfluence وGitLab وNotion وYuque وRSS.",
          "يتضمن وكلاء بمهارات داخل بيئة معزولة، وخادم MCP مدمجًا، وواجهة REST.",
          "[صدر](https://github.com/Tencent/WeKnora/releases/tag/v0.9.3) الإصدار 0.9.3 في 25 ديسمبر 2026، وشهد المستودع تعديلات في 1 يناير 2027.",
          "الواجهة متاحة بالصينية والإنجليزية واليابانية والكورية والروسية."
        ],
        callouts: [
          {
            type: "note",
            text: "لم يختبر PromptQuorum أداة WeKnora عمليًا. تستند المراجعة إلى المستودع والوثائق."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "الحصول على WeKnora",
        content: [
          "**انسخ المستودع، وانسخ `.env.example` إلى `.env`، ثم شغّل `docker compose pull` و`docker compose up -d`؛ تُفتح واجهة الويب على `http://localhost`.**"
        ],
        columns: [
          "العنصر",
          "الرابط"
        ],
        rows: [
          {
            "العنصر": "الموقع",
            "الرابط": "[weknora.weixin.qq.com](https://weknora.weixin.qq.com)"
          },
          {
            "العنصر": "الشيفرة المصدرية",
            "الرابط": "[WeKnora على GitHub](https://github.com/Tencent/WeKnora)"
          },
          {
            "العنصر": "الوثائق",
            "الرابط": "[وثائق المنتج](https://weknora.weixin.qq.com/docs/)"
          },
          {
            "العنصر": "دليل التثبيت",
            "الرابط": "[التثبيت والمتطلبات](https://weknora.weixin.qq.com/docs/01-getting-started/02-installation)"
          },
          {
            "العنصر": "خيار مستضاف",
            "الرابط": "[WeChat Dialog Open Platform](https://chatbot.weixin.qq.com)"
          }
        ],
        note: "يلزم طرفية فيها Docker وDocker Compose وGit. لا تحتوي صفحة Releases على ملفات للتنزيل، ويذكر README أن تطبيق سطح المكتب بلا مثبّت منشور بعد. أنشئ `JWT_SECRET` و`SYSTEM_AES_KEY` قبل أول تشغيل واحتفظ بهما للتحديثات."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "لمحة سريعة",
        columns: [
          "السمة",
          "WeKnora"
        ],
        rows: [
          {
            "السمة": "الإصدار",
            WeKnora: "0.9.3"
          },
          {
            "السمة": "آخر تحديث",
            WeKnora: "1 يناير 2027"
          },
          {
            "السمة": "الرخصة",
            WeKnora: "MIT (باستثناء مكونات الأطراف الثالثة)"
          },
          {
            "السمة": "المنصة",
            WeKnora: "استضافة ذاتية: Docker Compose وKubernetes (Helm) وملف Lite"
          },
          {
            "السمة": "النماذج المحلية",
            WeKnora: "Ollama وواجهات متوافقة مع OpenAI"
          },
          {
            "السمة": "السعر",
            WeKnora: "مجاني للاستضافة الذاتية"
          },
          {
            "السمة": "الجهة المطوّرة",
            WeKnora: "Tencent (مشروع مفتوح المصدر)"
          }
        ]
      },
      whatIs: {
        id: "what-is-weknora",
        title: "ما الذي يفعله WeKnora",
        content: [
          "**يحوّل WeKnora المستندات إلى قواعد معرفة يمكنك البحث فيها والسؤال عنها وإبقاؤها محدّثة.** يجيب السؤال والجواب السريع من قاعدة المعرفة ويذكر المصادر المستخدمة؛ أما الاستدلال الذكي فيشغّل وكيلًا يخطط الخطوات ويقرأ المستندات ويستدعي الأدوات والمهارات.",
          "يستخرج وضع الويكي الأشخاص والمنتجات والمفاهيم إلى صفحات مترابطة مع استشهادات بالمصدر، ويمكن تحرير الصفحات والتراجع عن تغييراتها.",
          "يجمع الاسترجاع بين البحث بالكلمات المفتاحية والبحث المتجهي مع إعادة ترتيب، على PostgreSQL مع pgvector أو على مخازن مثل Elasticsearch وMilvus وWeaviate وQdrant.",
          "يمكن أن تصل الأسئلة أيضًا عبر تطبيقات المحادثة مثل WeCom وFeishu وSlack وTelegram، أو أداة مدمجة في موقع، أو سطر الأوامر، أو عملاء MCP مثل Cursor (أصبح Grok Build) وClaude.",
          "وفق [ملاحظات الإصدار](https://github.com/Tencent/WeKnora/releases/tag/v0.9.3) يضيف 0.9.3 ميزانيات لاستخدام النماذج مع نماذج بديلة، ويوقف الوكلاء عند تكرار استدعاءات أدوات فاشلة، ويتيح استئناف بناء الويكي غير المكتمل، ويستورد ملفات WPS."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "متطلبات العتاد",
        content: [
          "**ينصح [دليل التثبيت](https://github.com/Tencent/WeKnora/blob/main/website-docs/01-getting-started/02-installation.md) (بالصينية) بما لا يقل عن 4 أنوية معالج و8 GB من الذاكرة لتثبيت Docker القياسي.**"
        ],
        items: [
          "Docker 20.10 أو أحدث مع Docker Compose v2.",
          "لا تشمل الثمانية GB أوزان نماذج Ollama.",
          "المكوّنات الاختيارية مثل Milvus وOpenSearch وLangfuse تحتاج ذاكرة أكبر.",
          "تعتمد مساحة القرص على حجم قواعد المعرفة.",
          "يتطلب التثبيت على Kubernetes الإصدار 1.25 أو أحدث."
        ]
      },
      details: {
        id: "local-setup",
        title: "إعداد نموذج محلي مع Ollama",
        content: [
          "**شغّل Ollama أولًا ثم أضفه مزوّدًا للنماذج في WeKnora.** يتناول دليل الإعداد اسم نموذج التضمين في Ollama و`OLLAMA_BASE_URL` وملاحظات الذاكرة."
        ],
        columns: [
          "الإعداد",
          "الغرض"
        ],
        rows: [
          {
            "الإعداد": "`ollama serve`",
            "الغرض": "يشغّل بيئة النماذج المحلية قبل WeKnora"
          },
          {
            "الإعداد": "`OLLAMA_BASE_URL`",
            "الغرض": "عنوان خادم Ollama؛ تذكر الوثائق `http://host.docker.internal:11434` قيمة افتراضية"
          },
          {
            "الإعداد": "`OLLAMA_OPTIONAL=true`",
            "الغرض": "غياب Ollama يُظهر تحذيرًا فقط ولا يوقف بدء التشغيل"
          },
          {
            "الإعداد": "نموذج التضمين",
            "الغرض": "يُختار في الإعدادات؛ وOllama ضمن الخيارات المذكورة"
          },
          {
            "الإعداد": "نسخة Lite",
            "الغرض": "ملف واحد مع SQLite وطابور في الذاكرة، دون قاعدة بيانات منفصلة"
          }
        ]
      },
      setup: {
        id: "setup",
        title: "كيفية إعداد WeKnora",
        content: [
          "**يتبع الترتيب README و[دليل التثبيت](https://github.com/Tencent/WeKnora/blob/main/website-docs/01-getting-started/02-installation.md).**"
        ],
        numberedItems: [
          "ثبّت Docker وDocker Compose وGit.",
          "شغّل `git clone https://github.com/Tencent/WeKnora.git` ثم `cd WeKnora`.",
          "انسخ `.env.example` إلى `.env` واضبط كلمات مرور قاعدة البيانات وRedis و`JWT_SECRET` و`SYSTEM_AES_KEY` بطول 32 بايت.",
          "للنماذج المحلية شغّل Ollama أولًا.",
          "شغّل `docker compose pull` ثم `docker compose up -d`.",
          "افتح `http://localhost` وسجّل وأضف نموذجًا وأول قاعدة معرفة."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "أمثلة الاستخدام",
        items: [
          "**اسأل مع المصادر.** ارفع ملفات إلى قاعدة معرفة واسأل في Quick Q&A؛ تذكر الإجابة مصادرها.",
          "**مهام متعددة الخطوات.** في الاستدلال الذكي يبحث الوكيل ويقرأ المستندات ويستدعي الأدوات.",
          "**بناء ويكي.** ينشئ وضع الويكي صفحات مترابطة عن الأشخاص والمنتجات والمفاهيم مع إمكانية التراجع.",
          "**من الطرفية.** عبر [CLI](https://github.com/Tencent/WeKnora/blob/main/cli/README.md): `weknora doc upload notes.md` ثم `weknora chat \"summarise the design doc\"`."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        items: [
          "**تغيير `SYSTEM_AES_KEY` عند الترقية.** لا يمكن بعدها فك تشفير بيانات الاعتماد المحفوظة.",
          "**الترقية بالأمر `docker compose up -d` وحده.** يعيد استخدام الصور المخزنة؛ شغّل `docker compose pull` أولًا.",
          "**استخدام `docker compose restart` بعد تعديل `.env`.** لا يعيد تحميل المتغيرات؛ أعد إنشاء الحاوية بالأمر `docker compose up -d`.",
          "**تشغيل `docker compose down -v`.** يحذف الخيار `-v` وحدات البيانات أيضًا.",
          "**الترقية دون نسخة احتياطية.** قبل 0.9.3 انسخ قاعدة البيانات والملفات والمفاتيح؛ وقد أزيلت الأداة `database_query`."
        ]
      },
      privacy: {
        id: "privacy",
        title: "الخصوصية والقيود",
        content: [
          "**الاستضافة الذاتية تُبقي المستندات على خادمك فقط إذا كانت النماذج والأدوات التي تربطها محلية أيضًا.**"
        ],
        items: [
          "مزوّدو النماذج السحابية الذين تضيفهم (يذكر المنتج 31 منهم، منهم OpenAI وDeepSeek وQwen) يستلمون أسئلتك والمقاطع المرسلة معها.",
          "البحث في الويب ومزامنة المصادر وإضافة المتصفح اختيارية، وتتصل بالخدمات التي تفعّلها.",
          "ينصح README بالتشغيل داخل شبكة خاصة وعدم تعريض الخدمة للإنترنت العام.",
          "تحتاج بيئة Docker المعزولة الاختيارية إلى مقبس Docker، وتعادله وثائق التثبيت بصلاحيات root على المضيف.",
          "تصف الوثائق نسخة Lite بأنها تخزّن البيانات وتعالجها محليًا بالكامل وتستمع افتراضيًا إلى الجهاز المحلي فقط.",
          "عند البحث في الشيفرة عن التتبّع أو التحليلات وُجدت فقط حزمة Langfuse الاختيارية للتتبع، ومفتاح التتبع فيها معطّل افتراضيًا.",
          "لم نعثر على سياسة خصوصية للاستخدام المستضاف ذاتيًا؛ أما WeChat Dialog Open Platform المستضافة فهي خدمة منفصلة من Tencent.",
          "تحقق من حقوقك قبل فهرسة مستندات تحتوي على بيانات شخصية لأطراف أخرى."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "WeKnora مقابل البدائل",
        content: [
          "هذه الأدوات تجيب أيضًا عن الأسئلة من مستنداتك."
        ],
        columns: [
          "الأداة",
          "اخترها عندما",
          "السعر"
        ],
        rows: [
          {
            "الأداة": "WeKnora",
            "اخترها عندما": "تريد وكلاء وويكي وقنوات تطبيقات محادثة إضافة إلى الإجابات الموثقة",
            "السعر": "مجاني، استضافة ذاتية"
          },
          {
            "الأداة": "[DocsGPT](/ar/power-local-llm/docsgpt-review)",
            "اخترها عندما": "تريد منصة مستضافة ذاتيًا أصغر مع واجهة API",
            "السعر": "استضافة ذاتية مجانية"
          },
          {
            "الأداة": "[AnythingLLM](/ar/power-local-llm/anythingllm-review)",
            "اخترها عندما": "تريد تطبيق سطح مكتب للدردشة مع الملفات",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[RAGFlow](/ar/power-local-llm/ragflow-document-understanding-rag-review)",
            "اخترها عندما": "تريد تحليلًا عميقًا لتخطيطات المستندات المعقدة",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[MaxKB](/ar/power-local-llm/maxkb-review)",
            "اخترها عندما": "تريد منصة قاعدة معرفة أخرى مستضافة ذاتيًا من الصين",
            "السعر": "نسخة المجتمع مجانية"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل WeKnora مجاني؟",
            a: "الشيفرة برخصة MIT ويمكن استضافتها ذاتيًا مجانًا. أما WeChat Dialog Open Platform وقالب خادم Tencent Cloud فهما خدمتان منفصلتان من Tencent لهما شروطهما الخاصة."
          },
          {
            q: "ما اللغات المدعومة؟",
            a: "الواجهة متاحة بالصينية والإنجليزية واليابانية والكورية والروسية، وREADME متوفر بالإنجليزية والصينية واليابانية والكورية. ووثائق المنتج بالصينية في معظمها."
          },
          {
            q: "هل توجد واجهة API أو خادم MCP؟",
            a: "نعم. توجد واجهة REST وأداة سطر الأوامر `weknora` وخادم MCP مدمج ينشر قواعد المعرفة لعملاء مثل Cursor (أصبح Grok Build) وClaude."
          },
          {
            q: "هل يمكن لعدة أشخاص استخدامه؟",
            a: "للنسخة القياسية مساحات عمل بأربعة أدوار وسجل تدقيق. أما Lite فمساحة عمل واحدة ولا تتطلب تسجيلًا."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: [
          "يناسب WeKnora الفرق التي تريد إجابات موثقة عن المستندات مع وكلاء وويكي وقنوات محادثة على خادمها، وتتعامل بارتياح مع Docker.",
          "التحفظات: لا يتضمن أي نموذج، والتثبيت القياسي حزمة Docker من عدة خدمات، وتطبيق سطح المكتب بلا مثبّت بعد، ومعظم الوثائق بالصينية."
        ]
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[GitHub](https://github.com/Tencent/WeKnora) — الميزات والرخصة والبدء السريع.",
          "[الوثائق](https://weknora.weixin.qq.com/docs/) — وثائق المنتج.",
          "[التثبيت](https://weknora.weixin.qq.com/docs/01-getting-started/02-installation) — المتطلبات وأشكال النشر.",
          "[الإعداد](https://weknora.weixin.qq.com/docs/01-getting-started/04-configuration) — Ollama ومتغيرات البيئة.",
          "[Lite مقابل القياسية](https://github.com/Tencent/WeKnora/blob/main/docs/LITE.md) — نسخة الملف الواحد.",
          "[Releases](https://github.com/Tencent/WeKnora/releases/tag/v0.9.3) — الإصدار 0.9.3."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[مقارنة AnythingLLM وPrivateGPT وOpen WebUI](/ar/power-local-llm/anythingllm-vs-privategpt-vs-openwebui-rag) — خيارات الدردشة مع المستندات.",
          "[مراجعة RAGFlow](/ar/power-local-llm/ragflow-document-understanding-rag-review) — تحليل المستندات والاسترجاع.",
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
    heroImage: "/images/weknora-review-hero-ko.webp",
    title: "WeKnora 리뷰: Tencent의 직접 호스팅 문서 Q&A, 에이전트, 위키",
    seoTitle: "WeKnora: Ollama 지원 직접 호스팅 문서 AI",
    intro: "WeKnora는 Tencent가 공개한 오픈소스 플랫폼으로, 문서에 대한 질문에 출처를 달아 답하고, 에이전트를 실행하며, 같은 지식 베이스에서 위키를 만듭니다. 직접 호스팅하며 Ollama로 로컬 모델을 연결할 수 있습니다. 이 리뷰는 설치, 로컬 모델 설정, 외부로 나가는 데이터, 비교 대상을 다룹니다.",
    metaDescription: "WeKnora는 Tencent의 MIT 라이선스 직접 호스팅 플랫폼으로 출처가 달린 문서 Q&A, 에이전트, 위키를 제공합니다. Ollama 설정과 데이터 흐름, 제약을 확인했습니다.",
    twitterDescription: "WeKnora는 Tencent의 MIT 라이선스 직접 호스팅 플랫폼으로 출처가 달린 문서 Q&A, 에이전트, 위키를 제공합니다. Ollama 설정과 데이터 흐름, 제약을 확인했습니다.",
    audience: "자기 문서에서 출처가 달린 답을 얻고 싶고 Docker를 쓸 수 있으며, 무엇이 로컬에 남는지 알아야 하는 팀과 직접 호스팅 사용자를 위한 글입니다.",
    readTime: "5분 읽기",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "weknora review",
    targetKeywords: [
      "weknora 리뷰",
      "weknora ollama",
      "weknora 직접 호스팅",
      "tencent 오픈소스 rag",
      "비공개 문서 q&a"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**WeKnora는 같은 문서 묶음에서 출처가 달린 답변, 추론 에이전트, 자동 생성 위키를 만드는 Tencent의 직접 호스팅 지식 플랫폼이며, 로컬 모델과 클라우드 모델을 모두 쓸 수 있습니다.** 모델은 포함되어 있지 않으므로, 문서를 로컬에 두려면 Ollama 같은 로컬 모델을 연결해야 합니다.",
    quickAnswerTop: {
      ko: {
        question: "WeKnora는 로컬 모델만으로 실행할 수 있나요?",
        answer: "네. 같은 지식 베이스에서 출처 답변, 에이전트, 위키를 사용합니다. 문서는 로컬 옵션으로 Ollama를 들고, 데이터를 로컬에 저장하는 단일 바이너리 Lite 버전을 설명합니다. 추가한 클라우드 제공업체에는 보낸 질문과 문서 일부가 전달됩니다.",
        bullets: [
          "MIT 라이선스, 직접 호스팅은 무료입니다.",
          "Docker Compose, Helm 또는 Lite 단일 바이너리. 데스크톱 설치 파일은 아직 공개되지 않았습니다.",
          "표준 설치는 CPU 4코어, RAM 8 GB부터이며 모델 가중치는 별도입니다."
        ],
        updatedDate: "2026-12-22"
      }
    },
    toc: [
      {
        label: "빠른 답변",
        anchor: "quick-answer"
      },
      {
        label: "WeKnora 받기",
        anchor: "get-it"
      },
      {
        label: "한눈에 보기",
        anchor: "at-a-glance"
      },
      {
        label: "주요 기능",
        anchor: "what-is-weknora"
      },
      {
        label: "하드웨어 요구 사항",
        anchor: "hardware-requirements"
      },
      {
        label: "로컬 모델 설정",
        anchor: "local-setup"
      },
      {
        label: "WeKnora 설정 방법",
        anchor: "setup"
      },
      {
        label: "사용 예시",
        anchor: "usage-examples"
      },
      {
        label: "흔한 실수",
        anchor: "common-mistakes"
      },
      {
        label: "개인정보와 제약",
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
        id: "key-takeaways",
        title: "핵심 내용",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "WeKnora는 문서에 대한 질문에 답하고 에이전트를 실행하며 위키를 만드는 오픈소스 지식 플랫폼입니다."
          },
          {
            type: "plain-terms",
            text: "파일을 올리거나 소스를 연결해 질문하면, 근거가 된 부분을 밝힌 답변을 받습니다."
          }
        ],
        items: [
          "PDF, Word, PowerPoint, Excel, CSV, Markdown, HTML, EPUB, 이미지 등을 읽습니다.",
          "Feishu, Confluence, GitLab, Notion, Yuque, RSS 같은 소스를 동기화합니다.",
          "샌드박스에서 스킬을 실행하는 에이전트, 내장 MCP 서버, REST API를 갖추고 있습니다.",
          "버전 0.9.3은 2026년 12월 25일 [공개](https://github.com/Tencent/WeKnora/releases/tag/v0.9.3)되었고, 저장소에는 2027년 1월 1일에도 커밋이 있었습니다.",
          "화면은 중국어, 영어, 일본어, 한국어, 러시아어를 지원합니다."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum은 WeKnora를 직접 테스트하지 않았습니다. 이 리뷰는 저장소와 공식 문서를 바탕으로 합니다."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "WeKnora 받기",
        content: [
          "**저장소를 복제하고 `.env.example`을 `.env`로 복사한 뒤 `docker compose pull`과 `docker compose up -d`를 실행합니다. 웹 화면은 `http://localhost`에서 열립니다.**"
        ],
        columns: [
          "항목",
          "링크"
        ],
        rows: [
          {
            "항목": "웹사이트",
            "링크": "[weknora.weixin.qq.com](https://weknora.weixin.qq.com)"
          },
          {
            "항목": "소스 코드",
            "링크": "[GitHub의 WeKnora](https://github.com/Tencent/WeKnora)"
          },
          {
            "항목": "문서",
            "링크": "[제품 문서](https://weknora.weixin.qq.com/docs/)"
          },
          {
            "항목": "설치 가이드",
            "링크": "[설치와 요구 사항](https://weknora.weixin.qq.com/docs/01-getting-started/02-installation)"
          },
          {
            "항목": "호스팅 옵션",
            "링크": "[WeChat Dialog Open Platform](https://chatbot.weixin.qq.com)"
          }
        ],
        note: "Docker, Docker Compose, Git이 있는 터미널이 필요합니다. Releases 페이지에는 내려받을 파일이 없으며, README에 따르면 데스크톱 앱 설치 파일도 아직 공개되지 않았습니다. `JWT_SECRET`과 `SYSTEM_AES_KEY`는 첫 실행 전에 생성하고 업그레이드를 위해 보관하십시오."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "한눈에 보기",
        columns: [
          "항목",
          "WeKnora"
        ],
        rows: [
          {
            "항목": "버전",
            WeKnora: "0.9.3"
          },
          {
            "항목": "마지막 업데이트",
            WeKnora: "2027년 1월 1일"
          },
          {
            "항목": "라이선스",
            WeKnora: "MIT(서드파티 구성요소 제외)"
          },
          {
            "항목": "플랫폼",
            WeKnora: "직접 호스팅: Docker Compose, Kubernetes(Helm), Lite 바이너리"
          },
          {
            "항목": "로컬 모델",
            WeKnora: "Ollama 및 OpenAI 호환 API"
          },
          {
            "항목": "가격",
            WeKnora: "직접 호스팅은 무료"
          },
          {
            "항목": "개발 주체",
            WeKnora: "Tencent(오픈소스 프로젝트)"
          }
        ]
      },
      whatIs: {
        id: "what-is-weknora",
        title: "WeKnora가 하는 일",
        content: [
          "**WeKnora는 문서를 검색하고, 질문하고, 최신 상태로 유지할 수 있는 지식 베이스로 만듭니다.** 빠른 Q&A는 지식 베이스에서 답하며 사용한 출처를 표시하고, 스마트 추론은 단계를 계획하고 문서를 읽고 도구와 스킬을 호출하는 에이전트를 실행합니다.",
          "위키 모드는 인물, 제품, 개념을 출처가 달린 링크 페이지로 추출하며, 페이지는 편집하고 되돌릴 수 있습니다.",
          "검색은 키워드와 벡터 검색을 결합해 재순위를 매기며, pgvector를 쓰는 PostgreSQL이나 Elasticsearch, Milvus, Weaviate, Qdrant 같은 저장소를 사용합니다.",
          "질문은 WeCom, Feishu, Slack, Telegram 같은 채팅 앱, 웹사이트 위젯, 명령줄, Cursor(현 Grok Build)나 Claude 같은 MCP 클라이언트로도 보낼 수 있습니다.",
          "[릴리스 노트](https://github.com/Tencent/WeKnora/releases/tag/v0.9.3)에 따르면 0.9.3은 모델 사용 예산과 대체 모델을 추가하고, 실패하는 도구 호출을 반복하는 에이전트를 멈추며, 미완성 위키 생성을 이어서 할 수 있고 WPS 파일을 가져옵니다."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "하드웨어 요구 사항",
        content: [
          "**[설치 가이드](https://github.com/Tencent/WeKnora/blob/main/website-docs/01-getting-started/02-installation.md)(중국어)는 표준 Docker 설치에 CPU 4코어, RAM 8GB 이상을 권합니다.**"
        ],
        items: [
          "Docker 20.10 이상과 Docker Compose v2.",
          "8GB에는 Ollama 모델 가중치가 포함되지 않습니다.",
          "Milvus, OpenSearch, Langfuse 같은 선택 구성 요소는 메모리가 더 필요합니다.",
          "디스크 용량은 지식 베이스 크기에 따라 다릅니다.",
          "Kubernetes 설치에는 1.25 이상이 필요합니다."
        ]
      },
      details: {
        id: "local-setup",
        title: "Ollama로 로컬 모델 설정하기",
        content: [
          "**먼저 Ollama를 실행한 뒤 WeKnora의 모델 제공업체로 추가합니다.** 설정 가이드는 Ollama 임베딩 모델 이름, `OLLAMA_BASE_URL`, 메모리 관련 참고 사항을 다룹니다."
        ],
        columns: [
          "설정",
          "용도"
        ],
        rows: [
          {
            "설정": "`ollama serve`",
            "용도": "WeKnora보다 먼저 로컬 모델 실행 환경을 시작"
          },
          {
            "설정": "`OLLAMA_BASE_URL`",
            "용도": "Ollama 서버 주소. 문서는 기본값으로 `http://host.docker.internal:11434`를 제시"
          },
          {
            "설정": "`OLLAMA_OPTIONAL=true`",
            "용도": "Ollama가 없어도 경고만 하고 시작을 멈추지 않음"
          },
          {
            "설정": "임베딩 모델",
            "용도": "설정에서 선택하며 Ollama도 선택지에 포함"
          },
          {
            "설정": "Lite 버전",
            "용도": "SQLite와 메모리 내 큐를 쓰는 단일 바이너리, 별도 데이터베이스 불필요"
          }
        ]
      },
      setup: {
        id: "setup",
        title: "WeKnora 설정 방법",
        content: [
          "**순서는 README와 [설치 가이드](https://github.com/Tencent/WeKnora/blob/main/website-docs/01-getting-started/02-installation.md)를 따릅니다.**"
        ],
        numberedItems: [
          "Docker, Docker Compose, Git을 설치합니다.",
          "`git clone https://github.com/Tencent/WeKnora.git` 후 `cd WeKnora`를 실행합니다.",
          "`.env.example`을 `.env`로 복사하고 DB·Redis 비밀번호, `JWT_SECRET`, 32바이트 `SYSTEM_AES_KEY`를 설정합니다.",
          "로컬 모델을 쓰려면 Ollama를 먼저 실행합니다.",
          "`docker compose pull` 후 `docker compose up -d`를 실행합니다.",
          "`http://localhost`를 열어 가입하고 모델과 첫 지식 베이스를 추가합니다."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "사용 예시",
        items: [
          "**출처와 함께 질문.** 파일을 지식 베이스에 올리고 Quick Q&A에서 물으면 출처가 표시됩니다.",
          "**여러 단계 작업.** 스마트 추론에서는 에이전트가 검색하고 문서를 읽고 도구를 호출합니다.",
          "**위키 만들기.** 위키 모드는 사람, 제품, 개념에 관한 연결된 페이지를 만들고 되돌릴 수 있습니다.",
          "**터미널에서.** [CLI](https://github.com/Tencent/WeKnora/blob/main/cli/README.md)로 `weknora doc upload notes.md` 후 `weknora chat \"summarise the design doc\"`."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "흔한 실수",
        items: [
          "**업그레이드할 때 `SYSTEM_AES_KEY` 변경.** 저장된 자격 증명을 복호화할 수 없게 됩니다.",
          "**`docker compose up -d`만으로 업그레이드.** 캐시된 이미지를 재사용하므로 먼저 `docker compose pull`을 실행하세요.",
          "**`.env` 수정 후 `docker compose restart` 사용.** 변수를 다시 읽지 않습니다. `docker compose up -d`로 컨테이너를 다시 만드세요.",
          "**`docker compose down -v` 실행.** `-v`는 데이터 볼륨까지 삭제합니다.",
          "**백업 없이 업그레이드.** 0.9.3 전에 DB, 파일, 키를 백업하세요. `database_query` 도구는 제거되었습니다."
        ]
      },
      privacy: {
        id: "privacy",
        title: "개인정보와 제약",
        content: [
          "**직접 호스팅이 문서를 서버에 머물게 하는 것은 연결하는 모델과 도구도 로컬일 때뿐입니다.**"
        ],
        items: [
          "추가한 클라우드 모델 제공업체(제품은 OpenAI, DeepSeek, Qwen 등 31곳을 나열)에는 질문과 함께 보낸 문서 일부가 전달됩니다.",
          "웹 검색, 소스 동기화, 브라우저 확장은 선택 사항이며 활성화한 서비스와 통신합니다.",
          "README는 공용 인터넷에 노출하지 말고 사설 네트워크 안에 배포하라고 권고합니다.",
          "선택 사항인 Docker 샌드박스는 Docker 소켓이 필요하며, 설치 문서는 이를 호스트의 root 권한과 같다고 설명합니다.",
          "문서에 따르면 Lite 버전은 데이터를 전부 로컬에서 저장·처리하며 기본적으로 로컬 머신에서만 대기합니다.",
          "소스에서 텔레메트리나 분석 코드를 검색했을 때 선택 사항인 Langfuse 추적 스택만 발견되었고, 해당 텔레메트리 설정은 기본값이 꺼짐입니다.",
          "직접 호스팅 사용을 위한 개인정보 처리방침은 찾지 못했습니다. 호스팅형 WeChat Dialog Open Platform은 Tencent의 별도 서비스입니다.",
          "타인의 개인정보가 담긴 문서를 색인하기 전에 사용 권한을 확인하십시오."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "WeKnora와 대안 비교",
        content: [
          "다음 도구들도 문서에서 질문에 답합니다."
        ],
        columns: [
          "도구",
          "이럴 때 선택",
          "가격"
        ],
        rows: [
          {
            "도구": "WeKnora",
            "이럴 때 선택": "출처가 달린 답변에 더해 에이전트, 위키, 채팅 앱 연동이 필요할 때",
            "가격": "무료, 직접 호스팅"
          },
          {
            "도구": "[DocsGPT](/ko/power-local-llm/docsgpt-review)",
            "이럴 때 선택": "API를 갖춘 더 작은 직접 호스팅 플랫폼이 필요할 때",
            "가격": "직접 호스팅 무료"
          },
          {
            "도구": "[AnythingLLM](/ko/power-local-llm/anythingllm-review)",
            "이럴 때 선택": "파일과 대화하는 데스크톱 앱이 필요할 때",
            "가격": "무료"
          },
          {
            "도구": "[RAGFlow](/ko/power-local-llm/ragflow-document-understanding-rag-review)",
            "이럴 때 선택": "복잡한 문서 레이아웃을 깊이 분석하고 싶을 때",
            "가격": "무료"
          },
          {
            "도구": "[MaxKB](/ko/power-local-llm/maxkb-review)",
            "이럴 때 선택": "중국발 다른 직접 호스팅 지식 베이스 플랫폼이 필요할 때",
            "가격": "커뮤니티 에디션 무료"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "WeKnora는 무료인가요?",
            a: "코드는 MIT 라이선스이며 직접 호스팅은 무료입니다. WeChat Dialog Open Platform과 Tencent Cloud 서버 템플릿은 각자의 약관이 있는 Tencent의 별도 서비스입니다."
          },
          {
            q: "한국어로 사용할 수 있나요?",
            a: "화면이 한국어를 지원하고 README의 한국어판도 있습니다. 화면은 중국어, 영어, 일본어, 한국어, 러시아어를 지원하지만 제품 문서는 주로 중국어입니다."
          },
          {
            q: "API나 MCP 서버가 있나요?",
            a: "있습니다. REST API, 명령줄 도구 `weknora`, 그리고 Cursor(현 Grok Build)와 Claude 같은 클라이언트에 지식 베이스를 공개하는 내장 MCP 서버를 제공합니다."
          },
          {
            q: "여러 명이 함께 쓸 수 있나요?",
            a: "표준 버전은 네 가지 역할과 감사 로그를 갖춘 워크스페이스를 제공합니다. Lite 버전은 단일 워크스페이스이며 가입이 필요 없습니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "총평",
        content: [
          "WeKnora는 출처가 달린 문서 답변에 더해 에이전트, 위키, 채팅 앱 연동을 자체 서버에서 쓰고 싶고 Docker에 익숙한 팀에 맞습니다.",
          "유의할 점은 모델이 포함되지 않는다는 것, 표준 설치가 여러 서비스로 이루어진 Docker 스택이라는 것, 데스크톱 앱에 설치 파일이 아직 없다는 것, 문서 대부분이 중국어라는 것입니다."
        ]
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[GitHub](https://github.com/Tencent/WeKnora) — 기능, 라이선스, 빠른 시작.",
          "[문서](https://weknora.weixin.qq.com/docs/) — 제품 문서.",
          "[설치](https://weknora.weixin.qq.com/docs/01-getting-started/02-installation) — 요구 사항과 배포 형태.",
          "[설정](https://weknora.weixin.qq.com/docs/01-getting-started/04-configuration) — Ollama와 환경 변수.",
          "[Lite와 표준](https://github.com/Tencent/WeKnora/blob/main/docs/LITE.md) — 단일 바이너리 버전.",
          "[Releases](https://github.com/Tencent/WeKnora/releases/tag/v0.9.3) — 버전 0.9.3."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "관련 글",
        items: [
          "[AnythingLLM·PrivateGPT·Open WebUI 비교](/ko/power-local-llm/anythingllm-vs-privategpt-vs-openwebui-rag) — 문서 채팅 선택지.",
          "[RAGFlow 리뷰](/ko/power-local-llm/ragflow-document-understanding-rag-review) — 문서 분석과 검색.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  }
}
