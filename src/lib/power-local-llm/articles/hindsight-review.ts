// FeatureAppPost review: Hindsight (Hindsight AI, formerly Vectorize). Source-based, not tested by PromptQuorum. Facts read 2026-12-25.
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  "en": {
    "originalSource": "https://hindsight.ai/oss/",
    "nugget": {
      "angle": "runs on local AI: Ollama, LM Studio or built-in llama.cpp",
      "fact": "The models page documents Ollama, LM Studio and a built-in llama.cpp provider; the embedding model and reranker run locally by default.",
      "sourceUrl": "https://hindsight.ai/oss/developer/models",
      "readDate": "2027-01-01"
    },
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Overview & Reference",
    "title": "Hindsight Review: Local AI Memory Server for Agents",
    "seoTitle": "Hindsight Review: Local AI Memory Server for Agents",
    "intro": "Hindsight is an open-source memory server for AI agents: they send it what happened, and ask it later what it knows. The company behind it, formerly Vectorize, now calls itself Hindsight AI. This review is based on the official website, the documentation, the repository and the legal pages, read on 25 December 2026.",
    "metaDescription": "Hindsight review: a free MIT memory server for AI agents that works with Ollama, LM Studio or llama.cpp. Setup, hardware, common mistakes, alternatives.",
    "twitterDescription": "Hindsight review: a free MIT memory server for AI agents that works with Ollama, LM Studio or llama.cpp. Setup, hardware, common mistakes, alternatives.",
    "audience": "Developers who want their AI agents to remember things across sessions and prefer to run the memory server themselves.",
    "readTime": "6 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "hindsight review",
    "targetKeywords": [
      "hindsight review",
      "hindsight memory",
      "hindsight agent memory",
      "vectorize hindsight",
      "hindsight ollama",
      "hindsight mcp",
      "hindsight vs letta"
    ],
    "current_models_mentioned": [
      "Gemma",
      "Llama",
      "GPT",
      "Claude"
    ],
    "current_hardware_mentioned": [
      "Mac",
      "Windows",
      "Linux"
    ],
    "leadAnswerBlock": "**Hindsight is a free memory server for AI agents that can run on local AI: its docs cover Ollama, LM Studio and a built-in llama.cpp, and embeddings and reranking run locally by default.** It turns what your agent sends into facts and returns them later through an API, SDKs or MCP. **Its docs say authentication is off by default, so secure it before anything but your own machine can reach it.**",
    "quickAnswerTop": {
      "en": {
        "question": "Can Hindsight run with local AI only?",
        "answer": "Yes, if you pick a local provider. The [models page](https://hindsight.ai/oss/developer/models) documents Ollama, LM Studio and a built-in llama.cpp option, and the embedding model and reranker run locally by default.",
        "bullets": [
          "The language model is not part of the Docker image; you run it next to Hindsight or use a cloud API.",
          "The published quick start uses an OpenAI key, which sends the processing to OpenAI.",
          "The built-in llama.cpp option needs the pip install with an extra, not the Docker image."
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
        "label": "What Hindsight Is",
        "anchor": "what-is-hindsight"
      },
      {
        "label": "Get Hindsight",
        "anchor": "get-it"
      },
      {
        "label": "How to Set Up Hindsight",
        "anchor": "setup"
      },
      {
        "label": "Hardware Requirements",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Features in the Sources",
        "anchor": "key-features"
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
        "label": "Data and Models",
        "anchor": "privacy"
      },
      {
        "label": "Alternatives",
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
            "text": "Hindsight is a server that stores what your AI agents experience, turns it into facts and returns the relevant ones when asked."
          },
          {
            "type": "plain-terms",
            "text": "Your assistant can remember a decision from last week instead of starting from zero each time."
          }
        ],
        "items": [
          "Release: v1.4.1, published 22 December 2026 on [GitHub](https://github.com/hindsightai/hindsight/releases/tag/v1.4.1), with code changes on 31 December, so no stale-project warning applies.",
          "Platforms: Linux, macOS and Windows; on Intel Macs, pip installs only the slim package, or use Docker.",
          "Cost and licence: self-hosting is free under MIT; the hosted [Hindsight Cloud](https://hindsight.ai/pricing) is billed by usage.",
          "Maker: Vectorize AI, Inc., trading as Hindsight AI and registered in Delaware, according to its [terms](https://hindsight.ai/terms).",
          "Repository: moved from vectorize-io to [hindsightai](https://github.com/hindsightai/hindsight)."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Source-based review. PromptQuorum has not run Hindsight, so memory quality, speed and resource use are not assessed."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install",
        "content": "**Decide who can reach the server, and which model reads your data, before the first start.**",
        "items": [
          "No login: the [configuration reference](https://hindsight.ai/oss/developer/configuration) says Hindsight runs without authentication by default and the MCP endpoint is open. Set `HINDSIGHT_API_TENANT_EXTENSION` with an API key, and `HINDSIGHT_API_MCP_AUTH_TOKEN` for MCP.",
          "Ports: the quick start publishes 8888 (API) and 9999 (web UI), and [Docker publishes to all host addresses](https://docs.docker.com/engine/network/port-publishing/) by default. Use `-p 127.0.0.1:8888:8888 -p 127.0.0.1:9999:9999` for this machine only.",
          "Language: the [default embedding model is English-only](https://hindsight.ai/oss/developer/multilingual). For other languages, switch to a multilingual one such as `BAAI/bge-m3`.",
          "Memory: the [installation guide](https://hindsight.ai/oss/developer/installation) recommends 2 GB of RAM for the full image and says to plan on 8 GB with knowledge banks, before counting the language model.",
          "Alternatives: [Letta](/power-local-llm/letta-review) for agents with built-in memory, [cognee](/power-local-llm/cognee-review) for a knowledge graph, [total-agent-memory](/power-local-llm/total-agent-memory-review) for coding agents over MCP."
        ],
        "note": "What this page adds: the login, port, language and memory facts in one place. Read on 25 December 2026."
      },
      "overview": {
        "id": "what-is-hindsight",
        "title": "What Hindsight Is",
        "content": [
          "**Hindsight does not just save chat logs: it extracts facts from what you send it and builds summaries on top.** Its three main calls are `retain` to store, `recall` to search and `reflect` to reason over memories.",
          "The [website](https://hindsight.ai/oss/) and [documentation](https://hindsight.ai/oss/developer/installation) are the maker's own, and the code is on [GitHub](https://github.com/hindsightai/hindsight). The maker publishes benchmark results."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get Hindsight",
        "content": [
          "**Docker is the recommended route; pip and Helm are also documented.**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "Docker",
            "How to get it": "[Single command in the README](https://github.com/hindsightai/hindsight), full or slim image"
          },
          {
            "Option": "pip",
            "How to get it": "`hindsight-api` or `hindsight-all`, [installation guide](https://hindsight.ai/oss/developer/installation)"
          },
          {
            "Option": "Kubernetes",
            "How to get it": "[Helm chart](https://github.com/hindsightai/hindsight)"
          },
          {
            "Option": "Website",
            "How to get it": "[hindsight.ai/oss](https://hindsight.ai/oss/)"
          },
          {
            "Option": "Privacy policy",
            "How to get it": "[Covers the maker's services](https://hindsight.ai/privacy)"
          },
          {
            "Option": "Source code",
            "How to get it": "[github.com/hindsightai/hindsight](https://github.com/hindsightai/hindsight), MIT"
          }
        ],
        "note": "The full Docker image takes about 4.5 GB on disk, the slim one about 1.4 GB, according to the installation guide."
      },
      "setup": {
        "id": "setup",
        "title": "How to Set Up Hindsight",
        "content": [
          "**These steps follow the [README](https://github.com/hindsightai/hindsight) and the [installation guide](https://hindsight.ai/oss/developer/installation).**"
        ],
        "numberedItems": [
          "Choose the model first. Ollama, LM Studio or a llama.cpp server need no API key; for Ollama set `HINDSIGHT_API_LLM_PROVIDER=ollama` and `HINDSIGHT_API_LLM_BASE_URL`. From a Docker container, that address must point to your host, not to the container itself.",
          "Start the server with both ports bound to this machine: `docker run -it --pull always --name hindsight --restart unless-stopped --shm-size=1g --stop-timeout 75 -p 127.0.0.1:8888:8888 -p 127.0.0.1:9999:9999 -v hindsight-data:/home/hindsight/.pg0 images.hindsight.ai/hindsight:latest`. Add your provider settings with `-e`.",
          "Before anyone else can reach it, turn on the API key and the MCP token.",
          "Open the web UI on port 9999; the API listens on port 8888.",
          "Install a client, for example `pip install hindsight-client`."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Hardware Requirements",
        "items": [
          "**Full image:** 1.5 GB of RAM minimum, 2 GB recommended; about 4.5 GB on disk.",
          "**With knowledge banks:** plan on 8 GB of RAM for the full image.",
          "**Slim image:** 512 MB minimum, 1 GB recommended; it needs external embedding and reranker services.",
          "**Processor:** 2 virtual cores without a GPU are fine for development; a GPU helps the reranker under production load.",
          "**Language model:** not included in these figures."
        ],
        "note": "Figures from the [installation guide](https://hindsight.ai/oss/developer/installation)."
      },
      "features": {
        "id": "key-features",
        "title": "Features in the Sources",
        "content": [
          "**These points come from the README and the documentation.**"
        ],
        "items": [
          "**Memory banks.** Separate stores, for example one per user or agent.",
          "**Retrieval.** Meaning, keyword, linked-entity and time-based search combined, then reranked.",
          "**Connections.** HTTP API, Python, TypeScript and Go clients, a command line tool and an MCP server.",
          "**Coding agents.** An installer wires it into tools such as Claude Code, Codex CLI, Cursor CLI and opencode.",
          "**Database.** An embedded PostgreSQL by default; the guide advises an external one for production."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Usage Examples",
        "items": [
          "**Store a fact:** `client.retain(bank_id=\"my-bank\", content=\"Alice works at Google as a software engineer\")`.",
          "**Search:** `client.recall(bank_id=\"my-bank\", query=\"What does Alice do?\")`.",
          "**Get an answer from memory:** `client.reflect(bank_id=\"my-bank\", query=\"Tell me about Alice\")`.",
          "**Add it to a coding agent:** `npx @vectorize-io/hindsight-coding-agents install claude-code`."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "items": [
          "**A model with a small output limit.** Hindsight expects at least 65,000 output tokens; for a smaller model, lower `HINDSIGHT_API_RETAIN_MAX_COMPLETION_TOKENS`, for example to 16000.",
          "**Mounting a host folder with the wrong owner.** The container runs as user 1000; use the named volume or change the folder’s owner.",
          "**Expecting llama.cpp inside the Docker image.** It is not bundled; run a model server next to Hindsight.",
          "**A changing worker ID.** Docker changes the container name on restart; set `HINDSIGHT_API_WORKER_ID` so unfinished tasks are picked up again."
        ],
        "note": "Sources: [installation guide](https://hindsight.ai/oss/developer/installation) and [models page](https://hindsight.ai/oss/developer/models)."
      },
      "privacy": {
        "id": "privacy",
        "title": "Data and Models",
        "content": [
          "**What you store is processed by the language model you configure.** With Ollama, LM Studio or llama.cpp on your own hardware, that step stays there; with a cloud provider, the text goes to that provider.",
          "The docs also list providers that reuse a ChatGPT, Claude, Cursor or Copilot sign-in. The [models page](https://hindsight.ai/oss/developer/models) marks the Claude Code and Codex ones for personal development use only; for shared or production use, take an API key or a local model.",
          "PromptQuorum did not inspect whether the server sends usage data anywhere."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Alternatives",
        "columns": [
          "App",
          "Platforms",
          "Price / license",
          "Key difference"
        ],
        "rows": [
          {
            "App": "[Letta](/power-local-llm/letta-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / license": "Freemium / Apache 2.0",
            "Key difference": "Agent framework with built-in long-term memory"
          },
          {
            "App": "[cognee](/power-local-llm/cognee-review)",
            "Platforms": "Self-hosted",
            "Price / license": "Free / Apache 2.0",
            "Key difference": "Memory engine built around a knowledge graph"
          },
          {
            "App": "[total-agent-memory](/power-local-llm/total-agent-memory-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / license": "Free / MIT",
            "Key difference": "Local MCP memory aimed at coding agents"
          }
        ],
        "note": "Check each project's current release before choosing."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Do I need an API key?",
            "a": "Not with a local provider such as Ollama or LM Studio. Cloud providers need one."
          },
          {
            "q": "Is the self-hosted version limited?",
            "a": "The pricing page describes it as MIT licensed without restrictions; knowledge and support options differ from the paid cloud and enterprise offers."
          },
          {
            "q": "Does it work on an Intel Mac?",
            "a": "Through the slim package or Docker; the full pip packages do not install there, according to the installation guide."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Hindsight fits developers who want agents to keep memory on a server they control. Turn authentication on, bind the ports to your own machine, pick the model on purpose and change the embedding model if your content is not English. For a simple single-user notes file it is more than needed."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Website](https://hindsight.ai/oss/), [pricing](https://hindsight.ai/pricing), [terms](https://hindsight.ai/terms) and [privacy policy](https://hindsight.ai/privacy) — maker and offers, read 25 December 2026.",
          "[README](https://github.com/hindsightai/hindsight) and [release v1.4.1](https://github.com/hindsightai/hindsight/releases/tag/v1.4.1) — setup, clients and date.",
          "[Configuration](https://hindsight.ai/oss/developer/configuration) and [installation](https://hindsight.ai/oss/developer/installation) — authentication, platforms and memory.",
          "[Models](https://hindsight.ai/oss/developer/models) and [multilingual support](https://hindsight.ai/oss/developer/multilingual) — providers and language limits.",
          "[Docker port publishing](https://docs.docker.com/engine/network/port-publishing/) — default host addresses.",
          "[README](https://github.com/hindsightai/hindsight), [installation guide](https://hindsight.ai/oss/developer/installation) and [models page](https://hindsight.ai/oss/developer/models) — setup, hardware and common mistakes, read 2027-01-01."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Letta Review](/power-local-llm/letta-review) — agents with long-term memory.",
          "[cognee Review](/power-local-llm/cognee-review) — a self-hosted memory engine.",
          "[LongMemory Review](/power-local-llm/longmemory-review) — another memory tool for agents.",
          "[Local LLM Software Directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Hindsight Review: Local AI Memory Server for Agents",
      "description": "Hindsight review: a free MIT memory server for AI agents that works with Ollama, LM Studio or llama.cpp. Setup, hardware, common mistakes, alternatives.",
      "url": "https://www.promptquorum.com/power-local-llm/hindsight-review",
      "inLanguage": "en",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "author": authorRef(),
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Intermediate",
      "proficiencyLevel": "Expert",
      "audience": {
        "@type": "Audience",
        "audienceType": "Developers who build AI agents"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "Hindsight"
        },
        {
          "@type": "Thing",
          "name": "Agent memory"
        },
        {
          "@type": "Thing",
          "name": "Model Context Protocol"
        },
        {
          "@type": "Thing",
          "name": "MIT License"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/hindsight-review"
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
          "name": "Hindsight Review",
          "item": "https://www.promptquorum.com/power-local-llm/hindsight-review"
        }
      ]
    }
  },
  "de": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Overview & Reference",
    "title": "Hindsight Rezension: Agenten-Gedächtnis mit lokaler KI",
    "seoTitle": "Hindsight Rezension: Agenten-Gedächtnis mit lokaler KI",
    "intro": "Hindsight ist ein quelloffener Gedächtnisserver für KI-Agenten: Sie schicken ihm, was passiert ist, und fragen später ab, was er weiß. Das Unternehmen dahinter, früher Vectorize, nennt sich jetzt Hindsight AI. Grundlage dieses Beitrags sind die offizielle Website, die Dokumentation, das Repository und die Rechtstexte, gelesen am 25. Dezember 2026.",
    "metaDescription": "Hindsight Rezension: kostenloser Gedächtnisserver (MIT) für KI-Agenten mit Ollama, LM Studio oder llama.cpp. Einrichtung, Hardware, Fehler, Alternativen.",
    "twitterDescription": "Hindsight Rezension: kostenloser Gedächtnisserver (MIT) für KI-Agenten mit Ollama, LM Studio oder llama.cpp. Einrichtung, Hardware, Fehler, Alternativen.",
    "audience": "Entwickler, deren KI-Agenten sich Dinge über Sitzungen hinweg merken sollen und die den Gedächtnisserver selbst betreiben wollen.",
    "readTime": "6 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "hindsight test",
    "targetKeywords": [
      "hindsight test",
      "hindsight memory",
      "hindsight agenten gedächtnis",
      "vectorize hindsight",
      "hindsight ollama",
      "hindsight mcp",
      "hindsight vs letta"
    ],
    "current_models_mentioned": [
      "Gemma",
      "Llama",
      "GPT",
      "Claude"
    ],
    "current_hardware_mentioned": [
      "Mac",
      "Windows",
      "Linux"
    ],
    "leadAnswerBlock": "**Hindsight ist ein kostenloser Gedächtnisserver für KI-Agenten, der mit lokaler KI laufen kann: Die Doku beschreibt Ollama, LM Studio und ein eingebautes llama.cpp, und Embeddings und Reranking laufen standardmäßig lokal.** Er macht aus dem, was Ihr Agent schickt, Fakten und liefert sie später per API, SDKs oder MCP zurück. **Laut Doku ist die Authentifizierung ab Werk aus; sichern Sie den Server, bevor andere Rechner ihn erreichen.**",
    "quickAnswerTop": {
      "de": {
        "question": "Läuft Hindsight ausschließlich mit lokaler KI?",
        "answer": "Ja, mit einem lokalen Anbieter. Die [Modellseite](https://hindsight.ai/oss/developer/models) beschreibt Ollama, LM Studio und eine eingebaute llama.cpp-Option; Embedding-Modell und Reranker laufen standardmäßig lokal.",
        "bullets": [
          "Das Sprachmodell steckt nicht im Docker-Image; Sie betreiben es daneben oder nutzen eine Cloud-API.",
          "Der veröffentlichte Schnellstart nutzt einen OpenAI-Schlüssel, damit geht die Verarbeitung an OpenAI.",
          "Die eingebaute llama.cpp-Option braucht die pip-Installation mit Zusatzpaket, nicht das Docker-Image."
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
        "label": "Vor der Installation",
        "anchor": "before-you-install"
      },
      {
        "label": "Was Hindsight ist",
        "anchor": "what-is-hindsight"
      },
      {
        "label": "Hindsight beziehen",
        "anchor": "get-it"
      },
      {
        "label": "Hindsight einrichten",
        "anchor": "setup"
      },
      {
        "label": "Hardware-Anforderungen",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Funktionen laut Quellen",
        "anchor": "key-features"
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
        "label": "Daten und Modelle",
        "anchor": "privacy"
      },
      {
        "label": "Alternativen",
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
            "text": "Hindsight ist ein Server, der Erlebnisse Ihrer KI-Agenten speichert, daraus Fakten macht und auf Anfrage die passenden zurückgibt."
          },
          {
            "type": "plain-terms",
            "text": "Ihr Assistent kann sich an eine Entscheidung von letzter Woche erinnern, statt jedes Mal bei null anzufangen."
          }
        ],
        "items": [
          "Version: v1.4.1, veröffentlicht am 22. Dezember 2026 auf [GitHub](https://github.com/hindsightai/hindsight/releases/tag/v1.4.1), mit Codeänderungen am 31. Dezember; eine Warnung wegen veralteter Pflege ist daher nicht nötig.",
          "Plattformen: Linux, macOS und Windows; auf Intel-Macs installiert pip nur das Slim-Paket, alternativ Docker.",
          "Kosten und Lizenz: Selbstbetrieb ist unter MIT kostenlos; die gehostete [Hindsight Cloud](https://hindsight.ai/pricing) wird nach Verbrauch abgerechnet.",
          "Anbieter: Vectorize AI, Inc., auftretend als Hindsight AI und in Delaware registriert, laut den [Nutzungsbedingungen](https://hindsight.ai/terms).",
          "Repository: von vectorize-io nach [hindsightai](https://github.com/hindsightai/hindsight) umgezogen."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Beitrag auf Quellenbasis. PromptQuorum hat Hindsight nicht ausgeführt; Gedächtnisqualität, Tempo und Ressourcenbedarf sind nicht bewertet."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation",
        "content": "**Legen Sie vor dem ersten Start fest, wer den Server erreicht und welches Modell Ihre Daten liest.**",
        "items": [
          "Keine Anmeldung: Laut [Konfigurationsreferenz](https://hindsight.ai/oss/developer/configuration) läuft Hindsight standardmäßig ohne Authentifizierung, und der MCP-Endpunkt ist offen. Setzen Sie `HINDSIGHT_API_TENANT_EXTENSION` mit API-Schlüssel und für MCP `HINDSIGHT_API_MCP_AUTH_TOKEN`.",
          "Ports: Der Schnellstart veröffentlicht 8888 (API) und 9999 (Weboberfläche), und [Docker gibt Ports standardmäßig auf allen Host-Adressen frei](https://docs.docker.com/engine/network/port-publishing/). Nur für diesen Rechner: `-p 127.0.0.1:8888:8888 -p 127.0.0.1:9999:9999`.",
          "Sprache: Das [Standard-Embedding-Modell kann nur Englisch](https://hindsight.ai/oss/developer/multilingual). Für Deutsch wechseln Sie auf ein mehrsprachiges wie `BAAI/bge-m3`.",
          "Speicher: Die [Installationsanleitung](https://hindsight.ai/oss/developer/installation) empfiehlt 2 GB RAM für das volle Image und rät mit Knowledge Banks zu 8 GB, das Sprachmodell nicht mitgerechnet.",
          "Alternativen: [Letta](/de/power-local-llm/letta-review) für Agenten mit eingebautem Gedächtnis, [cognee](/de/power-local-llm/cognee-review) für einen Wissensgraphen, [total-agent-memory](/de/power-local-llm/total-agent-memory-review) für Coding-Agenten über MCP."
        ],
        "note": "Was diese Seite ergänzt: Anmeldung, Ports, Sprache und Speicherbedarf an einer Stelle. Gelesen am 25. Dezember 2026."
      },
      "overview": {
        "id": "what-is-hindsight",
        "title": "Was Hindsight ist",
        "content": [
          "**Hindsight speichert nicht nur Chatverläufe: Es zieht Fakten aus dem Eingesendeten und baut Zusammenfassungen darauf auf.** Die drei Hauptaufrufe sind `retain` zum Speichern, `recall` zum Suchen und `reflect` zum Schlussfolgern.",
          "[Website](https://hindsight.ai/oss/) und [Dokumentation](https://hindsight.ai/oss/developer/installation) stammen vom Anbieter, der Code liegt auf [GitHub](https://github.com/hindsightai/hindsight). Der Anbieter veröffentlicht Benchmark-Ergebnisse."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Hindsight beziehen",
        "content": [
          "**Empfohlen wird Docker; pip und Helm sind ebenfalls dokumentiert.**"
        ],
        "columns": [
          "Option",
          "Bezugsweg"
        ],
        "rows": [
          {
            "Option": "Docker",
            "Bezugsweg": "[Ein Befehl in der README](https://github.com/hindsightai/hindsight), volles oder schlankes Image"
          },
          {
            "Option": "pip",
            "Bezugsweg": "`hindsight-api` oder `hindsight-all`, [Installationsanleitung](https://hindsight.ai/oss/developer/installation)"
          },
          {
            "Option": "Kubernetes",
            "Bezugsweg": "[Helm-Chart](https://github.com/hindsightai/hindsight)"
          },
          {
            "Option": "Website",
            "Bezugsweg": "[hindsight.ai/oss](https://hindsight.ai/oss/)"
          },
          {
            "Option": "Datenschutzerklärung",
            "Bezugsweg": "[Gilt für die Dienste des Anbieters](https://hindsight.ai/privacy)"
          },
          {
            "Option": "Quellcode",
            "Bezugsweg": "[github.com/hindsightai/hindsight](https://github.com/hindsightai/hindsight), MIT"
          }
        ],
        "note": "Laut Installationsanleitung belegt das volle Docker-Image etwa 4,5 GB, das schlanke etwa 1,4 GB."
      },
      "setup": {
        "id": "setup",
        "title": "Hindsight einrichten",
        "content": [
          "**Die Schritte folgen dem [README](https://github.com/hindsightai/hindsight) und der [Installationsanleitung](https://hindsight.ai/oss/developer/installation).**"
        ],
        "numberedItems": [
          "Zuerst das Modell wählen. Ollama, LM Studio oder ein llama.cpp-Server brauchen keinen API-Schlüssel; für Ollama `HINDSIGHT_API_LLM_PROVIDER=ollama` und `HINDSIGHT_API_LLM_BASE_URL` setzen. Aus einem Docker-Container muss die Adresse auf den Host zeigen, nicht auf den Container.",
          "Den Server mit beiden Ports nur auf diesem Rechner starten: `docker run -it --pull always --name hindsight --restart unless-stopped --shm-size=1g --stop-timeout 75 -p 127.0.0.1:8888:8888 -p 127.0.0.1:9999:9999 -v hindsight-data:/home/hindsight/.pg0 images.hindsight.ai/hindsight:latest`. Anbietereinstellungen mit `-e` ergänzen.",
          "Bevor andere darauf zugreifen können, API-Schlüssel und MCP-Token aktivieren.",
          "Die Weboberfläche auf Port 9999 öffnen; die API lauscht auf Port 8888.",
          "Einen Client installieren, etwa mit `pip install hindsight-client`."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Hardware-Anforderungen",
        "items": [
          "**Volles Image:** mindestens 1,5 GB RAM, empfohlen 2 GB; etwa 4,5 GB auf der Festplatte.",
          "**Mit Wissensbanken:** für das volle Image 8 GB RAM einplanen.",
          "**Slim-Image:** mindestens 512 MB, empfohlen 1 GB; braucht externe Dienste für Embeddings und Reranking.",
          "**Prozessor:** 2 virtuelle Kerne ohne GPU reichen zum Entwickeln; unter Produktivlast hilft eine GPU beim Reranker.",
          "**Sprachmodell:** in diesen Werten nicht enthalten."
        ],
        "note": "Angaben aus der [Installationsanleitung](https://hindsight.ai/oss/developer/installation)."
      },
      "features": {
        "id": "key-features",
        "title": "Funktionen laut Quellen",
        "content": [
          "**Diese Punkte stammen aus README und Dokumentation.**"
        ],
        "items": [
          "**Memory Banks.** Getrennte Speicher, etwa je Nutzer oder Agent.",
          "**Suche.** Bedeutung, Stichwort, verknüpfte Entitäten und Zeit kombiniert, danach neu gewichtet.",
          "**Anbindung.** HTTP-API, Clients für Python, TypeScript und Go, ein Kommandozeilenwerkzeug und ein MCP-Server.",
          "**Coding-Agenten.** Ein Installer bindet es in Werkzeuge wie Claude Code, Codex CLI, Cursor CLI und opencode ein.",
          "**Datenbank.** Standardmäßig eingebettetes PostgreSQL; für den Produktivbetrieb rät die Anleitung zu einer externen Datenbank."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Anwendungsbeispiele",
        "items": [
          "**Fakt speichern:** `client.retain(bank_id=\"my-bank\", content=\"Alice works at Google as a software engineer\")`.",
          "**Suchen:** `client.recall(bank_id=\"my-bank\", query=\"What does Alice do?\")`.",
          "**Antwort aus dem Gedächtnis holen:** `client.reflect(bank_id=\"my-bank\", query=\"Tell me about Alice\")`.",
          "**In einen Coding-Agenten einbinden:** `npx @vectorize-io/hindsight-coding-agents install claude-code`."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "items": [
          "**Modell mit kleinem Ausgabelimit.** Hindsight erwartet mindestens 65.000 Ausgabe-Token; bei kleineren Modellen `HINDSIGHT_API_RETAIN_MAX_COMPLETION_TOKENS` senken, etwa auf 16000.",
          "**Host-Ordner mit falschem Besitzer einbinden.** Der Container läuft als Benutzer 1000; das benannte Volume nutzen oder den Besitzer ändern.",
          "**llama.cpp im Docker-Image erwarten.** Es ist nicht enthalten; einen Modellserver neben Hindsight betreiben.",
          "**Wechselnde Worker-ID.** Docker ändert beim Neustart den Containernamen; `HINDSIGHT_API_WORKER_ID` festlegen, damit offene Aufgaben wieder übernommen werden."
        ],
        "note": "Quellen: [Installationsanleitung](https://hindsight.ai/oss/developer/installation) und [Modellseite](https://hindsight.ai/oss/developer/models)."
      },
      "privacy": {
        "id": "privacy",
        "title": "Daten und Modelle",
        "content": [
          "**Gespeichertes wird vom eingestellten Sprachmodell verarbeitet.** Mit Ollama, LM Studio oder llama.cpp auf eigener Hardware bleibt dieser Schritt dort; mit einem Cloud-Anbieter geht der Text dorthin.",
          "Die Doku nennt außerdem Anbieter, die eine Anmeldung bei ChatGPT, Claude, Cursor oder Copilot wiederverwenden. Die [Modellseite](https://hindsight.ai/oss/developer/models) sieht die Varianten Claude Code und Codex nur für die private Entwicklung vor; für gemeinsame oder produktive Nutzung nehmen Sie einen API-Schlüssel oder ein lokales Modell.",
          "PromptQuorum hat nicht untersucht, ob der Server Nutzungsdaten verschickt."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Alternativen",
        "columns": [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Unterschied"
        ],
        "rows": [
          {
            "App": "[Letta](/de/power-local-llm/letta-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Freemium / Apache 2.0",
            "Unterschied": "Agenten-Framework mit eingebautem Langzeitgedächtnis"
          },
          {
            "App": "[cognee](/de/power-local-llm/cognee-review)",
            "Plattformen": "Selbst betrieben",
            "Preis / Lizenz": "Kostenlos / Apache 2.0",
            "Unterschied": "Gedächtnis-Engine auf Basis eines Wissensgraphen"
          },
          {
            "App": "[total-agent-memory](/de/power-local-llm/total-agent-memory-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Unterschied": "Lokales MCP-Gedächtnis für Coding-Agenten"
          }
        ],
        "note": "Prüfen Sie vor der Wahl den aktuellen Stand jedes Projekts."
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Brauche ich einen API-Schlüssel?",
            "a": "Mit einem lokalen Anbieter wie Ollama oder LM Studio nicht. Cloud-Anbieter verlangen einen."
          },
          {
            "q": "Ist die selbst betriebene Version eingeschränkt?",
            "a": "Die Preisseite beschreibt sie als MIT-lizenziert ohne Einschränkungen; Support und Betrieb unterscheiden sich von Cloud- und Enterprise-Angebot."
          },
          {
            "q": "Läuft es auf einem Intel-Mac?",
            "a": "Über das Slim-Paket oder Docker; die vollen pip-Pakete lassen sich dort laut Installationsanleitung nicht installieren."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "Hindsight passt zu Entwicklern, deren Agenten ihr Gedächtnis auf einem eigenen Server behalten sollen. Schalten Sie die Authentifizierung ein, binden Sie die Ports an den eigenen Rechner, wählen Sie das Modell bewusst und tauschen Sie bei deutschen Inhalten das Embedding-Modell. Für eine einfache Notizdatei einer Person ist es mehr als nötig."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Website](https://hindsight.ai/oss/), [Preise](https://hindsight.ai/pricing), [Bedingungen](https://hindsight.ai/terms) und [Datenschutzerklärung](https://hindsight.ai/privacy) — Anbieter und Angebote, gelesen am 25. Dezember 2026.",
          "[README](https://github.com/hindsightai/hindsight) und [Release v1.4.1](https://github.com/hindsightai/hindsight/releases/tag/v1.4.1) — Einrichtung, Clients und Datum.",
          "[Konfiguration](https://hindsight.ai/oss/developer/configuration) und [Installation](https://hindsight.ai/oss/developer/installation) — Authentifizierung, Plattformen und Speicher.",
          "[Modelle](https://hindsight.ai/oss/developer/models) und [Mehrsprachigkeit](https://hindsight.ai/oss/developer/multilingual) — Anbieter und Sprachgrenzen.",
          "[Docker-Portfreigabe](https://docs.docker.com/engine/network/port-publishing/) — voreingestellte Host-Adressen.",
          "[README](https://github.com/hindsightai/hindsight), [Installationsanleitung](https://hindsight.ai/oss/developer/installation) und [Modellseite](https://hindsight.ai/oss/developer/models) — Einrichtung, Hardware und häufige Fehler, gelesen am 2027-01-01."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Letta im Test](/de/power-local-llm/letta-review) — Agenten mit Langzeitgedächtnis.",
          "[cognee im Test](/de/power-local-llm/cognee-review) — eine selbst betriebene Gedächtnis-Engine.",
          "[LongMemory im Test](/de/power-local-llm/longmemory-review) — ein weiteres Gedächtniswerkzeug für Agenten.",
          "[Verzeichnis lokaler KI-Software](/de/directory) — alle Werkzeuge für lokale KI."
        ]
      }
    }
  },
  "es": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Overview & Reference",
    "title": "Hindsight reseña: memoria para agentes con IA local",
    "seoTitle": "Hindsight reseña: memoria para agentes con IA local",
    "intro": "Hindsight es un servidor de memoria de código abierto para agentes de IA: le envían lo ocurrido y más tarde le preguntan qué sabe. La empresa que lo desarrolla, antes Vectorize, se llama ahora Hindsight AI. Este análisis se basa en la web oficial, la documentación, el repositorio y las páginas legales, leídos el 25 de diciembre de 2026.",
    "metaDescription": "Hindsight, reseña: servidor de memoria gratuito (MIT) para agentes de IA con Ollama, LM Studio o llama.cpp. Instalación, hardware, errores y alternativas.",
    "twitterDescription": "Hindsight, reseña: servidor de memoria gratuito (MIT) para agentes de IA con Ollama, LM Studio o llama.cpp. Instalación, hardware, errores y alternativas.",
    "audience": "Desarrolladores que quieren que sus agentes de IA recuerden entre sesiones y prefieren alojar ellos el servidor de memoria.",
    "readTime": "6 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "hindsight análisis",
    "targetKeywords": [
      "hindsight análisis",
      "hindsight memoria",
      "memoria para agentes hindsight",
      "vectorize hindsight",
      "hindsight ollama",
      "hindsight mcp",
      "hindsight vs letta"
    ],
    "current_models_mentioned": [
      "Gemma",
      "Llama",
      "GPT",
      "Claude"
    ],
    "current_hardware_mentioned": [
      "Mac",
      "Windows",
      "Linux"
    ],
    "leadAnswerBlock": "**Hindsight es un servidor de memoria gratuito para agentes de IA que puede funcionar con IA local: su documentación describe Ollama, LM Studio y un llama.cpp integrado, y los embeddings y el reranking se ejecutan en local por defecto.** Convierte lo que envía tu agente en hechos y los devuelve después por API, SDK o MCP. **Según la documentación, la autenticación viene desactivada: protégelo antes de que otros equipos puedan acceder.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Puede Hindsight funcionar solo con IA local?",
        "answer": "Sí, si eliges un proveedor local. La [página de modelos](https://hindsight.ai/oss/developer/models) describe Ollama, LM Studio y una opción llama.cpp integrada, y el modelo de embeddings y el reranker se ejecutan en local por defecto.",
        "bullets": [
          "El modelo de lenguaje no viene en la imagen Docker: lo ejecutas al lado o usas una API en la nube.",
          "El inicio rápido publicado usa una clave de OpenAI, así que el procesamiento va a OpenAI.",
          "La opción llama.cpp integrada requiere la instalación con pip y un extra, no la imagen Docker."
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
        "label": "Qué es Hindsight",
        "anchor": "what-is-hindsight"
      },
      {
        "label": "Cómo obtener Hindsight",
        "anchor": "get-it"
      },
      {
        "label": "Cómo configurar Hindsight",
        "anchor": "setup"
      },
      {
        "label": "Requisitos de hardware",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Funciones según las fuentes",
        "anchor": "key-features"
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
        "label": "Datos y modelos",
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
        "id": "tldr",
        "title": "Puntos clave",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Hindsight es un servidor que guarda lo que viven tus agentes de IA, lo convierte en hechos y devuelve los relevantes cuando se le pide."
          },
          {
            "type": "plain-terms",
            "text": "Tu asistente puede recordar una decisión de la semana pasada en lugar de empezar de cero cada vez."
          }
        ],
        "items": [
          "Versión: v1.4.1, publicada el 22 de diciembre de 2026 en [GitHub](https://github.com/hindsightai/hindsight/releases/tag/v1.4.1), con cambios de código el 31 de diciembre, así que no hace falta aviso de abandono.",
          "Plataformas: Linux, macOS y Windows; en los Mac con Intel, pip solo instala el paquete slim; también sirve Docker.",
          "Coste y licencia: alojarlo tú es gratis bajo MIT; [Hindsight Cloud](https://hindsight.ai/pricing) se factura por uso.",
          "Empresa: Vectorize AI, Inc., que opera como Hindsight AI y está registrada en Delaware, según sus [condiciones](https://hindsight.ai/terms).",
          "Repositorio: trasladado de vectorize-io a [hindsightai](https://github.com/hindsightai/hindsight)."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Análisis basado en fuentes. PromptQuorum no ha ejecutado Hindsight: no se valoran calidad de la memoria, velocidad ni consumo de recursos."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar",
        "content": "**Antes del primer arranque, decide quién puede llegar al servidor y qué modelo leerá tus datos.**",
        "items": [
          "Sin inicio de sesión: la [referencia de configuración](https://hindsight.ai/oss/developer/configuration) dice que Hindsight funciona sin autenticación por defecto y que el punto MCP está abierto. Configura `HINDSIGHT_API_TENANT_EXTENSION` con una clave de API y, para MCP, `HINDSIGHT_API_MCP_AUTH_TOKEN`.",
          "Puertos: el inicio rápido publica el 8888 (API) y el 9999 (interfaz web), y [Docker los publica en todas las direcciones del equipo](https://docs.docker.com/engine/network/port-publishing/) por defecto. Solo para esta máquina: `-p 127.0.0.1:8888:8888 -p 127.0.0.1:9999:9999`.",
          "Idioma: el [modelo de embeddings por defecto solo cubre inglés](https://hindsight.ai/oss/developer/multilingual). Para español cambia a uno multilingüe como `BAAI/bge-m3`.",
          "Memoria: la [guía de instalación](https://hindsight.ai/oss/developer/installation) recomienda 2 GB de RAM para la imagen completa y prever 8 GB con knowledge banks, sin contar el modelo de lenguaje.",
          "Alternativas: [Letta](/es/power-local-llm/letta-review) para agentes con memoria integrada, [cognee](/es/power-local-llm/cognee-review) para un grafo de conocimiento, [total-agent-memory](/es/power-local-llm/total-agent-memory-review) para agentes de código por MCP."
        ],
        "note": "Lo que añade esta página: inicio de sesión, puertos, idioma y memoria en un solo lugar. Leído el 25 de diciembre de 2026."
      },
      "overview": {
        "id": "what-is-hindsight",
        "title": "Qué es Hindsight",
        "content": [
          "**Hindsight no solo guarda conversaciones: extrae hechos de lo que le envías y construye resúmenes sobre ellos.** Sus tres llamadas principales son `retain` para guardar, `recall` para buscar y `reflect` para razonar.",
          "La [web](https://hindsight.ai/oss/) y la [documentación](https://hindsight.ai/oss/developer/installation) son del propio fabricante y el código está en [GitHub](https://github.com/hindsightai/hindsight). El fabricante publica resultados de benchmarks."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo obtener Hindsight",
        "content": [
          "**La vía recomendada es Docker; también están documentados pip y Helm.**"
        ],
        "columns": [
          "Opción",
          "Cómo obtenerla"
        ],
        "rows": [
          {
            "Opción": "Docker",
            "Cómo obtenerla": "[Un comando en el README](https://github.com/hindsightai/hindsight), imagen completa o slim"
          },
          {
            "Opción": "pip",
            "Cómo obtenerla": "`hindsight-api` o `hindsight-all`, [guía de instalación](https://hindsight.ai/oss/developer/installation)"
          },
          {
            "Opción": "Kubernetes",
            "Cómo obtenerla": "[Chart de Helm](https://github.com/hindsightai/hindsight)"
          },
          {
            "Opción": "Sitio web",
            "Cómo obtenerla": "[hindsight.ai/oss](https://hindsight.ai/oss/)"
          },
          {
            "Opción": "Política de privacidad",
            "Cómo obtenerla": "[Cubre los servicios del fabricante](https://hindsight.ai/privacy)"
          },
          {
            "Opción": "Código fuente",
            "Cómo obtenerla": "[github.com/hindsightai/hindsight](https://github.com/hindsightai/hindsight), MIT"
          }
        ],
        "note": "Según la guía de instalación, la imagen Docker completa ocupa unos 4.5 GB y la slim unos 1.4 GB."
      },
      "setup": {
        "id": "setup",
        "title": "Cómo configurar Hindsight",
        "content": [
          "**Estos pasos siguen el [README](https://github.com/hindsightai/hindsight) y la [guía de instalación](https://hindsight.ai/oss/developer/installation).**"
        ],
        "numberedItems": [
          "Elige primero el modelo. Ollama, LM Studio o un servidor llama.cpp no necesitan clave de API; para Ollama define `HINDSIGHT_API_LLM_PROVIDER=ollama` y `HINDSIGHT_API_LLM_BASE_URL`. Desde un contenedor Docker, esa dirección debe apuntar al equipo anfitrión y no al contenedor.",
          "Arranca el servidor con los dos puertos limitados a este equipo: `docker run -it --pull always --name hindsight --restart unless-stopped --shm-size=1g --stop-timeout 75 -p 127.0.0.1:8888:8888 -p 127.0.0.1:9999:9999 -v hindsight-data:/home/hindsight/.pg0 images.hindsight.ai/hindsight:latest`. Añade los ajustes del proveedor con `-e`.",
          "Antes de que otros puedan acceder, activa la clave de API y el token de MCP.",
          "Abre la interfaz web en el puerto 9999; la API escucha en el 8888.",
          "Instala un cliente, por ejemplo con `pip install hindsight-client`."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware",
        "items": [
          "**Imagen completa:** 1,5 GB de RAM como mínimo, 2 GB recomendados; unos 4,5 GB en disco.",
          "**Con bancos de conocimiento:** prevé 8 GB de RAM para la imagen completa.",
          "**Imagen slim:** 512 MB como mínimo, 1 GB recomendado; necesita servicios externos de embeddings y reranking.",
          "**Procesador:** 2 núcleos virtuales sin GPU bastan para desarrollar; en producción, una GPU ayuda al reranker.",
          "**Modelo de lenguaje:** no incluido en estas cifras."
        ],
        "note": "Cifras de la [guía de instalación](https://hindsight.ai/oss/developer/installation)."
      },
      "features": {
        "id": "key-features",
        "title": "Funciones según las fuentes",
        "content": [
          "**Estos puntos salen del README y la documentación.**"
        ],
        "items": [
          "**Bancos de memoria.** Almacenes separados, por ejemplo uno por usuario o agente.",
          "**Recuperación.** Búsqueda por significado, palabra clave, entidades enlazadas y tiempo, con reordenación posterior.",
          "**Conexiones.** API HTTP, clientes para Python, TypeScript y Go, herramienta de línea de comandos y servidor MCP.",
          "**Agentes de código.** Un instalador lo conecta con herramientas como Claude Code, Codex CLI, Cursor CLI y opencode.",
          "**Base de datos.** PostgreSQL embebido por defecto; la guía aconseja una externa para producción."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Ejemplos de uso",
        "items": [
          "**Guardar un hecho:** `client.retain(bank_id=\"my-bank\", content=\"Alice works at Google as a software engineer\")`.",
          "**Buscar:** `client.recall(bank_id=\"my-bank\", query=\"What does Alice do?\")`.",
          "**Obtener una respuesta de la memoria:** `client.reflect(bank_id=\"my-bank\", query=\"Tell me about Alice\")`.",
          "**Conectar un agente de código:** `npx @vectorize-io/hindsight-coding-agents install claude-code`."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores comunes",
        "items": [
          "**Un modelo con salida limitada.** Hindsight espera al menos 65.000 tokens de salida; con un modelo menor, baja `HINDSIGHT_API_RETAIN_MAX_COMPLETION_TOKENS`, por ejemplo a 16000.",
          "**Montar una carpeta del anfitrión con el propietario equivocado.** El contenedor corre como usuario 1000; usa el volumen con nombre o cambia el propietario.",
          "**Esperar llama.cpp dentro de la imagen Docker.** No viene incluido; ejecuta un servidor de modelos junto a Hindsight.",
          "**Un ID de worker que cambia.** Docker cambia el nombre del contenedor al reiniciar; fija `HINDSIGHT_API_WORKER_ID` para que se retomen las tareas pendientes."
        ],
        "note": "Fuentes: [guía de instalación](https://hindsight.ai/oss/developer/installation) y [página de modelos](https://hindsight.ai/oss/developer/models)."
      },
      "privacy": {
        "id": "privacy",
        "title": "Datos y modelos",
        "content": [
          "**Lo que guardas lo procesa el modelo de lenguaje configurado.** Con Ollama, LM Studio o llama.cpp en tu hardware, ese paso se queda ahí; con un proveedor en la nube, el texto viaja hasta él.",
          "La documentación incluye además proveedores que reutilizan un inicio de sesión de ChatGPT, Claude, Cursor o Copilot. La [página de modelos](https://hindsight.ai/oss/developer/models) reserva los de Claude Code y Codex al desarrollo personal; para uso compartido o en producción usa una clave de API o un modelo local.",
          "PromptQuorum no inspeccionó si el servidor envía datos de uso."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Alternativas",
        "columns": [
          "App",
          "Plataformas",
          "Precio / licencia",
          "Diferencia principal"
        ],
        "rows": [
          {
            "App": "[Letta](/es/power-local-llm/letta-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Freemium / Apache 2.0",
            "Diferencia principal": "Framework de agentes con memoria a largo plazo integrada"
          },
          {
            "App": "[cognee](/es/power-local-llm/cognee-review)",
            "Plataformas": "Autoalojado",
            "Precio / licencia": "Gratis / Apache 2.0",
            "Diferencia principal": "Motor de memoria basado en un grafo de conocimiento"
          },
          {
            "App": "[total-agent-memory](/es/power-local-llm/total-agent-memory-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia principal": "Memoria MCP local para agentes de código"
          }
        ],
        "note": "Comprueba la versión actual de cada proyecto antes de elegir."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Necesito una clave de API?",
            "a": "No con un proveedor local como Ollama o LM Studio. Los proveedores en la nube sí la exigen."
          },
          {
            "q": "¿Está limitada la versión autoalojada?",
            "a": "La página de precios la describe con licencia MIT y sin restricciones; el soporte y la operación difieren de las ofertas en la nube y para empresas."
          },
          {
            "q": "¿Funciona en un Mac con Intel?",
            "a": "Con el paquete slim o con Docker; según la guía, los paquetes pip completos no se instalan allí."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "Hindsight encaja con desarrolladores que quieren que sus agentes conserven la memoria en un servidor propio. Activa la autenticación, limita los puertos a tu equipo, elige el modelo a conciencia y cambia el modelo de embeddings si tu contenido está en español. Para un simple archivo de notas de una persona es demasiado."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Web](https://hindsight.ai/oss/), [precios](https://hindsight.ai/pricing), [condiciones](https://hindsight.ai/terms) y [privacidad](https://hindsight.ai/privacy) — fabricante y ofertas, leídos el 25 de diciembre de 2026.",
          "[README](https://github.com/hindsightai/hindsight) y [versión v1.4.1](https://github.com/hindsightai/hindsight/releases/tag/v1.4.1) — instalación, clientes y fecha.",
          "[Configuración](https://hindsight.ai/oss/developer/configuration) e [instalación](https://hindsight.ai/oss/developer/installation) — autenticación, plataformas y memoria.",
          "[Modelos](https://hindsight.ai/oss/developer/models) y [soporte multilingüe](https://hindsight.ai/oss/developer/multilingual) — proveedores y límites de idioma.",
          "[Publicación de puertos en Docker](https://docs.docker.com/engine/network/port-publishing/) — direcciones por defecto.",
          "[README](https://github.com/hindsightai/hindsight), [guía de instalación](https://hindsight.ai/oss/developer/installation) y [página de modelos](https://hindsight.ai/oss/developer/models) — instalación, hardware y errores, leídos el 2027-01-01."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Análisis de Letta](/es/power-local-llm/letta-review) — agentes con memoria a largo plazo.",
          "[Análisis de cognee](/es/power-local-llm/cognee-review) — un motor de memoria autoalojado.",
          "[Análisis de LongMemory](/es/power-local-llm/longmemory-review) — otra herramienta de memoria para agentes.",
          "[Directorio de software de IA local](/es/directory) — todas las herramientas de IA local."
        ]
      }
    }
  },
  "fr": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Overview & Reference",
    "title": "Hindsight : avis sur la mémoire d’agents avec IA locale",
    "seoTitle": "Hindsight : avis sur la mémoire d’agents avec IA locale",
    "intro": "Hindsight est un serveur de mémoire open source pour agents IA : ils lui envoient ce qui s'est passé, puis lui demandent plus tard ce qu'il sait. La société qui le développe, auparavant Vectorize, s'appelle désormais Hindsight AI. Cette analyse s'appuie sur le site officiel, la documentation, le dépôt et les pages légales, consultés le 25 décembre 2026.",
    "metaDescription": "Hindsight, avis : serveur de mémoire gratuit (MIT) pour agents IA, avec Ollama, LM Studio ou llama.cpp. Installation, matériel, erreurs, alternatives.",
    "twitterDescription": "Hindsight, avis : serveur de mémoire gratuit (MIT) pour agents IA, avec Ollama, LM Studio ou llama.cpp. Installation, matériel, erreurs, alternatives.",
    "audience": "Les développeurs qui veulent que leurs agents IA se souviennent d'une session à l'autre et préfèrent héberger eux-mêmes la mémoire.",
    "readTime": "6 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "hindsight avis",
    "targetKeywords": [
      "hindsight avis",
      "hindsight mémoire",
      "mémoire pour agents hindsight",
      "vectorize hindsight",
      "hindsight ollama",
      "hindsight mcp",
      "hindsight vs letta"
    ],
    "current_models_mentioned": [
      "Gemma",
      "Llama",
      "GPT",
      "Claude"
    ],
    "current_hardware_mentioned": [
      "Mac",
      "Windows",
      "Linux"
    ],
    "leadAnswerBlock": "**Hindsight est un serveur de mémoire gratuit pour agents IA qui peut fonctionner avec une IA locale : sa documentation décrit Ollama, LM Studio et un llama.cpp intégré, et embeddings et reranking tournent en local par défaut.** Il transforme ce que votre agent envoie en faits et les restitue plus tard via une API, des SDK ou MCP. **Selon la documentation, l’authentification est désactivée par défaut : sécurisez le serveur avant que d’autres machines puissent l’atteindre.**",
    "quickAnswerTop": {
      "fr": {
        "question": "Hindsight peut-il fonctionner uniquement avec de l'IA locale ?",
        "answer": "Oui, avec un fournisseur local. La [page des modèles](https://hindsight.ai/oss/developer/models) documente Ollama, LM Studio et une option llama.cpp intégrée ; le modèle d'embedding et le reranker tournent en local par défaut.",
        "bullets": [
          "Le modèle de langage n'est pas dans l'image Docker : vous le lancez à côté ou utilisez une API cloud.",
          "Le démarrage rapide publié utilise une clé OpenAI, donc le traitement part chez OpenAI.",
          "L'option llama.cpp intégrée nécessite l'installation pip avec un extra, pas l'image Docker."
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
        "label": "Qu'est-ce que Hindsight",
        "anchor": "what-is-hindsight"
      },
      {
        "label": "Obtenir Hindsight",
        "anchor": "get-it"
      },
      {
        "label": "Installer et configurer Hindsight",
        "anchor": "setup"
      },
      {
        "label": "Configuration requise",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Fonctions selon les sources",
        "anchor": "key-features"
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
        "label": "Données et modèles",
        "anchor": "privacy"
      },
      {
        "label": "Alternatives",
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
            "text": "Hindsight est un serveur qui enregistre le vécu de vos agents IA, en tire des faits et renvoie les plus pertinents sur demande."
          },
          {
            "type": "plain-terms",
            "text": "Votre assistant peut se rappeler une décision de la semaine dernière au lieu de repartir de zéro à chaque fois."
          }
        ],
        "items": [
          "Version : v1.4.1, publiée le 22 décembre 2026 sur [GitHub](https://github.com/hindsightai/hindsight/releases/tag/v1.4.1), avec des changements de code le 31 décembre ; aucun avertissement d'abandon n'est donc nécessaire.",
          "Plateformes : Linux, macOS et Windows ; sur Mac Intel, pip n'installe que le paquet slim, ou passez par Docker.",
          "Coût et licence : l'auto-hébergement est gratuit sous MIT ; [Hindsight Cloud](https://hindsight.ai/pricing) est facturé à l'usage.",
          "Éditeur : Vectorize AI, Inc., exerçant sous le nom Hindsight AI et immatriculée au Delaware, selon ses [conditions](https://hindsight.ai/terms).",
          "Dépôt : déplacé de vectorize-io vers [hindsightai](https://github.com/hindsightai/hindsight)."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Analyse fondée sur les sources. PromptQuorum n'a pas exécuté Hindsight : qualité de la mémoire, vitesse et consommation ne sont pas évaluées."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d'installer",
        "content": "**Avant le premier démarrage, décidez qui peut atteindre le serveur et quel modèle lira vos données.**",
        "items": [
          "Pas d'authentification : la [référence de configuration](https://hindsight.ai/oss/developer/configuration) indique que Hindsight fonctionne sans authentification par défaut et que le point d'accès MCP est ouvert. Définissez `HINDSIGHT_API_TENANT_EXTENSION` avec une clé d'API et, pour MCP, `HINDSIGHT_API_MCP_AUTH_TOKEN`.",
          "Ports : le démarrage rapide publie 8888 (API) et 9999 (interface web), et [Docker les publie sur toutes les adresses de l'hôte](https://docs.docker.com/engine/network/port-publishing/) par défaut. Pour cette machine seule : `-p 127.0.0.1:8888:8888 -p 127.0.0.1:9999:9999`.",
          "Langue : le [modèle d'embedding par défaut ne gère que l'anglais](https://hindsight.ai/oss/developer/multilingual). Pour le français, passez à un modèle multilingue comme `BAAI/bge-m3`.",
          "Mémoire : le [guide d'installation](https://hindsight.ai/oss/developer/installation) recommande 2 Go de RAM pour l'image complète et d'en prévoir 8 avec les knowledge banks, hors modèle de langage.",
          "Alternatives : [Letta](/fr/power-local-llm/letta-review) pour des agents à mémoire intégrée, [cognee](/fr/power-local-llm/cognee-review) pour un graphe de connaissances, [total-agent-memory](/fr/power-local-llm/total-agent-memory-review) pour les agents de code via MCP."
        ],
        "note": "L'apport de cette page : authentification, ports, langue et mémoire réunis. Consulté le 25 décembre 2026."
      },
      "overview": {
        "id": "what-is-hindsight",
        "title": "Qu'est-ce que Hindsight",
        "content": [
          "**Hindsight ne se contente pas d'archiver les conversations : il extrait des faits de ce que vous envoyez et construit des synthèses par-dessus.** Ses trois appels principaux sont `retain` pour enregistrer, `recall` pour chercher et `reflect` pour raisonner.",
          "Le [site](https://hindsight.ai/oss/) et la [documentation](https://hindsight.ai/oss/developer/installation) sont ceux de l'éditeur, et le code est sur [GitHub](https://github.com/hindsightai/hindsight). L'éditeur publie des résultats de benchmarks."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir Hindsight",
        "content": [
          "**La voie recommandée est Docker ; pip et Helm sont aussi documentés.**"
        ],
        "columns": [
          "Option",
          "Comment l'obtenir"
        ],
        "rows": [
          {
            "Option": "Docker",
            "Comment l'obtenir": "[Une commande dans le README](https://github.com/hindsightai/hindsight), image complète ou slim"
          },
          {
            "Option": "pip",
            "Comment l'obtenir": "`hindsight-api` ou `hindsight-all`, [guide d'installation](https://hindsight.ai/oss/developer/installation)"
          },
          {
            "Option": "Kubernetes",
            "Comment l'obtenir": "[Chart Helm](https://github.com/hindsightai/hindsight)"
          },
          {
            "Option": "Site web",
            "Comment l'obtenir": "[hindsight.ai/oss](https://hindsight.ai/oss/)"
          },
          {
            "Option": "Politique de confidentialité",
            "Comment l'obtenir": "[Couvre les services de l'éditeur](https://hindsight.ai/privacy)"
          },
          {
            "Option": "Code source",
            "Comment l'obtenir": "[github.com/hindsightai/hindsight](https://github.com/hindsightai/hindsight), MIT"
          }
        ],
        "note": "Selon le guide d'installation, l'image Docker complète occupe environ 4.5 Go et la version slim environ 1.4 Go."
      },
      "setup": {
        "id": "setup",
        "title": "Installer et configurer Hindsight",
        "content": [
          "**Ces étapes suivent le [README](https://github.com/hindsightai/hindsight) et le [guide d’installation](https://hindsight.ai/oss/developer/installation).**"
        ],
        "numberedItems": [
          "Choisissez d’abord le modèle. Ollama, LM Studio ou un serveur llama.cpp n’exigent pas de clé d’API ; pour Ollama, définissez `HINDSIGHT_API_LLM_PROVIDER=ollama` et `HINDSIGHT_API_LLM_BASE_URL`. Depuis un conteneur Docker, cette adresse doit viser l’hôte et non le conteneur.",
          "Démarrez le serveur avec les deux ports limités à cette machine : `docker run -it --pull always --name hindsight --restart unless-stopped --shm-size=1g --stop-timeout 75 -p 127.0.0.1:8888:8888 -p 127.0.0.1:9999:9999 -v hindsight-data:/home/hindsight/.pg0 images.hindsight.ai/hindsight:latest`. Ajoutez les réglages du fournisseur avec `-e`.",
          "Avant que d’autres puissent y accéder, activez la clé d’API et le jeton MCP.",
          "Ouvrez l’interface web sur le port 9999 ; l’API écoute sur le port 8888.",
          "Installez un client, par exemple avec `pip install hindsight-client`."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Configuration requise",
        "items": [
          "**Image complète :** 1,5 Go de RAM au minimum, 2 Go recommandés ; environ 4,5 Go sur le disque.",
          "**Avec les bases de connaissances :** prévoyez 8 Go de RAM pour l’image complète.",
          "**Image slim :** 512 Mo au minimum, 1 Go recommandé ; elle demande des services externes d’embeddings et de reranking.",
          "**Processeur :** 2 cœurs virtuels sans GPU suffisent pour développer ; en production, un GPU aide le reranker.",
          "**Modèle de langage :** non compris dans ces chiffres."
        ],
        "note": "Chiffres du [guide d’installation](https://hindsight.ai/oss/developer/installation)."
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions selon les sources",
        "content": [
          "**Ces points viennent du README et de la documentation.**"
        ],
        "items": [
          "**Banques de mémoire.** Des espaces séparés, par exemple un par utilisateur ou par agent.",
          "**Recherche.** Sens, mots clés, entités liées et temporalité combinés, puis reclassement.",
          "**Connexions.** API HTTP, clients Python, TypeScript et Go, outil en ligne de commande et serveur MCP.",
          "**Agents de code.** Un installateur le relie à des outils comme Claude Code, Codex CLI, Cursor CLI et opencode.",
          "**Base de données.** PostgreSQL embarqué par défaut ; le guide conseille une base externe en production."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemples d’utilisation",
        "items": [
          "**Enregistrer un fait :** `client.retain(bank_id=\"my-bank\", content=\"Alice works at Google as a software engineer\")`.",
          "**Chercher :** `client.recall(bank_id=\"my-bank\", query=\"What does Alice do?\")`.",
          "**Obtenir une réponse de la mémoire :** `client.reflect(bank_id=\"my-bank\", query=\"Tell me about Alice\")`.",
          "**Brancher un agent de code :** `npx @vectorize-io/hindsight-coding-agents install claude-code`."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs fréquentes",
        "items": [
          "**Un modèle à sortie limitée.** Hindsight attend au moins 65 000 tokens de sortie ; pour un modèle plus petit, abaissez `HINDSIGHT_API_RETAIN_MAX_COMPLETION_TOKENS`, par exemple à 16000.",
          "**Monter un dossier hôte au mauvais propriétaire.** Le conteneur tourne sous l’utilisateur 1000 ; prenez le volume nommé ou changez le propriétaire.",
          "**Attendre llama.cpp dans l’image Docker.** Il n’y est pas ; lancez un serveur de modèle à côté de Hindsight.",
          "**Un identifiant de worker changeant.** Docker change le nom du conteneur au redémarrage ; fixez `HINDSIGHT_API_WORKER_ID` pour que les tâches en cours soient reprises."
        ],
        "note": "Sources : [guide d’installation](https://hindsight.ai/oss/developer/installation) et [page des modèles](https://hindsight.ai/oss/developer/models)."
      },
      "privacy": {
        "id": "privacy",
        "title": "Données et modèles",
        "content": [
          "**Ce que vous enregistrez est traité par le modèle de langage configuré.** Avec Ollama, LM Studio ou llama.cpp sur votre matériel, cette étape reste sur place ; avec un fournisseur cloud, le texte lui est envoyé.",
          "La documentation propose aussi des fournisseurs qui réutilisent une connexion ChatGPT, Claude, Cursor ou Copilot. La [page des modèles](https://hindsight.ai/oss/developer/models) réserve ceux de Claude Code et Codex au développement personnel ; pour un usage partagé ou en production, prenez une clé d'API ou un modèle local.",
          "PromptQuorum n’a pas vérifié si le serveur transmet des données d’usage."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Alternatives",
        "columns": [
          "Application",
          "Plateformes",
          "Prix / licence",
          "Différence principale"
        ],
        "rows": [
          {
            "Application": "[Letta](/fr/power-local-llm/letta-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Freemium / Apache 2.0",
            "Différence principale": "Framework d'agents avec mémoire longue intégrée"
          },
          {
            "Application": "[cognee](/fr/power-local-llm/cognee-review)",
            "Plateformes": "Auto-hébergé",
            "Prix / licence": "Gratuit / Apache 2.0",
            "Différence principale": "Moteur de mémoire fondé sur un graphe de connaissances"
          },
          {
            "Application": "[total-agent-memory](/fr/power-local-llm/total-agent-memory-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Mémoire MCP locale pour agents de code"
          }
        ],
        "note": "Vérifiez la version actuelle de chaque projet avant de choisir."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Faut-il une clé d'API ?",
            "a": "Pas avec un fournisseur local comme Ollama ou LM Studio. Les fournisseurs cloud en exigent une."
          },
          {
            "q": "La version auto-hébergée est-elle bridée ?",
            "a": "La page des tarifs la décrit sous licence MIT et sans restrictions ; l'assistance et l'exploitation diffèrent des offres cloud et entreprise."
          },
          {
            "q": "Fonctionne-t-il sur un Mac Intel ?",
            "a": "Avec le paquet slim ou Docker ; selon le guide, les paquets pip complets ne s'y installent pas."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Hindsight convient aux développeurs qui veulent que la mémoire de leurs agents reste sur leur propre serveur. Activez l'authentification, limitez les ports à votre machine, choisissez le modèle en connaissance de cause et changez le modèle d'embedding si vos contenus sont en français. Pour un simple fichier de notes personnel, c'est beaucoup."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site](https://hindsight.ai/oss/), [tarifs](https://hindsight.ai/pricing), [conditions](https://hindsight.ai/terms) et [confidentialité](https://hindsight.ai/privacy) — éditeur et offres, consultés le 25 décembre 2026.",
          "[README](https://github.com/hindsightai/hindsight) et [version v1.4.1](https://github.com/hindsightai/hindsight/releases/tag/v1.4.1) — installation, clients et date.",
          "[Configuration](https://hindsight.ai/oss/developer/configuration) et [installation](https://hindsight.ai/oss/developer/installation) — authentification, plateformes et mémoire.",
          "[Modèles](https://hindsight.ai/oss/developer/models) et [prise en charge multilingue](https://hindsight.ai/oss/developer/multilingual) — fournisseurs et limites de langue.",
          "[Publication des ports Docker](https://docs.docker.com/engine/network/port-publishing/) — adresses par défaut.",
          "[README](https://github.com/hindsightai/hindsight), [guide d’installation](https://hindsight.ai/oss/developer/installation) et [page des modèles](https://hindsight.ai/oss/developer/models) — installation, matériel et erreurs, lus le 2027-01-01."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Analyse de Letta](/fr/power-local-llm/letta-review) — des agents à mémoire longue.",
          "[Analyse de cognee](/fr/power-local-llm/cognee-review) — un moteur de mémoire auto-hébergé.",
          "[Analyse de LongMemory](/fr/power-local-llm/longmemory-review) — un autre outil de mémoire pour agents.",
          "[Annuaire des logiciels d'IA locale](/fr/directory) — tous les outils d'IA locale."
        ]
      }
    }
  },
  "ja": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Overview & Reference",
    "title": "Hindsightレビュー：ローカルAIで動くエージェント記憶",
    "seoTitle": "Hindsightレビュー：ローカルAIで動くエージェント記憶",
    "intro": "HindsightはAIエージェント向けのオープンソースの記憶サーバーです。起きたことを送っておき、後で何を知っているかを尋ねます。開発元の旧Vectorizeは、現在Hindsight AIを名乗っています。本記事は公式サイト、ドキュメント、リポジトリ、規約類を2026年12月25日に確認してまとめました。",
    "metaDescription": "Hindsightレビュー。Ollama、LM Studio、llama.cppで使える、AIエージェント向けの無料の記憶サーバー（MIT）。設定手順、必要環境、よくある失敗、代替候補を紹介します。",
    "twitterDescription": "Hindsightレビュー。Ollama、LM Studio、llama.cppで使える、AIエージェント向けの無料の記憶サーバー（MIT）。設定手順、必要環境、よくある失敗、代替候補を紹介します。",
    "audience": "AIエージェントにセッションをまたいだ記憶を持たせたく、記憶サーバーを自分で運用したい開発者。",
    "readTime": "6分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "hindsight 使い方",
    "targetKeywords": [
      "hindsight 使い方",
      "hindsight memory",
      "hindsight エージェント 記憶",
      "vectorize hindsight",
      "hindsight ollama",
      "hindsight mcp",
      "hindsight letta 比較"
    ],
    "current_models_mentioned": [
      "Gemma",
      "Llama",
      "GPT",
      "Claude"
    ],
    "current_hardware_mentioned": [
      "Mac",
      "Windows",
      "Linux"
    ],
    "leadAnswerBlock": "**Hindsightは、ローカルAIで動かせるAIエージェント向けの無料の記憶サーバーです。ドキュメントにはOllama、LM Studio、内蔵llama.cppの設定があり、埋め込みと再順位付けは標準でローカル実行です。** エージェントが送った内容を事実に変え、後でAPI、SDK、MCPから返します。**ドキュメントによると認証は初期状態で無効なので、ほかの端末から届く前に保護してください。**",
    "quickAnswerTop": {
      "ja": {
        "question": "HindsightはローカルAIだけで動きますか？",
        "answer": "ローカルのプロバイダーを選べば動きます。[モデルのページ](https://hindsight.ai/oss/developer/models)にはOllama、LM Studio、内蔵llama.cppの設定があり、埋め込みモデルとリランカーは標準でローカル実行です。",
        "bullets": [
          "言語モデルはDockerイメージに含まれません。別途動かすか、クラウドAPIを使います。",
          "公開されているクイックスタートはOpenAIのキーを使うため、処理はOpenAIに送られます。",
          "内蔵llama.cppはDockerイメージではなく、追加パッケージ付きのpipインストールが必要です。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "すぐわかる回答",
        "anchor": "quick-answer"
      },
      {
        "label": "インストール前の確認",
        "anchor": "before-you-install"
      },
      {
        "label": "Hindsightとは",
        "anchor": "what-is-hindsight"
      },
      {
        "label": "Hindsightの入手方法",
        "anchor": "get-it"
      },
      {
        "label": "Hindsightの設定手順",
        "anchor": "setup"
      },
      {
        "label": "必要な環境",
        "anchor": "hardware-requirements"
      },
      {
        "label": "公開情報にある機能",
        "anchor": "key-features"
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
        "label": "データとモデル",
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
            "text": "HindsightはAIエージェントの経験を保存して事実に整理し、求めに応じて関連するものを返すサーバーです。"
          },
          {
            "type": "plain-terms",
            "text": "アシスタントが毎回ゼロから始めず、先週の決定を思い出せるようになります。"
          }
        ],
        "items": [
          "バージョン：v1.4.1は2026年12月22日に[GitHub](https://github.com/hindsightai/hindsight/releases/tag/v1.4.1)で公開され、12月31日にもコード変更があるため、更新停止の警告は不要です。",
          "対応OS：Linux、macOS、Windows。Intel Macではpipで入るのはslimパッケージのみで、Dockerも使えます。",
          "費用とライセンス：自前運用はMITで無料。ホスト型の[Hindsight Cloud](https://hindsight.ai/pricing)は利用量課金です。",
          "開発元：[利用規約](https://hindsight.ai/terms)によると、Hindsight AIの名で事業を行うデラウェア州登録のVectorize AI, Inc.です。",
          "リポジトリ：vectorize-ioから[hindsightai](https://github.com/hindsightai/hindsight)に移りました。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "公開情報にもとづく記事です。PromptQuorumはHindsightを実行していないため、記憶の質、速度、必要リソースは評価していません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "インストール前の確認",
        "content": "**初回起動の前に、誰がサーバーに届くか、どのモデルがデータを読むかを決めてください。**",
        "items": [
          "認証なし：[設定リファレンス](https://hindsight.ai/oss/developer/configuration)によると標準では認証がなく、MCPの接続口も開いています。`HINDSIGHT_API_TENANT_EXTENSION`とAPIキーを設定し、MCPには`HINDSIGHT_API_MCP_AUTH_TOKEN`を使います。",
          "ポート：クイックスタートは8888（API）と9999（Web画面）を公開し、[Dockerは標準でホストの全アドレスに公開します](https://docs.docker.com/engine/network/port-publishing/)。このPCだけなら`-p 127.0.0.1:8888:8888 -p 127.0.0.1:9999:9999`とします。",
          "言語：[標準の埋め込みモデルは英語専用](https://hindsight.ai/oss/developer/multilingual)です。日本語を扱うなら`BAAI/bge-m3`などの多言語モデルに切り替えます。同じページには日本語の保存例もあります。",
          "メモリ：[インストールガイド](https://hindsight.ai/oss/developer/installation)はfullイメージに2 GBを推奨し、knowledge banksを使うなら8 GBを見込むよう案内しています（言語モデルは別）。",
          "代替：記憶機能を内蔵するエージェントなら[Letta](/ja/power-local-llm/letta-review)、知識グラフなら[cognee](/ja/power-local-llm/cognee-review)、コーディングエージェント向けMCPなら[total-agent-memory](/ja/power-local-llm/total-agent-memory-review)があります。"
        ],
        "note": "このページの役割：認証、ポート、言語、メモリの注意点を一か所にまとめています。2026年12月25日確認。"
      },
      "overview": {
        "id": "what-is-hindsight",
        "title": "Hindsightとは",
        "content": [
          "**Hindsightは会話ログを保存するだけでなく、送られた内容から事実を抽出し、その上に要約を作ります。** 主な呼び出しは保存の`retain`、検索の`recall`、考察の`reflect`の三つです。",
          "[公式サイト](https://hindsight.ai/oss/)と[ドキュメント](https://hindsight.ai/oss/developer/installation)は開発元のもので、コードは[GitHub](https://github.com/hindsightai/hindsight)にあります。開発元はベンチマーク結果を公開しています。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Hindsightの入手方法",
        "content": [
          "**推奨はDockerです。pipとHelmの手順もあります。**"
        ],
        "columns": [
          "方法",
          "入手先"
        ],
        "rows": [
          {
            "方法": "Docker",
            "入手先": "[READMEの1行コマンド](https://github.com/hindsightai/hindsight)、fullとslimのイメージ"
          },
          {
            "方法": "pip",
            "入手先": "`hindsight-api`または`hindsight-all`、[インストールガイド](https://hindsight.ai/oss/developer/installation)"
          },
          {
            "方法": "Kubernetes",
            "入手先": "[Helmチャート](https://github.com/hindsightai/hindsight)"
          },
          {
            "方法": "公式サイト",
            "入手先": "[hindsight.ai/oss](https://hindsight.ai/oss/)"
          },
          {
            "方法": "プライバシーポリシー",
            "入手先": "[開発元のサービスが対象](https://hindsight.ai/privacy)"
          },
          {
            "方法": "ソースコード",
            "入手先": "[github.com/hindsightai/hindsight](https://github.com/hindsightai/hindsight)、MIT"
          }
        ],
        "note": "インストールガイドによると、fullのDockerイメージは約4.5 GB、slimは約1.4 GBです。"
      },
      "setup": {
        "id": "setup",
        "title": "Hindsightの設定手順",
        "content": [
          "**手順は[README](https://github.com/hindsightai/hindsight)と[インストールガイド](https://hindsight.ai/oss/developer/installation)に沿っています。**"
        ],
        "numberedItems": [
          "まずモデルを選びます。Ollama、LM Studio、llama.cppサーバーはAPIキーが不要です。Ollamaでは`HINDSIGHT_API_LLM_PROVIDER=ollama`と`HINDSIGHT_API_LLM_BASE_URL`を設定します。Dockerコンテナからは、コンテナ自身ではなくホストを指すアドレスが必要です。",
          "2つのポートをこのPCに限定してサーバーを起動します：`docker run -it --pull always --name hindsight --restart unless-stopped --shm-size=1g --stop-timeout 75 -p 127.0.0.1:8888:8888 -p 127.0.0.1:9999:9999 -v hindsight-data:/home/hindsight/.pg0 images.hindsight.ai/hindsight:latest`。プロバイダーの設定は`-e`で追加します。",
          "ほかの人が接続できるようになる前に、APIキーとMCPトークンを有効にします。",
          "Web画面はポート9999で開きます。APIはポート8888で待ち受けます。",
          "クライアントをインストールします（例：`pip install hindsight-client`）。"
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "必要な環境",
        "items": [
          "**フルイメージ：** RAMは最低1.5GB、推奨2GB。ディスクは約4.5GB。",
          "**ナレッジバンクを使う場合：** フルイメージでは8GBのRAMを見込みます。",
          "**スリムイメージ：** 最低512MB、推奨1GB。埋め込みと再順位付けに外部サービスが必要です。",
          "**CPU：** 開発用途ならGPUなしの2仮想コアで足ります。本番の負荷ではGPUが再順位付けに役立ちます。",
          "**言語モデル：** 上の数値には含まれません。"
        ],
        "note": "数値は[インストールガイド](https://hindsight.ai/oss/developer/installation)によります。"
      },
      "features": {
        "id": "key-features",
        "title": "公開情報にある機能",
        "content": [
          "**以下はREADMEとドキュメントの内容です。**"
        ],
        "items": [
          "**メモリーバンク。** ユーザーやエージェントごとに分けられる保存領域。",
          "**検索。** 意味、キーワード、関連する対象、時間の検索を組み合わせて並べ替えます。",
          "**接続方法。** HTTP API、Python・TypeScript・Goのクライアント、コマンドラインツール、MCPサーバー。",
          "**コーディングエージェント。** インストーラーでClaude Code、Codex CLI、Cursor CLI、opencodeなどに組み込めます。",
          "**データベース。** 標準は組み込みPostgreSQLで、本番では外部のものが推奨されています。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使い方の例",
        "items": [
          "**事実を保存する：**`client.retain(bank_id=\"my-bank\", content=\"Alice works at Google as a software engineer\")`。",
          "**検索する：**`client.recall(bank_id=\"my-bank\", query=\"What does Alice do?\")`。",
          "**記憶から回答を得る：**`client.reflect(bank_id=\"my-bank\", query=\"Tell me about Alice\")`。",
          "**コーディングエージェントに組み込む：**`npx @vectorize-io/hindsight-coding-agents install claude-code`。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくある失敗",
        "items": [
          "**出力上限の小さいモデルを使う。** Hindsightは65,000以上の出力トークンを想定しています。小さいモデルでは`HINDSIGHT_API_RETAIN_MAX_COMPLETION_TOKENS`を16000などに下げます。",
          "**所有者の違うホストのフォルダーをマウントする。** コンテナはユーザー1000で動きます。名前付きボリュームを使うか所有者を変えます。",
          "**Dockerイメージにllama.cppがあると思う。** 同梱されていません。モデルサーバーを別に動かします。",
          "**ワーカーIDが変わる。** Dockerは再起動でコンテナ名を変えるため、`HINDSIGHT_API_WORKER_ID`を固定すると未完了の処理が引き継がれます。"
        ],
        "note": "出典：[インストールガイド](https://hindsight.ai/oss/developer/installation)と[モデルのページ](https://hindsight.ai/oss/developer/models)。"
      },
      "privacy": {
        "id": "privacy",
        "title": "データとモデル",
        "content": [
          "**保存した内容は、設定した言語モデルが処理します。** 自分のハードウェアでOllama、LM Studio、llama.cppを使えばその処理は手元に残り、クラウド事業者ならテキストがそこへ送られます。",
          "ドキュメントにはChatGPT、Claude、Cursor、Copilotのサインインを再利用するプロバイダーもあります。[モデルのページ](https://hindsight.ai/oss/developer/models)はClaude CodeとCodexの方式を個人の開発用に限っています。共有や本番ではAPIキーかローカルモデルを使ってください。",
          "サーバーが利用データを送るかどうかは、PromptQuorumは調べていません。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "代替ツール",
        "columns": [
          "アプリ",
          "対応OS",
          "価格／ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[Letta](/ja/power-local-llm/letta-review)",
            "対応OS": "Mac, Windows, Linux",
            "価格／ライセンス": "Freemium / Apache 2.0",
            "主な違い": "長期記憶を内蔵するエージェント基盤"
          },
          {
            "アプリ": "[cognee](/ja/power-local-llm/cognee-review)",
            "対応OS": "自前運用",
            "価格／ライセンス": "無料 / Apache 2.0",
            "主な違い": "知識グラフを中心にした記憶エンジン"
          },
          {
            "アプリ": "[total-agent-memory](/ja/power-local-llm/total-agent-memory-review)",
            "対応OS": "Mac, Windows, Linux",
            "価格／ライセンス": "無料 / MIT",
            "主な違い": "コーディングエージェント向けのローカルMCP記憶"
          }
        ],
        "note": "選ぶ前に各プロジェクトの最新版を確認してください。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "APIキーは必要ですか？",
            "a": "OllamaやLM Studioなどローカルのプロバイダーなら不要です。クラウドの事業者では必要です。"
          },
          {
            "q": "自前運用版には制限がありますか？",
            "a": "料金ページはMITライセンスで制限なしと説明しています。サポートや運用はクラウド版や企業向けと異なります。"
          },
          {
            "q": "Intel Macで動きますか？",
            "a": "slimパッケージかDockerで利用できます。ガイドによると、fullのpipパッケージはインストールできません。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": "Hindsightは、エージェントの記憶を自分のサーバーに置きたい開発者に向いています。認証を有効にし、ポートを自分のPCに限定し、モデルを意識して選び、日本語を扱うなら埋め込みモデルを替えてください。一人分の簡単なメモファイルで足りる用途には大がかりです。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[公式サイト](https://hindsight.ai/oss/)、[料金](https://hindsight.ai/pricing)、[利用規約](https://hindsight.ai/terms)、[プライバシーポリシー](https://hindsight.ai/privacy) — 開発元と提供内容（2026年12月25日確認）。",
          "[README](https://github.com/hindsightai/hindsight)と[リリースv1.4.1](https://github.com/hindsightai/hindsight/releases/tag/v1.4.1) — 導入、クライアント、日付。",
          "[設定](https://hindsight.ai/oss/developer/configuration)と[インストール](https://hindsight.ai/oss/developer/installation) — 認証、対応OS、メモリ。",
          "[モデル](https://hindsight.ai/oss/developer/models)と[多言語対応](https://hindsight.ai/oss/developer/multilingual) — プロバイダーと言語の制限。",
          "[Dockerのポート公開](https://docs.docker.com/engine/network/port-publishing/) — 標準の公開先アドレス。",
          "[README](https://github.com/hindsightai/hindsight)、[インストールガイド](https://hindsight.ai/oss/developer/installation)、[モデルのページ](https://hindsight.ai/oss/developer/models) — 設定、必要環境、よくある失敗、2027-01-01確認。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Lettaレビュー](/ja/power-local-llm/letta-review) — 長期記憶を持つエージェント。",
          "[cogneeレビュー](/ja/power-local-llm/cognee-review) — 自前運用の記憶エンジン。",
          "[LongMemoryレビュー](/ja/power-local-llm/longmemory-review) — エージェント向けの別の記憶ツール。",
          "[ローカルAIソフト一覧](/ja/directory) — ローカルAIツールの総覧。"
        ]
      }
    }
  },
  "pt": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Overview & Reference",
    "title": "Hindsight: análise da memória para agentes com IA local",
    "seoTitle": "Hindsight: análise da memória para agentes com IA local",
    "intro": "O Hindsight é um servidor de memória de código aberto para agentes de IA: eles enviam o que aconteceu e depois perguntam o que ele sabe. A empresa responsável, antes chamada Vectorize, agora se apresenta como Hindsight AI. Esta análise se baseia no site oficial, na documentação, no repositório e nas páginas legais, lidos em 25 de dezembro de 2026.",
    "metaDescription": "Hindsight, análise: servidor de memória grátis (MIT) para agentes de IA com Ollama, LM Studio ou llama.cpp. Instalação, hardware, erros e alternativas.",
    "twitterDescription": "Hindsight, análise: servidor de memória grátis (MIT) para agentes de IA com Ollama, LM Studio ou llama.cpp. Instalação, hardware, erros e alternativas.",
    "audience": "Desenvolvedores que querem que seus agentes de IA lembrem entre sessões e preferem rodar o próprio servidor de memória.",
    "readTime": "6 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "hindsight análise",
    "targetKeywords": [
      "hindsight análise",
      "hindsight memória",
      "memória para agentes hindsight",
      "vectorize hindsight",
      "hindsight ollama",
      "hindsight mcp",
      "hindsight vs letta"
    ],
    "current_models_mentioned": [
      "Gemma",
      "Llama",
      "GPT",
      "Claude"
    ],
    "current_hardware_mentioned": [
      "Mac",
      "Windows",
      "Linux"
    ],
    "leadAnswerBlock": "**O Hindsight é um servidor de memória grátis para agentes de IA que pode rodar com IA local: a documentação descreve Ollama, LM Studio e um llama.cpp embutido, e embeddings e reranking rodam localmente por padrão.** Ele transforma o que o agente envia em fatos e os devolve depois por API, SDKs ou MCP. **Segundo a documentação, a autenticação vem desligada: proteja o servidor antes que outras máquinas o alcancem.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O Hindsight roda só com IA local?",
        "answer": "Sim, com um provedor local. A [página de modelos](https://hindsight.ai/oss/developer/models) documenta Ollama, LM Studio e uma opção llama.cpp embutida, e o modelo de embeddings e o reranker rodam localmente por padrão.",
        "bullets": [
          "O modelo de linguagem não vem na imagem Docker: você o roda ao lado ou usa uma API na nuvem.",
          "O início rápido publicado usa uma chave da OpenAI, então o processamento vai para a OpenAI.",
          "A opção llama.cpp embutida exige instalação por pip com um extra, não a imagem Docker."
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
        "label": "O que é o Hindsight",
        "anchor": "what-is-hindsight"
      },
      {
        "label": "Como obter o Hindsight",
        "anchor": "get-it"
      },
      {
        "label": "Como configurar o Hindsight",
        "anchor": "setup"
      },
      {
        "label": "Requisitos de hardware",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Recursos segundo as fontes",
        "anchor": "key-features"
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
        "label": "Dados e modelos",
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
        "id": "tldr",
        "title": "Pontos principais",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "O Hindsight é um servidor que guarda o que seus agentes de IA vivenciam, transforma em fatos e devolve os relevantes quando solicitado."
          },
          {
            "type": "plain-terms",
            "text": "Seu assistente pode lembrar uma decisão da semana passada em vez de começar do zero toda vez."
          }
        ],
        "items": [
          "Versão: v1.4.1, publicada em 22 de dezembro de 2026 no [GitHub](https://github.com/hindsightai/hindsight/releases/tag/v1.4.1), com mudanças no código em 31 de dezembro; por isso não há aviso de projeto parado.",
          "Plataformas: Linux, macOS e Windows; em Macs com Intel, o pip instala só o pacote slim; o Docker também serve.",
          "Custo e licença: hospedar você mesmo é gratuito sob MIT; o [Hindsight Cloud](https://hindsight.ai/pricing) é cobrado por uso.",
          "Empresa: Vectorize AI, Inc., que atua como Hindsight AI e é registrada em Delaware, segundo os [termos](https://hindsight.ai/terms).",
          "Repositório: mudou de vectorize-io para [hindsightai](https://github.com/hindsightai/hindsight)."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Análise baseada em fontes. A PromptQuorum não executou o Hindsight: qualidade da memória, velocidade e consumo de recursos não foram avaliados."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar",
        "content": "**Antes da primeira inicialização, decida quem pode alcançar o servidor e qual modelo vai ler seus dados.**",
        "items": [
          "Sem autenticação: a [referência de configuração](https://hindsight.ai/oss/developer/configuration) diz que o Hindsight roda sem autenticação por padrão e que o ponto MCP fica aberto. Defina `HINDSIGHT_API_TENANT_EXTENSION` com uma chave de API e, para o MCP, `HINDSIGHT_API_MCP_AUTH_TOKEN`.",
          "Portas: o início rápido publica a 8888 (API) e a 9999 (interface web), e o [Docker publica em todos os endereços do host](https://docs.docker.com/engine/network/port-publishing/) por padrão. Só para esta máquina: `-p 127.0.0.1:8888:8888 -p 127.0.0.1:9999:9999`.",
          "Idioma: o [modelo de embeddings padrão só cobre inglês](https://hindsight.ai/oss/developer/multilingual). Para português, troque por um multilíngue como `BAAI/bge-m3`.",
          "Memória: o [guia de instalação](https://hindsight.ai/oss/developer/installation) recomenda 2 GB de RAM para a imagem completa e prever 8 GB com knowledge banks, sem contar o modelo de linguagem.",
          "Alternativas: [Letta](/pt/power-local-llm/letta-review) para agentes com memória embutida, [cognee](/pt/power-local-llm/cognee-review) para um grafo de conhecimento, [total-agent-memory](/pt/power-local-llm/total-agent-memory-review) para agentes de código via MCP."
        ],
        "note": "O que esta página acrescenta: autenticação, portas, idioma e memória em um só lugar. Lido em 25 de dezembro de 2026."
      },
      "overview": {
        "id": "what-is-hindsight",
        "title": "O que é o Hindsight",
        "content": [
          "**O Hindsight não apenas guarda conversas: ele extrai fatos do que você envia e monta resumos sobre eles.** As três chamadas principais são `retain` para guardar, `recall` para buscar e `reflect` para raciocinar.",
          "O [site](https://hindsight.ai/oss/) e a [documentação](https://hindsight.ai/oss/developer/installation) são do próprio fabricante, e o código está no [GitHub](https://github.com/hindsightai/hindsight). O fabricante publica resultados de benchmarks."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter o Hindsight",
        "content": [
          "**O caminho recomendado é o Docker; pip e Helm também são documentados.**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "Docker",
            "Como obter": "[Um comando no README](https://github.com/hindsightai/hindsight), imagem completa ou slim"
          },
          {
            "Opção": "pip",
            "Como obter": "`hindsight-api` ou `hindsight-all`, [guia de instalação](https://hindsight.ai/oss/developer/installation)"
          },
          {
            "Opção": "Kubernetes",
            "Como obter": "[Chart do Helm](https://github.com/hindsightai/hindsight)"
          },
          {
            "Opção": "Site",
            "Como obter": "[hindsight.ai/oss](https://hindsight.ai/oss/)"
          },
          {
            "Opção": "Política de privacidade",
            "Como obter": "[Cobre os serviços do fabricante](https://hindsight.ai/privacy)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[github.com/hindsightai/hindsight](https://github.com/hindsightai/hindsight), MIT"
          }
        ],
        "note": "Segundo o guia de instalação, a imagem Docker completa ocupa cerca de 4.5 GB e a slim cerca de 1.4 GB."
      },
      "setup": {
        "id": "setup",
        "title": "Como configurar o Hindsight",
        "content": [
          "**Os passos seguem o [README](https://github.com/hindsightai/hindsight) e o [guia de instalação](https://hindsight.ai/oss/developer/installation).**"
        ],
        "numberedItems": [
          "Escolha primeiro o modelo. Ollama, LM Studio ou um servidor llama.cpp não exigem chave de API; para o Ollama, defina `HINDSIGHT_API_LLM_PROVIDER=ollama` e `HINDSIGHT_API_LLM_BASE_URL`. A partir de um contêiner Docker, o endereço precisa apontar para o host, não para o contêiner.",
          "Inicie o servidor com as duas portas restritas a esta máquina: `docker run -it --pull always --name hindsight --restart unless-stopped --shm-size=1g --stop-timeout 75 -p 127.0.0.1:8888:8888 -p 127.0.0.1:9999:9999 -v hindsight-data:/home/hindsight/.pg0 images.hindsight.ai/hindsight:latest`. Acrescente os ajustes do provedor com `-e`.",
          "Antes que outras pessoas tenham acesso, ative a chave de API e o token do MCP.",
          "Abra a interface web na porta 9999; a API fica na porta 8888.",
          "Instale um cliente, por exemplo com `pip install hindsight-client`."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware",
        "items": [
          "**Imagem completa:** 1,5 GB de RAM no mínimo, 2 GB recomendados; cerca de 4,5 GB em disco.",
          "**Com bancos de conhecimento:** reserve 8 GB de RAM para a imagem completa.",
          "**Imagem slim:** 512 MB no mínimo, 1 GB recomendado; precisa de serviços externos de embeddings e reranking.",
          "**Processador:** 2 núcleos virtuais sem GPU bastam para desenvolver; em produção, uma GPU ajuda o reranker.",
          "**Modelo de linguagem:** não está incluído nesses números."
        ],
        "note": "Números do [guia de instalação](https://hindsight.ai/oss/developer/installation)."
      },
      "features": {
        "id": "key-features",
        "title": "Recursos segundo as fontes",
        "content": [
          "**Estes pontos vêm do README e da documentação.**"
        ],
        "items": [
          "**Bancos de memória.** Armazenamentos separados, por exemplo um por usuário ou agente.",
          "**Busca.** Significado, palavra-chave, entidades ligadas e tempo combinados, com reordenação depois.",
          "**Conexões.** API HTTP, clientes para Python, TypeScript e Go, ferramenta de linha de comando e servidor MCP.",
          "**Agentes de código.** Um instalador o liga a ferramentas como Claude Code, Codex CLI, Cursor CLI e opencode.",
          "**Banco de dados.** PostgreSQL embutido por padrão; o guia aconselha um externo em produção."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemplos de uso",
        "items": [
          "**Guardar um fato:** `client.retain(bank_id=\"my-bank\", content=\"Alice works at Google as a software engineer\")`.",
          "**Buscar:** `client.recall(bank_id=\"my-bank\", query=\"What does Alice do?\")`.",
          "**Obter uma resposta da memória:** `client.reflect(bank_id=\"my-bank\", query=\"Tell me about Alice\")`.",
          "**Conectar um agente de código:** `npx @vectorize-io/hindsight-coding-agents install claude-code`."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "items": [
          "**Um modelo com saída pequena.** O Hindsight espera pelo menos 65.000 tokens de saída; com um modelo menor, reduza `HINDSIGHT_API_RETAIN_MAX_COMPLETION_TOKENS`, por exemplo para 16000.",
          "**Montar uma pasta do host com o dono errado.** O contêiner roda como usuário 1000; use o volume nomeado ou troque o dono.",
          "**Esperar o llama.cpp dentro da imagem Docker.** Ele não vem junto; rode um servidor de modelos ao lado do Hindsight.",
          "**Um ID de worker que muda.** O Docker muda o nome do contêiner ao reiniciar; fixe `HINDSIGHT_API_WORKER_ID` para que as tarefas pendentes sejam retomadas."
        ],
        "note": "Fontes: [guia de instalação](https://hindsight.ai/oss/developer/installation) e [página de modelos](https://hindsight.ai/oss/developer/models)."
      },
      "privacy": {
        "id": "privacy",
        "title": "Dados e modelos",
        "content": [
          "**O que você guarda é processado pelo modelo de linguagem configurado.** Com Ollama, LM Studio ou llama.cpp no seu hardware, essa etapa fica nele; com um provedor na nuvem, o texto vai até ele.",
          "A documentação também lista provedores que reaproveitam o login do ChatGPT, Claude, Cursor ou Copilot. A [página de modelos](https://hindsight.ai/oss/developer/models) reserva os de Claude Code e Codex ao desenvolvimento pessoal; para uso compartilhado ou em produção, use uma chave de API ou um modelo local.",
          "A PromptQuorum não verificou se o servidor envia dados de uso."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Alternativas",
        "columns": [
          "App",
          "Plataformas",
          "Preço / licença",
          "Principal diferença"
        ],
        "rows": [
          {
            "App": "[Letta](/pt/power-local-llm/letta-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Freemium / Apache 2.0",
            "Principal diferença": "Framework de agentes com memória de longo prazo embutida"
          },
          {
            "App": "[cognee](/pt/power-local-llm/cognee-review)",
            "Plataformas": "Auto-hospedado",
            "Preço / licença": "Gratuito / Apache 2.0",
            "Principal diferença": "Motor de memória baseado em grafo de conhecimento"
          },
          {
            "App": "[total-agent-memory](/pt/power-local-llm/total-agent-memory-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Gratuito / MIT",
            "Principal diferença": "Memória MCP local para agentes de código"
          }
        ],
        "note": "Confira a versão atual de cada projeto antes de escolher."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "Preciso de chave de API?",
            "a": "Com um provedor local como Ollama ou LM Studio, não. Provedores na nuvem exigem."
          },
          {
            "q": "A versão auto-hospedada é limitada?",
            "a": "A página de preços a descreve como licença MIT e sem restrições; suporte e operação diferem das ofertas em nuvem e corporativa."
          },
          {
            "q": "Funciona em Mac com Intel?",
            "a": "Com o pacote slim ou Docker; segundo o guia, os pacotes pip completos não instalam nele."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O Hindsight serve a desenvolvedores que querem que a memória dos agentes fique em um servidor próprio. Ligue a autenticação, restrinja as portas à sua máquina, escolha o modelo com cuidado e troque o modelo de embeddings se o conteúdo for em português. Para um simples arquivo de notas de uma pessoa, é mais do que o necessário."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site](https://hindsight.ai/oss/), [preços](https://hindsight.ai/pricing), [termos](https://hindsight.ai/terms) e [privacidade](https://hindsight.ai/privacy) — fabricante e ofertas, lidos em 25 de dezembro de 2026.",
          "[README](https://github.com/hindsightai/hindsight) e [versão v1.4.1](https://github.com/hindsightai/hindsight/releases/tag/v1.4.1) — instalação, clientes e data.",
          "[Configuração](https://hindsight.ai/oss/developer/configuration) e [instalação](https://hindsight.ai/oss/developer/installation) — autenticação, plataformas e memória.",
          "[Modelos](https://hindsight.ai/oss/developer/models) e [suporte multilíngue](https://hindsight.ai/oss/developer/multilingual) — provedores e limites de idioma.",
          "[Publicação de portas no Docker](https://docs.docker.com/engine/network/port-publishing/) — endereços padrão.",
          "[README](https://github.com/hindsightai/hindsight), [guia de instalação](https://hindsight.ai/oss/developer/installation) e [página de modelos](https://hindsight.ai/oss/developer/models) — instalação, hardware e erros, lidos em 2027-01-01."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Análise do Letta](/pt/power-local-llm/letta-review) — agentes com memória de longo prazo.",
          "[Análise do cognee](/pt/power-local-llm/cognee-review) — um motor de memória auto-hospedado.",
          "[Análise do LongMemory](/pt/power-local-llm/longmemory-review) — outra ferramenta de memória para agentes.",
          "[Diretório de software de IA local](/pt/directory) — todas as ferramentas de IA local."
        ]
      }
    }
  },
  "ar": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Overview & Reference",
    "title": "مراجعة Hindsight: ذاكرة للوكلاء بذكاء اصطناعي محلي",
    "seoTitle": "مراجعة Hindsight: ذاكرة للوكلاء بذكاء اصطناعي محلي",
    "intro": "Hindsight خادم ذاكرة مفتوح المصدر لوكلاء الذكاء الاصطناعي: يرسلون إليه ما حدث ثم يسألونه لاحقاً عما يعرف. والشركة التي تطوره، المعروفة سابقاً باسم Vectorize، تسمي نفسها الآن Hindsight AI. تستند هذه المراجعة إلى الموقع الرسمي والتوثيق والمستودع والصفحات القانونية، وقد قُرئت في 25 ديسمبر 2026.",
    "metaDescription": "مراجعة Hindsight: خادم ذاكرة مجاني برخصة MIT لوكلاء الذكاء الاصطناعي مع Ollama أو LM Studio أو llama.cpp. خطوات الإعداد والعتاد والأخطاء والبدائل.",
    "twitterDescription": "مراجعة Hindsight: خادم ذاكرة مجاني برخصة MIT لوكلاء الذكاء الاصطناعي مع Ollama أو LM Studio أو llama.cpp. خطوات الإعداد والعتاد والأخطاء والبدائل.",
    "audience": "المطورون الذين يريدون أن يتذكر وكلاؤهم عبر الجلسات ويفضلون تشغيل خادم الذاكرة بأنفسهم.",
    "readTime": "6 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة hindsight",
    "targetKeywords": [
      "مراجعة hindsight",
      "hindsight memory",
      "ذاكرة وكلاء hindsight",
      "vectorize hindsight",
      "hindsight ollama",
      "hindsight mcp",
      "hindsight مقابل letta"
    ],
    "current_models_mentioned": [
      "Gemma",
      "Llama",
      "GPT",
      "Claude"
    ],
    "current_hardware_mentioned": [
      "Mac",
      "Windows",
      "Linux"
    ],
    "leadAnswerBlock": "**Hindsight خادم ذاكرة مجاني لوكلاء الذكاء الاصطناعي يمكنه العمل بذكاء اصطناعي محلي: يصف توثيقه Ollama وLM Studio وllama.cpp مدمجًا، ويعمل التضمين وإعادة الترتيب محليًا افتراضيًا.** يحوّل ما يرسله وكيلك إلى حقائق ويعيدها لاحقًا عبر API أو حزم SDK أو MCP. **ويقول التوثيق إن المصادقة معطلة افتراضيًا، فأمّن الخادم قبل أن تصل إليه أجهزة أخرى.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يعمل Hindsight بالذكاء الاصطناعي المحلي وحده؟",
        "answer": "نعم، إذا اخترت مزوداً محلياً. توثق [صفحة النماذج](https://hindsight.ai/oss/developer/models) كلاً من Ollama وLM Studio وخيار llama.cpp المدمج، ويعمل نموذج التضمين ومعيد الترتيب محلياً افتراضياً.",
        "bullets": [
          "النموذج اللغوي ليس ضمن صورة Docker، فتشغّله بجانبه أو تستخدم واجهة سحابية.",
          "أمر البدء السريع المنشور يستخدم مفتاح OpenAI، فتذهب المعالجة إلى OpenAI.",
          "خيار llama.cpp المدمج يتطلب التثبيت عبر pip مع حزمة إضافية لا صورة Docker."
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
        "label": "ما هو Hindsight",
        "anchor": "what-is-hindsight"
      },
      {
        "label": "الحصول على Hindsight",
        "anchor": "get-it"
      },
      {
        "label": "خطوات إعداد Hindsight",
        "anchor": "setup"
      },
      {
        "label": "متطلبات العتاد",
        "anchor": "hardware-requirements"
      },
      {
        "label": "الميزات وفق المصادر",
        "anchor": "key-features"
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
        "label": "البيانات والنماذج",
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
        "id": "tldr",
        "title": "النقاط الرئيسية",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Hindsight خادم يخزن ما يمر به وكلاؤك، ويحوله إلى حقائق، ويعيد ذات الصلة منها عند الطلب."
          },
          {
            "type": "plain-terms",
            "text": "يستطيع مساعدك تذكر قرار من الأسبوع الماضي بدلاً من البدء من الصفر كل مرة."
          }
        ],
        "items": [
          "الإصدار: v1.4.1، نُشر في 22 ديسمبر 2026 على [GitHub](https://github.com/hindsightai/hindsight/releases/tag/v1.4.1)، مع تغييرات في الشيفرة يوم 31 ديسمبر، لذا لا حاجة إلى تحذير من توقف المشروع.",
          "المنصات: Linux وmacOS وWindows، وعلى أجهزة Mac بمعالجات Intel يثبّت pip حزمة slim فقط، ويمكن استخدام Docker.",
          "التكلفة والرخصة: الاستضافة الذاتية مجانية برخصة MIT، أما [Hindsight Cloud](https://hindsight.ai/pricing) المستضاف فيُحاسب حسب الاستخدام.",
          "الشركة: Vectorize AI, Inc. العاملة باسم Hindsight AI والمسجلة في Delaware، وفق [شروطها](https://hindsight.ai/terms).",
          "المستودع: انتقل من vectorize-io إلى [hindsightai](https://github.com/hindsightai/hindsight)."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "مراجعة مبنية على المصادر. لم تشغّل PromptQuorum أداة Hindsight، لذا لم تُقيَّم جودة الذاكرة ولا السرعة ولا استهلاك الموارد."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل التثبيت",
        "content": "**قبل التشغيل الأول، قرر من يستطيع الوصول إلى الخادم وأي نموذج سيقرأ بياناتك.**",
        "items": [
          "لا تسجيل دخول: يذكر [مرجع الإعدادات](https://hindsight.ai/oss/developer/configuration) أن Hindsight يعمل دون مصادقة افتراضياً وأن نقطة MCP مفتوحة. عيّن `HINDSIGHT_API_TENANT_EXTENSION` مع مفتاح API، واستخدم `HINDSIGHT_API_MCP_AUTH_TOKEN` لـ MCP.",
          "المنافذ: ينشر أمر البدء السريع المنفذين 8888 (API) و9999 (واجهة الويب)، و[ينشر Docker المنافذ على كل عناوين الجهاز](https://docs.docker.com/engine/network/port-publishing/) افتراضياً. لهذا الجهاز فقط: `-p 127.0.0.1:8888:8888 -p 127.0.0.1:9999:9999`.",
          "اللغة: [نموذج التضمين الافتراضي للإنجليزية فقط](https://hindsight.ai/oss/developer/multilingual). وللعربية بدّل إلى نموذج متعدد اللغات مثل `BAAI/bge-m3`.",
          "الذاكرة: يوصي [دليل التثبيت](https://hindsight.ai/oss/developer/installation) بـ 2 GB من الذاكرة للصورة الكاملة، وبتوقع 8 GB مع knowledge banks، دون احتساب النموذج اللغوي.",
          "البدائل: [Letta](/ar/power-local-llm/letta-review) لوكلاء بذاكرة مدمجة، و[cognee](/ar/power-local-llm/cognee-review) لرسم معرفي، و[total-agent-memory](/ar/power-local-llm/total-agent-memory-review) لوكلاء البرمجة عبر MCP."
        ],
        "note": "ما تضيفه هذه الصفحة: تسجيل الدخول والمنافذ واللغة والذاكرة في مكان واحد. قُرئت المصادر في 25 ديسمبر 2026."
      },
      "overview": {
        "id": "what-is-hindsight",
        "title": "ما هو Hindsight",
        "content": [
          "**لا يكتفي Hindsight بحفظ سجلات المحادثة، بل يستخرج حقائق مما ترسله ويبني فوقها ملخصات.** وأوامره الرئيسية ثلاثة: `retain` للحفظ و`recall` للبحث و`reflect` للاستنتاج.",
          "[الموقع](https://hindsight.ai/oss/) و[التوثيق](https://hindsight.ai/oss/developer/installation) تابعان للشركة المطورة، والشيفرة على [GitHub](https://github.com/hindsightai/hindsight). وتنشر الشركة نتائج اختبارات أداء."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على Hindsight",
        "content": [
          "**الطريقة الموصى بها هي Docker، والتوثيق يشمل أيضاً pip وHelm.**"
        ],
        "columns": [
          "الخيار",
          "طريقة الحصول عليه"
        ],
        "rows": [
          {
            "الخيار": "Docker",
            "طريقة الحصول عليه": "[أمر واحد في README](https://github.com/hindsightai/hindsight)، بصورة كاملة أو slim"
          },
          {
            "الخيار": "pip",
            "طريقة الحصول عليه": "`hindsight-api` أو `hindsight-all`، [دليل التثبيت](https://hindsight.ai/oss/developer/installation)"
          },
          {
            "الخيار": "Kubernetes",
            "طريقة الحصول عليه": "[حزمة Helm](https://github.com/hindsightai/hindsight)"
          },
          {
            "الخيار": "الموقع",
            "طريقة الحصول عليه": "[hindsight.ai/oss](https://hindsight.ai/oss/)"
          },
          {
            "الخيار": "سياسة الخصوصية",
            "طريقة الحصول عليه": "[تشمل خدمات الشركة](https://hindsight.ai/privacy)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "طريقة الحصول عليه": "[github.com/hindsightai/hindsight](https://github.com/hindsightai/hindsight)، رخصة MIT"
          }
        ],
        "note": "وفق دليل التثبيت تشغل صورة Docker الكاملة نحو 4.5 GB وصورة slim نحو 1.4 GB."
      },
      "setup": {
        "id": "setup",
        "title": "خطوات إعداد Hindsight",
        "content": [
          "**تتبع الخطوات ملف [README](https://github.com/hindsightai/hindsight) و[دليل التثبيت](https://hindsight.ai/oss/developer/installation).**"
        ],
        "numberedItems": [
          "اختر النموذج أولًا. لا يحتاج Ollama أو LM Studio أو خادم llama.cpp إلى مفتاح API؛ ومع Ollama اضبط `HINDSIGHT_API_LLM_PROVIDER=ollama` و`HINDSIGHT_API_LLM_BASE_URL`. ومن داخل حاوية Docker يجب أن يشير العنوان إلى الجهاز المضيف لا إلى الحاوية.",
          "شغّل الخادم مع قصر المنفذين على هذا الجهاز: `docker run -it --pull always --name hindsight --restart unless-stopped --shm-size=1g --stop-timeout 75 -p 127.0.0.1:8888:8888 -p 127.0.0.1:9999:9999 -v hindsight-data:/home/hindsight/.pg0 images.hindsight.ai/hindsight:latest`. وأضف إعدادات المزوّد بالخيار `-e`.",
          "قبل أن يصل إليه غيرك، فعّل مفتاح API ورمز MCP.",
          "افتح واجهة الويب على المنفذ 9999، وتستمع API على المنفذ 8888.",
          "ثبّت عميلًا، مثلًا بالأمر `pip install hindsight-client`."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "متطلبات العتاد",
        "items": [
          "**الصورة الكاملة:** ذاكرة 1.5 غيغابايت على الأقل ويُنصح بـ 2 غيغابايت، وتشغل نحو 4.5 غيغابايت على القرص.",
          "**مع بنوك المعرفة:** خصّص 8 غيغابايت من الذاكرة للصورة الكاملة.",
          "**الصورة النحيفة:** 512 ميغابايت على الأقل ويُنصح بـ 1 غيغابايت، وتحتاج إلى خدمات خارجية للتضمين وإعادة الترتيب.",
          "**المعالج:** تكفي نواتان افتراضيتان دون GPU للتطوير، ويفيد GPU معيد الترتيب تحت حمل الإنتاج.",
          "**النموذج اللغوي:** غير مشمول في هذه الأرقام."
        ],
        "note": "الأرقام من [دليل التثبيت](https://hindsight.ai/oss/developer/installation)."
      },
      "features": {
        "id": "key-features",
        "title": "الميزات وفق المصادر",
        "content": [
          "**هذه النقاط مأخوذة من README والتوثيق.**"
        ],
        "items": [
          "**بنوك الذاكرة.** مخازن منفصلة، مثلاً واحد لكل مستخدم أو وكيل.",
          "**الاسترجاع.** بحث يجمع المعنى والكلمات المفتاحية والكيانات المترابطة والزمن ثم يعيد الترتيب.",
          "**طرق الربط.** واجهة HTTP وعملاء Python وTypeScript وGo وأداة سطر أوامر وخادم MCP.",
          "**وكلاء البرمجة.** مثبّت يربطه بأدوات مثل Claude Code وCodex CLI وCursor CLI وopencode.",
          "**قاعدة البيانات.** PostgreSQL مدمجة افتراضياً، وينصح الدليل بقاعدة خارجية للإنتاج."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "أمثلة على الاستخدام",
        "items": [
          "**حفظ حقيقة:** `client.retain(bank_id=\"my-bank\", content=\"Alice works at Google as a software engineer\")`.",
          "**البحث:** `client.recall(bank_id=\"my-bank\", query=\"What does Alice do?\")`.",
          "**الحصول على إجابة من الذاكرة:** `client.reflect(bank_id=\"my-bank\", query=\"Tell me about Alice\")`.",
          "**إضافته إلى وكيل برمجة:** `npx @vectorize-io/hindsight-coding-agents install claude-code`."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "items": [
          "**نموذج بحد إخراج صغير.** يتوقع Hindsight ما لا يقل عن 65,000 رمز إخراج؛ ومع نموذج أصغر خفّض `HINDSIGHT_API_RETAIN_MAX_COMPLETION_TOKENS` إلى 16000 مثلًا.",
          "**ربط مجلد من المضيف بمالك خاطئ.** تعمل الحاوية بالمستخدم 1000؛ استخدم وحدة التخزين المسماة أو غيّر مالك المجلد.",
          "**توقّع وجود llama.cpp داخل صورة Docker.** ليس مضمّنًا؛ شغّل خادم نماذج بجانب Hindsight.",
          "**معرّف عامل متغيّر.** يغيّر Docker اسم الحاوية عند إعادة التشغيل؛ ثبّت `HINDSIGHT_API_WORKER_ID` لتُستأنف المهام غير المكتملة."
        ],
        "note": "المصادر: [دليل التثبيت](https://hindsight.ai/oss/developer/installation) و[صفحة النماذج](https://hindsight.ai/oss/developer/models)."
      },
      "privacy": {
        "id": "privacy",
        "title": "البيانات والنماذج",
        "content": [
          "**ما تخزنه يعالجه النموذج اللغوي الذي تضبطه.** مع Ollama أو LM Studio أو llama.cpp على عتادك تبقى هذه الخطوة لديك، ومع مزود سحابي يُرسل النص إليه.",
          "ويذكر التوثيق أيضاً مزودين يعيدون استخدام تسجيل دخول ChatGPT أو Claude أو Cursor أو Copilot. وتقصر [صفحة النماذج](https://hindsight.ai/oss/developer/models) خياري Claude Code وCodex على التطوير الشخصي، فللاستخدام المشترك أو الإنتاجي استخدم مفتاح API أو نموذجاً محلياً.",
          "لم تفحص PromptQuorum ما إذا كان الخادم يرسل بيانات استخدام."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "البدائل",
        "columns": [
          "التطبيق",
          "المنصات",
          "السعر / الرخصة",
          "الفرق الرئيسي"
        ],
        "rows": [
          {
            "التطبيق": "[Letta](/ar/power-local-llm/letta-review)",
            "المنصات": "Mac, Windows, Linux",
            "السعر / الرخصة": "Freemium / Apache 2.0",
            "الفرق الرئيسي": "إطار وكلاء بذاكرة طويلة المدى مدمجة"
          },
          {
            "التطبيق": "[cognee](/ar/power-local-llm/cognee-review)",
            "المنصات": "ذاتي الاستضافة",
            "السعر / الرخصة": "مجاني / Apache 2.0",
            "الفرق الرئيسي": "محرك ذاكرة قائم على رسم معرفي"
          },
          {
            "التطبيق": "[total-agent-memory](/ar/power-local-llm/total-agent-memory-review)",
            "المنصات": "Mac, Windows, Linux",
            "السعر / الرخصة": "مجاني / MIT",
            "الفرق الرئيسي": "ذاكرة MCP محلية لوكلاء البرمجة"
          }
        ],
        "note": "تحقق من الإصدار الحالي لكل مشروع قبل الاختيار."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل أحتاج إلى مفتاح API؟",
            "a": "لا مع مزود محلي مثل Ollama أو LM Studio. أما المزودون السحابيون فيشترطونه."
          },
          {
            "q": "هل النسخة ذاتية الاستضافة مقيدة؟",
            "a": "تصفها صفحة الأسعار بأنها برخصة MIT دون قيود، ويختلف الدعم والتشغيل عن العرضين السحابي والمؤسسي."
          },
          {
            "q": "هل يعمل على Mac بمعالج Intel؟",
            "a": "عبر حزمة slim أو Docker، ووفق الدليل لا تُثبَّت حزم pip الكاملة عليه."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يناسب Hindsight المطورين الذين يريدون بقاء ذاكرة وكلائهم على خادم يتحكمون فيه. فعّل المصادقة، واقصر المنافذ على جهازك، واختر النموذج عن قصد، وبدّل نموذج التضمين إذا كان محتواك بالعربية. أما لملف ملاحظات بسيط لشخص واحد فهو أكثر من اللازم."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[الموقع](https://hindsight.ai/oss/) و[الأسعار](https://hindsight.ai/pricing) و[الشروط](https://hindsight.ai/terms) و[الخصوصية](https://hindsight.ai/privacy) — الشركة وعروضها، قُرئت في 25 ديسمبر 2026.",
          "[README](https://github.com/hindsightai/hindsight) و[الإصدار v1.4.1](https://github.com/hindsightai/hindsight/releases/tag/v1.4.1) — الإعداد والعملاء والتاريخ.",
          "[الإعدادات](https://hindsight.ai/oss/developer/configuration) و[التثبيت](https://hindsight.ai/oss/developer/installation) — المصادقة والمنصات والذاكرة.",
          "[النماذج](https://hindsight.ai/oss/developer/models) و[دعم تعدد اللغات](https://hindsight.ai/oss/developer/multilingual) — المزودون وحدود اللغة.",
          "[نشر المنافذ في Docker](https://docs.docker.com/engine/network/port-publishing/) — العناوين الافتراضية.",
          "[README](https://github.com/hindsightai/hindsight) و[دليل التثبيت](https://hindsight.ai/oss/developer/installation) و[صفحة النماذج](https://hindsight.ai/oss/developer/models) — الإعداد والعتاد والأخطاء، قُرئت في 2027-01-01."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة Letta](/ar/power-local-llm/letta-review) — وكلاء بذاكرة طويلة المدى.",
          "[مراجعة cognee](/ar/power-local-llm/cognee-review) — محرك ذاكرة ذاتي الاستضافة.",
          "[مراجعة LongMemory](/ar/power-local-llm/longmemory-review) — أداة ذاكرة أخرى للوكلاء.",
          "[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory) — كل أدوات الذكاء الاصطناعي المحلي."
        ]
      }
    }
  },
  "zh": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Overview & Reference",
    "title": "Hindsight 评测：用本地 AI 给智能体装上记忆",
    "seoTitle": "Hindsight 评测：用本地 AI 给智能体装上记忆",
    "intro": "Hindsight 是面向 AI 代理的开源记忆服务器：代理把发生过的事交给它，之后再向它查询。其开发公司原名 Vectorize，现称 Hindsight AI。本文依据官网、文档、代码仓库和法律页面撰写，查阅日期为2026年12月25日。",
    "metaDescription": "Hindsight 评测：面向 AI 智能体的免费记忆服务器（MIT 许可），支持 Ollama、LM Studio 和 llama.cpp。本文介绍安装设置步骤、硬件要求、常见错误以及替代工具。",
    "twitterDescription": "Hindsight 评测：面向 AI 智能体的免费记忆服务器（MIT 许可），支持 Ollama、LM Studio 和 llama.cpp。本文介绍安装设置步骤、硬件要求、常见错误以及替代工具。",
    "audience": "希望 AI 代理能跨会话记忆、并愿意自己运行记忆服务器的开发者。",
    "readTime": "阅读约6分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "hindsight 评测",
    "targetKeywords": [
      "hindsight 评测",
      "hindsight memory",
      "hindsight 代理记忆",
      "vectorize hindsight",
      "hindsight ollama",
      "hindsight mcp",
      "hindsight 对比 letta"
    ],
    "current_models_mentioned": [
      "Gemma",
      "Llama",
      "GPT",
      "Claude"
    ],
    "current_hardware_mentioned": [
      "Mac",
      "Windows",
      "Linux"
    ],
    "leadAnswerBlock": "**Hindsight 是可以用本地 AI 运行的免费 AI 智能体记忆服务器：文档给出了 Ollama、LM Studio 和内置 llama.cpp 的配置，嵌入与重排序默认在本地运行。** 它把智能体发来的内容提炼为事实，之后通过 API、SDK 或 MCP 返回。**文档称身份验证默认关闭，请在其他设备能访问它之前先加固。**",
    "quickAnswerTop": {
      "zh": {
        "question": "Hindsight 能只靠本地 AI 运行吗？",
        "answer": "可以，选择本地提供方即可。[模型页面](https://hindsight.ai/oss/developer/models)记载了 Ollama、LM Studio 和内置 llama.cpp 选项，嵌入模型和重排序模型默认在本地运行。",
        "bullets": [
          "语言模型不包含在 Docker 镜像中，需另行运行或使用云端 API。",
          "官方快速上手示例使用 OpenAI 密钥，处理内容会发送给 OpenAI。",
          "内置 llama.cpp 需要带附加组件的 pip 安装，Docker 镜像不支持。"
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
        "label": "Hindsight 是什么",
        "anchor": "what-is-hindsight"
      },
      {
        "label": "如何获取 Hindsight",
        "anchor": "get-it"
      },
      {
        "label": "如何设置 Hindsight",
        "anchor": "setup"
      },
      {
        "label": "硬件要求",
        "anchor": "hardware-requirements"
      },
      {
        "label": "资料中的功能",
        "anchor": "key-features"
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
        "label": "数据与模型",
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
        "id": "tldr",
        "title": "核心要点",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Hindsight 是一个服务器，保存 AI 代理的经历，整理成事实，并在查询时返回相关内容。"
          },
          {
            "type": "plain-terms",
            "text": "您的助手能记起上周的决定，而不是每次从零开始。"
          }
        ],
        "items": [
          "版本：v1.4.1 于2026年12月22日在 [GitHub](https://github.com/hindsightai/hindsight/releases/tag/v1.4.1) 发布，12月31日仍有代码改动，因此无需停更警告。",
          "平台：Linux、macOS、Windows；Intel 版 Mac 上 pip 只能安装 slim 包，也可使用 Docker。",
          "费用与许可：自托管按 MIT 许可免费；托管版 [Hindsight Cloud](https://hindsight.ai/pricing) 按用量计费。",
          "开发方：据其[服务条款](https://hindsight.ai/terms)，为在特拉华州注册、以 Hindsight AI 名义经营的 Vectorize AI, Inc.。",
          "仓库：已从 vectorize-io 迁至 [hindsightai](https://github.com/hindsightai/hindsight)。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "本文基于公开资料。PromptQuorum 没有运行过 Hindsight，因此未评估记忆质量、速度和资源占用。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装前须知",
        "content": "**首次启动前，先决定谁能访问服务器、由哪个模型读取您的数据。**",
        "items": [
          "无认证：[配置参考](https://hindsight.ai/oss/developer/configuration)称 Hindsight 默认不启用认证，MCP 端点也是开放的。请设置 `HINDSIGHT_API_TENANT_EXTENSION` 和 API 密钥，MCP 另设 `HINDSIGHT_API_MCP_AUTH_TOKEN`。",
          "端口：快速上手命令发布 8888（API）和 9999（网页界面），[Docker 默认发布到主机的所有地址](https://docs.docker.com/engine/network/port-publishing/)。仅限本机请用 `-p 127.0.0.1:8888:8888 -p 127.0.0.1:9999:9999`。",
          "语言：[默认嵌入模型仅支持英语](https://hindsight.ai/oss/developer/multilingual)。处理中文应改用 `BAAI/bge-m3` 等多语言模型，全文检索后端也需另行配置。",
          "内存：[安装指南](https://hindsight.ai/oss/developer/installation)建议完整镜像配 2 GB 内存，启用 knowledge banks 时按 8 GB 规划，语言模型另算。",
          "替代方案：内置记忆的代理可看 [Letta](/zh/power-local-llm/letta-review)，知识图谱可看 [cognee](/zh/power-local-llm/cognee-review)，面向编程代理的 MCP 记忆可看 [total-agent-memory](/zh/power-local-llm/total-agent-memory-review)。"
        ],
        "note": "本页补充：把认证、端口、语言和内存问题放在一处。资料查阅于2026年12月25日。"
      },
      "overview": {
        "id": "what-is-hindsight",
        "title": "Hindsight 是什么",
        "content": [
          "**Hindsight 不只是保存聊天记录：它从您提交的内容中提取事实，并在此基础上生成摘要。** 三个主要调用是存储用的 `retain`、检索用的 `recall` 和推理用的 `reflect`。",
          "[官网](https://hindsight.ai/oss/)和[文档](https://hindsight.ai/oss/developer/installation)由开发方维护，代码位于 [GitHub](https://github.com/hindsightai/hindsight)。开发方公布了基准测试结果。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "如何获取 Hindsight",
        "content": [
          "**推荐使用 Docker；pip 和 Helm 也有文档说明。**"
        ],
        "columns": [
          "方式",
          "获取途径"
        ],
        "rows": [
          {
            "方式": "Docker",
            "获取途径": "[README 中的单条命令](https://github.com/hindsightai/hindsight)，完整版或 slim 镜像"
          },
          {
            "方式": "pip",
            "获取途径": "`hindsight-api` 或 `hindsight-all`，见[安装指南](https://hindsight.ai/oss/developer/installation)"
          },
          {
            "方式": "Kubernetes",
            "获取途径": "[Helm chart](https://github.com/hindsightai/hindsight)"
          },
          {
            "方式": "官网",
            "获取途径": "[hindsight.ai/oss](https://hindsight.ai/oss/)"
          },
          {
            "方式": "隐私政策",
            "获取途径": "[适用于开发方的服务](https://hindsight.ai/privacy)"
          },
          {
            "方式": "源代码",
            "获取途径": "[github.com/hindsightai/hindsight](https://github.com/hindsightai/hindsight)，MIT"
          }
        ],
        "note": "据安装指南，完整 Docker 镜像约占 4.5 GB，slim 版约 1.4 GB。"
      },
      "setup": {
        "id": "setup",
        "title": "如何设置 Hindsight",
        "content": [
          "**步骤依据 [README](https://github.com/hindsightai/hindsight) 和[安装指南](https://hindsight.ai/oss/developer/installation)。**"
        ],
        "numberedItems": [
          "先选模型。Ollama、LM Studio 或 llama.cpp 服务器无需 API 密钥；用 Ollama 时设置 `HINDSIGHT_API_LLM_PROVIDER=ollama` 和 `HINDSIGHT_API_LLM_BASE_URL`。在 Docker 容器内，该地址必须指向宿主机，而不是容器本身。",
          "启动服务器，两个端口只绑定本机：`docker run -it --pull always --name hindsight --restart unless-stopped --shm-size=1g --stop-timeout 75 -p 127.0.0.1:8888:8888 -p 127.0.0.1:9999:9999 -v hindsight-data:/home/hindsight/.pg0 images.hindsight.ai/hindsight:latest`。提供方设置用 `-e` 添加。",
          "在其他人能访问之前，开启 API 密钥和 MCP 令牌。",
          "在 9999 端口打开网页界面；API 监听 8888 端口。",
          "安装客户端，例如 `pip install hindsight-client`。"
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "硬件要求",
        "items": [
          "**完整镜像：** 内存最低 1.5GB，建议 2GB；占用磁盘约 4.5GB。",
          "**使用知识库时：** 完整镜像请预留 8GB 内存。",
          "**精简镜像：** 最低 512MB，建议 1GB；需要外部的嵌入和重排序服务。",
          "**处理器：** 开发用途 2 个虚拟核心、无 GPU 即可；生产负载下 GPU 有助于重排序。",
          "**语言模型：** 以上数字不包含它。"
        ],
        "note": "数据来自[安装指南](https://hindsight.ai/oss/developer/installation)。"
      },
      "features": {
        "id": "key-features",
        "title": "资料中的功能",
        "content": [
          "**以下内容来自 README 和文档。**"
        ],
        "items": [
          "**记忆库。** 相互独立的存储，例如每个用户或代理一个。",
          "**检索。** 结合语义、关键词、关联实体和时间检索，再做重排序。",
          "**接入方式。** HTTP API、Python、TypeScript 和 Go 客户端、命令行工具和 MCP 服务器。",
          "**编程代理。** 安装器可接入 Claude Code、Codex CLI、Cursor CLI、opencode 等工具。",
          "**数据库。** 默认使用内嵌 PostgreSQL，指南建议生产环境改用外部数据库。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用示例",
        "items": [
          "**存入事实：**`client.retain(bank_id=\"my-bank\", content=\"Alice works at Google as a software engineer\")`。",
          "**检索：**`client.recall(bank_id=\"my-bank\", query=\"What does Alice do?\")`。",
          "**从记忆中获得回答：**`client.reflect(bank_id=\"my-bank\", query=\"Tell me about Alice\")`。",
          "**接入编程智能体：**`npx @vectorize-io/hindsight-coding-agents install claude-code`。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "items": [
          "**模型输出上限太小。** Hindsight 要求至少 65,000 个输出 token；模型较小时请调低 `HINDSIGHT_API_RETAIN_MAX_COMPLETION_TOKENS`，例如 16000。",
          "**挂载了属主不对的宿主机目录。** 容器以用户 1000 运行；请用命名卷或更改目录属主。",
          "**以为 Docker 镜像自带 llama.cpp。** 它并未内置；请在旁边运行模型服务器。",
          "**工作进程 ID 变化。** Docker 重启后容器名会变；固定 `HINDSIGHT_API_WORKER_ID`，未完成的任务才能被接手。"
        ],
        "note": "来源：[安装指南](https://hindsight.ai/oss/developer/installation)和[模型页面](https://hindsight.ai/oss/developer/models)。"
      },
      "privacy": {
        "id": "privacy",
        "title": "数据与模型",
        "content": [
          "**您存入的内容由所配置的语言模型处理。** 在自有硬件上用 Ollama、LM Studio 或 llama.cpp，这一步留在本地；使用云端服务商则文本会发给对方。",
          "文档还列出复用 ChatGPT、Claude、Cursor 或 Copilot 登录状态的提供方。[模型页面](https://hindsight.ai/oss/developer/models)把 Claude Code 和 Codex 两种限定为个人开发用途；共享或生产环境请用 API 密钥或本地模型。",
          "PromptQuorum 没有检查服务器是否发送使用数据。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "替代方案",
        "columns": [
          "应用",
          "平台",
          "价格 / 许可证",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[Letta](/zh/power-local-llm/letta-review)",
            "平台": "Mac, Windows, Linux",
            "价格 / 许可证": "Freemium / Apache 2.0",
            "主要区别": "内置长期记忆的代理框架"
          },
          {
            "应用": "[cognee](/zh/power-local-llm/cognee-review)",
            "平台": "自托管",
            "价格 / 许可证": "免费 / Apache 2.0",
            "主要区别": "以知识图谱为核心的记忆引擎"
          },
          {
            "应用": "[total-agent-memory](/zh/power-local-llm/total-agent-memory-review)",
            "平台": "Mac, Windows, Linux",
            "价格 / 许可证": "免费 / MIT",
            "主要区别": "面向编程代理的本地 MCP 记忆"
          }
        ],
        "note": "选择前请查看各项目的当前版本。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "需要 API 密钥吗？",
            "a": "使用 Ollama 或 LM Studio 等本地提供方不需要，云端服务商则需要。"
          },
          {
            "q": "自托管版功能受限吗？",
            "a": "价格页称其为 MIT 许可、无限制；支持与运维方式与云端版和企业版不同。"
          },
          {
            "q": "Intel 版 Mac 能用吗？",
            "a": "可用 slim 包或 Docker；据指南，完整的 pip 包无法安装。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "Hindsight 适合希望把代理记忆放在自己服务器上的开发者。请开启认证，把端口限制在本机，有意识地选择模型，处理中文内容时更换嵌入模型。如果只是一个人的简单笔记文件，它就过重了。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[官网](https://hindsight.ai/oss/)、[价格](https://hindsight.ai/pricing)、[条款](https://hindsight.ai/terms)和[隐私政策](https://hindsight.ai/privacy) — 开发方与产品，查阅于2026年12月25日。",
          "[README](https://github.com/hindsightai/hindsight) 与 [v1.4.1 版本](https://github.com/hindsightai/hindsight/releases/tag/v1.4.1) — 部署、客户端和日期。",
          "[配置](https://hindsight.ai/oss/developer/configuration)与[安装](https://hindsight.ai/oss/developer/installation) — 认证、平台和内存。",
          "[模型](https://hindsight.ai/oss/developer/models)与[多语言支持](https://hindsight.ai/oss/developer/multilingual) — 提供方和语言限制。",
          "[Docker 端口发布](https://docs.docker.com/engine/network/port-publishing/) — 默认主机地址。",
          "[README](https://github.com/hindsightai/hindsight)、[安装指南](https://hindsight.ai/oss/developer/installation)和[模型页面](https://hindsight.ai/oss/developer/models) — 安装、硬件与常见错误，2027-01-01 阅读。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Letta 评测](/zh/power-local-llm/letta-review) — 带长期记忆的代理。",
          "[cognee 评测](/zh/power-local-llm/cognee-review) — 自托管记忆引擎。",
          "[LongMemory 评测](/zh/power-local-llm/longmemory-review) — 另一款代理记忆工具。",
          "[本地 AI 软件目录](/zh/directory) — 全部本地 AI 工具。"
        ]
      }
    }
  },
  "ko": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Overview & Reference",
    "title": "Hindsight 리뷰: 로컬 AI로 돌리는 에이전트 메모리",
    "seoTitle": "Hindsight 리뷰: 로컬 AI로 돌리는 에이전트 메모리",
    "intro": "Hindsight는 AI 에이전트를 위한 오픈 소스 메모리 서버입니다. 에이전트가 일어난 일을 보내 두고 나중에 무엇을 아는지 묻습니다. 개발사인 옛 Vectorize는 이제 Hindsight AI라는 이름을 씁니다. 이 글은 2026년 12월 25일에 공식 웹사이트, 문서, 저장소, 법적 고지를 읽고 작성했습니다.",
    "metaDescription": "Hindsight 리뷰: Ollama, LM Studio, llama.cpp와 함께 쓰는 AI 에이전트용 무료 메모리 서버(MIT). 설정 순서, 필요 사양, 자주 하는 실수, 대안을 정리했습니다.",
    "twitterDescription": "Hindsight 리뷰: Ollama, LM Studio, llama.cpp와 함께 쓰는 AI 에이전트용 무료 메모리 서버(MIT). 설정 순서, 필요 사양, 자주 하는 실수, 대안을 정리했습니다.",
    "audience": "AI 에이전트가 세션을 넘어 기억하기를 원하고 메모리 서버를 직접 운영하려는 개발자.",
    "readTime": "6분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "hindsight 리뷰",
    "targetKeywords": [
      "hindsight 리뷰",
      "hindsight memory",
      "hindsight 에이전트 메모리",
      "vectorize hindsight",
      "hindsight ollama",
      "hindsight mcp",
      "hindsight letta 비교"
    ],
    "current_models_mentioned": [
      "Gemma",
      "Llama",
      "GPT",
      "Claude"
    ],
    "current_hardware_mentioned": [
      "Mac",
      "Windows",
      "Linux"
    ],
    "leadAnswerBlock": "**Hindsight는 로컬 AI로 돌릴 수 있는 AI 에이전트용 무료 메모리 서버입니다. 문서에 Ollama, LM Studio, 내장 llama.cpp 설정이 있고, 임베딩과 리랭킹은 기본적으로 로컬에서 실행됩니다.** 에이전트가 보낸 내용을 사실로 정리해 나중에 API, SDK, MCP로 돌려줍니다. **문서에 따르면 인증은 기본적으로 꺼져 있으므로 다른 기기가 접근하기 전에 보호하십시오.**",
    "quickAnswerTop": {
      "ko": {
        "question": "Hindsight는 로컬 AI만으로 실행됩니까?",
        "answer": "로컬 제공자를 고르면 가능합니다. [모델 페이지](https://hindsight.ai/oss/developer/models)에 Ollama, LM Studio, 내장 llama.cpp 설정이 있고, 임베딩 모델과 리랭커는 기본적으로 로컬에서 실행됩니다.",
        "bullets": [
          "언어 모델은 Docker 이미지에 없으므로 따로 실행하거나 클라우드 API를 사용합니다.",
          "공개된 빠른 시작 예시는 OpenAI 키를 사용하므로 처리 내용이 OpenAI로 전송됩니다.",
          "내장 llama.cpp는 Docker 이미지가 아니라 추가 구성 요소를 포함한 pip 설치가 필요합니다."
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
        "label": "Hindsight란",
        "anchor": "what-is-hindsight"
      },
      {
        "label": "Hindsight 받는 방법",
        "anchor": "get-it"
      },
      {
        "label": "Hindsight 설정 순서",
        "anchor": "setup"
      },
      {
        "label": "하드웨어 요구 사항",
        "anchor": "hardware-requirements"
      },
      {
        "label": "자료에 나온 기능",
        "anchor": "key-features"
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
        "label": "데이터와 모델",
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
        "id": "tldr",
        "title": "핵심 내용",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Hindsight는 AI 에이전트의 경험을 저장해 사실로 정리하고, 요청하면 관련 내용을 돌려주는 서버입니다."
          },
          {
            "type": "plain-terms",
            "text": "어시스턴트가 매번 처음부터 시작하지 않고 지난주의 결정을 기억할 수 있습니다."
          }
        ],
        "items": [
          "버전: v1.4.1은 2026년 12월 22일 [GitHub](https://github.com/hindsightai/hindsight/releases/tag/v1.4.1)에 공개되었고 12월 31일에도 코드가 변경되어, 업데이트 중단 경고는 필요하지 않습니다.",
          "플랫폼: Linux, macOS, Windows. Intel Mac에서는 pip로 slim 패키지만 설치되며, Docker를 써도 됩니다.",
          "비용과 라이선스: 자체 호스팅은 MIT로 무료이며, 호스팅형 [Hindsight Cloud](https://hindsight.ai/pricing)는 사용량에 따라 과금합니다.",
          "개발사: [이용 약관](https://hindsight.ai/terms)에 따르면 Hindsight AI라는 이름으로 영업하는 델라웨어 등록 법인 Vectorize AI, Inc.입니다.",
          "저장소: vectorize-io에서 [hindsightai](https://github.com/hindsightai/hindsight)로 옮겨졌습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "자료를 바탕으로 한 리뷰입니다. PromptQuorum은 Hindsight를 실행하지 않았으므로 기억 품질, 속도, 자원 사용량은 평가하지 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "설치 전 확인",
        "content": "**처음 실행하기 전에 누가 서버에 접근할 수 있는지, 어떤 모델이 데이터를 읽을지 정하십시오.**",
        "items": [
          "인증 없음: [설정 참조 문서](https://hindsight.ai/oss/developer/configuration)에 따르면 기본적으로 인증 없이 실행되고 MCP 엔드포인트도 열려 있습니다. `HINDSIGHT_API_TENANT_EXTENSION`과 API 키를 설정하고, MCP에는 `HINDSIGHT_API_MCP_AUTH_TOKEN`을 쓰십시오.",
          "포트: 빠른 시작 명령은 8888(API)과 9999(웹 화면)를 공개하며, [Docker는 기본적으로 호스트의 모든 주소에 공개합니다](https://docs.docker.com/engine/network/port-publishing/). 이 컴퓨터에서만 쓰려면 `-p 127.0.0.1:8888:8888 -p 127.0.0.1:9999:9999`를 사용하십시오.",
          "언어: [기본 임베딩 모델은 영어 전용](https://hindsight.ai/oss/developer/multilingual)입니다. 한국어를 다루려면 `BAAI/bge-m3` 같은 다국어 모델로 바꾸고 전문 검색 백엔드도 따로 설정해야 합니다.",
          "메모리: [설치 안내서](https://hindsight.ai/oss/developer/installation)는 전체 이미지에 RAM 2 GB를 권장하며, knowledge banks를 쓰면 8 GB를 잡으라고 안내합니다(언어 모델 제외).",
          "대안: 메모리를 내장한 에이전트는 [Letta](/ko/power-local-llm/letta-review), 지식 그래프는 [cognee](/ko/power-local-llm/cognee-review), 코딩 에이전트용 MCP 메모리는 [total-agent-memory](/ko/power-local-llm/total-agent-memory-review)를 참고하십시오."
        ],
        "note": "이 페이지가 더하는 점: 인증, 포트, 언어, 메모리 주의 사항을 한곳에 모았습니다. 2026년 12월 25일 확인."
      },
      "overview": {
        "id": "what-is-hindsight",
        "title": "Hindsight란",
        "content": [
          "**Hindsight는 대화 기록만 저장하지 않고, 보낸 내용에서 사실을 추출해 그 위에 요약을 만듭니다.** 주요 호출은 저장하는 `retain`, 검색하는 `recall`, 추론하는 `reflect` 세 가지입니다.",
          "[웹사이트](https://hindsight.ai/oss/)와 [문서](https://hindsight.ai/oss/developer/installation)는 개발사의 것이며 코드는 [GitHub](https://github.com/hindsightai/hindsight)에 있습니다. 개발사는 벤치마크 결과를 공개하고 있습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Hindsight 받는 방법",
        "content": [
          "**권장 방법은 Docker이며 pip와 Helm도 문서에 있습니다.**"
        ],
        "columns": [
          "방법",
          "받는 곳"
        ],
        "rows": [
          {
            "방법": "Docker",
            "받는 곳": "[README의 명령 한 줄](https://github.com/hindsightai/hindsight), 전체 또는 slim 이미지"
          },
          {
            "방법": "pip",
            "받는 곳": "`hindsight-api` 또는 `hindsight-all`, [설치 안내서](https://hindsight.ai/oss/developer/installation)"
          },
          {
            "방법": "Kubernetes",
            "받는 곳": "[Helm 차트](https://github.com/hindsightai/hindsight)"
          },
          {
            "방법": "웹사이트",
            "받는 곳": "[hindsight.ai/oss](https://hindsight.ai/oss/)"
          },
          {
            "방법": "개인정보 처리방침",
            "받는 곳": "[개발사 서비스에 적용](https://hindsight.ai/privacy)"
          },
          {
            "방법": "소스 코드",
            "받는 곳": "[github.com/hindsightai/hindsight](https://github.com/hindsightai/hindsight), MIT"
          }
        ],
        "note": "설치 안내서에 따르면 전체 Docker 이미지는 약 4.5 GB, slim 이미지는 약 1.4 GB를 차지합니다."
      },
      "setup": {
        "id": "setup",
        "title": "Hindsight 설정 순서",
        "content": [
          "**이 순서는 [README](https://github.com/hindsightai/hindsight)와 [설치 안내](https://hindsight.ai/oss/developer/installation)를 따릅니다.**"
        ],
        "numberedItems": [
          "먼저 모델을 고릅니다. Ollama, LM Studio, llama.cpp 서버는 API 키가 필요 없습니다. Ollama는 `HINDSIGHT_API_LLM_PROVIDER=ollama`와 `HINDSIGHT_API_LLM_BASE_URL`을 설정합니다. Docker 컨테이너에서는 이 주소가 컨테이너가 아니라 호스트를 가리켜야 합니다.",
          "두 포트를 이 컴퓨터에만 연결해 서버를 시작합니다: `docker run -it --pull always --name hindsight --restart unless-stopped --shm-size=1g --stop-timeout 75 -p 127.0.0.1:8888:8888 -p 127.0.0.1:9999:9999 -v hindsight-data:/home/hindsight/.pg0 images.hindsight.ai/hindsight:latest`. 제공자 설정은 `-e`로 추가합니다.",
          "다른 사람이 접근할 수 있게 되기 전에 API 키와 MCP 토큰을 켭니다.",
          "웹 화면은 9999 포트에서 열고, API는 8888 포트를 사용합니다.",
          "클라이언트를 설치합니다(예: `pip install hindsight-client`)."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "하드웨어 요구 사항",
        "items": [
          "**전체 이미지:** RAM 최소 1.5GB, 권장 2GB이며 디스크는 약 4.5GB입니다.",
          "**지식 뱅크를 쓸 때:** 전체 이미지에는 RAM 8GB를 잡습니다.",
          "**슬림 이미지:** 최소 512MB, 권장 1GB이며 외부 임베딩·리랭커 서비스가 필요합니다.",
          "**프로세서:** 개발용은 GPU 없이 가상 코어 2개면 됩니다. 운영 부하에서는 GPU가 리랭커에 도움이 됩니다.",
          "**언어 모델:** 위 수치에는 포함되지 않습니다."
        ],
        "note": "수치는 [설치 안내](https://hindsight.ai/oss/developer/installation) 기준입니다."
      },
      "features": {
        "id": "key-features",
        "title": "자료에 나온 기능",
        "content": [
          "**아래 내용은 README와 문서에서 가져온 것입니다.**"
        ],
        "items": [
          "**메모리 뱅크.** 사용자나 에이전트별로 나눌 수 있는 저장 공간.",
          "**검색.** 의미, 키워드, 연결된 개체, 시간 검색을 결합한 뒤 다시 순위를 매깁니다.",
          "**연동.** HTTP API, Python·TypeScript·Go 클라이언트, 명령줄 도구, MCP 서버.",
          "**코딩 에이전트.** 설치 도구로 Claude Code, Codex CLI, Cursor CLI, opencode 등에 연결합니다.",
          "**데이터베이스.** 기본은 내장 PostgreSQL이며, 운영 환경에는 외부 데이터베이스를 권장합니다."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "사용 예",
        "items": [
          "**사실 저장:** `client.retain(bank_id=\"my-bank\", content=\"Alice works at Google as a software engineer\")`.",
          "**검색:** `client.recall(bank_id=\"my-bank\", query=\"What does Alice do?\")`.",
          "**기억에서 답 얻기:** `client.reflect(bank_id=\"my-bank\", query=\"Tell me about Alice\")`.",
          "**코딩 에이전트에 연결:** `npx @vectorize-io/hindsight-coding-agents install claude-code`."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "자주 하는 실수",
        "items": [
          "**출력 한도가 작은 모델 쓰기.** Hindsight는 출력 토큰 65,000개 이상을 전제로 합니다. 작은 모델은 `HINDSIGHT_API_RETAIN_MAX_COMPLETION_TOKENS`를 16000 등으로 낮춥니다.",
          "**소유자가 다른 호스트 폴더 마운트하기.** 컨테이너는 사용자 1000으로 실행되므로 이름 있는 볼륨을 쓰거나 소유자를 바꿉니다.",
          "**Docker 이미지에 llama.cpp가 있다고 생각하기.** 포함되어 있지 않으니 모델 서버를 따로 실행합니다.",
          "**바뀌는 워커 ID.** Docker는 재시작하면 컨테이너 이름을 바꾸므로 `HINDSIGHT_API_WORKER_ID`를 고정해야 끝나지 않은 작업이 이어집니다."
        ],
        "note": "출처: [설치 안내](https://hindsight.ai/oss/developer/installation)와 [모델 페이지](https://hindsight.ai/oss/developer/models)."
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터와 모델",
        "content": [
          "**저장한 내용은 설정한 언어 모델이 처리합니다.** 직접 보유한 장비에서 Ollama, LM Studio, llama.cpp를 쓰면 이 단계가 그 안에 머물고, 클라우드 업체를 쓰면 텍스트가 그쪽으로 전송됩니다.",
          "문서에는 ChatGPT, Claude, Cursor, Copilot의 로그인을 재사용하는 제공자도 있습니다. [모델 페이지](https://hindsight.ai/oss/developer/models)는 Claude Code와 Codex 방식을 개인 개발용으로 한정합니다. 공유하거나 운영 환경에서는 API 키나 로컬 모델을 사용하십시오.",
          "PromptQuorum은 서버가 사용 데이터를 보내는지 살펴보지 않았습니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "대안",
        "columns": [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "주요 차이"
        ],
        "rows": [
          {
            "앱": "[Letta](/ko/power-local-llm/letta-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "Freemium / Apache 2.0",
            "주요 차이": "장기 기억을 내장한 에이전트 프레임워크"
          },
          {
            "앱": "[cognee](/ko/power-local-llm/cognee-review)",
            "플랫폼": "자체 호스팅",
            "가격 / 라이선스": "무료 / Apache 2.0",
            "주요 차이": "지식 그래프 기반 메모리 엔진"
          },
          {
            "앱": "[total-agent-memory](/ko/power-local-llm/total-agent-memory-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / MIT",
            "주요 차이": "코딩 에이전트용 로컬 MCP 메모리"
          }
        ],
        "note": "선택하기 전에 각 프로젝트의 최신 버전을 확인하십시오."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "API 키가 필요합니까?",
            "a": "Ollama나 LM Studio 같은 로컬 제공자라면 필요 없습니다. 클라우드 업체는 키를 요구합니다."
          },
          {
            "q": "자체 호스팅판에 제한이 있습니까?",
            "a": "가격 페이지는 제한 없는 MIT 라이선스라고 설명합니다. 지원과 운영 방식은 클라우드판이나 기업용과 다릅니다."
          },
          {
            "q": "Intel Mac에서 동작합니까?",
            "a": "slim 패키지나 Docker로 쓸 수 있습니다. 안내서에 따르면 전체 pip 패키지는 설치되지 않습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "Hindsight는 에이전트의 기억을 직접 관리하는 서버에 두려는 개발자에게 맞습니다. 인증을 켜고, 포트를 자신의 컴퓨터로 제한하고, 모델을 신중히 고르며, 한국어 내용이라면 임베딩 모델을 바꾸십시오. 한 사람의 간단한 메모 파일이면 충분한 용도에는 과합니다."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[웹사이트](https://hindsight.ai/oss/), [가격](https://hindsight.ai/pricing), [약관](https://hindsight.ai/terms), [개인정보 처리방침](https://hindsight.ai/privacy) — 개발사와 상품, 2026년 12월 25일 확인.",
          "[README](https://github.com/hindsightai/hindsight)와 [v1.4.1 릴리스](https://github.com/hindsightai/hindsight/releases/tag/v1.4.1) — 설치, 클라이언트, 날짜.",
          "[설정](https://hindsight.ai/oss/developer/configuration)과 [설치](https://hindsight.ai/oss/developer/installation) — 인증, 플랫폼, 메모리.",
          "[모델](https://hindsight.ai/oss/developer/models)과 [다국어 지원](https://hindsight.ai/oss/developer/multilingual) — 제공자와 언어 제한.",
          "[Docker 포트 공개](https://docs.docker.com/engine/network/port-publishing/) — 기본 호스트 주소.",
          "[README](https://github.com/hindsightai/hindsight), [설치 안내](https://hindsight.ai/oss/developer/installation), [모델 페이지](https://hindsight.ai/oss/developer/models) — 설정, 사양, 자주 하는 실수, 2027-01-01 확인."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Letta 리뷰](/ko/power-local-llm/letta-review) — 장기 기억을 가진 에이전트.",
          "[cognee 리뷰](/ko/power-local-llm/cognee-review) — 자체 호스팅 메모리 엔진.",
          "[LongMemory 리뷰](/ko/power-local-llm/longmemory-review) — 또 다른 에이전트 메모리 도구.",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory) — 모든 로컬 AI 도구."
        ]
      }
    }
  }
}
