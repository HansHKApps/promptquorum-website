// FastGPT Review: self-hostable RAG and visual agent-workflow platform; AI angle = AI Proxy model channels incl. a documented Ollama setup for local models
// Slug: fastgpt-review
// Facts read 2026-12-23 from fastgpt.io, doc.fastgpt.io (Docker guide, model configuration, Ollama guide, editions comparison, open source license, cloud privacy policy and terms, self-host corpus incl. env vars),
// the README (README_en.md), LICENSE and the GitHub repo and API (labring/FastGPT: Apache-2.0 plus additional conditions, release v4.18.4 published 2026-12-23, read 2027-01-01).
// Not hands-on tested; no local model was connected. Stale-project warning is OFF (repo updated 2026-12-23). HQ flag unset (no country, address or governing law on the policy/terms pages read).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-23",
    dateModified: "2026-12-23",
    next_refresh_due: "2027-06-23",
    theme: "Overview & Reference",
    heroImage: "/images/fastgpt-review-hero-en.webp",
    title: "FastGPT Review: Self-Hosted Knowledge Base With Ollama",
    seoTitle: "FastGPT Review: Self-Hosted Knowledge Base With Ollama",
    intro: "FastGPT is an open-source platform for building knowledge-base chatbots and agent workflows that you can run on your own server with Docker. It bundles no model: it routes requests to the models you configure, and its documentation includes a guide for local models through Ollama. This review covers that AI angle, what self-hosting involves and what is not in the free edition.",
    metaDescription: "FastGPT turns your documents into a self-hosted Q&A base with agent workflows, and connects Ollama. Docker setup, hardware, license and alternatives.",
    twitterDescription: "FastGPT turns your documents into a self-hosted Q&A base with agent workflows, and connects Ollama. Docker setup, hardware, license and alternatives.",
    audience: "Builders who want a self-hosted knowledge-base and agent platform and need to know how it connects to local models.",
    readTime: "5 min read",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "fastgpt review",
    targetKeywords: [
      "fastgpt review",
      "fastgpt self hosted",
      "fastgpt ollama",
      "fastgpt docker",
      "self hosted rag platform"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**FastGPT turns your own documents into a self-hosted Q&A base with visual agent workflows, and its documentation shows how to connect local models through Ollama.** It bundles no model: you add the language and embedding models you want, local or cloud, and AI Proxy routes the requests to them.",
    quickAnswerTop: {
      en: {
        question: "Can FastGPT use a local model?",
        answer: "Yes, according to its docs: AI Proxy can connect local inference engines, and a documentation page walks through Ollama for local language and embedding models.",
        bullets: [
          "Self-hosting runs several containers: the web app, a plugin runtime, AI Proxy, MongoDB, object storage and a vector database.",
          "Sign in as root after installing; since v4.17.3 the initial password is 123456 and you set a new one at first login.",
          "The license is Apache 2.0 with extra conditions, and some features exist only in the paid Commercial edition."
        ],
        updatedDate: "2026-12-23"
      }
    },
    toc: [
      {
        label: "Quick Answer",
        anchor: "quick-answer"
      },
      {
        label: "Get FastGPT",
        anchor: "get-it"
      },
      {
        label: "Setup Steps",
        anchor: "setup-steps"
      },
      {
        label: "Hardware Requirements",
        anchor: "hardware-requirements"
      },
      {
        label: "At a Glance",
        anchor: "at-a-glance"
      },
      {
        label: "What It Does",
        anchor: "what-is-fastgpt"
      },
      {
        label: "Model Options and Local Models",
        anchor: "local-ai-tools"
      },
      {
        label: "Usage Examples",
        anchor: "usage-examples"
      },
      {
        label: "Privacy and Limits",
        anchor: "privacy"
      },
      {
        label: "Common Mistakes",
        anchor: "common-mistakes"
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
            text: "FastGPT is a platform where you build question-answering bots on your own documents and wire up agent workflows in a visual editor."
          },
          {
            type: "plain-terms",
            text: "You can use the hosted cloud or run the Community edition on your own server; either way you configure which models answer."
          }
        ],
        items: [
          "FastGPT imports txt, md, html, pdf, docx, pptx, csv and xlsx files into knowledge bases with hybrid retrieval and reranking, per its README.",
          "Workflows are built visually; the README also lists bidirectional MCP, OpenAPI access and one-click iframe embedding.",
          "AI Proxy routes model requests; the docs say it connects OpenAI-compatible APIs, local inference engines and cloud providers, and one language model and one embedding model are required.",
          "The license is Apache 2.0 plus conditions on multi-tenant SaaS and on removing the console logo or copyright.",
          "App evaluation, third-party publishing and SSO are listed for the Commercial edition, not the Community edition."
        ],
        callouts: [
          {
            type: "note",
            text: "Based on the website, documentation and repository; PromptQuorum has not tested FastGPT hands-on."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get FastGPT",
        content: [
          "**Self-host FastGPT with Docker Compose: run the install script from the documentation, start the stack with docker compose up -d, then add models as channels in the admin area.** A terminal, Docker and a server are required; the README also mentions one-click deployment on Sealos Cloud."
        ],
        columns: [
          "Item",
          "Link"
        ],
        rows: [
          {
            Item: "Website",
            Link: "[fastgpt.io](https://fastgpt.io/)"
          },
          {
            Item: "Self-hosting guide",
            Link: "[Docker](https://doc.fastgpt.io/self-host/deploy/docker)"
          },
          {
            Item: "Source code",
            Link: "[GitHub](https://github.com/labring/FastGPT)"
          },
          {
            Item: "Model configuration",
            Link: "[doc.fastgpt.io](https://doc.fastgpt.io/self-host/config/model/intro)"
          },
          {
            Item: "Ollama guide",
            Link: "[Ollama](https://doc.fastgpt.io/self-host/custom-models/ollama)"
          },
          {
            Item: "Editions",
            Link: "[doc.fastgpt.io](https://doc.fastgpt.io/guide/version/commercial)"
          },
          {
            Item: "Cloud privacy policy",
            Link: "[doc.fastgpt.io](https://doc.fastgpt.io/guide/version/cloud/privacy)"
          },
          {
            Item: "License",
            Link: "[doc.fastgpt.io](https://doc.fastgpt.io/guide/version/opensource/license)"
          }
        ],
        note: "FastGPT also offers a hosted cloud service and a paid Commercial edition; this review focuses on the self-hosted Community edition."
      },
      setup: {
        id: "setup-steps",
        title: "Setup Steps",
        numberedItems: [
          {
            title: "Install Docker",
            whyItMatters: "Docker with Compose V2 on Linux, macOS or Windows with WSL 2."
          },
          {
            title: "Run the install script",
            whyItMatters: "`FASTGPT_DEPLOY_BASE_URL=https://doc.fastgpt.io bash <(curl -fsSL https://doc.fastgpt.io/deploy/install.sh)` asks for the version, vector database and access URL and can generate credentials."
          },
          {
            title: "Start the stack",
            whyItMatters: "Run `docker compose up -d` and open http://localhost:3000."
          },
          {
            title: "Sign in and add models",
            whyItMatters: "Log in as root, set a new password, then add a language model and an embedding model in the admin area."
          }
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Hardware Requirements",
        items: [
          "Testing with pgvector: 2 cores and 4 GB RAM minimum, 8 GB recommended.",
          "About 1 million vector groups: 4 cores, 8 GB and 50 GB disk minimum; 16 GB recommended.",
          "The docs call these historical estimates; benchmark your own data.",
          "A local model needs its own memory or GPU on top."
        ]
      },
      atAGlance: {
        id: "at-a-glance",
        title: "At a Glance",
        columns: [
          "Attribute",
          "FastGPT"
        ],
        rows: [
          {
            Attribute: "Version",
            FastGPT: "4.18.4"
          },
          {
            Attribute: "Last updated",
            FastGPT: "31 December 2026"
          },
          {
            Attribute: "License",
            FastGPT: "Apache-2.0 with additional conditions"
          },
          {
            Attribute: "Platform",
            FastGPT: "Docker Compose on Linux, macOS, Windows; web console"
          },
          {
            Attribute: "Hardware",
            FastGPT: "Docs: 2 cores, 4 GB RAM minimum for testing"
          },
          {
            Attribute: "GPU",
            FastGPT: "Not used by FastGPT; a local model needs its own"
          },
          {
            Attribute: "Price",
            FastGPT: "Free Community edition; paid Commercial and Cloud"
          },
          {
            Attribute: "Company",
            FastGPT: "Sealos (copyright holder named in the license)"
          }
        ]
      },
      whatIs: {
        id: "what-is-fastgpt",
        title: "What FastGPT Does",
        content: [
          "**FastGPT turns your documents into a searchable knowledge base and lets you build chat agents and workflows on top of it.** Its README lists a visual workflow editor, knowledge-base search testing, call-chain logs, and login-free share windows or iframe embedding.",
          "Its Docker guide describes a stack of the core web app, a plugin runtime, the AI Proxy model gateway, MongoDB, RustFS object storage and one vector database of your choice: pgvector, Milvus, Zilliz, OceanBase, SeekDB or OpenGauss.",
          "The documentation separates a free Community edition from a paid Commercial edition and a hosted Cloud service; the Commercial edition adds multi-tenancy, SSO, audit logs and publishing to Lark, WeCom and DingTalk."
        ]
      },
      details: {
        id: "local-ai-tools",
        title: "Model Connections and Local Models",
        content: [
          "**FastGPT routes every model request through AI Proxy, which the docs say connects OpenAI-compatible APIs, local inference engines and cloud providers.** In the admin area you create a channel with a protocol type, a base URL and an API key, map model names and enable models; the system needs at least one language model and one embedding model.",
          "A documentation page, Integrating Local Models with Ollama, shows how to run Ollama in Docker, put it on the AI Proxy network, pull models and add them as channels. It also notes that when Ollama runs on the host, the FastGPT container needs the host IP, not localhost."
        ],
        columns: [
          "Model type",
          "What the docs say"
        ],
        rows: [
          {
            "Model type": "Language models",
            "What the docs say": "Text chat; multimodal models can read images"
          },
          {
            "Model type": "Embedding models",
            "What the docs say": "Index text chunks for retrieval; required"
          },
          {
            "Model type": "Rerank models",
            "What the docs say": "Reorder retrieval results"
          },
          {
            "Model type": "Speech models",
            "What the docs say": "Speech to text and text to speech; one STT model active"
          }
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Usage Examples",
        items: [
          "A support or internal Q&A bot over PDF, Word, Markdown or spreadsheet files.",
          "A visual agent workflow that calls tools over MCP or your own OpenAPI services.",
          "A share window or iframe that puts the assistant on a website."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Privacy and Limits",
        content: [
          "**According to the Docker guide, a self-hosted install stores metadata and chunks in MongoDB, files in object storage and vectors in the vector database you choose, all on your own hosts.**"
        ],
        items: [
          "The self-hosting environment-variable reference lists OpenTelemetry export settings that are off or empty by default, and sets NEXT_TELEMETRY_DISABLED=1 in production images.",
          "What a model call sends depends on the channel you configure, so check that provider’s terms.",
          "The Docker guide says v4.17.3 and later start with the account root and the password 123456 and ask for a new password at first login; set a strong one before exposing the instance. The README still names 1234.",
          "The Cloud privacy policy and terms cover the hosted service and give only an email contact; the policy is dated 3 March 2024."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        items: [
          "Using localhost for Ollama: from inside Docker use the host IP or the container name.",
          "Starting Ollama outside the fastgpt_aiproxy network (v4.17 and later).",
          "Setting OLLAMA_HOST to 0.0.0.0 on an untrusted network; it opens Ollama to other machines.",
          "A model name in FastGPT that does not match the Ollama model exactly.",
          "Losing the generated docker-compose.yml, which holds the passwords and keys needed for upgrades."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "FastGPT vs. Alternatives",
        content: [
          "These platforms overlap on knowledge bases and agent workflows but differ in licensing and scope."
        ],
        columns: [
          "Tool",
          "Pick it when",
          "Price"
        ],
        rows: [
          {
            Tool: "FastGPT",
            "Pick it when": "You want a self-hosted RAG and agent platform with a documented Ollama setup",
            Price: "Free Community; paid editions"
          },
          {
            Tool: "[MaxKB](/power-local-llm/maxkb-review)",
            "Pick it when": "You want another self-hosted RAG and agent platform",
            Price: "Free Community; paid Professional"
          },
          {
            Tool: "[WeKnora](/power-local-llm/weknora-review)",
            "Pick it when": "You want an MIT-licensed knowledge platform with agents",
            Price: "Free"
          },
          {
            Tool: "[Dify](/power-local-llm/dify-ai-workflow-builder-review)",
            "Pick it when": "You want an LLM app builder with a workflow canvas",
            Price: "Free; paid plans"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Is FastGPT open source?",
            a: "FastGPT uses Apache 2.0 with additional conditions: no multi-tenant SaaS without written authorization, and you may not remove the console logo or copyright. That is more restrictive than plain Apache 2.0, and some features are Commercial-only."
          },
          {
            q: "Does FastGPT need a GPU?",
            a: "No. FastGPT does not run models itself; a local model through Ollama needs its own hardware."
          },
          {
            q: "Which vector databases does it support?",
            a: "The Docker guide lists pgvector, Milvus (version 2.5.16 or later), Zilliz Cloud, OceanBase, SeekDB and OpenGauss, with pgvector as the default choice for small to medium setups."
          },
          {
            q: "Can I use it without self-hosting?",
            a: "Yes. FastGPT Cloud is a hosted service, which this review does not cover in detail."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: [
          "FastGPT suits builders who want a self-hosted knowledge-base and agent-workflow platform and are comfortable running several containers and configuring model channels.",
          "The reservations: the license adds conditions to Apache 2.0, some features are Commercial-only, and you should set a strong root password before exposing the instance."
        ]
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[GitHub](https://github.com/labring/FastGPT) — README, license file, releases and the GitHub API.",
          "[FastGPT Docker guide](https://doc.fastgpt.io/self-host/deploy/docker) — stack, vector databases and sizing.",
          "[FastGPT model configuration](https://doc.fastgpt.io/self-host/config/model/intro) — AI Proxy channels and model types.",
          "[FastGPT Ollama guide](https://doc.fastgpt.io/self-host/custom-models/ollama) — running Ollama and connecting it as a channel.",
          "[FastGPT editions](https://doc.fastgpt.io/guide/version/commercial) — Community, Commercial and Cloud comparison.",
          "[FastGPT environment variables](https://doc.fastgpt.io/self-host/config/env4180) — telemetry-related and OpenTelemetry settings.",
          "[FastGPT open source license](https://doc.fastgpt.io/guide/version/opensource/license) — license conditions beyond Apache 2.0.",
          "[FastGPT Cloud privacy policy](https://doc.fastgpt.io/guide/version/cloud/privacy) — policy for the hosted service.",
          "[Release v4.18.4](https://github.com/labring/FastGPT/releases/tag/v4.18.4) — version."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[MaxKB Review](/power-local-llm/maxkb-review) — another self-hosted RAG and agent platform.",
          "[WeKnora Review](/power-local-llm/weknora-review) — an MIT-licensed knowledge platform with agents.",
          "[Local AI App Directory](/directory) — more local AI tools."
        ]
      }
    },
    originalSource: "https://fastgpt.io",
    nugget: {
      angle: "self-hosted knowledge base with Ollama",
      fact: "FastGPT imports your documents into knowledge bases with agent workflows, and its docs describe connecting local language and embedding models through Ollama.",
      sourceUrl: "https://doc.fastgpt.io/self-host/custom-models/ollama",
      readDate: "2027-01-01"
    }
  },
  de: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-23",
    dateModified: "2026-12-23",
    next_refresh_due: "2027-06-23",
    theme: "Overview & Reference",
    heroImage: "/images/fastgpt-review-hero-de.webp",
    title: "FastGPT Review: eigene Wissensdatenbank mit Ollama",
    seoTitle: "FastGPT Review: eigene Wissensdatenbank mit Ollama",
    intro: "FastGPT ist eine Open-Source-Plattform für Wissensdatenbank-Chatbots und Agenten-Workflows, die Sie mit Docker auf Ihrem eigenen Server betreiben können. Sie bringt kein Modell mit: Anfragen gehen an die Modelle, die Sie konfigurieren, und die Dokumentation enthält eine Anleitung für lokale Modelle über Ollama. Diese Review zeigt diese KI-Seite, was Selbsthosting bedeutet und was in der kostenlosen Edition fehlt.",
    metaDescription: "FastGPT macht aus Ihren Dokumenten eine selbst gehostete Frage-Antwort-Basis mit Agenten-Workflows und Ollama. Docker-Setup, Hardware und Lizenz.",
    twitterDescription: "FastGPT macht aus Ihren Dokumenten eine selbst gehostete Frage-Antwort-Basis mit Agenten-Workflows und Ollama. Docker-Setup, Hardware und Lizenz.",
    audience: "Entwickler, die eine selbst gehostete Wissensdatenbank- und Agentenplattform wollen und wissen müssen, wie sie lokale Modelle anbindet.",
    readTime: "5 Min. Lesezeit",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "fastgpt review",
    targetKeywords: [
      "fastgpt test",
      "fastgpt selbst gehostet",
      "fastgpt ollama",
      "fastgpt docker",
      "selbst gehostete rag plattform"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**FastGPT macht aus Ihren eigenen Dokumenten eine selbst gehostete Frage-Antwort-Basis mit visuellen Agenten-Workflows, und die Dokumentation zeigt, wie Sie lokale Modelle über Ollama anbinden.** Ein Modell ist nicht enthalten: Sie tragen die gewünschten Sprach- und Embedding-Modelle ein, lokal oder in der Cloud, und AI Proxy leitet die Anfragen weiter.",
    quickAnswerTop: {
      de: {
        question: "Kann FastGPT ein lokales Modell nutzen?",
        answer: "Ja, laut Doku: AI Proxy kann lokale Inferenz-Engines anbinden, und eine Dokumentationsseite führt durch Ollama für lokale Sprach- und Embedding-Modelle.",
        bullets: [
          "Selbsthosting startet mehrere Container: Web-App, Plugin-Laufzeit, AI Proxy, MongoDB, Objektspeicher und eine Vektordatenbank.",
          "Nach der Installation melden Sie sich als root an; seit v4.17.3 lautet das Startpasswort 123456, und beim ersten Login vergeben Sie ein neues.",
          "Die Lizenz ist Apache 2.0 mit zusätzlichen Bedingungen, und manche Funktionen gibt es nur in der bezahlten Commercial-Edition."
        ],
        updatedDate: "2026-12-23"
      }
    },
    toc: [
      {
        label: "Kurzantwort",
        anchor: "quick-answer"
      },
      {
        label: "FastGPT holen",
        anchor: "get-it"
      },
      {
        label: "Einrichtung Schritt für Schritt",
        anchor: "setup-steps"
      },
      {
        label: "Hardware-Anforderungen",
        anchor: "hardware-requirements"
      },
      {
        label: "Auf einen Blick",
        anchor: "at-a-glance"
      },
      {
        label: "Funktionen",
        anchor: "what-is-fastgpt"
      },
      {
        label: "Modelloptionen und lokale Modelle",
        anchor: "local-ai-tools"
      },
      {
        label: "Anwendungsbeispiele",
        anchor: "usage-examples"
      },
      {
        label: "Datenschutz und Grenzen",
        anchor: "privacy"
      },
      {
        label: "Häufige Fehler",
        anchor: "common-mistakes"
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
            text: "FastGPT ist eine Plattform, auf der Sie Frage-Antwort-Bots auf Ihren eigenen Dokumenten bauen und Agenten-Workflows in einem visuellen Editor verdrahten."
          },
          {
            type: "plain-terms",
            text: "Sie können die gehostete Cloud nutzen oder die Community-Edition auf Ihrem eigenen Server betreiben; in beiden Fällen legen Sie fest, welche Modelle antworten."
          }
        ],
        items: [
          "FastGPT importiert laut README txt-, md-, html-, pdf-, docx-, pptx-, csv- und xlsx-Dateien in Wissensdatenbanken mit hybrider Suche und Reranking.",
          "Workflows entstehen visuell; die README nennt außerdem bidirektionales MCP, OpenAPI-Zugriff und Einbettung per iframe mit einem Klick.",
          "Der AI Proxy leitet Modellanfragen weiter; laut Doku bindet er OpenAI-kompatible APIs, lokale Inferenz-Engines und Cloud-Anbieter an, und ein Sprachmodell sowie ein Embedding-Modell sind Pflicht.",
          "Die Lizenz ist Apache 2.0 plus Bedingungen für mandantenfähiges SaaS und für das Entfernen von Logo oder Copyright der Konsole.",
          "App-Evaluation, Veröffentlichung über Drittplattformen und SSO sind für die Commercial-Edition aufgeführt, nicht für die Community-Edition."
        ],
        callouts: [
          {
            type: "note",
            text: "Grundlage sind Website, Dokumentation und Repository; PromptQuorum hat FastGPT nicht selbst ausprobiert."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "FastGPT holen",
        content: [
          "**FastGPT per Docker Compose selbst hosten: das Installationsskript aus der Dokumentation ausführen, den Stack mit docker compose up -d starten und anschließend im Admin-Bereich Modelle als Kanäle hinzufügen.** Nötig sind ein Terminal, Docker und ein Server; die README erwähnt außerdem die Bereitstellung per Klick auf Sealos Cloud."
        ],
        columns: [
          "Angebot",
          "Link"
        ],
        rows: [
          {
            Angebot: "Website",
            Link: "[fastgpt.io](https://fastgpt.io/)"
          },
          {
            Angebot: "Selfhosting-Anleitung",
            Link: "[Docker](https://doc.fastgpt.io/self-host/deploy/docker)"
          },
          {
            Angebot: "Quellcode",
            Link: "[GitHub](https://github.com/labring/FastGPT)"
          },
          {
            Angebot: "Modellkonfiguration",
            Link: "[doc.fastgpt.io](https://doc.fastgpt.io/self-host/config/model/intro)"
          },
          {
            Angebot: "Ollama-Anleitung",
            Link: "[Ollama](https://doc.fastgpt.io/self-host/custom-models/ollama)"
          },
          {
            Angebot: "Editionen",
            Link: "[doc.fastgpt.io](https://doc.fastgpt.io/guide/version/commercial)"
          },
          {
            Angebot: "Datenschutzerklärung der Cloud",
            Link: "[doc.fastgpt.io](https://doc.fastgpt.io/guide/version/cloud/privacy)"
          },
          {
            Angebot: "Lizenz",
            Link: "[doc.fastgpt.io](https://doc.fastgpt.io/guide/version/opensource/license)"
          }
        ],
        note: "FastGPT bietet auch einen gehosteten Cloud-Dienst und eine bezahlte Commercial-Edition; diese Review konzentriert sich auf die selbst gehostete Community-Edition."
      },
      setup: {
        id: "setup-steps",
        title: "Einrichtung Schritt für Schritt",
        numberedItems: [
          {
            title: "Docker installieren",
            whyItMatters: "Docker mit Compose V2 unter Linux, macOS oder Windows mit WSL 2."
          },
          {
            title: "Installationsskript ausführen",
            whyItMatters: "`FASTGPT_DEPLOY_BASE_URL=https://doc.fastgpt.io bash <(curl -fsSL https://doc.fastgpt.io/deploy/install.sh)` fragt Version, Vektordatenbank und Zugriffs-URL ab und kann Zugangsdaten erzeugen."
          },
          {
            title: "Stack starten",
            whyItMatters: "`docker compose up -d` ausführen und http://localhost:3000 öffnen."
          },
          {
            title: "Anmelden und Modelle eintragen",
            whyItMatters: "Als root anmelden, neues Passwort setzen, dann in der Verwaltung ein Sprach- und ein Embedding-Modell eintragen."
          }
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Hardware-Anforderungen",
        items: [
          "Zum Testen mit pgvector: mindestens 2 Kerne und 4 GB RAM, empfohlen 8 GB.",
          "Rund 1 Million Vektorgruppen: mindestens 4 Kerne, 8 GB und 50 GB Speicher; empfohlen 16 GB.",
          "Die Doku nennt diese Werte historische Schätzungen; messen Sie mit eigenen Daten.",
          "Ein lokales Modell braucht zusätzlich eigenen Speicher oder eine GPU."
        ]
      },
      atAGlance: {
        id: "at-a-glance",
        title: "Auf einen Blick",
        columns: [
          "Merkmal",
          "FastGPT"
        ],
        rows: [
          {
            Merkmal: "Version",
            FastGPT: "4.18.4"
          },
          {
            Merkmal: "Letztes Update",
            FastGPT: "31. Dezember 2026"
          },
          {
            Merkmal: "Lizenz",
            FastGPT: "Apache-2.0 mit zusätzlichen Bedingungen"
          },
          {
            Merkmal: "Plattform",
            FastGPT: "Docker Compose auf Linux, macOS, Windows; Web-Konsole"
          },
          {
            Merkmal: "Hardware",
            FastGPT: "Doku: für Tests mindestens 2 Kerne, 4 GB RAM"
          },
          {
            Merkmal: "GPU",
            FastGPT: "Von FastGPT nicht genutzt; ein lokales Modell braucht eigene"
          },
          {
            Merkmal: "Preis",
            FastGPT: "Kostenlose Community-Edition; Bezahl-Editionen Commercial und Cloud"
          },
          {
            Merkmal: "Firma",
            FastGPT: "Sealos (in der Lizenz genannter Rechteinhaber)"
          }
        ]
      },
      whatIs: {
        id: "what-is-fastgpt",
        title: "Was FastGPT kann",
        content: [
          "**FastGPT macht aus Ihren Dokumenten eine durchsuchbare Wissensdatenbank und lässt Sie darauf Chat-Agenten und Workflows bauen.** Die README nennt einen visuellen Workflow-Editor, Suchtests für die Wissensdatenbank, Aufrufketten-Logs sowie Freigabefenster ohne Login oder Einbettung per iframe.",
          "Die Docker-Anleitung beschreibt einen Stack aus Kern-Web-App, Plugin-Laufzeit, dem Modell-Gateway AI Proxy, MongoDB, RustFS-Objektspeicher und einer Vektordatenbank Ihrer Wahl: pgvector, Milvus, Zilliz, OceanBase, SeekDB oder OpenGauss.",
          "Die Dokumentation trennt eine kostenlose Community-Edition von einer bezahlten Commercial-Edition und einem gehosteten Cloud-Dienst; die Commercial-Edition ergänzt Mandantenfähigkeit, SSO, Audit-Logs und Veröffentlichung in Lark, WeCom und DingTalk."
        ]
      },
      details: {
        id: "local-ai-tools",
        title: "Modellanbindung und lokale Modelle",
        content: [
          "**FastGPT leitet jede Modellanfrage über den AI Proxy, der laut Doku OpenAI-kompatible APIs, lokale Inferenz-Engines und Cloud-Anbieter anbindet.** Im Admin-Bereich legen Sie einen Kanal mit Protokolltyp, Basis-URL und API-Schlüssel an, ordnen Modellnamen zu und aktivieren Modelle; nötig sind mindestens ein Sprachmodell und ein Embedding-Modell.",
          "Eine Dokuseite, „Integrating Local Models with Ollama“, zeigt, wie man Ollama in Docker startet, ins Netzwerk des AI Proxy legt, Modelle zieht und als Kanäle einträgt. Sie weist auch darauf hin, dass der FastGPT-Container bei Ollama auf dem Host die Host-IP braucht, nicht localhost."
        ],
        columns: [
          "Modelltyp",
          "Was die Doku sagt"
        ],
        rows: [
          {
            Modelltyp: "Sprachmodelle",
            "Was die Doku sagt": "Textchat; multimodale Modelle können Bilder lesen"
          },
          {
            Modelltyp: "Embedding-Modelle",
            "Was die Doku sagt": "Indexieren Textabschnitte für die Suche; Pflicht"
          },
          {
            Modelltyp: "Rerank-Modelle",
            "Was die Doku sagt": "Ordnen Suchergebnisse neu"
          },
          {
            Modelltyp: "Sprachmodelle (Audio)",
            "Was die Doku sagt": "Sprache zu Text und Text zu Sprache; ein STT-Modell aktiv"
          }
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Anwendungsbeispiele",
        items: [
          "Ein Support- oder internes Frage-Antwort-System über PDF-, Word-, Markdown- oder Tabellendateien.",
          "Ein visueller Agenten-Workflow, der Werkzeuge über MCP oder eigene OpenAPI-Dienste aufruft.",
          "Ein Freigabefenster oder iFrame, das den Assistenten auf eine Website bringt."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Datenschutz und Grenzen",
        content: [
          "**Laut Docker-Anleitung liegen bei einer selbst gehosteten Installation Metadaten und Chunks in MongoDB, Dateien im Objektspeicher und Vektoren in der gewählten Vektordatenbank, alles auf Ihren eigenen Hosts.**"
        ],
        items: [
          "Die Referenz der Umgebungsvariablen fürs Selbst-Hosting führt OpenTelemetry-Exporteinstellungen auf, die standardmäßig aus oder leer sind, und setzt in Produktions-Images NEXT_TELEMETRY_DISABLED=1.",
          "Was ein Modellaufruf sendet, hängt vom eingerichteten Kanal ab; prüfen Sie daher die Bedingungen des Anbieters.",
          "Laut Docker-Anleitung starten v4.17.3 und neuer mit dem Konto root und dem Passwort 123456 und verlangen beim ersten Login ein neues; vergeben Sie ein starkes, bevor Sie die Instanz erreichbar machen. Die README nennt noch 1234.",
          "Datenschutzerklärung und Bedingungen der Cloud betreffen den gehosteten Dienst und nennen als Kontakt nur eine E-Mail-Adresse; die Erklärung datiert vom 3. März 2024."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        items: [
          "localhost für Ollama verwenden: Aus Docker heraus braucht es die Host-IP oder den Containernamen.",
          "Ollama außerhalb des Netzes fastgpt_aiproxy starten (ab v4.17).",
          "OLLAMA_HOST in einem nicht vertrauenswürdigen Netz auf 0.0.0.0 setzen; damit ist Ollama für andere Rechner offen.",
          "Ein Modellname in FastGPT, der nicht exakt dem Ollama-Modell entspricht.",
          "Die erzeugte docker-compose.yml verlieren, die Passwörter und Schlüssel für Updates enthält."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "FastGPT im Vergleich zu Alternativen",
        content: [
          "Diese Plattformen überschneiden sich bei Wissensdatenbanken und Agenten-Workflows, unterscheiden sich aber bei Lizenz und Umfang."
        ],
        columns: [
          "Werkzeug",
          "Sinnvoll, wenn",
          "Preis"
        ],
        rows: [
          {
            Werkzeug: "FastGPT",
            "Sinnvoll, wenn": "Sie wollen eine selbst gehostete RAG- und Agentenplattform mit dokumentierter Ollama-Einrichtung",
            Preis: "Community kostenlos; Bezahl-Editionen"
          },
          {
            Werkzeug: "[MaxKB](/de/power-local-llm/maxkb-review)",
            "Sinnvoll, wenn": "Sie wollen eine weitere selbst gehostete RAG- und Agentenplattform",
            Preis: "Community kostenlos; Professional kostenpflichtig"
          },
          {
            Werkzeug: "[WeKnora](/de/power-local-llm/weknora-review)",
            "Sinnvoll, wenn": "Sie wollen eine MIT-lizenzierte Wissensplattform mit Agenten",
            Preis: "Kostenlos"
          },
          {
            Werkzeug: "[Dify](/de/power-local-llm/dify-ai-workflow-builder-review)",
            "Sinnvoll, wenn": "Sie wollen einen LLM-App-Builder mit Workflow-Canvas",
            Preis: "Kostenlos; Bezahltarife"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Häufige Fragen",
        faqs: [
          {
            q: "Ist FastGPT Open Source?",
            a: "FastGPT nutzt Apache 2.0 mit zusätzlichen Bedingungen: kein mandantenfähiges SaaS ohne schriftliche Genehmigung, und Logo oder Copyright der Konsole dürfen nicht entfernt werden. Das ist strenger als reines Apache 2.0, und manche Funktionen gibt es nur in Commercial."
          },
          {
            q: "Braucht FastGPT eine GPU?",
            a: "Nein. FastGPT führt selbst keine Modelle aus; ein lokales Modell über Ollama braucht eigene Hardware."
          },
          {
            q: "Welche Vektordatenbanken werden unterstützt?",
            a: "Die Docker-Anleitung nennt pgvector, Milvus (ab Version 2.5.16), Zilliz Cloud, OceanBase, SeekDB und OpenGauss, mit pgvector als Standardwahl für kleine bis mittlere Setups."
          },
          {
            q: "Kann ich es ohne Selbsthosting nutzen?",
            a: "Ja. FastGPT Cloud ist ein gehosteter Dienst, den diese Review nicht im Detail behandelt."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: [
          "FastGPT passt zu Entwicklern, die eine selbst gehostete Wissensdatenbank- und Agenten-Workflow-Plattform wollen und mehrere Container betreiben sowie Modellkanäle konfigurieren können.",
          "Die Vorbehalte: Die Lizenz fügt Apache 2.0 Bedingungen hinzu, manche Funktionen gibt es nur in Commercial, und vor dem Freigeben der Instanz sollten Sie ein starkes root-Passwort vergeben."
        ]
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[GitHub](https://github.com/labring/FastGPT) — README, Lizenzdatei, Releases und die GitHub-API.",
          "[FastGPT Docker guide](https://doc.fastgpt.io/self-host/deploy/docker) — Stack, Vektordatenbanken und Dimensionierung.",
          "[FastGPT model configuration](https://doc.fastgpt.io/self-host/config/model/intro) — AI-Proxy-Kanäle und Modelltypen.",
          "[FastGPT Ollama guide](https://doc.fastgpt.io/self-host/custom-models/ollama) — Ollama starten und als Kanal anbinden.",
          "[FastGPT editions](https://doc.fastgpt.io/guide/version/commercial) — Vergleich von Community, Commercial und Cloud.",
          "[FastGPT environment variables](https://doc.fastgpt.io/self-host/config/env4180) — Telemetrie- und OpenTelemetry-Einstellungen.",
          "[FastGPT open source license](https://doc.fastgpt.io/guide/version/opensource/license) — Lizenzbedingungen über Apache 2.0 hinaus.",
          "[FastGPT Cloud privacy policy](https://doc.fastgpt.io/guide/version/cloud/privacy) — Erklärung für den gehosteten Dienst.",
          "[Release v4.18.4](https://github.com/labring/FastGPT/releases/tag/v4.18.4) — Version."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterlesen",
        items: [
          "[MaxKB Review](/de/power-local-llm/maxkb-review) — eine weitere selbst gehostete RAG- und Agentenplattform.",
          "[WeKnora Review](/de/power-local-llm/weknora-review) — eine MIT-lizenzierte Wissensplattform mit Agenten.",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — weitere lokale KI-Werkzeuge."
        ]
      }
    },
    originalSource: "https://fastgpt.io"
  },
  es: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-23",
    dateModified: "2026-12-23",
    next_refresh_due: "2027-06-23",
    theme: "Overview & Reference",
    heroImage: "/images/fastgpt-review-hero-es.webp",
    title: "Reseña de FastGPT: base de conocimiento con Ollama",
    seoTitle: "Reseña de FastGPT: base de conocimiento con Ollama",
    intro: "FastGPT es una plataforma de código abierto para crear chatbots con base de conocimiento y flujos de agentes que puedes ejecutar en tu propio servidor con Docker. No incluye ningún modelo: enruta las peticiones a los modelos que configures, y su documentación trae una guía para modelos locales con Ollama. Esta reseña cubre ese enfoque de IA, qué implica autoalojarla y qué falta en la edición gratuita.",
    metaDescription: "FastGPT convierte tus documentos en una base de preguntas y respuestas autoalojada con agentes y Ollama. Instalación con Docker, hardware y licencia.",
    twitterDescription: "FastGPT convierte tus documentos en una base de preguntas y respuestas autoalojada con agentes y Ollama. Instalación con Docker, hardware y licencia.",
    audience: "Desarrolladores que quieren una plataforma de conocimiento y agentes autoalojada y necesitan saber cómo se conecta a modelos locales.",
    readTime: "5 min de lectura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "fastgpt review",
    targetKeywords: [
      "reseña fastgpt",
      "fastgpt autoalojado",
      "fastgpt ollama",
      "fastgpt docker",
      "plataforma rag autoalojada"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**FastGPT convierte tus propios documentos en una base de preguntas y respuestas autoalojada con flujos de agentes visuales, y su documentación muestra cómo conectar modelos locales con Ollama.** No incluye ningún modelo: añades los modelos de lenguaje y de embeddings que quieras, locales o en la nube, y AI Proxy les envía las peticiones.",
    quickAnswerTop: {
      es: {
        question: "¿Puede FastGPT usar un modelo local?",
        answer: "Sí, según su documentación: AI Proxy puede conectar motores de inferencia locales, y una página explica cómo usar Ollama con modelos de lenguaje y de embeddings locales.",
        bullets: [
          "Autoalojarla ejecuta varios contenedores: la app web, un entorno de plugins, AI Proxy, MongoDB, almacenamiento de objetos y una base de datos vectorial.",
          "Tras instalar, entra como root; desde la v4.17.3 la contraseña inicial es 123456 y defines una nueva en el primer acceso.",
          "La licencia es Apache 2.0 con condiciones adicionales, y algunas funciones solo existen en la edición Commercial de pago."
        ],
        updatedDate: "2026-12-23"
      }
    },
    toc: [
      {
        label: "Respuesta rápida",
        anchor: "quick-answer"
      },
      {
        label: "Obtener FastGPT",
        anchor: "get-it"
      },
      {
        label: "Instalación paso a paso",
        anchor: "setup-steps"
      },
      {
        label: "Requisitos de hardware",
        anchor: "hardware-requirements"
      },
      {
        label: "De un vistazo",
        anchor: "at-a-glance"
      },
      {
        label: "Qué hace",
        anchor: "what-is-fastgpt"
      },
      {
        label: "Opciones de modelo y modelos locales",
        anchor: "local-ai-tools"
      },
      {
        label: "Ejemplos de uso",
        anchor: "usage-examples"
      },
      {
        label: "Privacidad y límites",
        anchor: "privacy"
      },
      {
        label: "Errores frecuentes",
        anchor: "common-mistakes"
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
            text: "FastGPT es una plataforma donde creas bots de preguntas y respuestas sobre tus propios documentos y conectas flujos de agentes en un editor visual."
          },
          {
            type: "plain-terms",
            text: "Puedes usar la nube alojada o ejecutar la edición Community en tu propio servidor; en ambos casos eliges qué modelos responden."
          }
        ],
        items: [
          "Según su README, FastGPT importa archivos txt, md, html, pdf, docx, pptx, csv y xlsx a bases de conocimiento con recuperación híbrida y reordenación.",
          "Los flujos se crean de forma visual; el README también menciona MCP bidireccional, acceso por OpenAPI e incrustación con iframe en un clic.",
          "AI Proxy enruta las peticiones a modelos; según la documentación conecta APIs compatibles con OpenAI, motores de inferencia locales y proveedores en la nube, y hacen falta un modelo de lenguaje y uno de embeddings.",
          "La licencia es Apache 2.0 más condiciones sobre SaaS multiinquilino y sobre quitar el logotipo o el copyright de la consola.",
          "La evaluación de apps, la publicación en terceros y el SSO figuran para la edición Commercial, no para la Community."
        ],
        callouts: [
          {
            type: "note",
            text: "Basado en la web, la documentación y el repositorio; PromptQuorum no ha probado FastGPT."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Obtener FastGPT",
        content: [
          "**Para autoalojar FastGPT con Docker Compose: ejecuta el script de instalación de la documentación, arranca el stack con docker compose up -d y añade modelos como canales en el área de administración.** Hacen falta un terminal, Docker y un servidor; el README menciona además el despliegue con un clic en Sealos Cloud."
        ],
        columns: [
          "Elemento",
          "Enlace"
        ],
        rows: [
          {
            Elemento: "Sitio web",
            Enlace: "[fastgpt.io](https://fastgpt.io/)"
          },
          {
            Elemento: "Guía de autoalojamiento",
            Enlace: "[Docker](https://doc.fastgpt.io/self-host/deploy/docker)"
          },
          {
            Elemento: "Código fuente",
            Enlace: "[GitHub](https://github.com/labring/FastGPT)"
          },
          {
            Elemento: "Configuración de modelos",
            Enlace: "[doc.fastgpt.io](https://doc.fastgpt.io/self-host/config/model/intro)"
          },
          {
            Elemento: "Guía de Ollama",
            Enlace: "[Ollama](https://doc.fastgpt.io/self-host/custom-models/ollama)"
          },
          {
            Elemento: "Ediciones",
            Enlace: "[doc.fastgpt.io](https://doc.fastgpt.io/guide/version/commercial)"
          },
          {
            Elemento: "Privacidad de la nube",
            Enlace: "[doc.fastgpt.io](https://doc.fastgpt.io/guide/version/cloud/privacy)"
          },
          {
            Elemento: "Licencia",
            Enlace: "[doc.fastgpt.io](https://doc.fastgpt.io/guide/version/opensource/license)"
          }
        ],
        note: "FastGPT también ofrece un servicio alojado en la nube y una edición Commercial de pago; esta reseña se centra en la edición Community autoalojada."
      },
      setup: {
        id: "setup-steps",
        title: "Instalación paso a paso",
        numberedItems: [
          {
            title: "Instala Docker",
            whyItMatters: "Docker con Compose V2 en Linux, macOS o Windows con WSL 2."
          },
          {
            title: "Ejecuta el script de instalación",
            whyItMatters: "`FASTGPT_DEPLOY_BASE_URL=https://doc.fastgpt.io bash <(curl -fsSL https://doc.fastgpt.io/deploy/install.sh)` pide la versión, la base vectorial y la URL de acceso, y puede generar credenciales."
          },
          {
            title: "Arranca los servicios",
            whyItMatters: "Ejecuta `docker compose up -d` y abre http://localhost:3000."
          },
          {
            title: "Entra y añade modelos",
            whyItMatters: "Accede como root, define una contraseña nueva y añade un modelo de lenguaje y otro de embeddings."
          }
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Requisitos de hardware",
        items: [
          "Para probar con pgvector: mínimo 2 núcleos y 4 GB de RAM; recomendado 8 GB.",
          "Cerca de 1 millón de grupos de vectores: mínimo 4 núcleos, 8 GB y 50 GB de disco; recomendado 16 GB.",
          "La documentación llama a estas cifras estimaciones históricas: mide con tus datos.",
          "Un modelo local necesita además su propia memoria o GPU."
        ]
      },
      atAGlance: {
        id: "at-a-glance",
        title: "De un vistazo",
        columns: [
          "Atributo",
          "FastGPT"
        ],
        rows: [
          {
            Atributo: "Versión",
            FastGPT: "4.18.4"
          },
          {
            Atributo: "Última actualización",
            FastGPT: "31 de diciembre de 2026"
          },
          {
            Atributo: "Licencia",
            FastGPT: "Apache-2.0 con condiciones adicionales"
          },
          {
            Atributo: "Plataforma",
            FastGPT: "Docker Compose en Linux, macOS y Windows; consola web"
          },
          {
            Atributo: "Hardware",
            FastGPT: "Documentación: para pruebas, 2 núcleos y 4 GB de RAM como mínimo"
          },
          {
            Atributo: "GPU",
            FastGPT: "FastGPT no la usa; un modelo local necesita la suya"
          },
          {
            Atributo: "Precio",
            FastGPT: "Community gratuita; Commercial y Cloud de pago"
          },
          {
            Atributo: "Empresa",
            FastGPT: "Sealos (titular de derechos que cita la licencia)"
          }
        ]
      },
      whatIs: {
        id: "what-is-fastgpt",
        title: "Qué hace FastGPT",
        content: [
          "**FastGPT convierte tus documentos en una base de conocimiento consultable y te permite crear agentes de chat y flujos encima.** Su README menciona un editor visual de flujos, pruebas de búsqueda en la base de conocimiento, registros de la cadena de llamadas y ventanas compartidas sin inicio de sesión o incrustación con iframe.",
          "Su guía de Docker describe un stack con la app web principal, un entorno de plugins, la pasarela de modelos AI Proxy, MongoDB, almacenamiento de objetos RustFS y una base de datos vectorial a elegir: pgvector, Milvus, Zilliz, OceanBase, SeekDB u OpenGauss.",
          "La documentación separa una edición Community gratuita de una edición Commercial de pago y de un servicio Cloud alojado; la Commercial añade multiinquilino, SSO, registros de auditoría y publicación en Lark, WeCom y DingTalk."
        ]
      },
      details: {
        id: "local-ai-tools",
        title: "Conexiones de modelos y modelos locales",
        content: [
          "**FastGPT enruta cada petición a un modelo mediante AI Proxy, que según la documentación conecta APIs compatibles con OpenAI, motores de inferencia locales y proveedores en la nube.** En el área de administración creas un canal con un tipo de protocolo, una URL base y una clave de API, asignas nombres de modelo y activas modelos; el sistema necesita al menos un modelo de lenguaje y uno de embeddings.",
          "Una página de la documentación, Integrating Local Models with Ollama, muestra cómo ejecutar Ollama en Docker, ponerlo en la red de AI Proxy, descargar modelos y añadirlos como canales. También indica que, si Ollama corre en el host, el contenedor de FastGPT necesita la IP del host, no localhost."
        ],
        columns: [
          "Tipo de modelo",
          "Qué dice la documentación"
        ],
        rows: [
          {
            "Tipo de modelo": "Modelos de lenguaje",
            "Qué dice la documentación": "Chat de texto; los multimodales pueden leer imágenes"
          },
          {
            "Tipo de modelo": "Modelos de embeddings",
            "Qué dice la documentación": "Indexan fragmentos de texto para la búsqueda; obligatorios"
          },
          {
            "Tipo de modelo": "Modelos de reranking",
            "Qué dice la documentación": "Reordenan los resultados de búsqueda"
          },
          {
            "Tipo de modelo": "Modelos de voz",
            "Qué dice la documentación": "Voz a texto y texto a voz; un modelo STT activo"
          }
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Ejemplos de uso",
        items: [
          "Un asistente de soporte o interno sobre archivos PDF, Word, Markdown u hojas de cálculo.",
          "Un flujo visual de agentes que llama herramientas por MCP o tus servicios OpenAPI.",
          "Una ventana compartida o un iframe para poner el asistente en una web."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Privacidad y límites",
        content: [
          "**Según la guía de Docker, una instalación autoalojada guarda metadatos y fragmentos en MongoDB, archivos en el almacenamiento de objetos y vectores en la base de datos vectorial que elijas, todo en tus propios hosts.**"
        ],
        items: [
          "La referencia de variables de entorno para autoalojar enumera ajustes de exportación de OpenTelemetry desactivados o vacíos por defecto y fija NEXT_TELEMETRY_DISABLED=1 en las imágenes de producción.",
          "Lo que envía una llamada al modelo depende del canal que configures, así que revisa las condiciones de ese proveedor.",
          "Según la guía de Docker, la v4.17.3 y posteriores arrancan con la cuenta root y la contraseña 123456 y piden una nueva en el primer acceso; pon una fuerte antes de exponer la instancia. El README todavía indica 1234.",
          "La política de privacidad y los términos de la nube cubren el servicio alojado y solo dan un correo de contacto; la política es del 3 de marzo de 2024."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores frecuentes",
        items: [
          "Usar localhost para Ollama: desde Docker hace falta la IP del host o el nombre del contenedor.",
          "Arrancar Ollama fuera de la red fastgpt_aiproxy (v4.17 o posterior).",
          "Poner OLLAMA_HOST en 0.0.0.0 en una red no fiable: Ollama queda accesible desde otros equipos.",
          "Un nombre de modelo en FastGPT que no coincide exactamente con el de Ollama.",
          "Perder el docker-compose.yml generado, que guarda las contraseñas y claves para actualizar."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "FastGPT frente a alternativas",
        content: [
          "Estas plataformas coinciden en bases de conocimiento y flujos de agentes, pero difieren en licencia y alcance."
        ],
        columns: [
          "Herramienta",
          "Elígela si",
          "Precio"
        ],
        rows: [
          {
            Herramienta: "FastGPT",
            "Elígela si": "Quieres una plataforma RAG y de agentes autoalojada con guía de Ollama",
            Precio: "Community gratuita; ediciones de pago"
          },
          {
            Herramienta: "[MaxKB](/es/power-local-llm/maxkb-review)",
            "Elígela si": "Quieres otra plataforma RAG y de agentes autoalojada",
            Precio: "Community gratuita; Professional de pago"
          },
          {
            Herramienta: "[WeKnora](/es/power-local-llm/weknora-review)",
            "Elígela si": "Quieres una plataforma de conocimiento con licencia MIT y agentes",
            Precio: "Gratis"
          },
          {
            Herramienta: "[Dify](/es/power-local-llm/dify-ai-workflow-builder-review)",
            "Elígela si": "Quieres un creador de apps LLM con lienzo de flujos",
            Precio: "Gratis; planes de pago"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Es FastGPT de código abierto?",
            a: "FastGPT usa Apache 2.0 con condiciones adicionales: no se permite SaaS multiinquilino sin autorización escrita, y no puedes quitar el logotipo ni el copyright de la consola. Es más restrictivo que Apache 2.0 sin más, y algunas funciones son solo de Commercial."
          },
          {
            q: "¿Necesita FastGPT una GPU?",
            a: "No. FastGPT no ejecuta modelos por sí mismo; un modelo local con Ollama necesita su propio hardware."
          },
          {
            q: "¿Qué bases de datos vectoriales admite?",
            a: "La guía de Docker enumera pgvector, Milvus (versión 2.5.16 o posterior), Zilliz Cloud, OceanBase, SeekDB y OpenGauss, con pgvector como opción por defecto para instalaciones pequeñas y medianas."
          },
          {
            q: "¿Puedo usarla sin autoalojarla?",
            a: "Sí. FastGPT Cloud es un servicio alojado, que esta reseña no cubre en detalle."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: [
          "FastGPT encaja con desarrolladores que quieren una plataforma autoalojada de base de conocimiento y flujos de agentes y se sienten cómodos ejecutando varios contenedores y configurando canales de modelos.",
          "Las reservas: la licencia añade condiciones a Apache 2.0, algunas funciones son solo de Commercial y conviene definir una contraseña root fuerte antes de exponer la instancia."
        ]
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[GitHub](https://github.com/labring/FastGPT) — README, archivo de licencia, versiones y la API de GitHub.",
          "[FastGPT Docker guide](https://doc.fastgpt.io/self-host/deploy/docker) — stack, bases de datos vectoriales y dimensionamiento.",
          "[FastGPT model configuration](https://doc.fastgpt.io/self-host/config/model/intro) — canales de AI Proxy y tipos de modelo.",
          "[FastGPT Ollama guide](https://doc.fastgpt.io/self-host/custom-models/ollama) — cómo ejecutar Ollama y conectarlo como canal.",
          "[FastGPT editions](https://doc.fastgpt.io/guide/version/commercial) — comparación entre Community, Commercial y Cloud.",
          "[FastGPT environment variables](https://doc.fastgpt.io/self-host/config/env4180) — ajustes de telemetría y de OpenTelemetry.",
          "[FastGPT open source license](https://doc.fastgpt.io/guide/version/opensource/license) — condiciones de licencia más allá de Apache 2.0.",
          "[FastGPT Cloud privacy policy](https://doc.fastgpt.io/guide/version/cloud/privacy) — política del servicio alojado.",
          "[Release v4.18.4](https://github.com/labring/FastGPT/releases/tag/v4.18.4) — versión."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Reseña de MaxKB](/es/power-local-llm/maxkb-review) — otra plataforma RAG y de agentes autoalojada.",
          "[Reseña de WeKnora](/es/power-local-llm/weknora-review) — una plataforma de conocimiento con licencia MIT y agentes.",
          "[Directorio de apps de IA local](/es/directory) — más herramientas de IA local."
        ]
      }
    },
    originalSource: "https://fastgpt.io"
  },
  fr: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-23",
    dateModified: "2026-12-23",
    next_refresh_due: "2027-06-23",
    theme: "Overview & Reference",
    heroImage: "/images/fastgpt-review-hero-fr.webp",
    title: "Avis FastGPT : base de connaissances avec Ollama",
    seoTitle: "Avis FastGPT : base de connaissances avec Ollama",
    intro: "FastGPT est une plateforme open source pour créer des chatbots à base de connaissances et des workflows d’agents, que vous pouvez exécuter sur votre propre serveur avec Docker. Elle n’embarque aucun modèle : elle route les requêtes vers les modèles que vous configurez, et sa documentation inclut un guide pour les modèles locaux via Ollama. Cet avis couvre cet aspect IA, ce qu’implique l’auto-hébergement et ce qui manque à l’édition gratuite.",
    metaDescription: "FastGPT transforme vos documents en base de questions-réponses auto-hébergée avec agents, reliée à Ollama. Installation Docker, matériel et licence.",
    twitterDescription: "FastGPT transforme vos documents en base de questions-réponses auto-hébergée avec agents, reliée à Ollama. Installation Docker, matériel et licence.",
    audience: "Développeurs qui veulent une plateforme de connaissances et d’agents auto-hébergée et doivent savoir comment elle se connecte aux modèles locaux.",
    readTime: "5 min de lecture",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "fastgpt review",
    targetKeywords: [
      "test fastgpt",
      "fastgpt auto-hébergé",
      "fastgpt ollama",
      "fastgpt docker",
      "plateforme rag auto-hébergée"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**FastGPT transforme vos propres documents en base de questions-réponses auto-hébergée avec des workflows d’agents visuels, et sa documentation montre comment brancher des modèles locaux via Ollama.** Aucun modèle n’est inclus : vous ajoutez les modèles de langage et d’embedding voulus, locaux ou cloud, et AI Proxy leur transmet les requêtes.",
    quickAnswerTop: {
      fr: {
        question: "FastGPT peut-il utiliser un modèle local ?",
        answer: "Oui, d’après la documentation : AI Proxy peut connecter des moteurs d’inférence locaux, et une page détaille Ollama pour des modèles de langage et d’embedding locaux.",
        bullets: [
          "L’auto-hébergement lance plusieurs conteneurs : l’application web, un environnement de plugins, AI Proxy, MongoDB, un stockage d’objets et une base vectorielle.",
          "Après l’installation, connectez-vous en root ; depuis la v4.17.3, le mot de passe initial est 123456 et vous en définissez un nouveau à la première connexion.",
          "La licence est Apache 2.0 avec des conditions supplémentaires, et certaines fonctions n’existent que dans l’édition Commercial payante."
        ],
        updatedDate: "2026-12-23"
      }
    },
    toc: [
      {
        label: "Réponse rapide",
        anchor: "quick-answer"
      },
      {
        label: "Obtenir FastGPT",
        anchor: "get-it"
      },
      {
        label: "Installation pas à pas",
        anchor: "setup-steps"
      },
      {
        label: "Configuration requise",
        anchor: "hardware-requirements"
      },
      {
        label: "En bref",
        anchor: "at-a-glance"
      },
      {
        label: "Fonctions",
        anchor: "what-is-fastgpt"
      },
      {
        label: "Options de modèle et modèles locaux",
        anchor: "local-ai-tools"
      },
      {
        label: "Exemples d’usage",
        anchor: "usage-examples"
      },
      {
        label: "Confidentialité et limites",
        anchor: "privacy"
      },
      {
        label: "Erreurs fréquentes",
        anchor: "common-mistakes"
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
            text: "FastGPT est une plateforme où vous créez des bots de questions-réponses sur vos propres documents et assemblez des workflows d’agents dans un éditeur visuel."
          },
          {
            type: "plain-terms",
            text: "Vous pouvez utiliser le cloud hébergé ou exécuter l’édition Community sur votre propre serveur ; dans les deux cas, vous choisissez quels modèles répondent."
          }
        ],
        items: [
          "Selon son README, FastGPT importe des fichiers txt, md, html, pdf, docx, pptx, csv et xlsx dans des bases de connaissances avec recherche hybride et reclassement.",
          "Les workflows se construisent visuellement ; le README cite aussi un MCP bidirectionnel, un accès OpenAPI et l’intégration par iframe en un clic.",
          "AI Proxy route les requêtes vers les modèles ; selon la doc, il relie des API compatibles OpenAI, des moteurs d’inférence locaux et des fournisseurs cloud, et un modèle de langage ainsi qu’un modèle d’embeddings sont obligatoires.",
          "La licence est Apache 2.0 plus des conditions sur le SaaS multi-locataire et sur la suppression du logo ou du copyright de la console.",
          "L’évaluation d’applications, la publication via des tiers et le SSO figurent pour l’édition Commercial, pas pour la Community."
        ],
        callouts: [
          {
            type: "note",
            text: "D’après le site, la documentation et le dépôt ; PromptQuorum n’a pas essayé FastGPT."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Obtenir FastGPT",
        content: [
          "**Pour auto-héberger FastGPT avec Docker Compose : lancez le script d’installation de la documentation, démarrez la pile avec docker compose up -d, puis ajoutez des modèles comme canaux dans l’espace d’administration.** Il faut un terminal, Docker et un serveur ; le README mentionne aussi un déploiement en un clic sur Sealos Cloud."
        ],
        columns: [
          "Élément",
          "Lien"
        ],
        rows: [
          {
            "Élément": "Site web",
            Lien: "[fastgpt.io](https://fastgpt.io/)"
          },
          {
            "Élément": "Guide d’auto-hébergement",
            Lien: "[Docker](https://doc.fastgpt.io/self-host/deploy/docker)"
          },
          {
            "Élément": "Code source",
            Lien: "[GitHub](https://github.com/labring/FastGPT)"
          },
          {
            "Élément": "Configuration des modèles",
            Lien: "[doc.fastgpt.io](https://doc.fastgpt.io/self-host/config/model/intro)"
          },
          {
            "Élément": "Guide Ollama",
            Lien: "[Ollama](https://doc.fastgpt.io/self-host/custom-models/ollama)"
          },
          {
            "Élément": "Éditions",
            Lien: "[doc.fastgpt.io](https://doc.fastgpt.io/guide/version/commercial)"
          },
          {
            "Élément": "Confidentialité du cloud",
            Lien: "[doc.fastgpt.io](https://doc.fastgpt.io/guide/version/cloud/privacy)"
          },
          {
            "Élément": "Licence",
            Lien: "[doc.fastgpt.io](https://doc.fastgpt.io/guide/version/opensource/license)"
          }
        ],
        note: "FastGPT propose aussi un service cloud hébergé et une édition Commercial payante ; cet avis se concentre sur l’édition Community auto-hébergée."
      },
      setup: {
        id: "setup-steps",
        title: "Installation pas à pas",
        numberedItems: [
          {
            title: "Installer Docker",
            whyItMatters: "Docker avec Compose V2 sous Linux, macOS ou Windows avec WSL 2."
          },
          {
            title: "Lancer le script d’installation",
            whyItMatters: "`FASTGPT_DEPLOY_BASE_URL=https://doc.fastgpt.io bash <(curl -fsSL https://doc.fastgpt.io/deploy/install.sh)` demande la version, la base vectorielle et l’URL d’accès et peut générer les identifiants."
          },
          {
            title: "Démarrer la pile",
            whyItMatters: "Exécutez `docker compose up -d` et ouvrez http://localhost:3000."
          },
          {
            title: "Se connecter et ajouter des modèles",
            whyItMatters: "Connectez-vous en root, définissez un nouveau mot de passe, puis ajoutez un modèle de langage et un modèle d’embedding."
          }
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Configuration requise",
        items: [
          "Pour tester avec pgvector : 2 cœurs et 4 Go de RAM au minimum, 8 Go recommandés.",
          "Environ 1 million de groupes de vecteurs : 4 cœurs, 8 Go et 50 Go de disque au minimum ; 16 Go recommandés.",
          "La documentation présente ces valeurs comme des estimations anciennes : mesurez avec vos données.",
          "Un modèle local demande sa propre mémoire ou un GPU en plus."
        ]
      },
      atAGlance: {
        id: "at-a-glance",
        title: "En bref",
        columns: [
          "Critère",
          "FastGPT"
        ],
        rows: [
          {
            "Critère": "Version",
            FastGPT: "4.18.4"
          },
          {
            "Critère": "Dernière mise à jour",
            FastGPT: "31 décembre 2026"
          },
          {
            "Critère": "Licence",
            FastGPT: "Apache-2.0 avec conditions supplémentaires"
          },
          {
            "Critère": "Plateforme",
            FastGPT: "Docker Compose sur Linux, macOS, Windows ; console web"
          },
          {
            "Critère": "Matériel",
            FastGPT: "Doc : au minimum 2 cœurs et 4 Go de RAM pour des tests"
          },
          {
            "Critère": "GPU",
            FastGPT: "Non utilisé par FastGPT ; un modèle local a besoin du sien"
          },
          {
            "Critère": "Prix",
            FastGPT: "Community gratuite ; Commercial et Cloud payantes"
          },
          {
            "Critère": "Société",
            FastGPT: "Sealos (titulaire des droits cité dans la licence)"
          }
        ]
      },
      whatIs: {
        id: "what-is-fastgpt",
        title: "Ce que fait FastGPT",
        content: [
          "**FastGPT transforme vos documents en base de connaissances interrogeable et permet de bâtir dessus des agents de chat et des workflows.** Son README cite un éditeur de workflows visuel, des tests de recherche dans la base, des journaux de chaîne d’appels et des fenêtres de partage sans connexion ou l’intégration par iframe.",
          "Son guide Docker décrit une pile composée de l’application web principale, d’un environnement de plugins, de la passerelle de modèles AI Proxy, de MongoDB, du stockage d’objets RustFS et d’une base vectorielle au choix : pgvector, Milvus, Zilliz, OceanBase, SeekDB ou OpenGauss.",
          "La documentation distingue une édition Community gratuite, une édition Commercial payante et un service Cloud hébergé ; la Commercial ajoute multi-locataire, SSO, journaux d’audit et publication vers Lark, WeCom et DingTalk."
        ]
      },
      details: {
        id: "local-ai-tools",
        title: "Connexions de modèles et modèles locaux",
        content: [
          "**FastGPT fait passer chaque requête de modèle par AI Proxy, qui, selon la doc, relie des API compatibles OpenAI, des moteurs d’inférence locaux et des fournisseurs cloud.** Dans l’espace d’administration, vous créez un canal avec un type de protocole, une URL de base et une clé d’API, associez des noms de modèles et activez les modèles ; il faut au moins un modèle de langage et un modèle d’embeddings.",
          "Une page de la documentation, Integrating Local Models with Ollama, montre comment lancer Ollama dans Docker, le placer sur le réseau d’AI Proxy, télécharger des modèles et les ajouter comme canaux. Elle précise aussi que, si Ollama tourne sur l’hôte, le conteneur FastGPT a besoin de l’IP de l’hôte, pas de localhost."
        ],
        columns: [
          "Type de modèle",
          "Ce que dit la documentation"
        ],
        rows: [
          {
            "Type de modèle": "Modèles de langage",
            "Ce que dit la documentation": "Chat texte ; les modèles multimodaux lisent les images"
          },
          {
            "Type de modèle": "Modèles d’embeddings",
            "Ce que dit la documentation": "Indexent les fragments de texte pour la recherche ; requis"
          },
          {
            "Type de modèle": "Modèles de reclassement",
            "Ce que dit la documentation": "Réordonnent les résultats de recherche"
          },
          {
            "Type de modèle": "Modèles vocaux",
            "Ce que dit la documentation": "Voix vers texte et texte vers voix ; un modèle STT actif"
          }
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemples d’usage",
        items: [
          "Un assistant de support ou interne sur des fichiers PDF, Word, Markdown ou tableurs.",
          "Un workflow d’agent visuel qui appelle des outils via MCP ou vos services OpenAPI.",
          "Une fenêtre partagée ou une iframe pour intégrer l’assistant à un site."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Confidentialité et limites",
        content: [
          "**Selon le guide Docker, une installation auto-hébergée stocke métadonnées et fragments dans MongoDB, fichiers dans le stockage d’objets et vecteurs dans la base vectorielle choisie, le tout sur vos propres hôtes.**"
        ],
        items: [
          "La référence des variables d’environnement pour l’auto-hébergement liste des réglages d’export OpenTelemetry désactivés ou vides par défaut et fixe NEXT_TELEMETRY_DISABLED=1 dans les images de production.",
          "Ce qu’envoie un appel de modèle dépend du canal configuré ; vérifiez donc les conditions du fournisseur.",
          "Selon le guide Docker, la v4.17.3 et les suivantes démarrent avec le compte root et le mot de passe 123456 et exigent un nouveau mot de passe à la première connexion ; choisissez-en un fort avant d’exposer l’instance. Le README indique encore 1234.",
          "La politique de confidentialité et les conditions du cloud concernent le service hébergé et ne donnent qu’une adresse e-mail comme contact ; la politique date du 3 mars 2024."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs fréquentes",
        items: [
          "Utiliser localhost pour Ollama : depuis Docker, il faut l’IP de l’hôte ou le nom du conteneur.",
          "Lancer Ollama hors du réseau fastgpt_aiproxy (v4.17 et suivantes).",
          "Régler OLLAMA_HOST sur 0.0.0.0 sur un réseau non fiable : Ollama devient accessible aux autres machines.",
          "Un nom de modèle dans FastGPT qui ne correspond pas exactement au modèle Ollama.",
          "Perdre le docker-compose.yml généré, qui contient les mots de passe et clés nécessaires aux mises à jour."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "FastGPT face aux alternatives",
        content: [
          "Ces plateformes se recoupent sur les bases de connaissances et les workflows d’agents, mais diffèrent par la licence et le périmètre."
        ],
        columns: [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        rows: [
          {
            Outil: "FastGPT",
            "À choisir si": "Vous voulez une plateforme RAG et d’agents auto-hébergée avec une configuration Ollama documentée",
            Prix: "Community gratuite ; éditions payantes"
          },
          {
            Outil: "[MaxKB](/fr/power-local-llm/maxkb-review)",
            "À choisir si": "Vous voulez une autre plateforme RAG et d’agents auto-hébergée",
            Prix: "Community gratuite ; Professional payante"
          },
          {
            Outil: "[WeKnora](/fr/power-local-llm/weknora-review)",
            "À choisir si": "Vous voulez une plateforme de connaissances sous licence MIT avec agents",
            Prix: "Gratuit"
          },
          {
            Outil: "[Dify](/fr/power-local-llm/dify-ai-workflow-builder-review)",
            "À choisir si": "Vous voulez un créateur d’apps LLM avec canevas de workflow",
            Prix: "Gratuit ; offres payantes"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "FastGPT est-il open source ?",
            a: "FastGPT utilise Apache 2.0 avec des conditions supplémentaires : pas de SaaS multi-locataire sans autorisation écrite, et il est interdit de retirer le logo ou le copyright de la console. C’est plus restrictif qu’Apache 2.0 seul, et certaines fonctions sont réservées à Commercial."
          },
          {
            q: "FastGPT a-t-il besoin d’un GPU ?",
            a: "Non. FastGPT n’exécute pas de modèles lui-même ; un modèle local via Ollama a besoin de son propre matériel."
          },
          {
            q: "Quelles bases vectorielles prend-il en charge ?",
            a: "Le guide Docker cite pgvector, Milvus (version 2.5.16 ou ultérieure), Zilliz Cloud, OceanBase, SeekDB et OpenGauss, avec pgvector comme choix par défaut pour les installations petites à moyennes."
          },
          {
            q: "Puis-je l’utiliser sans auto-héberger ?",
            a: "Oui. FastGPT Cloud est un service hébergé, que cet avis ne détaille pas."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: [
          "FastGPT convient aux développeurs qui veulent une plateforme auto-hébergée de bases de connaissances et de workflows d’agents et qui savent exécuter plusieurs conteneurs et configurer des canaux de modèles.",
          "Les réserves : la licence ajoute des conditions à Apache 2.0, certaines fonctions sont réservées à Commercial, et il faut définir un mot de passe root fort avant d’exposer l’instance."
        ]
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[GitHub](https://github.com/labring/FastGPT) — README, fichier de licence, versions et API GitHub.",
          "[FastGPT Docker guide](https://doc.fastgpt.io/self-host/deploy/docker) — pile, bases vectorielles et dimensionnement.",
          "[FastGPT model configuration](https://doc.fastgpt.io/self-host/config/model/intro) — canaux AI Proxy et types de modèles.",
          "[FastGPT Ollama guide](https://doc.fastgpt.io/self-host/custom-models/ollama) — lancer Ollama et le connecter comme canal.",
          "[FastGPT editions](https://doc.fastgpt.io/guide/version/commercial) — comparaison Community, Commercial et Cloud.",
          "[FastGPT environment variables](https://doc.fastgpt.io/self-host/config/env4180) — réglages de télémétrie et d’OpenTelemetry.",
          "[FastGPT open source license](https://doc.fastgpt.io/guide/version/opensource/license) — conditions de licence au-delà d’Apache 2.0.",
          "[FastGPT Cloud privacy policy](https://doc.fastgpt.io/guide/version/cloud/privacy) — politique du service hébergé.",
          "[Release v4.18.4](https://github.com/labring/FastGPT/releases/tag/v4.18.4) — version."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lectures associées",
        items: [
          "[Avis MaxKB](/fr/power-local-llm/maxkb-review) — une autre plateforme RAG et d’agents auto-hébergée.",
          "[Avis WeKnora](/fr/power-local-llm/weknora-review) — une plateforme de connaissances sous licence MIT avec agents.",
          "[Annuaire des applications d’IA locale](/fr/directory) — d’autres outils d’IA locale."
        ]
      }
    },
    originalSource: "https://fastgpt.io"
  },
  ja: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-23",
    dateModified: "2026-12-23",
    next_refresh_due: "2027-06-23",
    theme: "Overview & Reference",
    heroImage: "/images/fastgpt-review-hero-ja.webp",
    title: "FastGPTレビュー：Ollamaで使える社内ナレッジ基盤",
    seoTitle: "FastGPTレビュー：Ollamaで使える社内ナレッジ基盤",
    intro: "FastGPTは、ナレッジベース型チャットボットとエージェントのワークフローを作るオープンソース基盤で、Dockerで自分のサーバーに構築できます。モデルは同梱せず、設定したモデルへリクエストを振り分けます。ドキュメントにはOllamaでローカルモデルを使う手順もあります。このレビューでは、そのAIの面、セルフホストの内容、無料版にないものを整理します。",
    metaDescription: "FastGPTは手元の文書をセルフホストのQ&A基盤とエージェントワークフローに変え、Ollamaにも接続できます。Dockerでの導入、必要な構成、ライセンス、代替を解説します。",
    twitterDescription: "FastGPTは手元の文書をセルフホストのQ&A基盤とエージェントワークフローに変え、Ollamaにも接続できます。Dockerでの導入、必要な構成、ライセンス、代替を解説します。",
    audience: "セルフホストのナレッジベース・エージェント基盤を求め、ローカルモデルとの接続方法を知りたい開発者。",
    readTime: "読了5分",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "fastgpt review",
    targetKeywords: [
      "fastgpt レビュー",
      "fastgpt セルフホスト",
      "fastgpt ollama",
      "fastgpt docker",
      "セルフホスト rag 基盤"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**FastGPTは自分の文書をセルフホストのQ&A基盤と画面で組むエージェントワークフローに変えるツールで、Ollamaでローカルモデルをつなぐ手順がドキュメントにあります。** モデルは同梱されません。ローカルかクラウドの言語モデルと埋め込みモデルを登録すると、AI Proxyがリクエストを振り分けます。",
    quickAnswerTop: {
      ja: {
        question: "FastGPTはローカルモデルを使えますか？",
        answer: "はい、ドキュメントによれば可能です。AI Proxyはローカル推論エンジンに接続でき、Ollamaでローカルの言語モデルと埋め込みモデルを使う手順のページがあります。",
        bullets: [
          "セルフホストでは、Webアプリ、プラグインのランタイム、AI Proxy、MongoDB、オブジェクトストレージ、ベクトルDBの複数のコンテナが動きます。",
          "インストール後はrootでログインします。v4.17.3以降の初期パスワードは123456で、初回ログイン時に新しいパスワードを設定します。",
          "ライセンスは追加条件付きのApache 2.0で、一部の機能は有料のCommercial版にしかありません。"
        ],
        updatedDate: "2026-12-23"
      }
    },
    toc: [
      {
        label: "すぐ分かる答え",
        anchor: "quick-answer"
      },
      {
        label: "FastGPTの入手方法",
        anchor: "get-it"
      },
      {
        label: "導入手順",
        anchor: "setup-steps"
      },
      {
        label: "必要なハードウェア",
        anchor: "hardware-requirements"
      },
      {
        label: "概要表",
        anchor: "at-a-glance"
      },
      {
        label: "できること",
        anchor: "what-is-fastgpt"
      },
      {
        label: "モデルの選択肢とローカルモデル",
        anchor: "local-ai-tools"
      },
      {
        label: "使い方の例",
        anchor: "usage-examples"
      },
      {
        label: "プライバシーと制限",
        anchor: "privacy"
      },
      {
        label: "よくあるつまずき",
        anchor: "common-mistakes"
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
            text: "FastGPTは、自分の文書をもとにした質問応答ボットを作り、ビジュアルなエディタでエージェントのワークフローをつなぐ基盤です。"
          },
          {
            type: "plain-terms",
            text: "ホスト型のクラウドを使うことも、Community版を自分のサーバーで動かすこともでき、どちらでも回答するモデルは自分で設定します。"
          }
        ],
        items: [
          "READMEによると、FastGPTはtxt、md、html、pdf、docx、pptx、csv、xlsxをナレッジベースに取り込み、ハイブリッド検索と再ランキングを使います。",
          "ワークフローはビジュアルに作成します。READMEは双方向のMCP、OpenAPIでのアクセス、ワンクリックのiframe埋め込みも挙げています。",
          "AI Proxyがモデルへのリクエストを振り分けます。ドキュメントによると、OpenAI互換API、ローカルの推論エンジン、クラウドの提供元に接続でき、言語モデルと埋め込みモデルが各1つ必要です。",
          "ライセンスはApache 2.0に、マルチテナントSaaSの禁止とコンソールのロゴ・著作権表示の削除禁止という条件が加わったものです。",
          "アプリ評価、外部への公開、SSOは、Community版ではなくCommercial版の機能として挙げられています。"
        ],
        callouts: [
          {
            type: "note",
            text: "本記事はウェブサイト、ドキュメント、リポジトリに基づいています。PromptQuorumはFastGPTを実機で試していません。"
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "FastGPTの入手方法",
        content: [
          "**DockerコンポーズでFastGPTをセルフホストするには、ドキュメントのインストールスクリプトを実行し、docker compose up -dでスタックを起動して、管理画面でモデルをチャネルとして追加します。** ターミナル、Docker、サーバーが必要です。READMEにはSealos Cloudでのワンクリック展開も載っています。"
        ],
        columns: [
          "項目",
          "リンク"
        ],
        rows: [
          {
            "項目": "公式サイト",
            "リンク": "[fastgpt.io](https://fastgpt.io/ja/)"
          },
          {
            "項目": "セルフホストの手順",
            "リンク": "[Docker](https://doc.fastgpt.io/self-host/deploy/docker)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[GitHub](https://github.com/labring/FastGPT)"
          },
          {
            "項目": "モデルの設定",
            "リンク": "[doc.fastgpt.io](https://doc.fastgpt.io/self-host/config/model/intro)"
          },
          {
            "項目": "Ollamaの手順",
            "リンク": "[Ollama](https://doc.fastgpt.io/self-host/custom-models/ollama)"
          },
          {
            "項目": "エディション",
            "リンク": "[doc.fastgpt.io](https://doc.fastgpt.io/guide/version/commercial)"
          },
          {
            "項目": "クラウドのプライバシーポリシー",
            "リンク": "[doc.fastgpt.io](https://doc.fastgpt.io/guide/version/cloud/privacy)"
          },
          {
            "項目": "ライセンス",
            "リンク": "[doc.fastgpt.io](https://doc.fastgpt.io/guide/version/opensource/license)"
          }
        ],
        note: "FastGPTにはホスト型のクラウドサービスと有料のCommercial版もあります。このレビューはセルフホストのCommunity版を中心に扱います。"
      },
      setup: {
        id: "setup-steps",
        title: "導入手順",
        numberedItems: [
          {
            title: "Dockerを入れる",
            whyItMatters: "Linux、macOS、またはWSL 2を使うWindowsに、Compose V2付きのDockerを用意します。"
          },
          {
            title: "インストールスクリプトを実行する",
            whyItMatters: "`FASTGPT_DEPLOY_BASE_URL=https://doc.fastgpt.io bash <(curl -fsSL https://doc.fastgpt.io/deploy/install.sh)` がバージョン、ベクトルDB、アクセスURLを尋ね、認証情報も生成できます。"
          },
          {
            title: "スタックを起動する",
            whyItMatters: "`docker compose up -d` を実行し、http://localhost:3000 を開きます。"
          },
          {
            title: "ログインしてモデルを登録する",
            whyItMatters: "rootでログインして新しいパスワードを設定し、言語モデルと埋め込みモデルを追加します。"
          }
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "必要なハードウェア",
        items: [
          "pgvectorで試す場合：最低2コア・RAM 4 GB、推奨8 GB。",
          "ベクトルグループ約100万件：最低4コア・8 GB・ディスク50 GB、推奨16 GB。",
          "ドキュメントはこれらを過去の目安としています。自分のデータで計測してください。",
          "ローカルモデルには別途メモリかGPUが必要です。"
        ]
      },
      atAGlance: {
        id: "at-a-glance",
        title: "概要表",
        columns: [
          "項目",
          "FastGPT"
        ],
        rows: [
          {
            "項目": "バージョン",
            FastGPT: "4.18.4"
          },
          {
            "項目": "最終更新",
            FastGPT: "2026年12月31日"
          },
          {
            "項目": "ライセンス",
            FastGPT: "追加条件付きのApache-2.0"
          },
          {
            "項目": "対応環境",
            FastGPT: "Linux・macOS・WindowsのDocker Compose、Webコンソール"
          },
          {
            "項目": "必要環境",
            FastGPT: "ドキュメント上、テストには2コア・4 GB RAM以上"
          },
          {
            "項目": "GPU",
            FastGPT: "FastGPTは使用せず、ローカルモデルには別途必要"
          },
          {
            "項目": "料金",
            FastGPT: "Community版は無料、CommercialとCloudは有料"
          },
          {
            "項目": "運営会社",
            FastGPT: "Sealos（ライセンスに著作権者として記載）"
          }
        ]
      },
      whatIs: {
        id: "what-is-fastgpt",
        title: "FastGPTでできること",
        content: [
          "**FastGPTは、文書を検索できるナレッジベースにし、その上でチャットエージェントやワークフローを作れます。** READMEには、ビジュアルなワークフローエディタ、ナレッジベースの検索テスト、呼び出しチェーンのログ、ログイン不要の共有ウィンドウやiframe埋め込みが挙がっています。",
          "Dockerのガイドでは、中核のWebアプリ、プラグインのランタイム、モデルゲートウェイのAI Proxy、MongoDB、RustFSのオブジェクトストレージ、そして好みのベクトルDB（pgvector、Milvus、Zilliz、OceanBase、SeekDB、OpenGaussのいずれか）で構成されるスタックを説明しています。",
          "ドキュメントでは、無料のCommunity版、有料のCommercial版、ホスト型のCloudサービスを分けています。Commercial版にはマルチテナント、SSO、監査ログ、Lark・WeCom・DingTalkへの公開が加わります。"
        ]
      },
      details: {
        id: "local-ai-tools",
        title: "モデル接続とローカルモデル",
        content: [
          "**FastGPTはすべてのモデルリクエストをAI Proxy経由で送り、ドキュメントによればAI ProxyはOpenAI互換API、ローカルの推論エンジン、クラウドの提供元に接続できます。** 管理画面でプロトコルの種類、ベースURL、APIキーを指定してチャネルを作り、モデル名を対応付けて有効にします。言語モデルと埋め込みモデルが少なくとも1つずつ必要です。",
          "ドキュメントの「Integrating Local Models with Ollama」は、DockerでOllamaを動かし、AI Proxyのネットワークに置き、モデルを取得してチャネルとして追加する手順を示しています。Ollamaをホスト上で動かす場合、FastGPTのコンテナにはlocalhostではなくホストのIPが必要だとも書かれています。"
        ],
        columns: [
          "モデルの種類",
          "ドキュメントの記載"
        ],
        rows: [
          {
            "モデルの種類": "言語モデル",
            "ドキュメントの記載": "テキストチャット、マルチモーダルは画像も読める"
          },
          {
            "モデルの種類": "埋め込みモデル",
            "ドキュメントの記載": "検索用にテキストを索引化、必須"
          },
          {
            "モデルの種類": "リランクモデル",
            "ドキュメントの記載": "検索結果を並べ替える"
          },
          {
            "モデルの種類": "音声モデル",
            "ドキュメントの記載": "音声認識と音声合成、STTは1つだけ有効"
          }
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使い方の例",
        items: [
          "PDF、Word、Markdown、表計算ファイルを対象にしたサポート用や社内向けのQ&A。",
          "MCPやOpenAPIサービスを呼び出す、画面で組むエージェントワークフロー。",
          "共有ウィンドウやiframeでアシスタントをサイトに組み込む。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "プライバシーと制限",
        content: [
          "**Dockerのガイドによると、セルフホスト環境ではメタデータとチャンクがMongoDBに、ファイルがオブジェクトストレージに、ベクトルが選んだベクトルDBに保存され、すべて自分のホスト上に置かれます。**"
        ],
        items: [
          "セルフホスト用の環境変数リファレンスには、既定で無効または空のOpenTelemetryエクスポート設定があり、本番イメージではNEXT_TELEMETRY_DISABLED=1が設定されています。",
          "モデル呼び出しで何が送られるかは設定するチャネルによります。その提供元の規約を確認してください。",
          "Dockerガイドによると、v4.17.3以降はアカウントroot、パスワード123456で始まり、初回ログインで新しいパスワードの設定を求められます。公開する前に強いパスワードにしてください。READMEには今も1234とあります。",
          "クラウドのプライバシーポリシーと利用規約はホスト型サービス向けで、連絡先はメールアドレスのみです。ポリシーの日付は2024年3月3日です。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくあるつまずき",
        items: [
          "Ollamaにlocalhostを指定する：Docker内からはホストのIPかコンテナ名が必要です。",
          "Ollamaをfastgpt_aiproxyネットワーク外で起動する（v4.17以降）。",
          "信頼できないネットワークでOLLAMA_HOSTを0.0.0.0にする：他の端末からOllamaに接続できてしまいます。",
          "FastGPTのモデル名がOllamaのモデル名と完全に一致していない。",
          "生成されたdocker-compose.ymlをなくす：更新に必要なパスワードやキーが入っています。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "FastGPTと代替候補",
        content: [
          "いずれもナレッジベースとエージェントのワークフローで重なりますが、ライセンスと範囲が異なります。"
        ],
        columns: [
          "ツール",
          "向いている場合",
          "料金"
        ],
        rows: [
          {
            "ツール": "FastGPT",
            "向いている場合": "Ollamaの手順が文書化されたセルフホストのRAG・エージェント基盤がほしい場合",
            "料金": "Community版は無料、有料版あり"
          },
          {
            "ツール": "[MaxKB](/ja/power-local-llm/maxkb-review)",
            "向いている場合": "別のセルフホストのRAG・エージェント基盤がほしい場合",
            "料金": "Community版は無料、Professionalは有料"
          },
          {
            "ツール": "[WeKnora](/ja/power-local-llm/weknora-review)",
            "向いている場合": "MITライセンスでエージェント付きのナレッジ基盤がほしい場合",
            "料金": "無料"
          },
          {
            "ツール": "[Dify](/ja/power-local-llm/dify-ai-workflow-builder-review)",
            "向いている場合": "ワークフローキャンバス付きのLLMアプリビルダーがほしい場合",
            "料金": "無料、有料プランあり"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "FastGPTはオープンソースですか？",
            a: "FastGPTは追加条件付きのApache 2.0です。書面による許可なくマルチテナントSaaSを運営することはできず、コンソールのロゴや著作権表示も削除できません。通常のApache 2.0より制約が多く、一部の機能はCommercial版限定です。"
          },
          {
            q: "FastGPTにGPUは必要ですか？",
            a: "いいえ。FastGPT自体はモデルを実行しません。Ollamaで動かすローカルモデルには専用のハードウェアが必要です。"
          },
          {
            q: "どのベクトルDBに対応していますか？",
            a: "Dockerのガイドには、pgvector、Milvus（バージョン2.5.16以上）、Zilliz Cloud、OceanBase、SeekDB、OpenGaussが挙がり、小〜中規模ではpgvectorが既定の選択とされています。"
          },
          {
            q: "セルフホストせずに使えますか？",
            a: "はい。FastGPT Cloudはホスト型サービスですが、このレビューでは詳しく扱いません。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "結論",
        content: [
          "FastGPTは、セルフホストのナレッジベース・エージェントワークフロー基盤がほしく、複数のコンテナの運用とモデルチャネルの設定に抵抗がない開発者に向いています。",
          "留意点は、ライセンスにApache 2.0への追加条件があること、一部の機能がCommercial版限定であること、公開前に強いrootパスワードを設定すべきことです。"
        ]
      },
      sources: {
        id: "sources",
        title: "出典",
        items: [
          "[GitHub](https://github.com/labring/FastGPT) — README、ライセンスファイル、リリース、GitHub API。",
          "[FastGPT Docker guide](https://doc.fastgpt.io/self-host/deploy/docker) — スタック、ベクトルDB、サイズの目安。",
          "[FastGPT model configuration](https://doc.fastgpt.io/self-host/config/model/intro) — AI Proxyのチャネルとモデルの種類。",
          "[FastGPT Ollama guide](https://doc.fastgpt.io/self-host/custom-models/ollama) — Ollamaの起動とチャネルとしての接続。",
          "[FastGPT editions](https://doc.fastgpt.io/guide/version/commercial) — Community・Commercial・Cloudの比較。",
          "[FastGPT environment variables](https://doc.fastgpt.io/self-host/config/env4180) — テレメトリとOpenTelemetryの設定。",
          "[FastGPT open source license](https://doc.fastgpt.io/guide/version/opensource/license) — Apache 2.0への追加条件。",
          "[FastGPT Cloud privacy policy](https://doc.fastgpt.io/guide/version/cloud/privacy) — ホスト型サービスのポリシー。",
          "[Release v4.18.4](https://github.com/labring/FastGPT/releases/tag/v4.18.4) — バージョン。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[MaxKBレビュー](/ja/power-local-llm/maxkb-review) — 別のセルフホストのRAG・エージェント基盤。",
          "[WeKnoraレビュー](/ja/power-local-llm/weknora-review) — MITライセンスでエージェント付きのナレッジ基盤。",
          "[ローカルAIアプリ一覧](/ja/directory) — ほかのローカルAIツール。"
        ]
      }
    },
    originalSource: "https://fastgpt.io"
  },
  zh: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-23",
    dateModified: "2026-12-23",
    next_refresh_due: "2027-06-23",
    theme: "Overview & Reference",
    heroImage: "/images/fastgpt-review-hero-zh.webp",
    title: "FastGPT 评测：可接 Ollama 的自托管知识库",
    seoTitle: "FastGPT 评测：可接 Ollama 的自托管知识库",
    intro: "FastGPT 是开源平台，用来构建知识库聊天机器人和智能体工作流，可以用 Docker 在自己的服务器上运行。它不自带模型：请求会转发到你配置的模型，文档里还有通过 Ollama 接入本地模型的指南。本评测说明这一 AI 方面的情况、自托管需要做什么，以及免费版缺少什么。",
    metaDescription: "FastGPT 把你的文档变成可自托管的问答知识库和智能体工作流，并可接入 Ollama。本文介绍 Docker 部署、硬件要求、许可证条件、默认账号的注意事项和同类替代工具。",
    twitterDescription: "FastGPT 把你的文档变成可自托管的问答知识库和智能体工作流，并可接入 Ollama。本文介绍 Docker 部署、硬件要求、许可证条件、默认账号的注意事项和同类替代工具。",
    audience: "想要自托管知识库和智能体平台，并想了解它如何接入本地模型的开发者。",
    readTime: "阅读约5分钟",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "fastgpt review",
    targetKeywords: [
      "fastgpt 评测",
      "fastgpt 自托管",
      "fastgpt ollama",
      "fastgpt docker",
      "自托管 rag 平台"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**FastGPT 能把你自己的文档变成可自托管的问答知识库和可视化智能体工作流，文档还说明了如何通过 Ollama 接入本地模型。** 它不自带模型：你添加想用的语言模型和向量模型（本地或云端），由 AI Proxy 转发请求。",
    quickAnswerTop: {
      zh: {
        question: "FastGPT 能用本地模型吗？",
        answer: "可以。据其文档，AI Proxy 能连接本地推理引擎，另有页面说明如何用 Ollama 运行本地语言模型和向量模型。",
        bullets: [
          "自托管会运行多个容器：Web 应用、插件运行时、AI Proxy、MongoDB、对象存储和向量数据库。",
          "安装后用 root 登录；v4.17.3 起初始密码为 123456，首次登录时需设置新密码。",
          "许可证是附加条件的 Apache 2.0，部分功能只在付费的 Commercial 版中提供。"
        ],
        updatedDate: "2026-12-23"
      }
    },
    toc: [
      {
        label: "快速回答",
        anchor: "quick-answer"
      },
      {
        label: "获取 FastGPT",
        anchor: "get-it"
      },
      {
        label: "部署步骤",
        anchor: "setup-steps"
      },
      {
        label: "硬件要求",
        anchor: "hardware-requirements"
      },
      {
        label: "概览",
        anchor: "at-a-glance"
      },
      {
        label: "功能",
        anchor: "what-is-fastgpt"
      },
      {
        label: "模型选项与本地模型",
        anchor: "local-ai-tools"
      },
      {
        label: "使用示例",
        anchor: "usage-examples"
      },
      {
        label: "隐私与限制",
        anchor: "privacy"
      },
      {
        label: "常见误区",
        anchor: "common-mistakes"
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
            text: "FastGPT 是一个平台，可基于你自己的文档构建问答机器人，并在可视化编辑器中编排智能体工作流。"
          },
          {
            type: "plain-terms",
            text: "你可以使用托管云服务，也可以在自己的服务器上运行 Community 版；两种方式都由你配置由哪些模型来回答。"
          }
        ],
        items: [
          "据 README，FastGPT 可把 txt、md、html、pdf、docx、pptx、csv 和 xlsx 文件导入知识库，并使用混合检索和重排序。",
          "工作流通过可视化方式搭建；README 还列出双向 MCP、OpenAPI 访问和一键 iframe 嵌入。",
          "AI Proxy 负责转发模型请求；据文档，它可接入兼容 OpenAI 的 API、本地推理引擎和云端提供商，并且必须配置一个语言模型和一个嵌入模型。",
          "许可证是 Apache 2.0 加上若干条件：限制多租户 SaaS，且不得移除控制台的标志或版权信息。",
          "应用评测、第三方发布和 SSO 列在 Commercial 版中，不在 Community 版中。"
        ],
        callouts: [
          {
            type: "note",
            text: "本文依据官网、文档和代码仓库撰写；PromptQuorum 未实际试用 FastGPT。"
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "获取 FastGPT",
        content: [
          "**用 Docker Compose 自托管 FastGPT：运行文档中的安装脚本，用 docker compose up -d 启动整套服务，然后在管理后台把模型添加为渠道。** 需要终端、Docker 和服务器；README 还提到可在 Sealos Cloud 上一键部署。"
        ],
        columns: [
          "项目",
          "链接"
        ],
        rows: [
          {
            "项目": "官网",
            "链接": "[fastgpt.io](https://fastgpt.io/zh/)"
          },
          {
            "项目": "自托管指南",
            "链接": "[Docker](https://doc.fastgpt.io/zh/self-host/deploy/docker)"
          },
          {
            "项目": "源代码",
            "链接": "[GitHub](https://github.com/labring/FastGPT)"
          },
          {
            "项目": "模型配置",
            "链接": "[doc.fastgpt.io](https://doc.fastgpt.io/zh/self-host/config/model/intro)"
          },
          {
            "项目": "Ollama 指南",
            "链接": "[Ollama](https://doc.fastgpt.io/zh/self-host/custom-models/ollama)"
          },
          {
            "项目": "版本对比",
            "链接": "[doc.fastgpt.io](https://doc.fastgpt.io/zh/guide/version/commercial)"
          },
          {
            "项目": "云服务隐私政策",
            "链接": "[doc.fastgpt.io](https://doc.fastgpt.io/zh/guide/version/cloud/privacy)"
          },
          {
            "项目": "许可证",
            "链接": "[doc.fastgpt.io](https://doc.fastgpt.io/zh/guide/version/opensource/license)"
          }
        ],
        note: "FastGPT 也提供托管云服务和付费的 Commercial 版；本评测侧重自托管的 Community 版。"
      },
      setup: {
        id: "setup-steps",
        title: "部署步骤",
        numberedItems: [
          {
            title: "安装 Docker",
            whyItMatters: "在 Linux、macOS 或装有 WSL 2 的 Windows 上安装带 Compose V2 的 Docker。"
          },
          {
            title: "运行安装脚本",
            whyItMatters: "`FASTGPT_DEPLOY_BASE_URL=https://doc.fastgpt.io bash <(curl -fsSL https://doc.fastgpt.io/deploy/install.sh)` 会询问版本、向量数据库和访问地址，并可生成凭据。"
          },
          {
            title: "启动服务",
            whyItMatters: "执行 `docker compose up -d`，打开 http://localhost:3000。"
          },
          {
            title: "登录并添加模型",
            whyItMatters: "用 root 登录并设置新密码，然后添加一个语言模型和一个向量模型。"
          }
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "硬件要求",
        items: [
          "用 pgvector 测试：最低 2 核 4 GB 内存，推荐 8 GB。",
          "约 100 万组向量：最低 4 核、8 GB、50 GB 磁盘，推荐 16 GB。",
          "文档称这些是历史估算值，请用自己的数据实测。",
          "本地模型还需要额外的内存或 GPU。"
        ]
      },
      atAGlance: {
        id: "at-a-glance",
        title: "概览",
        columns: [
          "项目",
          "FastGPT"
        ],
        rows: [
          {
            "项目": "版本",
            FastGPT: "4.18.4"
          },
          {
            "项目": "最后更新",
            FastGPT: "2026年12月31日"
          },
          {
            "项目": "许可证",
            FastGPT: "附加条件的 Apache-2.0"
          },
          {
            "项目": "平台",
            FastGPT: "Linux、macOS、Windows 上的 Docker Compose；网页控制台"
          },
          {
            "项目": "硬件",
            FastGPT: "文档：测试环境至少 2 核、4 GB 内存"
          },
          {
            "项目": "GPU",
            FastGPT: "FastGPT 不使用；本地模型需自备"
          },
          {
            "项目": "价格",
            FastGPT: "Community 版免费；Commercial 和 Cloud 付费"
          },
          {
            "项目": "公司",
            FastGPT: "Sealos（许可证中列出的版权方）"
          }
        ]
      },
      whatIs: {
        id: "what-is-fastgpt",
        title: "FastGPT 能做什么",
        content: [
          "**FastGPT 把你的文档变成可检索的知识库，并让你在其上构建聊天智能体和工作流。** README 列出可视化工作流编辑器、知识库检索测试、调用链日志，以及免登录的分享窗口和 iframe 嵌入。",
          "Docker 指南介绍的服务栈包括核心 Web 应用、插件运行时、模型网关 AI Proxy、MongoDB、RustFS 对象存储，以及你选择的一种向量数据库：pgvector、Milvus、Zilliz、OceanBase、SeekDB 或 OpenGauss。",
          "文档区分免费的 Community 版、付费的 Commercial 版和托管的 Cloud 服务；Commercial 版增加多租户、SSO、审计日志，以及发布到 Lark、WeCom 和 DingTalk。"
        ]
      },
      details: {
        id: "local-ai-tools",
        title: "模型连接与本地模型",
        content: [
          "**FastGPT 把所有模型请求都交给 AI Proxy，据文档，它可接入兼容 OpenAI 的 API、本地推理引擎和云端提供商。** 在管理后台创建渠道时，需要指定协议类型、基础 URL 和 API 密钥，映射模型名并启用模型；系统至少需要一个语言模型和一个嵌入模型。",
          "文档页面 Integrating Local Models with Ollama 演示了如何在 Docker 中运行 Ollama、把它放进 AI Proxy 的网络、拉取模型并添加为渠道。页面还提示，Ollama 运行在宿主机上时，FastGPT 容器需要使用宿主机 IP，而不是 localhost。"
        ],
        columns: [
          "模型类型",
          "文档说明"
        ],
        rows: [
          {
            "模型类型": "语言模型",
            "文档说明": "文本对话；多模态模型可读取图片"
          },
          {
            "模型类型": "嵌入模型",
            "文档说明": "为检索索引文本块；必需"
          },
          {
            "模型类型": "重排序模型",
            "文档说明": "重新排序检索结果"
          },
          {
            "模型类型": "语音模型",
            "文档说明": "语音转文字与文字转语音；STT 同时只启用一个"
          }
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使用示例",
        items: [
          "基于 PDF、Word、Markdown 或表格文件的客服或内部问答助手。",
          "通过 MCP 或自有 OpenAPI 服务调用工具的可视化智能体工作流。",
          "用分享窗口或 iframe 把助手嵌入网站。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "隐私与限制",
        content: [
          "**据 Docker 指南，自托管安装会把元数据和文本块存在 MongoDB，把文件存在对象存储，把向量存在你选择的向量数据库，全部位于你自己的主机上。**"
        ],
        items: [
          "自托管环境变量参考中列有默认关闭或为空的 OpenTelemetry 导出设置，并在生产镜像中设置 NEXT_TELEMETRY_DISABLED=1。",
          "模型调用发送什么取决于你配置的渠道，请查看该提供方的条款。",
          "据 Docker 指南，v4.17.3 及以上版本初始账号为 root、密码 123456，首次登录要求设置新密码；对外开放实例前请设置强密码。README 仍写着 1234。",
          "云服务的隐私政策和条款适用于托管服务，联系方式只有一个邮箱；该政策的日期为 2024 年 3 月 3 日。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见误区",
        items: [
          "给 Ollama 填 localhost：在 Docker 中要用宿主机 IP 或容器名。",
          "在 fastgpt_aiproxy 网络之外启动 Ollama（v4.17 及以上）。",
          "在不可信网络中把 OLLAMA_HOST 设为 0.0.0.0，其他机器即可访问 Ollama。",
          "FastGPT 中的模型名与 Ollama 模型名不完全一致。",
          "丢失生成的 docker-compose.yml，其中保存着升级所需的密码和密钥。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "FastGPT 与同类工具",
        content: [
          "这些平台在知识库和智能体工作流方面有交集，但许可证和范围不同。"
        ],
        columns: [
          "工具",
          "适合场景",
          "价格"
        ],
        rows: [
          {
            "工具": "FastGPT",
            "适合场景": "想要有 Ollama 接入文档的自托管 RAG 与智能体平台",
            "价格": "Community 版免费；另有付费版"
          },
          {
            "工具": "[MaxKB](/zh/power-local-llm/maxkb-review)",
            "适合场景": "想要另一个自托管的 RAG 与智能体平台",
            "价格": "Community 版免费；Professional 付费"
          },
          {
            "工具": "[WeKnora](/zh/power-local-llm/weknora-review)",
            "适合场景": "想要 MIT 许可、带智能体的知识平台",
            "价格": "免费"
          },
          {
            "工具": "[Dify](/zh/power-local-llm/dify-ai-workflow-builder-review)",
            "适合场景": "想要带工作流画布的 LLM 应用构建器",
            "价格": "免费；付费方案"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "FastGPT 是开源的吗？",
            a: "FastGPT 使用附加条件的 Apache 2.0：未经书面授权不得运营多租户 SaaS，也不得移除控制台的标志或版权信息。这比普通的 Apache 2.0 更严格，且部分功能仅限 Commercial 版。"
          },
          {
            q: "FastGPT 需要 GPU 吗？",
            a: "不需要。FastGPT 自身不运行模型；通过 Ollama 运行的本地模型需要自己的硬件。"
          },
          {
            q: "它支持哪些向量数据库？",
            a: "Docker 指南列出 pgvector、Milvus（2.5.16 或更高版本）、Zilliz Cloud、OceanBase、SeekDB 和 OpenGauss，并把 pgvector 作为中小规模部署的默认选择。"
          },
          {
            q: "不自托管也能用吗？",
            a: "可以。FastGPT Cloud 是托管服务，本评测不详细介绍。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: [
          "FastGPT 适合想要自托管知识库与智能体工作流平台，并且能运行多个容器、配置模型渠道的开发者。",
          "需要注意：许可证在 Apache 2.0 之上增加了条件，部分功能仅限 Commercial 版，对外开放实例前应设置强 root 密码。"
        ]
      },
      sources: {
        id: "sources",
        title: "来源",
        items: [
          "[GitHub](https://github.com/labring/FastGPT) — README、许可证文件、发布版本和 GitHub API。",
          "[FastGPT Docker guide](https://doc.fastgpt.io/zh/self-host/deploy/docker) — 服务栈、向量数据库和配置规模。",
          "[FastGPT model configuration](https://doc.fastgpt.io/zh/self-host/config/model/intro) — AI Proxy 渠道和模型类型。",
          "[FastGPT Ollama guide](https://doc.fastgpt.io/zh/self-host/custom-models/ollama) — 运行 Ollama 并将其接入为渠道。",
          "[FastGPT editions](https://doc.fastgpt.io/zh/guide/version/commercial) — Community、Commercial 和 Cloud 的对比。",
          "[FastGPT environment variables](https://doc.fastgpt.io/self-host/config/env4180) — 遥测和 OpenTelemetry 相关设置。",
          "[FastGPT open source license](https://doc.fastgpt.io/zh/guide/version/opensource/license) — Apache 2.0 之外的许可条件。",
          "[FastGPT Cloud privacy policy](https://doc.fastgpt.io/zh/guide/version/cloud/privacy) — 托管服务的政策。",
          "[Release v4.18.4](https://github.com/labring/FastGPT/releases/tag/v4.18.4) — 版本。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
          "[MaxKB 评测](/zh/power-local-llm/maxkb-review) — 另一个自托管的 RAG 与智能体平台。",
          "[WeKnora 评测](/zh/power-local-llm/weknora-review) — MIT 许可、带智能体的知识平台。",
          "[本地 AI 应用目录](/zh/directory) — 更多本地 AI 工具。"
        ]
      }
    },
    originalSource: "https://fastgpt.io"
  },
  pt: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-23",
    dateModified: "2026-12-23",
    next_refresh_due: "2027-06-23",
    theme: "Overview & Reference",
    heroImage: "/images/fastgpt-review-hero-pt.webp",
    title: "Análise do FastGPT: base de conhecimento com Ollama",
    seoTitle: "Análise do FastGPT: base de conhecimento com Ollama",
    intro: "O FastGPT é uma plataforma de código aberto para criar chatbots com base de conhecimento e fluxos de agentes que você pode executar no seu próprio servidor com Docker. Ele não inclui nenhum modelo: encaminha as requisições aos modelos que você configurar, e a documentação traz um guia para modelos locais com o Ollama. Esta análise cobre esse lado de IA, o que a auto-hospedagem exige e o que falta na edição gratuita.",
    metaDescription: "O FastGPT transforma seus documentos em uma base de perguntas e respostas auto-hospedada, com agentes e Ollama. Docker, hardware, licença e opções.",
    twitterDescription: "O FastGPT transforma seus documentos em uma base de perguntas e respostas auto-hospedada, com agentes e Ollama. Docker, hardware, licença e opções.",
    audience: "Desenvolvedores que querem uma plataforma de conhecimento e agentes auto-hospedada e precisam saber como ela se conecta a modelos locais.",
    readTime: "5 min de leitura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "fastgpt review",
    targetKeywords: [
      "análise fastgpt",
      "fastgpt auto-hospedado",
      "fastgpt ollama",
      "fastgpt docker",
      "plataforma rag auto-hospedada"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**O FastGPT transforma seus próprios documentos em uma base de perguntas e respostas auto-hospedada com fluxos de agentes visuais, e a documentação mostra como conectar modelos locais pelo Ollama.** Não vem com modelo: você adiciona os modelos de linguagem e de embedding que quiser, locais ou na nuvem, e o AI Proxy encaminha as requisições.",
    quickAnswerTop: {
      pt: {
        question: "O FastGPT pode usar um modelo local?",
        answer: "Sim, segundo a documentação: o AI Proxy conecta motores de inferência locais, e uma página ensina a usar o Ollama com modelos de linguagem e de embedding locais.",
        bullets: [
          "A auto-hospedagem executa vários contêineres: o app web, um ambiente de plugins, o AI Proxy, o MongoDB, armazenamento de objetos e um banco vetorial.",
          "Depois de instalar, entre como root; desde a v4.17.3 a senha inicial é 123456 e você define uma nova no primeiro acesso.",
          "A licença é Apache 2.0 com condições adicionais, e alguns recursos existem só na edição Commercial paga."
        ],
        updatedDate: "2026-12-23"
      }
    },
    toc: [
      {
        label: "Resposta rápida",
        anchor: "quick-answer"
      },
      {
        label: "Obter o FastGPT",
        anchor: "get-it"
      },
      {
        label: "Instalação passo a passo",
        anchor: "setup-steps"
      },
      {
        label: "Requisitos de hardware",
        anchor: "hardware-requirements"
      },
      {
        label: "Visão geral",
        anchor: "at-a-glance"
      },
      {
        label: "O que faz",
        anchor: "what-is-fastgpt"
      },
      {
        label: "Opções de modelo e modelos locais",
        anchor: "local-ai-tools"
      },
      {
        label: "Exemplos de uso",
        anchor: "usage-examples"
      },
      {
        label: "Privacidade e limites",
        anchor: "privacy"
      },
      {
        label: "Erros comuns",
        anchor: "common-mistakes"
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
            text: "O FastGPT é uma plataforma em que você cria bots de perguntas e respostas sobre seus próprios documentos e monta fluxos de agentes em um editor visual."
          },
          {
            type: "plain-terms",
            text: "Você pode usar a nuvem hospedada ou executar a edição Community no seu próprio servidor; nos dois casos, você define quais modelos respondem."
          }
        ],
        items: [
          "Segundo o README, o FastGPT importa arquivos txt, md, html, pdf, docx, pptx, csv e xlsx para bases de conhecimento com busca híbrida e reordenação.",
          "Os fluxos são criados visualmente; o README também cita MCP bidirecional, acesso por OpenAPI e incorporação por iframe com um clique.",
          "O AI Proxy encaminha as requisições aos modelos; segundo a documentação, ele conecta APIs compatíveis com a OpenAI, motores de inferência locais e provedores na nuvem, e são obrigatórios um modelo de linguagem e um de embeddings.",
          "A licença é Apache 2.0 mais condições sobre SaaS multilocatário e sobre remover o logotipo ou o copyright do console.",
          "Avaliação de apps, publicação em terceiros e SSO constam para a edição Commercial, não para a Community."
        ],
        callouts: [
          {
            type: "note",
            text: "Com base no site, na documentação e no repositório; a PromptQuorum não testou o FastGPT na prática."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Obter o FastGPT",
        content: [
          "**Para auto-hospedar o FastGPT com Docker Compose: execute o script de instalação da documentação, inicie a pilha com docker compose up -d e adicione modelos como canais na área de administração.** São necessários um terminal, Docker e um servidor; o README também menciona a implantação com um clique no Sealos Cloud."
        ],
        columns: [
          "Item",
          "Link"
        ],
        rows: [
          {
            Item: "Site",
            Link: "[fastgpt.io](https://fastgpt.io/)"
          },
          {
            Item: "Guia de auto-hospedagem",
            Link: "[Docker](https://doc.fastgpt.io/self-host/deploy/docker)"
          },
          {
            Item: "Código-fonte",
            Link: "[GitHub](https://github.com/labring/FastGPT)"
          },
          {
            Item: "Configuração de modelos",
            Link: "[doc.fastgpt.io](https://doc.fastgpt.io/self-host/config/model/intro)"
          },
          {
            Item: "Guia do Ollama",
            Link: "[Ollama](https://doc.fastgpt.io/self-host/custom-models/ollama)"
          },
          {
            Item: "Edições",
            Link: "[doc.fastgpt.io](https://doc.fastgpt.io/guide/version/commercial)"
          },
          {
            Item: "Privacidade da nuvem",
            Link: "[doc.fastgpt.io](https://doc.fastgpt.io/guide/version/cloud/privacy)"
          },
          {
            Item: "Licença",
            Link: "[doc.fastgpt.io](https://doc.fastgpt.io/guide/version/opensource/license)"
          }
        ],
        note: "O FastGPT também oferece um serviço hospedado na nuvem e uma edição Commercial paga; esta análise foca a edição Community auto-hospedada."
      },
      setup: {
        id: "setup-steps",
        title: "Instalação passo a passo",
        numberedItems: [
          {
            title: "Instale o Docker",
            whyItMatters: "Docker com Compose V2 no Linux, macOS ou Windows com WSL 2."
          },
          {
            title: "Rode o script de instalação",
            whyItMatters: "`FASTGPT_DEPLOY_BASE_URL=https://doc.fastgpt.io bash <(curl -fsSL https://doc.fastgpt.io/deploy/install.sh)` pergunta versão, banco vetorial e URL de acesso e pode gerar credenciais."
          },
          {
            title: "Suba a pilha",
            whyItMatters: "Execute `docker compose up -d` e abra http://localhost:3000."
          },
          {
            title: "Entre e adicione modelos",
            whyItMatters: "Acesse como root, defina uma senha nova e cadastre um modelo de linguagem e um de embedding."
          }
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Requisitos de hardware",
        items: [
          "Para testar com pgvector: mínimo de 2 núcleos e 4 GB de RAM; recomendado 8 GB.",
          "Cerca de 1 milhão de grupos de vetores: mínimo de 4 núcleos, 8 GB e 50 GB de disco; recomendado 16 GB.",
          "A documentação chama esses números de estimativas antigas: meça com seus dados.",
          "Um modelo local precisa também de memória ou GPU próprias."
        ]
      },
      atAGlance: {
        id: "at-a-glance",
        title: "Visão geral",
        columns: [
          "Atributo",
          "FastGPT"
        ],
        rows: [
          {
            Atributo: "Versão",
            FastGPT: "4.18.4"
          },
          {
            Atributo: "Última atualização",
            FastGPT: "31 de dezembro de 2026"
          },
          {
            Atributo: "Licença",
            FastGPT: "Apache-2.0 com condições adicionais"
          },
          {
            Atributo: "Plataforma",
            FastGPT: "Docker Compose em Linux, macOS e Windows; console web"
          },
          {
            Atributo: "Hardware",
            FastGPT: "Documentação: para testes, no mínimo 2 núcleos e 4 GB de RAM"
          },
          {
            Atributo: "GPU",
            FastGPT: "Não usada pelo FastGPT; um modelo local precisa da sua"
          },
          {
            Atributo: "Preço",
            FastGPT: "Community gratuita; Commercial e Cloud pagas"
          },
          {
            Atributo: "Empresa",
            FastGPT: "Sealos (titular dos direitos citado na licença)"
          }
        ]
      },
      whatIs: {
        id: "what-is-fastgpt",
        title: "O que o FastGPT faz",
        content: [
          "**O FastGPT transforma seus documentos em uma base de conhecimento pesquisável e permite criar agentes de chat e fluxos sobre ela.** O README cita um editor visual de fluxos, testes de busca na base de conhecimento, logs da cadeia de chamadas e janelas de compartilhamento sem login ou incorporação por iframe.",
          "O guia do Docker descreve uma pilha com o app web principal, um ambiente de plugins, o gateway de modelos AI Proxy, o MongoDB, o armazenamento de objetos RustFS e um banco vetorial à escolha: pgvector, Milvus, Zilliz, OceanBase, SeekDB ou OpenGauss.",
          "A documentação separa uma edição Community gratuita, uma edição Commercial paga e um serviço Cloud hospedado; a Commercial acrescenta multilocatário, SSO, logs de auditoria e publicação no Lark, WeCom e DingTalk."
        ]
      },
      details: {
        id: "local-ai-tools",
        title: "Conexões de modelos e modelos locais",
        content: [
          "**O FastGPT encaminha toda requisição de modelo pelo AI Proxy, que, segundo a documentação, conecta APIs compatíveis com a OpenAI, motores de inferência locais e provedores na nuvem.** Na área de administração você cria um canal com tipo de protocolo, URL base e chave de API, mapeia nomes de modelos e ativa os modelos; o sistema precisa de pelo menos um modelo de linguagem e um de embeddings.",
          "Uma página da documentação, Integrating Local Models with Ollama, mostra como executar o Ollama no Docker, colocá-lo na rede do AI Proxy, baixar modelos e adicioná-los como canais. Ela também observa que, com o Ollama rodando no host, o contêiner do FastGPT precisa do IP do host, não de localhost."
        ],
        columns: [
          "Tipo de modelo",
          "O que a documentação diz"
        ],
        rows: [
          {
            "Tipo de modelo": "Modelos de linguagem",
            "O que a documentação diz": "Chat de texto; os multimodais leem imagens"
          },
          {
            "Tipo de modelo": "Modelos de embeddings",
            "O que a documentação diz": "Indexam trechos de texto para a busca; obrigatórios"
          },
          {
            "Tipo de modelo": "Modelos de reranking",
            "O que a documentação diz": "Reordenam os resultados da busca"
          },
          {
            "Tipo de modelo": "Modelos de voz",
            "O que a documentação diz": "Voz para texto e texto para voz; um modelo STT ativo"
          }
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemplos de uso",
        items: [
          "Um assistente de suporte ou interno sobre arquivos PDF, Word, Markdown ou planilhas.",
          "Um fluxo visual de agentes que chama ferramentas via MCP ou seus serviços OpenAPI.",
          "Uma janela compartilhada ou um iframe para colocar o assistente em um site."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Privacidade e limites",
        content: [
          "**Segundo o guia do Docker, uma instalação auto-hospedada guarda metadados e trechos no MongoDB, arquivos no armazenamento de objetos e vetores no banco vetorial escolhido, tudo nos seus próprios hosts.**"
        ],
        items: [
          "A referência de variáveis de ambiente para auto-hospedagem lista configurações de exportação do OpenTelemetry desligadas ou vazias por padrão e define NEXT_TELEMETRY_DISABLED=1 nas imagens de produção.",
          "O que uma chamada de modelo envia depende do canal configurado; confira os termos desse provedor.",
          "Segundo o guia do Docker, a v4.17.3 e posteriores começam com a conta root e a senha 123456 e pedem uma nova no primeiro acesso; defina uma forte antes de expor a instância. O README ainda cita 1234.",
          "A política de privacidade e os termos da nuvem tratam do serviço hospedado e trazem apenas um e-mail de contato; a política é de 3 de março de 2024."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        items: [
          "Usar localhost para o Ollama: de dentro do Docker é preciso o IP do host ou o nome do contêiner.",
          "Rodar o Ollama fora da rede fastgpt_aiproxy (v4.17 ou posterior).",
          "Definir OLLAMA_HOST como 0.0.0.0 em rede não confiável: o Ollama fica acessível a outras máquinas.",
          "Um nome de modelo no FastGPT que não é exatamente o do Ollama.",
          "Perder o docker-compose.yml gerado, que guarda as senhas e chaves para atualizações."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "FastGPT frente às alternativas",
        content: [
          "Essas plataformas se sobrepõem em bases de conhecimento e fluxos de agentes, mas diferem em licença e escopo."
        ],
        columns: [
          "Ferramenta",
          "Escolha se",
          "Preço"
        ],
        rows: [
          {
            Ferramenta: "FastGPT",
            "Escolha se": "Você quer uma plataforma RAG e de agentes auto-hospedada com guia de Ollama",
            "Preço": "Community gratuita; edições pagas"
          },
          {
            Ferramenta: "[MaxKB](/pt/power-local-llm/maxkb-review)",
            "Escolha se": "Você quer outra plataforma RAG e de agentes auto-hospedada",
            "Preço": "Community gratuita; Professional paga"
          },
          {
            Ferramenta: "[WeKnora](/pt/power-local-llm/weknora-review)",
            "Escolha se": "Você quer uma plataforma de conhecimento com licença MIT e agentes",
            "Preço": "Grátis"
          },
          {
            Ferramenta: "[Dify](/pt/power-local-llm/dify-ai-workflow-builder-review)",
            "Escolha se": "Você quer um criador de apps LLM com canvas de fluxos",
            "Preço": "Grátis; planos pagos"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "O FastGPT é de código aberto?",
            a: "O FastGPT usa Apache 2.0 com condições adicionais: não é permitido SaaS multilocatário sem autorização por escrito, e não se pode remover o logotipo nem o copyright do console. É mais restritivo que o Apache 2.0 puro, e alguns recursos são exclusivos da Commercial."
          },
          {
            q: "O FastGPT precisa de GPU?",
            a: "Não. O FastGPT não executa modelos por conta própria; um modelo local com o Ollama precisa do seu próprio hardware."
          },
          {
            q: "Quais bancos vetoriais ele aceita?",
            a: "O guia do Docker lista pgvector, Milvus (versão 2.5.16 ou superior), Zilliz Cloud, OceanBase, SeekDB e OpenGauss, com o pgvector como escolha padrão para instalações pequenas e médias."
          },
          {
            q: "Posso usá-lo sem auto-hospedar?",
            a: "Sim. O FastGPT Cloud é um serviço hospedado, que esta análise não detalha."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: [
          "O FastGPT serve para desenvolvedores que querem uma plataforma auto-hospedada de base de conhecimento e fluxos de agentes e se sentem à vontade para executar vários contêineres e configurar canais de modelos.",
          "As ressalvas: a licença acrescenta condições ao Apache 2.0, alguns recursos são exclusivos da Commercial e convém definir uma senha root forte antes de expor a instância."
        ]
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[GitHub](https://github.com/labring/FastGPT) — README, arquivo de licença, versões e a API do GitHub.",
          "[FastGPT Docker guide](https://doc.fastgpt.io/self-host/deploy/docker) — pilha, bancos vetoriais e dimensionamento.",
          "[FastGPT model configuration](https://doc.fastgpt.io/self-host/config/model/intro) — canais do AI Proxy e tipos de modelo.",
          "[FastGPT Ollama guide](https://doc.fastgpt.io/self-host/custom-models/ollama) — como executar o Ollama e conectá-lo como canal.",
          "[FastGPT editions](https://doc.fastgpt.io/guide/version/commercial) — comparação entre Community, Commercial e Cloud.",
          "[FastGPT environment variables](https://doc.fastgpt.io/self-host/config/env4180) — configurações de telemetria e OpenTelemetry.",
          "[FastGPT open source license](https://doc.fastgpt.io/guide/version/opensource/license) — condições de licença além do Apache 2.0.",
          "[FastGPT Cloud privacy policy](https://doc.fastgpt.io/guide/version/cloud/privacy) — política do serviço hospedado.",
          "[Release v4.18.4](https://github.com/labring/FastGPT/releases/tag/v4.18.4) — versão."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leituras relacionadas",
        items: [
          "[Análise do MaxKB](/pt/power-local-llm/maxkb-review) — outra plataforma RAG e de agentes auto-hospedada.",
          "[Análise do WeKnora](/pt/power-local-llm/weknora-review) — uma plataforma de conhecimento com licença MIT e agentes.",
          "[Diretório de apps de IA local](/pt/directory) — mais ferramentas de IA local."
        ]
      }
    },
    originalSource: "https://fastgpt.io"
  },
  ar: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-23",
    dateModified: "2026-12-23",
    next_refresh_due: "2027-06-23",
    theme: "Overview & Reference",
    heroImage: "/images/fastgpt-review-hero-ar.webp",
    title: "مراجعة FastGPT: قاعدة معرفة ذاتية الاستضافة مع Ollama",
    seoTitle: "مراجعة FastGPT: قاعدة معرفة ذاتية الاستضافة مع Ollama",
    intro: "FastGPT منصة مفتوحة المصدر لبناء روبوتات دردشة تعتمد على قاعدة معرفة وسير عمل وكلاء، ويمكنك تشغيلها على خادمك عبر Docker. لا تضم المنصة أي نموذج، بل توجّه الطلبات إلى النماذج التي تضبطها، ويتضمن توثيقها دليلًا للنماذج المحلية عبر Ollama. تغطي هذه المراجعة هذا الجانب وما تتطلبه الاستضافة الذاتية وما ينقص النسخة المجانية.",
    metaDescription: "يحوّل FastGPT مستنداتك إلى قاعدة أسئلة وأجوبة مستضافة ذاتيًا مع وكلاء، ويتصل بـ Ollama. التثبيت عبر Docker والعتاد والترخيص والبدائل في هذه المراجعة.",
    twitterDescription: "يحوّل FastGPT مستنداتك إلى قاعدة أسئلة وأجوبة مستضافة ذاتيًا مع وكلاء، ويتصل بـ Ollama. التثبيت عبر Docker والعتاد والترخيص والبدائل في هذه المراجعة.",
    audience: "المطورون الذين يريدون منصة معرفة ووكلاء بالاستضافة الذاتية ويحتاجون إلى معرفة كيف تتصل بالنماذج المحلية.",
    readTime: "قراءة 5 دقائق",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "fastgpt review",
    targetKeywords: [
      "مراجعة fastgpt",
      "fastgpt استضافة ذاتية",
      "fastgpt ollama",
      "fastgpt docker",
      "منصة rag بالاستضافة الذاتية"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**يحوّل FastGPT مستنداتك إلى قاعدة أسئلة وأجوبة مستضافة ذاتيًا مع مسارات عمل مرئية للوكلاء، ويشرح توثيقه كيفية ربط النماذج المحلية عبر Ollama.** لا يأتي مع أي نموذج: تضيف نماذج اللغة ونماذج التضمين التي تريدها، محلية أو سحابية، ويوجّه AI Proxy الطلبات إليها.",
    quickAnswerTop: {
      ar: {
        question: "هل يستطيع FastGPT استخدام نموذج محلي؟",
        answer: "نعم وفق توثيقه: يمكن لـ AI Proxy ربط محركات استدلال محلية، وتشرح صفحة في التوثيق استخدام Ollama لنماذج اللغة والتضمين المحلية.",
        bullets: [
          "تشغّل الاستضافة الذاتية عدة حاويات: تطبيق الويب وبيئة تشغيل الإضافات وAI Proxy وMongoDB وتخزين كائنات وقاعدة بيانات متجهات.",
          "بعد التثبيت سجّل الدخول باسم root؛ ومنذ v4.17.3 تكون كلمة المرور الأولية 123456 وتضبط كلمة جديدة عند أول دخول.",
          "الترخيص هو Apache 2.0 بشروط إضافية، وبعض الميزات متاحة فقط في نسخة Commercial المدفوعة."
        ],
        updatedDate: "2026-12-23"
      }
    },
    toc: [
      {
        label: "إجابة سريعة",
        anchor: "quick-answer"
      },
      {
        label: "الحصول على FastGPT",
        anchor: "get-it"
      },
      {
        label: "خطوات الإعداد",
        anchor: "setup-steps"
      },
      {
        label: "متطلبات العتاد",
        anchor: "hardware-requirements"
      },
      {
        label: "نظرة سريعة",
        anchor: "at-a-glance"
      },
      {
        label: "ماذا يفعل",
        anchor: "what-is-fastgpt"
      },
      {
        label: "خيارات النماذج والنماذج المحلية",
        anchor: "local-ai-tools"
      },
      {
        label: "أمثلة على الاستخدام",
        anchor: "usage-examples"
      },
      {
        label: "الخصوصية والقيود",
        anchor: "privacy"
      },
      {
        label: "أخطاء شائعة",
        anchor: "common-mistakes"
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
            text: "FastGPT منصة تبني فيها روبوتات أسئلة وأجوبة على مستنداتك، وتربط سير عمل الوكلاء في محرر مرئي."
          },
          {
            type: "plain-terms",
            text: "يمكنك استخدام السحابة المستضافة أو تشغيل نسخة Community على خادمك؛ وفي الحالتين تحدد أنت النماذج التي تجيب."
          }
        ],
        items: [
          "بحسب README، يستورد FastGPT ملفات txt وmd وhtml وpdf وdocx وpptx وcsv وxlsx إلى قواعد معرفة بالبحث الهجين وإعادة الترتيب.",
          "تُبنى سير العمل بصريًا؛ ويذكر README أيضًا MCP ثنائي الاتجاه والوصول عبر OpenAPI والتضمين بنقرة واحدة عبر iframe.",
          "يوجّه AI Proxy طلبات النماذج؛ وبحسب التوثيق يربط واجهات متوافقة مع OpenAI ومحركات استدلال محلية ومزوّدي سحابة، ويلزم نموذج لغة ونموذج تضمين.",
          "الترخيص Apache 2.0 مع شروط تخص SaaS متعدد المستأجرين وحذف شعار وحقوق نشر وحدة التحكم.",
          "تقييم التطبيقات والنشر عبر أطراف ثالثة وSSO مدرجة لنسخة Commercial لا لنسخة Community."
        ],
        callouts: [
          {
            type: "note",
            text: "تستند هذه المراجعة إلى الموقع والتوثيق والمستودع؛ ولم تجرّب PromptQuorum أداة FastGPT عمليًا."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "الحصول على FastGPT",
        content: [
          "**لاستضافة FastGPT ذاتيًا عبر Docker Compose: شغّل نص التثبيت الوارد في التوثيق، وابدأ الحزمة بالأمر docker compose up -d، ثم أضف النماذج كقنوات في منطقة الإدارة.** يلزم طرفية وDocker وخادم؛ ويذكر README أيضًا النشر بنقرة واحدة على Sealos Cloud."
        ],
        columns: [
          "البند",
          "الرابط"
        ],
        rows: [
          {
            "البند": "الموقع",
            "الرابط": "[fastgpt.io](https://fastgpt.io/ar/)"
          },
          {
            "البند": "دليل الاستضافة الذاتية",
            "الرابط": "[Docker](https://doc.fastgpt.io/self-host/deploy/docker)"
          },
          {
            "البند": "الشيفرة المصدرية",
            "الرابط": "[GitHub](https://github.com/labring/FastGPT)"
          },
          {
            "البند": "إعداد النماذج",
            "الرابط": "[doc.fastgpt.io](https://doc.fastgpt.io/self-host/config/model/intro)"
          },
          {
            "البند": "دليل Ollama",
            "الرابط": "[Ollama](https://doc.fastgpt.io/self-host/custom-models/ollama)"
          },
          {
            "البند": "النسخ",
            "الرابط": "[doc.fastgpt.io](https://doc.fastgpt.io/guide/version/commercial)"
          },
          {
            "البند": "سياسة خصوصية السحابة",
            "الرابط": "[doc.fastgpt.io](https://doc.fastgpt.io/guide/version/cloud/privacy)"
          },
          {
            "البند": "الترخيص",
            "الرابط": "[doc.fastgpt.io](https://doc.fastgpt.io/guide/version/opensource/license)"
          }
        ],
        note: "يقدّم FastGPT أيضًا خدمة سحابية مستضافة ونسخة Commercial مدفوعة؛ وتركّز هذه المراجعة على نسخة Community المستضافة ذاتيًا."
      },
      setup: {
        id: "setup-steps",
        title: "خطوات الإعداد",
        numberedItems: [
          {
            title: "ثبّت Docker",
            whyItMatters: "‏Docker مع Compose V2 على Linux أو macOS أو Windows مع WSL 2."
          },
          {
            title: "شغّل سكربت التثبيت",
            whyItMatters: "`FASTGPT_DEPLOY_BASE_URL=https://doc.fastgpt.io bash <(curl -fsSL https://doc.fastgpt.io/deploy/install.sh)` يسأل عن الإصدار وقاعدة المتجهات وعنوان الوصول ويمكنه توليد بيانات الاعتماد."
          },
          {
            title: "شغّل الخدمات",
            whyItMatters: "نفّذ `docker compose up -d` وافتح http://localhost:3000."
          },
          {
            title: "سجّل الدخول وأضف النماذج",
            whyItMatters: "ادخل باسم root واضبط كلمة مرور جديدة، ثم أضف نموذج لغة ونموذج تضمين."
          }
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "متطلبات العتاد",
        items: [
          "للتجربة مع pgvector: نواتان وذاكرة 4 GB على الأقل، والموصى به 8 GB.",
          "نحو مليون مجموعة متجهات: 4 أنوية و8 GB وقرص 50 GB على الأقل، والموصى به 16 GB.",
          "يصف التوثيق هذه الأرقام بأنها تقديرات سابقة؛ فقِس ببياناتك.",
          "النموذج المحلي يحتاج إلى ذاكرة أو GPU إضافية خاصة به."
        ]
      },
      atAGlance: {
        id: "at-a-glance",
        title: "نظرة سريعة",
        columns: [
          "البند",
          "FastGPT"
        ],
        rows: [
          {
            "البند": "الإصدار",
            FastGPT: "4.18.4"
          },
          {
            "البند": "آخر تحديث",
            FastGPT: "31 ديسمبر 2026"
          },
          {
            "البند": "الرخصة",
            FastGPT: "Apache-2.0 بشروط إضافية"
          },
          {
            "البند": "المنصة",
            FastGPT: "Docker Compose على Linux وmacOS وWindows؛ وحدة تحكم ويب"
          },
          {
            "البند": "العتاد",
            FastGPT: "التوثيق: للاختبار نواتان و4 GB RAM كحد أدنى"
          },
          {
            "البند": "GPU",
            FastGPT: "لا يستخدمها FastGPT؛ والنموذج المحلي يحتاج وحدة خاصة به"
          },
          {
            "البند": "السعر",
            FastGPT: "Community مجانية؛ وCommercial وCloud مدفوعتان"
          },
          {
            "البند": "الشركة",
            FastGPT: "Sealos (صاحب الحقوق المذكور في الترخيص)"
          }
        ]
      },
      whatIs: {
        id: "what-is-fastgpt",
        title: "ماذا يفعل FastGPT",
        content: [
          "**يحوّل FastGPT مستنداتك إلى قاعدة معرفة قابلة للبحث ويتيح لك بناء وكلاء دردشة وسير عمل فوقها.** يذكر README محرر سير عمل مرئيًا واختبارات بحث في قاعدة المعرفة وسجلات سلسلة الاستدعاءات ونوافذ مشاركة بلا تسجيل دخول أو تضمينًا عبر iframe.",
          "يصف دليل Docker حزمة تضم تطبيق الويب الأساسي وبيئة تشغيل الإضافات وبوابة النماذج AI Proxy وMongoDB وتخزين الكائنات RustFS وقاعدة متجهات واحدة من اختيارك: pgvector أو Milvus أو Zilliz أو OceanBase أو SeekDB أو OpenGauss.",
          "يفصل التوثيق بين نسخة Community المجانية ونسخة Commercial المدفوعة وخدمة Cloud المستضافة؛ وتضيف Commercial تعدد المستأجرين وSSO وسجلات التدقيق والنشر إلى Lark وWeCom وDingTalk."
        ]
      },
      details: {
        id: "local-ai-tools",
        title: "الاتصال بالنماذج والنماذج المحلية",
        content: [
          "**يوجّه FastGPT كل طلب نموذج عبر AI Proxy، الذي يربط بحسب التوثيق واجهات متوافقة مع OpenAI ومحركات استدلال محلية ومزوّدي سحابة.** في منطقة الإدارة تنشئ قناة بنوع بروتوكول وعنوان أساسي ومفتاح API، وتربط أسماء النماذج وتفعّلها؛ ويحتاج النظام إلى نموذج لغة واحد ونموذج تضمين واحد على الأقل.",
          "تعرض صفحة في التوثيق بعنوان Integrating Local Models with Ollama كيفية تشغيل Ollama في Docker ووضعه على شبكة AI Proxy وسحب النماذج وإضافتها كقنوات. وتنبّه أيضًا إلى أن حاوية FastGPT تحتاج إلى عنوان IP للمضيف لا localhost حين يعمل Ollama على المضيف."
        ],
        columns: [
          "نوع النموذج",
          "ما يقوله التوثيق"
        ],
        rows: [
          {
            "نوع النموذج": "نماذج اللغة",
            "ما يقوله التوثيق": "دردشة نصية؛ والنماذج متعددة الوسائط تقرأ الصور"
          },
          {
            "نوع النموذج": "نماذج التضمين",
            "ما يقوله التوثيق": "تفهرس مقاطع النص للبحث؛ مطلوبة"
          },
          {
            "نوع النموذج": "نماذج إعادة الترتيب",
            "ما يقوله التوثيق": "تعيد ترتيب نتائج البحث"
          },
          {
            "نوع النموذج": "نماذج الصوت",
            "ما يقوله التوثيق": "كلام إلى نص ونص إلى كلام؛ نموذج STT واحد نشط"
          }
        ]
      },
      usage: {
        id: "usage-examples",
        title: "أمثلة على الاستخدام",
        items: [
          "مساعد دعم أو مساعد داخلي للأسئلة على ملفات PDF وWord وMarkdown وجداول البيانات.",
          "مسار عمل مرئي لوكيل يستدعي الأدوات عبر MCP أو خدمات OpenAPI الخاصة بك.",
          "نافذة مشاركة أو iframe لوضع المساعد داخل موقع."
        ]
      },
      privacy: {
        id: "privacy",
        title: "الخصوصية والقيود",
        content: [
          "**بحسب دليل Docker، يحفظ التثبيت المستضاف ذاتيًا البيانات الوصفية والمقاطع في MongoDB والملفات في تخزين الكائنات والمتجهات في قاعدة المتجهات التي تختارها، كلها على مضيفاتك.**"
        ],
        items: [
          "يسرد مرجع متغيرات البيئة للاستضافة الذاتية إعدادات تصدير OpenTelemetry المعطّلة أو الفارغة افتراضيًا، ويضبط NEXT_TELEMETRY_DISABLED=1 في صور الإنتاج.",
          "ما يرسله استدعاء النموذج يتوقف على القناة التي تضبطها، فراجع شروط ذلك المزوّد.",
          "وفق دليل Docker يبدأ الإصدار v4.17.3 وما بعده بالحساب root وكلمة المرور 123456 ويطلب كلمة جديدة عند أول دخول؛ اختر كلمة قوية قبل إتاحة النسخة للوصول الخارجي. ولا يزال README يذكر 1234.",
          "تخص سياسة الخصوصية وشروط السحابة الخدمة المستضافة ولا تقدّم سوى بريد للتواصل؛ وتاريخ السياسة 3 مارس 2024."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        items: [
          "استخدام localhost لـ Ollama: من داخل Docker تحتاج إلى عنوان IP للمضيف أو اسم الحاوية.",
          "تشغيل Ollama خارج شبكة fastgpt_aiproxy (الإصدار v4.17 وما بعده).",
          "ضبط OLLAMA_HOST على 0.0.0.0 في شبكة غير موثوقة: يصبح Ollama متاحًا للأجهزة الأخرى.",
          "اسم نموذج في FastGPT لا يطابق اسم نموذج Ollama تمامًا.",
          "فقدان ملف docker-compose.yml المولَّد الذي يحوي كلمات المرور والمفاتيح اللازمة للتحديث."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "FastGPT مقابل البدائل",
        content: [
          "تتقاطع هذه المنصات في قواعد المعرفة وسير عمل الوكلاء، لكنها تختلف في الترخيص والنطاق."
        ],
        columns: [
          "الأداة",
          "اخترها إذا",
          "السعر"
        ],
        rows: [
          {
            "الأداة": "FastGPT",
            "اخترها إذا": "تريد منصة RAG ووكلاء بالاستضافة الذاتية مع دليل Ollama موثّق",
            "السعر": "Community مجانية؛ ونسخ مدفوعة"
          },
          {
            "الأداة": "[MaxKB](/ar/power-local-llm/maxkb-review)",
            "اخترها إذا": "تريد منصة RAG ووكلاء أخرى بالاستضافة الذاتية",
            "السعر": "Community مجانية؛ وProfessional مدفوعة"
          },
          {
            "الأداة": "[WeKnora](/ar/power-local-llm/weknora-review)",
            "اخترها إذا": "تريد منصة معرفة بترخيص MIT مع وكلاء",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[Dify](/ar/power-local-llm/dify-ai-workflow-builder-review)",
            "اخترها إذا": "تريد منشئ تطبيقات LLM بلوحة سير عمل",
            "السعر": "مجاني؛ وخطط مدفوعة"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل FastGPT مفتوح المصدر؟",
            a: "يستخدم FastGPT ترخيص Apache 2.0 بشروط إضافية: لا يجوز تشغيل SaaS متعدد المستأجرين دون إذن كتابي، ولا يجوز حذف شعار وحدة التحكم أو حقوق النشر. وهذا أشد من Apache 2.0 العادي، وبعض الميزات حصرية لنسخة Commercial."
          },
          {
            q: "هل يحتاج FastGPT إلى GPU؟",
            a: "لا. لا يشغّل FastGPT النماذج بنفسه؛ والنموذج المحلي عبر Ollama يحتاج عتادًا خاصًا به."
          },
          {
            q: "ما قواعد المتجهات التي يدعمها؟",
            a: "يسرد دليل Docker كلًّا من pgvector وMilvus (الإصدار 2.5.16 أو أحدث) وZilliz Cloud وOceanBase وSeekDB وOpenGauss، مع pgvector خيارًا افتراضيًا للتركيبات الصغيرة والمتوسطة."
          },
          {
            q: "هل يمكنني استخدامه دون استضافة ذاتية؟",
            a: "نعم. FastGPT Cloud خدمة مستضافة لا تتناولها هذه المراجعة بالتفصيل."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: [
          "يناسب FastGPT المطورين الذين يريدون منصة قاعدة معرفة وسير عمل وكلاء بالاستضافة الذاتية ولا يمانعون تشغيل عدة حاويات وضبط قنوات النماذج.",
          "التحفظات: يضيف الترخيص شروطًا إلى Apache 2.0، وبعض الميزات حصرية لنسخة Commercial، وينبغي ضبط كلمة مرور قوية للحساب root قبل إتاحة النسخة."
        ]
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[GitHub](https://github.com/labring/FastGPT) — README وملف الترخيص والإصدارات وواجهة GitHub.",
          "[FastGPT Docker guide](https://doc.fastgpt.io/self-host/deploy/docker) — الحزمة وقواعد المتجهات والأحجام.",
          "[FastGPT model configuration](https://doc.fastgpt.io/self-host/config/model/intro) — قنوات AI Proxy وأنواع النماذج.",
          "[FastGPT Ollama guide](https://doc.fastgpt.io/self-host/custom-models/ollama) — تشغيل Ollama وربطه كقناة.",
          "[FastGPT editions](https://doc.fastgpt.io/guide/version/commercial) — مقارنة Community وCommercial وCloud.",
          "[FastGPT environment variables](https://doc.fastgpt.io/self-host/config/env4180) — إعدادات القياس عن بُعد وOpenTelemetry.",
          "[FastGPT open source license](https://doc.fastgpt.io/guide/version/opensource/license) — شروط الترخيص خارج Apache 2.0.",
          "[FastGPT Cloud privacy policy](https://doc.fastgpt.io/guide/version/cloud/privacy) — سياسة الخدمة المستضافة.",
          "[Release v4.18.4](https://github.com/labring/FastGPT/releases/tag/v4.18.4) — الإصدار."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[مراجعة MaxKB](/ar/power-local-llm/maxkb-review) — منصة RAG ووكلاء أخرى بالاستضافة الذاتية.",
          "[مراجعة WeKnora](/ar/power-local-llm/weknora-review) — منصة معرفة بترخيص MIT مع وكلاء.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — المزيد من أدوات الذكاء الاصطناعي المحلي."
        ]
      }
    },
    originalSource: "https://fastgpt.io"
  },
  ko: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-23",
    dateModified: "2026-12-23",
    next_refresh_due: "2027-06-23",
    theme: "Overview & Reference",
    heroImage: "/images/fastgpt-review-hero-ko.webp",
    title: "FastGPT 리뷰: Ollama를 쓰는 자체 호스팅 지식 베이스",
    seoTitle: "FastGPT 리뷰: Ollama를 쓰는 자체 호스팅 지식 베이스",
    intro: "FastGPT는 지식 베이스 챗봇과 에이전트 워크플로를 만드는 오픈소스 플랫폼으로, Docker로 직접 서버에서 실행할 수 있습니다. 모델은 포함하지 않고 설정한 모델로 요청을 보내며, 문서에는 Ollama로 로컬 모델을 쓰는 안내가 있습니다. 이 리뷰에서는 그 AI 측면, 자체 호스팅에 필요한 것, 무료 에디션에 없는 것을 다룹니다.",
    metaDescription: "FastGPT는 문서를 자체 호스팅 Q&A 지식 베이스와 에이전트 워크플로로 만들고 Ollama에도 연결합니다. Docker 설치, 하드웨어, 라이선스, 대안을 정리했습니다.",
    twitterDescription: "FastGPT는 문서를 자체 호스팅 Q&A 지식 베이스와 에이전트 워크플로로 만들고 Ollama에도 연결합니다. Docker 설치, 하드웨어, 라이선스, 대안을 정리했습니다.",
    audience: "자체 호스팅 지식 베이스·에이전트 플랫폼을 원하고 로컬 모델과 어떻게 연결되는지 알아야 하는 개발자.",
    readTime: "5분 읽기",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "fastgpt review",
    targetKeywords: [
      "fastgpt 리뷰",
      "fastgpt 자체 호스팅",
      "fastgpt ollama",
      "fastgpt docker",
      "자체 호스팅 rag 플랫폼"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**FastGPT는 내 문서를 자체 호스팅 Q&A 지식 베이스와 시각적 에이전트 워크플로로 만들며, Ollama로 로컬 모델을 연결하는 방법이 문서에 있습니다.** 모델은 포함되지 않습니다. 로컬 또는 클라우드의 언어 모델과 임베딩 모델을 등록하면 AI Proxy가 요청을 전달합니다.",
    quickAnswerTop: {
      ko: {
        question: "FastGPT는 로컬 모델을 쓸 수 있나요?",
        answer: "네, 문서에 따르면 가능합니다. AI Proxy는 로컬 추론 엔진에 연결할 수 있고, Ollama로 로컬 언어·임베딩 모델을 쓰는 방법을 안내하는 페이지가 있습니다.",
        bullets: [
          "자체 호스팅에서는 웹 앱, 플러그인 런타임, AI Proxy, MongoDB, 오브젝트 스토리지, 벡터 데이터베이스 등 여러 컨테이너가 실행됩니다.",
          "설치 후 root로 로그인합니다. v4.17.3부터 초기 비밀번호는 123456이며 첫 로그인 때 새 비밀번호를 설정합니다.",
          "라이선스는 추가 조건이 붙은 Apache 2.0이며, 일부 기능은 유료 Commercial 에디션에만 있습니다."
        ],
        updatedDate: "2026-12-23"
      }
    },
    toc: [
      {
        label: "빠른 답",
        anchor: "quick-answer"
      },
      {
        label: "FastGPT 받기",
        anchor: "get-it"
      },
      {
        label: "설치 단계",
        anchor: "setup-steps"
      },
      {
        label: "하드웨어 요구 사항",
        anchor: "hardware-requirements"
      },
      {
        label: "한눈에 보기",
        anchor: "at-a-glance"
      },
      {
        label: "주요 기능",
        anchor: "what-is-fastgpt"
      },
      {
        label: "모델 옵션과 로컬 모델",
        anchor: "local-ai-tools"
      },
      {
        label: "사용 예",
        anchor: "usage-examples"
      },
      {
        label: "개인정보와 한계",
        anchor: "privacy"
      },
      {
        label: "자주 하는 실수",
        anchor: "common-mistakes"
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
            text: "FastGPT는 자신의 문서로 질의응답 봇을 만들고 시각적 편집기에서 에이전트 워크플로를 연결하는 플랫폼입니다."
          },
          {
            type: "plain-terms",
            text: "호스팅 클라우드를 쓰거나 Community 에디션을 직접 서버에서 실행할 수 있으며, 어느 쪽이든 어떤 모델이 답할지는 직접 설정합니다."
          }
        ],
        items: [
          "README에 따르면 FastGPT는 txt, md, html, pdf, docx, pptx, csv, xlsx 파일을 지식 베이스로 가져와 하이브리드 검색과 재순위화를 사용합니다.",
          "워크플로는 시각적으로 만들며, README는 양방향 MCP, OpenAPI 접근, 원클릭 iframe 삽입도 나열합니다.",
          "AI Proxy가 모델 요청을 라우팅하며, 문서에 따르면 OpenAI 호환 API, 로컬 추론 엔진, 클라우드 제공업체를 연결하고 언어 모델과 임베딩 모델이 각각 하나 필요합니다.",
          "라이선스는 Apache 2.0에 멀티 테넌트 SaaS 제한과 콘솔 로고·저작권 표시 제거 금지 조건이 더해진 것입니다.",
          "앱 평가, 외부 게시, SSO는 Community 에디션이 아니라 Commercial 에디션 항목으로 나와 있습니다."
        ],
        callouts: [
          {
            type: "note",
            text: "이 글은 웹사이트, 문서, 저장소를 바탕으로 합니다. PromptQuorum은 FastGPT를 직접 사용해 보지 않았습니다."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "FastGPT 받기",
        content: [
          "**Docker Compose로 FastGPT를 자체 호스팅하려면 문서의 설치 스크립트를 실행하고 docker compose up -d로 스택을 시작한 뒤, 관리 화면에서 모델을 채널로 추가합니다.** 터미널, Docker, 서버가 필요하며 README에는 Sealos Cloud 원클릭 배포도 소개되어 있습니다."
        ],
        columns: [
          "항목",
          "링크"
        ],
        rows: [
          {
            "항목": "웹사이트",
            "링크": "[fastgpt.io](https://fastgpt.io/)"
          },
          {
            "항목": "자체 호스팅 안내",
            "링크": "[Docker](https://doc.fastgpt.io/self-host/deploy/docker)"
          },
          {
            "항목": "소스 코드",
            "링크": "[GitHub](https://github.com/labring/FastGPT)"
          },
          {
            "항목": "모델 설정",
            "링크": "[doc.fastgpt.io](https://doc.fastgpt.io/self-host/config/model/intro)"
          },
          {
            "항목": "Ollama 안내",
            "링크": "[Ollama](https://doc.fastgpt.io/self-host/custom-models/ollama)"
          },
          {
            "항목": "에디션",
            "링크": "[doc.fastgpt.io](https://doc.fastgpt.io/guide/version/commercial)"
          },
          {
            "항목": "클라우드 개인정보 처리방침",
            "링크": "[doc.fastgpt.io](https://doc.fastgpt.io/guide/version/cloud/privacy)"
          },
          {
            "항목": "라이선스",
            "링크": "[doc.fastgpt.io](https://doc.fastgpt.io/guide/version/opensource/license)"
          }
        ],
        note: "FastGPT에는 호스팅 클라우드 서비스와 유료 Commercial 에디션도 있으며, 이 리뷰는 자체 호스팅 Community 에디션을 중심으로 다룹니다."
      },
      setup: {
        id: "setup-steps",
        title: "설치 단계",
        numberedItems: [
          {
            title: "Docker 설치",
            whyItMatters: "Linux, macOS 또는 WSL 2를 쓰는 Windows에 Compose V2가 포함된 Docker를 준비합니다."
          },
          {
            title: "설치 스크립트 실행",
            whyItMatters: "`FASTGPT_DEPLOY_BASE_URL=https://doc.fastgpt.io bash <(curl -fsSL https://doc.fastgpt.io/deploy/install.sh)`가 버전, 벡터 DB, 접속 URL을 묻고 자격 증명을 생성할 수 있습니다."
          },
          {
            title: "스택 시작",
            whyItMatters: "`docker compose up -d`를 실행하고 http://localhost:3000을 엽니다."
          },
          {
            title: "로그인하고 모델 추가",
            whyItMatters: "root로 로그인해 새 비밀번호를 설정한 뒤 언어 모델과 임베딩 모델을 추가합니다."
          }
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "하드웨어 요구 사항",
        items: [
          "pgvector로 테스트: 최소 2코어와 RAM 4 GB, 권장 8 GB.",
          "벡터 그룹 약 100만 개: 최소 4코어, 8 GB, 디스크 50 GB, 권장 16 GB.",
          "문서는 이 수치를 과거 추정치라고 설명하므로 자신의 데이터로 측정하세요.",
          "로컬 모델에는 별도의 메모리나 GPU가 필요합니다."
        ]
      },
      atAGlance: {
        id: "at-a-glance",
        title: "한눈에 보기",
        columns: [
          "항목",
          "FastGPT"
        ],
        rows: [
          {
            "항목": "버전",
            FastGPT: "4.18.4"
          },
          {
            "항목": "최근 업데이트",
            FastGPT: "2026년 12월 31일"
          },
          {
            "항목": "라이선스",
            FastGPT: "추가 조건이 붙은 Apache-2.0"
          },
          {
            "항목": "플랫폼",
            FastGPT: "Linux·macOS·Windows의 Docker Compose, 웹 콘솔"
          },
          {
            "항목": "사양",
            FastGPT: "문서: 테스트용 최소 2코어, 4 GB RAM"
          },
          {
            "항목": "GPU",
            FastGPT: "FastGPT는 사용하지 않음, 로컬 모델은 별도 필요"
          },
          {
            "항목": "가격",
            FastGPT: "Community 무료, Commercial·Cloud 유료"
          },
          {
            "항목": "회사",
            FastGPT: "Sealos(라이선스에 명시된 저작권자)"
          }
        ]
      },
      whatIs: {
        id: "what-is-fastgpt",
        title: "FastGPT가 하는 일",
        content: [
          "**FastGPT는 문서를 검색 가능한 지식 베이스로 만들고, 그 위에 채팅 에이전트와 워크플로를 만들 수 있게 합니다.** README에는 시각적 워크플로 편집기, 지식 베이스 검색 테스트, 호출 체인 로그, 로그인 없는 공유 창과 iframe 삽입이 나옵니다.",
          "Docker 가이드는 핵심 웹 앱, 플러그인 런타임, 모델 게이트웨이 AI Proxy, MongoDB, RustFS 오브젝트 스토리지, 그리고 pgvector, Milvus, Zilliz, OceanBase, SeekDB, OpenGauss 중 선택한 벡터 데이터베이스로 구성된 스택을 설명합니다.",
          "문서는 무료 Community 에디션, 유료 Commercial 에디션, 호스팅 Cloud 서비스를 구분하며, Commercial에는 멀티 테넌시, SSO, 감사 로그, Lark·WeCom·DingTalk 게시가 추가됩니다."
        ]
      },
      details: {
        id: "local-ai-tools",
        title: "모델 연결과 로컬 모델",
        content: [
          "**FastGPT는 모든 모델 요청을 AI Proxy로 보내며, 문서에 따르면 AI Proxy는 OpenAI 호환 API, 로컬 추론 엔진, 클라우드 제공업체를 연결합니다.** 관리 화면에서 프로토콜 유형, 기본 URL, API 키로 채널을 만들고 모델 이름을 매핑해 활성화하며, 언어 모델과 임베딩 모델이 각각 최소 하나 필요합니다.",
          "문서 페이지 Integrating Local Models with Ollama는 Docker에서 Ollama를 실행하고 AI Proxy 네트워크에 두고 모델을 받아 채널로 추가하는 방법을 보여 줍니다. Ollama가 호스트에서 실행될 때는 FastGPT 컨테이너가 localhost가 아니라 호스트 IP를 써야 한다는 점도 알립니다."
        ],
        columns: [
          "모델 유형",
          "문서 설명"
        ],
        rows: [
          {
            "모델 유형": "언어 모델",
            "문서 설명": "텍스트 채팅, 멀티모달 모델은 이미지도 읽음"
          },
          {
            "모델 유형": "임베딩 모델",
            "문서 설명": "검색용으로 텍스트 조각을 색인, 필수"
          },
          {
            "모델 유형": "리랭크 모델",
            "문서 설명": "검색 결과 순서 재정렬"
          },
          {
            "모델 유형": "음성 모델",
            "문서 설명": "음성 인식과 음성 합성, STT는 하나만 활성"
          }
        ]
      },
      usage: {
        id: "usage-examples",
        title: "사용 예",
        items: [
          "PDF, Word, Markdown, 스프레드시트 파일을 대상으로 한 고객 지원용 또는 사내 Q&A 도우미.",
          "MCP나 자체 OpenAPI 서비스를 호출하는 시각적 에이전트 워크플로.",
          "공유 창이나 iframe으로 도우미를 웹사이트에 넣기."
        ]
      },
      privacy: {
        id: "privacy",
        title: "개인정보와 한계",
        content: [
          "**Docker 가이드에 따르면 자체 호스팅 설치는 메타데이터와 조각을 MongoDB에, 파일을 오브젝트 스토리지에, 벡터를 선택한 벡터 데이터베이스에 저장하며 모두 사용자 호스트에 있습니다.**"
        ],
        items: [
          "자체 호스팅 환경 변수 참조에는 기본적으로 꺼져 있거나 비어 있는 OpenTelemetry 내보내기 설정이 있으며, 프로덕션 이미지에서는 NEXT_TELEMETRY_DISABLED=1로 설정됩니다.",
          "모델 호출에서 전송되는 내용은 설정한 채널에 따라 다르므로 해당 제공자의 약관을 확인하세요.",
          "Docker 가이드에 따르면 v4.17.3 이상은 계정 root, 비밀번호 123456으로 시작하며 첫 로그인 때 새 비밀번호를 요구합니다. 외부에 공개하기 전에 강한 비밀번호를 설정하세요. README에는 아직 1234로 적혀 있습니다.",
          "클라우드의 개인정보 처리방침과 약관은 호스팅 서비스에 적용되며 연락처는 이메일뿐입니다. 방침 날짜는 2024년 3월 3일입니다."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "자주 하는 실수",
        items: [
          "Ollama 주소에 localhost 사용: Docker 안에서는 호스트 IP나 컨테이너 이름이 필요합니다.",
          "fastgpt_aiproxy 네트워크 밖에서 Ollama 실행(v4.17 이상).",
          "신뢰할 수 없는 네트워크에서 OLLAMA_HOST를 0.0.0.0으로 설정: 다른 기기가 Ollama에 접속할 수 있습니다.",
          "FastGPT의 모델 이름이 Ollama 모델 이름과 정확히 일치하지 않음.",
          "업그레이드에 필요한 비밀번호와 키가 담긴 docker-compose.yml 분실."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "FastGPT와 대안 비교",
        content: [
          "이 플랫폼들은 지식 베이스와 에이전트 워크플로에서 겹치지만 라이선스와 범위가 다릅니다."
        ],
        columns: [
          "도구",
          "이럴 때 선택",
          "가격"
        ],
        rows: [
          {
            "도구": "FastGPT",
            "이럴 때 선택": "Ollama 설정이 문서화된 자체 호스팅 RAG·에이전트 플랫폼을 원할 때",
            "가격": "Community 무료, 유료 에디션 있음"
          },
          {
            "도구": "[MaxKB](/ko/power-local-llm/maxkb-review)",
            "이럴 때 선택": "다른 자체 호스팅 RAG·에이전트 플랫폼을 원할 때",
            "가격": "Community 무료, Professional 유료"
          },
          {
            "도구": "[WeKnora](/ko/power-local-llm/weknora-review)",
            "이럴 때 선택": "MIT 라이선스에 에이전트가 있는 지식 플랫폼을 원할 때",
            "가격": "무료"
          },
          {
            "도구": "[Dify](/ko/power-local-llm/dify-ai-workflow-builder-review)",
            "이럴 때 선택": "워크플로 캔버스가 있는 LLM 앱 빌더를 원할 때",
            "가격": "무료, 유료 플랜 있음"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "FastGPT는 오픈소스인가요?",
            a: "FastGPT는 추가 조건이 붙은 Apache 2.0을 씁니다. 서면 허가 없이 멀티 테넌트 SaaS를 운영할 수 없고, 콘솔 로고나 저작권 표시를 제거해서도 안 됩니다. 일반 Apache 2.0보다 제한이 많고 일부 기능은 Commercial 전용입니다."
          },
          {
            q: "FastGPT에 GPU가 필요한가요?",
            a: "아니요. FastGPT는 모델을 직접 실행하지 않습니다. Ollama로 쓰는 로컬 모델에는 자체 하드웨어가 필요합니다."
          },
          {
            q: "어떤 벡터 데이터베이스를 지원하나요?",
            a: "Docker 가이드는 pgvector, Milvus(2.5.16 이상), Zilliz Cloud, OceanBase, SeekDB, OpenGauss를 나열하며, 소규모에서 중규모 구성의 기본 선택으로 pgvector를 꼽습니다."
          },
          {
            q: "자체 호스팅 없이도 쓸 수 있나요?",
            a: "네. FastGPT Cloud는 호스팅 서비스이지만 이 리뷰에서는 자세히 다루지 않습니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "결론",
        content: [
          "FastGPT는 자체 호스팅 지식 베이스·에이전트 워크플로 플랫폼을 원하고 여러 컨테이너를 운영하며 모델 채널을 설정할 수 있는 개발자에게 맞습니다.",
          "유의할 점은 라이선스가 Apache 2.0에 조건을 더한다는 것, 일부 기능이 Commercial 전용이라는 것, 인스턴스를 공개하기 전에 강한 root 비밀번호를 설정해야 한다는 것입니다."
        ]
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[GitHub](https://github.com/labring/FastGPT) — README, 라이선스 파일, 릴리스, GitHub API.",
          "[FastGPT Docker guide](https://doc.fastgpt.io/self-host/deploy/docker) — 스택, 벡터 데이터베이스, 사양 가이드.",
          "[FastGPT model configuration](https://doc.fastgpt.io/self-host/config/model/intro) — AI Proxy 채널과 모델 유형.",
          "[FastGPT Ollama guide](https://doc.fastgpt.io/self-host/custom-models/ollama) — Ollama 실행과 채널 연결.",
          "[FastGPT editions](https://doc.fastgpt.io/guide/version/commercial) — Community, Commercial, Cloud 비교.",
          "[FastGPT environment variables](https://doc.fastgpt.io/self-host/config/env4180) — 텔레메트리와 OpenTelemetry 설정.",
          "[FastGPT open source license](https://doc.fastgpt.io/guide/version/opensource/license) — Apache 2.0 외의 라이선스 조건.",
          "[FastGPT Cloud privacy policy](https://doc.fastgpt.io/guide/version/cloud/privacy) — 호스팅 서비스 방침.",
          "[Release v4.18.4](https://github.com/labring/FastGPT/releases/tag/v4.18.4) — 버전."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "관련 글",
        items: [
          "[MaxKB 리뷰](/ko/power-local-llm/maxkb-review) — 또 다른 자체 호스팅 RAG·에이전트 플랫폼.",
          "[WeKnora 리뷰](/ko/power-local-llm/weknora-review) — MIT 라이선스에 에이전트가 있는 지식 플랫폼.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    },
    originalSource: "https://fastgpt.io"
  }
}
