// Eigent Review: open-source AI agent workspace (Eigent UK Ltd, built on CAMEL-AI)
// Slug: eigent-review. Companion to: openwork-review, goose-review
// Sources (read 2026-12-25, no hands-on testing): GitHub README + server/README_EN.md, eigent.ai docs/pricing/privacy/terms, release v1.0.12 (2026-12-22). Vendor bills in USD. No founder badge.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorPerson } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Local AI Agents & Tool Use",
    originalSource: "https://www.eigent.ai",
    nugget: {
      angle: "agent team on your folder, browser and terminal with local models",
      fact: "Per its documentation, Eigent runs a single agent or a workforce and connects to Ollama, vLLM, SGLang, LM Studio or llama.cpp.",
      sourceUrl: "https://www.eigent.ai/docs/local-model",
      readDate: "2027-01-01"
    },
    title: "Eigent Review: AI Agent Team That Works With Local Models",
    seoTitle: "Eigent Review: AI Agent Team That Works With Local Models",
    intro: "Eigent is an open-source desktop workspace from Eigent UK Ltd in which one AI agent or a team of agents works on files, a browser and a terminal. It is built on the CAMEL-AI framework.",
    metaDescription: "Eigent is an open-source agent workspace for one agent or a whole team, with local model support. Setup, sign-in, plans, approvals and limits.",
    twitterDescription: "Eigent is an open-source agent workspace for one agent or a whole team, with local model support. Setup, sign-in, plans, approvals and limits.",
    audience: "People who want agents to work on their own files, with local or own-key models, and want to know what needs an account.",
    readTime: "4 min read",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "eigent review",
    targetKeywords: [
      "eigent review",
      "eigent local model",
      "eigent ollama",
      "eigent cowork alternative",
      "eigent pricing"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "macOS",
      "Windows",
      "Linux"
    ],
    leadAnswerBlock: "**Eigent puts one AI agent or a team of agents to work in your folder, browser and terminal, and can run on local models through Ollama, vLLM, SGLang, LM Studio or llama.cpp, according to its [documentation](https://www.eigent.ai/docs/local-model).** Before you install: the [quick start](https://www.eigent.ai/docs/quick-start) says to sign in after opening the desktop app, and the setup without a cloud account is a source build.",
    quickAnswerTop: {
      en: {
        question: "Can Eigent run with a local model?",
        answer: "Yes, according to the documentation: it connects to Ollama, vLLM, SGLang, LM Studio or llama.cpp. Web search then needs your own Google key and search engine ID.",
        bullets: [
          "Version 1.0.15, released 31 December 2026.",
          "Installers for macOS, Windows and Linux.",
          "Free with your own keys or local models."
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
        label: "Before You Install Eigent",
        anchor: "before-you-install"
      },
      {
        label: "What Is Eigent?",
        anchor: "what-is-eigent"
      },
      {
        label: "Get It",
        anchor: "get-it"
      },
      {
        label: "What Eigent Can Do",
        anchor: "key-features"
      },
      {
        label: "Data Flow and Privacy",
        anchor: "privacy"
      },
      {
        label: "How to Set Up Eigent",
        anchor: "setup"
      },
      {
        label: "Hardware Requirements",
        anchor: "hardware-requirements"
      },
      {
        label: "Local Model Support",
        anchor: "local-models"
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
            text: "Eigent gives AI agents a place to plan and carry out tasks in your folders, browser and terminal."
          },
          {
            type: "plain-terms",
            text: "You describe a job, one agent or several split it up, and you approve the actions they ask to take."
          }
        ],
        items: [
          "Maintenance: version 1.0.15 was released on GitHub on 31 December 2026.",
          "Forms: desktop app and a command line tool.",
          "Paid plans: Plus and Pro add monthly task credits for hosted models.",
          "Maker: Eigent UK Ltd; the terms name the law of England and Wales."
        ],
        callouts: [
          {
            type: "note",
            text: "This review is based on the repository, documentation and policies, read on 25 December 2026 and 1 January 2027. PromptQuorum has not installed or tested Eigent."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Before You Install Eigent",
        content: "**Decide first which of the two setups you want.**",
        items: [
          "Account: the [quick start](https://www.eigent.ai/docs/quick-start) says to open the downloaded app and sign in to your account.",
          "No cloud account: the [README](https://github.com/eigent-ai/eigent) recommends a local deployment, which means running the backend with Docker and starting the interface from source.",
          "Web search: with a local model you add your own Google API key and search engine ID.",
          "Approvals: the 1.0.12 notes say there is no screen yet for reviewing or removing **Always allow** rules.",
          "Alternative: [OpenWork](/power-local-llm/openwork-review) is another desktop agent app to compare."
        ]
      },
      overview: {
        id: "what-is-eigent",
        title: "What Is Eigent?",
        content: [
          "**Eigent runs a single agent or a workforce of several agents that share a task.** It includes a built-in browser and terminal, supports MCP tools and skills, and can start tasks on a schedule or by webhook.",
          "A command line tool can run tasks from a terminal, also when the desktop app is closed."
        ]
      },
      getIt: {
        id: "get-it",
        itemHeadings: true,
        title: "Get It",
        content: [
          "**The installers are the short route; the local deployment needs developer tools.**"
        ],
        columns: [
          "Option",
          "Details"
        ],
        rows: [
          {
            Option: "Installers",
            Details: "[Releases](https://github.com/eigent-ai/eigent/releases): macOS (Apple silicon and Intel), Windows, Linux AppImage; macOS 13 or later (on macOS 11 or 12 Eigent stays on 1.0.13)"
          },
          {
            Option: "Local deployment",
            Details: "Docker Desktop, Python 3.12 and Node.js 18 to 22 ([guide](https://github.com/eigent-ai/eigent/blob/main/server/README_EN.md))"
          },
          {
            Option: "Command line",
            Details: "`~/.eigent/bin/eigent install-path`, then `eigent run \"...\" --space .`"
          },
          {
            Option: "Price",
            Details: "Free with own keys or local models; Plus $19.99 per month, Pro $99.99 per month ([pricing](https://www.eigent.ai/pricing))"
          },
          {
            Option: "Website",
            Details: "[eigent.ai](https://www.eigent.ai)"
          },
          {
            Option: "Privacy policy",
            Details: "[eigent.ai/privacy-policy](https://www.eigent.ai/privacy-policy)"
          },
          {
            Option: "Source",
            Details: "[GitHub](https://github.com/eigent-ai/eigent)"
          }
        ],
        note: "The pricing page offers a 7-day trial for the paid plans; they renew automatically."
      },
      features: {
        id: "key-features",
        title: "What Eigent Can Do",
        items: [
          "**Two modes.** Single agent or multi-agent workforce.",
          "**Local models.** Ollama, vLLM, SGLang, LM Studio and llama.cpp.",
          "**Tools.** MCP connectors, skills, browser and terminal.",
          "**Automation.** Scheduled and webhook-triggered tasks.",
          "**Approvals.** Actions can be asked about, allowed once or always allowed."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Data Flow and Privacy",
        content: [
          "**In the local deployment, the maker says account data, settings and chat history stay in a database on your machine.** Requests still go to any cloud model or remote MCP server you configure.",
          "The [privacy policy](https://www.eigent.ai/privacy-policy) also describes an optional error-reporting feature in the local software, which an administrator can switch on or off."
        ],
        callouts: [
          {
            type: "note",
            text: "These are the maker’s statements."
          }
        ]
      },
      setup: {
        id: "setup",
        title: "How to Set Up Eigent",
        numberedItems: [
          "Download the installer for macOS (Apple silicon or Intel), Windows or Linux (AppImage) from [releases](https://github.com/eigent-ai/eigent/releases).",
          "Open the app and sign in to your account.",
          "Create a Space and connect the local folder the agents should work in.",
          "Open Settings, then Models, select Add model, choose your runtime (for example Ollama), check the API host, refresh the list and save.",
          "Optional web search for local models: Settings, then Connectors, then Web search, with your own Google API key and search engine ID.",
          "Start a session with a first task such as `Explore this folder and tell me what this project is about.`",
          "Without a cloud account instead: follow the [local backend guide](https://github.com/eigent-ai/eigent/blob/main/server/README_EN.md) (Docker Desktop, Python 3.12, Node 18 to 22), set your own `secret_key` in `.env`, run `docker-compose up --build -d`, then start the interface from source. Set `LOCAL_SINGLE_USER_MODE=true` only on a server other people cannot reach."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Hardware Requirements",
        items: [
          "**Installers:** macOS 13 or later, Windows and Linux.",
          "**Source setup:** Docker Desktop, Python 3.12 and Node.js 18 to 22.",
          "**Local models:** RAM and GPU needs depend on the model and runtime; the pages read give no Eigent figure."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Local Model Support",
        items: [
          "**Runtimes:** Ollama, vLLM, SGLang, LM Studio and llama.cpp, connected as an OpenAI-compatible server.",
          "**Web search:** local models come without a search key; add your own.",
          "**Fully offline:** the [backend guide](https://github.com/eigent-ai/eigent/blob/main/server/README_EN.md) says to use only local models and local MCP servers and to configure no external provider."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Usage Examples",
        items: [
          "**Understand a project:** `Explore this folder and tell me what this project is about.`",
          "**Produce work from files:** ask it to turn the folder into a task plan or a landing page.",
          "**From the terminal:** `eigent run \"...\" --space .` runs a task, also with the app closed.",
          "**Recurring work:** schedule a task, or trigger it by webhook (this needs a public server address)."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        items: [
          "**Expecting web search to work with a local model.** It needs your own Google key and search engine ID.",
          "**Mixing versions on two computers with one account.** The [1.0.15 notes](https://github.com/eigent-ai/eigent/releases) say to update every computer you sign in to.",
          "**Staying on an old version.** 1.0.14 moved to a newer Electron with security fixes, per its release notes.",
          "**A short `secret_key` in the source setup.** It must be at least 32 characters or the API does not start."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Competitors and Alternatives",
        columns: [
          "Tool",
          "Platforms",
          "License",
          "Key difference"
        ],
        rows: [
          {
            Tool: "[OpenWork](/power-local-llm/openwork-review)",
            Platforms: "macOS, Windows, Linux",
            License: "MIT + EE",
            "Key difference": "Desktop agent app with its own enterprise licence folder"
          },
          {
            Tool: "[Goose](/power-local-llm/goose-review)",
            Platforms: "macOS, Windows, Linux",
            License: "Apache-2.0",
            "Key difference": "Open-source agent with desktop app and command line"
          }
        ],
        note: "Check each project’s page for current terms."
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Is Eigent free?",
            a: "Using your own API keys or local models is free according to the pricing page; model providers may charge you separately."
          },
          {
            q: "Does the local setup need a login?",
            a: "The local server has its own email and password registration, stored in its local database, not a cloud account."
          },
          {
            q: "Can app triggers work on a private computer?",
            a: "Triggers from outside services need a public address for the server, the deployment guide says."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Eigent is worth a look for people who want agents with a browser and terminal and a choice of models. The downloaded app starts with an account; if that is not acceptable, plan for the source setup with Docker. Watch which actions you allow permanently, because, per the 1.0.12 notes, they cannot yet be reviewed in the app."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[README](https://github.com/eigent-ai/eigent) — features and setup",
          "[Local backend](https://github.com/eigent-ai/eigent/blob/main/server/README_EN.md) — local server",
          "[Quick start](https://www.eigent.ai/docs/quick-start) — first steps and sign-in",
          "[Self-host model](https://www.eigent.ai/docs/local-model) — local models",
          "[Pricing](https://www.eigent.ai/pricing) — plans",
          "[Privacy](https://www.eigent.ai/privacy-policy) — data handling",
          "[Terms](https://www.eigent.ai/terms-of-use) — governing law",
          "[Releases](https://github.com/eigent-ai/eigent/releases) — version 1.0.15"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[OpenWork](/power-local-llm/openwork-review) — desktop agent app.",
          "[Goose](/power-local-llm/goose-review) — open-source agent.",
          "[Local AI Software Directory](/directory) — more local AI tools."
        ]
      }
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: "Eigent Review: AI Agent Team That Works With Local Models",
      description: "Eigent is an open-source agent workspace for one agent or a whole team, with local model support. Setup, sign-in, plans, approvals and limits.",
      url: "https://www.promptquorum.com/power-local-llm/eigent-review",
      inLanguage: "en",
      datePublished: "2026-12-25",
      dateModified: "2026-12-25",
      author: {
        "@type": "Person",
        "@id": "https://www.promptquorum.com/author/hans-kuepper",
        name: "Hans Kuepper",
        alternateName: "Hans Küpper",
        url: "https://www.promptquorum.com/author/hans-kuepper",
        jobTitle: "Founder & Developer",
        description: "Independent developer building privacy-first tools for the AI era. Founder of PromptQuorum.",
        image: "https://www.promptquorum.com/images/hans-kuepper.jpg",
        worksFor: {
          "@id": "https://www.promptquorum.com/#organization"
        },
        homeLocation: {
          "@type": "Place",
          name: "Baden-Württemberg, Germany"
        },
        sameAs: [
          "https://www.linkedin.com/in/hanskuepper/",
          "https://x.com/HansKuepperAPPs",
          "https://github.com/HansHKApps",
          "https://substack.com/@promptquorum"
        ]
      },
      publisher: {
        "@type": "Organization",
        name: "PromptQuorum",
        url: "https://www.promptquorum.com"
      },
      educationalLevel: "Intermediate",
      proficiencyLevel: "Intermediate",
      about: [
        {
          "@type": "Thing",
          name: "Eigent"
        },
        {
          "@type": "Thing",
          name: "AI agent workspace"
        },
        {
          "@type": "Thing",
          name: "Multi-agent orchestration"
        }
      ],
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/eigent-review"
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
          name: "Eigent Review",
          item: "https://www.promptquorum.com/power-local-llm/eigent-review"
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
    title: "Eigent Rezension: KI-Agententeam mit lokalen Modellen",
    seoTitle: "Eigent Rezension: KI-Agententeam mit lokalen Modellen",
    intro: "Eigent ist ein quelloffener Desktop-Arbeitsbereich der Eigent UK Ltd, in dem ein KI-Agent oder ein Team von Agenten mit Dateien, Browser und Terminal arbeitet. Er baut auf dem Framework CAMEL-AI auf.",
    metaDescription: "Eigent: Open-Source-Arbeitsbereich für einen Agenten oder ein Team, auch mit lokalen Modellen. Einrichtung, Anmeldung, Tarife, Freigaben, Grenzen.",
    twitterDescription: "Eigent: Open-Source-Arbeitsbereich für einen Agenten oder ein Team, auch mit lokalen Modellen. Einrichtung, Anmeldung, Tarife, Freigaben, Grenzen.",
    audience: "Alle, die Agenten mit eigenen Dateien und lokalen oder eigenen Modellen arbeiten lassen und wissen wollen, wofür ein Konto nötig ist.",
    readTime: "4 Min. Lesezeit",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "eigent test",
    targetKeywords: [
      "eigent test",
      "eigent lokales modell",
      "eigent ollama",
      "eigent cowork alternative",
      "eigent preise"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "macOS",
      "Windows",
      "Linux"
    ],
    leadAnswerBlock: "**Eigent lässt einen KI-Agenten oder ein ganzes Team in Ihrem Ordner, Browser und Terminal arbeiten und kann laut [Dokumentation](https://www.eigent.ai/docs/local-model) lokale Modelle über Ollama, vLLM, SGLang, LM Studio oder llama.cpp nutzen.** Vor der Installation: Laut [Schnellstart](https://www.eigent.ai/docs/quick-start) melden Sie sich nach dem Öffnen der Desktop-App an; ohne Cloud-Konto geht es über den Bau aus dem Quellcode.",
    quickAnswerTop: {
      de: {
        question: "Läuft Eigent mit einem lokalen Modell?",
        answer: "Laut Dokumentation ja: Es verbindet sich mit Ollama, vLLM, SGLang, LM Studio oder llama.cpp. Die Websuche braucht dann Ihren eigenen Google-Schlüssel und eine Suchmaschinen-ID.",
        bullets: [
          "Version 1.0.15, veröffentlicht am 31. Dezember 2026.",
          "Installer für macOS, Windows und Linux.",
          "Mit eigenen Schlüsseln oder lokalen Modellen kostenlos."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Kurze Antwort",
        anchor: "quick-answer"
      },
      {
        label: "Vor der Installation von Eigent",
        anchor: "before-you-install"
      },
      {
        label: "Was ist Eigent?",
        anchor: "what-is-eigent"
      },
      {
        label: "Bezugsquelle",
        anchor: "get-it"
      },
      {
        label: "Was Eigent kann",
        anchor: "key-features"
      },
      {
        label: "Datenfluss und Datenschutz",
        anchor: "privacy"
      },
      {
        label: "Eigent einrichten",
        anchor: "setup"
      },
      {
        label: "Hardware-Anforderungen",
        anchor: "hardware-requirements"
      },
      {
        label: "Unterstützung für lokale Modelle",
        anchor: "local-models"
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
            text: "Eigent gibt KI-Agenten einen Ort, um Aufgaben in Ihren Ordnern, im Browser und im Terminal zu planen und auszuführen."
          },
          {
            type: "plain-terms",
            text: "Sie beschreiben einen Auftrag, ein oder mehrere Agenten teilen ihn auf, und Sie genehmigen die erbetenen Aktionen."
          }
        ],
        items: [
          "Pflege: Version 1.0.15 erschien am 31. Dezember 2026 auf GitHub.",
          "Formen: Desktop-App und Kommandozeilenwerkzeug.",
          "Bezahltarife: Plus und Pro bringen monatliche Task-Guthaben für gehostete Modelle.",
          "Hersteller: Eigent UK Ltd; die Bedingungen nennen das Recht von England und Wales."
        ],
        callouts: [
          {
            type: "note",
            text: "Diese Rezension beruht auf Repository, Dokumentation und Richtlinien, gelesen am 25. Dezember 2026 und 1. Januar 2027. Eigent wurde nicht selbst ausprobiert."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Vor der Installation von Eigent",
        content: "**Entscheiden Sie zuerst, welchen der beiden Wege Sie wollen.**",
        items: [
          "Konto: Laut [Schnellstart](https://www.eigent.ai/docs/quick-start) öffnen Sie die heruntergeladene App und melden sich mit Ihrem Konto an.",
          "Ohne Cloud-Konto: Die [README](https://github.com/eigent-ai/eigent) empfiehlt den lokalen Betrieb, also das Backend mit Docker und die Oberfläche aus dem Quellcode.",
          "Websuche: Bei lokalem Modell tragen Sie eigenen Google-API-Schlüssel und Suchmaschinen-ID ein.",
          "Freigaben: Laut Notizen zu 1.0.12 gibt es noch keinen Bildschirm, um Regeln für **Always allow** zu prüfen oder zu entfernen.",
          "Alternative: [OpenWork](/de/power-local-llm/openwork-review) ist eine weitere Desktop-Agenten-App zum Vergleich."
        ]
      },
      overview: {
        id: "what-is-eigent",
        title: "Was ist Eigent?",
        content: [
          "**Eigent lässt einen Einzelagenten oder eine Belegschaft aus mehreren Agenten an einer Aufgabe arbeiten.** Browser und Terminal sind eingebaut, MCP-Werkzeuge und Skills werden unterstützt, Aufgaben starten nach Zeitplan oder per Webhook.",
          "Ein Kommandozeilenwerkzeug führt Aufgaben aus dem Terminal aus, auch bei geschlossener Desktop-App."
        ]
      },
      getIt: {
        id: "get-it",
        itemHeadings: true,
        title: "Bezugsquelle",
        content: [
          "**Die Installer sind der kurze Weg; der lokale Betrieb braucht Entwicklerwerkzeuge.**"
        ],
        columns: [
          "Option",
          "Angaben"
        ],
        rows: [
          {
            Option: "Installer",
            Angaben: "[Releases](https://github.com/eigent-ai/eigent/releases): macOS (Apple Silicon und Intel), Windows, Linux-AppImage; ab macOS 13 (unter macOS 11 oder 12 bleibt Eigent auf 1.0.13)"
          },
          {
            Option: "Lokaler Betrieb",
            Angaben: "Docker Desktop, Python 3.12 und Node.js 18 bis 22 ([Anleitung](https://github.com/eigent-ai/eigent/blob/main/server/README_EN.md))"
          },
          {
            Option: "Kommandozeile",
            Angaben: "`~/.eigent/bin/eigent install-path`, dann `eigent run \"...\" --space .`"
          },
          {
            Option: "Preis",
            Angaben: "Kostenlos mit eigenen Schlüsseln oder lokalen Modellen; Plus $19.99 pro Monat, Pro $99.99 pro Monat ([Preise](https://www.eigent.ai/pricing))"
          },
          {
            Option: "Website",
            Angaben: "[eigent.ai](https://www.eigent.ai)"
          },
          {
            Option: "Datenschutzerklärung",
            Angaben: "[eigent.ai/privacy-policy](https://www.eigent.ai/privacy-policy)"
          },
          {
            Option: "Quellcode",
            Angaben: "[GitHub](https://github.com/eigent-ai/eigent)"
          }
        ],
        note: "Die Preisseite bietet für die Bezahltarife 7 Tage Probezeit; sie verlängern sich automatisch. Preise in US-Dollar; die Preise in Deutschland können abweichen."
      },
      features: {
        id: "key-features",
        title: "Was Eigent kann",
        items: [
          "**Zwei Modi.** Einzelagent oder Agenten-Belegschaft.",
          "**Lokale Modelle.** Ollama, vLLM, SGLang, LM Studio und llama.cpp.",
          "**Werkzeuge.** MCP-Anbindungen, Skills, Browser und Terminal.",
          "**Automatisierung.** Geplante und per Webhook ausgelöste Aufgaben.",
          "**Freigaben.** Aktionen lassen sich einmal oder dauerhaft erlauben."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Datenfluss und Datenschutz",
        content: [
          "**Im lokalen Betrieb bleiben laut Hersteller Kontodaten, Einstellungen und Chatverlauf in einer Datenbank auf Ihrem Rechner.** Anfragen gehen weiterhin an jedes Cloud-Modell oder jeden entfernten MCP-Server, den Sie einrichten.",
          "Die [Datenschutzerklärung](https://www.eigent.ai/privacy-policy) beschreibt zudem eine optionale Fehlermeldefunktion der lokalen Software, die ein Administrator ein- oder ausschaltet."
        ],
        callouts: [
          {
            type: "note",
            text: "Das sind Angaben des Herstellers."
          }
        ]
      },
      setup: {
        id: "setup",
        title: "Eigent einrichten",
        numberedItems: [
          "Installer für macOS (Apple-Chip oder Intel), Windows oder Linux (AppImage) aus den [Releases](https://github.com/eigent-ai/eigent/releases) laden.",
          "App öffnen und mit Ihrem Konto anmelden.",
          "Einen Space anlegen und den lokalen Ordner verbinden, in dem die Agenten arbeiten sollen.",
          "Unter Settings und Models „Add model“ wählen, die Laufzeit aussuchen (etwa Ollama), den API-Host prüfen, die Liste aktualisieren und speichern.",
          "Optional Websuche für lokale Modelle: Settings, Connectors, Web search, mit eigenem Google-API-Schlüssel und Suchmaschinen-ID.",
          "Eine Sitzung starten, etwa mit der ersten Aufgabe `Explore this folder and tell me what this project is about.`",
          "Stattdessen ohne Cloud-Konto: der [Anleitung zum lokalen Backend](https://github.com/eigent-ai/eigent/blob/main/server/README_EN.md) folgen (Docker Desktop, Python 3.12, Node 18 bis 22), einen eigenen `secret_key` in `.env` setzen, `docker-compose up --build -d` ausführen und die Oberfläche aus dem Quellcode starten. `LOCAL_SINGLE_USER_MODE=true` nur auf einem Server setzen, den andere nicht erreichen."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Hardware-Anforderungen",
        items: [
          "**Installer:** ab macOS 13, Windows und Linux.",
          "**Aus dem Quellcode:** Docker Desktop, Python 3.12 und Node.js 18 bis 22.",
          "**Lokale Modelle:** RAM- und GPU-Bedarf hängen von Modell und Laufzeit ab; die gelesenen Seiten nennen keine Eigent-Zahl."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Unterstützung für lokale Modelle",
        items: [
          "**Laufzeiten:** Ollama, vLLM, SGLang, LM Studio und llama.cpp, als OpenAI-kompatibler Server angebunden.",
          "**Websuche:** Lokale Modelle bringen keinen Suchschlüssel mit; Sie tragen einen eigenen ein.",
          "**Ganz offline:** Laut [Backend-Anleitung](https://github.com/eigent-ai/eigent/blob/main/server/README_EN.md) nur lokale Modelle und lokale MCP-Server nutzen und keinen externen Anbieter einrichten."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Anwendungsbeispiele",
        items: [
          "**Ein Projekt verstehen:** `Explore this folder and tell me what this project is about.`",
          "**Aus Dateien Arbeit machen:** den Ordner in einen Aufgabenplan oder eine Landingpage verwandeln lassen.",
          "**Aus dem Terminal:** `eigent run \"...\" --space .` führt eine Aufgabe aus, auch bei geschlossener App.",
          "**Wiederkehrende Arbeit:** eine Aufgabe zeitgesteuert oder per Webhook starten (dafür braucht der Server eine öffentliche Adresse)."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        items: [
          "**Websuche mit lokalem Modell erwarten.** Dafür braucht es eigenen Google-Schlüssel und Suchmaschinen-ID.",
          "**Verschiedene Versionen auf zwei Rechnern mit einem Konto.** Laut [Notizen zu 1.0.15](https://github.com/eigent-ai/eigent/releases) sollten alle Rechner aktualisiert werden, an denen Sie angemeldet sind.",
          "**Auf einer alten Version bleiben.** Version 1.0.14 wechselte laut Versionshinweisen auf ein neueres Electron mit Sicherheitskorrekturen.",
          "**Zu kurzer `secret_key` beim Selbstbau.** Er braucht mindestens 32 Zeichen, sonst startet die API nicht."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Wettbewerber und Alternativen",
        columns: [
          "Tool",
          "Plattformen",
          "Lizenz",
          "Wichtigster Unterschied"
        ],
        rows: [
          {
            Tool: "[OpenWork](/de/power-local-llm/openwork-review)",
            Plattformen: "macOS, Windows, Linux",
            Lizenz: "MIT + EE",
            "Wichtigster Unterschied": "Desktop-Agenten-App mit eigenem Enterprise-Lizenzordner"
          },
          {
            Tool: "[Goose](/de/power-local-llm/goose-review)",
            Plattformen: "macOS, Windows, Linux",
            Lizenz: "Apache-2.0",
            "Wichtigster Unterschied": "Quelloffener Agent mit Desktop-App und Kommandozeile"
          }
        ],
        note: "Prüfen Sie die aktuellen Bedingungen auf den Projektseiten."
      },
      faq: {
        id: "faq",
        title: "Häufig gestellte Fragen",
        faqs: [
          {
            q: "Ist Eigent kostenlos?",
            a: "Mit eigenen API-Schlüsseln oder lokalen Modellen laut Preisseite ja; Modellanbieter können separat abrechnen."
          },
          {
            q: "Braucht der lokale Betrieb eine Anmeldung?",
            a: "Der lokale Server hat eine eigene Registrierung mit E-Mail und Passwort in seiner lokalen Datenbank, kein Cloud-Konto."
          },
          {
            q: "Funktionieren App-Trigger auf einem privaten Rechner?",
            a: "Auslöser fremder Dienste brauchen laut Anleitung eine öffentlich erreichbare Serveradresse."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: "Eigent lohnt einen Blick, wenn Agenten mit Browser und Terminal und freier Modellwahl gefragt sind. Die heruntergeladene App beginnt mit einem Konto; wer das nicht will, plant den Aufbau aus dem Quellcode mit Docker ein. Achten Sie auf dauerhafte Freigaben, denn laut den Notizen zu 1.0.12 lassen sie sich in der App noch nicht prüfen."
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[README](https://github.com/eigent-ai/eigent) — Funktionen und Einrichtung",
          "[Local backend](https://github.com/eigent-ai/eigent/blob/main/server/README_EN.md) — lokaler Server",
          "[Quick start](https://www.eigent.ai/docs/quick-start) — erste Schritte und Anmeldung",
          "[Self-host model](https://www.eigent.ai/docs/local-model) — lokale Modelle",
          "[Pricing](https://www.eigent.ai/pricing) — Tarife",
          "[Privacy](https://www.eigent.ai/privacy-policy) — Datenverarbeitung",
          "[Terms](https://www.eigent.ai/terms-of-use) — geltendes Recht",
          "[Releases](https://github.com/eigent-ai/eigent/releases) — Version 1.0.15"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterführende Artikel",
        items: [
          "[OpenWork](/de/power-local-llm/openwork-review) — Desktop-Agenten-App.",
          "[Goose](/de/power-local-llm/goose-review) — quelloffener Agent.",
          "[Verzeichnis für lokale KI-Software](/de/directory) — weitere Tools für lokale KI."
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
    title: "Avis Eigent : une équipe d’agents IA avec modèles locaux",
    seoTitle: "Avis Eigent : une équipe d’agents IA avec modèles locaux",
    intro: "Eigent est un espace de travail de bureau open source d’Eigent UK Ltd où un agent d’IA ou une équipe d’agents agit sur des fichiers, un navigateur et un terminal. Il repose sur le framework CAMEL-AI.",
    metaDescription: "Eigent, espace de travail open source pour un agent ou une équipe, avec modèles locaux. Installation, connexion, offres, autorisations et limites.",
    twitterDescription: "Eigent, espace de travail open source pour un agent ou une équipe, avec modèles locaux. Installation, connexion, offres, autorisations et limites.",
    audience: "Ceux qui veulent confier leurs fichiers à des agents avec modèles locaux ou clés propres et savoir ce qui exige un compte.",
    readTime: "4 min de lecture",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "eigent avis",
    targetKeywords: [
      "eigent avis",
      "eigent modèle local",
      "eigent ollama",
      "alternative eigent cowork",
      "eigent prix"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "macOS",
      "Windows",
      "Linux"
    ],
    leadAnswerBlock: "**Eigent fait travailler un agent IA ou toute une équipe dans votre dossier, votre navigateur et votre terminal, et peut utiliser des modèles locaux via Ollama, vLLM, SGLang, LM Studio ou llama.cpp, selon sa [documentation](https://www.eigent.ai/docs/local-model).** Avant d’installer : le [démarrage rapide](https://www.eigent.ai/docs/quick-start) demande de se connecter après l’ouverture de l’application de bureau, et la configuration sans compte cloud passe par les sources.",
    quickAnswerTop: {
      fr: {
        question: "Eigent peut-il tourner avec un modèle local ?",
        answer: "Oui d’après la documentation : il se branche sur Ollama, vLLM, SGLang, LM Studio ou llama.cpp. La recherche web demande alors votre propre clé Google et un identifiant de moteur.",
        bullets: [
          "Version 1.0.15, publiée le 31 décembre 2026.",
          "Installateurs pour macOS, Windows et Linux.",
          "Gratuit avec vos clés ou des modèles locaux."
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
        label: "Avant d’installer Eigent",
        anchor: "before-you-install"
      },
      {
        label: "Qu’est-ce que Eigent ?",
        anchor: "what-is-eigent"
      },
      {
        label: "Obtenir l’outil",
        anchor: "get-it"
      },
      {
        label: "Ce que sait faire Eigent",
        anchor: "key-features"
      },
      {
        label: "Flux de données et confidentialité",
        anchor: "privacy"
      },
      {
        label: "Installer et configurer Eigent",
        anchor: "setup"
      },
      {
        label: "Configuration matérielle requise",
        anchor: "hardware-requirements"
      },
      {
        label: "Prise en charge des modèles locaux",
        anchor: "local-models"
      },
      {
        label: "Exemples d’utilisation",
        anchor: "usage-examples"
      },
      {
        label: "Erreurs fréquentes",
        anchor: "common-mistakes"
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
            text: "Eigent offre à des agents d’IA un lieu pour planifier et exécuter des tâches dans vos dossiers, navigateur et terminal."
          },
          {
            type: "plain-terms",
            text: "Vous décrivez un travail, un ou plusieurs agents se le partagent, et vous approuvez les actions qu’ils demandent."
          }
        ],
        items: [
          "Maintenance : la version 1.0.15 a été publiée sur GitHub le 31 décembre 2026.",
          "Formes : application de bureau et outil en ligne de commande.",
          "Offres payantes : Plus et Pro ajoutent des crédits mensuels pour des modèles hébergés.",
          "Éditeur : Eigent UK Ltd ; les conditions désignent le droit d’Angleterre et du pays de Galles."
        ],
        callouts: [
          {
            type: "note",
            text: "Cet avis repose sur le dépôt, la documentation et les politiques, lus le 25 décembre 2026 et le 1er janvier 2027. Eigent n’a pas été essayé par nous."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Avant d’installer Eigent",
        content: "**Choisissez d’abord entre les deux installations.**",
        items: [
          "Compte : le [guide de démarrage](https://www.eigent.ai/docs/quick-start) dit d’ouvrir l’application téléchargée et de se connecter à son compte.",
          "Sans compte cloud : le [README](https://github.com/eigent-ai/eigent) recommande un déploiement local, avec le serveur sous Docker et l’interface lancée depuis le code.",
          "Recherche web : avec un modèle local, ajoutez votre clé d’API Google et un identifiant de moteur.",
          "Autorisations : les notes de la 1.0.12 indiquent qu’aucun écran ne permet encore de revoir ou retirer les règles **Always allow**.",
          "Alternative : [OpenWork](/fr/power-local-llm/openwork-review), autre application d’agents à comparer."
        ]
      },
      overview: {
        id: "what-is-eigent",
        title: "Qu’est-ce que Eigent ?",
        content: [
          "**Eigent fait travailler un agent seul ou une équipe de plusieurs agents sur une même tâche.** Navigateur et terminal sont intégrés, les outils MCP et les skills sont pris en charge, et des tâches démarrent sur horaire ou par webhook.",
          "Un outil en ligne de commande lance des tâches depuis un terminal, même application fermée."
        ]
      },
      getIt: {
        id: "get-it",
        itemHeadings: true,
        title: "Obtenir l’outil",
        content: [
          "**Les installateurs sont la voie courte ; le déploiement local demande des outils de développeur.**"
        ],
        columns: [
          "Option",
          "Détails"
        ],
        rows: [
          {
            Option: "Installateurs",
            "Détails": "[Releases](https://github.com/eigent-ai/eigent/releases) : macOS (Apple silicon et Intel), Windows, AppImage Linux ; macOS 13 ou plus (sous macOS 11 ou 12, Eigent reste en 1.0.13)"
          },
          {
            Option: "Déploiement local",
            "Détails": "Docker Desktop, Python 3.12 et Node.js 18 à 22 ([guide](https://github.com/eigent-ai/eigent/blob/main/server/README_EN.md))"
          },
          {
            Option: "Ligne de commande",
            "Détails": "`~/.eigent/bin/eigent install-path`, puis `eigent run \"...\" --space .`"
          },
          {
            Option: "Prix",
            "Détails": "Gratuit avec ses clés ou des modèles locaux ; Plus $19.99 par mois, Pro $99.99 par mois ([tarifs](https://www.eigent.ai/pricing))"
          },
          {
            Option: "Site web",
            "Détails": "[eigent.ai](https://www.eigent.ai)"
          },
          {
            Option: "Confidentialité",
            "Détails": "[eigent.ai/privacy-policy](https://www.eigent.ai/privacy-policy)"
          },
          {
            Option: "Code source",
            "Détails": "[GitHub](https://github.com/eigent-ai/eigent)"
          }
        ],
        note: "La page des tarifs propose 7 jours d’essai pour les offres payantes, à renouvellement automatique. Prix en dollars US ; les prix en France peuvent varier."
      },
      features: {
        id: "key-features",
        title: "Ce que sait faire Eigent",
        items: [
          "**Deux modes.** Agent unique ou équipe d’agents.",
          "**Modèles locaux.** Ollama, vLLM, SGLang, LM Studio et llama.cpp.",
          "**Outils.** Connecteurs MCP, skills, navigateur et terminal.",
          "**Automatisation.** Tâches planifiées ou déclenchées par webhook.",
          "**Autorisations.** Les actions peuvent être permises une fois ou toujours."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flux de données et confidentialité",
        content: [
          "**En déploiement local, l’éditeur indique que comptes, réglages et historique restent dans une base sur votre machine.** Les requêtes partent toujours vers tout modèle cloud ou serveur MCP distant configuré.",
          "La [politique de confidentialité](https://www.eigent.ai/privacy-policy) décrit aussi un signalement d’erreurs facultatif du logiciel local, qu’un administrateur active ou non."
        ],
        callouts: [
          {
            type: "note",
            text: "Ce sont les déclarations de l’éditeur."
          }
        ]
      },
      setup: {
        id: "setup",
        title: "Installer et configurer Eigent",
        numberedItems: [
          "Téléchargez l’installateur macOS (Apple Silicon ou Intel), Windows ou Linux (AppImage) depuis les [releases](https://github.com/eigent-ai/eigent/releases).",
          "Ouvrez l’application et connectez-vous à votre compte.",
          "Créez un Space et reliez le dossier local dans lequel les agents doivent travailler.",
          "Dans Settings puis Models, choisissez « Add model », le moteur (par exemple Ollama), vérifiez l’hôte de l’API, actualisez la liste et enregistrez.",
          "Recherche web facultative avec un modèle local : Settings, Connectors, Web search, avec votre clé d’API Google et votre ID de moteur.",
          "Lancez une session avec une première tâche comme `Explore this folder and tell me what this project is about.`",
          "Sans compte cloud : suivez le [guide du backend local](https://github.com/eigent-ai/eigent/blob/main/server/README_EN.md) (Docker Desktop, Python 3.12, Node 18 à 22), définissez votre `secret_key` dans `.env`, lancez `docker-compose up --build -d` puis l’interface depuis les sources. N’activez `LOCAL_SINGLE_USER_MODE=true` que sur un serveur inaccessible aux autres."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Configuration matérielle requise",
        items: [
          "**Installateurs :** macOS 13 ou plus récent, Windows et Linux.",
          "**Depuis les sources :** Docker Desktop, Python 3.12 et Node.js 18 à 22.",
          "**Modèles locaux :** la RAM et le GPU nécessaires dépendent du modèle et du moteur ; les pages lues ne donnent pas de chiffre propre à Eigent."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Prise en charge des modèles locaux",
        items: [
          "**Moteurs :** Ollama, vLLM, SGLang, LM Studio et llama.cpp, reliés comme serveur compatible OpenAI.",
          "**Recherche web :** avec un modèle local, aucune clé n’est fournie ; ajoutez la vôtre.",
          "**Totalement hors ligne :** le [guide du backend](https://github.com/eigent-ai/eigent/blob/main/server/README_EN.md) indique de n’utiliser que des modèles et des serveurs MCP locaux, sans fournisseur externe."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemples d’utilisation",
        items: [
          "**Comprendre un projet :** `Explore this folder and tell me what this project is about.`",
          "**Produire à partir de fichiers :** demandez un plan de tâches ou une page d’accueil à partir du dossier.",
          "**Depuis le terminal :** `eigent run \"...\" --space .` exécute une tâche, même application fermée.",
          "**Travail récurrent :** planifiez une tâche ou déclenchez-la par webhook (il faut une adresse publique du serveur)."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs fréquentes",
        items: [
          "**Attendre la recherche web avec un modèle local.** Il faut votre propre clé Google et ID de moteur.",
          "**Mélanger les versions sur deux ordinateurs avec un même compte.** Les [notes 1.0.15](https://github.com/eigent-ai/eigent/releases) demandent de mettre à jour chaque ordinateur connecté.",
          "**Rester sur une ancienne version.** La 1.0.14 est passée à un Electron plus récent avec correctifs de sécurité, selon ses notes.",
          "**Un `secret_key` trop court dans l’installation depuis les sources.** Il faut au moins 32 caractères, sinon l’API ne démarre pas."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Concurrents et alternatives",
        columns: [
          "Outil",
          "Plateformes",
          "Licence",
          "Différence principale"
        ],
        rows: [
          {
            Outil: "[OpenWork](/fr/power-local-llm/openwork-review)",
            Plateformes: "macOS, Windows, Linux",
            Licence: "MIT + EE",
            "Différence principale": "Application d’agents avec un dossier sous licence entreprise"
          },
          {
            Outil: "[Goose](/fr/power-local-llm/goose-review)",
            Plateformes: "macOS, Windows, Linux",
            Licence: "Apache-2.0",
            "Différence principale": "Agent open source avec application et ligne de commande"
          }
        ],
        note: "Vérifiez les conditions actuelles sur la page de chaque projet."
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "Eigent est-il gratuit ?",
            a: "Avec vos clés d’API ou des modèles locaux, oui selon la page des tarifs ; les fournisseurs peuvent facturer à part."
          },
          {
            q: "Le déploiement local demande-t-il une connexion ?",
            a: "Le serveur local a sa propre inscription par e-mail et mot de passe, dans sa base locale, sans compte cloud."
          },
          {
            q: "Les déclencheurs marchent-ils sur un ordinateur privé ?",
            a: "Selon le guide, les services extérieurs exigent une adresse publique pour le serveur."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Eigent mérite un regard pour qui veut des agents avec navigateur et terminal et le choix du modèle. L’application téléchargée commence par un compte ; sinon, prévoyez l’installation depuis le code avec Docker. Surveillez les autorisations permanentes, qui, selon les notes de la 1.0.12, ne se revoient pas encore dans l’application."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[README](https://github.com/eigent-ai/eigent) — fonctions et installation",
          "[Local backend](https://github.com/eigent-ai/eigent/blob/main/server/README_EN.md) — serveur local",
          "[Quick start](https://www.eigent.ai/docs/quick-start) — premiers pas et connexion",
          "[Self-host model](https://www.eigent.ai/docs/local-model) — modèles locaux",
          "[Pricing](https://www.eigent.ai/pricing) — offres",
          "[Privacy](https://www.eigent.ai/privacy-policy) — traitement des données",
          "[Terms](https://www.eigent.ai/terms-of-use) — droit applicable",
          "[Releases](https://github.com/eigent-ai/eigent/releases) — version 1.0.15"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "À lire aussi",
        items: [
          "[OpenWork](/fr/power-local-llm/openwork-review) — application d’agents.",
          "[Goose](/fr/power-local-llm/goose-review) — agent open source.",
          "[Annuaire des logiciels d’IA locale](/fr/directory) — d’autres outils d’IA locale."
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
    title: "Reseña de Eigent: equipo de agentes IA con modelos locales",
    seoTitle: "Reseña de Eigent: equipo de agentes IA con modelos locales",
    intro: "Eigent es un espacio de trabajo de escritorio de código abierto de Eigent UK Ltd donde un agente de IA o un equipo de agentes trabaja con archivos, navegador y terminal. Se basa en el framework CAMEL-AI.",
    metaDescription: "Eigent: espacio de trabajo open source para un agente o un equipo, con modelos locales. Instalación, inicio de sesión, planes, permisos y límites.",
    twitterDescription: "Eigent: espacio de trabajo open source para un agente o un equipo, con modelos locales. Instalación, inicio de sesión, planes, permisos y límites.",
    audience: "Quienes quieren que agentes trabajen con sus archivos usando modelos locales o claves propias y saber qué exige cuenta.",
    readTime: "4 min de lectura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "eigent opiniones",
    targetKeywords: [
      "eigent opiniones",
      "eigent modelo local",
      "eigent ollama",
      "alternativa eigent cowork",
      "eigent precios"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "macOS",
      "Windows",
      "Linux"
    ],
    leadAnswerBlock: "**Eigent pone a un agente de IA o a un equipo entero a trabajar en tu carpeta, navegador y terminal, y puede usar modelos locales con Ollama, vLLM, SGLang, LM Studio o llama.cpp, según su [documentación](https://www.eigent.ai/docs/local-model).** Antes de instalar: la [guía rápida](https://www.eigent.ai/docs/quick-start) pide iniciar sesión al abrir la app de escritorio, y la configuración sin cuenta en la nube se compila desde el código.",
    quickAnswerTop: {
      es: {
        question: "¿Funciona Eigent con un modelo local?",
        answer: "Sí, según la documentación: se conecta a Ollama, vLLM, SGLang, LM Studio o llama.cpp. La búsqueda web requiere entonces tu clave de Google y un identificador de buscador.",
        bullets: [
          "Versión 1.0.15, publicada el 31 de diciembre de 2026.",
          "Instaladores para macOS, Windows y Linux.",
          "Gratis con tus claves o modelos locales."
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
        label: "Antes de instalar Eigent",
        anchor: "before-you-install"
      },
      {
        label: "¿Qué es Eigent?",
        anchor: "what-is-eigent"
      },
      {
        label: "Cómo conseguirlo",
        anchor: "get-it"
      },
      {
        label: "Qué puede hacer Eigent",
        anchor: "key-features"
      },
      {
        label: "Flujo de datos y privacidad",
        anchor: "privacy"
      },
      {
        label: "Cómo configurar Eigent",
        anchor: "setup"
      },
      {
        label: "Requisitos de hardware",
        anchor: "hardware-requirements"
      },
      {
        label: "Compatibilidad con modelos locales",
        anchor: "local-models"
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
            text: "Eigent da a los agentes de IA un lugar para planificar y ejecutar tareas en tus carpetas, navegador y terminal."
          },
          {
            type: "plain-terms",
            text: "Describes un trabajo, uno o varios agentes se lo reparten y tú apruebas las acciones que piden."
          }
        ],
        items: [
          "Mantenimiento: la versión 1.0.15 salió en GitHub el 31 de diciembre de 2026.",
          "Formas: aplicación de escritorio y herramienta de línea de comandos.",
          "Planes de pago: Plus y Pro añaden créditos mensuales para modelos alojados.",
          "Fabricante: Eigent UK Ltd; las condiciones indican la ley de Inglaterra y Gales."
        ],
        callouts: [
          {
            type: "note",
            text: "Esta reseña se basa en el repositorio, la documentación y las políticas, leídos el 25 de diciembre de 2026 y el 1 de enero de 2027. No hemos probado Eigent."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar Eigent",
        content: "**Decide primero cuál de las dos instalaciones quieres.**",
        items: [
          "Cuenta: la [guía de inicio](https://www.eigent.ai/docs/quick-start) indica abrir la aplicación descargada e iniciar sesión en tu cuenta.",
          "Sin cuenta en la nube: el [README](https://github.com/eigent-ai/eigent) recomienda un despliegue local, con el servidor en Docker y la interfaz desde el código.",
          "Búsqueda web: con un modelo local añades tu clave de API de Google y un identificador de buscador.",
          "Permisos: las notas de la 1.0.12 dicen que aún no hay pantalla para revisar o quitar las reglas **Always allow**.",
          "Alternativa: [OpenWork](/es/power-local-llm/openwork-review), otra aplicación de agentes para comparar."
        ]
      },
      overview: {
        id: "what-is-eigent",
        title: "¿Qué es Eigent?",
        content: [
          "**Eigent pone a trabajar un solo agente o un equipo de varios en la misma tarea.** Incluye navegador y terminal, admite herramientas MCP y skills y puede iniciar tareas por horario o webhook.",
          "Una herramienta de línea de comandos lanza tareas desde la terminal, incluso con la aplicación cerrada."
        ]
      },
      getIt: {
        id: "get-it",
        itemHeadings: true,
        title: "Cómo conseguirlo",
        content: [
          "**Los instaladores son el camino corto; el despliegue local necesita herramientas de desarrollo.**"
        ],
        columns: [
          "Opción",
          "Detalles"
        ],
        rows: [
          {
            "Opción": "Instaladores",
            Detalles: "[Releases](https://github.com/eigent-ai/eigent/releases): macOS (Apple silicon e Intel), Windows, AppImage de Linux; macOS 13 o posterior (en macOS 11 o 12 Eigent se queda en la 1.0.13)"
          },
          {
            "Opción": "Despliegue local",
            Detalles: "Docker Desktop, Python 3.12 y Node.js 18 a 22 ([guía](https://github.com/eigent-ai/eigent/blob/main/server/README_EN.md))"
          },
          {
            "Opción": "Línea de comandos",
            Detalles: "`~/.eigent/bin/eigent install-path` y luego `eigent run \"...\" --space .`"
          },
          {
            "Opción": "Precio",
            Detalles: "Gratis con claves propias o modelos locales; Plus $19.99 al mes, Pro $99.99 al mes ([precios](https://www.eigent.ai/pricing))"
          },
          {
            "Opción": "Sitio web",
            Detalles: "[eigent.ai](https://www.eigent.ai)"
          },
          {
            "Opción": "Privacidad",
            Detalles: "[eigent.ai/privacy-policy](https://www.eigent.ai/privacy-policy)"
          },
          {
            "Opción": "Código fuente",
            Detalles: "[GitHub](https://github.com/eigent-ai/eigent)"
          }
        ],
        note: "La página de precios ofrece 7 días de prueba en los planes de pago, que se renuevan solos. Los precios en tu país pueden variar según impuestos locales."
      },
      features: {
        id: "key-features",
        title: "Qué puede hacer Eigent",
        items: [
          "**Dos modos.** Un agente o un equipo de agentes.",
          "**Modelos locales.** Ollama, vLLM, SGLang, LM Studio y llama.cpp.",
          "**Herramientas.** Conectores MCP, skills, navegador y terminal.",
          "**Automatización.** Tareas programadas o activadas por webhook.",
          "**Permisos.** Las acciones pueden permitirse una vez o siempre."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flujo de datos y privacidad",
        content: [
          "**En el despliegue local, el fabricante dice que cuentas, ajustes e historial quedan en una base de datos de tu equipo.** Las solicitudes siguen yendo a cualquier modelo en la nube o servidor MCP remoto que configures.",
          "La [política de privacidad](https://www.eigent.ai/privacy-policy) describe además un envío opcional de errores del software local, que un administrador activa o desactiva."
        ],
        callouts: [
          {
            type: "note",
            text: "Son declaraciones del fabricante."
          }
        ]
      },
      setup: {
        id: "setup",
        title: "Cómo configurar Eigent",
        numberedItems: [
          "Descarga el instalador para macOS (Apple Silicon o Intel), Windows o Linux (AppImage) desde las [releases](https://github.com/eigent-ai/eigent/releases).",
          "Abre la app e inicia sesión en tu cuenta.",
          "Crea un Space y conecta la carpeta local en la que deben trabajar los agentes.",
          "En Settings y Models, elige «Add model», selecciona el motor (por ejemplo Ollama), revisa el host de la API, actualiza la lista y guarda.",
          "Búsqueda web opcional con modelos locales: Settings, Connectors, Web search, con tu clave de API de Google y tu ID de buscador.",
          "Empieza una sesión con una primera tarea como `Explore this folder and tell me what this project is about.`",
          "Sin cuenta en la nube: sigue la [guía del backend local](https://github.com/eigent-ai/eigent/blob/main/server/README_EN.md) (Docker Desktop, Python 3.12, Node 18 a 22), define tu `secret_key` en `.env`, ejecuta `docker-compose up --build -d` y arranca la interfaz desde el código. Activa `LOCAL_SINGLE_USER_MODE=true` solo en un servidor al que otros no puedan llegar."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Requisitos de hardware",
        items: [
          "**Instaladores:** macOS 13 o posterior, Windows y Linux.",
          "**Desde el código:** Docker Desktop, Python 3.12 y Node.js 18 a 22.",
          "**Modelos locales:** la RAM y la GPU dependen del modelo y del motor; las páginas leídas no dan una cifra de Eigent."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Compatibilidad con modelos locales",
        items: [
          "**Motores:** Ollama, vLLM, SGLang, LM Studio y llama.cpp, conectados como servidor compatible con OpenAI.",
          "**Búsqueda web:** con modelos locales no viene ninguna clave; añade la tuya.",
          "**Totalmente sin conexión:** la [guía del backend](https://github.com/eigent-ai/eigent/blob/main/server/README_EN.md) indica usar solo modelos y servidores MCP locales y no configurar proveedores externos."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Ejemplos de uso",
        items: [
          "**Entender un proyecto:** `Explore this folder and tell me what this project is about.`",
          "**Producir a partir de archivos:** pide un plan de tareas o una página de aterrizaje a partir de la carpeta.",
          "**Desde la terminal:** `eigent run \"...\" --space .` ejecuta una tarea, también con la app cerrada.",
          "**Trabajo recurrente:** programa una tarea o lánzala por webhook (requiere una dirección pública del servidor)."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores comunes",
        items: [
          "**Esperar búsqueda web con un modelo local.** Necesita tu clave de Google y el ID del buscador.",
          "**Mezclar versiones en dos equipos con una cuenta.** Las [notas de la 1.0.15](https://github.com/eigent-ai/eigent/releases) piden actualizar cada equipo donde inicies sesión.",
          "**Seguir en una versión antigua.** La 1.0.14 pasó a un Electron más nuevo con parches de seguridad, según sus notas.",
          "**Un `secret_key` corto al compilar.** Debe tener al menos 32 caracteres o la API no arranca."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Competidores y alternativas",
        columns: [
          "Herramienta",
          "Plataformas",
          "Licencia",
          "Diferencia clave"
        ],
        rows: [
          {
            Herramienta: "[OpenWork](/es/power-local-llm/openwork-review)",
            Plataformas: "macOS, Windows, Linux",
            Licencia: "MIT + EE",
            "Diferencia clave": "Aplicación de agentes con una carpeta de licencia empresarial"
          },
          {
            Herramienta: "[Goose](/es/power-local-llm/goose-review)",
            Plataformas: "macOS, Windows, Linux",
            Licencia: "Apache-2.0",
            "Diferencia clave": "Agente abierto con aplicación y línea de comandos"
          }
        ],
        note: "Consulta las condiciones actuales en la página de cada proyecto."
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Es gratis Eigent?",
            a: "Con tus claves de API o modelos locales sí, según la página de precios; los proveedores pueden cobrar aparte."
          },
          {
            q: "¿El despliegue local pide iniciar sesión?",
            a: "El servidor local tiene su propio registro con correo y contraseña en su base local, no una cuenta en la nube."
          },
          {
            q: "¿Funcionan los disparadores en un equipo privado?",
            a: "Según la guía, los servicios externos necesitan una dirección pública del servidor."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "Eigent merece atención si quieres agentes con navegador y terminal y elegir modelo. La aplicación descargada empieza con una cuenta; si no la quieres, prevé la instalación desde el código con Docker. Vigila los permisos permanentes, que, según las notas de la 1.0.12, aún no se pueden revisar en la aplicación."
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[README](https://github.com/eigent-ai/eigent) — funciones e instalación",
          "[Local backend](https://github.com/eigent-ai/eigent/blob/main/server/README_EN.md) — servidor local",
          "[Quick start](https://www.eigent.ai/docs/quick-start) — primeros pasos y acceso",
          "[Self-host model](https://www.eigent.ai/docs/local-model) — modelos locales",
          "[Pricing](https://www.eigent.ai/pricing) — planes",
          "[Privacy](https://www.eigent.ai/privacy-policy) — tratamiento de datos",
          "[Terms](https://www.eigent.ai/terms-of-use) — ley aplicable",
          "[Releases](https://github.com/eigent-ai/eigent/releases) — versión 1.0.15"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[OpenWork](/es/power-local-llm/openwork-review) — aplicación de agentes.",
          "[Goose](/es/power-local-llm/goose-review) — agente de código abierto.",
          "[Directorio de software de IA local](/es/directory) — más herramientas de IA local."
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
    title: "Análise do Eigent: agentes de IA com modelos locais",
    seoTitle: "Análise do Eigent: agentes de IA com modelos locais",
    intro: "O Eigent é um espaço de trabalho de desktop de código aberto da Eigent UK Ltd em que um agente de IA ou uma equipe de agentes atua em arquivos, navegador e terminal. Ele se baseia no framework CAMEL-AI.",
    metaDescription: "Eigent: espaço de trabalho open source para um agente ou uma equipe, com modelos locais. Instalação, login, planos, permissões e limites.",
    twitterDescription: "Eigent: espaço de trabalho open source para um agente ou uma equipe, com modelos locais. Instalação, login, planos, permissões e limites.",
    audience: "Quem quer agentes trabalhando nos próprios arquivos, com modelos locais ou chaves próprias, e saber o que exige conta.",
    readTime: "4 min de leitura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "eigent análise",
    targetKeywords: [
      "eigent análise",
      "eigent modelo local",
      "eigent ollama",
      "alternativa eigent cowork",
      "eigent preços"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "macOS",
      "Windows",
      "Linux"
    ],
    leadAnswerBlock: "**O Eigent coloca um agente de IA ou uma equipe inteira para trabalhar na sua pasta, no navegador e no terminal, e pode usar modelos locais com Ollama, vLLM, SGLang, LM Studio ou llama.cpp, segundo a [documentação](https://www.eigent.ai/docs/local-model).** Antes de instalar: o [início rápido](https://www.eigent.ai/docs/quick-start) manda entrar na conta ao abrir o app de desktop, e a configuração sem conta na nuvem é feita a partir do código.",
    quickAnswerTop: {
      pt: {
        question: "O Eigent funciona com um modelo local?",
        answer: "Sim, segundo a documentação: ele se conecta a Ollama, vLLM, SGLang, LM Studio ou llama.cpp. A busca na web passa a exigir sua chave do Google e um ID de mecanismo.",
        bullets: [
          "Versão 1.0.15, lançada em 31 de dezembro de 2026.",
          "Instaladores para macOS, Windows e Linux.",
          "Grátis com suas chaves ou modelos locais."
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
        label: "Antes de instalar o Eigent",
        anchor: "before-you-install"
      },
      {
        label: "O que é o Eigent?",
        anchor: "what-is-eigent"
      },
      {
        label: "Como obter",
        anchor: "get-it"
      },
      {
        label: "O que o Eigent faz",
        anchor: "key-features"
      },
      {
        label: "Fluxo de dados e privacidade",
        anchor: "privacy"
      },
      {
        label: "Como configurar o Eigent",
        anchor: "setup"
      },
      {
        label: "Requisitos de hardware",
        anchor: "hardware-requirements"
      },
      {
        label: "Suporte a modelos locais",
        anchor: "local-models"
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
            text: "O Eigent dá a agentes de IA um lugar para planejar e executar tarefas em pastas, navegador e terminal."
          },
          {
            type: "plain-terms",
            text: "Você descreve um trabalho, um ou vários agentes o dividem, e você aprova as ações que eles pedem."
          }
        ],
        items: [
          "Manutenção: a versão 1.0.15 foi lançada no GitHub em 31 de dezembro de 2026.",
          "Formas: aplicativo de desktop e ferramenta de linha de comando.",
          "Planos pagos: Plus e Pro somam créditos mensais para modelos hospedados.",
          "Fabricante: Eigent UK Ltd; os termos indicam a lei da Inglaterra e do País de Gales."
        ],
        callouts: [
          {
            type: "note",
            text: "Esta análise se baseia no repositório, na documentação e nas políticas, lidos em 25 de dezembro de 2026 e 1º de janeiro de 2027. Não testamos o Eigent."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar o Eigent",
        content: "**Decida primeiro qual das duas instalações você quer.**",
        items: [
          "Conta: o [guia inicial](https://www.eigent.ai/docs/quick-start) manda abrir o aplicativo baixado e entrar na sua conta.",
          "Sem conta na nuvem: o [README](https://github.com/eigent-ai/eigent) recomenda a implantação local, com o servidor em Docker e a interface iniciada pelo código.",
          "Busca na web: com modelo local, você adiciona sua chave de API do Google e um ID de mecanismo.",
          "Permissões: as notas da 1.0.12 dizem que ainda não há tela para rever ou remover regras **Always allow**.",
          "Alternativa: [OpenWork](/pt/power-local-llm/openwork-review), outro aplicativo de agentes para comparar."
        ]
      },
      overview: {
        id: "what-is-eigent",
        title: "O que é o Eigent?",
        content: [
          "**O Eigent coloca um agente ou uma equipe de vários na mesma tarefa.** Traz navegador e terminal, aceita ferramentas MCP e skills e pode iniciar tarefas por agenda ou webhook.",
          "Uma ferramenta de linha de comando executa tarefas pelo terminal, mesmo com o aplicativo fechado."
        ]
      },
      getIt: {
        id: "get-it",
        itemHeadings: true,
        title: "Como obter",
        content: [
          "**Os instaladores são o caminho curto; a implantação local exige ferramentas de desenvolvedor.**"
        ],
        columns: [
          "Opção",
          "Detalhes"
        ],
        rows: [
          {
            "Opção": "Instaladores",
            Detalhes: "[Releases](https://github.com/eigent-ai/eigent/releases): macOS (Apple silicon e Intel), Windows, AppImage para Linux; macOS 13 ou mais novo (no macOS 11 ou 12 o Eigent fica na 1.0.13)"
          },
          {
            "Opção": "Implantação local",
            Detalhes: "Docker Desktop, Python 3.12 e Node.js 18 a 22 ([guia](https://github.com/eigent-ai/eigent/blob/main/server/README_EN.md))"
          },
          {
            "Opção": "Linha de comando",
            Detalhes: "`~/.eigent/bin/eigent install-path` e depois `eigent run \"...\" --space .`"
          },
          {
            "Opção": "Preço",
            Detalhes: "Grátis com chaves próprias ou modelos locais; Plus $19.99 por mês, Pro $99.99 por mês ([preços](https://www.eigent.ai/pricing))"
          },
          {
            "Opção": "Site",
            Detalhes: "[eigent.ai](https://www.eigent.ai)"
          },
          {
            "Opção": "Privacidade",
            Detalhes: "[eigent.ai/privacy-policy](https://www.eigent.ai/privacy-policy)"
          },
          {
            "Opção": "Código-fonte",
            Detalhes: "[GitHub](https://github.com/eigent-ai/eigent)"
          }
        ],
        note: "A página de preços oferece 7 dias de teste nos planos pagos, que renovam automaticamente. Os preços no Brasil podem variar bastante devido a impostos de importação."
      },
      features: {
        id: "key-features",
        title: "O que o Eigent faz",
        items: [
          "**Dois modos.** Um agente ou uma equipe de agentes.",
          "**Modelos locais.** Ollama, vLLM, SGLang, LM Studio e llama.cpp.",
          "**Ferramentas.** Conectores MCP, skills, navegador e terminal.",
          "**Automação.** Tarefas agendadas ou disparadas por webhook.",
          "**Permissões.** Ações podem ser liberadas uma vez ou sempre."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Fluxo de dados e privacidade",
        content: [
          "**Na implantação local, o fabricante diz que contas, ajustes e histórico ficam em um banco de dados no seu computador.** Os pedidos continuam indo a qualquer modelo em nuvem ou servidor MCP remoto que você configurar.",
          "A [política de privacidade](https://www.eigent.ai/privacy-policy) descreve ainda um envio opcional de erros do software local, que um administrador liga ou desliga."
        ],
        callouts: [
          {
            type: "note",
            text: "São declarações do fabricante."
          }
        ]
      },
      setup: {
        id: "setup",
        title: "Como configurar o Eigent",
        numberedItems: [
          "Baixe o instalador para macOS (Apple Silicon ou Intel), Windows ou Linux (AppImage) nas [releases](https://github.com/eigent-ai/eigent/releases).",
          "Abra o app e entre na sua conta.",
          "Crie um Space e conecte a pasta local em que os agentes devem trabalhar.",
          "Em Settings e Models, escolha “Add model”, selecione o motor (por exemplo Ollama), confira o host da API, atualize a lista e salve.",
          "Busca na web opcional com modelos locais: Settings, Connectors, Web search, com sua chave de API do Google e o ID do buscador.",
          "Comece uma sessão com uma primeira tarefa como `Explore this folder and tell me what this project is about.`",
          "Sem conta na nuvem: siga o [guia do backend local](https://github.com/eigent-ai/eigent/blob/main/server/README_EN.md) (Docker Desktop, Python 3.12, Node 18 a 22), defina seu `secret_key` no `.env`, rode `docker-compose up --build -d` e inicie a interface a partir do código. Ative `LOCAL_SINGLE_USER_MODE=true` só em um servidor que outras pessoas não alcancem."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Requisitos de hardware",
        items: [
          "**Instaladores:** macOS 13 ou mais recente, Windows e Linux.",
          "**A partir do código:** Docker Desktop, Python 3.12 e Node.js 18 a 22.",
          "**Modelos locais:** RAM e GPU dependem do modelo e do motor; as páginas lidas não dão um número do Eigent."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Suporte a modelos locais",
        items: [
          "**Motores:** Ollama, vLLM, SGLang, LM Studio e llama.cpp, ligados como servidor compatível com a OpenAI.",
          "**Busca na web:** com modelos locais não vem chave; adicione a sua.",
          "**Totalmente offline:** o [guia do backend](https://github.com/eigent-ai/eigent/blob/main/server/README_EN.md) orienta usar só modelos e servidores MCP locais e não configurar provedores externos."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemplos de uso",
        items: [
          "**Entender um projeto:** `Explore this folder and tell me what this project is about.`",
          "**Produzir a partir de arquivos:** peça um plano de tarefas ou uma landing page com base na pasta.",
          "**Pelo terminal:** `eigent run \"...\" --space .` executa uma tarefa, mesmo com o app fechado.",
          "**Trabalho recorrente:** agende uma tarefa ou dispare por webhook (exige endereço público do servidor)."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        items: [
          "**Esperar busca na web com modelo local.** Precisa da sua chave do Google e do ID do buscador.",
          "**Misturar versões em dois computadores na mesma conta.** As [notas da 1.0.15](https://github.com/eigent-ai/eigent/releases) pedem atualizar todo computador em que você entra.",
          "**Ficar numa versão antiga.** A 1.0.14 passou para um Electron mais novo com correções de segurança, segundo as notas.",
          "**`secret_key` curto na instalação pelo código.** Precisa ter pelo menos 32 caracteres ou a API não inicia."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Concorrentes e alternativas",
        columns: [
          "Ferramenta",
          "Plataformas",
          "Licença",
          "Principal diferença"
        ],
        rows: [
          {
            Ferramenta: "[OpenWork](/pt/power-local-llm/openwork-review)",
            Plataformas: "macOS, Windows, Linux",
            "Licença": "MIT + EE",
            "Principal diferença": "Aplicativo de agentes com uma pasta de licença empresarial"
          },
          {
            Ferramenta: "[Goose](/pt/power-local-llm/goose-review)",
            Plataformas: "macOS, Windows, Linux",
            "Licença": "Apache-2.0",
            "Principal diferença": "Agente aberto com aplicativo e linha de comando"
          }
        ],
        note: "Confira os termos atuais na página de cada projeto."
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "O Eigent é grátis?",
            a: "Com suas chaves de API ou modelos locais, sim, segundo a página de preços; os provedores podem cobrar à parte."
          },
          {
            q: "A implantação local pede login?",
            a: "O servidor local tem cadastro próprio com e-mail e senha em seu banco local, sem conta na nuvem."
          },
          {
            q: "Os gatilhos funcionam em um computador privado?",
            a: "Segundo o guia, serviços externos exigem um endereço público para o servidor."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: "O Eigent vale a atenção de quem quer agentes com navegador e terminal e escolha de modelo. O aplicativo baixado começa com uma conta; se isso não serve, planeje a instalação pelo código com Docker. Cuidado com permissões permanentes, que, segundo as notas da 1.0.12, ainda não podem ser revistas no aplicativo."
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[README](https://github.com/eigent-ai/eigent) — recursos e instalação",
          "[Local backend](https://github.com/eigent-ai/eigent/blob/main/server/README_EN.md) — servidor local",
          "[Quick start](https://www.eigent.ai/docs/quick-start) — primeiros passos e login",
          "[Self-host model](https://www.eigent.ai/docs/local-model) — modelos locais",
          "[Pricing](https://www.eigent.ai/pricing) — planos",
          "[Privacy](https://www.eigent.ai/privacy-policy) — tratamento de dados",
          "[Terms](https://www.eigent.ai/terms-of-use) — lei aplicável",
          "[Releases](https://github.com/eigent-ai/eigent/releases) — versão 1.0.15"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leitura relacionada",
        items: [
          "[OpenWork](/pt/power-local-llm/openwork-review) — aplicativo de agentes.",
          "[Goose](/pt/power-local-llm/goose-review) — agente de código aberto.",
          "[Diretório de software de IA local](/pt/directory) — mais ferramentas de IA local."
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
    title: "Eigentレビュー：ローカルモデル対応のAIエージェントチーム",
    seoTitle: "Eigentレビュー：ローカルモデル対応のAIエージェントチーム",
    intro: "EigentはEigent UK Ltdのオープンソースのデスクトップ作業環境で、1体または複数のAIエージェントがファイル、ブラウザー、端末を使って作業します。CAMEL-AIを基盤にしています。",
    metaDescription: "Eigentは1体でもチームでも使えるオープンソースのエージェント作業環境で、ローカルモデルに対応。導入、サインイン、料金、許可設定を解説。",
    twitterDescription: "Eigentは1体でもチームでも使えるオープンソースのエージェント作業環境で、ローカルモデルに対応。導入、サインイン、料金、許可設定を解説。",
    audience: "手元のファイルをローカルモデルや自分のキーでエージェントに任せたく、何にアカウントが必要かを知りたい人。",
    readTime: "4分で読める",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "eigent レビュー",
    targetKeywords: [
      "eigent レビュー",
      "eigent ローカルモデル",
      "eigent ollama",
      "eigent 代替",
      "eigent 料金"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "macOS",
      "Windows",
      "Linux"
    ],
    leadAnswerBlock: "**Eigentは、1体またはチームのAIエージェントに、あなたのフォルダー、ブラウザー、ターミナルで作業させるアプリです。[ドキュメント](https://www.eigent.ai/docs/local-model)によると、Ollama、vLLM、SGLang、LM Studio、llama.cppのローカルモデルを使えます。** 導入前の注意：[クイックスタート](https://www.eigent.ai/docs/quick-start)では、デスクトップ版を開いたらサインインするとされ、クラウドアカウントなしの構成はソースからの構築です。",
    quickAnswerTop: {
      ja: {
        question: "Eigentはローカルモデルで動きますか？",
        answer: "ドキュメントによれば、Ollama、vLLM、SGLang、LM Studio、llama.cppに接続できます。その場合のウェブ検索には自分のGoogleキーと検索エンジンIDが必要です。",
        bullets: [
          "バージョン1.0.15（2026年12月31日公開）。",
          "macOS、Windows、Linux向けインストーラー。",
          "自分のキーやローカルモデルなら無料。"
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
        label: "Eigentを入れる前に",
        anchor: "before-you-install"
      },
      {
        label: "Eigentとは",
        anchor: "what-is-eigent"
      },
      {
        label: "入手方法",
        anchor: "get-it"
      },
      {
        label: "Eigentでできること",
        anchor: "key-features"
      },
      {
        label: "データの流れとプライバシー",
        anchor: "privacy"
      },
      {
        label: "Eigentのセットアップ手順",
        anchor: "setup"
      },
      {
        label: "ハードウェア要件",
        anchor: "hardware-requirements"
      },
      {
        label: "ローカルモデル対応",
        anchor: "local-models"
      },
      {
        label: "使用例",
        anchor: "usage-examples"
      },
      {
        label: "よくあるつまずき",
        anchor: "common-mistakes"
      },
      {
        label: "競合と代替ツール",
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
        id: "tldr",
        title: "重要ポイント",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "EigentはAIエージェントがフォルダー、ブラウザー、端末で作業を計画し実行する場です。"
          },
          {
            type: "plain-terms",
            text: "仕事を説明すると1体か複数のエージェントが分担し、求められた操作を利用者が承認します。"
          }
        ],
        items: [
          "保守状況：バージョン1.0.15が2026年12月31日にGitHubで公開されました。",
          "形態：デスクトップアプリとコマンドラインツール。",
          "有料プラン：PlusとProはホスト型モデル用の月間クレジットを追加します。",
          "開発元：Eigent UK Ltd。規約はイングランドおよびウェールズ法を準拠法としています。"
        ],
        callouts: [
          {
            type: "note",
            text: "本レビューはリポジトリ、ドキュメント、各ポリシー（2026年12月25日と2027年1月1日閲覧）に基づきます。PromptQuorumはEigentを導入・テストしていません。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Eigentを入れる前に",
        content: "**まず2つの導入方法のどちらを使うかを決めてください。**",
        items: [
          "アカウント：[クイックスタート](https://www.eigent.ai/docs/quick-start)は、ダウンロードしたアプリを開いてアカウントにログインするよう案内しています。",
          "クラウドアカウントなし：[README](https://github.com/eigent-ai/eigent)はローカル展開を推奨し、バックエンドはDocker、画面はソースから起動します。",
          "ウェブ検索：ローカルモデルではGoogleのAPIキーと検索エンジンIDを自分で追加します。",
          "許可：1.0.12のリリースノートは、**Always allow**の規則を確認・削除する画面がまだないとしています。",
          "代替：比較対象として別のエージェントアプリ[OpenWork](/ja/power-local-llm/openwork-review)があります。"
        ]
      },
      overview: {
        id: "what-is-eigent",
        title: "Eigentとは",
        content: [
          "**Eigentは単独のエージェント、または複数のエージェントのチームで作業を進めます。** ブラウザーと端末を内蔵し、MCPツールとスキルに対応し、予定やWebhookでタスクを開始できます。",
          "コマンドラインツールを使えば、アプリを閉じていても端末からタスクを実行できます。"
        ]
      },
      getIt: {
        id: "get-it",
        itemHeadings: true,
        title: "入手方法",
        content: [
          "**インストーラーが手軽で、ローカル展開には開発者向けのツールが必要です。**"
        ],
        columns: [
          "項目",
          "内容"
        ],
        rows: [
          {
            "項目": "インストーラー",
            "内容": "[Releases](https://github.com/eigent-ai/eigent/releases)：macOS（Apple siliconとIntel）、Windows、Linux AppImage。macOS 13以降（macOS 11と12ではEigentは1.0.13のままです）"
          },
          {
            "項目": "ローカル展開",
            "内容": "Docker Desktop、Python 3.12、Node.js 18〜22（[手順](https://github.com/eigent-ai/eigent/blob/main/server/README_EN.md)）"
          },
          {
            "項目": "コマンドライン",
            "内容": "`~/.eigent/bin/eigent install-path`の後に`eigent run \"...\" --space .`"
          },
          {
            "項目": "価格",
            "内容": "自分のキーやローカルモデルは無料。Plusは月$19.99、Proは月$99.99（[料金](https://www.eigent.ai/pricing)）"
          },
          {
            "項目": "公式サイト",
            "内容": "[eigent.ai](https://www.eigent.ai)"
          },
          {
            "項目": "プライバシーポリシー",
            "内容": "[eigent.ai/privacy-policy](https://www.eigent.ai/privacy-policy)"
          },
          {
            "項目": "ソースコード",
            "内容": "[GitHub](https://github.com/eigent-ai/eigent)"
          }
        ],
        note: "料金ページは有料プランに7日間の試用を示し、自動更新されます。価格は米ドル表記です。日本での価格は地域や販売店によって異なります。"
      },
      features: {
        id: "key-features",
        title: "Eigentでできること",
        items: [
          "**2つのモード。** 単独エージェントかチーム。",
          "**ローカルモデル。** Ollama、vLLM、SGLang、LM Studio、llama.cpp。",
          "**ツール。** MCPコネクター、スキル、ブラウザー、端末。",
          "**自動化。** 予定実行とWebhook起動のタスク。",
          "**許可。** 操作は一度だけ、または常に許可できます。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "データの流れとプライバシー",
        content: [
          "**ローカル展開では、アカウント情報、設定、会話履歴は端末内のデータベースに保存されると開発元は述べています。** 設定したクラウドモデルや遠隔MCPサーバーへのリクエストは送られます。",
          "[プライバシーポリシー](https://www.eigent.ai/privacy-policy)は、ローカルソフトに任意のエラー報告機能があり、管理者が有効・無効を切り替えられるとも説明しています。"
        ],
        callouts: [
          {
            type: "note",
            text: "これは開発元の説明です。"
          }
        ]
      },
      setup: {
        id: "setup",
        title: "Eigentのセットアップ手順",
        numberedItems: [
          "[releases](https://github.com/eigent-ai/eigent/releases)からmacOS（AppleシリコンかIntel）、Windows、Linux（AppImage）のインストーラーを入手します。",
          "アプリを開き、アカウントでサインインします。",
          "Spaceを作成し、エージェントに作業させるローカルフォルダーを接続します。",
          "SettingsのModelsで「Add model」を選び、実行環境（例：Ollama）を指定してAPIホストを確認し、一覧を更新して保存します。",
          "ローカルモデルでWeb検索を使う場合（任意）：Settings、Connectors、Web searchで自分のGoogle APIキーと検索エンジンIDを入力します。",
          "セッションを始め、最初のタスクに`Explore this folder and tell me what this project is about.`などを指定します。",
          "クラウドアカウントなしの場合：[ローカルバックエンドのガイド](https://github.com/eigent-ai/eigent/blob/main/server/README_EN.md)（Docker Desktop、Python 3.12、Node 18〜22）に従い、`.env`に独自の`secret_key`を設定して`docker-compose up --build -d`を実行し、画面はソースから起動します。`LOCAL_SINGLE_USER_MODE=true`は、他人がアクセスできないサーバーだけで有効にしてください。"
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "ハードウェア要件",
        items: [
          "**インストーラー：** macOS 13以降、Windows、Linux。",
          "**ソース構成：** Docker Desktop、Python 3.12、Node.js 18〜22。",
          "**ローカルモデル：** 必要なRAMやGPUはモデルと実行環境次第です。確認したページにEigent固有の数値はありません。"
        ]
      },
      localModels: {
        id: "local-models",
        title: "ローカルモデル対応",
        items: [
          "**実行環境：** Ollama、vLLM、SGLang、LM Studio、llama.cppをOpenAI互換サーバーとして接続します。",
          "**Web検索：** ローカルモデルには検索キーが付属しないため、自分で登録します。",
          "**完全オフライン：** [バックエンドのガイド](https://github.com/eigent-ai/eigent/blob/main/server/README_EN.md)は、ローカルのモデルとMCPサーバーだけを使い、外部プロバイダーを設定しないよう案内しています。"
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使用例",
        items: [
          "**プロジェクトを理解する：** `Explore this folder and tell me what this project is about.`",
          "**ファイルから成果物を作る：** フォルダーをもとにタスク計画やランディングページを依頼します。",
          "**ターミナルから：** `eigent run \"...\" --space .`で、アプリを閉じていてもタスクを実行できます。",
          "**定期作業：** タスクをスケジュール実行するか、Webhookで起動します（サーバーの公開アドレスが必要）。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくあるつまずき",
        items: [
          "**ローカルモデルでWeb検索を期待する。** 自分のGoogleキーと検索エンジンIDが必要です。",
          "**同じアカウントの2台でバージョンを混在させる。** [1.0.15のリリースノート](https://github.com/eigent-ai/eigent/releases)は、サインインしているすべてのパソコンの更新を求めています。",
          "**古いバージョンを使い続ける。** リリースノートによると、1.0.14でセキュリティ修正を含む新しいElectronに移行しました。",
          "**ソース構成で`secret_key`が短い。** 32文字以上でないとAPIが起動しません。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "競合と代替ツール",
        columns: [
          "ツール",
          "対応環境",
          "ライセンス",
          "主な違い"
        ],
        rows: [
          {
            "ツール": "[OpenWork](/ja/power-local-llm/openwork-review)",
            "対応環境": "macOS, Windows, Linux",
            "ライセンス": "MIT + EE",
            "主な違い": "企業向けライセンスのフォルダーを含むエージェントアプリ"
          },
          {
            "ツール": "[Goose](/ja/power-local-llm/goose-review)",
            "対応環境": "macOS, Windows, Linux",
            "ライセンス": "Apache-2.0",
            "主な違い": "アプリとコマンドラインを持つオープンソースのエージェント"
          }
        ],
        note: "最新の条件は各プロジェクトのページで確認してください。"
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "Eigentは無料ですか？",
            a: "料金ページによれば、自分のAPIキーやローカルモデルなら無料です。モデル事業者の料金は別にかかる場合があります。"
          },
          {
            q: "ローカル展開にもログインはありますか？",
            a: "ローカルサーバー独自のメールとパスワードの登録があり、ローカルのデータベースに保存されます。クラウドアカウントではありません。"
          },
          {
            q: "個人の端末でアプリのトリガーは使えますか？",
            a: "外部サービスからのトリガーには、公開されたサーバーアドレスが必要だと手順書は述べています。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "結論",
        content: "Eigentは、ブラウザーと端末を使うエージェントとモデルの選択肢を求める人に向きます。ダウンロード版はアカウントから始まるため、避けたい場合はDockerを使うソース構成を見込んでください。1.0.12のリリースノートによると常時許可の規則はアプリ内でまだ確認できないため、注意が必要です。"
      },
      sources: {
        id: "sources",
        title: "情報源",
        items: [
          "[README](https://github.com/eigent-ai/eigent)：機能と導入",
          "[Local backend](https://github.com/eigent-ai/eigent/blob/main/server/README_EN.md)：ローカルサーバー",
          "[Quick start](https://www.eigent.ai/docs/quick-start)：最初の手順とログイン",
          "[Self-host model](https://www.eigent.ai/docs/local-model)：ローカルモデル",
          "[Pricing](https://www.eigent.ai/pricing)：料金プラン",
          "[Privacy](https://www.eigent.ai/privacy-policy)：データの扱い",
          "[Terms](https://www.eigent.ai/terms-of-use)：準拠法",
          "[Releases](https://github.com/eigent-ai/eigent/releases)：バージョン1.0.15"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[OpenWork](/ja/power-local-llm/openwork-review)：デスクトップのエージェントアプリ。",
          "[Goose](/ja/power-local-llm/goose-review)：オープンソースのエージェント。",
          "[ローカルAIソフトウェア一覧](/ja/directory) — その他のローカルAIツール。"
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
    title: "Eigent 评测：支持本地模型的 AI 智能体团队",
    seoTitle: "Eigent 评测：支持本地模型的 AI 智能体团队",
    intro: "Eigent 是 Eigent UK Ltd 推出的开源桌面工作区，由单个 AI 智能体或一组智能体操作文件、浏览器和终端完成任务，基于 CAMEL-AI 框架构建。",
    metaDescription: "Eigent 是开源的智能体工作空间，支持单个智能体或团队协作和本地模型。介绍安装、登录、价格、授权方式与限制。",
    twitterDescription: "Eigent 是开源的智能体工作空间，支持单个智能体或团队协作和本地模型。介绍安装、登录、价格、授权方式与限制。",
    audience: "想让智能体用本地模型或自有密钥处理自己的文件，并了解哪些环节需要账号的人。",
    readTime: "阅读约4分钟",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "eigent 评测",
    targetKeywords: [
      "eigent 评测",
      "eigent 本地模型",
      "eigent ollama",
      "eigent 替代品",
      "eigent 价格"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "macOS",
      "Windows",
      "Linux"
    ],
    leadAnswerBlock: "**Eigent 让一个或一组 AI 智能体在你的文件夹、浏览器和终端中工作；据其[文档](https://www.eigent.ai/docs/local-model)，可通过 Ollama、vLLM、SGLang、LM Studio 或 llama.cpp 使用本地模型。** 安装前注意：[快速入门](https://www.eigent.ai/docs/quick-start)要求打开桌面应用后登录账号，不需要云账号的方式则要从源码构建。",
    quickAnswerTop: {
      zh: {
        question: "Eigent 能配合本地模型运行吗？",
        answer: "文档称支持连接 Ollama、vLLM、SGLang、LM Studio 或 llama.cpp。此时网页搜索需要自备 Google 密钥和搜索引擎 ID。",
        bullets: [
          "1.0.15 版，发布于 2026 年 12 月 31 日。",
          "提供 macOS、Windows 和 Linux 安装包。",
          "使用自有密钥或本地模型免费。"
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
        label: "安装 Eigent 之前",
        anchor: "before-you-install"
      },
      {
        label: "Eigent 是什么",
        anchor: "what-is-eigent"
      },
      {
        label: "获取方式",
        anchor: "get-it"
      },
      {
        label: "Eigent 能做什么",
        anchor: "key-features"
      },
      {
        label: "数据流向与隐私",
        anchor: "privacy"
      },
      {
        label: "如何设置 Eigent",
        anchor: "setup"
      },
      {
        label: "硬件要求",
        anchor: "hardware-requirements"
      },
      {
        label: "本地模型支持",
        anchor: "local-models"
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
            text: "Eigent 让 AI 智能体在你的文件夹、浏览器和终端中规划并执行任务。"
          },
          {
            type: "plain-terms",
            text: "你描述一项工作，一个或多个智能体分工完成，需要执行的操作由你批准。"
          }
        ],
        items: [
          "维护情况：1.0.15 版于 2026 年 12 月 31 日在 GitHub 发布。",
          "形式：桌面应用和命令行工具。",
          "付费方案：Plus 和 Pro 为托管模型提供每月任务额度。",
          "开发方：Eigent UK Ltd，条款适用英格兰和威尔士法律。"
        ],
        callouts: [
          {
            type: "note",
            text: "本评测依据代码仓库、文档和政策页面（2026年12月25日和 2027年1月1日查阅）。PromptQuorum 未安装或测试 Eigent。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "安装 Eigent 之前",
        content: "**先决定采用两种部署方式中的哪一种。**",
        items: [
          "账号：[快速入门](https://www.eigent.ai/docs/quick-start)要求打开下载的应用并登录你的账号。",
          "无需云账号：[README](https://github.com/eigent-ai/eigent) 推荐本地部署，即用 Docker 运行后端，并从源代码启动界面。",
          "网页搜索：使用本地模型时，需要自行添加 Google API 密钥和搜索引擎 ID。",
          "授权：1.0.12 版说明称，目前还没有查看或删除 **Always allow** 规则的界面。",
          "替代方案：另一款可对比的智能体应用是 [OpenWork](/zh/power-local-llm/openwork-review)。"
        ]
      },
      overview: {
        id: "what-is-eigent",
        title: "Eigent 是什么",
        content: [
          "**Eigent 可让单个智能体或多个智能体组成的团队处理同一任务。** 内置浏览器和终端，支持 MCP 工具和技能，任务可按计划或由 Webhook 触发。",
          "命令行工具可在终端中运行任务，即使桌面应用已关闭。"
        ]
      },
      getIt: {
        id: "get-it",
        itemHeadings: true,
        title: "获取方式",
        content: [
          "**安装包是最简便的方式；本地部署需要开发工具。**"
        ],
        columns: [
          "项目",
          "说明"
        ],
        rows: [
          {
            "项目": "安装包",
            "说明": "[Releases](https://github.com/eigent-ai/eigent/releases)：macOS（Apple 芯片与 Intel）、Windows、Linux AppImage；需 macOS 13 或更高（macOS 11 和 12 上 Eigent 停留在 1.0.13）"
          },
          {
            "项目": "本地部署",
            "说明": "Docker Desktop、Python 3.12、Node.js 18 至 22（[指南](https://github.com/eigent-ai/eigent/blob/main/server/README_EN.md)）"
          },
          {
            "项目": "命令行",
            "说明": "`~/.eigent/bin/eigent install-path`，然后 `eigent run \"...\" --space .`"
          },
          {
            "项目": "价格",
            "说明": "自有密钥或本地模型免费；Plus 每月 $19.99，Pro 每月 $99.99（[价格](https://www.eigent.ai/pricing)）"
          },
          {
            "项目": "官网",
            "说明": "[eigent.ai](https://www.eigent.ai)"
          },
          {
            "项目": "隐私政策",
            "说明": "[eigent.ai/privacy-policy](https://www.eigent.ai/privacy-policy)"
          },
          {
            "项目": "源代码",
            "说明": "[GitHub](https://github.com/eigent-ai/eigent)"
          }
        ],
        note: "价格页面显示付费方案提供 7 天试用，并自动续订。"
      },
      features: {
        id: "key-features",
        title: "Eigent 能做什么",
        items: [
          "**两种模式。** 单智能体或智能体团队。",
          "**本地模型。** Ollama、vLLM、SGLang、LM Studio 和 llama.cpp。",
          "**工具。** MCP 连接器、技能、浏览器和终端。",
          "**自动化。** 定时任务和 Webhook 触发任务。",
          "**授权。** 操作可以仅允许一次或始终允许。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "数据流向与隐私",
        content: [
          "**开发方称，本地部署时账号数据、设置和聊天记录保存在本机数据库中。** 发给你配置的云端模型或远程 MCP 服务器的请求仍会发出。",
          "[隐私政策](https://www.eigent.ai/privacy-policy)还说明本地软件有一项可选的错误上报功能，由管理员开启或关闭。"
        ],
        callouts: [
          {
            type: "note",
            text: "以上是开发方的说明。"
          }
        ]
      },
      setup: {
        id: "setup",
        title: "如何设置 Eigent",
        numberedItems: [
          "从 [releases](https://github.com/eigent-ai/eigent/releases) 下载 macOS（Apple 芯片或 Intel）、Windows 或 Linux（AppImage）安装包。",
          "打开应用并登录账号。",
          "新建 Space，连接希望智能体处理的本地文件夹。",
          "在 Settings 的 Models 中选择“Add model”，选定运行环境（如 Ollama），检查 API 地址，刷新列表后保存。",
          "本地模型的可选网页搜索：Settings、Connectors、Web search，填入自己的 Google API 密钥和搜索引擎 ID。",
          "新建会话，首个任务可以是 `Explore this folder and tell me what this project is about.`",
          "不用云账号时：按[本地后端指南](https://github.com/eigent-ai/eigent/blob/main/server/README_EN.md)（Docker Desktop、Python 3.12、Node 18 至 22），在 `.env` 中设置自己的 `secret_key`，运行 `docker-compose up --build -d`，再从源码启动界面。仅在他人无法访问的服务器上设置 `LOCAL_SINGLE_USER_MODE=true`。"
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "硬件要求",
        items: [
          "**安装包：** macOS 13 及以上、Windows、Linux。",
          "**源码部署：** Docker Desktop、Python 3.12、Node.js 18 至 22。",
          "**本地模型：** 内存和显卡需求取决于模型和运行环境；查阅的页面没有给出 Eigent 专属数值。"
        ]
      },
      localModels: {
        id: "local-models",
        title: "本地模型支持",
        items: [
          "**运行环境：** Ollama、vLLM、SGLang、LM Studio、llama.cpp，以 OpenAI 兼容服务器方式接入。",
          "**网页搜索：** 本地模型不附带搜索密钥，需要自行添加。",
          "**完全离线：** [后端指南](https://github.com/eigent-ai/eigent/blob/main/server/README_EN.md)建议只用本地模型和本地 MCP 服务器，不配置任何外部服务商。"
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使用示例",
        items: [
          "**了解项目：** `Explore this folder and tell me what this project is about.`",
          "**基于文件产出内容：** 让它根据文件夹生成任务计划或落地页。",
          "**在终端中：** `eigent run \"...\" --space .` 可执行任务，应用关闭时也可以。",
          "**周期性工作：** 定时执行任务，或用 Webhook 触发（需要服务器有公网地址）。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        items: [
          "**以为本地模型也能直接网页搜索。** 需要自己的 Google 密钥和搜索引擎 ID。",
          "**同一账号的两台电脑版本不一。** [1.0.15 版本说明](https://github.com/eigent-ai/eigent/releases)要求更新所有登录过的电脑。",
          "**长期停留在旧版本。** 版本说明称 1.0.14 换用了带安全修复的新版 Electron。",
          "**源码部署时 `secret_key` 过短。** 至少需 32 个字符，否则 API 无法启动。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "竞品与替代方案",
        columns: [
          "工具",
          "平台",
          "许可证",
          "主要区别"
        ],
        rows: [
          {
            "工具": "[OpenWork](/zh/power-local-llm/openwork-review)",
            "平台": "macOS, Windows, Linux",
            "许可证": "MIT + EE",
            "主要区别": "含企业许可证目录的桌面智能体应用"
          },
          {
            "工具": "[Goose](/zh/power-local-llm/goose-review)",
            "平台": "macOS, Windows, Linux",
            "许可证": "Apache-2.0",
            "主要区别": "带桌面应用和命令行的开源智能体"
          }
        ],
        note: "最新条款请查阅各项目页面。"
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "Eigent 免费吗？",
            a: "价格页面称使用自有 API 密钥或本地模型免费，模型服务商可能另行收费。"
          },
          {
            q: "本地部署也要登录吗？",
            a: "本地服务器有自己的邮箱和密码注册，保存在本地数据库中，并非云账号。"
          },
          {
            q: "私人电脑上能用应用触发器吗？",
            a: "部署指南称，外部服务的触发需要服务器有公网地址。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: "如果想要带浏览器和终端、模型可选的智能体，Eigent 值得了解。下载版应用从账号开始；若不接受，请准备用 Docker 从源代码部署。对设为始终允许的操作要留意，1.0.12 版说明称应用内暂时无法查看这些规则。"
      },
      sources: {
        id: "sources",
        title: "来源",
        items: [
          "[README](https://github.com/eigent-ai/eigent)：功能与安装",
          "[Local backend](https://github.com/eigent-ai/eigent/blob/main/server/README_EN.md)：本地服务器",
          "[Quick start](https://www.eigent.ai/docs/quick-start)：入门与登录",
          "[Self-host model](https://www.eigent.ai/docs/local-model)：本地模型",
          "[Pricing](https://www.eigent.ai/pricing)：价格方案",
          "[Privacy](https://www.eigent.ai/privacy-policy)：数据处理",
          "[Terms](https://www.eigent.ai/terms-of-use)：适用法律",
          "[Releases](https://github.com/eigent-ai/eigent/releases)：1.0.15 版本"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
          "[OpenWork](/zh/power-local-llm/openwork-review)：桌面智能体应用。",
          "[Goose](/zh/power-local-llm/goose-review)：开源智能体。",
          "[本地 AI 软件目录](/zh/directory) — 更多本地 AI 工具。"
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
    title: "مراجعة Eigent: فريق وكلاء ذكاء اصطناعي بنماذج محلية",
    seoTitle: "مراجعة Eigent: فريق وكلاء ذكاء اصطناعي بنماذج محلية",
    intro: "Eigent مساحة عمل مكتبية مفتوحة المصدر من Eigent UK Ltd يعمل فيها وكيل ذكاء اصطناعي أو فريق وكلاء على الملفات والمتصفح والطرفية، وتقوم على إطار CAMEL-AI.",
    metaDescription: "Eigent مساحة عمل مفتوحة المصدر لوكيل واحد أو فريق وكلاء مع دعم النماذج المحلية. الإعداد وتسجيل الدخول والخطط والأذونات والحدود.",
    twitterDescription: "Eigent مساحة عمل مفتوحة المصدر لوكيل واحد أو فريق وكلاء مع دعم النماذج المحلية. الإعداد وتسجيل الدخول والخطط والأذونات والحدود.",
    audience: "من يريد أن يعمل الوكلاء على ملفاته بنماذج محلية أو مفاتيحه الخاصة ومعرفة ما يتطلب حسابًا.",
    readTime: "4 دقائق للقراءة",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "مراجعة eigent",
    targetKeywords: [
      "مراجعة eigent",
      "eigent نموذج محلي",
      "eigent ollama",
      "بديل eigent",
      "أسعار eigent"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "macOS",
      "Windows",
      "Linux"
    ],
    leadAnswerBlock: "**يشغّل Eigent وكيل ذكاء اصطناعي واحداً أو فريقاً من الوكلاء داخل مجلدك ومتصفحك وطرفيتك، ويمكنه استخدام نماذج محلية عبر Ollama أو vLLM أو SGLang أو LM Studio أو llama.cpp، وفق [الوثائق](https://www.eigent.ai/docs/local-model).** قبل التثبيت: يقول [دليل البدء السريع](https://www.eigent.ai/docs/quick-start) إن عليك تسجيل الدخول بعد فتح تطبيق سطح المكتب، أما الإعداد دون حساب سحابي فيُبنى من الشيفرة المصدرية.",
    quickAnswerTop: {
      ar: {
        question: "هل يعمل Eigent مع نموذج محلي؟",
        answer: "نعم بحسب التوثيق: يتصل بـ Ollama أو vLLM أو SGLang أو LM Studio أو llama.cpp. ويحتاج البحث على الويب حينها إلى مفتاح Google الخاص بك ومعرّف محرك البحث.",
        bullets: [
          "الإصدار 1.0.15 بتاريخ 31 ديسمبر 2026.",
          "مثبّتات لأنظمة macOS وWindows وLinux.",
          "مجاني مع مفاتيحك أو النماذج المحلية."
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
        label: "قبل تثبيت Eigent",
        anchor: "before-you-install"
      },
      {
        label: "ما هو Eigent؟",
        anchor: "what-is-eigent"
      },
      {
        label: "طريقة الحصول عليه",
        anchor: "get-it"
      },
      {
        label: "ما يمكن أن يفعله Eigent",
        anchor: "key-features"
      },
      {
        label: "تدفق البيانات والخصوصية",
        anchor: "privacy"
      },
      {
        label: "طريقة إعداد Eigent",
        anchor: "setup"
      },
      {
        label: "متطلبات العتاد",
        anchor: "hardware-requirements"
      },
      {
        label: "دعم النماذج المحلية",
        anchor: "local-models"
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
            text: "يمنح Eigent وكلاء الذكاء الاصطناعي مكانًا للتخطيط وتنفيذ المهام في مجلداتك ومتصفحك وطرفيتك."
          },
          {
            type: "plain-terms",
            text: "تصف العمل فيتقاسمه وكيل أو أكثر، وتوافق أنت على الإجراءات المطلوبة."
          }
        ],
        items: [
          "الصيانة: صدر الإصدار 1.0.15 على GitHub في 31 ديسمبر 2026.",
          "الأشكال: تطبيق سطح مكتب وأداة سطر أوامر.",
          "الخطط المدفوعة: تضيف Plus وPro رصيدًا شهريًا للنماذج المستضافة.",
          "الشركة: Eigent UK Ltd، وتنص الشروط على قانون إنجلترا وويلز."
        ],
        callouts: [
          {
            type: "note",
            text: "تستند المراجعة إلى المستودع والتوثيق والسياسات كما قُرئت في 25 ديسمبر 2026 و1 يناير 2027. لم تثبّت PromptQuorum أداة Eigent ولم تختبرها."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "قبل تثبيت Eigent",
        content: "**قرر أولًا أي طريقتي التشغيل تريد.**",
        items: [
          "الحساب: يقول [دليل البدء](https://www.eigent.ai/docs/quick-start) افتح التطبيق المنزّل وسجّل الدخول إلى حسابك.",
          "دون حساب سحابي: يوصي [README](https://github.com/eigent-ai/eigent) بالنشر المحلي، أي تشغيل الخادم عبر Docker وبدء الواجهة من المصدر.",
          "البحث على الويب: مع نموذج محلي تضيف مفتاح Google API ومعرّف محرك البحث بنفسك.",
          "الأذونات: تقول ملاحظات 1.0.12 إنه لا توجد بعد شاشة لمراجعة قواعد **Always allow** أو حذفها.",
          "البديل: [OpenWork](/ar/power-local-llm/openwork-review) تطبيق وكلاء آخر للمقارنة."
        ]
      },
      overview: {
        id: "what-is-eigent",
        title: "ما هو Eigent؟",
        content: [
          "**يشغّل Eigent وكيلًا واحدًا أو فريقًا من الوكلاء على المهمة نفسها.** ويضم متصفحًا وطرفية ويدعم أدوات MCP والمهارات، ويمكن بدء المهام بجدول أو عبر Webhook.",
          "وتنفذ أداة سطر الأوامر المهام من الطرفية حتى والتطبيق مغلق."
        ]
      },
      getIt: {
        id: "get-it",
        itemHeadings: true,
        title: "طريقة الحصول عليه",
        content: [
          "**المثبّتات هي الطريق الأقصر، أما النشر المحلي فيحتاج إلى أدوات مطوّرين.**"
        ],
        columns: [
          "الخيار",
          "التفاصيل"
        ],
        rows: [
          {
            "الخيار": "المثبّتات",
            "التفاصيل": "[Releases](https://github.com/eigent-ai/eigent/releases): macOS (Apple silicon وIntel) وWindows وLinux AppImage، وmacOS 13 أو أحدث (على macOS 11 أو 12 يبقى Eigent على الإصدار 1.0.13)"
          },
          {
            "الخيار": "النشر المحلي",
            "التفاصيل": "Docker Desktop وPython 3.12 وNode.js من 18 إلى 22 ([الدليل](https://github.com/eigent-ai/eigent/blob/main/server/README_EN.md))"
          },
          {
            "الخيار": "سطر الأوامر",
            "التفاصيل": "`~/.eigent/bin/eigent install-path` ثم `eigent run \"...\" --space .`"
          },
          {
            "الخيار": "السعر",
            "التفاصيل": "مجاني مع مفاتيحك أو النماذج المحلية؛ Plus بـ $19.99 شهريًا وPro بـ $99.99 شهريًا ([الأسعار](https://www.eigent.ai/pricing))"
          },
          {
            "الخيار": "الموقع",
            "التفاصيل": "[eigent.ai](https://www.eigent.ai)"
          },
          {
            "الخيار": "سياسة الخصوصية",
            "التفاصيل": "[eigent.ai/privacy-policy](https://www.eigent.ai/privacy-policy)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "التفاصيل": "[GitHub](https://github.com/eigent-ai/eigent)"
          }
        ],
        note: "تعرض صفحة الأسعار تجربة 7 أيام للخطط المدفوعة، وتتجدد تلقائيًا."
      },
      features: {
        id: "key-features",
        title: "ما يمكن أن يفعله Eigent",
        items: [
          "**وضعان.** وكيل واحد أو فريق وكلاء.",
          "**نماذج محلية.** Ollama وvLLM وSGLang وLM Studio وllama.cpp.",
          "**الأدوات.** موصلات MCP والمهارات والمتصفح والطرفية.",
          "**الأتمتة.** مهام مجدولة أو يطلقها Webhook.",
          "**الأذونات.** يمكن السماح بالإجراء مرة أو دائمًا."
        ]
      },
      privacy: {
        id: "privacy",
        title: "تدفق البيانات والخصوصية",
        content: [
          "**تقول الشركة إن بيانات الحساب والإعدادات وسجل المحادثات تبقى في النشر المحلي داخل قاعدة بيانات على جهازك.** وتظل الطلبات تذهب إلى أي نموذج سحابي أو خادم MCP بعيد تضبطه.",
          "وتصف [سياسة الخصوصية](https://www.eigent.ai/privacy-policy) أيضًا ميزة اختيارية للإبلاغ عن الأخطاء في البرنامج المحلي يشغّلها المسؤول أو يوقفها."
        ],
        callouts: [
          {
            type: "note",
            text: "هذه تصريحات الشركة."
          }
        ]
      },
      setup: {
        id: "setup",
        title: "طريقة إعداد Eigent",
        numberedItems: [
          "نزّل مثبّت macOS (Apple Silicon أو Intel) أو Windows أو Linux ‏(AppImage) من [الإصدارات](https://github.com/eigent-ai/eigent/releases).",
          "افتح التطبيق وسجّل الدخول إلى حسابك.",
          "أنشئ Space واربط المجلد المحلي الذي تريد أن يعمل فيه الوكلاء.",
          "من Settings ثم Models اختر «Add model»، وحدد المشغّل (مثل Ollama) وتحقق من عنوان API وحدّث القائمة ثم احفظ.",
          "بحث ويب اختياري مع النماذج المحلية: Settings ثم Connectors ثم Web search بمفتاح Google API ومعرّف محرك البحث الخاصين بك.",
          "ابدأ جلسة بمهمة أولى مثل `Explore this folder and tell me what this project is about.`",
          "دون حساب سحابي: اتبع [دليل الخادم المحلي](https://github.com/eigent-ai/eigent/blob/main/server/README_EN.md) (‏Docker Desktop وPython 3.12 وNode من 18 إلى 22)، واضبط `secret_key` خاصاً بك في `.env`، وشغّل `docker-compose up --build -d` ثم الواجهة من الشيفرة. لا تفعّل `LOCAL_SINGLE_USER_MODE=true` إلا على خادم لا يصل إليه غيرك."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "متطلبات العتاد",
        items: [
          "**المثبّتات:** ‏macOS 13 أو أحدث، وWindows، وLinux.",
          "**من الشيفرة:** ‏Docker Desktop وPython 3.12 وNode.js من 18 إلى 22.",
          "**النماذج المحلية:** تتوقف الذاكرة وبطاقة الرسوميات على النموذج والمشغّل؛ ولا تذكر الصفحات التي قرأناها رقماً خاصاً بـEigent."
        ]
      },
      localModels: {
        id: "local-models",
        title: "دعم النماذج المحلية",
        items: [
          "**المشغّلات:** ‏Ollama وvLLM وSGLang وLM Studio وllama.cpp، موصولة كخادم متوافق مع OpenAI.",
          "**بحث الويب:** لا يأتي مفتاح مع النماذج المحلية، فأضف مفتاحك.",
          "**دون اتصال تماماً:** يقول [دليل الخادم](https://github.com/eigent-ai/eigent/blob/main/server/README_EN.md) إن عليك استخدام نماذج وخوادم MCP محلية فقط دون إعداد أي مزود خارجي."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "أمثلة على الاستخدام",
        items: [
          "**فهم مشروع:** `Explore this folder and tell me what this project is about.`",
          "**إنتاج عمل من الملفات:** اطلب خطة مهام أو صفحة هبوط انطلاقاً من المجلد.",
          "**من الطرفية:** ينفّذ `eigent run \"...\" --space .` مهمة حتى والتطبيق مغلق.",
          "**عمل متكرر:** جدولة مهمة أو تشغيلها عبر webhook (يتطلب عنواناً عاماً للخادم)."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        items: [
          "**توقع بحث الويب مع نموذج محلي.** يلزمه مفتاح Google ومعرّف محرك البحث الخاصان بك.",
          "**خلط الإصدارات على جهازين بحساب واحد.** تطلب [ملاحظات 1.0.15](https://github.com/eigent-ai/eigent/releases) تحديث كل جهاز تسجّل الدخول منه.",
          "**البقاء على إصدار قديم.** تقول ملاحظات الإصدار إن 1.0.14 انتقل إلى Electron أحدث بإصلاحات أمنية.",
          "**`secret_key` قصير عند البناء من الشيفرة.** يجب ألا يقل عن 32 حرفاً وإلا لا تبدأ الواجهة البرمجية."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "المنافسون والبدائل",
        columns: [
          "الأداة",
          "المنصات",
          "الترخيص",
          "الفرق الأساسي"
        ],
        rows: [
          {
            "الأداة": "[OpenWork](/ar/power-local-llm/openwork-review)",
            "المنصات": "macOS, Windows, Linux",
            "الترخيص": "MIT + EE",
            "الفرق الأساسي": "تطبيق وكلاء يضم مجلدًا بترخيص للمؤسسات"
          },
          {
            "الأداة": "[Goose](/ar/power-local-llm/goose-review)",
            "المنصات": "macOS, Windows, Linux",
            "الترخيص": "Apache-2.0",
            "الفرق الأساسي": "وكيل مفتوح المصدر بتطبيق وسطر أوامر"
          }
        ],
        note: "راجع الشروط الحالية في صفحة كل مشروع."
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل Eigent مجاني؟",
            a: "مع مفاتيح API الخاصة بك أو النماذج المحلية نعم بحسب صفحة الأسعار، وقد يحاسبك مزود النموذج على حدة."
          },
          {
            q: "هل يتطلب النشر المحلي تسجيل دخول؟",
            a: "للخادم المحلي تسجيل خاص بالبريد وكلمة المرور يُحفظ في قاعدته المحلية، وليس حسابًا سحابيًا."
          },
          {
            q: "هل تعمل المشغلات على حاسوب خاص؟",
            a: "يقول دليل النشر إن مشغلات الخدمات الخارجية تحتاج إلى عنوان عام للخادم."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: "يستحق Eigent النظر لمن يريد وكلاء بمتصفح وطرفية واختيار النموذج. التطبيق المنزّل يبدأ بحساب، فإن لم يناسبك ذلك فخطط للتشغيل من المصدر مع Docker. وانتبه للأذونات الدائمة لأن ملاحظات 1.0.12 تقول إنها لا تُراجع داخل التطبيق بعد."
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[README](https://github.com/eigent-ai/eigent) — الميزات والإعداد",
          "[Local backend](https://github.com/eigent-ai/eigent/blob/main/server/README_EN.md) — الخادم المحلي",
          "[Quick start](https://www.eigent.ai/docs/quick-start) — الخطوات الأولى وتسجيل الدخول",
          "[Self-host model](https://www.eigent.ai/docs/local-model) — النماذج المحلية",
          "[Pricing](https://www.eigent.ai/pricing) — الخطط",
          "[Privacy](https://www.eigent.ai/privacy-policy) — معالجة البيانات",
          "[Terms](https://www.eigent.ai/terms-of-use) — القانون الحاكم",
          "[Releases](https://github.com/eigent-ai/eigent/releases) — الإصدار 1.0.15"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[OpenWork](/ar/power-local-llm/openwork-review) — تطبيق وكلاء لسطح المكتب.",
          "[Goose](/ar/power-local-llm/goose-review) — وكيل مفتوح المصدر.",
          "[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory) — المزيد من أدوات الذكاء الاصطناعي المحلي."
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
    title: "Eigent 리뷰: 로컬 모델을 쓰는 AI 에이전트 팀",
    seoTitle: "Eigent 리뷰: 로컬 모델을 쓰는 AI 에이전트 팀",
    intro: "Eigent는 Eigent UK Ltd의 오픈소스 데스크톱 작업 공간으로, AI 에이전트 하나 또는 여러 에이전트가 파일, 브라우저, 터미널을 사용해 일합니다. CAMEL-AI 프레임워크를 기반으로 합니다.",
    metaDescription: "Eigent는 에이전트 하나나 팀으로 쓰는 오픈 소스 작업 공간으로 로컬 모델을 지원합니다. 설치, 로그인, 요금, 권한, 한계.",
    twitterDescription: "Eigent는 에이전트 하나나 팀으로 쓰는 오픈 소스 작업 공간으로 로컬 모델을 지원합니다. 설치, 로그인, 요금, 권한, 한계.",
    audience: "내 파일을 로컬 모델이나 자신의 키로 에이전트에게 맡기고 싶고 무엇에 계정이 필요한지 알고 싶은 사람.",
    readTime: "4분 읽기",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "eigent 리뷰",
    targetKeywords: [
      "eigent 리뷰",
      "eigent 로컬 모델",
      "eigent ollama",
      "eigent 대안",
      "eigent 가격"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "macOS",
      "Windows",
      "Linux"
    ],
    leadAnswerBlock: "**Eigent는 AI 에이전트 하나 또는 팀이 내 폴더, 브라우저, 터미널에서 일하게 하며, [문서](https://www.eigent.ai/docs/local-model)에 따르면 Ollama, vLLM, SGLang, LM Studio, llama.cpp의 로컬 모델을 쓸 수 있습니다.** 설치 전에 확인할 점: [빠른 시작](https://www.eigent.ai/docs/quick-start)은 데스크톱 앱을 연 뒤 로그인하라고 안내하며, 클라우드 계정 없는 구성은 소스에서 빌드해야 합니다.",
    quickAnswerTop: {
      ko: {
        question: "Eigent는 로컬 모델로 실행됩니까?",
        answer: "문서에 따르면 Ollama, vLLM, SGLang, LM Studio, llama.cpp에 연결할 수 있습니다. 이 경우 웹 검색에는 자신의 Google 키와 검색 엔진 ID가 필요합니다.",
        bullets: [
          "버전 1.0.15, 2026년 12월 31일 출시.",
          "macOS, Windows, Linux 설치 파일.",
          "자신의 키나 로컬 모델은 무료."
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
        label: "Eigent 설치 전에 확인할 것",
        anchor: "before-you-install"
      },
      {
        label: "Eigent이란",
        anchor: "what-is-eigent"
      },
      {
        label: "받는 방법",
        anchor: "get-it"
      },
      {
        label: "Eigent로 할 수 있는 일",
        anchor: "key-features"
      },
      {
        label: "데이터 흐름과 개인정보",
        anchor: "privacy"
      },
      {
        label: "Eigent 설정 방법",
        anchor: "setup"
      },
      {
        label: "하드웨어 요구 사항",
        anchor: "hardware-requirements"
      },
      {
        label: "로컬 모델 지원",
        anchor: "local-models"
      },
      {
        label: "사용 예시",
        anchor: "usage-examples"
      },
      {
        label: "자주 하는 실수",
        anchor: "common-mistakes"
      },
      {
        label: "경쟁 도구와 대안",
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
            text: "Eigent는 AI 에이전트가 폴더, 브라우저, 터미널에서 작업을 계획하고 실행하는 공간입니다."
          },
          {
            type: "plain-terms",
            text: "할 일을 설명하면 에이전트 하나 또는 여럿이 나눠 맡고, 요청한 동작은 사용자가 승인합니다."
          }
        ],
        items: [
          "유지 관리: 1.0.15 버전이 2026년 12월 31일 GitHub에 공개됐습니다.",
          "형태: 데스크톱 앱과 명령줄 도구.",
          "유료 요금제: Plus와 Pro는 호스팅 모델용 월간 크레딧을 더합니다.",
          "개발사: Eigent UK Ltd이며 약관은 잉글랜드 및 웨일스 법을 적용합니다."
        ],
        callouts: [
          {
            type: "note",
            text: "이 리뷰는 2026년 12월 25일과 2027년 1월 1일에 확인한 저장소, 문서, 정책 문서를 바탕으로 합니다. PromptQuorum은 Eigent를 설치하거나 시험하지 않았습니다."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Eigent 설치 전에 확인할 것",
        content: "**먼저 두 가지 구성 중 어느 것을 쓸지 정하십시오.**",
        items: [
          "계정: [빠른 시작](https://www.eigent.ai/docs/quick-start)은 내려받은 앱을 열고 계정에 로그인하라고 안내합니다.",
          "클라우드 계정 없이: [README](https://github.com/eigent-ai/eigent)는 Docker로 백엔드를 실행하고 화면을 소스에서 띄우는 로컬 배포를 권장합니다.",
          "웹 검색: 로컬 모델을 쓰면 Google API 키와 검색 엔진 ID를 직접 넣어야 합니다.",
          "권한: 1.0.12 릴리스 노트는 **Always allow** 규칙을 확인하거나 삭제하는 화면이 아직 없다고 밝힙니다.",
          "대안: 비교해 볼 다른 에이전트 앱으로 [OpenWork](/ko/power-local-llm/openwork-review)가 있습니다."
        ]
      },
      overview: {
        id: "what-is-eigent",
        title: "Eigent이란",
        content: [
          "**Eigent는 단일 에이전트 또는 여러 에이전트 팀이 한 작업을 처리합니다.** 브라우저와 터미널을 내장하고 MCP 도구와 스킬을 지원하며, 일정이나 Webhook으로 작업을 시작할 수 있습니다.",
          "명령줄 도구로는 앱을 닫아도 터미널에서 작업을 실행할 수 있습니다."
        ]
      },
      getIt: {
        id: "get-it",
        itemHeadings: true,
        title: "받는 방법",
        content: [
          "**설치 파일이 빠른 길이고, 로컬 배포에는 개발 도구가 필요합니다.**"
        ],
        columns: [
          "항목",
          "내용"
        ],
        rows: [
          {
            "항목": "설치 파일",
            "내용": "[Releases](https://github.com/eigent-ai/eigent/releases): macOS(Apple silicon·Intel), Windows, Linux AppImage. macOS 13 이상(macOS 11·12에서는 Eigent가 1.0.13에 머뭅니다)"
          },
          {
            "항목": "로컬 배포",
            "내용": "Docker Desktop, Python 3.12, Node.js 18~22 ([안내](https://github.com/eigent-ai/eigent/blob/main/server/README_EN.md))"
          },
          {
            "항목": "명령줄",
            "내용": "`~/.eigent/bin/eigent install-path` 후 `eigent run \"...\" --space .`"
          },
          {
            "항목": "가격",
            "내용": "자신의 키나 로컬 모델은 무료. Plus 월 $19.99, Pro 월 $99.99 ([요금](https://www.eigent.ai/pricing))"
          },
          {
            "항목": "웹사이트",
            "내용": "[eigent.ai](https://www.eigent.ai)"
          },
          {
            "항목": "개인정보 처리방침",
            "내용": "[eigent.ai/privacy-policy](https://www.eigent.ai/privacy-policy)"
          },
          {
            "항목": "소스 코드",
            "내용": "[GitHub](https://github.com/eigent-ai/eigent)"
          }
        ],
        note: "요금 페이지는 유료 요금제에 7일 체험을 제공하며 자동 갱신된다고 안내합니다. 가격은 미국 달러 기준이며, 한국에서의 가격은 판매처와 세금에 따라 다를 수 있습니다."
      },
      features: {
        id: "key-features",
        title: "Eigent로 할 수 있는 일",
        items: [
          "**두 가지 모드.** 단일 에이전트 또는 팀.",
          "**로컬 모델.** Ollama, vLLM, SGLang, LM Studio, llama.cpp.",
          "**도구.** MCP 커넥터, 스킬, 브라우저, 터미널.",
          "**자동화.** 예약 작업과 Webhook 실행.",
          "**권한.** 동작을 한 번만 또는 항상 허용할 수 있습니다."
        ]
      },
      privacy: {
        id: "privacy",
        title: "데이터 흐름과 개인정보",
        content: [
          "**개발사는 로컬 배포에서 계정 정보, 설정, 대화 기록이 내 컴퓨터의 데이터베이스에 남는다고 밝힙니다.** 설정한 클라우드 모델이나 원격 MCP 서버로의 요청은 그대로 전송됩니다.",
          "[개인정보 처리방침](https://www.eigent.ai/privacy-policy)은 로컬 소프트웨어의 선택적 오류 보고 기능을 관리자가 켜고 끌 수 있다고도 설명합니다."
        ],
        callouts: [
          {
            type: "note",
            text: "개발사의 설명입니다."
          }
        ]
      },
      setup: {
        id: "setup",
        title: "Eigent 설정 방법",
        numberedItems: [
          "[releases](https://github.com/eigent-ai/eigent/releases)에서 macOS(Apple Silicon·Intel), Windows, Linux(AppImage) 설치 파일을 받습니다.",
          "앱을 열고 계정에 로그인합니다.",
          "Space를 만들고 에이전트가 작업할 로컬 폴더를 연결합니다.",
          "Settings의 Models에서 ‘Add model’을 눌러 실행 환경(예: Ollama)을 고르고 API 주소를 확인한 뒤 목록을 새로 고쳐 저장합니다.",
          "로컬 모델의 웹 검색(선택): Settings, Connectors, Web search에 본인 Google API 키와 검색 엔진 ID를 넣습니다.",
          "세션을 시작하고 첫 작업으로 `Explore this folder and tell me what this project is about.` 같은 요청을 합니다.",
          "클라우드 계정 없이 쓰려면 [로컬 백엔드 안내](https://github.com/eigent-ai/eigent/blob/main/server/README_EN.md)(Docker Desktop, Python 3.12, Node 18~22)에 따라 `.env`에 자체 `secret_key`를 설정하고 `docker-compose up --build -d`를 실행한 뒤 소스에서 화면을 띄웁니다. `LOCAL_SINGLE_USER_MODE=true`는 다른 사람이 접속할 수 없는 서버에서만 켭니다."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "하드웨어 요구 사항",
        items: [
          "**설치 파일:** macOS 13 이상, Windows, Linux.",
          "**소스 구성:** Docker Desktop, Python 3.12, Node.js 18~22.",
          "**로컬 모델:** 필요한 RAM과 GPU는 모델과 실행 환경에 따라 다릅니다. 확인한 페이지에는 Eigent 자체 수치가 없습니다."
        ]
      },
      localModels: {
        id: "local-models",
        title: "로컬 모델 지원",
        items: [
          "**실행 환경:** Ollama, vLLM, SGLang, LM Studio, llama.cpp를 OpenAI 호환 서버로 연결합니다.",
          "**웹 검색:** 로컬 모델에는 검색 키가 딸려 있지 않으므로 직접 추가합니다.",
          "**완전 오프라인:** [백엔드 안내](https://github.com/eigent-ai/eigent/blob/main/server/README_EN.md)는 로컬 모델과 로컬 MCP 서버만 쓰고 외부 제공자를 설정하지 말라고 합니다."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "사용 예시",
        items: [
          "**프로젝트 파악:** `Explore this folder and tell me what this project is about.`",
          "**파일로 결과물 만들기:** 폴더를 바탕으로 작업 계획이나 랜딩 페이지를 요청합니다.",
          "**터미널에서:** `eigent run \"...\" --space .`는 앱이 닫혀 있어도 작업을 실행합니다.",
          "**반복 작업:** 작업을 예약하거나 웹훅으로 실행합니다(서버의 공개 주소 필요)."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "자주 하는 실수",
        items: [
          "**로컬 모델로 웹 검색이 될 것으로 기대.** 본인의 Google 키와 검색 엔진 ID가 필요합니다.",
          "**한 계정을 쓰는 두 컴퓨터의 버전 혼용.** [1.0.15 릴리스 노트](https://github.com/eigent-ai/eigent/releases)는 로그인한 모든 컴퓨터를 업데이트하라고 합니다.",
          "**옛 버전 유지.** 릴리스 노트에 따르면 1.0.14부터 보안 수정이 담긴 새 Electron을 씁니다.",
          "**소스 구성에서 짧은 `secret_key`.** 32자 이상이어야 API가 시작됩니다."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "경쟁 도구와 대안",
        columns: [
          "도구",
          "플랫폼",
          "라이선스",
          "주요 차이"
        ],
        rows: [
          {
            "도구": "[OpenWork](/ko/power-local-llm/openwork-review)",
            "플랫폼": "macOS, Windows, Linux",
            "라이선스": "MIT + EE",
            "주요 차이": "기업용 라이선스 폴더가 있는 에이전트 앱"
          },
          {
            "도구": "[Goose](/ko/power-local-llm/goose-review)",
            "플랫폼": "macOS, Windows, Linux",
            "라이선스": "Apache-2.0",
            "주요 차이": "앱과 명령줄을 갖춘 오픈소스 에이전트"
          }
        ],
        note: "최신 조건은 각 프로젝트 페이지에서 확인하세요."
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "Eigent는 무료입니까?",
            a: "요금 페이지에 따르면 자신의 API 키나 로컬 모델은 무료입니다. 모델 업체 요금은 별도일 수 있습니다."
          },
          {
            q: "로컬 배포에도 로그인이 있습니까?",
            a: "로컬 서버 자체의 이메일·비밀번호 가입이 있고 로컬 데이터베이스에 저장됩니다. 클라우드 계정은 아닙니다."
          },
          {
            q: "개인 컴퓨터에서 앱 트리거를 쓸 수 있습니까?",
            a: "배포 안내에 따르면 외부 서비스의 트리거에는 공개된 서버 주소가 필요합니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "결론",
        content: "Eigent는 브라우저와 터미널을 쓰는 에이전트와 모델 선택을 원하는 사람이 살펴볼 만합니다. 내려받는 앱은 계정부터 시작하므로 원치 않으면 Docker를 쓰는 소스 구성을 준비하십시오. 1.0.12 릴리스 노트에 따르면 항상 허용 규칙은 앱에서 아직 확인할 수 없으니 주의가 필요합니다."
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[README](https://github.com/eigent-ai/eigent) — 기능과 설치",
          "[Local backend](https://github.com/eigent-ai/eigent/blob/main/server/README_EN.md) — 로컬 서버",
          "[Quick start](https://www.eigent.ai/docs/quick-start) — 첫 단계와 로그인",
          "[Self-host model](https://www.eigent.ai/docs/local-model) — 로컬 모델",
          "[Pricing](https://www.eigent.ai/pricing) — 요금제",
          "[Privacy](https://www.eigent.ai/privacy-policy) — 데이터 처리",
          "[Terms](https://www.eigent.ai/terms-of-use) — 준거법",
          "[Releases](https://github.com/eigent-ai/eigent/releases) — 버전 1.0.15"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "관련 글",
        items: [
          "[OpenWork](/ko/power-local-llm/openwork-review) — 데스크톱 에이전트 앱.",
          "[Goose](/ko/power-local-llm/goose-review) — 오픈소스 에이전트.",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  }
}
