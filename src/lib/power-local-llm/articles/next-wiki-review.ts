// next-wiki review. Slug: next-wiki-review. Sources read 2026-12-25, no hands-on testing: agentcontext.link, github.com/hugogu/next-wiki (README, docker-compose.yml,
// .env.example, packages/mcp-server/README.md, AI provider source, LICENSE) and GitHub API. v0.9.4 (2026-11-06). Fact file: docs/name-search-facts/next-wiki.md.

import { authorPerson } from '@/lib/author'
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "originalSource": "https://github.com/hugogu/next-wiki",
    "nugget": {
      "angle": "change the default keys before you install it",
      "fact": "The Compose file falls back to an all-zero encryption key for stored API keys and to the database password \"wiki\", and the quick start calls the .env file optional.",
      "sourceUrl": "https://github.com/hugogu/next-wiki/blob/main/docker-compose.yml",
      "readDate": "2026-12-25"
    },
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Overview & Reference",
    "title": "next-wiki: Change the Default Keys Before You Install It",
    "seoTitle": "next-wiki: Change the Default Keys Before You Install",
    "intro": "[next-wiki](https://agentcontext.link) is an Apache-2.0, self-hosted Markdown wiki by developer Hugo Gu that also serves as memory for AI agents. You write and publish pages, optionally chat with them through a model you configure, and connect agents over MCP or a REST API. The latest release, 0.9.4, is dated 6 November 2026. This review rests on the project site and repository; PromptQuorum has not installed or tested it.",
    "metaDescription": "next-wiki is a self-hosted wiki with AI chat and agent memory. Its Compose file ships default keys and passwords, so change them before you run it.",
    "twitterDescription": "next-wiki: an Apache-2.0 wiki that doubles as AI agent memory. Docker setup, default secrets, model options and limits.",
    "audience": "People who want to self-host a wiki with optional AI and agent access and need to know the setup, the defaults and the model options.",
    "readTime": "6 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "next-wiki review",
    "targetKeywords": [
      "next-wiki",
      "nextwiki",
      "next-wiki github",
      "self hosted ai wiki",
      "wiki for ai agents",
      "mcp wiki server",
      "llm wiki"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**next-wiki is a free, self-hosted Markdown wiki with revisions, optional AI chat with citations and access for AI agents over MCP.** **Before you run it, set your own encryption key and database password, because the Compose file falls back to public defaults.**",
    "quickAnswerTop": {
      "en": {
        "question": "Can next-wiki use a local model?",
        "answer": "Its README lists OpenAI-compatible providers and custom OpenAI-compatible endpoints, so a local server that offers that interface is the route. The README names no local runtime such as Ollama, and we have not tested one.",
        "bullets": [
          "Docker with Docker Compose; PostgreSQL 16 with pgvector.",
          "Free and Apache-2.0.",
          "AI is optional: the wiki works without a model.",
          "Interface in English and Chinese."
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
        "label": "What Is next-wiki?",
        "anchor": "what-is-next-wiki"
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
        "label": "Limits and Open Questions",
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
            "text": "next-wiki is a wiki you run yourself, which people and AI agents can read and write under the same permissions."
          },
          {
            "type": "plain-terms",
            "text": "It stores your notes as pages with history; if you connect a model, you can ask questions about them and see the sources."
          }
        ],
        "items": [
          "Version 0.9.4, released 6 November 2026.",
          "Stack: one web container plus PostgreSQL 16 with pgvector.",
          "AI providers are configured by the admin, including custom OpenAI-compatible endpoints.",
          "Change the default encryption key and database password.",
          "The README calls it an early open-source release."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Read on 25 December 2026; PromptQuorum has not installed or tested next-wiki."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install next-wiki",
        "content": "**Treat the quick start as a trial setup and harden it before storing anything private.**",
        "items": [
          "Default secrets: per the [Compose file](https://github.com/hugogu/next-wiki/blob/main/docker-compose.yml), the key that encrypts stored API keys falls back to all zeros and the database password is \"wiki\". Generate your own key and password first.",
          "Network: the web port 3000 is published on the host, while the database port is bound to 127.0.0.1. Keep the first-run setup page away from untrusted networks, since the first visitor creates the admin account.",
          "Models: cloud providers receive what you send them; for local use you need a server with an OpenAI-compatible API.",
          "Alternatives: [Docmost](/power-local-llm/docmost-review), [SiYuan](/power-local-llm/siyuan-review) or [PandaWiki](/power-local-llm/pandawiki-review).",
          "What this page adds: the default secrets and the local model question answered up front."
        ],
        "note": "Read on 25 December 2026; PromptQuorum has not installed or tested next-wiki."
      },
      "overview": {
        "id": "what-is-next-wiki",
        "title": "What Is next-wiki?",
        "content": [
          "**next-wiki combines a Markdown wiki with a retrieval assistant and an agent memory backend.** Pages have drafts, revisions, comparisons, soft delete, backlinks and tags; content can be exported as a ZIP, synced one way to Git, or imported from Wiki.js.",
          "Wiki AI chat uses keyword and semantic search and shows citations. In the optional LLM Wiki mode, raw source material and AI-generated pages are kept in separate spaces. External agents connect through the [MCP server package](https://github.com/hugogu/next-wiki/blob/main/packages/mcp-server/README.md) or the REST API with scoped keys. The code is on [GitHub](https://github.com/hugogu/next-wiki)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**Run it with Docker Compose from the GitHub repository.**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "Docker (any host)",
            "How to get it": "git clone, copy .env.example to .env, then docker compose up -d --build"
          },
          {
            "Option": "Guide",
            "How to get it": "[Quick start in the README](https://github.com/hugogu/next-wiki#quick-start-with-docker)"
          },
          {
            "Option": "Website",
            "How to get it": "[agentcontext.link](https://agentcontext.link) with a demo link"
          },
          {
            "Option": "MCP client",
            "How to get it": "npx -y @next-wiki/mcp-server with an API key"
          }
        ],
        "note": "Then open port 3000 and follow the setup flow to create the first admin account. No desktop installer exists."
      },
      "requirements": {
        "id": "requirements",
        "title": "Requirements",
        "itemHeadings": true,
        "content": [
          "**You need a host that runs Docker and Docker Compose.**"
        ],
        "columns": [
          "Item",
          "What the sources say"
        ],
        "rows": [
          {
            "Item": "Software",
            "What the sources say": "Docker with Docker Compose"
          },
          {
            "Item": "Database",
            "What the sources say": "PostgreSQL 16 with pgvector (part of the Compose stack)"
          },
          {
            "Item": "AI model",
            "What the sources say": "Optional; configured in the admin area"
          },
          {
            "Item": "Storage",
            "What the sources say": "PostgreSQL by default; local files or S3-compatible optional"
          },
          {
            "Item": "Interface languages",
            "What the sources say": "English and Chinese"
          },
          {
            "Item": "RAM and disk",
            "What the sources say": "No figures stated"
          }
        ],
        "note": "For a production setup the repository has a separate deployment guide."
      },
      "features": {
        "id": "key-features",
        "title": "Features Confirmed by the Sources",
        "content": [
          "**The features below are described in the repository; none was tested here.**"
        ],
        "items": [
          "**Markdown editor** with preview, math, Mermaid diagrams and page tree.",
          "**Revisions** with diffs and soft delete.",
          "**Wiki AI** with hybrid retrieval and citations; drafts and proposals need review.",
          "**MCP and REST** access for external agents.",
          "**Memory adapters** for Hermes and OpenClaw.",
          "**Optional Feishu bot** that follows the same permissions."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**Your pages stay in your own PostgreSQL database, or in the storage backend you choose.** When you configure an AI provider, the text sent for chat, embeddings or drafting goes to that provider under its terms. API keys are scoped, encrypted at rest and audited, according to the README.",
          "The encryption is only as good as the key: with the Compose fallback value, anyone who has a copy of the database and knows the public default could decrypt stored provider keys."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Based on the repository. PromptQuorum has not audited the code or checked network traffic."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Who Should Use It",
        "items": [
          "**People who run Docker** and want one wiki for themselves and their agents.",
          "**Users who want evidence kept** next to AI summaries, with revisions.",
          "**Developers connecting coding agents** to a shared knowledge store over MCP."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Limits and Open Questions",
        "items": [
          "**Anyone wanting a desktop or mobile app:** there is none.",
          "**Teams needing a mature product:** it is a 0.x release with one maintainer.",
          "**Readers of other languages:** the interface is English and Chinese only.",
          "**Users who expect built-in local models:** none is bundled."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Competitors and Alternatives",
        "itemHeadings": true,
        "columns": [
          "App",
          "Platforms",
          "Price / license",
          "Key difference"
        ],
        "rows": [
          {
            "App": "[Docmost](/power-local-llm/docmost-review)",
            "Platforms": "Self-hosted",
            "Price / license": "Freemium / AGPL-3.0",
            "Key difference": "Team wiki with real-time editing; AI in paid editions"
          },
          {
            "App": "[SiYuan](/power-local-llm/siyuan-review)",
            "Platforms": "Desktop and mobile",
            "Price / license": "Freemium / AGPL-3.0",
            "Key difference": "Block-based local notes with optional AI"
          },
          {
            "App": "[PandaWiki](/power-local-llm/pandawiki-review)",
            "Platforms": "Linux, self-hosted",
            "Price / license": "Freemium / AGPL-3.0",
            "Key difference": "Knowledge-base builder; local models via Ollama"
          }
        ],
        "note": "Check current price, license and platforms on each project's own page; none of these was tested against next-wiki."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is next-wiki free?",
            "a": "The repository is Apache-2.0 licensed. Model providers you connect may charge for their service."
          },
          {
            "q": "Do I need an AI model?",
            "a": "No. The README says the wiki stays readable, searchable, editable and exportable without one."
          },
          {
            "q": "Does it work with Ollama?",
            "a": "The README does not name Ollama. It accepts custom OpenAI-compatible endpoints, which is the documented route; test it on your setup."
          },
          {
            "q": "Can agents write to the wiki?",
            "a": "Yes, through the MCP server or REST API with scoped keys, within the permissions of the key owner."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "next-wiki is an ambitious small project: a proper revisioned wiki plus agent memory in one Docker stack under a permissive licence, with AI that can be left off. The catches are setup work, default secrets that must be replaced, an early 0.x state with one maintainer and local models that depend on an OpenAI-compatible server you provide. It suits self-hosters who read the Compose file before running it."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[next-wiki](https://agentcontext.link): project site, checked 25 December 2026.",
          "[GitHub README](https://github.com/hugogu/next-wiki#readme): features, setup, providers and status.",
          "[docker-compose.yml](https://github.com/hugogu/next-wiki/blob/main/docker-compose.yml): default values and ports.",
          "[MCP server guide](https://github.com/hugogu/next-wiki/blob/main/packages/mcp-server/README.md): agent access over MCP.",
          "[Release v0.9.4](https://github.com/hugogu/next-wiki/releases/tag/v0.9.4): release of 6 November 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Docmost Review](/power-local-llm/docmost-review): a self-hosted team wiki with optional AI.",
          "[SiYuan Review](/power-local-llm/siyuan-review): a local-first notes workspace.",
          "[PandaWiki Review](/power-local-llm/pandawiki-review): a self-hosted knowledge-base builder.",
          "[Local AI Software Directory](/directory): the full catalogue of local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "next-wiki: Change the Default Keys Before You Install It",
      "description": "next-wiki is a self-hosted wiki with AI chat and agent memory. Its Compose file ships default keys and passwords, so change them before you run it.",
      "url": "https://www.promptquorum.com/power-local-llm/next-wiki-review",
      "inLanguage": "en",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "author": authorPerson(),
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Intermediate",
      "proficiencyLevel": "Intermediate",
      "audience": {
        "@type": "Audience",
        "audienceType": "People who self-host a wiki or agent memory with local AI in mind"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "next-wiki"
        },
        {
          "@type": "Thing",
          "name": "Self-hosted wiki"
        },
        {
          "@type": "Thing",
          "name": "AI agent memory"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/next-wiki-review"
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
          "name": "next-wiki Review",
          "item": "https://www.promptquorum.com/power-local-llm/next-wiki-review"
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
    "title": "next-wiki: Vor der Installation die Standardschlüssel ändern",
    "seoTitle": "next-wiki: Standardschlüssel vor der Installation ändern",
    "intro": "[next-wiki](https://agentcontext.link) ist ein selbst gehostetes Markdown-Wiki unter Apache-2.0 vom Entwickler Hugo Gu, das zugleich als Gedächtnis für KI-Agenten dient. Sie schreiben und veröffentlichen Seiten, befragen sie optional über ein von Ihnen konfiguriertes Modell und binden Agenten per MCP oder REST-API an. Die neueste Version 0.9.4 ist vom 6. November 2026. Dieser Beitrag stützt sich auf Projektseite und Repository; PromptQuorum hat die Software weder installiert noch getestet.",
    "metaDescription": "next-wiki ist ein selbst gehostetes Wiki mit KI-Chat und Agentengedächtnis. Die Compose-Datei hat Standardschlüssel und -passwörter: vorab ändern.",
    "twitterDescription": "next-wiki: Apache-2.0-Wiki, das auch als Agentengedächtnis dient. Docker-Einrichtung, Standardwerte, Modelloptionen und Grenzen.",
    "audience": "Wer ein Wiki mit optionaler KI und Agentenzugriff selbst hosten will und Einrichtung, Standardwerte und Modelloptionen kennen möchte.",
    "readTime": "6 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "next-wiki Rezension",
    "targetKeywords": [
      "next-wiki",
      "nextwiki",
      "next-wiki github",
      "selbst gehostetes ki wiki",
      "wiki für ki agenten",
      "mcp wiki server",
      "llm wiki"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**next-wiki ist ein kostenloses, selbst gehostetes Markdown-Wiki mit Versionen, optionalem KI-Chat mit Quellenangaben und Zugriff für KI-Agenten über MCP.** **Setzen Sie vor dem Start eigenen Verschlüsselungsschlüssel und Datenbankpasswort, denn die Compose-Datei greift sonst auf öffentliche Standardwerte zurück.**",
    "quickAnswerTop": {
      "de": {
        "question": "Kann next-wiki ein lokales Modell nutzen?",
        "answer": "Die README nennt OpenAI-kompatible Anbieter und eigene OpenAI-kompatible Endpunkte; der Weg führt also über einen lokalen Server mit dieser Schnittstelle. Eine lokale Laufzeit wie Ollama nennt die README nicht, und wir haben keine getestet.",
        "bullets": [
          "Docker mit Docker Compose; PostgreSQL 16 mit pgvector.",
          "Kostenlos, Apache-2.0.",
          "KI ist optional: Das Wiki funktioniert ohne Modell.",
          "Oberfläche auf Englisch und Chinesisch."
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
        "label": "Was ist next-wiki?",
        "anchor": "what-is-next-wiki"
      },
      {
        "label": "Bezugsquelle",
        "anchor": "get-it"
      },
      {
        "label": "Voraussetzungen",
        "anchor": "requirements"
      },
      {
        "label": "Durch Quellen belegte Funktionen",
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
        "anchor": "who-should-not-use"
      },
      {
        "label": "Wettbewerber und Alternativen",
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
            "text": "next-wiki ist ein selbst betriebenes Wiki, das Menschen und KI-Agenten unter denselben Berechtigungen lesen und beschreiben."
          },
          {
            "type": "plain-terms",
            "text": "Es speichert Notizen als Seiten mit Verlauf; wenn Sie ein Modell anbinden, können Sie Fragen dazu stellen und die Quellen sehen."
          }
        ],
        "items": [
          "Version 0.9.4, erschienen am 6. November 2026.",
          "Aufbau: ein Web-Container plus PostgreSQL 16 mit pgvector.",
          "KI-Anbieter stellt der Admin ein, auch eigene OpenAI-kompatible Endpunkte.",
          "Standardschlüssel und Datenbankpasswort ändern.",
          "Die README nennt es eine frühe Open-Source-Version."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Gelesen am 25. Dezember 2026; PromptQuorum hat next-wiki weder installiert noch getestet."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Bevor Sie next-wiki installieren",
        "content": "**Sehen Sie den Schnellstart als Testaufbau und sichern Sie ihn ab, bevor Sie Vertrauliches speichern.**",
        "items": [
          "Standardwerte: Laut [Compose-Datei](https://github.com/hugogu/next-wiki/blob/main/docker-compose.yml) fällt der Schlüssel für gespeicherte API-Schlüssel auf lauter Nullen zurück, und das Datenbankpasswort lautet „wiki“. Erzeugen Sie vorher eigene Werte.",
          "Netzwerk: Der Web-Port 3000 wird auf dem Host veröffentlicht, der Datenbank-Port ist an 127.0.0.1 gebunden. Halten Sie die Erstkonfiguration aus unsicheren Netzen fern, denn wer zuerst kommt, legt das Admin-Konto an.",
          "Modelle: Cloud-Anbieter erhalten, was Sie ihnen senden; lokal brauchen Sie einen Server mit OpenAI-kompatibler API.",
          "Alternativen: [Docmost](/de/power-local-llm/docmost-review), [SiYuan](/de/power-local-llm/siyuan-review) oder [PandaWiki](/de/power-local-llm/pandawiki-review).",
          "Was diese Seite ergänzt: Standardwerte und die Frage nach lokalen Modellen gleich zu Beginn."
        ],
        "note": "Gelesen am 25. Dezember 2026; PromptQuorum hat next-wiki weder installiert noch getestet."
      },
      "overview": {
        "id": "what-is-next-wiki",
        "title": "Was ist next-wiki?",
        "content": [
          "**next-wiki verbindet ein Markdown-Wiki mit einem Such-Assistenten und einem Agentengedächtnis.** Seiten haben Entwürfe, Versionen, Vergleiche, weiches Löschen, Rückverweise und Tags; Inhalte lassen sich als ZIP exportieren, einseitig mit Git synchronisieren oder aus Wiki.js importieren.",
          "Der Wiki-AI-Chat nutzt Stichwort- und semantische Suche und zeigt Quellen. Im optionalen Modus „LLM Wiki“ liegen Rohmaterial und KI-Seiten in getrennten Bereichen. Externe Agenten verbinden sich über das [MCP-Server-Paket](https://github.com/hugogu/next-wiki/blob/main/packages/mcp-server/README.md) oder die REST-API mit begrenzten Schlüsseln. Der Code liegt auf [GitHub](https://github.com/hugogu/next-wiki)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquelle",
        "content": [
          "**Betreiben Sie es mit Docker Compose aus dem GitHub-Repository.**"
        ],
        "columns": [
          "Option",
          "So bekommen Sie es"
        ],
        "rows": [
          {
            "Option": "Docker (beliebiger Host)",
            "So bekommen Sie es": "git clone, .env.example nach .env kopieren, dann docker compose up -d --build"
          },
          {
            "Option": "Anleitung",
            "So bekommen Sie es": "[Schnellstart in der README](https://github.com/hugogu/next-wiki#quick-start-with-docker)"
          },
          {
            "Option": "Website",
            "So bekommen Sie es": "[agentcontext.link](https://agentcontext.link) mit Link zu einer Demo"
          },
          {
            "Option": "MCP-Client",
            "So bekommen Sie es": "npx -y @next-wiki/mcp-server mit API-Schlüssel"
          }
        ],
        "note": "Öffnen Sie dann Port 3000 und legen Sie im Einrichtungsablauf das erste Admin-Konto an. Einen Desktop-Installer gibt es nicht."
      },
      "requirements": {
        "id": "requirements",
        "title": "Voraussetzungen",
        "itemHeadings": true,
        "content": [
          "**Sie brauchen einen Host, auf dem Docker und Docker Compose laufen.**"
        ],
        "columns": [
          "Punkt",
          "Angaben der Quellen"
        ],
        "rows": [
          {
            "Punkt": "Software",
            "Angaben der Quellen": "Docker mit Docker Compose"
          },
          {
            "Punkt": "Datenbank",
            "Angaben der Quellen": "PostgreSQL 16 mit pgvector (Teil des Compose-Stacks)"
          },
          {
            "Punkt": "KI-Modell",
            "Angaben der Quellen": "Optional; wird im Admin-Bereich eingestellt"
          },
          {
            "Punkt": "Speicher",
            "Angaben der Quellen": "Standard PostgreSQL; lokale Dateien oder S3-kompatibel optional"
          },
          {
            "Punkt": "Oberflächensprachen",
            "Angaben der Quellen": "Englisch und Chinesisch"
          },
          {
            "Punkt": "RAM und Speicherplatz",
            "Angaben der Quellen": "Keine Angaben"
          }
        ],
        "note": "Für den Produktivbetrieb liegt im Repository eine eigene Deployment-Anleitung."
      },
      "features": {
        "id": "key-features",
        "title": "Durch Quellen belegte Funktionen",
        "content": [
          "**Die folgenden Funktionen beschreibt das Repository; keine wurde hier getestet.**"
        ],
        "items": [
          "**Markdown-Editor** mit Vorschau, Formeln, Mermaid-Diagrammen und Seitenbaum.",
          "**Versionen** mit Vergleich und weichem Löschen.",
          "**Wiki AI** mit hybrider Suche und Quellen; Entwürfe und Vorschläge werden geprüft.",
          "**MCP und REST** für externe Agenten.",
          "**Speicher-Adapter** für Hermes und OpenClaw.",
          "**Optionaler Feishu-Bot** mit denselben Berechtigungen."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Ihre Seiten bleiben in Ihrer eigenen PostgreSQL-Datenbank oder im gewählten Speicher.** Haben Sie einen KI-Anbieter eingestellt, geht der Text für Chat, Einbettungen oder Entwürfe an diesen zu dessen Bedingungen. Laut README sind API-Schlüssel begrenzt, verschlüsselt gespeichert und protokolliert.",
          "Die Verschlüsselung ist nur so gut wie der Schlüssel: Mit dem Compose-Standardwert könnte jemand mit einer Datenbankkopie gespeicherte Anbieterschlüssel entschlüsseln."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Stand des Repositorys. PromptQuorum hat weder den Code geprüft noch den Netzwerkverkehr untersucht."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Für wen geeignet",
        "items": [
          "**Wer Docker betreibt** und ein Wiki für sich und seine Agenten will.",
          "**Wer Belege neben KI-Zusammenfassungen** mit Versionsverlauf aufbewahren will.",
          "**Entwickler, die Coding-Agenten** per MCP an einen gemeinsamen Wissensspeicher anbinden."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Grenzen und offene Fragen",
        "items": [
          "**Wer eine Desktop- oder Mobil-App will:** Es gibt keine.",
          "**Teams mit Anspruch an Reife:** 0.x-Version mit einem Betreuer.",
          "**Andere Sprachen:** Die Oberfläche gibt es nur auf Englisch und Chinesisch.",
          "**Wer mitgelieferte lokale Modelle erwartet:** Keines ist enthalten."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Wettbewerber und Alternativen",
        "itemHeadings": true,
        "columns": [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Wichtigster Unterschied"
        ],
        "rows": [
          {
            "App": "[Docmost](/de/power-local-llm/docmost-review)",
            "Plattformen": "Selbst gehostet",
            "Preis / Lizenz": "Freemium / AGPL-3.0",
            "Wichtigster Unterschied": "Team-Wiki mit Echtzeit-Bearbeitung; KI in Bezahlversionen"
          },
          {
            "App": "[SiYuan](/de/power-local-llm/siyuan-review)",
            "Plattformen": "Desktop und Mobil",
            "Preis / Lizenz": "Freemium / AGPL-3.0",
            "Wichtigster Unterschied": "Blockbasierte lokale Notizen mit optionaler KI"
          },
          {
            "App": "[PandaWiki](/de/power-local-llm/pandawiki-review)",
            "Plattformen": "Linux, selbst gehostet",
            "Preis / Lizenz": "Freemium / AGPL-3.0",
            "Wichtigster Unterschied": "Wissensdatenbank-Baukasten; lokale Modelle über Ollama"
          }
        ],
        "note": "Prüfen Sie Preis, Lizenz und Plattformen auf der Seite des jeweiligen Projekts; keines davon wurde mit next-wiki verglichen getestet."
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist next-wiki kostenlos?",
            "a": "Das Repository steht unter Apache-2.0. Angebundene Modellanbieter können Gebühren verlangen."
          },
          {
            "q": "Brauche ich ein KI-Modell?",
            "a": "Nein. Laut README bleibt das Wiki ohne Modell lesbar, durchsuchbar, bearbeitbar und exportierbar."
          },
          {
            "q": "Funktioniert es mit Ollama?",
            "a": "Die README nennt Ollama nicht. Der dokumentierte Weg sind eigene OpenAI-kompatible Endpunkte; testen Sie ihn bei sich."
          },
          {
            "q": "Können Agenten ins Wiki schreiben?",
            "a": "Ja, über MCP-Server oder REST-API mit begrenzten Schlüsseln, im Rahmen der Rechte des Schlüsselinhabers."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "next-wiki ist ein ehrgeiziges kleines Projekt: ein richtiges Wiki mit Versionen plus Agentengedächtnis in einem Docker-Stack unter freizügiger Lizenz, mit abschaltbarer KI. Die Haken: Einrichtungsaufwand, zu ersetzende Standardwerte, ein früher 0.x-Stand mit einem Betreuer und lokale Modelle nur über einen eigenen OpenAI-kompatiblen Server. Geeignet für Selbsthoster, die die Compose-Datei vorher lesen."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[next-wiki](https://agentcontext.link): Projektseite, geprüft am 25. Dezember 2026.",
          "[GitHub README](https://github.com/hugogu/next-wiki#readme): Funktionen, Einrichtung, Anbieter und Status.",
          "[docker-compose.yml](https://github.com/hugogu/next-wiki/blob/main/docker-compose.yml): Standardwerte und Ports.",
          "[MCP server guide](https://github.com/hugogu/next-wiki/blob/main/packages/mcp-server/README.md): Agentenzugriff über MCP.",
          "[Release v0.9.4](https://github.com/hugogu/next-wiki/releases/tag/v0.9.4): Release vom 6. November 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterführende Artikel",
        "items": [
          "[Docmost Rezension](/de/power-local-llm/docmost-review): selbst gehostetes Team-Wiki mit optionaler KI.",
          "[SiYuan Rezension](/de/power-local-llm/siyuan-review): lokal ausgerichteter Notiz-Arbeitsplatz.",
          "[PandaWiki Rezension](/de/power-local-llm/pandawiki-review): selbst gehosteter Wissensdatenbank-Baukasten.",
          "[Verzeichnis für lokale KI-Software](/de/directory): der vollständige Katalog lokaler KI-Werkzeuge."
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
    "title": "next-wiki: cambia las claves por defecto antes de instalarlo",
    "seoTitle": "next-wiki: cambia las claves por defecto antes de usarlo",
    "intro": "[next-wiki](https://agentcontext.link) es un wiki Markdown autoalojado con licencia Apache-2.0 del desarrollador Hugo Gu que además sirve de memoria para agentes de IA. Escribes y publicas páginas, puedes preguntarles mediante un modelo que configures y conectar agentes por MCP o API REST. La última versión, 0.9.4, es del 6 de noviembre de 2026. Esta reseña se basa en la web del proyecto y el repositorio; PromptQuorum no lo ha instalado ni probado.",
    "metaDescription": "next-wiki es un wiki autoalojado con chat de IA y memoria para agentes. Su archivo Compose trae claves por defecto: cámbialas antes de usarlo.",
    "twitterDescription": "next-wiki: wiki Apache-2.0 que también es memoria de agentes. Instalación con Docker, secretos por defecto, modelos y límites.",
    "audience": "Quienes quieren autoalojar un wiki con IA opcional y acceso para agentes y necesitan conocer instalación, valores por defecto y modelos.",
    "readTime": "6 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "next-wiki reseña",
    "targetKeywords": [
      "next-wiki",
      "nextwiki",
      "next-wiki github",
      "wiki con ia autoalojado",
      "wiki para agentes de ia",
      "servidor mcp wiki",
      "llm wiki"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**next-wiki es un wiki Markdown gratuito y autoalojado con revisiones, chat de IA opcional con citas y acceso para agentes de IA mediante MCP.** **Antes de arrancarlo, define tu propia clave de cifrado y contraseña de base de datos, porque el archivo Compose recurre a valores públicos por defecto.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿next-wiki puede usar un modelo local?",
        "answer": "El README menciona proveedores compatibles con OpenAI y puntos de acceso propios compatibles, así que la vía es un servidor local con esa interfaz. No nombra ningún motor local como Ollama y no lo hemos probado.",
        "bullets": [
          "Docker con Docker Compose; PostgreSQL 16 con pgvector.",
          "Gratis, Apache-2.0.",
          "La IA es opcional: el wiki funciona sin modelo.",
          "Interfaz en inglés y chino."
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
        "label": "¿Qué es next-wiki?",
        "anchor": "what-is-next-wiki"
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
        "label": "Límites y preguntas abiertas",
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
            "text": "next-wiki es un wiki que ejecutas tú y que personas y agentes de IA leen y escriben con los mismos permisos."
          },
          {
            "type": "plain-terms",
            "text": "Guarda tus notas como páginas con historial; si conectas un modelo, puedes preguntar sobre ellas y ver las fuentes."
          }
        ],
        "items": [
          "Versión 0.9.4, del 6 de noviembre de 2026.",
          "Pila: un contenedor web y PostgreSQL 16 con pgvector.",
          "El administrador configura los proveedores de IA, incluidos puntos compatibles con OpenAI.",
          "Cambia la clave de cifrado y la contraseña de la base de datos.",
          "El README lo describe como una versión temprana."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Leído el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado next-wiki."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar next-wiki",
        "content": "**Toma el inicio rápido como una prueba y protégelo antes de guardar nada privado.**",
        "items": [
          "Valores por defecto: según el [archivo Compose](https://github.com/hugogu/next-wiki/blob/main/docker-compose.yml), la clave que cifra las claves API guardadas cae a todo ceros y la contraseña de la base de datos es «wiki». Genera las tuyas antes.",
          "Red: el puerto web 3000 se publica en el host y el de la base de datos se liga a 127.0.0.1. No expongas la primera configuración a redes poco fiables: quien llegue primero crea la cuenta de administrador.",
          "Modelos: los proveedores en la nube reciben lo que envíes; en local necesitas un servidor con API compatible con OpenAI.",
          "Alternativas: [Docmost](/es/power-local-llm/docmost-review), [SiYuan](/es/power-local-llm/siyuan-review) o [PandaWiki](/es/power-local-llm/pandawiki-review).",
          "Qué aporta esta página: los valores por defecto y la cuestión de los modelos locales desde el principio."
        ],
        "note": "Leído el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado next-wiki."
      },
      "overview": {
        "id": "what-is-next-wiki",
        "title": "¿Qué es next-wiki?",
        "content": [
          "**next-wiki une un wiki Markdown, un asistente de consulta y una memoria para agentes.** Las páginas tienen borradores, revisiones, comparación, borrado lógico, enlaces entrantes y etiquetas; el contenido se exporta en ZIP, se sincroniza en un sentido con Git o se importa desde Wiki.js.",
          "El chat Wiki AI combina búsqueda por palabras y semántica y muestra citas. En el modo opcional LLM Wiki, el material original y las páginas generadas van en espacios separados. Los agentes externos se conectan con el [paquete de servidor MCP](https://github.com/hugogu/next-wiki/blob/main/packages/mcp-server/README.md) o la API REST con claves limitadas. El código está en [GitHub](https://github.com/hugogu/next-wiki)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "content": [
          "**Ejecútalo con Docker Compose desde el repositorio de GitHub.**"
        ],
        "columns": [
          "Opción",
          "Cómo conseguirlo"
        ],
        "rows": [
          {
            "Opción": "Docker (cualquier host)",
            "Cómo conseguirlo": "git clone, copia .env.example a .env y docker compose up -d --build"
          },
          {
            "Opción": "Guía",
            "Cómo conseguirlo": "[Inicio rápido del README](https://github.com/hugogu/next-wiki#quick-start-with-docker)"
          },
          {
            "Opción": "Sitio web",
            "Cómo conseguirlo": "[agentcontext.link](https://agentcontext.link) con enlace a una demo"
          },
          {
            "Opción": "Cliente MCP",
            "Cómo conseguirlo": "npx -y @next-wiki/mcp-server con una clave API"
          }
        ],
        "note": "Después abre el puerto 3000 y sigue la configuración para crear la primera cuenta de administrador. No hay instalador de escritorio."
      },
      "requirements": {
        "id": "requirements",
        "title": "Requisitos",
        "itemHeadings": true,
        "content": [
          "**Necesitas un equipo con Docker y Docker Compose.**"
        ],
        "columns": [
          "Aspecto",
          "Qué dicen las fuentes"
        ],
        "rows": [
          {
            "Aspecto": "Software",
            "Qué dicen las fuentes": "Docker con Docker Compose"
          },
          {
            "Aspecto": "Base de datos",
            "Qué dicen las fuentes": "PostgreSQL 16 con pgvector (incluida en la pila)"
          },
          {
            "Aspecto": "Modelo de IA",
            "Qué dicen las fuentes": "Opcional; se configura en administración"
          },
          {
            "Aspecto": "Almacenamiento",
            "Qué dicen las fuentes": "PostgreSQL por defecto; archivos locales o S3 opcionales"
          },
          {
            "Aspecto": "Idiomas de la interfaz",
            "Qué dicen las fuentes": "Inglés y chino"
          },
          {
            "Aspecto": "RAM y disco",
            "Qué dicen las fuentes": "Sin cifras indicadas"
          }
        ],
        "note": "El repositorio incluye una guía aparte para el despliegue en producción."
      },
      "features": {
        "id": "key-features",
        "title": "Funciones confirmadas por las fuentes",
        "content": [
          "**El repositorio describe estas funciones; ninguna se ha probado aquí.**"
        ],
        "items": [
          "**Editor Markdown** con vista previa, fórmulas, diagramas Mermaid y árbol de páginas.",
          "**Revisiones** con diferencias y borrado lógico.",
          "**Wiki AI** con búsqueda híbrida y citas; borradores y propuestas pasan revisión.",
          "**MCP y REST** para agentes externos.",
          "**Adaptadores de memoria** para Hermes y OpenClaw.",
          "**Bot de Feishu opcional** con los mismos permisos."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**Tus páginas se quedan en tu PostgreSQL o en el almacenamiento que elijas.** Si configuras un proveedor de IA, el texto de chat, incrustaciones o redacción va a ese proveedor bajo sus condiciones. Según el README, las claves API están limitadas, cifradas en reposo y auditadas.",
          "El cifrado vale lo que vale la clave: con el valor por defecto del Compose, quien tenga una copia de la base de datos podría descifrar las claves de proveedores guardadas."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Según el repositorio. PromptQuorum no ha auditado el código ni revisado el tráfico."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quién es",
        "items": [
          "**Quienes usan Docker** y quieren un solo wiki para sí y sus agentes.",
          "**Quienes quieren conservar las pruebas** junto a los resúmenes de IA, con revisiones.",
          "**Desarrolladores que conectan agentes de código** a un almacén común por MCP."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Límites y preguntas abiertas",
        "items": [
          "**Quien quiera app de escritorio o móvil:** no existe.",
          "**Equipos que exijan madurez:** es una versión 0.x con un solo mantenedor.",
          "**Otros idiomas:** la interfaz solo está en inglés y chino.",
          "**Quien espere modelos locales incluidos:** no trae ninguno."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Competidores y alternativas",
        "itemHeadings": true,
        "columns": [
          "App",
          "Plataformas",
          "Precio / licencia",
          "Diferencia principal"
        ],
        "rows": [
          {
            "App": "[Docmost](/es/power-local-llm/docmost-review)",
            "Plataformas": "Autoalojado",
            "Precio / licencia": "Freemium / AGPL-3.0",
            "Diferencia principal": "Wiki de equipo con edición en tiempo real; IA en ediciones de pago"
          },
          {
            "App": "[SiYuan](/es/power-local-llm/siyuan-review)",
            "Plataformas": "Escritorio y móvil",
            "Precio / licencia": "Freemium / AGPL-3.0",
            "Diferencia principal": "Notas locales por bloques con IA opcional"
          },
          {
            "App": "[PandaWiki](/es/power-local-llm/pandawiki-review)",
            "Plataformas": "Linux, autoalojado",
            "Precio / licencia": "Freemium / AGPL-3.0",
            "Diferencia principal": "Constructor de bases de conocimiento; modelos locales vía Ollama"
          }
        ],
        "note": "Comprueba el precio, la licencia y las plataformas en la página de cada proyecto; ninguno se probó frente a next-wiki."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿next-wiki es gratis?",
            "a": "El repositorio tiene licencia Apache-2.0. Los proveedores de modelos que conectes pueden cobrar."
          },
          {
            "q": "¿Necesito un modelo de IA?",
            "a": "No. Según el README, el wiki sigue legible, buscable, editable y exportable sin él."
          },
          {
            "q": "¿Funciona con Ollama?",
            "a": "El README no menciona Ollama. La vía documentada son puntos propios compatibles con OpenAI; pruébalo en tu equipo."
          },
          {
            "q": "¿Pueden escribir los agentes?",
            "a": "Sí, mediante el servidor MCP o la API REST con claves limitadas, dentro de los permisos del dueño de la clave."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "next-wiki es un proyecto pequeño y ambicioso: un wiki con revisiones y memoria para agentes en una pila Docker, con licencia permisiva y la IA desactivable. Las pegas son la instalación, los secretos por defecto que hay que sustituir, un estado 0.x con un solo mantenedor y modelos locales que dependen de un servidor compatible con OpenAI que pongas tú. Encaja con quienes autoalojan y leen el Compose antes de arrancar."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[next-wiki](https://agentcontext.link): sitio del proyecto, consultado el 25 de diciembre de 2026.",
          "[GitHub README](https://github.com/hugogu/next-wiki#readme): funciones, instalación, proveedores y estado.",
          "[docker-compose.yml](https://github.com/hugogu/next-wiki/blob/main/docker-compose.yml): valores por defecto y puertos.",
          "[MCP server guide](https://github.com/hugogu/next-wiki/blob/main/packages/mcp-server/README.md): acceso de agentes por MCP.",
          "[Release v0.9.4](https://github.com/hugogu/next-wiki/releases/tag/v0.9.4): versión del 6 de noviembre de 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Docmost: reseña](/es/power-local-llm/docmost-review): un wiki de equipo autoalojado con IA opcional.",
          "[SiYuan: reseña](/es/power-local-llm/siyuan-review): un espacio de notas centrado en lo local.",
          "[PandaWiki: reseña](/es/power-local-llm/pandawiki-review): un constructor de bases de conocimiento autoalojado.",
          "[Directorio de software de IA local](/es/directory): el catálogo completo de herramientas de IA local."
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
    "title": "next-wiki : changez les clés par défaut avant de l'installer",
    "seoTitle": "next-wiki : changez les clés par défaut avant usage",
    "intro": "[next-wiki](https://agentcontext.link) est un wiki Markdown auto-hébergé sous licence Apache-2.0 du développeur Hugo Gu, qui sert aussi de mémoire aux agents IA. Vous rédigez et publiez des pages, les interrogez au besoin via un modèle que vous configurez et connectez des agents par MCP ou API REST. La dernière version, 0.9.4, date du 6 novembre 2026. Cet article s'appuie sur le site du projet et le dépôt ; PromptQuorum ne l'a ni installé ni testé.",
    "metaDescription": "next-wiki : wiki auto-hébergé avec chat IA et mémoire pour agents. Son fichier Compose a des clés et mots de passe par défaut à changer d'abord.",
    "twitterDescription": "next-wiki : wiki Apache-2.0 qui sert aussi de mémoire d'agents. Installation Docker, secrets par défaut, modèles et limites.",
    "audience": "Ceux qui veulent héberger un wiki avec IA facultative et accès agent et connaître installation, valeurs par défaut et modèles.",
    "readTime": "6 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "test next-wiki",
    "targetKeywords": [
      "next-wiki",
      "nextwiki",
      "next-wiki github",
      "wiki ia auto-hébergé",
      "wiki pour agents ia",
      "serveur mcp wiki",
      "llm wiki"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**next-wiki est un wiki Markdown gratuit et auto-hébergé avec historique, chat IA facultatif avec citations et accès pour les agents IA via MCP.** **Avant de le lancer, définissez votre propre clé de chiffrement et votre mot de passe de base, car le fichier Compose retombe sinon sur des valeurs publiques.**",
    "quickAnswerTop": {
      "fr": {
        "question": "next-wiki peut-il utiliser un modèle local ?",
        "answer": "Le README cite les fournisseurs compatibles OpenAI et des points d'accès compatibles personnalisés : la voie passe donc par un serveur local offrant cette interface. Aucun moteur local comme Ollama n'est nommé, et nous n'en avons testé aucun.",
        "bullets": [
          "Docker avec Docker Compose ; PostgreSQL 16 avec pgvector.",
          "Gratuit, Apache-2.0.",
          "L'IA est facultative : le wiki fonctionne sans modèle.",
          "Interface en anglais et en chinois."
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
        "label": "Qu'est-ce que next-wiki ?",
        "anchor": "what-is-next-wiki"
      },
      {
        "label": "Où le trouver",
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
        "label": "Pour qui",
        "anchor": "who-should-use"
      },
      {
        "label": "Limites et questions ouvertes",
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
            "text": "next-wiki est un wiki que vous hébergez, lisible et modifiable par des personnes et des agents IA avec les mêmes droits."
          },
          {
            "type": "plain-terms",
            "text": "Il conserve vos notes en pages avec historique ; si vous branchez un modèle, vous pouvez l'interroger et voir les sources."
          }
        ],
        "items": [
          "Version 0.9.4, du 6 novembre 2026.",
          "Pile : un conteneur web et PostgreSQL 16 avec pgvector.",
          "L'administrateur configure les fournisseurs IA, y compris des points compatibles OpenAI.",
          "Changez la clé de chiffrement et le mot de passe de la base.",
          "Le README parle d'une version précoce."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Lu le 25 décembre 2026 ; PromptQuorum n'a ni installé ni testé next-wiki."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d'installer next-wiki",
        "content": "**Voyez le démarrage rapide comme un essai et sécurisez-le avant d'y mettre du privé.**",
        "items": [
          "Valeurs par défaut : selon le [fichier Compose](https://github.com/hugogu/next-wiki/blob/main/docker-compose.yml), la clé qui chiffre les clés API stockées retombe sur des zéros et le mot de passe de la base est « wiki ». Générez les vôtres d'abord.",
          "Réseau : le port web 3000 est publié sur l'hôte, celui de la base est lié à 127.0.0.1. Gardez la première configuration hors des réseaux non fiables : le premier visiteur crée le compte administrateur.",
          "Modèles : les fournisseurs cloud reçoivent ce que vous leur envoyez ; en local, il faut un serveur à API compatible OpenAI.",
          "Alternatives : [Docmost](/fr/power-local-llm/docmost-review), [SiYuan](/fr/power-local-llm/siyuan-review) ou [PandaWiki](/fr/power-local-llm/pandawiki-review).",
          "Ce que cette page ajoute : valeurs par défaut et question des modèles locaux dès le début."
        ],
        "note": "Lu le 25 décembre 2026 ; PromptQuorum n'a ni installé ni testé next-wiki."
      },
      "overview": {
        "id": "what-is-next-wiki",
        "title": "Qu'est-ce que next-wiki ?",
        "content": [
          "**next-wiki réunit un wiki Markdown, un assistant de recherche et une mémoire pour agents.** Les pages ont brouillons, révisions, comparaison, suppression réversible, rétroliens et étiquettes ; le contenu s'exporte en ZIP, se synchronise à sens unique avec Git ou s'importe depuis Wiki.js.",
          "Le chat Wiki AI combine recherche par mots-clés et sémantique avec citations. En mode facultatif LLM Wiki, les sources brutes et les pages générées sont dans des espaces distincts. Les agents externes passent par le [paquet serveur MCP](https://github.com/hugogu/next-wiki/blob/main/packages/mcp-server/README.md) ou l'API REST avec des clés à portée limitée. Le code est sur [GitHub](https://github.com/hugogu/next-wiki)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Où le trouver",
        "content": [
          "**Lancez-le avec Docker Compose depuis le dépôt GitHub.**"
        ],
        "columns": [
          "Option",
          "Comment l'obtenir"
        ],
        "rows": [
          {
            "Option": "Docker (tout hôte)",
            "Comment l'obtenir": "git clone, copiez .env.example vers .env, puis docker compose up -d --build"
          },
          {
            "Option": "Guide",
            "Comment l'obtenir": "[Démarrage rapide du README](https://github.com/hugogu/next-wiki#quick-start-with-docker)"
          },
          {
            "Option": "Site web",
            "Comment l'obtenir": "[agentcontext.link](https://agentcontext.link) avec lien vers une démo"
          },
          {
            "Option": "Client MCP",
            "Comment l'obtenir": "npx -y @next-wiki/mcp-server avec une clé API"
          }
        ],
        "note": "Ouvrez ensuite le port 3000 et créez le premier compte administrateur. Il n'existe pas d'installeur de bureau."
      },
      "requirements": {
        "id": "requirements",
        "title": "Configuration requise",
        "itemHeadings": true,
        "content": [
          "**Il faut un hôte avec Docker et Docker Compose.**"
        ],
        "columns": [
          "Élément",
          "Ce que disent les sources"
        ],
        "rows": [
          {
            "Élément": "Logiciel",
            "Ce que disent les sources": "Docker avec Docker Compose"
          },
          {
            "Élément": "Base de données",
            "Ce que disent les sources": "PostgreSQL 16 avec pgvector (inclus dans la pile)"
          },
          {
            "Élément": "Modèle IA",
            "Ce que disent les sources": "Facultatif ; réglé dans l'administration"
          },
          {
            "Élément": "Stockage",
            "Ce que disent les sources": "PostgreSQL par défaut ; fichiers locaux ou S3 en option"
          },
          {
            "Élément": "Langues de l'interface",
            "Ce que disent les sources": "Anglais et chinois"
          },
          {
            "Élément": "RAM et disque",
            "Ce que disent les sources": "Aucun chiffre indiqué"
          }
        ],
        "note": "Le dépôt contient un guide de déploiement séparé pour la production."
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions confirmées par les sources",
        "content": [
          "**Le dépôt décrit ces fonctions ; aucune n'a été testée ici.**"
        ],
        "items": [
          "**Éditeur Markdown** avec aperçu, formules, diagrammes Mermaid et arborescence.",
          "**Révisions** avec différences et suppression réversible.",
          "**Wiki AI** avec recherche hybride et citations ; brouillons et propositions sont relus.",
          "**MCP et REST** pour les agents externes.",
          "**Adaptateurs mémoire** pour Hermes et OpenClaw.",
          "**Bot Feishu facultatif** avec les mêmes droits."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**Vos pages restent dans votre PostgreSQL ou le stockage choisi.** Si vous configurez un fournisseur IA, le texte envoyé pour le chat, les vecteurs ou la rédaction va chez lui selon ses conditions. D'après le README, les clés API sont limitées, chiffrées au repos et auditées.",
          "Le chiffrement vaut ce que vaut la clé : avec la valeur par défaut du Compose, quiconque détient une copie de la base pourrait déchiffrer les clés de fournisseurs stockées."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "D'après le dépôt. PromptQuorum n'a ni audité le code ni examiné le trafic."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Pour qui",
        "items": [
          "**Les utilisateurs de Docker** voulant un wiki commun avec leurs agents.",
          "**Ceux qui veulent garder les preuves** à côté des synthèses IA, avec historique.",
          "**Les développeurs reliant des agents de code** à une base commune via MCP."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Limites et questions ouvertes",
        "items": [
          "**Qui veut une application de bureau ou mobile :** il n'y en a pas.",
          "**Les équipes exigeant de la maturité :** version 0.x avec un seul mainteneur.",
          "**Autres langues :** l'interface est en anglais et chinois seulement.",
          "**Qui attend des modèles locaux intégrés :** aucun n'est fourni."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Concurrents et alternatives",
        "itemHeadings": true,
        "columns": [
          "Application",
          "Plateformes",
          "Prix / licence",
          "Différence principale"
        ],
        "rows": [
          {
            "Application": "[Docmost](/fr/power-local-llm/docmost-review)",
            "Plateformes": "Auto-hébergé",
            "Prix / licence": "Freemium / AGPL-3.0",
            "Différence principale": "Wiki d'équipe à édition en temps réel ; IA en versions payantes"
          },
          {
            "Application": "[SiYuan](/fr/power-local-llm/siyuan-review)",
            "Plateformes": "Bureau et mobile",
            "Prix / licence": "Freemium / AGPL-3.0",
            "Différence principale": "Notes locales par blocs avec IA facultative"
          },
          {
            "Application": "[PandaWiki](/fr/power-local-llm/pandawiki-review)",
            "Plateformes": "Linux, auto-hébergé",
            "Prix / licence": "Freemium / AGPL-3.0",
            "Différence principale": "Créateur de bases de connaissances ; modèles locaux via Ollama"
          }
        ],
        "note": "Vérifiez le prix, la licence et les plateformes sur la page de chaque projet ; aucun n'a été testé face à next-wiki."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "next-wiki est-il gratuit ?",
            "a": "Le dépôt est sous licence Apache-2.0. Les fournisseurs de modèles que vous reliez peuvent facturer."
          },
          {
            "q": "Faut-il un modèle IA ?",
            "a": "Non. Selon le README, le wiki reste lisible, consultable, modifiable et exportable sans modèle."
          },
          {
            "q": "Fonctionne-t-il avec Ollama ?",
            "a": "Le README ne cite pas Ollama. La voie documentée est un point d'accès compatible OpenAI ; testez-le chez vous."
          },
          {
            "q": "Les agents peuvent-ils écrire ?",
            "a": "Oui, via le serveur MCP ou l'API REST avec des clés limitées, dans les droits du propriétaire de la clé."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "next-wiki est un petit projet ambitieux : un vrai wiki à historique et mémoire d'agents dans une pile Docker sous licence permissive, avec IA désactivable. Les réserves : une installation à faire, des secrets par défaut à remplacer, un état 0.x avec un seul mainteneur et des modèles locaux qui exigent votre propre serveur compatible OpenAI. Il convient aux auto-hébergeurs qui lisent le Compose avant de le lancer."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[next-wiki](https://agentcontext.link): site du projet, consulté le 25 décembre 2026.",
          "[GitHub README](https://github.com/hugogu/next-wiki#readme): fonctions, installation, fournisseurs et statut.",
          "[docker-compose.yml](https://github.com/hugogu/next-wiki/blob/main/docker-compose.yml): valeurs par défaut et ports.",
          "[MCP server guide](https://github.com/hugogu/next-wiki/blob/main/packages/mcp-server/README.md): accès des agents via MCP.",
          "[Release v0.9.4](https://github.com/hugogu/next-wiki/releases/tag/v0.9.4): version du 6 novembre 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Docmost : test](/fr/power-local-llm/docmost-review): un wiki d'équipe auto-hébergé avec IA facultative.",
          "[SiYuan : test](/fr/power-local-llm/siyuan-review): un espace de notes centré sur le local.",
          "[PandaWiki : test](/fr/power-local-llm/pandawiki-review): un créateur de bases de connaissances auto-hébergé.",
          "[Annuaire des logiciels d'IA locale](/fr/directory) : le catalogue complet des outils d'IA locale."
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
    "title": "next-wiki：導入前に初期キーを変更する",
    "seoTitle": "next-wiki：導入前に初期キーとパスワードを変更",
    "intro": "[next-wiki](https://agentcontext.link)は、開発者Hugo Gu氏によるApache-2.0のセルフホスト型Markdownウィキで、AIエージェントの記憶としても使えます。ページを書いて公開し、必要なら設定したモデルに内容を質問でき、MCPやREST APIでエージェントを接続します。最新版0.9.4は2026年11月6日付です。この記事は公式サイトとリポジトリに基づき、PromptQuorumは導入もテストもしていません。",
    "metaDescription": "next-wikiはAIチャットとエージェント記憶を備えたセルフホスト型ウィキです。Composeファイルには初期の鍵とパスワードがあるため、導入前に変更してください。",
    "twitterDescription": "next-wiki：エージェントの記憶にもなるApache-2.0ウィキ。Docker導入、初期の秘密情報、モデルの選択肢と制限を整理します。",
    "audience": "任意のAIとエージェント連携を備えたウィキを自前で運用し、導入手順や初期値、モデルの選択肢を知りたい人。",
    "readTime": "6分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "next-wiki レビュー",
    "targetKeywords": [
      "next-wiki",
      "nextwiki",
      "next-wiki github",
      "セルフホスト aiウィキ",
      "aiエージェント ウィキ",
      "mcpウィキサーバー",
      "llm wiki"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**next-wikiは無料のセルフホスト型Markdownウィキで、版管理、出典付きの任意のAIチャット、MCP経由のエージェント連携を備えます。** **起動前に自分の暗号化キーとデータベースのパスワードを設定してください。Composeファイルは未設定だと公開の初期値を使います。**",
    "quickAnswerTop": {
      "ja": {
        "question": "next-wikiはローカルモデルを使えますか？",
        "answer": "READMEはOpenAI互換の事業者と独自のOpenAI互換エンドポイントを挙げているため、そのインターフェースを持つローカルサーバーが手段になります。Ollamaなどのローカル実行環境は名指しされておらず、当サイトも試していません。",
        "bullets": [
          "Docker Composeを使い、PostgreSQL 16とpgvectorで動きます。",
          "無料でApache-2.0。",
          "AIは任意で、モデルなしでもウィキは動きます。",
          "画面の言語は英語と中国語です。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "簡単な回答",
        "anchor": "quick-answer"
      },
      {
        "label": "インストール前に確認",
        "anchor": "before-you-install"
      },
      {
        "label": "next-wikiとは",
        "anchor": "what-is-next-wiki"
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
        "label": "出典で確認できる機能",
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
        "label": "限界と未確認の点",
        "anchor": "who-should-not-use"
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
        "id": "tldr",
        "title": "重要ポイント",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "next-wikiは自分で運用し、人とAIエージェントが同じ権限で読み書きできるウィキです。"
          },
          {
            "type": "plain-terms",
            "text": "メモを履歴付きのページとして保存し、モデルを接続すれば内容を質問して出典を確認できます。"
          }
        ],
        "items": [
          "バージョン0.9.4（2026年11月6日）。",
          "構成はWebコンテナとPostgreSQL 16（pgvector）。",
          "AI事業者は管理者が設定し、OpenAI互換の独自エンドポイントも使えます。",
          "初期の暗号化キーとDBパスワードは変更が必要。",
          "READMEは初期段階のオープンソース版と説明しています。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "2026年12月25日に確認した内容です。PromptQuorumはnext-wikiをインストールもテストもしていません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "next-wikiをインストールする前に",
        "content": "**クイックスタートは試用構成と考え、非公開の情報を入れる前に保護してください。**",
        "items": [
          "初期値：[Composeファイル](https://github.com/hugogu/next-wiki/blob/main/docker-compose.yml)によると、保存したAPIキーを暗号化する鍵は未設定なら全ゼロ、DBパスワードは「wiki」です。先に自分の値を生成してください。",
          "ネットワーク：Webのポート3000はホストに公開され、DBポートは127.0.0.1に限定されます。最初の訪問者が管理者を作るため、初期設定は信頼できないネットワークに出さないでください。",
          "モデル：クラウド事業者は送った内容を受け取ります。ローカルで使うにはOpenAI互換APIのサーバーが必要です。",
          "代替：[Docmost](/ja/power-local-llm/docmost-review)、[SiYuan](/ja/power-local-llm/siyuan-review)、[PandaWiki](/ja/power-local-llm/pandawiki-review)。",
          "このページの役割：初期値とローカルモデルの扱いを最初に示します。"
        ],
        "note": "2026年12月25日に確認した内容です。PromptQuorumはnext-wikiをインストールもテストもしていません。"
      },
      "overview": {
        "id": "what-is-next-wiki",
        "title": "next-wikiとは",
        "content": [
          "**next-wikiはMarkdownウィキ、検索アシスタント、エージェント記憶を組み合わせたものです。** ページには下書き、版、比較、論理削除、バックリンク、タグがあり、ZIP出力、Gitへの一方向同期、Wiki.jsからの取り込みに対応します。",
          "Wiki AIのチャットはキーワード検索と意味検索を併用し、出典を示します。任意のLLM Wikiモードでは、生の資料とAI生成ページを別の領域に保ちます。外部エージェントは[MCPサーバーパッケージ](https://github.com/hugogu/next-wiki/blob/main/packages/mcp-server/README.md)か、範囲を限定したキーのREST APIで接続します。コードは[GitHub](https://github.com/hugogu/next-wiki)にあります。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**GitHubのリポジトリからDocker Composeで起動します。**"
        ],
        "columns": [
          "項目",
          "入手方法"
        ],
        "rows": [
          {
            "項目": "Docker（任意のホスト）",
            "入手方法": "git cloneし、.env.exampleを.envにコピーしてdocker compose up -d --build"
          },
          {
            "項目": "手順",
            "入手方法": "[READMEのクイックスタート](https://github.com/hugogu/next-wiki#quick-start-with-docker)"
          },
          {
            "項目": "公式サイト",
            "入手方法": "[agentcontext.link](https://agentcontext.link)とデモへのリンク"
          },
          {
            "項目": "MCPクライアント",
            "入手方法": "APIキーを指定してnpx -y @next-wiki/mcp-server"
          }
        ],
        "note": "その後ポート3000を開き、初期設定で最初の管理者を作ります。デスクトップ版インストーラーはありません。"
      },
      "requirements": {
        "id": "requirements",
        "title": "動作要件",
        "itemHeadings": true,
        "content": [
          "**DockerとDocker Composeが動くホストが必要です。**"
        ],
        "columns": [
          "項目",
          "出典の記載"
        ],
        "rows": [
          {
            "項目": "ソフトウェア",
            "出典の記載": "Docker と Docker Compose"
          },
          {
            "項目": "データベース",
            "出典の記載": "PostgreSQL 16とpgvector（構成に含まれる）"
          },
          {
            "項目": "AIモデル",
            "出典の記載": "任意。管理画面で設定"
          },
          {
            "項目": "保存先",
            "出典の記載": "標準はPostgreSQL。ローカルファイルやS3互換も可"
          },
          {
            "項目": "画面の言語",
            "出典の記載": "英語と中国語"
          },
          {
            "項目": "RAM・ディスク",
            "出典の記載": "記載なし"
          }
        ],
        "note": "本番向けにはリポジトリに別の導入ガイドがあります。"
      },
      "features": {
        "id": "key-features",
        "title": "出典で確認できる機能",
        "content": [
          "**以下はリポジトリに記載された機能で、ここではテストしていません。**"
        ],
        "items": [
          "**Markdownエディター：**プレビュー、数式、Mermaid図、ページツリー。",
          "**版管理：**差分と論理削除。",
          "**Wiki AI：**ハイブリッド検索と出典。下書きと提案はレビュー対象。",
          "**MCPとREST：**外部エージェント向け。",
          "**記憶アダプター：**HermesとOpenClaw向け。",
          "**任意のFeishuボット：**同じ権限で動作。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**ページは自分のPostgreSQL、または選んだ保存先に残ります。** AI事業者を設定すると、チャット、埋め込み、下書きで送る文章はその事業者の規約のもとで送信されます。READMEによるとAPIキーは範囲が限定され、保存時に暗号化され、監査されます。",
          "暗号化の強さは鍵次第です。Composeの初期値のままだと、DBの複製を持つ人が保存済みの事業者キーを復号できるおそれがあります。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "リポジトリに基づく内容です。PromptQuorumはコード監査も通信の確認もしていません。"
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "向いている人",
        "items": [
          "**Dockerを使い**、自分とエージェントで1つのウィキを使いたい人。",
          "**AIの要約と根拠を**版管理付きで一緒に残したい人。",
          "**コーディングエージェントを**MCPで共有知識に接続する開発者。"
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "限界と未確認の点",
        "items": [
          "**デスクトップやモバイルアプリが必要な人：**ありません。",
          "**成熟度が必要なチーム：**0.x版で保守者は1人です。",
          "**他言語の利用者：**画面は英語と中国語のみです。",
          "**内蔵のローカルモデルを期待する人：**同梱されていません。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "競合と代替",
        "itemHeadings": true,
        "columns": [
          "アプリ",
          "対応環境",
          "価格・ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[Docmost](/ja/power-local-llm/docmost-review)",
            "対応環境": "セルフホスト",
            "価格・ライセンス": "フリーミアム / AGPL-3.0",
            "主な違い": "同時編集のチームウィキ。AIは有料版"
          },
          {
            "アプリ": "[SiYuan](/ja/power-local-llm/siyuan-review)",
            "対応環境": "デスクトップとモバイル",
            "価格・ライセンス": "フリーミアム / AGPL-3.0",
            "主な違い": "ブロック型のローカルメモと任意のAI"
          },
          {
            "アプリ": "[PandaWiki](/ja/power-local-llm/pandawiki-review)",
            "対応環境": "Linux、セルフホスト",
            "価格・ライセンス": "フリーミアム / AGPL-3.0",
            "主な違い": "知識ベース構築。Ollamaでローカルモデル"
          }
        ],
        "note": "価格、ライセンス、対応環境は各プロジェクトのページで確認してください。いずれもnext-wikiと比較テストはしていません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "next-wikiは無料ですか？",
            "a": "リポジトリはApache-2.0です。接続するモデル事業者には料金がかかる場合があります。"
          },
          {
            "q": "AIモデルは必須ですか？",
            "a": "いいえ。READMEによると、モデルがなくても閲覧、検索、編集、出力ができます。"
          },
          {
            "q": "Ollamaで動きますか？",
            "a": "READMEにOllamaの記載はありません。文書化された方法はOpenAI互換の独自エンドポイントなので、自分の環境で試してください。"
          },
          {
            "q": "エージェントは書き込めますか？",
            "a": "はい。MCPサーバーか範囲を限定したキーのREST APIで、キー所有者の権限内で書き込めます。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": "next-wikiは意欲的な小規模プロジェクトです。版管理付きのウィキとエージェント記憶を、緩やかなライセンスのDocker構成にまとめ、AIは使わないこともできます。注意点は、導入の手間、置き換えが必要な初期値、保守者1人の0.x段階、そしてローカルモデルには自分で用意するOpenAI互換サーバーが必要なことです。起動前にComposeファイルを読むセルフホスター向きです。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[next-wiki](https://agentcontext.link): 公式サイト（2026年12月25日確認）。",
          "[GitHub README](https://github.com/hugogu/next-wiki#readme): 機能、導入、事業者、状態。",
          "[docker-compose.yml](https://github.com/hugogu/next-wiki/blob/main/docker-compose.yml): 初期値とポート。",
          "[MCP server guide](https://github.com/hugogu/next-wiki/blob/main/packages/mcp-server/README.md): MCPによるエージェント接続。",
          "[Release v0.9.4](https://github.com/hugogu/next-wiki/releases/tag/v0.9.4): 2026年11月6日のリリース。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Docmostレビュー](/ja/power-local-llm/docmost-review): 任意のAIを備えたセルフホスト型チームウィキ。",
          "[SiYuanレビュー](/ja/power-local-llm/siyuan-review): ローカル重視のメモ環境。",
          "[PandaWikiレビュー](/ja/power-local-llm/pandawiki-review): セルフホスト型の知識ベース構築ツール。",
          "[ローカルAIソフトウェア一覧](/ja/directory)：ローカルAIツールの完全なカタログです。"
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
    "title": "next-wiki: troque as chaves padrão antes de instalar",
    "seoTitle": "next-wiki: troque as chaves padrão antes de instalar",
    "intro": "O [next-wiki](https://agentcontext.link) é uma wiki Markdown auto-hospedada sob Apache-2.0, do desenvolvedor Hugo Gu, que também serve de memória para agentes de IA. Você escreve e publica páginas, pode perguntar a elas por um modelo que configurar e conectar agentes via MCP ou API REST. A versão mais recente, 0.9.4, é de 6 de novembro de 2026. Esta análise se baseia no site do projeto e no repositório; o PromptQuorum não instalou nem testou.",
    "metaDescription": "next-wiki é uma wiki auto-hospedada com chat de IA e memória para agentes. O arquivo Compose tem chaves e senhas padrão: troque antes de usar.",
    "twitterDescription": "next-wiki: wiki Apache-2.0 que também é memória de agentes. Instalação com Docker, segredos padrão, modelos e limites.",
    "audience": "Quem quer hospedar uma wiki com IA opcional e acesso para agentes e precisa conhecer a instalação, os padrões e os modelos.",
    "readTime": "6 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "next-wiki análise",
    "targetKeywords": [
      "next-wiki",
      "nextwiki",
      "next-wiki github",
      "wiki com ia auto-hospedada",
      "wiki para agentes de ia",
      "servidor mcp wiki",
      "llm wiki"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O next-wiki é uma wiki Markdown gratuita e auto-hospedada com revisões, chat de IA opcional com citações e acesso de agentes de IA via MCP.** **Antes de rodar, defina sua própria chave de criptografia e senha do banco, pois o arquivo Compose usa valores públicos como padrão.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O next-wiki usa modelo local?",
        "answer": "O README cita provedores compatíveis com OpenAI e endpoints personalizados compatíveis, então o caminho é um servidor local com essa interface. Ele não cita um motor local como o Ollama, e não testamos nenhum.",
        "bullets": [
          "Docker com Docker Compose; PostgreSQL 16 com pgvector.",
          "Gratuito, Apache-2.0.",
          "A IA é opcional: a wiki funciona sem modelo.",
          "Interface em inglês e chinês."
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
        "label": "O que é o next-wiki?",
        "anchor": "what-is-next-wiki"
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
        "label": "Limites e questões em aberto",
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
            "text": "O next-wiki é uma wiki que você roda e que pessoas e agentes de IA leem e escrevem com as mesmas permissões."
          },
          {
            "type": "plain-terms",
            "text": "Ele guarda suas notas como páginas com histórico; se você ligar um modelo, pode perguntar sobre elas e ver as fontes."
          }
        ],
        "items": [
          "Versão 0.9.4, de 6 de novembro de 2026.",
          "Stack: um contêiner web e PostgreSQL 16 com pgvector.",
          "O administrador configura os provedores de IA, inclusive endpoints compatíveis com OpenAI.",
          "Troque a chave de criptografia e a senha do banco.",
          "O README chama de versão inicial."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Lido em 25 de dezembro de 2026; o PromptQuorum não instalou nem testou o next-wiki."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o next-wiki",
        "content": "**Trate o início rápido como um teste e proteja-o antes de guardar algo privado.**",
        "items": [
          "Segredos padrão: segundo o [arquivo Compose](https://github.com/hugogu/next-wiki/blob/main/docker-compose.yml), a chave que cifra as chaves de API salvas cai para zeros e a senha do banco é \"wiki\". Gere as suas antes.",
          "Rede: a porta web 3000 é publicada no host e a do banco fica presa a 127.0.0.1. Não exponha a configuração inicial a redes não confiáveis: quem chegar primeiro cria a conta de administrador.",
          "Modelos: provedores em nuvem recebem o que você envia; localmente, é preciso um servidor com API compatível com OpenAI.",
          "Alternativas: [Docmost](/pt/power-local-llm/docmost-review), [SiYuan](/pt/power-local-llm/siyuan-review) ou [PandaWiki](/pt/power-local-llm/pandawiki-review).",
          "O que esta página acrescenta: os padrões e a questão dos modelos locais logo no início."
        ],
        "note": "Lido em 25 de dezembro de 2026; o PromptQuorum não instalou nem testou o next-wiki."
      },
      "overview": {
        "id": "what-is-next-wiki",
        "title": "O que é o next-wiki?",
        "content": [
          "**O next-wiki une uma wiki Markdown, um assistente de busca e uma memória para agentes.** As páginas têm rascunhos, revisões, comparação, exclusão reversível, links de entrada e tags; o conteúdo sai em ZIP, sincroniza em um sentido com Git ou vem do Wiki.js.",
          "O chat Wiki AI combina busca por palavras e semântica e mostra citações. No modo opcional LLM Wiki, o material bruto e as páginas geradas ficam em espaços separados. Agentes externos se ligam pelo [pacote de servidor MCP](https://github.com/hugogu/next-wiki/blob/main/packages/mcp-server/README.md) ou pela API REST com chaves de escopo limitado. O código está no [GitHub](https://github.com/hugogu/next-wiki)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": [
          "**Rode com Docker Compose a partir do repositório no GitHub.**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "Docker (qualquer host)",
            "Como obter": "git clone, copie .env.example para .env e rode docker compose up -d --build"
          },
          {
            "Opção": "Guia",
            "Como obter": "[Início rápido no README](https://github.com/hugogu/next-wiki#quick-start-with-docker)"
          },
          {
            "Opção": "Site",
            "Como obter": "[agentcontext.link](https://agentcontext.link) com link para uma demonstração"
          },
          {
            "Opção": "Cliente MCP",
            "Como obter": "npx -y @next-wiki/mcp-server com uma chave de API"
          }
        ],
        "note": "Depois abra a porta 3000 e siga o assistente para criar a primeira conta de administrador. Não há instalador de desktop."
      },
      "requirements": {
        "id": "requirements",
        "title": "Requisitos",
        "itemHeadings": true,
        "content": [
          "**Você precisa de um host com Docker e Docker Compose.**"
        ],
        "columns": [
          "Item",
          "O que dizem as fontes"
        ],
        "rows": [
          {
            "Item": "Software",
            "O que dizem as fontes": "Docker com Docker Compose"
          },
          {
            "Item": "Banco de dados",
            "O que dizem as fontes": "PostgreSQL 16 com pgvector (parte do stack)"
          },
          {
            "Item": "Modelo de IA",
            "O que dizem as fontes": "Opcional; configurado na administração"
          },
          {
            "Item": "Armazenamento",
            "O que dizem as fontes": "PostgreSQL por padrão; arquivos locais ou S3 opcionais"
          },
          {
            "Item": "Idiomas da interface",
            "O que dizem as fontes": "Inglês e chinês"
          },
          {
            "Item": "RAM e disco",
            "O que dizem as fontes": "Sem valores informados"
          }
        ],
        "note": "O repositório tem um guia de implantação separado para produção."
      },
      "features": {
        "id": "key-features",
        "title": "Recursos confirmados pelas fontes",
        "content": [
          "**O repositório descreve estes recursos; nenhum foi testado aqui.**"
        ],
        "items": [
          "**Editor Markdown** com prévia, fórmulas, diagramas Mermaid e árvore de páginas.",
          "**Revisões** com diferenças e exclusão reversível.",
          "**Wiki AI** com busca híbrida e citações; rascunhos e propostas passam por revisão.",
          "**MCP e REST** para agentes externos.",
          "**Adaptadores de memória** para Hermes e OpenClaw.",
          "**Bot Feishu opcional** com as mesmas permissões."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**Suas páginas ficam no seu PostgreSQL ou no armazenamento escolhido.** Ao configurar um provedor de IA, o texto de chat, embeddings ou redação vai para ele sob os termos dele. Segundo o README, as chaves de API têm escopo, são cifradas em repouso e auditadas.",
          "A criptografia vale o que vale a chave: com o valor padrão do Compose, quem tiver uma cópia do banco poderia decifrar as chaves de provedores salvas."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Com base no repositório. O PromptQuorum não auditou o código nem verificou o tráfego."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quem é",
        "items": [
          "**Quem usa Docker** e quer uma wiki para si e para seus agentes.",
          "**Quem quer manter as evidências** junto aos resumos de IA, com revisões.",
          "**Desenvolvedores que ligam agentes de código** a uma base comum via MCP."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Limites e questões em aberto",
        "items": [
          "**Quem quer app de desktop ou celular:** não existe.",
          "**Equipes que exigem maturidade:** é versão 0.x com um único mantenedor.",
          "**Outros idiomas:** a interface só existe em inglês e chinês.",
          "**Quem espera modelos locais embutidos:** nenhum vem junto."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Concorrentes e alternativas",
        "itemHeadings": true,
        "columns": [
          "App",
          "Plataformas",
          "Preço / licença",
          "Principal diferença"
        ],
        "rows": [
          {
            "App": "[Docmost](/pt/power-local-llm/docmost-review)",
            "Plataformas": "Auto-hospedado",
            "Preço / licença": "Freemium / AGPL-3.0",
            "Principal diferença": "Wiki de equipe com edição em tempo real; IA nas edições pagas"
          },
          {
            "App": "[SiYuan](/pt/power-local-llm/siyuan-review)",
            "Plataformas": "Desktop e celular",
            "Preço / licença": "Freemium / AGPL-3.0",
            "Principal diferença": "Notas locais em blocos com IA opcional"
          },
          {
            "App": "[PandaWiki](/pt/power-local-llm/pandawiki-review)",
            "Plataformas": "Linux, auto-hospedado",
            "Preço / licença": "Freemium / AGPL-3.0",
            "Principal diferença": "Criador de bases de conhecimento; modelos locais via Ollama"
          }
        ],
        "note": "Confira preço, licença e plataformas na página de cada projeto; nenhum foi testado contra o next-wiki."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O next-wiki é gratuito?",
            "a": "O repositório é Apache-2.0. Os provedores de modelo que você conectar podem cobrar."
          },
          {
            "q": "Preciso de um modelo de IA?",
            "a": "Não. Segundo o README, a wiki continua legível, pesquisável, editável e exportável sem ele."
          },
          {
            "q": "Funciona com o Ollama?",
            "a": "O README não cita o Ollama. O caminho documentado são endpoints compatíveis com OpenAI; teste no seu ambiente."
          },
          {
            "q": "Agentes podem escrever?",
            "a": "Sim, pelo servidor MCP ou API REST com chaves de escopo, dentro das permissões do dono da chave."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O next-wiki é um projeto pequeno e ambicioso: uma wiki com revisões e memória de agentes em um stack Docker sob licença permissiva, com a IA desligável. Os senões são a instalação, os segredos padrão a trocar, um estado 0.x com um mantenedor e modelos locais que dependem de um servidor compatível com OpenAI seu. Serve a quem hospeda e lê o Compose antes de rodar."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[next-wiki](https://agentcontext.link): site do projeto, consultado em 25 de dezembro de 2026.",
          "[GitHub README](https://github.com/hugogu/next-wiki#readme): recursos, instalação, provedores e status.",
          "[docker-compose.yml](https://github.com/hugogu/next-wiki/blob/main/docker-compose.yml): valores padrão e portas.",
          "[MCP server guide](https://github.com/hugogu/next-wiki/blob/main/packages/mcp-server/README.md): acesso de agentes via MCP.",
          "[Release v0.9.4](https://github.com/hugogu/next-wiki/releases/tag/v0.9.4): versão de 6 de novembro de 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[Docmost: análise](/pt/power-local-llm/docmost-review): uma wiki de equipe auto-hospedada com IA opcional.",
          "[SiYuan: análise](/pt/power-local-llm/siyuan-review): um espaço de notas com foco local.",
          "[PandaWiki: análise](/pt/power-local-llm/pandawiki-review): um criador de bases de conhecimento auto-hospedado.",
          "[Diretório de software de IA local](/pt/directory): o catálogo completo de ferramentas de IA local."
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
    "title": "next-wiki: غيّر المفاتيح الافتراضية قبل التثبيت",
    "seoTitle": "next-wiki: غيّر المفاتيح الافتراضية قبل أن تثبّته",
    "intro": "[next-wiki](https://agentcontext.link) ويكي Markdown مستضاف ذاتيًا برخصة Apache-2.0 من المطوّر Hugo Gu، ويصلح ذاكرةً لوكلاء الذكاء الاصطناعي. تكتب الصفحات وتنشرها، ويمكنك سؤالها عبر نموذج تضبطه، وتربط الوكلاء عبر MCP أو واجهة REST. أحدث إصدار 0.9.4 مؤرخ في 6 نوفمبر 2026. تعتمد هذه المراجعة على موقع المشروع ومستودعه؛ ولم يقم PromptQuorum بتثبيته أو اختباره.",
    "metaDescription": "next-wiki ويكي مستضاف ذاتيًا بدردشة ذكاء اصطناعي وذاكرة للوكلاء. يحوي ملف Compose مفاتيح وكلمات مرور افتراضية، فغيّرها قبل تشغيله.",
    "twitterDescription": "next-wiki: ويكي برخصة Apache-2.0 يعمل ذاكرةً للوكلاء. تثبيت Docker والأسرار الافتراضية وخيارات النماذج والحدود.",
    "audience": "من يريدون استضافة ويكي بذكاء اصطناعي اختياري ووصول للوكلاء ومعرفة التثبيت والقيم الافتراضية وخيارات النماذج.",
    "readTime": "6 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة next-wiki",
    "targetKeywords": [
      "next-wiki",
      "nextwiki",
      "next-wiki github",
      "ويكي ذكاء اصطناعي مستضاف ذاتيًا",
      "ويكي لوكلاء الذكاء الاصطناعي",
      "خادم mcp ويكي",
      "llm wiki"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**next-wiki ويكي Markdown مجاني مستضاف ذاتيًا بسجل مراجعات ودردشة ذكاء اصطناعي اختيارية مع الاستشهادات ووصول للوكلاء عبر MCP.** **قبل تشغيله اضبط مفتاح التشفير وكلمة مرور قاعدة البيانات بنفسك، لأن ملف Compose يعود وإلا إلى قيم افتراضية علنية.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يستطيع next-wiki استخدام نموذج محلي؟",
        "answer": "يذكر README مزوّدين متوافقين مع OpenAI ونقاط وصول مخصصة متوافقة، فالطريق هو خادم محلي يقدّم هذه الواجهة. ولا يسمي محركًا محليًا مثل Ollama، ولم نختبر أيًا منها.",
        "bullets": [
          "Docker مع Docker Compose؛ وPostgreSQL 16 مع pgvector.",
          "مجاني برخصة Apache-2.0.",
          "الذكاء الاصطناعي اختياري: يعمل الويكي دون نموذج.",
          "الواجهة بالإنجليزية والصينية فقط."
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
        "label": "ما هو next-wiki؟",
        "anchor": "what-is-next-wiki"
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
        "label": "ميزات تؤكدها المصادر",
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
            "text": "next-wiki ويكي تشغّله بنفسك، يقرأ فيه ويكتب البشر ووكلاء الذكاء الاصطناعي بالأذونات نفسها."
          },
          {
            "type": "plain-terms",
            "text": "يحفظ ملاحظاتك صفحاتٍ لها سجل، وإذا ربطت نموذجًا أمكنك سؤالها ورؤية المصادر."
          }
        ],
        "items": [
          "الإصدار 0.9.4 بتاريخ 6 نوفمبر 2026.",
          "المكوّنات: حاوية ويب وPostgreSQL 16 مع pgvector.",
          "يضبط المسؤول مزوّدي الذكاء الاصطناعي، ومنها نقاط متوافقة مع OpenAI.",
          "غيّر مفتاح التشفير وكلمة مرور قاعدة البيانات.",
          "يصفه README بأنه إصدار مبكر."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "تمت القراءة في 25 ديسمبر 2026؛ لم يقم PromptQuorum بتثبيت next-wiki أو اختباره."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت next-wiki",
        "content": "**اعتبر البدء السريع إعدادًا تجريبيًا وأمّنه قبل حفظ أي شيء خاص.**",
        "items": [
          "القيم الافتراضية: وفق [ملف Compose](https://github.com/hugogu/next-wiki/blob/main/docker-compose.yml) يكون مفتاح تشفير مفاتيح API المحفوظة أصفارًا، وكلمة مرور قاعدة البيانات «wiki». أنشئ قيمك أولًا.",
          "الشبكة: منفذ الويب 3000 منشور على المضيف، ومنفذ قاعدة البيانات مقيّد بـ 127.0.0.1. أبعد الإعداد الأول عن الشبكات غير الموثوقة، فأول زائر ينشئ حساب المسؤول.",
          "النماذج: يتلقى مزوّدو السحابة ما ترسله؛ وللاستخدام المحلي تحتاج إلى خادم بواجهة متوافقة مع OpenAI.",
          "البدائل: [Docmost](/ar/power-local-llm/docmost-review) أو [SiYuan](/ar/power-local-llm/siyuan-review) أو [PandaWiki](/ar/power-local-llm/pandawiki-review).",
          "ما تضيفه هذه الصفحة: القيم الافتراضية ومسألة النماذج المحلية منذ البداية."
        ],
        "note": "تمت القراءة في 25 ديسمبر 2026؛ لم يقم PromptQuorum بتثبيت next-wiki أو اختباره."
      },
      "overview": {
        "id": "what-is-next-wiki",
        "title": "ما هو next-wiki؟",
        "content": [
          "**يجمع next-wiki بين ويكي Markdown ومساعد بحث وذاكرة للوكلاء.** للصفحات مسودات ومراجعات ومقارنة وحذف قابل للاسترجاع وروابط خلفية ووسوم؛ ويُصدَّر المحتوى ZIP ويتزامن باتجاه واحد مع Git أو يُستورد من Wiki.js.",
          "تجمع دردشة Wiki AI البحث بالكلمات والبحث الدلالي مع الاستشهادات. وفي وضع LLM Wiki الاختياري تُحفظ المواد الخام والصفحات المولَّدة في مساحتين منفصلتين. ويتصل الوكلاء الخارجيون عبر [حزمة خادم MCP](https://github.com/hugogu/next-wiki/blob/main/packages/mcp-server/README.md) أو واجهة REST بمفاتيح محدودة النطاق. الشيفرة على [GitHub](https://github.com/hugogu/next-wiki)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "كيفية الحصول عليه",
        "content": [
          "**شغّله عبر Docker Compose من مستودع GitHub.**"
        ],
        "columns": [
          "الخيار",
          "كيفية الحصول عليه"
        ],
        "rows": [
          {
            "الخيار": "Docker (أي مضيف)",
            "كيفية الحصول عليه": "git clone ثم انسخ .env.example إلى .env ثم docker compose up -d --build"
          },
          {
            "الخيار": "الدليل",
            "كيفية الحصول عليه": "[البدء السريع في README](https://github.com/hugogu/next-wiki#quick-start-with-docker)"
          },
          {
            "الخيار": "الموقع",
            "كيفية الحصول عليه": "[agentcontext.link](https://agentcontext.link) مع رابط لعرض تجريبي"
          },
          {
            "الخيار": "عميل MCP",
            "كيفية الحصول عليه": "npx -y @next-wiki/mcp-server مع مفتاح API"
          }
        ],
        "note": "بعدها افتح المنفذ 3000 وأنشئ أول حساب مسؤول. لا يوجد مثبّت لسطح المكتب."
      },
      "requirements": {
        "id": "requirements",
        "title": "المتطلبات",
        "itemHeadings": true,
        "content": [
          "**تحتاج إلى مضيف يشغّل Docker وDocker Compose.**"
        ],
        "columns": [
          "البند",
          "ما تقوله المصادر"
        ],
        "rows": [
          {
            "البند": "البرمجيات",
            "ما تقوله المصادر": "Docker مع Docker Compose"
          },
          {
            "البند": "قاعدة البيانات",
            "ما تقوله المصادر": "PostgreSQL 16 مع pgvector (ضمن المكوّنات)"
          },
          {
            "البند": "نموذج الذكاء الاصطناعي",
            "ما تقوله المصادر": "اختياري؛ يُضبط في لوحة الإدارة"
          },
          {
            "البند": "التخزين",
            "ما تقوله المصادر": "PostgreSQL افتراضيًا؛ وملفات محلية أو S3 اختياريًا"
          },
          {
            "البند": "لغات الواجهة",
            "ما تقوله المصادر": "الإنجليزية والصينية"
          },
          {
            "البند": "RAM والقرص",
            "ما تقوله المصادر": "لا أرقام مذكورة"
          }
        ],
        "note": "يضم المستودع دليل نشر منفصلًا لبيئة الإنتاج."
      },
      "features": {
        "id": "key-features",
        "title": "ميزات تؤكدها المصادر",
        "content": [
          "**يصف المستودع هذه الميزات؛ ولم تُختبر هنا.**"
        ],
        "items": [
          "**محرر Markdown** مع معاينة ومعادلات ومخططات Mermaid وشجرة صفحات.",
          "**مراجعات** مع الفروق والحذف القابل للاسترجاع.",
          "**Wiki AI** ببحث هجين واستشهادات؛ وتخضع المسودات والمقترحات للمراجعة.",
          "**MCP وREST** للوكلاء الخارجيين.",
          "**موصلات ذاكرة** لـ Hermes وOpenClaw.",
          "**بوت Feishu اختياري** بالأذونات نفسها."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والخصوصية",
        "content": [
          "**تبقى صفحاتك في قاعدة PostgreSQL الخاصة بك أو في التخزين الذي تختاره.** وعند ضبط مزوّد ذكاء اصطناعي يُرسل نص الدردشة والتضمين والصياغة إليه وفق شروطه. ووفق README فإن مفاتيح API محدودة النطاق ومشفّرة ومدققة.",
          "قوة التشفير بقوة المفتاح: مع القيمة الافتراضية في Compose قد يتمكن من يملك نسخة من قاعدة البيانات من فك تشفير مفاتيح المزوّدين المحفوظة."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "استنادًا إلى المستودع. لم يدقق PromptQuorum الشيفرة ولم يفحص حركة الشبكة."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "لمن يناسب",
        "items": [
          "**مستخدمو Docker** الذين يريدون ويكي واحدًا لهم ولوكلائهم.",
          "**من يريدون حفظ الأدلة** بجانب ملخصات الذكاء الاصطناعي مع سجل المراجعات.",
          "**المطوّرون الذين يربطون وكلاء البرمجة** بمعرفة مشتركة عبر MCP."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "الحدود والأسئلة المفتوحة",
        "items": [
          "**من يريد تطبيقًا لسطح المكتب أو الجوال:** لا يوجد.",
          "**الفرق التي تحتاج إلى منتج ناضج:** إصدار 0.x بمسؤول واحد.",
          "**من يحتاج واجهة عربية:** الواجهة بالإنجليزية والصينية فقط.",
          "**من يتوقع نماذج محلية مدمجة:** لا يأتي معه أي نموذج."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "المنافسون والبدائل",
        "itemHeadings": true,
        "columns": [
          "التطبيق",
          "المنصات",
          "السعر / الرخصة",
          "الفرق الرئيسي"
        ],
        "rows": [
          {
            "التطبيق": "[Docmost](/ar/power-local-llm/docmost-review)",
            "المنصات": "مستضاف ذاتيًا",
            "السعر / الرخصة": "نموذج مجاني مع ميزات مدفوعة / AGPL-3.0",
            "الفرق الرئيسي": "ويكي للفرق بتحرير فوري؛ الذكاء الاصطناعي في الإصدارات المدفوعة"
          },
          {
            "التطبيق": "[SiYuan](/ar/power-local-llm/siyuan-review)",
            "المنصات": "سطح المكتب والجوال",
            "السعر / الرخصة": "نموذج مجاني مع ميزات مدفوعة / AGPL-3.0",
            "الفرق الرئيسي": "ملاحظات محلية بالكتل مع ذكاء اصطناعي اختياري"
          },
          {
            "التطبيق": "[PandaWiki](/ar/power-local-llm/pandawiki-review)",
            "المنصات": "Linux، مستضاف ذاتيًا",
            "السعر / الرخصة": "نموذج مجاني مع ميزات مدفوعة / AGPL-3.0",
            "الفرق الرئيسي": "منشئ قواعد معرفة؛ ونماذج محلية عبر Ollama"
          }
        ],
        "note": "تحقق من السعر والرخصة والمنصات في صفحة كل مشروع؛ لم يُختبر أيٌّ منها مقارنةً بـ next-wiki."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل next-wiki مجاني؟",
            "a": "المستودع برخصة Apache-2.0. وقد يتقاضى مزوّدو النماذج الذين تربطهم رسومًا."
          },
          {
            "q": "هل أحتاج إلى نموذج ذكاء اصطناعي؟",
            "a": "لا. يذكر README أن الويكي يبقى قابلًا للقراءة والبحث والتحرير والتصدير دونه."
          },
          {
            "q": "هل يعمل مع Ollama؟",
            "a": "لا يذكر README أداة Ollama. الطريق الموثق هو نقاط مخصصة متوافقة مع OpenAI؛ فاختبره في بيئتك."
          },
          {
            "q": "هل يستطيع الوكلاء الكتابة؟",
            "a": "نعم، عبر خادم MCP أو واجهة REST بمفاتيح محدودة وضمن أذونات صاحب المفتاح."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "next-wiki مشروع صغير وطموح: ويكي بسجل مراجعات وذاكرة للوكلاء في حزمة Docker برخصة متساهلة، ويمكن ترك الذكاء الاصطناعي معطلًا. أما المآخذ فهي جهد التثبيت، وأسرار افتراضية يجب استبدالها، ومرحلة 0.x بمسؤول واحد، ونماذج محلية تعتمد على خادم متوافق مع OpenAI توفّره أنت. يناسب من يستضيفون بأنفسهم ويقرؤون ملف Compose قبل التشغيل."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[next-wiki](https://agentcontext.link): موقع المشروع، اطُّلع عليه في 25 ديسمبر 2026.",
          "[GitHub README](https://github.com/hugogu/next-wiki#readme): الميزات والتثبيت والمزوّدون والحالة.",
          "[docker-compose.yml](https://github.com/hugogu/next-wiki/blob/main/docker-compose.yml): القيم الافتراضية والمنافذ.",
          "[MCP server guide](https://github.com/hugogu/next-wiki/blob/main/packages/mcp-server/README.md): وصول الوكلاء عبر MCP.",
          "[Release v0.9.4](https://github.com/hugogu/next-wiki/releases/tag/v0.9.4): إصدار 6 نوفمبر 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[Docmost: مراجعة](/ar/power-local-llm/docmost-review): ويكي للفرق مستضاف ذاتيًا بذكاء اصطناعي اختياري.",
          "[SiYuan: مراجعة](/ar/power-local-llm/siyuan-review): مساحة ملاحظات تركز على المحلي.",
          "[PandaWiki: مراجعة](/ar/power-local-llm/pandawiki-review): منشئ قواعد معرفة مستضاف ذاتيًا.",
          "[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory): الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي."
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
    "title": "next-wiki：安装前先改掉默认密钥和密码",
    "seoTitle": "next-wiki 评测：安装前先改掉默认密钥和数据库密码",
    "intro": "[next-wiki](https://agentcontext.link) 是开发者 Hugo Gu 发布的 Apache-2.0 自托管 Markdown 维基，同时可作为 AI 智能体的记忆库。你撰写并发布页面，可通过自行配置的模型提问，也能用 MCP 或 REST API 接入智能体。最新版本 0.9.4 发布于 2026年11月6日。本文依据项目网站和代码仓库；PromptQuorum 未安装或测试过它。",
    "metaDescription": "next-wiki 是带 AI 聊天和智能体记忆的自托管维基。其 Compose 文件里预设了默认加密密钥和数据库密码，而且快速上手把 .env 列为可选，运行前请务必先改掉。",
    "twitterDescription": "next-wiki：兼作智能体记忆的 Apache-2.0 维基。Docker 部署、默认机密、模型选项与局限。",
    "audience": "想自托管带可选 AI 和智能体接入的维基、需要了解部署步骤、默认值和模型选项的用户。",
    "readTime": "阅读约6分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "next-wiki 评测",
    "targetKeywords": [
      "next-wiki",
      "nextwiki",
      "next-wiki github",
      "自托管 ai 维基",
      "智能体知识库",
      "mcp wiki 服务器",
      "llm wiki"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**next-wiki 是一个免费的自托管 Markdown 维基，带版本历史、可选的带引用 AI 聊天，并通过 MCP 供 AI 智能体访问。** **运行前请设置自己的加密密钥和数据库密码，否则 Compose 文件会退回到公开的默认值。**",
    "quickAnswerTop": {
      "zh": {
        "question": "next-wiki 能用本地模型吗？",
        "answer": "README 列出了兼容 OpenAI 的服务商和自定义的兼容接口，因此途径是提供该接口的本地服务器。README 没有点名 Ollama 等本地运行时，我们也没有测试过。",
        "bullets": [
          "Docker 与 Docker Compose；PostgreSQL 16 加 pgvector。",
          "免费，Apache-2.0。",
          "AI 是可选项：没有模型维基也能用。",
          "界面语言为英文和中文。"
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
        "label": "next-wiki是什么？",
        "anchor": "what-is-next-wiki"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "运行要求",
        "anchor": "requirements"
      },
      {
        "label": "资料来源确认的功能",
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
        "label": "局限与未确认事项",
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
            "text": "next-wiki 是一个由你自己运行、人和 AI 智能体按同一套权限读写的维基。"
          },
          {
            "type": "plain-terms",
            "text": "它把笔记存成带历史的页面；接上模型后可以提问并看到出处。"
          }
        ],
        "items": [
          "版本 0.9.4，发布于 2026年11月6日。",
          "组成：一个网页容器加带 pgvector 的 PostgreSQL 16。",
          "AI 服务商由管理员配置，支持自定义的 OpenAI 兼容接口。",
          "务必修改默认加密密钥和数据库密码。",
          "README 称之为早期开源版本。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "内容读取于 2026年12月25日；PromptQuorum 未安装或测试过 next-wiki。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 next-wiki 之前",
        "content": "**把快速上手当作试用配置，存放私密内容前先加固。**",
        "items": [
          "默认机密：据 [Compose 文件](https://github.com/hugogu/next-wiki/blob/main/docker-compose.yml)，加密已存 API 密钥的密钥默认为全零，数据库密码为 “wiki”。请先生成自己的值。",
          "网络：网页端口 3000 会暴露在主机上，数据库端口只绑定 127.0.0.1。首个访问者将创建管理员账号，请勿把初始设置页暴露在不可信网络。",
          "模型：云服务商会收到你发送的内容；本地使用需要带 OpenAI 兼容 API 的服务器。",
          "替代方案：[Docmost](/zh/power-local-llm/docmost-review)、[SiYuan](/zh/power-local-llm/siyuan-review)、[PandaWiki](/zh/power-local-llm/pandawiki-review)。",
          "本页补充的内容：开头就说明默认值和本地模型问题。"
        ],
        "note": "内容读取于 2026年12月25日；PromptQuorum 未安装或测试过 next-wiki。"
      },
      "overview": {
        "id": "what-is-next-wiki",
        "title": "next-wiki是什么？",
        "content": [
          "**next-wiki 把 Markdown 维基、检索助手和智能体记忆后端合在一起。** 页面有草稿、版本、对比、软删除、反向链接和标签；内容可导出为 ZIP、单向同步到 Git，或从 Wiki.js 导入。",
          "Wiki AI 聊天结合关键词与语义检索并给出引用。在可选的 LLM Wiki 模式下，原始资料和 AI 生成页面分处不同空间。外部智能体通过 [MCP 服务器包](https://github.com/hugogu/next-wiki/blob/main/packages/mcp-server/README.md) 或带权限范围密钥的 REST API 接入。代码在 [GitHub](https://github.com/hugogu/next-wiki)。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**从 GitHub 仓库用 Docker Compose 运行。**"
        ],
        "columns": [
          "选项",
          "获取方式"
        ],
        "rows": [
          {
            "选项": "Docker（任意主机）",
            "获取方式": "git clone，复制 .env.example 为 .env，然后 docker compose up -d --build"
          },
          {
            "选项": "指南",
            "获取方式": "[README 快速上手](https://github.com/hugogu/next-wiki#quick-start-with-docker)"
          },
          {
            "选项": "网站",
            "获取方式": "[agentcontext.link](https://agentcontext.link)，附演示链接"
          },
          {
            "选项": "MCP 客户端",
            "获取方式": "带 API 密钥运行 npx -y @next-wiki/mcp-server"
          }
        ],
        "note": "之后打开 3000 端口，按向导创建第一个管理员账号。没有桌面安装包。"
      },
      "requirements": {
        "id": "requirements",
        "title": "运行要求",
        "itemHeadings": true,
        "content": [
          "**需要能运行 Docker 和 Docker Compose 的主机。**"
        ],
        "columns": [
          "项目",
          "资料来源的说法"
        ],
        "rows": [
          {
            "项目": "软件",
            "资料来源的说法": "Docker 与 Docker Compose"
          },
          {
            "项目": "数据库",
            "资料来源的说法": "带 pgvector 的 PostgreSQL 16（随栈提供）"
          },
          {
            "项目": "AI 模型",
            "资料来源的说法": "可选；在管理后台配置"
          },
          {
            "项目": "存储",
            "资料来源的说法": "默认 PostgreSQL；本地文件或 S3 兼容存储可选"
          },
          {
            "项目": "界面语言",
            "资料来源的说法": "英文和中文"
          },
          {
            "项目": "内存与磁盘",
            "资料来源的说法": "未给出数值"
          }
        ],
        "note": "生产环境部署请看仓库中单独的部署指南。"
      },
      "features": {
        "id": "key-features",
        "title": "资料来源确认的功能",
        "content": [
          "**以下功能来自代码仓库的描述，本站未测试。**"
        ],
        "items": [
          "**Markdown 编辑器：**预览、公式、Mermaid 图和页面树。",
          "**版本管理：**差异对比和软删除。",
          "**Wiki AI：**混合检索并带引用；草稿和提议需审核。",
          "**MCP 与 REST：**供外部智能体使用。",
          "**记忆适配器：**支持 Hermes 和 OpenClaw。",
          "**可选飞书机器人：**沿用同一权限。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**页面保存在你自己的 PostgreSQL 或所选存储中。** 配置 AI 服务商后，聊天、嵌入或起草时发送的文字会按对方条款传给该服务商。据 README，API 密钥限定范围、静态加密并记录审计。",
          "加密强度取决于密钥：沿用 Compose 默认值时，拿到数据库副本的人可能解密已存的服务商密钥。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "依据代码仓库。PromptQuorum 未审计代码，也未检查网络流量。"
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "适合谁",
        "items": [
          "**熟悉 Docker**、想让自己和智能体共用一个维基的人。",
          "**希望在 AI 摘要旁保留证据**和版本历史的人。",
          "**通过 MCP 把编程智能体接入**共享知识库的开发者。"
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "局限与未确认事项",
        "items": [
          "**需要桌面或手机应用的人：**没有。",
          "**要求产品成熟的团队：**仍是 0.x 版本，单人维护。",
          "**其他语言用户：**界面只有英文和中文。",
          "**期望内置本地模型的人：**不附带任何模型。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "竞品与替代方案",
        "itemHeadings": true,
        "columns": [
          "应用",
          "平台",
          "价格 / 许可证",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[Docmost](/zh/power-local-llm/docmost-review)",
            "平台": "自托管",
            "价格 / 许可证": "免费增值 / AGPL-3.0",
            "主要区别": "支持实时协作的团队维基；AI 属付费版"
          },
          {
            "应用": "[SiYuan](/zh/power-local-llm/siyuan-review)",
            "平台": "桌面与移动端",
            "价格 / 许可证": "免费增值 / AGPL-3.0",
            "主要区别": "基于块的本地笔记，AI 可选"
          },
          {
            "应用": "[PandaWiki](/zh/power-local-llm/pandawiki-review)",
            "平台": "Linux，自托管",
            "价格 / 许可证": "免费增值 / AGPL-3.0",
            "主要区别": "知识库搭建工具；可经 Ollama 用本地模型"
          }
        ],
        "note": "价格、许可证和平台请以各项目页面为准；上述工具均未与 next-wiki 做过对比测试。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "next-wiki 免费吗？",
            "a": "代码仓库采用 Apache-2.0 许可。所接入的模型服务商可能收费。"
          },
          {
            "q": "一定要有 AI 模型吗？",
            "a": "不用。README 称没有模型时维基仍可阅读、搜索、编辑和导出。"
          },
          {
            "q": "能配合 Ollama 吗？",
            "a": "README 没有提到 Ollama。文档给出的途径是自定义的 OpenAI 兼容接口，请在自己的环境测试。"
          },
          {
            "q": "智能体能写入吗？",
            "a": "能，通过 MCP 服务器或带范围密钥的 REST API，且不超过密钥所有者的权限。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "next-wiki 是一个有抱负的小项目：在一个 Docker 栈里提供带版本的维基和智能体记忆，许可宽松，AI 可以不开。需要注意的是：要自己部署、默认机密必须更换、仍处于单人维护的 0.x 阶段，本地模型依赖你自备的 OpenAI 兼容服务器。适合运行前会先读 Compose 文件的自托管用户。"
      },
      "sources": {
        "id": "sources",
        "title": "资料来源",
        "items": [
          "[next-wiki](https://agentcontext.link): 项目网站，2026年12月25日查阅。",
          "[GitHub README](https://github.com/hugogu/next-wiki#readme): 功能、部署、服务商与状态。",
          "[docker-compose.yml](https://github.com/hugogu/next-wiki/blob/main/docker-compose.yml): 默认值与端口。",
          "[MCP server guide](https://github.com/hugogu/next-wiki/blob/main/packages/mcp-server/README.md): 通过 MCP 接入智能体。",
          "[Release v0.9.4](https://github.com/hugogu/next-wiki/releases/tag/v0.9.4): 2026年11月6日的发布版本。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Docmost 评测](/zh/power-local-llm/docmost-review): 带可选 AI 的自托管团队维基。",
          "[SiYuan 评测](/zh/power-local-llm/siyuan-review): 以本地为主的笔记空间。",
          "[PandaWiki 评测](/zh/power-local-llm/pandawiki-review): 自托管知识库搭建工具。",
          "[本地 AI 软件目录](/zh/directory)：本地 AI 工具完整目录。"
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
    "title": "next-wiki: 설치 전에 기본 키부터 바꾸세요",
    "seoTitle": "next-wiki: 설치 전에 기본 암호화 키부터 바꾸세요",
    "intro": "[next-wiki](https://agentcontext.link)는 개발자 Hugo Gu의 Apache-2.0 셀프호스팅 Markdown 위키로, AI 에이전트의 기억 저장소로도 쓸 수 있습니다. 페이지를 작성해 게시하고, 원하면 직접 설정한 모델로 질문하며, MCP나 REST API로 에이전트를 연결합니다. 최신 버전 0.9.4는 2026년 11월 6일자입니다. 이 글은 프로젝트 사이트와 저장소를 바탕으로 했으며 PromptQuorum은 설치하거나 테스트하지 않았습니다.",
    "metaDescription": "next-wiki는 AI 채팅과 에이전트 기억을 갖춘 셀프호스팅 위키입니다. Compose 파일에 기본 키와 암호가 있으니 실행 전에 바꾸세요.",
    "twitterDescription": "next-wiki: 에이전트 기억으로도 쓰는 Apache-2.0 위키. Docker 설치, 기본 비밀값, 모델 선택지와 한계.",
    "audience": "선택형 AI와 에이전트 접근을 갖춘 위키를 직접 운영하며 설치, 기본값, 모델 선택지를 알고 싶은 사용자.",
    "readTime": "6분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "next-wiki 리뷰",
    "targetKeywords": [
      "next-wiki",
      "nextwiki",
      "next-wiki github",
      "셀프호스팅 ai 위키",
      "ai 에이전트 위키",
      "mcp 위키 서버",
      "llm wiki"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**next-wiki는 개정 이력, 출처가 표시되는 선택형 AI 채팅, MCP를 통한 에이전트 접근을 갖춘 무료 셀프호스팅 Markdown 위키입니다.** **실행 전에 직접 암호화 키와 데이터베이스 암호를 정하십시오. 설정하지 않으면 Compose 파일이 공개된 기본값을 씁니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "next-wiki는 로컬 모델을 쓸 수 있습니까?",
        "answer": "README는 OpenAI 호환 업체와 사용자 지정 OpenAI 호환 엔드포인트를 언급하므로, 그 인터페이스를 제공하는 로컬 서버가 방법입니다. Ollama 같은 로컬 런타임은 언급되지 않으며 저희도 시험하지 않았습니다.",
        "bullets": [
          "Docker Compose, PostgreSQL 16과 pgvector.",
          "무료, Apache-2.0.",
          "AI는 선택 사항이며 모델 없이도 위키는 동작합니다.",
          "화면 언어는 영어와 중국어이며 한국어 화면은 안내되어 있지 않습니다."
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
        "label": "설치하기 전에",
        "anchor": "before-you-install"
      },
      {
        "label": "next-wiki란?",
        "anchor": "what-is-next-wiki"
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
        "label": "출처로 확인한 기능",
        "anchor": "key-features"
      },
      {
        "label": "데이터 흐름과 개인정보",
        "anchor": "privacy"
      },
      {
        "label": "추천 대상",
        "anchor": "who-should-use"
      },
      {
        "label": "한계와 미확인 사항",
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
        "id": "tldr",
        "title": "핵심 내용",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "next-wiki는 직접 운영하며 사람과 AI 에이전트가 같은 권한 체계로 읽고 쓰는 위키입니다."
          },
          {
            "type": "plain-terms",
            "text": "메모를 이력이 있는 페이지로 저장하고, 모델을 연결하면 내용을 물어보고 출처를 볼 수 있습니다."
          }
        ],
        "items": [
          "버전 0.9.4, 2026년 11월 6일 출시.",
          "구성: 웹 컨테이너와 pgvector가 포함된 PostgreSQL 16.",
          "AI 업체는 관리자가 설정하며 OpenAI 호환 엔드포인트도 지원합니다.",
          "기본 암호화 키와 DB 암호는 반드시 변경해야 합니다.",
          "README는 초기 오픈소스 버전이라고 설명합니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "2026년 12월 25일에 확인한 내용입니다. PromptQuorum은 next-wiki을 설치하거나 테스트하지 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "next-wiki 설치 전에 확인할 점",
        "content": "**빠른 시작은 시험용 구성으로 보고, 비공개 내용을 넣기 전에 보안 설정을 하십시오.**",
        "items": [
          "기본 비밀값: [Compose 파일](https://github.com/hugogu/next-wiki/blob/main/docker-compose.yml)에 따르면 저장된 API 키를 암호화하는 키는 기본이 모두 0이고 DB 암호는 \"wiki\"입니다. 먼저 직접 값을 만드십시오.",
          "네트워크: 웹 포트 3000은 호스트에 공개되고 DB 포트는 127.0.0.1에만 묶입니다. 첫 방문자가 관리자 계정을 만들므로 초기 설정은 신뢰할 수 없는 망에 노출하지 마십시오.",
          "모델: 클라우드 업체는 보낸 내용을 받습니다. 로컬로 쓰려면 OpenAI 호환 API 서버가 필요합니다.",
          "대안: [Docmost](/ko/power-local-llm/docmost-review), [SiYuan](/ko/power-local-llm/siyuan-review), [PandaWiki](/ko/power-local-llm/pandawiki-review).",
          "이 페이지가 더하는 것: 기본값과 로컬 모델 문제를 처음에 알려 드립니다."
        ],
        "note": "2026년 12월 25일에 확인한 내용입니다. PromptQuorum은 next-wiki을 설치하거나 테스트하지 않았습니다."
      },
      "overview": {
        "id": "what-is-next-wiki",
        "title": "next-wiki란?",
        "content": [
          "**next-wiki는 Markdown 위키, 검색 도우미, 에이전트 기억 백엔드를 합친 것입니다.** 페이지에는 초안, 개정, 비교, 소프트 삭제, 백링크, 태그가 있고 ZIP 내보내기, Git 단방향 동기화, Wiki.js 가져오기를 지원합니다.",
          "Wiki AI 채팅은 키워드와 의미 검색을 함께 쓰고 출처를 표시합니다. 선택형 LLM Wiki 모드에서는 원본 자료와 AI 생성 페이지를 별도 공간에 둡니다. 외부 에이전트는 [MCP 서버 패키지](https://github.com/hugogu/next-wiki/blob/main/packages/mcp-server/README.md)나 범위가 제한된 키의 REST API로 연결합니다. 코드는 [GitHub](https://github.com/hugogu/next-wiki)에 있습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": [
          "**GitHub 저장소에서 Docker Compose로 실행합니다.**"
        ],
        "columns": [
          "항목",
          "받는 방법"
        ],
        "rows": [
          {
            "항목": "Docker(모든 호스트)",
            "받는 방법": "git clone 후 .env.example을 .env로 복사하고 docker compose up -d --build"
          },
          {
            "항목": "안내",
            "받는 방법": "[README 빠른 시작](https://github.com/hugogu/next-wiki#quick-start-with-docker)"
          },
          {
            "항목": "웹사이트",
            "받는 방법": "[agentcontext.link](https://agentcontext.link)와 데모 링크"
          },
          {
            "항목": "MCP 클라이언트",
            "받는 방법": "API 키를 지정해 npx -y @next-wiki/mcp-server"
          }
        ],
        "note": "그다음 3000번 포트를 열고 설정 절차에 따라 첫 관리자 계정을 만듭니다. 데스크톱 설치 파일은 없습니다."
      },
      "requirements": {
        "id": "requirements",
        "title": "요구 사항",
        "itemHeadings": true,
        "content": [
          "**Docker와 Docker Compose가 동작하는 호스트가 필요합니다.**"
        ],
        "columns": [
          "항목",
          "출처의 설명"
        ],
        "rows": [
          {
            "항목": "소프트웨어",
            "출처의 설명": "Docker와 Docker Compose"
          },
          {
            "항목": "데이터베이스",
            "출처의 설명": "pgvector가 포함된 PostgreSQL 16(구성에 포함)"
          },
          {
            "항목": "AI 모델",
            "출처의 설명": "선택, 관리 화면에서 설정"
          },
          {
            "항목": "저장소",
            "출처의 설명": "기본 PostgreSQL, 로컬 파일이나 S3 호환 선택"
          },
          {
            "항목": "화면 언어",
            "출처의 설명": "영어와 중국어"
          },
          {
            "항목": "RAM과 디스크",
            "출처의 설명": "수치 미기재"
          }
        ],
        "note": "운영 환경용으로는 저장소에 별도의 배포 안내가 있습니다."
      },
      "features": {
        "id": "key-features",
        "title": "출처로 확인한 기능",
        "content": [
          "**아래 기능은 저장소 설명에 근거하며 여기서는 테스트하지 않았습니다.**"
        ],
        "items": [
          "**Markdown 편집기:** 미리 보기, 수식, Mermaid 도표, 페이지 트리.",
          "**개정 관리:** 차이 비교와 소프트 삭제.",
          "**Wiki AI:** 혼합 검색과 출처 표시, 초안과 제안은 검토를 거칩니다.",
          "**MCP와 REST:** 외부 에이전트용.",
          "**기억 어댑터:** Hermes와 OpenClaw용.",
          "**선택형 Feishu 봇:** 같은 권한을 따릅니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**페이지는 본인의 PostgreSQL이나 선택한 저장소에 남습니다.** AI 업체를 설정하면 채팅, 임베딩, 초안 작성에 쓰는 글은 해당 업체 약관에 따라 전송됩니다. README에 따르면 API 키는 범위가 제한되고 저장 시 암호화되며 감사 기록이 남습니다.",
          "암호화는 키에 달려 있습니다. Compose 기본값을 그대로 두면 DB 사본을 가진 사람이 저장된 업체 키를 복호화할 수 있습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "저장소에 근거한 내용입니다. PromptQuorum은 코드 감사나 통신 확인을 하지 않았습니다."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "추천 대상",
        "items": [
          "**Docker를 쓰며** 자신과 에이전트가 함께 쓸 위키를 원하는 분.",
          "**AI 요약과 근거를** 개정 이력과 함께 남기려는 분.",
          "**코딩 에이전트를** MCP로 공유 지식에 연결하는 개발자."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "한계와 미확인 사항",
        "items": [
          "**데스크톱이나 모바일 앱이 필요한 분:** 없습니다.",
          "**성숙도가 필요한 팀:** 0.x 버전이며 관리자가 한 명입니다.",
          "**한국어 화면이 필요한 분:** 화면은 영어와 중국어만 안내됩니다.",
          "**내장 로컬 모델을 기대하는 분:** 포함되어 있지 않습니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "경쟁 제품과 대안",
        "itemHeadings": true,
        "columns": [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "주요 차이"
        ],
        "rows": [
          {
            "앱": "[Docmost](/ko/power-local-llm/docmost-review)",
            "플랫폼": "셀프호스팅",
            "가격 / 라이선스": "부분 유료 / AGPL-3.0",
            "주요 차이": "실시간 공동 편집 팀 위키, AI는 유료판"
          },
          {
            "앱": "[SiYuan](/ko/power-local-llm/siyuan-review)",
            "플랫폼": "데스크톱과 모바일",
            "가격 / 라이선스": "부분 유료 / AGPL-3.0",
            "주요 차이": "블록 기반 로컬 메모와 선택형 AI"
          },
          {
            "앱": "[PandaWiki](/ko/power-local-llm/pandawiki-review)",
            "플랫폼": "Linux, 셀프호스팅",
            "가격 / 라이선스": "부분 유료 / AGPL-3.0",
            "주요 차이": "지식 베이스 구축, Ollama로 로컬 모델"
          }
        ],
        "note": "가격, 라이선스, 플랫폼은 각 프로젝트 페이지에서 확인하십시오. 어느 것도 next-wiki과 비교 테스트하지 않았습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "next-wiki는 무료입니까?",
            "a": "저장소는 Apache-2.0입니다. 연결하는 모델 업체는 요금을 받을 수 있습니다."
          },
          {
            "q": "AI 모델이 꼭 필요합니까?",
            "a": "아닙니다. README에 따르면 모델 없이도 읽기, 검색, 편집, 내보내기가 됩니다."
          },
          {
            "q": "Ollama와 동작합니까?",
            "a": "README에는 Ollama 언급이 없습니다. 문서화된 방법은 OpenAI 호환 사용자 지정 엔드포인트이므로 직접 시험해 보십시오."
          },
          {
            "q": "에이전트가 글을 쓸 수 있습니까?",
            "a": "예. MCP 서버나 범위 제한 키의 REST API로 키 소유자 권한 안에서 가능합니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "next-wiki는 야심 있는 소규모 프로젝트입니다. 개정 관리가 되는 위키와 에이전트 기억을 관대한 라이선스의 Docker 구성에 담았고 AI는 꺼 둘 수 있습니다. 설치 작업, 바꿔야 하는 기본 비밀값, 관리자 한 명의 0.x 단계, 로컬 모델에는 직접 준비한 OpenAI 호환 서버가 필요하다는 점이 걸립니다. 실행 전에 Compose 파일을 읽는 셀프호스팅 사용자에게 맞습니다."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[next-wiki](https://agentcontext.link): 프로젝트 사이트, 2026년 12월 25일 확인.",
          "[GitHub README](https://github.com/hugogu/next-wiki#readme): 기능, 설치, 업체, 상태.",
          "[docker-compose.yml](https://github.com/hugogu/next-wiki/blob/main/docker-compose.yml): 기본값과 포트.",
          "[MCP server guide](https://github.com/hugogu/next-wiki/blob/main/packages/mcp-server/README.md): MCP를 통한 에이전트 접근.",
          "[Release v0.9.4](https://github.com/hugogu/next-wiki/releases/tag/v0.9.4): 2026년 11월 6일 릴리스."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Docmost 리뷰](/ko/power-local-llm/docmost-review): 선택형 AI를 갖춘 셀프호스팅 팀 위키.",
          "[SiYuan 리뷰](/ko/power-local-llm/siyuan-review): 로컬 중심의 메모 작업 공간.",
          "[PandaWiki 리뷰](/ko/power-local-llm/pandawiki-review): 셀프호스팅 지식 베이스 구축 도구.",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory): 로컬 AI 도구 전체 목록입니다."
        ]
      }
    }
  },
}
