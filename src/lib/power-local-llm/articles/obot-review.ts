// Obot Review: open-source MCP and LLM gateway (obot-platform/obot)
// Slug: obot-review. Companion to: litellm-review, inference-gateway-review
// Sources (read 2026-12-25, no hands-on testing): obot.ai (home, pricing, privacy, terms), docs.obot.ai v0.30.0 (editions, model
// providers, network requirements, product analytics, tester, installation), GitHub README, releases, commits.
// USD prices are vendor-billed hosted plans (obot.ai/pricing, read 2026-12-25). No founder badge.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorPerson } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  "en": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "originalSource": "https://obot.ai",
    "nugget": {
      "angle": "tester chat can use the vendor's hosted model",
      "fact": "When the LLM gateway has no model provider, a licence is present and Enable Model Proxy is on, the MCP server tester can send the chat, tool definitions and approved tool results to Obot's hosted model service.",
      "sourceUrl": "https://docs.obot.ai/v0.30.0/mcp-gateway/inspector.md",
      "readDate": "2026-12-25"
    },
    "title": "Obot: Its Tester Chat Can Use a Model Hosted by Obot",
    "seoTitle": "Obot: Its Tester Chat Can Use a Model Hosted by Obot",
    "intro": "Obot is an MIT-licensed gateway from Obot AI, Inc. that sits between AI clients, models and MCP servers. You can run it yourself with Docker or Kubernetes, or rent it as a hosted service.",
    "metaDescription": "Obot review: open-source MCP and LLM gateway. With no model provider set, the tester chat can use the vendor’s hosted model. Check before rollout.",
    "twitterDescription": "Obot review: open-source MCP and LLM gateway. With no model provider set, the tester chat can use the vendor’s hosted model. Check before rollout.",
    "audience": "Platform and IT teams who want one controlled entry point for models and MCP tools and need to know which connections leave their network.",
    "readTime": "4 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "obot",
    "targetKeywords": [
      "obot",
      "obot review",
      "mcp gateway self-hosted",
      "obot ollama",
      "open source ai gateway"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Docker",
      "4 GB RAM"
    ],
    "leadAnswerBlock": "**Obot puts model access and MCP tool access behind one server, with policies, budgets and audit logs.** **Before testing with real data, add your own model provider: without one, a licensed install can send the tester chat to a model service hosted by Obot.**",
    "quickAnswerTop": {
      "en": {
        "question": "Does Obot keep everything on your own server?",
        "answer": "It can, with your own models and the right settings. The documentation lists update checks, model price downloads and, in one case, a hosted model for the tester chat. An air-gap mode turns off contact with Obot’s services.",
        "bullets": [
          "Release v0.30.0, published 18 December 2026.",
          "The Docker setup asks for 2 CPU cores, 4 GB RAM and 10 GB of disk.",
          "Self-hosted Community is free for up to 100 users and 100 devices."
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
        "label": "Before You Install Obot",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is Obot?",
        "anchor": "what-is-obot"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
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
            "text": "Obot is a self-hostable gateway that controls which models and MCP tools AI clients can use."
          },
          {
            "type": "plain-terms",
            "text": "Instead of every laptop holding its own keys, clients connect to one server that decides what is allowed and keeps a log."
          }
        ],
        "items": [
          "Maintenance: v0.30.0 was released on 18 December 2026, so no stale-project warning applies.",
          "Works with Ollama and vLLM; private network addresses need a setting switched on per provider.",
          "MIT code in every edition; the licence key only changes limits, login providers and support.",
          "Maker: Obot AI, Inc., with terms under California law."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "This review is based on the website, documentation and repository, read on 25 December 2026. PromptQuorum has not installed or tested Obot."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install Obot",
        "content": "**Check what leaves your network and what the Docker setup can access.**",
        "items": [
          "Tester chat: with no provider in the LLM gateway, a valid licence and Enable Model Proxy on, the [server tester](https://docs.obot.ai/v0.30.0/mcp-gateway/inspector.md) can use Obot’s hosted model, which receives the conversation, tool definitions and approved results. Add a provider or switch the proxy off.",
          "Outbound calls: update checks and model price refreshes go to Obot by default. `OBOT_SERVER_AIRGAP=true` stops contact with Obot’s services; see [network requirements](https://docs.obot.ai/v0.30.0/installation/network-requirements.md).",
          "Local models: for Ollama or vLLM on your network or the same host, turn on [Allow private network addresses](https://docs.obot.ai/v0.30.0/configuration/model-providers.md) on the provider.",
          "Docker socket: the quick start mounts the host’s Docker socket. The README limits this to development, evaluation or trusted single-tenant use.",
          "Logs: the LLM gateway records requests and responses, so decide who may read them."
        ],
        "note": "Every statement above comes from the pages listed under Sources."
      },
      "overview": {
        "id": "what-is-obot",
        "title": "What Is Obot?",
        "content": [
          "**Obot is a control point for AI use in an organisation, not a chat model.** Its MCP gateway publishes approved tool servers, and its LLM gateway offers one endpoint for many model providers.",
          "It can also host MCP servers in containers, keep a catalog of skills and, through Obot Sentry (device management in beta), watch AI tools on laptops."
        ]
      },
      "getIt": {
        "id": "get-it",
        "itemHeadings": true,
        "title": "Get It",
        "content": [
          "**Start with the Docker image for evaluation; use Kubernetes for production.**"
        ],
        "columns": [
          "Option",
          "Details"
        ],
        "rows": [
          {
            "Option": "Quick start",
            "Details": "`docker run` with `ghcr.io/obot-platform/obot:latest`"
          },
          {
            "Option": "Production",
            "Details": "Kubernetes with an external PostgreSQL database"
          },
          {
            "Option": "Price",
            "Details": "Community free; Enterprise on request"
          },
          {
            "Option": "Cloud",
            "Details": "From $199 a month with 10 users ([pricing](https://obot.ai/pricing/))"
          },
          {
            "Option": "Website",
            "Details": "[obot.ai](https://obot.ai)"
          },
          {
            "Option": "Source",
            "Details": "[GitHub](https://github.com/obot-platform/obot)"
          }
        ],
        "note": "The hosted plan has a 30-day free trial and charges $20 a month per added user. Model token costs come from your providers."
      },
      "features": {
        "id": "key-features",
        "title": "Features Confirmed by the Sources",
        "content": [
          "**These come from the README and documentation; none was run here.**"
        ],
        "items": [
          "**MCP gateway.** Combines catalog servers behind one endpoint with access rules per user or group.",
          "**LLM gateway.** OpenAI Chat Completions, Responses and Anthropic Messages formats, with fallbacks and weighted routing.",
          "**Budgets and logs.** Spending limits per team profile and audit logs for model and tool calls.",
          "**Guardrails.** Checks such as secrets and PII detection on requests and responses.",
          "**Sign-in.** Local, Google and GitHub logins; registering the free edition adds providers such as Entra and Okta."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**According to the documentation, prompts, messages and credentials are not part of product analytics, and by default self-hosted installs share usage data only with consent.** Update checks are separate and stay on until you disable them.",
          "Requests to a commercial model go to that provider. In Obot Cloud, the service is run by Obot, and product analytics is always on."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "These are the maker’s statements; PromptQuorum has not inspected network traffic or the code."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competitors and Alternatives",
        "columns": [
          "Tool",
          "Platforms",
          "License",
          "Key difference"
        ],
        "rows": [
          {
            "Tool": "[LiteLLM](/power-local-llm/litellm-review)",
            "Platforms": "macOS, Windows, Linux",
            "License": "MIT core",
            "Key difference": "Model gateway and SDK focused on many providers"
          },
          {
            "Tool": "[Inference Gateway](/power-local-llm/inference-gateway-review)",
            "Platforms": "macOS, Windows, Linux",
            "License": "Apache-2.0",
            "Key difference": "Lean model gateway as a single binary or container"
          }
        ],
        "note": "Neither was tested against Obot."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is Obot free?",
            "a": "The self-hosted Community edition is free for up to 100 users and 100 devices. Larger installs need an Enterprise licence."
          },
          {
            "q": "Can Obot run without internet access?",
            "a": "The documentation describes an air-gap mode. Licences then need an offline licence file, and a new install starts without Obot’s MCP catalog unless you point it at a mirror."
          },
          {
            "q": "Do I need a model provider?",
            "a": "Only for the LLM gateway. The MCP gateway can be used on its own."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Obot suits teams that need to govern both model and tool access and can run containers or Kubernetes. Set your own model providers first, decide on analytics and update checks, and treat the Docker quick start as a trial setup."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Website](https://obot.ai) — project site",
          "[Pricing](https://obot.ai/pricing/) — hosted and enterprise plans",
          "[README](https://github.com/obot-platform/obot) — features and Docker command",
          "[Editions and licensing](https://docs.obot.ai/v0.30.0/enterprise/overview.md) — limits per edition",
          "[Model providers](https://docs.obot.ai/v0.30.0/configuration/model-providers.md) — local model settings",
          "[Server tester](https://docs.obot.ai/v0.30.0/mcp-gateway/inspector.md) — when the hosted model is used",
          "[Network requirements](https://docs.obot.ai/v0.30.0/installation/network-requirements.md) — outbound connections",
          "[Installation](https://docs.obot.ai/installation/overview) — deployment options",
          "[Privacy policy](https://obot.ai/privacy-policy/) — company and data handling",
          "[Release v0.30.0](https://github.com/obot-platform/obot/releases/tag/v0.30.0) — current release"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[LiteLLM](/power-local-llm/litellm-review) — model gateway for many providers.",
          "[Inference Gateway](/power-local-llm/inference-gateway-review) — a lean gateway for model APIs.",
          "[Local AI Software Directory](/directory) — more local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Obot: Its Tester Chat Can Use a Model Hosted by Obot",
      "description": "Obot review: open-source MCP and LLM gateway. With no model provider set, the tester chat can use the vendor’s hosted model. Check before rollout.",
      "url": "https://www.promptquorum.com/power-local-llm/obot-review",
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
      "about": [
        {
          "@type": "Thing",
          "name": "Obot"
        },
        {
          "@type": "Thing",
          "name": "Model Context Protocol"
        },
        {
          "@type": "Thing",
          "name": "AI gateway"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/obot-review"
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
          "name": "Obot Review",
          "item": "https://www.promptquorum.com/power-local-llm/obot-review"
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
    "theme": "Local AI Agents & Tool Use",
    "title": "Obot: Der Test-Chat kann ein Modell von Obot nutzen",
    "seoTitle": "Obot: Der Test-Chat kann ein Modell von Obot nutzen",
    "intro": "Obot ist ein Gateway von Obot AI, Inc. unter MIT-Lizenz, das zwischen KI-Clients, Modellen und MCP-Servern sitzt. Sie betreiben es selbst mit Docker oder Kubernetes oder mieten den gehosteten Dienst.",
    "metaDescription": "Obot im Test: quelloffenes MCP- und LLM-Gateway. Ohne eigenen Modellanbieter kann der Test-Chat das gehostete Modell des Herstellers nutzen.",
    "twitterDescription": "Obot im Test: quelloffenes MCP- und LLM-Gateway. Ohne eigenen Modellanbieter kann der Test-Chat das gehostete Modell des Herstellers nutzen.",
    "audience": "Plattform- und IT-Teams, die einen kontrollierten Zugang zu Modellen und MCP-Werkzeugen wollen und wissen müssen, welche Verbindungen ihr Netz verlassen.",
    "readTime": "4 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "obot",
    "targetKeywords": [
      "obot",
      "obot test",
      "mcp gateway selbst hosten",
      "obot ollama",
      "open source ki gateway"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Docker",
      "4 GB RAM"
    ],
    "leadAnswerBlock": "**Obot bündelt Modell- und MCP-Werkzeugzugriff auf einem Server, mit Richtlinien, Budgets und Prüfprotokollen.** **Legen Sie vor Tests mit echten Daten einen eigenen Modellanbieter an: Ohne ihn kann eine lizenzierte Installation den Test-Chat an einen von Obot gehosteten Modelldienst senden.**",
    "quickAnswerTop": {
      "de": {
        "question": "Bleibt bei Obot alles auf dem eigenen Server?",
        "answer": "Das geht mit eigenen Modellen und passenden Einstellungen. Die Dokumentation nennt Update-Prüfungen, den Abruf von Modellpreisen und in einem Fall ein gehostetes Modell für den Test-Chat. Ein Air-Gap-Modus schaltet den Kontakt zu Obot-Diensten ab.",
        "bullets": [
          "Version v0.30.0, veröffentlicht am 18. Dezember 2026.",
          "Für Docker nennt die Doku 2 CPU-Kerne, 4 GB RAM und 10 GB Speicherplatz.",
          "Die selbst gehostete Community-Edition ist bis 100 Nutzer und 100 Geräte kostenlos."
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
        "label": "Vor der Installation von Obot",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist Obot?",
        "anchor": "what-is-obot"
      },
      {
        "label": "Bezugsquelle",
        "anchor": "get-it"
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
        "label": "Wettbewerber und Alternativen",
        "anchor": "vs-alternatives"
      },
      {
        "label": "Häufig gestellte Fragen",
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
            "text": "Obot ist ein selbst betreibbares Gateway, das steuert, welche Modelle und MCP-Werkzeuge KI-Clients nutzen dürfen."
          },
          {
            "type": "plain-terms",
            "text": "Statt Schlüsseln auf jedem Laptop verbinden sich die Clients mit einem Server, der Zugriffe regelt und protokolliert."
          }
        ],
        "items": [
          "Pflege: v0.30.0 erschien am 18. Dezember 2026, daher gilt keine Warnung wegen Stillstand.",
          "Funktioniert mit Ollama und vLLM; private Netzadressen müssen je Anbieter freigeschaltet werden.",
          "MIT-Code in jeder Edition; der Lizenzschlüssel ändert nur Grenzen, Anmeldeanbieter und Support.",
          "Anbieter: Obot AI, Inc., Vertragsbedingungen nach kalifornischem Recht."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Dieser Test beruht auf Website, Dokumentation und Repository, gelesen am 25. Dezember 2026. PromptQuorum hat Obot weder installiert noch getestet."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation von Obot",
        "content": "**Prüfen Sie, was Ihr Netz verlässt und worauf das Docker-Setup zugreifen kann.**",
        "items": [
          "Test-Chat: Ist im LLM-Gateway kein Anbieter eingerichtet, eine gültige Lizenz vorhanden und Enable Model Proxy aktiv, kann der [Server-Tester](https://docs.obot.ai/v0.30.0/mcp-gateway/inspector.md) das gehostete Modell von Obot nutzen. Es erhält Gespräch, Werkzeugdefinitionen und freigegebene Ergebnisse. Richten Sie einen Anbieter ein oder schalten Sie den Proxy ab.",
          "Ausgehende Verbindungen: Update-Prüfungen und Modellpreise gehen standardmäßig an Obot. `OBOT_SERVER_AIRGAP=true` beendet den Kontakt zu Obot-Diensten; siehe [Netzwerkanforderungen](https://docs.obot.ai/v0.30.0/installation/network-requirements.md).",
          "Lokale Modelle: Für Ollama oder vLLM im eigenen Netz oder auf demselben Rechner aktivieren Sie beim Anbieter [Allow private network addresses](https://docs.obot.ai/v0.30.0/configuration/model-providers.md).",
          "Docker-Socket: Der Schnellstart bindet den Docker-Socket des Hosts ein. Das README beschränkt das auf Entwicklung, Erprobung oder vertrauenswürdige Einzelnutzung.",
          "Protokolle: Das LLM-Gateway zeichnet Anfragen und Antworten auf, klären Sie also, wer sie lesen darf."
        ],
        "note": "Alle Angaben oben stammen von den unter Quellen genannten Seiten."
      },
      "overview": {
        "id": "what-is-obot",
        "title": "Was ist Obot?",
        "content": [
          "**Obot ist eine Kontrollstelle für die KI-Nutzung im Unternehmen, kein Chatmodell.** Das MCP-Gateway stellt freigegebene Werkzeugserver bereit, das LLM-Gateway einen Endpunkt für viele Modellanbieter.",
          "Außerdem hostet es MCP-Server in Containern, führt einen Skill-Katalog und überwacht mit Obot Sentry (Geräteverwaltung in der Beta) KI-Tools auf Laptops."
        ]
      },
      "getIt": {
        "id": "get-it",
        "itemHeadings": true,
        "title": "Bezugsquelle",
        "content": [
          "**Zum Erproben genügt das Docker-Image; für den Produktivbetrieb ist Kubernetes vorgesehen.**"
        ],
        "columns": [
          "Option",
          "Details"
        ],
        "rows": [
          {
            "Option": "Schnellstart",
            "Details": "`docker run` mit `ghcr.io/obot-platform/obot:latest`"
          },
          {
            "Option": "Produktiv",
            "Details": "Kubernetes mit externer PostgreSQL-Datenbank"
          },
          {
            "Option": "Preis",
            "Details": "Community kostenlos; Enterprise auf Anfrage"
          },
          {
            "Option": "Cloud",
            "Details": "Ab 199 $ im Monat mit 10 Nutzern ([Preise](https://obot.ai/pricing/))"
          },
          {
            "Option": "Website",
            "Details": "[obot.ai](https://obot.ai)"
          },
          {
            "Option": "Quellcode",
            "Details": "[GitHub](https://github.com/obot-platform/obot)"
          }
        ],
        "note": "Der gehostete Tarif hat 30 Tage kostenlose Testzeit und kostet 20 $ im Monat je zusätzlichem Nutzer. Token-Kosten rechnen Ihre Modellanbieter ab. Preise in US-Dollar; die Preise in Deutschland können abweichen."
      },
      "features": {
        "id": "key-features",
        "title": "Durch Quellen belegte Funktionen",
        "content": [
          "**Diese Punkte stammen aus README und Dokumentation; keiner wurde hier ausgeführt.**"
        ],
        "items": [
          "**MCP-Gateway.** Fasst Katalogserver hinter einem Endpunkt zusammen, mit Zugriffsregeln je Nutzer oder Gruppe.",
          "**LLM-Gateway.** Formate OpenAI Chat Completions, Responses und Anthropic Messages, mit Ausweichmodellen und gewichtetem Routing.",
          "**Budgets und Protokolle.** Ausgabenlimits je Teamprofil und Prüfprotokolle für Modell- und Werkzeugaufrufe.",
          "**Leitplanken.** Prüfungen wie das Erkennen von Geheimnissen und personenbezogenen Daten.",
          "**Anmeldung.** Lokal, Google und GitHub; die kostenlose Registrierung ergänzt Anbieter wie Entra und Okta."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Laut Dokumentation gehören Prompts, Nachrichten und Zugangsdaten nicht zur Produktanalyse, und selbst gehostete Installationen teilen Nutzungsdaten standardmäßig nur mit Zustimmung.** Update-Prüfungen sind davon getrennt und bleiben an, bis Sie sie abschalten.",
          "Anfragen an ein kommerzielles Modell gehen an dessen Anbieter. Die Obot Cloud betreibt Obot selbst, und die Produktanalyse ist dort immer aktiv."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Das sind Angaben des Anbieters; PromptQuorum hat weder Datenverkehr noch Code geprüft."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Wettbewerber und Alternativen",
        "columns": [
          "Tool",
          "Plattformen",
          "Lizenz",
          "Wichtigster Unterschied"
        ],
        "rows": [
          {
            "Tool": "[LiteLLM](/de/power-local-llm/litellm-review)",
            "Plattformen": "macOS, Windows, Linux",
            "Lizenz": "MIT core",
            "Wichtigster Unterschied": "Modell-Gateway und SDK mit Fokus auf viele Anbieter"
          },
          {
            "Tool": "[Inference Gateway](/de/power-local-llm/inference-gateway-review)",
            "Plattformen": "macOS, Windows, Linux",
            "Lizenz": "Apache-2.0",
            "Wichtigster Unterschied": "Schlankes Modell-Gateway als Binärdatei oder Container"
          }
        ],
        "note": "Keines davon wurde gegen Obot getestet."
      },
      "faq": {
        "id": "faq",
        "title": "Häufig gestellte Fragen",
        "faqs": [
          {
            "q": "Ist Obot kostenlos?",
            "a": "Die selbst gehostete Community-Edition ist bis 100 Nutzer und 100 Geräte kostenlos. Größere Installationen brauchen eine Enterprise-Lizenz."
          },
          {
            "q": "Läuft Obot ohne Internet?",
            "a": "Die Dokumentation beschreibt einen Air-Gap-Modus. Lizenzen brauchen dann eine Offline-Lizenzdatei, und eine neue Installation startet ohne den MCP-Katalog von Obot, sofern Sie keinen Spiegel angeben."
          },
          {
            "q": "Brauche ich einen Modellanbieter?",
            "a": "Nur für das LLM-Gateway. Das MCP-Gateway lässt sich auch allein nutzen."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "Obot passt zu Teams, die Modell- und Werkzeugzugriff gemeinsam steuern und Container oder Kubernetes betreiben können. Richten Sie zuerst eigene Modellanbieter ein, entscheiden Sie über Analyse und Update-Prüfungen und sehen Sie den Docker-Schnellstart als Testaufbau."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Website](https://obot.ai) — Projektseite",
          "[Pricing](https://obot.ai/pricing/) — Cloud- und Enterprise-Tarife",
          "[README](https://github.com/obot-platform/obot) — Funktionen und Docker-Befehl",
          "[Editions and licensing](https://docs.obot.ai/v0.30.0/enterprise/overview.md) — Grenzen je Edition",
          "[Model providers](https://docs.obot.ai/v0.30.0/configuration/model-providers.md) — Einstellungen für lokale Modelle",
          "[Server tester](https://docs.obot.ai/v0.30.0/mcp-gateway/inspector.md) — Nutzung des gehosteten Modells",
          "[Network requirements](https://docs.obot.ai/v0.30.0/installation/network-requirements.md) — ausgehende Verbindungen",
          "[Installation](https://docs.obot.ai/installation/overview) — Installationswege",
          "[Privacy policy](https://obot.ai/privacy-policy/) — Firma und Datenverarbeitung",
          "[Release v0.30.0](https://github.com/obot-platform/obot/releases/tag/v0.30.0) — aktuelle Version"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[LiteLLM](/de/power-local-llm/litellm-review) — Modell-Gateway für viele Anbieter.",
          "[Inference Gateway](/de/power-local-llm/inference-gateway-review) — schlankes Gateway für Modell-APIs.",
          "[Verzeichnis für lokale-KI-Software](/de/directory) — weitere Tools für lokale KI."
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
    "theme": "Local AI Agents & Tool Use",
    "title": "Obot : le chat de test peut utiliser un modèle d’Obot",
    "seoTitle": "Obot : le chat de test peut utiliser un modèle d’Obot",
    "intro": "Obot est une passerelle sous licence MIT d’Obot AI, Inc., placée entre les clients IA, les modèles et les serveurs MCP. Vous l’exploitez vous-même avec Docker ou Kubernetes, ou louez le service hébergé.",
    "metaDescription": "Avis sur Obot : passerelle MCP et LLM libre. Sans fournisseur de modèle, le chat de test peut utiliser le modèle hébergé par l’éditeur, à vérifier.",
    "twitterDescription": "Avis sur Obot : passerelle MCP et LLM libre. Sans fournisseur de modèle, le chat de test peut utiliser le modèle hébergé par l’éditeur, à vérifier.",
    "audience": "Équipes plateforme et informatique qui veulent un accès contrôlé aux modèles et aux outils MCP et doivent savoir quelles connexions sortent de leur réseau.",
    "readTime": "4 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "obot",
    "targetKeywords": [
      "obot",
      "obot avis",
      "passerelle mcp auto-hébergée",
      "obot ollama",
      "passerelle ia open source"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Docker",
      "4 GB RAM"
    ],
    "leadAnswerBlock": "**Obot regroupe l’accès aux modèles et aux outils MCP sur un serveur, avec règles, budgets et journaux d’audit.** **Avant de tester avec des données réelles, ajoutez votre fournisseur de modèle : sans lui, une installation sous licence peut envoyer le chat de test à un modèle hébergé par Obot.**",
    "quickAnswerTop": {
      "fr": {
        "question": "Avec Obot, tout reste-t-il sur votre serveur ?",
        "answer": "C’est possible avec vos modèles et les bons réglages. La documentation cite les vérifications de mise à jour, le téléchargement des tarifs de modèles et, dans un cas, un modèle hébergé pour le chat de test. Un mode isolé coupe le contact avec les services d’Obot.",
        "bullets": [
          "Version v0.30.0, publiée le 18 décembre 2026.",
          "L’installation Docker demande 2 cœurs, 4 Go de RAM et 10 Go de disque.",
          "L’édition Community auto-hébergée est gratuite jusqu’à 100 utilisateurs et 100 appareils."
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
        "label": "Avant d’installer Obot",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que Obot ?",
        "anchor": "what-is-obot"
      },
      {
        "label": "Obtenir",
        "anchor": "get-it"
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
            "text": "Obot est une passerelle auto-hébergeable qui contrôle les modèles et outils MCP accessibles aux clients IA."
          },
          {
            "type": "plain-terms",
            "text": "Au lieu de clés sur chaque portable, les clients se connectent à un serveur qui autorise et journalise."
          }
        ],
        "items": [
          "Maintenance : la v0.30.0 date du 18 décembre 2026, aucune alerte d’abandon ne s’applique.",
          "Compatible avec Ollama et vLLM ; les adresses privées doivent être autorisées fournisseur par fournisseur.",
          "Code MIT dans toutes les éditions ; la clé de licence ne change que les limites, les connexions et le support.",
          "Éditeur : Obot AI, Inc., conditions soumises au droit californien."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Cet avis repose sur le site, la documentation et le dépôt, lus le 25 décembre 2026. PromptQuorum n’a ni installé ni testé Obot."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer Obot",
        "content": "**Vérifiez ce qui sort de votre réseau et ce que l’installation Docker peut atteindre.**",
        "items": [
          "Chat de test : sans fournisseur dans la passerelle LLM, avec une licence valide et Enable Model Proxy actif, le [testeur de serveurs](https://docs.obot.ai/v0.30.0/mcp-gateway/inspector.md) peut utiliser le modèle hébergé par Obot, qui reçoit la conversation, les définitions d’outils et les résultats approuvés. Ajoutez un fournisseur ou désactivez le proxy.",
          "Connexions sortantes : les vérifications de mise à jour et les tarifs de modèles passent par Obot par défaut. `OBOT_SERVER_AIRGAP=true` coupe le contact ; voir les [besoins réseau](https://docs.obot.ai/v0.30.0/installation/network-requirements.md).",
          "Modèles locaux : pour Ollama ou vLLM sur votre réseau ou la même machine, activez [Allow private network addresses](https://docs.obot.ai/v0.30.0/configuration/model-providers.md) sur le fournisseur.",
          "Socket Docker : le démarrage rapide monte le socket Docker de l’hôte. Le README le réserve au développement, à l’évaluation ou à un usage mono-client de confiance.",
          "Journaux : la passerelle LLM enregistre requêtes et réponses ; décidez qui peut les lire."
        ],
        "note": "Toutes les affirmations ci-dessus viennent des pages citées dans les sources."
      },
      "overview": {
        "id": "what-is-obot",
        "title": "Qu’est-ce que Obot ?",
        "content": [
          "**Obot est un point de contrôle de l’usage de l’IA, pas un modèle de chat.** Sa passerelle MCP publie des serveurs d’outils approuvés, sa passerelle LLM offre un point d’accès unique à de nombreux fournisseurs.",
          "Il peut aussi héberger des serveurs MCP en conteneurs, tenir un catalogue de skills et, avec Obot Sentry (gestion des appareils en bêta), surveiller les outils IA des portables."
        ]
      },
      "getIt": {
        "id": "get-it",
        "itemHeadings": true,
        "title": "Obtenir",
        "content": [
          "**Commencez par l’image Docker pour évaluer ; passez à Kubernetes en production.**"
        ],
        "columns": [
          "Option",
          "Détails"
        ],
        "rows": [
          {
            "Option": "Démarrage",
            "Détails": "`docker run` avec `ghcr.io/obot-platform/obot:latest`"
          },
          {
            "Option": "Production",
            "Détails": "Kubernetes avec une base PostgreSQL externe"
          },
          {
            "Option": "Prix",
            "Détails": "Community gratuite ; Enterprise sur demande"
          },
          {
            "Option": "Cloud",
            "Détails": "À partir de 199 $ par mois pour 10 utilisateurs ([tarifs](https://obot.ai/pricing/))"
          },
          {
            "Option": "Site",
            "Détails": "[obot.ai](https://obot.ai)"
          },
          {
            "Option": "Code",
            "Détails": "[GitHub](https://github.com/obot-platform/obot)"
          }
        ],
        "note": "L’offre hébergée propose 30 jours d’essai et facture 20 $ par mois par utilisateur supplémentaire. Les tokens sont facturés par vos fournisseurs. Prix en dollars US ; les prix en France peuvent varier."
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions confirmées par les sources",
        "content": [
          "**Ces points viennent du README et de la documentation ; aucun n’a été exécuté ici.**"
        ],
        "items": [
          "**Passerelle MCP.** Réunit des serveurs du catalogue derrière un point d’accès, avec des droits par utilisateur ou groupe.",
          "**Passerelle LLM.** Formats OpenAI Chat Completions, Responses et Anthropic Messages, avec secours et routage pondéré.",
          "**Budgets et journaux.** Plafonds de dépense par profil d’équipe et audit des appels aux modèles et aux outils.",
          "**Garde-fous.** Contrôles comme la détection de secrets et de données personnelles.",
          "**Connexion.** Comptes locaux, Google et GitHub ; l’enregistrement gratuit ajoute Entra, Okta et d’autres."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**Selon la documentation, prompts, messages et identifiants ne font pas partie des statistiques d’usage, et par défaut les installations auto-hébergées ne les partagent qu’avec consentement.** Les vérifications de mise à jour sont distinctes et restent actives tant que vous ne les coupez pas.",
          "Les requêtes vers un modèle commercial vont chez ce fournisseur. Obot Cloud est exploité par Obot, et les statistiques y sont toujours activées."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Ce sont les déclarations de l’éditeur ; PromptQuorum n’a inspecté ni le trafic ni le code."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concurrents et alternatives",
        "columns": [
          "Outil",
          "Plateformes",
          "Licence",
          "Différence principale"
        ],
        "rows": [
          {
            "Outil": "[LiteLLM](/fr/power-local-llm/litellm-review)",
            "Plateformes": "macOS, Windows, Linux",
            "Licence": "MIT core",
            "Différence principale": "Passerelle et SDK centrés sur de nombreux fournisseurs"
          },
          {
            "Outil": "[Inference Gateway](/fr/power-local-llm/inference-gateway-review)",
            "Plateformes": "macOS, Windows, Linux",
            "Licence": "Apache-2.0",
            "Différence principale": "Passerelle légère en binaire ou conteneur"
          }
        ],
        "note": "Aucun n’a été testé face à Obot."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Obot est-il gratuit ?",
            "a": "L’édition Community auto-hébergée est gratuite jusqu’à 100 utilisateurs et 100 appareils. Au-delà, il faut une licence Enterprise."
          },
          {
            "q": "Obot fonctionne-t-il sans Internet ?",
            "a": "La documentation décrit un mode isolé. Les licences demandent alors un fichier hors ligne, et une nouvelle installation démarre sans le catalogue MCP d’Obot, sauf si vous indiquez un miroir."
          },
          {
            "q": "Faut-il un fournisseur de modèle ?",
            "a": "Seulement pour la passerelle LLM. La passerelle MCP peut servir seule."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Obot convient aux équipes qui veulent encadrer l’accès aux modèles et aux outils et savent exploiter des conteneurs ou Kubernetes. Ajoutez d’abord vos fournisseurs, tranchez sur les statistiques et les mises à jour, et considérez le démarrage Docker comme un essai."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Website](https://obot.ai) — site du projet",
          "[Pricing](https://obot.ai/pricing/) — offres cloud et Enterprise",
          "[README](https://github.com/obot-platform/obot) — fonctions et commande Docker",
          "[Editions and licensing](https://docs.obot.ai/v0.30.0/enterprise/overview.md) — limites par édition",
          "[Model providers](https://docs.obot.ai/v0.30.0/configuration/model-providers.md) — réglages des modèles locaux",
          "[Server tester](https://docs.obot.ai/v0.30.0/mcp-gateway/inspector.md) — usage du modèle hébergé",
          "[Network requirements](https://docs.obot.ai/v0.30.0/installation/network-requirements.md) — connexions sortantes",
          "[Installation](https://docs.obot.ai/installation/overview) — modes d’installation",
          "[Privacy policy](https://obot.ai/privacy-policy/) — société et données",
          "[Release v0.30.0](https://github.com/obot-platform/obot/releases/tag/v0.30.0) — version actuelle"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[LiteLLM](/fr/power-local-llm/litellm-review) — passerelle de modèles multi-fournisseurs.",
          "[Inference Gateway](/fr/power-local-llm/inference-gateway-review) — passerelle légère pour les API de modèles.",
          "[Annuaire des logiciels d’IA locale](/fr/directory) — d’autres outils d’IA locale."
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
    "theme": "Local AI Agents & Tool Use",
    "title": "Obot: el chat de prueba puede usar un modelo de Obot",
    "seoTitle": "Obot: el chat de prueba puede usar un modelo de Obot",
    "intro": "Obot es una pasarela con licencia MIT de Obot AI, Inc. situada entre clientes de IA, modelos y servidores MCP. Puedes operarla con Docker o Kubernetes, o contratar el servicio alojado.",
    "metaDescription": "Análisis de Obot: pasarela MCP y LLM de código abierto. Sin proveedor de modelos, el chat de prueba puede usar el modelo alojado por la empresa.",
    "twitterDescription": "Análisis de Obot: pasarela MCP y LLM de código abierto. Sin proveedor de modelos, el chat de prueba puede usar el modelo alojado por la empresa.",
    "audience": "Equipos de plataforma e informática que quieren un acceso controlado a modelos y herramientas MCP y necesitan saber qué conexiones salen de su red.",
    "readTime": "4 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "obot",
    "targetKeywords": [
      "obot",
      "obot análisis",
      "pasarela mcp autoalojada",
      "obot ollama",
      "pasarela de ia de código abierto"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Docker",
      "4 GB RAM"
    ],
    "leadAnswerBlock": "**Obot reúne el acceso a modelos y herramientas MCP en un servidor, con políticas, presupuestos y registros de auditoría.** **Antes de probar con datos reales, añade tu proveedor de modelos: sin él, una instalación con licencia puede enviar el chat de prueba a un modelo alojado por Obot.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Con Obot todo se queda en tu servidor?",
        "answer": "Es posible con modelos propios y los ajustes correctos. La documentación cita comprobaciones de actualización, descarga de precios de modelos y, en un caso, un modelo alojado para el chat de prueba. Un modo aislado corta el contacto con los servicios de Obot.",
        "bullets": [
          "Versión v0.30.0, publicada el 18 de diciembre de 2026.",
          "La instalación con Docker pide 2 núcleos, 4 GB de RAM y 10 GB de disco.",
          "La edición Community autoalojada es gratuita hasta 100 usuarios y 100 dispositivos."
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
        "label": "Antes de instalar Obot",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es Obot?",
        "anchor": "what-is-obot"
      },
      {
        "label": "Cómo obtenerlo",
        "anchor": "get-it"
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
            "text": "Obot es una pasarela autoalojable que controla qué modelos y herramientas MCP pueden usar los clientes de IA."
          },
          {
            "type": "plain-terms",
            "text": "En lugar de claves en cada portátil, los clientes se conectan a un servidor que autoriza y registra."
          }
        ],
        "items": [
          "Mantenimiento: la v0.30.0 es del 18 de diciembre de 2026, así que no hay aviso de abandono.",
          "Funciona con Ollama y vLLM; las direcciones privadas se habilitan proveedor por proveedor.",
          "Código MIT en todas las ediciones; la clave de licencia solo cambia límites, inicios de sesión y soporte.",
          "Empresa: Obot AI, Inc., con condiciones regidas por la ley de California."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Este análisis se basa en la web, la documentación y el repositorio, leídos el 25 de diciembre de 2026. PromptQuorum no ha instalado ni probado Obot."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar Obot",
        "content": "**Comprueba qué sale de tu red y a qué puede acceder la instalación con Docker.**",
        "items": [
          "Chat de prueba: sin proveedor en la pasarela LLM, con una licencia válida y Enable Model Proxy activado, el [probador de servidores](https://docs.obot.ai/v0.30.0/mcp-gateway/inspector.md) puede usar el modelo alojado por Obot, que recibe la conversación, las definiciones de herramientas y los resultados aprobados. Añade un proveedor o desactiva el proxy.",
          "Conexiones salientes: las comprobaciones de actualización y los precios de modelos van a Obot por defecto. `OBOT_SERVER_AIRGAP=true` corta el contacto; consulta los [requisitos de red](https://docs.obot.ai/v0.30.0/installation/network-requirements.md).",
          "Modelos locales: para Ollama o vLLM en tu red o en el mismo equipo, activa [Allow private network addresses](https://docs.obot.ai/v0.30.0/configuration/model-providers.md) en el proveedor.",
          "Socket de Docker: el inicio rápido monta el socket de Docker del host. El README lo limita a desarrollo, evaluación o un único inquilino de confianza.",
          "Registros: la pasarela LLM guarda peticiones y respuestas; decide quién puede leerlas."
        ],
        "note": "Todo lo anterior procede de las páginas citadas en las fuentes."
      },
      "overview": {
        "id": "what-is-obot",
        "title": "¿Qué es Obot?",
        "content": [
          "**Obot es un punto de control del uso de la IA, no un modelo de chat.** Su pasarela MCP publica servidores de herramientas aprobados y su pasarela LLM ofrece un único punto de acceso a muchos proveedores.",
          "También puede alojar servidores MCP en contenedores, mantener un catálogo de skills y, con Obot Sentry (gestión de dispositivos en beta), vigilar herramientas de IA en portátiles."
        ]
      },
      "getIt": {
        "id": "get-it",
        "itemHeadings": true,
        "title": "Cómo obtenerlo",
        "content": [
          "**Empieza con la imagen de Docker para evaluar; usa Kubernetes en producción.**"
        ],
        "columns": [
          "Opción",
          "Detalles"
        ],
        "rows": [
          {
            "Opción": "Inicio rápido",
            "Detalles": "`docker run` con `ghcr.io/obot-platform/obot:latest`"
          },
          {
            "Opción": "Producción",
            "Detalles": "Kubernetes con una base PostgreSQL externa"
          },
          {
            "Opción": "Precio",
            "Detalles": "Community gratis; Enterprise a consultar"
          },
          {
            "Opción": "Nube",
            "Detalles": "Desde 199 $ al mes con 10 usuarios ([precios](https://obot.ai/pricing/))"
          },
          {
            "Opción": "Web",
            "Detalles": "[obot.ai](https://obot.ai)"
          },
          {
            "Opción": "Código",
            "Detalles": "[GitHub](https://github.com/obot-platform/obot)"
          }
        ],
        "note": "El plan alojado tiene 30 días de prueba y cobra 20 $ al mes por usuario adicional. Los tokens los facturan tus proveedores. Los precios en tu país pueden variar según impuestos locales."
      },
      "features": {
        "id": "key-features",
        "title": "Funciones confirmadas por las fuentes",
        "content": [
          "**Estos puntos proceden del README y la documentación; aquí no se ejecutó ninguno.**"
        ],
        "items": [
          "**Pasarela MCP.** Agrupa servidores del catálogo tras un punto de acceso, con permisos por usuario o grupo.",
          "**Pasarela LLM.** Formatos OpenAI Chat Completions, Responses y Anthropic Messages, con respaldo y enrutado ponderado.",
          "**Presupuestos y registros.** Límites de gasto por perfil de equipo y auditoría de llamadas a modelos y herramientas.",
          "**Barreras.** Controles como la detección de secretos y datos personales.",
          "**Inicio de sesión.** Cuentas locales, Google y GitHub; el registro gratuito añade Entra, Okta y otros."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**Según la documentación, los prompts, mensajes y credenciales no forman parte de las estadísticas de producto, y por defecto las instalaciones propias solo comparten datos de uso con consentimiento.** Las comprobaciones de actualización van aparte y siguen activas hasta que las desactives.",
          "Las peticiones a un modelo comercial van a ese proveedor. Obot Cloud lo opera Obot, y allí las estadísticas están siempre activas."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Son afirmaciones de la empresa; PromptQuorum no ha inspeccionado el tráfico ni el código."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competidores y alternativas",
        "columns": [
          "Herramienta",
          "Plataformas",
          "Licencia",
          "Diferencia principal"
        ],
        "rows": [
          {
            "Herramienta": "[LiteLLM](/es/power-local-llm/litellm-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Licencia": "MIT core",
            "Diferencia principal": "Pasarela y SDK centrados en muchos proveedores"
          },
          {
            "Herramienta": "[Inference Gateway](/es/power-local-llm/inference-gateway-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Licencia": "Apache-2.0",
            "Diferencia principal": "Pasarela ligera como binario o contenedor"
          }
        ],
        "note": "Ninguna se probó frente a Obot."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Es gratis Obot?",
            "a": "La edición Community autoalojada es gratuita hasta 100 usuarios y 100 dispositivos. Para más se necesita licencia Enterprise."
          },
          {
            "q": "¿Funciona Obot sin Internet?",
            "a": "La documentación describe un modo aislado. Las licencias exigen entonces un archivo sin conexión y una instalación nueva arranca sin el catálogo MCP de Obot salvo que indiques una réplica."
          },
          {
            "q": "¿Necesito un proveedor de modelos?",
            "a": "Solo para la pasarela LLM. La pasarela MCP puede usarse sola."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "Obot encaja en equipos que quieren gobernar el acceso a modelos y herramientas y pueden operar contenedores o Kubernetes. Configura primero tus proveedores, decide sobre estadísticas y actualizaciones y trata el inicio rápido con Docker como una prueba."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Website](https://obot.ai) — sitio del proyecto",
          "[Pricing](https://obot.ai/pricing/) — planes en la nube y Enterprise",
          "[README](https://github.com/obot-platform/obot) — funciones y comando Docker",
          "[Editions and licensing](https://docs.obot.ai/v0.30.0/enterprise/overview.md) — límites por edición",
          "[Model providers](https://docs.obot.ai/v0.30.0/configuration/model-providers.md) — ajustes de modelos locales",
          "[Server tester](https://docs.obot.ai/v0.30.0/mcp-gateway/inspector.md) — uso del modelo alojado",
          "[Network requirements](https://docs.obot.ai/v0.30.0/installation/network-requirements.md) — conexiones salientes",
          "[Installation](https://docs.obot.ai/installation/overview) — opciones de instalación",
          "[Privacy policy](https://obot.ai/privacy-policy/) — empresa y datos",
          "[Release v0.30.0](https://github.com/obot-platform/obot/releases/tag/v0.30.0) — versión actual"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[LiteLLM](/es/power-local-llm/litellm-review) — pasarela de modelos para muchos proveedores.",
          "[Inference Gateway](/es/power-local-llm/inference-gateway-review) — pasarela ligera para API de modelos.",
          "[Directorio de software de IA local](/es/directory) — más herramientas de IA local."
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
    "theme": "Local AI Agents & Tool Use",
    "title": "Obot: o chat de teste pode usar um modelo da Obot",
    "seoTitle": "Obot: o chat de teste pode usar um modelo da Obot",
    "intro": "O Obot é um gateway sob licença MIT da Obot AI, Inc., entre clientes de IA, modelos e servidores MCP. Você pode operá-lo com Docker ou Kubernetes ou contratar o serviço hospedado.",
    "metaDescription": "Análise do Obot: gateway MCP e LLM de código aberto. Sem provedor de modelos, o chat de teste pode usar o modelo hospedado pela própria empresa.",
    "twitterDescription": "Análise do Obot: gateway MCP e LLM de código aberto. Sem provedor de modelos, o chat de teste pode usar o modelo hospedado pela própria empresa.",
    "audience": "Times de plataforma e TI que querem acesso controlado a modelos e ferramentas MCP e precisam saber quais conexões saem da rede.",
    "readTime": "4 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "obot",
    "targetKeywords": [
      "obot",
      "obot análise",
      "gateway mcp auto-hospedado",
      "obot ollama",
      "gateway de ia open source"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Docker",
      "4 GB RAM"
    ],
    "leadAnswerBlock": "**O Obot reúne o acesso a modelos e ferramentas MCP em um servidor, com políticas, orçamentos e logs de auditoria.** **Antes de testar com dados reais, adicione o seu provedor de modelos: sem ele, uma instalação licenciada pode enviar o chat de teste a um modelo hospedado pela Obot.**",
    "quickAnswerTop": {
      "pt": {
        "question": "Com o Obot, tudo fica no seu servidor?",
        "answer": "É possível com modelos próprios e os ajustes certos. A documentação cita verificações de atualização, download de preços de modelos e, em um caso, um modelo hospedado para o chat de teste. Um modo isolado corta o contato com os serviços da Obot.",
        "bullets": [
          "Versão v0.30.0, publicada em 18 de dezembro de 2026.",
          "A instalação com Docker pede 2 núcleos, 4 GB de RAM e 10 GB de disco.",
          "A edição Community auto-hospedada é gratuita até 100 usuários e 100 dispositivos."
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
        "label": "Antes de instalar o Obot",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o Obot?",
        "anchor": "what-is-obot"
      },
      {
        "label": "Como obter",
        "anchor": "get-it"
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
            "text": "O Obot é um gateway auto-hospedável que controla quais modelos e ferramentas MCP os clientes de IA podem usar."
          },
          {
            "type": "plain-terms",
            "text": "Em vez de chaves em cada notebook, os clientes se conectam a um servidor que autoriza e registra."
          }
        ],
        "items": [
          "Manutenção: a v0.30.0 é de 18 de dezembro de 2026, então não há aviso de abandono.",
          "Funciona com Ollama e vLLM; endereços privados são liberados provedor por provedor.",
          "Código MIT em todas as edições; a chave de licença muda só limites, logins e suporte.",
          "Empresa: Obot AI, Inc., com termos regidos pela lei da Califórnia."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Esta análise se baseia no site, na documentação e no repositório, lidos em 25 de dezembro de 2026. A PromptQuorum não instalou nem testou o Obot."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o Obot",
        "content": "**Confira o que sai da sua rede e o que a instalação com Docker consegue acessar.**",
        "items": [
          "Chat de teste: sem provedor no gateway LLM, com licença válida e Enable Model Proxy ligado, o [testador de servidores](https://docs.obot.ai/v0.30.0/mcp-gateway/inspector.md) pode usar o modelo hospedado pela Obot, que recebe a conversa, as definições de ferramentas e os resultados aprovados. Adicione um provedor ou desligue o proxy.",
          "Conexões de saída: verificações de atualização e preços de modelos vão para a Obot por padrão. `OBOT_SERVER_AIRGAP=true` corta o contato; veja os [requisitos de rede](https://docs.obot.ai/v0.30.0/installation/network-requirements.md).",
          "Modelos locais: para Ollama ou vLLM na sua rede ou no mesmo computador, ative [Allow private network addresses](https://docs.obot.ai/v0.30.0/configuration/model-providers.md) no provedor.",
          "Socket do Docker: o início rápido monta o socket Docker do host. O README limita isso a desenvolvimento, avaliação ou um único locatário confiável.",
          "Logs: o gateway LLM grava requisições e respostas; decida quem pode lê-las."
        ],
        "note": "Tudo acima vem das páginas listadas nas fontes."
      },
      "overview": {
        "id": "what-is-obot",
        "title": "O que é o Obot?",
        "content": [
          "**O Obot é um ponto de controle do uso de IA, não um modelo de chat.** O gateway MCP publica servidores de ferramentas aprovados e o gateway LLM oferece um único endpoint para muitos provedores.",
          "Ele também hospeda servidores MCP em contêineres, mantém um catálogo de skills e, com o Obot Sentry (gestão de dispositivos em beta), acompanha ferramentas de IA em notebooks."
        ]
      },
      "getIt": {
        "id": "get-it",
        "itemHeadings": true,
        "title": "Como obter",
        "content": [
          "**Comece pela imagem Docker para avaliar; use Kubernetes em produção.**"
        ],
        "columns": [
          "Opção",
          "Detalhes"
        ],
        "rows": [
          {
            "Opção": "Início rápido",
            "Detalhes": "`docker run` com `ghcr.io/obot-platform/obot:latest`"
          },
          {
            "Opção": "Produção",
            "Detalhes": "Kubernetes com banco PostgreSQL externo"
          },
          {
            "Opção": "Preço",
            "Detalhes": "Community grátis; Enterprise sob consulta"
          },
          {
            "Opção": "Nuvem",
            "Detalhes": "A partir de US$ 199 por mês com 10 usuários ([preços](https://obot.ai/pricing/))"
          },
          {
            "Opção": "Site",
            "Detalhes": "[obot.ai](https://obot.ai)"
          },
          {
            "Opção": "Código",
            "Detalhes": "[GitHub](https://github.com/obot-platform/obot)"
          }
        ],
        "note": "O plano hospedado tem 30 dias de teste e cobra US$ 20 por mês por usuário adicional. Os tokens são cobrados pelos seus provedores. Os preços no Brasil podem variar bastante devido a impostos de importação."
      },
      "features": {
        "id": "key-features",
        "title": "Recursos confirmados pelas fontes",
        "content": [
          "**Estes pontos vêm do README e da documentação; nenhum foi executado aqui.**"
        ],
        "items": [
          "**Gateway MCP.** Agrupa servidores do catálogo em um endpoint, com permissões por usuário ou grupo.",
          "**Gateway LLM.** Formatos OpenAI Chat Completions, Responses e Anthropic Messages, com reserva e roteamento ponderado.",
          "**Orçamentos e logs.** Limites de gasto por perfil de equipe e auditoria de chamadas a modelos e ferramentas.",
          "**Proteções.** Verificações como detecção de segredos e dados pessoais.",
          "**Login.** Contas locais, Google e GitHub; o registro gratuito acrescenta Entra, Okta e outros."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**Segundo a documentação, prompts, mensagens e credenciais não fazem parte das estatísticas de produto, e por padrão instalações próprias só compartilham dados de uso com consentimento.** As verificações de atualização são separadas e seguem ativas até você desligar.",
          "Requisições a um modelo comercial vão para esse provedor. O Obot Cloud é operado pela Obot, e lá as estatísticas ficam sempre ligadas."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "São declarações da empresa; a PromptQuorum não inspecionou o tráfego nem o código."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concorrentes e alternativas",
        "columns": [
          "Ferramenta",
          "Plataformas",
          "Licença",
          "Principal diferença"
        ],
        "rows": [
          {
            "Ferramenta": "[LiteLLM](/pt/power-local-llm/litellm-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Licença": "MIT core",
            "Principal diferença": "Gateway e SDK voltados a muitos provedores"
          },
          {
            "Ferramenta": "[Inference Gateway](/pt/power-local-llm/inference-gateway-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Licença": "Apache-2.0",
            "Principal diferença": "Gateway enxuto como binário ou contêiner"
          }
        ],
        "note": "Nenhum foi testado contra o Obot."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Obot é gratuito?",
            "a": "A edição Community auto-hospedada é gratuita até 100 usuários e 100 dispositivos. Acima disso é preciso licença Enterprise."
          },
          {
            "q": "O Obot funciona sem internet?",
            "a": "A documentação descreve um modo isolado. As licenças passam a exigir um arquivo offline, e uma instalação nova começa sem o catálogo MCP da Obot, a menos que você aponte um espelho."
          },
          {
            "q": "Preciso de um provedor de modelos?",
            "a": "Só para o gateway LLM. O gateway MCP pode ser usado sozinho."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O Obot serve a times que precisam controlar o acesso a modelos e ferramentas e conseguem operar contêineres ou Kubernetes. Configure antes os seus provedores, decida sobre estatísticas e atualizações e trate o início rápido com Docker como teste."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Website](https://obot.ai) — site do projeto",
          "[Pricing](https://obot.ai/pricing/) — planos em nuvem e Enterprise",
          "[README](https://github.com/obot-platform/obot) — recursos e comando Docker",
          "[Editions and licensing](https://docs.obot.ai/v0.30.0/enterprise/overview.md) — limites por edição",
          "[Model providers](https://docs.obot.ai/v0.30.0/configuration/model-providers.md) — ajustes de modelos locais",
          "[Server tester](https://docs.obot.ai/v0.30.0/mcp-gateway/inspector.md) — uso do modelo hospedado",
          "[Network requirements](https://docs.obot.ai/v0.30.0/installation/network-requirements.md) — conexões de saída",
          "[Installation](https://docs.obot.ai/installation/overview) — formas de instalação",
          "[Privacy policy](https://obot.ai/privacy-policy/) — empresa e dados",
          "[Release v0.30.0](https://github.com/obot-platform/obot/releases/tag/v0.30.0) — versão atual"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[LiteLLM](/pt/power-local-llm/litellm-review) — gateway de modelos para muitos provedores.",
          "[Inference Gateway](/pt/power-local-llm/inference-gateway-review) — gateway enxuto para APIs de modelos.",
          "[Diretório de software de IA local](/pt/directory) — mais ferramentas de IA local."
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
    "theme": "Local AI Agents & Tool Use",
    "title": "Obot：テスト用チャットがObot側のモデルを使う場合",
    "seoTitle": "Obot：テスト用チャットがObot側のモデルを使う場合",
    "intro": "ObotはObot AI, Inc.のMITライセンスのゲートウェイで、AIクライアント、モデル、MCPサーバーの間に置きます。DockerやKubernetesで自分で運用するか、ホスト版を契約できます。",
    "metaDescription": "Obotレビュー：オープンソースのMCP・LLMゲートウェイ。モデル提供元が未設定だと、テスト用チャットがObot社ホストのモデルを使うことがあります。",
    "twitterDescription": "Obotレビュー：オープンソースのMCP・LLMゲートウェイ。モデル提供元が未設定だと、テスト用チャットがObot社ホストのモデルを使うことがあります。",
    "audience": "モデルとMCPツールへのアクセスを一元管理したく、どの通信がネットワーク外へ出るかを知りたいプラットフォーム担当や情報システム担当向けです。",
    "readTime": "4分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "obot",
    "targetKeywords": [
      "obot",
      "obot レビュー",
      "mcpゲートウェイ セルフホスト",
      "obot ollama",
      "オープンソース aiゲートウェイ"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Docker",
      "4 GB RAM"
    ],
    "leadAnswerBlock": "**Obotはモデルとツール（MCP）の利用を1台のサーバーにまとめ、ポリシー、予算、監査ログを付けます。** **実データで試す前に自分のモデル提供元を登録してください。未登録だと、ライセンス登録済みの環境ではテスト用チャットがObot社ホストのモデルに送られることがあります。**",
    "quickAnswerTop": {
      "ja": {
        "question": "Obotはすべて自分のサーバー内で完結しますか？",
        "answer": "自分のモデルと適切な設定があれば可能です。資料には更新確認、モデル価格の取得、条件付きでテスト用チャットに使うホストモデルが挙がっています。エアギャップモードはObotのサービスへの接続を止めます。",
        "bullets": [
          "バージョンv0.30.0、2026年12月18日公開。",
          "Docker構成はCPU 2コア、RAM 4GB、ディスク10GBが目安です。",
          "自前運用のCommunity版は利用者100人、端末100台まで無料です。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "クイック回答",
        "anchor": "quick-answer"
      },
      {
        "label": "Obotをインストールする前に",
        "anchor": "before-you-install"
      },
      {
        "label": "Obotとは",
        "anchor": "what-is-obot"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "資料で確認できた機能",
        "anchor": "key-features"
      },
      {
        "label": "データの流れとプライバシー",
        "anchor": "privacy"
      },
      {
        "label": "競合・代替ツール",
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
            "text": "Obotは、AIクライアントが使えるモデルとMCPツールを管理する、自前運用できるゲートウェイです。"
          },
          {
            "type": "plain-terms",
            "text": "各PCに鍵を置く代わりに、1台のサーバーに接続させて許可と記録を任せます。"
          }
        ],
        "items": [
          "保守状況：v0.30.0は2026年12月18日公開で、放置の警告は当てはまりません。",
          "OllamaとvLLMに対応。プライベートアドレスは提供元ごとに許可が必要です。",
          "全エディションがMITのコードで、ライセンスキーで変わるのは上限、ログイン方式、サポートだけです。",
          "提供元：Obot AI, Inc.（利用規約はカリフォルニア州法準拠）。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "本レビューは2026年12月25日に確認した公式サイト、ドキュメント、リポジトリに基づきます。PromptQuorumはObotをインストールも試用もしていません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Obotをインストールする前に",
        "content": "**何がネットワーク外へ出るか、Docker構成が何にアクセスできるかを確認してください。**",
        "items": [
          "テスト用チャット：LLMゲートウェイに提供元がなく、有効なライセンスがあり、Enable Model Proxyがオンの場合、[サーバーテスター](https://docs.obot.ai/v0.30.0/mcp-gateway/inspector.md)はObot社ホストのモデルを使えます。会話、ツール定義、承認した結果が送られます。提供元を登録するか、プロキシをオフにしてください。",
          "外向き通信：更新確認とモデル価格の取得は既定でObotに接続します。`OBOT_SERVER_AIRGAP=true`で止まります。[ネットワーク要件](https://docs.obot.ai/v0.30.0/installation/network-requirements.md)を参照してください。",
          "ローカルモデル：社内網や同じ機器のOllama、vLLMを使うには、提供元で[Allow private network addresses](https://docs.obot.ai/v0.30.0/configuration/model-providers.md)を有効にします。",
          "Dockerソケット：クイックスタートはホストのDockerソケットをマウントします。READMEは開発、評価、信頼できる単一テナントに限るとしています。",
          "ログ：LLMゲートウェイはリクエストと応答を記録するため、閲覧できる人を決めてください。"
        ],
        "note": "上記はすべて出典に挙げたページに基づきます。"
      },
      "overview": {
        "id": "what-is-obot",
        "title": "Obotとは",
        "content": [
          "**Obotは組織のAI利用を管理する場所で、チャットモデルではありません。** MCPゲートウェイは承認済みのツールサーバーを公開し、LLMゲートウェイは多数の提供元への単一の接続先になります。",
          "MCPサーバーをコンテナで動かし、スキルのカタログを持ち、Obot Sentry（端末管理はベータ）でPC上のAIツールを監視することもできます。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "itemHeadings": true,
        "title": "入手方法",
        "content": [
          "**評価にはDockerイメージ、本番にはKubernetesを使います。**"
        ],
        "columns": [
          "項目",
          "詳細"
        ],
        "rows": [
          {
            "項目": "クイックスタート",
            "詳細": "`docker run`と`ghcr.io/obot-platform/obot:latest`"
          },
          {
            "項目": "本番環境",
            "詳細": "Kubernetesと外部PostgreSQL"
          },
          {
            "項目": "価格",
            "詳細": "Communityは無料、Enterpriseは要問い合わせ"
          },
          {
            "項目": "クラウド",
            "詳細": "月199ドルから、10ユーザー込み（[料金](https://obot.ai/pricing/)）"
          },
          {
            "項目": "公式サイト",
            "詳細": "[obot.ai](https://obot.ai)"
          },
          {
            "項目": "ソース",
            "詳細": "[GitHub](https://github.com/obot-platform/obot)"
          }
        ],
        "note": "ホスト版は30日間の無料試用があり、追加ユーザーは1人月20ドルです。トークン料金はモデル提供元から請求されます。価格は米ドル表記です。日本での価格は地域や販売店によって異なります。画面は日本語にも対応しているとREADMEに記載されています。"
      },
      "features": {
        "id": "key-features",
        "title": "資料で確認できた機能",
        "content": [
          "**以下はREADMEとドキュメントの記載で、こちらでは実行していません。**"
        ],
        "items": [
          "**MCPゲートウェイ。** カタログのサーバーを1つの接続先にまとめ、ユーザーやグループ単位で権限を設定。",
          "**LLMゲートウェイ。** OpenAI Chat Completions、Responses、Anthropic Messages形式に対応し、フォールバックと重み付き振り分けが可能。",
          "**予算とログ。** チームのプロファイルごとの支出上限と、モデルとツール呼び出しの監査ログ。",
          "**ガードレール。** 秘密情報や個人情報の検出などのチェック。",
          "**ログイン。** ローカル、Google、GitHub。無料登録でEntraやOktaなどが追加。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**資料によると、製品分析にはプロンプト、メッセージ、認証情報は含まれず、自前運用では既定で、同意がある場合のみ利用データを共有します。** 更新確認は別の仕組みで、無効にするまで動きます。",
          "商用モデルへのリクエストはその提供元に送られます。Obot CloudはObot社が運用し、製品分析は常にオンです。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "これらは提供元の説明です。PromptQuorumは通信内容もコードも調べていません。"
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合・代替ツール",
        "columns": [
          "ツール",
          "対応環境",
          "ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "ツール": "[LiteLLM](/ja/power-local-llm/litellm-review)",
            "対応環境": "macOS, Windows, Linux",
            "ライセンス": "MIT core",
            "主な違い": "多数の提供元に対応するゲートウェイとSDK"
          },
          {
            "ツール": "[Inference Gateway](/ja/power-local-llm/inference-gateway-review)",
            "対応環境": "macOS, Windows, Linux",
            "ライセンス": "Apache-2.0",
            "主な違い": "バイナリやコンテナで動く軽量なモデルゲートウェイ"
          }
        ],
        "note": "いずれもObotとの比較テストはしていません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Obotは無料ですか？",
            "a": "自前運用のCommunity版は利用者100人、端末100台まで無料です。それ以上はEnterpriseライセンスが必要です。"
          },
          {
            "q": "インターネットなしで動きますか？",
            "a": "資料にはエアギャップモードがあります。ライセンスはオフライン用ファイルが必要になり、ミラーを指定しない限り、新規環境はObotのMCPカタログなしで始まります。"
          },
          {
            "q": "モデル提供元は必須ですか？",
            "a": "LLMゲートウェイにだけ必要です。MCPゲートウェイは単独で使えます。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": "Obotは、モデルとツールの利用をまとめて管理したく、コンテナやKubernetesを運用できるチームに向きます。先に自分の提供元を登録し、分析と更新確認の方針を決め、Dockerのクイックスタートは試用構成と考えてください。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[Website](https://obot.ai) — 公式サイト",
          "[Pricing](https://obot.ai/pricing/) — クラウドとEnterpriseの料金",
          "[README](https://github.com/obot-platform/obot) — 機能とDockerコマンド",
          "[Editions and licensing](https://docs.obot.ai/v0.30.0/enterprise/overview.md) — エディションの上限",
          "[Model providers](https://docs.obot.ai/v0.30.0/configuration/model-providers.md) — ローカルモデルの設定",
          "[Server tester](https://docs.obot.ai/v0.30.0/mcp-gateway/inspector.md) — ホストモデルが使われる条件",
          "[Network requirements](https://docs.obot.ai/v0.30.0/installation/network-requirements.md) — 外向き通信",
          "[Installation](https://docs.obot.ai/installation/overview) — 導入方法",
          "[Privacy policy](https://obot.ai/privacy-policy/) — 会社情報とデータ処理",
          "[Release v0.30.0](https://github.com/obot-platform/obot/releases/tag/v0.30.0) — 現行版"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[LiteLLM](/ja/power-local-llm/litellm-review) — 多数の提供元に対応するモデルゲートウェイ。",
          "[Inference Gateway](/ja/power-local-llm/inference-gateway-review) — モデルAPI向けの軽量ゲートウェイ。",
          "[ローカルAIソフトウェア一覧](/ja/directory) — ほかのローカルAIツール。"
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
    "theme": "Local AI Agents & Tool Use",
    "title": "Obot 评测：测试聊天可能使用 Obot 托管的模型",
    "seoTitle": "Obot 评测：测试聊天可能使用 Obot 托管的模型",
    "intro": "Obot 是 Obot AI, Inc. 推出的 MIT 许可网关，位于 AI 客户端、模型和 MCP 服务器之间。可以用 Docker 或 Kubernetes 自行运行，也可以订阅托管服务。",
    "metaDescription": "Obot 评测：开源的 MCP 与 LLM 网关。若未配置模型提供方，服务器测试聊天可能使用厂商托管的模型。上线前请先核对对外连接、遥测与日志设置。",
    "twitterDescription": "Obot 评测：开源的 MCP 与 LLM 网关。若未配置模型提供方，服务器测试聊天可能使用厂商托管的模型。上线前请先核对对外连接、遥测与日志设置。",
    "audience": "希望统一管控模型与 MCP 工具访问、并需要知道哪些连接会离开内网的平台与 IT 团队。",
    "readTime": "阅读约4分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "obot",
    "targetKeywords": [
      "obot",
      "obot 评测",
      "自托管 mcp 网关",
      "obot ollama",
      "开源 ai 网关"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Docker",
      "4 GB RAM"
    ],
    "leadAnswerBlock": "**Obot 把模型访问和 MCP 工具访问集中到一台服务器上，并提供策略、预算和审计日志。** **用真实数据测试前，请先添加自己的模型提供方：否则在已授权的安装中，测试聊天可能发送到 Obot 托管的模型服务。**",
    "quickAnswerTop": {
      "zh": {
        "question": "使用 Obot 时，数据都留在自己的服务器上吗？",
        "answer": "配合自有模型和正确设置可以做到。文档列出了更新检查、模型价格下载，以及特定条件下测试聊天使用的托管模型。隔离模式会关闭与 Obot 服务的连接。",
        "bullets": [
          "版本 v0.30.0，2026年12月18日发布。",
          "Docker 部署要求 2 个 CPU 核心、4 GB 内存和 10 GB 磁盘。",
          "自托管 Community 版在 100 个用户和 100 台设备以内免费。"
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
        "label": "安装 Obot 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "Obot 是什么？",
        "anchor": "what-is-obot"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "资料确认的功能",
        "anchor": "key-features"
      },
      {
        "label": "数据流向与隐私",
        "anchor": "privacy"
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
            "text": "Obot 是可自托管的网关，用来控制 AI 客户端能使用哪些模型和 MCP 工具。"
          },
          {
            "type": "plain-terms",
            "text": "不再把密钥放在每台电脑上，而是让客户端连到一台负责授权和记录的服务器。"
          }
        ],
        "items": [
          "维护情况：v0.30.0 发布于 2026年12月18日，不适用停更警告。",
          "支持 Ollama 和 vLLM；内网地址需按提供方逐个开启。",
          "各版本都是 MIT 代码；许可密钥只改变上限、登录方式和支持。",
          "开发方：Obot AI, Inc.，条款适用加利福尼亚州法律。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "本评测基于 2026年12月25日查阅的官网、文档和代码仓库。PromptQuorum 未安装或测试 Obot。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 Obot 之前",
        "content": "**请核对哪些数据会离开网络，以及 Docker 部署能访问什么。**",
        "items": [
          "测试聊天：当 LLM 网关没有提供方、存在有效许可且 Enable Model Proxy 开启时，[服务器测试器](https://docs.obot.ai/v0.30.0/mcp-gateway/inspector.md)可使用 Obot 托管的模型，对话、工具定义和已批准的结果会发送过去。请添加提供方或关闭该代理。",
          "对外连接：更新检查和模型价格默认连接 Obot。`OBOT_SERVER_AIRGAP=true` 可停止与其服务的连接，见[网络要求](https://docs.obot.ai/v0.30.0/installation/network-requirements.md)。",
          "本地模型：使用内网或本机的 Ollama、vLLM 时，需在提供方上开启[Allow private network addresses](https://docs.obot.ai/v0.30.0/configuration/model-providers.md)。",
          "Docker 套接字：快速启动会挂载宿主机的 Docker 套接字。README 仅建议用于开发、评估或可信的单租户环境。",
          "日志：LLM 网关记录请求和响应，请明确谁可以查看。"
        ],
        "note": "以上内容均来自“来源”中列出的页面。"
      },
      "overview": {
        "id": "what-is-obot",
        "title": "Obot 是什么？",
        "content": [
          "**Obot 是组织内 AI 使用的控制点，而不是聊天模型。** MCP 网关发布经批准的工具服务器，LLM 网关为多家模型提供方提供单一入口。",
          "它还能在容器中托管 MCP 服务器、维护技能目录，并通过 Obot Sentry（设备管理为测试版）监控电脑上的 AI 工具。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "itemHeadings": true,
        "title": "获取方式",
        "content": [
          "**评估用 Docker 镜像，生产环境使用 Kubernetes。**"
        ],
        "columns": [
          "项目",
          "说明"
        ],
        "rows": [
          {
            "项目": "快速启动",
            "说明": "`docker run` 加 `ghcr.io/obot-platform/obot:latest`"
          },
          {
            "项目": "生产环境",
            "说明": "Kubernetes 加外部 PostgreSQL 数据库"
          },
          {
            "项目": "价格",
            "说明": "Community 免费；Enterprise 需询价"
          },
          {
            "项目": "云端",
            "说明": "每月 199 美元起，含 10 个用户（[价格](https://obot.ai/pricing/)）"
          },
          {
            "项目": "官网",
            "说明": "[obot.ai](https://obot.ai)"
          },
          {
            "项目": "源码",
            "说明": "[GitHub](https://github.com/obot-platform/obot)"
          }
        ],
        "note": "托管版有 30 天免费试用，每增加一个用户每月 20 美元。token 费用由模型提供方收取。README 称界面提供简体中文。"
      },
      "features": {
        "id": "key-features",
        "title": "资料确认的功能",
        "content": [
          "**以下内容来自 README 和文档，本站未实际运行。**"
        ],
        "items": [
          "**MCP 网关。** 将目录中的服务器合并到一个入口，并按用户或组授权。",
          "**LLM 网关。** 支持 OpenAI Chat Completions、Responses 和 Anthropic Messages 格式，带故障切换与加权路由。",
          "**预算与日志。** 按团队配置支出上限，并审计模型和工具调用。",
          "**护栏。** 可检测密钥和个人信息等。",
          "**登录。** 本地、Google 和 GitHub 账户；免费注册后增加 Entra、Okta 等。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**据文档，产品分析不包含提示词、消息和凭据，自托管安装默认仅在同意后分享使用数据。** 更新检查单独控制，关闭前会一直运行。",
          "发往商业模型的请求会到达该提供方。Obot Cloud 由 Obot 运营，其产品分析始终开启。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "以上为开发方的说法；PromptQuorum 未检查网络流量或代码。"
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "竞品与替代方案",
        "columns": [
          "工具",
          "平台",
          "许可证",
          "主要区别"
        ],
        "rows": [
          {
            "工具": "[LiteLLM](/zh/power-local-llm/litellm-review)",
            "平台": "macOS, Windows, Linux",
            "许可证": "MIT core",
            "主要区别": "面向多家提供方的网关与 SDK"
          },
          {
            "工具": "[Inference Gateway](/zh/power-local-llm/inference-gateway-review)",
            "平台": "macOS, Windows, Linux",
            "许可证": "Apache-2.0",
            "主要区别": "以单一程序或容器运行的轻量网关"
          }
        ],
        "note": "两者均未与 Obot 做对比测试。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Obot 免费吗？",
            "a": "自托管 Community 版在 100 个用户和 100 台设备以内免费，超出需要 Enterprise 许可。"
          },
          {
            "q": "Obot 能离线运行吗？",
            "a": "文档介绍了隔离模式。此时许可需使用离线许可文件，除非指向镜像源，新安装不带 Obot 的 MCP 目录。"
          },
          {
            "q": "必须配置模型提供方吗？",
            "a": "只有 LLM 网关需要。MCP 网关可单独使用。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "Obot 适合需要同时管理模型与工具访问、且能运维容器或 Kubernetes 的团队。先配置自己的模型提供方，决定分析与更新检查的设置，并把 Docker 快速启动当作试用环境。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[Website](https://obot.ai) — 项目官网",
          "[Pricing](https://obot.ai/pricing/) — 云端与企业套餐",
          "[README](https://github.com/obot-platform/obot) — 功能与 Docker 命令",
          "[Editions and licensing](https://docs.obot.ai/v0.30.0/enterprise/overview.md) — 各版本上限",
          "[Model providers](https://docs.obot.ai/v0.30.0/configuration/model-providers.md) — 本地模型设置",
          "[Server tester](https://docs.obot.ai/v0.30.0/mcp-gateway/inspector.md) — 托管模型的使用条件",
          "[Network requirements](https://docs.obot.ai/v0.30.0/installation/network-requirements.md) — 对外连接",
          "[Installation](https://docs.obot.ai/installation/overview) — 安装方式",
          "[Privacy policy](https://obot.ai/privacy-policy/) — 公司与数据处理",
          "[Release v0.30.0](https://github.com/obot-platform/obot/releases/tag/v0.30.0) — 当前版本"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[LiteLLM](/zh/power-local-llm/litellm-review) — 支持多家提供方的模型网关。",
          "[Inference Gateway](/zh/power-local-llm/inference-gateway-review) — 轻量级模型 API 网关。",
          "[本地 AI 软件目录](/zh/directory) — 更多本地 AI 工具。"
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
    "theme": "Local AI Agents & Tool Use",
    "title": "Obot: محادثة الاختبار قد تستخدم نموذجًا تستضيفه Obot",
    "seoTitle": "Obot: محادثة الاختبار قد تستخدم نموذجًا تستضيفه Obot",
    "intro": "Obot بوابة برخصة MIT من Obot AI, Inc. تقع بين عملاء الذكاء الاصطناعي والنماذج وخوادم MCP. يمكنك تشغيلها بنفسك عبر Docker أو Kubernetes أو الاشتراك في الخدمة المستضافة.",
    "metaDescription": "مراجعة Obot: بوابة MCP وLLM مفتوحة المصدر. بلا مزوّد نموذج قد تستخدم محادثة الاختبار نموذجًا تستضيفه الشركة، فتحقق من الإعدادات أولًا.",
    "twitterDescription": "مراجعة Obot: بوابة MCP وLLM مفتوحة المصدر. بلا مزوّد نموذج قد تستخدم محادثة الاختبار نموذجًا تستضيفه الشركة، فتحقق من الإعدادات أولًا.",
    "audience": "فرق المنصات وتقنية المعلومات التي تريد مدخلًا مضبوطًا للنماذج وأدوات MCP وتحتاج إلى معرفة الاتصالات الخارجة من شبكتها.",
    "readTime": "4 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "obot",
    "targetKeywords": [
      "obot",
      "مراجعة obot",
      "بوابة mcp باستضافة ذاتية",
      "obot ollama",
      "بوابة ذكاء اصطناعي مفتوحة المصدر"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Docker",
      "4 GB RAM"
    ],
    "leadAnswerBlock": "**تجمع Obot الوصول إلى النماذج وأدوات MCP في خادم واحد، مع سياسات وميزانيات وسجلات تدقيق.** **قبل الاختبار ببيانات حقيقية أضف مزوّد النماذج الخاص بك، فبدونه قد ترسل النسخة المرخّصة محادثة الاختبار إلى نموذج تستضيفه Obot.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يبقى كل شيء على خادمك مع Obot؟",
        "answer": "هذا ممكن بنماذجك وبالإعدادات الصحيحة. تذكر الوثائق فحص التحديثات وتنزيل أسعار النماذج، ونموذجًا مستضافًا لمحادثة الاختبار في حالة محددة. ويوقف وضع العزل الاتصال بخدمات Obot.",
        "bullets": [
          "الإصدار v0.30.0، نُشر في 18 ديسمبر 2026.",
          "يتطلب تشغيل Docker نواتين و4 GB من الذاكرة و10 GB من القرص.",
          "إصدار Community المستضاف ذاتيًا مجاني حتى 100 مستخدم و100 جهاز."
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
        "label": "قبل تثبيت Obot",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو Obot؟",
        "anchor": "what-is-obot"
      },
      {
        "label": "الحصول عليه",
        "anchor": "get-it"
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
            "text": "Obot بوابة يمكن استضافتها ذاتيًا تتحكم في النماذج وأدوات MCP المتاحة لعملاء الذكاء الاصطناعي."
          },
          {
            "type": "plain-terms",
            "text": "بدل وضع المفاتيح على كل حاسوب، يتصل العملاء بخادم واحد يمنح الإذن ويسجّل."
          }
        ],
        "items": [
          "الصيانة: صدر v0.30.0 في 18 ديسمبر 2026، فلا ينطبق تحذير التوقف.",
          "تعمل مع Ollama وvLLM، وتُفعَّل العناوين الخاصة لكل مزوّد على حدة.",
          "الشيفرة برخصة MIT في كل الإصدارات، ومفتاح الترخيص يغيّر الحدود وطرق الدخول والدعم فقط.",
          "الشركة: Obot AI, Inc. وتخضع شروطها لقانون كاليفورنيا."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "تعتمد هذه المراجعة على الموقع والوثائق والمستودع كما قُرئت في 25 ديسمبر 2026. لم تثبّت PromptQuorum أداة Obot ولم تختبرها."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت Obot",
        "content": "**تحقق مما يغادر شبكتك ومما يستطيع تشغيل Docker الوصول إليه.**",
        "items": [
          "محادثة الاختبار: عند غياب مزوّد في بوابة LLM ومع ترخيص صالح وتفعيل Enable Model Proxy، يمكن [لمختبر الخوادم](https://docs.obot.ai/v0.30.0/mcp-gateway/inspector.md) استخدام نموذج تستضيفه Obot، فيتلقى المحادثة وتعريفات الأدوات والنتائج المعتمدة. أضف مزوّدًا أو أوقف الوكيل.",
          "الاتصالات الخارجة: فحص التحديثات وأسعار النماذج يتصلان بـ Obot افتراضيًا. يوقف `OBOT_SERVER_AIRGAP=true` الاتصال بخدماتها، راجع [متطلبات الشبكة](https://docs.obot.ai/v0.30.0/installation/network-requirements.md).",
          "النماذج المحلية: لاستخدام Ollama أو vLLM على شبكتك أو الجهاز نفسه فعّل [Allow private network addresses](https://docs.obot.ai/v0.30.0/configuration/model-providers.md) لدى المزوّد.",
          "مقبس Docker: يربط التشغيل السريع مقبس Docker الخاص بالمضيف. ويقصر README ذلك على التطوير والتقييم أو بيئة موثوقة لمستأجر واحد.",
          "السجلات: تسجّل بوابة LLM الطلبات والردود، فحدّد من يحق له قراءتها."
        ],
        "note": "كل ما سبق مأخوذ من الصفحات المذكورة في المصادر."
      },
      "overview": {
        "id": "what-is-obot",
        "title": "ما هو Obot؟",
        "content": [
          "**Obot نقطة تحكم في استخدام الذكاء الاصطناعي داخل المؤسسة، وليست نموذج محادثة.** تنشر بوابة MCP خوادم أدوات معتمدة، وتوفر بوابة LLM مدخلًا واحدًا لمزوّدين كثيرين.",
          "ويمكنها أيضًا استضافة خوادم MCP في حاويات وحفظ دليل للمهارات، ومراقبة أدوات الذكاء الاصطناعي على الحواسيب عبر Obot Sentry (إدارة الأجهزة تجريبية)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "itemHeadings": true,
        "title": "الحصول عليه",
        "content": [
          "**ابدأ بصورة Docker للتقييم، واستخدم Kubernetes للإنتاج.**"
        ],
        "columns": [
          "الخيار",
          "التفاصيل"
        ],
        "rows": [
          {
            "الخيار": "تشغيل سريع",
            "التفاصيل": "`docker run` مع `ghcr.io/obot-platform/obot:latest`"
          },
          {
            "الخيار": "الإنتاج",
            "التفاصيل": "Kubernetes مع قاعدة PostgreSQL خارجية"
          },
          {
            "الخيار": "السعر",
            "التفاصيل": "Community مجاني؛ Enterprise عند الطلب"
          },
          {
            "الخيار": "السحابة",
            "التفاصيل": "من 199 دولارًا شهريًا لعشرة مستخدمين ([الأسعار](https://obot.ai/pricing/))"
          },
          {
            "الخيار": "الموقع",
            "التفاصيل": "[obot.ai](https://obot.ai)"
          },
          {
            "الخيار": "المصدر",
            "التفاصيل": "[GitHub](https://github.com/obot-platform/obot)"
          }
        ],
        "note": "تتضمن الخطة المستضافة تجربة 30 يومًا وتحتسب 20 دولارًا شهريًا لكل مستخدم إضافي. ويحاسبك مزوّدو النماذج على الرموز."
      },
      "features": {
        "id": "key-features",
        "title": "ميزات تؤكدها المصادر",
        "content": [
          "**هذه النقاط من README والوثائق، ولم يُشغَّل أي منها هنا.**"
        ],
        "items": [
          "**بوابة MCP.** تجمع خوادم الدليل خلف مدخل واحد بصلاحيات لكل مستخدم أو مجموعة.",
          "**بوابة LLM.** صيغ OpenAI Chat Completions وResponses وAnthropic Messages، مع بدائل احتياطية وتوزيع موزون.",
          "**الميزانيات والسجلات.** حدود إنفاق لكل ملف فريق وتدقيق لاستدعاءات النماذج والأدوات.",
          "**ضوابط الحماية.** فحوص مثل كشف الأسرار والبيانات الشخصية.",
          "**تسجيل الدخول.** حسابات محلية وGoogle وGitHub، ويضيف التسجيل المجاني Entra وOkta وغيرهما."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والخصوصية",
        "content": [
          "**وفق الوثائق لا تتضمن تحليلات المنتج المطالبات أو الرسائل أو بيانات الاعتماد، ولا تشارك النسخ المستضافة ذاتيًا بيانات الاستخدام افتراضيًا إلا بموافقة.** أما فحص التحديثات فمنفصل ويبقى فعّالًا حتى توقفه.",
          "تذهب الطلبات الموجهة إلى نموذج تجاري إلى مزوّده. وتدير Obot خدمة Obot Cloud، وتحليلات المنتج مفعّلة فيها دائمًا."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "هذه أقوال الشركة؛ ولم تفحص PromptQuorum حركة الشبكة ولا الشيفرة."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "المنافسون والبدائل",
        "columns": [
          "الأداة",
          "المنصات",
          "الترخيص",
          "الفرق الأساسي"
        ],
        "rows": [
          {
            "الأداة": "[LiteLLM](/ar/power-local-llm/litellm-review)",
            "المنصات": "macOS, Windows, Linux",
            "الترخيص": "MIT core",
            "الفرق الأساسي": "بوابة نماذج وSDK تركّز على كثرة المزوّدين"
          },
          {
            "الأداة": "[Inference Gateway](/ar/power-local-llm/inference-gateway-review)",
            "المنصات": "macOS, Windows, Linux",
            "الترخيص": "Apache-2.0",
            "الفرق الأساسي": "بوابة نماذج خفيفة كملف تنفيذي أو حاوية"
          }
        ],
        "note": "لم يُختبر أي منهما في مقابل Obot."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل Obot مجانية؟",
            "a": "إصدار Community المستضاف ذاتيًا مجاني حتى 100 مستخدم و100 جهاز. وما فوق ذلك يتطلب ترخيص Enterprise."
          },
          {
            "q": "هل تعمل Obot بلا إنترنت؟",
            "a": "تصف الوثائق وضع العزل. وعندها يلزم ملف ترخيص للعمل دون اتصال، وتبدأ النسخة الجديدة بلا دليل MCP الخاص بـ Obot ما لم تحدد خادمًا مرآةً."
          },
          {
            "q": "هل أحتاج إلى مزوّد نماذج؟",
            "a": "لبوابة LLM فقط. ويمكن استخدام بوابة MCP وحدها."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "تناسب Obot الفرق التي تريد ضبط الوصول إلى النماذج والأدوات معًا وتستطيع تشغيل الحاويات أو Kubernetes. أعدّ مزوّديك أولًا، وقرر إعدادات التحليلات وفحص التحديثات، واعتبر التشغيل السريع عبر Docker إعدادًا تجريبيًا."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[Website](https://obot.ai) — موقع المشروع",
          "[Pricing](https://obot.ai/pricing/) — خطط السحابة وEnterprise",
          "[README](https://github.com/obot-platform/obot) — الميزات وأمر Docker",
          "[Editions and licensing](https://docs.obot.ai/v0.30.0/enterprise/overview.md) — حدود كل إصدار",
          "[Model providers](https://docs.obot.ai/v0.30.0/configuration/model-providers.md) — إعدادات النماذج المحلية",
          "[Server tester](https://docs.obot.ai/v0.30.0/mcp-gateway/inspector.md) — متى يُستخدم النموذج المستضاف",
          "[Network requirements](https://docs.obot.ai/v0.30.0/installation/network-requirements.md) — الاتصالات الخارجة",
          "[Installation](https://docs.obot.ai/installation/overview) — طرق التثبيت",
          "[Privacy policy](https://obot.ai/privacy-policy/) — الشركة ومعالجة البيانات",
          "[Release v0.30.0](https://github.com/obot-platform/obot/releases/tag/v0.30.0) — الإصدار الحالي"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[LiteLLM](/ar/power-local-llm/litellm-review) — بوابة نماذج لمزوّدين كثيرين.",
          "[Inference Gateway](/ar/power-local-llm/inference-gateway-review) — بوابة خفيفة لواجهات النماذج.",
          "[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory) — المزيد من أدوات الذكاء الاصطناعي المحلي."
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
    "theme": "Local AI Agents & Tool Use",
    "title": "Obot: 테스트 채팅이 Obot 모델을 쓸 수 있습니다",
    "seoTitle": "Obot: 테스트 채팅이 Obot 모델을 쓸 수 있습니다",
    "intro": "Obot은 Obot AI, Inc.의 MIT 라이선스 게이트웨이로, AI 클라이언트와 모델, MCP 서버 사이에 놓입니다. Docker나 Kubernetes로 직접 운영하거나 호스팅 서비스를 이용할 수 있습니다.",
    "metaDescription": "Obot 리뷰: 오픈소스 MCP·LLM 게이트웨이. 모델 제공자를 등록하지 않으면 서버 테스트 채팅이 제작사가 호스팅하는 모델을 쓸 수 있습니다.",
    "twitterDescription": "Obot 리뷰: 오픈소스 MCP·LLM 게이트웨이. 모델 제공자를 등록하지 않으면 서버 테스트 채팅이 제작사가 호스팅하는 모델을 쓸 수 있습니다.",
    "audience": "모델과 MCP 도구 접근을 한곳에서 통제하려 하며, 어떤 연결이 네트워크 밖으로 나가는지 알아야 하는 플랫폼·IT 팀을 위한 글입니다.",
    "readTime": "4분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "obot",
    "targetKeywords": [
      "obot",
      "obot 리뷰",
      "셀프호스팅 mcp 게이트웨이",
      "obot ollama",
      "오픈소스 ai 게이트웨이"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Docker",
      "4 GB RAM"
    ],
    "leadAnswerBlock": "**Obot은 모델과 MCP 도구 접근을 서버 하나로 모으고 정책, 예산, 감사 로그를 제공합니다.** **실제 데이터로 시험하기 전에 직접 쓰는 모델 제공자를 등록하십시오. 등록하지 않으면 라이선스가 있는 설치에서 테스트 채팅이 Obot이 호스팅하는 모델로 전송될 수 있습니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "Obot은 모든 데이터가 내 서버에 남습니까?",
        "answer": "자체 모델과 올바른 설정을 쓰면 가능합니다. 문서는 업데이트 확인, 모델 가격 내려받기, 특정 조건에서 테스트 채팅에 쓰는 호스팅 모델을 명시합니다. 에어갭 모드는 Obot 서비스 연결을 끕니다.",
        "bullets": [
          "버전 v0.30.0, 2026년 12월 18일 공개.",
          "Docker 구성에는 CPU 2코어, RAM 4GB, 디스크 10GB가 필요합니다.",
          "자체 호스팅 Community 판은 사용자 100명, 기기 100대까지 무료입니다."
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
        "label": "Obot 설치 전에",
        "anchor": "before-you-install"
      },
      {
        "label": "Obot란?",
        "anchor": "what-is-obot"
      },
      {
        "label": "다운로드 및 설치",
        "anchor": "get-it"
      },
      {
        "label": "자료로 확인한 기능",
        "anchor": "key-features"
      },
      {
        "label": "데이터 흐름과 개인정보",
        "anchor": "privacy"
      },
      {
        "label": "경쟁 도구와 대안",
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
            "text": "Obot은 AI 클라이언트가 쓸 모델과 MCP 도구를 통제하는 자체 호스팅 가능 게이트웨이입니다."
          },
          {
            "type": "plain-terms",
            "text": "컴퓨터마다 키를 두는 대신, 클라이언트가 허용과 기록을 맡는 서버 하나에 접속합니다."
          }
        ],
        "items": [
          "유지 관리: v0.30.0이 2026년 12월 18일에 나왔으므로 방치 경고는 해당하지 않습니다.",
          "Ollama와 vLLM을 지원하며, 사설망 주소는 제공자별로 허용해야 합니다.",
          "모든 판이 MIT 코드이며 라이선스 키는 한도, 로그인 방식, 지원만 바꿉니다.",
          "제작사: Obot AI, Inc.(약관은 캘리포니아 주법 적용)."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "이 리뷰는 2026년 12월 25일에 확인한 웹사이트, 문서, 저장소를 바탕으로 합니다. PromptQuorum은 Obot을 설치하거나 시험하지 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Obot 설치 전에",
        "content": "**무엇이 네트워크 밖으로 나가는지, Docker 구성이 무엇에 접근하는지 확인하십시오.**",
        "items": [
          "테스트 채팅: LLM 게이트웨이에 제공자가 없고 유효한 라이선스가 있으며 Enable Model Proxy가 켜져 있으면 [서버 테스터](https://docs.obot.ai/v0.30.0/mcp-gateway/inspector.md)가 Obot 호스팅 모델을 쓸 수 있습니다. 대화, 도구 정의, 승인한 결과가 전달됩니다. 제공자를 등록하거나 프록시를 끄십시오.",
          "외부 연결: 업데이트 확인과 모델 가격은 기본적으로 Obot에 연결합니다. `OBOT_SERVER_AIRGAP=true`로 중단합니다. [네트워크 요건](https://docs.obot.ai/v0.30.0/installation/network-requirements.md)을 참고하십시오.",
          "로컬 모델: 내부망이나 같은 장비의 Ollama, vLLM을 쓰려면 제공자에서 [Allow private network addresses](https://docs.obot.ai/v0.30.0/configuration/model-providers.md)를 켜십시오.",
          "Docker 소켓: 빠른 시작은 호스트의 Docker 소켓을 연결합니다. README는 개발, 평가, 신뢰할 수 있는 단일 테넌트에만 쓰라고 합니다.",
          "로그: LLM 게이트웨이는 요청과 응답을 기록하므로 열람 권한자를 정하십시오."
        ],
        "note": "위 내용은 모두 출처에 적은 페이지에서 가져왔습니다."
      },
      "overview": {
        "id": "what-is-obot",
        "title": "Obot란?",
        "content": [
          "**Obot은 조직의 AI 사용을 관리하는 지점이지 채팅 모델이 아닙니다.** MCP 게이트웨이는 승인된 도구 서버를 공개하고, LLM 게이트웨이는 여러 제공자에 대한 단일 접속점을 제공합니다.",
          "MCP 서버를 컨테이너로 호스팅하고 스킬 목록을 관리하며, Obot Sentry(기기 관리는 베타)로 컴퓨터의 AI 도구를 살필 수도 있습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "itemHeadings": true,
        "title": "다운로드 및 설치",
        "content": [
          "**평가에는 Docker 이미지를, 운영에는 Kubernetes를 사용합니다.**"
        ],
        "columns": [
          "항목",
          "내용"
        ],
        "rows": [
          {
            "항목": "빠른 시작",
            "내용": "`docker run`과 `ghcr.io/obot-platform/obot:latest`"
          },
          {
            "항목": "운영 환경",
            "내용": "Kubernetes와 외부 PostgreSQL 데이터베이스"
          },
          {
            "항목": "가격",
            "내용": "Community 무료, Enterprise는 문의"
          },
          {
            "항목": "클라우드",
            "내용": "월 199달러부터, 사용자 10명 포함([요금](https://obot.ai/pricing/))"
          },
          {
            "항목": "웹사이트",
            "내용": "[obot.ai](https://obot.ai)"
          },
          {
            "항목": "소스",
            "내용": "[GitHub](https://github.com/obot-platform/obot)"
          }
        ],
        "note": "호스팅 요금제는 30일 무료 체험이 있고 추가 사용자당 월 20달러입니다. 토큰 비용은 모델 제공자가 청구합니다. 가격은 미국 달러 기준이며, 한국에서의 가격은 판매처와 세금에 따라 다를 수 있습니다. README에 따르면 화면은 한국어도 지원합니다."
      },
      "features": {
        "id": "key-features",
        "title": "자료로 확인한 기능",
        "content": [
          "**아래는 README와 문서에 있는 내용이며 여기서 실행하지는 않았습니다.**"
        ],
        "items": [
          "**MCP 게이트웨이.** 목록의 서버를 하나의 접속점으로 묶고 사용자나 그룹별 권한을 둡니다.",
          "**LLM 게이트웨이.** OpenAI Chat Completions, Responses, Anthropic Messages 형식과 대체 모델, 가중치 라우팅.",
          "**예산과 로그.** 팀 프로필별 지출 한도와 모델·도구 호출 감사.",
          "**가드레일.** 비밀 정보와 개인정보 탐지 같은 검사.",
          "**로그인.** 로컬, Google, GitHub 계정. 무료 등록을 하면 Entra, Okta 등이 추가됩니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**문서에 따르면 제품 분석에는 프롬프트, 메시지, 자격 증명이 포함되지 않으며 자체 호스팅에서는 기본적으로 동의할 때만 사용 데이터를 공유합니다.** 업데이트 확인은 별도이며 끄기 전까지 작동합니다.",
          "상용 모델로 가는 요청은 해당 제공자에게 전달됩니다. Obot Cloud는 Obot이 운영하며 제품 분석이 항상 켜져 있습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "이는 제작사의 설명이며 PromptQuorum은 네트워크 트래픽이나 코드를 점검하지 않았습니다."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "경쟁 도구와 대안",
        "columns": [
          "도구",
          "플랫폼",
          "라이선스",
          "주요 차이"
        ],
        "rows": [
          {
            "도구": "[LiteLLM](/ko/power-local-llm/litellm-review)",
            "플랫폼": "macOS, Windows, Linux",
            "라이선스": "MIT core",
            "주요 차이": "여러 제공자를 다루는 게이트웨이와 SDK"
          },
          {
            "도구": "[Inference Gateway](/ko/power-local-llm/inference-gateway-review)",
            "플랫폼": "macOS, Windows, Linux",
            "라이선스": "Apache-2.0",
            "주요 차이": "바이너리나 컨테이너로 도는 가벼운 모델 게이트웨이"
          }
        ],
        "note": "두 도구 모두 Obot과 비교 시험하지 않았습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Obot은 무료입니까?",
            "a": "자체 호스팅 Community 판은 사용자 100명, 기기 100대까지 무료입니다. 그 이상은 Enterprise 라이선스가 필요합니다."
          },
          {
            "q": "인터넷 없이 실행할 수 있습니까?",
            "a": "문서에 에어갭 모드가 있습니다. 이때 라이선스는 오프라인 파일이 필요하고 미러를 지정하지 않으면 새 설치에는 Obot의 MCP 목록이 없습니다."
          },
          {
            "q": "모델 제공자가 꼭 필요합니까?",
            "a": "LLM 게이트웨이에만 필요합니다. MCP 게이트웨이는 단독으로 쓸 수 있습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "Obot은 모델과 도구 접근을 함께 관리해야 하고 컨테이너나 Kubernetes를 운영할 수 있는 팀에 맞습니다. 먼저 자체 제공자를 설정하고 분석과 업데이트 확인 방침을 정하며, Docker 빠른 시작은 시험용 구성으로 보십시오."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[Website](https://obot.ai) — 프로젝트 사이트",
          "[Pricing](https://obot.ai/pricing/) — 클라우드와 Enterprise 요금",
          "[README](https://github.com/obot-platform/obot) — 기능과 Docker 명령",
          "[Editions and licensing](https://docs.obot.ai/v0.30.0/enterprise/overview.md) — 판별 한도",
          "[Model providers](https://docs.obot.ai/v0.30.0/configuration/model-providers.md) — 로컬 모델 설정",
          "[Server tester](https://docs.obot.ai/v0.30.0/mcp-gateway/inspector.md) — 호스팅 모델 사용 조건",
          "[Network requirements](https://docs.obot.ai/v0.30.0/installation/network-requirements.md) — 외부 연결",
          "[Installation](https://docs.obot.ai/installation/overview) — 설치 방법",
          "[Privacy policy](https://obot.ai/privacy-policy/) — 회사와 데이터 처리",
          "[Release v0.30.0](https://github.com/obot-platform/obot/releases/tag/v0.30.0) — 현재 버전"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[LiteLLM](/ko/power-local-llm/litellm-review) — 여러 제공자를 위한 모델 게이트웨이.",
          "[Inference Gateway](/ko/power-local-llm/inference-gateway-review) — 모델 API용 가벼운 게이트웨이.",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  }
}
