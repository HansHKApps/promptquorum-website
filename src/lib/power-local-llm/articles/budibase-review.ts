// Budibase Review (budibase-review). Facts read 2026-12-23 from the official site, documentation and GitHub repository; not hands-on tested, no network capture.
// Slug: budibase-review. See apps/budibase.ts for sources, HQ and last-update notes.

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
    heroImage: "/images/budibase-review-hero-en.webp",
    title: "Budibase Review: Self-Hosted Apps and Agents With Your Own Model",
    seoTitle: "Budibase Review: Self-Hosted Agents, Your Own Model",
    intro: "Budibase is an open-source platform for building internal apps, automations and AI agents on your own server. According to the vendor, its agents work with any OpenAI-compatible model, including locally hosted ones. This review covers installation, licence and plans, how models are connected, what goes online and what to compare.",
    metaDescription: "Budibase Review: self-host internal apps and AI agents and connect your own OpenAI-compatible model, per the vendor. Setup, licence, plans and data flow.",
    twitterDescription: "Budibase Review: self-hosted internal apps and AI agents that, per the vendor, work with your own OpenAI-compatible or locally hosted model.",
    audience: "Teams and developers who want to build internal tools and AI agents on their own server and need to know which model options and data flows are documented.",
    readTime: "5 min read",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "budibase review",
    targetKeywords: [
      "budibase review",
      "budibase self hosted",
      "budibase ai agents",
      "budibase local llm",
      "open source low-code platform"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Budibase lets you self-host internal apps, automations and AI agents and, according to the vendor, run those agents on any model with an OpenAI-compatible API, including a locally hosted one.** It bundles no model. In the free Community plan you bring your own AI key, while Budibase AI, the vendor-managed provider, needs outbound access to Budibase and is not part of Community.",
    quickAnswerTop: {
      en: {
        question: "Can Budibase agents use a local model?",
        answer: "Possibly, through a custom provider. The vendor’s agents announcement says agents support any LLM with an OpenAI-compatible API, including locally hosted models, and the docs let you enter a custom API base URL that must include `/v1`. The docs do not mention Ollama or give a local-model walkthrough, and a hosted provider you add receives the prompts sent to it.",
        bullets: [
          "The Community plan is free to self-host; Budibase AI is not included, so you bring your own AI key.",
          "Install with one `docker run` command, Docker Compose or Kubernetes; there is no desktop installer.",
          "The docs recommend 2 CPU cores and 6 GB of RAM for the platform itself, without any local model."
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
        label: "Get Budibase",
        anchor: "get-it"
      },
      {
        label: "At a Glance",
        anchor: "at-a-glance"
      },
      {
        label: "Set Up Budibase",
        anchor: "setup"
      },
      {
        label: "What It Does",
        anchor: "what-is-budibase"
      },
      {
        label: "Usage Examples",
        anchor: "usage"
      },
      {
        label: "Agents and Models",
        anchor: "local-setup"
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
            text: "Budibase is an open-source platform for building internal apps, automations and AI agents."
          },
          {
            type: "plain-terms",
            text: "You connect your data sources, build screens and workflows, and attach agents that, according to the vendor, only use the tools and data you grant them permission for."
          }
        ],
        items: [
          "Self-host with Docker, Docker Compose or Kubernetes; Budibase Cloud is the hosted alternative.",
          "Agents need a model under Connections, AI models: hosted providers are listed, plus a custom provider with an API base URL for OpenAI-compatible endpoints.",
          "Per the pricing page, Community includes the agent builder and bring-your-own AI key but not Budibase AI.",
          "Version 4.6.0 was released on 21 December 2026."
        ],
        callouts: [
          {
            type: "note",
            text: "Based on the documentation, pricing page and repository; Budibase was not hands-on tested."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get Budibase",
        content: [
          "**Run `docker run -d -t --name=budibase -p 10000:80 -v /local/path/data:/data --restart unless-stopped budibase/budibase:latest`, replacing `/local/path/data` with an absolute folder; the default command serves the app on host port 10000.**"
        ],
        columns: [
          "Item",
          "Link"
        ],
        rows: [
          {
            Item: "Website",
            Link: "[budibase.com](https://budibase.com)"
          },
          {
            Item: "Source code",
            Link: "[Budibase on GitHub](https://github.com/Budibase/budibase)"
          },
          {
            Item: "Documentation",
            Link: "[docs.budibase.com](https://docs.budibase.com)"
          },
          {
            Item: "Installation guide",
            Link: "[docs.budibase.com/docs/docker](https://docs.budibase.com/docs/docker)"
          },
          {
            Item: "Pricing",
            Link: "[budibase.com/pricing](https://budibase.com/pricing)"
          }
        ],
        note: "Docker is required; the docs also describe Docker Compose, and the README lists Kubernetes, DigitalOcean and Portainer guides. The Releases page carries only API specification files, so there is no desktop installer. The docs recommend 2 CPU cores and 6 GB of RAM for most uses, not counting any local model."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "At a Glance",
        columns: [
          "Attribute",
          "Budibase"
        ],
        rows: [
          {
            Attribute: "Version",
            Budibase: "4.6.0"
          },
          {
            Attribute: "Last updated",
            Budibase: "22 December 2026"
          },
          {
            Attribute: "Licence",
            Budibase: "GPL-3.0 overall; per-package licences"
          },
          {
            Attribute: "Platform",
            Budibase: "Self-hosted: Docker, Compose, Kubernetes; Cloud"
          },
          {
            Attribute: "Local models",
            Budibase: "Custom OpenAI-compatible provider (per vendor)"
          },
          {
            Attribute: "Price",
            Budibase: "Community free; paid Enterprise and Cloud"
          },
          {
            Attribute: "Maintainer",
            Budibase: "Budibase Limited (Northern Ireland, UK)"
          }
        ]
      },
      setup: {
        id: "setup",
        title: "Set Up Budibase",
        content: [
          "**Start the container, secure it, then connect a model.**"
        ],
        numberedItems: [
          "Install Docker, then run `docker run -d -t --name=budibase -p 10000:80 -v /local/path/data:/data --restart unless-stopped budibase/budibase:latest` with an absolute folder in place of `/local/path/data`.",
          "Before production use, set your own secrets such as `JWT_SECRET`, `INTERNAL_API_KEY`, `REDIS_PASSWORD` and the CouchDB and MinIO credentials; the Docker guide lists them.",
          "Open `http://localhost:10000`, then go to Workspace Settings, Connections, AI models and connect a provider.",
          "Create an agent, choose Connect AI Model and test it with a short prompt."
        ]
      },
      whatIs: {
        id: "what-is-budibase",
        title: "What Budibase Does",
        content: [
          "**Budibase is a platform for building internal apps, automations and AI agents on top of your own data sources, with a visual builder.** The README describes it as an open-source operations platform where agents, apps and automations work together.",
          "Agents are the AI part: the README says they do more than answer questions and can create records, route approvals, update apps and notify teams. The vendor’s announcement says agents can only use the tools and data they are explicitly granted, and describes the launch as a beta.",
          "Apps and automations are the platform’s core and are not AI; agents and the AI features are an addition. Budibase AI, the vendor-managed provider, is separate from the bring-your-own-key route."
        ]
      },
      usage: {
        id: "usage",
        title: "Usage Examples",
        items: [
          "**Requests and approvals.** The README describes agents that take employee requests, route approvals and notify teams.",
          "**Records and apps.** Agents can create records and update apps, per the README.",
          "**Internal tools.** Build screens and automations on your own data sources without any AI model."
        ]
      },
      details: {
        id: "local-setup",
        title: "Agents and Model Providers",
        content: [
          "**Open Workspace Settings, Connections, AI models, click Connect, choose a provider, enter the credentials and a model, then select that model inside an agent.** For a model that is not listed, choose a custom provider; for OpenAI-compatible endpoints the API base URL must include the versioned path, typically `/v1`. The docs do not mention Ollama, so URL and model name come from your own server setup."
        ],
        columns: [
          "Setting",
          "Purpose"
        ],
        rows: [
          {
            Setting: "AI models connection",
            Purpose: "Provider, credentials, model, display name"
          },
          {
            Setting: "Providers listed",
            Purpose: "Anthropic, Google, Mistral, OpenAI, OpenRouter, Groq, Budibase AI"
          },
          {
            Setting: "Custom provider",
            Purpose: "API base URL (with `/v1` for OpenAI-compatible), API key, default model name"
          },
          {
            Setting: "Budibase AI",
            Purpose: "Vendor-managed; self-hosted needs outbound HTTPS to Budibase and `BBAI_LITELLM_KEY`"
          },
          {
            Setting: "Community plan",
            Purpose: "Pricing page: bring your own AI key, no Budibase AI"
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        items: [
          "**Base URL without `/v1`.** The docs say setup often saves, but the first model call fails with a 404.",
          "**Using Budibase AI without `BBAI_LITELLM_KEY`** on every service that runs agents, including the automation worker.",
          "**Blocked outbound access** when Budibase AI is selected: its features then do not work.",
          "**Keeping generated default secrets unreviewed** in production; set your own values."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Privacy and Limits",
        content: [
          "**Self-hosting keeps your data on your server only if the model you connect is local too; Budibase AI is the exception that needs outbound access to Budibase.**"
        ],
        items: [
          "A hosted provider you add (Anthropic, Google, Mistral, OpenAI, OpenRouter or Groq) receives the prompts and data sent to it.",
          "The self-hosted AI docs say Budibase AI needs outbound HTTPS from the installation to Budibase Cloud and `budibase.app`; they do not say which data is sent.",
          "The vendor says agents can only use the tools and data they are granted permission for, and that a self-hostable platform lets you keep control over data residency when you choose the model.",
          "The repository’s Docker Compose file sets `ENABLE_ANALYTICS` to `\"true\"`, and the sources read here do not say what is sent. Check that setting before production use.",
          "The pricing page lists Community with one workspace, one day of automation log retention and without the public API."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Budibase vs. Alternatives",
        content: [
          "These also build internal tools or automations on your own server."
        ],
        columns: [
          "Tool",
          "Pick it when",
          "Price"
        ],
        rows: [
          {
            Tool: "Budibase",
            "Pick it when": "You want an internal-app and agent platform that accepts OpenAI-compatible providers",
            Price: "Free Community plan"
          },
          {
            Tool: "[NocoBase](/power-local-llm/nocobase-review)",
            "Pick it when": "You want a data-model-driven no-code platform with AI employees and permissions",
            Price: "Free Community, paid licences"
          },
          {
            Tool: "[ToolJet](/power-local-llm/tooljet-review)",
            "Pick it when": "You want an internal-tool builder with an MCP server",
            Price: "Free Community Edition"
          },
          {
            Tool: "[Baserow](/power-local-llm/baserow-review)",
            "Pick it when": "You want a no-code database with an AI field",
            Price: "Freemium"
          },
          {
            Tool: "[n8n](/power-local-llm/n8n-review)",
            "Pick it when": "You want workflow automation rather than app building",
            Price: "Freemium"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Is Budibase free?",
            a: "The Community plan is free to self-host with no cap on users, apps, agents, automations or requests, according to the pricing page, but it is limited to one workspace and has no Budibase AI. Enterprise and Sovereign are custom-priced, and the hosted Cloud plans are paid after a 14-day trial."
          },
          {
            q: "Does Budibase work with Ollama?",
            a: "The docs do not mention Ollama. The vendor says agents support OpenAI-compatible APIs, including locally hosted models, and the custom provider takes an API base URL."
          },
          {
            q: "Which licence does Budibase use?",
            a: "The LICENSE file says to consider Budibase GPLv3 licensed overall, with exceptions: paid features under the Business Source License, some packages under MPL 2.0 and one package under its own licence. According to the file, apps you build do not fall under the GPL."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: [
          "Budibase suits teams that want a self-hosted low-code platform for internal apps and are willing to add agents with a model provider they configure, hosted or an OpenAI-compatible endpoint of their own.",
          "The reservations: no model is bundled, Budibase AI needs outbound access and is not in Community, local models are mentioned by the vendor but not documented step by step, and the free plan has limits."
        ]
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[GitHub](https://github.com/Budibase/budibase) — README and licence.",
          "[Agents configuration](https://docs.budibase.com/docs/agents-config) — Providers and custom provider.",
          "[Self-hosted AI features](https://docs.budibase.com/docs/self-hosted-ai-features) — Outbound access for Budibase AI.",
          "[Docker installation](https://docs.budibase.com/docs/docker) — Run command and recommended resources.",
          "[Pricing](https://budibase.com/pricing) — Plans and what Community includes.",
          "[Agents announcement](https://budibase.com/blog/updates/ai-agents-beta) — Model-agnostic agents and beta launch."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[Baserow Review](/power-local-llm/baserow-review) — self-hosted no-code database with an AI field.",
          "[n8n Review](/power-local-llm/n8n-review) — workflow automation with local model nodes.",
          "[Local AI App Directory](/directory) — more local AI tools."
        ]
      }
    },
    originalSource: "https://budibase.com",
    nugget: {
      angle: "your own model behind self-hosted agents",
      fact: "Per the vendor, Budibase agents work with any LLM that has an OpenAI-compatible API, including locally hosted models, on a self-hostable platform.",
      sourceUrl: "https://budibase.com/blog/updates/ai-agents-beta",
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
    heroImage: "/images/budibase-review-hero-de.webp",
    title: "Budibase Rezension: Selbst gehostete Apps und Agenten mit eigenem Modell",
    seoTitle: "Budibase Rezension: Eigene Agenten, eigenes Modell",
    intro: "Budibase ist eine Open-Source-Plattform, mit der Sie interne Apps, Automatisierungen und KI-Agenten auf eigenem Server bauen. Laut Anbieter arbeiten die Agenten mit jedem OpenAI-kompatiblen Modell, auch mit lokal gehosteten. Diese Rezension behandelt Installation, Lizenz und Tarife, Modellanbindung, Datenflüsse und Alternativen.",
    metaDescription: "Budibase Rezension: interne Apps und KI-Agenten selbst hosten und laut Anbieter ein eigenes OpenAI-kompatibles Modell anbinden. Setup, Lizenz, Tarife.",
    twitterDescription: "Budibase Rezension: selbst gehostete interne Apps und KI-Agenten, die laut Anbieter mit eigenem oder lokal gehostetem Modell arbeiten.",
    audience: "Teams und Entwickler, die interne Werkzeuge und KI-Agenten auf eigenem Server bauen und wissen müssen, welche Modelloptionen und Datenflüsse dokumentiert sind.",
    readTime: "5 Min. Lesezeit",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "budibase review",
    targetKeywords: [
      "budibase test",
      "budibase selbst hosten",
      "budibase ki-agenten",
      "budibase lokales llm",
      "open source low-code plattform"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Mit Budibase hosten Sie interne Apps, Automatisierungen und KI-Agenten selbst und betreiben die Agenten laut Anbieter mit jedem Modell mit OpenAI-kompatibler API, auch mit einem lokal gehosteten.** Ein Modell ist nicht enthalten. Im kostenlosen Community-Tarif bringen Sie Ihren eigenen KI-Schlüssel mit; Budibase AI, der vom Anbieter betriebene Dienst, braucht ausgehenden Zugriff auf Budibase und gehört nicht zu Community.",
    quickAnswerTop: {
      de: {
        question: "Können Budibase-Agenten ein lokales Modell nutzen?",
        answer: "Möglicherweise, über einen benutzerdefinierten Anbieter. Die Agenten-Ankündigung des Anbieters sagt, Agenten unterstützten jedes LLM mit OpenAI-kompatibler API, auch lokal gehostete Modelle, und die Doku erlaubt eine eigene API-Basis-URL, die `/v1` enthalten muss. Die Doku erwähnt Ollama nicht und enthält keine Anleitung für lokale Modelle; ein hinzugefügter Cloud-Anbieter erhält die gesendeten Prompts.",
        bullets: [
          "Der Community-Tarif ist kostenlos selbst hostbar; Budibase AI ist nicht enthalten, Sie bringen also Ihren eigenen KI-Schlüssel mit.",
          "Installation mit einem `docker run`-Befehl, Docker Compose oder Kubernetes; einen Desktop-Installer gibt es nicht.",
          "Die Doku empfiehlt 2 CPU-Kerne und 6 GB RAM für die Plattform selbst, ohne lokales Modell."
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
        label: "Budibase holen",
        anchor: "get-it"
      },
      {
        label: "Auf einen Blick",
        anchor: "at-a-glance"
      },
      {
        label: "Budibase einrichten",
        anchor: "setup"
      },
      {
        label: "Funktionen",
        anchor: "what-is-budibase"
      },
      {
        label: "Anwendungsbeispiele",
        anchor: "usage"
      },
      {
        label: "Agenten und Modelle",
        anchor: "local-setup"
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
            text: "Budibase ist eine Open-Source-Plattform zum Bauen interner Apps, Automatisierungen und KI-Agenten."
          },
          {
            type: "plain-terms",
            text: "Sie verbinden Ihre Datenquellen, bauen Oberflächen und Workflows und fügen Agenten hinzu, die laut Anbieter nur die Werkzeuge und Daten nutzen, für die Sie ihnen Berechtigungen geben."
          }
        ],
        items: [
          "Selbst hosten mit Docker, Docker Compose oder Kubernetes; Budibase Cloud ist die gehostete Alternative.",
          "Agenten brauchen ein Modell unter Connections, AI models: gehostete Anbieter sind aufgeführt, dazu ein benutzerdefinierter Anbieter mit API-Basis-URL für OpenAI-kompatible Endpunkte.",
          "Laut Preisseite enthält Community den Agenten-Baukasten und den eigenen KI-Schlüssel, aber nicht Budibase AI.",
          "Version 4.6.0 erschien am 21. Dezember 2026."
        ],
        callouts: [
          {
            type: "note",
            text: "Grundlage sind Dokumentation, Preisseite und Repository; Budibase wurde nicht selbst getestet."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Budibase holen",
        content: [
          "**Führen Sie `docker run -d -t --name=budibase -p 10000:80 -v /local/path/data:/data --restart unless-stopped budibase/budibase:latest` aus und ersetzen Sie `/local/path/data` durch einen absoluten Ordner; der Standardbefehl stellt die App auf Host-Port 10000 bereit.**"
        ],
        columns: [
          "Angebot",
          "Link"
        ],
        rows: [
          {
            Angebot: "Website",
            Link: "[budibase.com](https://budibase.com)"
          },
          {
            Angebot: "Quellcode",
            Link: "[Budibase auf GitHub](https://github.com/Budibase/budibase)"
          },
          {
            Angebot: "Dokumentation",
            Link: "[docs.budibase.com](https://docs.budibase.com)"
          },
          {
            Angebot: "Installationsanleitung",
            Link: "[docs.budibase.com/docs/docker](https://docs.budibase.com/docs/docker)"
          },
          {
            Angebot: "Preise",
            Link: "[budibase.com/pricing](https://budibase.com/pricing)"
          }
        ],
        note: "Nötig ist Docker; die Doku beschreibt außerdem Docker Compose, und die README nennt Anleitungen für Kubernetes, DigitalOcean und Portainer. Die Releases-Seite enthält nur API-Spezifikationsdateien, einen Desktop-Installer gibt es also nicht. Die Doku empfiehlt für die meisten Fälle 2 CPU-Kerne und 6 GB RAM, ohne ein lokales Modell."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "Auf einen Blick",
        columns: [
          "Merkmal",
          "Budibase"
        ],
        rows: [
          {
            Merkmal: "Version",
            Budibase: "4.6.0"
          },
          {
            Merkmal: "Letztes Update",
            Budibase: "22. Dezember 2026"
          },
          {
            Merkmal: "Lizenz",
            Budibase: "GPL-3.0 insgesamt; Lizenzen je Paket"
          },
          {
            Merkmal: "Plattform",
            Budibase: "Selbst gehostet: Docker, Compose, Kubernetes; Cloud"
          },
          {
            Merkmal: "Lokale Modelle",
            Budibase: "Eigener OpenAI-kompatibler Anbieter (laut Anbieter)"
          },
          {
            Merkmal: "Preis",
            Budibase: "Community kostenlos; Enterprise und Cloud kostenpflichtig"
          },
          {
            Merkmal: "Betreiber",
            Budibase: "Budibase Limited (Nordirland, Vereinigtes Königreich)"
          }
        ]
      },
      setup: {
        id: "setup",
        title: "Budibase einrichten",
        content: [
          "**Container starten, absichern und dann ein Modell verbinden.**"
        ],
        numberedItems: [
          "Installieren Sie Docker und führen Sie `docker run -d -t --name=budibase -p 10000:80 -v /local/path/data:/data --restart unless-stopped budibase/budibase:latest` aus; ersetzen Sie `/local/path/data` durch einen absoluten Ordnerpfad.",
          "Setzen Sie vor dem Produktivbetrieb eigene Geheimnisse wie `JWT_SECRET`, `INTERNAL_API_KEY`, `REDIS_PASSWORD` sowie die Zugangsdaten für CouchDB und MinIO; die Docker-Anleitung listet sie auf.",
          "Öffnen Sie `http://localhost:10000`, dann Workspace Settings, Connections, AI models, und verbinden Sie einen Anbieter.",
          "Legen Sie einen Agenten an, wählen Sie Connect AI Model und testen Sie ihn mit einem kurzen Prompt."
        ]
      },
      whatIs: {
        id: "what-is-budibase",
        title: "Was Budibase macht",
        content: [
          "**Budibase ist eine Plattform, mit der Sie interne Apps, Automatisierungen und KI-Agenten auf Ihren eigenen Datenquellen bauen, mit visuellem Editor.** Die README beschreibt sie als Open-Source-Betriebsplattform, in der Agenten, Apps und Automatisierungen zusammenarbeiten.",
          "Agenten sind der KI-Teil: Laut README beantworten sie nicht nur Fragen, sondern können Datensätze anlegen, Freigaben weiterleiten, Apps aktualisieren und Teams benachrichtigen. Die Ankündigung des Anbieters sagt, Agenten dürften nur die ausdrücklich erlaubten Werkzeuge und Daten nutzen, und nennt den Start eine Beta.",
          "Apps und Automatisierungen sind der Kern der Plattform und keine KI; Agenten und die KI-Funktionen kommen hinzu. Budibase AI, der vom Anbieter betriebene Modellanbieter, ist vom Weg mit eigenem Schlüssel getrennt."
        ]
      },
      usage: {
        id: "usage",
        title: "Anwendungsbeispiele",
        items: [
          "**Anfragen und Freigaben.** Laut README nehmen Agenten Anfragen von Mitarbeitenden an, leiten Freigaben weiter und benachrichtigen Teams.",
          "**Datensätze und Apps.** Laut README können Agenten Datensätze anlegen und Apps aktualisieren.",
          "**Interne Werkzeuge.** Oberflächen und Automatisierungen auf eigenen Datenquellen bauen Sie auch ganz ohne KI-Modell."
        ]
      },
      details: {
        id: "local-setup",
        title: "Agenten und Modellanbieter",
        content: [
          "**Öffnen Sie Workspace Settings, Connections, AI models, klicken Sie auf Connect, wählen Sie einen Anbieter, tragen Sie Zugangsdaten und ein Modell ein und wählen Sie das Modell dann in einem Agenten aus.** Für ein nicht aufgeführtes Modell wählen Sie einen benutzerdefinierten Anbieter; bei OpenAI-kompatiblen Endpunkten muss die API-Basis-URL den versionierten Pfad enthalten, meist `/v1`. Die Doku erwähnt Ollama nicht, URL und Modellname stammen also aus Ihrer eigenen Server-Einrichtung."
        ],
        columns: [
          "Einstellung",
          "Zweck"
        ],
        rows: [
          {
            Einstellung: "Verbindung „AI models“",
            Zweck: "Anbieter, Zugangsdaten, Modell, Anzeigename"
          },
          {
            Einstellung: "Genannte Anbieter",
            Zweck: "Anthropic, Google, Mistral, OpenAI, OpenRouter, Groq, Budibase AI"
          },
          {
            Einstellung: "Benutzerdefinierter Anbieter",
            Zweck: "API-Basis-URL (bei OpenAI-kompatibel mit `/v1`), API-Schlüssel, Standardmodellname"
          },
          {
            Einstellung: "Budibase AI",
            Zweck: "Vom Anbieter betrieben; selbst gehostet nötig: ausgehendes HTTPS zu Budibase und `BBAI_LITELLM_KEY`"
          },
          {
            Einstellung: "Community-Tarif",
            Zweck: "Preisseite: eigener KI-Schlüssel, kein Budibase AI"
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        items: [
          "**Basis-URL ohne `/v1`.** Laut Dokumentation lässt sich die Einrichtung oft speichern, doch der erste Modellaufruf scheitert mit einem 404.",
          "**Budibase AI ohne `BBAI_LITELLM_KEY`** auf jedem Dienst, der Agenten ausführt, auch auf dem Automation Worker.",
          "**Gesperrter ausgehender Zugriff** bei gewähltem Budibase AI: Die Funktionen arbeiten dann nicht.",
          "**Automatisch erzeugte Standardwerte ungeprüft** im Produktivbetrieb lassen; setzen Sie eigene Werte."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Datenschutz und Grenzen",
        content: [
          "**Beim Selbsthosting bleiben Ihre Daten nur dann auf Ihrem Server, wenn auch das angebundene Modell lokal läuft; Budibase AI ist die Ausnahme und braucht ausgehenden Zugriff auf Budibase.**"
        ],
        items: [
          "Ein hinzugefügter gehosteter Anbieter (Anthropic, Google, Mistral, OpenAI, OpenRouter oder Groq) erhält die Prompts und mitgesendeten Daten.",
          "Laut Doku zu selbst gehosteten KI-Funktionen braucht Budibase AI ausgehendes HTTPS von der Installation zu Budibase Cloud und `budibase.app`; welche Daten gesendet werden, steht dort nicht.",
          "Der Anbieter sagt, Agenten dürften nur Werkzeuge und Daten nutzen, für die sie Berechtigungen haben, und eine selbst hostbare Plattform lasse Ihnen die Kontrolle über den Datenstandort, wenn Sie das Modell wählen.",
          "Die Docker-Compose-Datei im Repository setzt `ENABLE_ANALYTICS` auf `\"true\"`, und die hier gelesenen Quellen sagen nicht, was gesendet wird. Prüfen Sie diese Einstellung vor dem Produktivbetrieb.",
          "Die Preisseite führt Community mit einem Workspace, einem Tag Aufbewahrung der Automatisierungsprotokolle und ohne öffentliche API."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Budibase im Vergleich mit Alternativen",
        content: [
          "Auch diese bauen interne Werkzeuge oder Automatisierungen auf Ihrem eigenen Server."
        ],
        columns: [
          "Werkzeug",
          "Sinnvoll, wenn",
          "Preis"
        ],
        rows: [
          {
            Werkzeug: "Budibase",
            "Sinnvoll, wenn": "Sie wollen eine Plattform für interne Apps und Agenten, die OpenAI-kompatible Anbieter akzeptiert",
            Preis: "Community-Tarif kostenlos"
          },
          {
            Werkzeug: "[NocoBase](/de/power-local-llm/nocobase-review)",
            "Sinnvoll, wenn": "Sie wollen eine datenmodellgetriebene No-Code-Plattform mit KI-Mitarbeitern und Berechtigungen",
            Preis: "Community kostenlos, Lizenzen kostenpflichtig"
          },
          {
            Werkzeug: "[ToolJet](/de/power-local-llm/tooljet-review)",
            "Sinnvoll, wenn": "Sie wollen einen Baukasten für interne Werkzeuge mit MCP-Server",
            Preis: "Community-Edition kostenlos"
          },
          {
            Werkzeug: "[Baserow](/de/power-local-llm/baserow-review)",
            "Sinnvoll, wenn": "Sie wollen eine No-Code-Datenbank mit KI-Feld",
            Preis: "Freemium"
          },
          {
            Werkzeug: "[n8n](/de/power-local-llm/n8n-review)",
            "Sinnvoll, wenn": "Sie wollen Workflow-Automatisierung statt App-Bau",
            Preis: "Freemium"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Häufige Fragen",
        faqs: [
          {
            q: "Ist Budibase kostenlos?",
            a: "Der Community-Tarif ist laut Preisseite kostenlos selbst hostbar, ohne Obergrenze für Nutzer, Apps, Agenten, Automatisierungen oder Anfragen, aber auf einen Workspace begrenzt und ohne Budibase AI. Enterprise und Sovereign haben individuelle Preise, die gehosteten Cloud-Tarife sind nach 14 Tagen Test kostenpflichtig."
          },
          {
            q: "Funktioniert Budibase mit Ollama?",
            a: "Die Dokumentation erwähnt Ollama nicht. Laut Anbieter unterstützen die Agenten OpenAI-kompatible APIs einschließlich lokal gehosteter Modelle, und der eigene Provider nimmt eine API-Basis-URL an."
          },
          {
            q: "Welche Lizenz nutzt Budibase?",
            a: "Die Datei LICENSE sagt, Budibase sei insgesamt als GPLv3-lizenziert zu betrachten, mit Ausnahmen: kostenpflichtige Funktionen unter der Business Source License, einige Pakete unter MPL 2.0 und ein Paket unter eigener Lizenz. Laut Datei fallen selbst gebaute Apps nicht unter die GPL."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: [
          "Budibase eignet sich für Teams, die eine selbst gehostete Low-Code-Plattform für interne Apps wollen und Agenten mit einem selbst konfigurierten Modellanbieter ergänzen, gehostet oder als eigener OpenAI-kompatibler Endpunkt.",
          "Die Vorbehalte: Es wird kein Modell mitgeliefert, Budibase AI braucht ausgehenden Zugriff und fehlt in Community, lokale Modelle nennt der Anbieter, dokumentiert sie aber nicht Schritt für Schritt, und der kostenlose Tarif hat Grenzen."
        ]
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[GitHub](https://github.com/Budibase/budibase) — README und Lizenz.",
          "[Agenten-Konfiguration](https://docs.budibase.com/docs/agents-config) — Anbieter und benutzerdefinierter Anbieter.",
          "[KI-Funktionen selbst gehostet](https://docs.budibase.com/docs/self-hosted-ai-features) — ausgehender Zugriff für Budibase AI.",
          "[Docker-Installation](https://docs.budibase.com/docs/docker) — Startbefehl und empfohlene Ressourcen.",
          "[Preise](https://budibase.com/pricing) — Tarife und Inhalt von Community.",
          "[Agenten-Ankündigung](https://budibase.com/blog/updates/ai-agents-beta) — modellunabhängige Agenten und Beta-Start."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterlesen",
        items: [
          "[Baserow Test](/de/power-local-llm/baserow-review) — selbst gehostete No-Code-Datenbank mit KI-Feld.",
          "[n8n Test](/de/power-local-llm/n8n-review) — Workflow-Automatisierung mit Knoten für lokale Modelle.",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — weitere lokale KI-Werkzeuge."
        ]
      }
    }
  },
  es: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-23",
    dateModified: "2026-12-23",
    next_refresh_due: "2027-06-23",
    theme: "Overview & Reference",
    heroImage: "/images/budibase-review-hero-es.webp",
    title: "Reseña de Budibase: apps y agentes autoalojados con tu propio modelo",
    seoTitle: "Reseña de Budibase: agentes propios, tu modelo",
    intro: "Budibase es una plataforma de código abierto para crear aplicaciones internas, automatizaciones y agentes de IA en tu propio servidor. Según el proveedor, sus agentes funcionan con cualquier modelo compatible con OpenAI, incluidos los alojados localmente. Esta reseña cubre la instalación, la licencia y los planes, la conexión de modelos, los flujos de datos y las alternativas.",
    metaDescription: "Reseña de Budibase: apps internas y agentes de IA autoalojados con tu propio modelo compatible con OpenAI, según el proveedor. Instalación y licencia.",
    twitterDescription: "Reseña de Budibase: apps internas y agentes de IA autoalojados que, según el proveedor, funcionan con tu propio modelo, incluso local.",
    audience: "Equipos y desarrolladores que quieren crear herramientas internas y agentes de IA en su propio servidor y necesitan saber qué opciones de modelo y qué flujos de datos están documentados.",
    readTime: "5 min de lectura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "budibase review",
    targetKeywords: [
      "reseña budibase",
      "budibase autoalojado",
      "budibase agentes ia",
      "budibase llm local",
      "plataforma low-code open source"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Budibase te permite autoalojar aplicaciones internas, automatizaciones y agentes de IA y, según el proveedor, ejecutar esos agentes con cualquier modelo que tenga una API compatible con OpenAI, incluido uno local.** No incluye ningún modelo. En el plan gratuito Community aportas tu propia clave de IA; Budibase AI, el proveedor gestionado por la empresa, necesita acceso saliente a Budibase y no forma parte de Community.",
    quickAnswerTop: {
      es: {
        question: "¿Pueden los agentes de Budibase usar un modelo local?",
        answer: "Posiblemente, mediante un proveedor personalizado. El anuncio de agentes del proveedor dice que los agentes admiten cualquier LLM con API compatible con OpenAI, incluidos los modelos alojados en local, y la documentación permite indicar una URL base de API propia que debe incluir `/v1`. La documentación no menciona Ollama ni ofrece una guía para modelos locales, y un proveedor en la nube que añadas recibe los prompts enviados.",
        bullets: [
          "El plan Community se puede autoalojar gratis; Budibase AI no está incluido, así que aportas tu propia clave de IA.",
          "Se instala con un solo comando `docker run`, Docker Compose o Kubernetes; no hay instalador de escritorio.",
          "La documentación recomienda 2 núcleos de CPU y 6 GB de RAM para la plataforma, sin contar ningún modelo local."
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
        label: "Obtener Budibase",
        anchor: "get-it"
      },
      {
        label: "De un vistazo",
        anchor: "at-a-glance"
      },
      {
        label: "Instalar y configurar Budibase",
        anchor: "setup"
      },
      {
        label: "Qué hace",
        anchor: "what-is-budibase"
      },
      {
        label: "Ejemplos de uso",
        anchor: "usage"
      },
      {
        label: "Agentes y modelos",
        anchor: "local-setup"
      },
      {
        label: "Errores frecuentes",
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
            text: "Budibase es una plataforma de código abierto para crear apps internas, automatizaciones y agentes de IA."
          },
          {
            type: "plain-terms",
            text: "Conectas tus fuentes de datos, creas pantallas y flujos de trabajo y añades agentes que, según el proveedor, solo usan las herramientas y los datos para los que les das permiso."
          }
        ],
        items: [
          "Se autoaloja con Docker, Docker Compose o Kubernetes; Budibase Cloud es la alternativa alojada.",
          "Los agentes necesitan un modelo en Connections, AI models: se listan proveedores alojados y un proveedor personalizado con URL base de API para endpoints compatibles con OpenAI.",
          "Según la página de precios, Community incluye el constructor de agentes y la clave de IA propia, pero no Budibase AI.",
          "La versión 4.6.0 se publicó el 21 de diciembre de 2026."
        ],
        callouts: [
          {
            type: "note",
            text: "Basado en la documentación, la página de precios y el repositorio; no hemos probado Budibase."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Obtener Budibase",
        content: [
          "**Ejecuta `docker run -d -t --name=budibase -p 10000:80 -v /local/path/data:/data --restart unless-stopped budibase/budibase:latest` y sustituye `/local/path/data` por una carpeta con ruta absoluta; el comando por defecto sirve la app en el puerto 10000 del host.**"
        ],
        columns: [
          "Elemento",
          "Enlace"
        ],
        rows: [
          {
            Elemento: "Sitio web",
            Enlace: "[budibase.com](https://budibase.com)"
          },
          {
            Elemento: "Código fuente",
            Enlace: "[Budibase en GitHub](https://github.com/Budibase/budibase)"
          },
          {
            Elemento: "Documentación",
            Enlace: "[docs.budibase.com](https://docs.budibase.com)"
          },
          {
            Elemento: "Guía de instalación",
            Enlace: "[docs.budibase.com/docs/docker](https://docs.budibase.com/docs/docker)"
          },
          {
            Elemento: "Precios",
            Enlace: "[budibase.com/pricing](https://budibase.com/pricing)"
          }
        ],
        note: "Hace falta Docker; la documentación describe también Docker Compose y el README enumera guías para Kubernetes, DigitalOcean y Portainer. La página de versiones solo incluye archivos de especificación de la API, así que no hay instalador de escritorio. La documentación recomienda 2 núcleos de CPU y 6 GB de RAM para la mayoría de los usos, sin contar ningún modelo local."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "De un vistazo",
        columns: [
          "Atributo",
          "Budibase"
        ],
        rows: [
          {
            Atributo: "Versión",
            Budibase: "4.6.0"
          },
          {
            Atributo: "Última actualización",
            Budibase: "22 de diciembre de 2026"
          },
          {
            Atributo: "Licencia",
            Budibase: "GPL-3.0 en conjunto; licencias por paquete"
          },
          {
            Atributo: "Plataforma",
            Budibase: "Autoalojado: Docker, Compose, Kubernetes; Cloud"
          },
          {
            Atributo: "Modelos locales",
            Budibase: "Proveedor propio compatible con OpenAI (según el proveedor)"
          },
          {
            Atributo: "Precio",
            Budibase: "Community gratis; Enterprise y Cloud de pago"
          },
          {
            Atributo: "Mantenedor",
            Budibase: "Budibase Limited (Irlanda del Norte, Reino Unido)"
          }
        ]
      },
      setup: {
        id: "setup",
        title: "Instalar y configurar Budibase",
        content: [
          "**Arranca el contenedor, protégelo y conecta un modelo.**"
        ],
        numberedItems: [
          "Instala Docker y ejecuta `docker run -d -t --name=budibase -p 10000:80 -v /local/path/data:/data --restart unless-stopped budibase/budibase:latest` cambiando `/local/path/data` por una ruta de carpeta absoluta.",
          "Antes de producción, define tus propios secretos, como `JWT_SECRET`, `INTERNAL_API_KEY`, `REDIS_PASSWORD` y las credenciales de CouchDB y MinIO; la guía de Docker los enumera.",
          "Abre `http://localhost:10000`, ve a Workspace Settings, Connections, AI models y conecta un proveedor.",
          "Crea un agente, elige Connect AI Model y pruébalo con un prompt corto."
        ]
      },
      whatIs: {
        id: "what-is-budibase",
        title: "Qué hace Budibase",
        content: [
          "**Budibase es una plataforma para crear apps internas, automatizaciones y agentes de IA sobre tus propias fuentes de datos, con un editor visual.** El README la describe como una plataforma de operaciones de código abierto donde agentes, apps y automatizaciones trabajan juntos.",
          "Los agentes son la parte de IA: según el README, no solo responden preguntas, sino que pueden crear registros, derivar aprobaciones, actualizar apps y avisar a equipos. El anuncio del proveedor dice que los agentes solo pueden usar las herramientas y los datos que se les conceden de forma explícita, y presenta el lanzamiento como beta.",
          "Las apps y las automatizaciones son el núcleo de la plataforma y no son IA; los agentes y las funciones de IA son un añadido. Budibase AI, el proveedor gestionado por el fabricante, es independiente de la vía con clave propia."
        ]
      },
      usage: {
        id: "usage",
        title: "Ejemplos de uso",
        items: [
          "**Solicitudes y aprobaciones.** El README describe agentes que reciben peticiones de empleados, encauzan aprobaciones y avisan a los equipos.",
          "**Registros y aplicaciones.** Según el README, los agentes crean registros y actualizan aplicaciones.",
          "**Herramientas internas.** Puedes crear pantallas y automatizaciones sobre tus fuentes de datos sin ningún modelo de IA."
        ]
      },
      details: {
        id: "local-setup",
        title: "Agentes y proveedores de modelos",
        content: [
          "**Abre Workspace Settings, Connections, AI models, pulsa Connect, elige un proveedor, introduce las credenciales y un modelo, y luego selecciona ese modelo dentro de un agente.** Para un modelo que no figura en la lista, elige un proveedor personalizado; en los endpoints compatibles con OpenAI, la URL base de la API debe incluir la ruta con versión, normalmente `/v1`. La documentación no menciona Ollama, así que la URL y el nombre del modelo salen de tu propia configuración del servidor."
        ],
        columns: [
          "Ajuste",
          "Para qué sirve"
        ],
        rows: [
          {
            Ajuste: "Conexión «AI models»",
            "Para qué sirve": "Proveedor, credenciales, modelo, nombre visible"
          },
          {
            Ajuste: "Proveedores listados",
            "Para qué sirve": "Anthropic, Google, Mistral, OpenAI, OpenRouter, Groq, Budibase AI"
          },
          {
            Ajuste: "Proveedor personalizado",
            "Para qué sirve": "URL base de la API (con `/v1` si es compatible con OpenAI), clave de API, nombre de modelo por defecto"
          },
          {
            Ajuste: "Budibase AI",
            "Para qué sirve": "Gestionado por el proveedor; autoalojado requiere HTTPS saliente a Budibase y `BBAI_LITELLM_KEY`"
          },
          {
            Ajuste: "Plan Community",
            "Para qué sirve": "Página de precios: clave de IA propia, sin Budibase AI"
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores frecuentes",
        items: [
          "**URL base sin `/v1`.** Según la documentación, la configuración suele guardarse, pero la primera llamada al modelo falla con un 404.",
          "**Usar Budibase AI sin `BBAI_LITELLM_KEY`** en cada servicio que ejecuta agentes, incluido el automation worker.",
          "**Acceso saliente bloqueado** con Budibase AI elegido: sus funciones no trabajan.",
          "**Dejar sin revisar los secretos generados por defecto** en producción; pon tus propios valores."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Privacidad y límites",
        content: [
          "**El autoalojamiento solo mantiene tus datos en tu servidor si el modelo conectado también es local; Budibase AI es la excepción y necesita acceso saliente a Budibase.**"
        ],
        items: [
          "Un proveedor alojado que añadas (Anthropic, Google, Mistral, OpenAI, OpenRouter o Groq) recibe los prompts y los datos enviados.",
          "La documentación de funciones de IA autoalojadas dice que Budibase AI necesita HTTPS saliente desde la instalación hacia Budibase Cloud y `budibase.app`; no indica qué datos se envían.",
          "El proveedor dice que los agentes solo pueden usar las herramientas y los datos para los que tienen permiso, y que una plataforma autoalojable te deja el control de la residencia de los datos cuando eliges el modelo.",
          "El archivo Docker Compose del repositorio fija `ENABLE_ANALYTICS` en `\"true\"`, y las fuentes leídas no dicen qué se envía. Revisa ese ajuste antes de usarlo en producción.",
          "La página de precios lista Community con un solo workspace, un día de retención de registros de automatización y sin la API pública."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Budibase frente a las alternativas",
        content: [
          "Estas también crean herramientas internas o automatizaciones en tu propio servidor."
        ],
        columns: [
          "Herramienta",
          "Elígela si",
          "Precio"
        ],
        rows: [
          {
            Herramienta: "Budibase",
            "Elígela si": "Quieres una plataforma de apps internas y agentes que acepte proveedores compatibles con OpenAI",
            Precio: "Plan Community gratis"
          },
          {
            Herramienta: "[NocoBase](/es/power-local-llm/nocobase-review)",
            "Elígela si": "Quieres una plataforma no-code guiada por el modelo de datos, con empleados de IA y permisos",
            Precio: "Community gratis, licencias de pago"
          },
          {
            Herramienta: "[ToolJet](/es/power-local-llm/tooljet-review)",
            "Elígela si": "Quieres un constructor de herramientas internas con servidor MCP",
            Precio: "Edición Community gratuita"
          },
          {
            Herramienta: "[Baserow](/es/power-local-llm/baserow-review)",
            "Elígela si": "Quieres una base de datos no-code con campo de IA",
            Precio: "Freemium"
          },
          {
            Herramienta: "[n8n](/es/power-local-llm/n8n-review)",
            "Elígela si": "Quieres automatización de flujos en lugar de crear apps",
            Precio: "Freemium"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Es gratis Budibase?",
            a: "Según la página de precios, el plan Community se puede autoalojar gratis, sin límite de usuarios, apps, agentes, automatizaciones ni solicitudes, pero se limita a un workspace y no incluye Budibase AI. Enterprise y Sovereign tienen precio a medida, y los planes Cloud alojados son de pago tras una prueba de 14 días."
          },
          {
            q: "¿Funciona Budibase con Ollama?",
            a: "La documentación no menciona Ollama. El proveedor afirma que los agentes admiten API compatibles con OpenAI, incluidos modelos locales, y el proveedor personalizado acepta una URL base de API."
          },
          {
            q: "¿Qué licencia usa Budibase?",
            a: "El archivo LICENSE dice que Budibase se considera con licencia GPLv3 en conjunto, con excepciones: las funciones de pago bajo la Business Source License, algunos paquetes bajo MPL 2.0 y un paquete con licencia propia. Según el archivo, las apps que crees no están sujetas a la GPL."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: [
          "Budibase encaja con equipos que quieren una plataforma low-code autoalojada para apps internas y están dispuestos a añadir agentes con un proveedor de modelos que configuran ellos, alojado o un endpoint propio compatible con OpenAI.",
          "Las reservas: no incluye ningún modelo, Budibase AI necesita acceso saliente y no está en Community, el proveedor menciona los modelos locales pero no los documenta paso a paso, y el plan gratuito tiene límites."
        ]
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[GitHub](https://github.com/Budibase/budibase) — README y licencia.",
          "[Configuración de agentes](https://docs.budibase.com/docs/agents-config) — proveedores y proveedor personalizado.",
          "[Funciones de IA autoalojadas](https://docs.budibase.com/docs/self-hosted-ai-features) — acceso saliente para Budibase AI.",
          "[Instalación con Docker](https://docs.budibase.com/docs/docker) — comando de ejecución y recursos recomendados.",
          "[Precios](https://budibase.com/pricing) — planes y qué incluye Community.",
          "[Anuncio de agentes](https://budibase.com/blog/updates/ai-agents-beta) — agentes independientes del modelo y lanzamiento en beta."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Reseña de Baserow](/es/power-local-llm/baserow-review) — base de datos no-code autoalojada con campo de IA.",
          "[Reseña de n8n](/es/power-local-llm/n8n-review) — automatización de flujos con nodos de modelos locales.",
          "[Directorio de apps de IA local](/es/directory) — más herramientas de IA local."
        ]
      }
    }
  },
  fr: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-23",
    dateModified: "2026-12-23",
    next_refresh_due: "2027-06-23",
    theme: "Overview & Reference",
    heroImage: "/images/budibase-review-hero-fr.webp",
    title: "Avis Budibase : apps et agents auto-hébergés avec votre propre modèle",
    seoTitle: "Avis Budibase : agents auto-hébergés, votre modèle",
    intro: "Budibase est une plateforme open source pour créer des applications internes, des automatisations et des agents IA sur votre propre serveur. Selon l’éditeur, ses agents fonctionnent avec tout modèle compatible OpenAI, y compris hébergé localement. Cet avis couvre l’installation, la licence et les offres, la connexion des modèles, les flux de données et les alternatives.",
    metaDescription: "Avis Budibase : apps internes et agents IA auto-hébergés avec, selon l’éditeur, votre modèle compatible OpenAI. Installation, licence, offres et données.",
    twitterDescription: "Avis Budibase : applications internes et agents IA auto-hébergés qui, selon l’éditeur, fonctionnent avec votre propre modèle, y compris local.",
    audience: "Équipes et développeurs qui veulent créer des outils internes et des agents IA sur leur propre serveur et ont besoin de savoir quelles options de modèle et quels flux de données sont documentés.",
    readTime: "5 min de lecture",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "budibase review",
    targetKeywords: [
      "test budibase",
      "budibase auto-hébergé",
      "budibase agents ia",
      "budibase llm local",
      "plateforme low-code open source"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Budibase permet d’auto-héberger des applications internes, des automatisations et des agents IA et, selon l’éditeur, de faire tourner ces agents sur tout modèle doté d’une API compatible OpenAI, y compris hébergé localement.** Aucun modèle n’est fourni. Dans l’offre gratuite Community, vous apportez votre propre clé IA ; Budibase AI, le fournisseur géré par l’éditeur, exige un accès sortant vers Budibase et ne fait pas partie de Community.",
    quickAnswerTop: {
      fr: {
        question: "Les agents Budibase peuvent-ils utiliser un modèle local ?",
        answer: "Peut-être, via un fournisseur personnalisé. L’annonce des agents par l’éditeur dit que les agents acceptent tout LLM doté d’une API compatible OpenAI, y compris hébergé en local, et la documentation permet de saisir une URL de base d’API qui doit inclure `/v1`. La documentation ne mentionne pas Ollama et ne propose pas de pas-à-pas pour un modèle local ; un fournisseur cloud ajouté reçoit les prompts envoyés.",
        bullets: [
          "L’offre Community s’auto-héberge gratuitement ; Budibase AI n’est pas inclus, vous apportez donc votre propre clé d’IA.",
          "Installation avec une seule commande `docker run`, Docker Compose ou Kubernetes ; il n’y a pas d’installeur de bureau.",
          "La documentation recommande 2 cœurs de processeur et 6 Go de RAM pour la plateforme, hors modèle local."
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
        label: "Obtenir Budibase",
        anchor: "get-it"
      },
      {
        label: "En un coup d’œil",
        anchor: "at-a-glance"
      },
      {
        label: "Installer et configurer Budibase",
        anchor: "setup"
      },
      {
        label: "Ce qu’il fait",
        anchor: "what-is-budibase"
      },
      {
        label: "Exemples d’utilisation",
        anchor: "usage"
      },
      {
        label: "Agents et modèles",
        anchor: "local-setup"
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
            text: "Budibase est une plateforme open source pour créer des applications internes, des automatisations et des agents IA."
          },
          {
            type: "plain-terms",
            text: "Vous connectez vos sources de données, créez des écrans et des workflows, puis ajoutez des agents qui, selon l’éditeur, n’utilisent que les outils et les données pour lesquels vous leur donnez l’autorisation."
          }
        ],
        items: [
          "Auto-hébergement avec Docker, Docker Compose ou Kubernetes ; Budibase Cloud est l’alternative hébergée.",
          "Les agents ont besoin d’un modèle sous Connections, AI models : des fournisseurs hébergés sont listés, plus un fournisseur personnalisé avec URL de base d’API pour les points d’accès compatibles OpenAI.",
          "D’après la page des tarifs, Community inclut le générateur d’agents et la clé d’IA personnelle, mais pas Budibase AI.",
          "La version 4.6.0 est sortie le 21 décembre 2026."
        ],
        callouts: [
          {
            type: "note",
            text: "Fondé sur la documentation, la page tarifaire et le dépôt ; Budibase n’a pas été testé par nous."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Obtenir Budibase",
        content: [
          "**Lancez `docker run -d -t --name=budibase -p 10000:80 -v /local/path/data:/data --restart unless-stopped budibase/budibase:latest` en remplaçant `/local/path/data` par un dossier en chemin absolu ; la commande par défaut sert l’application sur le port 10000 de l’hôte.**"
        ],
        columns: [
          "Élément",
          "Lien"
        ],
        rows: [
          {
            "Élément": "Site web",
            Lien: "[budibase.com](https://budibase.com)"
          },
          {
            "Élément": "Code source",
            Lien: "[Budibase sur GitHub](https://github.com/Budibase/budibase)"
          },
          {
            "Élément": "Documentation",
            Lien: "[docs.budibase.com](https://docs.budibase.com)"
          },
          {
            "Élément": "Guide d’installation",
            Lien: "[docs.budibase.com/docs/docker](https://docs.budibase.com/docs/docker)"
          },
          {
            "Élément": "Tarifs",
            Lien: "[budibase.com/pricing](https://budibase.com/pricing)"
          }
        ],
        note: "Docker est requis ; la documentation décrit aussi Docker Compose et le README cite des guides pour Kubernetes, DigitalOcean et Portainer. La page des versions ne contient que des fichiers de spécification d’API, il n’y a donc pas d’installeur de bureau. La documentation recommande 2 cœurs de processeur et 6 Go de RAM pour la plupart des usages, hors modèle local."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "En un coup d’œil",
        columns: [
          "Attribut",
          "Budibase"
        ],
        rows: [
          {
            Attribut: "Version",
            Budibase: "4.6.0"
          },
          {
            Attribut: "Dernière mise à jour",
            Budibase: "22 décembre 2026"
          },
          {
            Attribut: "Licence",
            Budibase: "GPL-3.0 dans l’ensemble ; licences par paquet"
          },
          {
            Attribut: "Plateforme",
            Budibase: "Auto-hébergé : Docker, Compose, Kubernetes ; Cloud"
          },
          {
            Attribut: "Modèles locaux",
            Budibase: "Fournisseur personnalisé compatible OpenAI (selon l’éditeur)"
          },
          {
            Attribut: "Prix",
            Budibase: "Community gratuit ; Enterprise et Cloud payants"
          },
          {
            Attribut: "Mainteneur",
            Budibase: "Budibase Limited (Irlande du Nord, Royaume-Uni)"
          }
        ]
      },
      setup: {
        id: "setup",
        title: "Installer et configurer Budibase",
        content: [
          "**Démarrez le conteneur, sécurisez-le, puis connectez un modèle.**"
        ],
        numberedItems: [
          "Installez Docker, puis exécutez `docker run -d -t --name=budibase -p 10000:80 -v /local/path/data:/data --restart unless-stopped budibase/budibase:latest` en remplaçant `/local/path/data` par un chemin de dossier absolu.",
          "Avant la production, définissez vos propres secrets comme `JWT_SECRET`, `INTERNAL_API_KEY`, `REDIS_PASSWORD` et les identifiants CouchDB et MinIO ; le guide Docker les liste.",
          "Ouvrez `http://localhost:10000`, puis Workspace Settings, Connections, AI models, et connectez un fournisseur.",
          "Créez un agent, choisissez Connect AI Model et testez-le avec un court prompt."
        ]
      },
      whatIs: {
        id: "what-is-budibase",
        title: "Ce que fait Budibase",
        content: [
          "**Budibase est une plateforme pour créer des applications internes, des automatisations et des agents IA à partir de vos propres sources de données, avec un éditeur visuel.** Le README la décrit comme une plateforme d’opérations open source où agents, applications et automatisations fonctionnent ensemble.",
          "Les agents constituent la partie IA : selon le README, ils ne se contentent pas de répondre aux questions, ils peuvent créer des enregistrements, router des validations, mettre à jour des applications et notifier des équipes. L’annonce de l’éditeur dit que les agents ne peuvent utiliser que les outils et les données explicitement autorisés, et qualifie le lancement de bêta.",
          "Les applications et les automatisations sont le cœur de la plateforme et ne relèvent pas de l’IA ; les agents et les fonctions d’IA s’y ajoutent. Budibase AI, le fournisseur géré par l’éditeur, est distinct de la voie avec clé personnelle."
        ]
      },
      usage: {
        id: "usage",
        title: "Exemples d’utilisation",
        items: [
          "**Demandes et validations.** Le README décrit des agents qui reçoivent les demandes des employés, acheminent les validations et préviennent les équipes.",
          "**Enregistrements et applications.** Selon le README, les agents créent des enregistrements et mettent à jour des applications.",
          "**Outils internes.** Vous construisez écrans et automatisations sur vos sources de données, même sans modèle d’IA."
        ]
      },
      details: {
        id: "local-setup",
        title: "Agents et fournisseurs de modèles",
        content: [
          "**Ouvrez Workspace Settings, Connections, AI models, cliquez sur Connect, choisissez un fournisseur, saisissez les identifiants et un modèle, puis sélectionnez ce modèle dans un agent.** Pour un modèle absent de la liste, choisissez un fournisseur personnalisé ; pour les points d’accès compatibles OpenAI, l’URL de base de l’API doit inclure le chemin versionné, en général `/v1`. La documentation ne mentionne pas Ollama : l’URL et le nom du modèle viennent donc de votre propre installation de serveur."
        ],
        columns: [
          "Réglage",
          "Rôle"
        ],
        rows: [
          {
            "Réglage": "Connexion « AI models »",
            "Rôle": "Fournisseur, identifiants, modèle, nom affiché"
          },
          {
            "Réglage": "Fournisseurs listés",
            "Rôle": "Anthropic, Google, Mistral, OpenAI, OpenRouter, Groq, Budibase AI"
          },
          {
            "Réglage": "Fournisseur personnalisé",
            "Rôle": "URL de base de l’API (avec `/v1` si compatible OpenAI), clé d’API, nom de modèle par défaut"
          },
          {
            "Réglage": "Budibase AI",
            "Rôle": "Géré par l’éditeur ; en auto-hébergé : HTTPS sortant vers Budibase et `BBAI_LITELLM_KEY`"
          },
          {
            "Réglage": "Offre Community",
            "Rôle": "Page des tarifs : clé d’IA personnelle, pas de Budibase AI"
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs fréquentes",
        items: [
          "**URL de base sans `/v1`.** Selon la documentation, la configuration s’enregistre souvent, mais le premier appel au modèle échoue avec une erreur 404.",
          "**Budibase AI sans `BBAI_LITELLM_KEY`** sur chaque service qui exécute des agents, y compris l’automation worker.",
          "**Accès sortant bloqué** alors que Budibase AI est choisi : ses fonctions ne marchent pas.",
          "**Laisser les secrets générés par défaut sans vérification** en production ; définissez vos propres valeurs."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Confidentialité et limites",
        content: [
          "**L’auto-hébergement ne garde vos données sur votre serveur que si le modèle connecté est local lui aussi ; Budibase AI fait exception et exige un accès sortant vers Budibase.**"
        ],
        items: [
          "Un fournisseur hébergé que vous ajoutez (Anthropic, Google, Mistral, OpenAI, OpenRouter ou Groq) reçoit les prompts et les données envoyés.",
          "La documentation des fonctions d’IA en auto-hébergement dit que Budibase AI exige du HTTPS sortant depuis l’installation vers Budibase Cloud et `budibase.app` ; elle n’indique pas quelles données sont envoyées.",
          "L’éditeur affirme que les agents ne peuvent utiliser que les outils et les données pour lesquels ils ont une autorisation, et qu’une plateforme auto-hébergeable vous laisse le contrôle de la localisation des données lorsque vous choisissez le modèle.",
          "Le fichier Docker Compose du dépôt met `ENABLE_ANALYTICS` à `\"true\"`, et les sources lues ici ne disent pas ce qui est envoyé. Vérifiez ce réglage avant la mise en production.",
          "La page des tarifs présente Community avec un seul espace de travail, un jour de conservation des journaux d’automatisation et sans l’API publique."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Budibase face aux alternatives",
        content: [
          "Ces outils créent aussi des outils internes ou des automatisations sur votre propre serveur."
        ],
        columns: [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        rows: [
          {
            Outil: "Budibase",
            "À choisir si": "Vous voulez une plateforme d’applications internes et d’agents compatible avec les fournisseurs OpenAI",
            Prix: "Offre Community gratuite"
          },
          {
            Outil: "[NocoBase](/fr/power-local-llm/nocobase-review)",
            "À choisir si": "Vous voulez une plateforme no-code pilotée par le modèle de données, avec employés IA et permissions",
            Prix: "Community gratuite, licences payantes"
          },
          {
            Outil: "[ToolJet](/fr/power-local-llm/tooljet-review)",
            "À choisir si": "Vous voulez un créateur d’outils internes avec serveur MCP",
            Prix: "Édition Community gratuite"
          },
          {
            Outil: "[Baserow](/fr/power-local-llm/baserow-review)",
            "À choisir si": "Vous voulez une base de données no-code avec champ IA",
            Prix: "Freemium"
          },
          {
            Outil: "[n8n](/fr/power-local-llm/n8n-review)",
            "À choisir si": "Vous voulez de l’automatisation de workflows plutôt que de la création d’apps",
            Prix: "Freemium"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "Budibase est-il gratuit ?",
            a: "D’après la page des tarifs, l’offre Community s’auto-héberge gratuitement, sans plafond d’utilisateurs, d’applications, d’agents, d’automatisations ni de requêtes, mais elle est limitée à un espace de travail et n’inclut pas Budibase AI. Enterprise et Sovereign sont sur devis, et les offres Cloud hébergées sont payantes après un essai de 14 jours."
          },
          {
            q: "Budibase fonctionne-t-il avec Ollama ?",
            a: "La documentation ne mentionne pas Ollama. Selon l’éditeur, les agents prennent en charge les API compatibles OpenAI, y compris des modèles hébergés localement, et le fournisseur personnalisé accepte une URL d’API de base."
          },
          {
            q: "Quelle licence utilise Budibase ?",
            a: "Le fichier LICENSE indique de considérer Budibase comme sous licence GPLv3 dans l’ensemble, avec des exceptions : fonctions payantes sous Business Source License, certains paquets sous MPL 2.0 et un paquet sous sa propre licence. Selon le fichier, les applications que vous créez ne relèvent pas de la GPL."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: [
          "Budibase convient aux équipes qui veulent une plateforme low-code auto-hébergée pour des applications internes et ajoutent des agents avec un fournisseur de modèles qu’elles configurent, hébergé ou un point d’accès compatible OpenAI à elles.",
          "Les réserves : aucun modèle n’est fourni, Budibase AI exige un accès sortant et n’est pas dans Community, l’éditeur mentionne les modèles locaux sans les documenter pas à pas, et l’offre gratuite a des limites."
        ]
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[GitHub](https://github.com/Budibase/budibase) — README et licence.",
          "[Configuration des agents](https://docs.budibase.com/docs/agents-config) — fournisseurs et fournisseur personnalisé.",
          "[Fonctions d’IA auto-hébergées](https://docs.budibase.com/docs/self-hosted-ai-features) — accès sortant pour Budibase AI.",
          "[Installation Docker](https://docs.budibase.com/docs/docker) — commande de lancement et ressources recommandées.",
          "[Tarifs](https://budibase.com/pricing) — offres et contenu de Community.",
          "[Annonce des agents](https://budibase.com/blog/updates/ai-agents-beta) — agents indépendants du modèle et lancement en bêta."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "À lire aussi",
        items: [
          "[Test de Baserow](/fr/power-local-llm/baserow-review) — base de données no-code auto-hébergée avec champ IA.",
          "[Test de n8n](/fr/power-local-llm/n8n-review) — automatisation de workflows avec nœuds de modèles locaux.",
          "[Annuaire des apps d’IA locale](/fr/directory) — d’autres outils d’IA locale."
        ]
      }
    }
  },
  ja: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-23",
    dateModified: "2026-12-23",
    next_refresh_due: "2027-06-23",
    theme: "Overview & Reference",
    heroImage: "/images/budibase-review-hero-ja.webp",
    title: "Budibaseレビュー：自分のモデルで使える自己ホスト型アプリとAIエージェント",
    seoTitle: "Budibaseレビュー：自分のモデルで動くエージェント",
    intro: "Budibaseは、社内アプリ、自動化、AIエージェントを自分のサーバーで構築できるオープンソースのプラットフォームです。提供元によると、エージェントはローカルで動かすモデルを含め、OpenAI互換のモデルで利用できます。本レビューでは、インストール、ライセンスとプラン、モデルの接続方法、データの流れ、比較候補を扱います。",
    metaDescription: "Budibaseレビュー：社内アプリとAIエージェントを自己ホストし、提供元によるとOpenAI互換の自前モデルを接続できます。導入、ライセンス、プランを解説。",
    twitterDescription: "Budibaseレビュー：提供元によると自前やローカルのモデルでも動く、自己ホスト型の社内アプリとAIエージェント。",
    audience: "自社サーバーで社内ツールとAIエージェントを構築したく、どのモデルの選択肢とデータの流れが文書化されているかを知りたいチームや開発者向けです。",
    readTime: "5分で読める",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "budibase review",
    targetKeywords: [
      "budibase レビュー",
      "budibase セルフホスト",
      "budibase aiエージェント",
      "budibase ローカルllm",
      "オープンソース ローコード"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Budibaseは社内アプリ、自動化、AIエージェントを自己ホストでき、提供元によると、ローカルで動かすものを含むOpenAI互換APIのモデルでエージェントを実行できます。**モデルは同梱されていません。無料のCommunityプランでは自分のAIキーを使います。提供元が運営するBudibase AIはBudibaseへの外向き通信が必要で、Communityには含まれません。",
    quickAnswerTop: {
      ja: {
        question: "Budibaseのエージェントでローカルモデルは使えますか？",
        answer: "カスタムプロバイダー経由で使える可能性があります。ベンダーのエージェント発表では、エージェントはOpenAI互換APIを持つあらゆるLLM（ローカルでホストしたモデルを含む）に対応するとされ、ドキュメントでは`/v1`を含むカスタムAPIベースURLを入力できます。ドキュメントにOllamaの記載はなく、ローカルモデルの手順もありません。追加したクラウドのプロバイダーには、送信したプロンプトが渡ります。",
        bullets: [
          "Communityプランは無料でセルフホストできます。Budibase AIは含まれないため、自分のAIキーを使います。",
          "インストールは`docker run`コマンド1つ、Docker Compose、Kubernetesのいずれかで、デスクトップ版インストーラーはありません。",
          "ドキュメントはプラットフォーム本体に2 CPUコアと6 GBのRAMを推奨しており、ローカルモデルは含まれません。"
        ],
        updatedDate: "2026-12-23"
      }
    },
    toc: [
      {
        label: "クイックアンサー",
        anchor: "quick-answer"
      },
      {
        label: "Budibaseの入手",
        anchor: "get-it"
      },
      {
        label: "概要",
        anchor: "at-a-glance"
      },
      {
        label: "Budibaseのセットアップ",
        anchor: "setup"
      },
      {
        label: "主な機能",
        anchor: "what-is-budibase"
      },
      {
        label: "利用例",
        anchor: "usage"
      },
      {
        label: "エージェントとモデル",
        anchor: "local-setup"
      },
      {
        label: "よくあるミス",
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
            text: "Budibaseは、社内アプリ、自動化、AIエージェントを作るオープンソース基盤です。"
          },
          {
            type: "plain-terms",
            text: "データソースをつなぎ、画面とワークフローを作り、ベンダーによれば権限を与えたツールとデータだけを使うエージェントを追加します。"
          }
        ],
        items: [
          "Docker、Docker Compose、Kubernetesでセルフホストできます。ホスト型の代替はBudibase Cloudです。",
          "エージェントにはConnectionsのAI modelsでモデルを設定します。ホスト型プロバイダーが並び、OpenAI互換エンドポイント用にAPIベースURLを指定するカスタムプロバイダーもあります。",
          "料金ページによれば、Communityにはエージェントビルダーと自分のAIキーの利用が含まれますが、Budibase AIは含まれません。",
          "バージョン4.6.0は2026年12月21日にリリースされました。"
        ],
        callouts: [
          {
            type: "note",
            text: "公式ドキュメント、料金ページ、リポジトリに基づく内容で、Budibaseの実機テストは行っていません。"
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Budibaseの入手",
        content: [
          "**`docker run -d -t --name=budibase -p 10000:80 -v /local/path/data:/data --restart unless-stopped budibase/budibase:latest`を実行し、`/local/path/data`を絶対パスのフォルダーに置き換えます。デフォルトのコマンドでは、アプリはホストのポート10000で提供されます。**"
        ],
        columns: [
          "項目",
          "リンク"
        ],
        rows: [
          {
            "項目": "公式サイト",
            "リンク": "[budibase.com](https://budibase.com)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[GitHubのBudibase](https://github.com/Budibase/budibase)"
          },
          {
            "項目": "ドキュメント",
            "リンク": "[docs.budibase.com](https://docs.budibase.com)"
          },
          {
            "項目": "インストールガイド",
            "リンク": "[docs.budibase.com/docs/docker](https://docs.budibase.com/docs/docker)"
          },
          {
            "項目": "料金",
            "リンク": "[budibase.com/pricing](https://budibase.com/pricing)"
          }
        ],
        note: "Dockerが必要です。ドキュメントにはDocker Composeの手順もあり、READMEにはKubernetes、DigitalOcean、Portainerのガイドが挙げられています。Releasesページに置かれているのはAPI仕様ファイルのみで、デスクトップ版インストーラーはありません。ドキュメントはほとんどの用途で2 CPUコアと6 GBのRAMを推奨しており、ローカルモデルは含まれません。"
      },
      atAGlance: {
        id: "at-a-glance",
        title: "概要",
        columns: [
          "項目",
          "Budibase"
        ],
        rows: [
          {
            "項目": "バージョン",
            Budibase: "4.6.0"
          },
          {
            "項目": "最終更新",
            Budibase: "2026年12月22日"
          },
          {
            "項目": "ライセンス",
            Budibase: "全体はGPL-3.0、パッケージごとにライセンスあり"
          },
          {
            "項目": "対応環境",
            Budibase: "セルフホスト：Docker、Compose、Kubernetes、Cloud版あり"
          },
          {
            "項目": "ローカルモデル",
            Budibase: "OpenAI互換のカスタムプロバイダー（ベンダー説明）"
          },
          {
            "項目": "価格",
            Budibase: "Community無料、EnterpriseとCloudは有料"
          },
          {
            "項目": "開発元",
            Budibase: "Budibase Limited（英国・北アイルランド）"
          }
        ]
      },
      setup: {
        id: "setup",
        title: "Budibaseのセットアップ",
        content: [
          "**コンテナを起動し、安全対策をしてからモデルを接続します。**"
        ],
        numberedItems: [
          "Dockerを入れ、`/local/path/data`を絶対パスのフォルダに置き換えて`docker run -d -t --name=budibase -p 10000:80 -v /local/path/data:/data --restart unless-stopped budibase/budibase:latest`を実行します。",
          "本番利用の前に`JWT_SECRET`、`INTERNAL_API_KEY`、`REDIS_PASSWORD`、CouchDBとMinIOの認証情報などを自分で設定します。Dockerガイドに一覧があります。",
          "`http://localhost:10000`を開き、Workspace Settings、Connections、AI modelsの順に進んでプロバイダーを接続します。",
          "エージェントを作成し、Connect AI Modelを選んで短いプロンプトで動作を確認します。"
        ]
      },
      whatIs: {
        id: "what-is-budibase",
        title: "Budibaseでできること",
        content: [
          "**Budibaseは、自分のデータソースの上に、ビジュアルビルダーで社内アプリ、自動化、AIエージェントを作る基盤です。** READMEでは、エージェント、アプリ、自動化が一緒に動くオープンソースのオペレーション基盤と説明されています。",
          "AI部分はエージェントです。READMEによれば、質問に答えるだけでなく、レコードの作成、承認の振り分け、アプリの更新、チームへの通知ができます。ベンダーの発表では、エージェントは明示的に許可されたツールとデータしか使えないとされ、公開はベータと位置づけられています。",
          "アプリと自動化が基盤の中心でありAIではありません。エージェントとAI機能は追加要素です。ベンダー管理のBudibase AIは、自分のキーを使う方法とは別です。"
        ]
      },
      usage: {
        id: "usage",
        title: "利用例",
        items: [
          "**依頼と承認。**READMEによると、エージェントは社員の依頼を受け付け、承認を回し、チームに通知します。",
          "**レコードとアプリ。**READMEによると、レコードの作成やアプリの更新ができます。",
          "**社内ツール。**AIモデルがなくても、自分のデータソースを使った画面や自動化を作れます。"
        ]
      },
      details: {
        id: "local-setup",
        title: "エージェントとモデルプロバイダー",
        content: [
          "**Workspace Settings、Connections、AI modelsを開いてConnectを押し、プロバイダーを選び、認証情報とモデルを入力してから、エージェント内でそのモデルを選びます。** 一覧にないモデルにはカスタムプロバイダーを選びます。OpenAI互換のエンドポイントでは、APIベースURLにバージョン付きのパス（通常は`/v1`）を含める必要があります。ドキュメントにOllamaの記載はないため、URLとモデル名は自分のサーバー設定に合わせます。"
        ],
        columns: [
          "設定",
          "目的"
        ],
        rows: [
          {
            "設定": "AI models接続",
            "目的": "プロバイダー、認証情報、モデル、表示名"
          },
          {
            "設定": "記載のプロバイダー",
            "目的": "Anthropic、Google、Mistral、OpenAI、OpenRouter、Groq、Budibase AI"
          },
          {
            "設定": "カスタムプロバイダー",
            "目的": "APIベースURL（OpenAI互換なら`/v1`付き）、APIキー、既定のモデル名"
          },
          {
            "設定": "Budibase AI",
            "目的": "ベンダー管理。セルフホストではBudibaseへの外向きHTTPSと`BBAI_LITELLM_KEY`が必要"
          },
          {
            "設定": "Communityプラン",
            "目的": "料金ページ：自分のAIキーを使用、Budibase AIなし"
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくあるミス",
        items: [
          "**ベースURLに`/v1`がない。**ドキュメントによると、設定は保存できても最初のモデル呼び出しが404で失敗することがよくあります。",
          "**Budibase AIを使うのに、自動化ワーカーを含むエージェント実行サービスに`BBAI_LITELLM_KEY`がない。**",
          "**Budibase AIを選んだまま外向き通信を遮断する。**この場合、機能は動きません。",
          "**自動生成された初期値を確認せず本番で使う。**自分の値を設定してください。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "プライバシーと制約",
        content: [
          "**自己ホストでデータが自分のサーバーに留まるのは、接続するモデルもローカルの場合だけです。例外のBudibase AIはBudibaseへの外向き通信が必要です。**"
        ],
        items: [
          "追加したホスト型プロバイダー（Anthropic、Google、Mistral、OpenAI、OpenRouter、Groq）には、送信したプロンプトとデータが渡ります。",
          "セルフホスト向けAI機能のドキュメントによれば、Budibase AIにはインストール環境からBudibase Cloudと`budibase.app`への外向きHTTPSが必要です。どのデータが送られるかは書かれていません。",
          "ベンダーは、エージェントは許可されたツールとデータしか使えず、セルフホスト可能な基盤ならモデルを選ぶ際にデータの所在を自分で管理できると述べています。",
          "リポジトリのDocker Composeファイルは`ENABLE_ANALYTICS`を`\"true\"`に設定しており、今回読んだ資料には送信内容の記載がありません。本番利用の前にこの設定を確認してください。",
          "料金ページでは、Communityはワークスペース1つ、自動化ログの保持1日で、公開APIは利用できないと記載されています。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Budibaseと代替ツールの比較",
        content: [
          "こちらも自社サーバー上で社内ツールや自動化を作れます。"
        ],
        columns: [
          "ツール",
          "向いている場合",
          "価格"
        ],
        rows: [
          {
            "ツール": "Budibase",
            "向いている場合": "OpenAI互換のプロバイダーを使える社内アプリとエージェントの基盤を求める場合",
            "価格": "Communityプラン無料"
          },
          {
            "ツール": "[NocoBase](/ja/power-local-llm/nocobase-review)",
            "向いている場合": "データモデル中心のノーコード基盤で、AI従業員と権限管理を使いたい",
            "価格": "Communityは無料、ライセンスは有料"
          },
          {
            "ツール": "[ToolJet](/ja/power-local-llm/tooljet-review)",
            "向いている場合": "MCPサーバー付きの社内ツールビルダーが欲しい",
            "価格": "Community Editionは無料"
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
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "Budibaseは無料ですか？",
            a: "料金ページによれば、Communityプランはユーザー、アプリ、エージェント、自動化、リクエストの上限なしで無料でセルフホストできますが、ワークスペースは1つに限られ、Budibase AIは含まれません。EnterpriseとSovereignは個別見積もりで、ホスト型のCloudプランは14日間の試用後に有料です。"
          },
          {
            q: "BudibaseはOllamaで動きますか？",
            a: "ドキュメントにOllamaの記載はありません。提供元は、ローカルモデルを含むOpenAI互換APIに対応するとしており、カスタムプロバイダーにはAPIのベースURLを指定できます。"
          },
          {
            q: "Budibaseのライセンスは何ですか？",
            a: "LICENSEファイルには、Budibaseは全体としてGPLv3ライセンスと考えてよいとあり、例外として有料機能はBusiness Source License、一部パッケージはMPL 2.0、1つのパッケージは独自ライセンスです。同ファイルによれば、作成したアプリはGPLの対象外です。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "総評",
        content: [
          "Budibaseは、社内アプリ向けのセルフホスト型ローコード基盤を求め、自分で設定したモデルプロバイダー（ホスト型、または自前のOpenAI互換エンドポイント）でエージェントを追加するチームに向いています。",
          "留意点は、モデルが同梱されないこと、Budibase AIは外向きアクセスが必要でCommunityに含まれないこと、ローカルモデルはベンダーが言及しているものの手順が文書化されていないこと、無料プランに制限があることです。"
        ]
      },
      sources: {
        id: "sources",
        title: "情報源",
        items: [
          "[GitHub](https://github.com/Budibase/budibase) — README、ライセンス。",
          "[エージェント設定](https://docs.budibase.com/docs/agents-config) — プロバイダーとカスタムプロバイダー。",
          "[セルフホストのAI機能](https://docs.budibase.com/docs/self-hosted-ai-features) — Budibase AIの外向きアクセス。",
          "[Dockerインストール](https://docs.budibase.com/docs/docker) — 実行コマンドと推奨リソース。",
          "[料金](https://budibase.com/pricing) — プランとCommunityの内容。",
          "[エージェント発表](https://budibase.com/blog/updates/ai-agents-beta) — モデル非依存のエージェントとベータ公開。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[Baserowレビュー](/ja/power-local-llm/baserow-review) — AIフィールド付きのセルフホスト型ノーコードデータベース。",
          "[n8nレビュー](/ja/power-local-llm/n8n-review) — ローカルモデル用ノードを備えたワークフロー自動化。",
          "[ローカルAIアプリ ディレクトリ](/ja/directory) — そのほかのローカルAIツール。"
        ]
      }
    }
  },
  zh: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-23",
    dateModified: "2026-12-23",
    next_refresh_due: "2027-06-23",
    theme: "Overview & Reference",
    heroImage: "/images/budibase-review-hero-zh.webp",
    title: "Budibase评测：接入自有模型的自托管应用与AI智能体",
    seoTitle: "Budibase评测：用自有模型运行智能体",
    intro: "Budibase 是一个开源平台，可在自己的服务器上构建内部应用、自动化流程和 AI 智能体。厂商称，其智能体可使用任何兼容 OpenAI 的模型，包括本地托管的模型。本评测涵盖安装、许可与套餐、模型接入、数据流向以及可比较的产品。",
    metaDescription: "Budibase评测：自托管内部应用和AI智能体，厂商称可接入自有的OpenAI兼容模型。包含安装、许可、套餐和数据流向说明。",
    twitterDescription: "Budibase评测：自托管的内部应用与AI智能体，厂商称可使用自有或本地模型。",
    audience: "希望在自己的服务器上搭建内部工具和 AI 智能体，并想了解文档中有哪些模型选项和数据流向的团队与开发者。",
    readTime: "阅读约5分钟",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "budibase review",
    targetKeywords: [
      "budibase 评测",
      "budibase 自托管",
      "budibase ai 智能体",
      "budibase 本地大模型",
      "开源低代码平台"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Budibase 可以自托管内部应用、自动化流程和 AI 智能体，厂商称这些智能体能运行在任何提供 OpenAI 兼容 API 的模型上，包括本地托管的模型。**它不附带任何模型。免费的 Community 套餐需使用自己的 AI 密钥；由厂商运营的 Budibase AI 需要对 Budibase 的出站访问，且不包含在 Community 中。",
    quickAnswerTop: {
      zh: {
        question: "Budibase 智能体能使用本地模型吗？",
        answer: "可能可以，通过自定义提供方。厂商的智能体发布文章称，智能体支持任何带 OpenAI 兼容 API 的大模型，包括本地托管的模型；文档允许填写自定义 API 基础 URL，且必须包含 `/v1`。文档没有提到 Ollama，也没有本地模型的操作指南；你添加的云端提供方会收到发送给它的提示词。",
        bullets: [
          "Community 套餐可免费自托管；不含 Budibase AI，需要自带 AI 密钥。",
          "可用一条 `docker run` 命令、Docker Compose 或 Kubernetes 安装；没有桌面安装程序。",
          "文档建议平台本身使用 2 个 CPU 核心和 6 GB 内存，不含任何本地模型。"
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
        label: "获取 Budibase",
        anchor: "get-it"
      },
      {
        label: "一览",
        anchor: "at-a-glance"
      },
      {
        label: "安装与配置 Budibase",
        anchor: "setup"
      },
      {
        label: "功能介绍",
        anchor: "what-is-budibase"
      },
      {
        label: "使用示例",
        anchor: "usage"
      },
      {
        label: "智能体与模型",
        anchor: "local-setup"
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
            text: "Budibase 是用于构建内部应用、自动化和 AI 智能体的开源平台。"
          },
          {
            type: "plain-terms",
            text: "你连接数据源，搭建界面和工作流，并添加智能体；据厂商称，智能体只使用你授权的工具和数据。"
          }
        ],
        items: [
          "可用 Docker、Docker Compose 或 Kubernetes 自托管；托管方案是 Budibase Cloud。",
          "智能体需要在 Connections 的 AI models 中配置模型：列出了托管提供方，另有可填 API 基础 URL 的自定义提供方，用于兼容 OpenAI 的端点。",
          "据定价页，Community 包含智能体构建器和自带 AI 密钥，但不含 Budibase AI。",
          "版本 4.6.0 于 2026年12月21日发布。"
        ],
        callouts: [
          {
            type: "note",
            text: "内容基于官方文档、定价页面和代码仓库；我们没有亲手测试过 Budibase。"
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "获取 Budibase",
        content: [
          "**运行 `docker run -d -t --name=budibase -p 10000:80 -v /local/path/data:/data --restart unless-stopped budibase/budibase:latest`，并把 `/local/path/data` 换成绝对路径的文件夹；默认命令在主机端口 10000 提供应用。**"
        ],
        columns: [
          "项目",
          "链接"
        ],
        rows: [
          {
            "项目": "官网",
            "链接": "[budibase.com](https://budibase.com)"
          },
          {
            "项目": "源代码",
            "链接": "[GitHub 上的 Budibase](https://github.com/Budibase/budibase)"
          },
          {
            "项目": "文档",
            "链接": "[docs.budibase.com](https://docs.budibase.com)"
          },
          {
            "项目": "安装指南",
            "链接": "[docs.budibase.com/docs/docker](https://docs.budibase.com/docs/docker)"
          },
          {
            "项目": "价格",
            "链接": "[budibase.com/pricing](https://budibase.com/pricing)"
          }
        ],
        note: "需要 Docker；文档还介绍了 Docker Compose，README 列出了 Kubernetes、DigitalOcean 和 Portainer 的指南。发布页只有 API 规范文件，因此没有桌面安装程序。文档建议大多数场景使用 2 个 CPU 核心和 6 GB 内存，不含任何本地模型。"
      },
      atAGlance: {
        id: "at-a-glance",
        title: "一览",
        columns: [
          "属性",
          "Budibase"
        ],
        rows: [
          {
            "属性": "版本",
            Budibase: "4.6.0"
          },
          {
            "属性": "最近更新",
            Budibase: "2026年12月22日"
          },
          {
            "属性": "许可证",
            Budibase: "整体为 GPL-3.0；各软件包另有许可证"
          },
          {
            "属性": "平台",
            Budibase: "自托管：Docker、Compose、Kubernetes；另有 Cloud"
          },
          {
            "属性": "本地模型",
            Budibase: "自定义 OpenAI 兼容提供方（据厂商）"
          },
          {
            "属性": "价格",
            Budibase: "Community 免费；Enterprise 和 Cloud 付费"
          },
          {
            "属性": "维护方",
            Budibase: "Budibase Limited（英国北爱尔兰）"
          }
        ]
      },
      setup: {
        id: "setup",
        title: "安装与配置 Budibase",
        content: [
          "**先启动容器并做好安全设置，再接入模型。**"
        ],
        numberedItems: [
          "安装 Docker，将 `/local/path/data` 换成绝对路径文件夹后运行 `docker run -d -t --name=budibase -p 10000:80 -v /local/path/data:/data --restart unless-stopped budibase/budibase:latest`。",
          "正式使用前设置自己的密钥，例如 `JWT_SECRET`、`INTERNAL_API_KEY`、`REDIS_PASSWORD` 以及 CouchDB 和 MinIO 的凭据；Docker 指南中有清单。",
          "打开 `http://localhost:10000`，进入 Workspace Settings、Connections、AI models 并连接提供商。",
          "创建智能体，选择 Connect AI Model，用一条简短提示词测试。"
        ]
      },
      whatIs: {
        id: "what-is-budibase",
        title: "Budibase 能做什么",
        content: [
          "**Budibase 是在你自己的数据源之上，用可视化构建器搭建内部应用、自动化和 AI 智能体的平台。** README 将其描述为让智能体、应用和自动化协同工作的开源运营平台。",
          "AI 部分是智能体：据 README，它们不只是回答问题，还能创建记录、转交审批、更新应用并通知团队。厂商的发布文章称，智能体只能使用被明确授权的工具和数据，并将此次发布称为测试版。",
          "应用和自动化是平台的核心，不属于 AI；智能体和 AI 功能是附加部分。厂商托管的 Budibase AI 与自带密钥的方式是分开的。"
        ]
      },
      usage: {
        id: "usage",
        title: "使用示例",
        items: [
          "**请求与审批。**README 介绍智能体可受理员工请求、流转审批并通知团队。",
          "**记录与应用。**README 称智能体可以创建记录、更新应用。",
          "**内部工具。**即使不接 AI 模型，也能基于自己的数据源搭建界面和自动化流程。"
        ]
      },
      details: {
        id: "local-setup",
        title: "智能体与模型提供方",
        content: [
          "**打开 Workspace Settings、Connections、AI models，点击 Connect，选择提供方，填写凭据和模型，然后在智能体中选择该模型。** 列表中没有的模型请选择自定义提供方；对兼容 OpenAI 的端点，API 基础 URL 必须包含带版本的路径，通常是 `/v1`。文档没有提到 Ollama，因此 URL 和模型名称取决于你自己的服务器设置。"
        ],
        columns: [
          "设置",
          "用途"
        ],
        rows: [
          {
            "设置": "AI models 连接",
            "用途": "提供方、凭据、模型、显示名称"
          },
          {
            "设置": "列出的提供方",
            "用途": "Anthropic、Google、Mistral、OpenAI、OpenRouter、Groq、Budibase AI"
          },
          {
            "设置": "自定义提供方",
            "用途": "API 基础 URL（兼容 OpenAI 时带 `/v1`）、API 密钥、默认模型名称"
          },
          {
            "设置": "Budibase AI",
            "用途": "厂商托管；自托管需出站 HTTPS 访问 Budibase 并设置 `BBAI_LITELLM_KEY`"
          },
          {
            "设置": "Community 套餐",
            "用途": "定价页：自带 AI 密钥，无 Budibase AI"
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        items: [
          "**基础 URL 缺少 `/v1`。**文档指出配置常常能保存，但首次调用模型会返回 404。",
          "**使用 Budibase AI 却没有在所有运行智能体的服务（含自动化 worker）上配置 `BBAI_LITELLM_KEY`。**",
          "**选用 Budibase AI 却阻断出站访问**，相关功能将无法工作。",
          "**未检查自动生成的默认密钥就投入生产**；请设置自己的值。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "隐私与限制",
        content: [
          "**只有当接入的模型也在本地时，自托管才能让数据留在自己的服务器上；例外是 Budibase AI，它需要对 Budibase 的出站访问。**"
        ],
        items: [
          "你添加的托管提供方（Anthropic、Google、Mistral、OpenAI、OpenRouter 或 Groq）会收到发送给它的提示词和数据。",
          "自托管 AI 功能文档称，Budibase AI 需要安装环境向 Budibase Cloud 和 `budibase.app` 发起出站 HTTPS；未说明发送哪些数据。",
          "厂商称智能体只能使用被授权的工具和数据，并称在选择模型时，可自托管的平台让你掌控数据所在位置。",
          "仓库中的 Docker Compose 文件将 `ENABLE_ANALYTICS` 设为 `\"true\"`，而本文所读资料未说明发送哪些内容。正式使用前请检查此设置。",
          "定价页列出的 Community 限制为一个工作区、自动化日志保留一天，且没有公开 API。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Budibase 与替代方案对比",
        content: [
          "这些工具同样可以在你自己的服务器上搭建内部工具或自动化。"
        ],
        columns: [
          "工具",
          "适合场景",
          "价格"
        ],
        rows: [
          {
            "工具": "Budibase",
            "适合场景": "你想要一个接受兼容 OpenAI 的提供方、面向内部应用和智能体的平台",
            "价格": "Community 套餐免费"
          },
          {
            "工具": "[NocoBase](/zh/power-local-llm/nocobase-review)",
            "适合场景": "想要以数据模型为核心、带 AI 员工和权限的无代码平台",
            "价格": "Community 免费，授权付费"
          },
          {
            "工具": "[ToolJet](/zh/power-local-llm/tooljet-review)",
            "适合场景": "想要带 MCP 服务器的内部工具构建器",
            "价格": "Community 版免费"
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
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "Budibase 免费吗？",
            a: "据定价页，Community 套餐可免费自托管，用户、应用、智能体、自动化和请求数量没有上限，但仅限一个工作区，且不含 Budibase AI。Enterprise 和 Sovereign 为定制报价，托管的 Cloud 套餐在 14 天试用后收费。"
          },
          {
            q: "Budibase 能配合 Ollama 使用吗？",
            a: "文档未提及 Ollama。厂商称智能体支持兼容 OpenAI 的 API（包括本地托管模型），自定义提供商可填写 API 基础 URL。"
          },
          {
            q: "Budibase 使用什么许可证？",
            a: "LICENSE 文件称可将 Budibase 整体视为 GPLv3 许可，并有例外：付费功能采用 Business Source License，部分软件包采用 MPL 2.0，另有一个软件包使用自己的许可证。据该文件，你构建的应用不受 GPL 约束。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: [
          "Budibase 适合想要自托管低代码内部应用平台、并愿意用自己配置的模型提供方（托管的，或自建的兼容 OpenAI 端点）添加智能体的团队。",
          "保留意见：不附带模型；Budibase AI 需要出站访问且不含在 Community 中；厂商提到了本地模型，但没有分步文档；免费套餐有限制。"
        ]
      },
      sources: {
        id: "sources",
        title: "来源",
        items: [
          "[GitHub](https://github.com/Budibase/budibase) — README 和许可证。",
          "[智能体配置](https://docs.budibase.com/docs/agents-config) — 提供方与自定义提供方。",
          "[自托管 AI 功能](https://docs.budibase.com/docs/self-hosted-ai-features) — Budibase AI 的出站访问。",
          "[Docker 安装](https://docs.budibase.com/docs/docker) — 运行命令和推荐资源。",
          "[定价](https://budibase.com/pricing) — 套餐及 Community 包含的内容。",
          "[智能体发布文章](https://budibase.com/blog/updates/ai-agents-beta) — 与模型无关的智能体和测试版发布。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
          "[Baserow 评测](/zh/power-local-llm/baserow-review) — 带 AI 字段的自托管无代码数据库。",
          "[n8n 评测](/zh/power-local-llm/n8n-review) — 带本地模型节点的工作流自动化。",
          "[本地 AI 应用目录](/zh/directory) — 更多本地 AI 工具。"
        ]
      }
    }
  },
  pt: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-23",
    dateModified: "2026-12-23",
    next_refresh_due: "2027-06-23",
    theme: "Overview & Reference",
    heroImage: "/images/budibase-review-hero-pt.webp",
    title: "Análise do Budibase: apps e agentes auto-hospedados com seu próprio modelo",
    seoTitle: "Análise do Budibase: agentes próprios, seu modelo",
    intro: "O Budibase é uma plataforma de código aberto para criar aplicativos internos, automações e agentes de IA no seu próprio servidor. Segundo o fornecedor, os agentes funcionam com qualquer modelo compatível com OpenAI, inclusive hospedado localmente. Esta análise cobre instalação, licença e planos, conexão de modelos, fluxo de dados e alternativas.",
    metaDescription: "Análise do Budibase: apps internos e agentes de IA auto-hospedados com seu modelo compatível com OpenAI, segundo o fornecedor. Instalação e licença.",
    twitterDescription: "Análise do Budibase: apps internos e agentes de IA auto-hospedados que, segundo o fornecedor, usam o seu próprio modelo, inclusive local.",
    audience: "Equipes e desenvolvedores que querem criar ferramentas internas e agentes de IA no próprio servidor e precisam saber quais opções de modelo e quais fluxos de dados estão documentados.",
    readTime: "5 min de leitura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "budibase review",
    targetKeywords: [
      "análise budibase",
      "budibase auto-hospedado",
      "budibase agentes de ia",
      "budibase llm local",
      "plataforma low-code open source"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**O Budibase permite auto-hospedar aplicativos internos, automações e agentes de IA e, segundo o fornecedor, rodar esses agentes com qualquer modelo que tenha API compatível com OpenAI, inclusive um local.** Nenhum modelo vem incluído. No plano gratuito Community você usa sua própria chave de IA; o Budibase AI, provedor gerido pela empresa, precisa de acesso de saída ao Budibase e não faz parte do Community.",
    quickAnswerTop: {
      pt: {
        question: "Os agentes do Budibase podem usar um modelo local?",
        answer: "Possivelmente, por meio de um provedor personalizado. O anúncio dos agentes pelo fornecedor diz que eles aceitam qualquer LLM com API compatível com a OpenAI, inclusive modelos hospedados localmente, e a documentação permite informar uma URL base de API própria, que deve incluir `/v1`. A documentação não menciona o Ollama nem traz um passo a passo para modelos locais, e um provedor em nuvem que você adicionar recebe os prompts enviados.",
        bullets: [
          "O plano Community pode ser auto-hospedado de graça; o Budibase AI não está incluído, então você traz sua própria chave de IA.",
          "A instalação usa um único comando `docker run`, Docker Compose ou Kubernetes; não há instalador para desktop.",
          "A documentação recomenda 2 núcleos de CPU e 6 GB de RAM para a plataforma em si, sem contar nenhum modelo local."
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
        label: "Obter o Budibase",
        anchor: "get-it"
      },
      {
        label: "Visão geral",
        anchor: "at-a-glance"
      },
      {
        label: "Instalar e configurar o Budibase",
        anchor: "setup"
      },
      {
        label: "O que ele faz",
        anchor: "what-is-budibase"
      },
      {
        label: "Exemplos de uso",
        anchor: "usage"
      },
      {
        label: "Agentes e modelos",
        anchor: "local-setup"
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
            text: "O Budibase é uma plataforma de código aberto para criar apps internos, automações e agentes de IA."
          },
          {
            type: "plain-terms",
            text: "Você conecta suas fontes de dados, monta telas e fluxos de trabalho e adiciona agentes que, segundo o fornecedor, só usam as ferramentas e os dados para os quais você dá permissão."
          }
        ],
        items: [
          "Auto-hospedagem com Docker, Docker Compose ou Kubernetes; o Budibase Cloud é a alternativa hospedada.",
          "Os agentes precisam de um modelo em Connections, AI models: há provedores hospedados listados e um provedor personalizado com URL base de API para endpoints compatíveis com a OpenAI.",
          "Segundo a página de preços, o Community inclui o construtor de agentes e a chave de IA própria, mas não o Budibase AI.",
          "A versão 4.6.0 foi lançada em 21 de dezembro de 2026."
        ],
        callouts: [
          {
            type: "note",
            text: "Baseado na documentação, na página de preços e no repositório; não testamos o Budibase."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Obter o Budibase",
        content: [
          "**Execute `docker run -d -t --name=budibase -p 10000:80 -v /local/path/data:/data --restart unless-stopped budibase/budibase:latest` e troque `/local/path/data` por uma pasta com caminho absoluto; o comando padrão serve o app na porta 10000 do host.**"
        ],
        columns: [
          "Item",
          "Link"
        ],
        rows: [
          {
            Item: "Site",
            Link: "[budibase.com](https://budibase.com)"
          },
          {
            Item: "Código-fonte",
            Link: "[Budibase no GitHub](https://github.com/Budibase/budibase)"
          },
          {
            Item: "Documentação",
            Link: "[docs.budibase.com](https://docs.budibase.com)"
          },
          {
            Item: "Guia de instalação",
            Link: "[docs.budibase.com/docs/docker](https://docs.budibase.com/docs/docker)"
          },
          {
            Item: "Preços",
            Link: "[budibase.com/pricing](https://budibase.com/pricing)"
          }
        ],
        note: "É preciso ter Docker; a documentação também descreve o Docker Compose e o README lista guias para Kubernetes, DigitalOcean e Portainer. A página de versões traz apenas arquivos de especificação da API, então não há instalador para desktop. A documentação recomenda 2 núcleos de CPU e 6 GB de RAM para a maioria dos usos, sem contar nenhum modelo local."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "Visão geral",
        columns: [
          "Atributo",
          "Budibase"
        ],
        rows: [
          {
            Atributo: "Versão",
            Budibase: "4.6.0"
          },
          {
            Atributo: "Última atualização",
            Budibase: "22 de dezembro de 2026"
          },
          {
            Atributo: "Licença",
            Budibase: "GPL-3.0 no geral; licenças por pacote"
          },
          {
            Atributo: "Plataforma",
            Budibase: "Auto-hospedado: Docker, Compose, Kubernetes; Cloud"
          },
          {
            Atributo: "Modelos locais",
            Budibase: "Provedor próprio compatível com a OpenAI (segundo o fornecedor)"
          },
          {
            Atributo: "Preço",
            Budibase: "Community grátis; Enterprise e Cloud pagos"
          },
          {
            Atributo: "Mantenedor",
            Budibase: "Budibase Limited (Irlanda do Norte, Reino Unido)"
          }
        ]
      },
      setup: {
        id: "setup",
        title: "Instalar e configurar o Budibase",
        content: [
          "**Suba o contêiner, proteja-o e conecte um modelo.**"
        ],
        numberedItems: [
          "Instale o Docker e execute `docker run -d -t --name=budibase -p 10000:80 -v /local/path/data:/data --restart unless-stopped budibase/budibase:latest` trocando `/local/path/data` por um caminho absoluto de pasta.",
          "Antes da produção, defina seus próprios segredos, como `JWT_SECRET`, `INTERNAL_API_KEY`, `REDIS_PASSWORD` e as credenciais do CouchDB e do MinIO; o guia do Docker os lista.",
          "Abra `http://localhost:10000`, vá em Workspace Settings, Connections, AI models e conecte um provedor.",
          "Crie um agente, escolha Connect AI Model e teste com um prompt curto."
        ]
      },
      whatIs: {
        id: "what-is-budibase",
        title: "O que o Budibase faz",
        content: [
          "**O Budibase é uma plataforma para criar apps internos, automações e agentes de IA sobre suas próprias fontes de dados, com um editor visual.** O README o descreve como uma plataforma de operações de código aberto em que agentes, apps e automações trabalham juntos.",
          "Os agentes são a parte de IA: segundo o README, eles não apenas respondem perguntas, mas podem criar registros, encaminhar aprovações, atualizar apps e avisar equipes. O anúncio do fornecedor diz que os agentes só podem usar as ferramentas e os dados explicitamente concedidos e descreve o lançamento como beta.",
          "Apps e automações são o núcleo da plataforma e não são IA; os agentes e os recursos de IA são um acréscimo. O Budibase AI, o provedor gerenciado pelo fornecedor, é separado do caminho com chave própria."
        ]
      },
      usage: {
        id: "usage",
        title: "Exemplos de uso",
        items: [
          "**Pedidos e aprovações.** O README descreve agentes que recebem pedidos de funcionários, encaminham aprovações e avisam as equipes.",
          "**Registros e aplicativos.** Segundo o README, os agentes criam registros e atualizam aplicativos.",
          "**Ferramentas internas.** Dá para criar telas e automações sobre suas fontes de dados sem nenhum modelo de IA."
        ]
      },
      details: {
        id: "local-setup",
        title: "Agentes e provedores de modelos",
        content: [
          "**Abra Workspace Settings, Connections, AI models, clique em Connect, escolha um provedor, informe as credenciais e um modelo e depois selecione esse modelo dentro de um agente.** Para um modelo que não está na lista, escolha um provedor personalizado; em endpoints compatíveis com a OpenAI, a URL base da API deve incluir o caminho com versão, normalmente `/v1`. A documentação não menciona o Ollama, então a URL e o nome do modelo vêm da configuração do seu próprio servidor."
        ],
        columns: [
          "Ajuste",
          "Finalidade"
        ],
        rows: [
          {
            Ajuste: "Conexão «AI models»",
            Finalidade: "Provedor, credenciais, modelo, nome de exibição"
          },
          {
            Ajuste: "Provedores listados",
            Finalidade: "Anthropic, Google, Mistral, OpenAI, OpenRouter, Groq, Budibase AI"
          },
          {
            Ajuste: "Provedor personalizado",
            Finalidade: "URL base da API (com `/v1` se compatível com a OpenAI), chave de API, nome do modelo padrão"
          },
          {
            Ajuste: "Budibase AI",
            Finalidade: "Gerenciado pelo fornecedor; auto-hospedado exige HTTPS de saída para o Budibase e `BBAI_LITELLM_KEY`"
          },
          {
            Ajuste: "Plano Community",
            Finalidade: "Página de preços: chave de IA própria, sem Budibase AI"
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        items: [
          "**URL base sem `/v1`.** Segundo a documentação, a configuração costuma ser salva, mas a primeira chamada ao modelo falha com 404.",
          "**Usar o Budibase AI sem `BBAI_LITELLM_KEY`** em cada serviço que executa agentes, inclusive o automation worker.",
          "**Acesso de saída bloqueado** com o Budibase AI selecionado: os recursos não funcionam.",
          "**Manter sem revisão os segredos gerados por padrão** em produção; defina os seus."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Privacidade e limites",
        content: [
          "**A auto-hospedagem só mantém seus dados no seu servidor se o modelo conectado também for local; o Budibase AI é a exceção e precisa de acesso de saída ao Budibase.**"
        ],
        items: [
          "Um provedor hospedado que você adicionar (Anthropic, Google, Mistral, OpenAI, OpenRouter ou Groq) recebe os prompts e os dados enviados.",
          "A documentação dos recursos de IA auto-hospedados diz que o Budibase AI exige HTTPS de saída da instalação para o Budibase Cloud e `budibase.app`; ela não diz quais dados são enviados.",
          "O fornecedor diz que os agentes só podem usar as ferramentas e os dados para os quais têm permissão e que uma plataforma auto-hospedável deixa você no controle de onde os dados ficam quando escolhe o modelo.",
          "O arquivo Docker Compose do repositório define `ENABLE_ANALYTICS` como `\"true\"`, e as fontes lidas não dizem o que é enviado. Confira essa opção antes do uso em produção.",
          "A página de preços lista o Community com um workspace, um dia de retenção de logs de automação e sem a API pública."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Budibase e alternativas",
        content: [
          "Estas também criam ferramentas internas ou automações no seu próprio servidor."
        ],
        columns: [
          "Ferramenta",
          "Escolha se",
          "Preço"
        ],
        rows: [
          {
            Ferramenta: "Budibase",
            "Escolha se": "Você quer uma plataforma de apps internos e agentes que aceite provedores compatíveis com a OpenAI",
            "Preço": "Plano Community grátis"
          },
          {
            Ferramenta: "[NocoBase](/pt/power-local-llm/nocobase-review)",
            "Escolha se": "Você quer uma plataforma no-code guiada pelo modelo de dados, com funcionários de IA e permissões",
            "Preço": "Community grátis, licenças pagas"
          },
          {
            Ferramenta: "[ToolJet](/pt/power-local-llm/tooljet-review)",
            "Escolha se": "Você quer um construtor de ferramentas internas com servidor MCP",
            "Preço": "Edição Community gratuita"
          },
          {
            Ferramenta: "[Baserow](/pt/power-local-llm/baserow-review)",
            "Escolha se": "Você quer um banco de dados no-code com campo de IA",
            "Preço": "Freemium"
          },
          {
            Ferramenta: "[n8n](/pt/power-local-llm/n8n-review)",
            "Escolha se": "Você quer automação de fluxos em vez de criar apps",
            "Preço": "Freemium"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "O Budibase é gratuito?",
            a: "Segundo a página de preços, o plano Community pode ser auto-hospedado de graça, sem limite de usuários, apps, agentes, automações ou requisições, mas se restringe a um workspace e não inclui o Budibase AI. Enterprise e Sovereign têm preço sob consulta, e os planos Cloud hospedados são pagos após 14 dias de teste."
          },
          {
            q: "O Budibase funciona com o Ollama?",
            a: "A documentação não cita o Ollama. O fornecedor afirma que os agentes aceitam APIs compatíveis com OpenAI, inclusive modelos locais, e o provedor personalizado recebe uma URL base de API."
          },
          {
            q: "Qual licença o Budibase usa?",
            a: "O arquivo LICENSE diz para considerar o Budibase licenciado em GPLv3 no geral, com exceções: recursos pagos sob a Business Source License, alguns pacotes sob MPL 2.0 e um pacote com licença própria. Segundo o arquivo, os apps que você cria não ficam sujeitos à GPL."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: [
          "O Budibase serve para equipes que querem uma plataforma low-code auto-hospedada para apps internos e aceitam adicionar agentes com um provedor de modelos que elas mesmas configuram, hospedado ou um endpoint próprio compatível com a OpenAI.",
          "As ressalvas: nenhum modelo vem incluído, o Budibase AI exige acesso de saída e não está no Community, os modelos locais são citados pelo fornecedor mas não documentados passo a passo, e o plano gratuito tem limites."
        ]
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[GitHub](https://github.com/Budibase/budibase) — README e licença.",
          "[Configuração de agentes](https://docs.budibase.com/docs/agents-config) — provedores e provedor personalizado.",
          "[Recursos de IA auto-hospedados](https://docs.budibase.com/docs/self-hosted-ai-features) — acesso de saída para o Budibase AI.",
          "[Instalação com Docker](https://docs.budibase.com/docs/docker) — comando de execução e recursos recomendados.",
          "[Preços](https://budibase.com/pricing) — planos e o que o Community inclui.",
          "[Anúncio dos agentes](https://budibase.com/blog/updates/ai-agents-beta) — agentes independentes de modelo e lançamento em beta."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leituras relacionadas",
        items: [
          "[Análise do Baserow](/pt/power-local-llm/baserow-review) — banco de dados no-code auto-hospedado com campo de IA.",
          "[Análise do n8n](/pt/power-local-llm/n8n-review) — automação de fluxos com nós de modelos locais.",
          "[Diretório de apps de IA local](/pt/directory) — mais ferramentas de IA local."
        ]
      }
    }
  },
  ar: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-23",
    dateModified: "2026-12-23",
    next_refresh_due: "2027-06-23",
    theme: "Overview & Reference",
    heroImage: "/images/budibase-review-hero-ar.webp",
    title: "مراجعة Budibase: تطبيقات ووكلاء مستضافون ذاتيًا مع نموذجك الخاص",
    seoTitle: "مراجعة Budibase: وكلاء يعملون بنموذجك",
    intro: "Budibase منصة مفتوحة المصدر لبناء التطبيقات الداخلية والأتمتة ووكلاء الذكاء الاصطناعي على خادمك. وبحسب المورّد، يعمل وكلاؤها مع أي نموذج متوافق مع OpenAI، بما في ذلك النماذج المستضافة محليًا. تتناول هذه المراجعة التثبيت والترخيص والخطط وربط النماذج وتدفق البيانات والبدائل.",
    metaDescription: "مراجعة Budibase: استضف تطبيقاتك ووكلاء الذكاء الاصطناعي بنفسك واربط نموذجك المتوافق مع OpenAI بحسب المورّد. التثبيت والترخيص والخطط وتدفق البيانات.",
    twitterDescription: "مراجعة Budibase: تطبيقات ووكلاء ذكاء اصطناعي مستضافون ذاتيًا يعملون بحسب المورّد مع نموذجك الخاص أو المحلي.",
    audience: "الفرق والمطورون الذين يريدون بناء أدوات داخلية ووكلاء ذكاء اصطناعي على خادمهم الخاص ويحتاجون إلى معرفة خيارات النماذج وتدفقات البيانات الموثقة.",
    readTime: "5 دقائق للقراءة",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "budibase review",
    targetKeywords: [
      "مراجعة budibase",
      "budibase استضافة ذاتية",
      "budibase وكلاء الذكاء الاصطناعي",
      "budibase نموذج لغوي محلي",
      "منصة low-code مفتوحة المصدر"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**يتيح Budibase استضافة التطبيقات الداخلية والأتمتة ووكلاء الذكاء الاصطناعي ذاتيًا، وبحسب المورّد يمكن تشغيل هؤلاء الوكلاء على أي نموذج له واجهة API متوافقة مع OpenAI، بما في ذلك نموذج محلي.** لا يأتي معه أي نموذج. في خطة Community المجانية تستخدم مفتاح الذكاء الاصطناعي الخاص بك، أما Budibase AI الذي يديره المورّد فيحتاج إلى اتصال صادر بـ Budibase وليس ضمن Community.",
    quickAnswerTop: {
      ar: {
        question: "هل يستطيع وكلاء Budibase استخدام نموذج محلي؟",
        answer: "ربما، عبر مزوّد مخصص. يقول إعلان الوكلاء من الجهة المطوّرة إن الوكلاء يدعمون أي نموذج لغوي له واجهة متوافقة مع OpenAI، بما في ذلك النماذج المستضافة محليًا، ويتيح التوثيق إدخال عنوان أساسي مخصص للواجهة يجب أن يتضمن `/v1`. لا يذكر التوثيق Ollama ولا يقدّم شرحًا للنماذج المحلية، وأي مزوّد سحابي تضيفه يتلقى المطالبات المرسلة إليه.",
        bullets: [
          "خطة Community مجانية للاستضافة الذاتية؛ Budibase AI غير مشمول، لذا تستخدم مفتاح الذكاء الاصطناعي الخاص بك.",
          "التثبيت بأمر `docker run` واحد أو Docker Compose أو Kubernetes؛ ولا يوجد مثبّت لسطح المكتب.",
          "يوصي التوثيق بنواتين للمعالج و6 غيغابايت من الذاكرة للمنصة نفسها، دون احتساب أي نموذج محلي."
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
        label: "الحصول على Budibase",
        anchor: "get-it"
      },
      {
        label: "لمحة سريعة",
        anchor: "at-a-glance"
      },
      {
        label: "تثبيت Budibase وإعداده",
        anchor: "setup"
      },
      {
        label: "ما الذي يفعله",
        anchor: "what-is-budibase"
      },
      {
        label: "أمثلة على الاستخدام",
        anchor: "usage"
      },
      {
        label: "الوكلاء والنماذج",
        anchor: "local-setup"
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
            text: "Budibase منصة مفتوحة المصدر لبناء التطبيقات الداخلية والأتمتة ووكلاء الذكاء الاصطناعي."
          },
          {
            type: "plain-terms",
            text: "تربط مصادر بياناتك وتبني الشاشات وسير العمل وتضيف وكلاء لا يستخدمون، بحسب الجهة المطوّرة، سوى الأدوات والبيانات التي تمنحهم إذنًا بها."
          }
        ],
        items: [
          "استضافة ذاتية عبر Docker أو Docker Compose أو Kubernetes؛ والبديل المستضاف هو Budibase Cloud.",
          "يحتاج الوكلاء إلى نموذج في Connections ثم AI models: مزوّدون مستضافون مدرجون، إضافة إلى مزوّد مخصص بعنوان أساسي للواجهة لنقاط نهاية متوافقة مع OpenAI.",
          "بحسب صفحة الأسعار، تشمل Community منشئ الوكلاء ومفتاح الذكاء الاصطناعي الخاص بك دون Budibase AI.",
          "صدر الإصدار 4.6.0 في 21 ديسمبر 2026."
        ],
        callouts: [
          {
            type: "note",
            text: "تستند المادة إلى التوثيق وصفحة الأسعار والمستودع؛ ولم نجرّب Budibase بأنفسنا."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "الحصول على Budibase",
        content: [
          "**شغّل `docker run -d -t --name=budibase -p 10000:80 -v /local/path/data:/data --restart unless-stopped budibase/budibase:latest` واستبدل `/local/path/data` بمجلد بمسار مطلق؛ يقدّم الأمر الافتراضي التطبيق على المنفذ 10000 في المضيف.**"
        ],
        columns: [
          "العنصر",
          "الرابط"
        ],
        rows: [
          {
            "العنصر": "الموقع",
            "الرابط": "[budibase.com](https://budibase.com)"
          },
          {
            "العنصر": "الشيفرة المصدرية",
            "الرابط": "[Budibase على GitHub](https://github.com/Budibase/budibase)"
          },
          {
            "العنصر": "الوثائق",
            "الرابط": "[docs.budibase.com](https://docs.budibase.com)"
          },
          {
            "العنصر": "دليل التثبيت",
            "الرابط": "[docs.budibase.com/docs/docker](https://docs.budibase.com/docs/docker)"
          },
          {
            "العنصر": "الأسعار",
            "الرابط": "[budibase.com/pricing](https://budibase.com/pricing)"
          }
        ],
        note: "يلزم Docker؛ ويصف التوثيق أيضًا Docker Compose، ويدرج README أدلة لـ Kubernetes وDigitalOcean وPortainer. تحتوي صفحة الإصدارات على ملفات مواصفات الواجهة البرمجية فقط، لذا لا يوجد مثبّت لسطح المكتب. يوصي التوثيق بنواتين للمعالج و6 غيغابايت من الذاكرة لمعظم الاستخدامات، دون احتساب أي نموذج محلي."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "لمحة سريعة",
        columns: [
          "السمة",
          "Budibase"
        ],
        rows: [
          {
            "السمة": "الإصدار",
            Budibase: "4.6.0"
          },
          {
            "السمة": "آخر تحديث",
            Budibase: "22 ديسمبر 2026"
          },
          {
            "السمة": "الرخصة",
            Budibase: "GPL-3.0 إجمالًا؛ وتراخيص لكل حزمة"
          },
          {
            "السمة": "المنصة",
            Budibase: "استضافة ذاتية: Docker وCompose وKubernetes؛ وCloud"
          },
          {
            "السمة": "النماذج المحلية",
            Budibase: "مزوّد مخصص متوافق مع OpenAI (بحسب الجهة المطوّرة)"
          },
          {
            "السمة": "السعر",
            Budibase: "Community مجانية؛ Enterprise وCloud مدفوعتان"
          },
          {
            "السمة": "الجهة المطوّرة",
            Budibase: "Budibase Limited (أيرلندا الشمالية، المملكة المتحدة)"
          }
        ]
      },
      setup: {
        id: "setup",
        title: "تثبيت Budibase وإعداده",
        content: [
          "**شغّل الحاوية وأمّنها ثم اربط نموذجًا.**"
        ],
        numberedItems: [
          "ثبّت Docker ثم نفّذ `docker run -d -t --name=budibase -p 10000:80 -v /local/path/data:/data --restart unless-stopped budibase/budibase:latest` مع استبدال `/local/path/data` بمسار مجلد مطلق.",
          "قبل الإنتاج عيّن أسرارك الخاصة مثل `JWT_SECRET` و`INTERNAL_API_KEY` و`REDIS_PASSWORD` وبيانات دخول CouchDB وMinIO؛ ودليل Docker يسردها.",
          "افتح `http://localhost:10000` ثم Workspace Settings ثم Connections ثم AI models واربط مزوّدًا.",
          "أنشئ وكيلًا واختر Connect AI Model واختبره بموجّه قصير."
        ]
      },
      whatIs: {
        id: "what-is-budibase",
        title: "ما الذي يفعله Budibase",
        content: [
          "**Budibase منصة لبناء التطبيقات الداخلية والأتمتة ووكلاء الذكاء الاصطناعي فوق مصادر بياناتك الخاصة، بمحرر مرئي.** يصفها README بأنها منصة عمليات مفتوحة المصدر يعمل فيها الوكلاء والتطبيقات والأتمتة معًا.",
          "الوكلاء هم جزء الذكاء الاصطناعي: بحسب README لا يكتفون بالإجابة عن الأسئلة، بل يمكنهم إنشاء السجلات وتوجيه الموافقات وتحديث التطبيقات وإشعار الفرق. ويقول إعلان الجهة المطوّرة إن الوكلاء لا يستخدمون سوى الأدوات والبيانات الممنوحة لهم صراحةً، ويصف الإطلاق بأنه نسخة تجريبية.",
          "التطبيقات والأتمتة هما جوهر المنصة وليسا ذكاءً اصطناعيًا؛ أما الوكلاء وميزات الذكاء الاصطناعي فهي إضافة. وBudibase AI، المزوّد الذي تديره الجهة المطوّرة، منفصل عن مسار المفتاح الخاص بك."
        ]
      },
      usage: {
        id: "usage",
        title: "أمثلة على الاستخدام",
        items: [
          "**الطلبات والموافقات.** يصف ملف README وكلاء يستقبلون طلبات الموظفين ويمررون الموافقات ويُعلمون الفرق.",
          "**السجلات والتطبيقات.** بحسب README يمكن للوكلاء إنشاء السجلات وتحديث التطبيقات.",
          "**أدوات داخلية.** يمكنك بناء شاشات وأتمتة فوق مصادر بياناتك دون أي نموذج ذكاء اصطناعي."
        ]
      },
      details: {
        id: "local-setup",
        title: "الوكلاء ومزوّدو النماذج",
        content: [
          "**افتح Workspace Settings ثم Connections ثم AI models، وانقر Connect، واختر مزوّدًا، وأدخل بيانات الاعتماد والنموذج، ثم اختر هذا النموذج داخل وكيل.** للنموذج غير المدرج اختر مزوّدًا مخصصًا؛ وفي نقاط النهاية المتوافقة مع OpenAI يجب أن يتضمن العنوان الأساسي للواجهة المسار ذا الإصدار، وهو عادةً `/v1`. لا يذكر التوثيق Ollama، لذا يأتي العنوان واسم النموذج من إعداد خادمك."
        ],
        columns: [
          "الإعداد",
          "الغرض"
        ],
        rows: [
          {
            "الإعداد": "اتصال «AI models»",
            "الغرض": "المزوّد وبيانات الاعتماد والنموذج واسم العرض"
          },
          {
            "الإعداد": "المزوّدون المدرجون",
            "الغرض": "Anthropic وGoogle وMistral وOpenAI وOpenRouter وGroq وBudibase AI"
          },
          {
            "الإعداد": "مزوّد مخصص",
            "الغرض": "العنوان الأساسي للواجهة (مع `/v1` للمتوافق مع OpenAI) ومفتاح الواجهة واسم النموذج الافتراضي"
          },
          {
            "الإعداد": "Budibase AI",
            "الغرض": "تديره الجهة المطوّرة؛ في الاستضافة الذاتية يلزم HTTPS صادر نحو Budibase و`BBAI_LITELLM_KEY`"
          },
          {
            "الإعداد": "خطة Community",
            "الغرض": "صفحة الأسعار: مفتاح ذكاء اصطناعي خاص بك، دون Budibase AI"
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        items: [
          "**عنوان أساسي بلا `/v1`.** بحسب التوثيق غالبًا يُحفظ الإعداد لكن أول استدعاء للنموذج يفشل بخطأ 404.",
          "**استخدام Budibase AI دون `BBAI_LITELLM_KEY`** في كل خدمة تشغّل الوكلاء، بما فيها عامل الأتمتة.",
          "**حجب الاتصال الصادر** مع اختيار Budibase AI: عندها لا تعمل ميزاته.",
          "**ترك الأسرار المولّدة افتراضيًا دون مراجعة** في الإنتاج؛ عيّن قيمك الخاصة."
        ]
      },
      privacy: {
        id: "privacy",
        title: "الخصوصية والقيود",
        content: [
          "**لا تبقي الاستضافة الذاتية بياناتك على خادمك إلا إذا كان النموذج المربوط محليًا أيضًا؛ والاستثناء Budibase AI الذي يحتاج إلى اتصال صادر بـ Budibase.**"
        ],
        items: [
          "أي مزوّد مستضاف تضيفه (Anthropic أو Google أو Mistral أو OpenAI أو OpenRouter أو Groq) يتلقى المطالبات والبيانات المرسلة إليه.",
          "يقول توثيق ميزات الذكاء الاصطناعي في الاستضافة الذاتية إن Budibase AI يحتاج إلى HTTPS صادر من التثبيت نحو Budibase Cloud و`budibase.app`؛ ولا يذكر ما البيانات المرسلة.",
          "تقول الجهة المطوّرة إن الوكلاء لا يستخدمون سوى الأدوات والبيانات المأذون بها، وإن المنصة القابلة للاستضافة الذاتية تتيح لك التحكم في مكان البيانات عند اختيار النموذج.",
          "يضبط ملف Docker Compose في المستودع المتغير `ENABLE_ANALYTICS` على `\"true\"`، ولا تذكر المصادر المقروءة ما الذي يُرسل. راجع هذا الإعداد قبل الاستخدام الإنتاجي.",
          "تدرج صفحة الأسعار خطة Community بمساحة عمل واحدة وبالاحتفاظ بسجلات الأتمتة يومًا واحدًا ودون واجهة برمجية عامة."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Budibase مقابل البدائل",
        content: [
          "هذه الأدوات أيضًا تبني أدوات داخلية أو أتمتة على خادمك الخاص."
        ],
        columns: [
          "الأداة",
          "اخترها عندما",
          "السعر"
        ],
        rows: [
          {
            "الأداة": "Budibase",
            "اخترها عندما": "تريد منصة تطبيقات داخلية ووكلاء تقبل مزوّدين متوافقين مع OpenAI",
            "السعر": "خطة Community مجانية"
          },
          {
            "الأداة": "[NocoBase](/ar/power-local-llm/nocobase-review)",
            "اخترها عندما": "تريد منصة بلا كود قائمة على نموذج البيانات مع موظفي ذكاء اصطناعي وصلاحيات",
            "السعر": "Community مجاني وتراخيص مدفوعة"
          },
          {
            "الأداة": "[ToolJet](/ar/power-local-llm/tooljet-review)",
            "اخترها عندما": "تريد أداة لبناء الأدوات الداخلية مع خادم MCP",
            "السعر": "إصدار Community مجاني"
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
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل Budibase مجاني؟",
            a: "بحسب صفحة الأسعار، يمكن استضافة خطة Community ذاتيًا مجانًا دون حد للمستخدمين أو التطبيقات أو الوكلاء أو الأتمتة أو الطلبات، لكنها محدودة بمساحة عمل واحدة ولا تتضمن Budibase AI. أما Enterprise وSovereign فبأسعار مخصصة، وخطط Cloud المستضافة مدفوعة بعد تجربة مدتها 14 يومًا."
          },
          {
            q: "هل يعمل Budibase مع Ollama؟",
            a: "لا يذكر التوثيق Ollama. يقول المورّد إن الوكلاء يدعمون واجهات API المتوافقة مع OpenAI، بما فيها النماذج المحلية، ويقبل المزوّد المخصص عنوان API أساسيًا."
          },
          {
            q: "ما الترخيص الذي يستخدمه Budibase؟",
            a: "يقول ملف LICENSE إنه يمكن اعتبار Budibase مرخصًا بـ GPLv3 إجمالًا، مع استثناءات: الميزات المدفوعة بترخيص Business Source License، وبعض الحزم بترخيص MPL 2.0، وحزمة واحدة بترخيصها الخاص. وبحسب الملف لا تخضع التطبيقات التي تبنيها لـ GPL."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: [
          "يناسب Budibase الفرق التي تريد منصة low-code مستضافة ذاتيًا للتطبيقات الداخلية وتقبل إضافة وكلاء بمزوّد نماذج تضبطه بنفسها، مستضاف أو نقطة نهاية خاصة متوافقة مع OpenAI.",
          "التحفظات: لا يتضمن أي نموذج، وBudibase AI يحتاج إلى اتصال صادر وليس في Community، وتذكر الجهة المطوّرة النماذج المحلية دون توثيقها خطوة بخطوة، وللخطة المجانية حدود."
        ]
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[GitHub](https://github.com/Budibase/budibase) — README والترخيص.",
          "[إعداد الوكلاء](https://docs.budibase.com/docs/agents-config) — المزوّدون والمزوّد المخصص.",
          "[ميزات الذكاء الاصطناعي المستضافة ذاتيًا](https://docs.budibase.com/docs/self-hosted-ai-features) — الاتصال الصادر لـ Budibase AI.",
          "[التثبيت عبر Docker](https://docs.budibase.com/docs/docker) — أمر التشغيل والموارد الموصى بها.",
          "[الأسعار](https://budibase.com/pricing) — الخطط وما تشمله Community.",
          "[إعلان الوكلاء](https://budibase.com/blog/updates/ai-agents-beta) — وكلاء لا يرتبطون بنموذج معيّن وإطلاق تجريبي."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[مراجعة Baserow](/ar/power-local-llm/baserow-review) — قاعدة بيانات بلا كود مستضافة ذاتيًا مع حقل ذكاء اصطناعي.",
          "[مراجعة n8n](/ar/power-local-llm/n8n-review) — أتمتة سير العمل مع عقد للنماذج المحلية.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — مزيد من أدوات الذكاء الاصطناعي المحلي."
        ]
      }
    }
  },
  ko: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-23",
    dateModified: "2026-12-23",
    next_refresh_due: "2027-06-23",
    theme: "Overview & Reference",
    heroImage: "/images/budibase-review-hero-ko.webp",
    title: "Budibase 리뷰: 내 모델로 쓰는 셀프 호스팅 앱과 AI 에이전트",
    seoTitle: "Budibase 리뷰: 내 모델로 돌리는 에이전트",
    intro: "Budibase는 사내 앱, 자동화, AI 에이전트를 자체 서버에서 만드는 오픈소스 플랫폼입니다. 공급사에 따르면 에이전트는 로컬 호스팅 모델을 포함해 OpenAI 호환 모델이면 사용할 수 있습니다. 이 리뷰는 설치, 라이선스와 요금제, 모델 연결, 데이터 흐름, 비교 대상을 다룹니다.",
    metaDescription: "Budibase 리뷰: 사내 앱과 AI 에이전트를 셀프 호스팅하고, 공급사에 따르면 OpenAI 호환 자체 모델을 연결할 수 있습니다. 설치, 라이선스, 요금제 안내.",
    twitterDescription: "Budibase 리뷰: 공급사에 따르면 자체 모델이나 로컬 모델로도 동작하는 셀프 호스팅 사내 앱과 AI 에이전트.",
    audience: "자체 서버에서 사내 도구와 AI 에이전트를 만들고 싶으며, 어떤 모델 옵션과 데이터 흐름이 문서화되어 있는지 알아야 하는 팀과 개발자를 위한 글입니다.",
    readTime: "5분 읽기",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "budibase review",
    targetKeywords: [
      "budibase 리뷰",
      "budibase 셀프 호스팅",
      "budibase ai 에이전트",
      "budibase 로컬 llm",
      "오픈소스 로우코드 플랫폼"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Budibase는 사내 앱, 자동화, AI 에이전트를 셀프 호스팅할 수 있으며, 공급사에 따르면 로컬 호스팅 모델을 포함해 OpenAI 호환 API를 가진 모델로 에이전트를 실행할 수 있습니다.** 모델은 포함되어 있지 않습니다. 무료 Community 요금제에서는 자신의 AI 키를 사용하며, 공급사가 운영하는 Budibase AI는 Budibase로의 외부 통신이 필요하고 Community에는 포함되지 않습니다.",
    quickAnswerTop: {
      ko: {
        question: "Budibase 에이전트는 로컬 모델을 사용할 수 있나요?",
        answer: "사용자 지정 제공자를 통해 가능할 수 있습니다. 개발사의 에이전트 발표는 에이전트가 로컬 호스팅 모델을 포함해 OpenAI 호환 API를 갖춘 모든 LLM을 지원한다고 밝히며, 문서에서는 `/v1`을 포함해야 하는 사용자 지정 API 기본 URL을 입력할 수 있습니다. 문서에는 Ollama 언급이나 로컬 모델 안내가 없으며, 추가한 클라우드 제공자는 전송된 프롬프트를 받습니다.",
        bullets: [
          "Community 요금제는 무료로 셀프 호스팅할 수 있으며 Budibase AI는 포함되지 않으므로 자체 AI 키를 사용합니다.",
          "`docker run` 명령 하나, Docker Compose, Kubernetes로 설치하며 데스크톱 설치 프로그램은 없습니다.",
          "문서는 플랫폼 자체에 2 CPU 코어와 6 GB RAM을 권장하며 로컬 모델은 포함되지 않습니다."
        ],
        updatedDate: "2026-12-23"
      }
    },
    toc: [
      {
        label: "빠른 답변",
        anchor: "quick-answer"
      },
      {
        label: "Budibase 받기",
        anchor: "get-it"
      },
      {
        label: "한눈에 보기",
        anchor: "at-a-glance"
      },
      {
        label: "Budibase 설치와 설정",
        anchor: "setup"
      },
      {
        label: "주요 기능",
        anchor: "what-is-budibase"
      },
      {
        label: "사용 예",
        anchor: "usage"
      },
      {
        label: "에이전트와 모델",
        anchor: "local-setup"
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
            text: "Budibase는 사내 앱, 자동화, AI 에이전트를 만드는 오픈소스 플랫폼입니다."
          },
          {
            type: "plain-terms",
            text: "데이터 소스를 연결하고 화면과 워크플로를 만든 뒤, 개발사에 따르면 권한을 부여한 도구와 데이터만 사용하는 에이전트를 추가합니다."
          }
        ],
        items: [
          "Docker, Docker Compose, Kubernetes로 셀프 호스팅할 수 있으며 호스팅형 대안은 Budibase Cloud입니다.",
          "에이전트에는 Connections의 AI models에서 모델을 설정해야 합니다. 호스팅 제공자가 나열되어 있고, OpenAI 호환 엔드포인트를 위한 API 기본 URL을 지정하는 사용자 지정 제공자도 있습니다.",
          "요금 페이지에 따르면 Community에는 에이전트 빌더와 자체 AI 키 사용이 포함되지만 Budibase AI는 포함되지 않습니다.",
          "버전 4.6.0은 2026년 12월 21일에 출시되었습니다."
        ],
        callouts: [
          {
            type: "note",
            text: "문서, 요금 페이지, 저장소를 바탕으로 했으며 Budibase를 직접 테스트하지는 않았습니다."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Budibase 받기",
        content: [
          "**`docker run -d -t --name=budibase -p 10000:80 -v /local/path/data:/data --restart unless-stopped budibase/budibase:latest`를 실행하고 `/local/path/data`를 절대 경로 폴더로 바꾸십시오. 기본 명령은 호스트의 10000번 포트에서 앱을 제공합니다.**"
        ],
        columns: [
          "항목",
          "링크"
        ],
        rows: [
          {
            "항목": "웹사이트",
            "링크": "[budibase.com](https://budibase.com)"
          },
          {
            "항목": "소스 코드",
            "링크": "[GitHub의 Budibase](https://github.com/Budibase/budibase)"
          },
          {
            "항목": "문서",
            "링크": "[docs.budibase.com](https://docs.budibase.com)"
          },
          {
            "항목": "설치 가이드",
            "링크": "[docs.budibase.com/docs/docker](https://docs.budibase.com/docs/docker)"
          },
          {
            "항목": "요금",
            "링크": "[budibase.com/pricing](https://budibase.com/pricing)"
          }
        ],
        note: "Docker가 필요합니다. 문서에는 Docker Compose도 설명되어 있고 README에는 Kubernetes, DigitalOcean, Portainer 가이드가 나열되어 있습니다. Releases 페이지에는 API 사양 파일만 있어 데스크톱 설치 프로그램은 없습니다. 문서는 대부분의 경우 2 CPU 코어와 6 GB RAM을 권장하며 로컬 모델은 포함되지 않습니다."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "한눈에 보기",
        columns: [
          "항목",
          "Budibase"
        ],
        rows: [
          {
            "항목": "버전",
            Budibase: "4.6.0"
          },
          {
            "항목": "마지막 업데이트",
            Budibase: "2026년 12월 22일"
          },
          {
            "항목": "라이선스",
            Budibase: "전체 GPL-3.0, 패키지별 라이선스"
          },
          {
            "항목": "플랫폼",
            Budibase: "셀프 호스팅: Docker, Compose, Kubernetes, Cloud 제공"
          },
          {
            "항목": "로컬 모델",
            Budibase: "OpenAI 호환 사용자 지정 제공자(개발사 설명)"
          },
          {
            "항목": "가격",
            Budibase: "Community 무료, Enterprise·Cloud 유료"
          },
          {
            "항목": "개발 주체",
            Budibase: "Budibase Limited(영국 북아일랜드)"
          }
        ]
      },
      setup: {
        id: "setup",
        title: "Budibase 설치와 설정",
        content: [
          "**컨테이너를 실행하고 보안 설정을 한 뒤 모델을 연결합니다.**"
        ],
        numberedItems: [
          "Docker를 설치하고 `/local/path/data`를 절대 경로 폴더로 바꿔 `docker run -d -t --name=budibase -p 10000:80 -v /local/path/data:/data --restart unless-stopped budibase/budibase:latest` 명령을 실행합니다.",
          "운영 전에 `JWT_SECRET`, `INTERNAL_API_KEY`, `REDIS_PASSWORD`, CouchDB와 MinIO 자격 증명 등 자체 비밀 값을 설정합니다. Docker 가이드에 목록이 있습니다.",
          "`http://localhost:10000`을 열고 Workspace Settings, Connections, AI models에서 제공자를 연결합니다.",
          "에이전트를 만들고 Connect AI Model을 선택한 뒤 짧은 프롬프트로 확인합니다."
        ]
      },
      whatIs: {
        id: "what-is-budibase",
        title: "Budibase가 하는 일",
        content: [
          "**Budibase는 자체 데이터 소스 위에 시각적 빌더로 사내 앱, 자동화, AI 에이전트를 만드는 플랫폼입니다.** README는 에이전트, 앱, 자동화가 함께 동작하는 오픈소스 운영 플랫폼이라고 설명합니다.",
          "AI 부분은 에이전트입니다. README에 따르면 질문에 답하는 데 그치지 않고 레코드 생성, 승인 전달, 앱 업데이트, 팀 알림을 할 수 있습니다. 개발사 발표는 에이전트가 명시적으로 허용된 도구와 데이터만 사용할 수 있다고 하며, 출시를 베타로 설명합니다.",
          "앱과 자동화가 플랫폼의 핵심이며 AI가 아닙니다. 에이전트와 AI 기능은 추가 요소입니다. 개발사가 관리하는 Budibase AI는 자체 키를 사용하는 방식과 별개입니다."
        ]
      },
      usage: {
        id: "usage",
        title: "사용 예",
        items: [
          "**요청과 승인.** README에 따르면 에이전트는 직원 요청을 받고 승인을 전달하며 팀에 알립니다.",
          "**레코드와 앱.** README에 따르면 에이전트는 레코드를 만들고 앱을 갱신할 수 있습니다.",
          "**사내 도구.** AI 모델 없이도 자체 데이터 소스로 화면과 자동화를 만들 수 있습니다."
        ]
      },
      details: {
        id: "local-setup",
        title: "에이전트와 모델 제공자",
        content: [
          "**Workspace Settings, Connections, AI models를 열고 Connect를 눌러 제공자를 선택하고 자격 증명과 모델을 입력한 뒤, 에이전트 안에서 해당 모델을 선택합니다.** 목록에 없는 모델에는 사용자 지정 제공자를 선택합니다. OpenAI 호환 엔드포인트에서는 API 기본 URL에 버전이 붙은 경로(보통 `/v1`)가 포함되어야 합니다. 문서에 Ollama 언급이 없으므로 URL과 모델 이름은 자체 서버 설정에 따릅니다."
        ],
        columns: [
          "설정",
          "용도"
        ],
        rows: [
          {
            "설정": "AI models 연결",
            "용도": "제공자, 자격 증명, 모델, 표시 이름"
          },
          {
            "설정": "나열된 제공자",
            "용도": "Anthropic, Google, Mistral, OpenAI, OpenRouter, Groq, Budibase AI"
          },
          {
            "설정": "사용자 지정 제공자",
            "용도": "API 기본 URL(OpenAI 호환이면 `/v1` 포함), API 키, 기본 모델 이름"
          },
          {
            "설정": "Budibase AI",
            "용도": "개발사 관리형. 셀프 호스팅에서는 Budibase로의 외부 HTTPS와 `BBAI_LITELLM_KEY` 필요"
          },
          {
            "설정": "Community 요금제",
            "용도": "요금 페이지: 자체 AI 키 사용, Budibase AI 없음"
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "흔한 실수",
        items: [
          "**`/v1`이 없는 기본 URL.** 문서에 따르면 설정은 저장되지만 첫 모델 호출이 404로 실패하는 경우가 많습니다.",
          "**Budibase AI를 쓰면서 자동화 워커를 포함해 에이전트를 실행하는 모든 서비스에 `BBAI_LITELLM_KEY`를 두지 않는 것.**",
          "**Budibase AI를 선택하고 외부 통신을 차단하는 것.** 이 경우 기능이 동작하지 않습니다.",
          "**자동 생성된 기본값을 검토하지 않고 운영에 쓰는 것.** 직접 값을 설정하세요."
        ]
      },
      privacy: {
        id: "privacy",
        title: "개인정보와 제약",
        content: [
          "**연결하는 모델도 로컬일 때에만 셀프 호스팅으로 데이터가 자체 서버에 남습니다. 예외인 Budibase AI는 Budibase로의 외부 통신이 필요합니다.**"
        ],
        items: [
          "추가한 호스팅 제공자(Anthropic, Google, Mistral, OpenAI, OpenRouter, Groq)는 전송된 프롬프트와 데이터를 받습니다.",
          "셀프 호스팅 AI 기능 문서에 따르면 Budibase AI는 설치 환경에서 Budibase Cloud와 `budibase.app`으로 나가는 HTTPS가 필요합니다. 어떤 데이터가 전송되는지는 적혀 있지 않습니다.",
          "개발사는 에이전트가 권한이 부여된 도구와 데이터만 사용할 수 있고, 셀프 호스팅 가능한 플랫폼에서는 모델을 선택할 때 데이터 위치를 직접 통제할 수 있다고 말합니다.",
          "저장소의 Docker Compose 파일은 `ENABLE_ANALYTICS`를 `\"true\"`로 설정하며, 확인한 자료에는 무엇이 전송되는지 나와 있지 않습니다. 운영 전에 이 설정을 확인하세요.",
          "요금 페이지에는 Community가 워크스페이스 1개, 자동화 로그 보관 1일이며 공개 API가 없는 것으로 나와 있습니다."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Budibase와 대안 비교",
        content: [
          "이 도구들도 자체 서버에서 사내 도구나 자동화를 만들 수 있습니다."
        ],
        columns: [
          "도구",
          "이럴 때 선택",
          "가격"
        ],
        rows: [
          {
            "도구": "Budibase",
            "이럴 때 선택": "OpenAI 호환 제공자를 받아들이는 사내 앱·에이전트 플랫폼이 필요할 때",
            "가격": "Community 요금제 무료"
          },
          {
            "도구": "[NocoBase](/ko/power-local-llm/nocobase-review)",
            "이럴 때 선택": "AI 직원과 권한 관리를 갖춘 데이터 모델 중심 노코드 플랫폼이 필요할 때",
            "가격": "Community 무료, 라이선스 유료"
          },
          {
            "도구": "[ToolJet](/ko/power-local-llm/tooljet-review)",
            "이럴 때 선택": "MCP 서버가 있는 사내 도구 빌더가 필요할 때",
            "가격": "Community 에디션 무료"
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
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "Budibase는 무료인가요?",
            a: "요금 페이지에 따르면 Community 요금제는 사용자, 앱, 에이전트, 자동화, 요청 수 제한 없이 무료로 셀프 호스팅할 수 있지만 워크스페이스가 1개로 제한되고 Budibase AI는 없습니다. Enterprise와 Sovereign은 맞춤 견적이며, 호스팅형 Cloud 요금제는 14일 체험 후 유료입니다."
          },
          {
            q: "Budibase는 Ollama와 함께 쓸 수 있나요?",
            a: "문서에는 Ollama 언급이 없습니다. 공급사는 에이전트가 로컬 호스팅 모델을 포함한 OpenAI 호환 API를 지원한다고 하며, 사용자 지정 제공자에는 API 기본 URL을 입력합니다."
          },
          {
            q: "Budibase는 어떤 라이선스를 쓰나요?",
            a: "LICENSE 파일은 Budibase를 전체적으로 GPLv3 라이선스로 보면 된다고 하며 예외가 있습니다. 유료 기능은 Business Source License, 일부 패키지는 MPL 2.0, 한 패키지는 자체 라이선스입니다. 해당 파일에 따르면 직접 만든 앱은 GPL 대상이 아닙니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "총평",
        content: [
          "Budibase는 사내 앱용 셀프 호스팅 로우코드 플랫폼을 원하고, 직접 설정한 모델 제공자(호스팅형 또는 자체 OpenAI 호환 엔드포인트)로 에이전트를 추가하려는 팀에 적합합니다.",
          "유의할 점은 모델이 포함되지 않는다는 것, Budibase AI는 외부 연결이 필요하고 Community에 없다는 것, 개발사가 로컬 모델을 언급하지만 단계별 문서는 없다는 것, 무료 요금제에 제한이 있다는 것입니다."
        ]
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[GitHub](https://github.com/Budibase/budibase) — README와 라이선스.",
          "[에이전트 설정](https://docs.budibase.com/docs/agents-config) — 제공자와 사용자 지정 제공자.",
          "[셀프 호스팅 AI 기능](https://docs.budibase.com/docs/self-hosted-ai-features) — Budibase AI의 외부 연결.",
          "[Docker 설치](https://docs.budibase.com/docs/docker) — 실행 명령과 권장 리소스.",
          "[요금](https://budibase.com/pricing) — 요금제와 Community 포함 내용.",
          "[에이전트 발표](https://budibase.com/blog/updates/ai-agents-beta) — 모델에 구애받지 않는 에이전트와 베타 출시."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "관련 글",
        items: [
          "[Baserow 리뷰](/ko/power-local-llm/baserow-review) — AI 필드가 있는 셀프 호스팅 노코드 데이터베이스.",
          "[n8n 리뷰](/ko/power-local-llm/n8n-review) — 로컬 모델 노드를 갖춘 워크플로 자동화.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  }
}
