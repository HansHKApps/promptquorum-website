// Chatwoot Review: self-hostable customer support desk; AI angle = Captain AI agent (Premium/Enterprise self-hosted plans, own OpenAI key, optional OpenAI-compatible endpoint)
// Slug: chatwoot-review
// Facts read 2026-12-23 from chatwoot.com (privacy policy, terms of service), developers.chatwoot.com (Docker guide, requirements, telemetry, Enterprise Edition), the help-center guide "Enable Captain on self-hosted",
// config/installation_config.yml, LICENSE and enterprise/LICENSE, and the GitHub repo and API (chatwoot/chatwoot: release v4.21.0 published 2026-12-17, last push 2026-12-23).
// Not hands-on tested; no local model was connected. Stale-project warning is OFF (repo updated 2026-12-23). HQ US from the terms of service (California governing law).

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
    "heroImage": "/images/chatwoot-review-hero-en.webp",
    "title": "Chatwoot Review: Self-Hosted Support Desk and Its AI Agent",
    "seoTitle": "Chatwoot Review: Self-Hosted Support Desk With Captain AI",
    "intro": "Chatwoot is an open-source customer support platform with live chat and a shared inbox that you can run on your own server. It is not a local AI app: its AI agent, Captain, is a paid self-hosted feature that calls OpenAI with your own key. This review covers the AI angle, what self-hosting involves and what to compare.",
    "metaDescription": "Chatwoot is a self-hosted support desk with live chat and a shared inbox. Its Captain AI agent needs a paid plan and an OpenAI key; endpoint optional.",
    "twitterDescription": "Chatwoot review: self-hosted customer support platform whose Captain AI agent uses your own OpenAI key and an optional compatible endpoint. Sources checked, not hands-on tested.",
    "audience": "Teams that want a self-hosted support desk and need to know how its AI agent connects to models.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "chatwoot review",
    "targetKeywords": [
      "chatwoot review",
      "chatwoot self hosted",
      "chatwoot captain ai",
      "chatwoot openai",
      "self hosted customer support"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Chatwoot is a self-hosted customer support desk, and its AI agent Captain is a paid feature that calls an OpenAI endpoint you configure.** It is a support desk first; the Community Edition has no Captain. This review is based on the website, documentation and repository, not on hands-on testing.",
    "quickAnswerTop": {
      "en": {
        "question": "Can the Chatwoot AI agent use a local model?",
        "answer": "The help center says Captain takes an OpenAI key and an optional endpoint for a compatible self-hosted model; it names no local model server, and PromptQuorum did not test one.",
        "bullets": [
          "Captain is in the Premium and Enterprise self-hosted plans; the Community Edition does not include it.",
          "Self-hosting needs Docker or a Linux server, Postgres and Redis.",
          "Chatwoot sends anonymised usage metadata daily unless you set DISABLE_TELEMETRY=true, per its docs."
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
        "label": "Get Chatwoot",
        "anchor": "get-it"
      },
      {
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "What It Does",
        "anchor": "what-is-chatwoot"
      },
      {
        "label": "Captain AI and Model Options",
        "anchor": "local-ai-tools"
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
            "text": "Chatwoot is a customer support platform that collects website chat, email and messaging conversations in one shared inbox."
          },
          {
            "type": "plain-terms",
            "text": "You can use the hosted service or run it on your own server, and a paid self-hosted plan adds Captain, an AI agent that answers with your own OpenAI key."
          }
        ],
        "items": [
          "Chatwoot handles live chat, email and messaging channels such as WhatsApp, Telegram and Instagram in one inbox.",
          "Captain is Chatwoot's AI agent; per the help center it runs on self-hosted installs with your own OpenAI key and an optional OpenAI-compatible endpoint.",
          "The core is MIT-licensed; the repository's enterprise/ directory, which holds Captain's models, is under a separate Enterprise License.",
          "Self-hosting takes Docker or an Ubuntu server, a database and a reverse proxy.",
          "Chatwoot sells self-hosted plans per agent per month, not per instance."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get Chatwoot",
        "content": [
          "**Self-host Chatwoot with Docker Compose: download the environment file and the compose file, set the passwords, prepare the database and start the stack behind a reverse proxy.** A terminal, Docker and a server are required; the docs also describe a Linux VM install and cloud one-click options."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Website",
            "Link": "[chatwoot.com](https://www.chatwoot.com/)"
          },
          {
            "Item": "Self-hosting guide",
            "Link": "[Docker](https://developers.chatwoot.com/self-hosted/deployment/docker)"
          },
          {
            "Item": "Source code",
            "Link": "[GitHub](https://github.com/chatwoot/chatwoot)"
          },
          {
            "Item": "Captain on self-hosted",
            "Link": "[Captain](https://www.chatwoot.com/hc/user-guide/articles/1755284287-how-to-enable-captain-on-self_hosted-installations)"
          },
          {
            "Item": "Self-hosted plans",
            "Link": "[chatwoot.com](https://www.chatwoot.com/pricing/self-hosted-plans)"
          },
          {
            "Item": "Privacy policy",
            "Link": "[chatwoot.com](https://www.chatwoot.com/privacy-policy/)"
          },
          {
            "Item": "Terms of service",
            "Link": "[chatwoot.com](https://www.chatwoot.com/terms-of-service/)"
          },
          {
            "Item": "License",
            "Link": "[LICENSE](https://github.com/chatwoot/chatwoot/blob/develop/LICENSE)"
          }
        ],
        "note": "Chatwoot also offers a hosted cloud service; this review focuses on the self-hosted route. Captain on self-hosted needs a paid plan."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "Chatwoot"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "Chatwoot": "4.21.0"
          },
          {
            "Attribute": "Last updated",
            "Chatwoot": "23 December 2026"
          },
          {
            "Attribute": "License",
            "Chatwoot": "MIT (core); proprietary enterprise/ directory"
          },
          {
            "Attribute": "Platform",
            "Chatwoot": "Docker or Linux server; web dashboard"
          },
          {
            "Attribute": "Hardware",
            "Chatwoot": "No hardware figures found in the pages read"
          },
          {
            "Attribute": "GPU",
            "Chatwoot": "Not used by Chatwoot; a local model needs its own"
          },
          {
            "Attribute": "Price",
            "Chatwoot": "Free Community Edition; paid plans"
          },
          {
            "Attribute": "Company",
            "Chatwoot": "Chatwoot Inc"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-chatwoot",
        "title": "What Chatwoot Does",
        "content": [
          "**Chatwoot puts conversations from many channels into one shared inbox for a support team.** According to its README it supports website live chat, email, Facebook, Instagram, Twitter, WhatsApp, Telegram, Line and SMS, plus a help center portal, canned responses, automation and reports.",
          "Integrations listed in the README include Slack, Dialogflow for chatbot automation, Shopify, Linear and Google Translate.",
          "The Docker guide sets up a Rails application with Postgres and Redis, and recommends an Nginx or similar reverse proxy in front."
        ]
      },
      "details": {
        "id": "local-ai-tools",
        "title": "Captain AI and Model Connections",
        "content": [
          "**Captain is Chatwoot's AI agent, and on a self-hosted install it needs a Premium or Enterprise plan and your own OpenAI key.** The help center says the Community Edition does not include Captain, that OpenAI bills you for usage on your key and that Chatwoot does not count Captain credits on self-hosted installs.",
          "The Captain settings in the Super Admin console include an OpenAI API key, a model, an optional OpenAI API endpoint \"for a compatible self-hosted model\" and an optional embedding model. The help center says a custom endpoint must serve the models you pick, and the defaults it names are OpenAI models.",
          "PromptQuorum read the documentation and the settings file but did not connect a local model, so whether a given local server works with Captain is untested."
        ],
        "columns": [
          "Setting",
          "What the docs say"
        ],
        "rows": [
          {
            "Setting": "OpenAI API key",
            "What the docs say": "Required for Captain"
          },
          {
            "Setting": "OpenAI API endpoint",
            "What the docs say": "Optional, for a compatible self-hosted model"
          },
          {
            "Setting": "Model",
            "What the docs say": "OpenAI model names; custom endpoint must serve them"
          },
          {
            "Setting": "Embedding model",
            "What the docs say": "Optional setting"
          },
          {
            "Setting": "FireCrawl API key",
            "What the docs say": "Optional; built-in crawler otherwise"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Limits",
        "content": [
          "**According to the docs, a self-hosted install keeps conversations in your own database, and Chatwoot's telemetry sends usage statistics, not customer data.** PromptQuorum did not inspect the code paths or the traffic."
        ],
        "items": [
          "The telemetry page says an install contacts hub.chatwoot.com daily with anonymised counts such as users, accounts, inboxes by type and enabled integrations; DISABLE_TELEMETRY=true turns it off.",
          "What Captain sends depends on the endpoint you configure; PromptQuorum did not review OpenAI's terms or any other provider's.",
          "The Enterprise License says the enterprise/ directory may be used in production only under the Chatwoot terms or another agreement, with a valid license for the number of seats.",
          "The terms of service say the agreement is governed by California law, with courts in San Francisco County."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Chatwoot vs. Alternatives",
        "content": [
          "These tools overlap on support or chatbots but aim at different jobs."
        ],
        "columns": [
          "Tool",
          "Pick it when",
          "Price"
        ],
        "rows": [
          {
            "Tool": "Chatwoot",
            "Pick it when": "You want a self-hosted support desk with a shared inbox",
            "Price": "Free core; paid plans"
          },
          {
            "Tool": "[ChatterMate](/power-local-llm/chattermate-review)",
            "Pick it when": "You want an AI support platform you can run with a local OpenAI-compatible model",
            "Price": "Open core; paid cloud"
          },
          {
            "Tool": "[Typebot](/power-local-llm/typebot-review)",
            "Pick it when": "You want a visual chatbot or form builder",
            "Price": "Free plan; paid plans"
          },
          {
            "Tool": "[Dify](/power-local-llm/dify-ai-workflow-builder-review)",
            "Pick it when": "You want to build your own LLM app or agent",
            "Price": "Free; paid plans"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is Chatwoot open source?",
            "a": "The core is MIT-licensed. The repository's enterprise/ directory is under a separate Enterprise License, and Captain needs a paid self-hosted plan, so the AI agent is not part of the free Community Edition."
          },
          {
            "q": "Does Chatwoot need a GPU?",
            "a": "No. Chatwoot does not run models itself; a local model behind a compatible endpoint would need its own hardware on a separate server."
          },
          {
            "q": "Which operating system does it need?",
            "a": "The requirements page lists Ubuntu 20.04 as the officially supported Linux distribution; other Unix environments are possible but not officially supported, and for Windows it suggests a virtual machine."
          },
          {
            "q": "Can I use it without self-hosting?",
            "a": "Yes. Chatwoot offers a hosted cloud service, which this review does not cover in detail."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Chatwoot suits teams that want a self-hosted support desk with live chat and a shared inbox, and that accept a paid plan and an OpenAI-compatible endpoint if they want the Captain AI agent.",
          "The reservations: the AI agent is not in the Community Edition, the docs name no local model server, self-hosting needs Docker or Ubuntu plus a database, and PromptQuorum did not test Captain."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[GitHub](https://github.com/chatwoot/chatwoot) — README, license files, releases and the Captain settings file.",
          "[Chatwoot Docker guide](https://developers.chatwoot.com/self-hosted/deployment/docker) — install steps for the production stack.",
          "[Chatwoot requirements](https://developers.chatwoot.com/self-hosted/deployment/requirements) — supported systems and software versions.",
          "[Chatwoot telemetry](https://developers.chatwoot.com/self-hosted/telemetry) — what the usage statistics contain and how to opt out.",
          "[Chatwoot Enterprise Edition](https://developers.chatwoot.com/self-hosted/enterprise-edition) — plans and licensing for the proprietary features.",
          "[Enable Captain on self-hosted](https://www.chatwoot.com/hc/user-guide/articles/1755284287-how-to-enable-captain-on-self_hosted-installations) — how to set up Captain with your own key.",
          "[Chatwoot terms of service](https://www.chatwoot.com/terms-of-service/) — governing law and subscription terms.",
          "[Release v4.21.0](https://github.com/chatwoot/chatwoot/releases/tag/v4.21.0) — version."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[ChatterMate Review](/power-local-llm/chattermate-review) — an AI customer support platform with a local model option.",
          "[Typebot Review](/power-local-llm/typebot-review) — a visual chatbot and form builder you can self-host.",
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
    "heroImage": "/images/chatwoot-review-hero-de.webp",
    "title": "Chatwoot Test: Selbst gehostetes Support-Desk und sein KI-Agent",
    "seoTitle": "Chatwoot Test: Support-Desk selbst hosten, Captain-KI",
    "intro": "Chatwoot ist eine Open-Source-Kundensupport-Plattform mit Live-Chat und gemeinsamem Postfach, die Sie auf Ihrem eigenen Server betreiben können. Es ist keine App für lokale KI: Der KI-Agent Captain ist eine kostenpflichtige Funktion für Selbsthosting, die OpenAI mit Ihrem eigenen Schlüssel aufruft. Dieser Test zeigt die KI-Seite, was Selbsthosting bedeutet und was sich zum Vergleichen lohnt.",
    "metaDescription": "Chatwoot ist selbst hostbar, mit Live-Chat und gemeinsamem Postfach. Der KI-Agent Captain braucht einen Bezahltarif und einen OpenAI-Schlüssel.",
    "twitterDescription": "Chatwoot im Test: selbst hostbare Kundensupport-Plattform, deren KI-Agent Captain Ihren eigenen OpenAI-Schlüssel und einen optionalen kompatiblen Endpunkt nutzt. Quellen geprüft, nicht selbst getestet.",
    "audience": "Teams, die ein selbst gehostetes Support-Desk wollen und wissen müssen, wie dessen KI-Agent an Modelle angebunden wird.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "chatwoot review",
    "targetKeywords": [
      "chatwoot test",
      "chatwoot selbst gehostet",
      "chatwoot captain ki",
      "chatwoot openai",
      "selbst gehosteter kundensupport"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Chatwoot ist ein selbst hostbares Kundensupport-Desk, und sein KI-Agent Captain ist eine kostenpflichtige Funktion, die einen von Ihnen konfigurierten OpenAI-Endpunkt aufruft.** Es ist zuerst ein Support-Desk; die Community Edition enthält kein Captain. Dieser Test stützt sich auf Website, Dokumentation und Repository, nicht auf eigene Praxistests.",
    "quickAnswerTop": {
      "de": {
        "question": "Kann der KI-Agent von Chatwoot ein lokales Modell nutzen?",
        "answer": "Laut Hilfecenter nimmt Captain einen OpenAI-Schlüssel und einen optionalen Endpunkt für ein kompatibles selbst gehostetes Modell; ein lokaler Modellserver wird nicht genannt, und PromptQuorum hat keinen getestet.",
        "bullets": [
          "Captain gehört zu den Selbsthosting-Tarifen Premium und Enterprise; die Community Edition enthält es nicht.",
          "Selbsthosting braucht Docker oder einen Linux-Server, Postgres und Redis.",
          "Chatwoot sendet laut Doku täglich anonymisierte Nutzungsdaten, solange Sie DISABLE_TELEMETRY=true nicht setzen."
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
        "label": "Chatwoot holen",
        "anchor": "get-it"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Funktionen",
        "anchor": "what-is-chatwoot"
      },
      {
        "label": "Captain-KI und Modelloptionen",
        "anchor": "local-ai-tools"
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
            "text": "Chatwoot ist eine Kundensupport-Plattform, die Website-Chat, E-Mail und Messenger-Gespräche in einem gemeinsamen Postfach bündelt."
          },
          {
            "type": "plain-terms",
            "text": "Sie können den gehosteten Dienst nutzen oder Chatwoot auf Ihrem eigenen Server betreiben; ein bezahlter Selbsthosting-Tarif ergänzt Captain, einen KI-Agenten, der mit Ihrem eigenen OpenAI-Schlüssel antwortet."
          }
        ],
        "items": [
          "Chatwoot bündelt Live-Chat, E-Mail und Messenger-Kanäle wie WhatsApp, Telegram und Instagram in einem Postfach.",
          "Captain ist der KI-Agent von Chatwoot; laut Hilfecenter läuft er bei Selbsthosting mit Ihrem eigenen OpenAI-Schlüssel und einem optionalen OpenAI-kompatiblen Endpunkt.",
          "Der Kern steht unter der MIT-Lizenz; das Verzeichnis enterprise/ des Repositorys, in dem die Captain-Modelle liegen, steht unter einer eigenen Enterprise-Lizenz.",
          "Selbsthosting braucht Docker oder einen Ubuntu-Server, eine Datenbank und einen Reverse-Proxy.",
          "Chatwoot verkauft Selbsthosting-Tarife pro Agent und Monat, nicht pro Installation."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Chatwoot holen",
        "content": [
          "**Chatwoot per Docker Compose selbst hosten: Umgebungsdatei und Compose-Datei laden, Passwörter setzen, die Datenbank vorbereiten und den Stack hinter einem Reverse-Proxy starten.** Nötig sind ein Terminal, Docker und ein Server; die Doku beschreibt außerdem eine Installation auf einer Linux-VM und Cloud-Optionen mit einem Klick."
        ],
        "columns": [
          "Angebot",
          "Link"
        ],
        "rows": [
          {
            "Angebot": "Website",
            "Link": "[chatwoot.com](https://www.chatwoot.com/de/)"
          },
          {
            "Angebot": "Selfhosting-Anleitung",
            "Link": "[Docker](https://developers.chatwoot.com/self-hosted/deployment/docker)"
          },
          {
            "Angebot": "Quellcode",
            "Link": "[GitHub](https://github.com/chatwoot/chatwoot)"
          },
          {
            "Angebot": "Captain beim Selbsthosting",
            "Link": "[Captain](https://www.chatwoot.com/hc/user-guide/articles/1755284287-how-to-enable-captain-on-self_hosted-installations)"
          },
          {
            "Angebot": "Selbsthosting-Tarife",
            "Link": "[chatwoot.com](https://www.chatwoot.com/de/pricing/self-hosted-plans)"
          },
          {
            "Angebot": "Datenschutzerklärung",
            "Link": "[chatwoot.com](https://www.chatwoot.com/privacy-policy/)"
          },
          {
            "Angebot": "Nutzungsbedingungen",
            "Link": "[chatwoot.com](https://www.chatwoot.com/terms-of-service/)"
          },
          {
            "Angebot": "Lizenz",
            "Link": "[LICENSE](https://github.com/chatwoot/chatwoot/blob/develop/LICENSE)"
          }
        ],
        "note": "Chatwoot bietet auch einen gehosteten Cloud-Dienst; dieser Test konzentriert sich auf Selbsthosting. Captain braucht beim Selbsthosting einen Bezahltarif."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "Chatwoot"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "Chatwoot": "4.21.0"
          },
          {
            "Merkmal": "Letztes Update",
            "Chatwoot": "23. Dezember 2026"
          },
          {
            "Merkmal": "Lizenz",
            "Chatwoot": "MIT (Kern); proprietäres Verzeichnis enterprise/"
          },
          {
            "Merkmal": "Plattform",
            "Chatwoot": "Docker oder Linux-Server; Web-Dashboard"
          },
          {
            "Merkmal": "Hardware",
            "Chatwoot": "In den gelesenen Seiten keine Hardwareangaben gefunden"
          },
          {
            "Merkmal": "GPU",
            "Chatwoot": "Von Chatwoot nicht genutzt; ein lokales Modell braucht eigene"
          },
          {
            "Merkmal": "Preis",
            "Chatwoot": "Kostenlose Community Edition; Bezahltarife"
          },
          {
            "Merkmal": "Firma",
            "Chatwoot": "Chatwoot Inc"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-chatwoot",
        "title": "Was Chatwoot kann",
        "content": [
          "**Chatwoot führt Gespräche aus vielen Kanälen in einem gemeinsamen Postfach für ein Support-Team zusammen.** Laut README unterstützt es Website-Live-Chat, E-Mail, Facebook, Instagram, Twitter, WhatsApp, Telegram, Line und SMS sowie ein Help-Center-Portal, Textbausteine, Automatisierung und Berichte.",
          "Zu den in der README genannten Integrationen gehören Slack, Dialogflow zur Chatbot-Automatisierung, Shopify, Linear und Google Translate.",
          "Die Docker-Anleitung richtet eine Rails-Anwendung mit Postgres und Redis ein und empfiehlt einen Reverse-Proxy wie Nginx davor."
        ]
      },
      "details": {
        "id": "local-ai-tools",
        "title": "Captain-KI und Modellanbindung",
        "content": [
          "**Captain ist der KI-Agent von Chatwoot und braucht beim Selbsthosting einen Premium- oder Enterprise-Tarif sowie Ihren eigenen OpenAI-Schlüssel.** Laut Hilfecenter enthält die Community Edition kein Captain, OpenAI rechnet die Nutzung über Ihren Schlüssel ab, und Chatwoot zählt bei selbst gehosteten Installationen keine Captain-Credits.",
          "Zu den Captain-Einstellungen in der Super-Admin-Konsole gehören ein OpenAI-API-Schlüssel, ein Modell, ein optionaler OpenAI-API-Endpunkt „für ein kompatibles selbst gehostetes Modell“ und ein optionales Embedding-Modell. Laut Hilfecenter muss ein eigener Endpunkt die gewählten Modelle bereitstellen, und die genannten Standardmodelle sind OpenAI-Modelle.",
          "PromptQuorum hat die Dokumentation und die Einstellungsdatei gelesen, aber kein lokales Modell angebunden; ob ein bestimmter lokaler Server mit Captain funktioniert, ist ungetestet."
        ],
        "columns": [
          "Einstellung",
          "Was die Doku sagt"
        ],
        "rows": [
          {
            "Einstellung": "OpenAI-API-Schlüssel",
            "Was die Doku sagt": "Für Captain erforderlich"
          },
          {
            "Einstellung": "OpenAI-API-Endpunkt",
            "Was die Doku sagt": "Optional, für ein kompatibles selbst gehostetes Modell"
          },
          {
            "Einstellung": "Modell",
            "Was die Doku sagt": "OpenAI-Modellnamen; eigener Endpunkt muss sie bereitstellen"
          },
          {
            "Einstellung": "Embedding-Modell",
            "Was die Doku sagt": "Optionale Einstellung"
          },
          {
            "Einstellung": "FireCrawl-API-Schlüssel",
            "Was die Doku sagt": "Optional; sonst integrierter Crawler"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und Grenzen",
        "content": [
          "**Laut Doku bleiben Gespräche bei einer selbst gehosteten Installation in Ihrer eigenen Datenbank, und die Telemetrie von Chatwoot sendet Nutzungsstatistiken, keine Kundendaten.** PromptQuorum hat weder Codepfade noch Datenverkehr geprüft."
        ],
        "items": [
          "Die Telemetrie-Seite sagt, eine Installation kontaktiere täglich hub.chatwoot.com mit anonymisierten Zählwerten wie Nutzern, Konten, Postfächern nach Typ und aktivierten Integrationen; DISABLE_TELEMETRY=true schaltet das ab.",
          "Was Captain sendet, hängt vom konfigurierten Endpunkt ab; PromptQuorum hat die Bedingungen von OpenAI oder anderer Anbieter nicht geprüft.",
          "Laut Enterprise-Lizenz darf das Verzeichnis enterprise/ produktiv nur unter den Chatwoot-Bedingungen oder einer anderen Vereinbarung und mit gültiger Lizenz für die Zahl der Plätze genutzt werden.",
          "Die Nutzungsbedingungen sehen kalifornisches Recht vor, mit Gerichten im San Francisco County."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Chatwoot im Vergleich zu Alternativen",
        "content": [
          "Diese Werkzeuge überschneiden sich bei Support oder Chatbots, zielen aber auf unterschiedliche Aufgaben."
        ],
        "columns": [
          "Werkzeug",
          "Sinnvoll, wenn",
          "Preis"
        ],
        "rows": [
          {
            "Werkzeug": "Chatwoot",
            "Sinnvoll, wenn": "Sie wollen ein selbst gehostetes Support-Desk mit gemeinsamem Postfach",
            "Preis": "Kern kostenlos; Bezahltarife"
          },
          {
            "Werkzeug": "[ChatterMate](/de/power-local-llm/chattermate-review)",
            "Sinnvoll, wenn": "Sie wollen eine KI-Support-Plattform mit lokalem OpenAI-kompatiblem Modell",
            "Preis": "Open Core; Cloud kostenpflichtig"
          },
          {
            "Werkzeug": "[Typebot](/de/power-local-llm/typebot-review)",
            "Sinnvoll, wenn": "Sie wollen einen visuellen Chatbot- oder Formular-Builder",
            "Preis": "Kostenloser Tarif; Bezahltarife"
          },
          {
            "Werkzeug": "[Dify](/de/power-local-llm/dify-ai-workflow-builder-review)",
            "Sinnvoll, wenn": "Sie wollen eine eigene LLM-App oder einen Agenten bauen",
            "Preis": "Kostenlos; Bezahltarife"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist Chatwoot Open Source?",
            "a": "Der Kern steht unter der MIT-Lizenz. Das Verzeichnis enterprise/ des Repositorys steht unter einer eigenen Enterprise-Lizenz, und Captain braucht einen bezahlten Selbsthosting-Tarif; der KI-Agent gehört also nicht zur kostenlosen Community Edition."
          },
          {
            "q": "Braucht Chatwoot eine GPU?",
            "a": "Nein. Chatwoot führt selbst keine Modelle aus; ein lokales Modell hinter einem kompatiblen Endpunkt bräuchte eigene Hardware auf einem getrennten Server."
          },
          {
            "q": "Welches Betriebssystem wird gebraucht?",
            "a": "Die Anforderungsseite nennt Ubuntu 20.04 als offiziell unterstützte Linux-Distribution; andere Unix-Umgebungen sind möglich, aber nicht offiziell unterstützt, und für Windows wird eine virtuelle Maschine empfohlen."
          },
          {
            "q": "Kann ich es ohne Selbsthosting nutzen?",
            "a": "Ja. Chatwoot bietet einen gehosteten Cloud-Dienst, den dieser Test nicht im Detail behandelt."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "Chatwoot passt zu Teams, die ein selbst gehostetes Support-Desk mit Live-Chat und gemeinsamem Postfach wollen und für den KI-Agenten Captain einen Bezahltarif und einen OpenAI-kompatiblen Endpunkt akzeptieren.",
          "Die Vorbehalte: Der KI-Agent fehlt in der Community Edition, die Doku nennt keinen lokalen Modellserver, Selbsthosting braucht Docker oder Ubuntu plus Datenbank, und PromptQuorum hat Captain nicht getestet."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[GitHub](https://github.com/chatwoot/chatwoot) — README, Lizenzdateien, Releases und die Captain-Einstellungsdatei.",
          "[Chatwoot Docker guide](https://developers.chatwoot.com/self-hosted/deployment/docker) — Installationsschritte für den Produktions-Stack.",
          "[Chatwoot requirements](https://developers.chatwoot.com/self-hosted/deployment/requirements) — unterstützte Systeme und Softwareversionen.",
          "[Chatwoot telemetry](https://developers.chatwoot.com/self-hosted/telemetry) — was die Nutzungsstatistik enthält und wie man sie abschaltet.",
          "[Chatwoot Enterprise Edition](https://developers.chatwoot.com/self-hosted/enterprise-edition) — Tarife und Lizenzierung der proprietären Funktionen.",
          "[Enable Captain on self-hosted](https://www.chatwoot.com/hc/user-guide/articles/1755284287-how-to-enable-captain-on-self_hosted-installations) — Einrichtung von Captain mit eigenem Schlüssel.",
          "[Chatwoot terms of service](https://www.chatwoot.com/terms-of-service/) — anwendbares Recht und Abo-Bedingungen.",
          "[Release v4.21.0](https://github.com/chatwoot/chatwoot/releases/tag/v4.21.0) — Version."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[ChatterMate Test](/de/power-local-llm/chattermate-review) — eine KI-Support-Plattform mit Option für lokale Modelle.",
          "[Typebot Test](/de/power-local-llm/typebot-review) — ein visueller Chatbot- und Formular-Builder zum Selbsthosten.",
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
    "heroImage": "/images/chatwoot-review-hero-es.webp",
    "title": "Reseña de Chatwoot: centro de soporte autoalojado y su agente de IA",
    "seoTitle": "Chatwoot: soporte autoalojado con el agente de IA Captain",
    "intro": "Chatwoot es una plataforma de atención al cliente de código abierto, con chat en vivo y bandeja compartida, que puedes ejecutar en tu propio servidor. No es una app de IA local: su agente de IA, Captain, es una función de pago para autoalojamiento que llama a OpenAI con tu propia clave. Esta reseña cubre el enfoque de IA, qué implica autoalojarlo y qué conviene comparar.",
    "metaDescription": "Chatwoot es un centro de soporte autoalojable con chat en vivo y bandeja compartida. Su agente de IA Captain requiere plan de pago y clave de OpenAI.",
    "twitterDescription": "Reseña de Chatwoot: plataforma de atención al cliente autoalojable cuyo agente de IA Captain usa tu propia clave de OpenAI y un endpoint compatible opcional. Fuentes revisadas, sin pruebas propias.",
    "audience": "Equipos que quieren un centro de soporte autoalojado y necesitan saber cómo se conecta su agente de IA a los modelos.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "chatwoot review",
    "targetKeywords": [
      "reseña chatwoot",
      "chatwoot autoalojado",
      "chatwoot captain ia",
      "chatwoot openai",
      "atención al cliente autoalojada"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Chatwoot es un centro de atención al cliente autoalojable, y su agente de IA Captain es una función de pago que llama a un endpoint de OpenAI que tú configuras.** Es primero un centro de soporte; la Community Edition no incluye Captain. Esta reseña se basa en el sitio web, la documentación y el repositorio, no en pruebas propias.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Puede el agente de IA de Chatwoot usar un modelo local?",
        "answer": "Según el centro de ayuda, Captain acepta una clave de OpenAI y un endpoint opcional para un modelo autoalojado compatible; no nombra ningún servidor de modelos local, y PromptQuorum no probó ninguno.",
        "bullets": [
          "Captain está en los planes autoalojados Premium y Enterprise; la Community Edition no lo incluye.",
          "Autoalojarlo requiere Docker o un servidor Linux, Postgres y Redis.",
          "Según su documentación, Chatwoot envía a diario metadatos de uso anonimizados salvo que establezcas DISABLE_TELEMETRY=true."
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
        "label": "Obtener Chatwoot",
        "anchor": "get-it"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Qué hace",
        "anchor": "what-is-chatwoot"
      },
      {
        "label": "Captain IA y opciones de modelo",
        "anchor": "local-ai-tools"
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
            "text": "Chatwoot es una plataforma de atención al cliente que reúne el chat web, el correo y las conversaciones de mensajería en una bandeja compartida."
          },
          {
            "type": "plain-terms",
            "text": "Puedes usar el servicio alojado o ejecutarlo en tu propio servidor, y un plan de pago autoalojado añade Captain, un agente de IA que responde con tu propia clave de OpenAI."
          }
        ],
        "items": [
          "Chatwoot gestiona chat en vivo, correo y canales de mensajería como WhatsApp, Telegram e Instagram en una sola bandeja.",
          "Captain es el agente de IA de Chatwoot; según el centro de ayuda, funciona en instalaciones autoalojadas con tu clave de OpenAI y un endpoint compatible con OpenAI opcional.",
          "El núcleo tiene licencia MIT; el directorio enterprise/ del repositorio, que contiene los modelos de Captain, está bajo una licencia Enterprise aparte.",
          "Autoalojarlo requiere Docker o un servidor Ubuntu, una base de datos y un proxy inverso.",
          "Chatwoot vende los planes autoalojados por agente y mes, no por instalación."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtener Chatwoot",
        "content": [
          "**Para autoalojar Chatwoot con Docker Compose: descarga el archivo de entorno y el de Compose, define las contraseñas, prepara la base de datos y arranca el stack detrás de un proxy inverso.** Hacen falta un terminal, Docker y un servidor; la documentación describe además una instalación en una VM Linux y opciones en la nube con un clic."
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Sitio web",
            "Enlace": "[chatwoot.com](https://www.chatwoot.com/es/)"
          },
          {
            "Elemento": "Guía de autoalojamiento",
            "Enlace": "[Docker](https://developers.chatwoot.com/self-hosted/deployment/docker)"
          },
          {
            "Elemento": "Código fuente",
            "Enlace": "[GitHub](https://github.com/chatwoot/chatwoot)"
          },
          {
            "Elemento": "Captain autoalojado",
            "Enlace": "[Captain](https://www.chatwoot.com/hc/user-guide/articles/1755284287-how-to-enable-captain-on-self_hosted-installations)"
          },
          {
            "Elemento": "Planes autoalojados",
            "Enlace": "[chatwoot.com](https://www.chatwoot.com/es/pricing/self-hosted-plans)"
          },
          {
            "Elemento": "Política de privacidad",
            "Enlace": "[chatwoot.com](https://www.chatwoot.com/privacy-policy/)"
          },
          {
            "Elemento": "Términos del servicio",
            "Enlace": "[chatwoot.com](https://www.chatwoot.com/terms-of-service/)"
          },
          {
            "Elemento": "Licencia",
            "Enlace": "[LICENSE](https://github.com/chatwoot/chatwoot/blob/develop/LICENSE)"
          }
        ],
        "note": "Chatwoot también ofrece un servicio alojado en la nube; esta reseña se centra en el autoalojamiento. Captain autoalojado requiere un plan de pago."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Atributo",
          "Chatwoot"
        ],
        "rows": [
          {
            "Atributo": "Versión",
            "Chatwoot": "4.21.0"
          },
          {
            "Atributo": "Última actualización",
            "Chatwoot": "23 de diciembre de 2026"
          },
          {
            "Atributo": "Licencia",
            "Chatwoot": "MIT (núcleo); directorio enterprise/ propietario"
          },
          {
            "Atributo": "Plataforma",
            "Chatwoot": "Docker o servidor Linux; panel web"
          },
          {
            "Atributo": "Hardware",
            "Chatwoot": "No se encontraron cifras de hardware en las páginas leídas"
          },
          {
            "Atributo": "GPU",
            "Chatwoot": "Chatwoot no la usa; un modelo local necesita la suya"
          },
          {
            "Atributo": "Precio",
            "Chatwoot": "Community Edition gratuita; planes de pago"
          },
          {
            "Atributo": "Empresa",
            "Chatwoot": "Chatwoot Inc"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-chatwoot",
        "title": "Qué hace Chatwoot",
        "content": [
          "**Chatwoot reúne en una bandeja compartida las conversaciones de muchos canales para un equipo de soporte.** Según su README admite chat en vivo web, correo, Facebook, Instagram, Twitter, WhatsApp, Telegram, Line y SMS, además de un portal de centro de ayuda, respuestas predefinidas, automatización e informes.",
          "Entre las integraciones del README figuran Slack, Dialogflow para automatizar chatbots, Shopify, Linear y Google Translate.",
          "La guía de Docker configura una aplicación Rails con Postgres y Redis, y recomienda un proxy inverso como Nginx delante."
        ]
      },
      "details": {
        "id": "local-ai-tools",
        "title": "Captain IA y conexiones de modelos",
        "content": [
          "**Captain es el agente de IA de Chatwoot y, en una instalación autoalojada, requiere un plan Premium o Enterprise y tu propia clave de OpenAI.** El centro de ayuda dice que la Community Edition no incluye Captain, que OpenAI te factura el uso de tu clave y que Chatwoot no cuenta créditos de Captain en instalaciones autoalojadas.",
          "Los ajustes de Captain en la consola de Super Admin incluyen una clave de API de OpenAI, un modelo, un endpoint de API de OpenAI opcional «para un modelo autoalojado compatible» y un modelo de embeddings opcional. El centro de ayuda dice que un endpoint propio debe servir los modelos que elijas, y los modelos por defecto que nombra son de OpenAI.",
          "PromptQuorum leyó la documentación y el archivo de ajustes, pero no conectó ningún modelo local, así que no se ha probado si un servidor local concreto funciona con Captain."
        ],
        "columns": [
          "Ajuste",
          "Qué dice la documentación"
        ],
        "rows": [
          {
            "Ajuste": "Clave de API de OpenAI",
            "Qué dice la documentación": "Necesaria para Captain"
          },
          {
            "Ajuste": "Endpoint de API de OpenAI",
            "Qué dice la documentación": "Opcional, para un modelo autoalojado compatible"
          },
          {
            "Ajuste": "Modelo",
            "Qué dice la documentación": "Nombres de modelos de OpenAI; el endpoint propio debe servirlos"
          },
          {
            "Ajuste": "Modelo de embeddings",
            "Qué dice la documentación": "Ajuste opcional"
          },
          {
            "Ajuste": "Clave de API de FireCrawl",
            "Qué dice la documentación": "Opcional; si no, rastreador integrado"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y límites",
        "content": [
          "**Según la documentación, una instalación autoalojada guarda las conversaciones en tu propia base de datos, y la telemetría de Chatwoot envía estadísticas de uso, no datos de clientes.** PromptQuorum no inspeccionó el código ni el tráfico."
        ],
        "items": [
          "La página de telemetría dice que una instalación contacta a diario con hub.chatwoot.com con recuentos anonimizados, como usuarios, cuentas, bandejas por tipo e integraciones activas; DISABLE_TELEMETRY=true lo desactiva.",
          "Lo que envía Captain depende del endpoint que configures; PromptQuorum no revisó las condiciones de OpenAI ni de otros proveedores.",
          "Según la licencia Enterprise, el directorio enterprise/ solo puede usarse en producción bajo los términos de Chatwoot u otro acuerdo, con una licencia válida para el número de puestos.",
          "Los términos del servicio indican que el acuerdo se rige por la ley de California, con tribunales en el condado de San Francisco."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Chatwoot frente a alternativas",
        "content": [
          "Estas herramientas coinciden en soporte o chatbots, pero apuntan a tareas distintas."
        ],
        "columns": [
          "Herramienta",
          "Elígela si",
          "Precio"
        ],
        "rows": [
          {
            "Herramienta": "Chatwoot",
            "Elígela si": "Quieres un centro de soporte autoalojado con bandeja compartida",
            "Precio": "Núcleo gratuito; planes de pago"
          },
          {
            "Herramienta": "[ChatterMate](/es/power-local-llm/chattermate-review)",
            "Elígela si": "Quieres una plataforma de soporte con IA que puedas ejecutar con un modelo local compatible con OpenAI",
            "Precio": "Open core; nube de pago"
          },
          {
            "Herramienta": "[Typebot](/es/power-local-llm/typebot-review)",
            "Elígela si": "Quieres un creador visual de chatbots o formularios",
            "Precio": "Plan gratuito; planes de pago"
          },
          {
            "Herramienta": "[Dify](/es/power-local-llm/dify-ai-workflow-builder-review)",
            "Elígela si": "Quieres crear tu propia app o agente con LLM",
            "Precio": "Gratis; planes de pago"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Es Chatwoot de código abierto?",
            "a": "El núcleo tiene licencia MIT. El directorio enterprise/ del repositorio está bajo una licencia Enterprise aparte, y Captain requiere un plan autoalojado de pago, así que el agente de IA no forma parte de la Community Edition gratuita."
          },
          {
            "q": "¿Necesita Chatwoot una GPU?",
            "a": "No. Chatwoot no ejecuta modelos por sí mismo; un modelo local detrás de un endpoint compatible necesitaría su propio hardware en un servidor aparte."
          },
          {
            "q": "¿Qué sistema operativo necesita?",
            "a": "La página de requisitos indica Ubuntu 20.04 como distribución Linux con soporte oficial; otros entornos Unix son posibles pero sin soporte oficial, y para Windows sugiere una máquina virtual."
          },
          {
            "q": "¿Puedo usarlo sin autoalojarlo?",
            "a": "Sí. Chatwoot ofrece un servicio alojado en la nube, que esta reseña no cubre en detalle."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "Chatwoot encaja con equipos que quieren un centro de soporte autoalojado con chat en vivo y bandeja compartida, y que aceptan un plan de pago y un endpoint compatible con OpenAI si quieren el agente de IA Captain.",
          "Las reservas: el agente de IA no está en la Community Edition, la documentación no nombra ningún servidor de modelos local, autoalojarlo requiere Docker o Ubuntu más una base de datos, y PromptQuorum no probó Captain."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[GitHub](https://github.com/chatwoot/chatwoot) — README, archivos de licencia, versiones y el archivo de ajustes de Captain.",
          "[Chatwoot Docker guide](https://developers.chatwoot.com/self-hosted/deployment/docker) — pasos de instalación del stack de producción.",
          "[Chatwoot requirements](https://developers.chatwoot.com/self-hosted/deployment/requirements) — sistemas compatibles y versiones de software.",
          "[Chatwoot telemetry](https://developers.chatwoot.com/self-hosted/telemetry) — qué contienen las estadísticas de uso y cómo desactivarlas.",
          "[Chatwoot Enterprise Edition](https://developers.chatwoot.com/self-hosted/enterprise-edition) — planes y licencias de las funciones propietarias.",
          "[Enable Captain on self-hosted](https://www.chatwoot.com/hc/user-guide/articles/1755284287-how-to-enable-captain-on-self_hosted-installations) — cómo configurar Captain con tu propia clave.",
          "[Chatwoot terms of service](https://www.chatwoot.com/terms-of-service/) — ley aplicable y condiciones de suscripción.",
          "[Release v4.21.0](https://github.com/chatwoot/chatwoot/releases/tag/v4.21.0) — versión."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de ChatterMate](/es/power-local-llm/chattermate-review) — una plataforma de soporte con IA y opción de modelo local.",
          "[Reseña de Typebot](/es/power-local-llm/typebot-review) — un creador visual de chatbots y formularios autoalojable.",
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
    "heroImage": "/images/chatwoot-review-hero-fr.webp",
    "title": "Test de Chatwoot : centre de support auto-hébergé et son agent IA",
    "seoTitle": "Chatwoot : support auto-hébergé et agent IA Captain, test",
    "intro": "Chatwoot est une plateforme de support client open source avec chat en direct et boîte partagée, que vous pouvez exécuter sur votre propre serveur. Ce n’est pas une application d’IA locale : son agent IA, Captain, est une fonction payante pour l’auto-hébergement qui appelle OpenAI avec votre propre clé. Ce test couvre l’aspect IA, ce qu’implique l’auto-hébergement et ce qu’il faut comparer.",
    "metaDescription": "Chatwoot est un centre de support auto-hébergeable avec chat en direct et boîte partagée. L’agent IA Captain exige une offre payante et une clé OpenAI.",
    "twitterDescription": "Test de Chatwoot : plateforme de support client auto-hébergeable dont l’agent IA Captain utilise votre clé OpenAI et un point d’accès compatible facultatif. Sources vérifiées, non testé en pratique.",
    "audience": "Équipes qui veulent un centre de support auto-hébergé et doivent savoir comment son agent IA se connecte aux modèles.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "chatwoot review",
    "targetKeywords": [
      "test chatwoot",
      "chatwoot auto-hébergé",
      "chatwoot captain ia",
      "chatwoot openai",
      "support client auto-hébergé"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Chatwoot est un centre de support client auto-hébergeable, et son agent IA Captain est une fonction payante qui appelle un point d’accès OpenAI que vous configurez.** C’est d’abord un centre de support ; la Community Edition n’inclut pas Captain. Ce test s’appuie sur le site web, la documentation et le dépôt, pas sur des essais pratiques.",
    "quickAnswerTop": {
      "fr": {
        "question": "L’agent IA de Chatwoot peut-il utiliser un modèle local ?",
        "answer": "Selon le centre d’aide, Captain accepte une clé OpenAI et un point d’accès facultatif pour un modèle auto-hébergé compatible ; aucun serveur de modèles local n’y est nommé, et PromptQuorum n’en a testé aucun.",
        "bullets": [
          "Captain fait partie des offres auto-hébergées Premium et Enterprise ; la Community Edition ne l’inclut pas.",
          "L’auto-hébergement demande Docker ou un serveur Linux, Postgres et Redis.",
          "Selon sa documentation, Chatwoot envoie chaque jour des métadonnées d’usage anonymisées, sauf si vous définissez DISABLE_TELEMETRY=true."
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
        "label": "Obtenir Chatwoot",
        "anchor": "get-it"
      },
      {
        "label": "En bref",
        "anchor": "at-a-glance"
      },
      {
        "label": "Fonctions",
        "anchor": "what-is-chatwoot"
      },
      {
        "label": "Captain IA et options de modèle",
        "anchor": "local-ai-tools"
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
            "text": "Chatwoot est une plateforme de support client qui rassemble le chat du site, les e-mails et les conversations de messagerie dans une boîte partagée."
          },
          {
            "type": "plain-terms",
            "text": "Vous pouvez utiliser le service hébergé ou l’exécuter sur votre propre serveur, et une offre auto-hébergée payante ajoute Captain, un agent IA qui répond avec votre propre clé OpenAI."
          }
        ],
        "items": [
          "Chatwoot gère le chat en direct, l’e-mail et des canaux de messagerie comme WhatsApp, Telegram et Instagram dans une seule boîte.",
          "Captain est l’agent IA de Chatwoot ; selon le centre d’aide, il fonctionne sur les installations auto-hébergées avec votre clé OpenAI et un point d’accès compatible OpenAI facultatif.",
          "Le cœur est sous licence MIT ; le répertoire enterprise/ du dépôt, qui contient les modèles de Captain, relève d’une licence Enterprise distincte.",
          "L’auto-hébergement demande Docker ou un serveur Ubuntu, une base de données et un proxy inverse.",
          "Chatwoot vend les offres auto-hébergées par agent et par mois, pas par instance."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir Chatwoot",
        "content": [
          "**Pour auto-héberger Chatwoot avec Docker Compose : téléchargez le fichier d’environnement et le fichier Compose, définissez les mots de passe, préparez la base de données et démarrez la pile derrière un proxy inverse.** Il faut un terminal, Docker et un serveur ; la documentation décrit aussi une installation sur VM Linux et des déploiements cloud en un clic."
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Site web",
            "Lien": "[chatwoot.com](https://www.chatwoot.com/fr/)"
          },
          {
            "Élément": "Guide d’auto-hébergement",
            "Lien": "[Docker](https://developers.chatwoot.com/self-hosted/deployment/docker)"
          },
          {
            "Élément": "Code source",
            "Lien": "[GitHub](https://github.com/chatwoot/chatwoot)"
          },
          {
            "Élément": "Captain en auto-hébergement",
            "Lien": "[Captain](https://www.chatwoot.com/hc/user-guide/articles/1755284287-how-to-enable-captain-on-self_hosted-installations)"
          },
          {
            "Élément": "Offres auto-hébergées",
            "Lien": "[chatwoot.com](https://www.chatwoot.com/fr/pricing/self-hosted-plans)"
          },
          {
            "Élément": "Politique de confidentialité",
            "Lien": "[chatwoot.com](https://www.chatwoot.com/privacy-policy/)"
          },
          {
            "Élément": "Conditions d’utilisation",
            "Lien": "[chatwoot.com](https://www.chatwoot.com/terms-of-service/)"
          },
          {
            "Élément": "Licence",
            "Lien": "[LICENSE](https://github.com/chatwoot/chatwoot/blob/develop/LICENSE)"
          }
        ],
        "note": "Chatwoot propose aussi un service cloud hébergé ; ce test se concentre sur l’auto-hébergement. Captain en auto-hébergement exige une offre payante."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En bref",
        "columns": [
          "Critère",
          "Chatwoot"
        ],
        "rows": [
          {
            "Critère": "Version",
            "Chatwoot": "4.21.0"
          },
          {
            "Critère": "Dernière mise à jour",
            "Chatwoot": "23 décembre 2026"
          },
          {
            "Critère": "Licence",
            "Chatwoot": "MIT (cœur) ; répertoire enterprise/ propriétaire"
          },
          {
            "Critère": "Plateforme",
            "Chatwoot": "Docker ou serveur Linux ; tableau de bord web"
          },
          {
            "Critère": "Matériel",
            "Chatwoot": "Aucun chiffre matériel trouvé dans les pages lues"
          },
          {
            "Critère": "GPU",
            "Chatwoot": "Non utilisé par Chatwoot ; un modèle local a besoin du sien"
          },
          {
            "Critère": "Prix",
            "Chatwoot": "Community Edition gratuite ; offres payantes"
          },
          {
            "Critère": "Société",
            "Chatwoot": "Chatwoot Inc"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-chatwoot",
        "title": "Ce que fait Chatwoot",
        "content": [
          "**Chatwoot réunit dans une boîte partagée les conversations de nombreux canaux pour une équipe de support.** Selon son README, il prend en charge le chat en direct du site, l’e-mail, Facebook, Instagram, Twitter, WhatsApp, Telegram, Line et le SMS, ainsi qu’un portail de centre d’aide, des réponses prédéfinies, l’automatisation et des rapports.",
          "Les intégrations citées dans le README incluent Slack, Dialogflow pour l’automatisation de chatbots, Shopify, Linear et Google Translate.",
          "Le guide Docker met en place une application Rails avec Postgres et Redis, et recommande un proxy inverse comme Nginx devant."
        ]
      },
      "details": {
        "id": "local-ai-tools",
        "title": "Captain IA et connexions de modèles",
        "content": [
          "**Captain est l’agent IA de Chatwoot et, sur une installation auto-hébergée, il exige une offre Premium ou Enterprise et votre propre clé OpenAI.** Le centre d’aide indique que la Community Edition n’inclut pas Captain, qu’OpenAI vous facture l’usage de votre clé et que Chatwoot ne compte pas de crédits Captain sur les installations auto-hébergées.",
          "Les réglages de Captain dans la console Super Admin comprennent une clé d’API OpenAI, un modèle, un point d’accès d’API OpenAI facultatif « pour un modèle auto-hébergé compatible » et un modèle d’embeddings facultatif. Le centre d’aide précise qu’un point d’accès personnalisé doit servir les modèles choisis, et les modèles par défaut qu’il cite sont des modèles OpenAI.",
          "PromptQuorum a lu la documentation et le fichier de réglages, mais n’a connecté aucun modèle local : savoir si un serveur local donné fonctionne avec Captain reste non testé."
        ],
        "columns": [
          "Réglage",
          "Ce que dit la documentation"
        ],
        "rows": [
          {
            "Réglage": "Clé d’API OpenAI",
            "Ce que dit la documentation": "Requise pour Captain"
          },
          {
            "Réglage": "Point d’accès d’API OpenAI",
            "Ce que dit la documentation": "Facultatif, pour un modèle auto-hébergé compatible"
          },
          {
            "Réglage": "Modèle",
            "Ce que dit la documentation": "Noms de modèles OpenAI ; le point d’accès doit les servir"
          },
          {
            "Réglage": "Modèle d’embeddings",
            "Ce que dit la documentation": "Réglage facultatif"
          },
          {
            "Réglage": "Clé d’API FireCrawl",
            "Ce que dit la documentation": "Facultative ; sinon robot intégré"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et limites",
        "content": [
          "**Selon la documentation, une installation auto-hébergée conserve les conversations dans votre propre base de données, et la télémétrie de Chatwoot envoie des statistiques d’usage, pas de données clients.** PromptQuorum n’a inspecté ni le code ni le trafic."
        ],
        "items": [
          "La page de télémétrie indique qu’une installation contacte chaque jour hub.chatwoot.com avec des compteurs anonymisés, comme les utilisateurs, les comptes, les boîtes par type et les intégrations activées ; DISABLE_TELEMETRY=true la désactive.",
          "Ce que Captain envoie dépend du point d’accès configuré ; PromptQuorum n’a pas examiné les conditions d’OpenAI ni d’autres fournisseurs.",
          "Selon la licence Enterprise, le répertoire enterprise/ ne peut être utilisé en production que selon les conditions de Chatwoot ou un autre accord, avec une licence valide pour le nombre de postes.",
          "Les conditions d’utilisation indiquent que le contrat est régi par le droit californien, avec des tribunaux du comté de San Francisco."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Chatwoot face aux alternatives",
        "content": [
          "Ces outils se recoupent sur le support ou les chatbots, mais visent des tâches différentes."
        ],
        "columns": [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        "rows": [
          {
            "Outil": "Chatwoot",
            "À choisir si": "Vous voulez un centre de support auto-hébergé avec boîte partagée",
            "Prix": "Cœur gratuit ; offres payantes"
          },
          {
            "Outil": "[ChatterMate](/fr/power-local-llm/chattermate-review)",
            "À choisir si": "Vous voulez une plateforme de support IA utilisable avec un modèle local compatible OpenAI",
            "Prix": "Open core ; cloud payant"
          },
          {
            "Outil": "[Typebot](/fr/power-local-llm/typebot-review)",
            "À choisir si": "Vous voulez un créateur visuel de chatbots ou de formulaires",
            "Prix": "Offre gratuite ; offres payantes"
          },
          {
            "Outil": "[Dify](/fr/power-local-llm/dify-ai-workflow-builder-review)",
            "À choisir si": "Vous voulez créer votre propre application ou agent LLM",
            "Prix": "Gratuit ; offres payantes"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Chatwoot est-il open source ?",
            "a": "Le cœur est sous licence MIT. Le répertoire enterprise/ du dépôt relève d’une licence Enterprise distincte, et Captain exige une offre auto-hébergée payante : l’agent IA ne fait donc pas partie de la Community Edition gratuite."
          },
          {
            "q": "Chatwoot a-t-il besoin d’un GPU ?",
            "a": "Non. Chatwoot n’exécute pas de modèles lui-même ; un modèle local derrière un point d’accès compatible aurait besoin de son propre matériel sur un serveur distinct."
          },
          {
            "q": "De quel système d’exploitation a-t-il besoin ?",
            "a": "La page des prérequis cite Ubuntu 20.04 comme distribution Linux officiellement prise en charge ; d’autres environnements Unix sont possibles mais non officiels, et pour Windows elle suggère une machine virtuelle."
          },
          {
            "q": "Puis-je l’utiliser sans auto-héberger ?",
            "a": "Oui. Chatwoot propose un service cloud hébergé, que ce test ne détaille pas."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Chatwoot convient aux équipes qui veulent un centre de support auto-hébergé avec chat en direct et boîte partagée, et qui acceptent une offre payante et un point d’accès compatible OpenAI pour l’agent IA Captain.",
          "Les réserves : l’agent IA n’est pas dans la Community Edition, la documentation ne nomme aucun serveur de modèles local, l’auto-hébergement demande Docker ou Ubuntu plus une base de données, et PromptQuorum n’a pas testé Captain."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[GitHub](https://github.com/chatwoot/chatwoot) — README, fichiers de licence, versions et fichier de réglages de Captain.",
          "[Chatwoot Docker guide](https://developers.chatwoot.com/self-hosted/deployment/docker) — étapes d’installation de la pile de production.",
          "[Chatwoot requirements](https://developers.chatwoot.com/self-hosted/deployment/requirements) — systèmes pris en charge et versions logicielles.",
          "[Chatwoot telemetry](https://developers.chatwoot.com/self-hosted/telemetry) — contenu des statistiques d’usage et désactivation.",
          "[Chatwoot Enterprise Edition](https://developers.chatwoot.com/self-hosted/enterprise-edition) — offres et licences des fonctions propriétaires.",
          "[Enable Captain on self-hosted](https://www.chatwoot.com/hc/user-guide/articles/1755284287-how-to-enable-captain-on-self_hosted-installations) — configuration de Captain avec votre propre clé.",
          "[Chatwoot terms of service](https://www.chatwoot.com/terms-of-service/) — droit applicable et conditions d’abonnement.",
          "[Release v4.21.0](https://github.com/chatwoot/chatwoot/releases/tag/v4.21.0) — version."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lectures associées",
        "items": [
          "[Test de ChatterMate](/fr/power-local-llm/chattermate-review) — une plateforme de support IA avec option de modèle local.",
          "[Test de Typebot](/fr/power-local-llm/typebot-review) — un créateur visuel de chatbots et de formulaires auto-hébergeable.",
          "[Annuaire des applications d’IA locale](/fr/directory) — d’autres outils d’IA locale."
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
    "heroImage": "/images/chatwoot-review-hero-ja.webp",
    "title": "Chatwootレビュー：セルフホストのサポートデスクとAIエージェント",
    "seoTitle": "Chatwootレビュー：セルフホストとAI Captain",
    "intro": "Chatwootは、ライブチャットと共有受信箱を備えたオープンソースのカスタマーサポート基盤で、自分のサーバーで動かせます。ローカルAIアプリではありません。AIエージェントのCaptainは、自前のOpenAIキーでOpenAIを呼び出すセルフホスト向け有料機能です。このレビューでは、AIの面、セルフホストの内容、比べるべき点を整理します。",
    "metaDescription": "Chatwootはライブチャットと共有受信箱を備えたセルフホスト可能なサポートデスクです。AIエージェントCaptainには有料プランとOpenAIキーが必要で、エンドポイント変更は任意です。",
    "twitterDescription": "Chatwootレビュー：AIエージェントCaptainが自前のOpenAIキーと任意の互換エンドポイントを使う、セルフホスト可能なカスタマーサポート基盤。情報源を確認したもので、実機での検証は行っていません。",
    "audience": "セルフホストのサポートデスクを求め、そのAIエージェントがモデルとどうつながるかを知りたいチーム。",
    "readTime": "読了5分",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "chatwoot review",
    "targetKeywords": [
      "chatwoot レビュー",
      "chatwoot セルフホスト",
      "chatwoot captain ai",
      "chatwoot openai",
      "セルフホスト カスタマーサポート"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Chatwootはセルフホストできるカスタマーサポートデスクで、AIエージェントのCaptainは、設定したOpenAIエンドポイントを呼び出す有料機能です。** まずサポートデスクであり、Community EditionにはCaptainが含まれません。このレビューは公式サイト、ドキュメント、リポジトリに基づくもので、実機での検証は行っていません。",
    "quickAnswerTop": {
      "ja": {
        "question": "ChatwootのAIエージェントはローカルモデルを使えますか？",
        "answer": "ヘルプセンターによると、CaptainはOpenAIキーと、互換のセルフホストモデル向けの任意のエンドポイントを受け付けます。ローカルのモデルサーバーは挙げられておらず、PromptQuorumも試していません。",
        "bullets": [
          "CaptainはセルフホストのPremiumとEnterpriseプランに含まれ、Community Editionには含まれません。",
          "セルフホストにはDockerまたはLinuxサーバー、Postgres、Redisが必要です。",
          "ドキュメントによると、DISABLE_TELEMETRY=trueを設定しない限り、Chatwootは匿名化された利用メタデータを毎日送信します。"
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
        "label": "Chatwootの入手方法",
        "anchor": "get-it"
      },
      {
        "label": "概要表",
        "anchor": "at-a-glance"
      },
      {
        "label": "できること",
        "anchor": "what-is-chatwoot"
      },
      {
        "label": "Captain AIとモデルの選択肢",
        "anchor": "local-ai-tools"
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
            "text": "Chatwootは、サイトのチャット、メール、メッセージングの会話を1つの共有受信箱にまとめるカスタマーサポート基盤です。"
          },
          {
            "type": "plain-terms",
            "text": "ホスト型サービスを使うことも自分のサーバーで動かすこともでき、セルフホストの有料プランでは、自前のOpenAIキーで応答するAIエージェントCaptainが加わります。"
          }
        ],
        "items": [
          "Chatwootは、ライブチャット、メール、WhatsApp、Telegram、Instagramなどのメッセージングチャネルを1つの受信箱で扱います。",
          "CaptainはChatwootのAIエージェントです。ヘルプセンターによると、セルフホスト環境で自前のOpenAIキーと任意のOpenAI互換エンドポイントを使って動きます。",
          "コアはMITライセンスで、Captainのモデルを含むリポジトリのenterprise/ディレクトリは、別のEnterpriseライセンスの対象です。",
          "セルフホストにはDockerまたはUbuntuサーバー、データベース、リバースプロキシが必要です。",
          "Chatwootはセルフホストのプランを、インスタンス単位ではなくエージェント1人あたり月額で販売しています。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Chatwootの入手方法",
        "content": [
          "**DockerでChatwootをセルフホストするには、環境ファイルとComposeファイルをダウンロードし、パスワードを設定し、データベースを準備して、リバースプロキシの背後でスタックを起動します。** ターミナル、Docker、サーバーが必要です。ドキュメントにはLinux VMへのインストールと、クラウドのワンクリック導入も載っています。"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "リンク": "[chatwoot.com](https://www.chatwoot.com/)"
          },
          {
            "項目": "セルフホストの手順",
            "リンク": "[Docker](https://developers.chatwoot.com/self-hosted/deployment/docker)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[GitHub](https://github.com/chatwoot/chatwoot)"
          },
          {
            "項目": "セルフホストでのCaptain",
            "リンク": "[Captain](https://www.chatwoot.com/hc/user-guide/articles/1755284287-how-to-enable-captain-on-self_hosted-installations)"
          },
          {
            "項目": "セルフホスト向けプラン",
            "リンク": "[chatwoot.com](https://www.chatwoot.com/pricing/self-hosted-plans)"
          },
          {
            "項目": "プライバシーポリシー",
            "リンク": "[chatwoot.com](https://www.chatwoot.com/privacy-policy/)"
          },
          {
            "項目": "利用規約",
            "リンク": "[chatwoot.com](https://www.chatwoot.com/terms-of-service/)"
          },
          {
            "項目": "ライセンス",
            "リンク": "[LICENSE](https://github.com/chatwoot/chatwoot/blob/develop/LICENSE)"
          }
        ],
        "note": "Chatwootにはホスト型のクラウドサービスもあります。このレビューはセルフホストを中心に扱います。セルフホストでCaptainを使うには有料プランが必要です。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概要表",
        "columns": [
          "項目",
          "Chatwoot"
        ],
        "rows": [
          {
            "項目": "バージョン",
            "Chatwoot": "4.21.0"
          },
          {
            "項目": "最終更新",
            "Chatwoot": "2026年12月23日"
          },
          {
            "項目": "ライセンス",
            "Chatwoot": "MIT（コア）、enterprise/ディレクトリは独自ライセンス"
          },
          {
            "項目": "対応環境",
            "Chatwoot": "DockerまたはLinuxサーバー、Webダッシュボード"
          },
          {
            "項目": "必要環境",
            "Chatwoot": "読んだページにハードウェア要件の記載なし"
          },
          {
            "項目": "GPU",
            "Chatwoot": "Chatwootは使用せず、ローカルモデルには別途必要"
          },
          {
            "項目": "料金",
            "Chatwoot": "Community Editionは無料、有料プランあり"
          },
          {
            "項目": "運営会社",
            "Chatwoot": "Chatwoot Inc"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-chatwoot",
        "title": "Chatwootでできること",
        "content": [
          "**Chatwootは、多数のチャネルの会話をサポートチーム向けの1つの共有受信箱に集めます。** READMEによると、サイトのライブチャット、メール、Facebook、Instagram、Twitter、WhatsApp、Telegram、Line、SMSに対応し、ヘルプセンターのポータル、定型返信、自動化、レポートも備えます。",
          "READMEに挙がっている連携には、Slack、チャットボット自動化のDialogflow、Shopify、Linear、Google翻訳があります。",
          "Dockerのガイドでは、PostgresとRedisを使うRailsアプリを構築し、手前にNginxなどのリバースプロキシを置くことを勧めています。"
        ]
      },
      "details": {
        "id": "local-ai-tools",
        "title": "Captain AIとモデル接続",
        "content": [
          "**CaptainはChatwootのAIエージェントで、セルフホスト環境ではPremiumまたはEnterpriseプランと自前のOpenAIキーが必要です。** ヘルプセンターによると、Community EditionにCaptainは含まれず、利用料はOpenAIがキーに対して請求し、セルフホストではChatwootがCaptainのクレジットを数えません。",
          "スーパー管理者コンソールのCaptain設定には、OpenAI APIキー、モデル、「互換のセルフホストモデル向け」の任意のOpenAI APIエンドポイント、任意の埋め込みモデルがあります。ヘルプセンターは、独自エンドポイントが選んだモデルを提供する必要があるとし、挙げられている既定モデルはOpenAIのモデルです。",
          "PromptQuorumはドキュメントと設定ファイルを読みましたが、ローカルモデルは接続しておらず、特定のローカルサーバーがCaptainで動くかは未検証です。"
        ],
        "columns": [
          "設定",
          "ドキュメントの記載"
        ],
        "rows": [
          {
            "設定": "OpenAI APIキー",
            "ドキュメントの記載": "Captainに必須"
          },
          {
            "設定": "OpenAI APIエンドポイント",
            "ドキュメントの記載": "任意、互換のセルフホストモデル向け"
          },
          {
            "設定": "モデル",
            "ドキュメントの記載": "OpenAIのモデル名、独自エンドポイントが提供する必要あり"
          },
          {
            "設定": "埋め込みモデル",
            "ドキュメントの記載": "任意の設定"
          },
          {
            "設定": "FireCrawl APIキー",
            "ドキュメントの記載": "任意、なければ内蔵クローラー"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシーと制限",
        "content": [
          "**ドキュメントによると、セルフホスト環境では会話が自前のデータベースに残り、Chatwootのテレメトリが送るのは利用統計で、顧客データではありません。** PromptQuorumはコードの処理経路も通信も確認していません。"
        ],
        "items": [
          "テレメトリのページによると、インスタンスは毎日hub.chatwoot.comに接続し、ユーザー数、アカウント数、種類別の受信箱数、有効な連携などの匿名化された件数を送ります。DISABLE_TELEMETRY=trueで無効にできます。",
          "Captainが何を送るかは設定したエンドポイント次第です。PromptQuorumはOpenAIなど各社の規約を確認していません。",
          "Enterpriseライセンスによると、enterprise/ディレクトリを本番で使えるのは、Chatwootの規約または別の合意に従い、席数分の有効なライセンスがある場合に限られます。",
          "利用規約は、契約の準拠法をカリフォルニア州法とし、サンフランシスコ郡の裁判所を管轄としています。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Chatwootと代替候補",
        "content": [
          "どれもサポートやチャットボットに関わりますが、目的は異なります。"
        ],
        "columns": [
          "ツール",
          "向いている場合",
          "料金"
        ],
        "rows": [
          {
            "ツール": "Chatwoot",
            "向いている場合": "共有受信箱のあるセルフホストのサポートデスクがほしい場合",
            "料金": "コアは無料、有料プランあり"
          },
          {
            "ツール": "[ChatterMate](/ja/power-local-llm/chattermate-review)",
            "向いている場合": "OpenAI互換のローカルモデルで動かせるAIサポート基盤がほしい場合",
            "料金": "オープンコア、クラウドは有料"
          },
          {
            "ツール": "[Typebot](/ja/power-local-llm/typebot-review)",
            "向いている場合": "ビジュアルなチャットボット・フォームビルダーがほしい場合",
            "料金": "無料プランあり、有料プランあり"
          },
          {
            "ツール": "[Dify](/ja/power-local-llm/dify-ai-workflow-builder-review)",
            "向いている場合": "自分でLLMアプリやエージェントを作りたい場合",
            "料金": "無料、有料プランあり"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Chatwootはオープンソースですか？",
            "a": "コアはMITライセンスです。リポジトリのenterprise/ディレクトリは別のEnterpriseライセンスで、Captainにはセルフホスト向け有料プランが必要なので、AIエージェントは無料のCommunity Editionに含まれません。"
          },
          {
            "q": "ChatwootにGPUは必要ですか？",
            "a": "いいえ。Chatwoot自体はモデルを実行しません。互換エンドポイントの先でローカルモデルを動かす場合は、別のサーバーに専用のハードウェアが必要です。"
          },
          {
            "q": "どのOSが必要ですか？",
            "a": "要件ページは、公式にサポートするLinuxディストリビューションとしてUbuntu 20.04を挙げています。他のUnix環境も可能ですが公式サポートではなく、Windowsでは仮想マシンの利用を勧めています。"
          },
          {
            "q": "セルフホストせずに使えますか？",
            "a": "はい。Chatwootにはホスト型のクラウドサービスがありますが、このレビューでは詳しく扱いません。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": [
          "Chatwootは、ライブチャットと共有受信箱を備えたセルフホストのサポートデスクがほしく、AIエージェントCaptainのために有料プランとOpenAI互換のエンドポイントを受け入れられるチームに向いています。",
          "留意点は、AIエージェントがCommunity Editionにないこと、ドキュメントにローカルのモデルサーバーが挙がっていないこと、セルフホストにDockerまたはUbuntuとデータベースが必要なこと、そしてPromptQuorumがCaptainを試していないことです。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[GitHub](https://github.com/chatwoot/chatwoot) — README、ライセンスファイル、リリース、Captainの設定ファイル。",
          "[Chatwoot Docker guide](https://developers.chatwoot.com/self-hosted/deployment/docker) — 本番スタックのインストール手順。",
          "[Chatwoot requirements](https://developers.chatwoot.com/self-hosted/deployment/requirements) — 対応システムとソフトウェアのバージョン。",
          "[Chatwoot telemetry](https://developers.chatwoot.com/self-hosted/telemetry) — 利用統計の内容と無効化の方法。",
          "[Chatwoot Enterprise Edition](https://developers.chatwoot.com/self-hosted/enterprise-edition) — 独自機能のプランとライセンス。",
          "[Enable Captain on self-hosted](https://www.chatwoot.com/hc/user-guide/articles/1755284287-how-to-enable-captain-on-self_hosted-installations) — 自前のキーでCaptainを設定する方法。",
          "[Chatwoot terms of service](https://www.chatwoot.com/terms-of-service/) — 準拠法とサブスクリプション条件。",
          "[Release v4.21.0](https://github.com/chatwoot/chatwoot/releases/tag/v4.21.0) — バージョン。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[ChatterMateレビュー](/ja/power-local-llm/chattermate-review) — ローカルモデルも選べるAIサポート基盤。",
          "[Typebotレビュー](/ja/power-local-llm/typebot-review) — セルフホストできるビジュアルなチャットボット・フォームビルダー。",
          "[ローカルAIアプリ一覧](/ja/directory) — ほかのローカルAIツール。"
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
    "heroImage": "/images/chatwoot-review-hero-zh.webp",
    "title": "Chatwoot 评测：可自托管的客服台及其 AI 智能体",
    "seoTitle": "Chatwoot 评测：自托管客服台与 Captain AI 智能体",
    "intro": "Chatwoot 是开源客服平台，带在线聊天和共享收件箱，可以在自己的服务器上运行。它不是本地 AI 应用：其 AI 智能体 Captain 是自托管的付费功能，使用你自己的密钥调用 OpenAI。本评测说明 AI 方面的情况、自托管需要做什么，以及值得对比的地方。",
    "metaDescription": "Chatwoot 是可自托管的客服台，提供在线聊天和共享收件箱。AI 智能体 Captain 需要付费方案和你自己的 OpenAI 密钥，自定义接口为可选项。",
    "twitterDescription": "Chatwoot 评测：可自托管的客服平台，其 AI 智能体 Captain 使用你自己的 OpenAI 密钥和可选的兼容接口。已核对资料来源，未做实际测试。",
    "audience": "想要自托管客服台，并想了解其 AI 智能体如何连接模型的团队。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "chatwoot review",
    "targetKeywords": [
      "chatwoot 评测",
      "chatwoot 自托管",
      "chatwoot captain ai",
      "chatwoot openai",
      "自托管客服系统"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Chatwoot 是可自托管的客服台，其 AI 智能体 Captain 是付费功能，调用你配置的 OpenAI 接口。** 它首先是客服台；Community Edition 不包含 Captain。本评测基于官网、文档和代码仓库，未做实际测试。",
    "quickAnswerTop": {
      "zh": {
        "question": "Chatwoot 的 AI 智能体能用本地模型吗？",
        "answer": "帮助中心称 Captain 接受 OpenAI 密钥，以及一个面向兼容自托管模型的可选接口；文中未提到任何本地模型服务器，PromptQuorum 也没有测试。",
        "bullets": [
          "Captain 属于自托管的 Premium 和 Enterprise 方案；Community Edition 不包含。",
          "自托管需要 Docker 或 Linux 服务器，以及 Postgres 和 Redis。",
          "据其文档，除非设置 DISABLE_TELEMETRY=true，Chatwoot 每天发送匿名化的使用元数据。"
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
        "label": "获取 Chatwoot",
        "anchor": "get-it"
      },
      {
        "label": "概览",
        "anchor": "at-a-glance"
      },
      {
        "label": "功能",
        "anchor": "what-is-chatwoot"
      },
      {
        "label": "Captain AI 与模型选项",
        "anchor": "local-ai-tools"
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
            "text": "Chatwoot 是客服平台，把网站聊天、邮件和即时通讯会话汇集到一个共享收件箱。"
          },
          {
            "type": "plain-terms",
            "text": "你可以使用托管服务，也可以在自己的服务器上运行；自托管的付费方案会加入 Captain，一个用你自己的 OpenAI 密钥作答的 AI 智能体。"
          }
        ],
        "items": [
          "Chatwoot 在一个收件箱里处理在线聊天、邮件，以及 WhatsApp、Telegram、Instagram 等消息渠道。",
          "Captain 是 Chatwoot 的 AI 智能体；据帮助中心，它在自托管环境中使用你自己的 OpenAI 密钥和可选的 OpenAI 兼容接口。",
          "核心采用 MIT 许可证；仓库中存放 Captain 模型的 enterprise/ 目录适用单独的 Enterprise 许可证。",
          "自托管需要 Docker 或 Ubuntu 服务器、数据库和反向代理。",
          "Chatwoot 的自托管方案按每位坐席每月计费，而不是按实例计费。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取 Chatwoot",
        "content": [
          "**用 Docker Compose 自托管 Chatwoot：下载环境文件和 Compose 文件，设置密码，准备数据库，然后在反向代理后启动整套服务。** 需要终端、Docker 和服务器；文档还介绍了 Linux 虚拟机安装和云端一键部署。"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "官网",
            "链接": "[chatwoot.com](https://www.chatwoot.com/)"
          },
          {
            "项目": "自托管指南",
            "链接": "[Docker](https://developers.chatwoot.com/self-hosted/deployment/docker)"
          },
          {
            "项目": "源代码",
            "链接": "[GitHub](https://github.com/chatwoot/chatwoot)"
          },
          {
            "项目": "自托管版 Captain",
            "链接": "[Captain](https://www.chatwoot.com/hc/user-guide/articles/1755284287-how-to-enable-captain-on-self_hosted-installations)"
          },
          {
            "项目": "自托管方案",
            "链接": "[chatwoot.com](https://www.chatwoot.com/pricing/self-hosted-plans)"
          },
          {
            "项目": "隐私政策",
            "链接": "[chatwoot.com](https://www.chatwoot.com/privacy-policy/)"
          },
          {
            "项目": "服务条款",
            "链接": "[chatwoot.com](https://www.chatwoot.com/terms-of-service/)"
          },
          {
            "项目": "许可证",
            "链接": "[LICENSE](https://github.com/chatwoot/chatwoot/blob/develop/LICENSE)"
          }
        ],
        "note": "Chatwoot 也提供托管云服务；本评测侧重自托管。自托管版 Captain 需要付费方案。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概览",
        "columns": [
          "项目",
          "Chatwoot"
        ],
        "rows": [
          {
            "项目": "版本",
            "Chatwoot": "4.21.0"
          },
          {
            "项目": "最后更新",
            "Chatwoot": "2026年12月23日"
          },
          {
            "项目": "许可证",
            "Chatwoot": "MIT（核心）；enterprise/ 目录为专有许可"
          },
          {
            "项目": "平台",
            "Chatwoot": "Docker 或 Linux 服务器；网页后台"
          },
          {
            "项目": "硬件",
            "Chatwoot": "所读页面未给出硬件要求"
          },
          {
            "项目": "GPU",
            "Chatwoot": "Chatwoot 不使用；本地模型需自备"
          },
          {
            "项目": "价格",
            "Chatwoot": "Community Edition 免费；另有付费方案"
          },
          {
            "项目": "公司",
            "Chatwoot": "Chatwoot Inc"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-chatwoot",
        "title": "Chatwoot 能做什么",
        "content": [
          "**Chatwoot 把多个渠道的会话汇集到一个共享收件箱，供客服团队使用。** 据其 README，它支持网站在线聊天、邮件、Facebook、Instagram、Twitter、WhatsApp、Telegram、Line 和短信，另有帮助中心门户、预设回复、自动化和报表。",
          "README 列出的集成包括 Slack、用于聊天机器人自动化的 Dialogflow、Shopify、Linear 和 Google 翻译。",
          "Docker 指南会部署一个使用 Postgres 和 Redis 的 Rails 应用，并建议在前面放置 Nginx 之类的反向代理。"
        ]
      },
      "details": {
        "id": "local-ai-tools",
        "title": "Captain AI 与模型连接",
        "content": [
          "**Captain 是 Chatwoot 的 AI 智能体，在自托管环境中需要 Premium 或 Enterprise 方案以及你自己的 OpenAI 密钥。** 帮助中心称 Community Edition 不含 Captain，用量由 OpenAI 按你的密钥计费，Chatwoot 在自托管环境中不统计 Captain 额度。",
          "超级管理员控制台中的 Captain 设置包括 OpenAI API 密钥、模型、“面向兼容自托管模型”的可选 OpenAI API 接口，以及可选的嵌入模型。帮助中心称自定义接口必须提供你所选的模型，且其中提到的默认模型都是 OpenAI 模型。",
          "PromptQuorum 阅读了文档和设置文件，但没有接入本地模型，因此某个本地服务器能否配合 Captain 使用尚未验证。"
        ],
        "columns": [
          "设置",
          "文档说明"
        ],
        "rows": [
          {
            "设置": "OpenAI API 密钥",
            "文档说明": "Captain 必需"
          },
          {
            "设置": "OpenAI API 接口",
            "文档说明": "可选，用于兼容的自托管模型"
          },
          {
            "设置": "模型",
            "文档说明": "OpenAI 模型名；自定义接口须提供"
          },
          {
            "设置": "嵌入模型",
            "文档说明": "可选设置"
          },
          {
            "设置": "FireCrawl API 密钥",
            "文档说明": "可选；否则使用内置爬虫"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私与限制",
        "content": [
          "**据文档，自托管安装会把会话保存在你自己的数据库里，Chatwoot 的遥测发送的是使用统计，而非客户数据。** PromptQuorum 没有检查代码路径或网络流量。"
        ],
        "items": [
          "遥测页面称，安装实例每天联系 hub.chatwoot.com，发送匿名化的计数，例如用户数、账户数、按类型划分的收件箱和已启用的集成；设置 DISABLE_TELEMETRY=true 可关闭。",
          "Captain 发送什么取决于你配置的接口；PromptQuorum 没有审阅 OpenAI 或其他提供商的条款。",
          "据 Enterprise 许可证，enterprise/ 目录只有在遵守 Chatwoot 条款或其他协议、并持有与席位数相符的有效许可时才可用于生产。",
          "服务条款称协议受加利福尼亚州法律管辖，法院位于旧金山县。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Chatwoot 与同类工具",
        "content": [
          "这些工具在客服或聊天机器人方面有交集，但面向的任务不同。"
        ],
        "columns": [
          "工具",
          "适合场景",
          "价格"
        ],
        "rows": [
          {
            "工具": "Chatwoot",
            "适合场景": "想要带共享收件箱的自托管客服台",
            "价格": "核心免费；另有付费方案"
          },
          {
            "工具": "[ChatterMate](/zh/power-local-llm/chattermate-review)",
            "适合场景": "想要可搭配 OpenAI 兼容本地模型的 AI 客服平台",
            "价格": "开放核心；云端付费"
          },
          {
            "工具": "[Typebot](/zh/power-local-llm/typebot-review)",
            "适合场景": "想要可视化聊天机器人或表单构建器",
            "价格": "免费方案；付费方案"
          },
          {
            "工具": "[Dify](/zh/power-local-llm/dify-ai-workflow-builder-review)",
            "适合场景": "想自己构建 LLM 应用或智能体",
            "价格": "免费；付费方案"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Chatwoot 是开源的吗？",
            "a": "核心采用 MIT 许可证。仓库中的 enterprise/ 目录适用单独的 Enterprise 许可证，Captain 需要自托管付费方案，所以 AI 智能体不在免费的 Community Edition 内。"
          },
          {
            "q": "Chatwoot 需要 GPU 吗？",
            "a": "不需要。Chatwoot 自身不运行模型；兼容接口后面的本地模型需要在另一台服务器上配备自己的硬件。"
          },
          {
            "q": "它需要什么操作系统？",
            "a": "要求页面把 Ubuntu 20.04 列为官方支持的 Linux 发行版；其他 Unix 环境可行但不受官方支持，Windows 则建议使用虚拟机。"
          },
          {
            "q": "不自托管也能用吗？",
            "a": "可以。Chatwoot 提供托管云服务，本评测不详细介绍。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "Chatwoot 适合想要带在线聊天和共享收件箱的自托管客服台的团队，并且愿意为 AI 智能体 Captain 接受付费方案和 OpenAI 兼容接口。",
          "需要注意：AI 智能体不在 Community Edition 中，文档没有提到本地模型服务器，自托管需要 Docker 或 Ubuntu 加数据库，PromptQuorum 也没有测试 Captain。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[GitHub](https://github.com/chatwoot/chatwoot) — README、许可证文件、发布版本和 Captain 设置文件。",
          "[Chatwoot Docker guide](https://developers.chatwoot.com/self-hosted/deployment/docker) — 生产环境的安装步骤。",
          "[Chatwoot requirements](https://developers.chatwoot.com/self-hosted/deployment/requirements) — 支持的系统和软件版本。",
          "[Chatwoot telemetry](https://developers.chatwoot.com/self-hosted/telemetry) — 使用统计包含的内容及关闭方法。",
          "[Chatwoot Enterprise Edition](https://developers.chatwoot.com/self-hosted/enterprise-edition) — 专有功能的方案和许可。",
          "[Enable Captain on self-hosted](https://www.chatwoot.com/hc/user-guide/articles/1755284287-how-to-enable-captain-on-self_hosted-installations) — 如何用自己的密钥设置 Captain。",
          "[Chatwoot terms of service](https://www.chatwoot.com/terms-of-service/) — 适用法律和订阅条款。",
          "[Release v4.21.0](https://github.com/chatwoot/chatwoot/releases/tag/v4.21.0) — 版本。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[ChatterMate 评测](/zh/power-local-llm/chattermate-review) — 带本地模型选项的 AI 客服平台。",
          "[Typebot 评测](/zh/power-local-llm/typebot-review) — 可自托管的可视化聊天机器人和表单构建器。",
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
    "heroImage": "/images/chatwoot-review-hero-pt.webp",
    "title": "Análise do Chatwoot: central de suporte auto-hospedada e seu agente de IA",
    "seoTitle": "Chatwoot: suporte auto-hospedado e o agente de IA Captain",
    "intro": "O Chatwoot é uma plataforma de suporte ao cliente de código aberto, com chat ao vivo e caixa de entrada compartilhada, que você pode executar no seu próprio servidor. Não é um app de IA local: o agente de IA, o Captain, é um recurso pago para auto-hospedagem que chama a OpenAI com a sua própria chave. Esta análise cobre o lado de IA, o que a auto-hospedagem exige e o que vale comparar.",
    "metaDescription": "O Chatwoot é uma central de suporte auto-hospedável com chat ao vivo e caixa compartilhada. O agente de IA Captain exige plano pago e chave da OpenAI.",
    "twitterDescription": "Análise do Chatwoot: plataforma de suporte ao cliente auto-hospedável cujo agente de IA Captain usa sua própria chave da OpenAI e um endpoint compatível opcional. Fontes verificadas, sem teste prático.",
    "audience": "Equipes que querem uma central de suporte auto-hospedada e precisam saber como o agente de IA se conecta aos modelos.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "chatwoot review",
    "targetKeywords": [
      "análise chatwoot",
      "chatwoot auto-hospedado",
      "chatwoot captain ia",
      "chatwoot openai",
      "suporte ao cliente auto-hospedado"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O Chatwoot é uma central de suporte ao cliente auto-hospedável, e o agente de IA Captain é um recurso pago que chama um endpoint da OpenAI configurado por você.** É primeiro uma central de suporte; a Community Edition não inclui o Captain. Esta análise se baseia no site, na documentação e no repositório, não em testes práticos.",
    "quickAnswerTop": {
      "pt": {
        "question": "O agente de IA do Chatwoot pode usar um modelo local?",
        "answer": "Segundo a central de ajuda, o Captain aceita uma chave da OpenAI e um endpoint opcional para um modelo auto-hospedado compatível; nenhum servidor de modelos local é citado, e a PromptQuorum não testou nenhum.",
        "bullets": [
          "O Captain está nos planos auto-hospedados Premium e Enterprise; a Community Edition não o inclui.",
          "A auto-hospedagem exige Docker ou um servidor Linux, Postgres e Redis.",
          "Segundo a documentação, o Chatwoot envia metadados de uso anonimizados todo dia, a menos que você defina DISABLE_TELEMETRY=true."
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
        "label": "Obter o Chatwoot",
        "anchor": "get-it"
      },
      {
        "label": "Visão geral",
        "anchor": "at-a-glance"
      },
      {
        "label": "O que faz",
        "anchor": "what-is-chatwoot"
      },
      {
        "label": "Captain IA e opções de modelo",
        "anchor": "local-ai-tools"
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
            "text": "O Chatwoot é uma plataforma de suporte ao cliente que reúne o chat do site, o e-mail e as conversas de mensageria em uma caixa de entrada compartilhada."
          },
          {
            "type": "plain-terms",
            "text": "Você pode usar o serviço hospedado ou executá-lo no seu próprio servidor, e um plano pago auto-hospedado adiciona o Captain, um agente de IA que responde com a sua própria chave da OpenAI."
          }
        ],
        "items": [
          "O Chatwoot trata chat ao vivo, e-mail e canais de mensagens como WhatsApp, Telegram e Instagram em uma só caixa.",
          "O Captain é o agente de IA do Chatwoot; segundo a central de ajuda, ele funciona em instalações auto-hospedadas com sua chave da OpenAI e um endpoint compatível com a OpenAI opcional.",
          "O núcleo tem licença MIT; o diretório enterprise/ do repositório, que contém os modelos do Captain, está sob uma licença Enterprise separada.",
          "A auto-hospedagem exige Docker ou um servidor Ubuntu, um banco de dados e um proxy reverso.",
          "O Chatwoot vende os planos auto-hospedados por agente por mês, não por instância."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obter o Chatwoot",
        "content": [
          "**Para auto-hospedar o Chatwoot com Docker Compose: baixe o arquivo de ambiente e o de Compose, defina as senhas, prepare o banco de dados e inicie a pilha atrás de um proxy reverso.** São necessários um terminal, Docker e um servidor; a documentação descreve ainda a instalação em uma VM Linux e opções de nuvem com um clique."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Site",
            "Link": "[chatwoot.com](https://www.chatwoot.com/pt-BR/)"
          },
          {
            "Item": "Guia de auto-hospedagem",
            "Link": "[Docker](https://developers.chatwoot.com/self-hosted/deployment/docker)"
          },
          {
            "Item": "Código-fonte",
            "Link": "[GitHub](https://github.com/chatwoot/chatwoot)"
          },
          {
            "Item": "Captain auto-hospedado",
            "Link": "[Captain](https://www.chatwoot.com/hc/user-guide/articles/1755284287-how-to-enable-captain-on-self_hosted-installations)"
          },
          {
            "Item": "Planos auto-hospedados",
            "Link": "[chatwoot.com](https://www.chatwoot.com/pt-BR/pricing/self-hosted-plans)"
          },
          {
            "Item": "Política de privacidade",
            "Link": "[chatwoot.com](https://www.chatwoot.com/privacy-policy/)"
          },
          {
            "Item": "Termos de serviço",
            "Link": "[chatwoot.com](https://www.chatwoot.com/terms-of-service/)"
          },
          {
            "Item": "Licença",
            "Link": "[LICENSE](https://github.com/chatwoot/chatwoot/blob/develop/LICENSE)"
          }
        ],
        "note": "O Chatwoot também oferece um serviço hospedado na nuvem; esta análise foca a auto-hospedagem. O Captain auto-hospedado exige um plano pago."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Visão geral",
        "columns": [
          "Atributo",
          "Chatwoot"
        ],
        "rows": [
          {
            "Atributo": "Versão",
            "Chatwoot": "4.21.0"
          },
          {
            "Atributo": "Última atualização",
            "Chatwoot": "23 de dezembro de 2026"
          },
          {
            "Atributo": "Licença",
            "Chatwoot": "MIT (núcleo); diretório enterprise/ proprietário"
          },
          {
            "Atributo": "Plataforma",
            "Chatwoot": "Docker ou servidor Linux; painel web"
          },
          {
            "Atributo": "Hardware",
            "Chatwoot": "Nenhum número de hardware encontrado nas páginas lidas"
          },
          {
            "Atributo": "GPU",
            "Chatwoot": "Não usada pelo Chatwoot; um modelo local precisa da sua"
          },
          {
            "Atributo": "Preço",
            "Chatwoot": "Community Edition gratuita; planos pagos"
          },
          {
            "Atributo": "Empresa",
            "Chatwoot": "Chatwoot Inc"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-chatwoot",
        "title": "O que o Chatwoot faz",
        "content": [
          "**O Chatwoot reúne conversas de vários canais em uma caixa de entrada compartilhada para uma equipe de suporte.** Segundo o README, ele aceita chat ao vivo no site, e-mail, Facebook, Instagram, Twitter, WhatsApp, Telegram, Line e SMS, além de um portal de central de ajuda, respostas prontas, automação e relatórios.",
          "As integrações citadas no README incluem Slack, Dialogflow para automação de chatbots, Shopify, Linear e Google Tradutor.",
          "O guia do Docker configura uma aplicação Rails com Postgres e Redis, e recomenda um proxy reverso como o Nginx na frente."
        ]
      },
      "details": {
        "id": "local-ai-tools",
        "title": "Captain IA e conexões de modelos",
        "content": [
          "**O Captain é o agente de IA do Chatwoot e, em uma instalação auto-hospedada, exige um plano Premium ou Enterprise e a sua própria chave da OpenAI.** A central de ajuda diz que a Community Edition não inclui o Captain, que a OpenAI cobra o uso da sua chave e que o Chatwoot não conta créditos do Captain em instalações auto-hospedadas.",
          "As configurações do Captain no console de Super Admin incluem uma chave de API da OpenAI, um modelo, um endpoint de API da OpenAI opcional «para um modelo auto-hospedado compatível» e um modelo de embeddings opcional. A central de ajuda diz que um endpoint próprio precisa servir os modelos escolhidos, e os modelos padrão citados são da OpenAI.",
          "A PromptQuorum leu a documentação e o arquivo de configurações, mas não conectou nenhum modelo local; se um servidor local específico funciona com o Captain não foi testado."
        ],
        "columns": [
          "Configuração",
          "O que a documentação diz"
        ],
        "rows": [
          {
            "Configuração": "Chave de API da OpenAI",
            "O que a documentação diz": "Necessária para o Captain"
          },
          {
            "Configuração": "Endpoint de API da OpenAI",
            "O que a documentação diz": "Opcional, para um modelo auto-hospedado compatível"
          },
          {
            "Configuração": "Modelo",
            "O que a documentação diz": "Nomes de modelos da OpenAI; o endpoint próprio precisa servi-los"
          },
          {
            "Configuração": "Modelo de embeddings",
            "O que a documentação diz": "Configuração opcional"
          },
          {
            "Configuração": "Chave de API do FireCrawl",
            "O que a documentação diz": "Opcional; senão, rastreador integrado"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e limites",
        "content": [
          "**Segundo a documentação, uma instalação auto-hospedada mantém as conversas no seu próprio banco de dados, e a telemetria do Chatwoot envia estatísticas de uso, não dados de clientes.** A PromptQuorum não inspecionou o código nem o tráfego."
        ],
        "items": [
          "A página de telemetria diz que uma instalação contata todo dia o hub.chatwoot.com com contagens anonimizadas, como usuários, contas, caixas por tipo e integrações ativadas; DISABLE_TELEMETRY=true desativa isso.",
          "O que o Captain envia depende do endpoint configurado; a PromptQuorum não revisou os termos da OpenAI nem de outros provedores.",
          "Segundo a licença Enterprise, o diretório enterprise/ só pode ser usado em produção sob os termos do Chatwoot ou outro acordo, com licença válida para o número de assentos.",
          "Os termos de serviço dizem que o contrato é regido pela lei da Califórnia, com tribunais no condado de San Francisco."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Chatwoot frente às alternativas",
        "content": [
          "Essas ferramentas se sobrepõem em suporte ou chatbots, mas miram tarefas diferentes."
        ],
        "columns": [
          "Ferramenta",
          "Escolha se",
          "Preço"
        ],
        "rows": [
          {
            "Ferramenta": "Chatwoot",
            "Escolha se": "Você quer uma central de suporte auto-hospedada com caixa compartilhada",
            "Preço": "Núcleo gratuito; planos pagos"
          },
          {
            "Ferramenta": "[ChatterMate](/pt/power-local-llm/chattermate-review)",
            "Escolha se": "Você quer uma plataforma de suporte com IA que rode com um modelo local compatível com a OpenAI",
            "Preço": "Open core; nuvem paga"
          },
          {
            "Ferramenta": "[Typebot](/pt/power-local-llm/typebot-review)",
            "Escolha se": "Você quer um criador visual de chatbots ou formulários",
            "Preço": "Plano gratuito; planos pagos"
          },
          {
            "Ferramenta": "[Dify](/pt/power-local-llm/dify-ai-workflow-builder-review)",
            "Escolha se": "Você quer criar seu próprio app ou agente de LLM",
            "Preço": "Grátis; planos pagos"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Chatwoot é de código aberto?",
            "a": "O núcleo tem licença MIT. O diretório enterprise/ do repositório está sob uma licença Enterprise separada, e o Captain exige um plano auto-hospedado pago; portanto, o agente de IA não faz parte da Community Edition gratuita."
          },
          {
            "q": "O Chatwoot precisa de GPU?",
            "a": "Não. O Chatwoot não executa modelos por conta própria; um modelo local atrás de um endpoint compatível precisaria do seu próprio hardware em um servidor separado."
          },
          {
            "q": "De qual sistema operacional ele precisa?",
            "a": "A página de requisitos cita o Ubuntu 20.04 como distribuição Linux com suporte oficial; outros ambientes Unix são possíveis, mas sem suporte oficial, e para Windows ela sugere uma máquina virtual."
          },
          {
            "q": "Posso usá-lo sem auto-hospedar?",
            "a": "Sim. O Chatwoot oferece um serviço hospedado na nuvem, que esta análise não detalha."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O Chatwoot serve para equipes que querem uma central de suporte auto-hospedada com chat ao vivo e caixa compartilhada e que aceitam um plano pago e um endpoint compatível com a OpenAI para usar o agente de IA Captain.",
          "As ressalvas: o agente de IA não está na Community Edition, a documentação não cita nenhum servidor de modelos local, a auto-hospedagem exige Docker ou Ubuntu mais um banco de dados, e a PromptQuorum não testou o Captain."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[GitHub](https://github.com/chatwoot/chatwoot) — README, arquivos de licença, versões e o arquivo de configurações do Captain.",
          "[Chatwoot Docker guide](https://developers.chatwoot.com/self-hosted/deployment/docker) — passos de instalação da pilha de produção.",
          "[Chatwoot requirements](https://developers.chatwoot.com/self-hosted/deployment/requirements) — sistemas compatíveis e versões de software.",
          "[Chatwoot telemetry](https://developers.chatwoot.com/self-hosted/telemetry) — o que as estatísticas de uso contêm e como desativá-las.",
          "[Chatwoot Enterprise Edition](https://developers.chatwoot.com/self-hosted/enterprise-edition) — planos e licenciamento dos recursos proprietários.",
          "[Enable Captain on self-hosted](https://www.chatwoot.com/hc/user-guide/articles/1755284287-how-to-enable-captain-on-self_hosted-installations) — como configurar o Captain com sua própria chave.",
          "[Chatwoot terms of service](https://www.chatwoot.com/terms-of-service/) — lei aplicável e termos de assinatura.",
          "[Release v4.21.0](https://github.com/chatwoot/chatwoot/releases/tag/v4.21.0) — versão."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Análise do ChatterMate](/pt/power-local-llm/chattermate-review) — uma plataforma de suporte com IA e opção de modelo local.",
          "[Análise do Typebot](/pt/power-local-llm/typebot-review) — um criador visual de chatbots e formulários auto-hospedável.",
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
    "heroImage": "/images/chatwoot-review-hero-ar.webp",
    "title": "مراجعة Chatwoot: مكتب دعم قابل للاستضافة الذاتية ووكيله الذكي",
    "seoTitle": "مراجعة Chatwoot: دعم بالاستضافة الذاتية ووكيل Captain",
    "intro": "Chatwoot منصة دعم عملاء مفتوحة المصدر تضم دردشة مباشرة وصندوق وارد مشتركًا، ويمكنك تشغيلها على خادمك. وهو ليس تطبيق ذكاء اصطناعي محلي: وكيله الذكي Captain ميزة مدفوعة للاستضافة الذاتية تستدعي OpenAI بمفتاحك الخاص. تغطي هذه المراجعة جانب الذكاء الاصطناعي وما تتطلبه الاستضافة الذاتية وما يستحق المقارنة.",
    "metaDescription": "Chatwoot مكتب دعم قابل للاستضافة الذاتية مع دردشة مباشرة وصندوق وارد مشترك. يتطلب وكيل Captain خطة مدفوعة ومفتاح OpenAI، ونقطة اتصال مخصصة اختيارية.",
    "twitterDescription": "مراجعة Chatwoot: منصة دعم عملاء قابلة للاستضافة الذاتية يستخدم وكيلها Captain مفتاح OpenAI الخاص بك ونقطة اتصال متوافقة اختيارية. المصادر مُراجعة دون اختبار عملي.",
    "audience": "الفرق التي تريد مكتب دعم بالاستضافة الذاتية وتحتاج إلى معرفة كيف يتصل وكيله الذكي بالنماذج.",
    "readTime": "قراءة 5 دقائق",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "chatwoot review",
    "targetKeywords": [
      "مراجعة chatwoot",
      "chatwoot استضافة ذاتية",
      "chatwoot captain",
      "chatwoot openai",
      "دعم عملاء بالاستضافة الذاتية"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Chatwoot مكتب دعم عملاء قابل للاستضافة الذاتية، ووكيله الذكي Captain ميزة مدفوعة تستدعي نقطة اتصال OpenAI التي تضبطها.** هو مكتب دعم أولًا؛ ولا تتضمن Community Edition ميزة Captain. تستند هذه المراجعة إلى الموقع والتوثيق والمستودع، لا إلى اختبار عملي.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يستطيع وكيل Chatwoot الذكي استخدام نموذج محلي؟",
        "answer": "يقول مركز المساعدة إن Captain يقبل مفتاح OpenAI ونقطة اتصال اختيارية لنموذج متوافق مستضاف ذاتيًا؛ ولا يذكر خادم نماذج محليًا، ولم تختبر PromptQuorum أيًّا منها.",
        "bullets": [
          "يتوفر Captain في خطتي Premium وEnterprise للاستضافة الذاتية؛ ولا تتضمنه Community Edition.",
          "تتطلب الاستضافة الذاتية Docker أو خادم Linux مع Postgres وRedis.",
          "بحسب التوثيق، يرسل Chatwoot يوميًا بيانات وصفية مجهولة الهوية عن الاستخدام ما لم تضبط DISABLE_TELEMETRY=true."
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
        "label": "الحصول على Chatwoot",
        "anchor": "get-it"
      },
      {
        "label": "نظرة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "ماذا يفعل",
        "anchor": "what-is-chatwoot"
      },
      {
        "label": "Captain وخيارات النماذج",
        "anchor": "local-ai-tools"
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
            "text": "Chatwoot منصة دعم عملاء تجمع دردشة الموقع والبريد ومحادثات المراسلة في صندوق وارد مشترك واحد."
          },
          {
            "type": "plain-terms",
            "text": "يمكنك استخدام الخدمة المستضافة أو تشغيله على خادمك، وتضيف الخطة المدفوعة للاستضافة الذاتية ميزة Captain، وهي وكيل ذكاء اصطناعي يجيب بمفتاح OpenAI الخاص بك."
          }
        ],
        "items": [
          "يتعامل Chatwoot مع الدردشة المباشرة والبريد وقنوات المراسلة مثل WhatsApp وTelegram وInstagram في صندوق واحد.",
          "Captain هو وكيل Chatwoot الذكي؛ وبحسب مركز المساعدة يعمل في التثبيتات المستضافة ذاتيًا بمفتاح OpenAI الخاص بك ونقطة اتصال متوافقة مع OpenAI اختيارية.",
          "نواة المشروع بترخيص MIT؛ أما المجلد enterprise/ في المستودع، وفيه نماذج Captain، فيخضع لترخيص Enterprise منفصل.",
          "تتطلب الاستضافة الذاتية Docker أو خادم Ubuntu وقاعدة بيانات ووكيلًا عكسيًا.",
          "يبيع Chatwoot خطط الاستضافة الذاتية لكل وكيل دعم شهريًا، لا لكل تثبيت."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على Chatwoot",
        "content": [
          "**لاستضافة Chatwoot ذاتيًا عبر Docker Compose: نزّل ملف البيئة وملف Compose، واضبط كلمات المرور، وجهّز قاعدة البيانات، ثم شغّل الحزمة خلف وكيل عكسي.** يلزم طرفية وDocker وخادم؛ ويصف التوثيق أيضًا التثبيت على جهاز Linux افتراضي وخيارات سحابية بنقرة واحدة."
        ],
        "columns": [
          "البند",
          "الرابط"
        ],
        "rows": [
          {
            "البند": "الموقع",
            "الرابط": "[chatwoot.com](https://www.chatwoot.com/ar/)"
          },
          {
            "البند": "دليل الاستضافة الذاتية",
            "الرابط": "[Docker](https://developers.chatwoot.com/self-hosted/deployment/docker)"
          },
          {
            "البند": "الشيفرة المصدرية",
            "الرابط": "[GitHub](https://github.com/chatwoot/chatwoot)"
          },
          {
            "البند": "Captain في الاستضافة الذاتية",
            "الرابط": "[Captain](https://www.chatwoot.com/hc/user-guide/articles/1755284287-how-to-enable-captain-on-self_hosted-installations)"
          },
          {
            "البند": "خطط الاستضافة الذاتية",
            "الرابط": "[chatwoot.com](https://www.chatwoot.com/ar/pricing/self-hosted-plans)"
          },
          {
            "البند": "سياسة الخصوصية",
            "الرابط": "[chatwoot.com](https://www.chatwoot.com/privacy-policy/)"
          },
          {
            "البند": "شروط الخدمة",
            "الرابط": "[chatwoot.com](https://www.chatwoot.com/terms-of-service/)"
          },
          {
            "البند": "الترخيص",
            "الرابط": "[LICENSE](https://github.com/chatwoot/chatwoot/blob/develop/LICENSE)"
          }
        ],
        "note": "يقدّم Chatwoot أيضًا خدمة سحابية مستضافة؛ وتركّز هذه المراجعة على الاستضافة الذاتية. ويتطلب Captain في الاستضافة الذاتية خطة مدفوعة."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "نظرة سريعة",
        "columns": [
          "البند",
          "Chatwoot"
        ],
        "rows": [
          {
            "البند": "الإصدار",
            "Chatwoot": "4.21.0"
          },
          {
            "البند": "آخر تحديث",
            "Chatwoot": "23 ديسمبر 2026"
          },
          {
            "البند": "الرخصة",
            "Chatwoot": "MIT (النواة)؛ مجلد enterprise/ بترخيص خاص"
          },
          {
            "البند": "المنصة",
            "Chatwoot": "Docker أو خادم Linux؛ لوحة ويب"
          },
          {
            "البند": "العتاد",
            "Chatwoot": "لم تُذكر متطلبات عتاد في الصفحات المقروءة"
          },
          {
            "البند": "GPU",
            "Chatwoot": "لا يستخدمها Chatwoot؛ والنموذج المحلي يحتاج وحدة خاصة به"
          },
          {
            "البند": "السعر",
            "Chatwoot": "Community Edition مجانية؛ وخطط مدفوعة"
          },
          {
            "البند": "الشركة",
            "Chatwoot": "Chatwoot Inc"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-chatwoot",
        "title": "ماذا يفعل Chatwoot",
        "content": [
          "**يجمع Chatwoot محادثات قنوات كثيرة في صندوق وارد مشترك لفريق الدعم.** بحسب README يدعم الدردشة المباشرة في الموقع والبريد وFacebook وInstagram وTwitter وWhatsApp وTelegram وLine والرسائل النصية، إضافة إلى بوابة مركز مساعدة وردود جاهزة وأتمتة وتقارير.",
          "تشمل التكاملات المذكورة في README ‏Slack وDialogflow لأتمتة روبوتات الدردشة وShopify وLinear وGoogle Translate.",
          "يثبّت دليل Docker تطبيق Rails مع Postgres وRedis، وينصح بوضع وكيل عكسي مثل Nginx أمامه."
        ]
      },
      "details": {
        "id": "local-ai-tools",
        "title": "Captain والاتصال بالنماذج",
        "content": [
          "**Captain هو وكيل Chatwoot الذكي، ويتطلب في التثبيت المستضاف ذاتيًا خطة Premium أو Enterprise ومفتاح OpenAI الخاص بك.** يقول مركز المساعدة إن Community Edition لا تتضمن Captain، وإن OpenAI تحاسبك على الاستخدام عبر مفتاحك، وإن Chatwoot لا يحتسب أرصدة Captain في التثبيتات المستضافة ذاتيًا.",
          "تشمل إعدادات Captain في وحدة تحكم المشرف الأعلى مفتاح OpenAI API ونموذجًا ونقطة اتصال OpenAI API اختيارية «لنموذج متوافق مستضاف ذاتيًا» ونموذج تضمين اختياريًا. ويقول مركز المساعدة إن على نقطة الاتصال المخصصة أن تقدّم النماذج التي تختارها، والنماذج الافتراضية المذكورة هي نماذج OpenAI.",
          "قرأت PromptQuorum التوثيق وملف الإعدادات لكنها لم تربط أي نموذج محلي، لذا لم يُختبر ما إذا كان خادم محلي بعينه يعمل مع Captain."
        ],
        "columns": [
          "الإعداد",
          "ما يقوله التوثيق"
        ],
        "rows": [
          {
            "الإعداد": "مفتاح OpenAI API",
            "ما يقوله التوثيق": "مطلوب لـ Captain"
          },
          {
            "الإعداد": "نقطة اتصال OpenAI API",
            "ما يقوله التوثيق": "اختيارية لنموذج متوافق مستضاف ذاتيًا"
          },
          {
            "الإعداد": "النموذج",
            "ما يقوله التوثيق": "أسماء نماذج OpenAI؛ وعلى النقطة المخصصة تقديمها"
          },
          {
            "الإعداد": "نموذج التضمين",
            "ما يقوله التوثيق": "إعداد اختياري"
          },
          {
            "الإعداد": "مفتاح FireCrawl API",
            "ما يقوله التوثيق": "اختياري؛ وإلا يُستخدم زاحف مدمج"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية والقيود",
        "content": [
          "**بحسب التوثيق، يحتفظ التثبيت المستضاف ذاتيًا بالمحادثات في قاعدة بياناتك، وترسل القياسات عن بُعد في Chatwoot إحصاءات استخدام لا بيانات عملاء.** لم تفحص PromptQuorum مسارات الشيفرة ولا حركة الشبكة."
        ],
        "items": [
          "تقول صفحة القياس عن بُعد إن التثبيت يتصل يوميًا بـ hub.chatwoot.com بأعداد مجهولة الهوية، مثل المستخدمين والحسابات وصناديق الوارد حسب النوع والتكاملات المفعّلة؛ ويوقف ضبط DISABLE_TELEMETRY=true ذلك.",
          "ما يرسله Captain يتوقف على نقطة الاتصال التي تضبطها؛ ولم تراجع PromptQuorum شروط OpenAI ولا غيرها من المزوّدين.",
          "بحسب ترخيص Enterprise، لا يجوز استخدام المجلد enterprise/ في الإنتاج إلا بموجب شروط Chatwoot أو اتفاق آخر ومع ترخيص ساري بعدد المقاعد.",
          "تنص شروط الخدمة على أن الاتفاق يخضع لقانون ولاية كاليفورنيا، مع محاكم في مقاطعة سان فرانسيسكو."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Chatwoot مقابل البدائل",
        "content": [
          "تتقاطع هذه الأدوات في الدعم أو روبوتات الدردشة، لكنها تستهدف مهام مختلفة."
        ],
        "columns": [
          "الأداة",
          "اخترها إذا",
          "السعر"
        ],
        "rows": [
          {
            "الأداة": "Chatwoot",
            "اخترها إذا": "تريد مكتب دعم بالاستضافة الذاتية مع صندوق وارد مشترك",
            "السعر": "النواة مجانية؛ وخطط مدفوعة"
          },
          {
            "الأداة": "[ChatterMate](/ar/power-local-llm/chattermate-review)",
            "اخترها إذا": "تريد منصة دعم بالذكاء الاصطناعي تعمل مع نموذج محلي متوافق مع OpenAI",
            "السعر": "نواة مفتوحة؛ والسحابة مدفوعة"
          },
          {
            "الأداة": "[Typebot](/ar/power-local-llm/typebot-review)",
            "اخترها إذا": "تريد منشئًا مرئيًا لروبوتات الدردشة أو النماذج",
            "السعر": "خطة مجانية؛ وخطط مدفوعة"
          },
          {
            "الأداة": "[Dify](/ar/power-local-llm/dify-ai-workflow-builder-review)",
            "اخترها إذا": "تريد بناء تطبيق LLM أو وكيل خاص بك",
            "السعر": "مجاني؛ وخطط مدفوعة"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل Chatwoot مفتوح المصدر؟",
            "a": "النواة بترخيص MIT. أما المجلد enterprise/ في المستودع فيخضع لترخيص Enterprise منفصل، ويتطلب Captain خطة مدفوعة للاستضافة الذاتية؛ فالوكيل الذكي ليس جزءًا من Community Edition المجانية."
          },
          {
            "q": "هل يحتاج Chatwoot إلى GPU؟",
            "a": "لا. لا يشغّل Chatwoot النماذج بنفسه؛ وأي نموذج محلي خلف نقطة اتصال متوافقة يحتاج عتاده الخاص على خادم منفصل."
          },
          {
            "q": "ما نظام التشغيل المطلوب؟",
            "a": "تذكر صفحة المتطلبات Ubuntu 20.04 كتوزيعة Linux المدعومة رسميًا؛ وبيئات Unix الأخرى ممكنة لكنها غير مدعومة رسميًا، وتقترح صفحة المتطلبات جهازًا افتراضيًا لنظام Windows."
          },
          {
            "q": "هل يمكنني استخدامه دون استضافة ذاتية؟",
            "a": "نعم. يقدّم Chatwoot خدمة سحابية مستضافة لا تتناولها هذه المراجعة بالتفصيل."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": [
          "يناسب Chatwoot الفرق التي تريد مكتب دعم بالاستضافة الذاتية مع دردشة مباشرة وصندوق وارد مشترك، وتقبل خطة مدفوعة ونقطة اتصال متوافقة مع OpenAI إن أرادت وكيل Captain الذكي.",
          "التحفظات: الوكيل الذكي غير متوفر في Community Edition، ولا يذكر التوثيق خادم نماذج محليًا، وتتطلب الاستضافة الذاتية Docker أو Ubuntu مع قاعدة بيانات، ولم تختبر PromptQuorum ميزة Captain."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[GitHub](https://github.com/chatwoot/chatwoot) — README وملفات الترخيص والإصدارات وملف إعدادات Captain.",
          "[Chatwoot Docker guide](https://developers.chatwoot.com/self-hosted/deployment/docker) — خطوات تثبيت حزمة الإنتاج.",
          "[Chatwoot requirements](https://developers.chatwoot.com/self-hosted/deployment/requirements) — الأنظمة المدعومة وإصدارات البرمجيات.",
          "[Chatwoot telemetry](https://developers.chatwoot.com/self-hosted/telemetry) — ما تتضمنه إحصاءات الاستخدام وطريقة إيقافها.",
          "[Chatwoot Enterprise Edition](https://developers.chatwoot.com/self-hosted/enterprise-edition) — الخطط والترخيص للميزات الخاصة.",
          "[Enable Captain on self-hosted](https://www.chatwoot.com/hc/user-guide/articles/1755284287-how-to-enable-captain-on-self_hosted-installations) — طريقة إعداد Captain بمفتاحك الخاص.",
          "[Chatwoot terms of service](https://www.chatwoot.com/terms-of-service/) — القانون الواجب التطبيق وشروط الاشتراك.",
          "[Release v4.21.0](https://github.com/chatwoot/chatwoot/releases/tag/v4.21.0) — الإصدار."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة ChatterMate](/ar/power-local-llm/chattermate-review) — منصة دعم بالذكاء الاصطناعي مع خيار نموذج محلي.",
          "[مراجعة Typebot](/ar/power-local-llm/typebot-review) — منشئ مرئي لروبوتات الدردشة والنماذج قابل للاستضافة الذاتية.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — المزيد من أدوات الذكاء الاصطناعي المحلي."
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
    "heroImage": "/images/chatwoot-review-hero-ko.webp",
    "title": "Chatwoot 리뷰: 자체 호스팅 고객 지원 플랫폼과 AI 에이전트",
    "seoTitle": "Chatwoot 리뷰: 자체 호스팅과 AI Captain",
    "intro": "Chatwoot은 라이브 채팅과 공유 받은편지함을 갖춘 오픈소스 고객 지원 플랫폼으로, 직접 운영하는 서버에서 실행할 수 있습니다. 로컬 AI 앱은 아닙니다. AI 에이전트 Captain은 자체 OpenAI 키로 OpenAI를 호출하는 자체 호스팅 유료 기능입니다. 이 리뷰에서는 AI 측면, 자체 호스팅에 필요한 것, 비교할 점을 다룹니다.",
    "metaDescription": "Chatwoot은 라이브 채팅과 공유 받은편지함을 갖춘 자체 호스팅 지원 플랫폼입니다. AI 에이전트 Captain은 유료 플랜과 OpenAI 키가 필요하며 엔드포인트는 선택입니다.",
    "twitterDescription": "Chatwoot 리뷰: AI 에이전트 Captain이 자체 OpenAI 키와 선택적 호환 엔드포인트를 쓰는 자체 호스팅 고객 지원 플랫폼. 출처만 확인했고 직접 테스트하지는 않았습니다.",
    "audience": "자체 호스팅 지원 플랫폼을 원하고 AI 에이전트가 모델에 어떻게 연결되는지 알아야 하는 팀.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "chatwoot review",
    "targetKeywords": [
      "chatwoot 리뷰",
      "chatwoot 자체 호스팅",
      "chatwoot captain ai",
      "chatwoot openai",
      "자체 호스팅 고객 지원"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Chatwoot은 자체 호스팅할 수 있는 고객 지원 플랫폼이며, AI 에이전트 Captain은 사용자가 설정한 OpenAI 엔드포인트를 호출하는 유료 기능입니다.** 먼저 지원 플랫폼이며 Community Edition에는 Captain이 없습니다. 이 리뷰는 웹사이트, 문서, 저장소를 바탕으로 했으며 직접 테스트한 것은 아닙니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "Chatwoot의 AI 에이전트는 로컬 모델을 쓸 수 있나요?",
        "answer": "도움말 센터에 따르면 Captain은 OpenAI 키와, 호환되는 자체 호스팅 모델을 위한 선택적 엔드포인트를 받습니다. 로컬 모델 서버는 언급되지 않으며 PromptQuorum도 테스트하지 않았습니다.",
        "bullets": [
          "Captain은 자체 호스팅 Premium·Enterprise 플랜에 포함되며 Community Edition에는 없습니다.",
          "자체 호스팅에는 Docker 또는 Linux 서버, Postgres, Redis가 필요합니다.",
          "문서에 따르면 DISABLE_TELEMETRY=true를 설정하지 않으면 Chatwoot은 익명화된 사용 메타데이터를 매일 전송합니다."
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
        "label": "Chatwoot 받기",
        "anchor": "get-it"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "주요 기능",
        "anchor": "what-is-chatwoot"
      },
      {
        "label": "Captain AI와 모델 옵션",
        "anchor": "local-ai-tools"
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
            "text": "Chatwoot은 웹사이트 채팅, 이메일, 메신저 대화를 하나의 공유 받은편지함에 모으는 고객 지원 플랫폼입니다."
          },
          {
            "type": "plain-terms",
            "text": "호스팅 서비스를 쓰거나 직접 서버에서 실행할 수 있으며, 자체 호스팅 유료 플랜에는 자체 OpenAI 키로 응답하는 AI 에이전트 Captain이 추가됩니다."
          }
        ],
        "items": [
          "Chatwoot은 라이브 채팅, 이메일, WhatsApp·Telegram·Instagram 같은 메시징 채널을 하나의 받은편지함에서 처리합니다.",
          "Captain은 Chatwoot의 AI 에이전트이며, 도움말 센터에 따르면 자체 호스팅 환경에서 자체 OpenAI 키와 선택적 OpenAI 호환 엔드포인트로 동작합니다.",
          "핵심은 MIT 라이선스이고, Captain 모델이 들어 있는 저장소의 enterprise/ 디렉터리는 별도의 Enterprise 라이선스를 따릅니다.",
          "자체 호스팅에는 Docker 또는 Ubuntu 서버, 데이터베이스, 리버스 프록시가 필요합니다.",
          "Chatwoot은 자체 호스팅 플랜을 인스턴스가 아니라 에이전트 1명당 월 단위로 판매합니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Chatwoot 받기",
        "content": [
          "**Docker Compose로 Chatwoot을 자체 호스팅하려면 환경 파일과 Compose 파일을 내려받고, 비밀번호를 설정하고, 데이터베이스를 준비한 뒤 리버스 프록시 뒤에서 스택을 시작합니다.** 터미널, Docker, 서버가 필요하며, 문서에는 Linux VM 설치와 클라우드 원클릭 배포도 소개되어 있습니다."
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "링크": "[chatwoot.com](https://www.chatwoot.com/)"
          },
          {
            "항목": "자체 호스팅 안내",
            "링크": "[Docker](https://developers.chatwoot.com/self-hosted/deployment/docker)"
          },
          {
            "항목": "소스 코드",
            "링크": "[GitHub](https://github.com/chatwoot/chatwoot)"
          },
          {
            "항목": "자체 호스팅의 Captain",
            "링크": "[Captain](https://www.chatwoot.com/hc/user-guide/articles/1755284287-how-to-enable-captain-on-self_hosted-installations)"
          },
          {
            "항목": "자체 호스팅 플랜",
            "링크": "[chatwoot.com](https://www.chatwoot.com/pricing/self-hosted-plans)"
          },
          {
            "항목": "개인정보 처리방침",
            "링크": "[chatwoot.com](https://www.chatwoot.com/privacy-policy/)"
          },
          {
            "항목": "이용약관",
            "링크": "[chatwoot.com](https://www.chatwoot.com/terms-of-service/)"
          },
          {
            "항목": "라이선스",
            "링크": "[LICENSE](https://github.com/chatwoot/chatwoot/blob/develop/LICENSE)"
          }
        ],
        "note": "Chatwoot에는 호스팅 클라우드 서비스도 있으며, 이 리뷰는 자체 호스팅을 중심으로 다룹니다. 자체 호스팅에서 Captain을 쓰려면 유료 플랜이 필요합니다."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "항목",
          "Chatwoot"
        ],
        "rows": [
          {
            "항목": "버전",
            "Chatwoot": "4.21.0"
          },
          {
            "항목": "최근 업데이트",
            "Chatwoot": "2026년 12월 23일"
          },
          {
            "항목": "라이선스",
            "Chatwoot": "MIT(핵심), enterprise/ 디렉터리는 독점 라이선스"
          },
          {
            "항목": "플랫폼",
            "Chatwoot": "Docker 또는 Linux 서버, 웹 대시보드"
          },
          {
            "항목": "사양",
            "Chatwoot": "읽은 페이지에 하드웨어 요구 사항 없음"
          },
          {
            "항목": "GPU",
            "Chatwoot": "Chatwoot은 사용하지 않음, 로컬 모델은 별도 필요"
          },
          {
            "항목": "가격",
            "Chatwoot": "Community Edition 무료, 유료 플랜 있음"
          },
          {
            "항목": "회사",
            "Chatwoot": "Chatwoot Inc"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-chatwoot",
        "title": "Chatwoot가 하는 일",
        "content": [
          "**Chatwoot은 여러 채널의 대화를 지원 팀을 위한 하나의 공유 받은편지함에 모읍니다.** README에 따르면 웹사이트 라이브 채팅, 이메일, Facebook, Instagram, Twitter, WhatsApp, Telegram, Line, SMS를 지원하며, 도움말 센터 포털, 저장 답변, 자동화, 보고서도 제공합니다.",
          "README에 나온 연동에는 Slack, 챗봇 자동화용 Dialogflow, Shopify, Linear, Google 번역이 있습니다.",
          "Docker 가이드는 Postgres와 Redis를 쓰는 Rails 애플리케이션을 구성하고, 앞단에 Nginx 같은 리버스 프록시를 두기를 권합니다."
        ]
      },
      "details": {
        "id": "local-ai-tools",
        "title": "Captain AI와 모델 연결",
        "content": [
          "**Captain은 Chatwoot의 AI 에이전트로, 자체 호스팅 환경에서는 Premium 또는 Enterprise 플랜과 자체 OpenAI 키가 필요합니다.** 도움말 센터에 따르면 Community Edition에는 Captain이 없고, 사용료는 OpenAI가 해당 키로 청구하며, Chatwoot은 자체 호스팅 환경에서 Captain 크레딧을 세지 않습니다.",
          "슈퍼 관리자 콘솔의 Captain 설정에는 OpenAI API 키, 모델, “호환되는 자체 호스팅 모델용” 선택적 OpenAI API 엔드포인트, 선택적 임베딩 모델이 있습니다. 도움말 센터는 사용자 지정 엔드포인트가 선택한 모델을 제공해야 한다고 하며, 언급된 기본 모델은 OpenAI 모델입니다.",
          "PromptQuorum은 문서와 설정 파일을 읽었지만 로컬 모델을 연결하지는 않았으므로, 특정 로컬 서버가 Captain과 동작하는지는 검증되지 않았습니다."
        ],
        "columns": [
          "설정",
          "문서 설명"
        ],
        "rows": [
          {
            "설정": "OpenAI API 키",
            "문서 설명": "Captain에 필수"
          },
          {
            "설정": "OpenAI API 엔드포인트",
            "문서 설명": "선택, 호환되는 자체 호스팅 모델용"
          },
          {
            "설정": "모델",
            "문서 설명": "OpenAI 모델 이름, 사용자 지정 엔드포인트가 제공해야 함"
          },
          {
            "설정": "임베딩 모델",
            "문서 설명": "선택 설정"
          },
          {
            "설정": "FireCrawl API 키",
            "문서 설명": "선택, 없으면 내장 크롤러"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보와 한계",
        "content": [
          "**문서에 따르면 자체 호스팅 설치는 대화를 자체 데이터베이스에 보관하며, Chatwoot의 텔레메트리는 고객 데이터가 아니라 사용 통계를 보냅니다.** PromptQuorum은 코드 경로나 트래픽을 확인하지 않았습니다."
        ],
        "items": [
          "텔레메트리 페이지에 따르면 설치본은 매일 hub.chatwoot.com에 접속해 사용자 수, 계정 수, 유형별 받은편지함, 활성화된 연동 등 익명화된 수치를 보냅니다. DISABLE_TELEMETRY=true로 끌 수 있습니다.",
          "Captain이 무엇을 보내는지는 설정한 엔드포인트에 따라 달라지며, PromptQuorum은 OpenAI나 다른 제공업체의 약관을 검토하지 않았습니다.",
          "Enterprise 라이선스에 따르면 enterprise/ 디렉터리는 Chatwoot 약관 또는 다른 계약을 따르고 좌석 수에 맞는 유효한 라이선스가 있을 때만 운영 환경에서 쓸 수 있습니다.",
          "이용약관은 계약이 캘리포니아주 법을 따르며 샌프란시스코 카운티 법원이 관할한다고 밝힙니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Chatwoot와 대안 비교",
        "content": [
          "이 도구들은 고객 지원이나 챗봇에서 겹치지만 목적이 다릅니다."
        ],
        "columns": [
          "도구",
          "이럴 때 선택",
          "가격"
        ],
        "rows": [
          {
            "도구": "Chatwoot",
            "이럴 때 선택": "공유 받은편지함이 있는 자체 호스팅 지원 플랫폼을 원할 때",
            "가격": "핵심 무료, 유료 플랜 있음"
          },
          {
            "도구": "[ChatterMate](/ko/power-local-llm/chattermate-review)",
            "이럴 때 선택": "OpenAI 호환 로컬 모델로 돌릴 수 있는 AI 지원 플랫폼을 원할 때",
            "가격": "오픈 코어, 클라우드는 유료"
          },
          {
            "도구": "[Typebot](/ko/power-local-llm/typebot-review)",
            "이럴 때 선택": "시각적인 챗봇·폼 빌더를 원할 때",
            "가격": "무료 플랜, 유료 플랜 있음"
          },
          {
            "도구": "[Dify](/ko/power-local-llm/dify-ai-workflow-builder-review)",
            "이럴 때 선택": "직접 LLM 앱이나 에이전트를 만들고 싶을 때",
            "가격": "무료, 유료 플랜 있음"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Chatwoot은 오픈소스인가요?",
            "a": "핵심은 MIT 라이선스입니다. 저장소의 enterprise/ 디렉터리는 별도의 Enterprise 라이선스이고 Captain에는 자체 호스팅 유료 플랜이 필요하므로, AI 에이전트는 무료 Community Edition에 포함되지 않습니다."
          },
          {
            "q": "Chatwoot에 GPU가 필요한가요?",
            "a": "아니요. Chatwoot은 모델을 직접 실행하지 않습니다. 호환 엔드포인트 뒤의 로컬 모델은 별도 서버에 자체 하드웨어가 필요합니다."
          },
          {
            "q": "어떤 운영체제가 필요한가요?",
            "a": "요구 사항 페이지는 공식 지원 Linux 배포판으로 Ubuntu 20.04를 꼽습니다. 다른 Unix 환경도 가능하지만 공식 지원은 아니며, Windows에서는 가상 머신을 권합니다."
          },
          {
            "q": "자체 호스팅 없이도 쓸 수 있나요?",
            "a": "네. Chatwoot은 호스팅 클라우드 서비스를 제공하지만 이 리뷰에서는 자세히 다루지 않습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": [
          "Chatwoot은 라이브 채팅과 공유 받은편지함을 갖춘 자체 호스팅 지원 플랫폼을 원하고, AI 에이전트 Captain을 위해 유료 플랜과 OpenAI 호환 엔드포인트를 받아들일 수 있는 팀에 맞습니다.",
          "유의할 점은 AI 에이전트가 Community Edition에 없고, 문서에 로컬 모델 서버가 언급되지 않으며, 자체 호스팅에 Docker 또는 Ubuntu와 데이터베이스가 필요하고, PromptQuorum이 Captain을 테스트하지 않았다는 것입니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[GitHub](https://github.com/chatwoot/chatwoot) — README, 라이선스 파일, 릴리스, Captain 설정 파일.",
          "[Chatwoot Docker guide](https://developers.chatwoot.com/self-hosted/deployment/docker) — 운영 스택 설치 단계.",
          "[Chatwoot requirements](https://developers.chatwoot.com/self-hosted/deployment/requirements) — 지원 시스템과 소프트웨어 버전.",
          "[Chatwoot telemetry](https://developers.chatwoot.com/self-hosted/telemetry) — 사용 통계의 내용과 끄는 방법.",
          "[Chatwoot Enterprise Edition](https://developers.chatwoot.com/self-hosted/enterprise-edition) — 독점 기능의 플랜과 라이선스.",
          "[Enable Captain on self-hosted](https://www.chatwoot.com/hc/user-guide/articles/1755284287-how-to-enable-captain-on-self_hosted-installations) — 자체 키로 Captain을 설정하는 방법.",
          "[Chatwoot terms of service](https://www.chatwoot.com/terms-of-service/) — 준거법과 구독 약관.",
          "[Release v4.21.0](https://github.com/chatwoot/chatwoot/releases/tag/v4.21.0) — 버전."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[ChatterMate 리뷰](/ko/power-local-llm/chattermate-review) — 로컬 모델 옵션이 있는 AI 고객 지원 플랫폼.",
          "[Typebot 리뷰](/ko/power-local-llm/typebot-review) — 자체 호스팅할 수 있는 시각적 챗봇·폼 빌더.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  }
}
