// Sim Review: open-source AI agent workflow builder, self-hostable with Docker; AI angle = Agent blocks can use provider keys or local model servers (Ollama, vLLM, LM Studio, LiteLLM)
// Slug: sim-review
// Facts read 2026-12-23 from sim.ai (pricing, privacy policy, terms), the GitHub repo and API (simstudioai/sim: Apache-2.0 except apps/sim/ee, release v0.9.94 published 2026-12-23, last commit 2026-12-23),
// and the self-hosting docs sources (self-hosting/index.mdx, chat.mdx, scaling.mdx telemetry section, environment-variables.mdx).
// Not hands-on tested; no local model was connected. Stale-project warning is OFF. HQ flag US from the privacy policy (Sim Studio, Inc., Delaware corporation, San Francisco).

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
    "heroImage": "/images/sim-review-hero-en.webp",
    "title": "Sim Review: Self-Hosted AI Agent Workflow Builder",
    "seoTitle": "Sim Review: Self-Hosted AI Agent Workflow Builder",
    "intro": "Sim is an open-source platform for building AI agent workflows in a visual builder or in code, with 280+ integrations. You can self-host it with Docker and point its Agent blocks at your own Ollama, vLLM, LM Studio or LiteLLM server. This review separates what runs on your own server from what still calls a cloud service.",
    "metaDescription": "Sim is an Apache-2.0 AI agent workflow builder you can self-host with Docker. Agent blocks can use local Ollama, vLLM, LM Studio or LiteLLM.",
    "twitterDescription": "Sim review: self-hostable AI agent workflow builder whose Agent blocks can use a local Ollama, vLLM, LM Studio or LiteLLM server.",
    "audience": "Builders who want to run AI agent workflows on their own server and need to know which parts can use local models.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "sim review",
    "targetKeywords": [
      "sim review",
      "sim ai self hosted",
      "sim studio ollama",
      "sim agent workflow builder",
      "self hosted ai agent builder"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Sim is an open-source AI agent workflow builder that you can self-host with Docker, and its Agent blocks can call local model servers such as Ollama, vLLM, LM Studio and LiteLLM.** Its built-in Chat assistant is a separate service on Sim Cloud.",
    "quickAnswerTop": {
      "en": {
        "question": "Can Sim run with a local model?",
        "answer": "According to the self-hosting docs, yes: you set OLLAMA_URL, VLLM_BASE_URL (vLLM or LM Studio) or LITELLM_BASE_URL, and the models then appear in the picker.",
        "bullets": [
          "A self-hosted install runs the app, a realtime server, PostgreSQL with pgvector, Redis and a scheduler.",
          "Chat needs an API key from Sim Cloud, so it is not a local feature.",
          "The docs list 2 CPU cores and 12 GiB RAM for an evaluation install, before any local model."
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
        "label": "Get Sim",
        "anchor": "get-it"
      },
      {
        "label": "How to Set Up Sim",
        "anchor": "setup"
      },
      {
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "What Sim Does",
        "anchor": "what-is-sim"
      },
      {
        "label": "Local Models and Cloud Parts",
        "anchor": "local-ai-tools"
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
            "text": "Sim is a platform where you build AI agents as workflows in a visual editor or in code and connect them to business tools."
          },
          {
            "type": "plain-terms",
            "text": "You can use Sim Cloud or run the platform on your own server with Docker or Kubernetes, and choose cloud model providers or a model server you run."
          }
        ],
        "items": [
          "Sim builds agent workflows with a visual builder, a CLI and an MCP endpoint; the README lists 280+ integrations.",
          "Agent blocks can use provider keys or a local server: Ollama, vLLM, LM Studio or LiteLLM.",
          "The license is Apache-2.0, except the enterprise features, which have a separate license.",
          "Self-hosting installs with npx sim-setup and needs Node.js 20+ and Docker.",
          "Chat, the built-in assistant, connects to Sim Cloud with an API key even on a self-hosted install."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum has not hands-on tested Sim. This review rests on the website, documentation and repository."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get Sim",
        "content": [
          "**Self-host Sim with one command: `npx sim-setup` writes a Compose file and a generated .env file, then starts Sim on port 3000.** Node.js 20+ and Docker are required; Sim also offers a hosted cloud, a macOS desktop app and a CLI."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Website",
            "Link": "[sim.ai](https://www.sim.ai/)"
          },
          {
            "Item": "Self-hosting guide",
            "Link": "[Self-hosting docs](https://docs.sim.ai/platform/self-hosting)"
          },
          {
            "Item": "Source code",
            "Link": "[Sim on GitHub](https://github.com/simstudioai/sim)"
          },
          {
            "Item": "Local models docs",
            "Link": "[Models and Chat docs](https://docs.sim.ai/platform/self-hosting/chat)"
          },
          {
            "Item": "Pricing",
            "Link": "[Sim pricing](https://www.sim.ai/pricing)"
          },
          {
            "Item": "Privacy policy",
            "Link": "[Sim privacy policy](https://www.sim.ai/privacy)"
          },
          {
            "Item": "License",
            "Link": "[License text](https://github.com/simstudioai/sim/blob/main/LICENSE)"
          }
        ],
        "note": "Sim Cloud has a free plan, and a macOS desktop app exists for Sim Cloud or a self-hosted Sim; this review focuses on self-hosting."
      },
      "setup": {
        "id": "setup",
        "title": "How to Set Up Sim",
        "content": [
          "**The order follows the README.**"
        ],
        "numberedItems": [
          "Install Node.js 20+ and Docker.",
          "Run `npx sim-setup`; it writes a `sim/` directory with a Compose file and a generated `.env`.",
          "Optionally connect a Chat API key from Sim Cloud during setup.",
          "Open `http://localhost:3000` and build your first agent.",
          "For a local model, set `OLLAMA_URL`, `VLLM_BASE_URL` or `LITELLM_BASE_URL` as the self-hosting docs describe."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "Sim"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "Sim": "0.9.94"
          },
          {
            "Attribute": "Last updated",
            "Sim": "1 January 2027"
          },
          {
            "Attribute": "License",
            "Sim": "Apache-2.0; enterprise features separate"
          },
          {
            "Attribute": "Platform",
            "Sim": "Docker or Kubernetes; web editor; macOS app"
          },
          {
            "Attribute": "Hardware",
            "Sim": "Docs: 2 CPU cores, 12 GiB RAM for evaluation"
          },
          {
            "Attribute": "GPU",
            "Sim": "Not needed by Sim; a local model needs its own"
          },
          {
            "Attribute": "Price",
            "Sim": "Free self-hosted; paid cloud plans"
          },
          {
            "Attribute": "Company",
            "Sim": "Sim Studio, Inc."
          }
        ]
      },
      "whatIs": {
        "id": "what-is-sim",
        "title": "What Sim Does",
        "content": [
          "**Sim turns agent workflows into a visual canvas of blocks with triggers, models, tools and approvals.** According to its README, it offers 280+ integrations, plus MCP and HTTP for anything else, and a Human block that pauses a run until a person approves it.",
          "The same workflows can be changed in code, run from the Sim CLI, or reached through Sim's MCP endpoint from tools such as Claude Code and Codex.",
          "The README says Sim Desktop gives agents a browser, a terminal and the folders you approve, for systems that have no API; this review did not look at it further."
        ]
      },
      "details": {
        "id": "local-ai-tools",
        "title": "Local Models and Cloud Parts",
        "content": [
          "**A self-hosted Sim can send Agent block requests to a model server on your own network.** The docs describe OLLAMA_URL for Ollama, VLLM_BASE_URL for vLLM or LM Studio, and LITELLM_BASE_URL for a LiteLLM proxy; the models then appear in the model picker as ollama/, vllm/ or litellm/ entries.",
          "The docs also describe an optional Ollama container for the Compose stack, and note that inside a container localhost is the container itself, so a server on the Docker host needs host.docker.internal.",
          "Chat, Inbox and the Assistant in Sim Search run on a separate service. A self-hosted Sim reaches the one on Sim Cloud with an API key, and the docs say chat content goes to Sim's model providers."
        ],
        "columns": [
          "Part",
          "Where it runs"
        ],
        "rows": [
          {
            "Part": "Editor and workflows",
            "Where it runs": "Your server, with Compose or Kubernetes"
          },
          {
            "Part": "Agent blocks",
            "Where it runs": "Provider key, or Ollama, vLLM, LM Studio, LiteLLM"
          },
          {
            "Part": "Knowledge base embeddings",
            "Where it runs": "A listed provider, or your own Ollama"
          },
          {
            "Part": "Chat and Assistant",
            "Where it runs": "Sim Cloud service, via an API key"
          },
          {
            "Part": "Python and Shell code",
            "Where it runs": "Remote sandbox: E2B, Daytona or Kubernetes"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Usage Examples",
        "items": [
          "**Approval workflow.** Build an agent on the canvas and add a Human block so a person approves before the run continues.",
          "**From your coding tool.** Reach workflows through Sim’s MCP endpoint from Claude Code or Codex.",
          "**Code or CLI.** Change the same workflows in code or run them from the Sim CLI."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "items": [
          "**Using localhost inside a container.** The docs note that inside a container localhost is the container itself.",
          "**Expecting Chat to be local.** It runs on a separate service and needs a Sim Cloud key.",
          "**Assuming telemetry is off with plain docker run.** Per the docs, only sim-setup installs switch it off by default."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Limits",
        "content": [
          "**Per the self-hosting docs, the editor and execution engine run inside your deployment; what leaves it depends on the model provider, the integrations and the Chat service you turn on.**"
        ],
        "items": [
          "The self-hosting docs say installs created with sim-setup have telemetry off by default (NEXT_TELEMETRY_DISABLED=1), while a plain docker run sends anonymous telemetry to a Sim endpoint unless you set it.",
          "The privacy policy names Sim Studio, Inc., a Delaware corporation with its principal place of business in San Francisco, and says it may collect usage data about how the service is accessed.",
          "The docs say Chat content goes to Sim's model providers; Agent block requests go to whichever provider or local server you configure.",
          "Each model provider or integration you connect has its own terms."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Sim vs. Alternatives",
        "content": [
          "These tools build AI workflows on a canvas, but they differ in focus."
        ],
        "columns": [
          "Tool",
          "Pick it when",
          "Price"
        ],
        "rows": [
          {
            "Tool": "Sim",
            "Pick it when": "You want agent workflows with approvals, tables and logs",
            "Price": "Free self-hosted; cloud plans"
          },
          {
            "Tool": "[n8n](/power-local-llm/n8n-review)",
            "Pick it when": "You want workflow automation with an Ollama connection",
            "Price": "Free self-hosted; paid plans"
          },
          {
            "Tool": "[Flowise](/power-local-llm/flowise-ai-visual-workflow-builder-review)",
            "Pick it when": "You want a visual builder for LLM flows and agents",
            "Price": "Free; paid plans"
          },
          {
            "Tool": "[Dify](/power-local-llm/dify-ai-workflow-builder-review)",
            "Pick it when": "You want an LLM app builder with a workflow canvas",
            "Price": "Free; paid plans"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is Sim open source?",
            "a": "Sim is licensed under Apache-2.0, except the enterprise features in the ee folder, which use a separate Sim Enterprise License: free to develop and test with, while production use needs an Enterprise license, according to the README."
          },
          {
            "q": "Does Sim need a GPU?",
            "a": "Sim itself does not; the docs list CPU, RAM and storage for evaluation. A local model server needs its own hardware."
          },
          {
            "q": "What does self-hosting need?",
            "a": "Docker Compose on one host or Kubernetes in a cluster, with PostgreSQL with pgvector and Redis; sim-setup needs Node.js 20+ and Docker."
          },
          {
            "q": "Can I use it without self-hosting?",
            "a": "Yes. Sim Cloud has a free plan and paid plans, which this review does not cover in detail."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Sim suits builders who want agent workflows with approvals and logs on their own server, and who are fine running separate model servers for local models.",
          "The reservations: Chat and some features rely on Sim Cloud, enterprise features need a separate license, and the stack has several services."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[GitHub](https://github.com/simstudioai/sim) — README, license and releases.",
          "[Self-hosting overview](https://docs.sim.ai/platform/self-hosting) — services and requirements.",
          "[Models, Chat and knowledge bases](https://docs.sim.ai/platform/self-hosting/chat) — local model variables and Chat.",
          "[Scaling docs](https://docs.sim.ai/platform/self-hosting/scaling) — telemetry settings.",
          "[Sim pricing](https://www.sim.ai/pricing) — plans.",
          "[Privacy policy](https://www.sim.ai/privacy) — company name and address.",
          "[Release v0.9.94](https://github.com/simstudioai/sim/releases/tag/v0.9.94) — version."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[n8n Review](/power-local-llm/n8n-review) — workflow automation with a local model option.",
          "[Dify Review](/power-local-llm/dify-ai-workflow-builder-review) — an LLM app builder with a workflow canvas.",
          "[Local AI App Directory](/directory) — more local AI tools."
        ]
      }
    },
    "nugget": {
      "angle": "self-hosted agent workflows with local model servers",
      "fact": "The self-hosting docs say Agent blocks of a self-hosted Sim can use Ollama, vLLM, LM Studio or LiteLLM servers.",
      "sourceUrl": "https://docs.sim.ai/platform/self-hosting",
      "readDate": "2027-01-01"
    },
    "originalSource": "https://www.sim.ai/"
  },
  "de": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/sim-review-hero-de.webp",
    "title": "Sim Rezension: KI-Agenten selbst hosten",
    "seoTitle": "Sim Rezension: KI-Agenten selbst hosten",
    "intro": "Sim ist eine Open-Source-Plattform, mit der Sie KI-Agenten-Workflows in einem visuellen Builder oder per Code bauen, mit über 280 Integrationen. Sie können es mit Docker selbst hosten und die Agent-Blöcke auf Ihren eigenen Ollama-, vLLM-, LM-Studio- oder LiteLLM-Server richten. Diese Rezension trennt, was auf Ihrem Server läuft, von dem, was weiter einen Cloud-Dienst aufruft.",
    "metaDescription": "Sim ist ein Apache-2.0-Builder für KI-Agenten, selbst hostbar mit Docker. Agent-Blöcke können lokal Ollama, vLLM, LM Studio oder LiteLLM nutzen.",
    "twitterDescription": "Sim Rezension: selbst hostbarer Builder für KI-Agenten-Workflows, dessen Agent-Blöcke einen lokalen Ollama-, vLLM-, LM-Studio- oder LiteLLM-Server nutzen können.",
    "audience": "Entwickler, die KI-Agenten-Workflows auf einem eigenen Server betreiben wollen und wissen müssen, welche Teile lokale Modelle nutzen können.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "sim review",
    "targetKeywords": [
      "sim test",
      "sim ki selbst gehostet",
      "sim studio ollama",
      "sim agenten workflow builder",
      "selbst gehosteter ki agenten builder"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Sim ist ein Open-Source-Builder für KI-Agenten-Workflows, den Sie mit Docker selbst hosten können, und seine Agent-Blöcke können lokale Modellserver wie Ollama, vLLM, LM Studio und LiteLLM aufrufen.** Der eingebaute Chat-Assistent ist ein eigener Dienst in Sim Cloud.",
    "quickAnswerTop": {
      "de": {
        "question": "Kann Sim mit einem lokalen Modell laufen?",
        "answer": "Laut Selbsthosting-Doku ja: Sie setzen OLLAMA_URL, VLLM_BASE_URL (vLLM oder LM Studio) oder LITELLM_BASE_URL, und die Modelle erscheinen dann in der Auswahl.",
        "bullets": [
          "Eine selbst gehostete Installation führt die App, einen Realtime-Server, PostgreSQL mit pgvector, Redis und einen Scheduler aus.",
          "Der Chat braucht einen API-Schlüssel von Sim Cloud und ist daher keine lokale Funktion.",
          "Die Doku nennt für eine Testinstallation 2 CPU-Kerne und 12 GiB RAM, noch ohne lokales Modell."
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
        "label": "Sim holen",
        "anchor": "get-it"
      },
      {
        "label": "So richten Sie Sim ein",
        "anchor": "setup"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Was Sim kann",
        "anchor": "what-is-sim"
      },
      {
        "label": "Lokale Modelle und Cloud-Teile",
        "anchor": "local-ai-tools"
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
            "text": "Sim ist eine Plattform, in der Sie KI-Agenten als Workflows in einem visuellen Editor oder per Code bauen und mit Geschäftswerkzeugen verbinden."
          },
          {
            "type": "plain-terms",
            "text": "Sie können Sim Cloud nutzen oder die Plattform mit Docker oder Kubernetes auf einem eigenen Server betreiben und Cloud-Modellanbieter oder einen selbst betriebenen Modellserver wählen."
          }
        ],
        "items": [
          "Sim baut Agenten-Workflows mit einem visuellen Builder, einer CLI und einem MCP-Endpunkt; die README nennt über 280 Integrationen.",
          "Agent-Blöcke können Anbieter-Schlüssel oder einen lokalen Server nutzen: Ollama, vLLM, LM Studio oder LiteLLM.",
          "Die Lizenz ist Apache-2.0, außer den Enterprise-Funktionen, für die eine eigene Lizenz gilt.",
          "Selbsthosting wird mit npx sim-setup installiert und braucht Node.js 20+ und Docker.",
          "Der Chat, der eingebaute Assistent, verbindet sich auch bei selbst gehosteter Installation per API-Schlüssel mit Sim Cloud."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum hat Sim nicht selbst ausprobiert. Diese Rezension beruht auf Website, Dokumentation und Repository."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Sim holen",
        "content": [
          "**Hosten Sie Sim mit einem Befehl selbst: `npx sim-setup` schreibt eine Compose-Datei und eine erzeugte .env-Datei und startet Sim dann auf Port 3000.** Node.js 20+ und Docker sind nötig; Sim bietet außerdem eine gehostete Cloud, eine macOS-Desktop-App und eine CLI."
        ],
        "columns": [
          "Angebot",
          "Link"
        ],
        "rows": [
          {
            "Angebot": "Website",
            "Link": "[sim.ai](https://www.sim.ai/)"
          },
          {
            "Angebot": "Selfhosting-Anleitung",
            "Link": "[Selfhosting-Doku](https://docs.sim.ai/platform/self-hosting)"
          },
          {
            "Angebot": "Quellcode",
            "Link": "[Sim auf GitHub](https://github.com/simstudioai/sim)"
          },
          {
            "Angebot": "Doku zu lokalen Modellen",
            "Link": "[Doku zu Modellen und Chat](https://docs.sim.ai/platform/self-hosting/chat)"
          },
          {
            "Angebot": "Preise",
            "Link": "[Sim-Preise](https://www.sim.ai/pricing)"
          },
          {
            "Angebot": "Datenschutzerklärung",
            "Link": "[Datenschutzerklärung von Sim](https://www.sim.ai/privacy)"
          },
          {
            "Angebot": "Lizenz",
            "Link": "[Lizenztext](https://github.com/simstudioai/sim/blob/main/LICENSE)"
          }
        ],
        "note": "Sim Cloud hat einen kostenlosen Tarif, und eine macOS-Desktop-App gibt es für Sim Cloud oder ein selbst gehostetes Sim; diese Rezension konzentriert sich auf das Selbsthosting."
      },
      "setup": {
        "id": "setup",
        "title": "So richten Sie Sim ein",
        "content": [
          "**Die Reihenfolge folgt dem README.**"
        ],
        "numberedItems": [
          "Node.js 20+ und Docker installieren.",
          "`npx sim-setup` ausführen; es legt ein `sim/`-Verzeichnis mit Compose-Datei und erzeugter `.env` an.",
          "Optional beim Einrichten einen Chat-API-Schlüssel von Sim Cloud verbinden.",
          "`http://localhost:3000` öffnen und den ersten Agenten bauen.",
          "Für ein lokales Modell `OLLAMA_URL`, `VLLM_BASE_URL` oder `LITELLM_BASE_URL` wie in der Selbsthosting-Doku setzen."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "Sim"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "Sim": "0.9.94"
          },
          {
            "Merkmal": "Letztes Update",
            "Sim": "1. Januar 2027"
          },
          {
            "Merkmal": "Lizenz",
            "Sim": "Apache-2.0; Enterprise-Funktionen separat"
          },
          {
            "Merkmal": "Plattform",
            "Sim": "Docker oder Kubernetes; Web-Editor; macOS-App"
          },
          {
            "Merkmal": "Hardware",
            "Sim": "Doku: 2 CPU-Kerne, 12 GiB RAM zum Testen"
          },
          {
            "Merkmal": "GPU",
            "Sim": "Von Sim nicht benötigt; ein lokales Modell braucht eine eigene"
          },
          {
            "Merkmal": "Preis",
            "Sim": "Selbst gehostet kostenlos; Cloud-Tarife kostenpflichtig"
          },
          {
            "Merkmal": "Firma",
            "Sim": "Sim Studio, Inc."
          }
        ]
      },
      "whatIs": {
        "id": "what-is-sim",
        "title": "Was Sim kann",
        "content": [
          "**Sim macht aus Agenten-Workflows eine visuelle Fläche aus Blöcken mit Triggern, Modellen, Werkzeugen und Freigaben.** Laut README bietet es über 280 Integrationen, dazu MCP und HTTP für alles andere sowie einen Human-Block, der einen Lauf anhält, bis eine Person zustimmt.",
          "Dieselben Workflows lassen sich per Code ändern, über die Sim-CLI ausführen oder von Werkzeugen wie Claude Code und Codex über den MCP-Endpunkt von Sim erreichen.",
          "Laut README gibt Sim Desktop Agenten einen Browser, ein Terminal und freigegebene Ordner für Systeme ohne API; diese Rezension hat sich damit nicht weiter befasst."
        ]
      },
      "details": {
        "id": "local-ai-tools",
        "title": "Lokale Modelle und Cloud-Teile",
        "content": [
          "**Ein selbst gehostetes Sim kann Anfragen der Agent-Blöcke an einen Modellserver in Ihrem eigenen Netzwerk senden.** Die Doku beschreibt OLLAMA_URL für Ollama, VLLM_BASE_URL für vLLM oder LM Studio und LITELLM_BASE_URL für einen LiteLLM-Proxy; die Modelle erscheinen dann in der Modellauswahl als ollama/-, vllm/- oder litellm/-Einträge.",
          "Die Doku beschreibt außerdem einen optionalen Ollama-Container für den Compose-Stack und weist darauf hin, dass localhost in einem Container der Container selbst ist; ein Server auf dem Docker-Host braucht daher host.docker.internal.",
          "Chat, Inbox und der Assistent in Sim Search laufen in einem eigenen Dienst. Ein selbst gehostetes Sim erreicht den Dienst in Sim Cloud per API-Schlüssel, und laut Doku gehen Chat-Inhalte an die Modellanbieter von Sim."
        ],
        "columns": [
          "Teil",
          "Wo es läuft"
        ],
        "rows": [
          {
            "Teil": "Editor und Workflows",
            "Wo es läuft": "Ihr Server, mit Compose oder Kubernetes"
          },
          {
            "Teil": "Agent-Blöcke",
            "Wo es läuft": "Anbieter-Schlüssel oder Ollama, vLLM, LM Studio, LiteLLM"
          },
          {
            "Teil": "Embeddings der Wissensbasis",
            "Wo es läuft": "Ein gelisteter Anbieter oder Ihr eigenes Ollama"
          },
          {
            "Teil": "Chat und Assistent",
            "Wo es läuft": "Dienst in Sim Cloud, per API-Schlüssel"
          },
          {
            "Teil": "Python- und Shell-Code",
            "Wo es läuft": "Remote-Sandbox: E2B, Daytona oder Kubernetes"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Anwendungsbeispiele",
        "items": [
          "**Workflow mit Freigabe.** Auf der Fläche einen Agenten bauen und mit einem Human-Block eine Freigabe einfügen.",
          "**Aus dem Coding-Werkzeug.** Workflows über den MCP-Endpunkt von Sim aus Claude Code oder Codex ansprechen.",
          "**Code oder CLI.** Dieselben Workflows im Code ändern oder über die Sim-CLI starten."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "items": [
          "**Im Container localhost verwenden.** Laut Doku ist localhost dort der Container selbst.",
          "**Einen lokalen Chat erwarten.** Chat läuft als eigener Dienst und braucht einen Sim-Cloud-Schlüssel.",
          "**Telemetrie bei reinem docker run für aus halten.** Laut Doku schalten nur Installationen über sim-setup sie standardmäßig ab."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und Grenzen",
        "content": [
          "**Laut Selbsthosting-Doku laufen Editor und Ausführungs-Engine in Ihrer Installation; was sie verlässt, hängt vom Modellanbieter, den Integrationen und dem aktivierten Chat-Dienst ab.**"
        ],
        "items": [
          "Laut Selbsthosting-Doku haben mit sim-setup erstellte Installationen Telemetrie standardmäßig aus (NEXT_TELEMETRY_DISABLED=1), während ein einfaches docker run anonyme Telemetrie an einen Sim-Endpunkt sendet, sofern Sie es nicht setzen.",
          "Die Datenschutzerklärung nennt Sim Studio, Inc., eine Delaware-Gesellschaft mit Hauptsitz in San Francisco, und sagt, sie könne Nutzungsdaten dazu erheben, wie der Dienst aufgerufen wird.",
          "Laut Doku gehen Chat-Inhalte an die Modellanbieter von Sim; Anfragen der Agent-Blöcke gehen an den Anbieter oder lokalen Server, den Sie konfigurieren.",
          "Jeder Modellanbieter und jede Integration, die Sie anbinden, hat eigene Bedingungen."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Sim im Vergleich zu Alternativen",
        "content": [
          "Diese Werkzeuge bauen KI-Workflows auf einer Fläche, setzen aber unterschiedliche Schwerpunkte."
        ],
        "columns": [
          "Werkzeug",
          "Sinnvoll, wenn",
          "Preis"
        ],
        "rows": [
          {
            "Werkzeug": "Sim",
            "Sinnvoll, wenn": "Sie wollen Agenten-Workflows mit Freigaben, Tabellen und Logs",
            "Preis": "Selbst gehostet kostenlos; Cloud-Tarife"
          },
          {
            "Werkzeug": "[n8n](/de/power-local-llm/n8n-review)",
            "Sinnvoll, wenn": "Sie wollen Workflow-Automatisierung mit Ollama-Anbindung",
            "Preis": "Selbst gehostet kostenlos; Bezahltarife"
          },
          {
            "Werkzeug": "[Flowise](/de/power-local-llm/flowise-ai-visual-workflow-builder-review)",
            "Sinnvoll, wenn": "Sie wollen einen visuellen Builder für LLM-Abläufe und Agenten",
            "Preis": "Kostenlos; Bezahltarife"
          },
          {
            "Werkzeug": "[Dify](/de/power-local-llm/dify-ai-workflow-builder-review)",
            "Sinnvoll, wenn": "Sie wollen einen LLM-App-Builder mit Workflow-Canvas",
            "Preis": "Kostenlos; Bezahltarife"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist Sim Open Source?",
            "a": "Sim steht unter Apache-2.0, außer den Enterprise-Funktionen im Ordner ee, für die eine eigene Sim Enterprise License gilt: Entwickeln und Testen sind frei, der Produktivbetrieb braucht laut README eine Enterprise-Lizenz."
          },
          {
            "q": "Braucht Sim eine GPU?",
            "a": "Sim selbst nicht; die Doku nennt CPU, RAM und Speicher für eine Testinstallation. Ein lokaler Modellserver braucht eigene Hardware."
          },
          {
            "q": "Was braucht das Selbsthosting?",
            "a": "Docker Compose auf einem Host oder Kubernetes in einem Cluster, mit PostgreSQL mit pgvector und Redis; sim-setup braucht Node.js 20+ und Docker."
          },
          {
            "q": "Geht es auch ohne Selbsthosting?",
            "a": "Ja. Sim Cloud hat einen kostenlosen Tarif und Bezahltarife, die diese Rezension nicht im Detail behandelt."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "Sim passt zu Entwicklern, die Agenten-Workflows mit Freigaben und Logs auf einem eigenen Server wollen und bereit sind, für lokale Modelle separate Modellserver zu betreiben.",
          "Die Vorbehalte: Chat und einige Funktionen hängen von Sim Cloud ab, Enterprise-Funktionen brauchen eine eigene Lizenz, und der Stack besteht aus mehreren Diensten."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[GitHub](https://github.com/simstudioai/sim) — README, Lizenz und Releases.",
          "[Selbsthosting-Übersicht](https://docs.sim.ai/platform/self-hosting) — Dienste und Anforderungen.",
          "[Modelle, Chat und Wissensbasen](https://docs.sim.ai/platform/self-hosting/chat) — Variablen für lokale Modelle und Chat.",
          "[Skalierungs-Doku](https://docs.sim.ai/platform/self-hosting/scaling) — Telemetrie-Einstellungen.",
          "[Sim-Preise](https://www.sim.ai/pricing) — Tarife.",
          "[Datenschutzerklärung](https://www.sim.ai/privacy) — Firmenname und Adresse.",
          "[Release v0.9.94](https://github.com/simstudioai/sim/releases/tag/v0.9.94) — Version."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[n8n Rezension](/de/power-local-llm/n8n-review) — Workflow-Automatisierung mit lokaler Modelloption.",
          "[Dify Rezension](/de/power-local-llm/dify-ai-workflow-builder-review) — ein LLM-App-Builder mit Workflow-Canvas.",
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
    "heroImage": "/images/sim-review-hero-es.webp",
    "title": "Sim Reseña: creador de agentes de IA autoalojable",
    "seoTitle": "Sim Reseña: creador de agentes de IA autoalojable",
    "intro": "Sim es una plataforma de código abierto para crear flujos de trabajo de agentes de IA en un editor visual o con código, con más de 280 integraciones. Puedes autoalojarla con Docker y apuntar sus bloques Agent a tu propio servidor Ollama, vLLM, LM Studio o LiteLLM. Esta reseña separa lo que se ejecuta en tu servidor de lo que sigue llamando a un servicio en la nube.",
    "metaDescription": "Sim es un creador de agentes de IA Apache-2.0, autoalojable con Docker. Sus bloques Agent pueden usar Ollama, vLLM, LM Studio o LiteLLM en local.",
    "twitterDescription": "Reseña de Sim: creador de flujos de agentes de IA autoalojable cuyos bloques Agent pueden usar un servidor local Ollama, vLLM, LM Studio o LiteLLM.",
    "audience": "Desarrolladores que quieren ejecutar flujos de agentes de IA en su propio servidor y necesitan saber qué partes pueden usar modelos locales.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "sim review",
    "targetKeywords": [
      "reseña de sim",
      "sim ia autoalojado",
      "sim studio ollama",
      "sim creador de flujos de agentes",
      "creador de agentes de ia autoalojado"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Sim es un creador de flujos de agentes de IA de código abierto que puedes autoalojar con Docker, y sus bloques Agent pueden llamar a servidores de modelos locales como Ollama, vLLM, LM Studio y LiteLLM.** Su asistente de chat integrado es un servicio aparte en Sim Cloud.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Puede Sim funcionar con un modelo local?",
        "answer": "Según la documentación de autoalojamiento, sí: defines OLLAMA_URL, VLLM_BASE_URL (vLLM o LM Studio) o LITELLM_BASE_URL, y los modelos aparecen en el selector.",
        "bullets": [
          "Una instalación autoalojada ejecuta la aplicación, un servidor en tiempo real, PostgreSQL con pgvector, Redis y un planificador.",
          "El chat necesita una clave de API de Sim Cloud, así que no es una función local.",
          "La documentación indica 2 núcleos de CPU y 12 GiB de RAM para una instalación de evaluación, sin contar ningún modelo local."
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
        "label": "Obtener Sim",
        "anchor": "get-it"
      },
      {
        "label": "Cómo instalar Sim",
        "anchor": "setup"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Qué hace Sim",
        "anchor": "what-is-sim"
      },
      {
        "label": "Modelos locales y partes en la nube",
        "anchor": "local-ai-tools"
      },
      {
        "label": "Ejemplos de uso",
        "anchor": "usage-examples"
      },
      {
        "label": "Errores habituales",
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
            "text": "Sim es una plataforma donde creas agentes de IA como flujos de trabajo en un editor visual o con código y los conectas con herramientas de negocio."
          },
          {
            "type": "plain-terms",
            "text": "Puedes usar Sim Cloud o ejecutar la plataforma en tu propio servidor con Docker o Kubernetes, y elegir proveedores de modelos en la nube o un servidor de modelos propio."
          }
        ],
        "items": [
          "Sim crea flujos de agentes con un editor visual, una CLI y un endpoint MCP; el README menciona más de 280 integraciones.",
          "Los bloques Agent pueden usar claves de proveedor o un servidor local: Ollama, vLLM, LM Studio o LiteLLM.",
          "La licencia es Apache-2.0, salvo las funciones empresariales, que tienen una licencia aparte.",
          "El autoalojamiento se instala con npx sim-setup y requiere Node.js 20+ y Docker.",
          "El chat, el asistente integrado, se conecta a Sim Cloud con una clave de API incluso en una instalación autoalojada."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum no ha probado Sim de primera mano. Esta reseña se basa en el sitio web, la documentación y el repositorio."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtener Sim",
        "content": [
          "**Autoaloja Sim con un solo comando: `npx sim-setup` escribe un archivo Compose y un archivo .env generado, y luego inicia Sim en el puerto 3000.** Se requieren Node.js 20+ y Docker; Sim también ofrece una nube alojada, una app de escritorio para macOS y una CLI."
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Sitio web",
            "Enlace": "[sim.ai](https://www.sim.ai/)"
          },
          {
            "Elemento": "Guía de autoalojamiento",
            "Enlace": "[Documentación de autoalojamiento](https://docs.sim.ai/platform/self-hosting)"
          },
          {
            "Elemento": "Código fuente",
            "Enlace": "[Sim en GitHub](https://github.com/simstudioai/sim)"
          },
          {
            "Elemento": "Documentación de modelos locales",
            "Enlace": "[Documentación de modelos y chat](https://docs.sim.ai/platform/self-hosting/chat)"
          },
          {
            "Elemento": "Precios",
            "Enlace": "[Precios de Sim](https://www.sim.ai/pricing)"
          },
          {
            "Elemento": "Política de privacidad",
            "Enlace": "[Política de privacidad de Sim](https://www.sim.ai/privacy)"
          },
          {
            "Elemento": "Licencia",
            "Enlace": "[Texto de la licencia](https://github.com/simstudioai/sim/blob/main/LICENSE)"
          }
        ],
        "note": "Sim Cloud tiene un plan gratuito, y existe una app de escritorio para macOS para Sim Cloud o para un Sim autoalojado; esta reseña se centra en el autoalojamiento."
      },
      "setup": {
        "id": "setup",
        "title": "Cómo instalar Sim",
        "content": [
          "**El orden sigue el README.**"
        ],
        "numberedItems": [
          "Instala Node.js 20+ y Docker.",
          "Ejecuta `npx sim-setup`; crea un directorio `sim/` con el archivo Compose y un `.env` generado.",
          "Opcionalmente, conecta durante la instalación una clave de API de Chat de Sim Cloud.",
          "Abre `http://localhost:3000` y crea tu primer agente.",
          "Para un modelo local define `OLLAMA_URL`, `VLLM_BASE_URL` o `LITELLM_BASE_URL` como indica la documentación."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Atributo",
          "Sim"
        ],
        "rows": [
          {
            "Atributo": "Versión",
            "Sim": "0.9.94"
          },
          {
            "Atributo": "Última actualización",
            "Sim": "1 de enero de 2027"
          },
          {
            "Atributo": "Licencia",
            "Sim": "Apache-2.0; funciones empresariales aparte"
          },
          {
            "Atributo": "Plataforma",
            "Sim": "Docker o Kubernetes; editor web; app macOS"
          },
          {
            "Atributo": "Hardware",
            "Sim": "Documentación: 2 núcleos de CPU, 12 GiB de RAM"
          },
          {
            "Atributo": "GPU",
            "Sim": "Sim no la usa; un modelo local necesita la suya"
          },
          {
            "Atributo": "Precio",
            "Sim": "Gratis autoalojado; planes de pago en la nube"
          },
          {
            "Atributo": "Empresa",
            "Sim": "Sim Studio, Inc."
          }
        ]
      },
      "whatIs": {
        "id": "what-is-sim",
        "title": "Qué hace Sim",
        "content": [
          "**Sim convierte los flujos de agentes en un lienzo visual de bloques con disparadores, modelos, herramientas y aprobaciones.** Según su README, ofrece más de 280 integraciones, además de MCP y HTTP para todo lo demás, y un bloque Human que pausa una ejecución hasta que una persona la aprueba.",
          "Los mismos flujos se pueden cambiar con código, ejecutar desde la CLI de Sim o alcanzar mediante el endpoint MCP de Sim desde herramientas como Claude Code y Codex.",
          "El README dice que Sim Desktop da a los agentes un navegador, una terminal y las carpetas que apruebes, para sistemas sin API; esta reseña no profundizó en ello."
        ]
      },
      "details": {
        "id": "local-ai-tools",
        "title": "Modelos locales y partes en la nube",
        "content": [
          "**Un Sim autoalojado puede enviar las solicitudes de los bloques Agent a un servidor de modelos de tu propia red.** La documentación describe OLLAMA_URL para Ollama, VLLM_BASE_URL para vLLM o LM Studio y LITELLM_BASE_URL para un proxy LiteLLM; los modelos aparecen entonces en el selector como entradas ollama/, vllm/ o litellm/.",
          "La documentación también describe un contenedor Ollama opcional para la pila Compose y advierte de que, dentro de un contenedor, localhost es el propio contenedor, por lo que un servidor en el host de Docker necesita host.docker.internal.",
          "El chat, Inbox y el asistente de Sim Search se ejecutan en un servicio aparte. Un Sim autoalojado llega al de Sim Cloud con una clave de API, y la documentación dice que el contenido del chat va a los proveedores de modelos de Sim."
        ],
        "columns": [
          "Parte",
          "Dónde se ejecuta"
        ],
        "rows": [
          {
            "Parte": "Editor y flujos",
            "Dónde se ejecuta": "Tu servidor, con Compose o Kubernetes"
          },
          {
            "Parte": "Bloques Agent",
            "Dónde se ejecuta": "Clave de proveedor, u Ollama, vLLM, LM Studio, LiteLLM"
          },
          {
            "Parte": "Embeddings de la base de conocimiento",
            "Dónde se ejecuta": "Un proveedor listado, o tu propio Ollama"
          },
          {
            "Parte": "Chat y asistente",
            "Dónde se ejecuta": "Servicio de Sim Cloud, con clave de API"
          },
          {
            "Parte": "Código Python y Shell",
            "Dónde se ejecuta": "Sandbox remoto: E2B, Daytona o Kubernetes"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Ejemplos de uso",
        "items": [
          "**Flujo con aprobación.** Construye un agente en el lienzo y añade un bloque Human para aprobar antes de continuar.",
          "**Desde tu herramienta de código.** Accede a los flujos por el endpoint MCP de Sim desde Claude Code o Codex.",
          "**Código o CLI.** Cambia los mismos flujos en código o ejecútalos con el CLI de Sim."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores habituales",
        "items": [
          "**Usar localhost dentro de un contenedor.** La documentación avisa de que ahí localhost es el propio contenedor.",
          "**Esperar un Chat local.** Funciona como servicio aparte y necesita una clave de Sim Cloud.",
          "**Dar por apagada la telemetría con docker run.** Según la documentación, solo las instalaciones con sim-setup la desactivan por defecto."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y límites",
        "content": [
          "**Según la documentación de autoalojamiento, el editor y el motor de ejecución funcionan dentro de tu despliegue; lo que sale de él depende del proveedor de modelos, las integraciones y el servicio de chat que actives.**"
        ],
        "items": [
          "La documentación de autoalojamiento dice que las instalaciones creadas con sim-setup tienen la telemetría desactivada por defecto (NEXT_TELEMETRY_DISABLED=1), mientras que un docker run simple envía telemetría anónima a un endpoint de Sim salvo que lo configures.",
          "La política de privacidad nombra a Sim Studio, Inc., una sociedad de Delaware con sede principal en San Francisco, y dice que puede recopilar datos de uso sobre cómo se accede al servicio.",
          "Según la documentación, el contenido del chat va a los proveedores de modelos de Sim; las solicitudes de los bloques Agent van al proveedor o servidor local que configures.",
          "Cada proveedor de modelos o integración que conectes tiene sus propias condiciones."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Sim frente a alternativas",
        "content": [
          "Estas herramientas crean flujos de IA en un lienzo, pero se centran en cosas distintas."
        ],
        "columns": [
          "Herramienta",
          "Elígela si",
          "Precio"
        ],
        "rows": [
          {
            "Herramienta": "Sim",
            "Elígela si": "Quieres flujos de agentes con aprobaciones, tablas y registros",
            "Precio": "Gratis autoalojado; planes en la nube"
          },
          {
            "Herramienta": "[n8n](/es/power-local-llm/n8n-review)",
            "Elígela si": "Quieres automatización de flujos con conexión a Ollama",
            "Precio": "Gratis autoalojado; planes de pago"
          },
          {
            "Herramienta": "[Flowise](/es/power-local-llm/flowise-ai-visual-workflow-builder-review)",
            "Elígela si": "Quieres un creador visual de flujos LLM y agentes",
            "Precio": "Gratis; planes de pago"
          },
          {
            "Herramienta": "[Dify](/es/power-local-llm/dify-ai-workflow-builder-review)",
            "Elígela si": "Quieres un creador de apps LLM con lienzo de flujos",
            "Precio": "Gratis; planes de pago"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Es Sim de código abierto?",
            "a": "Sim tiene licencia Apache-2.0, salvo las funciones empresariales de la carpeta ee, que usan una Sim Enterprise License aparte: son gratuitas para desarrollar y probar, y el uso en producción requiere una licencia Enterprise, según el README."
          },
          {
            "q": "¿Necesita Sim una GPU?",
            "a": "Sim en sí no; la documentación indica CPU, RAM y almacenamiento para una instalación de evaluación. Un servidor de modelos local necesita su propio hardware."
          },
          {
            "q": "¿Qué necesita el autoalojamiento?",
            "a": "Docker Compose en un host o Kubernetes en un clúster, con PostgreSQL con pgvector y Redis; sim-setup requiere Node.js 20+ y Docker."
          },
          {
            "q": "¿Puedo usarlo sin autoalojar?",
            "a": "Sí. Sim Cloud tiene un plan gratuito y planes de pago, que esta reseña no trata en detalle."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "Sim encaja con desarrolladores que quieren flujos de agentes con aprobaciones y registros en su propio servidor y no les importa ejecutar servidores de modelos aparte para usar modelos locales.",
          "Las reservas: el chat y algunas funciones dependen de Sim Cloud, las funciones empresariales requieren una licencia aparte y la pila tiene varios servicios."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[GitHub](https://github.com/simstudioai/sim) — README, licencia y versiones.",
          "[Resumen de autoalojamiento](https://docs.sim.ai/platform/self-hosting) — servicios y requisitos.",
          "[Modelos, chat y bases de conocimiento](https://docs.sim.ai/platform/self-hosting/chat) — variables de modelos locales y chat.",
          "[Documentación de escalado](https://docs.sim.ai/platform/self-hosting/scaling) — ajustes de telemetría.",
          "[Precios de Sim](https://www.sim.ai/pricing) — planes.",
          "[Política de privacidad](https://www.sim.ai/privacy) — nombre de la empresa y dirección.",
          "[Versión v0.9.94](https://github.com/simstudioai/sim/releases/tag/v0.9.94) — versión."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de n8n](/es/power-local-llm/n8n-review) — automatización de flujos con opción de modelo local.",
          "[Reseña de Dify](/es/power-local-llm/dify-ai-workflow-builder-review) — un creador de apps LLM con lienzo de flujos.",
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
    "heroImage": "/images/sim-review-hero-fr.webp",
    "title": "Sim Avis : des agents d’IA à auto-héberger",
    "seoTitle": "Sim Avis : des agents d’IA à auto-héberger",
    "intro": "Sim est une plateforme open source pour créer des workflows d’agents IA dans un éditeur visuel ou en code, avec plus de 280 intégrations. Vous pouvez l’auto-héberger avec Docker et diriger ses blocs Agent vers votre propre serveur Ollama, vLLM, LM Studio ou LiteLLM. Cet avis distingue ce qui tourne sur votre serveur de ce qui appelle encore un service cloud.",
    "metaDescription": "Sim est un créateur d’agents IA Apache-2.0, auto-hébergeable avec Docker. Ses blocs Agent peuvent utiliser Ollama, vLLM, LM Studio ou LiteLLM en local.",
    "twitterDescription": "Avis sur Sim : créateur de workflows d’agents IA auto-hébergeable dont les blocs Agent peuvent utiliser un serveur local Ollama, vLLM, LM Studio ou LiteLLM.",
    "audience": "Développeurs qui veulent exécuter des workflows d’agents IA sur leur propre serveur et doivent savoir quelles parties peuvent utiliser des modèles locaux.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "sim review",
    "targetKeywords": [
      "test de sim",
      "sim ia auto-hébergé",
      "sim studio ollama",
      "sim créateur de workflows d’agents",
      "créateur d’agents ia auto-hébergé"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Sim est un créateur de workflows d’agents IA open source que vous pouvez auto-héberger avec Docker, et ses blocs Agent peuvent appeler des serveurs de modèles locaux comme Ollama, vLLM, LM Studio et LiteLLM.** Son assistant de chat intégré est un service distinct sur Sim Cloud.",
    "quickAnswerTop": {
      "fr": {
        "question": "Sim peut-il fonctionner avec un modèle local ?",
        "answer": "Selon la documentation d’auto-hébergement, oui : vous définissez OLLAMA_URL, VLLM_BASE_URL (vLLM ou LM Studio) ou LITELLM_BASE_URL, et les modèles apparaissent alors dans le sélecteur.",
        "bullets": [
          "Une installation auto-hébergée exécute l’application, un serveur temps réel, PostgreSQL avec pgvector, Redis et un planificateur.",
          "Le chat nécessite une clé d’API de Sim Cloud ; ce n’est donc pas une fonction locale.",
          "La documentation indique 2 cœurs de CPU et 12 Gio de RAM pour une installation d’évaluation, hors modèle local."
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
        "label": "Obtenir Sim",
        "anchor": "get-it"
      },
      {
        "label": "Installer Sim",
        "anchor": "setup"
      },
      {
        "label": "En bref",
        "anchor": "at-a-glance"
      },
      {
        "label": "Ce que fait Sim",
        "anchor": "what-is-sim"
      },
      {
        "label": "Modèles locaux et parties cloud",
        "anchor": "local-ai-tools"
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
            "text": "Sim est une plateforme où vous créez des agents IA sous forme de workflows dans un éditeur visuel ou en code et les reliez à des outils métier."
          },
          {
            "type": "plain-terms",
            "text": "Vous pouvez utiliser Sim Cloud ou exécuter la plateforme sur votre propre serveur avec Docker ou Kubernetes, et choisir des fournisseurs de modèles cloud ou un serveur de modèles que vous exploitez."
          }
        ],
        "items": [
          "Sim crée des workflows d’agents avec un éditeur visuel, une CLI et un point d’accès MCP ; le README annonce plus de 280 intégrations.",
          "Les blocs Agent peuvent utiliser des clés de fournisseur ou un serveur local : Ollama, vLLM, LM Studio ou LiteLLM.",
          "La licence est Apache-2.0, sauf pour les fonctions entreprise, qui ont une licence distincte.",
          "L’auto-hébergement s’installe avec npx sim-setup et nécessite Node.js 20+ et Docker.",
          "Le chat, l’assistant intégré, se connecte à Sim Cloud avec une clé d’API, même sur une installation auto-hébergée."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum n’a pas pris Sim en main. Cet avis repose sur le site, la documentation et le dépôt."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir Sim",
        "content": [
          "**Auto-hébergez Sim en une commande : `npx sim-setup` écrit un fichier Compose et un fichier .env généré, puis démarre Sim sur le port 3000.** Node.js 20+ et Docker sont requis ; Sim propose aussi un cloud hébergé, une application de bureau macOS et une CLI."
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Site web",
            "Lien": "[sim.ai](https://www.sim.ai/)"
          },
          {
            "Élément": "Guide d’auto-hébergement",
            "Lien": "[Documentation d’auto-hébergement](https://docs.sim.ai/platform/self-hosting)"
          },
          {
            "Élément": "Code source",
            "Lien": "[Sim sur GitHub](https://github.com/simstudioai/sim)"
          },
          {
            "Élément": "Documentation des modèles locaux",
            "Lien": "[Documentation modèles et chat](https://docs.sim.ai/platform/self-hosting/chat)"
          },
          {
            "Élément": "Tarifs",
            "Lien": "[Tarifs de Sim](https://www.sim.ai/pricing)"
          },
          {
            "Élément": "Politique de confidentialité",
            "Lien": "[Politique de confidentialité de Sim](https://www.sim.ai/privacy)"
          },
          {
            "Élément": "Licence",
            "Lien": "[Texte de la licence](https://github.com/simstudioai/sim/blob/main/LICENSE)"
          }
        ],
        "note": "Sim Cloud propose une offre gratuite, et une application de bureau macOS existe pour Sim Cloud ou un Sim auto-hébergé ; cet avis se concentre sur l’auto-hébergement."
      },
      "setup": {
        "id": "setup",
        "title": "Installer Sim",
        "content": [
          "**L’ordre suit le README.**"
        ],
        "numberedItems": [
          "Installez Node.js 20+ et Docker.",
          "Lancez `npx sim-setup` ; il crée un dossier `sim/` avec un fichier Compose et un `.env` généré.",
          "Au besoin, reliez pendant l’installation une clé d’API de chat de Sim Cloud.",
          "Ouvrez `http://localhost:3000` et créez votre premier agent.",
          "Pour un modèle local, définissez `OLLAMA_URL`, `VLLM_BASE_URL` ou `LITELLM_BASE_URL` selon la documentation."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En bref",
        "columns": [
          "Critère",
          "Sim"
        ],
        "rows": [
          {
            "Critère": "Version",
            "Sim": "0.9.94"
          },
          {
            "Critère": "Dernière mise à jour",
            "Sim": "1er janvier 2027"
          },
          {
            "Critère": "Licence",
            "Sim": "Apache-2.0 ; fonctions entreprise à part"
          },
          {
            "Critère": "Plateforme",
            "Sim": "Docker ou Kubernetes ; éditeur web ; appli macOS"
          },
          {
            "Critère": "Matériel",
            "Sim": "Doc : 2 cœurs de CPU, 12 Gio de RAM"
          },
          {
            "Critère": "GPU",
            "Sim": "Inutile pour Sim ; un modèle local a la sienne"
          },
          {
            "Critère": "Prix",
            "Sim": "Gratuit en auto-hébergé ; offres cloud payantes"
          },
          {
            "Critère": "Société",
            "Sim": "Sim Studio, Inc."
          }
        ]
      },
      "whatIs": {
        "id": "what-is-sim",
        "title": "Ce que fait Sim",
        "content": [
          "**Sim transforme les workflows d’agents en une toile visuelle de blocs avec déclencheurs, modèles, outils et validations.** Selon son README, il propose plus de 280 intégrations, plus MCP et HTTP pour tout le reste, et un bloc Human qui suspend une exécution jusqu’à l’approbation d’une personne.",
          "Les mêmes workflows peuvent être modifiés en code, lancés depuis la CLI de Sim ou atteints via le point d’accès MCP de Sim depuis des outils comme Claude Code et Codex.",
          "Le README indique que Sim Desktop donne aux agents un navigateur, un terminal et les dossiers que vous autorisez, pour les systèmes sans API ; cet avis ne l’a pas approfondi."
        ]
      },
      "details": {
        "id": "local-ai-tools",
        "title": "Modèles locaux et parties cloud",
        "content": [
          "**Un Sim auto-hébergé peut envoyer les requêtes des blocs Agent à un serveur de modèles de votre propre réseau.** La documentation décrit OLLAMA_URL pour Ollama, VLLM_BASE_URL pour vLLM ou LM Studio et LITELLM_BASE_URL pour un proxy LiteLLM ; les modèles apparaissent alors dans le sélecteur sous la forme ollama/, vllm/ ou litellm/.",
          "La documentation décrit aussi un conteneur Ollama facultatif pour la pile Compose et rappelle que, dans un conteneur, localhost désigne le conteneur lui-même ; un serveur sur l’hôte Docker nécessite donc host.docker.internal.",
          "Le chat, Inbox et l’assistant de Sim Search s’exécutent dans un service distinct. Un Sim auto-hébergé joint celui de Sim Cloud avec une clé d’API, et la documentation indique que le contenu du chat est envoyé aux fournisseurs de modèles de Sim."
        ],
        "columns": [
          "Élément",
          "Où il s’exécute"
        ],
        "rows": [
          {
            "Élément": "Éditeur et workflows",
            "Où il s’exécute": "Votre serveur, avec Compose ou Kubernetes"
          },
          {
            "Élément": "Blocs Agent",
            "Où il s’exécute": "Clé de fournisseur, ou Ollama, vLLM, LM Studio, LiteLLM"
          },
          {
            "Élément": "Embeddings de la base de connaissances",
            "Où il s’exécute": "Un fournisseur listé, ou votre Ollama"
          },
          {
            "Élément": "Chat et assistant",
            "Où il s’exécute": "Service de Sim Cloud, via une clé d’API"
          },
          {
            "Élément": "Code Python et Shell",
            "Où il s’exécute": "Bac à sable distant : E2B, Daytona ou Kubernetes"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemples d’utilisation",
        "items": [
          "**Flux avec validation.** Construisez un agent sur le canevas et ajoutez un bloc Human pour valider avant la suite.",
          "**Depuis votre outil de code.** Accédez aux flux via le point d’accès MCP de Sim depuis Claude Code ou Codex.",
          "**Code ou CLI.** Modifiez les mêmes flux en code ou lancez-les avec le CLI Sim."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs fréquentes",
        "items": [
          "**Utiliser localhost dans un conteneur.** La documentation rappelle qu’il désigne le conteneur lui-même.",
          "**Attendre un chat local.** Il tourne sur un service distinct et demande une clé Sim Cloud.",
          "**Croire la télémétrie coupée avec docker run.** Selon la documentation, seules les installations sim-setup la coupent par défaut."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et limites",
        "content": [
          "**Selon la documentation d’auto-hébergement, l’éditeur et le moteur d’exécution tournent dans votre déploiement ; ce qui en sort dépend du fournisseur de modèles, des intégrations et du service de chat que vous activez.**"
        ],
        "items": [
          "La documentation d’auto-hébergement indique que les installations créées avec sim-setup ont la télémétrie désactivée par défaut (NEXT_TELEMETRY_DISABLED=1), alors qu’un simple docker run envoie une télémétrie anonyme vers un point d’accès de Sim sauf réglage contraire.",
          "La politique de confidentialité nomme Sim Studio, Inc., société du Delaware dont le siège principal est à San Francisco, et indique qu’elle peut collecter des données d’usage sur l’accès au service.",
          "Selon la documentation, le contenu du chat est envoyé aux fournisseurs de modèles de Sim ; les requêtes des blocs Agent vont vers le fournisseur ou le serveur local que vous configurez.",
          "Chaque fournisseur de modèles ou intégration que vous connectez a ses propres conditions."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Sim face aux alternatives",
        "content": [
          "Ces outils construisent des workflows IA sur une toile, mais leurs priorités diffèrent."
        ],
        "columns": [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        "rows": [
          {
            "Outil": "Sim",
            "À choisir si": "Vous voulez des workflows d’agents avec validations, tables et journaux",
            "Prix": "Gratuit en auto-hébergé ; offres cloud"
          },
          {
            "Outil": "[n8n](/fr/power-local-llm/n8n-review)",
            "À choisir si": "Vous voulez de l’automatisation avec une connexion Ollama",
            "Prix": "Gratuit en auto-hébergé ; offres payantes"
          },
          {
            "Outil": "[Flowise](/fr/power-local-llm/flowise-ai-visual-workflow-builder-review)",
            "À choisir si": "Vous voulez un créateur visuel de flux LLM et d’agents",
            "Prix": "Gratuit ; offres payantes"
          },
          {
            "Outil": "[Dify](/fr/power-local-llm/dify-ai-workflow-builder-review)",
            "À choisir si": "Vous voulez un créateur d’applis LLM avec toile de workflows",
            "Prix": "Gratuit ; offres payantes"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Sim est-il open source ?",
            "a": "Sim est sous licence Apache-2.0, sauf les fonctions entreprise du dossier ee, qui relèvent d’une Sim Enterprise License distincte : libres pour développer et tester, mais l’usage en production exige une licence Enterprise, selon le README."
          },
          {
            "q": "Sim a-t-il besoin d’un GPU ?",
            "a": "Pas Sim lui-même ; la documentation indique CPU, RAM et stockage pour une installation d’évaluation. Un serveur de modèles local a besoin de son propre matériel."
          },
          {
            "q": "Que faut-il pour l’auto-hébergement ?",
            "a": "Docker Compose sur un hôte ou Kubernetes dans un cluster, avec PostgreSQL avec pgvector et Redis ; sim-setup nécessite Node.js 20+ et Docker."
          },
          {
            "q": "Puis-je l’utiliser sans auto-hébergement ?",
            "a": "Oui. Sim Cloud propose une offre gratuite et des offres payantes, que cet avis ne détaille pas."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Sim convient aux développeurs qui veulent des workflows d’agents avec validations et journaux sur leur propre serveur et acceptent d’exploiter des serveurs de modèles distincts pour les modèles locaux.",
          "Les réserves : le chat et certaines fonctions dépendent de Sim Cloud, les fonctions entreprise exigent une licence distincte et la pile compte plusieurs services."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[GitHub](https://github.com/simstudioai/sim) — README, licence et versions.",
          "[Aperçu de l’auto-hébergement](https://docs.sim.ai/platform/self-hosting) — services et prérequis.",
          "[Modèles, chat et bases de connaissances](https://docs.sim.ai/platform/self-hosting/chat) — variables des modèles locaux et chat.",
          "[Documentation sur le passage à l’échelle](https://docs.sim.ai/platform/self-hosting/scaling) — réglages de télémétrie.",
          "[Tarifs de Sim](https://www.sim.ai/pricing) — offres.",
          "[Politique de confidentialité](https://www.sim.ai/privacy) — nom de la société et adresse.",
          "[Version v0.9.94](https://github.com/simstudioai/sim/releases/tag/v0.9.94) — version."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lectures associées",
        "items": [
          "[Avis sur n8n](/fr/power-local-llm/n8n-review) — automatisation de workflows avec option de modèle local.",
          "[Avis sur Dify](/fr/power-local-llm/dify-ai-workflow-builder-review) — un créateur d’applis LLM avec toile de workflows.",
          "[Annuaire des applications d’IA locale](/fr/directory) — d’autres outils d’IA locale."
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
    "heroImage": "/images/sim-review-hero-ja.webp",
    "title": "Simレビュー：自分で動かすAIエージェント",
    "seoTitle": "Simレビュー：自分で動かすAIエージェント",
    "intro": "Simは、ビジュアルビルダーまたはコードでAIエージェントのワークフローを作れるオープンソースのプラットフォームで、280以上の連携に対応します。Dockerでセルフホストでき、Agentブロックを自分のOllama、vLLM、LM Studio、LiteLLMサーバーに向けられます。このレビューでは、自分のサーバーで動く部分と、クラウドサービスを呼び出す部分を分けて整理します。",
    "metaDescription": "SimはDockerでセルフホストできるApache-2.0のAIエージェントビルダー。AgentブロックはOllama、vLLM、LM Studio、LiteLLMを利用できます。",
    "twitterDescription": "Simレビュー：セルフホスト可能なAIエージェントワークフロービルダー。AgentブロックはローカルのOllama、vLLM、LM Studio、LiteLLMサーバーを利用可能。",
    "audience": "AIエージェントのワークフローを自分のサーバーで動かしたく、どの部分でローカルモデルを使えるかを知りたい開発者向けです。",
    "readTime": "読了5分",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "sim review",
    "targetKeywords": [
      "sim レビュー",
      "sim ai セルフホスト",
      "sim studio ollama",
      "sim エージェント ワークフロー",
      "セルフホスト aiエージェント ビルダー"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Simは、DockerでセルフホストできるオープンソースのAIエージェントワークフロービルダーで、AgentブロックからOllama、vLLM、LM Studio、LiteLLMなどのローカルモデルサーバーを呼び出せます。** 組み込みのChatアシスタントはSim Cloud上の別サービスです。",
    "quickAnswerTop": {
      "ja": {
        "question": "Simはローカルモデルで動かせますか？",
        "answer": "セルフホスト向けドキュメントによると、動かせます。OLLAMA_URL、VLLM_BASE_URL（vLLMまたはLM Studio）、LITELLM_BASE_URLを設定すると、モデルが選択画面に表示されます。",
        "bullets": [
          "セルフホスト環境では、アプリ、リアルタイムサーバー、pgvector付きPostgreSQL、Redis、スケジューラーが動きます。",
          "ChatにはSim CloudのAPIキーが必要なため、ローカル機能ではありません。",
          "ドキュメントでは、評価用インストールの目安はCPU 2コアとRAM 12 GiBで、ローカルモデルは含みません。"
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
        "label": "Simの入手方法",
        "anchor": "get-it"
      },
      {
        "label": "Simの導入手順",
        "anchor": "setup"
      },
      {
        "label": "概要表",
        "anchor": "at-a-glance"
      },
      {
        "label": "Simでできること",
        "anchor": "what-is-sim"
      },
      {
        "label": "ローカルモデルとクラウド側の部分",
        "anchor": "local-ai-tools"
      },
      {
        "label": "使い方の例",
        "anchor": "usage-examples"
      },
      {
        "label": "よくあるつまずき",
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
            "text": "Simは、ビジュアルエディターまたはコードでAIエージェントをワークフローとして作り、業務ツールにつなぐプラットフォームです。"
          },
          {
            "type": "plain-terms",
            "text": "Sim Cloudを使うことも、DockerやKubernetesで自分のサーバーに構築することもでき、クラウドのモデル提供元か自分で運用するモデルサーバーを選べます。"
          }
        ],
        "items": [
          "Simはビジュアルビルダー、CLI、MCPエンドポイントでエージェントのワークフローを作ります。READMEでは280以上の連携を挙げています。",
          "Agentブロックは、プロバイダーのキーまたはローカルサーバー（Ollama、vLLM、LM Studio、LiteLLM）を利用できます。",
          "ライセンスはApache-2.0ですが、エンタープライズ機能は別ライセンスです。",
          "セルフホストはnpx sim-setupで導入し、Node.js 20以上とDockerが必要です。",
          "組み込みアシスタントのChatは、セルフホスト環境でもAPIキーでSim Cloudに接続します。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorumはSimを実機で試していません。本レビューは公式サイト、ドキュメント、リポジトリに基づきます。"
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Simの入手方法",
        "content": [
          "**Simは1つのコマンドでセルフホストできます。`npx sim-setup`がComposeファイルと生成した.envファイルを書き出し、ポート3000でSimを起動します。** Node.js 20以上とDockerが必要です。Simにはホスト型クラウド、macOSデスクトップアプリ、CLIもあります。"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "リンク": "[sim.ai](https://www.sim.ai/)"
          },
          {
            "項目": "セルフホストの手順",
            "リンク": "[セルフホストのドキュメント](https://docs.sim.ai/platform/self-hosting)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[GitHubのSim](https://github.com/simstudioai/sim)"
          },
          {
            "項目": "ローカルモデルのドキュメント",
            "リンク": "[モデルとChatのドキュメント](https://docs.sim.ai/platform/self-hosting/chat)"
          },
          {
            "項目": "料金",
            "リンク": "[Simの料金](https://www.sim.ai/pricing)"
          },
          {
            "項目": "プライバシーポリシー",
            "リンク": "[Simのプライバシーポリシー](https://www.sim.ai/privacy)"
          },
          {
            "項目": "ライセンス",
            "リンク": "[ライセンス全文](https://github.com/simstudioai/sim/blob/main/LICENSE)"
          }
        ],
        "note": "Sim Cloudには無料プランがあり、Sim Cloudまたはセルフホストしたsim向けのmacOSデスクトップアプリもあります。このレビューはセルフホストを中心に扱います。"
      },
      "setup": {
        "id": "setup",
        "title": "Simの導入手順",
        "content": [
          "**順序はREADMEに沿っています。**"
        ],
        "numberedItems": [
          "Node.js 20以上とDockerをインストールします。",
          "`npx sim-setup`を実行すると、Composeファイルと生成された`.env`を含む`sim/`ディレクトリが作られます。",
          "必要なら設定時にSim CloudのChat APIキーを接続します。",
          "`http://localhost:3000`を開いて最初のエージェントを作ります。",
          "ローカルモデルはドキュメントに沿って`OLLAMA_URL`、`VLLM_BASE_URL`、`LITELLM_BASE_URL`を設定します。"
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概要表",
        "columns": [
          "項目",
          "Sim"
        ],
        "rows": [
          {
            "項目": "バージョン",
            "Sim": "0.9.94"
          },
          {
            "項目": "最終更新",
            "Sim": "2027年1月1日"
          },
          {
            "項目": "ライセンス",
            "Sim": "Apache-2.0。エンタープライズ機能は別"
          },
          {
            "項目": "対応環境",
            "Sim": "DockerまたはKubernetes。Webエディター。macOSアプリ"
          },
          {
            "項目": "必要環境",
            "Sim": "ドキュメント：評価用にCPU 2コア、RAM 12 GiB"
          },
          {
            "項目": "GPU",
            "Sim": "Sim自体は不要。ローカルモデルには別途必要"
          },
          {
            "項目": "料金",
            "Sim": "セルフホストは無料。クラウドは有料プラン"
          },
          {
            "項目": "運営会社",
            "Sim": "Sim Studio, Inc."
          }
        ]
      },
      "whatIs": {
        "id": "what-is-sim",
        "title": "Simでできること",
        "content": [
          "**Simは、エージェントのワークフローを、トリガー、モデル、ツール、承認を備えたブロックのビジュアルキャンバスにします。** READMEによると、280以上の連携に加え、それ以外にはMCPとHTTPを使え、人が承認するまで実行を止めるHumanブロックもあります。",
          "同じワークフローはコードで変更でき、Sim CLIから実行できるほか、Claude CodeやCodexなどのツールからSimのMCPエンドポイント経由で使えます。",
          "READMEによると、Sim DesktopはAPIのないシステム向けに、エージェントへブラウザー、ターミナル、承認したフォルダーを渡します。このレビューでは深く確認していません。"
        ]
      },
      "details": {
        "id": "local-ai-tools",
        "title": "ローカルモデルとクラウド側の部分",
        "content": [
          "**セルフホストしたSimは、Agentブロックのリクエストを自分のネットワーク内のモデルサーバーに送れます。** ドキュメントでは、OllamaにはOLLAMA_URL、vLLMまたはLM StudioにはVLLM_BASE_URL、LiteLLMプロキシにはLITELLM_BASE_URLを使うと説明しています。モデルはモデル選択画面にollama/、vllm/、litellm/の項目として表示されます。",
          "ドキュメントにはComposeスタック用の任意のOllamaコンテナーの説明もあり、コンテナー内のlocalhostはコンテナー自身を指すため、Dockerホスト上のサーバーにはhost.docker.internalが必要だと注意しています。",
          "Chat、Inbox、Sim SearchのAssistantは別サービスで動きます。セルフホストしたSimはAPIキーでSim Cloud上のサービスに接続し、ドキュメントによればチャットの内容はSimのモデル提供元に送られます。"
        ],
        "columns": [
          "部分",
          "動く場所"
        ],
        "rows": [
          {
            "部分": "エディターとワークフロー",
            "動く場所": "自分のサーバー（ComposeまたはKubernetes）"
          },
          {
            "部分": "Agentブロック",
            "動く場所": "プロバイダーのキー、またはOllama、vLLMなど"
          },
          {
            "部分": "ナレッジベースの埋め込み",
            "動く場所": "対応プロバイダー、または自分のOllama"
          },
          {
            "部分": "Chatとアシスタント",
            "動く場所": "Sim Cloudのサービス（APIキー経由）"
          },
          {
            "部分": "PythonとShellのコード",
            "動く場所": "リモートサンドボックス（E2B、Daytona、Kubernetes）"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使い方の例",
        "items": [
          "**承認付きの流れ。** キャンバスでエージェントを作り、Humanブロックで続行前の承認を入れます。",
          "**コーディングツールから。** SimのMCPエンドポイントでClaude CodeやCodexから利用します。",
          "**コードやCLI。** 同じワークフローをコードで変更し、Sim CLIから実行できます。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくあるつまずき",
        "items": [
          "**コンテナ内でlocalhostを使う。** ドキュメントによると、そこでのlocalhostはコンテナ自身です。",
          "**Chatがローカルだと思う。** 別サービスで動き、Sim Cloudのキーが必要です。",
          "**docker runでもテレメトリが無効だと思う。** 既定で無効になるのはsim-setupの導入だけです。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシーと制限",
        "content": [
          "**セルフホスト向けドキュメントによると、エディターと実行エンジンは自分の環境内で動きます。外へ出るものは、モデル提供元、連携、有効にしたChatサービスによって変わります。**"
        ],
        "items": [
          "セルフホスト向けドキュメントによると、sim-setupで作った環境ではテレメトリーが既定でオフ（NEXT_TELEMETRY_DISABLED=1）ですが、単純なdocker runでは設定しない限り匿名のテレメトリーがSimのエンドポイントに送られます。",
          "プライバシーポリシーには、Sim Studio, Inc.（デラウェア州法人、主たる事業所はサンフランシスコ）と記載され、サービスへのアクセス方法に関する利用データを収集する場合があると述べています。",
          "ドキュメントによると、Chatの内容はSimのモデル提供元に送られます。Agentブロックのリクエストは、設定したプロバイダーまたはローカルサーバーに送られます。",
          "接続するモデル提供元や連携サービスには、それぞれの利用条件があります。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Simと代替候補",
        "content": [
          "どのツールもキャンバス上でAIワークフローを作りますが、重点は異なります。"
        ],
        "columns": [
          "ツール",
          "向いている場合",
          "料金"
        ],
        "rows": [
          {
            "ツール": "Sim",
            "向いている場合": "承認、テーブル、ログ付きのエージェントワークフローが欲しい",
            "料金": "セルフホストは無料。クラウドは有料"
          },
          {
            "ツール": "[n8n](/ja/power-local-llm/n8n-review)",
            "向いている場合": "Ollama連携のあるワークフロー自動化が欲しい",
            "料金": "セルフホストは無料。有料プランあり"
          },
          {
            "ツール": "[Flowise](/ja/power-local-llm/flowise-ai-visual-workflow-builder-review)",
            "向いている場合": "LLMフローとエージェント用のビジュアルビルダーが欲しい",
            "料金": "無料。有料プランあり"
          },
          {
            "ツール": "[Dify](/ja/power-local-llm/dify-ai-workflow-builder-review)",
            "向いている場合": "ワークフローキャンバス付きのLLMアプリビルダーが欲しい",
            "料金": "無料。有料プランあり"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Simはオープンソースですか？",
            "a": "SimはApache-2.0ですが、eeフォルダー内のエンタープライズ機能は別のSim Enterprise Licenseの対象です。READMEによると、開発とテストは無料で、本番利用にはEnterpriseライセンスが必要です。"
          },
          {
            "q": "SimにGPUは必要ですか？",
            "a": "Sim自体には不要です。ドキュメントは評価用にCPU、RAM、ストレージの目安を示しています。ローカルモデルサーバーには別にハードウェアが必要です。"
          },
          {
            "q": "セルフホストには何が必要ですか？",
            "a": "1台のホストでDocker Compose、またはクラスターでKubernetesを使い、pgvector付きPostgreSQLとRedisが必要です。sim-setupにはNode.js 20以上とDockerが必要です。"
          },
          {
            "q": "セルフホストなしでも使えますか？",
            "a": "はい。Sim Cloudには無料プランと有料プランがあります。このレビューでは詳しく扱いません。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": [
          "Simは、承認とログを備えたエージェントのワークフローを自分のサーバーで動かしたく、ローカルモデルのために別のモデルサーバーを運用してもよい開発者に向いています。",
          "留意点：Chatと一部の機能はSim Cloudに依存し、エンタープライズ機能は別ライセンスが必要で、構成は複数のサービスからなります。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[GitHub](https://github.com/simstudioai/sim) — README、ライセンス、リリース。",
          "[セルフホストの概要](https://docs.sim.ai/platform/self-hosting) — サービスと要件。",
          "[モデル、Chat、ナレッジベース](https://docs.sim.ai/platform/self-hosting/chat) — ローカルモデルの変数とChat。",
          "[スケーリングのドキュメント](https://docs.sim.ai/platform/self-hosting/scaling) — テレメトリー設定。",
          "[Simの料金](https://www.sim.ai/pricing) — プラン。",
          "[プライバシーポリシー](https://www.sim.ai/privacy) — 会社名と所在地。",
          "[リリースv0.9.94](https://github.com/simstudioai/sim/releases/tag/v0.9.94) — バージョン。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[n8nレビュー](/ja/power-local-llm/n8n-review) — ローカルモデルの選択肢があるワークフロー自動化。",
          "[Difyレビュー](/ja/power-local-llm/dify-ai-workflow-builder-review) — ワークフローキャンバス付きのLLMアプリビルダー。",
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
    "heroImage": "/images/sim-review-hero-zh.webp",
    "title": "Sim 评测：可自托管的 AI 智能体构建器",
    "seoTitle": "Sim 评测：可自托管的 AI 智能体构建器",
    "intro": "Sim 是一个开源平台，可在可视化构建器或代码中搭建 AI 智能体工作流，提供 280 多种集成。你可以用 Docker 自托管，并让其 Agent 模块连接自己的 Ollama、vLLM、LM Studio 或 LiteLLM 服务器。本评测区分哪些部分运行在你自己的服务器上，哪些仍会调用云服务。",
    "metaDescription": "Sim 是可用 Docker 自托管的 Apache-2.0 AI 智能体工作流构建器。Agent 模块可使用 Ollama、vLLM、LM Studio 或 LiteLLM；Chat 需要 Sim Cloud。",
    "twitterDescription": "Sim 评测：可自托管的 AI 智能体工作流构建器，Agent 模块可使用本地 Ollama、vLLM、LM Studio 或 LiteLLM 服务器。",
    "audience": "想在自己的服务器上运行 AI 智能体工作流、并需要了解哪些部分可使用本地模型的开发者。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "sim review",
    "targetKeywords": [
      "sim 评测",
      "sim ai 自托管",
      "sim studio ollama",
      "sim 智能体工作流",
      "自托管 ai 智能体构建器"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Sim 是可用 Docker 自托管的开源 AI 智能体工作流构建器，其 Agent 模块可调用 Ollama、vLLM、LM Studio 和 LiteLLM 等本地模型服务器。** 内置的 Chat 助手是 Sim Cloud 上的独立服务。",
    "quickAnswerTop": {
      "zh": {
        "question": "Sim 能配合本地模型使用吗？",
        "answer": "根据自托管文档可以：设置 OLLAMA_URL、VLLM_BASE_URL（vLLM 或 LM Studio）或 LITELLM_BASE_URL 后，模型会出现在选择器中。",
        "bullets": [
          "自托管安装会运行应用、实时服务器、带 pgvector 的 PostgreSQL、Redis 和调度器。",
          "Chat 需要 Sim Cloud 的 API 密钥，因此不属于本地功能。",
          "文档给出的评估安装配置为 2 个 CPU 核心和 12 GiB 内存，不含任何本地模型。"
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
        "label": "获取 Sim",
        "anchor": "get-it"
      },
      {
        "label": "如何安装 Sim",
        "anchor": "setup"
      },
      {
        "label": "概览",
        "anchor": "at-a-glance"
      },
      {
        "label": "Sim 能做什么",
        "anchor": "what-is-sim"
      },
      {
        "label": "本地模型与云端部分",
        "anchor": "local-ai-tools"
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
            "text": "Sim 是一个平台，可在可视化编辑器或代码中把 AI 智能体搭建成工作流，并连接各类业务工具。"
          },
          {
            "type": "plain-terms",
            "text": "你可以使用 Sim Cloud，也可以用 Docker 或 Kubernetes 在自己的服务器上运行，并选择云端模型提供商或自己运行的模型服务器。"
          }
        ],
        "items": [
          "Sim 通过可视化构建器、CLI 和 MCP 端点构建智能体工作流；README 列出 280 多种集成。",
          "Agent 模块可使用提供商密钥或本地服务器：Ollama、vLLM、LM Studio 或 LiteLLM。",
          "许可证为 Apache-2.0，企业功能除外，企业功能另有许可证。",
          "自托管用 npx sim-setup 安装，需要 Node.js 20+ 和 Docker。",
          "内置助手 Chat 即使在自托管安装中，也通过 API 密钥连接 Sim Cloud。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum 没有上手实测过 Sim。本评测依据官网、文档和代码仓库。"
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取 Sim",
        "content": [
          "**用一条命令自托管 Sim：`npx sim-setup` 会写入 Compose 文件和生成的 .env 文件，然后在 3000 端口启动 Sim。** 需要 Node.js 20+ 和 Docker；Sim 另提供托管云、macOS 桌面应用和 CLI。"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "官网",
            "链接": "[sim.ai](https://www.sim.ai/)"
          },
          {
            "项目": "自托管指南",
            "链接": "[自托管文档](https://docs.sim.ai/platform/self-hosting)"
          },
          {
            "项目": "源代码",
            "链接": "[GitHub 上的 Sim](https://github.com/simstudioai/sim)"
          },
          {
            "项目": "本地模型文档",
            "链接": "[模型与 Chat 文档](https://docs.sim.ai/platform/self-hosting/chat)"
          },
          {
            "项目": "价格",
            "链接": "[Sim 价格](https://www.sim.ai/pricing)"
          },
          {
            "项目": "隐私政策",
            "链接": "[Sim 隐私政策](https://www.sim.ai/privacy)"
          },
          {
            "项目": "许可证",
            "链接": "[许可证全文](https://github.com/simstudioai/sim/blob/main/LICENSE)"
          }
        ],
        "note": "Sim Cloud 有免费方案，另有可用于 Sim Cloud 或自托管 Sim 的 macOS 桌面应用；本评测重点关注自托管。"
      },
      "setup": {
        "id": "setup",
        "title": "如何安装 Sim",
        "content": [
          "**步骤顺序依据 README。**"
        ],
        "numberedItems": [
          "安装 Node.js 20+ 和 Docker。",
          "运行 `npx sim-setup`，它会生成包含 Compose 文件和 `.env` 的 `sim/` 目录。",
          "安装时可选择接入 Sim Cloud 的 Chat API 密钥。",
          "打开 `http://localhost:3000` 创建第一个智能体。",
          "使用本地模型时，按自托管文档设置 `OLLAMA_URL`、`VLLM_BASE_URL` 或 `LITELLM_BASE_URL`。"
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概览",
        "columns": [
          "项目",
          "Sim"
        ],
        "rows": [
          {
            "项目": "版本",
            "Sim": "0.9.94"
          },
          {
            "项目": "最后更新",
            "Sim": "2027 年 1 月 1 日"
          },
          {
            "项目": "许可证",
            "Sim": "Apache-2.0；企业功能另行授权"
          },
          {
            "项目": "平台",
            "Sim": "Docker 或 Kubernetes；网页编辑器；macOS 应用"
          },
          {
            "项目": "硬件",
            "Sim": "文档：评估需 2 个 CPU 核心、12 GiB 内存"
          },
          {
            "项目": "GPU",
            "Sim": "Sim 本身不需要；本地模型需自备"
          },
          {
            "项目": "价格",
            "Sim": "自托管免费；云端为付费方案"
          },
          {
            "项目": "公司",
            "Sim": "Sim Studio, Inc."
          }
        ]
      },
      "whatIs": {
        "id": "what-is-sim",
        "title": "Sim 能做什么",
        "content": [
          "**Sim 把智能体工作流变成由触发器、模型、工具和审批组成的可视化模块画布。** 据其 README，Sim 提供 280 多种集成，其余可用 MCP 和 HTTP，并有一个 Human 模块，可暂停运行直到有人批准。",
          "同样的工作流可以用代码修改、通过 Sim CLI 运行，也可以让 Claude Code、Codex 等工具通过 Sim 的 MCP 端点访问。",
          "README 称 Sim Desktop 可为没有 API 的系统给智能体提供浏览器、终端和你批准的文件夹；本评测未深入查看。"
        ]
      },
      "details": {
        "id": "local-ai-tools",
        "title": "本地模型与云端部分",
        "content": [
          "**自托管的 Sim 可以把 Agent 模块的请求发送到你自己网络中的模型服务器。** 文档说明：Ollama 用 OLLAMA_URL，vLLM 或 LM Studio 用 VLLM_BASE_URL，LiteLLM 代理用 LITELLM_BASE_URL；模型随后在选择器中以 ollama/、vllm/ 或 litellm/ 条目出现。",
          "文档还介绍了可选的 Compose 内 Ollama 容器，并提醒容器内的 localhost 指容器自身，因此 Docker 主机上的服务器需要使用 host.docker.internal。",
          "Chat、Inbox 和 Sim Search 中的 Assistant 运行在独立服务上。自托管的 Sim 通过 API 密钥连接 Sim Cloud 上的服务，文档称聊天内容会发送给 Sim 的模型提供商。"
        ],
        "columns": [
          "部分",
          "运行位置"
        ],
        "rows": [
          {
            "部分": "编辑器和工作流",
            "运行位置": "你的服务器（Compose 或 Kubernetes）"
          },
          {
            "部分": "Agent 模块",
            "运行位置": "提供商密钥，或 Ollama、vLLM 等"
          },
          {
            "部分": "知识库嵌入",
            "运行位置": "列出的提供商，或你自己的 Ollama"
          },
          {
            "部分": "Chat 和 Assistant",
            "运行位置": "Sim Cloud 服务（通过 API 密钥）"
          },
          {
            "部分": "Python 和 Shell 代码",
            "运行位置": "远程沙箱：E2B、Daytona 或 Kubernetes"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用示例",
        "items": [
          "**带审批的流程。** 在画布上搭建智能体，加入 Human 模块，在继续运行前由人审批。",
          "**从编程工具调用。** 通过 Sim 的 MCP 端点在 Claude Code 或 Codex 中使用工作流。",
          "**代码或命令行。** 用代码修改同一套工作流，或通过 Sim CLI 运行。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "items": [
          "**在容器内用 localhost。** 文档指出容器内的 localhost 就是容器自己。",
          "**以为 Chat 在本地运行。** 它是独立服务，需要 Sim Cloud 密钥。",
          "**以为 docker run 下遥测是关的。** 据文档，只有 sim-setup 安装默认关闭。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私与限制",
        "content": [
          "**据自托管文档，编辑器和执行引擎运行在你的部署内部；哪些数据会离开，取决于模型提供商、集成以及你启用的 Chat 服务。**"
        ],
        "items": [
          "自托管文档称，用 sim-setup 创建的安装默认关闭遥测（NEXT_TELEMETRY_DISABLED=1），而简单的 docker run 若不设置，会向 Sim 的端点发送匿名遥测。",
          "隐私政策写明 Sim Studio, Inc. 是特拉华州公司，主要营业地点在旧金山，并称可能收集服务访问方式的使用数据。",
          "文档称 Chat 内容会发送给 Sim 的模型提供商；Agent 模块的请求则发送给你配置的提供商或本地服务器。",
          "你接入的每个模型提供商或集成都有各自的条款。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Sim 与同类工具",
        "content": [
          "这些工具都在画布上构建 AI 工作流，但侧重点不同。"
        ],
        "columns": [
          "工具",
          "适合场景",
          "价格"
        ],
        "rows": [
          {
            "工具": "Sim",
            "适合场景": "想要带审批、数据表和日志的智能体工作流",
            "价格": "自托管免费；云端付费"
          },
          {
            "工具": "[n8n](/zh/power-local-llm/n8n-review)",
            "适合场景": "想要连接 Ollama 的工作流自动化",
            "价格": "自托管免费；有付费方案"
          },
          {
            "工具": "[Flowise](/zh/power-local-llm/flowise-ai-visual-workflow-builder-review)",
            "适合场景": "想要用于 LLM 流程和智能体的可视化构建器",
            "价格": "免费；有付费方案"
          },
          {
            "工具": "[Dify](/zh/power-local-llm/dify-ai-workflow-builder-review)",
            "适合场景": "想要带工作流画布的 LLM 应用构建器",
            "价格": "免费；有付费方案"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Sim 是开源的吗？",
            "a": "Sim 采用 Apache-2.0 许可证，但 ee 文件夹中的企业功能适用单独的 Sim Enterprise License：开发和测试免费，据 README，生产使用需要企业许可证。"
          },
          {
            "q": "Sim 需要 GPU 吗？",
            "a": "Sim 本身不需要；文档给出了评估安装所需的 CPU、内存和存储。本地模型服务器需要自己的硬件。"
          },
          {
            "q": "自托管需要什么？",
            "a": "单台主机上的 Docker Compose 或集群中的 Kubernetes，另需带 pgvector 的 PostgreSQL 和 Redis；sim-setup 需要 Node.js 20+ 和 Docker。"
          },
          {
            "q": "不自托管也能用吗？",
            "a": "可以。Sim Cloud 有免费方案和付费方案，本评测未详细介绍。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "Sim 适合希望在自己的服务器上运行带审批和日志的智能体工作流、并愿意为本地模型另行运行模型服务器的开发者。",
          "需要注意：Chat 和部分功能依赖 Sim Cloud，企业功能需要单独许可证，整套系统由多个服务组成。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[GitHub](https://github.com/simstudioai/sim) — README、许可证和版本发布。",
          "[自托管概览](https://docs.sim.ai/platform/self-hosting) — 服务和要求。",
          "[模型、Chat 和知识库](https://docs.sim.ai/platform/self-hosting/chat) — 本地模型变量和 Chat。",
          "[扩展文档](https://docs.sim.ai/platform/self-hosting/scaling) — 遥测设置。",
          "[Sim 价格](https://www.sim.ai/pricing) — 方案。",
          "[隐私政策](https://www.sim.ai/privacy) — 公司名称和地址。",
          "[版本 v0.9.94](https://github.com/simstudioai/sim/releases/tag/v0.9.94) — 版本。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[n8n 评测](/zh/power-local-llm/n8n-review) — 带本地模型选项的工作流自动化。",
          "[Dify 评测](/zh/power-local-llm/dify-ai-workflow-builder-review) — 带工作流画布的 LLM 应用构建器。",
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
    "heroImage": "/images/sim-review-hero-pt.webp",
    "title": "Sim Análise: agentes de IA auto-hospedados",
    "seoTitle": "Sim Análise: agentes de IA auto-hospedados",
    "intro": "O Sim é uma plataforma de código aberto para criar fluxos de trabalho de agentes de IA em um editor visual ou em código, com mais de 280 integrações. Você pode auto-hospedá-lo com Docker e apontar os blocos Agent para o seu próprio servidor Ollama, vLLM, LM Studio ou LiteLLM. Esta análise separa o que roda no seu servidor do que ainda chama um serviço na nuvem.",
    "metaDescription": "O Sim é um construtor de agentes de IA Apache-2.0, auto-hospedável com Docker. Os blocos Agent podem usar Ollama, vLLM, LM Studio ou LiteLLM local.",
    "twitterDescription": "Análise do Sim: construtor de fluxos de agentes de IA auto-hospedável cujos blocos Agent podem usar um servidor local Ollama, vLLM, LM Studio ou LiteLLM.",
    "audience": "Desenvolvedores que querem rodar fluxos de agentes de IA no próprio servidor e precisam saber quais partes podem usar modelos locais.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "sim review",
    "targetKeywords": [
      "análise do sim",
      "sim ia auto-hospedado",
      "sim studio ollama",
      "sim construtor de fluxos de agentes",
      "construtor de agentes de ia auto-hospedado"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O Sim é um construtor de fluxos de agentes de IA de código aberto que você pode auto-hospedar com Docker, e seus blocos Agent podem chamar servidores de modelos locais como Ollama, vLLM, LM Studio e LiteLLM.** O assistente de chat integrado é um serviço separado no Sim Cloud.",
    "quickAnswerTop": {
      "pt": {
        "question": "O Sim pode rodar com um modelo local?",
        "answer": "Segundo a documentação de auto-hospedagem, sim: você define OLLAMA_URL, VLLM_BASE_URL (vLLM ou LM Studio) ou LITELLM_BASE_URL, e os modelos aparecem no seletor.",
        "bullets": [
          "Uma instalação auto-hospedada executa o aplicativo, um servidor em tempo real, PostgreSQL com pgvector, Redis e um agendador.",
          "O chat precisa de uma chave de API do Sim Cloud, então não é um recurso local.",
          "A documentação indica 2 núcleos de CPU e 12 GiB de RAM para uma instalação de avaliação, sem contar nenhum modelo local."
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
        "label": "Obter o Sim",
        "anchor": "get-it"
      },
      {
        "label": "Como instalar o Sim",
        "anchor": "setup"
      },
      {
        "label": "Visão geral",
        "anchor": "at-a-glance"
      },
      {
        "label": "O que o Sim faz",
        "anchor": "what-is-sim"
      },
      {
        "label": "Modelos locais e partes na nuvem",
        "anchor": "local-ai-tools"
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
            "text": "O Sim é uma plataforma em que você cria agentes de IA como fluxos de trabalho em um editor visual ou em código e os conecta a ferramentas de negócio."
          },
          {
            "type": "plain-terms",
            "text": "Você pode usar o Sim Cloud ou rodar a plataforma no seu próprio servidor com Docker ou Kubernetes, e escolher provedores de modelos na nuvem ou um servidor de modelos seu."
          }
        ],
        "items": [
          "O Sim cria fluxos de agentes com um editor visual, uma CLI e um endpoint MCP; o README cita mais de 280 integrações.",
          "Os blocos Agent podem usar chaves de provedor ou um servidor local: Ollama, vLLM, LM Studio ou LiteLLM.",
          "A licença é Apache-2.0, exceto os recursos empresariais, que têm uma licença separada.",
          "A auto-hospedagem é instalada com npx sim-setup e exige Node.js 20+ e Docker.",
          "O chat, o assistente integrado, conecta-se ao Sim Cloud com uma chave de API mesmo numa instalação auto-hospedada."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "O PromptQuorum não testou o Sim na prática. Esta análise baseia-se no site, na documentação e no repositório."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obter o Sim",
        "content": [
          "**Auto-hospede o Sim com um comando: `npx sim-setup` grava um arquivo Compose e um arquivo .env gerado, e depois inicia o Sim na porta 3000.** Node.js 20+ e Docker são necessários; o Sim também oferece uma nuvem hospedada, um app de desktop para macOS e uma CLI."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Site",
            "Link": "[sim.ai](https://www.sim.ai/)"
          },
          {
            "Item": "Guia de auto-hospedagem",
            "Link": "[Documentação de auto-hospedagem](https://docs.sim.ai/platform/self-hosting)"
          },
          {
            "Item": "Código-fonte",
            "Link": "[Sim no GitHub](https://github.com/simstudioai/sim)"
          },
          {
            "Item": "Documentação de modelos locais",
            "Link": "[Documentação de modelos e chat](https://docs.sim.ai/platform/self-hosting/chat)"
          },
          {
            "Item": "Preços",
            "Link": "[Preços do Sim](https://www.sim.ai/pricing)"
          },
          {
            "Item": "Política de privacidade",
            "Link": "[Política de privacidade do Sim](https://www.sim.ai/privacy)"
          },
          {
            "Item": "Licença",
            "Link": "[Texto da licença](https://github.com/simstudioai/sim/blob/main/LICENSE)"
          }
        ],
        "note": "O Sim Cloud tem um plano gratuito, e existe um app de desktop para macOS para o Sim Cloud ou para um Sim auto-hospedado; esta análise se concentra na auto-hospedagem."
      },
      "setup": {
        "id": "setup",
        "title": "Como instalar o Sim",
        "content": [
          "**A ordem segue o README.**"
        ],
        "numberedItems": [
          "Instale o Node.js 20+ e o Docker.",
          "Execute `npx sim-setup`; cria um diretório `sim/` com o ficheiro Compose e um `.env` gerado.",
          "Opcionalmente, ligue durante a instalação uma chave de API de Chat do Sim Cloud.",
          "Abra `http://localhost:3000` e crie o primeiro agente.",
          "Para um modelo local, defina `OLLAMA_URL`, `VLLM_BASE_URL` ou `LITELLM_BASE_URL` como indica a documentação."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Visão geral",
        "columns": [
          "Atributo",
          "Sim"
        ],
        "rows": [
          {
            "Atributo": "Versão",
            "Sim": "0.9.94"
          },
          {
            "Atributo": "Última atualização",
            "Sim": "1 de janeiro de 2027"
          },
          {
            "Atributo": "Licença",
            "Sim": "Apache-2.0; recursos empresariais à parte"
          },
          {
            "Atributo": "Plataforma",
            "Sim": "Docker ou Kubernetes; editor web; app macOS"
          },
          {
            "Atributo": "Hardware",
            "Sim": "Documentação: 2 núcleos de CPU, 12 GiB de RAM"
          },
          {
            "Atributo": "GPU",
            "Sim": "O Sim não usa; um modelo local precisa da sua"
          },
          {
            "Atributo": "Preço",
            "Sim": "Grátis auto-hospedado; planos pagos na nuvem"
          },
          {
            "Atributo": "Empresa",
            "Sim": "Sim Studio, Inc."
          }
        ]
      },
      "whatIs": {
        "id": "what-is-sim",
        "title": "O que o Sim faz",
        "content": [
          "**O Sim transforma fluxos de agentes em uma tela visual de blocos com gatilhos, modelos, ferramentas e aprovações.** Segundo o README, ele oferece mais de 280 integrações, além de MCP e HTTP para todo o resto, e um bloco Human que pausa uma execução até uma pessoa aprová-la.",
          "Os mesmos fluxos podem ser alterados em código, executados pela CLI do Sim ou acessados pelo endpoint MCP do Sim a partir de ferramentas como Claude Code e Codex.",
          "O README diz que o Sim Desktop dá aos agentes um navegador, um terminal e as pastas que você aprovar, para sistemas sem API; esta análise não aprofundou isso."
        ]
      },
      "details": {
        "id": "local-ai-tools",
        "title": "Modelos locais e partes na nuvem",
        "content": [
          "**Um Sim auto-hospedado pode enviar as solicitações dos blocos Agent a um servidor de modelos da sua própria rede.** A documentação descreve OLLAMA_URL para o Ollama, VLLM_BASE_URL para vLLM ou LM Studio e LITELLM_BASE_URL para um proxy LiteLLM; os modelos aparecem então no seletor como entradas ollama/, vllm/ ou litellm/.",
          "A documentação também descreve um contêiner Ollama opcional para a pilha Compose e avisa que, dentro de um contêiner, localhost é o próprio contêiner, então um servidor no host do Docker precisa de host.docker.internal.",
          "O chat, o Inbox e o Assistant do Sim Search rodam em um serviço separado. Um Sim auto-hospedado alcança o do Sim Cloud com uma chave de API, e a documentação diz que o conteúdo do chat vai para os provedores de modelos do Sim."
        ],
        "columns": [
          "Parte",
          "Onde roda"
        ],
        "rows": [
          {
            "Parte": "Editor e fluxos",
            "Onde roda": "Seu servidor, com Compose ou Kubernetes"
          },
          {
            "Parte": "Blocos Agent",
            "Onde roda": "Chave de provedor, ou Ollama, vLLM, LM Studio, LiteLLM"
          },
          {
            "Parte": "Embeddings da base de conhecimento",
            "Onde roda": "Um provedor listado, ou seu Ollama"
          },
          {
            "Parte": "Chat e assistente",
            "Onde roda": "Serviço do Sim Cloud, via chave de API"
          },
          {
            "Parte": "Código Python e Shell",
            "Onde roda": "Sandbox remoto: E2B, Daytona ou Kubernetes"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemplos de uso",
        "items": [
          "**Fluxo com aprovação.** Construa um agente na tela e acrescente um bloco Human para aprovar antes de continuar.",
          "**A partir da sua ferramenta de código.** Aceda aos fluxos pelo endpoint MCP do Sim no Claude Code ou Codex.",
          "**Código ou CLI.** Altere os mesmos fluxos em código ou execute-os com o CLI do Sim."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "items": [
          "**Usar localhost dentro de um contentor.** A documentação lembra que aí localhost é o próprio contentor.",
          "**Esperar um Chat local.** Corre num serviço separado e precisa de uma chave do Sim Cloud.",
          "**Assumir que a telemetria está desligada com docker run.** Segundo a documentação, só as instalações com sim-setup a desligam por omissão."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e limites",
        "content": [
          "**Segundo a documentação de auto-hospedagem, o editor e o mecanismo de execução rodam dentro da sua implantação; o que sai dela depende do provedor de modelos, das integrações e do serviço de chat que você ativar.**"
        ],
        "items": [
          "A documentação de auto-hospedagem diz que instalações criadas com sim-setup têm a telemetria desativada por padrão (NEXT_TELEMETRY_DISABLED=1), enquanto um docker run simples envia telemetria anônima a um endpoint do Sim, a menos que você configure o contrário.",
          "A política de privacidade cita a Sim Studio, Inc., uma empresa de Delaware com sede principal em San Francisco, e diz que ela pode coletar dados de uso sobre como o serviço é acessado.",
          "Segundo a documentação, o conteúdo do chat vai para os provedores de modelos do Sim; as solicitações dos blocos Agent vão para o provedor ou servidor local que você configurar.",
          "Cada fornecedor de modelos ou integração que ligar tem os seus próprios termos."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Sim frente às alternativas",
        "content": [
          "Estas ferramentas criam fluxos de IA em uma tela, mas têm focos diferentes."
        ],
        "columns": [
          "Ferramenta",
          "Escolha se",
          "Preço"
        ],
        "rows": [
          {
            "Ferramenta": "Sim",
            "Escolha se": "Você quer fluxos de agentes com aprovações, tabelas e logs",
            "Preço": "Grátis auto-hospedado; planos na nuvem"
          },
          {
            "Ferramenta": "[n8n](/pt/power-local-llm/n8n-review)",
            "Escolha se": "Você quer automação de fluxos com conexão ao Ollama",
            "Preço": "Grátis auto-hospedado; planos pagos"
          },
          {
            "Ferramenta": "[Flowise](/pt/power-local-llm/flowise-ai-visual-workflow-builder-review)",
            "Escolha se": "Você quer um criador visual de fluxos LLM e agentes",
            "Preço": "Grátis; planos pagos"
          },
          {
            "Ferramenta": "[Dify](/pt/power-local-llm/dify-ai-workflow-builder-review)",
            "Escolha se": "Você quer um criador de apps LLM com tela de fluxos",
            "Preço": "Grátis; planos pagos"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Sim é de código aberto?",
            "a": "O Sim usa a licença Apache-2.0, exceto os recursos empresariais da pasta ee, que têm uma Sim Enterprise License separada: gratuitos para desenvolver e testar, enquanto o uso em produção exige uma licença Enterprise, segundo o README."
          },
          {
            "q": "O Sim precisa de GPU?",
            "a": "O Sim em si não; a documentação indica CPU, RAM e armazenamento para uma instalação de avaliação. Um servidor de modelos local precisa do seu próprio hardware."
          },
          {
            "q": "O que a auto-hospedagem exige?",
            "a": "Docker Compose em um host ou Kubernetes em um cluster, com PostgreSQL com pgvector e Redis; o sim-setup exige Node.js 20+ e Docker."
          },
          {
            "q": "Posso usar sem auto-hospedar?",
            "a": "Sim. O Sim Cloud tem um plano gratuito e planos pagos, que esta análise não detalha."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O Sim combina com desenvolvedores que querem fluxos de agentes com aprovações e logs no próprio servidor e não se importam em rodar servidores de modelos à parte para usar modelos locais.",
          "As ressalvas: o chat e alguns recursos dependem do Sim Cloud, os recursos empresariais exigem uma licença separada e a pilha tem vários serviços."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[GitHub](https://github.com/simstudioai/sim) — README, licença e versões.",
          "[Visão geral da auto-hospedagem](https://docs.sim.ai/platform/self-hosting) — serviços e requisitos.",
          "[Modelos, chat e bases de conhecimento](https://docs.sim.ai/platform/self-hosting/chat) — variáveis de modelos locais e chat.",
          "[Documentação de escalabilidade](https://docs.sim.ai/platform/self-hosting/scaling) — configurações de telemetria.",
          "[Preços do Sim](https://www.sim.ai/pricing) — planos.",
          "[Política de privacidade](https://www.sim.ai/privacy) — nome da empresa e endereço.",
          "[Versão v0.9.94](https://github.com/simstudioai/sim/releases/tag/v0.9.94) — versão."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Análise do n8n](/pt/power-local-llm/n8n-review) — automação de fluxos com opção de modelo local.",
          "[Análise do Dify](/pt/power-local-llm/dify-ai-workflow-builder-review) — um criador de apps LLM com tela de fluxos.",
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
    "heroImage": "/images/sim-review-hero-ar.webp",
    "title": "مراجعة Sim: وكلاء ذكاء اصطناعي على خادمك",
    "seoTitle": "مراجعة Sim: وكلاء ذكاء اصطناعي على خادمك",
    "intro": "Sim منصة مفتوحة المصدر لبناء مسارات عمل وكلاء الذكاء الاصطناعي في منشئ مرئي أو بالشيفرة، مع أكثر من 280 تكاملًا. يمكنك استضافته ذاتيًا بواسطة Docker وتوجيه كتل Agent إلى خادم Ollama أو vLLM أو LM Studio أو LiteLLM الخاص بك. تفصل هذه المراجعة بين ما يعمل على خادمك وما لا يزال يستدعي خدمة سحابية.",
    "metaDescription": "Sim منشئ وكلاء ذكاء اصطناعي برخصة Apache-2.0 يُستضاف ذاتيًا بـ Docker، ويمكن لكتل Agent استخدام نماذج Ollama وvLLM وLM Studio وLiteLLM المحلية.",
    "twitterDescription": "مراجعة Sim: منشئ مسارات عمل لوكلاء الذكاء الاصطناعي قابل للاستضافة الذاتية، وتستطيع كتل Agent فيه استخدام خادم Ollama أو vLLM أو LM Studio أو LiteLLM محلي.",
    "audience": "المطورون الذين يريدون تشغيل مسارات عمل وكلاء الذكاء الاصطناعي على خادمهم ويحتاجون إلى معرفة الأجزاء التي تستطيع استخدام نماذج محلية.",
    "readTime": "قراءة 5 دقائق",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "sim review",
    "targetKeywords": [
      "مراجعة sim",
      "sim استضافة ذاتية",
      "sim studio ollama",
      "sim منشئ مسارات عمل الوكلاء",
      "منشئ وكلاء ذكاء اصطناعي مستضاف ذاتيًا"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Sim منشئ مفتوح المصدر لمسارات عمل وكلاء الذكاء الاصطناعي يمكنك استضافته ذاتيًا بواسطة Docker، وتستطيع كتل Agent فيه استدعاء خوادم نماذج محلية مثل Ollama وvLLM وLM Studio وLiteLLM.** أما مساعد الدردشة المدمج فهو خدمة منفصلة على Sim Cloud.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يعمل Sim مع نموذج محلي؟",
        "answer": "وفق توثيق الاستضافة الذاتية، نعم: تضبط OLLAMA_URL أو VLLM_BASE_URL (لـ vLLM أو LM Studio) أو LITELLM_BASE_URL، فتظهر النماذج في قائمة الاختيار.",
        "bullets": [
          "يشغّل التثبيت المستضاف ذاتيًا التطبيق وخادم الوقت الفعلي وPostgreSQL مع pgvector وRedis ومجدولًا.",
          "تحتاج الدردشة إلى مفتاح API من Sim Cloud، فهي ليست ميزة محلية.",
          "يذكر التوثيق نواتي CPU و12 GiB من الذاكرة لتثبيت التقييم، دون أي نموذج محلي."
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
        "label": "الحصول على Sim",
        "anchor": "get-it"
      },
      {
        "label": "كيفية إعداد Sim",
        "anchor": "setup"
      },
      {
        "label": "نظرة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "ماذا يفعل Sim",
        "anchor": "what-is-sim"
      },
      {
        "label": "النماذج المحلية والأجزاء السحابية",
        "anchor": "local-ai-tools"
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
            "text": "Sim منصة تبني فيها وكلاء الذكاء الاصطناعي كمسارات عمل في محرر مرئي أو بالشيفرة وتربطهم بأدوات العمل."
          },
          {
            "type": "plain-terms",
            "text": "يمكنك استخدام Sim Cloud أو تشغيل المنصة على خادمك بواسطة Docker أو Kubernetes، واختيار مزوّدي نماذج سحابيين أو خادم نماذج تديره بنفسك."
          }
        ],
        "items": [
          "يبني Sim مسارات عمل الوكلاء بمنشئ مرئي وواجهة سطر أوامر ونقطة MCP؛ ويذكر README أكثر من 280 تكاملًا.",
          "تستطيع كتل Agent استخدام مفاتيح المزوّدين أو خادم محلي: Ollama أو vLLM أو LM Studio أو LiteLLM.",
          "الرخصة Apache-2.0، باستثناء ميزات المؤسسات التي لها رخصة منفصلة.",
          "تُثبَّت الاستضافة الذاتية بالأمر npx sim-setup وتتطلب Node.js 20+ وDocker.",
          "الدردشة، وهي المساعد المدمج، تتصل بـ Sim Cloud بمفتاح API حتى في التثبيت المستضاف ذاتيًا."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "لم يختبر PromptQuorum برنامج Sim عملياً. تعتمد هذه المراجعة على الموقع والتوثيق والمستودع."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على Sim",
        "content": [
          "**استضف Sim ذاتيًا بأمر واحد: يكتب `npx sim-setup` ملف Compose وملف .env مولَّدًا ثم يشغّل Sim على المنفذ 3000.** يلزم Node.js 20+ وDocker؛ ويقدّم Sim أيضًا سحابة مستضافة وتطبيق سطح مكتب لنظام macOS وواجهة سطر أوامر."
        ],
        "columns": [
          "البند",
          "الرابط"
        ],
        "rows": [
          {
            "البند": "الموقع",
            "الرابط": "[sim.ai](https://www.sim.ai/)"
          },
          {
            "البند": "دليل الاستضافة الذاتية",
            "الرابط": "[توثيق الاستضافة الذاتية](https://docs.sim.ai/platform/self-hosting)"
          },
          {
            "البند": "الشيفرة المصدرية",
            "الرابط": "[Sim على GitHub](https://github.com/simstudioai/sim)"
          },
          {
            "البند": "توثيق النماذج المحلية",
            "الرابط": "[توثيق النماذج والدردشة](https://docs.sim.ai/platform/self-hosting/chat)"
          },
          {
            "البند": "الأسعار",
            "الرابط": "[أسعار Sim](https://www.sim.ai/pricing)"
          },
          {
            "البند": "سياسة الخصوصية",
            "الرابط": "[سياسة خصوصية Sim](https://www.sim.ai/privacy)"
          },
          {
            "البند": "الترخيص",
            "الرابط": "[نص الرخصة](https://github.com/simstudioai/sim/blob/main/LICENSE)"
          }
        ],
        "note": "لدى Sim Cloud خطة مجانية، ويوجد تطبيق سطح مكتب لنظام macOS يعمل مع Sim Cloud أو مع Sim مستضاف ذاتيًا؛ وتركز هذه المراجعة على الاستضافة الذاتية."
      },
      "setup": {
        "id": "setup",
        "title": "كيفية إعداد Sim",
        "content": [
          "**الترتيب يتبع ملف README.**"
        ],
        "numberedItems": [
          "ثبّت Node.js 20+ وDocker.",
          "شغّل `npx sim-setup` فينشئ مجلد `sim/` فيه ملف Compose وملف `.env` مولّد.",
          "يمكنك أثناء الإعداد ربط مفتاح Chat API من Sim Cloud.",
          "افتح `http://localhost:3000` وأنشئ أول وكيل.",
          "للنموذج المحلي اضبط `OLLAMA_URL` أو `VLLM_BASE_URL` أو `LITELLM_BASE_URL` وفق التوثيق."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "نظرة سريعة",
        "columns": [
          "البند",
          "Sim"
        ],
        "rows": [
          {
            "البند": "الإصدار",
            "Sim": "0.9.94"
          },
          {
            "البند": "آخر تحديث",
            "Sim": "1 يناير 2027"
          },
          {
            "البند": "الرخصة",
            "Sim": "Apache-2.0؛ ميزات المؤسسات منفصلة"
          },
          {
            "البند": "المنصة",
            "Sim": "Docker أو Kubernetes؛ محرر ويب؛ تطبيق macOS"
          },
          {
            "البند": "العتاد",
            "Sim": "التوثيق: نواتا CPU و12 GiB ذاكرة للتقييم"
          },
          {
            "البند": "GPU",
            "Sim": "لا يحتاجها Sim؛ النموذج المحلي يحتاج إلى معالجه"
          },
          {
            "البند": "السعر",
            "Sim": "مجاني عند الاستضافة الذاتية؛ خطط سحابية مدفوعة"
          },
          {
            "البند": "الشركة",
            "Sim": "Sim Studio, Inc."
          }
        ]
      },
      "whatIs": {
        "id": "what-is-sim",
        "title": "ماذا يفعل Sim",
        "content": [
          "**يحوّل Sim مسارات عمل الوكلاء إلى لوحة مرئية من الكتل تضم المشغّلات والنماذج والأدوات وخطوات الموافقة.** وفق README، يقدّم أكثر من 280 تكاملًا، إضافة إلى MCP وHTTP لكل ما عداها، وكتلة Human توقف التشغيل حتى يوافق شخص.",
          "يمكن تعديل المسارات نفسها بالشيفرة، أو تشغيلها من واجهة سطر أوامر Sim، أو الوصول إليها عبر نقطة MCP الخاصة بـ Sim من أدوات مثل Claude Code وCodex.",
          "يقول README إن Sim Desktop يمنح الوكلاء متصفحًا ومحطة طرفية والمجلدات التي توافق عليها، للأنظمة التي لا تملك API؛ ولم تتعمق هذه المراجعة في ذلك."
        ]
      },
      "details": {
        "id": "local-ai-tools",
        "title": "النماذج المحلية والأجزاء السحابية",
        "content": [
          "**يستطيع Sim المستضاف ذاتيًا إرسال طلبات كتل Agent إلى خادم نماذج في شبكتك.** يصف التوثيق OLLAMA_URL لـ Ollama وVLLM_BASE_URL لـ vLLM أو LM Studio وLITELLM_BASE_URL لوكيل LiteLLM؛ وتظهر النماذج بعدها في قائمة الاختيار بصيغة ollama/ أو vllm/ أو litellm/.",
          "ويصف التوثيق أيضًا حاوية Ollama اختيارية لحزمة Compose، وينبّه إلى أن localhost داخل الحاوية يعني الحاوية نفسها، فيحتاج الخادم الموجود على مضيف Docker إلى host.docker.internal.",
          "تعمل الدردشة وInbox والمساعد في Sim Search على خدمة منفصلة. ويصل Sim المستضاف ذاتيًا إلى الخدمة الموجودة في Sim Cloud بمفتاح API، ويقول التوثيق إن محتوى الدردشة يذهب إلى مزوّدي النماذج لدى Sim."
        ],
        "columns": [
          "الجزء",
          "مكان التشغيل"
        ],
        "rows": [
          {
            "الجزء": "المحرر ومسارات العمل",
            "مكان التشغيل": "خادمك، بواسطة Compose أو Kubernetes"
          },
          {
            "الجزء": "كتل Agent",
            "مكان التشغيل": "مفتاح مزوّد، أو Ollama وvLLM وغيرهما"
          },
          {
            "الجزء": "تضمينات قاعدة المعرفة",
            "مكان التشغيل": "مزوّد مدرج، أو Ollama الخاص بك"
          },
          {
            "الجزء": "الدردشة والمساعد",
            "مكان التشغيل": "خدمة Sim Cloud عبر مفتاح API"
          },
          {
            "الجزء": "شيفرة Python وShell",
            "مكان التشغيل": "صندوق رمل بعيد: E2B أو Daytona أو Kubernetes"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "أمثلة على الاستخدام",
        "items": [
          "**مسار بموافقة.** ابنِ وكيلاً على اللوحة وأضف كتلة Human ليوافق شخص قبل المتابعة.",
          "**من أداة البرمجة.** استخدم المسارات عبر نقطة MCP في Sim من Claude Code أو Codex.",
          "**شيفرة أو CLI.** عدّل المسارات نفسها بالشيفرة أو شغّلها بأداة Sim CLI."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "items": [
          "**استخدام localhost داخل حاوية.** يوضح التوثيق أنه يشير هناك إلى الحاوية نفسها.",
          "**توقع دردشة محلية.** تعمل خدمة منفصلة وتحتاج إلى مفتاح Sim Cloud.",
          "**افتراض أن القياس عن بعد متوقف مع docker run.** وفق التوثيق لا تعطّله افتراضياً إلا تثبيتات sim-setup."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية والقيود",
        "content": [
          "**وفق توثيق الاستضافة الذاتية، يعمل المحرر ومحرك التنفيذ داخل نشرك؛ وما يغادره يعتمد على مزوّد النماذج والتكاملات وخدمة الدردشة التي تفعّلها.**"
        ],
        "items": [
          "يقول توثيق الاستضافة الذاتية إن التثبيتات التي أنشأها sim-setup تكون القياسات عن بُعد فيها معطّلة افتراضيًا (NEXT_TELEMETRY_DISABLED=1)، بينما يرسل docker run البسيط قياسات مجهولة إلى نقطة تابعة لـ Sim ما لم تضبطه.",
          "تذكر سياسة الخصوصية شركة Sim Studio, Inc. وهي شركة مسجلة في ديلاوير ومقرها الرئيسي في سان فرانسيسكو، وتقول إنها قد تجمع بيانات استخدام عن كيفية الوصول إلى الخدمة.",
          "يقول التوثيق إن محتوى الدردشة يذهب إلى مزوّدي النماذج لدى Sim؛ أما طلبات كتل Agent فتذهب إلى المزوّد أو الخادم المحلي الذي تضبطه.",
          "لكل مزوّد نماذج أو تكامل تربطه شروطه الخاصة."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Sim مقابل البدائل",
        "content": [
          "تبني هذه الأدوات مسارات عمل للذكاء الاصطناعي على لوحة، لكن تركيزها يختلف."
        ],
        "columns": [
          "الأداة",
          "اخترها إذا",
          "السعر"
        ],
        "rows": [
          {
            "الأداة": "Sim",
            "اخترها إذا": "تريد مسارات وكلاء مع موافقات وجداول وسجلات",
            "السعر": "مجاني ذاتيًا؛ خطط سحابية"
          },
          {
            "الأداة": "[n8n](/ar/power-local-llm/n8n-review)",
            "اخترها إذا": "تريد أتمتة مسارات عمل مع اتصال بـ Ollama",
            "السعر": "مجاني ذاتيًا؛ خطط مدفوعة"
          },
          {
            "الأداة": "[Flowise](/ar/power-local-llm/flowise-ai-visual-workflow-builder-review)",
            "اخترها إذا": "تريد منشئًا مرئيًا لمسارات LLM والوكلاء",
            "السعر": "مجاني؛ خطط مدفوعة"
          },
          {
            "الأداة": "[Dify](/ar/power-local-llm/dify-ai-workflow-builder-review)",
            "اخترها إذا": "تريد منشئ تطبيقات LLM بلوحة مسارات",
            "السعر": "مجاني؛ خطط مدفوعة"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل Sim مفتوح المصدر؟",
            "a": "يعمل Sim برخصة Apache-2.0، باستثناء ميزات المؤسسات في المجلد ee، التي تخضع لرخصة Sim Enterprise License منفصلة: التطوير والاختبار مجانيان، بينما يتطلب الاستخدام في الإنتاج رخصة Enterprise وفق README."
          },
          {
            "q": "هل يحتاج Sim إلى GPU؟",
            "a": "Sim نفسه لا يحتاج؛ ويذكر التوثيق المعالج والذاكرة والتخزين لتثبيت التقييم. أما خادم النماذج المحلي فيحتاج إلى عتاده الخاص."
          },
          {
            "q": "ماذا تتطلب الاستضافة الذاتية؟",
            "a": "Docker Compose على مضيف واحد أو Kubernetes في عنقود، مع PostgreSQL مع pgvector وRedis؛ ويتطلب sim-setup وجود Node.js 20+ وDocker."
          },
          {
            "q": "هل يمكن استخدامه دون استضافة ذاتية؟",
            "a": "نعم. لدى Sim Cloud خطة مجانية وخطط مدفوعة، ولا تغطيها هذه المراجعة بالتفصيل."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": [
          "يناسب Sim المطورين الذين يريدون مسارات وكلاء مع موافقات وسجلات على خادمهم ولا يمانعون تشغيل خوادم نماذج منفصلة للنماذج المحلية.",
          "التحفظات: تعتمد الدردشة وبعض الميزات على Sim Cloud، وتحتاج ميزات المؤسسات إلى رخصة منفصلة، وتتألف الحزمة من عدة خدمات."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[GitHub](https://github.com/simstudioai/sim) — README والرخصة والإصدارات.",
          "[نظرة عامة على الاستضافة الذاتية](https://docs.sim.ai/platform/self-hosting) — الخدمات والمتطلبات.",
          "[النماذج والدردشة وقواعد المعرفة](https://docs.sim.ai/platform/self-hosting/chat) — متغيرات النماذج المحلية والدردشة.",
          "[توثيق التوسّع](https://docs.sim.ai/platform/self-hosting/scaling) — إعدادات القياس عن بُعد.",
          "[أسعار Sim](https://www.sim.ai/pricing) — الخطط.",
          "[سياسة الخصوصية](https://www.sim.ai/privacy) — اسم الشركة وعنوانها.",
          "[الإصدار v0.9.94](https://github.com/simstudioai/sim/releases/tag/v0.9.94) — الإصدار."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة n8n](/ar/power-local-llm/n8n-review) — أتمتة سير عمل مع خيار نموذج محلي.",
          "[مراجعة Dify](/ar/power-local-llm/dify-ai-workflow-builder-review) — منشئ تطبيقات LLM بلوحة مسارات.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — المزيد من أدوات الذكاء الاصطناعي المحلي."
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
    "heroImage": "/images/sim-review-hero-ko.webp",
    "title": "Sim 리뷰: 직접 호스팅 AI 에이전트 빌더",
    "seoTitle": "Sim 리뷰: 직접 호스팅 AI 에이전트 빌더",
    "intro": "Sim은 시각적 빌더나 코드로 AI 에이전트 워크플로를 만드는 오픈소스 플랫폼으로, 280개 이상의 연동을 제공합니다. Docker로 직접 호스팅할 수 있으며 Agent 블록을 직접 운영하는 Ollama, vLLM, LM Studio, LiteLLM 서버에 연결할 수 있습니다. 이 리뷰는 자체 서버에서 동작하는 부분과 여전히 클라우드 서비스를 호출하는 부분을 구분합니다.",
    "metaDescription": "Sim은 Docker로 직접 호스팅하는 Apache-2.0 AI 에이전트 빌더입니다. Agent 블록은 Ollama, vLLM, LM Studio, LiteLLM을 쓸 수 있습니다.",
    "twitterDescription": "Sim 리뷰: Agent 블록이 로컬 Ollama, vLLM, LM Studio, LiteLLM 서버를 쓸 수 있는 자체 호스팅 AI 에이전트 워크플로 빌더.",
    "audience": "AI 에이전트 워크플로를 자체 서버에서 운영하려 하며 어느 부분이 로컬 모델을 쓸 수 있는지 알아야 하는 개발자입니다.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "sim review",
    "targetKeywords": [
      "sim 리뷰",
      "sim ai 자체 호스팅",
      "sim studio ollama",
      "sim 에이전트 워크플로 빌더",
      "자체 호스팅 ai 에이전트 빌더"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Sim은 Docker로 직접 호스팅할 수 있는 오픈소스 AI 에이전트 워크플로 빌더이며, Agent 블록은 Ollama, vLLM, LM Studio, LiteLLM 같은 로컬 모델 서버를 호출할 수 있습니다.** 내장 Chat 어시스턴트는 Sim Cloud의 별도 서비스입니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "Sim을 로컬 모델로 실행할 수 있나요?",
        "answer": "자체 호스팅 문서에 따르면 가능합니다. OLLAMA_URL, VLLM_BASE_URL(vLLM 또는 LM Studio), LITELLM_BASE_URL을 설정하면 모델이 선택기에 나타납니다.",
        "bullets": [
          "자체 호스팅 설치에서는 앱, 실시간 서버, pgvector가 있는 PostgreSQL, Redis, 스케줄러가 실행됩니다.",
          "Chat에는 Sim Cloud의 API 키가 필요하므로 로컬 기능이 아닙니다.",
          "문서는 평가용 설치에 CPU 2코어와 RAM 12 GiB를 안내하며, 로컬 모델은 포함하지 않습니다."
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
        "label": "Sim 받기",
        "anchor": "get-it"
      },
      {
        "label": "Sim 설치 방법",
        "anchor": "setup"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "Sim이 하는 일",
        "anchor": "what-is-sim"
      },
      {
        "label": "로컬 모델과 클라우드 부분",
        "anchor": "local-ai-tools"
      },
      {
        "label": "사용 예",
        "anchor": "usage-examples"
      },
      {
        "label": "흔한 실수",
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
            "text": "Sim은 시각적 편집기나 코드로 AI 에이전트를 워크플로로 만들고 업무 도구와 연결하는 플랫폼입니다."
          },
          {
            "type": "plain-terms",
            "text": "Sim Cloud를 쓰거나 Docker 또는 Kubernetes로 자체 서버에서 운영할 수 있으며, 클라우드 모델 제공업체나 직접 운영하는 모델 서버를 선택할 수 있습니다."
          }
        ],
        "items": [
          "Sim은 시각적 빌더, CLI, MCP 엔드포인트로 에이전트 워크플로를 만들며, README는 280개 이상의 연동을 제시합니다.",
          "Agent 블록은 제공업체 키 또는 로컬 서버(Ollama, vLLM, LM Studio, LiteLLM)를 쓸 수 있습니다.",
          "라이선스는 Apache-2.0이며, 엔터프라이즈 기능은 별도 라이선스입니다.",
          "자체 호스팅은 npx sim-setup으로 설치하며 Node.js 20+와 Docker가 필요합니다.",
          "내장 어시스턴트인 Chat은 자체 호스팅 설치에서도 API 키로 Sim Cloud에 연결됩니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum은 Sim을 직접 사용해 보지 않았습니다. 이 리뷰는 웹사이트, 문서, 저장소를 바탕으로 합니다."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Sim 받기",
        "content": [
          "**명령어 하나로 Sim을 직접 호스팅할 수 있습니다. `npx sim-setup`이 Compose 파일과 생성된 .env 파일을 작성한 뒤 3000번 포트에서 Sim을 시작합니다.** Node.js 20+와 Docker가 필요하며, Sim은 호스팅 클라우드, macOS 데스크톱 앱, CLI도 제공합니다."
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "링크": "[sim.ai](https://www.sim.ai/)"
          },
          {
            "항목": "자체 호스팅 가이드",
            "링크": "[자체 호스팅 문서](https://docs.sim.ai/platform/self-hosting)"
          },
          {
            "항목": "소스 코드",
            "링크": "[GitHub의 Sim](https://github.com/simstudioai/sim)"
          },
          {
            "항목": "로컬 모델 문서",
            "링크": "[모델 및 Chat 문서](https://docs.sim.ai/platform/self-hosting/chat)"
          },
          {
            "항목": "가격",
            "링크": "[Sim 가격](https://www.sim.ai/pricing)"
          },
          {
            "항목": "개인정보 처리방침",
            "링크": "[Sim 개인정보 처리방침](https://www.sim.ai/privacy)"
          },
          {
            "항목": "라이선스",
            "링크": "[라이선스 전문](https://github.com/simstudioai/sim/blob/main/LICENSE)"
          }
        ],
        "note": "Sim Cloud에는 무료 플랜이 있으며, Sim Cloud 또는 자체 호스팅 Sim에서 쓸 수 있는 macOS 데스크톱 앱도 있습니다. 이 리뷰는 자체 호스팅에 초점을 맞춥니다."
      },
      "setup": {
        "id": "setup",
        "title": "Sim 설치 방법",
        "content": [
          "**순서는 README를 따릅니다.**"
        ],
        "numberedItems": [
          "Node.js 20+와 Docker를 설치합니다.",
          "`npx sim-setup`을 실행하면 Compose 파일과 생성된 `.env`가 있는 `sim/` 디렉터리가 만들어집니다.",
          "설정 중에 선택적으로 Sim Cloud의 Chat API 키를 연결합니다.",
          "`http://localhost:3000`을 열고 첫 에이전트를 만듭니다.",
          "로컬 모델은 문서대로 `OLLAMA_URL`, `VLLM_BASE_URL`, `LITELLM_BASE_URL`을 설정합니다."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "항목",
          "Sim"
        ],
        "rows": [
          {
            "항목": "버전",
            "Sim": "0.9.94"
          },
          {
            "항목": "최근 업데이트",
            "Sim": "2027년 1월 1일"
          },
          {
            "항목": "라이선스",
            "Sim": "Apache-2.0, 엔터프라이즈 기능은 별도"
          },
          {
            "항목": "플랫폼",
            "Sim": "Docker 또는 Kubernetes, 웹 편집기, macOS 앱"
          },
          {
            "항목": "사양",
            "Sim": "문서: 평가용 CPU 2코어, RAM 12 GiB"
          },
          {
            "항목": "GPU",
            "Sim": "Sim은 불필요, 로컬 모델은 자체 GPU 필요"
          },
          {
            "항목": "가격",
            "Sim": "자체 호스팅 무료, 클라우드는 유료 플랜"
          },
          {
            "항목": "회사",
            "Sim": "Sim Studio, Inc."
          }
        ]
      },
      "whatIs": {
        "id": "what-is-sim",
        "title": "Sim이 하는 일",
        "content": [
          "**Sim은 에이전트 워크플로를 트리거, 모델, 도구, 승인 단계를 갖춘 블록의 시각적 캔버스로 만듭니다.** README에 따르면 280개 이상의 연동과 나머지를 위한 MCP 및 HTTP를 제공하며, 사람이 승인할 때까지 실행을 멈추는 Human 블록도 있습니다.",
          "같은 워크플로를 코드로 수정하거나 Sim CLI에서 실행할 수 있고, Claude Code나 Codex 같은 도구에서 Sim의 MCP 엔드포인트로 접근할 수도 있습니다.",
          "README는 Sim Desktop이 API가 없는 시스템을 위해 에이전트에게 브라우저, 터미널, 승인한 폴더를 제공한다고 설명합니다. 이 리뷰는 이를 더 깊이 확인하지 않았습니다."
        ]
      },
      "details": {
        "id": "local-ai-tools",
        "title": "로컬 모델과 클라우드 부분",
        "content": [
          "**자체 호스팅한 Sim은 Agent 블록의 요청을 내 네트워크의 모델 서버로 보낼 수 있습니다.** 문서는 Ollama에는 OLLAMA_URL, vLLM 또는 LM Studio에는 VLLM_BASE_URL, LiteLLM 프록시에는 LITELLM_BASE_URL을 설명하며, 모델은 선택기에 ollama/, vllm/, litellm/ 항목으로 나타납니다.",
          "문서는 Compose 스택용 선택적 Ollama 컨테이너도 설명하며, 컨테이너 안의 localhost는 컨테이너 자신이므로 Docker 호스트의 서버에는 host.docker.internal이 필요하다고 안내합니다.",
          "Chat, Inbox, Sim Search의 Assistant는 별도 서비스에서 실행됩니다. 자체 호스팅 Sim은 API 키로 Sim Cloud의 서비스에 연결하며, 문서에 따르면 채팅 내용은 Sim의 모델 제공업체로 전송됩니다."
        ],
        "columns": [
          "부분",
          "실행 위치"
        ],
        "rows": [
          {
            "부분": "편집기와 워크플로",
            "실행 위치": "내 서버(Compose 또는 Kubernetes)"
          },
          {
            "부분": "Agent 블록",
            "실행 위치": "제공업체 키 또는 Ollama, vLLM 등"
          },
          {
            "부분": "지식 베이스 임베딩",
            "실행 위치": "문서에 나온 제공업체 또는 내 Ollama"
          },
          {
            "부분": "Chat과 Assistant",
            "실행 위치": "Sim Cloud 서비스(API 키 사용)"
          },
          {
            "부분": "Python 및 Shell 코드",
            "실행 위치": "원격 샌드박스: E2B, Daytona, Kubernetes"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "사용 예",
        "items": [
          "**승인 워크플로.** 캔버스에서 에이전트를 만들고 Human 블록으로 계속 실행 전 승인을 넣습니다.",
          "**코딩 도구에서.** Sim의 MCP 엔드포인트로 Claude Code나 Codex에서 워크플로를 씁니다.",
          "**코드 또는 CLI.** 같은 워크플로를 코드로 바꾸거나 Sim CLI로 실행합니다."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "흔한 실수",
        "items": [
          "**컨테이너 안에서 localhost 사용.** 문서에 따르면 거기서 localhost는 컨테이너 자신입니다.",
          "**Chat이 로컬이라고 기대.** 별도 서비스이며 Sim Cloud 키가 필요합니다.",
          "**docker run에서도 원격 분석이 꺼졌다고 생각.** 기본으로 끄는 것은 sim-setup 설치뿐입니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보와 한계",
        "content": [
          "**자체 호스팅 문서에 따르면 편집기와 실행 엔진은 내 배포 환경 안에서 실행되며, 밖으로 나가는 데이터는 모델 제공업체, 연동, 활성화한 Chat 서비스에 따라 달라집니다.**"
        ],
        "items": [
          "자체 호스팅 문서에 따르면 sim-setup으로 만든 설치는 텔레메트리가 기본으로 꺼져 있으며(NEXT_TELEMETRY_DISABLED=1), 단순한 docker run은 설정하지 않으면 익명 텔레메트리를 Sim의 엔드포인트로 보냅니다.",
          "개인정보 처리방침은 Sim Studio, Inc.를 델라웨어주 법인이며 주된 사업장이 샌프란시스코라고 밝히고, 서비스 접근 방식에 관한 사용 데이터를 수집할 수 있다고 설명합니다.",
          "문서에 따르면 Chat 내용은 Sim의 모델 제공업체로 전송되며, Agent 블록의 요청은 설정한 제공업체나 로컬 서버로 전송됩니다.",
          "연결하는 모델 제공업체나 연동 서비스마다 자체 약관이 있습니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Sim과 대안 비교",
        "content": [
          "이 도구들은 모두 캔버스에서 AI 워크플로를 만들지만 초점이 다릅니다."
        ],
        "columns": [
          "도구",
          "이럴 때 선택",
          "가격"
        ],
        "rows": [
          {
            "도구": "Sim",
            "이럴 때 선택": "승인, 테이블, 로그가 있는 에이전트 워크플로가 필요할 때",
            "가격": "자체 호스팅 무료, 클라우드 유료"
          },
          {
            "도구": "[n8n](/ko/power-local-llm/n8n-review)",
            "이럴 때 선택": "Ollama 연결이 있는 워크플로 자동화가 필요할 때",
            "가격": "자체 호스팅 무료, 유료 플랜"
          },
          {
            "도구": "[Flowise](/ko/power-local-llm/flowise-ai-visual-workflow-builder-review)",
            "이럴 때 선택": "LLM 흐름과 에이전트용 시각적 빌더가 필요할 때",
            "가격": "무료, 유료 플랜"
          },
          {
            "도구": "[Dify](/ko/power-local-llm/dify-ai-workflow-builder-review)",
            "이럴 때 선택": "워크플로 캔버스가 있는 LLM 앱 빌더가 필요할 때",
            "가격": "무료, 유료 플랜"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Sim은 오픈소스인가요?",
            "a": "Sim은 Apache-2.0이지만 ee 폴더의 엔터프라이즈 기능은 별도의 Sim Enterprise License를 따릅니다. README에 따르면 개발과 테스트는 무료이며 프로덕션 사용에는 Enterprise 라이선스가 필요합니다."
          },
          {
            "q": "Sim에 GPU가 필요한가요?",
            "a": "Sim 자체에는 필요하지 않으며, 문서는 평가용 설치의 CPU, RAM, 저장공간을 안내합니다. 로컬 모델 서버에는 별도의 하드웨어가 필요합니다."
          },
          {
            "q": "자체 호스팅에는 무엇이 필요한가요?",
            "a": "한 대의 호스트에서 Docker Compose 또는 클러스터에서 Kubernetes를 쓰며, pgvector가 있는 PostgreSQL과 Redis가 필요합니다. sim-setup에는 Node.js 20+와 Docker가 필요합니다."
          },
          {
            "q": "직접 호스팅하지 않고도 쓸 수 있나요?",
            "a": "네. Sim Cloud에는 무료 플랜과 유료 플랜이 있으며, 이 리뷰에서는 자세히 다루지 않습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": [
          "Sim은 승인과 로그가 있는 에이전트 워크플로를 자체 서버에서 운영하려 하고, 로컬 모델을 위해 별도의 모델 서버를 운영해도 괜찮은 개발자에게 적합합니다.",
          "유의할 점: Chat과 일부 기능은 Sim Cloud에 의존하고, 엔터프라이즈 기능에는 별도 라이선스가 필요하며, 구성에 여러 서비스가 포함됩니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[GitHub](https://github.com/simstudioai/sim) — README, 라이선스, 릴리스.",
          "[자체 호스팅 개요](https://docs.sim.ai/platform/self-hosting) — 서비스와 요구 사항.",
          "[모델, Chat, 지식 베이스](https://docs.sim.ai/platform/self-hosting/chat) — 로컬 모델 변수와 Chat.",
          "[확장 문서](https://docs.sim.ai/platform/self-hosting/scaling) — 텔레메트리 설정.",
          "[Sim 가격](https://www.sim.ai/pricing) — 플랜.",
          "[개인정보 처리방침](https://www.sim.ai/privacy) — 회사명과 주소.",
          "[릴리스 v0.9.94](https://github.com/simstudioai/sim/releases/tag/v0.9.94) — 버전."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[n8n 리뷰](/ko/power-local-llm/n8n-review) — 로컬 모델 옵션이 있는 워크플로 자동화.",
          "[Dify 리뷰](/ko/power-local-llm/dify-ai-workflow-builder-review) — 워크플로 캔버스가 있는 LLM 앱 빌더.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  }
}
