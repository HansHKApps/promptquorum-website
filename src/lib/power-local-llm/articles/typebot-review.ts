// Typebot Review: self-hostable visual chatbot and form builder; AI angle = AI provider blocks (OpenAI with an optional Base URL, Anthropic, Mistral, Groq, DeepSeek, Perplexity, ElevenLabs)
// Slug: typebot-review
// Facts read 2026-12-23 from typebot.com (home, pricing, privacy policy, terms), docs.typebot.com (self-hosting Docker guide, OpenAI block), the GitHub repo and API
// (baptisteArno/typebot.io: FSL-1.1-Apache-2.0, release v3.19.1 published 2026-10-20, last push 2026-12-22, forge block sources packages/forge/blocks/*).
// Not hands-on tested; no local model was connected. Stale-project warning is OFF (repo updated 2026-12-22). HQ flag unset (not clear from the policy pages).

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
    heroImage: "/images/typebot-review-hero-en.webp",
    title: "Typebot Review: Self-Hosted Visual Chatbot and Form Builder",
    seoTitle: "Typebot.io Review: Self-Hosted Visual Chatbot Builder",
    intro: "Typebot is a visual builder for chatbots and forms that you can run on your own server with Docker. Its AI features are blocks that call a model provider you connect. This review covers setup, requirements, AI blocks, licence and alternatives.",
    metaDescription: "Typebot lets you drag blocks into chatbots and forms and self-host them with Docker, with AI blocks for OpenAI, Anthropic, Mistral and more.",
    twitterDescription: "Typebot review: drag-and-drop chatbot and form builder you can self-host with Docker, with AI blocks that use your own provider keys.",
    audience: "Builders who want a self-hosted chatbot or form tool and need to know how its AI blocks connect to models.",
    readTime: "5 min read",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "typebot review",
    targetKeywords: [
      "typebot review",
      "typebot self hosted",
      "typebot openai base url",
      "typebot ai",
      "self hosted chatbot builder"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Typebot lets you build chatbots and forms by dragging blocks into a flow, and you can host the builder and the bots on your own server with Docker.** Its AI blocks call providers such as OpenAI, Anthropic and Mistral with your own keys. A hosted service with a free plan also exists.",
    quickAnswerTop: {
      en: {
        question: "What is Typebot good for?",
        answer: "Typebot is good for building chatbots and forms visually and keeping flows and results on your own server: you design in the builder and publish through a popup, chat bubble, embed or custom domain.",
        bullets: [
          "Self-hosting needs Docker, a Postgres database and at least one sign-in method.",
          "AI blocks cover OpenAI, Anthropic, Mistral, Groq, DeepSeek and more; the docs do not name Ollama.",
          "The licence is the Functional Source License, which is source-available rather than OSI open source."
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
        label: "Get Typebot",
        anchor: "get-it"
      },
      {
        label: "At a Glance",
        anchor: "at-a-glance"
      },
      {
        label: "What It Does",
        anchor: "what-is-typebot"
      },
      {
        label: "How to Set Up Typebot with Docker",
        anchor: "setup"
      },
      {
        label: "Server Requirements",
        anchor: "hardware-requirements"
      },
      {
        label: "AI Blocks and Model Options",
        anchor: "local-ai-tools"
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
            text: "Typebot is a visual builder where you drag blocks into a flow to make a chatbot or form."
          },
          {
            type: "plain-terms",
            text: "You can use the hosted service or run the builder and the viewer on your own server, and add AI blocks that call a model provider with your credentials."
          }
        ],
        items: [
          "Typebot builds chatbots and forms from blocks in a visual editor.",
          "AI blocks include OpenAI, Anthropic, Mistral, Groq, DeepSeek, Perplexity and ElevenLabs.",
          "The OpenAI credentials accept an optional base URL, and the docs mention an OpenAI-compatible server for speech output.",
          "The license is FSL-1.1-Apache-2.0, a source-available license that converts to Apache 2.0 after two years.",
          "Self-hosting takes a server with Docker, a Postgres database and a sign-in provider."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum has not hands-on tested Typebot. This review rests on the project's website, documentation and GitHub repository."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get Typebot",
        content: [
          "**Self-host Typebot with Docker Compose: download the compose file and environment template, set a secret and a sign-in provider, then start the stack.** The builder runs on port 8080 and the viewer on port 8081; a terminal, Docker and a database are required."
        ],
        columns: [
          "Item",
          "Link"
        ],
        rows: [
          {
            Item: "Website",
            Link: "[typebot.com](https://typebot.com/)"
          },
          {
            Item: "Self-hosting guide",
            Link: "[Docker guide](https://docs.typebot.com/self-hosting/deploy/docker)"
          },
          {
            Item: "Source code",
            Link: "[Typebot on GitHub](https://github.com/baptisteArno/typebot.io)"
          },
          {
            Item: "OpenAI block docs",
            Link: "[OpenAI block](https://docs.typebot.com/editor/blocks/integrations/openai)"
          },
          {
            Item: "Pricing",
            Link: "[Typebot pricing](https://typebot.com/pricing)"
          },
          {
            Item: "Privacy policy",
            Link: "[Typebot privacy policy](https://typebot.com/privacy-policy)"
          },
          {
            Item: "License",
            Link: "[License text](https://github.com/baptisteArno/typebot.io/blob/main/LICENSE)"
          }
        ],
        note: "Typebot also offers a hosted service with a free plan; this review focuses on the self-hosted route."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "At a Glance",
        columns: [
          "Attribute",
          "Typebot"
        ],
        rows: [
          {
            Attribute: "Version",
            Typebot: "3.21.2"
          },
          {
            Attribute: "Last updated",
            Typebot: "30 December 2026"
          },
          {
            Attribute: "License",
            Typebot: "FSL-1.1-Apache-2.0 (source-available)"
          },
          {
            Attribute: "Platform",
            Typebot: "Docker on a Linux server; web builder"
          },
          {
            Attribute: "Hardware",
            Typebot: "A server with Docker; no model hardware"
          },
          {
            Attribute: "GPU",
            Typebot: "Not used by Typebot; a local model needs its own"
          },
          {
            Attribute: "Price",
            Typebot: "Free plan; paid plans"
          },
          {
            Attribute: "Company",
            Typebot: "Typebot SASU"
          }
        ]
      },
      whatIs: {
        id: "what-is-typebot",
        title: "What Typebot Does",
        content: [
          "**Typebot turns a visual flow of blocks into a chatbot or form.** According to its website you add message, input, logic and integration blocks, then deploy it through custom domains, embedded containers, popups or chat bubbles.",
          "The self-hosted install runs two Next.js apps, a builder where you design flows and a viewer where visitors use them, backed by a Postgres database.",
          "The pricing page lists a free plan with unlimited typebots and 200 chats per month; paid plans are called Starter and Pro."
        ]
      },
      setup: {
        id: "setup",
        title: "How to Set Up Typebot with Docker",
        content: [
          "**The Docker guide needs a server with Docker, two downloaded files and one sign-in method.**"
        ],
        numberedItems: [
          "Download `docker-compose.yml` and `.env.example` (saved as `.env`) as shown in the [Docker guide](https://docs.typebot.com/self-hosting/deploy/docker).",
          "Generate a random 32-character secret, for example with `openssl rand -base64 24`, and put it in `.env`.",
          "Configure at least one sign-in provider: email, Google, GitHub, Facebook or GitLab.",
          "Run `docker-compose up -d`; the builder starts on port 8080 and the viewer on port 8081.",
          "Put a reverse proxy with HTTPS in front before real visitors use it."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Server Requirements",
        content: [
          "**Typebot runs no model, so the server needs what two web apps and a database need.**"
        ],
        items: [
          "**Server:** Linux or another host with Docker.",
          "**Database:** Postgres, created by the compose file.",
          "**HTTPS:** Typebot serves plain HTTP; a reverse proxy handles certificates.",
          "**File uploads:** S3-compatible storage is an optional extra.",
          "**Local model:** if you try one through a compatible server, it needs its own hardware."
        ]
      },
      details: {
        id: "local-ai-tools",
        title: "AI Blocks and Model Connections",
        content: [
          "**Typebot's AI features are integration blocks that call a provider with credentials you supply; no model runs inside Typebot.** The repository includes blocks for OpenAI, Anthropic, Mistral, Groq, DeepSeek, Perplexity and ElevenLabs, and a block for NocoDB.",
          "The OpenAI credentials have an optional Base URL field whose tooltip suggests proxy servers, and a self-hosted install can also read an OPENAI_BASE_URL environment variable. The OpenAI block docs mention a custom base URL such as Azure OpenAI or an OpenAI-compatible server in the speech section; they do not name Ollama or LocalAI.",
          "The OpenAI block accepts another base URL, but the docs do not say which actions work with a local model server, so check that with your own server before relying on it."
        ],
        columns: [
          "Block",
          "What it does"
        ],
        rows: [
          {
            Block: "OpenAI",
            "What it does": "Calls OpenAI with optional base URL"
          },
          {
            Block: "Anthropic, Mistral, Groq, DeepSeek",
            "What it does": "Call those providers with your key"
          },
          {
            Block: "Perplexity",
            "What it does": "Calls the Perplexity API"
          },
          {
            Block: "ElevenLabs",
            "What it does": "Calls the ElevenLabs API"
          },
          {
            Block: "NocoDB",
            "What it does": "Connects a flow to a NocoDB base"
          }
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Usage Examples",
        items: [
          "**Lead form.** Ask for name and need step by step, then send the result to Google Sheets or a webhook.",
          "**Support bot.** Answer common questions and hand the rest to your team by email.",
          "**AI step in a flow.** Let an OpenAI or Anthropic block draft a reply from what the visitor typed.",
          "**Embed on a site.** Publish as a popup, chat bubble or embedded container."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        items: [
          "**No sign-in provider.** The guide requires at least one, otherwise you cannot log in.",
          "**Exposing plain HTTP.** Typebot does not terminate SSL itself.",
          "**Upgrading without a backup.** Release 3.20.0 added database migrations and the maker says to back up first.",
          "**Prompts held in variables.** Since 3.21.2 a variable is inserted as it is, so `{{Name}}` inside a stored prompt is no longer filled in.",
          "**Old storage example.** If you set up MinIO from the guide before 3.21, apply the new storage policy; updating Typebot does not change it."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Privacy and Limits",
        content: [
          "**According to the self-hosting guide, a self-hosted install keeps its data in a Postgres database and a local data folder you control; what an AI block sends depends on the provider you connect.**"
        ],
        items: [
          "The configuration docs list PostHog analytics and OpenTelemetry export as optional settings that need your own key or endpoint.",
          "The Typebot privacy policy names Typebot SASU and says data is processed primarily in the United Kingdom and the European Economic Area; it names no address or governing law.",
          "The website says Typebot is provider agnostic and that you keep control over the data sent to AI providers.",
          "Each AI provider you connect has its own terms and data handling; read them before you send visitor data.",
          "Versions 3.21.0 to 3.21.2, released from 24 to 26 December 2026, are security releases; the maker asks users to [upgrade as soon as they can](https://github.com/baptisteArno/typebot.io/releases/tag/v3.21.2)."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Typebot vs. Alternatives",
        content: [
          "These tools build flows, but they aim at different jobs."
        ],
        columns: [
          "Tool",
          "Pick it when",
          "Price"
        ],
        rows: [
          {
            Tool: "Typebot",
            "Pick it when": "You want a visual chatbot or form builder you can self-host",
            Price: "Free plan; paid plans"
          },
          {
            Tool: "[n8n](/power-local-llm/n8n-review)",
            "Pick it when": "You want workflow automation with an Ollama connection",
            Price: "Free self-hosted; paid plans"
          },
          {
            Tool: "[Flowise](/power-local-llm/flowise-ai-visual-workflow-builder-review)",
            "Pick it when": "You want a visual builder for LLM flows and agents",
            Price: "Free; paid plans"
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
            q: "Is Typebot open source?",
            a: "Typebot uses the Functional Source License (FSL-1.1-Apache-2.0). It allows internal use, non-commercial education and research, but not offering it to others as a competing commercial product. Each version converts to Apache 2.0 after two years."
          },
          {
            q: "Does Typebot need a GPU?",
            a: "No. Typebot does not run models itself; a local model needs its own hardware on a separate server."
          },
          {
            q: "Does it need a database?",
            a: "Yes. The Docker guide sets up a Postgres database for the builder and the viewer."
          },
          {
            q: "Can I use it without self-hosting?",
            a: "Yes. Typebot offers a hosted service with a free plan, which this review does not cover in detail."
          },
          {
            q: "Can Typebot use a local model?",
            a: "The OpenAI credentials have an optional base URL, and the docs mention an OpenAI-compatible server for speech output. The docs do not name Ollama or LocalAI."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: [
          "Typebot is worth choosing if you want a visual chatbot or form builder on your own server and are happy to connect a model provider for the AI blocks.",
          "Before you install: no local model server is named in the docs, the licence is source-available with a ban on competing commercial offers, self-hosting needs Docker plus a database, and recent releases fix security issues, so keep it updated."
        ]
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[GitHub](https://github.com/baptisteArno/typebot.io) — README, license text, releases and block sources.",
          "[Typebot website](https://typebot.com/) and [pricing](https://typebot.com/pricing) — features and plans.",
          "[Docker self-hosting guide](https://docs.typebot.com/self-hosting/deploy/docker) — install steps and ports.",
          "[OpenAI block docs](https://docs.typebot.com/editor/blocks/integrations/openai) — credentials and base URL.",
          "[Privacy policy](https://typebot.com/privacy-policy) — company name and processing locations.",
          "[Release v3.21.2](https://github.com/baptisteArno/typebot.io/releases/tag/v3.21.2) — latest release, security fix.",
          "[Configuration docs](https://docs.typebot.com/self-hosting/configuration) — environment variables, analytics and telemetry settings."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[n8n Review](/power-local-llm/n8n-review) — workflow automation with a local model option.",
          "[Flowise Review](/power-local-llm/flowise-ai-visual-workflow-builder-review) — a visual builder for LLM flows.",
          "[Local AI App Directory](/directory) — more local AI tools."
        ]
      }
    },
    originalSource: "https://typebot.com/",
    nugget: {
      angle: "self-hosted visual chatbot and form builder",
      fact: "Typebot builds chatbots and forms from blocks in a visual editor and can be self-hosted with Docker (project docs).",
      sourceUrl: "https://docs.typebot.com/self-hosting/deploy/docker",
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
    heroImage: "/images/typebot-review-hero-de.webp",
    title: "Typebot Review: Selbst gehosteter visueller Chatbot-Builder",
    seoTitle: "Typebot.io Review: Visueller Chatbot-Builder zum Hosten",
    intro: "Typebot ist ein visueller Builder für Chatbots und Formulare, den Sie mit Docker auf dem eigenen Server betreiben können. Die KI-Funktionen sind Blöcke, die einen von Ihnen angebundenen Anbieter aufrufen. Diese Rezension behandelt Einrichtung, Anforderungen, KI-Blöcke, Lizenz und Alternativen.",
    metaDescription: "Mit Typebot ziehen Sie Blöcke zu Chatbots und Formularen und hosten sie per Docker selbst, mit KI-Blöcken für OpenAI, Anthropic, Mistral u. a.",
    twitterDescription: "Typebot Review: Chatbot- und Formular-Builder per Drag-and-drop zum Selbsthosten mit Docker, mit KI-Blöcken für Ihre eigenen Anbieter-Schlüssel.",
    audience: "Entwickler, die ein selbst gehostetes Chatbot- oder Formularwerkzeug wollen und wissen müssen, wie die KI-Blöcke an Modelle angebunden werden.",
    readTime: "5 Min. Lesezeit",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "typebot review",
    targetKeywords: [
      "typebot test",
      "typebot selbst gehostet",
      "typebot openai basis-url",
      "typebot ki",
      "selbst gehosteter chatbot builder"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Mit Typebot bauen Sie Chatbots und Formulare, indem Sie Blöcke zu einem Ablauf ziehen, und hosten Builder und Bots per Docker auf Ihrem eigenen Server.** Die KI-Blöcke rufen Anbieter wie OpenAI, Anthropic und Mistral mit Ihren eigenen Schlüsseln auf. Es gibt auch einen gehosteten Dienst mit kostenlosem Tarif.",
    quickAnswerTop: {
      de: {
        question: "Wofür eignet sich Typebot?",
        answer: "Typebot eignet sich, um Chatbots und Formulare visuell zu bauen und Abläufe samt Ergebnissen auf dem eigenen Server zu halten: Sie entwerfen im Builder und veröffentlichen per Popup, Chat-Blase, Einbettung oder eigener Domain.",
        bullets: [
          "Das Selbsthosting braucht Docker, eine Postgres-Datenbank und mindestens eine Anmeldemethode.",
          "KI-Blöcke gibt es für OpenAI, Anthropic, Mistral, Groq, DeepSeek und weitere; Ollama nennt die Doku nicht.",
          "Die Lizenz ist die Functional Source License, also source-available statt OSI-Open-Source."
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
        label: "Typebot holen",
        anchor: "get-it"
      },
      {
        label: "Auf einen Blick",
        anchor: "at-a-glance"
      },
      {
        label: "Funktionen",
        anchor: "what-is-typebot"
      },
      {
        label: "Typebot mit Docker einrichten",
        anchor: "setup"
      },
      {
        label: "Serveranforderungen",
        anchor: "hardware-requirements"
      },
      {
        label: "KI-Blöcke und Modelloptionen",
        anchor: "local-ai-tools"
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
            text: "Typebot ist ein visueller Builder, in dem Sie Blöcke zu einem Ablauf ziehen, um einen Chatbot oder ein Formular zu bauen."
          },
          {
            type: "plain-terms",
            text: "Sie können den gehosteten Dienst nutzen oder Builder und Viewer auf Ihrem eigenen Server betreiben und KI-Blöcke hinzufügen, die mit Ihren Zugangsdaten einen Modellanbieter aufrufen."
          }
        ],
        items: [
          "Typebot baut Chatbots und Formulare aus Blöcken in einem visuellen Editor.",
          "KI-Blöcke gibt es unter anderem für OpenAI, Anthropic, Mistral, Groq, DeepSeek, Perplexity und ElevenLabs.",
          "Die OpenAI-Zugangsdaten akzeptieren eine optionale Basis-URL, und die Doku erwähnt für die Sprachausgabe einen OpenAI-kompatiblen Server.",
          "Die Lizenz ist FSL-1.1-Apache-2.0, eine Source-available-Lizenz, die nach zwei Jahren zu Apache 2.0 wird.",
          "Selbsthosting braucht einen Server mit Docker, eine Postgres-Datenbank und einen Anmeldeanbieter."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum hat Typebot nicht selbst getestet. Diese Rezension stützt sich auf Website, Dokumentation und GitHub-Repository des Projekts."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Typebot holen",
        content: [
          "**Hosten Sie Typebot mit Docker Compose selbst: Compose-Datei und Umgebungsvorlage laden, Geheimnis und Anmeldeanbieter setzen, dann den Stack starten.** Der Builder läuft auf Port 8080, der Viewer auf Port 8081; Terminal, Docker und eine Datenbank sind nötig."
        ],
        columns: [
          "Angebot",
          "Link"
        ],
        rows: [
          {
            Angebot: "Website",
            Link: "[typebot.com](https://typebot.com/)"
          },
          {
            Angebot: "Selfhosting-Anleitung",
            Link: "[Docker-Anleitung](https://docs.typebot.com/self-hosting/deploy/docker)"
          },
          {
            Angebot: "Quellcode",
            Link: "[Typebot auf GitHub](https://github.com/baptisteArno/typebot.io)"
          },
          {
            Angebot: "Doku zum OpenAI-Block",
            Link: "[OpenAI-Block](https://docs.typebot.com/editor/blocks/integrations/openai)"
          },
          {
            Angebot: "Preise",
            Link: "[Typebot-Preise](https://typebot.com/pricing)"
          },
          {
            Angebot: "Datenschutzerklärung",
            Link: "[Datenschutzerklärung von Typebot](https://typebot.com/privacy-policy)"
          },
          {
            Angebot: "Lizenz",
            Link: "[Lizenztext](https://github.com/baptisteArno/typebot.io/blob/main/LICENSE)"
          }
        ],
        note: "Typebot bietet auch einen gehosteten Dienst mit kostenlosem Tarif; diese Rezension konzentriert sich auf das Selbsthosting."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "Auf einen Blick",
        columns: [
          "Merkmal",
          "Typebot"
        ],
        rows: [
          {
            Merkmal: "Version",
            Typebot: "3.21.2"
          },
          {
            Merkmal: "Letztes Update",
            Typebot: "30. Dezember 2026"
          },
          {
            Merkmal: "Lizenz",
            Typebot: "FSL-1.1-Apache-2.0 (Source-available)"
          },
          {
            Merkmal: "Plattform",
            Typebot: "Docker auf einem Linux-Server; Web-Builder"
          },
          {
            Merkmal: "Hardware",
            Typebot: "Server mit Docker; keine Modell-Hardware"
          },
          {
            Merkmal: "GPU",
            Typebot: "Von Typebot nicht genutzt; ein lokales Modell braucht eigene"
          },
          {
            Merkmal: "Preis",
            Typebot: "Kostenloser Tarif; Bezahltarife"
          },
          {
            Merkmal: "Firma",
            Typebot: "Typebot SASU"
          }
        ]
      },
      whatIs: {
        id: "what-is-typebot",
        title: "Was Typebot kann",
        content: [
          "**Typebot macht aus einem visuellen Ablauf von Blöcken einen Chatbot oder ein Formular.** Laut Website fügen Sie Nachrichten-, Eingabe-, Logik- und Integrationsblöcke hinzu und setzen das Ergebnis über eigene Domains, eingebettete Container, Popups oder Chat-Blasen ein.",
          "Die selbst gehostete Installation führt zwei Next.js-Apps aus, einen Builder, in dem Sie Abläufe entwerfen, und einen Viewer, in dem Besucher sie nutzen, gestützt auf eine Postgres-Datenbank.",
          "Die Preisseite nennt einen kostenlosen Tarif mit unbegrenzten Typebots und 200 Chats pro Monat; die Bezahltarife heißen Starter und Pro."
        ]
      },
      setup: {
        id: "setup",
        title: "Typebot mit Docker einrichten",
        content: [
          "**Laut Docker-Anleitung brauchen Sie einen Server mit Docker, zwei heruntergeladene Dateien und eine Anmeldemethode.**"
        ],
        numberedItems: [
          "Laden Sie `docker-compose.yml` und `.env.example` (als `.env` gespeichert) wie in der [Docker-Anleitung](https://docs.typebot.com/self-hosting/deploy/docker) beschrieben.",
          "Erzeugen Sie ein zufälliges 32-Zeichen-Geheimnis, etwa mit `openssl rand -base64 24`, und tragen Sie es in `.env` ein.",
          "Richten Sie mindestens eine Anmeldung ein: E-Mail, Google, GitHub, Facebook oder GitLab.",
          "Führen Sie `docker-compose up -d` aus; der Builder läuft auf Port 8080, der Viewer auf Port 8081.",
          "Setzen Sie vor echtem Besucherverkehr einen Reverse Proxy mit HTTPS davor."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Serveranforderungen",
        content: [
          "**Typebot führt kein Modell aus; der Server braucht, was zwei Web-Apps und eine Datenbank brauchen.**"
        ],
        items: [
          "**Server:** Linux oder ein anderer Host mit Docker.",
          "**Datenbank:** Postgres, von der Compose-Datei angelegt.",
          "**HTTPS:** Typebot liefert nur HTTP; Zertifikate übernimmt ein Reverse Proxy.",
          "**Datei-Uploads:** S3-kompatibler Speicher ist optional.",
          "**Lokales Modell:** Wenn Sie eines über einen kompatiblen Server ausprobieren, braucht es eigene Hardware."
        ]
      },
      details: {
        id: "local-ai-tools",
        title: "KI-Blöcke und Modellanbindung",
        content: [
          "**Die KI-Funktionen von Typebot sind Integrationsblöcke, die einen Anbieter mit Ihren Zugangsdaten aufrufen; in Typebot selbst läuft kein Modell.** Das Repository enthält Blöcke für OpenAI, Anthropic, Mistral, Groq, DeepSeek, Perplexity und ElevenLabs sowie einen Block für NocoDB.",
          "Die OpenAI-Zugangsdaten haben ein optionales Feld für die Basis-URL, dessen Tooltip Proxy-Server vorschlägt, und eine selbst gehostete Installation kann auch die Umgebungsvariable OPENAI_BASE_URL lesen. Die Doku zum OpenAI-Block erwähnt im Abschnitt zur Sprachausgabe eine eigene Basis-URL, etwa Azure OpenAI oder einen OpenAI-kompatiblen Server; Ollama oder LocalAI nennt sie nicht.",
          "Der OpenAI-Block akzeptiert eine andere Basis-URL; welche Aktionen mit einem lokalen Modellserver funktionieren, sagt die Doku nicht. Prüfen Sie das vorher mit Ihrem Server."
        ],
        columns: [
          "Block",
          "Was er tut"
        ],
        rows: [
          {
            Block: "OpenAI",
            "Was er tut": "Ruft OpenAI auf, optional mit Basis-URL"
          },
          {
            Block: "Anthropic, Mistral, Groq, DeepSeek",
            "Was er tut": "Rufen diese Anbieter mit Ihrem Schlüssel auf"
          },
          {
            Block: "Perplexity",
            "Was er tut": "Ruft die Perplexity-API auf"
          },
          {
            Block: "ElevenLabs",
            "Was er tut": "Ruft die ElevenLabs-API auf"
          },
          {
            Block: "NocoDB",
            "Was er tut": "Verbindet einen Ablauf mit einer NocoDB-Base"
          }
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Anwendungsbeispiele",
        items: [
          "**Lead-Formular.** Name und Anliegen Schritt für Schritt abfragen und an Google Sheets oder einen Webhook senden.",
          "**Support-Bot.** Häufige Fragen beantworten und den Rest per E-Mail ans Team geben.",
          "**KI-Schritt im Ablauf.** Einen OpenAI- oder Anthropic-Block aus der Eingabe eine Antwort entwerfen lassen.",
          "**Auf der Website einbinden.** Als Popup, Chat-Blase oder eingebetteten Container veröffentlichen."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        items: [
          "**Kein Anmeldeanbieter.** Die Anleitung verlangt mindestens einen, sonst können Sie sich nicht anmelden.",
          "**Reines HTTP nach außen.** Typebot terminiert SSL nicht selbst.",
          "**Update ohne Backup.** Version 3.20.0 brachte Datenbankmigrationen; der Hersteller rät, vorher zu sichern.",
          "**Prompts in Variablen.** Seit 3.21.2 wird eine Variable unverändert eingesetzt; `{{Name}}` in einem gespeicherten Prompt wird nicht mehr ersetzt.",
          "**Altes Speicherbeispiel.** Wer MinIO vor 3.21 nach der Anleitung eingerichtet hat, sollte die neue Speicherrichtlinie übernehmen; ein Typebot-Update ändert sie nicht."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Datenschutz und Grenzen",
        content: [
          "**Laut Selbsthosting-Anleitung legt eine selbst gehostete Installation ihre Daten in einer Postgres-Datenbank und einem lokalen Datenordner unter Ihrer Kontrolle ab; was ein KI-Block sendet, hängt vom angebundenen Anbieter ab.**"
        ],
        items: [
          "Die Konfigurationsdoku führt PostHog-Analyse und OpenTelemetry-Export als optionale Einstellungen auf, die einen eigenen Schlüssel oder Endpunkt brauchen.",
          "Die Datenschutzerklärung von Typebot nennt Typebot SASU und sagt, Daten würden hauptsächlich im Vereinigten Königreich und im Europäischen Wirtschaftsraum verarbeitet; Adresse oder anwendbares Recht nennt sie nicht.",
          "Laut Website ist Typebot anbieterunabhängig, und Sie behalten die Kontrolle über die an KI-Anbieter gesendeten Daten.",
          "Jeder angebundene KI-Anbieter hat eigene Bedingungen und einen eigenen Umgang mit Daten; lesen Sie diese, bevor Sie Besucherdaten senden.",
          "Die Versionen 3.21.0 bis 3.21.2 vom 24. bis 26. Dezember 2026 sind Sicherheitsreleases; der Hersteller bittet, [so bald wie möglich zu aktualisieren](https://github.com/baptisteArno/typebot.io/releases/tag/v3.21.2)."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Typebot im Vergleich zu Alternativen",
        content: [
          "Diese Werkzeuge bauen Abläufe, zielen aber auf unterschiedliche Aufgaben."
        ],
        columns: [
          "Werkzeug",
          "Sinnvoll, wenn",
          "Preis"
        ],
        rows: [
          {
            Werkzeug: "Typebot",
            "Sinnvoll, wenn": "Sie wollen einen selbst hostbaren visuellen Chatbot- oder Formular-Builder",
            Preis: "Kostenloser Tarif; Bezahltarife"
          },
          {
            Werkzeug: "[n8n](/de/power-local-llm/n8n-review)",
            "Sinnvoll, wenn": "Sie wollen Workflow-Automatisierung mit Ollama-Anbindung",
            Preis: "Selbst gehostet kostenlos; Bezahltarife"
          },
          {
            Werkzeug: "[Flowise](/de/power-local-llm/flowise-ai-visual-workflow-builder-review)",
            "Sinnvoll, wenn": "Sie wollen einen visuellen Builder für LLM-Abläufe und Agenten",
            Preis: "Kostenlos; Bezahltarife"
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
            q: "Ist Typebot Open Source?",
            a: "Typebot steht unter der Functional Source License (FSL-1.1-Apache-2.0). Sie erlaubt interne Nutzung sowie nichtkommerzielle Lehre und Forschung, aber kein Angebot an Dritte als konkurrierendes kommerzielles Produkt. Jede Version wird nach zwei Jahren zu Apache 2.0."
          },
          {
            q: "Braucht Typebot eine GPU?",
            a: "Nein. Typebot führt selbst keine Modelle aus; ein lokales Modell braucht eigene Hardware auf einem separaten Server."
          },
          {
            q: "Braucht es eine Datenbank?",
            a: "Ja. Die Docker-Anleitung richtet eine Postgres-Datenbank für Builder und Viewer ein."
          },
          {
            q: "Geht es auch ohne Selbsthosting?",
            a: "Ja. Typebot bietet einen gehosteten Dienst mit kostenlosem Tarif, den diese Rezension nicht im Detail behandelt."
          },
          {
            q: "Kann Typebot ein lokales Modell nutzen?",
            a: "Die OpenAI-Zugangsdaten haben eine optionale Basis-URL, und die Doku erwähnt für die Sprachausgabe einen OpenAI-kompatiblen Server. Ollama oder LocalAI nennt sie nicht."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: [
          "Typebot lohnt sich, wenn Sie einen visuellen Chatbot- oder Formular-Builder auf eigenem Server wollen und für die KI-Blöcke einen Modellanbieter anbinden.",
          "Vor der Installation: Die Doku nennt keinen lokalen Modellserver, die Lizenz ist source-available und verbietet konkurrierende kommerzielle Angebote, das Selbsthosting braucht Docker und eine Datenbank, und aktuelle Releases schließen Sicherheitslücken; halten Sie die Installation aktuell."
        ]
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[GitHub](https://github.com/baptisteArno/typebot.io) — README, Lizenztext, Releases und Block-Quellcode.",
          "[Typebot-Website](https://typebot.com/) und [Preise](https://typebot.com/pricing) — Funktionen und Tarife.",
          "[Docker-Selbsthosting-Anleitung](https://docs.typebot.com/self-hosting/deploy/docker) — Installationsschritte und Ports.",
          "[Doku zum OpenAI-Block](https://docs.typebot.com/editor/blocks/integrations/openai) — Zugangsdaten und Basis-URL.",
          "[Datenschutzerklärung](https://typebot.com/privacy-policy) — Firmenname und Verarbeitungsorte.",
          "[Release v3.21.2](https://github.com/baptisteArno/typebot.io/releases/tag/v3.21.2) — neueste Version mit Sicherheitsfix.",
          "[Konfigurationsdoku](https://docs.typebot.com/self-hosting/configuration) — Umgebungsvariablen, Analyse- und Telemetrie-Einstellungen."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterlesen",
        items: [
          "[n8n Test](/de/power-local-llm/n8n-review) — Workflow-Automatisierung mit lokaler Modelloption.",
          "[Flowise Test](/de/power-local-llm/flowise-ai-visual-workflow-builder-review) — ein visueller Builder für LLM-Abläufe.",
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
    heroImage: "/images/typebot-review-hero-es.webp",
    title: "Typebot Reseña: creador visual de chatbots autoalojado",
    seoTitle: "Typebot.io Reseña: creador visual de chatbots propio",
    intro: "Typebot es un creador visual de chatbots y formularios que puedes ejecutar en tu servidor con Docker. Sus funciones de IA son bloques que llaman al proveedor que conectes. Esta reseña trata la instalación, los requisitos, los bloques de IA, la licencia y las alternativas.",
    metaDescription: "Con Typebot arrastras bloques para crear chatbots y formularios y los alojas con Docker, con bloques de IA para OpenAI, Anthropic, Mistral y más.",
    twitterDescription: "Reseña de Typebot: creador de chatbots y formularios de arrastrar y soltar, autoalojable con Docker, con bloques de IA que usan tus propias claves.",
    audience: "Creadores que quieren una herramienta de chatbots o formularios autoalojada y necesitan saber cómo se conectan sus bloques de IA a los modelos.",
    readTime: "5 min de lectura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "typebot review",
    targetKeywords: [
      "reseña typebot",
      "typebot autoalojado",
      "typebot url base openai",
      "typebot ia",
      "creador de chatbots autoalojado"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Typebot permite crear chatbots y formularios arrastrando bloques a un flujo, y alojar el editor y los bots en tu propio servidor con Docker.** Sus bloques de IA llaman a proveedores como OpenAI, Anthropic y Mistral con tus claves. También existe un servicio alojado con plan gratuito.",
    quickAnswerTop: {
      es: {
        question: "¿Para qué sirve Typebot?",
        answer: "Typebot sirve para crear chatbots y formularios de forma visual y mantener flujos y resultados en tu servidor: diseñas en el editor y publicas como ventana emergente, burbuja de chat, contenido incrustado o dominio propio.",
        bullets: [
          "El autoalojamiento necesita Docker, una base Postgres y al menos un método de acceso.",
          "Hay bloques de IA para OpenAI, Anthropic, Mistral, Groq, DeepSeek y más; la documentación no menciona Ollama.",
          "La licencia es la Functional Source License: código disponible, pero no open source según la OSI."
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
        label: "Obtener Typebot",
        anchor: "get-it"
      },
      {
        label: "De un vistazo",
        anchor: "at-a-glance"
      },
      {
        label: "Qué hace",
        anchor: "what-is-typebot"
      },
      {
        label: "Cómo instalar Typebot con Docker",
        anchor: "setup"
      },
      {
        label: "Requisitos del servidor",
        anchor: "hardware-requirements"
      },
      {
        label: "Bloques de IA y opciones de modelo",
        anchor: "local-ai-tools"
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
            text: "Typebot es un creador visual donde arrastras bloques a un flujo para hacer un chatbot o un formulario."
          },
          {
            type: "plain-terms",
            text: "Puedes usar el servicio alojado o ejecutar el creador y el visor en tu propio servidor, y añadir bloques de IA que llaman a un proveedor de modelos con tus credenciales."
          }
        ],
        items: [
          "Typebot crea chatbots y formularios a partir de bloques en un editor visual.",
          "Los bloques de IA incluyen OpenAI, Anthropic, Mistral, Groq, DeepSeek, Perplexity y ElevenLabs.",
          "Las credenciales de OpenAI aceptan una URL base opcional y la documentación menciona un servidor compatible con OpenAI para la salida de voz.",
          "La licencia es FSL-1.1-Apache-2.0, una licencia de código disponible que pasa a Apache 2.0 a los dos años.",
          "Autoalojarlo requiere un servidor con Docker, una base de datos Postgres y un proveedor de inicio de sesión."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum no ha probado Typebot en la práctica. Esta reseña se basa en la web, la documentación y el repositorio de GitHub del proyecto."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Obtener Typebot",
        content: [
          "**Autoaloja Typebot con Docker Compose: descarga el archivo compose y la plantilla de entorno, define un secreto y un proveedor de inicio de sesión, y arranca la pila.** El creador funciona en el puerto 8080 y el visor en el 8081; hacen falta un terminal, Docker y una base de datos."
        ],
        columns: [
          "Elemento",
          "Enlace"
        ],
        rows: [
          {
            Elemento: "Sitio web",
            Enlace: "[typebot.com](https://typebot.com/)"
          },
          {
            Elemento: "Guía de autoalojamiento",
            Enlace: "[Guía de Docker](https://docs.typebot.com/self-hosting/deploy/docker)"
          },
          {
            Elemento: "Código fuente",
            Enlace: "[Typebot en GitHub](https://github.com/baptisteArno/typebot.io)"
          },
          {
            Elemento: "Documentación del bloque OpenAI",
            Enlace: "[Bloque OpenAI](https://docs.typebot.com/editor/blocks/integrations/openai)"
          },
          {
            Elemento: "Precios",
            Enlace: "[Precios de Typebot](https://typebot.com/pricing)"
          },
          {
            Elemento: "Política de privacidad",
            Enlace: "[Política de privacidad de Typebot](https://typebot.com/privacy-policy)"
          },
          {
            Elemento: "Licencia",
            Enlace: "[Texto de la licencia](https://github.com/baptisteArno/typebot.io/blob/main/LICENSE)"
          }
        ],
        note: "Typebot también ofrece un servicio alojado con plan gratuito; esta reseña se centra en el autoalojamiento."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "De un vistazo",
        columns: [
          "Atributo",
          "Typebot"
        ],
        rows: [
          {
            Atributo: "Versión",
            Typebot: "3.21.2"
          },
          {
            Atributo: "Última actualización",
            Typebot: "30 de diciembre de 2026"
          },
          {
            Atributo: "Licencia",
            Typebot: "FSL-1.1-Apache-2.0 (código disponible)"
          },
          {
            Atributo: "Plataforma",
            Typebot: "Docker en un servidor Linux; creador web"
          },
          {
            Atributo: "Hardware",
            Typebot: "Servidor con Docker; sin hardware para modelos"
          },
          {
            Atributo: "GPU",
            Typebot: "Typebot no la usa; un modelo local necesita la suya"
          },
          {
            Atributo: "Precio",
            Typebot: "Plan gratuito; planes de pago"
          },
          {
            Atributo: "Empresa",
            Typebot: "Typebot SASU"
          }
        ]
      },
      whatIs: {
        id: "what-is-typebot",
        title: "Qué hace Typebot",
        content: [
          "**Typebot convierte un flujo visual de bloques en un chatbot o un formulario.** Según su sitio web, añades bloques de mensaje, entrada, lógica e integración y lo despliegas mediante dominios propios, contenedores incrustados, ventanas emergentes o burbujas de chat.",
          "La instalación autoalojada ejecuta dos apps de Next.js, un creador donde diseñas los flujos y un visor donde los visitantes los usan, respaldados por una base de datos Postgres.",
          "La página de precios indica un plan gratuito con typebots ilimitados y 200 chats al mes; los planes de pago se llaman Starter y Pro."
        ]
      },
      setup: {
        id: "setup",
        title: "Cómo instalar Typebot con Docker",
        content: [
          "**Según la guía de Docker, necesitas un servidor con Docker, dos archivos y un método de acceso.**"
        ],
        numberedItems: [
          "Descarga `docker-compose.yml` y `.env.example` (guardado como `.env`) como indica la [guía de Docker](https://docs.typebot.com/self-hosting/deploy/docker).",
          "Genera un secreto aleatorio de 32 caracteres, por ejemplo con `openssl rand -base64 24`, y ponlo en `.env`.",
          "Configura al menos un acceso: correo, Google, GitHub, Facebook o GitLab.",
          "Ejecuta `docker-compose up -d`; el editor arranca en el puerto 8080 y el visor en el 8081.",
          "Coloca un proxy inverso con HTTPS delante antes de recibir visitantes reales."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Requisitos del servidor",
        content: [
          "**Typebot no ejecuta ningún modelo: el servidor necesita lo que piden dos apps web y una base de datos.**"
        ],
        items: [
          "**Servidor:** Linux u otro host con Docker.",
          "**Base de datos:** Postgres, creada por el archivo compose.",
          "**HTTPS:** Typebot solo sirve HTTP; un proxy inverso gestiona los certificados.",
          "**Archivos subidos:** el almacenamiento compatible con S3 es opcional.",
          "**Modelo local:** si pruebas uno con un servidor compatible, necesita su propio hardware."
        ]
      },
      details: {
        id: "local-ai-tools",
        title: "Bloques de IA y conexiones de modelos",
        content: [
          "**Las funciones de IA de Typebot son bloques de integración que llaman a un proveedor con las credenciales que aportas; ningún modelo se ejecuta dentro de Typebot.** El repositorio incluye bloques para OpenAI, Anthropic, Mistral, Groq, DeepSeek, Perplexity y ElevenLabs, además de un bloque para NocoDB.",
          "Las credenciales de OpenAI tienen un campo opcional de URL base cuyo texto de ayuda sugiere servidores proxy, y una instalación autoalojada también puede leer la variable de entorno OPENAI_BASE_URL. La documentación del bloque de OpenAI menciona, en la sección de voz, una URL base personalizada como Azure OpenAI o un servidor compatible con OpenAI; no nombra Ollama ni LocalAI.",
          "El bloque de OpenAI admite otra URL base, pero la documentación no dice qué acciones funcionan con un servidor de modelos local: compruébalo con el tuyo antes de depender de ello."
        ],
        columns: [
          "Bloque",
          "Qué hace"
        ],
        rows: [
          {
            Bloque: "OpenAI",
            "Qué hace": "Llama a OpenAI, con URL base opcional"
          },
          {
            Bloque: "Anthropic, Mistral, Groq, DeepSeek",
            "Qué hace": "Llaman a esos proveedores con tu clave"
          },
          {
            Bloque: "Perplexity",
            "Qué hace": "Llama a la API de Perplexity"
          },
          {
            Bloque: "ElevenLabs",
            "Qué hace": "Llama a la API de ElevenLabs"
          },
          {
            Bloque: "NocoDB",
            "Qué hace": "Conecta un flujo con una base de NocoDB"
          }
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Ejemplos de uso",
        items: [
          "**Formulario de contactos.** Pide nombre y necesidad paso a paso y envíalo a Google Sheets o a un webhook.",
          "**Bot de soporte.** Responde dudas frecuentes y pasa el resto al equipo por correo.",
          "**Paso con IA en el flujo.** Un bloque de OpenAI o Anthropic redacta una respuesta a partir de lo escrito.",
          "**Insertar en tu web.** Publica como ventana emergente, burbuja de chat o contenedor incrustado."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores comunes",
        items: [
          "**Ningún proveedor de acceso.** La guía exige al menos uno; sin él no podrás entrar.",
          "**Exponer HTTP sin cifrar.** Typebot no gestiona SSL por sí mismo.",
          "**Actualizar sin copia de seguridad.** La versión 3.20.0 añadió migraciones de base de datos y el desarrollador pide hacer copia antes.",
          "**Prompts guardados en variables.** Desde la 3.21.2 una variable se inserta tal cual: `{{Name}}` dentro de un prompt guardado ya no se rellena.",
          "**Ejemplo antiguo de almacenamiento.** Si configuraste MinIO con la guía antes de la 3.21, aplica la nueva política; actualizar Typebot no la cambia."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Privacidad y límites",
        content: [
          "**Según la guía de autoalojamiento, una instalación propia guarda sus datos en una base Postgres y una carpeta local que controlas; lo que envía un bloque de IA depende del proveedor conectado.**"
        ],
        items: [
          "La documentación de configuración presenta la analítica PostHog y la exportación OpenTelemetry como ajustes opcionales que requieren tu propia clave o destino.",
          "La política de privacidad de Typebot nombra a Typebot SASU y dice que los datos se tratan principalmente en el Reino Unido y el Espacio Económico Europeo; no indica dirección ni ley aplicable.",
          "Según el sitio web, Typebot es independiente del proveedor de IA y tú conservas el control de los datos enviados a los proveedores.",
          "Cada proveedor de IA que conectes tiene sus condiciones y su tratamiento de datos; léelas antes de enviar datos de visitantes.",
          "Las versiones 3.21.0 a 3.21.2, publicadas del 24 al 26 de diciembre de 2026, son versiones de seguridad; el desarrollador pide [actualizar cuanto antes](https://github.com/baptisteArno/typebot.io/releases/tag/v3.21.2)."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Typebot frente a alternativas",
        content: [
          "Estas herramientas crean flujos, pero apuntan a tareas distintas."
        ],
        columns: [
          "Herramienta",
          "Elígela si",
          "Precio"
        ],
        rows: [
          {
            Herramienta: "Typebot",
            "Elígela si": "Quieres un creador visual de chatbots o formularios autoalojable",
            Precio: "Plan gratuito; planes de pago"
          },
          {
            Herramienta: "[n8n](/es/power-local-llm/n8n-review)",
            "Elígela si": "Quieres automatización de flujos con conexión a Ollama",
            Precio: "Gratis autoalojado; planes de pago"
          },
          {
            Herramienta: "[Flowise](/es/power-local-llm/flowise-ai-visual-workflow-builder-review)",
            "Elígela si": "Quieres un creador visual de flujos de LLM y agentes",
            Precio: "Gratis; planes de pago"
          },
          {
            Herramienta: "[Dify](/es/power-local-llm/dify-ai-workflow-builder-review)",
            "Elígela si": "Quieres un creador de apps de LLM con lienzo de flujos",
            Precio: "Gratis; planes de pago"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Typebot es de código abierto?",
            a: "Typebot usa la Functional Source License (FSL-1.1-Apache-2.0). Permite el uso interno y la docencia e investigación no comerciales, pero no ofrecerlo a terceros como producto comercial competidor. Cada versión pasa a Apache 2.0 a los dos años."
          },
          {
            q: "¿Typebot necesita una GPU?",
            a: "No. Typebot no ejecuta modelos por sí mismo; un modelo local necesita su propio hardware en un servidor aparte."
          },
          {
            q: "¿Necesita una base de datos?",
            a: "Sí. La guía de Docker configura una base de datos Postgres para el creador y el visor."
          },
          {
            q: "¿Puedo usarlo sin autoalojarlo?",
            a: "Sí. Typebot ofrece un servicio alojado con plan gratuito, que esta reseña no cubre en detalle."
          },
          {
            q: "¿Puede Typebot usar un modelo local?",
            a: "Las credenciales de OpenAI tienen una URL base opcional y la documentación menciona un servidor compatible con OpenAI para la salida de voz. No nombra Ollama ni LocalAI."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: [
          "Typebot merece la pena si quieres un creador visual de chatbots o formularios en tu propio servidor y te parece bien conectar un proveedor para los bloques de IA.",
          "Antes de instalar: la documentación no nombra ningún servidor de modelos local, la licencia es de código disponible y prohíbe ofertas comerciales competidoras, el autoalojamiento requiere Docker y una base de datos, y las versiones recientes corrigen fallos de seguridad, así que mantenlo actualizado."
        ]
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[GitHub](https://github.com/baptisteArno/typebot.io) — README, texto de la licencia, versiones y código de los bloques.",
          "[Sitio web de Typebot](https://typebot.com/) y [precios](https://typebot.com/pricing) — funciones y planes.",
          "[Guía de autoalojamiento con Docker](https://docs.typebot.com/self-hosting/deploy/docker) — pasos de instalación y puertos.",
          "[Documentación del bloque OpenAI](https://docs.typebot.com/editor/blocks/integrations/openai) — credenciales y URL base.",
          "[Política de privacidad](https://typebot.com/privacy-policy) — nombre de la empresa y lugares de tratamiento.",
          "[Release v3.21.2](https://github.com/baptisteArno/typebot.io/releases/tag/v3.21.2) — última versión, corrección de seguridad.",
          "[Documentación de configuración](https://docs.typebot.com/self-hosting/configuration) — variables de entorno y ajustes de analítica y telemetría."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Reseña de n8n](/es/power-local-llm/n8n-review) — automatización de flujos con opción de modelo local.",
          "[Reseña de Flowise](/es/power-local-llm/flowise-ai-visual-workflow-builder-review) — un creador visual de flujos de LLM.",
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
    heroImage: "/images/typebot-review-hero-fr.webp",
    title: "Typebot Avis : créateur visuel de chatbots auto-hébergé",
    seoTitle: "Typebot.io Avis : créateur visuel de chatbots à héberger",
    intro: "Typebot est un créateur visuel de chatbots et de formulaires que vous pouvez héberger sur votre serveur avec Docker. Ses fonctions d’IA sont des blocs qui appellent le fournisseur que vous connectez. Cet avis traite de l’installation, des prérequis, des blocs d’IA, de la licence et des alternatives.",
    metaDescription: "Avec Typebot, assemblez des blocs en chatbots et formulaires et hébergez-les avec Docker, avec des blocs IA pour OpenAI, Anthropic, Mistral et plus.",
    twitterDescription: "Avis Typebot : créateur de chatbots et de formulaires par glisser-déposer, à auto-héberger avec Docker, avec des blocs IA utilisant vos propres clés.",
    audience: "Créateurs qui veulent un outil de chatbots ou de formulaires auto-hébergé et doivent savoir comment ses blocs d’IA se connectent aux modèles.",
    readTime: "5 min de lecture",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "typebot review",
    targetKeywords: [
      "test typebot",
      "typebot auto-hébergé",
      "typebot url de base openai",
      "typebot ia",
      "créateur de chatbots auto-hébergé"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Typebot permet de créer des chatbots et des formulaires en faisant glisser des blocs dans un parcours, et d’héberger l’éditeur et les bots sur votre propre serveur avec Docker.** Ses blocs d’IA appellent des fournisseurs comme OpenAI, Anthropic et Mistral avec vos clés. Un service hébergé avec offre gratuite existe aussi.",
    quickAnswerTop: {
      fr: {
        question: "À quoi sert Typebot ?",
        answer: "Typebot sert à créer visuellement des chatbots et des formulaires tout en gardant parcours et résultats sur votre serveur : vous concevez dans l’éditeur et publiez en pop-up, bulle de chat, intégration ou domaine personnalisé.",
        bullets: [
          "L’auto-hébergement exige Docker, une base Postgres et au moins une méthode de connexion.",
          "Des blocs d’IA existent pour OpenAI, Anthropic, Mistral, Groq, DeepSeek et d’autres ; la documentation ne cite pas Ollama.",
          "La licence est la Functional Source License : code disponible, mais pas open source au sens OSI."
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
        label: "Obtenir Typebot",
        anchor: "get-it"
      },
      {
        label: "En bref",
        anchor: "at-a-glance"
      },
      {
        label: "Fonctions",
        anchor: "what-is-typebot"
      },
      {
        label: "Installer Typebot avec Docker",
        anchor: "setup"
      },
      {
        label: "Configuration serveur",
        anchor: "hardware-requirements"
      },
      {
        label: "Blocs d’IA et options de modèle",
        anchor: "local-ai-tools"
      },
      {
        label: "Exemples d’utilisation",
        anchor: "usage-examples"
      },
      {
        label: "Erreurs courantes",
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
            text: "Typebot est un créateur visuel où vous glissez des blocs dans un flux pour faire un chatbot ou un formulaire."
          },
          {
            type: "plain-terms",
            text: "Vous pouvez utiliser le service hébergé ou exécuter le créateur et le lecteur sur votre propre serveur, et ajouter des blocs d’IA qui appellent un fournisseur de modèles avec vos identifiants."
          }
        ],
        items: [
          "Typebot construit des chatbots et des formulaires à partir de blocs dans un éditeur visuel.",
          "Les blocs d’IA incluent OpenAI, Anthropic, Mistral, Groq, DeepSeek, Perplexity et ElevenLabs.",
          "Les identifiants OpenAI acceptent une URL de base facultative et la documentation mentionne un serveur compatible OpenAI pour la sortie vocale.",
          "La licence est FSL-1.1-Apache-2.0, une licence à code source disponible qui passe sous Apache 2.0 après deux ans.",
          "L’auto-hébergement demande un serveur avec Docker, une base Postgres et un fournisseur de connexion."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum n’a pas testé Typebot en conditions réelles. Cet avis s’appuie sur le site, la documentation et le dépôt GitHub du projet."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Obtenir Typebot",
        content: [
          "**Auto-hébergez Typebot avec Docker Compose : téléchargez le fichier compose et le modèle d’environnement, définissez un secret et un fournisseur de connexion, puis démarrez la pile.** Le créateur tourne sur le port 8080 et le lecteur sur le port 8081 ; un terminal, Docker et une base de données sont nécessaires."
        ],
        columns: [
          "Élément",
          "Lien"
        ],
        rows: [
          {
            "Élément": "Site web",
            Lien: "[typebot.com](https://typebot.com/)"
          },
          {
            "Élément": "Guide d’auto-hébergement",
            Lien: "[Guide Docker](https://docs.typebot.com/self-hosting/deploy/docker)"
          },
          {
            "Élément": "Code source",
            Lien: "[Typebot sur GitHub](https://github.com/baptisteArno/typebot.io)"
          },
          {
            "Élément": "Documentation du bloc OpenAI",
            Lien: "[Bloc OpenAI](https://docs.typebot.com/editor/blocks/integrations/openai)"
          },
          {
            "Élément": "Tarifs",
            Lien: "[Tarifs de Typebot](https://typebot.com/pricing)"
          },
          {
            "Élément": "Politique de confidentialité",
            Lien: "[Politique de confidentialité de Typebot](https://typebot.com/privacy-policy)"
          },
          {
            "Élément": "Licence",
            Lien: "[Texte de la licence](https://github.com/baptisteArno/typebot.io/blob/main/LICENSE)"
          }
        ],
        note: "Typebot propose aussi un service hébergé avec une offre gratuite ; cet avis se concentre sur l’auto-hébergement."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "En bref",
        columns: [
          "Critère",
          "Typebot"
        ],
        rows: [
          {
            "Critère": "Version",
            Typebot: "3.21.2"
          },
          {
            "Critère": "Dernière mise à jour",
            Typebot: "30 décembre 2026"
          },
          {
            "Critère": "Licence",
            Typebot: "FSL-1.1-Apache-2.0 (code source disponible)"
          },
          {
            "Critère": "Plateforme",
            Typebot: "Docker sur un serveur Linux ; créateur web"
          },
          {
            "Critère": "Matériel",
            Typebot: "Serveur avec Docker ; aucun matériel pour modèle"
          },
          {
            "Critère": "GPU",
            Typebot: "Non utilisé par Typebot ; un modèle local a besoin du sien"
          },
          {
            "Critère": "Prix",
            Typebot: "Offre gratuite ; offres payantes"
          },
          {
            "Critère": "Société",
            Typebot: "Typebot SASU"
          }
        ]
      },
      whatIs: {
        id: "what-is-typebot",
        title: "Ce que fait Typebot",
        content: [
          "**Typebot transforme un flux visuel de blocs en chatbot ou en formulaire.** Selon son site web, vous ajoutez des blocs de message, de saisie, de logique et d’intégration, puis le déployez via des domaines personnalisés, des conteneurs intégrés, des popups ou des bulles de chat.",
          "L’installation auto-hébergée exécute deux applications Next.js, un créateur où vous concevez les flux et un lecteur où les visiteurs les utilisent, appuyés sur une base Postgres.",
          "La page des tarifs indique une offre gratuite avec typebots illimités et 200 conversations par mois ; les offres payantes s’appellent Starter et Pro."
        ]
      },
      setup: {
        id: "setup",
        title: "Installer Typebot avec Docker",
        content: [
          "**Selon le guide Docker, il faut un serveur avec Docker, deux fichiers et une méthode de connexion.**"
        ],
        numberedItems: [
          "Téléchargez `docker-compose.yml` et `.env.example` (enregistré en `.env`) comme l’indique le [guide Docker](https://docs.typebot.com/self-hosting/deploy/docker).",
          "Générez un secret aléatoire de 32 caractères, par exemple avec `openssl rand -base64 24`, et placez-le dans `.env`.",
          "Configurez au moins une connexion : e-mail, Google, GitHub, Facebook ou GitLab.",
          "Lancez `docker-compose up -d` ; l’éditeur démarre sur le port 8080 et le lecteur sur le port 8081.",
          "Placez un proxy inverse HTTPS devant avant d’accueillir de vrais visiteurs."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Configuration serveur",
        content: [
          "**Typebot n’exécute aucun modèle : le serveur doit porter deux applications web et une base de données.**"
        ],
        items: [
          "**Serveur :** Linux ou autre hôte avec Docker.",
          "**Base de données :** Postgres, créée par le fichier compose.",
          "**HTTPS :** Typebot ne sert que du HTTP ; un proxy inverse gère les certificats.",
          "**Fichiers envoyés :** un stockage compatible S3 est facultatif.",
          "**Modèle local :** si vous en essayez un via un serveur compatible, il lui faut son propre matériel."
        ]
      },
      details: {
        id: "local-ai-tools",
        title: "Blocs d’IA et connexions de modèles",
        content: [
          "**Les fonctions d’IA de Typebot sont des blocs d’intégration qui appellent un fournisseur avec les identifiants que vous fournissez ; aucun modèle ne tourne dans Typebot.** Le dépôt contient des blocs pour OpenAI, Anthropic, Mistral, Groq, DeepSeek, Perplexity et ElevenLabs, ainsi qu’un bloc pour NocoDB.",
          "Les identifiants OpenAI ont un champ facultatif d’URL de base dont l’infobulle suggère des serveurs proxy, et une installation auto-hébergée peut aussi lire la variable d’environnement OPENAI_BASE_URL. La documentation du bloc OpenAI mentionne, dans la section vocale, une URL de base personnalisée comme Azure OpenAI ou un serveur compatible OpenAI ; elle ne cite ni Ollama ni LocalAI.",
          "Le bloc OpenAI accepte une autre URL de base, mais la documentation n’indique pas quelles actions fonctionnent avec un serveur de modèle local : vérifiez-le avec le vôtre avant de compter dessus."
        ],
        columns: [
          "Bloc",
          "Ce qu’il fait"
        ],
        rows: [
          {
            Bloc: "OpenAI",
            "Ce qu’il fait": "Appelle OpenAI, avec URL de base facultative"
          },
          {
            Bloc: "Anthropic, Mistral, Groq, DeepSeek",
            "Ce qu’il fait": "Appellent ces fournisseurs avec votre clé"
          },
          {
            Bloc: "Perplexity",
            "Ce qu’il fait": "Appelle l’API Perplexity"
          },
          {
            Bloc: "ElevenLabs",
            "Ce qu’il fait": "Appelle l’API ElevenLabs"
          },
          {
            Bloc: "NocoDB",
            "Ce qu’il fait": "Relie un flux à une base NocoDB"
          }
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemples d’utilisation",
        items: [
          "**Formulaire de prospects.** Demandez nom et besoin étape par étape, puis envoyez vers Google Sheets ou un webhook.",
          "**Bot d’assistance.** Répondez aux questions courantes et transmettez le reste à l’équipe par e-mail.",
          "**Étape d’IA dans un parcours.** Un bloc OpenAI ou Anthropic rédige une réponse à partir de la saisie.",
          "**Intégration au site.** Publiez en pop-up, bulle de chat ou conteneur intégré."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs courantes",
        items: [
          "**Aucun fournisseur de connexion.** Le guide en exige au moins un, sinon impossible de se connecter.",
          "**Exposer du HTTP simple.** Typebot ne gère pas SSL lui-même.",
          "**Mettre à jour sans sauvegarde.** La version 3.20.0 ajoute des migrations de base ; l’éditeur conseille de sauvegarder avant.",
          "**Prompts stockés dans des variables.** Depuis la 3.21.2, une variable est insérée telle quelle : `{{Name}}` dans un prompt stocké n’est plus remplacé.",
          "**Ancien exemple de stockage.** Si vous avez configuré MinIO selon le guide avant la 3.21, appliquez la nouvelle politique ; mettre Typebot à jour ne la change pas."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Confidentialité et limites",
        content: [
          "**Selon le guide d’auto-hébergement, une installation auto-hébergée conserve ses données dans une base Postgres et un dossier local que vous contrôlez ; ce qu’envoie un bloc d’IA dépend du fournisseur connecté.**"
        ],
        items: [
          "La documentation de configuration présente l’analyse PostHog et l’export OpenTelemetry comme des réglages facultatifs nécessitant votre propre clé ou point de terminaison.",
          "La politique de confidentialité de Typebot nomme Typebot SASU et indique que les données sont traitées principalement au Royaume-Uni et dans l’Espace économique européen ; elle ne donne ni adresse ni droit applicable.",
          "Selon le site web, Typebot est indépendant du fournisseur d’IA et vous gardez le contrôle des données envoyées aux fournisseurs.",
          "Chaque fournisseur d’IA connecté a ses conditions et sa gestion des données ; lisez-les avant d’envoyer des données de visiteurs.",
          "Les versions 3.21.0 à 3.21.2, publiées du 24 au 26 décembre 2026, sont des versions de sécurité ; l’éditeur demande de [mettre à jour dès que possible](https://github.com/baptisteArno/typebot.io/releases/tag/v3.21.2)."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Typebot face aux alternatives",
        content: [
          "Ces outils construisent des flux, mais visent des usages différents."
        ],
        columns: [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        rows: [
          {
            Outil: "Typebot",
            "À choisir si": "Vous voulez un créateur visuel de chatbots ou de formulaires auto-hébergeable",
            Prix: "Offre gratuite ; offres payantes"
          },
          {
            Outil: "[n8n](/fr/power-local-llm/n8n-review)",
            "À choisir si": "Vous voulez de l’automatisation de workflows avec connexion à Ollama",
            Prix: "Gratuit en auto-hébergé ; offres payantes"
          },
          {
            Outil: "[Flowise](/fr/power-local-llm/flowise-ai-visual-workflow-builder-review)",
            "À choisir si": "Vous voulez un créateur visuel de flux LLM et d’agents",
            Prix: "Gratuit ; offres payantes"
          },
          {
            Outil: "[Dify](/fr/power-local-llm/dify-ai-workflow-builder-review)",
            "À choisir si": "Vous voulez un créateur d’applications LLM avec canevas de workflow",
            Prix: "Gratuit ; offres payantes"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "Typebot est-il open source ?",
            a: "Typebot utilise la Functional Source License (FSL-1.1-Apache-2.0). Elle autorise l’usage interne, l’enseignement et la recherche non commerciaux, mais pas une offre commerciale concurrente proposée à des tiers. Chaque version passe sous Apache 2.0 au bout de deux ans."
          },
          {
            q: "Typebot a-t-il besoin d’un GPU ?",
            a: "Non. Typebot n’exécute pas de modèles lui-même ; un modèle local a besoin de son propre matériel sur un serveur distinct."
          },
          {
            q: "Faut-il une base de données ?",
            a: "Oui. Le guide Docker met en place une base Postgres pour le créateur et le lecteur."
          },
          {
            q: "Peut-on l’utiliser sans auto-hébergement ?",
            a: "Oui. Typebot propose un service hébergé avec une offre gratuite, que cet avis ne détaille pas."
          },
          {
            q: "Typebot peut-il utiliser un modèle local ?",
            a: "Les identifiants OpenAI comportent une URL de base facultative et la documentation évoque un serveur compatible OpenAI pour la synthèse vocale. Elle ne cite ni Ollama ni LocalAI."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: [
          "Typebot mérite d’être choisi si vous voulez un créateur visuel de chatbots ou de formulaires sur votre serveur et acceptez de connecter un fournisseur pour les blocs d’IA.",
          "Avant d’installer : la documentation ne cite aucun serveur de modèle local, la licence est à code disponible et interdit les offres commerciales concurrentes, l’auto-hébergement exige Docker et une base de données, et les versions récentes corrigent des failles : tenez l’installation à jour."
        ]
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[GitHub](https://github.com/baptisteArno/typebot.io) — README, texte de la licence, versions et code des blocs.",
          "[Site web de Typebot](https://typebot.com/) et [tarifs](https://typebot.com/pricing) — fonctions et offres.",
          "[Guide d’auto-hébergement Docker](https://docs.typebot.com/self-hosting/deploy/docker) — étapes d’installation et ports.",
          "[Documentation du bloc OpenAI](https://docs.typebot.com/editor/blocks/integrations/openai) — identifiants et URL de base.",
          "[Politique de confidentialité](https://typebot.com/privacy-policy) — nom de la société et lieux de traitement.",
          "[Release v3.21.2](https://github.com/baptisteArno/typebot.io/releases/tag/v3.21.2) — dernière version, correctif de sécurité.",
          "[Documentation de configuration](https://docs.typebot.com/self-hosting/configuration) — variables d’environnement, réglages d’analyse et de télémétrie."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lectures associées",
        items: [
          "[Test de n8n](/fr/power-local-llm/n8n-review) — automatisation de workflows avec option de modèle local.",
          "[Test de Flowise](/fr/power-local-llm/flowise-ai-visual-workflow-builder-review) — un créateur visuel de flux LLM.",
          "[Annuaire des applications d’IA locale](/fr/directory) — d’autres outils d’IA locale."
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
    heroImage: "/images/typebot-review-hero-ja.webp",
    title: "Typebotレビュー：自前で運用できるビジュアルチャットボット作成ツール",
    seoTitle: "Typebot.ioレビュー：自前ホスト型チャットボット作成",
    intro: "TypebotはDockerで自分のサーバーに置ける、チャットボットとフォームのビジュアル作成ツールです。AI機能は接続したプロバイダーを呼び出すブロックです。本レビューでは導入手順、必要環境、AIブロック、ライセンス、代替ツールを扱います。",
    metaDescription: "Typebotはブロックをドラッグしてチャットボットやフォームを作り、Dockerで自前ホストできます。OpenAIやAnthropic、MistralなどのAIブロックも利用できます。",
    twitterDescription: "Typebotレビュー：ドラッグ＆ドロップでチャットボットとフォームを作れ、Dockerで自前ホスト可能。AIブロックは自分のAPIキーで利用します。",
    audience: "セルフホストのチャットボット・フォームツールを探していて、AIブロックがモデルにどうつながるかを知りたい制作者に向けた内容です。",
    readTime: "読了5分",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "typebot review",
    targetKeywords: [
      "typebot レビュー",
      "typebot セルフホスト",
      "typebot openai ベースurl",
      "typebot ai",
      "セルフホスト チャットボット ビルダー"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Typebotは、ブロックをドラッグしてチャットボットやフォームを作り、エディターもボットもDockerで自分のサーバーに置けるツールです。** AIブロックはOpenAI、Anthropic、Mistralなどを自分のキーで呼び出します。無料プランのあるホスティング版もあります。",
    quickAnswerTop: {
      ja: {
        question: "Typebotは何に向いていますか？",
        answer: "チャットボットやフォームを画面上で組み立て、フローと結果を自分のサーバーに保管したい場合に向いています。作成後はポップアップ、チャットバブル、埋め込み、独自ドメインで公開します。",
        bullets: [
          "自前ホストにはDocker、Postgresデータベース、ログイン方法が1つ以上必要です。",
          "AIブロックはOpenAI、Anthropic、Mistral、Groq、DeepSeekなどに対応します。ドキュメントにOllamaの記載はありません。",
          "ライセンスはFunctional Source Licenseで、OSIのオープンソースではなくソース公開型です。"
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
        label: "Typebotの入手方法",
        anchor: "get-it"
      },
      {
        label: "概要表",
        anchor: "at-a-glance"
      },
      {
        label: "できること",
        anchor: "what-is-typebot"
      },
      {
        label: "DockerでのTypebot導入手順",
        anchor: "setup"
      },
      {
        label: "サーバー要件",
        anchor: "hardware-requirements"
      },
      {
        label: "AIブロックとモデルの選択肢",
        anchor: "local-ai-tools"
      },
      {
        label: "使用例",
        anchor: "usage-examples"
      },
      {
        label: "よくある失敗",
        anchor: "common-mistakes"
      },
      {
        label: "プライバシーと制限",
        anchor: "privacy"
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
            text: "Typebotは、ブロックをフローにドラッグしてチャットボットやフォームを作るビジュアルビルダーです。"
          },
          {
            type: "plain-terms",
            text: "ホスト型サービスを使うことも、ビルダーとビューアを自分のサーバーで動かすこともでき、自分の認証情報でモデルプロバイダーを呼び出すAIブロックを追加できます。"
          }
        ],
        items: [
          "Typebotは、ビジュアルエディタ上のブロックからチャットボットとフォームを作ります。",
          "AIブロックには、OpenAI、Anthropic、Mistral、Groq、DeepSeek、Perplexity、ElevenLabsなどがあります。",
          "OpenAIの認証情報にはベースURLを任意で指定でき、ドキュメントは音声出力でOpenAI互換サーバーに触れています。",
          "ライセンスはFSL-1.1-Apache-2.0で、ソース公開型のライセンスです。2年後にApache 2.0に切り替わります。",
          "セルフホストには、Docker入りのサーバー、Postgresデータベース、サインインプロバイダーが必要です。"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorumはTypebotを実機で試していません。本レビューはプロジェクトの公式サイト、ドキュメント、GitHubリポジトリに基づきます。"
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Typebotの入手方法",
        content: [
          "**TypebotはDocker Composeでセルフホストします。composeファイルと環境変数のテンプレートを取得し、シークレットとサインインプロバイダーを設定してスタックを起動します。** ビルダーはポート8080、ビューアはポート8081で動作し、ターミナル、Docker、データベースが必要です。"
        ],
        columns: [
          "項目",
          "リンク"
        ],
        rows: [
          {
            "項目": "公式サイト",
            "リンク": "[typebot.com](https://typebot.com/)"
          },
          {
            "項目": "セルフホストの手順",
            "リンク": "[Dockerガイド](https://docs.typebot.com/self-hosting/deploy/docker)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[GitHubのTypebot](https://github.com/baptisteArno/typebot.io)"
          },
          {
            "項目": "OpenAIブロックのドキュメント",
            "リンク": "[OpenAIブロック](https://docs.typebot.com/editor/blocks/integrations/openai)"
          },
          {
            "項目": "料金",
            "リンク": "[Typebotの料金](https://typebot.com/pricing)"
          },
          {
            "項目": "プライバシーポリシー",
            "リンク": "[Typebotのプライバシーポリシー](https://typebot.com/privacy-policy)"
          },
          {
            "項目": "ライセンス",
            "リンク": "[ライセンス本文](https://github.com/baptisteArno/typebot.io/blob/main/LICENSE)"
          }
        ],
        note: "Typebotには無料プランのあるホスト型サービスもあります。このレビューはセルフホストを中心に扱います。"
      },
      atAGlance: {
        id: "at-a-glance",
        title: "概要表",
        columns: [
          "項目",
          "Typebot"
        ],
        rows: [
          {
            "項目": "バージョン",
            Typebot: "3.21.2"
          },
          {
            "項目": "最終更新",
            Typebot: "2026年12月30日"
          },
          {
            "項目": "ライセンス",
            Typebot: "FSL-1.1-Apache-2.0（ソース公開型）"
          },
          {
            "項目": "対応環境",
            Typebot: "LinuxサーバーのDocker、Webビルダー"
          },
          {
            "項目": "必要環境",
            Typebot: "Dockerが動くサーバー（モデル用の機材は不要）"
          },
          {
            "項目": "GPU",
            Typebot: "Typebotは使用せず、ローカルモデルには別途必要"
          },
          {
            "項目": "料金",
            Typebot: "無料プランあり、有料プランあり"
          },
          {
            "項目": "運営会社",
            Typebot: "Typebot SASU"
          }
        ]
      },
      whatIs: {
        id: "what-is-typebot",
        title: "Typebotでできること",
        content: [
          "**Typebotは、ブロックをつないだビジュアルなフローをチャットボットやフォームに変えます。** 公式サイトによれば、メッセージ、入力、ロジック、連携のブロックを追加し、独自ドメイン、埋め込みコンテナ、ポップアップ、チャットバブルなどで公開できます。",
          "セルフホスト版は2つのNext.jsアプリを動かします。フローを設計するビルダーと、訪問者が使うビューアで、Postgresデータベースに支えられています。",
          "料金ページには、typebotの数が無制限で月200チャットまでの無料プランがあり、有料プランはStarterとProと呼ばれています。"
        ]
      },
      setup: {
        id: "setup",
        title: "DockerでのTypebot導入手順",
        content: [
          "**Dockerガイドでは、Dockerが動くサーバー、2つのファイル、ログイン方法が必要です。**"
        ],
        numberedItems: [
          "[Dockerガイド](https://docs.typebot.com/self-hosting/deploy/docker)のとおり`docker-compose.yml`と`.env.example`（`.env`として保存）をダウンロードします。",
          "`openssl rand -base64 24`などで32文字のランダムな秘密鍵を作り、`.env`に設定します。",
          "メール、Google、GitHub、Facebook、GitLabのいずれか1つ以上でログインを設定します。",
          "`docker-compose up -d`を実行すると、ビルダーは8080番、ビューアーは8081番ポートで起動します。",
          "実際の利用者を受け付ける前に、HTTPS対応のリバースプロキシを置きます。"
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "サーバー要件",
        content: [
          "**Typebotはモデルを実行しないため、2つのWebアプリとデータベースが動くサーバーがあれば足ります。**"
        ],
        items: [
          "**サーバー：** LinuxなどDockerが動くホスト。",
          "**データベース：** composeファイルが作成するPostgres。",
          "**HTTPS：** TypebotはHTTPのみです。証明書はリバースプロキシで扱います。",
          "**ファイル添付：** S3互換ストレージは任意です。",
          "**ローカルモデル：** 互換サーバー経由で試す場合は、別途その性能が必要です。"
        ]
      },
      details: {
        id: "local-ai-tools",
        title: "AIブロックとモデル接続",
        content: [
          "**TypebotのAI機能は、自分で用意した認証情報でプロバイダーを呼び出す連携ブロックで、Typebotの中でモデルが動くことはありません。** リポジトリには、OpenAI、Anthropic、Mistral、Groq、DeepSeek、Perplexity、ElevenLabsのブロックと、NocoDBのブロックがあります。",
          "OpenAIの認証情報にはベースURLの任意入力欄があり、ツールチップはプロキシサーバーを例に挙げています。セルフホスト環境では環境変数OPENAI_BASE_URLも読み込めます。OpenAIブロックのドキュメントは、音声の項でAzure OpenAIやOpenAI互換サーバーなどのカスタムベースURLに触れていますが、OllamaやLocalAIの記載はありません。",
          "OpenAIブロックは別のベースURLを指定できますが、ローカルのモデルサーバーで動く操作はドキュメントに書かれていません。利用前にご自身の環境で確認してください。"
        ],
        columns: [
          "ブロック",
          "内容"
        ],
        rows: [
          {
            "ブロック": "OpenAI",
            "内容": "OpenAIを呼び出す。ベースURLは任意"
          },
          {
            "ブロック": "Anthropic、Mistral、Groq、DeepSeek",
            "内容": "自分のキーで各プロバイダーを呼び出す"
          },
          {
            "ブロック": "Perplexity",
            "内容": "Perplexity APIを呼び出す"
          },
          {
            "ブロック": "ElevenLabs",
            "内容": "ElevenLabs APIを呼び出す"
          },
          {
            "ブロック": "NocoDB",
            "内容": "フローをNocoDBのベースにつなぐ"
          }
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使用例",
        items: [
          "**問い合わせフォーム。** 名前と要件を順に聞き、Google SheetsやWebhookに送ります。",
          "**サポートボット。** よくある質問に答え、残りはメールで担当者に引き継ぎます。",
          "**フロー内のAI処理。** OpenAIやAnthropicのブロックで入力内容から返答案を作ります。",
          "**サイトへの設置。** ポップアップ、チャットバブル、埋め込みで公開します。日本語の文面もそのまま入力できます。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくある失敗",
        items: [
          "**ログイン手段を設定していない。** ガイドは1つ以上必須としています。",
          "**暗号化なしで公開する。** Typebot自体はSSLを処理しません。",
          "**バックアップなしで更新する。** 3.20.0はデータベースの移行を含み、開発元は事前のバックアップを求めています。",
          "**変数に入れたプロンプト。** 3.21.2以降は変数がそのまま挿入され、保存済みプロンプト内の`{{Name}}`は置き換わりません。",
          "**古いストレージ設定例。** 3.21より前のガイドでMinIOを設定した場合は新しいポリシーを適用してください。Typebotの更新では変わりません。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "プライバシーと制限",
        content: [
          "**自前ホストのガイドによると、データは自分で管理するPostgresデータベースとローカルのデータフォルダーに保存されます。AIブロックが送る内容は接続先プロバイダーによります。**"
        ],
        items: [
          "設定ドキュメントには、独自のキーや送信先を指定した場合に使うPostHog分析とOpenTelemetryエクスポートが任意設定として記載されています。",
          "Typebotのプライバシーポリシーは運営者をTypebot SASUとし、データは主に英国と欧州経済領域で処理されるとしていますが、住所や準拠法は記載されていません。",
          "公式サイトによれば、TypebotはAIプロバイダーに依存せず、AIプロバイダーに送るデータは自分で管理できます。",
          "接続するAIプロバイダーごとに規約とデータの扱いが異なります。訪問者のデータを送る前に確認してください。",
          "2026年12月24日から26日に公開された3.21.0〜3.21.2はセキュリティ更新版で、開発元は[できるだけ早い更新](https://github.com/baptisteArno/typebot.io/releases/tag/v3.21.2)を求めています。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Typebotと代替候補",
        content: [
          "いずれもフローを作るツールですが、目的は異なります。"
        ],
        columns: [
          "ツール",
          "向いている場合",
          "料金"
        ],
        rows: [
          {
            "ツール": "Typebot",
            "向いている場合": "セルフホストできるビジュアルなチャットボット・フォームビルダーがほしい場合",
            "料金": "無料プランあり、有料プランあり"
          },
          {
            "ツール": "[n8n](/ja/power-local-llm/n8n-review)",
            "向いている場合": "Ollama連携付きのワークフロー自動化がほしい場合",
            "料金": "セルフホストは無料、有料プランあり"
          },
          {
            "ツール": "[Flowise](/ja/power-local-llm/flowise-ai-visual-workflow-builder-review)",
            "向いている場合": "LLMフローとエージェント用のビジュアルビルダーがほしい場合",
            "料金": "無料、有料プランあり"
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
            q: "Typebotはオープンソースですか？",
            a: "TypebotはFunctional Source License（FSL-1.1-Apache-2.0）です。社内利用や非商用の教育・研究は認められますが、競合する商用サービスとして第三者に提供することはできません。各バージョンは2年後にApache 2.0になります。"
          },
          {
            q: "TypebotにGPUは必要ですか？",
            a: "いいえ。Typebotは自分でモデルを動かさず、ローカルモデルには別のサーバーに専用のハードウェアが必要です。"
          },
          {
            q: "データベースは必要ですか？",
            a: "はい。Dockerガイドは、ビルダーとビューア用のPostgresデータベースを構成します。"
          },
          {
            q: "セルフホストせずに使えますか？",
            a: "はい。Typebotには無料プランのあるホスト型サービスがあり、このレビューでは詳しく扱いません。"
          },
          {
            q: "Typebotでローカルモデルは使えますか？",
            a: "OpenAIの認証情報には任意のベースURL欄があり、音声出力の項目にはOpenAI互換サーバーの記載があります。OllamaやLocalAIの記載はありません。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "結論",
        content: [
          "自分のサーバーでチャットボットやフォームを画面上で作りたく、AIブロック用のプロバイダーを接続できる人に向いています。",
          "導入前の注意：ドキュメントにローカルモデルサーバーの記載はなく、ライセンスはソース公開型で競合する商用提供は禁止です。自前ホストにはDockerとデータベースが必要です。最近のリリースは脆弱性を修正しているため、最新に保ってください。"
        ]
      },
      sources: {
        id: "sources",
        title: "出典",
        items: [
          "[GitHub](https://github.com/baptisteArno/typebot.io) — README、ライセンス本文、リリース、ブロックのソース。",
          "[Typebot公式サイト](https://typebot.com/)と[料金](https://typebot.com/pricing) — 機能とプラン。",
          "[Dockerセルフホストガイド](https://docs.typebot.com/self-hosting/deploy/docker) — 導入手順とポート。",
          "[OpenAIブロックのドキュメント](https://docs.typebot.com/editor/blocks/integrations/openai) — 認証情報とベースURL。",
          "[プライバシーポリシー](https://typebot.com/privacy-policy) — 会社名と処理地域。",
          "[Release v3.21.2](https://github.com/baptisteArno/typebot.io/releases/tag/v3.21.2) — 最新版（セキュリティ修正）.",
          "[設定ドキュメント](https://docs.typebot.com/self-hosting/configuration) — 環境変数、分析とテレメトリの設定."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[n8nレビュー](/ja/power-local-llm/n8n-review) — ローカルモデルの選択肢があるワークフロー自動化。",
          "[Flowiseレビュー](/ja/power-local-llm/flowise-ai-visual-workflow-builder-review) — LLMフロー用のビジュアルビルダー。",
          "[ローカルAIアプリ一覧](/ja/directory) — ほかのローカルAIツール。"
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
    heroImage: "/images/typebot-review-hero-zh.webp",
    title: "Typebot 评测：可自托管的可视化聊天机器人与表单构建器",
    seoTitle: "Typebot.io 评测：可自托管的可视化聊天机器人",
    intro: "Typebot 是一款可视化聊天机器人与表单构建器，可用 Docker 部署在自己的服务器上。其 AI 功能是调用您所接入服务商的模块。本评测介绍部署步骤、环境要求、AI 模块、许可证和替代工具。",
    metaDescription: "用 Typebot 拖拽模块即可制作聊天机器人和表单，并用 Docker 自托管；内置 OpenAI、Anthropic、Mistral 等 AI 模块。",
    twitterDescription: "Typebot 评测：拖拽式聊天机器人与表单构建器，可用 Docker 自托管，AI 模块使用您自己的服务商密钥。",
    audience: "想要自托管聊天机器人或表单工具、需要了解其 AI 模块如何连接模型的构建者。",
    readTime: "阅读约5分钟",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "typebot review",
    targetKeywords: [
      "typebot 评测",
      "typebot 自托管",
      "typebot openai 基础 url",
      "typebot ai",
      "自托管聊天机器人构建器"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Typebot 让您通过拖拽模块搭建聊天机器人和表单，并用 Docker 把编辑器和机器人部署在自己的服务器上。** AI 模块使用您自己的密钥调用 OpenAI、Anthropic、Mistral 等服务。它也提供带免费套餐的托管版本。",
    quickAnswerTop: {
      zh: {
        question: "Typebot 适合做什么？",
        answer: "适合用可视化方式搭建聊天机器人和表单，并把流程和结果保存在自己的服务器上：在构建器中设计，再以弹窗、聊天气泡、嵌入或自定义域名发布。",
        bullets: [
          "自托管需要 Docker、Postgres 数据库和至少一种登录方式。",
          "AI 模块涵盖 OpenAI、Anthropic、Mistral、Groq、DeepSeek 等；文档未提到 Ollama。",
          "许可证为 Functional Source License，属于源码可见，而非 OSI 认定的开源。"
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
        label: "获取 Typebot",
        anchor: "get-it"
      },
      {
        label: "概览",
        anchor: "at-a-glance"
      },
      {
        label: "功能",
        anchor: "what-is-typebot"
      },
      {
        label: "如何用 Docker 部署 Typebot",
        anchor: "setup"
      },
      {
        label: "服务器要求",
        anchor: "hardware-requirements"
      },
      {
        label: "AI 模块与模型选项",
        anchor: "local-ai-tools"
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
            text: "Typebot 是一个可视化构建器，把模块拖进流程即可做出聊天机器人或表单。"
          },
          {
            type: "plain-terms",
            text: "你可以使用托管服务，也可以在自己的服务器上运行构建器和查看器，并添加用你的凭据调用模型提供商的 AI 模块。"
          }
        ],
        items: [
          "Typebot 在可视化编辑器中用模块构建聊天机器人和表单。",
          "AI 模块包括 OpenAI、Anthropic、Mistral、Groq、DeepSeek、Perplexity 和 ElevenLabs。",
          "OpenAI 凭据接受可选的基础 URL，文档在语音输出处提到兼容 OpenAI 的服务器。",
          "许可证为 FSL-1.1-Apache-2.0，属于源码可用许可证，两年后转为 Apache 2.0。",
          "自托管需要装有 Docker 的服务器、Postgres 数据库和登录提供商。"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum 未对 Typebot 进行实测。本评测依据该项目的官网、文档和 GitHub 仓库。"
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "获取 Typebot",
        content: [
          "**用 Docker Compose 自托管 Typebot：下载 compose 文件和环境变量模板，设置密钥和登录提供商，然后启动整套服务。** 构建器运行在 8080 端口，查看器在 8081 端口；需要终端、Docker 和数据库。"
        ],
        columns: [
          "项目",
          "链接"
        ],
        rows: [
          {
            "项目": "官网",
            "链接": "[typebot.com](https://typebot.com/)"
          },
          {
            "项目": "自托管指南",
            "链接": "[Docker 指南](https://docs.typebot.com/self-hosting/deploy/docker)"
          },
          {
            "项目": "源代码",
            "链接": "[GitHub 上的 Typebot](https://github.com/baptisteArno/typebot.io)"
          },
          {
            "项目": "OpenAI 模块文档",
            "链接": "[OpenAI 模块](https://docs.typebot.com/editor/blocks/integrations/openai)"
          },
          {
            "项目": "定价",
            "链接": "[Typebot 定价](https://typebot.com/pricing)"
          },
          {
            "项目": "隐私政策",
            "链接": "[Typebot 隐私政策](https://typebot.com/privacy-policy)"
          },
          {
            "项目": "许可证",
            "链接": "[许可证全文](https://github.com/baptisteArno/typebot.io/blob/main/LICENSE)"
          }
        ],
        note: "Typebot 也提供带免费方案的托管服务；本评测侧重自托管。"
      },
      atAGlance: {
        id: "at-a-glance",
        title: "概览",
        columns: [
          "项目",
          "Typebot"
        ],
        rows: [
          {
            "项目": "版本",
            Typebot: "3.21.2"
          },
          {
            "项目": "最后更新",
            Typebot: "2026年12月30日"
          },
          {
            "项目": "许可证",
            Typebot: "FSL-1.1-Apache-2.0（源码可用）"
          },
          {
            "项目": "平台",
            Typebot: "Linux 服务器上的 Docker；网页构建器"
          },
          {
            "项目": "硬件",
            Typebot: "运行 Docker 的服务器；无需模型硬件"
          },
          {
            "项目": "GPU",
            Typebot: "Typebot 不使用；本地模型需自备"
          },
          {
            "项目": "价格",
            Typebot: "免费方案；付费方案"
          },
          {
            "项目": "公司",
            Typebot: "Typebot SASU"
          }
        ]
      },
      whatIs: {
        id: "what-is-typebot",
        title: "Typebot 能做什么",
        content: [
          "**Typebot 把可视化的模块流程变成聊天机器人或表单。** 据官网，你添加消息、输入、逻辑和集成模块，然后通过自定义域名、嵌入式容器、弹窗或聊天气泡部署。",
          "自托管安装会运行两个 Next.js 应用：用于设计流程的构建器，和供访客使用的查看器，由 Postgres 数据库支撑。",
          "定价页面列出一个免费方案，包含无限个 typebot 和每月 200 次对话；付费方案称为 Starter 和 Pro。"
        ]
      },
      setup: {
        id: "setup",
        title: "如何用 Docker 部署 Typebot",
        content: [
          "**按 Docker 指南，需要一台装有 Docker 的服务器、两个文件和一种登录方式。**"
        ],
        numberedItems: [
          "按 [Docker 指南](https://docs.typebot.com/self-hosting/deploy/docker)下载 `docker-compose.yml` 和 `.env.example`（保存为 `.env`）。",
          "生成 32 个字符的随机密钥，例如用 `openssl rand -base64 24`，填入 `.env`。",
          "至少配置一种登录方式：邮箱、Google、GitHub、Facebook 或 GitLab。",
          "运行 `docker-compose up -d`；构建器使用 8080 端口，查看器使用 8081 端口。",
          "正式对外使用前，在前面加一个带 HTTPS 的反向代理。"
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "服务器要求",
        content: [
          "**Typebot 不运行模型，服务器只需能运行两个 Web 应用和一个数据库。**"
        ],
        items: [
          "**服务器：** Linux 或其他装有 Docker 的主机。",
          "**数据库：** 由 compose 文件创建的 Postgres。",
          "**HTTPS：** Typebot 只提供 HTTP，证书由反向代理处理。",
          "**文件上传：** S3 兼容存储为可选项。",
          "**本地模型：** 若通过兼容服务器尝试，需要另备硬件。"
        ]
      },
      details: {
        id: "local-ai-tools",
        title: "AI 模块与模型连接",
        content: [
          "**Typebot 的 AI 功能是用你提供的凭据调用提供商的集成模块，Typebot 自身不运行任何模型。** 仓库包含 OpenAI、Anthropic、Mistral、Groq、DeepSeek、Perplexity 和 ElevenLabs 的模块，以及一个 NocoDB 模块。",
          "OpenAI 凭据有可选的基础 URL 字段，其提示建议用于代理服务器；自托管安装也可以读取环境变量 OPENAI_BASE_URL。OpenAI 模块文档在语音部分提到自定义基础 URL，例如 Azure OpenAI 或兼容 OpenAI 的服务器；没有提到 Ollama 或 LocalAI。",
          "OpenAI 模块可以填写其他基础 URL，但文档没有说明哪些操作适用于本地模型服务器，使用前请用自己的服务器确认。"
        ],
        columns: [
          "模块",
          "作用"
        ],
        rows: [
          {
            "模块": "OpenAI",
            "作用": "调用 OpenAI，基础 URL 可选"
          },
          {
            "模块": "Anthropic、Mistral、Groq、DeepSeek",
            "作用": "用你的密钥调用这些提供商"
          },
          {
            "模块": "Perplexity",
            "作用": "调用 Perplexity API"
          },
          {
            "模块": "ElevenLabs",
            "作用": "调用 ElevenLabs API"
          },
          {
            "模块": "NocoDB",
            "作用": "把流程连接到 NocoDB 的 Base"
          }
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使用示例",
        items: [
          "**线索表单。** 分步询问姓名和需求，发送到 Google Sheets 或 webhook。",
          "**客服机器人。** 回答常见问题，其余通过邮件交给团队。",
          "**流程中的 AI 步骤。** 让 OpenAI 或 Anthropic 模块根据访客输入起草回复。",
          "**嵌入网站。** 以弹窗、聊天气泡或嵌入容器发布。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        items: [
          "**未配置登录方式。** 指南要求至少一种，否则无法登录。",
          "**直接暴露 HTTP。** Typebot 本身不处理 SSL。",
          "**不备份就升级。** 3.20.0 增加了数据库迁移，开发者要求先备份。",
          "**提示词存在变量里。** 3.21.2 起变量原样插入，存储提示词中的 `{{Name}}` 不再被替换。",
          "**旧的存储示例。** 若 3.21 之前按指南配置过 MinIO，请应用新的存储策略；升级 Typebot 不会自动修改。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "隐私与限制",
        content: [
          "**据自托管指南，自建实例把数据保存在您掌控的 Postgres 数据库和本地数据文件夹中；AI 模块发送什么取决于所接入的服务商。**"
        ],
        items: [
          "配置文档把 PostHog 分析和 OpenTelemetry 导出列为可选设置，需要您自己提供密钥或接收地址。",
          "Typebot 的隐私政策点名 Typebot SASU，称数据主要在英国和欧洲经济区处理；没有给出地址或适用法律。",
          "据官网，Typebot 不绑定 AI 提供商，你可以控制发送给 AI 提供商的数据。",
          "每个接入的 AI 服务商都有自己的条款和数据处理方式，发送访客数据前请先阅读。",
          "2026年12月24日至26日发布的 3.21.0 至 3.21.2 是安全版本，开发者要求[尽快升级](https://github.com/baptisteArno/typebot.io/releases/tag/v3.21.2)。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Typebot 与同类工具",
        content: [
          "这些工具都能构建流程，但面向的任务不同。"
        ],
        columns: [
          "工具",
          "适合场景",
          "价格"
        ],
        rows: [
          {
            "工具": "Typebot",
            "适合场景": "想要可自托管的可视化聊天机器人或表单构建器时",
            "价格": "免费方案；付费方案"
          },
          {
            "工具": "[n8n](/zh/power-local-llm/n8n-review)",
            "适合场景": "想要带 Ollama 连接的工作流自动化时",
            "价格": "自托管免费；付费方案"
          },
          {
            "工具": "[Flowise](/zh/power-local-llm/flowise-ai-visual-workflow-builder-review)",
            "适合场景": "想要用于 LLM 流程和智能体的可视化构建器时",
            "价格": "免费；付费方案"
          },
          {
            "工具": "[Dify](/zh/power-local-llm/dify-ai-workflow-builder-review)",
            "适合场景": "想要带工作流画布的 LLM 应用构建器时",
            "价格": "免费；付费方案"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "Typebot 是开源的吗？",
            a: "Typebot 采用 Functional Source License（FSL-1.1-Apache-2.0）。它允许内部使用以及非商业的教育和研究，但不允许作为竞争性商业产品提供给他人。每个版本两年后转为 Apache 2.0。"
          },
          {
            q: "Typebot 需要 GPU 吗？",
            a: "不需要。Typebot 自己不运行模型；本地模型需要在另一台服务器上配备自己的硬件。"
          },
          {
            q: "需要数据库吗？",
            a: "需要。Docker 指南会为构建器和查看器配置 Postgres 数据库。"
          },
          {
            q: "不自托管也能用吗？",
            a: "可以。Typebot 提供带免费方案的托管服务，本评测不详细介绍。"
          },
          {
            q: "Typebot 能使用本地模型吗？",
            a: "OpenAI 凭据有可选的基础 URL，文档在语音输出部分提到 OpenAI 兼容服务器，但未提及 Ollama 或 LocalAI。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: [
          "如果您想在自己的服务器上用可视化方式搭建聊天机器人或表单，并愿意为 AI 模块接入服务商，Typebot 值得选择。",
          "安装前须知：文档未列出本地模型服务器；许可证为源码可见并禁止竞争性商业提供；自托管需要 Docker 和数据库；近期版本修复了安全问题，请保持更新。"
        ]
      },
      sources: {
        id: "sources",
        title: "来源",
        items: [
          "[GitHub](https://github.com/baptisteArno/typebot.io) — README、许可证全文、发布版本和模块源码。",
          "[Typebot 官网](https://typebot.com/)和[定价](https://typebot.com/pricing) — 功能与方案。",
          "[Docker 自托管指南](https://docs.typebot.com/self-hosting/deploy/docker) — 安装步骤和端口。",
          "[OpenAI 模块文档](https://docs.typebot.com/editor/blocks/integrations/openai) — 凭据与基础 URL。",
          "[隐私政策](https://typebot.com/privacy-policy) — 公司名称和处理地区。",
          "[Release v3.21.2](https://github.com/baptisteArno/typebot.io/releases/tag/v3.21.2) — 最新版本（安全修复）.",
          "[配置文档](https://docs.typebot.com/self-hosting/configuration) — 环境变量、分析与遥测设置."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
          "[n8n 评测](/zh/power-local-llm/n8n-review) — 带本地模型选项的工作流自动化。",
          "[Flowise 评测](/zh/power-local-llm/flowise-ai-visual-workflow-builder-review) — 用于 LLM 流程的可视化构建器。",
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
    heroImage: "/images/typebot-review-hero-pt.webp",
    title: "Typebot Análise: criador visual de chatbots auto-hospedado",
    seoTitle: "Typebot.io Análise: criador visual de chatbots próprio",
    intro: "O Typebot é um criador visual de chatbots e formulários que você pode rodar no seu servidor com Docker. Os recursos de IA são blocos que chamam o provedor que você conectar. Esta análise trata de instalação, requisitos, blocos de IA, licença e alternativas.",
    metaDescription: "No Typebot você arrasta blocos para criar chatbots e formulários e os hospeda com Docker, com blocos de IA para OpenAI, Anthropic, Mistral e mais.",
    twitterDescription: "Análise do Typebot: criador de chatbots e formulários de arrastar e soltar, auto-hospedável com Docker, com blocos de IA que usam suas próprias chaves.",
    audience: "Criadores que querem uma ferramenta de chatbots ou formulários auto-hospedada e precisam saber como os blocos de IA se conectam aos modelos.",
    readTime: "5 min de leitura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "typebot review",
    targetKeywords: [
      "análise typebot",
      "typebot auto-hospedado",
      "typebot url base openai",
      "typebot ia",
      "criador de chatbots auto-hospedado"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**O Typebot permite criar chatbots e formulários arrastando blocos para um fluxo e hospedar o editor e os bots no seu próprio servidor com Docker.** Os blocos de IA chamam provedores como OpenAI, Anthropic e Mistral com suas chaves. Também há um serviço hospedado com plano gratuito.",
    quickAnswerTop: {
      pt: {
        question: "Para que serve o Typebot?",
        answer: "O Typebot serve para criar chatbots e formulários visualmente e manter fluxos e resultados no seu servidor: você desenha no editor e publica como pop-up, balão de chat, conteúdo incorporado ou domínio próprio.",
        bullets: [
          "A auto-hospedagem precisa de Docker, um banco Postgres e pelo menos um método de login.",
          "Há blocos de IA para OpenAI, Anthropic, Mistral, Groq, DeepSeek e outros; a documentação não cita o Ollama.",
          "A licença é a Functional Source License: código disponível, mas não é open source pela OSI."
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
        label: "Obter o Typebot",
        anchor: "get-it"
      },
      {
        label: "Visão geral",
        anchor: "at-a-glance"
      },
      {
        label: "O que faz",
        anchor: "what-is-typebot"
      },
      {
        label: "Como instalar o Typebot com Docker",
        anchor: "setup"
      },
      {
        label: "Requisitos do servidor",
        anchor: "hardware-requirements"
      },
      {
        label: "Blocos de IA e opções de modelo",
        anchor: "local-ai-tools"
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
            text: "O Typebot é um criador visual em que você arrasta blocos para um fluxo e monta um chatbot ou um formulário."
          },
          {
            type: "plain-terms",
            text: "Você pode usar o serviço hospedado ou executar o criador e o visualizador no seu próprio servidor, e adicionar blocos de IA que chamam um provedor de modelos com as suas credenciais."
          }
        ],
        items: [
          "O Typebot monta chatbots e formulários a partir de blocos em um editor visual.",
          "Os blocos de IA incluem OpenAI, Anthropic, Mistral, Groq, DeepSeek, Perplexity e ElevenLabs.",
          "As credenciais da OpenAI aceitam uma URL base opcional e a documentação menciona um servidor compatível com OpenAI para a saída de voz.",
          "A licença é a FSL-1.1-Apache-2.0, de código-fonte disponível, que passa a Apache 2.0 após dois anos.",
          "Auto-hospedar exige um servidor com Docker, um banco Postgres e um provedor de login."
        ],
        callouts: [
          {
            type: "note",
            text: "A PromptQuorum não testou o Typebot na prática. Esta análise se baseia no site, na documentação e no repositório do projeto no GitHub."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Obter o Typebot",
        content: [
          "**Auto-hospede o Typebot com Docker Compose: baixe o arquivo compose e o modelo de ambiente, defina um segredo e um provedor de login e inicie a pilha.** O criador roda na porta 8080 e o visualizador na 8081; são necessários um terminal, o Docker e um banco de dados."
        ],
        columns: [
          "Item",
          "Link"
        ],
        rows: [
          {
            Item: "Site",
            Link: "[typebot.com](https://typebot.com/)"
          },
          {
            Item: "Guia de auto-hospedagem",
            Link: "[Guia do Docker](https://docs.typebot.com/self-hosting/deploy/docker)"
          },
          {
            Item: "Código-fonte",
            Link: "[Typebot no GitHub](https://github.com/baptisteArno/typebot.io)"
          },
          {
            Item: "Documentação do bloco OpenAI",
            Link: "[Bloco OpenAI](https://docs.typebot.com/editor/blocks/integrations/openai)"
          },
          {
            Item: "Preços",
            Link: "[Preços do Typebot](https://typebot.com/pricing)"
          },
          {
            Item: "Política de privacidade",
            Link: "[Política de privacidade do Typebot](https://typebot.com/privacy-policy)"
          },
          {
            Item: "Licença",
            Link: "[Texto da licença](https://github.com/baptisteArno/typebot.io/blob/main/LICENSE)"
          }
        ],
        note: "O Typebot também oferece um serviço hospedado com plano gratuito; esta análise foca na auto-hospedagem."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "Visão geral",
        columns: [
          "Atributo",
          "Typebot"
        ],
        rows: [
          {
            Atributo: "Versão",
            Typebot: "3.21.2"
          },
          {
            Atributo: "Última atualização",
            Typebot: "30 de dezembro de 2026"
          },
          {
            Atributo: "Licença",
            Typebot: "FSL-1.1-Apache-2.0 (código-fonte disponível)"
          },
          {
            Atributo: "Plataforma",
            Typebot: "Docker em servidor Linux; criador web"
          },
          {
            Atributo: "Hardware",
            Typebot: "Servidor com Docker; sem hardware para modelos"
          },
          {
            Atributo: "GPU",
            Typebot: "Não usada pelo Typebot; um modelo local precisa da sua"
          },
          {
            Atributo: "Preço",
            Typebot: "Plano gratuito; planos pagos"
          },
          {
            Atributo: "Empresa",
            Typebot: "Typebot SASU"
          }
        ]
      },
      whatIs: {
        id: "what-is-typebot",
        title: "O que o Typebot faz",
        content: [
          "**O Typebot transforma um fluxo visual de blocos em um chatbot ou formulário.** Segundo o site, você adiciona blocos de mensagem, entrada, lógica e integração e o publica por domínios personalizados, contêineres incorporados, pop-ups ou balões de chat.",
          "A instalação auto-hospedada executa dois apps Next.js, um criador onde você desenha os fluxos e um visualizador onde os visitantes os usam, apoiados em um banco Postgres.",
          "A página de preços lista um plano gratuito com typebots ilimitados e 200 conversas por mês; os planos pagos se chamam Starter e Pro."
        ]
      },
      setup: {
        id: "setup",
        title: "Como instalar o Typebot com Docker",
        content: [
          "**Segundo o guia do Docker, é preciso um servidor com Docker, dois arquivos e um método de login.**"
        ],
        numberedItems: [
          "Baixe `docker-compose.yml` e `.env.example` (salvo como `.env`) como mostra o [guia do Docker](https://docs.typebot.com/self-hosting/deploy/docker).",
          "Gere um segredo aleatório de 32 caracteres, por exemplo com `openssl rand -base64 24`, e coloque-o no `.env`.",
          "Configure pelo menos um login: e-mail, Google, GitHub, Facebook ou GitLab.",
          "Execute `docker-compose up -d`; o editor sobe na porta 8080 e o visualizador na 8081.",
          "Coloque um proxy reverso com HTTPS na frente antes de receber visitantes reais."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Requisitos do servidor",
        content: [
          "**O Typebot não executa modelos: o servidor precisa do que dois apps web e um banco de dados pedem.**"
        ],
        items: [
          "**Servidor:** Linux ou outro host com Docker.",
          "**Banco de dados:** Postgres, criado pelo arquivo compose.",
          "**HTTPS:** o Typebot só serve HTTP; um proxy reverso cuida dos certificados.",
          "**Uploads:** armazenamento compatível com S3 é opcional.",
          "**Modelo local:** se testar um por um servidor compatível, ele precisa de hardware próprio."
        ]
      },
      details: {
        id: "local-ai-tools",
        title: "Blocos de IA e conexões de modelos",
        content: [
          "**Os recursos de IA do Typebot são blocos de integração que chamam um provedor com as credenciais que você fornece; nenhum modelo roda dentro do Typebot.** O repositório inclui blocos para OpenAI, Anthropic, Mistral, Groq, DeepSeek, Perplexity e ElevenLabs, além de um bloco para o NocoDB.",
          "As credenciais da OpenAI têm um campo opcional de URL base cuja dica sugere servidores proxy, e uma instalação auto-hospedada também pode ler a variável de ambiente OPENAI_BASE_URL. A documentação do bloco OpenAI menciona, na seção de voz, uma URL base personalizada como Azure OpenAI ou um servidor compatível com OpenAI; ela não cita Ollama nem LocalAI.",
          "O bloco OpenAI aceita outra URL base, mas a documentação não diz quais ações funcionam com um servidor de modelo local: confira com o seu antes de depender disso."
        ],
        columns: [
          "Bloco",
          "O que faz"
        ],
        rows: [
          {
            Bloco: "OpenAI",
            "O que faz": "Chama a OpenAI, com URL base opcional"
          },
          {
            Bloco: "Anthropic, Mistral, Groq, DeepSeek",
            "O que faz": "Chamam esses provedores com a sua chave"
          },
          {
            Bloco: "Perplexity",
            "O que faz": "Chama a API da Perplexity"
          },
          {
            Bloco: "ElevenLabs",
            "O que faz": "Chama a API da ElevenLabs"
          },
          {
            Bloco: "NocoDB",
            "O que faz": "Conecta um fluxo a uma base do NocoDB"
          }
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemplos de uso",
        items: [
          "**Formulário de leads.** Peça nome e necessidade passo a passo e envie ao Google Sheets ou a um webhook.",
          "**Bot de suporte.** Responda dúvidas comuns e passe o resto à equipe por e-mail.",
          "**Etapa de IA no fluxo.** Um bloco OpenAI ou Anthropic redige a resposta a partir do que foi digitado.",
          "**Incorporar ao site.** Publique como pop-up, balão de chat ou contêiner incorporado."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        items: [
          "**Nenhum provedor de login.** O guia exige pelo menos um; sem ele você não entra.",
          "**Expor HTTP puro.** O Typebot não faz a terminação SSL.",
          "**Atualizar sem backup.** A versão 3.20.0 trouxe migrações de banco e o desenvolvedor pede backup antes.",
          "**Prompts em variáveis.** Desde a 3.21.2 a variável é inserida como está: `{{Name}}` dentro de um prompt salvo não é mais preenchido.",
          "**Exemplo antigo de armazenamento.** Se configurou o MinIO pelo guia antes da 3.21, aplique a nova política; atualizar o Typebot não a muda."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Privacidade e limites",
        content: [
          "**Segundo o guia de auto-hospedagem, uma instalação própria guarda os dados em um banco Postgres e em uma pasta local sob seu controle; o que um bloco de IA envia depende do provedor conectado.**"
        ],
        items: [
          "A documentação de configuração lista a análise PostHog e a exportação OpenTelemetry como ajustes opcionais que exigem chave ou destino próprios.",
          "A política de privacidade do Typebot nomeia a Typebot SASU e diz que os dados são tratados principalmente no Reino Unido e no Espaço Econômico Europeu; não informa endereço nem lei aplicável.",
          "Segundo o site, o Typebot é independente de provedor de IA e você mantém o controle dos dados enviados aos provedores.",
          "Cada provedor de IA conectado tem termos e tratamento de dados próprios; leia-os antes de enviar dados de visitantes.",
          "As versões 3.21.0 a 3.21.2, lançadas de 24 a 26 de dezembro de 2026, são versões de segurança; o desenvolvedor pede para [atualizar o quanto antes](https://github.com/baptisteArno/typebot.io/releases/tag/v3.21.2)."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Typebot frente às alternativas",
        content: [
          "Estas ferramentas criam fluxos, mas miram tarefas diferentes."
        ],
        columns: [
          "Ferramenta",
          "Escolha se",
          "Preço"
        ],
        rows: [
          {
            Ferramenta: "Typebot",
            "Escolha se": "Você quer um criador visual de chatbots ou formulários auto-hospedável",
            "Preço": "Plano gratuito; planos pagos"
          },
          {
            Ferramenta: "[n8n](/pt/power-local-llm/n8n-review)",
            "Escolha se": "Você quer automação de fluxos com conexão ao Ollama",
            "Preço": "Grátis auto-hospedado; planos pagos"
          },
          {
            Ferramenta: "[Flowise](/pt/power-local-llm/flowise-ai-visual-workflow-builder-review)",
            "Escolha se": "Você quer um criador visual de fluxos de LLM e agentes",
            "Preço": "Grátis; planos pagos"
          },
          {
            Ferramenta: "[Dify](/pt/power-local-llm/dify-ai-workflow-builder-review)",
            "Escolha se": "Você quer um criador de apps de LLM com tela de fluxos",
            "Preço": "Grátis; planos pagos"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "O Typebot é de código aberto?",
            a: "O Typebot usa a Functional Source License (FSL-1.1-Apache-2.0). Ela permite uso interno e ensino e pesquisa não comerciais, mas não oferecê-lo a terceiros como produto comercial concorrente. Cada versão passa a Apache 2.0 após dois anos."
          },
          {
            q: "O Typebot precisa de GPU?",
            a: "Não. O Typebot não executa modelos por conta própria; um modelo local precisa do próprio hardware em um servidor separado."
          },
          {
            q: "Precisa de banco de dados?",
            a: "Sim. O guia do Docker configura um banco Postgres para o criador e o visualizador."
          },
          {
            q: "Posso usar sem auto-hospedar?",
            a: "Sim. O Typebot oferece um serviço hospedado com plano gratuito, que esta análise não detalha."
          },
          {
            q: "O Typebot pode usar um modelo local?",
            a: "As credenciais da OpenAI têm uma URL base opcional, e a documentação cita um servidor compatível com a OpenAI para saída de voz. Não nomeia Ollama nem LocalAI."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: [
          "O Typebot vale a pena se você quer um criador visual de chatbots ou formulários no próprio servidor e aceita conectar um provedor para os blocos de IA.",
          "Antes de instalar: a documentação não cita nenhum servidor de modelo local, a licença é de código disponível e proíbe ofertas comerciais concorrentes, a auto-hospedagem exige Docker e banco de dados, e as versões recentes corrigem falhas de segurança, então mantenha atualizado."
        ]
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[GitHub](https://github.com/baptisteArno/typebot.io) — README, texto da licença, versões e código dos blocos.",
          "[Site do Typebot](https://typebot.com/) e [preços](https://typebot.com/pricing) — recursos e planos.",
          "[Guia de auto-hospedagem com Docker](https://docs.typebot.com/self-hosting/deploy/docker) — passos de instalação e portas.",
          "[Documentação do bloco OpenAI](https://docs.typebot.com/editor/blocks/integrations/openai) — credenciais e URL base.",
          "[Política de privacidade](https://typebot.com/privacy-policy) — nome da empresa e locais de tratamento.",
          "[Release v3.21.2](https://github.com/baptisteArno/typebot.io/releases/tag/v3.21.2) — versão mais recente, correção de segurança.",
          "[Documentação de configuração](https://docs.typebot.com/self-hosting/configuration) — variáveis de ambiente, análise e telemetria."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leituras relacionadas",
        items: [
          "[Análise do n8n](/pt/power-local-llm/n8n-review) — automação de fluxos com opção de modelo local.",
          "[Análise do Flowise](/pt/power-local-llm/flowise-ai-visual-workflow-builder-review) — um criador visual de fluxos de LLM.",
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
    heroImage: "/images/typebot-review-hero-ar.webp",
    title: "مراجعة Typebot: منشئ مرئي لروبوتات الدردشة على خادمك",
    seoTitle: "مراجعة Typebot.io: منشئ روبوتات دردشة ذاتي الاستضافة",
    intro: "Typebot منشئ مرئي لروبوتات الدردشة والنماذج يمكنك تشغيله على خادمك بـ Docker. وميزاته الذكية كتل تستدعي المزوّد الذي تربطه. تتناول هذه المراجعة الإعداد والمتطلبات وكتل الذكاء الاصطناعي والترخيص والبدائل.",
    metaDescription: "في Typebot تسحب الكتل لبناء روبوتات دردشة ونماذج وتستضيفها بـ Docker، مع كتل ذكاء اصطناعي لـ OpenAI وAnthropic وMistral وغيرها.",
    twitterDescription: "مراجعة Typebot: منشئ روبوتات دردشة ونماذج بالسحب والإفلات تستضيفه بنفسك بـ Docker، مع كتل ذكاء اصطناعي تستخدم مفاتيحك.",
    audience: "منشئون يريدون أداة روبوتات دردشة أو نماذج ذاتية الاستضافة ويحتاجون إلى معرفة كيف ترتبط كتل الذكاء الاصطناعي بالنماذج.",
    readTime: "قراءة 5 دقائق",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "typebot review",
    targetKeywords: [
      "مراجعة typebot",
      "typebot استضافة ذاتية",
      "typebot عنوان openai أساسي",
      "typebot ذكاء اصطناعي",
      "منشئ روبوتات دردشة ذاتي الاستضافة"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**يتيح لك Typebot بناء روبوتات الدردشة والنماذج بسحب الكتل إلى مسار، واستضافة المحرر والروبوتات على خادمك بـ Docker.** وتستدعي كتل الذكاء الاصطناعي مزوّدين مثل OpenAI وAnthropic وMistral بمفاتيحك. وتتوفر أيضًا خدمة مستضافة بخطة مجانية.",
    quickAnswerTop: {
      ar: {
        question: "فيمَ يفيد Typebot؟",
        answer: "يفيد في بناء روبوتات الدردشة والنماذج بصريًا مع إبقاء المسارات والنتائج على خادمك: تصمم في المنشئ ثم تنشر كنافذة منبثقة أو فقاعة دردشة أو تضمين أو نطاق خاص.",
        bullets: [
          "الاستضافة الذاتية تحتاج Docker وقاعدة Postgres وطريقة تسجيل دخول واحدة على الأقل.",
          "توجد كتل لـ OpenAI وAnthropic وMistral وGroq وDeepSeek وغيرها، ولا تذكر الوثائق Ollama.",
          "الترخيص هو Functional Source License: المصدر متاح لكنه ليس مفتوح المصدر وفق OSI."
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
        label: "الحصول على Typebot",
        anchor: "get-it"
      },
      {
        label: "نظرة سريعة",
        anchor: "at-a-glance"
      },
      {
        label: "ماذا يفعل",
        anchor: "what-is-typebot"
      },
      {
        label: "كيفية إعداد Typebot بـ Docker",
        anchor: "setup"
      },
      {
        label: "متطلبات الخادم",
        anchor: "hardware-requirements"
      },
      {
        label: "كتل الذكاء الاصطناعي والنماذج",
        anchor: "local-ai-tools"
      },
      {
        label: "أمثلة على الاستخدام",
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
            text: "Typebot منشئ مرئي تسحب فيه الكتل إلى مخطط لصنع روبوت دردشة أو نموذج."
          },
          {
            type: "plain-terms",
            text: "يمكنك استخدام الخدمة المستضافة أو تشغيل المنشئ والعارض على خادمك، وإضافة كتل ذكاء اصطناعي تستدعي مزوّد نماذج ببيانات اعتمادك."
          }
        ],
        items: [
          "يبني Typebot روبوتات الدردشة والنماذج من كتل في محرر مرئي.",
          "تشمل كتل الذكاء الاصطناعي OpenAI وAnthropic وMistral وGroq وDeepSeek وPerplexity وElevenLabs.",
          "تقبل بيانات اعتماد OpenAI عنوانًا أساسيًا اختياريًا، ويذكر التوثيق خادمًا متوافقًا مع OpenAI لإخراج الصوت.",
          "الترخيص FSL-1.1-Apache-2.0 وهو ترخيص متاح المصدر يتحول إلى Apache 2.0 بعد عامين.",
          "تتطلب الاستضافة الذاتية خادمًا يعمل عليه Docker وقاعدة بيانات Postgres ومزوّد تسجيل دخول."
        ],
        callouts: [
          {
            type: "note",
            text: "لم تختبر PromptQuorum أداة Typebot عمليًا. تستند هذه المراجعة إلى موقع المشروع ووثائقه ومستودعه على GitHub."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "الحصول على Typebot",
        content: [
          "**استضف Typebot بنفسك بـ Docker Compose: نزّل ملف compose وقالب البيئة، واضبط سرًّا ومزوّد تسجيل دخول، ثم شغّل الحزمة.** يعمل المنشئ على المنفذ 8080 والعارض على المنفذ 8081؛ ويلزم سطر أوامر وDocker وقاعدة بيانات."
        ],
        columns: [
          "البند",
          "الرابط"
        ],
        rows: [
          {
            "البند": "الموقع",
            "الرابط": "[typebot.com](https://typebot.com/)"
          },
          {
            "البند": "دليل الاستضافة الذاتية",
            "الرابط": "[دليل Docker](https://docs.typebot.com/self-hosting/deploy/docker)"
          },
          {
            "البند": "الشيفرة المصدرية",
            "الرابط": "[Typebot على GitHub](https://github.com/baptisteArno/typebot.io)"
          },
          {
            "البند": "توثيق كتلة OpenAI",
            "الرابط": "[كتلة OpenAI](https://docs.typebot.com/editor/blocks/integrations/openai)"
          },
          {
            "البند": "الأسعار",
            "الرابط": "[أسعار Typebot](https://typebot.com/pricing)"
          },
          {
            "البند": "سياسة الخصوصية",
            "الرابط": "[سياسة خصوصية Typebot](https://typebot.com/privacy-policy)"
          },
          {
            "البند": "الترخيص",
            "الرابط": "[نص الترخيص](https://github.com/baptisteArno/typebot.io/blob/main/LICENSE)"
          }
        ],
        note: "يقدّم Typebot أيضًا خدمة مستضافة بخطة مجانية؛ وتركّز هذه المراجعة على الاستضافة الذاتية."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "نظرة سريعة",
        columns: [
          "البند",
          "Typebot"
        ],
        rows: [
          {
            "البند": "الإصدار",
            Typebot: "3.21.2"
          },
          {
            "البند": "آخر تحديث",
            Typebot: "30 ديسمبر 2026"
          },
          {
            "البند": "الرخصة",
            Typebot: "FSL-1.1-Apache-2.0 (متاح المصدر)"
          },
          {
            "البند": "المنصة",
            Typebot: "Docker على خادم Linux؛ منشئ ويب"
          },
          {
            "البند": "العتاد",
            Typebot: "خادم بـ Docker؛ دون عتاد للنماذج"
          },
          {
            "البند": "GPU",
            Typebot: "لا يستخدمها Typebot؛ والنموذج المحلي يحتاج وحدة خاصة به"
          },
          {
            "البند": "السعر",
            Typebot: "خطة مجانية؛ وخطط مدفوعة"
          },
          {
            "البند": "الشركة",
            Typebot: "Typebot SASU"
          }
        ]
      },
      whatIs: {
        id: "what-is-typebot",
        title: "ماذا يفعل Typebot",
        content: [
          "**يحوّل Typebot مخططًا مرئيًا من الكتل إلى روبوت دردشة أو نموذج.** بحسب موقعه تضيف كتل رسائل وإدخال ومنطق وتكامل، ثم تنشره عبر نطاقات مخصصة أو حاويات مضمّنة أو نوافذ منبثقة أو فقاعات دردشة.",
          "يشغّل التثبيت ذاتي الاستضافة تطبيقي Next.js: منشئًا تصمم فيه المخططات وعارضًا يستخدمه الزوار، مدعومين بقاعدة بيانات Postgres.",
          "تذكر صفحة الأسعار خطة مجانية بعدد غير محدود من typebots و200 محادثة شهريًا؛ وتسمى الخطط المدفوعة Starter وPro."
        ]
      },
      setup: {
        id: "setup",
        title: "كيفية إعداد Typebot بـ Docker",
        content: [
          "**بحسب دليل Docker تحتاج خادمًا عليه Docker وملفين وطريقة تسجيل دخول.**"
        ],
        numberedItems: [
          "نزّل `docker-compose.yml` و`.env.example` (احفظه باسم `.env`) كما في [دليل Docker](https://docs.typebot.com/self-hosting/deploy/docker).",
          "أنشئ سرًا عشوائيًا من 32 حرفًا، مثلًا بالأمر `openssl rand -base64 24`، وضعه في `.env`.",
          "اضبط طريقة دخول واحدة على الأقل: البريد أو Google أو GitHub أو Facebook أو GitLab.",
          "نفّذ `docker-compose up -d`؛ يعمل المنشئ على المنفذ 8080 والعارض على 8081.",
          "ضع وكيلًا عكسيًا بـ HTTPS أمامه قبل استقبال زوار حقيقيين."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "متطلبات الخادم",
        content: [
          "**لا يشغّل Typebot أي نموذج، فيكفيه خادم يحمل تطبيقي ويب وقاعدة بيانات.**"
        ],
        items: [
          "**الخادم:** Linux أو مضيف آخر عليه Docker.",
          "**قاعدة البيانات:** Postgres ينشئها ملف compose.",
          "**HTTPS:** يقدم Typebot بروتوكول HTTP فقط، والشهادات على الوكيل العكسي.",
          "**رفع الملفات:** التخزين المتوافق مع S3 إضافة اختيارية.",
          "**نموذج محلي:** إن جرّبته عبر خادم متوافق فيحتاج إلى عتاده الخاص."
        ]
      },
      details: {
        id: "local-ai-tools",
        title: "كتل الذكاء الاصطناعي واتصالات النماذج",
        content: [
          "**ميزات الذكاء الاصطناعي في Typebot كتل تكامل تستدعي مزوّدًا ببيانات الاعتماد التي تقدمها؛ ولا يعمل أي نموذج داخل Typebot نفسه.** يتضمن المستودع كتلًا لـ OpenAI وAnthropic وMistral وGroq وDeepSeek وPerplexity وElevenLabs، إضافة إلى كتلة لـ NocoDB.",
          "لبيانات اعتماد OpenAI حقل اختياري للعنوان الأساسي يقترح تلميحه خوادم وسيطة، ويمكن للتثبيت ذاتي الاستضافة قراءة متغير البيئة OPENAI_BASE_URL أيضًا. ويذكر توثيق كتلة OpenAI في قسم الصوت عنوانًا أساسيًا مخصصًا مثل Azure OpenAI أو خادم متوافق مع OpenAI؛ ولا يذكر Ollama ولا LocalAI.",
          "تقبل كتلة OpenAI عنوان URL أساسيًا آخر، لكن الوثائق لا تذكر أي العمليات تعمل مع خادم نموذج محلي، فتحقق من ذلك بخادمك قبل الاعتماد عليه."
        ],
        columns: [
          "الكتلة",
          "ما تفعله"
        ],
        rows: [
          {
            "الكتلة": "OpenAI",
            "ما تفعله": "تستدعي OpenAI، مع عنوان أساسي اختياري"
          },
          {
            "الكتلة": "Anthropic وMistral وGroq وDeepSeek",
            "ما تفعله": "تستدعي هؤلاء المزوّدين بمفتاحك"
          },
          {
            "الكتلة": "Perplexity",
            "ما تفعله": "تستدعي واجهة Perplexity"
          },
          {
            "الكتلة": "ElevenLabs",
            "ما تفعله": "تستدعي واجهة ElevenLabs"
          },
          {
            "الكتلة": "NocoDB",
            "ما تفعله": "تربط مخططًا بقاعدة NocoDB"
          }
        ]
      },
      usage: {
        id: "usage-examples",
        title: "أمثلة على الاستخدام",
        items: [
          "**نموذج عملاء محتملين.** اسأل عن الاسم والحاجة خطوة بخطوة وأرسل النتيجة إلى Google Sheets أو webhook.",
          "**روبوت دعم.** أجب عن الأسئلة المتكررة وحوّل الباقي إلى الفريق بالبريد.",
          "**خطوة ذكاء اصطناعي في المسار.** تصوغ كتلة OpenAI أو Anthropic ردًا مما كتبه الزائر.",
          "**التضمين في الموقع.** انشر كنافذة منبثقة أو فقاعة دردشة أو حاوية مضمنة."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        items: [
          "**عدم ضبط مزوّد دخول.** يشترط الدليل واحدًا على الأقل وإلا تعذر الدخول.",
          "**كشف HTTP العادي.** لا يتولى Typebot إنهاء SSL بنفسه.",
          "**التحديث دون نسخ احتياطي.** أضاف الإصدار 3.20.0 ترحيلات لقاعدة البيانات ويطلب المطوّر النسخ قبلها.",
          "**موجّهات محفوظة في متغيرات.** منذ 3.21.2 يُدرج المتغير كما هو، فلا يُستبدل `{{Name}}` داخل موجّه محفوظ.",
          "**مثال التخزين القديم.** إن أعددت MinIO من الدليل قبل 3.21 فطبّق سياسة التخزين الجديدة؛ فتحديث Typebot لا يغيّرها."
        ]
      },
      privacy: {
        id: "privacy",
        title: "الخصوصية والقيود",
        content: [
          "**بحسب دليل الاستضافة الذاتية، تحفظ النسخة المستضافة ذاتيًا بياناتها في قاعدة Postgres ومجلد بيانات محلي تتحكم بهما؛ أما ما ترسله كتلة ذكاء اصطناعي فيتوقف على المزوّد المربوط.**"
        ],
        items: [
          "تذكر وثائق الإعداد تحليلات PostHog وتصدير OpenTelemetry بوصفهما إعدادين اختياريين يتطلبان مفتاحك أو وجهتك الخاصة.",
          "تسمّي سياسة خصوصية Typebot الشركة Typebot SASU وتقول إن البيانات تُعالج أساسًا في المملكة المتحدة والمنطقة الاقتصادية الأوروبية؛ ولا تذكر عنوانًا ولا قانونًا واجب التطبيق.",
          "بحسب الموقع، Typebot محايد تجاه مزوّد الذكاء الاصطناعي وتحتفظ بالتحكم في البيانات المرسلة إلى المزوّدين.",
          "لكل مزوّد ذكاء اصطناعي تربطه شروطه وطريقة تعامله مع البيانات؛ اقرأها قبل إرسال بيانات الزوار.",
          "الإصدارات من 3.21.0 إلى 3.21.2 الصادرة بين 24 و26 ديسمبر 2026 إصدارات أمنية، ويطلب المطوّر [التحديث في أسرع وقت](https://github.com/baptisteArno/typebot.io/releases/tag/v3.21.2)."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Typebot مقابل البدائل",
        content: [
          "تبني هذه الأدوات مخططات، لكنها تستهدف مهام مختلفة."
        ],
        columns: [
          "الأداة",
          "اخترها إذا",
          "السعر"
        ],
        rows: [
          {
            "الأداة": "Typebot",
            "اخترها إذا": "تريد منشئًا مرئيًا لروبوتات الدردشة أو النماذج قابلًا للاستضافة الذاتية",
            "السعر": "خطة مجانية؛ وخطط مدفوعة"
          },
          {
            "الأداة": "[n8n](/ar/power-local-llm/n8n-review)",
            "اخترها إذا": "تريد أتمتة سير عمل مع اتصال بـ Ollama",
            "السعر": "مجاني عند الاستضافة الذاتية؛ وخطط مدفوعة"
          },
          {
            "الأداة": "[Flowise](/ar/power-local-llm/flowise-ai-visual-workflow-builder-review)",
            "اخترها إذا": "تريد منشئًا مرئيًا لمخططات LLM والوكلاء",
            "السعر": "مجاني؛ وخطط مدفوعة"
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
            q: "هل Typebot مفتوح المصدر؟",
            a: "يستخدم Typebot ترخيص Functional Source License (FSL-1.1-Apache-2.0). يسمح بالاستخدام الداخلي والتعليم والبحث غير التجاريين، لا بتقديمه للآخرين منتجًا تجاريًا منافسًا. ويتحول كل إصدار إلى Apache 2.0 بعد عامين."
          },
          {
            q: "هل يحتاج Typebot إلى GPU؟",
            a: "لا. لا ينفّذ Typebot النماذج بنفسه؛ والنموذج المحلي يحتاج عتادًا خاصًا به على خادم منفصل."
          },
          {
            q: "هل يحتاج إلى قاعدة بيانات؟",
            a: "نعم. يُعدّ دليل Docker قاعدة Postgres للمنشئ والعارض."
          },
          {
            q: "هل يمكن استخدامه دون استضافة ذاتية؟",
            a: "نعم. يقدّم Typebot خدمة مستضافة بخطة مجانية، ولا تتناولها هذه المراجعة بالتفصيل."
          },
          {
            q: "هل يمكن لـ Typebot استخدام نموذج محلي؟",
            a: "لبيانات اعتماد OpenAI حقل اختياري لعنوان أساسي، وتذكر الوثائق خادمًا متوافقًا مع OpenAI لإخراج الصوت، ولا تذكر Ollama أو LocalAI."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: [
          "يستحق Typebot الاختيار إذا أردت منشئًا مرئيًا لروبوتات الدردشة أو النماذج على خادمك وكنت مستعدًا لربط مزوّد لكتل الذكاء الاصطناعي.",
          "قبل التثبيت: لا تذكر الوثائق خادم نموذج محلي، والترخيص متاح المصدر ويمنع العروض التجارية المنافسة، والاستضافة تحتاج Docker وقاعدة بيانات، والإصدارات الأخيرة تعالج ثغرات أمنية فأبقِه محدّثًا."
        ]
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[GitHub](https://github.com/baptisteArno/typebot.io) — README ونص الترخيص والإصدارات وشيفرة الكتل.",
          "[موقع Typebot](https://typebot.com/) و[الأسعار](https://typebot.com/pricing) — الميزات والخطط.",
          "[دليل الاستضافة الذاتية بـ Docker](https://docs.typebot.com/self-hosting/deploy/docker) — خطوات التثبيت والمنافذ.",
          "[توثيق كتلة OpenAI](https://docs.typebot.com/editor/blocks/integrations/openai) — بيانات الاعتماد والعنوان الأساسي.",
          "[سياسة الخصوصية](https://typebot.com/privacy-policy) — اسم الشركة وأماكن المعالجة.",
          "[Release v3.21.2](https://github.com/baptisteArno/typebot.io/releases/tag/v3.21.2) — أحدث إصدار مع إصلاح أمني.",
          "[وثائق الإعداد](https://docs.typebot.com/self-hosting/configuration) — متغيرات البيئة وإعدادات التحليلات والقياس."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[مراجعة n8n](/ar/power-local-llm/n8n-review) — أتمتة سير عمل مع خيار نموذج محلي.",
          "[مراجعة Flowise](/ar/power-local-llm/flowise-ai-visual-workflow-builder-review) — منشئ مرئي لمخططات LLM.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — المزيد من أدوات الذكاء الاصطناعي المحلي."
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
    heroImage: "/images/typebot-review-hero-ko.webp",
    title: "Typebot 리뷰: 자체 호스팅 비주얼 챗봇·폼 빌더",
    seoTitle: "Typebot.io 리뷰: 자체 호스팅 비주얼 챗봇 빌더",
    intro: "Typebot은 Docker로 내 서버에서 운영할 수 있는 챗봇·폼 비주얼 빌더입니다. AI 기능은 연결한 제공업체를 호출하는 블록입니다. 이 리뷰는 설치, 요구 사항, AI 블록, 라이선스, 대안을 다룹니다.",
    metaDescription: "Typebot에서는 블록을 끌어다 챗봇과 폼을 만들고 Docker로 직접 호스팅합니다. OpenAI, Anthropic, Mistral 등의 AI 블록을 제공합니다.",
    twitterDescription: "Typebot 리뷰: 드래그 앤 드롭 챗봇·폼 빌더를 Docker로 직접 호스팅하고, AI 블록은 내 제공업체 키를 사용합니다.",
    audience: "자체 호스팅 챗봇·폼 도구를 찾으면서 AI 블록이 모델에 어떻게 연결되는지 알고 싶은 제작자를 위한 글입니다.",
    readTime: "5분 읽기",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "typebot review",
    targetKeywords: [
      "typebot 리뷰",
      "typebot 자체 호스팅",
      "typebot openai 기본 url",
      "typebot ai",
      "자체 호스팅 챗봇 빌더"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Typebot은 블록을 끌어다 흐름을 만들어 챗봇과 폼을 제작하고, 편집기와 봇을 Docker로 내 서버에 둘 수 있는 도구입니다.** AI 블록은 내 키로 OpenAI, Anthropic, Mistral 같은 제공업체를 호출합니다. 무료 요금제가 있는 호스팅 서비스도 있습니다.",
    quickAnswerTop: {
      ko: {
        question: "Typebot은 어떤 용도에 좋습니까?",
        answer: "챗봇과 폼을 화면에서 만들고 흐름과 결과를 내 서버에 보관하려는 경우에 적합합니다. 빌더에서 설계한 뒤 팝업, 채팅 버블, 삽입, 사용자 도메인으로 게시합니다.",
        bullets: [
          "자체 호스팅에는 Docker, Postgres 데이터베이스, 로그인 방식 하나 이상이 필요합니다.",
          "AI 블록은 OpenAI, Anthropic, Mistral, Groq, DeepSeek 등을 지원하며 문서에 Ollama 언급은 없습니다.",
          "라이선스는 Functional Source License로, OSI 오픈소스가 아닌 소스 공개형입니다."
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
        label: "Typebot 받기",
        anchor: "get-it"
      },
      {
        label: "한눈에 보기",
        anchor: "at-a-glance"
      },
      {
        label: "주요 기능",
        anchor: "what-is-typebot"
      },
      {
        label: "Docker로 Typebot 설정하기",
        anchor: "setup"
      },
      {
        label: "서버 요구 사항",
        anchor: "hardware-requirements"
      },
      {
        label: "AI 블록과 모델 옵션",
        anchor: "local-ai-tools"
      },
      {
        label: "사용 예",
        anchor: "usage-examples"
      },
      {
        label: "흔한 실수",
        anchor: "common-mistakes"
      },
      {
        label: "개인정보와 한계",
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
            text: "Typebot은 블록을 흐름에 끌어다 놓아 챗봇이나 폼을 만드는 비주얼 빌더입니다."
          },
          {
            type: "plain-terms",
            text: "호스팅 서비스를 쓰거나 빌더와 뷰어를 내 서버에서 실행할 수 있으며, 내 자격 증명으로 모델 제공업체를 호출하는 AI 블록을 추가할 수 있습니다."
          }
        ],
        items: [
          "Typebot은 비주얼 편집기의 블록으로 챗봇과 폼을 만듭니다.",
          "AI 블록에는 OpenAI, Anthropic, Mistral, Groq, DeepSeek, Perplexity, ElevenLabs 등이 있습니다.",
          "OpenAI 자격 증명은 선택적 기본 URL을 받으며, 문서는 음성 출력에서 OpenAI 호환 서버를 언급합니다.",
          "라이선스는 FSL-1.1-Apache-2.0으로 소스 공개형이며 2년 뒤 Apache 2.0으로 전환됩니다.",
          "자체 호스팅에는 Docker가 있는 서버, Postgres 데이터베이스, 로그인 제공업체가 필요합니다."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum은 Typebot을 직접 테스트하지 않았습니다. 이 리뷰는 프로젝트의 웹사이트, 문서, GitHub 저장소를 바탕으로 합니다."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Typebot 받기",
        content: [
          "**Typebot은 Docker Compose로 자체 호스팅합니다. compose 파일과 환경 변수 템플릿을 받아 시크릿과 로그인 제공업체를 설정한 뒤 스택을 시작합니다.** 빌더는 8080 포트, 뷰어는 8081 포트에서 실행되며 터미널, Docker, 데이터베이스가 필요합니다."
        ],
        columns: [
          "항목",
          "링크"
        ],
        rows: [
          {
            "항목": "웹사이트",
            "링크": "[typebot.com](https://typebot.com/)"
          },
          {
            "항목": "자체 호스팅 안내",
            "링크": "[Docker 가이드](https://docs.typebot.com/self-hosting/deploy/docker)"
          },
          {
            "항목": "소스 코드",
            "링크": "[GitHub의 Typebot](https://github.com/baptisteArno/typebot.io)"
          },
          {
            "항목": "OpenAI 블록 문서",
            "링크": "[OpenAI 블록](https://docs.typebot.com/editor/blocks/integrations/openai)"
          },
          {
            "항목": "가격",
            "링크": "[Typebot 가격](https://typebot.com/pricing)"
          },
          {
            "항목": "개인정보 처리방침",
            "링크": "[Typebot 개인정보 처리방침](https://typebot.com/privacy-policy)"
          },
          {
            "항목": "라이선스",
            "링크": "[라이선스 전문](https://github.com/baptisteArno/typebot.io/blob/main/LICENSE)"
          }
        ],
        note: "Typebot은 무료 플랜이 있는 호스팅 서비스도 제공하며, 이 리뷰는 자체 호스팅을 중심으로 다룹니다."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "한눈에 보기",
        columns: [
          "항목",
          "Typebot"
        ],
        rows: [
          {
            "항목": "버전",
            Typebot: "3.21.2"
          },
          {
            "항목": "최근 업데이트",
            Typebot: "2026년 12월 30일"
          },
          {
            "항목": "라이선스",
            Typebot: "FSL-1.1-Apache-2.0(소스 공개형)"
          },
          {
            "항목": "플랫폼",
            Typebot: "Linux 서버의 Docker, 웹 빌더"
          },
          {
            "항목": "사양",
            Typebot: "Docker 서버; 모델용 하드웨어 불필요"
          },
          {
            "항목": "GPU",
            Typebot: "Typebot은 사용하지 않음, 로컬 모델은 별도 필요"
          },
          {
            "항목": "가격",
            Typebot: "무료 플랜, 유료 플랜"
          },
          {
            "항목": "회사",
            Typebot: "Typebot SASU"
          }
        ]
      },
      whatIs: {
        id: "what-is-typebot",
        title: "Typebot이 하는 일",
        content: [
          "**Typebot은 블록으로 이어진 비주얼 흐름을 챗봇이나 폼으로 바꿔 줍니다.** 웹사이트에 따르면 메시지, 입력, 로직, 연동 블록을 추가하고 사용자 지정 도메인, 삽입형 컨테이너, 팝업, 채팅 버블 등으로 배포할 수 있습니다.",
          "자체 호스팅 설치는 Next.js 앱 두 개를 실행합니다. 흐름을 설계하는 빌더와 방문자가 사용하는 뷰어이며, Postgres 데이터베이스가 뒷받침합니다.",
          "가격 페이지에는 typebot 수 무제한에 월 200 채팅인 무료 플랜이 있고, 유료 플랜은 Starter와 Pro라고 합니다."
        ]
      },
      setup: {
        id: "setup",
        title: "Docker로 Typebot 설정하기",
        content: [
          "**Docker 가이드에 따르면 Docker 서버, 파일 두 개, 로그인 방식 하나가 필요합니다.**"
        ],
        numberedItems: [
          "[Docker 가이드](https://docs.typebot.com/self-hosting/deploy/docker)대로 `docker-compose.yml`과 `.env.example`(`.env`로 저장)을 내려받습니다.",
          "`openssl rand -base64 24` 등으로 32자 무작위 비밀값을 만들어 `.env`에 넣습니다.",
          "이메일, Google, GitHub, Facebook, GitLab 중 하나 이상의 로그인을 설정합니다.",
          "`docker-compose up -d`를 실행하면 빌더는 8080, 뷰어는 8081 포트에서 시작합니다.",
          "실제 방문자를 받기 전에 HTTPS 리버스 프록시를 앞에 둡니다."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "서버 요구 사항",
        content: [
          "**Typebot은 모델을 실행하지 않으므로 웹 앱 두 개와 데이터베이스를 돌릴 서버면 됩니다.**"
        ],
        items: [
          "**서버:** Linux 등 Docker가 있는 호스트.",
          "**데이터베이스:** compose 파일이 만드는 Postgres.",
          "**HTTPS:** Typebot은 HTTP만 제공하므로 인증서는 리버스 프록시가 처리합니다.",
          "**파일 업로드:** S3 호환 저장소는 선택 사항입니다.",
          "**로컬 모델:** 호환 서버로 시도한다면 별도 하드웨어가 필요합니다."
        ]
      },
      details: {
        id: "local-ai-tools",
        title: "AI 블록과 모델 연결",
        content: [
          "**Typebot의 AI 기능은 내가 제공한 자격 증명으로 제공업체를 호출하는 연동 블록이며, Typebot 안에서 모델이 실행되지는 않습니다.** 저장소에는 OpenAI, Anthropic, Mistral, Groq, DeepSeek, Perplexity, ElevenLabs 블록과 NocoDB 블록이 있습니다.",
          "OpenAI 자격 증명에는 기본 URL 선택 입력란이 있고 툴팁은 프록시 서버를 예로 듭니다. 자체 호스팅 설치는 환경 변수 OPENAI_BASE_URL도 읽을 수 있습니다. OpenAI 블록 문서는 음성 부분에서 Azure OpenAI나 OpenAI 호환 서버 같은 사용자 지정 기본 URL을 언급하지만 Ollama나 LocalAI는 언급하지 않습니다.",
          "OpenAI 블록은 다른 기본 URL을 받지만, 로컬 모델 서버에서 어떤 동작이 되는지는 문서에 없으므로 사용 전에 직접 확인하십시오."
        ],
        columns: [
          "블록",
          "하는 일"
        ],
        rows: [
          {
            "블록": "OpenAI",
            "하는 일": "OpenAI 호출, 기본 URL은 선택"
          },
          {
            "블록": "Anthropic, Mistral, Groq, DeepSeek",
            "하는 일": "내 키로 각 제공업체 호출"
          },
          {
            "블록": "Perplexity",
            "하는 일": "Perplexity API 호출"
          },
          {
            "블록": "ElevenLabs",
            "하는 일": "ElevenLabs API 호출"
          },
          {
            "블록": "NocoDB",
            "하는 일": "흐름을 NocoDB 베이스에 연결"
          }
        ]
      },
      usage: {
        id: "usage-examples",
        title: "사용 예",
        items: [
          "**리드 양식.** 이름과 필요를 단계별로 묻고 Google Sheets나 webhook으로 보냅니다.",
          "**지원 봇.** 자주 묻는 질문에 답하고 나머지는 이메일로 팀에 넘깁니다.",
          "**흐름 속 AI 단계.** OpenAI나 Anthropic 블록이 방문자 입력으로 답변 초안을 만듭니다.",
          "**사이트에 삽입.** 팝업, 채팅 버블, 삽입 컨테이너로 게시합니다."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "흔한 실수",
        items: [
          "**로그인 제공자 미설정.** 가이드는 최소 하나를 요구하며 없으면 로그인할 수 없습니다.",
          "**HTTP를 그대로 노출.** Typebot은 SSL을 직접 처리하지 않습니다.",
          "**백업 없이 업데이트.** 3.20.0에는 데이터베이스 마이그레이션이 있어 개발사가 먼저 백업하라고 안내합니다.",
          "**변수에 저장한 프롬프트.** 3.21.2부터 변수가 그대로 삽입되어 저장된 프롬프트 속 `{{Name}}`은 채워지지 않습니다.",
          "**이전 저장소 예시.** 3.21 이전 가이드로 MinIO를 설정했다면 새 정책을 적용하십시오. Typebot 업데이트로는 바뀌지 않습니다."
        ]
      },
      privacy: {
        id: "privacy",
        title: "개인정보와 한계",
        content: [
          "**자체 호스팅 가이드에 따르면 직접 설치한 인스턴스는 데이터를 사용자가 관리하는 Postgres 데이터베이스와 로컬 데이터 폴더에 저장합니다. AI 블록이 보내는 내용은 연결한 제공업체에 따라 다릅니다.**"
        ],
        items: [
          "설정 문서에는 자체 키나 수신 주소가 필요한 선택 설정으로 PostHog 분석과 OpenTelemetry 내보내기가 나와 있습니다.",
          "Typebot의 개인정보 처리방침은 Typebot SASU를 명시하고 데이터가 주로 영국과 유럽경제지역에서 처리된다고 밝히지만, 주소나 준거법은 적혀 있지 않습니다.",
          "웹사이트에 따르면 Typebot은 AI 제공업체에 종속되지 않으며 AI 제공업체로 보내는 데이터를 사용자가 통제합니다.",
          "연결하는 AI 제공업체마다 약관과 데이터 처리 방식이 다르므로, 방문자 데이터를 보내기 전에 확인하십시오.",
          "2026년 12월 24~26일에 나온 3.21.0~3.21.2는 보안 릴리스이며, 개발사는 [가능한 한 빨리 업데이트](https://github.com/baptisteArno/typebot.io/releases/tag/v3.21.2)하라고 안내합니다."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Typebot과 대안 비교",
        content: [
          "모두 흐름을 만드는 도구지만 목적이 다릅니다."
        ],
        columns: [
          "도구",
          "이럴 때 선택",
          "가격"
        ],
        rows: [
          {
            "도구": "Typebot",
            "이럴 때 선택": "자체 호스팅 가능한 비주얼 챗봇·폼 빌더가 필요할 때",
            "가격": "무료 플랜, 유료 플랜 있음"
          },
          {
            "도구": "[n8n](/ko/power-local-llm/n8n-review)",
            "이럴 때 선택": "Ollama 연결이 있는 워크플로 자동화가 필요할 때",
            "가격": "자체 호스팅 무료, 유료 플랜 있음"
          },
          {
            "도구": "[Flowise](/ko/power-local-llm/flowise-ai-visual-workflow-builder-review)",
            "이럴 때 선택": "LLM 흐름과 에이전트용 비주얼 빌더가 필요할 때",
            "가격": "무료, 유료 플랜 있음"
          },
          {
            "도구": "[Dify](/ko/power-local-llm/dify-ai-workflow-builder-review)",
            "이럴 때 선택": "워크플로 캔버스가 있는 LLM 앱 빌더가 필요할 때",
            "가격": "무료, 유료 플랜 있음"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "Typebot은 오픈소스입니까?",
            a: "Typebot은 Functional Source License(FSL-1.1-Apache-2.0)를 사용합니다. 내부 사용과 비상업적 교육·연구는 허용하지만, 경쟁 상용 제품으로 타인에게 제공할 수는 없습니다. 각 버전은 2년 뒤 Apache 2.0이 됩니다."
          },
          {
            q: "Typebot에 GPU가 필요합니까?",
            a: "아니요. Typebot은 모델을 직접 실행하지 않으며, 로컬 모델에는 별도 서버의 전용 하드웨어가 필요합니다."
          },
          {
            q: "데이터베이스가 필요합니까?",
            a: "예. Docker 가이드는 빌더와 뷰어를 위한 Postgres 데이터베이스를 구성합니다."
          },
          {
            q: "자체 호스팅 없이도 쓸 수 있습니까?",
            a: "예. Typebot은 무료 플랜이 있는 호스팅 서비스를 제공하며, 이 리뷰는 이를 자세히 다루지 않습니다."
          },
          {
            q: "Typebot에서 로컬 모델을 사용할 수 있습니까?",
            a: "OpenAI 자격 증명에 선택 항목인 기본 URL이 있고, 음성 출력 문서에 OpenAI 호환 서버가 언급됩니다. Ollama나 LocalAI 언급은 없습니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "결론",
        content: [
          "내 서버에서 비주얼 챗봇·폼 빌더를 원하고 AI 블록용 제공업체를 연결할 수 있다면 Typebot을 선택할 만합니다.",
          "설치 전 확인 사항: 문서에 로컬 모델 서버가 없고, 라이선스는 소스 공개형이며 경쟁 상용 제공을 금지합니다. 자체 호스팅에는 Docker와 데이터베이스가 필요하며 최근 릴리스가 보안 문제를 고쳤으므로 최신 상태를 유지하십시오."
        ]
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[GitHub](https://github.com/baptisteArno/typebot.io) — README, 라이선스 전문, 릴리스, 블록 소스.",
          "[Typebot 웹사이트](https://typebot.com/)와 [가격](https://typebot.com/pricing) — 기능과 플랜.",
          "[Docker 자체 호스팅 가이드](https://docs.typebot.com/self-hosting/deploy/docker) — 설치 단계와 포트.",
          "[OpenAI 블록 문서](https://docs.typebot.com/editor/blocks/integrations/openai) — 자격 증명과 기본 URL.",
          "[개인정보 처리방침](https://typebot.com/privacy-policy) — 회사 이름과 처리 지역.",
          "[Release v3.21.2](https://github.com/baptisteArno/typebot.io/releases/tag/v3.21.2) — 최신 릴리스(보안 수정).",
          "[설정 문서](https://docs.typebot.com/self-hosting/configuration) — 환경 변수, 분석 및 텔레메트리 설정."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "관련 글",
        items: [
          "[n8n 리뷰](/ko/power-local-llm/n8n-review) — 로컬 모델 옵션이 있는 워크플로 자동화.",
          "[Flowise 리뷰](/ko/power-local-llm/flowise-ai-visual-workflow-builder-review) — LLM 흐름용 비주얼 빌더.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  }
}
