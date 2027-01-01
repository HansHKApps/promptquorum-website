// GAIA Review: proactive personal assistant (The Experience Company). Not AMD GAIA (see amd-gaia-review).
// Slug: gaia-review
// Sources (all read 2026-12-25, no hands-on testing): heygaia.io (pricing, privacy effective 2026-12-25, terms), docs.heygaia.io
// (walkthrough, ai-models-and-tools, composio-integrations, desktop-app, overview), README, licence, posthog.py, release api-v0.28.0
// (2026-12-08); commits on master 2026-12-25. Vendor-billed USD price only (fallback note in de/fr/es/ja/pt/ko). No founder badge.
// Re-read 2027-01-01: README, releases (api 0.28.0, desktop 0.10.0, cli 0.9.0), maintenance docs, pricing, privacy, terms; last commit 2026-12-31.
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Local AI Agents & Tool Use",
    originalSource: "https://heygaia.io",
    nugget: {
      angle: "morning inbox triage with saved drafts on a self-hostable assistant",
      fact: "Per the maker, connecting Gmail starts a job that triages new mail every morning and saves reply drafts without sending them.",
      sourceUrl: "https://github.com/theexperiencecompany/gaia",
      readDate: "2027-01-01"
    },
    title: "GAIA Review: A Self-Hostable Assistant for Your Inbox",
    seoTitle: "GAIA Review: A Self-Hostable Assistant for Your Inbox",
    intro: "GAIA from [The Experience Company](https://heygaia.io) is a personal assistant that triages mail, prepares meetings and runs workflows, hosted by the maker or on your own server. This review covers setup, requirements, local models, usage, common mistakes, data flow, licence and alternatives, based on the official site, docs and repository.",
    metaDescription: "GAIA review: an assistant that triages mail each morning, drafts replies and briefs you before meetings, on its cloud or your own server. Setup and terms.",
    twitterDescription: "GAIA review: an assistant that triages mail each morning, drafts replies and briefs you before meetings, on its cloud or your own server. Setup and terms.",
    audience: "People who want a self-hosted assistant for mail and calendar and need to know which outside services, licence terms and hardware are involved.",
    readTime: "7 min read",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "gaia review",
    targetKeywords: [
      "gaia review",
      "heygaia",
      "gaia ai assistant",
      "gaia self-hosted",
      "heygaia ollama",
      "gaia composio",
      "gaia vs chatgpt"
    ],
    current_models_mentioned: [
      "Qwen",
      "DeepSeek",
      "Gemini"
    ],
    current_hardware_mentioned: [
      "Linux server",
      "Mac"
    ],
    leadAnswerBlock: "**GAIA is a personal assistant that, according to its maker, triages your inbox every morning, saves reply drafts and briefs you before meetings, on the maker’s cloud or on your own server.** Self-hosting is free for noncommercial use and can run on a local Ollama model. Gmail and Calendar connect through your own Composio project.",
    quickAnswerTop: {
      en: {
        question: "Can GAIA run on my own server?",
        answer: "Yes: GAIA can be self-hosted on a Linux server or Mac with about 8 GB of RAM and can use a local Ollama model.",
        bullets: [
          "App connections such as Gmail go through your own Composio project, an outside service.",
          "Self-hosting is free for noncommercial use only; businesses need an enterprise licence.",
          "The hosted Pro plan is listed at $30 per month.",
          "Local code execution is off until you switch it on."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Quick Answer",
        anchor: "quick-answer"
      },
      {
        label: "Get It",
        anchor: "get-it"
      },
      {
        label: "What Is GAIA?",
        anchor: "what-is-gaia"
      },
      {
        label: "Install and Set Up GAIA",
        anchor: "setup"
      },
      {
        label: "Requirements",
        anchor: "requirements"
      },
      {
        label: "Local Model Support",
        anchor: "local-models"
      },
      {
        label: "Usage Examples",
        anchor: "usage"
      },
      {
        label: "Common Mistakes",
        anchor: "common-mistakes"
      },
      {
        label: "Data Flow and Privacy",
        anchor: "privacy"
      },
      {
        label: "Competitors and Alternatives",
        anchor: "vs-alternatives"
      },
      {
        label: "Frequently Asked Questions",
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
        id: "tldr",
        title: "TL;DR",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "GAIA is an assistant that works inside your email, calendar, tasks and other apps and can act on a schedule or on events."
          },
          {
            type: "plain-terms",
            text: "You connect your accounts, and it prepares briefings and drafts, either on the maker’s cloud or on a server you run."
          }
        ],
        items: [
          "Standout: connect Gmail and GAIA triages new mail each morning and saves reply drafts without sending them, per the maker.",
          "Also: meeting briefings, workflows from plain English, memory you can edit, MCP tools and chat apps.",
          "Releases: API 0.28.0 and desktop 0.10.0 of 8 December 2026; the repository was updated on 31 December 2026.",
          "Licence: PolyForm Noncommercial 1.0.0.",
          "Maker: The Experience Company, Inc., a Delaware corporation.",
          "This is not AMD’s [GAIA](/power-local-llm/amd-gaia-review), a different project."
        ],
        callouts: [
          {
            type: "note",
            text: "Not hands-on tested: PromptQuorum has not installed or run GAIA. Feature and privacy statements are the maker’s."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get It",
        content: [
          "**Use the hosted service, or install your own server with one command.**"
        ],
        columns: [
          "Option",
          "How to get it"
        ],
        rows: [
          {
            Option: "Self-host",
            "How to get it": "curl -fsSL https://heygaia.io/install.sh | sh ([walkthrough](https://docs.heygaia.io/self-hosting/walkthrough))"
          },
          {
            Option: "Desktop app",
            "How to get it": "[heygaia.io/download](https://heygaia.io/download) for macOS, Windows and Linux (beta per the repository)"
          },
          {
            Option: "Hosted Pro",
            "How to get it": "$30 per month ([pricing](https://heygaia.io/pricing)); yearly billing gives two months free"
          },
          {
            Option: "Website",
            "How to get it": "[heygaia.io](https://heygaia.io)"
          },
          {
            Option: "Privacy policy",
            "How to get it": "[heygaia.io/privacy](https://heygaia.io/privacy)"
          },
          {
            Option: "Licence",
            "How to get it": "[PolyForm Noncommercial](https://github.com/theexperiencecompany/gaia/blob/master/LICENSE.md)"
          },
          {
            Option: "Source code",
            "How to get it": "[GitHub](https://github.com/theexperiencecompany/gaia)"
          }
        ],
        note: "The script installs Node.js and the GAIA command-line tool, then asks whether to set GAIA up; Docker is installed if missing."
      },
      overview: {
        id: "what-is-gaia",
        title: "What Is GAIA?",
        content: [
          "**GAIA connects to your tools and starts jobs on its own: it sorts mail, drafts replies, briefs you before meetings and runs workflows.** It keeps a memory you can edit, export or delete.",
          "Besides the web app the maker lists desktop and mobile apps and chat access through iMessage, WhatsApp, Telegram, Slack and Discord. The code is at [theexperiencecompany/gaia](https://github.com/theexperiencecompany/gaia)."
        ]
      },
      setup: {
        id: "setup",
        title: "Install and Set Up GAIA",
        content: "**One command installs the CLI and starts the server.**",
        numberedItems: [
          "Take a Linux server or Mac with about 8 GB of RAM and run `curl -fsSL https://heygaia.io/install.sh | sh` ([walkthrough](https://docs.heygaia.io/self-hosting/walkthrough)).",
          "Answer yes when it asks to set GAIA up, or run `gaia up` yourself; Docker is installed if missing.",
          "Open the printed setup link (on the server, http://localhost:3000) and create the admin account.",
          "Add one AI provider: an OpenRouter, OpenAI or Gemini key, a custom OpenAI-compatible server, or a local Ollama.",
          "To connect Gmail or Calendar, create a [Composio](https://composio.dev) project and paste its key under Settings, Integrations setup ([guide](https://docs.heygaia.io/self-hosting/composio-integrations))."
        ]
      },
      requirements: {
        id: "requirements",
        title: "Requirements",
        content: "**About 8 GB of RAM and one AI provider are enough to start.**",
        items: [
          "**Computer:** a Linux server or Mac with about 8 GB of RAM.",
          "**Memory use:** the embedding model alone loads about 1.8 GB, per the [maintenance page](https://docs.heygaia.io/self-hosting/maintenance).",
          "**Software:** Docker, installed by the setup command if missing.",
          "**Local model:** needs memory on top of the 8 GB for GAIA itself.",
          "**App connections:** your own Composio project."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Local Model Support",
        content: "**GAIA accepts a local Ollama model without any API key ([AI models](https://docs.heygaia.io/self-hosting/ai-models-and-tools)).**",
        items: [
          "**Start with Ollama:** `gaia up --llm-provider ollama --llm-model qwen3`.",
          "**Container address:** the setup page fills in `http://host.docker.internal:11434`.",
          "**Linux:** start Ollama with `OLLAMA_HOST=0.0.0.0 ollama serve` so the container can reach it, and limit access with a firewall.",
          "**Images:** only OpenRouter, Gemini, OpenAI and Cloudflare can describe images, per the docs.",
          "**Other servers:** any OpenAI-style API can be added as a custom provider."
        ]
      },
      usage: {
        id: "usage",
        title: "Usage Examples",
        items: [
          "**Inbox:** “Summarise my unread emails and draft replies for the ones that need one.”",
          "**Meetings:** a briefing before each meeting and a reminder ten minutes ahead once the calendar is connected.",
          "**Schedules:** describe a workflow in plain English and run it every weekday at 9am or on a new email.",
          "**Search and reading:** web search through DuckDuckGo and page reading on your server work without keys ([tools](https://docs.heygaia.io/self-hosting/ai-models-and-tools)).",
          "**Your laptop:** `gaia bridge` shares a folder or local tools with your server over one outgoing connection."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        items: [
          "**Skipping Composio:** without your own project, Gmail and Calendar stay unconnected on a self-hosted server ([guide](https://docs.heygaia.io/self-hosting/composio-integrations)).",
          "**Deleting Docker volumes:** `docker system prune --volumes` or `docker compose down -v` removes users, chats and saved keys ([maintenance](https://docs.heygaia.io/self-hosting/maintenance)).",
          "**Leaving backups unprotected:** a backup contains the key that protects your saved AI keys.",
          "**Turning on the local code sandbox casually:** it needs the Docker socket, which the [docs](https://docs.heygaia.io/self-hosting/ai-models-and-tools) say is the same as root on your server.",
          "**Skipping an upgrade step:** installs that have not run CLI 0.8.0 must pass through it first ([CLI 0.9.0 notes](https://github.com/theexperiencecompany/gaia/releases/tag/cli-v0.9.0)).",
          "**Expecting the desktop app to reach your server:** the [desktop guide](https://docs.heygaia.io/self-hosting/desktop-app) says the option was not in the release it names (0.7.1); the [0.10.0 notes](https://github.com/theexperiencecompany/gaia/releases/tag/desktop-v0.10.0) do not mention it, so the browser is the sure way."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Data Flow and Privacy",
        content: [
          "**Self-hosting keeps the database and files on your server, while hosted models and app connections still receive data.**"
        ],
        items: [
          "With a hosted model, prompts go to that provider; with Composio, app connections and tool calls go through Composio. Optional search and sandbox keys, such as Tavily or E2B, add further services.",
          "The maker says email bodies, calendar events and documents are fetched when needed and not copied into GAIA’s database, and integration tokens are encrypted.",
          "For the hosted service, the [privacy policy](https://heygaia.io/privacy) says content is shared with AI model providers; the [terms](https://heygaia.io/terms) say content from connected accounts is not used to improve the service. Content you submit directly may be used to improve the service, per both documents.",
          "In the source, the [PostHog analytics client](https://github.com/theexperiencecompany/gaia/blob/master/apps/api/app/config/posthog.py) starts only when a project token and host are configured."
        ],
        callouts: [
          {
            type: "note",
            text: "Your mail and calendar contain other people’s data: check what you may connect, especially for work. This is not legal advice."
          }
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Competitors and Alternatives",
        columns: [
          "App",
          "Platforms",
          "Price / license",
          "Key difference"
        ],
        rows: [
          {
            App: "[CowAgent](/power-local-llm/cowagent-review)",
            Platforms: "macOS, Windows, Linux, Android, iOS",
            "Price / license": "Free app, paid cloud / MIT",
            "Key difference": "Agent with chat-app channels and a desktop app"
          },
          {
            App: "[Agentic Inbox](/power-local-llm/agentic-inbox-review)",
            Platforms: "Web, on your Cloudflare account",
            "Price / license": "Free / Apache-2.0",
            "Key difference": "Email client with an agent that reads and drafts"
          }
        ],
        note: "Check each project’s own page for current terms."
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Is GAIA open source?",
            a: "The maker calls it open source. The licence is PolyForm Noncommercial, which limits use to noncommercial purposes and so is not an OSI-approved open-source licence."
          },
          {
            q: "Is self-hosting free?",
            a: "The code is free for noncommercial use; you still pay for model API use, paid integrations and hosting."
          },
          {
            q: "Is there a cloud version?",
            a: "Yes, a Pro plan listed at $30 per month, with two months free on yearly billing, and an enterprise offer."
          },
          {
            q: "Which version does this page describe?",
            a: "API release 0.28.0 of 8 December 2026; the repository changes daily, so newer code may differ."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "GAIA is worth setting up if you want mail, calendar and chat apps handled by one assistant that starts jobs on its own. The morning inbox desk and self-hosting with Ollama are its strongest points. Plan for a Composio account, and for business use get an enterprise licence."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[GAIA repository and README](https://github.com/theexperiencecompany/gaia) — features, requirements and FAQ.",
          "[Releases](https://github.com/theexperiencecompany/gaia/releases) — API 0.28.0, CLI 0.9.0 and desktop 0.10.0.",
          "[Walkthrough](https://docs.heygaia.io/self-hosting/walkthrough), [AI models](https://docs.heygaia.io/self-hosting/ai-models-and-tools) and [Composio](https://docs.heygaia.io/self-hosting/composio-integrations) — setup.",
          "[Maintenance](https://docs.heygaia.io/self-hosting/maintenance) and [desktop](https://docs.heygaia.io/self-hosting/desktop-app) docs — backups and limits.",
          "[Pricing](https://heygaia.io/pricing), [privacy policy](https://heygaia.io/privacy) and [terms](https://heygaia.io/terms).",
          "[PostHog client source](https://github.com/theexperiencecompany/gaia/blob/master/apps/api/app/config/posthog.py) and [licence](https://github.com/theexperiencecompany/gaia/blob/master/LICENSE.md)."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[CowAgent](/power-local-llm/cowagent-review) — a personal agent with memory and chat channels.",
          "[Agentic Inbox](/power-local-llm/agentic-inbox-review) — a self-hosted mail client with an AI agent.",
          "[Local LLM Software Directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      author: authorRef(),
      headline: "GAIA Review: A Self-Hostable Assistant for Your Inbox",
      description: "GAIA review: an assistant that triages mail each morning, drafts replies and briefs you before meetings, on its cloud or your own server. Setup and terms.",
      url: "https://www.promptquorum.com/power-local-llm/gaia-review",
      inLanguage: "en",
      datePublished: "2026-12-25",
      dateModified: "2026-12-25",
      publisher: {
        "@type": "Organization",
        name: "PromptQuorum",
        url: "https://www.promptquorum.com"
      },
      educationalLevel: "Intermediate",
      proficiencyLevel: "Intermediate",
      audience: {
        "@type": "Audience",
        audienceType: "People evaluating a self-hosted personal AI assistant"
      },
      about: [
        {
          "@type": "Thing",
          name: "GAIA"
        },
        {
          "@type": "Thing",
          name: "The Experience Company"
        },
        {
          "@type": "Thing",
          name: "Personal AI assistant"
        },
        {
          "@type": "Thing",
          name: "Self-hosting"
        }
      ],
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/gaia-review"
      }
    },
    breadcrumbSchema: {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.promptquorum.com"
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Power Local LLM",
          item: "https://www.promptquorum.com/power-local-llm"
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "GAIA Review",
          item: "https://www.promptquorum.com/power-local-llm/gaia-review"
        }
      ]
    }
  },
  de: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Local AI Agents & Tool Use",
    title: "GAIA-Rezension: Mail-Assistent auf dem eigenen Server",
    seoTitle: "GAIA-Rezension: Mail-Assistent für den eigenen Server",
    intro: "GAIA von [The Experience Company](https://heygaia.io) ist ein persönlicher Assistent, der E-Mails vorsortiert, Besprechungen vorbereitet und Abläufe ausführt, beim Hersteller oder auf Ihrem eigenen Server. Diese Rezension behandelt Einrichtung, Anforderungen, lokale Modelle, Nutzung, häufige Fehler, Datenfluss, Lizenz und Alternativen anhand von Website, Doku und Repository.",
    metaDescription: "GAIA-Rezension: Der Assistent sortiert morgens die Mail, entwirft Antworten und bereitet Termine vor, in der Cloud oder selbst gehostet. Einrichtung.",
    twitterDescription: "GAIA-Rezension: Der Assistent sortiert morgens die Mail, entwirft Antworten und bereitet Termine vor, in der Cloud oder selbst gehostet. Einrichtung.",
    audience: "Menschen, die einen selbst gehosteten Assistenten für E-Mail und Kalender wollen und wissen müssen, welche externen Dienste, Lizenzbedingungen und Hardware dazugehören.",
    readTime: "7 Min. Lesezeit",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "gaia review",
    targetKeywords: [
      "gaia review",
      "heygaia",
      "gaia ki assistent",
      "gaia self-hosting",
      "heygaia ollama",
      "gaia composio",
      "gaia vs chatgpt"
    ],
    current_models_mentioned: [
      "Qwen",
      "DeepSeek",
      "Gemini"
    ],
    current_hardware_mentioned: [
      "Linux server",
      "Mac"
    ],
    leadAnswerBlock: "**GAIA ist ein persönlicher Assistent, der laut Hersteller jeden Morgen Ihr Postfach vorsortiert, Antwortentwürfe speichert und Sie vor Terminen brieft, in der Cloud des Herstellers oder auf Ihrem Server.** Selbst zu hosten ist für nichtkommerzielle Nutzung kostenlos und geht mit einem lokalen Ollama-Modell. Gmail und Kalender verbinden Sie über Ihr eigenes Composio-Projekt.",
    quickAnswerTop: {
      de: {
        question: "Läuft GAIA auf meinem eigenen Server?",
        answer: "Ja: GAIA lässt sich auf einem Linux-Server oder Mac mit etwa 8 GB RAM selbst hosten und kann ein lokales Ollama-Modell nutzen.",
        bullets: [
          "App-Verbindungen wie Gmail laufen über Ihr eigenes Composio-Projekt, einen externen Dienst.",
          "Selbsthosting ist nur für nichtkommerzielle Nutzung kostenlos; Firmen brauchen eine Enterprise-Lizenz.",
          "Der gehostete Pro-Tarif wird mit 30 US-Dollar im Monat angegeben.",
          "Lokale Codeausführung ist aus, bis Sie sie einschalten."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Kurzantwort",
        anchor: "quick-answer"
      },
      {
        label: "Bezugsquelle",
        anchor: "get-it"
      },
      {
        label: "Was ist GAIA?",
        anchor: "what-is-gaia"
      },
      {
        label: "GAIA installieren und einrichten",
        anchor: "setup"
      },
      {
        label: "Anforderungen",
        anchor: "requirements"
      },
      {
        label: "Unterstützung lokaler Modelle",
        anchor: "local-models"
      },
      {
        label: "Anwendungsbeispiele",
        anchor: "usage"
      },
      {
        label: "Häufige Fehler",
        anchor: "common-mistakes"
      },
      {
        label: "Datenfluss und Datenschutz",
        anchor: "privacy"
      },
      {
        label: "Wettbewerber und Alternativen",
        anchor: "vs-alternatives"
      },
      {
        label: "Häufig gestellte Fragen",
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
        label: "Weiterführende Artikel",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "Zusammenfassung",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "GAIA ist ein Assistent, der in E-Mail, Kalender, Aufgaben und weiteren Apps arbeitet und nach Zeitplan oder bei Ereignissen handeln kann."
          },
          {
            type: "plain-terms",
            text: "Sie verbinden Ihre Konten, und er bereitet Übersichten und Entwürfe vor, in der Cloud des Herstellers oder auf Ihrem Server."
          }
        ],
        items: [
          "Besonderheit: Nach dem Verbinden von Gmail sortiert GAIA laut Hersteller jeden Morgen neue Mails und speichert Antwortentwürfe, ohne sie zu senden.",
          "Außerdem: Termin-Briefings, Abläufe aus Klartext, bearbeitbares Gedächtnis, MCP-Werkzeuge und Chat-Apps.",
          "Versionen: API 0.28.0 und Desktop 0.10.0 vom 8. Dezember 2026; das Repository wurde am 31. Dezember 2026 aktualisiert.",
          "Lizenz: PolyForm Noncommercial 1.0.0.",
          "Hersteller: The Experience Company, Inc., eine Gesellschaft aus Delaware.",
          "Dies ist nicht [GAIA von AMD](/de/power-local-llm/amd-gaia-review), ein anderes Projekt."
        ],
        callouts: [
          {
            type: "note",
            text: "Nicht selbst getestet: PromptQuorum hat GAIA weder installiert noch ausgeführt. Angaben zu Funktionen und Datenschutz stammen vom Hersteller."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Bezugsquelle",
        content: [
          "**Nutzen Sie den gehosteten Dienst oder installieren Sie einen eigenen Server mit einem Befehl.**"
        ],
        columns: [
          "Option",
          "Bezug"
        ],
        rows: [
          {
            Option: "Self-Hosting",
            Bezug: "curl -fsSL https://heygaia.io/install.sh | sh ([Anleitung](https://docs.heygaia.io/self-hosting/walkthrough))"
          },
          {
            Option: "Desktop-App",
            Bezug: "[heygaia.io/download](https://heygaia.io/download) für macOS, Windows und Linux (laut Repository Beta)"
          },
          {
            Option: "Gehostet Pro",
            Bezug: "30 $ pro Monat ([Preise](https://heygaia.io/pricing)); bei Jahreszahlung zwei Monate frei"
          },
          {
            Option: "Website",
            Bezug: "[heygaia.io](https://heygaia.io)"
          },
          {
            Option: "Datenschutzerklärung",
            Bezug: "[heygaia.io/privacy](https://heygaia.io/privacy)"
          },
          {
            Option: "Lizenz",
            Bezug: "[PolyForm Noncommercial](https://github.com/theexperiencecompany/gaia/blob/master/LICENSE.md)"
          },
          {
            Option: "Quellcode",
            Bezug: "[GitHub](https://github.com/theexperiencecompany/gaia)"
          }
        ],
        note: "Das Skript installiert Node.js und das GAIA-Kommandozeilenwerkzeug und fragt dann, ob GAIA eingerichtet werden soll; Docker wird bei Bedarf installiert. Preise in US-Dollar; die Preise in Deutschland können abweichen."
      },
      overview: {
        id: "what-is-gaia",
        title: "Was ist GAIA?",
        content: [
          "**GAIA verbindet sich mit Ihren Werkzeugen und startet Aufgaben selbst: Es sortiert Mail, entwirft Antworten, brieft Sie vor Terminen und führt Abläufe aus.** Es führt ein Gedächtnis, das Sie bearbeiten, exportieren oder löschen können.",
          "Neben der Web-App nennt der Hersteller Desktop- und Mobil-Apps sowie Chat über iMessage, WhatsApp, Telegram, Slack und Discord. Der Code liegt unter [theexperiencecompany/gaia](https://github.com/theexperiencecompany/gaia)."
        ]
      },
      setup: {
        id: "setup",
        title: "GAIA installieren und einrichten",
        content: "**Ein Befehl installiert die CLI und startet den Server.**",
        numberedItems: [
          "Auf einem Linux-Server oder Mac mit etwa 8 GB RAM `curl -fsSL https://heygaia.io/install.sh | sh` ausführen ([Anleitung](https://docs.heygaia.io/self-hosting/walkthrough)).",
          "Die Frage nach der Einrichtung mit Ja beantworten oder selbst `gaia up` starten; Docker wird bei Bedarf installiert.",
          "Den angezeigten Einrichtungslink öffnen (auf dem Server http://localhost:3000) und das Admin-Konto anlegen.",
          "Einen KI-Anbieter hinzufügen: Schlüssel von OpenRouter, OpenAI oder Gemini, einen OpenAI-kompatiblen Server oder ein lokales Ollama.",
          "Für Gmail oder Kalender ein [Composio](https://composio.dev)-Projekt anlegen und den Schlüssel unter Settings, Integrations setup eintragen ([Anleitung](https://docs.heygaia.io/self-hosting/composio-integrations))."
        ]
      },
      requirements: {
        id: "requirements",
        title: "Anforderungen",
        content: "**Etwa 8 GB RAM und ein KI-Anbieter reichen zum Start.**",
        items: [
          "**Rechner:** Linux-Server oder Mac mit etwa 8 GB RAM.",
          "**Speicherbedarf:** Allein das Embedding-Modell lädt laut [Wartungsseite](https://docs.heygaia.io/self-hosting/maintenance) rund 1,8 GB.",
          "**Software:** Docker, das der Einrichtungsbefehl bei Bedarf installiert.",
          "**Lokales Modell:** braucht Speicher zusätzlich zu den 8 GB für GAIA.",
          "**App-Verbindungen:** eigenes Composio-Projekt."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Unterstützung lokaler Modelle",
        content: "**GAIA nimmt ein lokales Ollama-Modell ohne API-Schlüssel an ([KI-Modelle](https://docs.heygaia.io/self-hosting/ai-models-and-tools)).**",
        items: [
          "**Start mit Ollama:** `gaia up --llm-provider ollama --llm-model qwen3`.",
          "**Container-Adresse:** Die Einrichtungsseite trägt `http://host.docker.internal:11434` ein.",
          "**Linux:** Ollama mit `OLLAMA_HOST=0.0.0.0 ollama serve` starten, damit der Container es erreicht, und den Zugriff per Firewall begrenzen.",
          "**Bilder:** Laut Doku können nur OpenRouter, Gemini, OpenAI und Cloudflare Bilder beschreiben.",
          "**Andere Server:** Jede API im OpenAI-Stil lässt sich als eigener Anbieter hinzufügen."
        ]
      },
      usage: {
        id: "usage",
        title: "Anwendungsbeispiele",
        items: [
          "**Postfach:** „Fasse meine ungelesenen Mails zusammen und entwirf Antworten, wo nötig.“",
          "**Termine:** Bei verbundenem Kalender ein Briefing vor jedem Termin und eine Erinnerung zehn Minuten vorher.",
          "**Zeitpläne:** Einen Ablauf in Klartext beschreiben und werktags um 9 Uhr oder bei neuer Mail ausführen.",
          "**Suche und Lesen:** Websuche über DuckDuckGo und Seitenlesen auf Ihrem Server gehen ohne Schlüssel ([Werkzeuge](https://docs.heygaia.io/self-hosting/ai-models-and-tools)).",
          "**Eigener Laptop:** `gaia bridge` teilt einen Ordner oder lokale Werkzeuge über eine ausgehende Verbindung mit dem Server."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        items: [
          "**Composio auslassen:** Ohne eigenes Projekt bleiben Gmail und Kalender auf dem eigenen Server unverbunden ([Anleitung](https://docs.heygaia.io/self-hosting/composio-integrations)).",
          "**Docker-Volumes löschen:** `docker system prune --volumes` oder `docker compose down -v` entfernen Nutzer, Chats und gespeicherte Schlüssel ([Wartung](https://docs.heygaia.io/self-hosting/maintenance)).",
          "**Backups ungeschützt lassen:** Ein Backup enthält den Schlüssel, der Ihre gespeicherten KI-Schlüssel schützt.",
          "**Code-Sandbox leichtfertig einschalten:** Sie braucht den Docker-Socket, laut [Doku](https://docs.heygaia.io/self-hosting/ai-models-and-tools) gleichbedeutend mit Root auf dem Server.",
          "**Upgrade-Schritt überspringen:** Installationen ohne CLI 0.8.0 müssen zuerst darüber ([Hinweise zu CLI 0.9.0](https://github.com/theexperiencecompany/gaia/releases/tag/cli-v0.9.0)).",
          "**Erwarten, dass die Desktop-App den eigenen Server erreicht:** Laut [Desktop-Anleitung](https://docs.heygaia.io/self-hosting/desktop-app) fehlte die Option in der dort genannten Version (0.7.1); die [Hinweise zu 0.10.0](https://github.com/theexperiencecompany/gaia/releases/tag/desktop-v0.10.0) erwähnen sie nicht, sicher ist der Browser."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Datenfluss und Datenschutz",
        content: [
          "**Selbsthosting hält Datenbank und Dateien auf Ihrem Server, doch gehostete Modelle und App-Verbindungen erhalten weiterhin Daten.**"
        ],
        items: [
          "Bei gehostetem Modell gehen Prompts an den Anbieter; App-Verbindungen und Werkzeugaufrufe laufen über Composio. Optionale Schlüssel für Suche und Sandbox, etwa Tavily oder E2B, beziehen weitere Dienste ein.",
          "Laut Hersteller werden Mailtexte, Termine und Dokumente bei Bedarf geholt und nicht in die GAIA-Datenbank kopiert; Zugangstoken sind verschlüsselt.",
          "Für den gehosteten Dienst nennt die [Datenschutzerklärung](https://heygaia.io/privacy) die Weitergabe an KI-Anbieter; laut [Bedingungen](https://heygaia.io/terms) werden Inhalte verbundener Konten nicht zur Verbesserung genutzt. Direkt eingegebene Inhalte dürfen laut beiden Dokumenten zur Verbesserung des Dienstes genutzt werden.",
          "Im Quellcode startet der [PostHog-Client](https://github.com/theexperiencecompany/gaia/blob/master/apps/api/app/config/posthog.py) nur, wenn Token und Host gesetzt sind."
        ],
        callouts: [
          {
            type: "note",
            text: "Mails und Kalender enthalten Daten anderer Personen: Prüfen Sie, was Sie verbinden dürfen, besonders beruflich. Dies ist keine Rechtsberatung."
          }
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Wettbewerber und Alternativen",
        columns: [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Hauptunterschied"
        ],
        rows: [
          {
            App: "[CowAgent](/de/power-local-llm/cowagent-review)",
            Plattformen: "macOS, Windows, Linux, Android, iOS",
            "Preis / Lizenz": "App kostenlos, Cloud kostenpflichtig / MIT",
            Hauptunterschied: "Agent mit Chat-Kanälen und Desktop-App"
          },
          {
            App: "[Agentic Inbox](/de/power-local-llm/agentic-inbox-review)",
            Plattformen: "Web, im eigenen Cloudflare-Konto",
            "Preis / Lizenz": "Kostenlos / Apache-2.0",
            Hauptunterschied: "E-Mail-Client mit Agent zum Lesen und Entwerfen"
          }
        ],
        note: "Aktuelle Bedingungen stehen auf den Seiten der jeweiligen Projekte."
      },
      faq: {
        id: "faq",
        title: "Häufig gestellte Fragen",
        faqs: [
          {
            q: "Ist GAIA Open Source?",
            a: "Der Hersteller nennt es so. Die Lizenz PolyForm Noncommercial erlaubt nur nichtkommerzielle Nutzung und ist daher keine OSI-anerkannte Open-Source-Lizenz."
          },
          {
            q: "Ist Selbsthosting kostenlos?",
            a: "Der Code ist für nichtkommerzielle Nutzung kostenlos; Modell-API, kostenpflichtige Integrationen und Hosting zahlen Sie selbst."
          },
          {
            q: "Gibt es eine Cloud-Version?",
            a: "Ja, einen Pro-Tarif für 30 US-Dollar im Monat, bei Jahreszahlung zwei Monate gratis, und ein Enterprise-Angebot."
          },
          {
            q: "Welche Version beschreibt diese Seite?",
            a: "API-Version 0.28.0 vom 8. Dezember 2026; das Repository ändert sich täglich."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: "GAIA lohnt sich, wenn ein Assistent Mail, Kalender und Chat-Apps übernehmen und Aufgaben selbst anstoßen soll. Der morgendliche Posteingangsdienst und das Selbsthosting mit Ollama sind die Stärken. Planen Sie ein Composio-Konto ein und holen Sie für Firmennutzung eine Enterprise-Lizenz."
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[Repository und README](https://github.com/theexperiencecompany/gaia) — Funktionen, Anforderungen, FAQ.",
          "[Releases](https://github.com/theexperiencecompany/gaia/releases) — API 0.28.0, CLI 0.9.0, Desktop 0.10.0.",
          "[Anleitung](https://docs.heygaia.io/self-hosting/walkthrough), [KI-Modelle](https://docs.heygaia.io/self-hosting/ai-models-and-tools) und [Composio](https://docs.heygaia.io/self-hosting/composio-integrations) — Einrichtung.",
          "Doku zu [Wartung](https://docs.heygaia.io/self-hosting/maintenance) und [Desktop](https://docs.heygaia.io/self-hosting/desktop-app) — Backups und Grenzen.",
          "[Preise](https://heygaia.io/pricing), [Datenschutz](https://heygaia.io/privacy) und [Bedingungen](https://heygaia.io/terms).",
          "[PostHog-Quellcode](https://github.com/theexperiencecompany/gaia/blob/master/apps/api/app/config/posthog.py) und [Lizenz](https://github.com/theexperiencecompany/gaia/blob/master/LICENSE.md)."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterführende Artikel",
        items: [
          "[CowAgent](/de/power-local-llm/cowagent-review) — ein persönlicher Agent mit Gedächtnis und Chat-Kanälen.",
          "[Agentic Inbox](/de/power-local-llm/agentic-inbox-review) — ein selbst gehosteter E-Mail-Client mit KI-Agent.",
          "[Verzeichnis lokaler LLM-Software](/de/directory) — der Katalog lokaler KI-Werkzeuge."
        ]
      }
    }
  },
  fr: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Local AI Agents & Tool Use",
    title: "Avis GAIA : un assistant e-mail sur votre propre serveur",
    seoTitle: "Avis GAIA : assistant e-mail à héberger chez soi",
    intro: "GAIA, de [The Experience Company](https://heygaia.io), est un assistant personnel qui trie le courrier, prépare les réunions et exécute des automatisations, hébergé par l’éditeur ou chez vous. Cet avis couvre l’installation, la configuration requise, les modèles locaux, l’usage, les erreurs courantes, les flux de données, la licence et les alternatives, d’après le site, la documentation et le dépôt.",
    metaDescription: "Avis GAIA : un assistant qui trie vos e-mails le matin, prépare des réponses et vos réunions, dans son cloud ou sur votre serveur. Installation.",
    twitterDescription: "Avis GAIA : un assistant qui trie vos e-mails le matin, prépare des réponses et vos réunions, dans son cloud ou sur votre serveur. Installation.",
    audience: "Celles et ceux qui veulent un assistant auto-hébergé pour le courrier et l’agenda et doivent connaître les services externes, la licence et le matériel nécessaires.",
    readTime: "7 min de lecture",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "gaia avis",
    targetKeywords: [
      "gaia avis",
      "heygaia",
      "assistant ia gaia",
      "gaia auto-hébergé",
      "heygaia ollama",
      "gaia composio",
      "gaia vs chatgpt"
    ],
    current_models_mentioned: [
      "Qwen",
      "DeepSeek",
      "Gemini"
    ],
    current_hardware_mentioned: [
      "Linux server",
      "Mac"
    ],
    leadAnswerBlock: "**GAIA est un assistant personnel qui, selon son éditeur, trie votre boîte chaque matin, enregistre des brouillons de réponse et vous prépare avant les réunions, dans le cloud de l’éditeur ou sur votre serveur.** L’auto-hébergement est gratuit pour un usage non commercial et peut utiliser un modèle Ollama local. Gmail et l’agenda se connectent via votre propre projet Composio.",
    quickAnswerTop: {
      fr: {
        question: "GAIA peut-il tourner sur mon propre serveur ?",
        answer: "Oui : GAIA s’auto-héberge sur un serveur Linux ou un Mac avec environ 8 Go de RAM et peut utiliser un modèle Ollama local.",
        bullets: [
          "Les connexions d’apps comme Gmail passent par votre projet Composio, un service externe.",
          "L’auto-hébergement n’est gratuit que pour un usage non commercial ; les entreprises ont besoin d’une licence.",
          "L’offre Pro hébergée est affichée à 30 dollars par mois.",
          "L’exécution locale de code est désactivée tant que vous ne l’activez pas."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Réponse rapide",
        anchor: "quick-answer"
      },
      {
        label: "Où l’obtenir",
        anchor: "get-it"
      },
      {
        label: "Qu’est-ce que GAIA ?",
        anchor: "what-is-gaia"
      },
      {
        label: "Installer et configurer GAIA",
        anchor: "setup"
      },
      {
        label: "Configuration requise",
        anchor: "requirements"
      },
      {
        label: "Prise en charge des modèles locaux",
        anchor: "local-models"
      },
      {
        label: "Exemples d’utilisation",
        anchor: "usage"
      },
      {
        label: "Erreurs courantes",
        anchor: "common-mistakes"
      },
      {
        label: "Flux de données et confidentialité",
        anchor: "privacy"
      },
      {
        label: "Concurrents et alternatives",
        anchor: "vs-alternatives"
      },
      {
        label: "Questions fréquentes",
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
        id: "tldr",
        title: "Points clés",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "GAIA est un assistant qui travaille dans votre courrier, agenda, tâches et autres applications, sur horaire ou sur événement."
          },
          {
            type: "plain-terms",
            text: "Vous reliez vos comptes et il prépare des points de situation et des brouillons, dans le cloud de l’éditeur ou sur votre serveur."
          }
        ],
        items: [
          "Point fort : une fois Gmail connecté, GAIA trie chaque matin les nouveaux messages et enregistre des brouillons sans les envoyer, selon l’éditeur.",
          "Aussi : briefings de réunion, automatisations en langage courant, mémoire modifiable, outils MCP et messageries.",
          "Versions : API 0.28.0 et desktop 0.10.0 du 8 décembre 2026 ; dépôt mis à jour le 31 décembre 2026.",
          "Licence : PolyForm Noncommercial 1.0.0.",
          "Éditeur : The Experience Company, Inc., société du Delaware.",
          "Ce n’est pas [GAIA d’AMD](/fr/power-local-llm/amd-gaia-review), un autre projet."
        ],
        callouts: [
          {
            type: "note",
            text: "Non testé par nous : PromptQuorum n’a ni installé ni exécuté GAIA. Les affirmations sur les fonctions et la confidentialité sont celles de l’éditeur."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Où l’obtenir",
        content: [
          "**Utilisez le service hébergé ou installez votre serveur en une commande.**"
        ],
        columns: [
          "Option",
          "Comment l’obtenir"
        ],
        rows: [
          {
            Option: "Auto-hébergement",
            "Comment l’obtenir": "curl -fsSL https://heygaia.io/install.sh | sh ([guide](https://docs.heygaia.io/self-hosting/walkthrough))"
          },
          {
            Option: "App de bureau",
            "Comment l’obtenir": "[heygaia.io/download](https://heygaia.io/download) pour macOS, Windows et Linux (bêta selon le dépôt)"
          },
          {
            Option: "Pro hébergé",
            "Comment l’obtenir": "30 $ par mois ([tarifs](https://heygaia.io/pricing)) ; deux mois offerts en paiement annuel"
          },
          {
            Option: "Site web",
            "Comment l’obtenir": "[heygaia.io](https://heygaia.io)"
          },
          {
            Option: "Confidentialité",
            "Comment l’obtenir": "[heygaia.io/privacy](https://heygaia.io/privacy)"
          },
          {
            Option: "Licence",
            "Comment l’obtenir": "[PolyForm Noncommercial](https://github.com/theexperiencecompany/gaia/blob/master/LICENSE.md)"
          },
          {
            Option: "Code source",
            "Comment l’obtenir": "[GitHub](https://github.com/theexperiencecompany/gaia)"
          }
        ],
        note: "Le script installe Node.js et l’outil en ligne de commande GAIA, puis propose la configuration ; Docker est installé au besoin. Prix en dollars US ; les prix en France peuvent varier."
      },
      overview: {
        id: "what-is-gaia",
        title: "Qu’est-ce que GAIA ?",
        content: [
          "**GAIA se connecte à vos outils et lance des tâches seul : tri du courrier, brouillons, briefings de réunion et automatisations.** Il tient une mémoire que vous pouvez modifier, exporter ou effacer.",
          "Outre l’application web, l’éditeur cite des apps desktop et mobiles et l’accès par iMessage, WhatsApp, Telegram, Slack et Discord. Le code est sur [theexperiencecompany/gaia](https://github.com/theexperiencecompany/gaia)."
        ]
      },
      setup: {
        id: "setup",
        title: "Installer et configurer GAIA",
        content: "**Une commande installe la CLI et démarre le serveur.**",
        numberedItems: [
          "Sur un serveur Linux ou un Mac avec environ 8 Go de RAM, lancez `curl -fsSL https://heygaia.io/install.sh | sh` ([guide](https://docs.heygaia.io/self-hosting/walkthrough)).",
          "Répondez oui à la configuration proposée, ou lancez `gaia up` ; Docker est installé au besoin.",
          "Ouvrez le lien affiché (sur le serveur, http://localhost:3000) et créez le compte administrateur.",
          "Ajoutez un fournisseur d’IA : clé OpenRouter, OpenAI ou Gemini, serveur compatible OpenAI ou Ollama local.",
          "Pour Gmail ou l’agenda, créez un projet [Composio](https://composio.dev) et collez sa clé dans Settings, Integrations setup ([guide](https://docs.heygaia.io/self-hosting/composio-integrations))."
        ]
      },
      requirements: {
        id: "requirements",
        title: "Configuration requise",
        content: "**Environ 8 Go de RAM et un fournisseur d’IA suffisent pour commencer.**",
        items: [
          "**Ordinateur :** serveur Linux ou Mac avec environ 8 Go de RAM.",
          "**Mémoire :** le modèle d’embedding charge à lui seul environ 1,8 Go selon la [page de maintenance](https://docs.heygaia.io/self-hosting/maintenance).",
          "**Logiciel :** Docker, installé par la commande au besoin.",
          "**Modèle local :** demande de la mémoire en plus des 8 Go de GAIA.",
          "**Connexions d’apps :** votre propre projet Composio."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Prise en charge des modèles locaux",
        content: "**GAIA accepte un modèle Ollama local sans clé API ([modèles](https://docs.heygaia.io/self-hosting/ai-models-and-tools)).**",
        items: [
          "**Démarrer avec Ollama :** `gaia up --llm-provider ollama --llm-model qwen3`.",
          "**Adresse du conteneur :** la page de configuration renseigne `http://host.docker.internal:11434`.",
          "**Linux :** lancez Ollama avec `OLLAMA_HOST=0.0.0.0 ollama serve` pour que le conteneur l’atteigne, et limitez l’accès par un pare-feu.",
          "**Images :** seuls OpenRouter, Gemini, OpenAI et Cloudflare décrivent des images, selon la documentation.",
          "**Autres serveurs :** toute API de style OpenAI s’ajoute comme fournisseur personnalisé."
        ]
      },
      usage: {
        id: "usage",
        title: "Exemples d’utilisation",
        items: [
          "**Boîte mail :** « Résume mes e-mails non lus et prépare les réponses nécessaires. »",
          "**Réunions :** avec l’agenda connecté, un briefing avant chaque réunion et un rappel dix minutes avant.",
          "**Planification :** décrivez une automatisation en clair et lancez-la à 9 h en semaine ou à chaque nouveau message.",
          "**Recherche et lecture :** DuckDuckGo et la lecture de pages sur votre serveur fonctionnent sans clé ([outils](https://docs.heygaia.io/self-hosting/ai-models-and-tools)).",
          "**Votre portable :** `gaia bridge` partage un dossier ou des outils locaux via une connexion sortante."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs courantes",
        items: [
          "**Oublier Composio :** sans votre projet, Gmail et l’agenda restent déconnectés en auto-hébergement ([guide](https://docs.heygaia.io/self-hosting/composio-integrations)).",
          "**Supprimer les volumes Docker :** `docker system prune --volumes` ou `docker compose down -v` effacent utilisateurs, discussions et clés ([maintenance](https://docs.heygaia.io/self-hosting/maintenance)).",
          "**Laisser les sauvegardes sans protection :** elles contiennent la clé qui protège vos clés d’IA.",
          "**Activer le bac à sable de code à la légère :** il exige le socket Docker, qui équivaut au root selon la [documentation](https://docs.heygaia.io/self-hosting/ai-models-and-tools).",
          "**Sauter une étape de mise à jour :** sans CLI 0.8.0, il faut passer par elle d’abord ([notes CLI 0.9.0](https://github.com/theexperiencecompany/gaia/releases/tag/cli-v0.9.0)).",
          "**Compter sur l’app desktop pour joindre votre serveur :** le [guide desktop](https://docs.heygaia.io/self-hosting/desktop-app) dit que l’option manquait à la version citée (0.7.1) ; les [notes 0.10.0](https://github.com/theexperiencecompany/gaia/releases/tag/desktop-v0.10.0) n’en parlent pas, le navigateur reste la voie sûre."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flux de données et confidentialité",
        content: [
          "**L’auto-hébergement garde base et fichiers chez vous, mais les modèles hébergés et les connexions d’apps reçoivent toujours des données.**"
        ],
        items: [
          "Avec un modèle hébergé, les prompts vont au fournisseur ; les connexions et appels d’outils passent par Composio. Des clés facultatives de recherche et de bac à sable, comme Tavily ou E2B, ajoutent d’autres services.",
          "Selon l’éditeur, le contenu des e-mails, événements et documents est récupéré au besoin sans être copié dans la base, et les jetons sont chiffrés.",
          "Pour le service hébergé, la [politique de confidentialité](https://heygaia.io/privacy) indique un partage avec des fournisseurs d’IA ; les [conditions](https://heygaia.io/terms) disent que le contenu des comptes connectés ne sert pas à améliorer le service. Selon ces deux documents, le contenu que vous saisissez directement peut servir à améliorer le service.",
          "Dans le code, le [client PostHog](https://github.com/theexperiencecompany/gaia/blob/master/apps/api/app/config/posthog.py) ne démarre que si jeton et hôte sont configurés."
        ],
        callouts: [
          {
            type: "note",
            text: "Vos e-mails et agendas contiennent des données de tiers : vérifiez ce que vous pouvez connecter, surtout au travail. Ceci n’est pas un conseil juridique."
          }
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Concurrents et alternatives",
        columns: [
          "Application",
          "Plateformes",
          "Prix / licence",
          "Différence principale"
        ],
        rows: [
          {
            Application: "[CowAgent](/fr/power-local-llm/cowagent-review)",
            Plateformes: "macOS, Windows, Linux, Android, iOS",
            "Prix / licence": "App gratuite, cloud payant / MIT",
            "Différence principale": "Agent avec canaux de chat et app de bureau"
          },
          {
            Application: "[Agentic Inbox](/fr/power-local-llm/agentic-inbox-review)",
            Plateformes: "Web, sur votre compte Cloudflare",
            "Prix / licence": "Gratuit / Apache-2.0",
            "Différence principale": "Client mail avec agent qui lit et rédige"
          }
        ],
        note: "Les conditions actuelles figurent sur la page de chaque projet."
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "GAIA est-il open source ?",
            a: "L’éditeur le dit. La licence PolyForm Noncommercial limite l’usage au non commercial : ce n’est donc pas une licence approuvée par l’OSI."
          },
          {
            q: "L’auto-hébergement est-il gratuit ?",
            a: "Le code est gratuit pour un usage non commercial ; API de modèles, intégrations payantes et hébergement restent à votre charge."
          },
          {
            q: "Existe-t-il une version cloud ?",
            a: "Oui, une offre Pro à 30 dollars par mois, deux mois offerts en annuel, et une offre entreprise."
          },
          {
            q: "Quelle version décrit cette page ?",
            a: "La version API 0.28.0 du 8 décembre 2026 ; le dépôt change chaque jour."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "GAIA vaut l’installation si vous voulez qu’un assistant gère courrier, agenda et messageries et lance des tâches seul. Le tri matinal et l’auto-hébergement avec Ollama sont ses points forts. Prévoyez un compte Composio et, en entreprise, une licence adaptée."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Dépôt et README](https://github.com/theexperiencecompany/gaia) — fonctions, prérequis, FAQ.",
          "[Versions](https://github.com/theexperiencecompany/gaia/releases) — API 0.28.0, CLI 0.9.0, desktop 0.10.0.",
          "[Guide](https://docs.heygaia.io/self-hosting/walkthrough), [modèles](https://docs.heygaia.io/self-hosting/ai-models-and-tools) et [Composio](https://docs.heygaia.io/self-hosting/composio-integrations) — installation.",
          "Docs [maintenance](https://docs.heygaia.io/self-hosting/maintenance) et [desktop](https://docs.heygaia.io/self-hosting/desktop-app) — sauvegardes et limites.",
          "[Tarifs](https://heygaia.io/pricing), [confidentialité](https://heygaia.io/privacy) et [conditions](https://heygaia.io/terms).",
          "[Code PostHog](https://github.com/theexperiencecompany/gaia/blob/master/apps/api/app/config/posthog.py) et [licence](https://github.com/theexperiencecompany/gaia/blob/master/LICENSE.md)."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "À lire aussi",
        items: [
          "[CowAgent](/fr/power-local-llm/cowagent-review) — un agent personnel avec mémoire et canaux de chat.",
          "[Agentic Inbox](/fr/power-local-llm/agentic-inbox-review) — un client mail auto-hébergé avec agent d’IA.",
          "[Annuaire des logiciels LLM locaux](/fr/directory) — le catalogue des outils d’IA locale."
        ]
      }
    }
  },
  es: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Local AI Agents & Tool Use",
    title: "Reseña de GAIA: asistente de correo en tu propio servidor",
    seoTitle: "Reseña de GAIA: asistente de correo autoalojable",
    intro: "GAIA, de [The Experience Company](https://heygaia.io), es un asistente personal que clasifica el correo, prepara reuniones y ejecuta flujos, alojado por el desarrollador o en tu servidor. Esta reseña cubre instalación, requisitos, modelos locales, uso, errores comunes, flujo de datos, licencia y alternativas, según el sitio, la documentación y el repositorio.",
    metaDescription: "Reseña de GAIA: un asistente que ordena el correo cada mañana, redacta respuestas y prepara reuniones, en su nube o en tu servidor. Instalación.",
    twitterDescription: "Reseña de GAIA: un asistente que ordena el correo cada mañana, redacta respuestas y prepara reuniones, en su nube o en tu servidor. Instalación.",
    audience: "Quienes quieren un asistente autoalojado para correo y calendario y necesitan saber qué servicios externos, licencia y hardware intervienen.",
    readTime: "7 min de lectura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "gaia reseña",
    targetKeywords: [
      "gaia reseña",
      "heygaia",
      "asistente ia gaia",
      "gaia autoalojado",
      "heygaia ollama",
      "gaia composio",
      "gaia vs chatgpt"
    ],
    current_models_mentioned: [
      "Qwen",
      "DeepSeek",
      "Gemini"
    ],
    current_hardware_mentioned: [
      "Linux server",
      "Mac"
    ],
    leadAnswerBlock: "**GAIA es un asistente personal que, según su desarrollador, clasifica tu bandeja cada mañana, guarda borradores de respuesta y te pone al día antes de las reuniones, en la nube del desarrollador o en tu servidor.** El autoalojamiento es gratis para uso no comercial y puede usar un modelo local de Ollama. Gmail y Calendar se conectan con tu propio proyecto de Composio.",
    quickAnswerTop: {
      es: {
        question: "¿Puede GAIA funcionar en mi propio servidor?",
        answer: "Sí: GAIA se autoaloja en un servidor Linux o un Mac con unos 8 GB de RAM y puede usar un modelo local de Ollama.",
        bullets: [
          "Las conexiones como Gmail pasan por tu proyecto de Composio, un servicio externo.",
          "El autoalojamiento solo es gratis para uso no comercial; las empresas necesitan licencia.",
          "El plan Pro alojado figura a 30 dólares al mes.",
          "La ejecución local de código está apagada hasta que la actives."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Respuesta rápida",
        anchor: "quick-answer"
      },
      {
        label: "Dónde conseguirlo",
        anchor: "get-it"
      },
      {
        label: "¿Qué es GAIA?",
        anchor: "what-is-gaia"
      },
      {
        label: "Instalar y configurar GAIA",
        anchor: "setup"
      },
      {
        label: "Requisitos",
        anchor: "requirements"
      },
      {
        label: "Soporte de modelos locales",
        anchor: "local-models"
      },
      {
        label: "Ejemplos de uso",
        anchor: "usage"
      },
      {
        label: "Errores comunes",
        anchor: "common-mistakes"
      },
      {
        label: "Flujo de datos y privacidad",
        anchor: "privacy"
      },
      {
        label: "Competidores y alternativas",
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
        id: "tldr",
        title: "Puntos clave",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "GAIA es un asistente que trabaja dentro de tu correo, calendario, tareas y otras apps y puede actuar por horario o por eventos."
          },
          {
            type: "plain-terms",
            text: "Conectas tus cuentas y prepara resúmenes y borradores, en la nube del fabricante o en tu servidor."
          }
        ],
        items: [
          "Lo destacado: al conectar Gmail, GAIA clasifica cada mañana el correo nuevo y guarda borradores sin enviarlos, según el desarrollador.",
          "Además: informes antes de reuniones, flujos en lenguaje corriente, memoria editable, herramientas MCP y apps de chat.",
          "Versiones: API 0.28.0 y escritorio 0.10.0 del 8 de diciembre de 2026; el repositorio se actualizó el 31 de diciembre de 2026.",
          "Licencia: PolyForm Noncommercial 1.0.0.",
          "Desarrollador: The Experience Company, Inc., sociedad de Delaware.",
          "No es [GAIA de AMD](/es/power-local-llm/amd-gaia-review), que es otro proyecto."
        ],
        callouts: [
          {
            type: "note",
            text: "Sin prueba propia: PromptQuorum no ha instalado ni ejecutado GAIA. Lo dicho sobre funciones y privacidad es afirmación del desarrollador."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Dónde conseguirlo",
        content: [
          "**Usa el servicio alojado o instala tu propio servidor con un comando.**"
        ],
        columns: [
          "Opción",
          "Cómo conseguirlo"
        ],
        rows: [
          {
            "Opción": "Autoalojado",
            "Cómo conseguirlo": "curl -fsSL https://heygaia.io/install.sh | sh ([guía](https://docs.heygaia.io/self-hosting/walkthrough))"
          },
          {
            "Opción": "App de escritorio",
            "Cómo conseguirlo": "[heygaia.io/download](https://heygaia.io/download) para macOS, Windows y Linux (beta según el repositorio)"
          },
          {
            "Opción": "Pro alojado",
            "Cómo conseguirlo": "30 $ al mes ([precios](https://heygaia.io/pricing)); dos meses gratis al pagar por año"
          },
          {
            "Opción": "Sitio web",
            "Cómo conseguirlo": "[heygaia.io](https://heygaia.io)"
          },
          {
            "Opción": "Política de privacidad",
            "Cómo conseguirlo": "[heygaia.io/privacy](https://heygaia.io/privacy)"
          },
          {
            "Opción": "Licencia",
            "Cómo conseguirlo": "[PolyForm Noncommercial](https://github.com/theexperiencecompany/gaia/blob/master/LICENSE.md)"
          },
          {
            "Opción": "Código fuente",
            "Cómo conseguirlo": "[GitHub](https://github.com/theexperiencecompany/gaia)"
          }
        ],
        note: "El script instala Node.js y la herramienta de línea de comandos de GAIA y pregunta si configurarla; instala Docker si falta. Los precios en tu país pueden variar según impuestos locales."
      },
      overview: {
        id: "what-is-gaia",
        title: "¿Qué es GAIA?",
        content: [
          "**GAIA se conecta a tus herramientas e inicia tareas por sí solo: ordena el correo, redacta respuestas, prepara reuniones y ejecuta flujos.** Mantiene una memoria que puedes editar, exportar o borrar.",
          "Además de la web, el desarrollador cita apps de escritorio y móvil y chat por iMessage, WhatsApp, Telegram, Slack y Discord. El código está en [theexperiencecompany/gaia](https://github.com/theexperiencecompany/gaia)."
        ]
      },
      setup: {
        id: "setup",
        title: "Instalar y configurar GAIA",
        content: "**Un comando instala la CLI y arranca el servidor.**",
        numberedItems: [
          "En un servidor Linux o un Mac con unos 8 GB de RAM, ejecuta `curl -fsSL https://heygaia.io/install.sh | sh` ([guía](https://docs.heygaia.io/self-hosting/walkthrough)).",
          "Responde que sí a la configuración o ejecuta `gaia up`; Docker se instala si falta.",
          "Abre el enlace que aparece (en el servidor, http://localhost:3000) y crea la cuenta de administrador.",
          "Añade un proveedor de IA: clave de OpenRouter, OpenAI o Gemini, un servidor compatible con OpenAI o un Ollama local.",
          "Para Gmail o Calendar, crea un proyecto en [Composio](https://composio.dev) y pega su clave en Settings, Integrations setup ([guía](https://docs.heygaia.io/self-hosting/composio-integrations))."
        ]
      },
      requirements: {
        id: "requirements",
        title: "Requisitos",
        content: "**Bastan unos 8 GB de RAM y un proveedor de IA para empezar.**",
        items: [
          "**Equipo:** servidor Linux o Mac con unos 8 GB de RAM.",
          "**Memoria:** solo el modelo de embeddings carga unos 1,8 GB según la [página de mantenimiento](https://docs.heygaia.io/self-hosting/maintenance).",
          "**Software:** Docker, que instala el comando si falta.",
          "**Modelo local:** necesita memoria aparte de los 8 GB de GAIA.",
          "**Conexiones:** tu propio proyecto de Composio."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Soporte de modelos locales",
        content: "**GAIA admite un modelo local de Ollama sin clave API ([modelos](https://docs.heygaia.io/self-hosting/ai-models-and-tools)).**",
        items: [
          "**Arrancar con Ollama:** `gaia up --llm-provider ollama --llm-model qwen3`.",
          "**Dirección del contenedor:** la página de configuración rellena `http://host.docker.internal:11434`.",
          "**Linux:** inicia Ollama con `OLLAMA_HOST=0.0.0.0 ollama serve` para que el contenedor lo alcance y limita el acceso con un cortafuegos.",
          "**Imágenes:** según la documentación, solo OpenRouter, Gemini, OpenAI y Cloudflare describen imágenes.",
          "**Otros servidores:** cualquier API tipo OpenAI se añade como proveedor propio."
        ]
      },
      usage: {
        id: "usage",
        title: "Ejemplos de uso",
        items: [
          "**Correo:** «Resume mis correos sin leer y redacta las respuestas necesarias».",
          "**Reuniones:** con el calendario conectado, un resumen antes de cada una y un aviso diez minutos antes.",
          "**Horarios:** describe un flujo en lenguaje normal y ejecútalo a las 9 los días laborables o al llegar un correo.",
          "**Búsqueda y lectura:** DuckDuckGo y la lectura de páginas en tu servidor funcionan sin claves ([herramientas](https://docs.heygaia.io/self-hosting/ai-models-and-tools)).",
          "**Tu portátil:** `gaia bridge` comparte una carpeta o herramientas locales por una conexión saliente."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores comunes",
        items: [
          "**Omitir Composio:** sin tu proyecto, Gmail y Calendar quedan sin conectar en tu servidor ([guía](https://docs.heygaia.io/self-hosting/composio-integrations)).",
          "**Borrar volúmenes de Docker:** `docker system prune --volumes` o `docker compose down -v` eliminan usuarios, chats y claves ([mantenimiento](https://docs.heygaia.io/self-hosting/maintenance)).",
          "**Dejar copias sin proteger:** una copia contiene la clave que protege tus claves de IA.",
          "**Activar la sandbox de código a la ligera:** necesita el socket de Docker, equivalente a root según la [documentación](https://docs.heygaia.io/self-hosting/ai-models-and-tools).",
          "**Saltarse un paso al actualizar:** sin CLI 0.8.0 hay que pasar primero por ella ([notas de CLI 0.9.0](https://github.com/theexperiencecompany/gaia/releases/tag/cli-v0.9.0)).",
          "**Esperar que la app de escritorio llegue a tu servidor:** la [guía de escritorio](https://docs.heygaia.io/self-hosting/desktop-app) dice que la opción no estaba en la versión citada (0.7.1); las [notas 0.10.0](https://github.com/theexperiencecompany/gaia/releases/tag/desktop-v0.10.0) no la mencionan, así que el navegador es lo seguro."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flujo de datos y privacidad",
        content: [
          "**Autoalojar deja base de datos y archivos en tu servidor, pero los modelos alojados y las conexiones de apps siguen recibiendo datos.**"
        ],
        items: [
          "Con un modelo alojado, los prompts van a ese proveedor; las conexiones y llamadas a herramientas pasan por Composio. Las claves opcionales de búsqueda y sandbox, como Tavily o E2B, añaden más servicios.",
          "Según el desarrollador, correos, eventos y documentos se consultan cuando hacen falta y no se copian en la base; los tokens van cifrados.",
          "Para el servicio alojado, la [política de privacidad](https://heygaia.io/privacy) indica que se comparten contenidos con proveedores de IA; los [términos](https://heygaia.io/terms) dicen que lo de cuentas conectadas no se usa para mejorar el servicio. Según ambos documentos, el contenido que envías directamente puede usarse para mejorar el servicio.",
          "En el código, el [cliente PostHog](https://github.com/theexperiencecompany/gaia/blob/master/apps/api/app/config/posthog.py) solo arranca si hay token y host configurados."
        ],
        callouts: [
          {
            type: "note",
            text: "Tu correo y calendario contienen datos de otras personas: revisa qué puedes conectar, sobre todo en el trabajo. Esto no es asesoramiento legal."
          }
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Competidores y alternativas",
        columns: [
          "Aplicación",
          "Plataformas",
          "Precio / licencia",
          "Diferencia clave"
        ],
        rows: [
          {
            "Aplicación": "[CowAgent](/es/power-local-llm/cowagent-review)",
            Plataformas: "macOS, Windows, Linux, Android, iOS",
            "Precio / licencia": "App gratis, nube de pago / MIT",
            "Diferencia clave": "Agente con canales de chat y app de escritorio"
          },
          {
            "Aplicación": "[Agentic Inbox](/es/power-local-llm/agentic-inbox-review)",
            Plataformas: "Web, en tu cuenta de Cloudflare",
            "Precio / licencia": "Gratis / Apache-2.0",
            "Diferencia clave": "Cliente de correo con agente que lee y redacta"
          }
        ],
        note: "Consulta las condiciones actuales en la página de cada proyecto."
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿GAIA es de código abierto?",
            a: "El desarrollador lo llama así. La licencia PolyForm Noncommercial limita el uso a fines no comerciales, así que no es una licencia aprobada por la OSI."
          },
          {
            q: "¿Es gratis autoalojarlo?",
            a: "El código es gratis para uso no comercial; la API de modelos, las integraciones de pago y el alojamiento corren de tu cuenta."
          },
          {
            q: "¿Hay versión en la nube?",
            a: "Sí, un plan Pro a 30 dólares al mes, con dos meses gratis al pagar anual, y una oferta para empresas."
          },
          {
            q: "¿Qué versión describe esta página?",
            a: "La versión API 0.28.0 del 8 de diciembre de 2026; el repositorio cambia a diario."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "GAIA merece la instalación si quieres que un asistente lleve correo, calendario y apps de chat e inicie tareas solo. El resumen matinal del correo y el autoalojamiento con Ollama son sus puntos fuertes. Cuenta con una cuenta de Composio y, para empresa, una licencia adecuada."
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[Repositorio y README](https://github.com/theexperiencecompany/gaia) — funciones, requisitos y preguntas.",
          "[Versiones](https://github.com/theexperiencecompany/gaia/releases) — API 0.28.0, CLI 0.9.0 y escritorio 0.10.0.",
          "[Guía](https://docs.heygaia.io/self-hosting/walkthrough), [modelos](https://docs.heygaia.io/self-hosting/ai-models-and-tools) y [Composio](https://docs.heygaia.io/self-hosting/composio-integrations) — instalación.",
          "Documentación de [mantenimiento](https://docs.heygaia.io/self-hosting/maintenance) y [escritorio](https://docs.heygaia.io/self-hosting/desktop-app) — copias y límites.",
          "[Precios](https://heygaia.io/pricing), [privacidad](https://heygaia.io/privacy) y [términos](https://heygaia.io/terms).",
          "[Código PostHog](https://github.com/theexperiencecompany/gaia/blob/master/apps/api/app/config/posthog.py) y [licencia](https://github.com/theexperiencecompany/gaia/blob/master/LICENSE.md)."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[CowAgent](/es/power-local-llm/cowagent-review) — un agente personal con memoria y canales de chat.",
          "[Agentic Inbox](/es/power-local-llm/agentic-inbox-review) — un cliente de correo autoalojado con agente de IA.",
          "[Directorio de software LLM local](/es/directory) — el catálogo de herramientas de IA local."
        ]
      }
    }
  },
  pt: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Local AI Agents & Tool Use",
    title: "Análise do GAIA: assistente de e-mail no seu servidor",
    seoTitle: "Análise do GAIA: assistente de e-mail auto-hospedado",
    intro: "O GAIA, da [The Experience Company](https://heygaia.io), é um assistente pessoal que faz a triagem do e-mail, prepara reuniões e executa fluxos, hospedado pelo fabricante ou no seu servidor. Esta análise cobre instalação, requisitos, modelos locais, uso, erros comuns, fluxo de dados, licença e alternativas, com base no site, na documentação e no repositório.",
    metaDescription: "Análise do GAIA: um assistente que organiza o e-mail de manhã, redige respostas e prepara reuniões, na nuvem dele ou no seu servidor. Instalação.",
    twitterDescription: "Análise do GAIA: um assistente que organiza o e-mail de manhã, redige respostas e prepara reuniões, na nuvem dele ou no seu servidor. Instalação.",
    audience: "Quem quer um assistente auto-hospedado para e-mail e agenda e precisa saber quais serviços externos, licença e hardware estão envolvidos.",
    readTime: "7 min de leitura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "gaia análise",
    targetKeywords: [
      "gaia análise",
      "heygaia",
      "assistente ia gaia",
      "gaia auto-hospedado",
      "heygaia ollama",
      "gaia composio",
      "gaia vs chatgpt"
    ],
    current_models_mentioned: [
      "Qwen",
      "DeepSeek",
      "Gemini"
    ],
    current_hardware_mentioned: [
      "Linux server",
      "Mac"
    ],
    leadAnswerBlock: "**O GAIA é um assistente pessoal que, segundo o fabricante, faz a triagem da sua caixa toda manhã, salva rascunhos de resposta e prepara você antes das reuniões, na nuvem do fabricante ou no seu servidor.** Auto-hospedar é grátis para uso não comercial e pode usar um modelo Ollama local. Gmail e Agenda se conectam pelo seu próprio projeto Composio.",
    quickAnswerTop: {
      pt: {
        question: "O GAIA roda no meu próprio servidor?",
        answer: "Sim: o GAIA pode ser auto-hospedado num servidor Linux ou Mac com cerca de 8 GB de RAM e usar um modelo Ollama local.",
        bullets: [
          "Conexões como o Gmail passam pelo seu projeto Composio, um serviço externo.",
          "Auto-hospedar só é grátis para uso não comercial; empresas precisam de licença.",
          "O plano Pro hospedado aparece a US$ 30 por mês.",
          "A execução local de código fica desligada até você ligar."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Resposta rápida",
        anchor: "quick-answer"
      },
      {
        label: "Onde obter",
        anchor: "get-it"
      },
      {
        label: "O que é o GAIA?",
        anchor: "what-is-gaia"
      },
      {
        label: "Instalar e configurar o GAIA",
        anchor: "setup"
      },
      {
        label: "Requisitos",
        anchor: "requirements"
      },
      {
        label: "Suporte a modelos locais",
        anchor: "local-models"
      },
      {
        label: "Exemplos de uso",
        anchor: "usage"
      },
      {
        label: "Erros comuns",
        anchor: "common-mistakes"
      },
      {
        label: "Fluxo de dados e privacidade",
        anchor: "privacy"
      },
      {
        label: "Concorrentes e alternativas",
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
        label: "Leitura relacionada",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "Pontos principais",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "O GAIA é um assistente que trabalha no seu e-mail, agenda, tarefas e outros apps e age por horário ou por evento."
          },
          {
            type: "plain-terms",
            text: "Você conecta suas contas e ele prepara resumos e rascunhos, na nuvem do fabricante ou no seu servidor."
          }
        ],
        items: [
          "Destaque: com o Gmail conectado, o GAIA faz a triagem do e-mail novo toda manhã e salva rascunhos sem enviar, segundo o fabricante.",
          "Também: resumos antes de reuniões, fluxos em linguagem comum, memória editável, ferramentas MCP e apps de chat.",
          "Versões: API 0.28.0 e desktop 0.10.0 de 8 de dezembro de 2026; o repositório foi atualizado em 31 de dezembro de 2026.",
          "Licença: PolyForm Noncommercial 1.0.0.",
          "Fabricante: The Experience Company, Inc., empresa de Delaware.",
          "Não é o [GAIA da AMD](/pt/power-local-llm/amd-gaia-review), que é outro projeto."
        ],
        callouts: [
          {
            type: "note",
            text: "Sem teste próprio: a PromptQuorum não instalou nem executou o GAIA. As informações sobre recursos e privacidade são do fabricante."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Onde obter",
        content: [
          "**Use o serviço hospedado ou instale seu servidor com um comando.**"
        ],
        columns: [
          "Opção",
          "Como obter"
        ],
        rows: [
          {
            "Opção": "Auto-hospedagem",
            "Como obter": "curl -fsSL https://heygaia.io/install.sh | sh ([guia](https://docs.heygaia.io/self-hosting/walkthrough))"
          },
          {
            "Opção": "App de desktop",
            "Como obter": "[heygaia.io/download](https://heygaia.io/download) para macOS, Windows e Linux (beta segundo o repositório)"
          },
          {
            "Opção": "Pro hospedado",
            "Como obter": "US$ 30 por mês ([preços](https://heygaia.io/pricing)); dois meses grátis no plano anual"
          },
          {
            "Opção": "Site",
            "Como obter": "[heygaia.io](https://heygaia.io)"
          },
          {
            "Opção": "Política de privacidade",
            "Como obter": "[heygaia.io/privacy](https://heygaia.io/privacy)"
          },
          {
            "Opção": "Licença",
            "Como obter": "[PolyForm Noncommercial](https://github.com/theexperiencecompany/gaia/blob/master/LICENSE.md)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[GitHub](https://github.com/theexperiencecompany/gaia)"
          }
        ],
        note: "O script instala o Node.js e a ferramenta de linha de comando do GAIA e pergunta se deve configurá-lo; instala o Docker se faltar. Os preços no Brasil podem variar bastante devido a impostos de importação."
      },
      overview: {
        id: "what-is-gaia",
        title: "O que é o GAIA?",
        content: [
          "**O GAIA se conecta às suas ferramentas e inicia tarefas sozinho: organiza e-mail, redige respostas, prepara reuniões e executa fluxos.** Mantém uma memória que você pode editar, exportar ou apagar.",
          "Além do app web, o fabricante cita apps para desktop e celular e chat por iMessage, WhatsApp, Telegram, Slack e Discord. O código está em [theexperiencecompany/gaia](https://github.com/theexperiencecompany/gaia)."
        ]
      },
      setup: {
        id: "setup",
        title: "Instalar e configurar o GAIA",
        content: "**Um comando instala a CLI e inicia o servidor.**",
        numberedItems: [
          "Num servidor Linux ou Mac com cerca de 8 GB de RAM, execute `curl -fsSL https://heygaia.io/install.sh | sh` ([guia](https://docs.heygaia.io/self-hosting/walkthrough)).",
          "Responda sim à configuração ou rode `gaia up`; o Docker é instalado se faltar.",
          "Abra o link exibido (no servidor, http://localhost:3000) e crie a conta de administrador.",
          "Adicione um provedor de IA: chave da OpenRouter, OpenAI ou Gemini, um servidor compatível com OpenAI ou um Ollama local.",
          "Para Gmail ou Agenda, crie um projeto no [Composio](https://composio.dev) e cole a chave em Settings, Integrations setup ([guia](https://docs.heygaia.io/self-hosting/composio-integrations))."
        ]
      },
      requirements: {
        id: "requirements",
        title: "Requisitos",
        content: "**Cerca de 8 GB de RAM e um provedor de IA bastam para começar.**",
        items: [
          "**Computador:** servidor Linux ou Mac com cerca de 8 GB de RAM.",
          "**Memória:** só o modelo de embeddings carrega cerca de 1,8 GB, segundo a [página de manutenção](https://docs.heygaia.io/self-hosting/maintenance).",
          "**Software:** Docker, instalado pelo comando se faltar.",
          "**Modelo local:** precisa de memória além dos 8 GB do GAIA.",
          "**Conexões:** seu próprio projeto Composio."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Suporte a modelos locais",
        content: "**O GAIA aceita um modelo Ollama local sem chave de API ([modelos](https://docs.heygaia.io/self-hosting/ai-models-and-tools)).**",
        items: [
          "**Começar com Ollama:** `gaia up --llm-provider ollama --llm-model qwen3`.",
          "**Endereço do contêiner:** a página de configuração preenche `http://host.docker.internal:11434`.",
          "**Linux:** inicie o Ollama com `OLLAMA_HOST=0.0.0.0 ollama serve` para o contêiner alcançá-lo e limite o acesso com firewall.",
          "**Imagens:** segundo a documentação, só OpenRouter, Gemini, OpenAI e Cloudflare descrevem imagens.",
          "**Outros servidores:** qualquer API no estilo OpenAI entra como provedor próprio."
        ]
      },
      usage: {
        id: "usage",
        title: "Exemplos de uso",
        items: [
          "**E-mail:** “Resuma meus e-mails não lidos e redija as respostas necessárias.”",
          "**Reuniões:** com a agenda conectada, um resumo antes de cada uma e um lembrete dez minutos antes.",
          "**Agendamentos:** descreva um fluxo em texto comum e rode às 9h nos dias úteis ou a cada novo e-mail.",
          "**Busca e leitura:** DuckDuckGo e a leitura de páginas no seu servidor funcionam sem chaves ([ferramentas](https://docs.heygaia.io/self-hosting/ai-models-and-tools)).",
          "**Seu notebook:** o `gaia bridge` compartilha uma pasta ou ferramentas locais por uma conexão de saída."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        items: [
          "**Pular o Composio:** sem seu projeto, Gmail e Agenda ficam sem conexão no seu servidor ([guia](https://docs.heygaia.io/self-hosting/composio-integrations)).",
          "**Apagar volumes do Docker:** `docker system prune --volumes` ou `docker compose down -v` removem usuários, chats e chaves ([manutenção](https://docs.heygaia.io/self-hosting/maintenance)).",
          "**Deixar backups sem proteção:** um backup contém a chave que protege suas chaves de IA.",
          "**Ligar a sandbox de código sem cuidado:** ela exige o socket do Docker, o mesmo que root segundo a [documentação](https://docs.heygaia.io/self-hosting/ai-models-and-tools).",
          "**Pular etapa de atualização:** sem a CLI 0.8.0 é preciso passar por ela primeiro ([notas da CLI 0.9.0](https://github.com/theexperiencecompany/gaia/releases/tag/cli-v0.9.0)).",
          "**Esperar que o app de desktop alcance seu servidor:** o [guia de desktop](https://docs.heygaia.io/self-hosting/desktop-app) diz que a opção não estava na versão citada (0.7.1); as [notas 0.10.0](https://github.com/theexperiencecompany/gaia/releases/tag/desktop-v0.10.0) não a mencionam, então o navegador é o caminho seguro."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Fluxo de dados e privacidade",
        content: [
          "**Auto-hospedar mantém banco e arquivos no seu servidor, mas modelos hospedados e conexões de apps continuam recebendo dados.**"
        ],
        items: [
          "Com modelo hospedado, os prompts vão ao provedor; conexões e chamadas de ferramentas passam pelo Composio. Chaves opcionais de busca e sandbox, como Tavily ou E2B, acrescentam outros serviços.",
          "Segundo o fabricante, e-mails, eventos e documentos são buscados quando preciso e não são copiados para o banco; os tokens são criptografados.",
          "No serviço hospedado, a [política de privacidade](https://heygaia.io/privacy) informa compartilhamento com provedores de IA; os [termos](https://heygaia.io/terms) dizem que o conteúdo de contas conectadas não é usado para melhorar o serviço. Segundo os dois documentos, o conteúdo que você envia diretamente pode ser usado para melhorar o serviço.",
          "No código, o [cliente PostHog](https://github.com/theexperiencecompany/gaia/blob/master/apps/api/app/config/posthog.py) só inicia com token e host configurados."
        ],
        callouts: [
          {
            type: "note",
            text: "Seu e-mail e sua agenda têm dados de terceiros: verifique o que pode conectar, principalmente no trabalho. Isto não é aconselhamento jurídico."
          }
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Concorrentes e alternativas",
        columns: [
          "Aplicativo",
          "Plataformas",
          "Preço / licença",
          "Principal diferença"
        ],
        rows: [
          {
            Aplicativo: "[CowAgent](/pt/power-local-llm/cowagent-review)",
            Plataformas: "macOS, Windows, Linux, Android, iOS",
            "Preço / licença": "App grátis, nuvem paga / MIT",
            "Principal diferença": "Agente com canais de chat e app de desktop"
          },
          {
            Aplicativo: "[Agentic Inbox](/pt/power-local-llm/agentic-inbox-review)",
            Plataformas: "Web, na sua conta Cloudflare",
            "Preço / licença": "Grátis / Apache-2.0",
            "Principal diferença": "Cliente de e-mail com agente que lê e rascunha"
          }
        ],
        note: "Confira os termos atuais na página de cada projeto."
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "O GAIA é open source?",
            a: "O fabricante o chama assim. A licença PolyForm Noncommercial limita o uso a fins não comerciais, então não é uma licença aprovada pela OSI."
          },
          {
            q: "Auto-hospedar é grátis?",
            a: "O código é grátis para uso não comercial; API de modelos, integrações pagas e hospedagem são por sua conta."
          },
          {
            q: "Há versão na nuvem?",
            a: "Sim, um plano Pro a US$ 30 por mês, com dois meses grátis no anual, e uma oferta para empresas."
          },
          {
            q: "Qual versão esta página descreve?",
            a: "A versão de API 0.28.0 de 8 de dezembro de 2026; o repositório muda todo dia."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: "Vale instalar o GAIA se você quer um assistente cuidando de e-mail, agenda e apps de chat e iniciando tarefas sozinho. A triagem matinal e a auto-hospedagem com Ollama são os pontos fortes. Conte com uma conta Composio e, em empresa, uma licença adequada."
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[Repositório e README](https://github.com/theexperiencecompany/gaia) — recursos, requisitos e perguntas.",
          "[Versões](https://github.com/theexperiencecompany/gaia/releases) — API 0.28.0, CLI 0.9.0 e desktop 0.10.0.",
          "[Guia](https://docs.heygaia.io/self-hosting/walkthrough), [modelos](https://docs.heygaia.io/self-hosting/ai-models-and-tools) e [Composio](https://docs.heygaia.io/self-hosting/composio-integrations) — instalação.",
          "Documentação de [manutenção](https://docs.heygaia.io/self-hosting/maintenance) e [desktop](https://docs.heygaia.io/self-hosting/desktop-app) — backups e limites.",
          "[Preços](https://heygaia.io/pricing), [privacidade](https://heygaia.io/privacy) e [termos](https://heygaia.io/terms).",
          "[Código PostHog](https://github.com/theexperiencecompany/gaia/blob/master/apps/api/app/config/posthog.py) e [licença](https://github.com/theexperiencecompany/gaia/blob/master/LICENSE.md)."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leitura relacionada",
        items: [
          "[CowAgent](/pt/power-local-llm/cowagent-review) — um agente pessoal com memória e canais de chat.",
          "[Agentic Inbox](/pt/power-local-llm/agentic-inbox-review) — um cliente de e-mail auto-hospedado com agente de IA.",
          "[Diretório de software LLM local](/pt/directory) — o catálogo de ferramentas de IA local."
        ]
      }
    }
  },
  ja: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Local AI Agents & Tool Use",
    title: "GAIAレビュー：自分のサーバーで動くメール秘書",
    seoTitle: "GAIAレビュー：自分のサーバーで動くメール秘書",
    intro: "[The Experience Company](https://heygaia.io)のGAIAは、メールの仕分け、会議の準備、ワークフローの実行を行う個人向けアシスタントで、提供元のクラウドか自分のサーバーで使います。このレビューでは公式サイト、ドキュメント、リポジトリをもとに、導入、必要環境、ローカルモデル、使い方、よくある失敗、データの流れ、ライセンス、代替を扱います。",
    metaDescription: "GAIAレビュー。毎朝メールを整理し、返信の下書きと会議の準備をするアシスタント。提供元のクラウドでも自前のサーバーでも使えます。導入手順と条件を解説します。",
    twitterDescription: "GAIAレビュー。毎朝メールを整理し、返信の下書きと会議の準備をするアシスタント。提供元のクラウドでも自前のサーバーでも使えます。導入手順と条件を解説します。",
    audience: "メールと予定を扱う自前運用アシスタントを検討し、必要な外部サービス、ライセンス、機材を知りたい方。",
    readTime: "7分で読める",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "gaia レビュー",
    targetKeywords: [
      "gaia レビュー",
      "heygaia",
      "gaia aiアシスタント",
      "gaia セルフホスト",
      "heygaia ollama",
      "gaia composio",
      "gaia chatgpt 比較"
    ],
    current_models_mentioned: [
      "Qwen",
      "DeepSeek",
      "Gemini"
    ],
    current_hardware_mentioned: [
      "Linux server",
      "Mac"
    ],
    leadAnswerBlock: "**提供元によると、GAIAは毎朝メールを仕分け、返信の下書きを保存し、会議の前に要点をまとめる個人向けアシスタントで、提供元のクラウドでも自分のサーバーでも動きます。** 非商用のセルフホストは無料で、ローカルのOllamaモデルも使えます。Gmailやカレンダーはご自身のComposioプロジェクト経由で接続します。",
    quickAnswerTop: {
      ja: {
        question: "GAIAは自分のサーバーで動きますか？",
        answer: "はい。約8GBのRAMを持つLinuxサーバーかMacでセルフホストでき、ローカルのOllamaモデルも使えます。",
        bullets: [
          "Gmailなどの接続は外部サービスであるComposioの自分のプロジェクトを経由します。",
          "セルフホストが無料なのは非商用だけで、企業には別のライセンスが必要です。",
          "クラウドのProプランは月30ドルと掲載されています。",
          "ローカルのコード実行は有効にするまでオフです。"
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "クイックアンサー",
        anchor: "quick-answer"
      },
      {
        label: "入手方法",
        anchor: "get-it"
      },
      {
        label: "GAIAとは",
        anchor: "what-is-gaia"
      },
      {
        label: "GAIAの導入と設定",
        anchor: "setup"
      },
      {
        label: "必要な環境",
        anchor: "requirements"
      },
      {
        label: "ローカルモデルへの対応",
        anchor: "local-models"
      },
      {
        label: "使い方の例",
        anchor: "usage"
      },
      {
        label: "よくある失敗",
        anchor: "common-mistakes"
      },
      {
        label: "データの流れとプライバシー",
        anchor: "privacy"
      },
      {
        label: "競合と代替",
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
        id: "tldr",
        title: "重要ポイント",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "GAIAはメール、予定、タスクなどの中で働き、時刻やイベントをきっかけに動くアシスタントです。"
          },
          {
            type: "plain-terms",
            text: "アカウントを接続すると、開発元のクラウドか自分のサーバーで要約や下書きを用意します。"
          }
        ],
        items: [
          "特長：提供元によると、Gmailを接続すると毎朝新着を仕分け、返信の下書きを送信せずに保存します。",
          "ほかに会議ブリーフ、自然文のワークフロー、編集できるメモリ、MCPツール、チャットアプリ連携があります。",
          "バージョン：API 0.28.0とデスクトップ0.10.0は2026年12月8日、リポジトリは2026年12月31日に更新されました。",
          "ライセンス：PolyForm Noncommercial 1.0.0。",
          "提供元：The Experience Company, Inc.（デラウェア州の法人）。",
          "[AMDのGAIA](/ja/power-local-llm/amd-gaia-review)とは別のプロジェクトです。"
        ],
        callouts: [
          {
            type: "note",
            text: "実機テストは行っていません。PromptQuorumはGAIAをインストールも実行もしていません。機能とプライバシーの説明は提供元の主張です。"
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "入手方法",
        content: [
          "**クラウド版を使うか、1つのコマンドで自分のサーバーを立てます。**"
        ],
        columns: [
          "項目",
          "入手先"
        ],
        rows: [
          {
            "項目": "自前運用",
            "入手先": "curl -fsSL https://heygaia.io/install.sh | sh（[手順](https://docs.heygaia.io/self-hosting/walkthrough)）"
          },
          {
            "項目": "デスクトップ版",
            "入手先": "[heygaia.io/download](https://heygaia.io/download)。macOS、Windows、Linux向け（リポジトリではベータ）"
          },
          {
            "項目": "ホスト版Pro",
            "入手先": "月30ドル（[料金](https://heygaia.io/pricing)）。年払いは2か月分無料"
          },
          {
            "項目": "公式サイト",
            "入手先": "[heygaia.io](https://heygaia.io)"
          },
          {
            "項目": "プライバシーポリシー",
            "入手先": "[heygaia.io/privacy](https://heygaia.io/privacy)"
          },
          {
            "項目": "ライセンス",
            "入手先": "[PolyForm Noncommercial](https://github.com/theexperiencecompany/gaia/blob/master/LICENSE.md)"
          },
          {
            "項目": "ソースコード",
            "入手先": "[GitHub](https://github.com/theexperiencecompany/gaia)"
          }
        ],
        note: "スクリプトはNode.jsとGAIAのコマンドラインツールを入れ、設定するかを尋ねます。Dockerがなければ導入します。価格は米ドル表記です。日本での価格は地域や販売店によって異なります。"
      },
      overview: {
        id: "what-is-gaia",
        title: "GAIAとは",
        content: [
          "**GAIAは各種ツールに接続して自分でタスクを始めます。メールの整理、返信の下書き、会議の要点まとめ、ワークフローの実行です。** 編集・書き出し・削除ができるメモリを持ちます。",
          "Webのほか、デスクトップ版とモバイル版、iMessage、WhatsApp、Telegram、Slack、Discordからのチャットがあります。コードは[theexperiencecompany/gaia](https://github.com/theexperiencecompany/gaia)にあります。"
        ]
      },
      setup: {
        id: "setup",
        title: "GAIAの導入と設定",
        content: "**1つのコマンドでCLIを入れてサーバーを起動します。**",
        numberedItems: [
          "約8GBのRAMを持つLinuxサーバーかMacで `curl -fsSL https://heygaia.io/install.sh | sh` を実行します（[手順](https://docs.heygaia.io/self-hosting/walkthrough)）。",
          "設定するかの質問にはいと答えるか、`gaia up` を実行します。Dockerがなければ導入されます。",
          "表示された設定リンク（サーバー上では http://localhost:3000）を開き、管理者アカウントを作ります。",
          "AIプロバイダーを1つ追加します。OpenRouter、OpenAI、Geminiのキー、OpenAI互換サーバー、またはローカルのOllamaです。",
          "GmailやCalendarは[Composio](https://composio.dev)のプロジェクトを作り、SettingsのIntegrations setupにキーを貼ります（[手順](https://docs.heygaia.io/self-hosting/composio-integrations)）。"
        ]
      },
      requirements: {
        id: "requirements",
        title: "必要な環境",
        content: "**約8GBのRAMとAIプロバイダー1つで始められます。**",
        items: [
          "**コンピューター：** 約8GBのRAMを持つLinuxサーバーかMac。",
          "**メモリ：** [保守ページ](https://docs.heygaia.io/self-hosting/maintenance)によると、埋め込みモデルだけで約1.8GBを使います。",
          "**ソフトウェア：** Docker（なければ設定コマンドが導入）。",
          "**ローカルモデル：** GAIA本体の8GBとは別にメモリが必要です。",
          "**アプリ接続：** 自分のComposioプロジェクト。"
        ]
      },
      localModels: {
        id: "local-models",
        title: "ローカルモデルへの対応",
        content: "**APIキーなしでローカルのOllamaモデルを使えます（[AIモデル](https://docs.heygaia.io/self-hosting/ai-models-and-tools)）。**",
        items: [
          "**Ollamaで起動：** `gaia up --llm-provider ollama --llm-model qwen3`。",
          "**コンテナからのアドレス：** 設定画面は `http://host.docker.internal:11434` を入力します。",
          "**Linux：** コンテナから届くよう `OLLAMA_HOST=0.0.0.0 ollama serve` で起動し、ファイアウォールで制限します。",
          "**画像：** 画像を説明できるのはOpenRouter、Gemini、OpenAI、Cloudflareだけです。",
          "**他のサーバー：** OpenAI形式のAPIはカスタムプロバイダーとして追加できます。"
        ]
      },
      usage: {
        id: "usage",
        title: "使い方の例",
        items: [
          "**メール：** 「未読メールを要約し、必要な返信を下書きして」と頼みます。",
          "**会議：** カレンダー接続後は、会議前のブリーフと10分前の通知が届きます。",
          "**定期実行：** 自然文でワークフローを書き、平日9時や新着メールで動かします。",
          "**検索と閲覧：** DuckDuckGo検索とサーバー上のページ読み取りはキーなしで使えます（[ツール](https://docs.heygaia.io/self-hosting/ai-models-and-tools)）。",
          "**手元のPC：** `gaia bridge` はフォルダーやローカルツールを外向き接続でサーバーと共有します。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくある失敗",
        items: [
          "**Composioを省く：** 自分のプロジェクトがないと、自前サーバーではGmailやカレンダーを接続できません（[手順](https://docs.heygaia.io/self-hosting/composio-integrations)）。",
          "**Dockerボリュームを消す：** `docker system prune --volumes` や `docker compose down -v` はユーザー、チャット、保存キーを消します（[保守](https://docs.heygaia.io/self-hosting/maintenance)）。",
          "**バックアップを無防備に置く：** 保存したAIキーを守る鍵が含まれます。",
          "**コードサンドボックスを安易に有効化：** Dockerソケットが必要で、[ドキュメント](https://docs.heygaia.io/self-hosting/ai-models-and-tools)によるとroot権限と同じです。",
          "**更新の手順を飛ばす：** CLI 0.8.0を経ていない環境は先にそれを通ります（[CLI 0.9.0の注記](https://github.com/theexperiencecompany/gaia/releases/tag/cli-v0.9.0)）。",
          "**デスクトップ版で自分のサーバーに接続できると思う：** [デスクトップ手順](https://docs.heygaia.io/self-hosting/desktop-app)は記載版（0.7.1）に未対応とし、[0.10.0の注記](https://github.com/theexperiencecompany/gaia/releases/tag/desktop-v0.10.0)にも記述がないため、ブラウザが確実です。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "データの流れとプライバシー",
        content: [
          "**セルフホストならデータベースとファイルは手元に残りますが、外部モデルとアプリ接続にはデータが送られます。**"
        ],
        items: [
          "外部モデルを使うとプロンプトはその提供者へ、接続とツール呼び出しはComposioを経由します。任意の検索やサンドボックスのキー（TavilyやE2Bなど）を設定すると、利用するサービスが増えます。",
          "提供元によると、メール本文、予定、文書は必要時に取得され、データベースに複製されません。連携トークンは暗号化されます。",
          "クラウド版の[プライバシーポリシー](https://heygaia.io/privacy)はAI提供者との共有を記し、[利用規約](https://heygaia.io/terms)は接続アカウントの内容を改善に使わないとしています。一方、直接入力した内容は、両文書によるとサービス改善に使われることがあります。",
          "ソース上、[PostHogクライアント](https://github.com/theexperiencecompany/gaia/blob/master/apps/api/app/config/posthog.py)はトークンとホストを設定した場合だけ起動します。"
        ],
        callouts: [
          {
            type: "note",
            text: "メールや予定には他人の情報が含まれます。特に業務では接続してよい範囲を確認してください。これは法的助言ではありません。"
          }
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "競合と代替",
        columns: [
          "アプリ",
          "対応環境",
          "価格／ライセンス",
          "主な違い"
        ],
        rows: [
          {
            "アプリ": "[CowAgent](/ja/power-local-llm/cowagent-review)",
            "対応環境": "macOS、Windows、Linux、Android、iOS",
            "価格／ライセンス": "アプリ無料、クラウドは有料／MIT",
            "主な違い": "チャット連携とデスクトップ版を持つエージェント"
          },
          {
            "アプリ": "[Agentic Inbox](/ja/power-local-llm/agentic-inbox-review)",
            "対応環境": "Web（自分のCloudflare）",
            "価格／ライセンス": "無料／Apache-2.0",
            "主な違い": "メールを読んで下書きするクライアント"
          }
        ],
        note: "最新の条件は各プロジェクトのページで確認してください。"
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "GAIAはオープンソースですか？",
            a: "提供元はそう呼びます。PolyForm Noncommercialは非商用に限るため、OSI承認のオープンソースライセンスではありません。"
          },
          {
            q: "セルフホストは無料ですか？",
            a: "非商用ならコードは無料で、モデルのAPI、有料連携、ホスティング費用は自己負担です。"
          },
          {
            q: "クラウド版はありますか？",
            a: "はい。月30ドルのProプラン（年払いは2か月分無料）と企業向けがあります。"
          },
          {
            q: "このページはどの版の説明ですか？",
            a: "2026年12月8日のAPI 0.28.0です。リポジトリは毎日変わります。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "結論",
        content: "メール、カレンダー、チャットアプリを1つのアシスタントに任せ、自分から動いてほしい人に向いています。朝の受信箱整理とOllamaでのセルフホストが強みです。Composioのアカウントを用意し、業務利用では企業向けライセンスを取ってください。"
      },
      sources: {
        id: "sources",
        title: "出典",
        items: [
          "[リポジトリとREADME](https://github.com/theexperiencecompany/gaia) — 機能、必要環境、FAQ。",
          "[リリース](https://github.com/theexperiencecompany/gaia/releases) — API 0.28.0、CLI 0.9.0、デスクトップ0.10.0。",
          "[手順](https://docs.heygaia.io/self-hosting/walkthrough)、[AIモデル](https://docs.heygaia.io/self-hosting/ai-models-and-tools)、[Composio](https://docs.heygaia.io/self-hosting/composio-integrations) — 導入。",
          "[保守](https://docs.heygaia.io/self-hosting/maintenance)と[デスクトップ](https://docs.heygaia.io/self-hosting/desktop-app) — バックアップと制限。",
          "[料金](https://heygaia.io/pricing)、[プライバシー](https://heygaia.io/privacy)、[利用規約](https://heygaia.io/terms)。",
          "[PostHogのコード](https://github.com/theexperiencecompany/gaia/blob/master/apps/api/app/config/posthog.py)と[ライセンス](https://github.com/theexperiencecompany/gaia/blob/master/LICENSE.md)。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[CowAgent](/ja/power-local-llm/cowagent-review) — 記憶とチャット連携を持つ個人向けエージェント。",
          "[Agentic Inbox](/ja/power-local-llm/agentic-inbox-review) — AIエージェント付きの自前運用メールクライアント。",
          "[ローカルLLMソフトウェアディレクトリ](/ja/directory) — ローカルAIツールの総合カタログ。"
        ]
      }
    }
  },
  zh: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Local AI Agents & Tool Use",
    title: "GAIA 评测：可自托管的邮件与日程 AI 助手",
    seoTitle: "GAIA 评测：可自托管的邮件与日程 AI 助手",
    intro: "[The Experience Company](https://heygaia.io) 的 GAIA 是个人助手，用于分拣邮件、准备会议和运行工作流，可使用官方云服务或部署在自己的服务器上。本评测依据官网、文档和代码仓库，介绍安装、要求、本地模型、用法、常见错误、数据流向、许可和替代方案。",
    metaDescription: "GAIA 评测：每天早上整理邮件、起草回复并准备会议的助手，可用官方云服务，也可部署在自己的服务器上。本文介绍安装、硬件要求和许可。",
    twitterDescription: "GAIA 评测：每天早上整理邮件、起草回复并准备会议的助手，可用官方云服务，也可部署在自己的服务器上。本文介绍安装、硬件要求和许可。",
    audience: "想要处理邮件和日历的自托管助理、并需了解外部服务、许可证和硬件要求的用户。",
    readTime: "阅读约7分钟",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "gaia 评测",
    targetKeywords: [
      "gaia 评测",
      "heygaia",
      "gaia ai 助理",
      "gaia 自托管",
      "heygaia ollama",
      "gaia composio",
      "gaia 对比 chatgpt"
    ],
    current_models_mentioned: [
      "Qwen",
      "DeepSeek",
      "Gemini"
    ],
    current_hardware_mentioned: [
      "Linux server",
      "Mac"
    ],
    leadAnswerBlock: "**据开发者介绍，GAIA 是一款每天早上分拣收件箱、保存回复草稿、并在会议前为你准备要点的个人助手，可用官方云服务或部署在自己的服务器上。** 非商业用途自托管免费，可以使用本地 Ollama 模型。Gmail 和日历通过你自己的 Composio 项目连接。",
    quickAnswerTop: {
      zh: {
        question: "GAIA 能在我自己的服务器上运行吗？",
        answer: "能。GAIA 可在约 8 GB 内存的 Linux 服务器或 Mac 上自托管，并可使用本地 Ollama 模型。",
        bullets: [
          "Gmail 等应用连接经由你自己的 Composio 项目，这是一项外部服务。",
          "仅非商业用途的自托管免费，企业需要单独授权。",
          "云端 Pro 方案标价每月 30 美元。",
          "本地代码执行默认关闭。"
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "快速回答",
        anchor: "quick-answer"
      },
      {
        label: "获取方式",
        anchor: "get-it"
      },
      {
        label: "GAIA 是什么？",
        anchor: "what-is-gaia"
      },
      {
        label: "安装并设置 GAIA",
        anchor: "setup"
      },
      {
        label: "系统要求",
        anchor: "requirements"
      },
      {
        label: "本地模型支持",
        anchor: "local-models"
      },
      {
        label: "使用示例",
        anchor: "usage"
      },
      {
        label: "常见错误",
        anchor: "common-mistakes"
      },
      {
        label: "数据流向与隐私",
        anchor: "privacy"
      },
      {
        label: "竞品与替代方案",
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
        id: "tldr",
        title: "核心要点",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "GAIA 是在邮件、日历、任务等应用中工作、可按时间或事件自动行动的助理。"
          },
          {
            type: "plain-terms",
            text: "连接账号后，它在厂商云端或你的服务器上准备简报和草稿。"
          }
        ],
        items: [
          "亮点：开发者称，连接 Gmail 后每天早上分拣新邮件并保存回复草稿，但不会自动发送。",
          "另有会议简报、自然语言工作流、可编辑记忆、MCP 工具和聊天应用接入。",
          "版本：API 0.28.0 和桌面版 0.10.0 发布于 2026 年 12 月 8 日；仓库于 2026 年 12 月 31 日更新。",
          "许可：PolyForm Noncommercial 1.0.0。",
          "开发者：The Experience Company, Inc.，特拉华州公司。",
          "它不是 [AMD 的 GAIA](/zh/power-local-llm/amd-gaia-review)，两者是不同项目。"
        ],
        callouts: [
          {
            type: "note",
            text: "未经实测：PromptQuorum 没有安装或运行过 GAIA。关于功能和隐私的说法来自开发者。"
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "获取方式",
        content: [
          "**可使用云服务，也可用一条命令部署自己的服务器。**"
        ],
        columns: [
          "项目",
          "获取途径"
        ],
        rows: [
          {
            "项目": "自托管",
            "获取途径": "curl -fsSL https://heygaia.io/install.sh | sh（[指南](https://docs.heygaia.io/self-hosting/walkthrough)）"
          },
          {
            "项目": "桌面应用",
            "获取途径": "[heygaia.io/download](https://heygaia.io/download)，支持 macOS、Windows、Linux（仓库标注为测试版）"
          },
          {
            "项目": "托管版 Pro",
            "获取途径": "每月 30 美元（[价格](https://heygaia.io/pricing)），年付免两个月"
          },
          {
            "项目": "官网",
            "获取途径": "[heygaia.io](https://heygaia.io)"
          },
          {
            "项目": "隐私政策",
            "获取途径": "[heygaia.io/privacy](https://heygaia.io/privacy)"
          },
          {
            "项目": "许可证",
            "获取途径": "[PolyForm Noncommercial](https://github.com/theexperiencecompany/gaia/blob/master/LICENSE.md)"
          },
          {
            "项目": "源代码",
            "获取途径": "[GitHub](https://github.com/theexperiencecompany/gaia)"
          }
        ],
        note: "脚本会安装 Node.js 和 GAIA 命令行工具，并询问是否进行配置；缺少 Docker 时会自动安装。"
      },
      overview: {
        id: "what-is-gaia",
        title: "GAIA 是什么？",
        content: [
          "**GAIA 连接你的工具后会自行开始任务：整理邮件、起草回复、会前简报和运行工作流。** 它维护一份可编辑、导出和删除的记忆。",
          "除网页版外，开发者还提供桌面端和移动端，并支持通过 iMessage、WhatsApp、Telegram、Slack 和 Discord 聊天。代码位于 [theexperiencecompany/gaia](https://github.com/theexperiencecompany/gaia)。"
        ]
      },
      setup: {
        id: "setup",
        title: "安装并设置 GAIA",
        content: "**一条命令安装 CLI 并启动服务器。**",
        numberedItems: [
          "在约 8 GB 内存的 Linux 服务器或 Mac 上运行 `curl -fsSL https://heygaia.io/install.sh | sh`（[指南](https://docs.heygaia.io/self-hosting/walkthrough)）。",
          "询问是否配置时选是，或自行运行 `gaia up`；缺少 Docker 会自动安装。",
          "打开给出的设置链接（在服务器上为 http://localhost:3000），创建管理员账户。",
          "添加一个 AI 服务商：OpenRouter、OpenAI 或 Gemini 密钥、兼容 OpenAI 的服务器，或本地 Ollama。",
          "连接 Gmail 或日历需创建 [Composio](https://composio.dev) 项目，并把密钥填入 Settings 的 Integrations setup（[指南](https://docs.heygaia.io/self-hosting/composio-integrations)）。"
        ]
      },
      requirements: {
        id: "requirements",
        title: "系统要求",
        content: "**约 8 GB 内存和一个 AI 服务商即可开始。**",
        items: [
          "**电脑：** 约 8 GB 内存的 Linux 服务器或 Mac。",
          "**内存占用：** 据[维护页面](https://docs.heygaia.io/self-hosting/maintenance)，仅嵌入模型就约占 1.8 GB。",
          "**软件：** Docker，缺少时由安装命令安装。",
          "**本地模型：** 需要在 GAIA 的 8 GB 之外另备内存。",
          "**应用连接：** 自己的 Composio 项目。"
        ]
      },
      localModels: {
        id: "local-models",
        title: "本地模型支持",
        content: "**无需 API 密钥即可使用本地 Ollama 模型（[AI 模型](https://docs.heygaia.io/self-hosting/ai-models-and-tools)）。**",
        items: [
          "**用 Ollama 启动：** `gaia up --llm-provider ollama --llm-model qwen3`。",
          "**容器访问地址：** 设置页会填入 `http://host.docker.internal:11434`。",
          "**Linux：** 用 `OLLAMA_HOST=0.0.0.0 ollama serve` 启动以便容器访问，并用防火墙限制访问。",
          "**图片：** 文档称只有 OpenRouter、Gemini、OpenAI 和 Cloudflare 能描述图片。",
          "**其他服务器：** 任何 OpenAI 风格接口都可作为自定义服务商添加。"
        ]
      },
      usage: {
        id: "usage",
        title: "使用示例",
        items: [
          "**邮件：** “总结我的未读邮件，为需要回复的起草回信。”",
          "**会议：** 连接日历后，会前收到简报，提前十分钟提醒。",
          "**定时任务：** 用自然语言描述工作流，工作日 9 点或收到新邮件时运行。",
          "**搜索与阅读：** DuckDuckGo 搜索和服务器端网页读取无需密钥（[工具](https://docs.heygaia.io/self-hosting/ai-models-and-tools)）。",
          "**自己的笔记本：** `gaia bridge` 通过一条出站连接把文件夹或本地工具共享给服务器。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        items: [
          "**忽略 Composio：** 没有自己的项目，自托管时无法连接 Gmail 和日历（[指南](https://docs.heygaia.io/self-hosting/composio-integrations)）。",
          "**删除 Docker 卷：** `docker system prune --volumes` 或 `docker compose down -v` 会删掉用户、聊天和密钥（[维护](https://docs.heygaia.io/self-hosting/maintenance)）。",
          "**备份不加保护：** 备份包含保护已存 AI 密钥的密钥。",
          "**随意开启代码沙箱：** 它需要 Docker socket，[文档](https://docs.heygaia.io/self-hosting/ai-models-and-tools)称等同于服务器 root 权限。",
          "**跳过升级步骤：** 未经过 CLI 0.8.0 的安装需先升级到它（[CLI 0.9.0 说明](https://github.com/theexperiencecompany/gaia/releases/tag/cli-v0.9.0)）。",
          "**以为桌面版能连自己的服务器：** [桌面指南](https://docs.heygaia.io/self-hosting/desktop-app)称所列版本（0.7.1）尚无此功能，[0.10.0 说明](https://github.com/theexperiencecompany/gaia/releases/tag/desktop-v0.10.0)也未提及，用浏览器最稳妥。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "数据流向与隐私",
        content: [
          "**自托管把数据库和文件留在你的服务器上，但云端模型和应用连接仍会接收数据。**"
        ],
        items: [
          "使用云端模型时提示词发给该服务商；应用连接和工具调用经由 Composio。可选的搜索和沙箱密钥（如 Tavily 或 E2B）会引入更多服务。",
          "开发者称邮件正文、日程和文档仅在需要时读取，不复制进数据库，连接令牌经过加密。",
          "云服务的[隐私政策](https://heygaia.io/privacy)称内容会与 AI 模型服务商共享；[条款](https://heygaia.io/terms)称已连接账户的内容不用于改进服务。但两份文件称，你直接提交的内容可能用于改进服务。",
          "源码中 [PostHog 客户端](https://github.com/theexperiencecompany/gaia/blob/master/apps/api/app/config/posthog.py)仅在配置了令牌和主机时启动。"
        ],
        callouts: [
          {
            type: "note",
            text: "邮件和日历含有他人信息，尤其在工作中请确认可以连接哪些内容。本文不构成法律建议。"
          }
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "竞品与替代方案",
        columns: [
          "应用",
          "平台",
          "价格 / 许可",
          "主要区别"
        ],
        rows: [
          {
            "应用": "[CowAgent](/zh/power-local-llm/cowagent-review)",
            "平台": "macOS、Windows、Linux、Android、iOS",
            "价格 / 许可": "应用免费、云服务付费 / MIT",
            "主要区别": "带聊天渠道和桌面应用的智能体"
          },
          {
            "应用": "[Agentic Inbox](/zh/power-local-llm/agentic-inbox-review)",
            "平台": "网页（自己的 Cloudflare 账户）",
            "价格 / 许可": "免费 / Apache-2.0",
            "主要区别": "带读信与起草智能体的邮件客户端"
          }
        ],
        note: "最新条款请查看各项目页面。"
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "GAIA 开源吗？",
            a: "开发者称其开源。PolyForm Noncommercial 仅限非商业用途，因此不是 OSI 认可的开源许可。"
          },
          {
            q: "自托管免费吗？",
            a: "非商业用途代码免费，模型接口、付费集成和主机费用自理。"
          },
          {
            q: "有云端版本吗？",
            a: "有，Pro 方案每月 30 美元，按年付费赠两个月，另有企业方案。"
          },
          {
            q: "本页描述哪个版本？",
            a: "2026 年 12 月 8 日发布的 API 0.28.0；仓库每天都在变化。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: "如果想让一个助手统一处理邮件、日历和聊天应用并主动执行任务，GAIA 值得部署。每天早上的收件箱整理和配合 Ollama 自托管是它的强项。请准备 Composio 账户，企业使用需取得企业授权。"
      },
      sources: {
        id: "sources",
        title: "来源",
        items: [
          "[仓库与 README](https://github.com/theexperiencecompany/gaia) — 功能、要求和常见问题。",
          "[发布版本](https://github.com/theexperiencecompany/gaia/releases) — API 0.28.0、CLI 0.9.0、桌面版 0.10.0。",
          "[指南](https://docs.heygaia.io/self-hosting/walkthrough)、[AI 模型](https://docs.heygaia.io/self-hosting/ai-models-and-tools)与 [Composio](https://docs.heygaia.io/self-hosting/composio-integrations) — 安装。",
          "[维护](https://docs.heygaia.io/self-hosting/maintenance)与[桌面版](https://docs.heygaia.io/self-hosting/desktop-app)文档 — 备份与限制。",
          "[价格](https://heygaia.io/pricing)、[隐私政策](https://heygaia.io/privacy)与[条款](https://heygaia.io/terms)。",
          "[PostHog 源码](https://github.com/theexperiencecompany/gaia/blob/master/apps/api/app/config/posthog.py)与[许可证](https://github.com/theexperiencecompany/gaia/blob/master/LICENSE.md)。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
          "[CowAgent](/zh/power-local-llm/cowagent-review) — 带记忆和聊天渠道的个人智能体。",
          "[Agentic Inbox](/zh/power-local-llm/agentic-inbox-review) — 带 AI 智能体的自托管邮件客户端。",
          "[本地 LLM 软件目录](/zh/directory) — 本地 AI 工具的完整目录。"
        ]
      }
    }
  },
  ar: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Local AI Agents & Tool Use",
    title: "مراجعة GAIA: مساعد بريد على خادمك الخاص",
    seoTitle: "مراجعة GAIA: مساعد بريد يمكنك استضافته بنفسك",
    intro: "GAIA من [The Experience Company](https://heygaia.io) مساعد شخصي يفرز البريد ويحضّر للاجتماعات ويشغّل سير العمل، مستضافًا لدى المطوّر أو على خادمك. تتناول المراجعة التثبيت والمتطلبات والنماذج المحلية والاستخدام والأخطاء الشائعة وتدفق البيانات والترخيص والبدائل، اعتمادًا على الموقع والوثائق والمستودع.",
    metaDescription: "مراجعة GAIA: مساعد يفرز بريدك كل صباح ويُعدّ مسودات الردود ويجهّزك للاجتماعات، في سحابة المطوّر أو على خادمك. خطوات التثبيت والمتطلبات والترخيص.",
    twitterDescription: "مراجعة GAIA: مساعد يفرز بريدك كل صباح ويُعدّ مسودات الردود ويجهّزك للاجتماعات، في سحابة المطوّر أو على خادمك. خطوات التثبيت والمتطلبات والترخيص.",
    audience: "من يريد مساعدا باستضافة ذاتية للبريد والتقويم ويحتاج إلى معرفة الخدمات الخارجية والرخصة والعتاد.",
    readTime: "7 دقائق للقراءة",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "مراجعة gaia",
    targetKeywords: [
      "مراجعة gaia",
      "heygaia",
      "مساعد gaia بالذكاء الاصطناعي",
      "gaia استضافة ذاتية",
      "heygaia ollama",
      "gaia composio",
      "gaia مقابل chatgpt"
    ],
    current_models_mentioned: [
      "Qwen",
      "DeepSeek",
      "Gemini"
    ],
    current_hardware_mentioned: [
      "Linux server",
      "Mac"
    ],
    leadAnswerBlock: "**GAIA مساعد شخصي يفرز، بحسب مطوّره، بريدك كل صباح ويحفظ مسودات الردود ويُطلعك على المطلوب قبل الاجتماعات، في سحابة المطوّر أو على خادمك.** الاستضافة الذاتية مجانية للاستخدام غير التجاري ويمكنها استخدام نموذج Ollama محلي. يتصل Gmail والتقويم عبر مشروع Composio خاص بك.",
    quickAnswerTop: {
      ar: {
        question: "هل يعمل GAIA على خادمي الخاص؟",
        answer: "نعم، يمكن استضافته على خادم Linux أو Mac بذاكرة نحو 8 GB واستخدام نموذج Ollama محلي.",
        bullets: [
          "اتصالات التطبيقات مثل Gmail تمر عبر مشروع Composio خاص بك، وهو خدمة خارجية.",
          "الاستضافة الذاتية مجانية للاستخدام غير التجاري فقط، وتحتاج الشركات إلى ترخيص.",
          "خطة Pro السحابية مدرجة بسعر 30 دولارًا شهريًا.",
          "تنفيذ الشيفرة محليًا متوقف حتى تفعّله."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "إجابة سريعة",
        anchor: "quick-answer"
      },
      {
        label: "طرق الحصول عليه",
        anchor: "get-it"
      },
      {
        label: "ما هو GAIA؟",
        anchor: "what-is-gaia"
      },
      {
        label: "تثبيت GAIA وإعداده",
        anchor: "setup"
      },
      {
        label: "المتطلبات",
        anchor: "requirements"
      },
      {
        label: "دعم النماذج المحلية",
        anchor: "local-models"
      },
      {
        label: "أمثلة على الاستخدام",
        anchor: "usage"
      },
      {
        label: "أخطاء شائعة",
        anchor: "common-mistakes"
      },
      {
        label: "تدفق البيانات والخصوصية",
        anchor: "privacy"
      },
      {
        label: "المنافسون والبدائل",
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
        id: "tldr",
        title: "النقاط الرئيسية",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "GAIA مساعد يعمل داخل بريدك وتقويمك ومهامك وتطبيقات أخرى ويتصرف وفق جدول أو عند وقوع أحداث."
          },
          {
            type: "plain-terms",
            text: "تربط حساباتك فيعدّ ملخصات ومسودات، في سحابة الشركة أو على خادمك."
          }
        ],
        items: [
          "أبرز ما فيه: بحسب المطوّر، بعد ربط Gmail يفرز البريد الجديد كل صباح ويحفظ مسودات الردود دون إرسالها.",
          "وأيضًا: إحاطات قبل الاجتماعات وسير عمل بلغة عادية وذاكرة قابلة للتعديل وأدوات MCP وتطبيقات الدردشة.",
          "الإصدارات: API 0.28.0 وسطح المكتب 0.10.0 بتاريخ 8 ديسمبر 2026؛ وحُدّث المستودع في 31 ديسمبر 2026.",
          "الترخيص: PolyForm Noncommercial 1.0.0.",
          "المطوّر: The Experience Company, Inc.، شركة مسجلة في ديلاوير.",
          "ليس هذا [GAIA من AMD](/ar/power-local-llm/amd-gaia-review) فهو مشروع مختلف."
        ],
        callouts: [
          {
            type: "note",
            text: "لم نختبره عمليًا: لم تثبّت PromptQuorum تطبيق GAIA ولم تشغّله. ما يرد عن الميزات والخصوصية هو كلام المطوّر."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "طرق الحصول عليه",
        content: [
          "**استخدم الخدمة المستضافة أو ثبّت خادمك الخاص بأمر واحد.**"
        ],
        columns: [
          "الخيار",
          "طريقة الحصول"
        ],
        rows: [
          {
            "الخيار": "استضافة ذاتية",
            "طريقة الحصول": "curl -fsSL https://heygaia.io/install.sh | sh ([الدليل](https://docs.heygaia.io/self-hosting/walkthrough))"
          },
          {
            "الخيار": "تطبيق سطح المكتب",
            "طريقة الحصول": "[heygaia.io/download](https://heygaia.io/download) لأنظمة macOS وWindows وLinux (تجريبي حسب المستودع)"
          },
          {
            "الخيار": "Pro المستضافة",
            "طريقة الحصول": "30 دولارا شهريا ([الأسعار](https://heygaia.io/pricing))، وشهران مجانا عند الدفع سنويا"
          },
          {
            "الخيار": "الموقع",
            "طريقة الحصول": "[heygaia.io](https://heygaia.io)"
          },
          {
            "الخيار": "سياسة الخصوصية",
            "طريقة الحصول": "[heygaia.io/privacy](https://heygaia.io/privacy)"
          },
          {
            "الخيار": "الرخصة",
            "طريقة الحصول": "[PolyForm Noncommercial](https://github.com/theexperiencecompany/gaia/blob/master/LICENSE.md)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "طريقة الحصول": "[GitHub](https://github.com/theexperiencecompany/gaia)"
          }
        ],
        note: "يثبّت السكربت Node.js وأداة سطر أوامر GAIA ثم يسأل إن كنت تريد الإعداد، ويثبّت Docker إن لم يوجد."
      },
      overview: {
        id: "what-is-gaia",
        title: "ما هو GAIA؟",
        content: [
          "**يتصل GAIA بأدواتك ويبدأ المهام من تلقاء نفسه: يفرز البريد ويصوغ الردود ويُعدّك للاجتماعات ويشغّل سير العمل.** ويحتفظ بذاكرة يمكنك تعديلها أو تصديرها أو حذفها.",
          "إلى جانب تطبيق الويب يذكر المطوّر تطبيقات لسطح المكتب والهاتف والدردشة عبر iMessage وWhatsApp وTelegram وSlack وDiscord. الشيفرة في [theexperiencecompany/gaia](https://github.com/theexperiencecompany/gaia)."
        ]
      },
      setup: {
        id: "setup",
        title: "تثبيت GAIA وإعداده",
        content: "**أمر واحد يثبّت الأداة ويشغّل الخادم.**",
        numberedItems: [
          "على خادم Linux أو Mac بذاكرة نحو 8 GB نفّذ `curl -fsSL https://heygaia.io/install.sh | sh` ([الدليل](https://docs.heygaia.io/self-hosting/walkthrough)).",
          "أجب بنعم عند سؤال الإعداد أو شغّل `gaia up`؛ ويُثبّت Docker إن لم يوجد.",
          "افتح رابط الإعداد الظاهر (على الخادم http://localhost:3000) وأنشئ حساب المدير.",
          "أضف مزوّد ذكاء اصطناعي: مفتاح OpenRouter أو OpenAI أو Gemini أو خادمًا متوافقًا مع OpenAI أو Ollama محليًا.",
          "لربط Gmail أو التقويم أنشئ مشروعًا في [Composio](https://composio.dev) والصق مفتاحه في Settings ثم Integrations setup ([الدليل](https://docs.heygaia.io/self-hosting/composio-integrations))."
        ]
      },
      requirements: {
        id: "requirements",
        title: "المتطلبات",
        content: "**يكفي للبدء نحو 8 GB من الذاكرة ومزوّد ذكاء اصطناعي واحد.**",
        items: [
          "**الجهاز:** خادم Linux أو Mac بذاكرة نحو 8 GB.",
          "**الذاكرة:** يحمّل نموذج التضمين وحده نحو 1.8 GB بحسب [صفحة الصيانة](https://docs.heygaia.io/self-hosting/maintenance).",
          "**البرمجيات:** Docker ويثبّته أمر الإعداد إن لم يوجد.",
          "**النموذج المحلي:** يحتاج ذاكرة إضافة إلى الـ 8 GB الخاصة بـ GAIA.",
          "**اتصال التطبيقات:** مشروع Composio خاص بك."
        ]
      },
      localModels: {
        id: "local-models",
        title: "دعم النماذج المحلية",
        content: "**يقبل GAIA نموذج Ollama محليًا دون مفتاح API ([النماذج](https://docs.heygaia.io/self-hosting/ai-models-and-tools)).**",
        items: [
          "**البدء مع Ollama:** `gaia up --llm-provider ollama --llm-model qwen3`.",
          "**عنوان الحاوية:** تملأ صفحة الإعداد `http://host.docker.internal:11434`.",
          "**Linux:** شغّل Ollama بالأمر `OLLAMA_HOST=0.0.0.0 ollama serve` لتصل إليه الحاوية، وقيّد الوصول بجدار ناري.",
          "**الصور:** بحسب الوثائق لا يصف الصور إلا OpenRouter وGemini وOpenAI وCloudflare.",
          "**خوادم أخرى:** يمكن إضافة أي واجهة بنمط OpenAI مزوّدًا مخصّصًا."
        ]
      },
      usage: {
        id: "usage",
        title: "أمثلة على الاستخدام",
        items: [
          "**البريد:** «لخّص رسائلي غير المقروءة واكتب مسودات ردود لما يحتاج».",
          "**الاجتماعات:** بعد ربط التقويم تصلك إحاطة قبل كل اجتماع وتذكير قبل عشر دقائق.",
          "**الجدولة:** صف سير العمل بلغة عادية وشغّله في التاسعة أيام العمل أو عند وصول رسالة.",
          "**البحث والقراءة:** يعمل بحث DuckDuckGo وقراءة الصفحات على خادمك دون مفاتيح ([الأدوات](https://docs.heygaia.io/self-hosting/ai-models-and-tools)).",
          "**حاسوبك المحمول:** يشارك `gaia bridge` مجلدًا أو أدوات محلية مع الخادم عبر اتصال صادر."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        items: [
          "**تجاهل Composio:** دون مشروعك الخاص لا يتصل Gmail والتقويم على خادمك ([الدليل](https://docs.heygaia.io/self-hosting/composio-integrations)).",
          "**حذف وحدات تخزين Docker:** يمحو `docker system prune --volumes` أو `docker compose down -v` المستخدمين والمحادثات والمفاتيح ([الصيانة](https://docs.heygaia.io/self-hosting/maintenance)).",
          "**ترك النسخ الاحتياطية دون حماية:** تحتوي النسخة على المفتاح الذي يحمي مفاتيح الذكاء الاصطناعي المحفوظة.",
          "**تفعيل بيئة تشغيل الشيفرة باستخفاف:** تحتاج مقبس Docker وهو بحسب [الوثائق](https://docs.heygaia.io/self-hosting/ai-models-and-tools) بمثابة صلاحية root.",
          "**تخطي خطوة ترقية:** من لم يشغّل CLI 0.8.0 عليه المرور به أولًا ([ملاحظات CLI 0.9.0](https://github.com/theexperiencecompany/gaia/releases/tag/cli-v0.9.0)).",
          "**توقّع أن يصل تطبيق سطح المكتب إلى خادمك:** يقول [دليل سطح المكتب](https://docs.heygaia.io/self-hosting/desktop-app) إن الخيار لم يكن في النسخة التي يذكرها (0.7.1)، ولا تذكره [ملاحظات 0.10.0](https://github.com/theexperiencecompany/gaia/releases/tag/desktop-v0.10.0)، فالمتصفح هو الطريق المضمون."
        ]
      },
      privacy: {
        id: "privacy",
        title: "تدفق البيانات والخصوصية",
        content: [
          "**تُبقي الاستضافة الذاتية قاعدة البيانات والملفات على خادمك، لكن النماذج السحابية واتصالات التطبيقات تتلقى بيانات.**"
        ],
        items: [
          "مع نموذج سحابي تذهب المطالبات إلى مزوّده، وتمر الاتصالات واستدعاءات الأدوات عبر Composio. وتضيف مفاتيح البحث وبيئة العزل الاختيارية، مثل Tavily أو E2B، خدمات أخرى.",
          "بحسب المطوّر تُجلب نصوص البريد والمواعيد والمستندات عند الحاجة ولا تُنسخ إلى قاعدة البيانات، ورموز الوصول مشفّرة.",
          "تذكر [سياسة الخصوصية](https://heygaia.io/privacy) للخدمة المستضافة مشاركة المحتوى مع مزوّدي النماذج، وتقول [الشروط](https://heygaia.io/terms) إن محتوى الحسابات المتصلة لا يُستخدم لتحسين الخدمة. أما المحتوى الذي ترسله مباشرة فقد يُستخدم لتحسين الخدمة بحسب الوثيقتين.",
          "في الشيفرة لا يبدأ [عميل PostHog](https://github.com/theexperiencecompany/gaia/blob/master/apps/api/app/config/posthog.py) إلا عند ضبط الرمز والمضيف."
        ],
        callouts: [
          {
            type: "note",
            text: "يحتوي بريدك وتقويمك على بيانات آخرين، فتحقق مما يجوز لك ربطه ولا سيما في العمل. هذا ليس استشارة قانونية."
          }
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "المنافسون والبدائل",
        columns: [
          "التطبيق",
          "المنصات",
          "السعر / الترخيص",
          "الفرق الرئيسي"
        ],
        rows: [
          {
            "التطبيق": "[CowAgent](/ar/power-local-llm/cowagent-review)",
            "المنصات": "macOS وWindows وLinux وAndroid وiOS",
            "السعر / الترخيص": "التطبيق مجاني والسحابة مدفوعة / MIT",
            "الفرق الرئيسي": "وكيل مع قنوات دردشة وتطبيق سطح مكتب"
          },
          {
            "التطبيق": "[Agentic Inbox](/ar/power-local-llm/agentic-inbox-review)",
            "المنصات": "الويب على حساب Cloudflare الخاص بك",
            "السعر / الترخيص": "مجاني / Apache-2.0",
            "الفرق الرئيسي": "عميل بريد مع وكيل يقرأ ويصوغ"
          }
        ],
        note: "راجع الشروط الحالية في صفحة كل مشروع."
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل GAIA مفتوح المصدر؟",
            a: "يسمّيه المطوّر كذلك. رخصة PolyForm Noncommercial تقصر الاستخدام على غير التجاري، فهي ليست رخصة معتمدة من OSI."
          },
          {
            q: "هل الاستضافة الذاتية مجانية؟",
            a: "الشيفرة مجانية للاستخدام غير التجاري، وتدفع أنت واجهات النماذج والتكاملات المدفوعة والاستضافة."
          },
          {
            q: "هل توجد نسخة سحابية؟",
            a: "نعم، خطة Pro بسعر 30 دولارًا شهريًا مع شهرين مجانًا عند الدفع السنوي، وعرض للمؤسسات."
          },
          {
            q: "أي إصدار تصفه هذه الصفحة؟",
            a: "إصدار API 0.28.0 بتاريخ 8 ديسمبر 2026؛ والمستودع يتغير يوميًا."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: "يستحق GAIA التثبيت إن أردت مساعدًا واحدًا يتولى البريد والتقويم وتطبيقات الدردشة ويبدأ المهام بنفسه. فرز البريد الصباحي والاستضافة الذاتية مع Ollama هما أقوى ما فيه. خطّط لحساب Composio، واحصل على ترخيص للمؤسسات عند الاستخدام التجاري."
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[المستودع وملف README](https://github.com/theexperiencecompany/gaia) — الميزات والمتطلبات والأسئلة.",
          "[الإصدارات](https://github.com/theexperiencecompany/gaia/releases) — API 0.28.0 وCLI 0.9.0 وسطح المكتب 0.10.0.",
          "[الدليل](https://docs.heygaia.io/self-hosting/walkthrough) و[النماذج](https://docs.heygaia.io/self-hosting/ai-models-and-tools) و[Composio](https://docs.heygaia.io/self-hosting/composio-integrations) — التثبيت.",
          "وثائق [الصيانة](https://docs.heygaia.io/self-hosting/maintenance) و[سطح المكتب](https://docs.heygaia.io/self-hosting/desktop-app) — النسخ والقيود.",
          "[الأسعار](https://heygaia.io/pricing) و[الخصوصية](https://heygaia.io/privacy) و[الشروط](https://heygaia.io/terms).",
          "[شيفرة PostHog](https://github.com/theexperiencecompany/gaia/blob/master/apps/api/app/config/posthog.py) و[الترخيص](https://github.com/theexperiencecompany/gaia/blob/master/LICENSE.md)."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[CowAgent](/ar/power-local-llm/cowagent-review) — وكيل شخصي بذاكرة وقنوات دردشة.",
          "[Agentic Inbox](/ar/power-local-llm/agentic-inbox-review) — عميل بريد باستضافة ذاتية مع وكيل ذكاء اصطناعي.",
          "[دليل برامج LLM المحلية](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي."
        ]
      }
    }
  },
  ko: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Local AI Agents & Tool Use",
    title: "GAIA 리뷰: 내 서버에서 돌리는 이메일·일정 비서",
    seoTitle: "GAIA 리뷰: 내 서버에서 돌리는 이메일 비서",
    intro: "[The Experience Company](https://heygaia.io)의 GAIA는 메일 분류, 회의 준비, 워크플로 실행을 맡는 개인 비서로, 개발사 클라우드나 내 서버에서 씁니다. 이 리뷰는 공식 사이트, 문서, 저장소를 바탕으로 설치, 요구 사항, 로컬 모델, 사용법, 흔한 실수, 데이터 흐름, 라이선스, 대안을 다룹니다.",
    metaDescription: "GAIA 리뷰: 아침마다 메일을 분류하고 답장 초안과 회의 준비를 해 주는 비서입니다. 개발사 클라우드나 내 서버에서 씁니다. 설치, 요구 사항, 라이선스를 정리했습니다.",
    twitterDescription: "GAIA 리뷰: 아침마다 메일을 분류하고 답장 초안과 회의 준비를 해 주는 비서입니다. 개발사 클라우드나 내 서버에서 씁니다. 설치, 요구 사항, 라이선스를 정리했습니다.",
    audience: "메일과 일정을 맡길 자체 호스팅 비서를 원하며 외부 서비스, 라이선스, 하드웨어를 알아야 하는 분.",
    readTime: "7분 읽기",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "gaia 리뷰",
    targetKeywords: [
      "gaia 리뷰",
      "heygaia",
      "gaia ai 비서",
      "gaia 자체 호스팅",
      "heygaia ollama",
      "gaia composio",
      "gaia chatgpt 비교"
    ],
    current_models_mentioned: [
      "Qwen",
      "DeepSeek",
      "Gemini"
    ],
    current_hardware_mentioned: [
      "Linux server",
      "Mac"
    ],
    leadAnswerBlock: "**개발사에 따르면 GAIA는 아침마다 받은편지함을 분류하고 답장 초안을 저장하며 회의 전에 핵심을 알려 주는 개인 비서로, 개발사 클라우드나 내 서버에서 작동합니다.** 비상업적 용도의 자체 호스팅은 무료이며 로컬 Ollama 모델을 쓸 수 있습니다. Gmail과 캘린더는 내 Composio 프로젝트로 연결합니다.",
    quickAnswerTop: {
      ko: {
        question: "GAIA를 내 서버에서 실행할 수 있나요?",
        answer: "네. 약 8GB RAM의 Linux 서버나 Mac에 자체 호스팅할 수 있고 로컬 Ollama 모델도 쓸 수 있습니다.",
        bullets: [
          "Gmail 같은 앱 연결은 외부 서비스인 Composio의 내 프로젝트를 거칩니다.",
          "자체 호스팅은 비상업적 용도만 무료이며 기업은 라이선스가 필요합니다.",
          "클라우드 Pro 요금제는 월 30달러로 표시돼 있습니다.",
          "로컬 코드 실행은 켜기 전까지 꺼져 있습니다."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "빠른 답변",
        anchor: "quick-answer"
      },
      {
        label: "받는 방법",
        anchor: "get-it"
      },
      {
        label: "GAIA란 무엇입니까?",
        anchor: "what-is-gaia"
      },
      {
        label: "GAIA 설치와 설정",
        anchor: "setup"
      },
      {
        label: "요구 사항",
        anchor: "requirements"
      },
      {
        label: "로컬 모델 지원",
        anchor: "local-models"
      },
      {
        label: "사용 예시",
        anchor: "usage"
      },
      {
        label: "흔한 실수",
        anchor: "common-mistakes"
      },
      {
        label: "데이터 흐름과 개인정보",
        anchor: "privacy"
      },
      {
        label: "경쟁 제품과 대안",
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
        id: "tldr",
        title: "핵심 내용",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "GAIA는 메일, 일정, 할 일 등 앱 안에서 일하며 시간이나 이벤트에 따라 움직이는 비서입니다."
          },
          {
            type: "plain-terms",
            text: "계정을 연결하면 개발사 클라우드나 내 서버에서 브리핑과 초안을 준비합니다."
          }
        ],
        items: [
          "특징: 개발자에 따르면 Gmail을 연결하면 아침마다 새 메일을 분류하고 답장 초안을 보내지 않고 저장합니다.",
          "그 밖에 회의 브리핑, 일상 언어 워크플로, 편집 가능한 메모리, MCP 도구, 채팅 앱 연동이 있습니다.",
          "버전: API 0.28.0과 데스크톱 0.10.0은 2026년 12월 8일 출시, 저장소는 2026년 12월 31일에 갱신됐습니다.",
          "라이선스: PolyForm Noncommercial 1.0.0.",
          "개발사: 델라웨어 법인 The Experience Company, Inc.",
          "[AMD의 GAIA](/ko/power-local-llm/amd-gaia-review)와는 다른 프로젝트입니다."
        ],
        callouts: [
          {
            type: "note",
            text: "직접 테스트하지 않았습니다. PromptQuorum은 GAIA를 설치하거나 실행하지 않았습니다. 기능과 개인정보 설명은 개발자의 주장입니다."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "받는 방법",
        content: [
          "**클라우드 서비스를 쓰거나 명령 한 줄로 내 서버를 설치합니다.**"
        ],
        columns: [
          "항목",
          "받는 곳"
        ],
        rows: [
          {
            "항목": "자체 호스팅",
            "받는 곳": "curl -fsSL https://heygaia.io/install.sh | sh ([안내](https://docs.heygaia.io/self-hosting/walkthrough))"
          },
          {
            "항목": "데스크톱 앱",
            "받는 곳": "[heygaia.io/download](https://heygaia.io/download), macOS·Windows·Linux(저장소 기준 베타)"
          },
          {
            "항목": "호스팅 Pro",
            "받는 곳": "월 30달러([요금](https://heygaia.io/pricing)), 연간 결제 시 2개월 무료"
          },
          {
            "항목": "웹사이트",
            "받는 곳": "[heygaia.io](https://heygaia.io)"
          },
          {
            "항목": "개인정보처리방침",
            "받는 곳": "[heygaia.io/privacy](https://heygaia.io/privacy)"
          },
          {
            "항목": "라이선스",
            "받는 곳": "[PolyForm Noncommercial](https://github.com/theexperiencecompany/gaia/blob/master/LICENSE.md)"
          },
          {
            "항목": "소스 코드",
            "받는 곳": "[GitHub](https://github.com/theexperiencecompany/gaia)"
          }
        ],
        note: "스크립트는 Node.js와 GAIA 명령줄 도구를 설치한 뒤 설정할지 묻고, Docker가 없으면 설치합니다. 가격은 미국 달러 기준이며, 한국에서의 가격은 판매처와 세금에 따라 다를 수 있습니다."
      },
      overview: {
        id: "what-is-gaia",
        title: "GAIA란 무엇입니까?",
        content: [
          "**GAIA는 도구에 연결되면 스스로 작업을 시작합니다. 메일 정리, 답장 초안, 회의 브리핑, 워크플로 실행입니다.** 편집·내보내기·삭제가 가능한 메모리를 관리합니다.",
          "웹 앱 외에 데스크톱·모바일 앱과 iMessage, WhatsApp, Telegram, Slack, Discord 채팅을 안내합니다. 코드는 [theexperiencecompany/gaia](https://github.com/theexperiencecompany/gaia)에 있습니다."
        ]
      },
      setup: {
        id: "setup",
        title: "GAIA 설치와 설정",
        content: "**명령 한 줄로 CLI를 설치하고 서버를 시작합니다.**",
        numberedItems: [
          "약 8GB RAM의 Linux 서버나 Mac에서 `curl -fsSL https://heygaia.io/install.sh | sh`를 실행합니다([안내](https://docs.heygaia.io/self-hosting/walkthrough)).",
          "설정 여부를 물으면 예를 선택하거나 `gaia up`을 실행합니다. Docker가 없으면 설치됩니다.",
          "표시된 설정 링크(서버에서는 http://localhost:3000)를 열고 관리자 계정을 만듭니다.",
          "AI 제공업체 하나를 추가합니다. OpenRouter, OpenAI, Gemini 키, OpenAI 호환 서버, 로컬 Ollama 중에서 고릅니다.",
          "Gmail이나 캘린더는 [Composio](https://composio.dev) 프로젝트를 만들어 Settings의 Integrations setup에 키를 입력합니다([안내](https://docs.heygaia.io/self-hosting/composio-integrations))."
        ]
      },
      requirements: {
        id: "requirements",
        title: "요구 사항",
        content: "**약 8GB RAM과 AI 제공업체 하나면 시작할 수 있습니다.**",
        items: [
          "**컴퓨터:** 약 8GB RAM의 Linux 서버나 Mac.",
          "**메모리:** [유지 관리 문서](https://docs.heygaia.io/self-hosting/maintenance)에 따르면 임베딩 모델만 약 1.8GB를 사용합니다.",
          "**소프트웨어:** Docker(없으면 설치 명령이 설치).",
          "**로컬 모델:** GAIA의 8GB 외에 추가 메모리가 필요합니다.",
          "**앱 연결:** 내 Composio 프로젝트."
        ]
      },
      localModels: {
        id: "local-models",
        title: "로컬 모델 지원",
        content: "**API 키 없이 로컬 Ollama 모델을 쓸 수 있습니다([AI 모델](https://docs.heygaia.io/self-hosting/ai-models-and-tools)).**",
        items: [
          "**Ollama로 시작:** `gaia up --llm-provider ollama --llm-model qwen3`.",
          "**컨테이너 주소:** 설정 화면에 `http://host.docker.internal:11434`가 채워집니다.",
          "**Linux:** 컨테이너가 접근하도록 `OLLAMA_HOST=0.0.0.0 ollama serve`로 실행하고 방화벽으로 접근을 제한하십시오.",
          "**이미지:** 문서에 따르면 OpenRouter, Gemini, OpenAI, Cloudflare만 이미지를 설명합니다.",
          "**다른 서버:** OpenAI 방식 API는 맞춤 제공자로 추가할 수 있습니다."
        ]
      },
      usage: {
        id: "usage",
        title: "사용 예시",
        items: [
          "**메일:** “읽지 않은 메일을 요약하고 필요한 답장 초안을 써 줘.”",
          "**회의:** 캘린더를 연결하면 회의 전 브리핑과 10분 전 알림을 받습니다.",
          "**예약:** 일상 언어로 워크플로를 설명하고 평일 9시나 새 메일이 올 때 실행합니다.",
          "**검색과 읽기:** DuckDuckGo 검색과 서버의 페이지 읽기는 키 없이 작동합니다([도구](https://docs.heygaia.io/self-hosting/ai-models-and-tools)).",
          "**내 노트북:** `gaia bridge`는 나가는 연결 하나로 폴더나 로컬 도구를 서버와 공유합니다."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "흔한 실수",
        items: [
          "**Composio 생략:** 내 프로젝트가 없으면 자체 서버에서 Gmail과 캘린더가 연결되지 않습니다([안내](https://docs.heygaia.io/self-hosting/composio-integrations)).",
          "**Docker 볼륨 삭제:** `docker system prune --volumes`나 `docker compose down -v`는 사용자, 대화, 저장된 키를 지웁니다([유지 관리](https://docs.heygaia.io/self-hosting/maintenance)).",
          "**백업 방치:** 백업에는 저장된 AI 키를 보호하는 키가 들어 있습니다.",
          "**코드 샌드박스를 가볍게 켜기:** Docker 소켓이 필요하며 [문서](https://docs.heygaia.io/self-hosting/ai-models-and-tools)에 따르면 root 권한과 같습니다.",
          "**업그레이드 단계 건너뛰기:** CLI 0.8.0을 거치지 않은 설치는 먼저 거쳐야 합니다([CLI 0.9.0 안내](https://github.com/theexperiencecompany/gaia/releases/tag/cli-v0.9.0)).",
          "**데스크톱 앱이 내 서버에 연결된다고 기대:** [데스크톱 안내](https://docs.heygaia.io/self-hosting/desktop-app)는 명시된 버전(0.7.1)에 없다고 하며 [0.10.0 노트](https://github.com/theexperiencecompany/gaia/releases/tag/desktop-v0.10.0)에도 언급이 없어 브라우저가 확실합니다."
        ]
      },
      privacy: {
        id: "privacy",
        title: "데이터 흐름과 개인정보",
        content: [
          "**자체 호스팅은 데이터베이스와 파일을 내 서버에 두지만, 클라우드 모델과 앱 연결에는 데이터가 전달됩니다.**"
        ],
        items: [
          "클라우드 모델을 쓰면 프롬프트가 해당 업체로 가고, 앱 연결과 도구 호출은 Composio를 거칩니다. Tavily나 E2B 같은 선택형 검색·샌드박스 키를 넣으면 서비스가 더 늘어납니다.",
          "개발자에 따르면 메일 본문, 일정, 문서는 필요할 때만 가져오며 데이터베이스에 복사하지 않고, 연동 토큰은 암호화됩니다.",
          "클라우드 서비스의 [개인정보처리방침](https://heygaia.io/privacy)은 AI 모델 업체와의 공유를 명시하고, [약관](https://heygaia.io/terms)은 연결 계정의 콘텐츠를 개선에 쓰지 않는다고 밝힙니다. 다만 두 문서에 따르면 직접 입력한 콘텐츠는 서비스 개선에 쓰일 수 있습니다.",
          "소스상 [PostHog 클라이언트](https://github.com/theexperiencecompany/gaia/blob/master/apps/api/app/config/posthog.py)는 토큰과 호스트가 설정된 경우에만 시작됩니다."
        ],
        callouts: [
          {
            type: "note",
            text: "메일과 일정에는 타인의 정보가 담깁니다. 특히 업무에서는 연결해도 되는 범위를 확인하십시오. 법률 자문이 아닙니다."
          }
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "경쟁 제품과 대안",
        columns: [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "주요 차이"
        ],
        rows: [
          {
            "앱": "[CowAgent](/ko/power-local-llm/cowagent-review)",
            "플랫폼": "macOS, Windows, Linux, Android, iOS",
            "가격 / 라이선스": "앱 무료, 클라우드 유료 / MIT",
            "주요 차이": "채팅 채널과 데스크톱 앱을 갖춘 에이전트"
          },
          {
            "앱": "[Agentic Inbox](/ko/power-local-llm/agentic-inbox-review)",
            "플랫폼": "웹(본인 Cloudflare 계정)",
            "가격 / 라이선스": "무료 / Apache-2.0",
            "주요 차이": "읽고 초안을 쓰는 에이전트가 있는 메일 클라이언트"
          }
        ],
        note: "최신 조건은 각 프로젝트 페이지에서 확인하십시오."
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "GAIA는 오픈소스인가요?",
            a: "개발자는 그렇게 부릅니다. PolyForm Noncommercial은 비상업적 용도로 제한되므로 OSI 승인 라이선스가 아닙니다."
          },
          {
            q: "자체 호스팅은 무료인가요?",
            a: "비상업적 용도에서 코드는 무료이며 모델 API, 유료 연동, 호스팅 비용은 사용자 부담입니다."
          },
          {
            q: "클라우드 버전이 있나요?",
            a: "네. 월 30달러 Pro 요금제(연간 결제 시 두 달 무료)와 기업용이 있습니다."
          },
          {
            q: "이 페이지는 어떤 버전을 설명하나요?",
            a: "2026년 12월 8일의 API 0.28.0입니다. 저장소는 매일 바뀝니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "결론",
        content: "메일, 캘린더, 채팅 앱을 비서 하나에 맡기고 스스로 작업하길 원한다면 설치할 만합니다. 아침 메일 정리와 Ollama 자체 호스팅이 강점입니다. Composio 계정을 준비하고 기업 용도는 라이선스를 받으십시오."
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[저장소와 README](https://github.com/theexperiencecompany/gaia) — 기능, 요구 사항, FAQ.",
          "[릴리스](https://github.com/theexperiencecompany/gaia/releases) — API 0.28.0, CLI 0.9.0, 데스크톱 0.10.0.",
          "[안내](https://docs.heygaia.io/self-hosting/walkthrough), [AI 모델](https://docs.heygaia.io/self-hosting/ai-models-and-tools), [Composio](https://docs.heygaia.io/self-hosting/composio-integrations) — 설치.",
          "[유지 관리](https://docs.heygaia.io/self-hosting/maintenance)와 [데스크톱](https://docs.heygaia.io/self-hosting/desktop-app) 문서 — 백업과 제한.",
          "[요금](https://heygaia.io/pricing), [개인정보처리방침](https://heygaia.io/privacy), [약관](https://heygaia.io/terms).",
          "[PostHog 코드](https://github.com/theexperiencecompany/gaia/blob/master/apps/api/app/config/posthog.py)와 [라이선스](https://github.com/theexperiencecompany/gaia/blob/master/LICENSE.md)."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "관련 글",
        items: [
          "[CowAgent](/ko/power-local-llm/cowagent-review) — 기억과 채팅 채널을 갖춘 개인 에이전트.",
          "[Agentic Inbox](/ko/power-local-llm/agentic-inbox-review) — AI 에이전트가 있는 자체 호스팅 메일 클라이언트.",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구의 전체 목록입니다."
        ]
      }
    }
  }
}
