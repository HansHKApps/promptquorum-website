// Activepieces Review: self-hosted workflow automation with AI agents and an MCP server
// Slug: activepieces-review
// Facts read 2026-12-23 from activepieces.com (home, pricing, terms, privacy), github.com/activepieces/activepieces (README, LICENSE, GitHub API, releases, commits) and the docs in the repo (install, telemetry, AI providers, agents, license). Not hands-on tested, no network capture.
// Stale-project warning is OFF (newest commit 2026-12-23, release 0.95.0 on 2026-12-14). HQ flag US from the Terms of Service (San Francisco address, Delaware governing law).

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
    "heroImage": "/images/activepieces-review-hero-en.webp",
    "title": "Activepieces Review: Self-Hosted Automation With MCP Tools",
    "seoTitle": "Activepieces Review: Self-Hosted Automation With MCP Tools",
    "intro": "Activepieces is an open-source workflow automation platform with AI agents, a chat that builds flows and an MCP server. You can host it yourself with Docker Compose and connect a local model through an OpenAI-compatible endpoint. This review covers installation, the local model setup, what is AI and what is not, the data flow and alternatives.",
    "metaDescription": "Activepieces review: self-host an MIT-core automation platform whose integrations also work as MCP servers. Setup, local models, plans.",
    "twitterDescription": "Activepieces review: self-hosted automation with AI agents, integrations usable as MCP tools, and how to connect a local model.",
    "audience": "Teams and self-hosters who want to automate work between apps, can run Docker and need to know which parts use AI and what stays local.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "activepieces review",
    "targetKeywords": [
      "activepieces review",
      "activepieces self hosted",
      "activepieces ollama",
      "open source zapier alternative",
      "ai workflow automation"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Activepieces is a self-hostable automation platform with an MIT-licensed core whose integrations are also available as MCP servers for Claude Desktop, Cursor and other clients, according to its README.** It adds AI agents and a chat that builds flows; no model is bundled, so inference stays local only if you connect a local one.",
    "quickAnswerTop": {
      "en": {
        "question": "Can Activepieces use a local model?",
        "answer": "Yes, with conditions. The admin guide says its Other (OpenAI Compatible) provider works with self-hosted models such as Ollama and LM Studio, but the pricing page lists bring-your-own AI keys from the Plus plan and not on Free; a community LocalAI piece talks to a LocalAI server instead.",
        "bullets": [
          "The core is MIT-licensed; enterprise features sit under a separate commercial licence.",
          "One command installs it with Docker Compose; a manual route is documented too.",
          "Product analytics is on by default and can be switched off, per the vendor’s docs."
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
        "label": "Get Activepieces",
        "anchor": "get-it"
      },
      {
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "How to Set Up Activepieces",
        "anchor": "setup"
      },
      {
        "label": "What It Does",
        "anchor": "what-is-activepieces"
      },
      {
        "label": "Local Model Setup",
        "anchor": "local-setup"
      },
      {
        "label": "Hardware Requirements",
        "anchor": "hardware-requirements"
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
            "text": "Activepieces is an open-source automation platform that connects apps through flows and adds AI agents and an MCP server."
          },
          {
            "type": "plain-terms",
            "text": "You build flows with triggers and actions, or describe a job to an agent, and it runs on your own server or on Activepieces Cloud."
          }
        ],
        "items": [
          "The builder offers loops, branches, automatic retries, HTTP and code steps with npm packages, and versioned flows.",
          "Integrations are called pieces; the README says they are also available as MCP servers for clients such as Claude Desktop and Cursor.",
          "The AI parts are agents, chat-built flows and AI-written steps; triggers, branches and integrations are ordinary automation.",
          "Version 0.95.0 was released on 14 December 2026.",
          "The repository carries interface translations for Arabic, German, Spanish, French, Japanese, Dutch, Portuguese, Russian and Chinese."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Based on the repository, documentation and pricing page; not hands-on tested."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get Activepieces",
        "content": [
          "**Run `curl -fsSL https://get.activepieces.com | sh` in a folder of your choice; it needs Docker Compose v2 and the app opens at `http://localhost:8080`.**"
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Website",
            "Link": "[activepieces.com](https://www.activepieces.com)"
          },
          {
            "Item": "Source code",
            "Link": "[Activepieces on GitHub](https://github.com/activepieces/activepieces)"
          },
          {
            "Item": "Documentation",
            "Link": "[Documentation](https://www.activepieces.com/docs)"
          },
          {
            "Item": "Installation guide",
            "Link": "[Self-host with Docker Compose](https://www.activepieces.com/docs/install/options/docker-compose)"
          },
          {
            "Item": "Pricing",
            "Link": "[Plans and prices](https://www.activepieces.com/pricing)"
          },
          {
            "Item": "Privacy policy",
            "Link": "[Privacy policy](https://www.activepieces.com/privacy)"
          },
          {
            "Item": "Terms of service",
            "Link": "[Terms of service](https://www.activepieces.com/terms)"
          },
          {
            "Item": "Hosted option",
            "Link": "[Activepieces Cloud](https://cloud.activepieces.com)"
          }
        ],
        "note": "A terminal, Docker Compose v2 and, on Windows, WSL2 are required. The docs also describe a manual Docker Compose route for those who do not want to pipe a remote script into a shell. Back up the generated `.env` file: without `AP_ENCRYPTION_KEY` stored connections cannot be decrypted. The script writes `AP_EDITION=ee` and starts on the free plan; paid features need a licence."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "Activepieces"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "Activepieces": "0.95.0"
          },
          {
            "Attribute": "Last updated",
            "Activepieces": "31 December 2026"
          },
          {
            "Attribute": "Licence",
            "Activepieces": "MIT core; enterprise features commercial"
          },
          {
            "Attribute": "Platform",
            "Activepieces": "Self-hosted (Docker Compose, Helm) and Cloud"
          },
          {
            "Attribute": "Local models",
            "Activepieces": "OpenAI-compatible endpoints, LocalAI piece"
          },
          {
            "Attribute": "Price",
            "Activepieces": "Free to self-host; paid plans from $20 a month"
          },
          {
            "Attribute": "Maker",
            "Activepieces": "Activepieces Inc. (open-source project)"
          }
        ]
      },
      "setup": {
        "id": "setup",
        "title": "How to Set Up Activepieces",
        "content": [
          "**The steps follow the Docker Compose guide.**"
        ],
        "numberedItems": [
          "Check `docker compose version`; version 2 is required, and on Windows run everything inside WSL2.",
          "Run `curl -fsSL https://get.activepieces.com | sh` in the folder where Activepieces should live.",
          "Check health with `docker compose -p activepieces ps` and `curl http://localhost:8080/api/v1/health`, then open `http://localhost:8080`.",
          "Back up the generated `.env` file.",
          "For a model, open Platform admin, AI Center, Providers and add Other (OpenAI Compatible) with your base URL (see the plan condition below)."
        ]
      },
      "whatIs": {
        "id": "what-is-activepieces",
        "title": "What Activepieces Does",
        "content": [
          "**Activepieces runs automations called flows that connect apps through triggers and actions, and layers AI agents on top.** The builder lists loops, branches, automatic retries, HTTP and code steps, and every flow is versioned.",
          "An agent is briefed in plain language, calls actions from the integrations as tools and can look things up in uploaded files or tables. The docs say it may handle the same input differently each run, unlike a flow.",
          "Chat builds a flow from a description, and every step can be edited by hand before publishing. An MCP server lets clients such as Claude, ChatGPT or Cursor run tools on your platform; admins can switch tool groups off.",
          "**Not everything is AI:** triggers, schedules, webhooks, branches, loops, retries and the integrations themselves are conventional automation and need no model."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Local Model Setup",
        "content": [
          "**Activepieces bundles no model; you point it at one.** Two documented routes exist, with different conditions."
        ],
        "columns": [
          "Setting",
          "Purpose"
        ],
        "rows": [
          {
            "Setting": "Other (OpenAI Compatible)",
            "Purpose": "Admin provider for any OpenAI-style endpoint; the docs name Ollama and LM Studio"
          },
          {
            "Setting": "Plan condition",
            "Purpose": "Pricing page lists your own AI keys from Plus, not on Free"
          },
          {
            "Setting": "LocalAI piece",
            "Purpose": "Community piece; Server URL such as `http://localhost:8080/v1`"
          },
          {
            "Setting": "Model ids",
            "Purpose": "Typed by hand for OpenAI-compatible keys"
          },
          {
            "Setting": "`AP_SSRF_ALLOW_LIST`",
            "Purpose": "Docs: private and loopback addresses are blocked unless allow-listed"
          },
          {
            "Setting": "Capabilities page",
            "Purpose": "Docs: embeddings and web search setup is not in Community Edition"
          }
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Hardware Requirements",
        "content": [
          "**The platform itself is light; a local model needs its own memory on top.**"
        ],
        "items": [
          "**Server:** at least 2 vCPU and 4 GB RAM, per the Docker Compose guide.",
          "**Software:** Docker Compose v2; WSL2 on Windows.",
          "**Port:** 8080 by default; use `--port` if it is taken."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Usage Examples",
        "items": [
          "**Build a flow by chat.** Describe the automation, then edit the steps by hand before publishing.",
          "**Brief an agent.** Give it a task in plain language and the integrations it may use as tools.",
          "**Expose tools over MCP.** Connect Claude, ChatGPT or Cursor to your platform; admins can switch tool groups off."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "items": [
          "**Losing `.env`.** Without `AP_ENCRYPTION_KEY` stored connections cannot be decrypted.",
          "**Using old `docker-compose`.** The guide says it will not work.",
          "**Blank secrets in a manual install.** Without `openssl`, `tools/deploy.sh` reports success but leaves values empty.",
          "**Local model unreachable.** The docs say private and loopback addresses are blocked unless listed in `AP_SSRF_ALLOW_LIST`."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Limits",
        "content": [
          "**Self-hosting keeps flow data on your server only if the models and services you connect are local too.**"
        ],
        "items": [
          "Cloud model providers you add (the admin guide lists Anthropic, OpenAI, Google Gemini and others) receive the prompts your flows and agents send.",
          "Every piece that calls an outside service, such as a spreadsheet or chat tool, sends data to it by design.",
          "The vendor’s telemetry page says product analytics is on by default, can be switched off in Platform Admin or with `AP_TELEMETRY_ENABLED=false`, and does not collect personal information.",
          "The same page says licensed instances also send a daily snapshot of the deployment shape, with its own switch.",
          "The privacy policy names Google Analytics, Intercom, Mixpanel and Userback among the tools used on the website and services.",
          "The environment-variable docs list `UNSANDBOXED` as the default execution mode and `UNRESTRICTED` as the default network mode. The install script (read 23 December 2026) sets `AP_EXECUTION_MODE=SANDBOX_CODE_ONLY` but does not set the network mode, so code in flows can reach anything the worker can unless you set `AP_NETWORK_MODE=STRICT`.",
          "Check your rights before sending other people’s personal data to a model."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Activepieces vs. Alternatives",
        "content": [
          "These also build automations or AI workflows on your own server."
        ],
        "columns": [
          "Tool",
          "Pick it when",
          "Price"
        ],
        "rows": [
          {
            "Tool": "Activepieces",
            "Pick it when": "You want an MIT-core automation tool with agents and MCP",
            "Price": "Free self-hosted, paid plans"
          },
          {
            "Tool": "[n8n](/power-local-llm/n8n-review)",
            "Pick it when": "You want a visual workflow tool with native LLM nodes",
            "Price": "Freemium, fair-code licence"
          },
          {
            "Tool": "[Dify](/power-local-llm/dify-ai-workflow-builder-review)",
            "Pick it when": "You want to build LLM apps with RAG and agents",
            "Price": "Freemium"
          },
          {
            "Tool": "[Flowise](/power-local-llm/flowise-ai-visual-workflow-builder-review)",
            "Pick it when": "You want a visual builder for LLM chains and agents",
            "Price": "Freemium, Apache 2.0"
          },
          {
            "Tool": "[Langflow](/power-local-llm/langflow-visual-ai-orchestration-review)",
            "Pick it when": "You want visual orchestration with RAG components",
            "Price": "Free, MIT"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is Activepieces free?",
            "a": "The Community Edition is MIT-licensed and free to self-host. The pricing page lists Free at $0 with 1,000 credits a month, Plus at $20 a month and Team at $200 a month, and the docs say every plan is available self-hosted."
          },
          {
            "q": "Is all of it open source?",
            "a": "No. The licence file covers everything outside the enterprise folders under MIT; the docs say enterprise features on a self-hosted instance need an Activepieces licence."
          },
          {
            "q": "Which interface languages exist?",
            "a": "The repository ships translations for Arabic, German, Spanish, French, Japanese, Dutch, Portuguese, Russian and Chinese. It has no Korean file, so Korean readers get the English interface."
          },
          {
            "q": "Does it have an API or an MCP server?",
            "a": "Yes. The docs include a REST API reference and an MCP server page where admins choose which tools connected AI clients may use."
          },
          {
            "q": "What hardware does it need?",
            "a": "The Docker Compose guide asks for at least 2 vCPU and 4 GB RAM, before any model. A local model needs its own memory on top."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Activepieces suits teams that want self-hosted, MIT-core automation where agents and MCP are additions to ordinary integrations, and who are comfortable with Docker.",
          "The reservations: no model is bundled, local-model support depends on the plan and edition, enterprise features need a licence, and flow code can reach the worker’s network unless strict network mode is set."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[GitHub](https://github.com/activepieces/activepieces) — README, licence and releases.",
          "[Self-host guide](https://www.activepieces.com/docs/install/options/docker-compose) — install command and requirements.",
          "[Providers and keys](https://www.activepieces.com/docs/admin-guide/guides/setup-ai-providers) — OpenAI-compatible provider.",
          "[Agents](https://www.activepieces.com/docs/agents/overview) — what agents do.",
          "[Telemetry](https://www.activepieces.com/docs/install/configure-operate/telemetry) — what is collected and how to opt out.",
          "[Pricing](https://www.activepieces.com/pricing) — plans, prices and AI keys.",
          "[Terms of service](https://www.activepieces.com/terms) — company and governing law.",
          "[Privacy policy](https://www.activepieces.com/privacy) — tools and data processing."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[n8n Review](/power-local-llm/n8n-review) — another self-hostable workflow tool with LLM nodes.",
          "[Dify Review](/power-local-llm/dify-ai-workflow-builder-review) — LLM app builder with RAG and agents.",
          "[Local AI App Directory](/directory) — more local AI tools."
        ]
      }
    },
    "nugget": {
      "angle": "integrations that also work as MCP servers",
      "fact": "The integrations (pieces) are also available as MCP servers for clients such as Claude Desktop and Cursor, per the README.",
      "sourceUrl": "https://github.com/activepieces/activepieces",
      "readDate": "2027-01-01"
    },
    "originalSource": "https://github.com/activepieces/activepieces"
  },
  "de": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/activepieces-review-hero-de.webp",
    "title": "Activepieces Review: Eigene Flows als MCP-Werkzeuge",
    "seoTitle": "Activepieces Review: Eigene Flows als MCP-Werkzeuge",
    "intro": "Activepieces ist eine Open-Source-Plattform zur Workflow-Automatisierung mit KI-Agenten, einem Chat, der Flows baut, und einem MCP-Server. Sie hosten sie selbst mit Docker Compose und können über einen OpenAI-kompatiblen Endpunkt ein lokales Modell anbinden. Diese Rezension zeigt Installation, lokale Einrichtung, was KI ist und was nicht, den Datenfluss und Alternativen.",
    "metaDescription": "Activepieces Review: Automatisierung mit MIT-Kern selbst hosten; Integrationen dienen auch als MCP-Server. Einrichtung, lokale Modelle, Tarife.",
    "twitterDescription": "Activepieces Review: selbst gehostete Automatisierung mit KI-Agenten, Integrationen als MCP-Werkzeuge und lokale Modelle anbinden.",
    "audience": "Teams und Selbsthoster, die Arbeit zwischen Apps automatisieren wollen, Docker nutzen können und wissen müssen, welche Teile KI nutzen und was lokal bleibt.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "activepieces review",
    "targetKeywords": [
      "activepieces test",
      "activepieces selbst hosten",
      "activepieces ollama",
      "open source zapier alternative",
      "ki workflow automatisierung"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Activepieces ist eine selbst hostbare Automatisierungsplattform mit MIT-lizenziertem Kern, deren Integrationen laut README auch als MCP-Server für Claude Desktop, Cursor und andere Clients verfügbar sind.** Dazu kommen KI-Agenten und ein Chat, der Flows baut; ein Modell ist nicht dabei, lokal bleibt die Inferenz also nur mit einem lokal angebundenen Modell.",
    "quickAnswerTop": {
      "de": {
        "question": "Kann Activepieces ein lokales Modell nutzen?",
        "answer": "Ja, unter Bedingungen. Laut Admin-Anleitung funktioniert der Anbieter „Other (OpenAI Compatible)“ mit selbst gehosteten Modellen wie Ollama und LM Studio, doch die Preisseite nennt eigene KI-Schlüssel erst ab dem Plus-Tarif und nicht im Free-Tarif; ein Community-Baustein namens LocalAI spricht stattdessen mit einem LocalAI-Server.",
        "bullets": [
          "Der Kern steht unter MIT-Lizenz; Enterprise-Funktionen unterliegen einer separaten kommerziellen Lizenz.",
          "Ein Befehl installiert es mit Docker Compose; ein manueller Weg ist ebenfalls dokumentiert.",
          "Produktanalyse ist standardmäßig an und lässt sich abschalten, laut Doku des Herstellers."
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
        "label": "Activepieces holen",
        "anchor": "get-it"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Activepieces einrichten",
        "anchor": "setup"
      },
      {
        "label": "Funktionen",
        "anchor": "what-is-activepieces"
      },
      {
        "label": "Lokales Modell einrichten",
        "anchor": "local-setup"
      },
      {
        "label": "Hardware-Anforderungen",
        "anchor": "hardware-requirements"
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
            "text": "Activepieces ist eine Open-Source-Automatisierungsplattform, die Apps über Flows verbindet und KI-Agenten sowie einen MCP-Server ergänzt."
          },
          {
            "type": "plain-terms",
            "text": "Sie bauen Flows aus Auslösern und Aktionen oder beschreiben einem Agenten eine Aufgabe; sie läuft auf Ihrem Server oder in Activepieces Cloud."
          }
        ],
        "items": [
          "Der Builder bietet Schleifen, Verzweigungen, automatische Wiederholungen, HTTP- und Code-Schritte mit npm-Paketen sowie versionierte Flows.",
          "Integrationen heißen Pieces; laut README gibt es sie auch als MCP-Server für Clients wie Claude Desktop und Cursor.",
          "Die KI-Teile sind Agenten, per Chat gebaute Flows und KI-geschriebene Schritte; Auslöser, Verzweigungen und Integrationen sind gewöhnliche Automatisierung.",
          "Version 0.95.0 erschien am 14. Dezember 2026.",
          "Das Repository enthält Oberflächenübersetzungen für Arabisch, Deutsch, Spanisch, Französisch, Japanisch, Niederländisch, Portugiesisch, Russisch und Chinesisch."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Grundlage sind Repository, Dokumentation und Preisseite; nicht praktisch getestet."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Activepieces holen",
        "content": [
          "**Führen Sie `curl -fsSL https://get.activepieces.com | sh` in einem Ordner Ihrer Wahl aus; nötig ist Docker Compose v2, die App öffnet sich unter `http://localhost:8080`.**"
        ],
        "columns": [
          "Angebot",
          "Link"
        ],
        "rows": [
          {
            "Angebot": "Website",
            "Link": "[activepieces.com](https://www.activepieces.com)"
          },
          {
            "Angebot": "Quellcode",
            "Link": "[Activepieces auf GitHub](https://github.com/activepieces/activepieces)"
          },
          {
            "Angebot": "Dokumentation",
            "Link": "[Dokumentation](https://www.activepieces.com/docs)"
          },
          {
            "Angebot": "Installationsanleitung",
            "Link": "[Selbst hosten mit Docker Compose](https://www.activepieces.com/docs/install/options/docker-compose)"
          },
          {
            "Angebot": "Preise",
            "Link": "[Tarife und Preise](https://www.activepieces.com/pricing)"
          },
          {
            "Angebot": "Datenschutzerklärung",
            "Link": "[Datenschutzerklärung](https://www.activepieces.com/privacy)"
          },
          {
            "Angebot": "Nutzungsbedingungen",
            "Link": "[Nutzungsbedingungen](https://www.activepieces.com/terms)"
          },
          {
            "Angebot": "Gehostete Option",
            "Link": "[Activepieces Cloud](https://cloud.activepieces.com)"
          }
        ],
        "note": "Nötig sind ein Terminal, Docker Compose v2 und unter Windows WSL2. Die Doku beschreibt auch einen manuellen Docker-Compose-Weg für alle, die kein Skript aus dem Netz in die Shell leiten möchten. Sichern Sie die erzeugte `.env`-Datei: Ohne `AP_ENCRYPTION_KEY` lassen sich gespeicherte Verbindungen nicht entschlüsseln. Das Skript schreibt `AP_EDITION=ee` und startet im Free-Tarif; bezahlte Funktionen brauchen eine Lizenz."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "Activepieces"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "Activepieces": "0.95.0"
          },
          {
            "Merkmal": "Letztes Update",
            "Activepieces": "31. Dezember 2026"
          },
          {
            "Merkmal": "Lizenz",
            "Activepieces": "MIT-Kern; Enterprise-Funktionen kommerziell"
          },
          {
            "Merkmal": "Plattform",
            "Activepieces": "Selbst gehostet (Docker Compose, Helm) und Cloud"
          },
          {
            "Merkmal": "Lokale Modelle",
            "Activepieces": "OpenAI-kompatible Endpunkte, LocalAI-Piece"
          },
          {
            "Merkmal": "Preis",
            "Activepieces": "Selbsthosting kostenlos; bezahlte Tarife ab $20 im Monat"
          },
          {
            "Merkmal": "Hersteller",
            "Activepieces": "Activepieces Inc. (Open-Source-Projekt)"
          }
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Activepieces einrichten",
        "content": [
          "**Die Schritte folgen der Docker-Compose-Anleitung.**"
        ],
        "numberedItems": [
          "`docker compose version` prüfen; Version 2 ist nötig, unter Windows alles in WSL2 ausführen.",
          "`curl -fsSL https://get.activepieces.com | sh` im gewünschten Ordner ausführen.",
          "Zustand mit `docker compose -p activepieces ps` und `curl http://localhost:8080/api/v1/health` prüfen, dann `http://localhost:8080` öffnen.",
          "Die erzeugte `.env`-Datei sichern.",
          "Für ein Modell unter Platform admin, AI Center, Providers den Eintrag Other (OpenAI Compatible) mit Ihrer Basis-URL anlegen (Tarifbedingung unten beachten)."
        ]
      },
      "whatIs": {
        "id": "what-is-activepieces",
        "title": "Was Activepieces macht",
        "content": [
          "**Activepieces führt Automatisierungen namens Flows aus, die Apps über Auslöser und Aktionen verbinden, und legt KI-Agenten darüber.** Der Builder nennt Schleifen, Verzweigungen, automatische Wiederholungen sowie HTTP- und Code-Schritte; jeder Flow wird versioniert.",
          "Ein Agent erhält seine Aufgabe in einfacher Sprache, ruft Aktionen der Integrationen als Werkzeuge auf und kann in hochgeladenen Dateien oder Tabellen nachschlagen. Laut Doku kann er dieselbe Eingabe bei jedem Lauf anders behandeln, anders als ein Flow.",
          "Der Chat baut aus einer Beschreibung einen Flow, und jeder Schritt lässt sich vor dem Veröffentlichen von Hand ändern. Ein MCP-Server lässt Clients wie Claude, ChatGPT oder Cursor Werkzeuge auf Ihrer Plattform ausführen; Admins können Werkzeuggruppen abschalten.",
          "**Nicht alles ist KI:** Auslöser, Zeitpläne, Webhooks, Verzweigungen, Schleifen, Wiederholungen und die Integrationen selbst sind klassische Automatisierung und brauchen kein Modell."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Lokales Modell einrichten",
        "content": [
          "**Activepieces liefert kein Modell mit; Sie verweisen es auf eines.** Es gibt zwei dokumentierte Wege mit unterschiedlichen Bedingungen."
        ],
        "columns": [
          "Einstellung",
          "Zweck"
        ],
        "rows": [
          {
            "Einstellung": "Other (OpenAI Compatible)",
            "Zweck": "Admin-Anbieter für jeden OpenAI-artigen Endpunkt; die Doku nennt Ollama und LM Studio"
          },
          {
            "Einstellung": "Tarifbedingung",
            "Zweck": "Preisseite: eigene KI-Schlüssel ab Plus, nicht im Free-Tarif"
          },
          {
            "Einstellung": "LocalAI-Piece",
            "Zweck": "Community-Piece; Server-URL wie `http://localhost:8080/v1`"
          },
          {
            "Einstellung": "Modell-IDs",
            "Zweck": "Bei OpenAI-kompatiblen Schlüsseln von Hand einzutragen"
          },
          {
            "Einstellung": "`AP_SSRF_ALLOW_LIST`",
            "Zweck": "Doku: private und Loopback-Adressen sind gesperrt, außer sie stehen auf der Liste"
          },
          {
            "Einstellung": "Seite „Capabilities“",
            "Zweck": "Doku: Embeddings und Websuche sind nicht in der Community Edition einrichtbar"
          }
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Hardware-Anforderungen",
        "content": [
          "**Die Plattform selbst ist genügsam; ein lokales Modell braucht zusätzlich eigenen Speicher.**"
        ],
        "items": [
          "**Server:** laut Docker-Compose-Anleitung mindestens 2 vCPU und 4 GB RAM.",
          "**Software:** Docker Compose v2; unter Windows WSL2.",
          "**Port:** standardmäßig 8080; bei Belegung `--port` nutzen."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Anwendungsbeispiele",
        "items": [
          "**Flow per Chat bauen.** Die Automatisierung beschreiben und die Schritte vor der Veröffentlichung von Hand anpassen.",
          "**Agenten beauftragen.** Eine Aufgabe in normaler Sprache und die erlaubten Integrationen als Werkzeuge angeben.",
          "**Werkzeuge per MCP bereitstellen.** Claude, ChatGPT oder Cursor anbinden; Admins können Werkzeuggruppen abschalten."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "items": [
          "**`.env` verlieren.** Ohne `AP_ENCRYPTION_KEY` lassen sich gespeicherte Verbindungen nicht entschlüsseln.",
          "**Altes `docker-compose` nutzen.** Laut Anleitung funktioniert es nicht.",
          "**Leere Secrets bei manueller Installation.** Ohne `openssl` meldet `tools/deploy.sh` Erfolg, lässt die Werte aber leer.",
          "**Lokales Modell nicht erreichbar.** Laut Dokumentation sind private und Loopback-Adressen gesperrt, solange sie nicht in `AP_SSRF_ALLOW_LIST` stehen."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und Grenzen",
        "content": [
          "**Selbsthosting hält Flow-Daten nur dann auf Ihrem Server, wenn auch die angebundenen Modelle und Dienste lokal sind.**"
        ],
        "items": [
          "Cloud-Modellanbieter, die Sie hinzufügen (die Admin-Anleitung nennt Anthropic, OpenAI, Google Gemini und weitere), erhalten die Prompts, die Ihre Flows und Agenten senden.",
          "Jedes Piece, das einen externen Dienst wie ein Tabellen- oder Chat-Tool aufruft, sendet ihm bauartbedingt Daten.",
          "Laut Telemetrie-Seite des Herstellers ist die Produktanalyse standardmäßig an, lässt sich in der Plattform-Verwaltung oder mit `AP_TELEMETRY_ENABLED=false` abschalten und erfasst keine personenbezogenen Daten.",
          "Dieselbe Seite nennt für lizenzierte Instanzen zusätzlich einen täglichen Schnappschuss der Bereitstellungsform mit eigenem Schalter.",
          "Die Datenschutzerklärung nennt Google Analytics, Intercom, Mixpanel und Userback unter den auf Website und Diensten eingesetzten Werkzeugen.",
          "Die Doku zu den Umgebungsvariablen nennt `UNSANDBOXED` als Standard-Ausführungsmodus und `UNRESTRICTED` als Standard-Netzwerkmodus. Das Installationsskript (gelesen am 23. Dezember 2026) setzt `AP_EXECUTION_MODE=SANDBOX_CODE_ONLY`, legt den Netzwerkmodus aber nicht fest; Code in Flows erreicht daher alles, was der Worker erreicht, solange Sie nicht `AP_NETWORK_MODE=STRICT` setzen.",
          "Prüfen Sie Ihre Berechtigung, bevor Sie personenbezogene Daten Dritter an ein Modell senden."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Activepieces im Vergleich mit Alternativen",
        "content": [
          "Auch diese Werkzeuge bauen Automatisierungen oder KI-Workflows auf Ihrem eigenen Server."
        ],
        "columns": [
          "Werkzeug",
          "Sinnvoll, wenn",
          "Preis"
        ],
        "rows": [
          {
            "Werkzeug": "Activepieces",
            "Sinnvoll, wenn": "Sie ein Automatisierungswerkzeug mit MIT-Kern, Agenten und MCP wollen",
            "Preis": "Selbsthosting kostenlos, bezahlte Tarife"
          },
          {
            "Werkzeug": "[n8n](/de/power-local-llm/n8n-review)",
            "Sinnvoll, wenn": "Sie ein visuelles Workflow-Werkzeug mit nativen LLM-Knoten wollen",
            "Preis": "Freemium, Fair-Code-Lizenz"
          },
          {
            "Werkzeug": "[Dify](/de/power-local-llm/dify-ai-workflow-builder-review)",
            "Sinnvoll, wenn": "Sie LLM-Apps mit RAG und Agenten bauen wollen",
            "Preis": "Freemium"
          },
          {
            "Werkzeug": "[Flowise](/de/power-local-llm/flowise-ai-visual-workflow-builder-review)",
            "Sinnvoll, wenn": "Sie einen visuellen Builder für LLM-Ketten und Agenten wollen",
            "Preis": "Freemium, Apache 2.0"
          },
          {
            "Werkzeug": "[Langflow](/de/power-local-llm/langflow-visual-ai-orchestration-review)",
            "Sinnvoll, wenn": "Sie visuelle Orchestrierung mit RAG-Bausteinen wollen",
            "Preis": "Kostenlos, MIT"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist Activepieces kostenlos?",
            "a": "Die Community Edition steht unter MIT-Lizenz und kann kostenlos selbst gehostet werden. Die Preisseite nennt Free für $0 mit 1.000 Credits im Monat, Plus für $20 im Monat und Team für $200 im Monat; laut Doku sind alle Tarife auch selbst gehostet verfügbar."
          },
          {
            "q": "Ist alles Open Source?",
            "a": "Nein. Die Lizenzdatei stellt alles außerhalb der Enterprise-Ordner unter MIT; laut Doku brauchen Enterprise-Funktionen auf einer selbst gehosteten Instanz eine Activepieces-Lizenz."
          },
          {
            "q": "Welche Oberflächensprachen gibt es?",
            "a": "Das Repository enthält Übersetzungen für Arabisch, Deutsch, Spanisch, Französisch, Japanisch, Niederländisch, Portugiesisch, Russisch und Chinesisch. Eine koreanische Datei fehlt, koreanische Nutzer erhalten also die englische Oberfläche."
          },
          {
            "q": "Gibt es eine API oder einen MCP-Server?",
            "a": "Ja. Die Doku enthält eine REST-API-Referenz und eine MCP-Server-Seite, auf der Admins festlegen, welche Werkzeuge verbundene KI-Clients nutzen dürfen."
          },
          {
            "q": "Welche Hardware braucht es?",
            "a": "Die Docker-Compose-Anleitung verlangt mindestens 2 vCPU und 4 GB RAM, ohne Modell. Ein lokales Modell braucht zusätzlich eigenen Speicher."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "Activepieces passt zu Teams, die selbst gehostete Automatisierung mit MIT-Kern wollen, bei der Agenten und MCP Ergänzungen zu gewöhnlichen Integrationen sind, und die mit Docker zurechtkommen.",
          "Die Vorbehalte: Es wird kein Modell mitgeliefert, die Unterstützung lokaler Modelle hängt von Tarif und Edition ab, Enterprise-Funktionen brauchen eine Lizenz, und Code in Flows erreicht das Netzwerk des Workers, solange der strikte Netzwerkmodus nicht gesetzt ist."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[GitHub](https://github.com/activepieces/activepieces) — README, Lizenz und Releases.",
          "[Anleitung zum Selbsthosten](https://www.activepieces.com/docs/install/options/docker-compose) — Installationsbefehl und Anforderungen.",
          "[Anbieter und Schlüssel](https://www.activepieces.com/docs/admin-guide/guides/setup-ai-providers) — OpenAI-kompatibler Anbieter.",
          "[Agenten](https://www.activepieces.com/docs/agents/overview) — was Agenten tun.",
          "[Telemetrie](https://www.activepieces.com/docs/install/configure-operate/telemetry) — was erfasst wird und wie man widerspricht.",
          "[Preise](https://www.activepieces.com/pricing) — Tarife, Preise und KI-Schlüssel.",
          "[Nutzungsbedingungen](https://www.activepieces.com/terms) — Unternehmen und anwendbares Recht.",
          "[Datenschutzerklärung](https://www.activepieces.com/privacy) — Werkzeuge und Datenverarbeitung."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[n8n Review](/de/power-local-llm/n8n-review) — ein weiteres selbst hostbares Workflow-Werkzeug mit LLM-Knoten.",
          "[Dify Review](/de/power-local-llm/dify-ai-workflow-builder-review) — Baukasten für LLM-Apps mit RAG und Agenten.",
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
    "heroImage": "/images/activepieces-review-hero-es.webp",
    "title": "Activepieces Review: flujos autoalojados como MCP",
    "seoTitle": "Activepieces Review: flujos autoalojados como MCP",
    "intro": "Activepieces es una plataforma de automatización de flujos de código abierto con agentes de IA, un chat que construye flujos y un servidor MCP. Puedes alojarla tú mismo con Docker Compose y conectar un modelo local mediante un endpoint compatible con OpenAI. Esta reseña cubre la instalación, la configuración del modelo local, qué es IA y qué no, el flujo de datos y las alternativas.",
    "metaDescription": "Activepieces Review: automatización con núcleo MIT para autoalojar, cuyas integraciones también sirven como servidores MCP. Instalación y modelos.",
    "twitterDescription": "Activepieces Review: automatización autoalojada con agentes de IA, integraciones como herramientas MCP y modelo local.",
    "audience": "Equipos y autoalojadores que quieren automatizar el trabajo entre apps, saben usar Docker y necesitan saber qué partes usan IA y qué se queda en local.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "activepieces review",
    "targetKeywords": [
      "reseña activepieces",
      "activepieces autoalojado",
      "activepieces ollama",
      "alternativa open source a zapier",
      "automatización de flujos con ia"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Activepieces es una plataforma de automatización autoalojable, con núcleo bajo licencia MIT, cuyas integraciones también están disponibles como servidores MCP para Claude Desktop, Cursor y otros, según su README.** Añade agentes de IA y un chat que construye flujos; no incluye ningún modelo, así que la inferencia solo es local si conectas uno local.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Puede Activepieces usar un modelo local?",
        "answer": "Sí, con condiciones. La guía de administración dice que su proveedor Other (OpenAI Compatible) funciona con modelos autoalojados como Ollama y LM Studio, pero la página de precios lista las claves de IA propias desde el plan Plus y no en Free; una pieza comunitaria llamada LocalAI habla en cambio con un servidor LocalAI.",
        "bullets": [
          "El núcleo tiene licencia MIT; las funciones enterprise van bajo una licencia comercial aparte.",
          "Un solo comando lo instala con Docker Compose; también hay una vía manual documentada.",
          "La analítica de producto viene activada por defecto y se puede desactivar, según la documentación del fabricante."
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
        "label": "Obtener Activepieces",
        "anchor": "get-it"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Cómo instalar Activepieces",
        "anchor": "setup"
      },
      {
        "label": "Qué hace",
        "anchor": "what-is-activepieces"
      },
      {
        "label": "Configurar un modelo local",
        "anchor": "local-setup"
      },
      {
        "label": "Requisitos de hardware",
        "anchor": "hardware-requirements"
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
            "text": "Activepieces es una plataforma de automatización de código abierto que conecta apps mediante flujos y añade agentes de IA y un servidor MCP."
          },
          {
            "type": "plain-terms",
            "text": "Construyes flujos con disparadores y acciones, o describes una tarea a un agente, y se ejecuta en tu propio servidor o en Activepieces Cloud."
          }
        ],
        "items": [
          "El constructor ofrece bucles, ramas, reintentos automáticos, pasos HTTP y de código con paquetes npm, y flujos con control de versiones.",
          "Las integraciones se llaman pieces; el README dice que también están disponibles como servidores MCP para clientes como Claude Desktop y Cursor.",
          "Las partes de IA son los agentes, los flujos creados por chat y los pasos escritos por IA; los disparadores, las ramas y las integraciones son automatización convencional.",
          "La versión 0.95.0 se publicó el 14 de diciembre de 2026.",
          "El repositorio incluye traducciones de la interfaz al árabe, alemán, español, francés, japonés, neerlandés, portugués, ruso y chino."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Basado en el repositorio, la documentación y la página de precios; no probado en la práctica."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtener Activepieces",
        "content": [
          "**Ejecuta `curl -fsSL https://get.activepieces.com | sh` en la carpeta que elijas; necesita Docker Compose v2 y la app se abre en `http://localhost:8080`.**"
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Sitio web",
            "Enlace": "[activepieces.com](https://www.activepieces.com)"
          },
          {
            "Elemento": "Código fuente",
            "Enlace": "[Activepieces en GitHub](https://github.com/activepieces/activepieces)"
          },
          {
            "Elemento": "Documentación",
            "Enlace": "[Documentación](https://www.activepieces.com/docs)"
          },
          {
            "Elemento": "Guía de instalación",
            "Enlace": "[Autoalojar con Docker Compose](https://www.activepieces.com/docs/install/options/docker-compose)"
          },
          {
            "Elemento": "Precios",
            "Enlace": "[Planes y precios](https://www.activepieces.com/pricing)"
          },
          {
            "Elemento": "Política de privacidad",
            "Enlace": "[Política de privacidad](https://www.activepieces.com/privacy)"
          },
          {
            "Elemento": "Términos del servicio",
            "Enlace": "[Términos del servicio](https://www.activepieces.com/terms)"
          },
          {
            "Elemento": "Opción alojada",
            "Enlace": "[Activepieces Cloud](https://cloud.activepieces.com)"
          }
        ],
        "note": "Hacen falta una terminal, Docker Compose v2 y, en Windows, WSL2. La documentación describe también una vía manual con Docker Compose para quien no quiera pasar un script remoto a la shell. Haz una copia del archivo `.env` generado: sin `AP_ENCRYPTION_KEY` no se pueden descifrar las conexiones guardadas. El script escribe `AP_EDITION=ee` y arranca con el plan Free; las funciones de pago necesitan una licencia."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Atributo",
          "Activepieces"
        ],
        "rows": [
          {
            "Atributo": "Versión",
            "Activepieces": "0.95.0"
          },
          {
            "Atributo": "Última actualización",
            "Activepieces": "31 de diciembre de 2026"
          },
          {
            "Atributo": "Licencia",
            "Activepieces": "Núcleo MIT; funciones enterprise comerciales"
          },
          {
            "Atributo": "Plataforma",
            "Activepieces": "Autoalojado (Docker Compose, Helm) y Cloud"
          },
          {
            "Atributo": "Modelos locales",
            "Activepieces": "Endpoints compatibles con OpenAI, pieza LocalAI"
          },
          {
            "Atributo": "Precio",
            "Activepieces": "Gratis autoalojado; planes de pago desde $20 al mes"
          },
          {
            "Atributo": "Responsable",
            "Activepieces": "Activepieces Inc. (proyecto de código abierto)"
          }
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Cómo instalar Activepieces",
        "content": [
          "**Los pasos siguen la guía de Docker Compose.**"
        ],
        "numberedItems": [
          "Comprueba `docker compose version`; hace falta la versión 2 y en Windows todo se ejecuta dentro de WSL2.",
          "Ejecuta `curl -fsSL https://get.activepieces.com | sh` en la carpeta que prefieras.",
          "Comprueba con `docker compose -p activepieces ps` y `curl http://localhost:8080/api/v1/health` y abre `http://localhost:8080`.",
          "Haz copia del archivo `.env` generado.",
          "Para un modelo: Platform admin, AI Center, Providers y añade Other (OpenAI Compatible) con tu URL base (mira abajo la condición del plan)."
        ]
      },
      "whatIs": {
        "id": "what-is-activepieces",
        "title": "Qué hace Activepieces",
        "content": [
          "**Activepieces ejecuta automatizaciones llamadas flujos que conectan apps mediante disparadores y acciones, y añade agentes de IA encima.** El constructor lista bucles, ramas, reintentos automáticos y pasos HTTP y de código, y cada flujo tiene versiones.",
          "A un agente se le encarga la tarea en lenguaje natural, llama a las acciones de las integraciones como herramientas y puede consultar archivos o tablas subidos. Según la documentación, puede tratar la misma entrada de forma distinta en cada ejecución, a diferencia de un flujo.",
          "El chat construye un flujo a partir de una descripción, y cada paso se puede editar a mano antes de publicar. Un servidor MCP permite que clientes como Claude, ChatGPT o Cursor ejecuten herramientas en tu plataforma; los administradores pueden desactivar grupos de herramientas.",
          "**No todo es IA:** los disparadores, las programaciones, los webhooks, las ramas, los bucles, los reintentos y las propias integraciones son automatización convencional y no necesitan un modelo."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Configurar un modelo local",
        "content": [
          "**Activepieces no incluye ningún modelo; tú lo apuntas a uno.** Hay dos vías documentadas, con condiciones distintas."
        ],
        "columns": [
          "Ajuste",
          "Finalidad"
        ],
        "rows": [
          {
            "Ajuste": "Other (OpenAI Compatible)",
            "Finalidad": "Proveedor de administración para cualquier endpoint estilo OpenAI; la documentación cita Ollama y LM Studio"
          },
          {
            "Ajuste": "Condición del plan",
            "Finalidad": "La página de precios lista claves de IA propias desde Plus, no en Free"
          },
          {
            "Ajuste": "Pieza LocalAI",
            "Finalidad": "Pieza comunitaria; URL del servidor como `http://localhost:8080/v1`"
          },
          {
            "Ajuste": "IDs de modelo",
            "Finalidad": "Se escriben a mano en las claves compatibles con OpenAI"
          },
          {
            "Ajuste": "`AP_SSRF_ALLOW_LIST`",
            "Finalidad": "Doc.: las direcciones privadas y de loopback se bloquean salvo que estén permitidas"
          },
          {
            "Ajuste": "Página Capabilities",
            "Finalidad": "Doc.: embeddings y búsqueda web no se configuran en Community Edition"
          }
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware",
        "content": [
          "**La plataforma es ligera; un modelo local necesita memoria aparte.**"
        ],
        "items": [
          "**Servidor:** al menos 2 vCPU y 4 GB de RAM según la guía de Docker Compose.",
          "**Software:** Docker Compose v2; WSL2 en Windows.",
          "**Puerto:** 8080 por defecto; usa `--port` si está ocupado."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Ejemplos de uso",
        "items": [
          "**Crear un flujo por chat.** Describe la automatización y ajusta los pasos antes de publicar.",
          "**Encargar a un agente.** Dale una tarea en lenguaje natural y las integraciones que puede usar.",
          "**Exponer herramientas por MCP.** Conecta Claude, ChatGPT o Cursor; los administradores pueden desactivar grupos."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores comunes",
        "items": [
          "**Perder `.env`.** Sin `AP_ENCRYPTION_KEY` no se descifran las conexiones guardadas.",
          "**Usar el antiguo `docker-compose`.** La guía dice que no funciona.",
          "**Secretos vacíos en instalación manual.** Sin `openssl`, `tools/deploy.sh` informa éxito pero deja valores vacíos.",
          "**Modelo local inaccesible.** Según la documentación, las direcciones privadas y de loopback se bloquean salvo que estén en `AP_SSRF_ALLOW_LIST`."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y límites",
        "content": [
          "**Autoalojar mantiene los datos de los flujos en tu servidor solo si los modelos y servicios que conectas también son locales.**"
        ],
        "items": [
          "Los proveedores de modelos en la nube que añadas (la guía de administración lista Anthropic, OpenAI, Google Gemini y otros) reciben los prompts que envían tus flujos y agentes.",
          "Cada pieza que llama a un servicio externo, como una hoja de cálculo o una herramienta de chat, le envía datos por diseño.",
          "La página de telemetría del fabricante dice que la analítica de producto viene activada por defecto, se puede desactivar en la administración de la plataforma o con `AP_TELEMETRY_ENABLED=false`, y no recoge información personal.",
          "La misma página dice que las instancias con licencia envían además una instantánea diaria de la forma del despliegue, con su propio interruptor.",
          "La política de privacidad nombra Google Analytics, Intercom, Mixpanel y Userback entre las herramientas usadas en el sitio web y los servicios.",
          "La documentación de variables de entorno lista `UNSANDBOXED` como modo de ejecución por defecto y `UNRESTRICTED` como modo de red por defecto. El script de instalación (leído el 23 de diciembre de 2026) establece `AP_EXECUTION_MODE=SANDBOX_CODE_ONLY` pero no el modo de red, así que el código de los flujos alcanza todo lo que alcanza el worker salvo que configures `AP_NETWORK_MODE=STRICT`.",
          "Comprueba tus derechos antes de enviar datos personales de terceros a un modelo."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Activepieces frente a las alternativas",
        "content": [
          "Estas herramientas también crean automatizaciones o flujos de IA en tu propio servidor."
        ],
        "columns": [
          "Herramienta",
          "Elígela si",
          "Precio"
        ],
        "rows": [
          {
            "Herramienta": "Activepieces",
            "Elígela si": "Quieres una herramienta de automatización con núcleo MIT, agentes y MCP",
            "Precio": "Gratis autoalojada, planes de pago"
          },
          {
            "Herramienta": "[n8n](/es/power-local-llm/n8n-review)",
            "Elígela si": "Quieres una herramienta visual de flujos con nodos LLM nativos",
            "Precio": "Freemium, licencia fair-code"
          },
          {
            "Herramienta": "[Dify](/es/power-local-llm/dify-ai-workflow-builder-review)",
            "Elígela si": "Quieres crear apps LLM con RAG y agentes",
            "Precio": "Freemium"
          },
          {
            "Herramienta": "[Flowise](/es/power-local-llm/flowise-ai-visual-workflow-builder-review)",
            "Elígela si": "Quieres un constructor visual de cadenas LLM y agentes",
            "Precio": "Freemium, Apache 2.0"
          },
          {
            "Herramienta": "[Langflow](/es/power-local-llm/langflow-visual-ai-orchestration-review)",
            "Elígela si": "Quieres orquestación visual con componentes RAG",
            "Precio": "Gratis, MIT"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Es gratis Activepieces?",
            "a": "La Community Edition tiene licencia MIT y se puede autoalojar gratis. La página de precios lista Free a $0 con 1000 créditos al mes, Plus a $20 al mes y Team a $200 al mes; según la documentación, todos los planes están disponibles autoalojados."
          },
          {
            "q": "¿Es todo código abierto?",
            "a": "No. El archivo de licencia cubre con MIT todo lo que está fuera de las carpetas enterprise; según la documentación, las funciones enterprise en una instancia autoalojada requieren una licencia de Activepieces."
          },
          {
            "q": "¿Qué idiomas tiene la interfaz?",
            "a": "El repositorio incluye traducciones al árabe, alemán, español, francés, japonés, neerlandés, portugués, ruso y chino. No hay archivo en coreano, así que los lectores coreanos ven la interfaz en inglés."
          },
          {
            "q": "¿Tiene API o servidor MCP?",
            "a": "Sí. La documentación incluye una referencia de la API REST y una página del servidor MCP donde los administradores eligen qué herramientas pueden usar los clientes de IA conectados."
          },
          {
            "q": "¿Qué hardware necesita?",
            "a": "La guía de Docker Compose pide al menos 2 vCPU y 4 GB de RAM, sin contar ningún modelo. Un modelo local necesita su propia memoria además."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "Activepieces encaja con equipos que quieren automatización autoalojada con núcleo MIT, donde los agentes y MCP complementan integraciones convencionales, y que se manejan con Docker.",
          "Las reservas: no incluye ningún modelo, la compatibilidad con modelos locales depende del plan y la edición, las funciones enterprise requieren licencia y el código de los flujos alcanza la red del worker salvo que se active el modo de red estricto."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[GitHub](https://github.com/activepieces/activepieces) — README, licencia y versiones.",
          "[Guía de autoalojamiento](https://www.activepieces.com/docs/install/options/docker-compose) — comando de instalación y requisitos.",
          "[Proveedores y claves](https://www.activepieces.com/docs/admin-guide/guides/setup-ai-providers) — proveedor compatible con OpenAI.",
          "[Agentes](https://www.activepieces.com/docs/agents/overview) — qué hacen los agentes.",
          "[Telemetría](https://www.activepieces.com/docs/install/configure-operate/telemetry) — qué se recoge y cómo desactivarlo.",
          "[Precios](https://www.activepieces.com/pricing) — planes, precios y claves de IA.",
          "[Términos del servicio](https://www.activepieces.com/terms) — empresa y ley aplicable.",
          "[Política de privacidad](https://www.activepieces.com/privacy) — herramientas y tratamiento de datos."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de n8n](/es/power-local-llm/n8n-review) — otra herramienta de flujos autoalojable con nodos LLM.",
          "[Reseña de Dify](/es/power-local-llm/dify-ai-workflow-builder-review) — constructor de apps LLM con RAG y agentes.",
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
    "heroImage": "/images/activepieces-review-hero-fr.webp",
    "title": "Activepieces Review : des flux auto-hébergés en outils MCP",
    "seoTitle": "Activepieces Review : des flux auto-hébergés en outils MCP",
    "intro": "Activepieces est une plateforme open source d’automatisation de workflows avec des agents IA, un chat qui construit des flux et un serveur MCP. Vous pouvez l’héberger vous-même avec Docker Compose et connecter un modèle local via un point d’accès compatible OpenAI. Cet article couvre l’installation, la configuration du modèle local, ce qui relève de l’IA ou non, le flux de données et les alternatives.",
    "metaDescription": "Activepieces Review : automatisation au cœur MIT à héberger soi-même, dont les intégrations servent aussi de serveurs MCP. Installation et modèles.",
    "twitterDescription": "Activepieces Review : automatisation auto-hébergée avec agents IA, intégrations utilisables en MCP et modèle local.",
    "audience": "Équipes et auto-hébergeurs qui veulent automatiser le travail entre applications, savent utiliser Docker et doivent savoir quelles parties utilisent l’IA et ce qui reste en local.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "activepieces review",
    "targetKeywords": [
      "test activepieces",
      "activepieces auto-hébergé",
      "activepieces ollama",
      "alternative open source à zapier",
      "automatisation de workflows ia"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Activepieces est une plateforme d’automatisation à héberger soi-même, au cœur sous licence MIT, dont les intégrations sont aussi disponibles comme serveurs MCP pour Claude Desktop, Cursor et d’autres, selon son README.** Elle ajoute des agents IA et un chat qui construit des flux ; aucun modèle n’est fourni, l’inférence ne reste donc locale que si vous en branchez un local.",
    "quickAnswerTop": {
      "fr": {
        "question": "Activepieces peut-il utiliser un modèle local ?",
        "answer": "Oui, sous conditions. Le guide d’administration indique que son fournisseur Other (OpenAI Compatible) fonctionne avec des modèles auto-hébergés comme Ollama et LM Studio, mais la page des tarifs liste les clés IA personnelles à partir de l’offre Plus et non en Free ; une pièce communautaire nommée LocalAI dialogue en revanche avec un serveur LocalAI.",
        "bullets": [
          "Le noyau est sous licence MIT ; les fonctions entreprise relèvent d’une licence commerciale distincte.",
          "Une seule commande l’installe avec Docker Compose ; une voie manuelle est aussi documentée.",
          "L’analyse d’usage du produit est activée par défaut et peut être désactivée, selon la documentation de l’éditeur."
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
        "label": "Obtenir Activepieces",
        "anchor": "get-it"
      },
      {
        "label": "En un coup d’œil",
        "anchor": "at-a-glance"
      },
      {
        "label": "Installer Activepieces",
        "anchor": "setup"
      },
      {
        "label": "Ce qu’il fait",
        "anchor": "what-is-activepieces"
      },
      {
        "label": "Configurer un modèle local",
        "anchor": "local-setup"
      },
      {
        "label": "Configuration matérielle",
        "anchor": "hardware-requirements"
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
            "text": "Activepieces est une plateforme d’automatisation open source qui relie des applications par des flux et ajoute des agents IA et un serveur MCP."
          },
          {
            "type": "plain-terms",
            "text": "Vous construisez des flux avec des déclencheurs et des actions, ou vous décrivez une tâche à un agent ; le tout tourne sur votre serveur ou sur Activepieces Cloud."
          }
        ],
        "items": [
          "Le constructeur propose des boucles, des branches, des nouvelles tentatives automatiques, des étapes HTTP et de code avec paquets npm, et des flux versionnés.",
          "Les intégrations s’appellent des pieces ; le README précise qu’elles sont aussi disponibles comme serveurs MCP pour des clients tels que Claude Desktop et Cursor.",
          "Les parties IA sont les agents, les flux construits par chat et les étapes rédigées par l’IA ; les déclencheurs, branches et intégrations relèvent de l’automatisation classique.",
          "La version 0.95.0 est sortie le 14 décembre 2026.",
          "Le dépôt contient des traductions de l’interface en arabe, allemand, espagnol, français, japonais, néerlandais, portugais, russe et chinois."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "D’après le dépôt, la documentation et la page des tarifs ; non testé en pratique."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir Activepieces",
        "content": [
          "**Exécutez `curl -fsSL https://get.activepieces.com | sh` dans le dossier de votre choix ; il faut Docker Compose v2 et l’application s’ouvre sur `http://localhost:8080`.**"
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Site web",
            "Lien": "[activepieces.com](https://www.activepieces.com)"
          },
          {
            "Élément": "Code source",
            "Lien": "[Activepieces sur GitHub](https://github.com/activepieces/activepieces)"
          },
          {
            "Élément": "Documentation",
            "Lien": "[Documentation](https://www.activepieces.com/docs)"
          },
          {
            "Élément": "Guide d’installation",
            "Lien": "[Auto-héberger avec Docker Compose](https://www.activepieces.com/docs/install/options/docker-compose)"
          },
          {
            "Élément": "Tarifs",
            "Lien": "[Offres et tarifs](https://www.activepieces.com/pricing)"
          },
          {
            "Élément": "Politique de confidentialité",
            "Lien": "[Politique de confidentialité](https://www.activepieces.com/privacy)"
          },
          {
            "Élément": "Conditions d’utilisation",
            "Lien": "[Conditions d’utilisation](https://www.activepieces.com/terms)"
          },
          {
            "Élément": "Option hébergée",
            "Lien": "[Activepieces Cloud](https://cloud.activepieces.com)"
          }
        ],
        "note": "Il faut un terminal, Docker Compose v2 et, sous Windows, WSL2. La documentation décrit aussi une voie manuelle avec Docker Compose pour ceux qui ne veulent pas passer un script distant au shell. Sauvegardez le fichier `.env` généré : sans `AP_ENCRYPTION_KEY`, les connexions enregistrées ne peuvent pas être déchiffrées. Le script écrit `AP_EDITION=ee` et démarre sur l’offre Free ; les fonctions payantes exigent une licence."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En un coup d’œil",
        "columns": [
          "Attribut",
          "Activepieces"
        ],
        "rows": [
          {
            "Attribut": "Version",
            "Activepieces": "0.95.0"
          },
          {
            "Attribut": "Dernière mise à jour",
            "Activepieces": "31 décembre 2026"
          },
          {
            "Attribut": "Licence",
            "Activepieces": "Noyau MIT ; fonctions entreprise commerciales"
          },
          {
            "Attribut": "Plateforme",
            "Activepieces": "Auto-hébergé (Docker Compose, Helm) et Cloud"
          },
          {
            "Attribut": "Modèles locaux",
            "Activepieces": "Points d’accès compatibles OpenAI, pièce LocalAI"
          },
          {
            "Attribut": "Prix",
            "Activepieces": "Gratuit en auto-hébergement ; offres payantes dès $20 par mois"
          },
          {
            "Attribut": "Éditeur",
            "Activepieces": "Activepieces Inc. (projet open source)"
          }
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Installer Activepieces",
        "content": [
          "**Les étapes suivent le guide Docker Compose.**"
        ],
        "numberedItems": [
          "Vérifiez `docker compose version` ; la version 2 est requise, et sous Windows tout se fait dans WSL2.",
          "Lancez `curl -fsSL https://get.activepieces.com | sh` dans le dossier voulu.",
          "Contrôlez avec `docker compose -p activepieces ps` et `curl http://localhost:8080/api/v1/health`, puis ouvrez `http://localhost:8080`.",
          "Sauvegardez le fichier `.env` généré.",
          "Pour un modèle : Platform admin, AI Center, Providers, puis Other (OpenAI Compatible) avec votre URL de base (voir la condition d’offre ci-dessous)."
        ]
      },
      "whatIs": {
        "id": "what-is-activepieces",
        "title": "Ce que fait Activepieces",
        "content": [
          "**Activepieces exécute des automatisations appelées flux, qui relient des applications par des déclencheurs et des actions, et superpose des agents IA.** Le constructeur liste des boucles, des branches, des nouvelles tentatives automatiques et des étapes HTTP et de code ; chaque flux est versionné.",
          "On confie une tâche à un agent en langage courant ; il appelle les actions des intégrations comme outils et peut consulter des fichiers ou des tables téléversés. Selon la documentation, il peut traiter la même entrée différemment à chaque exécution, contrairement à un flux.",
          "Le chat construit un flux à partir d’une description, et chaque étape peut être modifiée à la main avant la publication. Un serveur MCP permet à des clients comme Claude, ChatGPT ou Cursor d’exécuter des outils sur votre plateforme ; les administrateurs peuvent désactiver des groupes d’outils.",
          "**Tout n’est pas de l’IA :** les déclencheurs, planifications, webhooks, branches, boucles, nouvelles tentatives et les intégrations elles-mêmes relèvent de l’automatisation classique et n’exigent aucun modèle."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Configurer un modèle local",
        "content": [
          "**Activepieces n’embarque aucun modèle ; vous le pointez vers un modèle.** Deux voies sont documentées, avec des conditions différentes."
        ],
        "columns": [
          "Réglage",
          "Rôle"
        ],
        "rows": [
          {
            "Réglage": "Other (OpenAI Compatible)",
            "Rôle": "Fournisseur d’administration pour tout point d’accès de type OpenAI ; la doc cite Ollama et LM Studio"
          },
          {
            "Réglage": "Condition d’offre",
            "Rôle": "La page des tarifs liste les clés IA personnelles dès Plus, pas en Free"
          },
          {
            "Réglage": "Pièce LocalAI",
            "Rôle": "Pièce communautaire ; URL du serveur comme `http://localhost:8080/v1`"
          },
          {
            "Réglage": "Identifiants de modèle",
            "Rôle": "À saisir à la main pour les clés compatibles OpenAI"
          },
          {
            "Réglage": "`AP_SSRF_ALLOW_LIST`",
            "Rôle": "Doc : les adresses privées et de bouclage sont bloquées sauf autorisation"
          },
          {
            "Réglage": "Page Capabilities",
            "Rôle": "Doc : embeddings et recherche web ne se configurent pas en Community Edition"
          }
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Configuration matérielle",
        "content": [
          "**La plateforme est légère ; un modèle local demande sa propre mémoire en plus.**"
        ],
        "items": [
          "**Serveur :** au moins 2 vCPU et 4 Go de RAM selon le guide Docker Compose.",
          "**Logiciel :** Docker Compose v2 ; WSL2 sous Windows.",
          "**Port :** 8080 par défaut ; utilisez `--port` s’il est pris."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemples d’utilisation",
        "items": [
          "**Créer un flux par chat.** Décrivez l’automatisation puis ajustez les étapes avant publication.",
          "**Briefer un agent.** Donnez-lui une tâche en langage courant et les intégrations autorisées.",
          "**Exposer des outils en MCP.** Connectez Claude, ChatGPT ou Cursor ; les administrateurs peuvent couper des groupes d’outils."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs fréquentes",
        "items": [
          "**Perdre `.env`.** Sans `AP_ENCRYPTION_KEY`, les connexions enregistrées ne se déchiffrent plus.",
          "**Utiliser l’ancien `docker-compose`.** Selon le guide, il ne fonctionne pas.",
          "**Secrets vides en installation manuelle.** Sans `openssl`, `tools/deploy.sh` annonce un succès mais laisse des valeurs vides.",
          "**Modèle local injoignable.** Selon la documentation, les adresses privées et de bouclage sont bloquées hors `AP_SSRF_ALLOW_LIST`."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et limites",
        "content": [
          "**L’auto-hébergement garde les données des flux sur votre serveur seulement si les modèles et services connectés sont eux aussi locaux.**"
        ],
        "items": [
          "Les fournisseurs de modèles cloud que vous ajoutez (le guide d’administration cite Anthropic, OpenAI, Google Gemini et d’autres) reçoivent les prompts envoyés par vos flux et agents.",
          "Chaque pièce qui appelle un service externe, comme un tableur ou un outil de chat, lui envoie des données par conception.",
          "La page de télémétrie de l’éditeur indique que l’analyse d’usage du produit est activée par défaut, peut être désactivée dans l’administration de la plateforme ou avec `AP_TELEMETRY_ENABLED=false`, et ne collecte pas d’informations personnelles.",
          "La même page indique que les instances sous licence envoient aussi un instantané quotidien de la forme du déploiement, avec son propre interrupteur.",
          "La politique de confidentialité cite Google Analytics, Intercom, Mixpanel et Userback parmi les outils utilisés sur le site et les services.",
          "La documentation des variables d’environnement indique `UNSANDBOXED` comme mode d’exécution par défaut et `UNRESTRICTED` comme mode réseau par défaut. Le script d’installation (lu le 23 décembre 2026) définit `AP_EXECUTION_MODE=SANDBOX_CODE_ONLY` mais pas le mode réseau ; le code des flux atteint donc tout ce que le worker atteint, sauf si vous réglez `AP_NETWORK_MODE=STRICT`.",
          "Vérifiez vos droits avant d’envoyer les données personnelles de tiers à un modèle."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Activepieces face aux alternatives",
        "content": [
          "Ces outils construisent eux aussi des automatisations ou des workflows IA sur votre propre serveur."
        ],
        "columns": [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        "rows": [
          {
            "Outil": "Activepieces",
            "À choisir si": "Vous voulez un outil d’automatisation au noyau MIT avec agents et MCP",
            "Prix": "Gratuit en auto-hébergement, offres payantes"
          },
          {
            "Outil": "[n8n](/fr/power-local-llm/n8n-review)",
            "À choisir si": "Vous voulez un outil de workflows visuel avec nœuds LLM natifs",
            "Prix": "Freemium, licence fair-code"
          },
          {
            "Outil": "[Dify](/fr/power-local-llm/dify-ai-workflow-builder-review)",
            "À choisir si": "Vous voulez créer des applications LLM avec RAG et agents",
            "Prix": "Freemium"
          },
          {
            "Outil": "[Flowise](/fr/power-local-llm/flowise-ai-visual-workflow-builder-review)",
            "À choisir si": "Vous voulez un constructeur visuel de chaînes LLM et d’agents",
            "Prix": "Freemium, Apache 2.0"
          },
          {
            "Outil": "[Langflow](/fr/power-local-llm/langflow-visual-ai-orchestration-review)",
            "À choisir si": "Vous voulez une orchestration visuelle avec composants RAG",
            "Prix": "Gratuit, MIT"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Activepieces est-il gratuit ?",
            "a": "La Community Edition est sous licence MIT et peut être auto-hébergée gratuitement. La page des tarifs liste Free à $0 avec 1 000 crédits par mois, Plus à $20 par mois et Team à $200 par mois ; selon la documentation, toutes les offres sont disponibles en auto-hébergement."
          },
          {
            "q": "Tout est-il open source ?",
            "a": "Non. Le fichier de licence place sous MIT tout ce qui est hors des dossiers entreprise ; selon la documentation, les fonctions entreprise d’une instance auto-hébergée exigent une licence Activepieces."
          },
          {
            "q": "Quelles langues pour l’interface ?",
            "a": "Le dépôt fournit des traductions en arabe, allemand, espagnol, français, japonais, néerlandais, portugais, russe et chinois. Il n’y a pas de fichier coréen : les lecteurs coréens obtiennent l’interface en anglais."
          },
          {
            "q": "Y a-t-il une API ou un serveur MCP ?",
            "a": "Oui. La documentation comprend une référence de l’API REST et une page du serveur MCP où les administrateurs choisissent les outils que les clients IA connectés peuvent utiliser."
          },
          {
            "q": "De quel matériel a-t-il besoin ?",
            "a": "Le guide Docker Compose demande au moins 2 vCPU et 4 Go de RAM, hors modèle. Un modèle local demande sa propre mémoire en plus."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Activepieces convient aux équipes qui veulent une automatisation auto-hébergée au noyau MIT, où agents et MCP complètent des intégrations classiques, et qui sont à l’aise avec Docker.",
          "Les réserves : aucun modèle n’est fourni, la prise en charge des modèles locaux dépend de l’offre et de l’édition, les fonctions entreprise exigent une licence et le code des flux atteint le réseau du worker tant que le mode réseau strict n’est pas activé."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[GitHub](https://github.com/activepieces/activepieces) — README, licence et versions.",
          "[Guide d’auto-hébergement](https://www.activepieces.com/docs/install/options/docker-compose) — commande d’installation et prérequis.",
          "[Fournisseurs et clés](https://www.activepieces.com/docs/admin-guide/guides/setup-ai-providers) — fournisseur compatible OpenAI.",
          "[Agents](https://www.activepieces.com/docs/agents/overview) — ce que font les agents.",
          "[Télémétrie](https://www.activepieces.com/docs/install/configure-operate/telemetry) — ce qui est collecté et comment s’y opposer.",
          "[Tarifs](https://www.activepieces.com/pricing) — offres, prix et clés IA.",
          "[Conditions d’utilisation](https://www.activepieces.com/terms) — société et droit applicable.",
          "[Politique de confidentialité](https://www.activepieces.com/privacy) — outils et traitement des données."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[n8n Review](/fr/power-local-llm/n8n-review) — un autre outil de workflows auto-hébergeable avec nœuds LLM.",
          "[Dify Review](/fr/power-local-llm/dify-ai-workflow-builder-review) — constructeur d’applications LLM avec RAG et agents.",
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
    "heroImage": "/images/activepieces-review-hero-ja.webp",
    "title": "Activepiecesレビュー：MCPツールにもなる自動化基盤",
    "seoTitle": "Activepiecesレビュー：MCPツールにもなる自動化基盤",
    "intro": "Activepiecesは、AIエージェント、フローを作るチャット、MCPサーバーを備えたオープンソースのワークフロー自動化基盤です。Docker Composeで自分で運用でき、OpenAI互換のエンドポイント経由でローカルモデルにつなげます。このレビューでは、導入方法、ローカルモデルの設定、AIとそうでない部分の違い、データの流れ、比較対象を整理します。",
    "metaDescription": "Activepiecesレビュー：MITコアの自動化基盤をセルフホスト。連携機能はMCPサーバーとしても使えます。導入、ローカルモデル、料金。",
    "twitterDescription": "Activepiecesレビュー：AIエージェント搭載のセルフホスト自動化。連携はMCPツールに。ローカルモデル接続も解説。",
    "audience": "アプリ間の作業を自動化したく、Dockerを使えて、どの部分がAIを使い何がローカルに残るかを知りたいチームやセルフホスト利用者向けです。",
    "readTime": "5分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "activepieces review",
    "targetKeywords": [
      "activepieces レビュー",
      "activepieces セルフホスト",
      "activepieces ollama",
      "zapier オープンソース 代替",
      "ai ワークフロー自動化"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Activepiecesは、MITライセンスのコアを持つセルフホスト可能な自動化基盤で、READMEによると連携機能はClaude DesktopやCursorなどのMCPサーバーとしても使えます。**AIエージェントとフローを作るチャットも備えます。モデルは同梱されないため、推論がローカルになるのはローカルモデルをつないだ場合だけです。",
    "quickAnswerTop": {
      "ja": {
        "question": "Activepiecesでローカルモデルは使えますか？",
        "answer": "条件付きで使えます。管理ガイドによると、Other (OpenAI Compatible) プロバイダーはOllamaやLM Studioなどのセルフホストモデルに対応しますが、料金ページでは自前のAIキーはPlusプランからで、Freeには含まれません。コミュニティ製のLocalAIピースは、代わりにLocalAIサーバーと通信します。",
        "bullets": [
          "コアはMITライセンスで、エンタープライズ機能は別の商用ライセンスです。",
          "Docker Composeで1コマンドで導入でき、手動手順も文書化されています。",
          "ベンダーのドキュメントによると、製品分析は初期設定でオンですが無効にできます。"
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "簡潔な回答",
        "anchor": "quick-answer"
      },
      {
        "label": "Activepiecesの入手",
        "anchor": "get-it"
      },
      {
        "label": "一目でわかる要点",
        "anchor": "at-a-glance"
      },
      {
        "label": "Activepiecesの導入手順",
        "anchor": "setup"
      },
      {
        "label": "主な機能",
        "anchor": "what-is-activepieces"
      },
      {
        "label": "ローカルモデルの設定",
        "anchor": "local-setup"
      },
      {
        "label": "必要なハードウェア",
        "anchor": "hardware-requirements"
      },
      {
        "label": "使い方の例",
        "anchor": "usage-examples"
      },
      {
        "label": "よくある間違い",
        "anchor": "common-mistakes"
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
            "text": "Activepiecesは、フローでアプリをつなぎ、AIエージェントとMCPサーバーを加えたオープンソースの自動化基盤です。"
          },
          {
            "type": "plain-terms",
            "text": "トリガーとアクションでフローを組むか、エージェントに仕事を説明すると、自分のサーバーまたはActivepieces Cloudで動きます。"
          }
        ],
        "items": [
          "ビルダーにはループ、分岐、自動リトライ、HTTPステップ、npmパッケージ対応のコードステップ、バージョン管理されたフローがあります。",
          "連携先はピース（piece）と呼ばれ、READMEによるとClaude DesktopやCursorなどのクライアント向けにMCPサーバーとしても使えます。",
          "AIの部分はエージェント、チャットで作るフロー、AIが書くステップで、トリガー、分岐、連携は通常の自動化です。",
          "バージョン0.95.0は2026年12月14日に公開されました。",
          "リポジトリにはアラビア語、ドイツ語、スペイン語、フランス語、日本語、オランダ語、ポルトガル語、ロシア語、中国語の画面翻訳が含まれます。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "リポジトリ、ドキュメント、料金ページに基づく内容で、実機テストはしていません。"
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Activepiecesの入手",
        "content": [
          "**好きなフォルダーで `curl -fsSL https://get.activepieces.com | sh` を実行します。Docker Compose v2が必要で、アプリは `http://localhost:8080` で開きます。**"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "リンク": "[activepieces.com](https://www.activepieces.com)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[GitHubのActivepieces](https://github.com/activepieces/activepieces)"
          },
          {
            "項目": "ドキュメント",
            "リンク": "[ドキュメント](https://www.activepieces.com/docs)"
          },
          {
            "項目": "インストールガイド",
            "リンク": "[Docker Composeでセルフホスト](https://www.activepieces.com/docs/install/options/docker-compose)"
          },
          {
            "項目": "料金",
            "リンク": "[プランと料金](https://www.activepieces.com/pricing)"
          },
          {
            "項目": "プライバシーポリシー",
            "リンク": "[プライバシーポリシー](https://www.activepieces.com/privacy)"
          },
          {
            "項目": "利用規約",
            "リンク": "[利用規約](https://www.activepieces.com/terms)"
          },
          {
            "項目": "ホスト版",
            "リンク": "[Activepieces Cloud](https://cloud.activepieces.com)"
          }
        ],
        "note": "ターミナルとDocker Compose v2が必要で、WindowsではWSL2も必要です。リモートのスクリプトをシェルに渡したくない人向けに、手動のDocker Compose手順もドキュメントにあります。生成された `.env` ファイルは必ずバックアップしてください。`AP_ENCRYPTION_KEY` がないと、保存済みの接続情報を復号できません。スクリプトは `AP_EDITION=ee` を書き込み、Freeプランで起動します。有料機能にはライセンスが必要です。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "一目でわかる要点",
        "columns": [
          "項目",
          "Activepieces"
        ],
        "rows": [
          {
            "項目": "バージョン",
            "Activepieces": "0.95.0"
          },
          {
            "項目": "最終更新",
            "Activepieces": "2026年12月31日"
          },
          {
            "項目": "ライセンス",
            "Activepieces": "コアはMIT、エンタープライズ機能は商用"
          },
          {
            "項目": "対応",
            "Activepieces": "セルフホスト（Docker Compose、Helm）とCloud"
          },
          {
            "項目": "ローカルモデル",
            "Activepieces": "OpenAI互換エンドポイント、LocalAIピース"
          },
          {
            "項目": "料金",
            "Activepieces": "自己ホストは無料、有料プランは月$20から"
          },
          {
            "項目": "提供元",
            "Activepieces": "Activepieces Inc.（オープンソースプロジェクト）"
          }
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Activepiecesの導入手順",
        "content": [
          "**手順はDocker Composeガイドに沿っています。**"
        ],
        "numberedItems": [
          "`docker compose version`を確認します。v2が必要で、WindowsではWSL2内で実行します。",
          "設置したいフォルダで`curl -fsSL https://get.activepieces.com | sh`を実行します。",
          "`docker compose -p activepieces ps`と`curl http://localhost:8080/api/v1/health`で確認し、`http://localhost:8080`を開きます。",
          "生成された`.env`ファイルをバックアップします。",
          "モデルはPlatform admin→AI Center→ProvidersでOther (OpenAI Compatible)にベースURLを登録します（下のプラン条件を参照）。"
        ]
      },
      "whatIs": {
        "id": "what-is-activepieces",
        "title": "Activepiecesの主な機能",
        "content": [
          "**Activepiecesは、トリガーとアクションでアプリをつなぐ「フロー」という自動化を実行し、その上にAIエージェントを重ねます。** ビルダーにはループ、分岐、自動リトライ、HTTPとコードのステップがあり、フローはすべてバージョン管理されます。",
          "エージェントには仕事を普通の言葉で伝え、連携のアクションをツールとして呼び出し、アップロードしたファイルや表を参照できます。ドキュメントによると、同じ入力でも実行ごとに処理が変わることがあり、この点がフローと異なります。",
          "チャットは説明からフローを作り、公開前にすべてのステップを手で編集できます。MCPサーバーを使うと、Claude、ChatGPT、Cursorなどのクライアントがプラットフォーム上のツールを実行でき、管理者はツールのグループを無効にできます。",
          "**すべてがAIではありません。** トリガー、スケジュール、Webhook、分岐、ループ、リトライ、連携そのものは従来型の自動化で、モデルを必要としません。"
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "ローカルモデルの設定",
        "content": [
          "**Activepiecesにモデルは同梱されません。接続先を自分で指定します。** 文書化された方法は2つあり、条件が異なります。"
        ],
        "columns": [
          "設定",
          "目的"
        ],
        "rows": [
          {
            "設定": "Other (OpenAI Compatible)",
            "目的": "OpenAI形式のエンドポイント用の管理者向けプロバイダー。ドキュメントはOllamaとLM Studioを挙げる"
          },
          {
            "設定": "プランの条件",
            "目的": "料金ページでは自前のAIキーはPlusから、Freeにはなし"
          },
          {
            "設定": "LocalAIピース",
            "目的": "コミュニティ製。サーバーURLは `http://localhost:8080/v1` など"
          },
          {
            "設定": "モデルID",
            "目的": "OpenAI互換キーでは手入力"
          },
          {
            "設定": "`AP_SSRF_ALLOW_LIST`",
            "目的": "ドキュメント：プライベート/ループバックのアドレスは許可しない限り遮断"
          },
          {
            "設定": "Capabilitiesページ",
            "目的": "ドキュメント：エンベディングとWeb検索の設定はCommunity Editionにない"
          }
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "必要なハードウェア",
        "content": [
          "**基盤自体は軽量です。ローカルモデルには別途メモリが必要です。**"
        ],
        "items": [
          "**サーバー：**Docker Composeガイドによると2 vCPUと4 GB RAM以上。",
          "**ソフトウェア：**Docker Compose v2。WindowsはWSL2。",
          "**ポート：**既定は8080。使用中なら`--port`を指定します。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使い方の例",
        "items": [
          "**チャットでフローを作る。**自動化を説明し、公開前に手順を手直しします。",
          "**エージェントに指示。**自然な言葉で仕事と使える連携を渡します。",
          "**MCPでツール公開。**Claude、ChatGPT、Cursorを接続します。管理者はツール群を無効にできます。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくある間違い",
        "items": [
          "**`.env`をなくす。**`AP_ENCRYPTION_KEY`がないと保存した接続を復号できません。",
          "**古い`docker-compose`を使う。**ガイドによると動きません。",
          "**手動導入でシークレットが空。**`openssl`がないと`tools/deploy.sh`は成功と表示しても値が空のままです。",
          "**ローカルモデルに届かない。**ドキュメントによると、プライベートやループバックのアドレスは`AP_SSRF_ALLOW_LIST`に入れないとブロックされます。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシーと制約",
        "content": [
          "**セルフホストでフローのデータが自分のサーバーに留まるのは、つなぐモデルやサービスもローカルの場合だけです。**"
        ],
        "items": [
          "追加するクラウドのモデル提供元（管理ガイドはAnthropic、OpenAI、Google Geminiなどを挙げています）は、フローやエージェントが送るプロンプトを受け取ります。",
          "スプレッドシートやチャットツールなど外部サービスを呼ぶピースは、仕組み上、そのサービスにデータを送ります。",
          "ベンダーのテレメトリーのページによると、製品分析は初期設定でオンで、プラットフォーム管理画面または `AP_TELEMETRY_ENABLED=false` で無効にでき、個人情報は収集しないとされています。",
          "同じページによると、ライセンス付きのインスタンスは、導入構成の日次スナップショットも送信し、専用のスイッチがあります。",
          "プライバシーポリシーは、ウェブサイトとサービスで使うツールとしてGoogle Analytics、Intercom、Mixpanel、Userbackを挙げています。",
          "環境変数のドキュメントでは、既定の実行モードが `UNSANDBOXED`、既定のネットワークモードが `UNRESTRICTED` と記載されています。インストールスクリプト（2026年12月23日に確認）は `AP_EXECUTION_MODE=SANDBOX_CODE_ONLY` を設定しますがネットワークモードは設定しないため、`AP_NETWORK_MODE=STRICT` を設定しない限り、フロー内のコードはワーカーが到達できるものすべてに届きます。",
          "第三者の個人データをモデルに送る前に、権利関係を確認してください。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Activepiecesと代替ツールの比較",
        "content": [
          "次のツールも、自分のサーバー上で自動化やAIワークフローを構築できます。"
        ],
        "columns": [
          "ツール",
          "向いている場合",
          "料金"
        ],
        "rows": [
          {
            "ツール": "Activepieces",
            "向いている場合": "MITコアでエージェントとMCPを備えた自動化ツールが欲しい",
            "料金": "自己ホスト無料、有料プランあり"
          },
          {
            "ツール": "[n8n](/ja/power-local-llm/n8n-review)",
            "向いている場合": "ネイティブLLMノード付きのビジュアルなワークフローツールが欲しい",
            "料金": "フリーミアム、フェアコード"
          },
          {
            "ツール": "[Dify](/ja/power-local-llm/dify-ai-workflow-builder-review)",
            "向いている場合": "RAGとエージェント付きのLLMアプリを作りたい",
            "料金": "フリーミアム"
          },
          {
            "ツール": "[Flowise](/ja/power-local-llm/flowise-ai-visual-workflow-builder-review)",
            "向いている場合": "LLMチェーンとエージェントのビジュアルビルダーが欲しい",
            "料金": "フリーミアム、Apache 2.0"
          },
          {
            "ツール": "[Langflow](/ja/power-local-llm/langflow-visual-ai-orchestration-review)",
            "向いている場合": "RAGコンポーネント付きのビジュアルなオーケストレーションが欲しい",
            "料金": "無料、MIT"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Activepiecesは無料ですか？",
            "a": "Community EditionはMITライセンスで、無料でセルフホストできます。料金ページにはFreeが$0（月1,000クレジット）、Plusが月$20、Teamが月$200と記載され、ドキュメントによればすべてのプランをセルフホストでも利用できます。"
          },
          {
            "q": "すべてオープンソースですか？",
            "a": "いいえ。ライセンスファイルは、エンタープライズ用フォルダー以外をMITとしています。ドキュメントによると、セルフホスト環境でエンタープライズ機能を使うにはActivepiecesのライセンスが必要です。"
          },
          {
            "q": "画面は日本語で使えますか？",
            "a": "はい。リポジトリには日本語の翻訳ファイルがあり、ほかにアラビア語、ドイツ語、スペイン語、フランス語、オランダ語、ポルトガル語、ロシア語、中国語もあります。韓国語のファイルはないため、韓国語の利用者は英語の画面になります。"
          },
          {
            "q": "APIやMCPサーバーはありますか？",
            "a": "はい。ドキュメントにREST APIのリファレンスと、接続したAIクライアントが使えるツールを管理者が選べるMCPサーバーのページがあります。"
          },
          {
            "q": "必要なハードウェアは？",
            "a": "Docker Composeのガイドは、モデルを除いて2 vCPU以上、RAM 4 GB以上を求めています。ローカルモデルには別にメモリが必要です。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "総評",
        "content": [
          "Activepiecesは、エージェントとMCPを通常の連携への追加機能として使いたい、MITコアのセルフホスト自動化を求めるチームに向きます。Dockerを扱えることが前提です。",
          "留意点：モデルは同梱されず、ローカルモデルへの対応はプランとエディションに左右され、エンタープライズ機能にはライセンスが必要で、厳格なネットワークモードを設定しない限り、フロー内のコードはワーカーのネットワークに到達できます。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "情報源",
        "items": [
          "[GitHub](https://github.com/activepieces/activepieces) — README、ライセンス、リリース。",
          "[セルフホストガイド](https://www.activepieces.com/docs/install/options/docker-compose) — インストールコマンドと要件。",
          "[プロバイダーとキー](https://www.activepieces.com/docs/admin-guide/guides/setup-ai-providers) — OpenAI互換プロバイダー。",
          "[エージェント](https://www.activepieces.com/docs/agents/overview) — エージェントの機能。",
          "[テレメトリー](https://www.activepieces.com/docs/install/configure-operate/telemetry) — 収集内容と無効化の方法。",
          "[料金](https://www.activepieces.com/pricing) — プラン、価格、AIキー。",
          "[利用規約](https://www.activepieces.com/terms) — 事業者と準拠法。",
          "[プライバシーポリシー](https://www.activepieces.com/privacy) — 利用ツールとデータ処理。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[n8nレビュー](/ja/power-local-llm/n8n-review) — LLMノードを備えた、もう一つのセルフホスト可能なワークフローツール。",
          "[Difyレビュー](/ja/power-local-llm/dify-ai-workflow-builder-review) — RAGとエージェント付きのLLMアプリビルダー。",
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
    "heroImage": "/images/activepieces-review-hero-zh.webp",
    "title": "Activepieces 评测：可当 MCP 工具的自托管流程",
    "seoTitle": "Activepieces 评测：可当 MCP 工具的自托管流程",
    "intro": "Activepieces 是一个开源工作流自动化平台，带有 AI 智能体、能生成流程的聊天功能和 MCP 服务器。你可以用 Docker Compose 自行托管，并通过兼容 OpenAI 的端点连接本地模型。本评测涵盖安装、本地模型设置、哪些部分用 AI 哪些不用、数据流向和替代方案。",
    "metaDescription": "Activepieces 评测：自托管 MIT 核心的自动化平台，其集成也可作为 MCP 服务器。安装、本地模型与套餐。",
    "twitterDescription": "Activepieces 评测：带 AI 智能体的自托管自动化，集成可作 MCP 工具，并可接入本地模型。",
    "audience": "想在应用之间自动化工作、会使用 Docker，并需要了解哪些部分用到 AI、哪些数据留在本地的团队和自托管用户。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "activepieces review",
    "targetKeywords": [
      "activepieces 评测",
      "activepieces 自托管",
      "activepieces ollama",
      "zapier 开源替代",
      "ai 工作流自动化"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Activepieces 是一个可自托管、核心为 MIT 许可的自动化平台；据其 README，它的集成也可作为 MCP 服务器供 Claude Desktop、Cursor 等使用。**它还提供 AI 智能体和用对话生成流程的功能；不内置模型，只有接入本地模型，推理才在本地。",
    "quickAnswerTop": {
      "zh": {
        "question": "Activepieces 能使用本地模型吗？",
        "answer": "可以，但有条件。管理指南称其 Other (OpenAI Compatible) 提供方可用于 Ollama、LM Studio 等自托管模型，但价格页把自带 AI 密钥列在 Plus 套餐起，Free 套餐不含；社区的 LocalAI 组件则是与 LocalAI 服务器通信。",
        "bullets": [
          "核心采用 MIT 许可；企业功能受另一份商业许可约束。",
          "一条命令即可用 Docker Compose 安装，文档也给出手动方式。",
          "据厂商文档，产品分析默认开启，可以关闭。"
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
        "label": "获取 Activepieces",
        "anchor": "get-it"
      },
      {
        "label": "一览",
        "anchor": "at-a-glance"
      },
      {
        "label": "如何安装 Activepieces",
        "anchor": "setup"
      },
      {
        "label": "主要功能",
        "anchor": "what-is-activepieces"
      },
      {
        "label": "本地模型设置",
        "anchor": "local-setup"
      },
      {
        "label": "硬件要求",
        "anchor": "hardware-requirements"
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
            "text": "Activepieces 是一个开源自动化平台，通过流程连接各类应用，并加入 AI 智能体和 MCP 服务器。"
          },
          {
            "type": "plain-terms",
            "text": "你用触发器和动作搭建流程，或向智能体描述任务，可运行在自己的服务器或 Activepieces Cloud 上。"
          }
        ],
        "items": [
          "构建器提供循环、分支、自动重试、HTTP 和支持 npm 包的代码步骤，以及带版本的流程。",
          "集成称为 piece；README 称它们也可作为 MCP 服务器供 Claude Desktop、Cursor 等客户端使用。",
          "AI 部分是智能体、聊天生成的流程和 AI 编写的步骤；触发器、分支和集成属于常规自动化。",
          "0.95.0 版于 2026 年 12 月 14 日发布。",
          "仓库包含阿拉伯语、德语、西班牙语、法语、日语、荷兰语、葡萄牙语、俄语和中文的界面翻译。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "依据仓库、文档和价格页面，未做实际测试。"
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取 Activepieces",
        "content": [
          "**在任意文件夹运行 `curl -fsSL https://get.activepieces.com | sh`；需要 Docker Compose v2，应用在 `http://localhost:8080` 打开。**"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "官网",
            "链接": "[activepieces.com](https://www.activepieces.com)"
          },
          {
            "项目": "源代码",
            "链接": "[GitHub 上的 Activepieces](https://github.com/activepieces/activepieces)"
          },
          {
            "项目": "文档",
            "链接": "[文档](https://www.activepieces.com/docs)"
          },
          {
            "项目": "安装指南",
            "链接": "[用 Docker Compose 自托管](https://www.activepieces.com/docs/install/options/docker-compose)"
          },
          {
            "项目": "价格",
            "链接": "[套餐与价格](https://www.activepieces.com/pricing)"
          },
          {
            "项目": "隐私政策",
            "链接": "[隐私政策](https://www.activepieces.com/privacy)"
          },
          {
            "项目": "服务条款",
            "链接": "[服务条款](https://www.activepieces.com/terms)"
          },
          {
            "项目": "托管版",
            "链接": "[Activepieces Cloud](https://cloud.activepieces.com)"
          }
        ],
        "note": "需要终端和 Docker Compose v2，Windows 上还需要 WSL2。文档也介绍了手动的 Docker Compose 方式，适合不想把远程脚本直接交给 shell 执行的用户。请备份生成的 `.env` 文件：没有 `AP_ENCRYPTION_KEY`，已保存的连接无法解密。脚本会写入 `AP_EDITION=ee` 并以 Free 套餐启动；付费功能需要许可证。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "一览",
        "columns": [
          "属性",
          "Activepieces"
        ],
        "rows": [
          {
            "属性": "版本",
            "Activepieces": "0.95.0"
          },
          {
            "属性": "最近更新",
            "Activepieces": "2026 年 12 月 31 日"
          },
          {
            "属性": "许可证",
            "Activepieces": "核心 MIT；企业功能为商业许可"
          },
          {
            "属性": "平台",
            "Activepieces": "自托管（Docker Compose、Helm）和 Cloud"
          },
          {
            "属性": "本地模型",
            "Activepieces": "兼容 OpenAI 的端点、LocalAI 组件"
          },
          {
            "属性": "价格",
            "Activepieces": "自托管免费；付费套餐每月 $20 起"
          },
          {
            "属性": "开发方",
            "Activepieces": "Activepieces Inc.（开源项目）"
          }
        ]
      },
      "setup": {
        "id": "setup",
        "title": "如何安装 Activepieces",
        "content": [
          "**步骤依据 Docker Compose 指南。**"
        ],
        "numberedItems": [
          "查看 `docker compose version`，需要 v2；Windows 上请在 WSL2 内操作。",
          "在目标文件夹运行 `curl -fsSL https://get.activepieces.com | sh`。",
          "用 `docker compose -p activepieces ps` 和 `curl http://localhost:8080/api/v1/health` 检查，然后打开 `http://localhost:8080`。",
          "备份生成的 `.env` 文件。",
          "接入模型：Platform admin → AI Center → Providers，添加 Other (OpenAI Compatible) 并填写基础 URL（注意下文套餐条件）。"
        ]
      },
      "whatIs": {
        "id": "what-is-activepieces",
        "title": "Activepieces 的主要功能",
        "content": [
          "**Activepieces 运行称为“流程”的自动化，通过触发器和动作连接各类应用，并在其上叠加 AI 智能体。** 构建器列出循环、分支、自动重试以及 HTTP 和代码步骤，每个流程都有版本记录。",
          "给智能体布置任务时用日常语言描述，它把集成的动作当作工具调用，也能查询上传的文件或表格。文档称，同样的输入每次运行可能处理得不同，这一点与流程不同。",
          "聊天功能根据描述生成流程，发布前每一步都可手动编辑。MCP 服务器允许 Claude、ChatGPT、Cursor 等客户端在你的平台上运行工具，管理员可以关闭某组工具。",
          "**并非一切都是 AI：** 触发器、定时、Webhook、分支、循环、重试以及集成本身都是常规自动化，不需要模型。"
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "本地模型设置",
        "content": [
          "**Activepieces 不内置模型，需要你把它指向某个模型。** 文档记载了两种方式，条件各不相同。"
        ],
        "columns": [
          "设置",
          "用途"
        ],
        "rows": [
          {
            "设置": "Other (OpenAI Compatible)",
            "用途": "管理员用的提供方，适用于任何 OpenAI 风格端点；文档提到 Ollama 和 LM Studio"
          },
          {
            "设置": "套餐条件",
            "用途": "价格页：自带 AI 密钥从 Plus 起，Free 不含"
          },
          {
            "设置": "LocalAI 组件",
            "用途": "社区组件；服务器 URL 如 `http://localhost:8080/v1`"
          },
          {
            "设置": "模型 ID",
            "用途": "兼容 OpenAI 的密钥需手动填写"
          },
          {
            "设置": "`AP_SSRF_ALLOW_LIST`",
            "用途": "文档：私有和回环地址默认被拦截，除非加入允许列表"
          },
          {
            "设置": "Capabilities 页面",
            "用途": "文档：Community Edition 中没有嵌入和网页搜索的设置"
          }
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "硬件要求",
        "content": [
          "**平台本身很轻；本地模型还需要额外内存。**"
        ],
        "items": [
          "**服务器：**Docker Compose 指南要求至少 2 vCPU 和 4 GB 内存。",
          "**软件：**Docker Compose v2；Windows 用 WSL2。",
          "**端口：**默认 8080；被占用时用 `--port`。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用示例",
        "items": [
          "**用对话搭流程。**描述自动化需求，发布前手动调整步骤。",
          "**给智能体下达任务。**用自然语言说明任务和可用的集成。",
          "**通过 MCP 开放工具。**连接 Claude、ChatGPT 或 Cursor；管理员可关闭工具组。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "items": [
          "**丢失 `.env`。**没有 `AP_ENCRYPTION_KEY`，已保存的连接无法解密。",
          "**使用旧版 `docker-compose`。**指南称无法使用。",
          "**手动安装时密钥为空。**缺少 `openssl` 时 `tools/deploy.sh` 会显示成功但值为空。",
          "**连不上本地模型。**文档称私有和回环地址默认被拦截，需加入 `AP_SSRF_ALLOW_LIST`。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私与限制",
        "content": [
          "**自托管只有在所连接的模型和服务也在本地时，才能让流程数据留在你的服务器上。**"
        ],
        "items": [
          "你添加的云端模型提供方（管理指南列出 Anthropic、OpenAI、Google Gemini 等）会收到流程和智能体发送的提示词。",
          "每个调用外部服务（如表格或聊天工具）的 piece，按设计都会向该服务发送数据。",
          "厂商的遥测页面称，产品分析默认开启，可在平台管理中或用 `AP_TELEMETRY_ENABLED=false` 关闭，且不收集个人信息。",
          "同一页面称，持有许可证的实例还会每天发送一次部署形态的快照，并有单独的开关。",
          "隐私政策提到，网站和服务使用的工具包括 Google Analytics、Intercom、Mixpanel 和 Userback。",
          "环境变量文档列出默认执行模式为 `UNSANDBOXED`、默认网络模式为 `UNRESTRICTED`。安装脚本（2026 年 12 月 23 日查阅）会设置 `AP_EXECUTION_MODE=SANDBOX_CODE_ONLY`，但不设置网络模式，因此除非你设置 `AP_NETWORK_MODE=STRICT`，流程中的代码能访问 worker 能访问的一切。",
          "在把他人的个人数据发送给模型之前，请确认你有相应权利。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Activepieces 与替代方案对比",
        "content": [
          "这些工具同样可在你自己的服务器上构建自动化或 AI 工作流。"
        ],
        "columns": [
          "工具",
          "适合场景",
          "价格"
        ],
        "rows": [
          {
            "工具": "Activepieces",
            "适合场景": "想要核心为 MIT、带智能体和 MCP 的自动化工具",
            "价格": "自托管免费，另有付费套餐"
          },
          {
            "工具": "[n8n](/zh/power-local-llm/n8n-review)",
            "适合场景": "想要带原生 LLM 节点的可视化工作流工具",
            "价格": "免费增值，fair-code 许可"
          },
          {
            "工具": "[Dify](/zh/power-local-llm/dify-ai-workflow-builder-review)",
            "适合场景": "想构建带 RAG 和智能体的 LLM 应用",
            "价格": "免费增值"
          },
          {
            "工具": "[Flowise](/zh/power-local-llm/flowise-ai-visual-workflow-builder-review)",
            "适合场景": "想要可视化的 LLM 链和智能体构建器",
            "价格": "免费增值，Apache 2.0"
          },
          {
            "工具": "[Langflow](/zh/power-local-llm/langflow-visual-ai-orchestration-review)",
            "适合场景": "想要带 RAG 组件的可视化编排",
            "价格": "免费，MIT"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Activepieces 免费吗？",
            "a": "Community Edition 采用 MIT 许可，可免费自托管。价格页列出 Free 为 $0（每月 1,000 积分）、Plus 每月 $20、Team 每月 $200；文档称所有套餐都可自托管使用。"
          },
          {
            "q": "全部都是开源的吗？",
            "a": "不是。许可证文件把企业目录之外的内容置于 MIT 之下；文档称，在自托管实例上使用企业功能需要 Activepieces 的许可证。"
          },
          {
            "q": "界面支持哪些语言？",
            "a": "仓库提供阿拉伯语、德语、西班牙语、法语、日语、荷兰语、葡萄牙语、俄语和中文的翻译。没有韩语文件，因此韩语用户看到的是英文界面。"
          },
          {
            "q": "有 API 或 MCP 服务器吗？",
            "a": "有。文档包含 REST API 参考，以及 MCP 服务器页面，管理员可在其中选择已连接的 AI 客户端可使用的工具。"
          },
          {
            "q": "需要什么硬件？",
            "a": "Docker Compose 指南要求至少 2 vCPU 和 4 GB 内存，不含模型。本地模型还需要自己的内存。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "Activepieces 适合想要自托管、核心采用 MIT 许可的自动化，并把智能体和 MCP 当作常规集成补充的团队，前提是会用 Docker。",
          "需要注意：不内置模型；本地模型支持取决于套餐和版本；企业功能需要许可证；除非启用严格网络模式，流程中的代码能访问 worker 所在的网络。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[GitHub](https://github.com/activepieces/activepieces) — README、许可证和发布版本。",
          "[自托管指南](https://www.activepieces.com/docs/install/options/docker-compose) — 安装命令和要求。",
          "[提供方与密钥](https://www.activepieces.com/docs/admin-guide/guides/setup-ai-providers) — 兼容 OpenAI 的提供方。",
          "[智能体](https://www.activepieces.com/docs/agents/overview) — 智能体的功能。",
          "[遥测](https://www.activepieces.com/docs/install/configure-operate/telemetry) — 收集内容及关闭方法。",
          "[价格](https://www.activepieces.com/pricing) — 套餐、价格和 AI 密钥。",
          "[服务条款](https://www.activepieces.com/terms) — 公司和适用法律。",
          "[隐私政策](https://www.activepieces.com/privacy) — 使用的工具和数据处理。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[n8n 评测](/zh/power-local-llm/n8n-review) — 另一个带 LLM 节点、可自托管的工作流工具。",
          "[Dify 评测](/zh/power-local-llm/dify-ai-workflow-builder-review) — 带 RAG 和智能体的 LLM 应用构建器。",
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
    "heroImage": "/images/activepieces-review-hero-pt.webp",
    "title": "Activepieces Review: fluxos auto-hospedados como MCP",
    "seoTitle": "Activepieces Review: fluxos auto-hospedados como MCP",
    "intro": "O Activepieces é uma plataforma de automação de fluxos de trabalho de código aberto com agentes de IA, um chat que cria fluxos e um servidor MCP. Você pode hospedá-lo por conta própria com Docker Compose e conectar um modelo local por um endpoint compatível com OpenAI. Esta análise cobre a instalação, a configuração do modelo local, o que é IA e o que não é, o fluxo de dados e as alternativas.",
    "metaDescription": "Activepieces Review: automação com núcleo MIT para auto-hospedar, cujas integrações também funcionam como servidores MCP. Instalação e modelos.",
    "twitterDescription": "Activepieces Review: automação auto-hospedada com agentes de IA, integrações como ferramentas MCP e modelo local.",
    "audience": "Equipes e auto-hospedadores que querem automatizar o trabalho entre apps, sabem usar Docker e precisam saber quais partes usam IA e o que fica local.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "activepieces review",
    "targetKeywords": [
      "análise activepieces",
      "activepieces auto-hospedado",
      "activepieces ollama",
      "alternativa open source ao zapier",
      "automação de fluxos com ia"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O Activepieces é uma plataforma de automação auto-hospedável, com núcleo sob licença MIT, cujas integrações também estão disponíveis como servidores MCP para Claude Desktop, Cursor e outros, segundo o README.** Traz agentes de IA e um chat que monta fluxos; nenhum modelo vem incluído, então a inferência só fica local se você conectar um local.",
    "quickAnswerTop": {
      "pt": {
        "question": "O Activepieces pode usar um modelo local?",
        "answer": "Sim, com condições. O guia de administração diz que o provedor Other (OpenAI Compatible) funciona com modelos auto-hospedados como Ollama e LM Studio, mas a página de preços lista chaves de IA próprias a partir do plano Plus e não no Free; uma peça da comunidade chamada LocalAI conversa, em vez disso, com um servidor LocalAI.",
        "bullets": [
          "O núcleo tem licença MIT; os recursos enterprise ficam sob uma licença comercial separada.",
          "Um comando o instala com Docker Compose; há também um caminho manual documentado.",
          "A análise de produto vem ativada por padrão e pode ser desativada, segundo a documentação do fabricante."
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
        "label": "Obter o Activepieces",
        "anchor": "get-it"
      },
      {
        "label": "Em resumo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Como instalar o Activepieces",
        "anchor": "setup"
      },
      {
        "label": "O que ele faz",
        "anchor": "what-is-activepieces"
      },
      {
        "label": "Configurar um modelo local",
        "anchor": "local-setup"
      },
      {
        "label": "Requisitos de hardware",
        "anchor": "hardware-requirements"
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
        "id": "key-takeaways",
        "title": "Pontos principais",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "O Activepieces é uma plataforma de automação de código aberto que conecta apps por meio de fluxos e acrescenta agentes de IA e um servidor MCP."
          },
          {
            "type": "plain-terms",
            "text": "Você monta fluxos com gatilhos e ações, ou descreve uma tarefa a um agente, e tudo roda no seu servidor ou no Activepieces Cloud."
          }
        ],
        "items": [
          "O construtor oferece laços, ramificações, novas tentativas automáticas, etapas HTTP e de código com pacotes npm e fluxos versionados.",
          "As integrações se chamam pieces; o README diz que elas também estão disponíveis como servidores MCP para clientes como Claude Desktop e Cursor.",
          "As partes de IA são os agentes, os fluxos criados por chat e as etapas escritas por IA; gatilhos, ramificações e integrações são automação convencional.",
          "A versão 0.95.0 foi lançada em 14 de dezembro de 2026.",
          "O repositório traz traduções da interface em árabe, alemão, espanhol, francês, japonês, holandês, português, russo e chinês."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Baseado no repositório, na documentação e na página de preços; não testado na prática."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obter o Activepieces",
        "content": [
          "**Execute `curl -fsSL https://get.activepieces.com | sh` em uma pasta de sua escolha; é preciso Docker Compose v2 e o app abre em `http://localhost:8080`.**"
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Site",
            "Link": "[activepieces.com](https://www.activepieces.com)"
          },
          {
            "Item": "Código-fonte",
            "Link": "[Activepieces no GitHub](https://github.com/activepieces/activepieces)"
          },
          {
            "Item": "Documentação",
            "Link": "[Documentação](https://www.activepieces.com/docs)"
          },
          {
            "Item": "Guia de instalação",
            "Link": "[Auto-hospedar com Docker Compose](https://www.activepieces.com/docs/install/options/docker-compose)"
          },
          {
            "Item": "Preços",
            "Link": "[Planos e preços](https://www.activepieces.com/pricing)"
          },
          {
            "Item": "Política de privacidade",
            "Link": "[Política de privacidade](https://www.activepieces.com/privacy)"
          },
          {
            "Item": "Termos de serviço",
            "Link": "[Termos de serviço](https://www.activepieces.com/terms)"
          },
          {
            "Item": "Opção hospedada",
            "Link": "[Activepieces Cloud](https://cloud.activepieces.com)"
          }
        ],
        "note": "São necessários um terminal, Docker Compose v2 e, no Windows, WSL2. A documentação descreve também um caminho manual com Docker Compose para quem não quer passar um script remoto ao shell. Faça backup do arquivo `.env` gerado: sem `AP_ENCRYPTION_KEY` as conexões salvas não podem ser descriptografadas. O script escreve `AP_EDITION=ee` e inicia no plano Free; os recursos pagos exigem uma licença."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Em resumo",
        "columns": [
          "Atributo",
          "Activepieces"
        ],
        "rows": [
          {
            "Atributo": "Versão",
            "Activepieces": "0.95.0"
          },
          {
            "Atributo": "Última atualização",
            "Activepieces": "31 de dezembro de 2026"
          },
          {
            "Atributo": "Licença",
            "Activepieces": "Núcleo MIT; recursos enterprise comerciais"
          },
          {
            "Atributo": "Plataforma",
            "Activepieces": "Auto-hospedado (Docker Compose, Helm) e Cloud"
          },
          {
            "Atributo": "Modelos locais",
            "Activepieces": "Endpoints compatíveis com OpenAI, peça LocalAI"
          },
          {
            "Atributo": "Preço",
            "Activepieces": "Grátis auto-hospedado; planos pagos a partir de $20 por mês"
          },
          {
            "Atributo": "Responsável",
            "Activepieces": "Activepieces Inc. (projeto de código aberto)"
          }
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Como instalar o Activepieces",
        "content": [
          "**Os passos seguem o guia do Docker Compose.**"
        ],
        "numberedItems": [
          "Confira `docker compose version`; é preciso a versão 2 e, no Windows, tudo roda dentro do WSL2.",
          "Rode `curl -fsSL https://get.activepieces.com | sh` na pasta escolhida.",
          "Verifique com `docker compose -p activepieces ps` e `curl http://localhost:8080/api/v1/health` e abra `http://localhost:8080`.",
          "Faça backup do arquivo `.env` gerado.",
          "Para um modelo: Platform admin, AI Center, Providers e adicione Other (OpenAI Compatible) com sua URL base (veja a condição do plano abaixo)."
        ]
      },
      "whatIs": {
        "id": "what-is-activepieces",
        "title": "O que o Activepieces faz",
        "content": [
          "**O Activepieces executa automações chamadas fluxos, que conectam apps por gatilhos e ações, e coloca agentes de IA por cima.** O construtor lista laços, ramificações, novas tentativas automáticas e etapas HTTP e de código; cada fluxo é versionado.",
          "Um agente recebe a tarefa em linguagem comum, chama as ações das integrações como ferramentas e pode consultar arquivos ou tabelas enviados. Segundo a documentação, ele pode tratar a mesma entrada de forma diferente a cada execução, ao contrário de um fluxo.",
          "O chat cria um fluxo a partir de uma descrição, e cada etapa pode ser editada à mão antes de publicar. Um servidor MCP permite que clientes como Claude, ChatGPT ou Cursor executem ferramentas na sua plataforma; administradores podem desativar grupos de ferramentas.",
          "**Nem tudo é IA:** gatilhos, agendamentos, webhooks, ramificações, laços, novas tentativas e as próprias integrações são automação convencional e não precisam de modelo."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Configurar um modelo local",
        "content": [
          "**O Activepieces não inclui modelo; você o aponta para um.** Há dois caminhos documentados, com condições diferentes."
        ],
        "columns": [
          "Configuração",
          "Finalidade"
        ],
        "rows": [
          {
            "Configuração": "Other (OpenAI Compatible)",
            "Finalidade": "Provedor de administração para qualquer endpoint estilo OpenAI; a doc cita Ollama e LM Studio"
          },
          {
            "Configuração": "Condição do plano",
            "Finalidade": "Página de preços: chaves de IA próprias a partir do Plus, não no Free"
          },
          {
            "Configuração": "Peça LocalAI",
            "Finalidade": "Peça da comunidade; URL do servidor como `http://localhost:8080/v1`"
          },
          {
            "Configuração": "IDs de modelo",
            "Finalidade": "Digitados à mão em chaves compatíveis com OpenAI"
          },
          {
            "Configuração": "`AP_SSRF_ALLOW_LIST`",
            "Finalidade": "Doc.: endereços privados e de loopback são bloqueados, salvo se permitidos"
          },
          {
            "Configuração": "Página Capabilities",
            "Finalidade": "Doc.: embeddings e busca na web não são configurados na Community Edition"
          }
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware",
        "content": [
          "**A plataforma é leve; um modelo local precisa de memória própria.**"
        ],
        "items": [
          "**Servidor:** pelo menos 2 vCPU e 4 GB de RAM, segundo o guia do Docker Compose.",
          "**Software:** Docker Compose v2; WSL2 no Windows.",
          "**Porta:** 8080 por padrão; use `--port` se estiver ocupada."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemplos de uso",
        "items": [
          "**Montar um fluxo pelo chat.** Descreva a automação e ajuste as etapas antes de publicar.",
          "**Orientar um agente.** Dê a tarefa em linguagem natural e as integrações que ele pode usar.",
          "**Expor ferramentas via MCP.** Conecte Claude, ChatGPT ou Cursor; administradores podem desligar grupos."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "items": [
          "**Perder o `.env`.** Sem `AP_ENCRYPTION_KEY`, as conexões salvas não são descriptografadas.",
          "**Usar o antigo `docker-compose`.** O guia diz que não funciona.",
          "**Segredos vazios na instalação manual.** Sem `openssl`, `tools/deploy.sh` informa sucesso mas deixa valores vazios.",
          "**Modelo local inacessível.** Segundo a documentação, endereços privados e de loopback são bloqueados fora da `AP_SSRF_ALLOW_LIST`."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e limites",
        "content": [
          "**Auto-hospedar mantém os dados dos fluxos no seu servidor só se os modelos e serviços conectados também forem locais.**"
        ],
        "items": [
          "Provedores de modelos na nuvem que você adicionar (o guia de administração lista Anthropic, OpenAI, Google Gemini e outros) recebem os prompts enviados pelos seus fluxos e agentes.",
          "Toda peça que chama um serviço externo, como uma planilha ou ferramenta de chat, envia dados a ele por definição.",
          "A página de telemetria do fabricante diz que a análise de produto vem ativada por padrão, pode ser desativada na administração da plataforma ou com `AP_TELEMETRY_ENABLED=false`, e não coleta informações pessoais.",
          "A mesma página diz que instâncias com licença também enviam um resumo diário do formato da implantação, com interruptor próprio.",
          "A política de privacidade cita Google Analytics, Intercom, Mixpanel e Userback entre as ferramentas usadas no site e nos serviços.",
          "A documentação das variáveis de ambiente lista `UNSANDBOXED` como modo de execução padrão e `UNRESTRICTED` como modo de rede padrão. O script de instalação (lido em 23 de dezembro de 2026) define `AP_EXECUTION_MODE=SANDBOX_CODE_ONLY`, mas não define o modo de rede; assim, o código dos fluxos alcança tudo que o worker alcança, a menos que você defina `AP_NETWORK_MODE=STRICT`.",
          "Verifique seus direitos antes de enviar dados pessoais de terceiros a um modelo."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Activepieces versus alternativas",
        "content": [
          "Estas ferramentas também criam automações ou fluxos de IA no seu próprio servidor."
        ],
        "columns": [
          "Ferramenta",
          "Escolha se",
          "Preço"
        ],
        "rows": [
          {
            "Ferramenta": "Activepieces",
            "Escolha se": "Você quer uma ferramenta de automação com núcleo MIT, agentes e MCP",
            "Preço": "Grátis auto-hospedado, planos pagos"
          },
          {
            "Ferramenta": "[n8n](/pt/power-local-llm/n8n-review)",
            "Escolha se": "Você quer uma ferramenta visual de fluxos com nós LLM nativos",
            "Preço": "Freemium, licença fair-code"
          },
          {
            "Ferramenta": "[Dify](/pt/power-local-llm/dify-ai-workflow-builder-review)",
            "Escolha se": "Você quer criar apps LLM com RAG e agentes",
            "Preço": "Freemium"
          },
          {
            "Ferramenta": "[Flowise](/pt/power-local-llm/flowise-ai-visual-workflow-builder-review)",
            "Escolha se": "Você quer um construtor visual de cadeias LLM e agentes",
            "Preço": "Freemium, Apache 2.0"
          },
          {
            "Ferramenta": "[Langflow](/pt/power-local-llm/langflow-visual-ai-orchestration-review)",
            "Escolha se": "Você quer orquestração visual com componentes RAG",
            "Preço": "Grátis, MIT"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Activepieces é gratuito?",
            "a": "A Community Edition tem licença MIT e pode ser auto-hospedada de graça. A página de preços lista Free a $0 com 1.000 créditos por mês, Plus a $20 por mês e Team a $200 por mês; segundo a documentação, todos os planos estão disponíveis auto-hospedados."
          },
          {
            "q": "Tudo é código aberto?",
            "a": "Não. O arquivo de licença coloca sob MIT tudo o que está fora das pastas enterprise; segundo a documentação, os recursos enterprise em uma instância auto-hospedada exigem uma licença do Activepieces."
          },
          {
            "q": "Quais idiomas a interface tem?",
            "a": "O repositório traz traduções em árabe, alemão, espanhol, francês, japonês, holandês, português, russo e chinês. Não há arquivo em coreano, então leitores coreanos veem a interface em inglês."
          },
          {
            "q": "Ele tem API ou servidor MCP?",
            "a": "Sim. A documentação inclui uma referência da API REST e uma página do servidor MCP em que os administradores escolhem quais ferramentas os clientes de IA conectados podem usar."
          },
          {
            "q": "De que hardware ele precisa?",
            "a": "O guia de Docker Compose pede pelo menos 2 vCPU e 4 GB de RAM, sem contar modelo. Um modelo local precisa de memória própria além disso."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O Activepieces serve para equipes que querem automação auto-hospedada com núcleo MIT, em que agentes e MCP complementam integrações convencionais, e que se sentem à vontade com Docker.",
          "As ressalvas: nenhum modelo é incluído, o suporte a modelos locais depende do plano e da edição, os recursos enterprise exigem licença e o código dos fluxos alcança a rede do worker, a menos que o modo de rede estrito seja definido."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[GitHub](https://github.com/activepieces/activepieces) — README, licença e versões.",
          "[Guia de auto-hospedagem](https://www.activepieces.com/docs/install/options/docker-compose) — comando de instalação e requisitos.",
          "[Provedores e chaves](https://www.activepieces.com/docs/admin-guide/guides/setup-ai-providers) — provedor compatível com OpenAI.",
          "[Agentes](https://www.activepieces.com/docs/agents/overview) — o que os agentes fazem.",
          "[Telemetria](https://www.activepieces.com/docs/install/configure-operate/telemetry) — o que é coletado e como desativar.",
          "[Preços](https://www.activepieces.com/pricing) — planos, preços e chaves de IA.",
          "[Termos de serviço](https://www.activepieces.com/terms) — empresa e lei aplicável.",
          "[Política de privacidade](https://www.activepieces.com/privacy) — ferramentas e tratamento de dados."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[Análise do n8n](/pt/power-local-llm/n8n-review) — outra ferramenta de fluxos auto-hospedável com nós LLM.",
          "[Análise do Dify](/pt/power-local-llm/dify-ai-workflow-builder-review) — construtor de apps LLM com RAG e agentes.",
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
    "heroImage": "/images/activepieces-review-hero-ar.webp",
    "title": "مراجعة Activepieces: تدفقات ذاتية الاستضافة كأدوات MCP",
    "seoTitle": "مراجعة Activepieces: تدفقات ذاتية الاستضافة كأدوات MCP",
    "intro": "Activepieces منصة مفتوحة المصدر لأتمتة سير العمل، فيها وكلاء ذكاء اصطناعي ودردشة تبني التدفقات وخادم MCP. يمكنك استضافتها بنفسك عبر Docker Compose وربط نموذج محلي من خلال نقطة نهاية متوافقة مع OpenAI. تغطي هذه المراجعة التثبيت وإعداد النموذج المحلي وما يعتمد على الذكاء الاصطناعي وما لا يعتمد عليه وتدفق البيانات والبدائل.",
    "metaDescription": "مراجعة Activepieces: منصة أتمتة بنواة MIT تستضيفها بنفسك وتعمل تكاملاتها كخوادم MCP. الإعداد والنماذج المحلية والخطط.",
    "twitterDescription": "مراجعة Activepieces: أتمتة ذاتية الاستضافة مع وكلاء ذكاء اصطناعي وتكاملات كأدوات MCP ونموذج محلي.",
    "audience": "الفرق ومستخدمو الاستضافة الذاتية الذين يريدون أتمتة العمل بين التطبيقات، ويستطيعون استخدام Docker، ويحتاجون إلى معرفة الأجزاء التي تستخدم الذكاء الاصطناعي وما يبقى محليًا.",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "activepieces review",
    "targetKeywords": [
      "مراجعة activepieces",
      "activepieces استضافة ذاتية",
      "activepieces ollama",
      "بديل zapier مفتوح المصدر",
      "أتمتة سير العمل بالذكاء الاصطناعي"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Activepieces منصة أتمتة يمكنك استضافتها بنفسك، نواتها مرخّصة بـ MIT، وتتوفر تكاملاتها أيضًا كخوادم MCP لتطبيقات مثل Claude Desktop وCursor بحسب README.** وتضيف وكلاء ذكاء اصطناعي ودردشة تبني التدفقات؛ ولا تتضمن نموذجًا، فيبقى الاستدلال محليًا فقط إذا وصلت نموذجًا محليًا.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يستطيع Activepieces استخدام نموذج محلي؟",
        "answer": "نعم، بشروط. يقول دليل الإدارة إن مزوّد Other (OpenAI Compatible) يعمل مع نماذج مستضافة ذاتيًا مثل Ollama وLM Studio، لكن صفحة الأسعار تدرج مفاتيح الذكاء الاصطناعي الخاصة بدءًا من خطة Plus وليس في Free؛ أما قطعة LocalAI المجتمعية فتتحدث مع خادم LocalAI بدلًا من ذلك.",
        "bullets": [
          "النواة بترخيص MIT، وميزات المؤسسات تخضع لترخيص تجاري منفصل.",
          "أمر واحد يثبّته عبر Docker Compose، وهناك مسار يدوي موثّق أيضًا.",
          "تحليلات المنتج مفعّلة افتراضيًا ويمكن إيقافها، بحسب توثيق الشركة المطوّرة."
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
        "label": "الحصول على Activepieces",
        "anchor": "get-it"
      },
      {
        "label": "نظرة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "طريقة إعداد Activepieces",
        "anchor": "setup"
      },
      {
        "label": "ما الذي يفعله",
        "anchor": "what-is-activepieces"
      },
      {
        "label": "إعداد نموذج محلي",
        "anchor": "local-setup"
      },
      {
        "label": "متطلبات العتاد",
        "anchor": "hardware-requirements"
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
        "label": "الخصوصية والحدود",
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
            "text": "Activepieces منصة أتمتة مفتوحة المصدر تربط التطبيقات عبر تدفقات وتضيف وكلاء ذكاء اصطناعي وخادم MCP."
          },
          {
            "type": "plain-terms",
            "text": "تبني تدفقات من مشغّلات وإجراءات، أو تصف مهمة لوكيل، وتعمل على خادمك أو على Activepieces Cloud."
          }
        ],
        "items": [
          "يوفّر المنشئ حلقات وتفرعات وإعادة محاولة تلقائية وخطوات HTTP وخطوات برمجية بحزم npm وتدفقات بنسخ مؤرشفة.",
          "تُسمى التكاملات pieces؛ ويقول README إنها متاحة أيضًا كخوادم MCP لعملاء مثل Claude Desktop وCursor.",
          "أجزاء الذكاء الاصطناعي هي الوكلاء والتدفقات المبنية بالدردشة والخطوات التي يكتبها الذكاء الاصطناعي؛ أما المشغّلات والتفرعات والتكاملات فأتمتة تقليدية.",
          "صدر الإصدار 0.95.0 في 14 ديسمبر 2026.",
          "يضم المستودع ترجمات للواجهة إلى العربية والألمانية والإسبانية والفرنسية واليابانية والهولندية والبرتغالية والروسية والصينية."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "استنادًا إلى المستودع والوثائق وصفحة الأسعار؛ ولم تُختبر عمليًا."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على Activepieces",
        "content": [
          "**شغّل `curl -fsSL https://get.activepieces.com | sh` في مجلد تختاره؛ يحتاج إلى Docker Compose v2 ويُفتح التطبيق على `http://localhost:8080`.**"
        ],
        "columns": [
          "العنصر",
          "الرابط"
        ],
        "rows": [
          {
            "العنصر": "الموقع",
            "الرابط": "[activepieces.com](https://www.activepieces.com)"
          },
          {
            "العنصر": "الشيفرة المصدرية",
            "الرابط": "[Activepieces على GitHub](https://github.com/activepieces/activepieces)"
          },
          {
            "العنصر": "التوثيق",
            "الرابط": "[التوثيق](https://www.activepieces.com/docs)"
          },
          {
            "العنصر": "دليل التثبيت",
            "الرابط": "[الاستضافة الذاتية عبر Docker Compose](https://www.activepieces.com/docs/install/options/docker-compose)"
          },
          {
            "العنصر": "الأسعار",
            "الرابط": "[الخطط والأسعار](https://www.activepieces.com/pricing)"
          },
          {
            "العنصر": "سياسة الخصوصية",
            "الرابط": "[سياسة الخصوصية](https://www.activepieces.com/privacy)"
          },
          {
            "العنصر": "شروط الخدمة",
            "الرابط": "[شروط الخدمة](https://www.activepieces.com/terms)"
          },
          {
            "العنصر": "الخيار المستضاف",
            "الرابط": "[Activepieces Cloud](https://cloud.activepieces.com)"
          }
        ],
        "note": "يلزم طرفية وDocker Compose v2، وعلى ويندوز WSL2. يصف التوثيق أيضًا مسارًا يدويًا عبر Docker Compose لمن لا يريد تمرير سكربت بعيد إلى الصدفة. احتفظ بنسخة احتياطية من ملف `.env` المُنشأ: بدون `AP_ENCRYPTION_KEY` لا يمكن فك تشفير الاتصالات المحفوظة. يكتب السكربت `AP_EDITION=ee` ويبدأ على خطة Free؛ والميزات المدفوعة تحتاج إلى ترخيص."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "نظرة سريعة",
        "columns": [
          "الخاصية",
          "Activepieces"
        ],
        "rows": [
          {
            "الخاصية": "الإصدار",
            "Activepieces": "0.95.0"
          },
          {
            "الخاصية": "آخر تحديث",
            "Activepieces": "31 ديسمبر 2026"
          },
          {
            "الخاصية": "الترخيص",
            "Activepieces": "نواة MIT؛ ميزات المؤسسات تجارية"
          },
          {
            "الخاصية": "المنصة",
            "Activepieces": "استضافة ذاتية (Docker Compose وHelm) وCloud"
          },
          {
            "الخاصية": "النماذج المحلية",
            "Activepieces": "نقاط متوافقة مع OpenAI، قطعة LocalAI"
          },
          {
            "الخاصية": "السعر",
            "Activepieces": "مجاني للاستضافة الذاتية؛ خطط مدفوعة من $20 شهريًا"
          },
          {
            "الخاصية": "الجهة المطوّرة",
            "Activepieces": "Activepieces Inc. (مشروع مفتوح المصدر)"
          }
        ]
      },
      "setup": {
        "id": "setup",
        "title": "طريقة إعداد Activepieces",
        "content": [
          "**الخطوات بحسب دليل Docker Compose.**"
        ],
        "numberedItems": [
          "تحقق من `docker compose version`؛ يلزم الإصدار 2، وعلى Windows نفّذ كل شيء داخل WSL2.",
          "شغّل `curl -fsSL https://get.activepieces.com | sh` في المجلد الذي تريده.",
          "تحقق بـ `docker compose -p activepieces ps` و`curl http://localhost:8080/api/v1/health` ثم افتح `http://localhost:8080`.",
          "احتفظ بنسخة من ملف `.env` المُنشأ.",
          "لإضافة نموذج: Platform admin ثم AI Center ثم Providers وأضف Other (OpenAI Compatible) بعنوانك الأساسي (انظر شرط الخطة أدناه)."
        ]
      },
      "whatIs": {
        "id": "what-is-activepieces",
        "title": "ما الذي يفعله Activepieces",
        "content": [
          "**يشغّل Activepieces أتمتة تسمى تدفقات تربط التطبيقات عبر مشغّلات وإجراءات، ويضع وكلاء ذكاء اصطناعي فوقها.** يذكر المنشئ الحلقات والتفرعات وإعادة المحاولة التلقائية وخطوات HTTP والبرمجة، وكل تدفق له نسخ مؤرشفة.",
          "يُكلَّف الوكيل بمهمته بلغة عادية، ويستدعي إجراءات التكاملات كأدوات، ويمكنه البحث في ملفات أو جداول مرفوعة. يقول التوثيق إنه قد يعالج المدخل نفسه بشكل مختلف في كل تشغيل، بخلاف التدفق.",
          "تبني الدردشة تدفقًا من وصف، ويمكن تعديل كل خطوة يدويًا قبل النشر. ويتيح خادم MCP لعملاء مثل Claude وChatGPT وCursor تشغيل أدوات على منصتك؛ ويستطيع المسؤولون إيقاف مجموعات من الأدوات.",
          "**ليس كل شيء ذكاءً اصطناعيًا:** المشغّلات والجداول الزمنية وwebhooks والتفرعات والحلقات وإعادة المحاولة والتكاملات نفسها أتمتة تقليدية ولا تحتاج إلى نموذج."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "إعداد نموذج محلي",
        "content": [
          "**لا يضم Activepieces نموذجًا؛ أنت توجّهه إلى واحد.** هناك مساران موثّقان بشروط مختلفة."
        ],
        "columns": [
          "الإعداد",
          "الغرض"
        ],
        "rows": [
          {
            "الإعداد": "Other (OpenAI Compatible)",
            "الغرض": "مزوّد للمسؤولين لأي نقطة بنمط OpenAI؛ يذكر التوثيق Ollama وLM Studio"
          },
          {
            "الإعداد": "شرط الخطة",
            "الغرض": "صفحة الأسعار: مفاتيح الذكاء الاصطناعي الخاصة من Plus، وليس في Free"
          },
          {
            "الإعداد": "قطعة LocalAI",
            "الغرض": "قطعة مجتمعية؛ عنوان الخادم مثل `http://localhost:8080/v1`"
          },
          {
            "الإعداد": "معرّفات النماذج",
            "الغرض": "تُكتب يدويًا في المفاتيح المتوافقة مع OpenAI"
          },
          {
            "الإعداد": "`AP_SSRF_ALLOW_LIST`",
            "الغرض": "التوثيق: العناوين الخاصة وعناوين loopback محظورة ما لم تُدرج في القائمة"
          },
          {
            "الإعداد": "صفحة Capabilities",
            "الغرض": "التوثيق: إعداد التضمينات والبحث في الويب غير متاح في Community Edition"
          }
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "متطلبات العتاد",
        "content": [
          "**المنصة خفيفة؛ أما النموذج المحلي فيحتاج ذاكرة إضافية.**"
        ],
        "items": [
          "**الخادم:** معالجان افتراضيان و4 GB ذاكرة على الأقل بحسب دليل Docker Compose.",
          "**البرمجيات:** Docker Compose v2؛ وWSL2 على Windows.",
          "**المنفذ:** 8080 افتراضيًا؛ استخدم `--port` إن كان مشغولًا."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "أمثلة على الاستخدام",
        "items": [
          "**بناء تدفق بالدردشة.** صف الأتمتة ثم عدّل الخطوات قبل النشر.",
          "**تكليف وكيل.** أعطه مهمة بلغة طبيعية والتكاملات المسموح بها.",
          "**إتاحة الأدوات عبر MCP.** صِل Claude أو ChatGPT أو Cursor؛ ويستطيع المسؤولون إيقاف مجموعات الأدوات."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "items": [
          "**فقدان `.env`.** دون `AP_ENCRYPTION_KEY` لا يمكن فك تشفير الاتصالات المحفوظة.",
          "**استخدام `docker-compose` القديم.** يقول الدليل إنه لن يعمل.",
          "**أسرار فارغة في التثبيت اليدوي.** دون `openssl` يبلغ `tools/deploy.sh` بالنجاح ويترك القيم فارغة.",
          "**تعذّر الوصول إلى النموذج المحلي.** بحسب الوثائق تُحجب العناوين الخاصة والمحلية ما لم تُدرج في `AP_SSRF_ALLOW_LIST`."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية والحدود",
        "content": [
          "**تُبقي الاستضافة الذاتية بيانات التدفقات على خادمك فقط إذا كانت النماذج والخدمات التي تربطها محلية أيضًا.**"
        ],
        "items": [
          "مزوّدو النماذج السحابية الذين تضيفهم (يذكر دليل الإدارة Anthropic وOpenAI وGoogle Gemini وغيرهم) يتلقون المطالبات التي ترسلها تدفقاتك ووكلاؤك.",
          "كل قطعة تستدعي خدمة خارجية، مثل جدول بيانات أو أداة دردشة، ترسل إليها بيانات بحكم تصميمها.",
          "تقول صفحة القياس عن بُعد لدى الشركة إن تحليلات المنتج مفعّلة افتراضيًا ويمكن إيقافها من إدارة المنصة أو بـ `AP_TELEMETRY_ENABLED=false`، ولا تجمع معلومات شخصية.",
          "وتقول الصفحة نفسها إن النُّسخ المرخّصة ترسل أيضًا لقطة يومية لشكل النشر، ولها مفتاح تحكم خاص.",
          "تذكر سياسة الخصوصية Google Analytics وIntercom وMixpanel وUserback ضمن الأدوات المستخدمة في الموقع والخدمات.",
          "يذكر توثيق متغيرات البيئة أن وضع التنفيذ الافتراضي هو `UNSANDBOXED` ووضع الشبكة الافتراضي هو `UNRESTRICTED`. يضبط سكربت التثبيت (قُرئ في 23 ديسمبر 2026) القيمة `AP_EXECUTION_MODE=SANDBOX_CODE_ONLY` لكنه لا يضبط وضع الشبكة، فيصل الكود في التدفقات إلى كل ما يصل إليه العامل ما لم تضبط `AP_NETWORK_MODE=STRICT`.",
          "تحقق من حقوقك قبل إرسال بيانات شخصية لآخرين إلى نموذج."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Activepieces مقابل البدائل",
        "content": [
          "هذه الأدوات تبني أيضًا أتمتة أو تدفقات ذكاء اصطناعي على خادمك الخاص."
        ],
        "columns": [
          "الأداة",
          "اخترها إذا",
          "السعر"
        ],
        "rows": [
          {
            "الأداة": "Activepieces",
            "اخترها إذا": "تريد أداة أتمتة بنواة MIT مع وكلاء وMCP",
            "السعر": "مجاني ذاتي الاستضافة، وخطط مدفوعة"
          },
          {
            "الأداة": "[n8n](/ar/power-local-llm/n8n-review)",
            "اخترها إذا": "تريد أداة سير عمل مرئية بعقد LLM أصلية",
            "السعر": "مجاني جزئيًا، ترخيص fair-code"
          },
          {
            "الأداة": "[Dify](/ar/power-local-llm/dify-ai-workflow-builder-review)",
            "اخترها إذا": "تريد بناء تطبيقات LLM مع RAG ووكلاء",
            "السعر": "مجاني جزئيًا"
          },
          {
            "الأداة": "[Flowise](/ar/power-local-llm/flowise-ai-visual-workflow-builder-review)",
            "اخترها إذا": "تريد منشئًا مرئيًا لسلاسل LLM والوكلاء",
            "السعر": "مجاني جزئيًا، Apache 2.0"
          },
          {
            "الأداة": "[Langflow](/ar/power-local-llm/langflow-visual-ai-orchestration-review)",
            "اخترها إذا": "تريد تنسيقًا مرئيًا مع مكونات RAG",
            "السعر": "مجاني، MIT"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل Activepieces مجاني؟",
            "a": "نسخة Community Edition بترخيص MIT ويمكن استضافتها ذاتيًا مجانًا. تذكر صفحة الأسعار Free بسعر $0 مع 1,000 رصيد شهريًا وPlus بسعر $20 شهريًا وTeam بسعر $200 شهريًا؛ ويقول التوثيق إن كل الخطط متاحة بالاستضافة الذاتية."
          },
          {
            "q": "هل كل شيء مفتوح المصدر؟",
            "a": "لا. يضع ملف الترخيص كل ما هو خارج مجلدات المؤسسات تحت MIT؛ ويقول التوثيق إن ميزات المؤسسات على نسخة ذاتية الاستضافة تحتاج إلى ترخيص من Activepieces."
          },
          {
            "q": "ما لغات الواجهة المتاحة؟",
            "a": "يضم المستودع ترجمات إلى العربية والألمانية والإسبانية والفرنسية واليابانية والهولندية والبرتغالية والروسية والصينية. لا يوجد ملف كوري، فيرى القراء الكوريون الواجهة بالإنجليزية."
          },
          {
            "q": "هل توجد واجهة API أو خادم MCP؟",
            "a": "نعم. يتضمن التوثيق مرجعًا لواجهة REST وصفحة لخادم MCP يختار فيها المسؤولون الأدوات المسموحة لعملاء الذكاء الاصطناعي المتصلين."
          },
          {
            "q": "ما العتاد المطلوب؟",
            "a": "يطلب دليل Docker Compose ما لا يقل عن 2 vCPU و4 GB من الذاكرة، دون احتساب أي نموذج. ويحتاج النموذج المحلي إلى ذاكرته الخاصة فوق ذلك."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": [
          "يناسب Activepieces الفرق التي تريد أتمتة ذاتية الاستضافة بنواة MIT، حيث يكون الوكلاء وMCP إضافات إلى تكاملات تقليدية، وتتعامل مع Docker بارتياح.",
          "التحفظات: لا يُضم أي نموذج، ودعم النماذج المحلية يعتمد على الخطة والإصدار، وميزات المؤسسات تحتاج إلى ترخيص، ويصل الكود في التدفقات إلى شبكة العامل ما لم يُضبط وضع الشبكة الصارم."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[GitHub](https://github.com/activepieces/activepieces) — README والترخيص والإصدارات.",
          "[دليل الاستضافة الذاتية](https://www.activepieces.com/docs/install/options/docker-compose) — أمر التثبيت والمتطلبات.",
          "[المزوّدون والمفاتيح](https://www.activepieces.com/docs/admin-guide/guides/setup-ai-providers) — المزوّد المتوافق مع OpenAI.",
          "[الوكلاء](https://www.activepieces.com/docs/agents/overview) — ما يفعله الوكلاء.",
          "[القياس عن بُعد](https://www.activepieces.com/docs/install/configure-operate/telemetry) — ما يُجمع وكيفية الإيقاف.",
          "[الأسعار](https://www.activepieces.com/pricing) — الخطط والأسعار ومفاتيح الذكاء الاصطناعي.",
          "[شروط الخدمة](https://www.activepieces.com/terms) — الشركة والقانون الواجب التطبيق.",
          "[سياسة الخصوصية](https://www.activepieces.com/privacy) — الأدوات ومعالجة البيانات."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة n8n](/ar/power-local-llm/n8n-review) — أداة سير عمل أخرى قابلة للاستضافة الذاتية بعقد LLM.",
          "[مراجعة Dify](/ar/power-local-llm/dify-ai-workflow-builder-review) — منشئ تطبيقات LLM مع RAG ووكلاء.",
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
    "heroImage": "/images/activepieces-review-hero-ko.webp",
    "title": "Activepieces 리뷰: MCP도 되는 자체 호스팅 자동화",
    "seoTitle": "Activepieces 리뷰: MCP도 되는 자체 호스팅 자동화",
    "intro": "Activepieces는 AI 에이전트, 플로우를 만들어 주는 채팅, MCP 서버를 갖춘 오픈소스 워크플로 자동화 플랫폼입니다. Docker Compose로 직접 호스팅할 수 있고 OpenAI 호환 엔드포인트로 로컬 모델을 연결할 수 있습니다. 이 리뷰는 설치, 로컬 모델 설정, AI인 부분과 아닌 부분, 데이터 흐름, 대안을 다룹니다.",
    "metaDescription": "Activepieces 리뷰: MIT 코어 자동화 플랫폼을 직접 호스팅하며 통합 기능은 MCP 서버로도 사용. 설치, 로컬 모델, 요금제.",
    "twitterDescription": "Activepieces 리뷰: AI 에이전트를 갖춘 자체 호스팅 자동화, MCP 도구로 쓰는 통합, 로컬 모델 연결.",
    "audience": "앱 사이의 작업을 자동화하려 하고, Docker를 다룰 수 있으며, 어느 부분이 AI를 쓰고 무엇이 로컬에 남는지 알아야 하는 팀과 직접 호스팅 사용자를 위한 글입니다.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "activepieces review",
    "targetKeywords": [
      "activepieces 리뷰",
      "activepieces 직접 호스팅",
      "activepieces ollama",
      "zapier 오픈소스 대안",
      "ai 워크플로 자동화"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Activepieces는 MIT 라이선스 코어를 갖춘 직접 호스팅형 자동화 플랫폼이며, README에 따르면 통합 기능을 Claude Desktop, Cursor 등의 MCP 서버로도 쓸 수 있습니다.** AI 에이전트와 플로우를 만드는 채팅도 제공합니다. 모델은 포함되지 않아 로컬 모델을 연결해야 추론이 로컬에 남습니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "Activepieces에서 로컬 모델을 쓸 수 있나요?",
        "answer": "조건부로 가능합니다. 관리 가이드에 따르면 Other (OpenAI Compatible) 제공자는 Ollama, LM Studio 같은 직접 호스팅 모델과 함께 작동하지만, 요금 페이지는 자체 AI 키를 Plus 플랜부터로 적고 Free에는 없다고 표시합니다. 커뮤니티 LocalAI 피스는 대신 LocalAI 서버와 통신합니다.",
        "bullets": [
          "코어는 MIT 라이선스이며 엔터프라이즈 기능은 별도의 상용 라이선스입니다.",
          "명령어 하나로 Docker Compose에 설치할 수 있고 수동 방법도 문서화되어 있습니다.",
          "개발사 문서에 따르면 제품 분석은 기본으로 켜져 있으며 끌 수 있습니다."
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
        "label": "Activepieces 받기",
        "anchor": "get-it"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "Activepieces 설치 방법",
        "anchor": "setup"
      },
      {
        "label": "주요 기능",
        "anchor": "what-is-activepieces"
      },
      {
        "label": "로컬 모델 설정",
        "anchor": "local-setup"
      },
      {
        "label": "하드웨어 요구 사항",
        "anchor": "hardware-requirements"
      },
      {
        "label": "사용 예시",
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
            "text": "Activepieces는 플로우로 앱을 연결하고 AI 에이전트와 MCP 서버를 더한 오픈소스 자동화 플랫폼입니다."
          },
          {
            "type": "plain-terms",
            "text": "트리거와 액션으로 플로우를 만들거나 에이전트에게 작업을 설명하면, 자신의 서버나 Activepieces Cloud에서 실행됩니다."
          }
        ],
        "items": [
          "빌더에는 반복, 분기, 자동 재시도, HTTP 단계, npm 패키지를 쓰는 코드 단계, 버전이 관리되는 플로우가 있습니다.",
          "연동은 피스(piece)라고 부르며, README에 따르면 Claude Desktop이나 Cursor 같은 클라이언트용 MCP 서버로도 쓸 수 있습니다.",
          "AI인 부분은 에이전트, 채팅으로 만든 플로우, AI가 써 주는 단계이고, 트리거, 분기, 연동은 일반적인 자동화입니다.",
          "버전 0.95.0은 2026년 12월 14일에 공개되었습니다.",
          "저장소에는 아랍어, 독일어, 스페인어, 프랑스어, 일본어, 네덜란드어, 포르투갈어, 러시아어, 중국어 화면 번역이 들어 있습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "저장소, 문서, 요금 페이지를 바탕으로 하며 직접 테스트하지는 않았습니다."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Activepieces 받기",
        "content": [
          "**원하는 폴더에서 `curl -fsSL https://get.activepieces.com | sh`를 실행합니다. Docker Compose v2가 필요하며 앱은 `http://localhost:8080`에서 열립니다.**"
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "링크": "[activepieces.com](https://www.activepieces.com)"
          },
          {
            "항목": "소스 코드",
            "링크": "[GitHub의 Activepieces](https://github.com/activepieces/activepieces)"
          },
          {
            "항목": "문서",
            "링크": "[문서](https://www.activepieces.com/docs)"
          },
          {
            "항목": "설치 가이드",
            "링크": "[Docker Compose로 직접 호스팅](https://www.activepieces.com/docs/install/options/docker-compose)"
          },
          {
            "항목": "요금",
            "링크": "[플랜과 요금](https://www.activepieces.com/pricing)"
          },
          {
            "항목": "개인정보처리방침",
            "링크": "[개인정보처리방침](https://www.activepieces.com/privacy)"
          },
          {
            "항목": "서비스 약관",
            "링크": "[서비스 약관](https://www.activepieces.com/terms)"
          },
          {
            "항목": "호스팅 옵션",
            "링크": "[Activepieces Cloud](https://cloud.activepieces.com)"
          }
        ],
        "note": "터미널과 Docker Compose v2가 필요하고 Windows에서는 WSL2도 필요합니다. 원격 스크립트를 셸에 바로 넘기고 싶지 않은 사용자를 위해 수동 Docker Compose 방법도 문서에 있습니다. 생성된 `.env` 파일은 꼭 백업하십시오. `AP_ENCRYPTION_KEY`가 없으면 저장된 연결을 복호화할 수 없습니다. 스크립트는 `AP_EDITION=ee`를 쓰고 Free 플랜으로 시작하며, 유료 기능에는 라이선스가 필요합니다."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "항목",
          "Activepieces"
        ],
        "rows": [
          {
            "항목": "버전",
            "Activepieces": "0.95.0"
          },
          {
            "항목": "최종 업데이트",
            "Activepieces": "2026년 12월 31일"
          },
          {
            "항목": "라이선스",
            "Activepieces": "코어 MIT, 엔터프라이즈 기능은 상용"
          },
          {
            "항목": "플랫폼",
            "Activepieces": "직접 호스팅(Docker Compose, Helm)과 Cloud"
          },
          {
            "항목": "로컬 모델",
            "Activepieces": "OpenAI 호환 엔드포인트, LocalAI 피스"
          },
          {
            "항목": "가격",
            "Activepieces": "직접 호스팅 무료, 유료 플랜은 월 $20부터"
          },
          {
            "항목": "개발사",
            "Activepieces": "Activepieces Inc.(오픈소스 프로젝트)"
          }
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Activepieces 설치 방법",
        "content": [
          "**단계는 Docker Compose 가이드를 따릅니다.**"
        ],
        "numberedItems": [
          "`docker compose version`을 확인합니다. v2가 필요하며 Windows는 WSL2 안에서 실행합니다.",
          "설치할 폴더에서 `curl -fsSL https://get.activepieces.com | sh`를 실행합니다.",
          "`docker compose -p activepieces ps`와 `curl http://localhost:8080/api/v1/health`로 확인한 뒤 `http://localhost:8080`을 엽니다.",
          "생성된 `.env` 파일을 백업합니다.",
          "모델은 Platform admin → AI Center → Providers에서 Other (OpenAI Compatible)에 기본 URL을 등록합니다(아래 요금제 조건 참고)."
        ]
      },
      "whatIs": {
        "id": "what-is-activepieces",
        "title": "Activepieces의 주요 기능",
        "content": [
          "**Activepieces는 트리거와 액션으로 앱을 연결하는 \"플로우\"라는 자동화를 실행하고, 그 위에 AI 에이전트를 얹습니다.** 빌더에는 반복, 분기, 자동 재시도, HTTP와 코드 단계가 있으며 모든 플로우는 버전이 관리됩니다.",
          "에이전트에게는 일상 언어로 작업을 알려 주면, 연동의 액션을 도구로 호출하고 업로드한 파일이나 표에서 정보를 찾아볼 수 있습니다. 문서에 따르면 같은 입력도 실행마다 다르게 처리할 수 있어 플로우와 다릅니다.",
          "채팅은 설명을 바탕으로 플로우를 만들며, 게시 전에 모든 단계를 직접 수정할 수 있습니다. MCP 서버를 쓰면 Claude, ChatGPT, Cursor 같은 클라이언트가 플랫폼의 도구를 실행할 수 있고, 관리자는 도구 그룹을 끌 수 있습니다.",
          "**모든 것이 AI는 아닙니다.** 트리거, 일정, 웹훅, 분기, 반복, 재시도, 연동 자체는 일반적인 자동화이며 모델이 필요하지 않습니다."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "로컬 모델 설정",
        "content": [
          "**Activepieces에는 모델이 포함되어 있지 않으며 사용자가 직접 연결해야 합니다.** 문서화된 방법은 두 가지이며 조건이 서로 다릅니다."
        ],
        "columns": [
          "설정",
          "용도"
        ],
        "rows": [
          {
            "설정": "Other (OpenAI Compatible)",
            "용도": "OpenAI 방식 엔드포인트용 관리자 제공자. 문서는 Ollama와 LM Studio를 언급"
          },
          {
            "설정": "플랜 조건",
            "용도": "요금 페이지: 자체 AI 키는 Plus부터, Free에는 없음"
          },
          {
            "설정": "LocalAI 피스",
            "용도": "커뮤니티 피스. 서버 URL 예: `http://localhost:8080/v1`"
          },
          {
            "설정": "모델 ID",
            "용도": "OpenAI 호환 키에서는 직접 입력"
          },
          {
            "설정": "`AP_SSRF_ALLOW_LIST`",
            "용도": "문서: 사설·루프백 주소는 허용 목록에 넣기 전까지 차단"
          },
          {
            "설정": "Capabilities 페이지",
            "용도": "문서: 임베딩과 웹 검색 설정은 Community Edition에 없음"
          }
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "하드웨어 요구 사항",
        "content": [
          "**플랫폼 자체는 가볍고, 로컬 모델에는 메모리가 따로 필요합니다.**"
        ],
        "items": [
          "**서버:** Docker Compose 가이드 기준 2 vCPU, RAM 4 GB 이상.",
          "**소프트웨어:** Docker Compose v2, Windows는 WSL2.",
          "**포트:** 기본 8080. 사용 중이면 `--port`를 씁니다."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "사용 예시",
        "items": [
          "**채팅으로 플로우 만들기.** 자동화를 설명하고 게시 전에 단계를 손봅니다.",
          "**에이전트에게 맡기기.** 자연어로 작업과 사용할 통합을 알려 줍니다.",
          "**MCP로 도구 공개.** Claude, ChatGPT, Cursor를 연결하며 관리자는 도구 그룹을 끌 수 있습니다."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "흔한 실수",
        "items": [
          "**`.env` 분실.** `AP_ENCRYPTION_KEY`가 없으면 저장된 연결을 복호화할 수 없습니다.",
          "**구버전 `docker-compose` 사용.** 가이드에 따르면 동작하지 않습니다.",
          "**수동 설치에서 빈 시크릿.** `openssl`이 없으면 `tools/deploy.sh`가 성공을 알리지만 값이 비어 있습니다.",
          "**로컬 모델 연결 실패.** 문서에 따르면 사설·루프백 주소는 `AP_SSRF_ALLOW_LIST`에 넣지 않으면 차단됩니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보와 한계",
        "content": [
          "**직접 호스팅이 플로우 데이터를 서버에 두는 것은, 연결한 모델과 서비스도 로컬일 때만입니다.**"
        ],
        "items": [
          "추가한 클라우드 모델 제공자(관리 가이드는 Anthropic, OpenAI, Google Gemini 등을 나열)는 플로우와 에이전트가 보내는 프롬프트를 받습니다.",
          "스프레드시트나 채팅 도구처럼 외부 서비스를 호출하는 피스는 설계상 그 서비스로 데이터를 보냅니다.",
          "개발사의 텔레메트리 페이지에 따르면 제품 분석은 기본으로 켜져 있고, 플랫폼 관리 화면이나 `AP_TELEMETRY_ENABLED=false`로 끌 수 있으며, 개인 정보는 수집하지 않는다고 합니다.",
          "같은 페이지에 따르면 라이선스가 있는 인스턴스는 배포 구성의 일일 스냅샷도 보내며, 별도의 스위치가 있습니다.",
          "개인정보처리방침은 웹사이트와 서비스에서 쓰는 도구로 Google Analytics, Intercom, Mixpanel, Userback을 언급합니다.",
          "환경 변수 문서는 기본 실행 모드를 `UNSANDBOXED`, 기본 네트워크 모드를 `UNRESTRICTED`로 적고 있습니다. 설치 스크립트(2026년 12월 23일 확인)는 `AP_EXECUTION_MODE=SANDBOX_CODE_ONLY`를 설정하지만 네트워크 모드는 설정하지 않으므로, `AP_NETWORK_MODE=STRICT`를 설정하지 않는 한 플로우의 코드는 워커가 닿는 모든 곳에 접근할 수 있습니다.",
          "다른 사람의 개인 데이터를 모델에 보내기 전에 권리 관계를 확인하십시오."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Activepieces와 대안 비교",
        "content": [
          "다음 도구들도 자신의 서버에서 자동화나 AI 워크플로를 만들 수 있습니다."
        ],
        "columns": [
          "도구",
          "이럴 때 선택",
          "가격"
        ],
        "rows": [
          {
            "도구": "Activepieces",
            "이럴 때 선택": "MIT 코어에 에이전트와 MCP가 있는 자동화 도구가 필요할 때",
            "가격": "직접 호스팅 무료, 유료 플랜"
          },
          {
            "도구": "[n8n](/ko/power-local-llm/n8n-review)",
            "이럴 때 선택": "네이티브 LLM 노드가 있는 시각적 워크플로 도구가 필요할 때",
            "가격": "프리미엄, fair-code 라이선스"
          },
          {
            "도구": "[Dify](/ko/power-local-llm/dify-ai-workflow-builder-review)",
            "이럴 때 선택": "RAG와 에이전트가 있는 LLM 앱을 만들 때",
            "가격": "프리미엄"
          },
          {
            "도구": "[Flowise](/ko/power-local-llm/flowise-ai-visual-workflow-builder-review)",
            "이럴 때 선택": "LLM 체인과 에이전트용 시각적 빌더가 필요할 때",
            "가격": "프리미엄, Apache 2.0"
          },
          {
            "도구": "[Langflow](/ko/power-local-llm/langflow-visual-ai-orchestration-review)",
            "이럴 때 선택": "RAG 컴포넌트가 있는 시각적 오케스트레이션이 필요할 때",
            "가격": "무료, MIT"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Activepieces는 무료인가요?",
            "a": "Community Edition은 MIT 라이선스이며 무료로 직접 호스팅할 수 있습니다. 요금 페이지는 Free를 $0(월 1,000 크레딧), Plus를 월 $20, Team을 월 $200로 적고 있으며, 문서에 따르면 모든 플랜을 직접 호스팅으로도 쓸 수 있습니다."
          },
          {
            "q": "전부 오픈소스인가요?",
            "a": "아닙니다. 라이선스 파일은 엔터프라이즈 폴더 밖의 모든 것을 MIT로 두며, 문서에 따르면 직접 호스팅 인스턴스에서 엔터프라이즈 기능을 쓰려면 Activepieces 라이선스가 필요합니다."
          },
          {
            "q": "화면은 어떤 언어를 지원하나요?",
            "a": "저장소에는 아랍어, 독일어, 스페인어, 프랑스어, 일본어, 네덜란드어, 포르투갈어, 러시아어, 중국어 번역이 있습니다. 한국어 파일은 없으므로 한국어 사용자는 영어 화면을 보게 됩니다."
          },
          {
            "q": "API나 MCP 서버가 있나요?",
            "a": "있습니다. 문서에는 REST API 레퍼런스와, 연결된 AI 클라이언트가 쓸 수 있는 도구를 관리자가 고르는 MCP 서버 페이지가 있습니다."
          },
          {
            "q": "어떤 하드웨어가 필요한가요?",
            "a": "Docker Compose 가이드는 모델을 제외하고 최소 2 vCPU와 4 GB RAM을 요구합니다. 로컬 모델은 별도의 메모리가 더 필요합니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "총평",
        "content": [
          "Activepieces는 에이전트와 MCP를 일반 연동의 부가 기능으로 쓰고 싶은, MIT 코어의 직접 호스팅 자동화를 원하는 팀에 어울리며 Docker를 다룰 수 있어야 합니다.",
          "유의할 점: 모델이 포함되어 있지 않고, 로컬 모델 지원은 플랜과 에디션에 따라 다르며, 엔터프라이즈 기능에는 라이선스가 필요하고, 엄격한 네트워크 모드를 설정하지 않으면 플로우의 코드가 워커의 네트워크에 접근할 수 있습니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[GitHub](https://github.com/activepieces/activepieces) — README, 라이선스, 릴리스.",
          "[직접 호스팅 가이드](https://www.activepieces.com/docs/install/options/docker-compose) — 설치 명령과 요구 사항.",
          "[제공자와 키](https://www.activepieces.com/docs/admin-guide/guides/setup-ai-providers) — OpenAI 호환 제공자.",
          "[에이전트](https://www.activepieces.com/docs/agents/overview) — 에이전트의 기능.",
          "[텔레메트리](https://www.activepieces.com/docs/install/configure-operate/telemetry) — 수집 항목과 끄는 방법.",
          "[요금](https://www.activepieces.com/pricing) — 플랜, 가격, AI 키.",
          "[서비스 약관](https://www.activepieces.com/terms) — 회사와 준거법.",
          "[개인정보처리방침](https://www.activepieces.com/privacy) — 사용 도구와 데이터 처리."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[n8n 리뷰](/ko/power-local-llm/n8n-review) — LLM 노드를 갖춘, 직접 호스팅 가능한 또 다른 워크플로 도구.",
          "[Dify 리뷰](/ko/power-local-llm/dify-ai-workflow-builder-review) — RAG와 에이전트가 있는 LLM 앱 빌더.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  }
}
