// ToolJet Review (tooljet-review). Facts read 2026-12-23 from the official site, documentation and GitHub repository; not hands-on tested, no network capture.
// Slug: tooljet-review. See apps/tooljet.ts for sources, HQ and last-update notes.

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
    "heroImage": "/images/tooljet-review-hero-en.webp",
    "title": "ToolJet Review: Internal Tool Builder with AI Features and MCP",
    "seoTitle": "ToolJet Review: Self-Hosted Builder, Cloud AI",
    "intro": "ToolJet is an open-source platform for building internal tools that you can host yourself. Its AI features, including app generation and an agent builder, run through a ToolJet-managed AI server or, on Enterprise, a provider key you supply; the documentation names cloud providers and no local models. This review covers installation, licence and editions, how the AI side works, what goes online and what to compare.",
    "metaDescription": "ToolJet is a self-hosted internal tool builder with AI app generation and an MCP server: install, licence, editions, which models, data flow, alternatives.",
    "twitterDescription": "ToolJet review: self-hosted internal tool builder; AI features use cloud model providers and no local-model path is documented. Sources checked, not hands-on tested.",
    "audience": "Teams and developers who want to build internal tools on their own server and need to know that the AI features rely on cloud model providers.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "tooljet review",
    "targetKeywords": [
      "tooljet review",
      "tooljet self hosted",
      "tooljet ai",
      "tooljet mcp",
      "open source internal tool builder"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**ToolJet is a self-hostable low-code builder for internal tools with AI app generation and an MCP server; its documented AI features use cloud model providers, not local models.** The docs say a self-hosted instance sends the prompt, app metadata and schema to a ToolJet-managed AI server or, on the Enterprise plan, to your own AI server with your own provider key. No Ollama or local-model path is documented. This review is based on documentation, the pricing page and the repository, not on hands-on testing.",
    "quickAnswerTop": {
      "en": {
        "question": "Can ToolJet use a local model?",
        "answer": "No local-model path is documented. The AI setup docs describe the ToolJet-managed AI server and, on Enterprise, your own provider key or a self-hosted AI server; the providers named include OpenAI, Anthropic, Grok, Gemini, DeepSeek and OpenRouter, and Ollama is not mentioned. The platform itself runs on your server.",
        "bullets": [
          "The README groups ToolJet AI under Enterprise; the pricing page shows AI credits on every cloud plan.",
          "Install with a one-command `docker run` trial image or the Compose-based production setup; there is no desktop installer.",
          "The ToolJet MCP server, in beta per the README, lets coding agents such as Claude Code build and edit apps."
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
        "label": "Get ToolJet",
        "anchor": "get-it"
      },
      {
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "What It Does",
        "anchor": "what-is-tooljet"
      },
      {
        "label": "AI and Models",
        "anchor": "local-setup"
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
            "text": "ToolJet is an open-source low-code platform for building internal tools such as admin panels and dashboards."
          },
          {
            "type": "plain-terms",
            "text": "You connect data sources, build apps visually and can let AI generate apps or let a coding agent edit them over MCP."
          }
        ],
        "items": [
          "AI features listed in the README: app generation, query builder, debugging and agent builder, under the heading ToolJet AI (Enterprise).",
          "The docs say only the prompt, app metadata and schema go to the AI server; data source credentials and underlying data stay in your deployment.",
          "ToolJet MCP connects coding agents such as Claude Code, Codex and Cursor; the README says it is in beta.",
          "Version 4.0.17-lts was released on 23 December 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get ToolJet",
        "content": [
          "**Download the Compose file and the `.env` helper script from the Docker docs, run the script, start with `docker-compose up -d` and set `TOOLJET_HOST` in `.env` to your server address; for a quick local trial the README offers one `docker run` command with the `tooljet/try:ee-lts-latest` image.**"
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Website",
            "Link": "[tooljet.com](https://tooljet.com)"
          },
          {
            "Item": "Source code",
            "Link": "[ToolJet on GitHub](https://github.com/ToolJet/ToolJet)"
          },
          {
            "Item": "Documentation",
            "Link": "[docs.tooljet.com](https://docs.tooljet.com)"
          },
          {
            "Item": "Installation guide",
            "Link": "[docs.tooljet.com/docs/setup/docker](https://docs.tooljet.com/docs/setup/docker)"
          },
          {
            "Item": "Pricing",
            "Link": "[tooljet.com/pricing](https://tooljet.com/pricing)"
          }
        ],
        "note": "Docker and Docker Compose are required, plus PostgreSQL (built-in container or external database). For AI features the Docker docs ask you to allow outbound access to `api-gateway.tooljet.ai` and `python-server.tooljet.ai`. The Releases page has no download files, so there is no desktop installer."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "ToolJet"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "ToolJet": "4.0.17-lts"
          },
          {
            "Attribute": "Last updated",
            "ToolJet": "23 December 2026"
          },
          {
            "Attribute": "Licence",
            "ToolJet": "AGPL-3.0 (Community Edition)"
          },
          {
            "Attribute": "Platform",
            "ToolJet": "Self-hosted: Docker, Compose, Kubernetes; Cloud"
          },
          {
            "Attribute": "Local models",
            "ToolJet": "None documented; cloud providers"
          },
          {
            "Attribute": "Price",
            "ToolJet": "Community free; Cloud with free plan; Enterprise by quote"
          },
          {
            "Attribute": "Maintainer",
            "ToolJet": "ToolJet Solutions, Inc (California, US)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-tooljet",
        "title": "What ToolJet Does",
        "content": [
          "**ToolJet is a low-code platform for internal tools: you connect existing data sources and build apps visually.** The README describes it as an open-source platform for building internal tools such as admin panels, dashboards and operational apps.",
          "ToolJet AI is the AI layer: app generation from prompts, a query builder, debugging and an agent builder, per the README. The pricing page adds that workflow automation and the agent builder are available on self-hosted instances and that every cloud plan includes AI credits.",
          "The MCP server is a separate route: your own coding agent, such as Claude Code, builds and edits ToolJet apps through it, using a personal access token tied to one workspace. The pricing page says this uses your own coding-agent subscription and consumes no ToolJet AI credits."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "AI Features and Model Providers",
        "content": [
          "**The docs describe three AI routes for a self-hosted instance: the ToolJet-managed AI server, bring your own key (BYOK) through that server on Enterprise, and a self-hosted AI server on Enterprise.** With the self-hosted AI server the docs say no request reaches ToolJet’s infrastructure, but it still needs your own key for a cloud provider; the page names Anthropic, Grok, OpenAI and OpenRouter and does not mention local models."
        ],
        "columns": [
          "Setting",
          "Purpose"
        ],
        "rows": [
          {
            "Setting": "Managed AI server",
            "Purpose": "ToolJet-managed model credentials; outbound access needed; billed in AI credits"
          },
          {
            "Setting": "BYOK (Enterprise)",
            "Purpose": "Your provider key; requests still go through the managed server"
          },
          {
            "Setting": "Self-hosted AI server (Enterprise)",
            "Purpose": "Your key; no request reaches ToolJet infrastructure, per the docs"
          },
          {
            "Setting": "Providers named",
            "Purpose": "OpenAI, Anthropic, Grok, OpenRouter; Gemini and DeepSeek on the managed server"
          },
          {
            "Setting": "Local models",
            "Purpose": "Not mentioned in the AI docs read"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Limits",
        "content": [
          "**ToolJet runs on your server, but its AI features send data to a model provider; the docs say only the prompt, app metadata and schema go to the AI server, while data source credentials and underlying data stay in your deployment.** PromptQuorum did not inspect the traffic."
        ],
        "items": [
          "Without the Enterprise AI server, the docs say the instance needs outbound access to ToolJet’s AI services; the managed server belongs to ToolJet and is billed in AI credits.",
          "For organisations that cannot let any AI request leave their infrastructure, the docs describe the self-hosted Enterprise AI server, which needs your own provider API key and, for air-gapped use, a provider API reachable from inside the network.",
          "ToolJet MCP authenticates with a personal access token tied to one workspace and works within its owner’s permissions; the README marks it as beta.",
          "The pricing page says fully offline operation, including licensing, requires the Self-hosted Enterprise air-gapped add-on.",
          "This review did not examine telemetry or usage reporting in the Community Edition."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "ToolJet vs. Alternatives",
        "content": [
          "These also build internal tools or automations on your own server."
        ],
        "columns": [
          "Tool",
          "Pick it when",
          "Price"
        ],
        "rows": [
          {
            "Tool": "ToolJet",
            "Pick it when": "You want an internal-tool builder with AI app generation and an MCP server",
            "Price": "Free Community Edition"
          },
          {
            "Tool": "[NocoBase](/power-local-llm/nocobase-review)",
            "Pick it when": "You want a data-model-driven no-code platform with AI employees and permissions",
            "Price": "Free Community, paid licences"
          },
          {
            "Tool": "[Budibase](/power-local-llm/budibase-review)",
            "Pick it when": "You want agents and automations with OpenAI-compatible providers",
            "Price": "Free Community plan"
          },
          {
            "Tool": "[Baserow](/power-local-llm/baserow-review)",
            "Pick it when": "You want a no-code database with an AI field",
            "Price": "Freemium"
          },
          {
            "Tool": "[n8n](/power-local-llm/n8n-review)",
            "Pick it when": "You want workflow automation rather than app building",
            "Price": "Freemium"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is ToolJet free?",
            "a": "The Community Edition (AGPL-3.0) can be self-hosted for free, and the pricing page says self-hosting starts free. ToolJet Cloud has a free plan and paid plans per builder, and self-hosted Enterprise is by quote. The README lists ToolJet AI under Enterprise."
          },
          {
            "q": "Does ToolJet work with Ollama or local models?",
            "a": "Not according to its documentation. The AI docs read for this review name cloud providers and do not mention Ollama or local models; an air-gapped setup is described only for the Enterprise AI server with a provider reachable from inside your network. This review did not test it."
          },
          {
            "q": "Which coding agents work with the MCP server?",
            "a": "The README names Claude Code, Codex and Grok Build as plugins and Cursor or other MCP-compatible clients, and says the server is in beta. Whether such an agent uses a local model depends on the agent, which this review did not test."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "ToolJet suits teams that want a self-hosted builder for internal tools and accept that its AI features depend on cloud model providers or, on Enterprise, a provider key of their own.",
          "The reservations: no local-model path is documented, the README lists ToolJet AI under Enterprise, the MCP server is in beta and the AI scope of the free self-hosted edition is not spelled out."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[GitHub](https://github.com/ToolJet/ToolJet) — README, licence and releases.",
          "[ToolJet AI setup](https://docs.tooljet.com/docs/setup/tooljet-ai/overview) — managed server, BYOK and data handling.",
          "[Enterprise AI server](https://docs.tooljet.com/docs/setup/tooljet-ai/tj-ai-enterprise) — self-hosted AI server and providers.",
          "[Docker installation](https://docs.tooljet.com/docs/setup/docker) — Compose steps and outbound access.",
          "[Pricing](https://tooljet.com/pricing) — plans, AI credits and offline add-on.",
          "[ToolJet MCP](https://docs.tooljet.com/docs/build-with-ai/mcp/overview) — coding-agent server and authentication."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Baserow Review](/power-local-llm/baserow-review) — self-hosted no-code database with an AI field.",
          "[n8n Review](/power-local-llm/n8n-review) — workflow automation with local model nodes.",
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
    "heroImage": "/images/tooljet-review-hero-de.webp",
    "title": "ToolJet Test: Baukasten für interne Werkzeuge mit KI-Funktionen und MCP",
    "seoTitle": "ToolJet Test: Selbst gehostet, KI aus der Cloud",
    "intro": "ToolJet ist eine Open-Source-Plattform, mit der Sie interne Werkzeuge bauen und selbst hosten können. Die KI-Funktionen, darunter App-Erzeugung und ein Agenten-Baukasten, laufen über einen von ToolJet betriebenen KI-Server oder in der Enterprise-Edition über einen eigenen Anbieter-Schlüssel; die Dokumentation nennt Cloud-Anbieter und keine lokalen Modelle. Dieser Test behandelt Installation, Lizenz und Editionen, die KI-Seite, den Datenverkehr und Alternativen.",
    "metaDescription": "ToolJet ist ein selbst gehosteter Baukasten für interne Werkzeuge mit KI-App-Erzeugung und MCP-Server: Einrichtung, Lizenz, Editionen, Modelle, Datenfluss.",
    "twitterDescription": "ToolJet im Test: selbst gehosteter Baukasten für interne Werkzeuge; die KI-Funktionen nutzen Cloud-Modellanbieter, ein Weg für lokale Modelle ist nicht dokumentiert. Quellen geprüft, nicht selbst getestet.",
    "audience": "Teams und Entwickler, die interne Werkzeuge auf eigenem Server bauen und wissen müssen, dass die KI-Funktionen auf Cloud-Modellanbietern beruhen.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "tooljet review",
    "targetKeywords": [
      "tooljet test",
      "tooljet selbst hosten",
      "tooljet ki",
      "tooljet mcp",
      "open source baukasten interne werkzeuge"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**ToolJet ist ein selbst hostbarer Low-Code-Baukasten für interne Werkzeuge mit KI-App-Erzeugung und MCP-Server; die dokumentierten KI-Funktionen nutzen Cloud-Modellanbieter, keine lokalen Modelle.** Laut Doku sendet eine selbst gehostete Instanz Prompt, App-Metadaten und Schema an einen von ToolJet betriebenen KI-Server oder, im Enterprise-Tarif, an Ihren eigenen KI-Server mit Ihrem eigenen Anbieter-Schlüssel. Ein Weg über Ollama oder lokale Modelle ist nicht dokumentiert. Dieser Test stützt sich auf Dokumentation, Preisseite und Repository, nicht auf eigene Praxistests.",
    "quickAnswerTop": {
      "de": {
        "question": "Kann ToolJet ein lokales Modell nutzen?",
        "answer": "Ein Weg für lokale Modelle ist nicht dokumentiert. Die Doku zur KI-Einrichtung beschreibt den von ToolJet betriebenen KI-Server und in Enterprise den eigenen Anbieter-Schlüssel oder einen selbst gehosteten KI-Server; genannt werden unter anderem OpenAI, Anthropic, Grok, Gemini, DeepSeek und OpenRouter, Ollama wird nicht erwähnt. Die Plattform selbst läuft auf Ihrem Server.",
        "bullets": [
          "Die README ordnet ToolJet AI Enterprise zu; die Preisseite zeigt KI-Credits bei jedem Cloud-Tarif.",
          "Installation mit einem `docker run`-Befehl für ein Test-Image oder mit dem Compose-basierten Produktions-Setup; einen Desktop-Installer gibt es nicht.",
          "Der ToolJet-MCP-Server, laut README in der Beta, lässt Coding-Agenten wie Claude Code Apps bauen und bearbeiten."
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
        "label": "ToolJet holen",
        "anchor": "get-it"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Funktionen",
        "anchor": "what-is-tooljet"
      },
      {
        "label": "KI und Modelle",
        "anchor": "local-setup"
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
            "text": "ToolJet ist eine Open-Source-Low-Code-Plattform zum Bauen interner Werkzeuge wie Admin-Oberflächen und Dashboards."
          },
          {
            "type": "plain-terms",
            "text": "Sie verbinden Datenquellen, bauen Apps visuell und können Apps von KI erzeugen oder von einem Coding-Agenten über MCP bearbeiten lassen."
          }
        ],
        "items": [
          "KI-Funktionen laut README: App-Erzeugung, Query-Builder, Fehlersuche und Agenten-Baukasten, unter der Überschrift ToolJet AI (Enterprise).",
          "Laut Doku gehen nur Prompt, App-Metadaten und Schema an den KI-Server; Zugangsdaten der Datenquellen und die Daten selbst bleiben in Ihrer Installation.",
          "ToolJet MCP verbindet Coding-Agenten wie Claude Code, Codex und Cursor; laut README befindet es sich in der Beta.",
          "Version 4.0.17-lts erschien am 23. Dezember 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "ToolJet holen",
        "content": [
          "**Laden Sie die Compose-Datei und das `.env`-Hilfsskript aus der Docker-Doku herunter, führen Sie das Skript aus, starten Sie mit `docker-compose up -d` und setzen Sie `TOOLJET_HOST` in `.env` auf Ihre Serveradresse; für einen schnellen lokalen Test bietet die README einen `docker run`-Befehl mit dem Image `tooljet/try:ee-lts-latest`.**"
        ],
        "columns": [
          "Angebot",
          "Link"
        ],
        "rows": [
          {
            "Angebot": "Website",
            "Link": "[tooljet.com](https://tooljet.com)"
          },
          {
            "Angebot": "Quellcode",
            "Link": "[ToolJet auf GitHub](https://github.com/ToolJet/ToolJet)"
          },
          {
            "Angebot": "Dokumentation",
            "Link": "[docs.tooljet.com](https://docs.tooljet.com)"
          },
          {
            "Angebot": "Installationsanleitung",
            "Link": "[docs.tooljet.com/docs/setup/docker](https://docs.tooljet.com/docs/setup/docker)"
          },
          {
            "Angebot": "Preise",
            "Link": "[tooljet.com/pricing](https://tooljet.com/pricing)"
          }
        ],
        "note": "Nötig sind Docker und Docker Compose sowie PostgreSQL (eingebauter Container oder externe Datenbank). Für KI-Funktionen verlangt die Docker-Doku ausgehenden Zugriff auf `api-gateway.tooljet.ai` und `python-server.tooljet.ai`. Die Releases-Seite enthält keine Download-Dateien, einen Desktop-Installer gibt es also nicht."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "ToolJet"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "ToolJet": "4.0.17-lts"
          },
          {
            "Merkmal": "Letztes Update",
            "ToolJet": "23. Dezember 2026"
          },
          {
            "Merkmal": "Lizenz",
            "ToolJet": "AGPL-3.0 (Community-Edition)"
          },
          {
            "Merkmal": "Plattform",
            "ToolJet": "Selbst gehostet: Docker, Compose, Kubernetes; Cloud"
          },
          {
            "Merkmal": "Lokale Modelle",
            "ToolJet": "Keine dokumentiert; Cloud-Anbieter"
          },
          {
            "Merkmal": "Preis",
            "ToolJet": "Community kostenlos; Cloud mit Gratis-Tarif; Enterprise auf Anfrage"
          },
          {
            "Merkmal": "Betreiber",
            "ToolJet": "ToolJet Solutions, Inc (Kalifornien, USA)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-tooljet",
        "title": "Was ToolJet macht",
        "content": [
          "**ToolJet ist eine Low-Code-Plattform für interne Werkzeuge: Sie verbinden vorhandene Datenquellen und bauen Apps visuell.** Die README beschreibt sie als Open-Source-Plattform für interne Werkzeuge wie Admin-Oberflächen, Dashboards und operative Apps.",
          "ToolJet AI ist die KI-Schicht: App-Erzeugung per Prompt, Query-Builder, Fehlersuche und ein Agenten-Baukasten, laut README. Die Preisseite ergänzt, dass Workflow-Automatisierung und Agenten-Baukasten auf selbst gehosteten Instanzen verfügbar sind und jeder Cloud-Tarif KI-Credits enthält.",
          "Der MCP-Server ist ein eigener Weg: Ihr eigener Coding-Agent, etwa Claude Code, baut und bearbeitet darüber ToolJet-Apps, mit einem persönlichen Zugriffstoken für einen Workspace. Laut Preisseite nutzt das Ihr eigenes Coding-Agent-Abonnement und verbraucht keine ToolJet-KI-Credits."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "KI-Funktionen und Modellanbieter",
        "content": [
          "**Die Doku beschreibt für eine selbst gehostete Instanz drei KI-Wege: den von ToolJet betriebenen KI-Server, einen eigenen Schlüssel (BYOK) über diesen Server in Enterprise und einen selbst gehosteten KI-Server in Enterprise.** Beim selbst gehosteten KI-Server erreicht laut Doku keine Anfrage die Infrastruktur von ToolJet, doch es braucht weiterhin Ihren eigenen Schlüssel für einen Cloud-Anbieter; die Seite nennt Anthropic, Grok, OpenAI und OpenRouter und erwähnt keine lokalen Modelle."
        ],
        "columns": [
          "Einstellung",
          "Zweck"
        ],
        "rows": [
          {
            "Einstellung": "Verwalteter KI-Server",
            "Zweck": "Modellzugang von ToolJet; ausgehender Zugriff nötig; Abrechnung in KI-Credits"
          },
          {
            "Einstellung": "BYOK (Enterprise)",
            "Zweck": "Ihr Anbieter-Schlüssel; Anfragen laufen weiter über den verwalteten Server"
          },
          {
            "Einstellung": "Selbst gehosteter KI-Server (Enterprise)",
            "Zweck": "Ihr Schlüssel; laut Doku erreicht keine Anfrage die ToolJet-Infrastruktur"
          },
          {
            "Einstellung": "Genannte Anbieter",
            "Zweck": "OpenAI, Anthropic, Grok, OpenRouter; Gemini und DeepSeek am verwalteten Server"
          },
          {
            "Einstellung": "Lokale Modelle",
            "Zweck": "In der gelesenen KI-Doku nicht erwähnt"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und Grenzen",
        "content": [
          "**ToolJet läuft auf Ihrem Server, aber die KI-Funktionen senden Daten an einen Modellanbieter; laut Doku gehen nur Prompt, App-Metadaten und Schema an den KI-Server, während Zugangsdaten der Datenquellen und die Daten selbst in Ihrer Installation bleiben.** PromptQuorum hat den Datenverkehr nicht geprüft."
        ],
        "items": [
          "Ohne den Enterprise-KI-Server braucht die Instanz laut Doku ausgehenden Zugriff auf die KI-Dienste von ToolJet; der verwaltete Server gehört ToolJet und wird in KI-Credits abgerechnet.",
          "Für Organisationen, die keine KI-Anfrage ihre Infrastruktur verlassen lassen dürfen, beschreibt die Doku den selbst gehosteten Enterprise-KI-Server; er braucht Ihren eigenen Anbieter-API-Schlüssel und für Air-Gap-Betrieb eine aus dem Netz erreichbare Anbieter-API.",
          "ToolJet MCP authentifiziert sich mit einem persönlichen Zugriffstoken für einen Workspace und arbeitet im Rahmen der Berechtigungen seines Besitzers; die README kennzeichnet es als Beta.",
          "Laut Preisseite erfordert vollständig offline Betrieb einschließlich Lizenzierung das Air-Gap-Zusatzmodul der selbst gehosteten Enterprise-Edition.",
          "Dieser Test hat Telemetrie oder Nutzungsberichte der Community-Edition nicht untersucht."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "ToolJet im Vergleich mit Alternativen",
        "content": [
          "Auch diese bauen interne Werkzeuge oder Automatisierungen auf Ihrem eigenen Server."
        ],
        "columns": [
          "Werkzeug",
          "Sinnvoll, wenn",
          "Preis"
        ],
        "rows": [
          {
            "Werkzeug": "ToolJet",
            "Sinnvoll, wenn": "Sie wollen einen Baukasten für interne Werkzeuge mit KI-App-Erzeugung und MCP-Server",
            "Preis": "Community-Edition kostenlos"
          },
          {
            "Werkzeug": "[NocoBase](/de/power-local-llm/nocobase-review)",
            "Sinnvoll, wenn": "Sie wollen eine datenmodellgetriebene No-Code-Plattform mit KI-Mitarbeitern und Berechtigungen",
            "Preis": "Community kostenlos, Lizenzen kostenpflichtig"
          },
          {
            "Werkzeug": "[Budibase](/de/power-local-llm/budibase-review)",
            "Sinnvoll, wenn": "Sie wollen Agenten und Automatisierungen mit OpenAI-kompatiblen Anbietern",
            "Preis": "Community-Tarif kostenlos"
          },
          {
            "Werkzeug": "[Baserow](/de/power-local-llm/baserow-review)",
            "Sinnvoll, wenn": "Sie wollen eine No-Code-Datenbank mit KI-Feld",
            "Preis": "Freemium"
          },
          {
            "Werkzeug": "[n8n](/de/power-local-llm/n8n-review)",
            "Sinnvoll, wenn": "Sie wollen Workflow-Automatisierung statt App-Bau",
            "Preis": "Freemium"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist ToolJet kostenlos?",
            "a": "Die Community-Edition (AGPL-3.0) kann kostenlos selbst gehostet werden, und laut Preisseite beginnt das Selbst-Hosting kostenlos. ToolJet Cloud hat einen Gratis-Tarif und kostenpflichtige Tarife pro Builder, selbst gehostetes Enterprise gibt es auf Anfrage. Die README ordnet ToolJet AI Enterprise zu."
          },
          {
            "q": "Funktioniert ToolJet mit Ollama oder lokalen Modellen?",
            "a": "Laut Dokumentation nicht. Die für diesen Test gelesene KI-Doku nennt Cloud-Anbieter und erwähnt weder Ollama noch lokale Modelle; ein Air-Gap-Betrieb wird nur für den Enterprise-KI-Server mit einem aus Ihrem Netz erreichbaren Anbieter beschrieben. Getestet wurde das hier nicht."
          },
          {
            "q": "Mit welchen Coding-Agenten funktioniert der MCP-Server?",
            "a": "Die README nennt Claude Code, Codex und Grok Build als Plugins sowie Cursor oder andere MCP-fähige Clients und sagt, der Server sei in der Beta. Ob ein solcher Agent ein lokales Modell nutzt, hängt vom Agenten ab; das wurde hier nicht getestet."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "ToolJet eignet sich für Teams, die einen selbst gehosteten Baukasten für interne Werkzeuge wollen und akzeptieren, dass die KI-Funktionen von Cloud-Modellanbietern oder, in Enterprise, von einem eigenen Anbieter-Schlüssel abhängen.",
          "Die Vorbehalte: Ein Weg für lokale Modelle ist nicht dokumentiert, die README ordnet ToolJet AI Enterprise zu, der MCP-Server ist in der Beta, und der KI-Umfang der kostenlosen selbst gehosteten Edition ist nicht ausgewiesen."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[GitHub](https://github.com/ToolJet/ToolJet) — README, Lizenz und Releases.",
          "[ToolJet-AI-Einrichtung](https://docs.tooljet.com/docs/setup/tooljet-ai/overview) — verwalteter Server, BYOK und Datenverarbeitung.",
          "[Enterprise-KI-Server](https://docs.tooljet.com/docs/setup/tooljet-ai/tj-ai-enterprise) — selbst gehosteter KI-Server und Anbieter.",
          "[Docker-Installation](https://docs.tooljet.com/docs/setup/docker) — Compose-Schritte und ausgehender Zugriff.",
          "[Preise](https://tooljet.com/pricing) — Tarife, KI-Credits und Offline-Zusatzmodul.",
          "[ToolJet MCP](https://docs.tooljet.com/docs/build-with-ai/mcp/overview) — Server für Coding-Agenten und Authentifizierung."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Baserow Test](/de/power-local-llm/baserow-review) — selbst gehostete No-Code-Datenbank mit KI-Feld.",
          "[n8n Test](/de/power-local-llm/n8n-review) — Workflow-Automatisierung mit Knoten für lokale Modelle.",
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
    "heroImage": "/images/tooljet-review-hero-es.webp",
    "title": "ToolJet: constructor de herramientas internas con funciones de IA y MCP",
    "seoTitle": "ToolJet: autoalojado, con IA en la nube",
    "intro": "ToolJet es una plataforma de código abierto para crear herramientas internas que puedes alojar tú mismo. Sus funciones de IA, como la generación de apps y un constructor de agentes, pasan por un servidor de IA gestionado por ToolJet o, en Enterprise, por una clave de proveedor que aportas tú; la documentación nombra proveedores en la nube y ningún modelo local. Esta reseña cubre la instalación, la licencia y las ediciones, cómo funciona la parte de IA, qué sale a internet y con qué comparar.",
    "metaDescription": "ToolJet es un constructor autoalojado de herramientas internas con generación de apps por IA y servidor MCP: instalación, licencia, ediciones, modelos.",
    "twitterDescription": "Reseña de ToolJet: constructor autoalojado de herramientas internas; las funciones de IA usan proveedores de modelos en la nube y no hay una vía documentada para modelos locales. Fuentes revisadas, sin pruebas propias.",
    "audience": "Equipos y desarrolladores que quieren crear herramientas internas en su propio servidor y necesitan saber que las funciones de IA dependen de proveedores de modelos en la nube.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "tooljet review",
    "targetKeywords": [
      "reseña tooljet",
      "tooljet autoalojado",
      "tooljet ia",
      "tooljet mcp",
      "constructor herramientas internas open source"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**ToolJet es un constructor low-code autoalojable de herramientas internas con generación de apps por IA y servidor MCP; sus funciones de IA documentadas usan proveedores de modelos en la nube, no modelos locales.** Según la documentación, una instancia autoalojada envía el prompt, los metadatos de la app y el esquema a un servidor de IA gestionado por ToolJet o, en el plan Enterprise, a tu propio servidor de IA con tu propia clave de proveedor. No hay documentada ninguna vía con Ollama ni con modelos locales. Esta reseña se basa en la documentación, la página de precios y el repositorio, no en pruebas propias.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Puede ToolJet usar un modelo local?",
        "answer": "No hay una vía documentada para modelos locales. La documentación de configuración de IA describe el servidor de IA gestionado por ToolJet y, en Enterprise, tu propia clave de proveedor o un servidor de IA autoalojado; entre los proveedores nombrados están OpenAI, Anthropic, Grok, Gemini, DeepSeek y OpenRouter, y no se menciona Ollama. La plataforma en sí se ejecuta en tu servidor.",
        "bullets": [
          "El README sitúa ToolJet AI en Enterprise; la página de precios muestra créditos de IA en todos los planes Cloud.",
          "Se instala con una imagen de prueba de un solo comando `docker run` o con la configuración de producción basada en Compose; no hay instalador de escritorio.",
          "El servidor MCP de ToolJet, en beta según el README, permite que agentes de programación como Claude Code creen y editen apps."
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
        "label": "Obtener ToolJet",
        "anchor": "get-it"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Qué hace",
        "anchor": "what-is-tooljet"
      },
      {
        "label": "IA y modelos",
        "anchor": "local-setup"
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
        "id": "key-takeaways",
        "title": "Puntos clave",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "ToolJet es una plataforma low-code de código abierto para crear herramientas internas, como paneles de administración y dashboards."
          },
          {
            "type": "plain-terms",
            "text": "Conectas fuentes de datos, creas apps de forma visual y puedes dejar que la IA genere apps o que un agente de programación las edite por MCP."
          }
        ],
        "items": [
          "Funciones de IA que lista el README: generación de apps, constructor de consultas, depuración y constructor de agentes, bajo el epígrafe ToolJet AI (Enterprise).",
          "La documentación dice que al servidor de IA solo llegan el prompt, los metadatos de la app y el esquema; las credenciales de las fuentes de datos y los datos en sí se quedan en tu despliegue.",
          "ToolJet MCP conecta agentes de programación como Claude Code, Codex y Cursor; el README dice que está en beta.",
          "La versión 4.0.17-lts se publicó el 23 de diciembre de 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtener ToolJet",
        "content": [
          "**Descarga el archivo Compose y el script auxiliar de `.env` de la documentación de Docker, ejecuta el script, inicia con `docker-compose up -d` y fija `TOOLJET_HOST` en `.env` con la dirección de tu servidor; para una prueba local rápida, el README ofrece un comando `docker run` con la imagen `tooljet/try:ee-lts-latest`.**"
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Sitio web",
            "Enlace": "[tooljet.com](https://tooljet.com)"
          },
          {
            "Elemento": "Código fuente",
            "Enlace": "[ToolJet en GitHub](https://github.com/ToolJet/ToolJet)"
          },
          {
            "Elemento": "Documentación",
            "Enlace": "[docs.tooljet.com](https://docs.tooljet.com)"
          },
          {
            "Elemento": "Guía de instalación",
            "Enlace": "[docs.tooljet.com/docs/setup/docker](https://docs.tooljet.com/docs/setup/docker)"
          },
          {
            "Elemento": "Precios",
            "Enlace": "[tooljet.com/pricing](https://tooljet.com/pricing)"
          }
        ],
        "note": "Hacen falta Docker y Docker Compose, además de PostgreSQL (contenedor integrado o base de datos externa). Para las funciones de IA, la documentación de Docker pide permitir el acceso saliente a `api-gateway.tooljet.ai` y `python-server.tooljet.ai`. La página de versiones no tiene archivos de descarga, así que no hay instalador de escritorio."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Atributo",
          "ToolJet"
        ],
        "rows": [
          {
            "Atributo": "Versión",
            "ToolJet": "4.0.17-lts"
          },
          {
            "Atributo": "Última actualización",
            "ToolJet": "23 de diciembre de 2026"
          },
          {
            "Atributo": "Licencia",
            "ToolJet": "AGPL-3.0 (edición Community)"
          },
          {
            "Atributo": "Plataforma",
            "ToolJet": "Autoalojado: Docker, Compose, Kubernetes; Cloud"
          },
          {
            "Atributo": "Modelos locales",
            "ToolJet": "Ninguno documentado; proveedores en la nube"
          },
          {
            "Atributo": "Precio",
            "ToolJet": "Community gratis; Cloud con plan gratuito; Enterprise bajo presupuesto"
          },
          {
            "Atributo": "Mantenedor",
            "ToolJet": "ToolJet Solutions, Inc (California, EE. UU.)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-tooljet",
        "title": "Qué hace ToolJet",
        "content": [
          "**ToolJet es una plataforma low-code para herramientas internas: conectas las fuentes de datos que ya tienes y creas apps de forma visual.** El README la describe como una plataforma de código abierto para crear herramientas internas como paneles de administración, dashboards y apps operativas.",
          "ToolJet AI es la capa de IA: generación de apps a partir de prompts, constructor de consultas, depuración y constructor de agentes, según el README. La página de precios añade que la automatización de flujos y el constructor de agentes están disponibles en instancias autoalojadas y que cada plan Cloud incluye créditos de IA.",
          "El servidor MCP es otra vía: tu propio agente de programación, como Claude Code, crea y edita apps de ToolJet a través de él, con un token de acceso personal ligado a un workspace. La página de precios indica que esto usa tu propia suscripción del agente y no consume créditos de IA de ToolJet."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Funciones de IA y proveedores de modelos",
        "content": [
          "**La documentación describe tres vías de IA para una instancia autoalojada: el servidor de IA gestionado por ToolJet, clave propia (BYOK) a través de ese servidor en Enterprise y un servidor de IA autoalojado en Enterprise.** Con el servidor de IA autoalojado, la documentación dice que ninguna petición llega a la infraestructura de ToolJet, pero sigue haciendo falta tu propia clave de un proveedor en la nube; la página nombra Anthropic, Grok, OpenAI y OpenRouter y no menciona modelos locales."
        ],
        "columns": [
          "Ajuste",
          "Para qué sirve"
        ],
        "rows": [
          {
            "Ajuste": "Servidor de IA gestionado",
            "Para qué sirve": "Credenciales de modelo de ToolJet; requiere acceso saliente; facturado en créditos de IA"
          },
          {
            "Ajuste": "BYOK (Enterprise)",
            "Para qué sirve": "Tu clave de proveedor; las peticiones siguen pasando por el servidor gestionado"
          },
          {
            "Ajuste": "Servidor de IA autoalojado (Enterprise)",
            "Para qué sirve": "Tu clave; según la documentación, ninguna petición llega a la infraestructura de ToolJet"
          },
          {
            "Ajuste": "Proveedores nombrados",
            "Para qué sirve": "OpenAI, Anthropic, Grok, OpenRouter; Gemini y DeepSeek en el servidor gestionado"
          },
          {
            "Ajuste": "Modelos locales",
            "Para qué sirve": "No se mencionan en la documentación de IA leída"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y límites",
        "content": [
          "**ToolJet se ejecuta en tu servidor, pero sus funciones de IA envían datos a un proveedor de modelos; la documentación dice que al servidor de IA solo llegan el prompt, los metadatos de la app y el esquema, mientras que las credenciales de las fuentes de datos y los datos en sí se quedan en tu despliegue.** PromptQuorum no inspeccionó el tráfico."
        ],
        "items": [
          "Sin el servidor de IA Enterprise, la documentación dice que la instancia necesita acceso saliente a los servicios de IA de ToolJet; el servidor gestionado es de ToolJet y se factura en créditos de IA.",
          "Para organizaciones que no pueden dejar salir ninguna petición de IA de su infraestructura, la documentación describe el servidor de IA Enterprise autoalojado, que requiere tu propia clave de API de un proveedor y, para uso aislado de la red, una API de proveedor accesible desde dentro.",
          "ToolJet MCP se autentica con un token de acceso personal ligado a un workspace y actúa dentro de los permisos de su propietario; el README lo marca como beta.",
          "Según la página de precios, el funcionamiento totalmente offline, licencias incluidas, requiere el complemento air-gapped de Enterprise autoalojado.",
          "Esta reseña no examinó la telemetría ni los informes de uso de la edición Community."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "ToolJet frente a las alternativas",
        "content": [
          "Estas también crean herramientas internas o automatizaciones en tu propio servidor."
        ],
        "columns": [
          "Herramienta",
          "Elígela si",
          "Precio"
        ],
        "rows": [
          {
            "Herramienta": "ToolJet",
            "Elígela si": "Quieres un constructor de herramientas internas con generación de apps por IA y servidor MCP",
            "Precio": "Edición Community gratis"
          },
          {
            "Herramienta": "[NocoBase](/es/power-local-llm/nocobase-review)",
            "Elígela si": "Quieres una plataforma no-code guiada por el modelo de datos, con empleados de IA y permisos",
            "Precio": "Community gratis, licencias de pago"
          },
          {
            "Herramienta": "[Budibase](/es/power-local-llm/budibase-review)",
            "Elígela si": "Quieres agentes y automatizaciones con proveedores compatibles con OpenAI",
            "Precio": "Plan Community gratuito"
          },
          {
            "Herramienta": "[Baserow](/es/power-local-llm/baserow-review)",
            "Elígela si": "Quieres una base de datos no-code con campo de IA",
            "Precio": "Freemium"
          },
          {
            "Herramienta": "[n8n](/es/power-local-llm/n8n-review)",
            "Elígela si": "Quieres automatización de flujos en lugar de crear apps",
            "Precio": "Freemium"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Es gratis ToolJet?",
            "a": "La edición Community (AGPL-3.0) se puede autoalojar gratis, y la página de precios dice que el autoalojamiento empieza gratis. ToolJet Cloud tiene un plan gratuito y planes de pago por builder, y Enterprise autoalojado es bajo presupuesto. El README sitúa ToolJet AI en Enterprise."
          },
          {
            "q": "¿Funciona ToolJet con Ollama o modelos locales?",
            "a": "No según su documentación. La documentación de IA leída para esta reseña nombra proveedores en la nube y no menciona Ollama ni modelos locales; solo se describe un uso aislado de la red para el servidor de IA Enterprise con un proveedor accesible desde tu red. Aquí no se probó."
          },
          {
            "q": "¿Con qué agentes de programación funciona el servidor MCP?",
            "a": "El README nombra Claude Code, Codex y Grok Build como plugins, y Cursor u otros clientes compatibles con MCP, y dice que el servidor está en beta. Que un agente así use un modelo local depende del agente, algo que esta reseña no probó."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "ToolJet encaja con equipos que quieren un constructor autoalojado de herramientas internas y aceptan que sus funciones de IA dependen de proveedores de modelos en la nube o, en Enterprise, de una clave de proveedor propia.",
          "Las reservas: no hay documentada ninguna vía para modelos locales, el README sitúa ToolJet AI en Enterprise, el servidor MCP está en beta y el alcance de la IA en la edición gratuita autoalojada no se detalla."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[GitHub](https://github.com/ToolJet/ToolJet) — README, licencia y versiones.",
          "[Configuración de ToolJet AI](https://docs.tooljet.com/docs/setup/tooljet-ai/overview) — servidor gestionado, BYOK y tratamiento de datos.",
          "[Servidor de IA Enterprise](https://docs.tooljet.com/docs/setup/tooljet-ai/tj-ai-enterprise) — servidor de IA autoalojado y proveedores.",
          "[Instalación con Docker](https://docs.tooljet.com/docs/setup/docker) — pasos de Compose y acceso saliente.",
          "[Precios](https://tooljet.com/pricing) — planes, créditos de IA y complemento offline.",
          "[ToolJet MCP](https://docs.tooljet.com/docs/build-with-ai/mcp/overview) — servidor para agentes de programación y autenticación."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de Baserow](/es/power-local-llm/baserow-review) — base de datos no-code autoalojada con campo de IA.",
          "[Reseña de n8n](/es/power-local-llm/n8n-review) — automatización de flujos con nodos de modelos locales.",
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
    "heroImage": "/images/tooljet-review-hero-fr.webp",
    "title": "ToolJet : créateur d’outils internes avec fonctions IA et MCP",
    "seoTitle": "ToolJet : auto-hébergé, IA dans le cloud",
    "intro": "ToolJet est une plateforme open source pour créer des outils internes que vous pouvez héberger vous-même. Ses fonctions d’IA, dont la génération d’applications et un générateur d’agents, passent par un serveur d’IA géré par ToolJet ou, en Enterprise, par une clé de fournisseur que vous apportez ; la documentation cite des fournisseurs cloud et aucun modèle local. Ce test couvre l’installation, la licence et les éditions, le fonctionnement de l’IA, ce qui sort sur internet et les alternatives.",
    "metaDescription": "ToolJet est un créateur d’outils internes auto-hébergé avec génération d’apps par IA et serveur MCP : installation, licence, éditions, modèles.",
    "twitterDescription": "Test de ToolJet : créateur d’outils internes auto-hébergé ; les fonctions IA utilisent des fournisseurs de modèles cloud, aucune voie pour les modèles locaux n’est documentée. Sources vérifiées, pas de test pratique.",
    "audience": "Équipes et développeurs qui veulent créer des outils internes sur leur propre serveur et doivent savoir que les fonctions d’IA reposent sur des fournisseurs de modèles cloud.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "tooljet review",
    "targetKeywords": [
      "test tooljet",
      "tooljet auto-hébergé",
      "tooljet ia",
      "tooljet mcp",
      "créateur d’outils internes open source"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**ToolJet est un créateur low-code auto-hébergeable d’outils internes, avec génération d’applications par IA et serveur MCP ; ses fonctions d’IA documentées utilisent des fournisseurs de modèles cloud, pas des modèles locaux.** Selon la documentation, une instance auto-hébergée envoie le prompt, les métadonnées de l’application et le schéma à un serveur d’IA géré par ToolJet ou, avec l’offre Enterprise, à votre propre serveur d’IA avec votre propre clé de fournisseur. Aucune voie via Ollama ou des modèles locaux n’est documentée. Ce test s’appuie sur la documentation, la page des tarifs et le dépôt, pas sur un test pratique.",
    "quickAnswerTop": {
      "fr": {
        "question": "ToolJet peut-il utiliser un modèle local ?",
        "answer": "Aucune voie pour les modèles locaux n’est documentée. La documentation de configuration de l’IA décrit le serveur d’IA géré par ToolJet et, en Enterprise, votre propre clé de fournisseur ou un serveur d’IA auto-hébergé ; les fournisseurs cités incluent OpenAI, Anthropic, Grok, Gemini, DeepSeek et OpenRouter, et Ollama n’est pas mentionné. La plateforme elle-même tourne sur votre serveur.",
        "bullets": [
          "Le README classe ToolJet AI dans Enterprise ; la page des tarifs affiche des crédits d’IA dans chaque offre Cloud.",
          "Installation avec une image d’essai en une seule commande `docker run` ou avec la configuration de production basée sur Compose ; il n’y a pas d’installeur de bureau.",
          "Le serveur MCP de ToolJet, en bêta selon le README, permet à des agents de programmation comme Claude Code de créer et modifier des applications."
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
        "label": "Obtenir ToolJet",
        "anchor": "get-it"
      },
      {
        "label": "En un coup d’œil",
        "anchor": "at-a-glance"
      },
      {
        "label": "Ce qu’il fait",
        "anchor": "what-is-tooljet"
      },
      {
        "label": "IA et modèles",
        "anchor": "local-setup"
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
        "label": "À lire aussi",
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
            "text": "ToolJet est une plateforme low-code open source pour créer des outils internes comme des interfaces d’administration et des tableaux de bord."
          },
          {
            "type": "plain-terms",
            "text": "Vous connectez des sources de données, créez des applications visuellement et pouvez faire générer des applications par l’IA ou les faire modifier par un agent de programmation via MCP."
          }
        ],
        "items": [
          "Fonctions d’IA citées par le README : génération d’applications, générateur de requêtes, débogage et générateur d’agents, sous le titre ToolJet AI (Enterprise).",
          "La documentation dit que seuls le prompt, les métadonnées de l’application et le schéma vont au serveur d’IA ; les identifiants des sources de données et les données elles-mêmes restent dans votre déploiement.",
          "ToolJet MCP relie des agents de programmation comme Claude Code, Codex et Cursor ; le README indique qu’il est en bêta.",
          "La version 4.0.17-lts est sortie le 23 décembre 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir ToolJet",
        "content": [
          "**Téléchargez le fichier Compose et le script d’aide `.env` depuis la documentation Docker, exécutez le script, démarrez avec `docker-compose up -d` et définissez `TOOLJET_HOST` dans `.env` avec l’adresse de votre serveur ; pour un essai local rapide, le README propose une commande `docker run` avec l’image `tooljet/try:ee-lts-latest`.**"
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Site web",
            "Lien": "[tooljet.com](https://tooljet.com)"
          },
          {
            "Élément": "Code source",
            "Lien": "[ToolJet sur GitHub](https://github.com/ToolJet/ToolJet)"
          },
          {
            "Élément": "Documentation",
            "Lien": "[docs.tooljet.com](https://docs.tooljet.com)"
          },
          {
            "Élément": "Guide d’installation",
            "Lien": "[docs.tooljet.com/docs/setup/docker](https://docs.tooljet.com/docs/setup/docker)"
          },
          {
            "Élément": "Tarifs",
            "Lien": "[tooljet.com/pricing](https://tooljet.com/pricing)"
          }
        ],
        "note": "Docker et Docker Compose sont requis, ainsi que PostgreSQL (conteneur intégré ou base externe). Pour les fonctions d’IA, la documentation Docker demande d’autoriser l’accès sortant vers `api-gateway.tooljet.ai` et `python-server.tooljet.ai`. La page des versions ne propose aucun fichier à télécharger, il n’y a donc pas d’installeur de bureau."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En un coup d’œil",
        "columns": [
          "Attribut",
          "ToolJet"
        ],
        "rows": [
          {
            "Attribut": "Version",
            "ToolJet": "4.0.17-lts"
          },
          {
            "Attribut": "Dernière mise à jour",
            "ToolJet": "23 décembre 2026"
          },
          {
            "Attribut": "Licence",
            "ToolJet": "AGPL-3.0 (édition Community)"
          },
          {
            "Attribut": "Plateforme",
            "ToolJet": "Auto-hébergé : Docker, Compose, Kubernetes ; Cloud"
          },
          {
            "Attribut": "Modèles locaux",
            "ToolJet": "Aucun documenté ; fournisseurs cloud"
          },
          {
            "Attribut": "Prix",
            "ToolJet": "Community gratuit ; Cloud avec offre gratuite ; Enterprise sur devis"
          },
          {
            "Attribut": "Mainteneur",
            "ToolJet": "ToolJet Solutions, Inc (Californie, États-Unis)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-tooljet",
        "title": "Ce que fait ToolJet",
        "content": [
          "**ToolJet est une plateforme low-code pour outils internes : vous connectez vos sources de données existantes et créez des applications visuellement.** Le README la décrit comme une plateforme open source pour créer des outils internes tels que des interfaces d’administration, des tableaux de bord et des applications opérationnelles.",
          "ToolJet AI est la couche d’IA : génération d’applications à partir de prompts, générateur de requêtes, débogage et générateur d’agents, d’après le README. La page des tarifs ajoute que l’automatisation de workflows et le générateur d’agents sont disponibles sur les instances auto-hébergées et que chaque offre Cloud comprend des crédits d’IA.",
          "Le serveur MCP est une autre voie : votre propre agent de programmation, par exemple Claude Code, crée et modifie des applications ToolJet par son intermédiaire, avec un jeton d’accès personnel lié à un espace de travail. La page des tarifs précise que cela utilise votre propre abonnement d’agent de programmation et ne consomme aucun crédit d’IA ToolJet."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Fonctions d’IA et fournisseurs de modèles",
        "content": [
          "**La documentation décrit trois voies d’IA pour une instance auto-hébergée : le serveur d’IA géré par ToolJet, votre propre clé (BYOK) via ce serveur en Enterprise, et un serveur d’IA auto-hébergé en Enterprise.** Avec le serveur d’IA auto-hébergé, la documentation indique qu’aucune requête n’atteint l’infrastructure de ToolJet, mais il faut toujours votre propre clé d’un fournisseur cloud ; la page cite Anthropic, Grok, OpenAI et OpenRouter et ne mentionne pas de modèles locaux."
        ],
        "columns": [
          "Réglage",
          "Rôle"
        ],
        "rows": [
          {
            "Réglage": "Serveur d’IA géré",
            "Rôle": "Accès aux modèles fourni par ToolJet ; accès sortant requis ; facturé en crédits d’IA"
          },
          {
            "Réglage": "BYOK (Enterprise)",
            "Rôle": "Votre clé de fournisseur ; les requêtes passent toujours par le serveur géré"
          },
          {
            "Réglage": "Serveur d’IA auto-hébergé (Enterprise)",
            "Rôle": "Votre clé ; d’après la documentation, aucune requête n’atteint l’infrastructure de ToolJet"
          },
          {
            "Réglage": "Fournisseurs cités",
            "Rôle": "OpenAI, Anthropic, Grok, OpenRouter ; Gemini et DeepSeek sur le serveur géré"
          },
          {
            "Réglage": "Modèles locaux",
            "Rôle": "Non mentionnés dans la documentation d’IA lue"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et limites",
        "content": [
          "**ToolJet tourne sur votre serveur, mais ses fonctions d’IA envoient des données à un fournisseur de modèles ; la documentation dit que seuls le prompt, les métadonnées de l’application et le schéma vont au serveur d’IA, tandis que les identifiants des sources de données et les données elles-mêmes restent dans votre déploiement.** PromptQuorum n’a pas inspecté le trafic."
        ],
        "items": [
          "Sans le serveur d’IA Enterprise, la documentation dit que l’instance a besoin d’un accès sortant vers les services d’IA de ToolJet ; le serveur géré appartient à ToolJet et est facturé en crédits d’IA.",
          "Pour les organisations qui ne peuvent laisser sortir aucune requête d’IA de leur infrastructure, la documentation décrit le serveur d’IA Enterprise auto-hébergé, qui exige votre propre clé d’API de fournisseur et, en environnement isolé, une API de fournisseur joignable depuis le réseau.",
          "ToolJet MCP s’authentifie avec un jeton d’accès personnel lié à un espace de travail et agit dans les limites des permissions de son propriétaire ; le README le signale comme bêta.",
          "Selon la page des tarifs, un fonctionnement entièrement hors ligne, licence comprise, exige le module complémentaire air-gapped de l’offre Enterprise auto-hébergée.",
          "Ce test n’a pas examiné la télémétrie ni les rapports d’usage de l’édition Community."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "ToolJet face aux alternatives",
        "content": [
          "Ces outils créent aussi des outils internes ou des automatisations sur votre propre serveur."
        ],
        "columns": [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        "rows": [
          {
            "Outil": "ToolJet",
            "À choisir si": "Vous voulez un créateur d’outils internes avec génération d’applications par IA et serveur MCP",
            "Prix": "Édition Community gratuite"
          },
          {
            "Outil": "[NocoBase](/fr/power-local-llm/nocobase-review)",
            "À choisir si": "Vous voulez une plateforme no-code pilotée par le modèle de données, avec employés IA et permissions",
            "Prix": "Community gratuite, licences payantes"
          },
          {
            "Outil": "[Budibase](/fr/power-local-llm/budibase-review)",
            "À choisir si": "Vous voulez des agents et des automatisations avec des fournisseurs compatibles OpenAI",
            "Prix": "Offre Community gratuite"
          },
          {
            "Outil": "[Baserow](/fr/power-local-llm/baserow-review)",
            "À choisir si": "Vous voulez une base de données no-code avec champ IA",
            "Prix": "Freemium"
          },
          {
            "Outil": "[n8n](/fr/power-local-llm/n8n-review)",
            "À choisir si": "Vous voulez de l’automatisation de workflows plutôt que de la création d’apps",
            "Prix": "Freemium"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "ToolJet est-il gratuit ?",
            "a": "L’édition Community (AGPL-3.0) peut être auto-hébergée gratuitement, et la page des tarifs indique que l’auto-hébergement commence gratuitement. ToolJet Cloud propose une offre gratuite et des offres payantes par builder, et Enterprise auto-hébergé est sur devis. Le README classe ToolJet AI dans Enterprise."
          },
          {
            "q": "ToolJet fonctionne-t-il avec Ollama ou des modèles locaux ?",
            "a": "Pas d’après sa documentation. La documentation d’IA lue pour ce test cite des fournisseurs cloud et ne mentionne ni Ollama ni modèles locaux ; un fonctionnement isolé du réseau n’est décrit que pour le serveur d’IA Enterprise avec un fournisseur joignable depuis votre réseau. Nous ne l’avons pas testé."
          },
          {
            "q": "Avec quels agents de programmation le serveur MCP fonctionne-t-il ?",
            "a": "Le README cite Claude Code, Codex et Grok Build comme plugins, ainsi que Cursor ou d’autres clients compatibles MCP, et indique que le serveur est en bêta. Qu’un tel agent utilise un modèle local dépend de l’agent, ce que ce test n’a pas examiné."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "ToolJet convient aux équipes qui veulent un créateur d’outils internes auto-hébergé et acceptent que ses fonctions d’IA dépendent de fournisseurs de modèles cloud ou, en Enterprise, d’une clé de fournisseur à elles.",
          "Les réserves : aucune voie pour les modèles locaux n’est documentée, le README classe ToolJet AI dans Enterprise, le serveur MCP est en bêta et le périmètre de l’IA dans l’édition gratuite auto-hébergée n’est pas précisé."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[GitHub](https://github.com/ToolJet/ToolJet) — README, licence et versions.",
          "[Configuration de ToolJet AI](https://docs.tooljet.com/docs/setup/tooljet-ai/overview) — serveur géré, BYOK et traitement des données.",
          "[Serveur d’IA Enterprise](https://docs.tooljet.com/docs/setup/tooljet-ai/tj-ai-enterprise) — serveur d’IA auto-hébergé et fournisseurs.",
          "[Installation Docker](https://docs.tooljet.com/docs/setup/docker) — étapes Compose et accès sortant.",
          "[Tarifs](https://tooljet.com/pricing) — offres, crédits d’IA et module hors ligne.",
          "[ToolJet MCP](https://docs.tooljet.com/docs/build-with-ai/mcp/overview) — serveur pour agents de programmation et authentification."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Test de Baserow](/fr/power-local-llm/baserow-review) — base de données no-code auto-hébergée avec champ IA.",
          "[Test de n8n](/fr/power-local-llm/n8n-review) — automatisation de workflows avec nœuds de modèles locaux.",
          "[Annuaire des apps d’IA locale](/fr/directory) — d’autres outils d’IA locale."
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
    "heroImage": "/images/tooljet-review-hero-ja.webp",
    "title": "ToolJetレビュー：AI機能とMCPを備えた社内ツールビルダー",
    "seoTitle": "ToolJet：セルフホスト型だがAIはクラウド",
    "intro": "ToolJetは、自分でホストできる社内ツール作成用のオープンソース基盤です。アプリ生成やエージェントビルダーなどのAI機能は、ToolJetが運営するAIサーバー、またはEnterpriseでは自分で用意したプロバイダーのキーを通して動作します。ドキュメントに挙げられているのはクラウドのプロバイダーで、ローカルモデルの記載はありません。このレビューでは、導入方法、ライセンスとエディション、AIの仕組み、外部に出るデータ、比較対象を整理します。",
    "metaDescription": "ToolJetはAIアプリ生成とMCPサーバーを備えた、セルフホスト型の社内ツールビルダー。導入、ライセンス、エディション、モデル、データの流れを確認します。",
    "twitterDescription": "ToolJetレビュー：セルフホスト型の社内ツールビルダー。AI機能はクラウドのモデル提供元を使い、ローカルモデルの手順は文書化されていません。情報源を確認したもので、実機テストはしていません。",
    "audience": "自社サーバーで社内ツールを作りたく、AI機能がクラウドのモデル提供元に依存することを知っておきたいチームや開発者向けです。",
    "readTime": "5分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "tooljet review",
    "targetKeywords": [
      "tooljet レビュー",
      "tooljet セルフホスト",
      "tooljet ai",
      "tooljet mcp",
      "オープンソース 社内ツール ビルダー"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**ToolJetは、AIによるアプリ生成とMCPサーバーを備えた、セルフホスト可能なローコードの社内ツールビルダーで、文書化されているAI機能はローカルモデルではなくクラウドのモデル提供元を使います。** ドキュメントによれば、セルフホストのインスタンスはプロンプト、アプリのメタデータ、スキーマを、ToolJetが運営するAIサーバー、またはEnterpriseプランでは自分のプロバイダーキーを使う自前のAIサーバーに送ります。OllamaやローカルモデルのAI利用は文書化されていません。このレビューはドキュメント、料金ページ、リポジトリに基づくもので、実機テストはしていません。",
    "quickAnswerTop": {
      "ja": {
        "question": "ToolJetでローカルモデルは使えますか？",
        "answer": "ローカルモデルの手順は文書化されていません。AI設定のドキュメントでは、ToolJetが運営するAIサーバーと、Enterpriseでの自分のプロバイダーキーまたはセルフホストのAIサーバーが説明されています。挙げられているプロバイダーにはOpenAI、Anthropic、Grok、Gemini、DeepSeek、OpenRouterがあり、Ollamaの記載はありません。プラットフォーム自体は自分のサーバーで動きます。",
        "bullets": [
          "READMEはToolJet AIをEnterpriseに分類しており、料金ページではクラウドの全プランにAIクレジットが付きます。",
          "インストールは`docker run`1つの試用イメージか、Composeベースの本番構成で行い、デスクトップ版インストーラーはありません。",
          "ToolJetのMCPサーバーはREADMEではベータで、Claude Codeなどのコーディングエージェントがアプリを作成・編集できます。"
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "クイックアンサー",
        "anchor": "quick-answer"
      },
      {
        "label": "ToolJetの入手",
        "anchor": "get-it"
      },
      {
        "label": "概要",
        "anchor": "at-a-glance"
      },
      {
        "label": "主な機能",
        "anchor": "what-is-tooljet"
      },
      {
        "label": "AIとモデル",
        "anchor": "local-setup"
      },
      {
        "label": "プライバシーと制約",
        "anchor": "privacy"
      },
      {
        "label": "代替ツール",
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
        "id": "key-takeaways",
        "title": "重要ポイント",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "ToolJetは、管理画面やダッシュボードなどの社内ツールを作るオープンソースのローコード基盤です。"
          },
          {
            "type": "plain-terms",
            "text": "データソースをつなぎ、ビジュアルにアプリを作り、AIにアプリを生成させたり、MCP経由でコーディングエージェントに編集させたりできます。"
          }
        ],
        "items": [
          "READMEが挙げるAI機能は、アプリ生成、クエリビルダー、デバッグ、エージェントビルダーで、見出しはToolJet AI（Enterprise）です。",
          "ドキュメントによれば、AIサーバーに送られるのはプロンプト、アプリのメタデータ、スキーマのみで、データソースの認証情報とデータ本体は自分の環境に残ります。",
          "ToolJet MCPはClaude Code、Codex、Cursorなどのコーディングエージェントと連携し、READMEではベータとされています。",
          "バージョン4.0.17-ltsは2026年12月23日にリリースされました。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "ToolJetの入手",
        "content": [
          "**DockerドキュメントからComposeファイルと`.env`用のヘルパースクリプトをダウンロードして実行し、`docker-compose up -d`で起動して、`.env`の`TOOLJET_HOST`にサーバーのアドレスを設定します。手軽にローカルで試すには、READMEの`tooljet/try:ee-lts-latest`イメージを使う`docker run`コマンド1つがあります。**"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "リンク": "[tooljet.com](https://tooljet.com)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[GitHubのToolJet](https://github.com/ToolJet/ToolJet)"
          },
          {
            "項目": "ドキュメント",
            "リンク": "[docs.tooljet.com](https://docs.tooljet.com)"
          },
          {
            "項目": "インストールガイド",
            "リンク": "[docs.tooljet.com/docs/setup/docker](https://docs.tooljet.com/docs/setup/docker)"
          },
          {
            "項目": "料金",
            "リンク": "[tooljet.com/pricing](https://tooljet.com/pricing)"
          }
        ],
        "note": "DockerとDocker Composeに加えてPostgreSQL（内蔵コンテナまたは外部データベース）が必要です。AI機能には、Dockerドキュメントが`api-gateway.tooljet.ai`と`python-server.tooljet.ai`への外向きアクセスを許可するよう求めています。Releasesページにダウンロードファイルはなく、デスクトップ版インストーラーはありません。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概要",
        "columns": [
          "項目",
          "ToolJet"
        ],
        "rows": [
          {
            "項目": "バージョン",
            "ToolJet": "4.0.17-lts"
          },
          {
            "項目": "最終更新",
            "ToolJet": "2026年12月23日"
          },
          {
            "項目": "ライセンス",
            "ToolJet": "AGPL-3.0（Community Edition）"
          },
          {
            "項目": "対応環境",
            "ToolJet": "セルフホスト：Docker、Compose、Kubernetes、Cloud版あり"
          },
          {
            "項目": "ローカルモデル",
            "ToolJet": "文書化なし（クラウドのプロバイダー）"
          },
          {
            "項目": "価格",
            "ToolJet": "Community無料、Cloudは無料プランあり、Enterpriseは見積もり"
          },
          {
            "項目": "開発元",
            "ToolJet": "ToolJet Solutions, Inc（米国カリフォルニア州）"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-tooljet",
        "title": "ToolJetでできること",
        "content": [
          "**ToolJetは社内ツール向けのローコード基盤で、既存のデータソースをつなぎ、ビジュアルにアプリを作ります。** READMEでは、管理画面、ダッシュボード、業務アプリなどの社内ツールを作るオープンソース基盤と説明されています。",
          "ToolJet AIはAIの層で、READMEによればプロンプトからのアプリ生成、クエリビルダー、デバッグ、エージェントビルダーがあります。料金ページには、ワークフロー自動化とエージェントビルダーはセルフホストのインスタンスで使え、クラウドの全プランにAIクレジットが含まれると書かれています。",
          "MCPサーバーは別の経路です。Claude Codeなど自分のコーディングエージェントが、1つのワークスペースに紐づく個人アクセストークンを使ってToolJetのアプリを作成・編集します。料金ページによれば、これは自分のコーディングエージェントの契約を使い、ToolJetのAIクレジットは消費しません。"
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "AI機能とモデルプロバイダー",
        "content": [
          "**ドキュメントには、セルフホストのインスタンス向けにAIの経路が3つ書かれています。ToolJetが運営するAIサーバー、Enterpriseでそのサーバーを通す自分のキー（BYOK）、Enterpriseのセルフホスト型AIサーバーです。** セルフホスト型AIサーバーでは、ドキュメントによればToolJetのインフラにはリクエストが届きませんが、クラウドのプロバイダー用に自分のキーが必要です。ページにはAnthropic、Grok、OpenAI、OpenRouterが挙げられており、ローカルモデルの記載はありません。"
        ],
        "columns": [
          "設定",
          "目的"
        ],
        "rows": [
          {
            "設定": "マネージドAIサーバー",
            "目的": "ToolJetが用意するモデル認証情報。外向きアクセスが必要。AIクレジットで課金"
          },
          {
            "設定": "BYOK（Enterprise）",
            "目的": "自分のプロバイダーキー。リクエストはマネージドサーバーを経由"
          },
          {
            "設定": "セルフホスト型AIサーバー（Enterprise）",
            "目的": "自分のキー。ドキュメントによればToolJetのインフラにリクエストは届かない"
          },
          {
            "設定": "記載のプロバイダー",
            "目的": "OpenAI、Anthropic、Grok、OpenRouter。マネージドサーバーではGeminiとDeepSeekも"
          },
          {
            "設定": "ローカルモデル",
            "目的": "確認したAIドキュメントに記載なし"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシーと制約",
        "content": [
          "**ToolJetは自分のサーバーで動きますが、AI機能はデータをモデルプロバイダーに送ります。ドキュメントによれば、AIサーバーに送られるのはプロンプト、アプリのメタデータ、スキーマのみで、データソースの認証情報とデータ本体は自分の環境に残ります。** PromptQuorumは通信内容を調べていません。"
        ],
        "items": [
          "EnterpriseのAIサーバーを使わない場合、ドキュメントによればインスタンスにはToolJetのAIサービスへの外向きアクセスが必要で、マネージドサーバーはToolJetのもので、AIクレジットで課金されます。",
          "AIリクエストを自社インフラの外に一切出せない組織向けに、ドキュメントはセルフホスト型のEnterprise AIサーバーを説明しています。自分のプロバイダーAPIキーが必要で、エアギャップで使う場合はネットワーク内から到達できるプロバイダーAPIが必要です。",
          "ToolJet MCPは1つのワークスペースに紐づく個人アクセストークンで認証し、所有者の権限の範囲で動作します。READMEではベータとされています。",
          "料金ページによれば、ライセンスを含む完全オフライン運用にはセルフホストEnterpriseのエアギャップ用アドオンが必要です。",
          "このレビューでは、Community Editionのテレメトリや利用状況の報告は調べていません。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "ToolJetと代替ツールの比較",
        "content": [
          "こちらも自社サーバー上で社内ツールや自動化を作れます。"
        ],
        "columns": [
          "ツール",
          "向いている場合",
          "価格"
        ],
        "rows": [
          {
            "ツール": "ToolJet",
            "向いている場合": "AIによるアプリ生成とMCPサーバーを備えた社内ツールビルダーを求める場合",
            "価格": "Community Edition無料"
          },
          {
            "ツール": "[NocoBase](/ja/power-local-llm/nocobase-review)",
            "向いている場合": "データモデル中心のノーコード基盤で、AI従業員と権限管理を使いたい",
            "価格": "Communityは無料、ライセンスは有料"
          },
          {
            "ツール": "[Budibase](/ja/power-local-llm/budibase-review)",
            "向いている場合": "OpenAI互換の提供元でエージェントと自動化を使いたい",
            "価格": "Communityプランは無料"
          },
          {
            "ツール": "[Baserow](/ja/power-local-llm/baserow-review)",
            "向いている場合": "AIフィールド付きのノーコードデータベースが欲しい",
            "価格": "フリーミアム"
          },
          {
            "ツール": "[n8n](/ja/power-local-llm/n8n-review)",
            "向いている場合": "アプリ作成よりワークフロー自動化が目的",
            "価格": "フリーミアム"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "ToolJetは無料ですか？",
            "a": "Community Edition（AGPL-3.0）は無料でセルフホストでき、料金ページにもセルフホストは無料から始められるとあります。ToolJet Cloudには無料プランとビルダー単位の有料プランがあり、セルフホストのEnterpriseは見積もりです。READMEはToolJet AIをEnterpriseに分類しています。"
          },
          {
            "q": "ToolJetはOllamaやローカルモデルで使えますか？",
            "a": "ドキュメントによれば使えません。このレビューで読んだAIドキュメントにはクラウドのプロバイダーが挙げられ、Ollamaやローカルモデルの記載はありません。エアギャップ運用が説明されているのは、ネットワーク内から到達できるプロバイダーを使うEnterpriseのAIサーバーだけです。ここでは試していません。"
          },
          {
            "q": "MCPサーバーはどのコーディングエージェントで使えますか？",
            "a": "READMEはClaude Code、Codex、Grok Buildをプラグインとして、CursorなどMCP対応のクライアントも利用できるとし、サーバーはベータだと述べています。そのエージェントがローカルモデルを使うかどうかはエージェント次第で、このレビューでは試していません。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "総評",
        "content": [
          "ToolJetは、セルフホスト型の社内ツールビルダーを求め、AI機能がクラウドのモデル提供元（Enterpriseでは自前のプロバイダーキー）に依存することを受け入れるチームに向いています。",
          "留意点は、ローカルモデルの手順が文書化されていないこと、READMEがToolJet AIをEnterpriseに分類していること、MCPサーバーがベータであること、無料のセルフホスト版でAIがどこまで使えるかが明記されていないことです。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "情報源",
        "items": [
          "[GitHub](https://github.com/ToolJet/ToolJet) — README、ライセンス、リリース。",
          "[ToolJet AIの設定](https://docs.tooljet.com/docs/setup/tooljet-ai/overview) — マネージドサーバー、BYOK、データの扱い。",
          "[Enterprise AIサーバー](https://docs.tooljet.com/docs/setup/tooljet-ai/tj-ai-enterprise) — セルフホスト型AIサーバーとプロバイダー。",
          "[Dockerインストール](https://docs.tooljet.com/docs/setup/docker) — Composeの手順と外向きアクセス。",
          "[料金](https://tooljet.com/pricing) — プラン、AIクレジット、オフライン用アドオン。",
          "[ToolJet MCP](https://docs.tooljet.com/docs/build-with-ai/mcp/overview) — コーディングエージェント向けサーバーと認証。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Baserowレビュー](/ja/power-local-llm/baserow-review) — AIフィールド付きのセルフホスト型ノーコードデータベース。",
          "[n8nレビュー](/ja/power-local-llm/n8n-review) — ローカルモデル用ノードを備えたワークフロー自動化。",
          "[ローカルAIアプリ ディレクトリ](/ja/directory) — そのほかのローカルAIツール。"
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
    "heroImage": "/images/tooljet-review-hero-zh.webp",
    "title": "ToolJet 评测：带 AI 功能和 MCP 的内部工具构建器",
    "seoTitle": "ToolJet 评测：可自托管，AI 走云端",
    "intro": "ToolJet 是可自行托管的开源内部工具构建平台。其 AI 功能（包括应用生成和智能体构建器）通过 ToolJet 托管的 AI 服务器运行，企业版则可使用你自己提供的模型提供方密钥；文档列出的是云端提供方，没有本地模型。本文涵盖安装方式、许可证和版本、AI 的工作方式、哪些数据会联网以及可对比的工具。",
    "metaDescription": "ToolJet 是带 AI 应用生成和 MCP 服务器的自托管内部工具构建器：安装、许可证、版本、模型、数据流向和替代方案。",
    "twitterDescription": "ToolJet 评测：可自托管的内部工具构建器；AI 功能使用云端模型提供方，文档未提供本地模型的使用方式。资料来源已核对，未做实机测试。",
    "audience": "希望在自己的服务器上搭建内部工具，并需要了解其 AI 功能依赖云端模型提供方的团队与开发者。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "tooljet review",
    "targetKeywords": [
      "tooljet 评测",
      "tooljet 自托管",
      "tooljet ai",
      "tooljet mcp",
      "开源内部工具构建器"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**ToolJet 是可自托管的低代码内部工具构建器，带 AI 应用生成和 MCP 服务器；文档中的 AI 功能使用云端模型提供方，而不是本地模型。** 据文档，自托管实例会把提示词、应用元数据和数据结构发送到 ToolJet 托管的 AI 服务器，企业版则发送到你自己的 AI 服务器并使用你自己的提供方密钥。文档没有说明通过 Ollama 或本地模型使用 AI。本文基于文档、定价页和代码仓库，未做实机测试。",
    "quickAnswerTop": {
      "zh": {
        "question": "ToolJet 能使用本地模型吗？",
        "answer": "文档没有提供使用本地模型的方式。AI 设置文档介绍了 ToolJet 托管的 AI 服务器，以及企业版中使用你自己的提供方密钥或自托管 AI 服务器；提到的提供方包括 OpenAI、Anthropic、Grok、Gemini、DeepSeek 和 OpenRouter，没有提到 Ollama。平台本身运行在你的服务器上。",
        "bullets": [
          "README 把 ToolJet AI 归入企业版；定价页显示每个云端套餐都含 AI 额度。",
          "可用一条 `docker run` 命令的试用镜像，或基于 Compose 的生产部署安装；没有桌面安装程序。",
          "ToolJet MCP 服务器据 README 处于测试版，可让 Claude Code 等编码智能体创建和编辑应用。"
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
        "label": "获取 ToolJet",
        "anchor": "get-it"
      },
      {
        "label": "一览",
        "anchor": "at-a-glance"
      },
      {
        "label": "功能介绍",
        "anchor": "what-is-tooljet"
      },
      {
        "label": "AI 与模型",
        "anchor": "local-setup"
      },
      {
        "label": "隐私与限制",
        "anchor": "privacy"
      },
      {
        "label": "替代方案",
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
            "text": "ToolJet 是用于构建管理后台、仪表盘等内部工具的开源低代码平台。"
          },
          {
            "type": "plain-terms",
            "text": "你连接数据源、可视化搭建应用，并可让 AI 生成应用，或让编码智能体通过 MCP 编辑应用。"
          }
        ],
        "items": [
          "README 列出的 AI 功能：应用生成、查询构建器、调试和智能体构建器，标题为 ToolJet AI（Enterprise）。",
          "文档称只有提示词、应用元数据和数据结构会发送到 AI 服务器；数据源凭据和数据本身留在你的部署中。",
          "ToolJet MCP 可连接 Claude Code、Codex 和 Cursor 等编码智能体；README 称其处于测试版。",
          "版本 4.0.17-lts 于 2026年12月23日发布。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取 ToolJet",
        "content": [
          "**从 Docker 文档下载 Compose 文件和 `.env` 辅助脚本，运行脚本，用 `docker-compose up -d` 启动，并在 `.env` 中把 `TOOLJET_HOST` 设为服务器地址；想在本地快速试用，README 提供了使用 `tooljet/try:ee-lts-latest` 镜像的一条 `docker run` 命令。**"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "官网",
            "链接": "[tooljet.com](https://tooljet.com)"
          },
          {
            "项目": "源代码",
            "链接": "[GitHub 上的 ToolJet](https://github.com/ToolJet/ToolJet)"
          },
          {
            "项目": "文档",
            "链接": "[docs.tooljet.com](https://docs.tooljet.com)"
          },
          {
            "项目": "安装指南",
            "链接": "[docs.tooljet.com/docs/setup/docker](https://docs.tooljet.com/docs/setup/docker)"
          },
          {
            "项目": "价格",
            "链接": "[tooljet.com/pricing](https://tooljet.com/pricing)"
          }
        ],
        "note": "需要 Docker 和 Docker Compose，以及 PostgreSQL（内置容器或外部数据库）。使用 AI 功能时，Docker 文档要求允许出站访问 `api-gateway.tooljet.ai` 和 `python-server.tooljet.ai`。发布页没有可下载文件，因此没有桌面安装程序。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "一览",
        "columns": [
          "属性",
          "ToolJet"
        ],
        "rows": [
          {
            "属性": "版本",
            "ToolJet": "4.0.17-lts"
          },
          {
            "属性": "最近更新",
            "ToolJet": "2026年12月23日"
          },
          {
            "属性": "许可证",
            "ToolJet": "AGPL-3.0（社区版）"
          },
          {
            "属性": "平台",
            "ToolJet": "自托管：Docker、Compose、Kubernetes；另有 Cloud"
          },
          {
            "属性": "本地模型",
            "ToolJet": "文档未提及；使用云端提供方"
          },
          {
            "属性": "价格",
            "ToolJet": "社区版免费；Cloud 有免费套餐；企业版需询价"
          },
          {
            "属性": "维护方",
            "ToolJet": "ToolJet Solutions, Inc（美国加利福尼亚州）"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-tooljet",
        "title": "ToolJet 能做什么",
        "content": [
          "**ToolJet 是面向内部工具的低代码平台：连接现有数据源，可视化搭建应用。** README 将其描述为用于构建管理后台、仪表盘和运营类应用等内部工具的开源平台。",
          "ToolJet AI 是 AI 层：据 README，包括根据提示词生成应用、查询构建器、调试和智能体构建器。定价页补充说，工作流自动化和智能体构建器可用于自托管实例，且每个云端套餐都含 AI 额度。",
          "MCP 服务器是另一条途径：你自己的编码智能体（如 Claude Code）通过它创建和编辑 ToolJet 应用，使用绑定到一个工作区的个人访问令牌。定价页称这使用你自己的编码智能体订阅，不消耗 ToolJet 的 AI 额度。"
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "AI 功能与模型提供方",
        "content": [
          "**文档为自托管实例描述了三条 AI 途径：ToolJet 托管的 AI 服务器；企业版通过该服务器使用自己的密钥（BYOK）；企业版的自托管 AI 服务器。** 使用自托管 AI 服务器时，文档称没有请求会到达 ToolJet 的基础设施，但仍需要你自己的云端提供方密钥；页面列出 Anthropic、Grok、OpenAI 和 OpenRouter，未提及本地模型。"
        ],
        "columns": [
          "设置",
          "用途"
        ],
        "rows": [
          {
            "设置": "托管 AI 服务器",
            "用途": "ToolJet 提供的模型凭据；需要出站访问；按 AI 额度计费"
          },
          {
            "设置": "BYOK（企业版）",
            "用途": "你自己的提供方密钥；请求仍经过托管服务器"
          },
          {
            "设置": "自托管 AI 服务器（企业版）",
            "用途": "你自己的密钥；据文档，没有请求到达 ToolJet 基础设施"
          },
          {
            "设置": "列出的提供方",
            "用途": "OpenAI、Anthropic、Grok、OpenRouter；托管服务器另有 Gemini 和 DeepSeek"
          },
          {
            "设置": "本地模型",
            "用途": "所读 AI 文档中未提及"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私与限制",
        "content": [
          "**ToolJet 运行在你的服务器上，但其 AI 功能会把数据发送给模型提供方；据文档，只有提示词、应用元数据和数据结构会发送到 AI 服务器，数据源凭据和数据本身留在你的部署中。** PromptQuorum 没有检查网络流量。"
        ],
        "items": [
          "不使用企业版 AI 服务器时，文档称实例需要出站访问 ToolJet 的 AI 服务；托管服务器属于 ToolJet，按 AI 额度计费。",
          "对于不能让任何 AI 请求离开自身基础设施的组织，文档介绍了自托管的企业版 AI 服务器，它需要你自己的提供方 API 密钥，离线隔离网络使用时还需要能从内网访问的提供方 API。",
          "ToolJet MCP 使用绑定到一个工作区的个人访问令牌进行认证，并在其所有者的权限范围内工作；README 将其标注为测试版。",
          "据定价页，包括授权在内的完全离线运行需要自托管企业版的气隙（air-gapped）附加组件。",
          "本文没有检查社区版的遥测或使用情况上报。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "ToolJet 与替代方案对比",
        "content": [
          "这些工具同样可以在你自己的服务器上搭建内部工具或自动化。"
        ],
        "columns": [
          "工具",
          "适合场景",
          "价格"
        ],
        "rows": [
          {
            "工具": "ToolJet",
            "适合场景": "你想要带 AI 应用生成和 MCP 服务器的内部工具构建器",
            "价格": "社区版免费"
          },
          {
            "工具": "[NocoBase](/zh/power-local-llm/nocobase-review)",
            "适合场景": "想要以数据模型为核心、带 AI 员工和权限的无代码平台",
            "价格": "Community 免费，授权付费"
          },
          {
            "工具": "[Budibase](/zh/power-local-llm/budibase-review)",
            "适合场景": "想用兼容 OpenAI 的提供商来运行智能体和自动化",
            "价格": "Community 方案免费"
          },
          {
            "工具": "[Baserow](/zh/power-local-llm/baserow-review)",
            "适合场景": "想要带 AI 字段的无代码数据库",
            "价格": "免费增值"
          },
          {
            "工具": "[n8n](/zh/power-local-llm/n8n-review)",
            "适合场景": "想做工作流自动化而不是搭建应用",
            "价格": "免费增值"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "ToolJet 免费吗？",
            "a": "社区版（AGPL-3.0）可免费自托管，定价页也称自托管可从免费开始。ToolJet Cloud 有免费套餐和按构建者计费的付费套餐，自托管企业版需询价。README 把 ToolJet AI 归入企业版。"
          },
          {
            "q": "ToolJet 能配合 Ollama 或本地模型使用吗？",
            "a": "据其文档不能。本文所读的 AI 文档列出的是云端提供方，没有提到 Ollama 或本地模型；离线隔离网络的用法只针对企业版 AI 服务器，且需要能从内网访问的提供方。本文未做测试。"
          },
          {
            "q": "MCP 服务器支持哪些编码智能体？",
            "a": "README 把 Claude Code、Codex 和 Grok Build 列为插件，并称 Cursor 等支持 MCP 的客户端也可使用，同时说明该服务器处于测试版。这类智能体是否使用本地模型取决于智能体本身，本文未测试。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "ToolJet 适合想要自托管内部工具构建器、并接受其 AI 功能依赖云端模型提供方（企业版可用自己的提供方密钥）的团队。",
          "保留意见：没有文档说明本地模型的使用方式；README 把 ToolJet AI 归入企业版；MCP 服务器处于测试版；免费自托管版的 AI 范围没有写明。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[GitHub](https://github.com/ToolJet/ToolJet) — README、许可证和发布版本。",
          "[ToolJet AI 设置](https://docs.tooljet.com/docs/setup/tooljet-ai/overview) — 托管服务器、BYOK 和数据处理。",
          "[企业版 AI 服务器](https://docs.tooljet.com/docs/setup/tooljet-ai/tj-ai-enterprise) — 自托管 AI 服务器和提供方。",
          "[Docker 安装](https://docs.tooljet.com/docs/setup/docker) — Compose 步骤和出站访问。",
          "[定价](https://tooljet.com/pricing) — 套餐、AI 额度和离线附加组件。",
          "[ToolJet MCP](https://docs.tooljet.com/docs/build-with-ai/mcp/overview) — 编码智能体服务器和认证。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Baserow 评测](/zh/power-local-llm/baserow-review) — 带 AI 字段的自托管无代码数据库。",
          "[n8n 评测](/zh/power-local-llm/n8n-review) — 带本地模型节点的工作流自动化。",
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
    "heroImage": "/images/tooljet-review-hero-pt.webp",
    "title": "ToolJet: construtor de ferramentas internas com recursos de IA e MCP",
    "seoTitle": "ToolJet: auto-hospedado, com IA na nuvem",
    "intro": "O ToolJet é uma plataforma de código aberto para criar ferramentas internas que você pode hospedar por conta própria. Seus recursos de IA, como a geração de apps e um construtor de agentes, passam por um servidor de IA gerenciado pelo ToolJet ou, no Enterprise, por uma chave de provedor fornecida por você; a documentação cita provedores em nuvem e nenhum modelo local. Esta análise cobre instalação, licença e edições, como funciona a parte de IA, o que vai para a internet e com o que comparar.",
    "metaDescription": "O ToolJet é um construtor auto-hospedado de ferramentas internas com geração de apps por IA e servidor MCP: instalação, licença, edições, modelos.",
    "twitterDescription": "Análise do ToolJet: construtor auto-hospedado de ferramentas internas; os recursos de IA usam provedores de modelos na nuvem e não há caminho documentado para modelos locais. Fontes conferidas, sem teste próprio.",
    "audience": "Equipes e desenvolvedores que querem criar ferramentas internas no próprio servidor e precisam saber que os recursos de IA dependem de provedores de modelos na nuvem.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "tooljet review",
    "targetKeywords": [
      "análise tooljet",
      "tooljet auto-hospedado",
      "tooljet ia",
      "tooljet mcp",
      "construtor de ferramentas internas open source"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O ToolJet é um construtor low-code auto-hospedável de ferramentas internas, com geração de apps por IA e servidor MCP; os recursos de IA documentados usam provedores de modelos na nuvem, não modelos locais.** Segundo a documentação, uma instância auto-hospedada envia o prompt, os metadados do app e o esquema a um servidor de IA gerenciado pelo ToolJet ou, no plano Enterprise, ao seu próprio servidor de IA com a sua própria chave de provedor. Nenhum caminho com Ollama ou modelos locais está documentado. Esta análise se baseia na documentação, na página de preços e no repositório, não em testes próprios.",
    "quickAnswerTop": {
      "pt": {
        "question": "O ToolJet pode usar um modelo local?",
        "answer": "Não há caminho documentado para modelos locais. A documentação de configuração de IA descreve o servidor de IA gerenciado pelo ToolJet e, no Enterprise, a sua própria chave de provedor ou um servidor de IA auto-hospedado; entre os provedores citados estão OpenAI, Anthropic, Grok, Gemini, DeepSeek e OpenRouter, e o Ollama não é mencionado. A plataforma em si roda no seu servidor.",
        "bullets": [
          "O README coloca o ToolJet AI no Enterprise; a página de preços mostra créditos de IA em todos os planos Cloud.",
          "A instalação usa uma imagem de teste com um único comando `docker run` ou a configuração de produção baseada em Compose; não há instalador para desktop.",
          "O servidor MCP do ToolJet, em beta segundo o README, permite que agentes de programação como o Claude Code criem e editem apps."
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
        "label": "Obter o ToolJet",
        "anchor": "get-it"
      },
      {
        "label": "Visão geral",
        "anchor": "at-a-glance"
      },
      {
        "label": "O que ele faz",
        "anchor": "what-is-tooljet"
      },
      {
        "label": "IA e modelos",
        "anchor": "local-setup"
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
            "text": "O ToolJet é uma plataforma low-code de código aberto para criar ferramentas internas, como painéis administrativos e dashboards."
          },
          {
            "type": "plain-terms",
            "text": "Você conecta fontes de dados, cria apps de forma visual e pode deixar a IA gerar apps ou um agente de programação editá-los via MCP."
          }
        ],
        "items": [
          "Recursos de IA listados no README: geração de apps, construtor de consultas, depuração e construtor de agentes, sob o título ToolJet AI (Enterprise).",
          "A documentação diz que só o prompt, os metadados do app e o esquema vão para o servidor de IA; as credenciais das fontes de dados e os dados em si ficam na sua implantação.",
          "O ToolJet MCP conecta agentes de programação como Claude Code, Codex e Cursor; o README diz que está em beta.",
          "A versão 4.0.17-lts foi lançada em 23 de dezembro de 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obter o ToolJet",
        "content": [
          "**Baixe o arquivo Compose e o script auxiliar de `.env` da documentação do Docker, execute o script, inicie com `docker-compose up -d` e defina `TOOLJET_HOST` no `.env` com o endereço do seu servidor; para um teste local rápido, o README oferece um comando `docker run` com a imagem `tooljet/try:ee-lts-latest`.**"
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Site",
            "Link": "[tooljet.com](https://tooljet.com)"
          },
          {
            "Item": "Código-fonte",
            "Link": "[ToolJet no GitHub](https://github.com/ToolJet/ToolJet)"
          },
          {
            "Item": "Documentação",
            "Link": "[docs.tooljet.com](https://docs.tooljet.com)"
          },
          {
            "Item": "Guia de instalação",
            "Link": "[docs.tooljet.com/docs/setup/docker](https://docs.tooljet.com/docs/setup/docker)"
          },
          {
            "Item": "Preços",
            "Link": "[tooljet.com/pricing](https://tooljet.com/pricing)"
          }
        ],
        "note": "São necessários Docker e Docker Compose, além do PostgreSQL (contêiner integrado ou banco externo). Para os recursos de IA, a documentação do Docker pede liberar o acesso de saída a `api-gateway.tooljet.ai` e `python-server.tooljet.ai`. A página de versões não tem arquivos para download, então não há instalador para desktop."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Visão geral",
        "columns": [
          "Atributo",
          "ToolJet"
        ],
        "rows": [
          {
            "Atributo": "Versão",
            "ToolJet": "4.0.17-lts"
          },
          {
            "Atributo": "Última atualização",
            "ToolJet": "23 de dezembro de 2026"
          },
          {
            "Atributo": "Licença",
            "ToolJet": "AGPL-3.0 (edição Community)"
          },
          {
            "Atributo": "Plataforma",
            "ToolJet": "Auto-hospedado: Docker, Compose, Kubernetes; Cloud"
          },
          {
            "Atributo": "Modelos locais",
            "ToolJet": "Nenhum documentado; provedores em nuvem"
          },
          {
            "Atributo": "Preço",
            "ToolJet": "Community grátis; Cloud com plano gratuito; Enterprise sob consulta"
          },
          {
            "Atributo": "Mantenedor",
            "ToolJet": "ToolJet Solutions, Inc (Califórnia, EUA)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-tooljet",
        "title": "O que o ToolJet faz",
        "content": [
          "**O ToolJet é uma plataforma low-code para ferramentas internas: você conecta as fontes de dados existentes e cria apps de forma visual.** O README o descreve como uma plataforma de código aberto para criar ferramentas internas, como painéis administrativos, dashboards e apps operacionais.",
          "O ToolJet AI é a camada de IA: geração de apps a partir de prompts, construtor de consultas, depuração e construtor de agentes, segundo o README. A página de preços acrescenta que a automação de fluxos e o construtor de agentes estão disponíveis em instâncias auto-hospedadas e que todo plano Cloud inclui créditos de IA.",
          "O servidor MCP é outro caminho: o seu próprio agente de programação, como o Claude Code, cria e edita apps do ToolJet por ele, com um token de acesso pessoal ligado a um workspace. A página de preços diz que isso usa a sua própria assinatura do agente e não consome créditos de IA do ToolJet."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Recursos de IA e provedores de modelos",
        "content": [
          "**A documentação descreve três caminhos de IA para uma instância auto-hospedada: o servidor de IA gerenciado pelo ToolJet, chave própria (BYOK) por esse servidor no Enterprise e um servidor de IA auto-hospedado no Enterprise.** Com o servidor de IA auto-hospedado, a documentação diz que nenhuma requisição chega à infraestrutura do ToolJet, mas ainda é preciso a sua própria chave de um provedor em nuvem; a página cita Anthropic, Grok, OpenAI e OpenRouter e não menciona modelos locais."
        ],
        "columns": [
          "Ajuste",
          "Finalidade"
        ],
        "rows": [
          {
            "Ajuste": "Servidor de IA gerenciado",
            "Finalidade": "Credenciais de modelo do ToolJet; exige acesso de saída; cobrado em créditos de IA"
          },
          {
            "Ajuste": "BYOK (Enterprise)",
            "Finalidade": "Sua chave de provedor; as requisições continuam passando pelo servidor gerenciado"
          },
          {
            "Ajuste": "Servidor de IA auto-hospedado (Enterprise)",
            "Finalidade": "Sua chave; segundo a documentação, nenhuma requisição chega à infraestrutura do ToolJet"
          },
          {
            "Ajuste": "Provedores citados",
            "Finalidade": "OpenAI, Anthropic, Grok, OpenRouter; Gemini e DeepSeek no servidor gerenciado"
          },
          {
            "Ajuste": "Modelos locais",
            "Finalidade": "Não mencionados na documentação de IA lida"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e limites",
        "content": [
          "**O ToolJet roda no seu servidor, mas seus recursos de IA enviam dados a um provedor de modelos; a documentação diz que só o prompt, os metadados do app e o esquema vão para o servidor de IA, enquanto as credenciais das fontes de dados e os dados em si ficam na sua implantação.** O PromptQuorum não inspecionou o tráfego."
        ],
        "items": [
          "Sem o servidor de IA Enterprise, a documentação diz que a instância precisa de acesso de saída aos serviços de IA do ToolJet; o servidor gerenciado pertence ao ToolJet e é cobrado em créditos de IA.",
          "Para organizações que não podem deixar nenhuma requisição de IA sair da sua infraestrutura, a documentação descreve o servidor de IA Enterprise auto-hospedado, que exige a sua própria chave de API de um provedor e, em ambiente isolado, uma API de provedor acessível de dentro da rede.",
          "O ToolJet MCP se autentica com um token de acesso pessoal ligado a um workspace e atua dentro das permissões do seu dono; o README o marca como beta.",
          "Segundo a página de preços, a operação totalmente offline, inclusive o licenciamento, exige o complemento air-gapped do Enterprise auto-hospedado.",
          "Esta análise não examinou a telemetria nem os relatórios de uso da edição Community."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "ToolJet e alternativas",
        "content": [
          "Estas também criam ferramentas internas ou automações no seu próprio servidor."
        ],
        "columns": [
          "Ferramenta",
          "Escolha se",
          "Preço"
        ],
        "rows": [
          {
            "Ferramenta": "ToolJet",
            "Escolha se": "Você quer um construtor de ferramentas internas com geração de apps por IA e servidor MCP",
            "Preço": "Edição Community grátis"
          },
          {
            "Ferramenta": "[NocoBase](/pt/power-local-llm/nocobase-review)",
            "Escolha se": "Você quer uma plataforma no-code guiada pelo modelo de dados, com funcionários de IA e permissões",
            "Preço": "Community grátis, licenças pagas"
          },
          {
            "Ferramenta": "[Budibase](/pt/power-local-llm/budibase-review)",
            "Escolha se": "Você quer agentes e automações com provedores compatíveis com OpenAI",
            "Preço": "Plano Community gratuito"
          },
          {
            "Ferramenta": "[Baserow](/pt/power-local-llm/baserow-review)",
            "Escolha se": "Você quer um banco de dados no-code com campo de IA",
            "Preço": "Freemium"
          },
          {
            "Ferramenta": "[n8n](/pt/power-local-llm/n8n-review)",
            "Escolha se": "Você quer automação de fluxos em vez de criar apps",
            "Preço": "Freemium"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O ToolJet é gratuito?",
            "a": "A edição Community (AGPL-3.0) pode ser auto-hospedada de graça, e a página de preços diz que a auto-hospedagem começa gratuita. O ToolJet Cloud tem um plano gratuito e planos pagos por builder, e o Enterprise auto-hospedado é sob consulta. O README coloca o ToolJet AI no Enterprise."
          },
          {
            "q": "O ToolJet funciona com o Ollama ou com modelos locais?",
            "a": "Não segundo a documentação. A documentação de IA lida para esta análise cita provedores em nuvem e não menciona o Ollama nem modelos locais; um uso em rede isolada é descrito apenas para o servidor de IA Enterprise com um provedor acessível de dentro da sua rede. Não foi testado aqui."
          },
          {
            "q": "Com quais agentes de programação o servidor MCP funciona?",
            "a": "O README cita Claude Code, Codex e Grok Build como plugins, além de Cursor ou outros clientes compatíveis com MCP, e diz que o servidor está em beta. Se um agente desses usa um modelo local depende do agente, o que esta análise não testou."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O ToolJet serve para equipes que querem um construtor auto-hospedado de ferramentas internas e aceitam que seus recursos de IA dependem de provedores de modelos na nuvem ou, no Enterprise, de uma chave de provedor própria.",
          "As ressalvas: não há caminho documentado para modelos locais, o README coloca o ToolJet AI no Enterprise, o servidor MCP está em beta e o alcance da IA na edição gratuita auto-hospedada não é detalhado."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[GitHub](https://github.com/ToolJet/ToolJet) — README, licença e versões.",
          "[Configuração do ToolJet AI](https://docs.tooljet.com/docs/setup/tooljet-ai/overview) — servidor gerenciado, BYOK e tratamento de dados.",
          "[Servidor de IA Enterprise](https://docs.tooljet.com/docs/setup/tooljet-ai/tj-ai-enterprise) — servidor de IA auto-hospedado e provedores.",
          "[Instalação com Docker](https://docs.tooljet.com/docs/setup/docker) — passos do Compose e acesso de saída.",
          "[Preços](https://tooljet.com/pricing) — planos, créditos de IA e complemento offline.",
          "[ToolJet MCP](https://docs.tooljet.com/docs/build-with-ai/mcp/overview) — servidor para agentes de programação e autenticação."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Análise do Baserow](/pt/power-local-llm/baserow-review) — banco de dados no-code auto-hospedado com campo de IA.",
          "[Análise do n8n](/pt/power-local-llm/n8n-review) — automação de fluxos com nós de modelos locais.",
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
    "heroImage": "/images/tooljet-review-hero-ar.webp",
    "title": "مراجعة ToolJet: أداة بناء الأدوات الداخلية بميزات ذكاء اصطناعي وMCP",
    "seoTitle": "مراجعة ToolJet: استضافة ذاتية وذكاء سحابي",
    "intro": "ToolJet منصة مفتوحة المصدر لبناء الأدوات الداخلية يمكنك استضافتها بنفسك. تعمل ميزات الذكاء الاصطناعي فيها، ومنها توليد التطبيقات ومنشئ الوكلاء، عبر خادم ذكاء اصطناعي تديره ToolJet أو، في إصدار Enterprise، عبر مفتاح مزوّد تقدّمه أنت؛ ويذكر التوثيق مزوّدين سحابيين ولا يذكر نماذج محلية. تتناول هذه المراجعة التثبيت والترخيص والإصدارات وطريقة عمل الذكاء الاصطناعي وما يخرج إلى الإنترنت وما يمكن مقارنته.",
    "metaDescription": "ToolJet أداة بناء أدوات داخلية مستضافة ذاتيًا مع توليد تطبيقات بالذكاء الاصطناعي وخادم MCP: التثبيت والترخيص والإصدارات والنماذج وتدفق البيانات.",
    "twitterDescription": "مراجعة ToolJet: أداة بناء أدوات داخلية مستضافة ذاتيًا؛ تستخدم ميزات الذكاء الاصطناعي مزوّدي نماذج سحابيين ولا يوجد مسار موثّق للنماذج المحلية. تم التحقق من المصادر دون اختبار عملي.",
    "audience": "الفرق والمطورون الذين يريدون بناء أدوات داخلية على خادمهم الخاص ويحتاجون إلى معرفة أن ميزات الذكاء الاصطناعي تعتمد على مزوّدي نماذج سحابيين.",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "tooljet review",
    "targetKeywords": [
      "مراجعة tooljet",
      "tooljet استضافة ذاتية",
      "tooljet ذكاء اصطناعي",
      "tooljet mcp",
      "أداة بناء أدوات داخلية مفتوحة المصدر"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**ToolJet أداة low-code قابلة للاستضافة الذاتية لبناء الأدوات الداخلية مع توليد تطبيقات بالذكاء الاصطناعي وخادم MCP؛ وميزات الذكاء الاصطناعي الموثّقة فيها تستخدم مزوّدي نماذج سحابيين لا نماذج محلية.** بحسب التوثيق، ترسل النسخة المستضافة ذاتيًا المطالبة وبيانات التطبيق الوصفية والمخطط إلى خادم ذكاء اصطناعي تديره ToolJet، أو في خطة Enterprise إلى خادم الذكاء الاصطناعي الخاص بك بمفتاح المزوّد الخاص بك. لا يوجد مسار موثّق عبر Ollama أو النماذج المحلية. تعتمد هذه المراجعة على التوثيق وصفحة الأسعار والمستودع، لا على اختبار عملي.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يستطيع ToolJet استخدام نموذج محلي؟",
        "answer": "لا يوجد مسار موثّق للنماذج المحلية. يصف توثيق إعداد الذكاء الاصطناعي خادم الذكاء الاصطناعي الذي تديره ToolJet، وفي Enterprise مفتاح المزوّد الخاص بك أو خادم ذكاء اصطناعي مستضافًا ذاتيًا؛ ومن المزوّدين المذكورين OpenAI وAnthropic وGrok وGemini وDeepSeek وOpenRouter، ولا يُذكر Ollama. أما المنصة نفسها فتعمل على خادمك.",
        "bullets": [
          "يصنّف README الذكاء الاصطناعي في ToolJet ضمن Enterprise؛ وتُظهر صفحة الأسعار رصيد ذكاء اصطناعي في كل خطة سحابية.",
          "التثبيت بصورة تجريبية بأمر `docker run` واحد أو بإعداد الإنتاج المبني على Compose؛ ولا يوجد مثبّت لسطح المكتب.",
          "يتيح خادم MCP في ToolJet، وهو تجريبي بحسب README، لوكلاء البرمجة مثل Claude Code إنشاء التطبيقات وتعديلها."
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
        "label": "الحصول على ToolJet",
        "anchor": "get-it"
      },
      {
        "label": "لمحة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "ما الذي يفعله",
        "anchor": "what-is-tooljet"
      },
      {
        "label": "الذكاء الاصطناعي والنماذج",
        "anchor": "local-setup"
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
            "text": "ToolJet منصة low-code مفتوحة المصدر لبناء الأدوات الداخلية مثل لوحات الإدارة ولوحات المعلومات."
          },
          {
            "type": "plain-terms",
            "text": "تربط مصادر البيانات وتبني التطبيقات بصريًا، ويمكنك أن تدع الذكاء الاصطناعي يولّد التطبيقات أو أن يعدّلها وكيل برمجة عبر MCP."
          }
        ],
        "items": [
          "ميزات الذكاء الاصطناعي التي يذكرها README: توليد التطبيقات ومنشئ الاستعلامات والتصحيح ومنشئ الوكلاء، تحت عنوان ToolJet AI (Enterprise).",
          "يقول التوثيق إن المطالبة وبيانات التطبيق الوصفية والمخطط فقط تُرسل إلى خادم الذكاء الاصطناعي؛ وتبقى بيانات اعتماد مصادر البيانات والبيانات نفسها في نشرك.",
          "يربط ToolJet MCP وكلاء البرمجة مثل Claude Code وCodex وCursor؛ ويقول README إنه تجريبي.",
          "صدر الإصدار 4.0.17-lts في 23 ديسمبر 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على ToolJet",
        "content": [
          "**نزّل ملف Compose والنص المساعد لملف `.env` من توثيق Docker، ثم شغّل النص، وابدأ بالأمر `docker-compose up -d`، واضبط `TOOLJET_HOST` في `.env` على عنوان خادمك؛ ولتجربة محلية سريعة يقدّم README أمر `docker run` واحدًا بالصورة `tooljet/try:ee-lts-latest`.**"
        ],
        "columns": [
          "العنصر",
          "الرابط"
        ],
        "rows": [
          {
            "العنصر": "الموقع",
            "الرابط": "[tooljet.com](https://tooljet.com)"
          },
          {
            "العنصر": "الشيفرة المصدرية",
            "الرابط": "[ToolJet على GitHub](https://github.com/ToolJet/ToolJet)"
          },
          {
            "العنصر": "الوثائق",
            "الرابط": "[docs.tooljet.com](https://docs.tooljet.com)"
          },
          {
            "العنصر": "دليل التثبيت",
            "الرابط": "[docs.tooljet.com/docs/setup/docker](https://docs.tooljet.com/docs/setup/docker)"
          },
          {
            "العنصر": "الأسعار",
            "الرابط": "[tooljet.com/pricing](https://tooljet.com/pricing)"
          }
        ],
        "note": "يلزم Docker وDocker Compose إضافة إلى PostgreSQL (حاوية مدمجة أو قاعدة بيانات خارجية). ولميزات الذكاء الاصطناعي يطلب توثيق Docker السماح بالوصول الصادر إلى `api-gateway.tooljet.ai` و`python-server.tooljet.ai`. لا تحتوي صفحة الإصدارات على ملفات للتنزيل، لذا لا يوجد مثبّت لسطح المكتب."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "لمحة سريعة",
        "columns": [
          "السمة",
          "ToolJet"
        ],
        "rows": [
          {
            "السمة": "الإصدار",
            "ToolJet": "4.0.17-lts"
          },
          {
            "السمة": "آخر تحديث",
            "ToolJet": "23 ديسمبر 2026"
          },
          {
            "السمة": "الرخصة",
            "ToolJet": "AGPL-3.0 (إصدار Community)"
          },
          {
            "السمة": "المنصة",
            "ToolJet": "استضافة ذاتية: Docker وCompose وKubernetes؛ وCloud"
          },
          {
            "السمة": "النماذج المحلية",
            "ToolJet": "لا شيء موثّق؛ مزوّدون سحابيون"
          },
          {
            "السمة": "السعر",
            "ToolJet": "Community مجاني؛ Cloud بخطة مجانية؛ Enterprise بعرض سعر"
          },
          {
            "السمة": "الجهة المطوّرة",
            "ToolJet": "ToolJet Solutions, Inc (كاليفورنيا، الولايات المتحدة)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-tooljet",
        "title": "ما الذي يفعله ToolJet",
        "content": [
          "**ToolJet منصة low-code للأدوات الداخلية: تربط مصادر بياناتك الحالية وتبني التطبيقات بصريًا.** يصفها README بأنها منصة مفتوحة المصدر لبناء أدوات داخلية مثل لوحات الإدارة ولوحات المعلومات والتطبيقات التشغيلية.",
          "ToolJet AI هي طبقة الذكاء الاصطناعي: توليد التطبيقات من المطالبات ومنشئ الاستعلامات والتصحيح ومنشئ الوكلاء، بحسب README. وتضيف صفحة الأسعار أن أتمتة سير العمل ومنشئ الوكلاء متاحان في النسخ المستضافة ذاتيًا، وأن كل خطة سحابية تتضمن رصيدًا للذكاء الاصطناعي.",
          "خادم MCP مسار مستقل: يبني وكيل البرمجة الخاص بك، مثل Claude Code، تطبيقات ToolJet ويعدّلها عبره، باستخدام رمز وصول شخصي مرتبط بمساحة عمل واحدة. وتقول صفحة الأسعار إن ذلك يستخدم اشتراك وكيل البرمجة الخاص بك ولا يستهلك رصيد الذكاء الاصطناعي في ToolJet."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "ميزات الذكاء الاصطناعي ومزوّدو النماذج",
        "content": [
          "**يصف التوثيق ثلاثة مسارات للذكاء الاصطناعي في النسخة المستضافة ذاتيًا: خادم الذكاء الاصطناعي الذي تديره ToolJet، ومفتاحك الخاص (BYOK) عبر ذلك الخادم في Enterprise، وخادم ذكاء اصطناعي مستضاف ذاتيًا في Enterprise.** مع الخادم المستضاف ذاتيًا يقول التوثيق إن أي طلب لا يصل إلى بنية ToolJet التحتية، لكن يبقى مطلوبًا مفتاحك الخاص لمزوّد سحابي؛ وتذكر الصفحة Anthropic وGrok وOpenAI وOpenRouter ولا تذكر نماذج محلية."
        ],
        "columns": [
          "الإعداد",
          "الغرض"
        ],
        "rows": [
          {
            "الإعداد": "خادم الذكاء الاصطناعي المُدار",
            "الغرض": "بيانات اعتماد النماذج من ToolJet؛ يلزم اتصال صادر؛ يُحاسَب برصيد الذكاء الاصطناعي"
          },
          {
            "الإعداد": "BYOK (Enterprise)",
            "الغرض": "مفتاح المزوّد الخاص بك؛ وتمر الطلبات عبر الخادم المُدار"
          },
          {
            "الإعداد": "خادم ذكاء اصطناعي مستضاف ذاتيًا (Enterprise)",
            "الغرض": "مفتاحك الخاص؛ وبحسب التوثيق لا يصل أي طلب إلى بنية ToolJet التحتية"
          },
          {
            "الإعداد": "المزوّدون المذكورون",
            "الغرض": "OpenAI وAnthropic وGrok وOpenRouter؛ وGemini وDeepSeek على الخادم المُدار"
          },
          {
            "الإعداد": "النماذج المحلية",
            "الغرض": "غير مذكورة في توثيق الذكاء الاصطناعي المقروء"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية والقيود",
        "content": [
          "**يعمل ToolJet على خادمك، لكن ميزات الذكاء الاصطناعي فيه ترسل بيانات إلى مزوّد نماذج؛ ويقول التوثيق إن المطالبة وبيانات التطبيق الوصفية والمخطط فقط تُرسل إلى خادم الذكاء الاصطناعي، بينما تبقى بيانات اعتماد مصادر البيانات والبيانات نفسها في نشرك.** لم تفحص PromptQuorum حركة البيانات."
        ],
        "items": [
          "من دون خادم الذكاء الاصطناعي في Enterprise يقول التوثيق إن النسخة تحتاج إلى اتصال صادر بخدمات الذكاء الاصطناعي في ToolJet؛ والخادم المُدار يعود إلى ToolJet ويُحاسَب برصيد الذكاء الاصطناعي.",
          "للمؤسسات التي لا تستطيع السماح بخروج أي طلب ذكاء اصطناعي من بنيتها التحتية، يصف التوثيق خادم الذكاء الاصطناعي المستضاف ذاتيًا في Enterprise، وهو يحتاج إلى مفتاح واجهة المزوّد الخاص بك، وللعمل في شبكة معزولة إلى واجهة مزوّد يمكن الوصول إليها من داخل الشبكة.",
          "يصادق ToolJet MCP برمز وصول شخصي مرتبط بمساحة عمل واحدة ويعمل ضمن صلاحيات مالكه؛ ويصفه README بأنه تجريبي.",
          "بحسب صفحة الأسعار، يتطلب العمل دون اتصال بالكامل، بما في ذلك الترخيص، الإضافة المعزولة (air-gapped) في Enterprise المستضاف ذاتيًا.",
          "لم تفحص هذه المراجعة القياس عن بُعد أو تقارير الاستخدام في إصدار Community."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "ToolJet مقابل البدائل",
        "content": [
          "هذه الأدوات أيضًا تبني أدوات داخلية أو أتمتة على خادمك الخاص."
        ],
        "columns": [
          "الأداة",
          "اخترها عندما",
          "السعر"
        ],
        "rows": [
          {
            "الأداة": "ToolJet",
            "اخترها عندما": "تريد أداة بناء أدوات داخلية مع توليد تطبيقات بالذكاء الاصطناعي وخادم MCP",
            "السعر": "إصدار Community مجاني"
          },
          {
            "الأداة": "[NocoBase](/ar/power-local-llm/nocobase-review)",
            "اخترها عندما": "تريد منصة بلا كود قائمة على نموذج البيانات مع موظفي ذكاء اصطناعي وصلاحيات",
            "السعر": "Community مجاني وتراخيص مدفوعة"
          },
          {
            "الأداة": "[Budibase](/ar/power-local-llm/budibase-review)",
            "اخترها عندما": "تريد وكلاء وأتمتة مع مزودين متوافقين مع OpenAI",
            "السعر": "خطة Community مجانية"
          },
          {
            "الأداة": "[Baserow](/ar/power-local-llm/baserow-review)",
            "اخترها عندما": "تريد قاعدة بيانات بلا كود مع حقل ذكاء اصطناعي",
            "السعر": "مجاني مع خطط مدفوعة"
          },
          {
            "الأداة": "[n8n](/ar/power-local-llm/n8n-review)",
            "اخترها عندما": "تريد أتمتة سير العمل لا بناء التطبيقات",
            "السعر": "مجاني مع خطط مدفوعة"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل ToolJet مجاني؟",
            "a": "يمكن استضافة إصدار Community (AGPL-3.0) ذاتيًا مجانًا، وتقول صفحة الأسعار إن الاستضافة الذاتية تبدأ مجانًا. لدى ToolJet Cloud خطة مجانية وخطط مدفوعة لكل منشئ، أما Enterprise المستضاف ذاتيًا فبعرض سعر. ويصنّف README الذكاء الاصطناعي في ToolJet ضمن Enterprise."
          },
          {
            "q": "هل يعمل ToolJet مع Ollama أو النماذج المحلية؟",
            "a": "ليس بحسب توثيقه. يذكر توثيق الذكاء الاصطناعي المقروء لهذه المراجعة مزوّدين سحابيين ولا يذكر Ollama ولا النماذج المحلية؛ ولا يُوصف العمل في شبكة معزولة إلا لخادم الذكاء الاصطناعي في Enterprise مع مزوّد يمكن الوصول إليه من داخل شبكتك. لم يُختبر ذلك هنا."
          },
          {
            "q": "مع أي وكلاء برمجة يعمل خادم MCP؟",
            "a": "يذكر README كلًا من Claude Code وCodex وGrok Build كإضافات، وCursor أو عملاء آخرين يدعمون MCP، ويقول إن الخادم تجريبي. وما إذا كان وكيل كهذا يستخدم نموذجًا محليًا يتوقف على الوكيل نفسه، وهو ما لم تختبره هذه المراجعة."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": [
          "يناسب ToolJet الفرق التي تريد أداة مستضافة ذاتيًا لبناء الأدوات الداخلية وتقبل أن تعتمد ميزات الذكاء الاصطناعي فيه على مزوّدي نماذج سحابيين، أو في Enterprise على مفتاح مزوّد خاص بها.",
          "التحفظات: لا يوجد مسار موثّق للنماذج المحلية، ويصنّف README الذكاء الاصطناعي في ToolJet ضمن Enterprise، وخادم MCP تجريبي، ونطاق الذكاء الاصطناعي في الإصدار المجاني المستضاف ذاتيًا غير موضّح."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[GitHub](https://github.com/ToolJet/ToolJet) — README والترخيص والإصدارات.",
          "[إعداد ToolJet AI](https://docs.tooljet.com/docs/setup/tooljet-ai/overview) — الخادم المُدار وBYOK ومعالجة البيانات.",
          "[خادم الذكاء الاصطناعي في Enterprise](https://docs.tooljet.com/docs/setup/tooljet-ai/tj-ai-enterprise) — خادم ذكاء اصطناعي مستضاف ذاتيًا والمزوّدون.",
          "[التثبيت عبر Docker](https://docs.tooljet.com/docs/setup/docker) — خطوات Compose والوصول الصادر.",
          "[الأسعار](https://tooljet.com/pricing) — الخطط ورصيد الذكاء الاصطناعي والإضافة دون اتصال.",
          "[ToolJet MCP](https://docs.tooljet.com/docs/build-with-ai/mcp/overview) — خادم وكلاء البرمجة والمصادقة."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة Baserow](/ar/power-local-llm/baserow-review) — قاعدة بيانات بلا كود مستضافة ذاتيًا مع حقل ذكاء اصطناعي.",
          "[مراجعة n8n](/ar/power-local-llm/n8n-review) — أتمتة سير العمل مع عقد للنماذج المحلية.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — مزيد من أدوات الذكاء الاصطناعي المحلي."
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
    "heroImage": "/images/tooljet-review-hero-ko.webp",
    "title": "ToolJet 리뷰: AI 기능과 MCP를 갖춘 사내 도구 빌더",
    "seoTitle": "ToolJet 리뷰: 셀프 호스팅, AI는 클라우드",
    "intro": "ToolJet은 직접 호스팅할 수 있는 사내 도구용 오픈소스 플랫폼입니다. 앱 생성과 에이전트 빌더 같은 AI 기능은 ToolJet이 운영하는 AI 서버를 거치며, Enterprise에서는 직접 제공한 제공자 키를 사용할 수 있습니다. 문서에는 클라우드 제공자만 나오고 로컬 모델은 없습니다. 이 리뷰는 설치, 라이선스와 에디션, AI 구조, 외부로 나가는 데이터, 비교 대상을 다룹니다.",
    "metaDescription": "ToolJet은 AI 앱 생성과 MCP 서버를 갖춘 셀프 호스팅 사내 도구 빌더입니다. 설치, 라이선스, 에디션, 모델, 데이터 흐름을 정리합니다.",
    "twitterDescription": "ToolJet 리뷰: 셀프 호스팅 사내 도구 빌더. AI 기능은 클라우드 모델 제공자를 사용하며 로컬 모델 경로는 문서에 없습니다. 출처 확인 완료, 직접 테스트하지 않았습니다.",
    "audience": "자체 서버에서 사내 도구를 만들고 싶으며, AI 기능이 클라우드 모델 제공자에 의존한다는 점을 알아야 하는 팀과 개발자를 위한 글입니다.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "tooljet review",
    "targetKeywords": [
      "tooljet 리뷰",
      "tooljet 셀프 호스팅",
      "tooljet ai",
      "tooljet mcp",
      "오픈소스 사내 도구 빌더"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**ToolJet은 AI 앱 생성과 MCP 서버를 갖춘, 셀프 호스팅 가능한 로우코드 사내 도구 빌더이며, 문서화된 AI 기능은 로컬 모델이 아니라 클라우드 모델 제공자를 사용합니다.** 문서에 따르면 셀프 호스팅 인스턴스는 프롬프트, 앱 메타데이터, 스키마를 ToolJet이 운영하는 AI 서버로 보내며, Enterprise 플랜에서는 자체 제공자 키를 쓰는 자체 AI 서버로 보낼 수 있습니다. Ollama나 로컬 모델 경로는 문서화되어 있지 않습니다. 이 리뷰는 문서, 요금 페이지, 저장소를 바탕으로 하며 직접 테스트하지 않았습니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "ToolJet은 로컬 모델을 사용할 수 있나요?",
        "answer": "로컬 모델 경로는 문서화되어 있지 않습니다. AI 설정 문서는 ToolJet이 운영하는 AI 서버와, Enterprise에서 자체 제공자 키 또는 셀프 호스팅 AI 서버를 설명합니다. 언급된 제공자에는 OpenAI, Anthropic, Grok, Gemini, DeepSeek, OpenRouter가 있고 Ollama는 언급되지 않습니다. 플랫폼 자체는 자체 서버에서 실행됩니다.",
        "bullets": [
          "README는 ToolJet AI를 Enterprise로 분류하며, 요금 페이지에는 모든 클라우드 요금제에 AI 크레딧이 표시됩니다.",
          "`docker run` 명령 하나로 쓰는 체험용 이미지 또는 Compose 기반 프로덕션 구성으로 설치하며 데스크톱 설치 프로그램은 없습니다.",
          "README에 따르면 베타인 ToolJet MCP 서버를 통해 Claude Code 같은 코딩 에이전트가 앱을 만들고 편집할 수 있습니다."
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "빠른 답변",
        "anchor": "quick-answer"
      },
      {
        "label": "ToolJet 받기",
        "anchor": "get-it"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "주요 기능",
        "anchor": "what-is-tooljet"
      },
      {
        "label": "AI와 모델",
        "anchor": "local-setup"
      },
      {
        "label": "개인정보와 제약",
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
        "id": "key-takeaways",
        "title": "핵심 내용",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "ToolJet은 관리자 화면과 대시보드 같은 사내 도구를 만드는 오픈소스 로우코드 플랫폼입니다."
          },
          {
            "type": "plain-terms",
            "text": "데이터 소스를 연결하고 시각적으로 앱을 만들며, AI가 앱을 생성하게 하거나 코딩 에이전트가 MCP로 앱을 편집하게 할 수 있습니다."
          }
        ],
        "items": [
          "README가 나열한 AI 기능은 앱 생성, 쿼리 빌더, 디버깅, 에이전트 빌더이며 제목은 ToolJet AI(Enterprise)입니다.",
          "문서에 따르면 AI 서버로는 프롬프트, 앱 메타데이터, 스키마만 전송되고 데이터 소스 자격 증명과 데이터 자체는 자체 배포 환경에 남습니다.",
          "ToolJet MCP는 Claude Code, Codex, Cursor 같은 코딩 에이전트와 연결되며 README는 베타라고 밝힙니다.",
          "버전 4.0.17-lts는 2026년 12월 23일에 출시되었습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "ToolJet 받기",
        "content": [
          "**Docker 문서에서 Compose 파일과 `.env` 도우미 스크립트를 내려받아 스크립트를 실행하고, `docker-compose up -d`로 시작한 뒤 `.env`의 `TOOLJET_HOST`를 서버 주소로 설정하십시오. 빠른 로컬 체험용으로 README는 `tooljet/try:ee-lts-latest` 이미지를 쓰는 `docker run` 명령 하나를 제공합니다.**"
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "링크": "[tooljet.com](https://tooljet.com)"
          },
          {
            "항목": "소스 코드",
            "링크": "[GitHub의 ToolJet](https://github.com/ToolJet/ToolJet)"
          },
          {
            "항목": "문서",
            "링크": "[docs.tooljet.com](https://docs.tooljet.com)"
          },
          {
            "항목": "설치 가이드",
            "링크": "[docs.tooljet.com/docs/setup/docker](https://docs.tooljet.com/docs/setup/docker)"
          },
          {
            "항목": "요금",
            "링크": "[tooljet.com/pricing](https://tooljet.com/pricing)"
          }
        ],
        "note": "Docker와 Docker Compose, 그리고 PostgreSQL(내장 컨테이너 또는 외부 데이터베이스)이 필요합니다. AI 기능을 쓰려면 Docker 문서가 `api-gateway.tooljet.ai`와 `python-server.tooljet.ai`로의 외부 연결 허용을 요구합니다. Releases 페이지에는 다운로드 파일이 없어 데스크톱 설치 프로그램은 없습니다."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "항목",
          "ToolJet"
        ],
        "rows": [
          {
            "항목": "버전",
            "ToolJet": "4.0.17-lts"
          },
          {
            "항목": "마지막 업데이트",
            "ToolJet": "2026년 12월 23일"
          },
          {
            "항목": "라이선스",
            "ToolJet": "AGPL-3.0(Community Edition)"
          },
          {
            "항목": "플랫폼",
            "ToolJet": "셀프 호스팅: Docker, Compose, Kubernetes, Cloud 제공"
          },
          {
            "항목": "로컬 모델",
            "ToolJet": "문서화된 것 없음, 클라우드 제공자 사용"
          },
          {
            "항목": "가격",
            "ToolJet": "Community 무료, Cloud는 무료 요금제 있음, Enterprise는 견적"
          },
          {
            "항목": "개발 주체",
            "ToolJet": "ToolJet Solutions, Inc(미국 캘리포니아)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-tooljet",
        "title": "ToolJet가 하는 일",
        "content": [
          "**ToolJet은 사내 도구용 로우코드 플랫폼으로, 기존 데이터 소스를 연결해 시각적으로 앱을 만듭니다.** README는 관리자 화면, 대시보드, 운영 앱 같은 사내 도구를 만드는 오픈소스 플랫폼이라고 설명합니다.",
          "ToolJet AI는 AI 계층으로, README에 따르면 프롬프트로 앱 생성, 쿼리 빌더, 디버깅, 에이전트 빌더가 있습니다. 요금 페이지는 워크플로 자동화와 에이전트 빌더를 셀프 호스팅 인스턴스에서 쓸 수 있고 모든 클라우드 요금제에 AI 크레딧이 포함된다고 덧붙입니다.",
          "MCP 서버는 별도의 경로입니다. Claude Code 같은 자체 코딩 에이전트가 워크스페이스 하나에 연결된 개인 액세스 토큰으로 이 서버를 통해 ToolJet 앱을 만들고 편집합니다. 요금 페이지에 따르면 이 방식은 자체 코딩 에이전트 구독을 사용하며 ToolJet AI 크레딧을 소모하지 않습니다."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "AI 기능과 모델 제공자",
        "content": [
          "**문서는 셀프 호스팅 인스턴스에 세 가지 AI 경로를 설명합니다. ToolJet이 운영하는 AI 서버, Enterprise에서 그 서버를 거치는 자체 키(BYOK), Enterprise의 셀프 호스팅 AI 서버입니다.** 셀프 호스팅 AI 서버에서는 문서에 따르면 어떤 요청도 ToolJet 인프라에 도달하지 않지만, 클라우드 제공자용 자체 키는 여전히 필요합니다. 해당 페이지는 Anthropic, Grok, OpenAI, OpenRouter를 언급하며 로컬 모델은 언급하지 않습니다."
        ],
        "columns": [
          "설정",
          "용도"
        ],
        "rows": [
          {
            "설정": "관리형 AI 서버",
            "용도": "ToolJet이 제공하는 모델 자격 증명, 외부 연결 필요, AI 크레딧으로 과금"
          },
          {
            "설정": "BYOK(Enterprise)",
            "용도": "자체 제공자 키, 요청은 여전히 관리형 서버를 거침"
          },
          {
            "설정": "셀프 호스팅 AI 서버(Enterprise)",
            "용도": "자체 키, 문서에 따르면 ToolJet 인프라에 요청이 도달하지 않음"
          },
          {
            "설정": "언급된 제공자",
            "용도": "OpenAI, Anthropic, Grok, OpenRouter, 관리형 서버에는 Gemini와 DeepSeek도"
          },
          {
            "설정": "로컬 모델",
            "용도": "읽은 AI 문서에 언급 없음"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보와 제약",
        "content": [
          "**ToolJet은 자체 서버에서 실행되지만 AI 기능은 모델 제공자에게 데이터를 보냅니다. 문서에 따르면 AI 서버로는 프롬프트, 앱 메타데이터, 스키마만 전송되고 데이터 소스 자격 증명과 데이터 자체는 자체 배포 환경에 남습니다.** PromptQuorum은 네트워크 트래픽을 점검하지 않았습니다."
        ],
        "items": [
          "Enterprise AI 서버를 쓰지 않으면 문서에 따라 인스턴스가 ToolJet의 AI 서비스로 외부 연결을 할 수 있어야 하며, 관리형 서버는 ToolJet 소유이고 AI 크레딧으로 과금됩니다.",
          "AI 요청이 자체 인프라 밖으로 나가서는 안 되는 조직을 위해 문서는 셀프 호스팅 Enterprise AI 서버를 설명합니다. 자체 제공자 API 키가 필요하고, 망 분리 환경에서는 네트워크 안에서 접근할 수 있는 제공자 API가 필요합니다.",
          "ToolJet MCP는 워크스페이스 하나에 연결된 개인 액세스 토큰으로 인증하며 소유자의 권한 범위 안에서 동작합니다. README는 이를 베타로 표시합니다.",
          "요금 페이지에 따르면 라이선스를 포함한 완전 오프라인 운영에는 셀프 호스팅 Enterprise의 에어갭 애드온이 필요합니다.",
          "이 리뷰는 Community Edition의 텔레메트리나 사용 현황 보고를 조사하지 않았습니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "ToolJet와 대안 비교",
        "content": [
          "이 도구들도 자체 서버에서 사내 도구나 자동화를 만들 수 있습니다."
        ],
        "columns": [
          "도구",
          "이럴 때 선택",
          "가격"
        ],
        "rows": [
          {
            "도구": "ToolJet",
            "이럴 때 선택": "AI 앱 생성과 MCP 서버를 갖춘 사내 도구 빌더가 필요할 때",
            "가격": "Community Edition 무료"
          },
          {
            "도구": "[NocoBase](/ko/power-local-llm/nocobase-review)",
            "이럴 때 선택": "AI 직원과 권한 관리를 갖춘 데이터 모델 중심 노코드 플랫폼이 필요할 때",
            "가격": "Community 무료, 라이선스 유료"
          },
          {
            "도구": "[Budibase](/ko/power-local-llm/budibase-review)",
            "이럴 때 선택": "OpenAI 호환 제공업체로 에이전트와 자동화를 쓰고 싶을 때",
            "가격": "Community 플랜 무료"
          },
          {
            "도구": "[Baserow](/ko/power-local-llm/baserow-review)",
            "이럴 때 선택": "AI 필드가 있는 노코드 데이터베이스가 필요할 때",
            "가격": "프리미엄"
          },
          {
            "도구": "[n8n](/ko/power-local-llm/n8n-review)",
            "이럴 때 선택": "앱 제작보다 워크플로 자동화가 목적일 때",
            "가격": "프리미엄"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "ToolJet은 무료인가요?",
            "a": "Community Edition(AGPL-3.0)은 무료로 셀프 호스팅할 수 있으며, 요금 페이지도 셀프 호스팅은 무료로 시작한다고 밝힙니다. ToolJet Cloud에는 무료 요금제와 빌더당 유료 요금제가 있고, 셀프 호스팅 Enterprise는 견적입니다. README는 ToolJet AI를 Enterprise로 분류합니다."
          },
          {
            "q": "ToolJet은 Ollama나 로컬 모델과 함께 쓸 수 있나요?",
            "a": "문서에 따르면 그렇지 않습니다. 이 리뷰에서 읽은 AI 문서에는 클라우드 제공자가 나오고 Ollama나 로컬 모델은 언급되지 않습니다. 망 분리 운영은 네트워크 안에서 접근할 수 있는 제공자를 쓰는 Enterprise AI 서버에 대해서만 설명됩니다. 여기서는 테스트하지 않았습니다."
          },
          {
            "q": "MCP 서버는 어떤 코딩 에이전트와 함께 쓸 수 있나요?",
            "a": "README는 Claude Code, Codex, Grok Build를 플러그인으로, Cursor 등 MCP 호환 클라이언트도 사용할 수 있다고 하며 서버가 베타라고 밝힙니다. 그런 에이전트가 로컬 모델을 쓰는지는 에이전트에 달려 있으며 이 리뷰에서는 테스트하지 않았습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "총평",
        "content": [
          "ToolJet은 셀프 호스팅 사내 도구 빌더를 원하고, AI 기능이 클라우드 모델 제공자(Enterprise에서는 자체 제공자 키)에 의존한다는 점을 받아들이는 팀에 적합합니다.",
          "유의할 점은 로컬 모델 경로가 문서화되어 있지 않다는 것, README가 ToolJet AI를 Enterprise로 분류한다는 것, MCP 서버가 베타라는 것, 무료 셀프 호스팅 에디션의 AI 범위가 명시되어 있지 않다는 것입니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[GitHub](https://github.com/ToolJet/ToolJet) — README, 라이선스, 릴리스.",
          "[ToolJet AI 설정](https://docs.tooljet.com/docs/setup/tooljet-ai/overview) — 관리형 서버, BYOK, 데이터 처리.",
          "[Enterprise AI 서버](https://docs.tooljet.com/docs/setup/tooljet-ai/tj-ai-enterprise) — 셀프 호스팅 AI 서버와 제공자.",
          "[Docker 설치](https://docs.tooljet.com/docs/setup/docker) — Compose 단계와 외부 연결.",
          "[요금](https://tooljet.com/pricing) — 요금제, AI 크레딧, 오프라인 애드온.",
          "[ToolJet MCP](https://docs.tooljet.com/docs/build-with-ai/mcp/overview) — 코딩 에이전트용 서버와 인증."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Baserow 리뷰](/ko/power-local-llm/baserow-review) — AI 필드가 있는 셀프 호스팅 노코드 데이터베이스.",
          "[n8n 리뷰](/ko/power-local-llm/n8n-review) — 로컬 모델 노드를 갖춘 워크플로 자동화.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  },
}
