// Mastra Review
// Slug: mastra-review
// Sources read 2026-12-25, no hands-on testing: mastra.ai (docs: studio auth, license, models, Ollama provider, CLI reference; pricing, terms, privacy, about),
// github.com/mastra-ai/mastra (README, LICENSE.md, release @mastra/core@1.91.0, advisory GHSA-8982-g8xm-3x5h, issue 28890). Pricing is vendor-billed USD SaaS.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: "https://mastra.ai",
    nugget: {
      angle: "TypeScript agents with a browser Studio that runs workflows step by step and can call local models",
      fact: "The Studio documentation says you can chat with agents, run workflows step by step and run tools on their own; the models page documents local servers through an OpenAI-compatible API.",
      sourceUrl: "https://mastra.ai/docs/studio/overview",
      readDate: "2027-01-01"
    },
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Local AI Agents & Tool Use",
    title: "Mastra Review: TypeScript Agent Framework for Local Models",
    seoTitle: "Mastra Review: TypeScript Agent Framework for Local Models",
    intro: "[Mastra](https://mastra.ai) is a TypeScript framework for building AI agents and workflows, with a browser interface called Studio. It can use local models through LM Studio, Ollama or another OpenAI-compatible server. The reviewed release is @mastra/core 1.91.0 of 18 December 2026.",
    metaDescription: "Mastra is a TypeScript framework for agents, workflows and memory that can call local models, with a Studio interface and API routes. Setup and limits.",
    twitterDescription: "Mastra is a TypeScript framework for agents, workflows and memory that can call local models, with a Studio interface and API routes. Setup and limits.",
    audience: "TypeScript developers who build agents and want to run models on their own hardware or a provider of their choice.",
    readTime: "5 min read",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "mastra review",
    targetKeywords: [
      "mastra review",
      "mastra",
      "mastra ollama",
      "mastra local models",
      "mastra telemetry",
      "mastra license"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Mastra is a TypeScript framework for agents, workflows and memory that can call local models, with a Studio browser interface to chat with agents and run workflows step by step, per its [documentation](https://mastra.ai/docs/studio/overview).** **Studio and the API routes are open until you set up authentication, so add it before others can reach the server.**",
    quickAnswerTop: {
      en: {
        question: "Can Mastra run with local models?",
        answer: "Yes. The documentation recommends LM Studio and accepts any OpenAI-compatible endpoint. Ollama works through a separate AI SDK provider package. The quickstart otherwise points new projects to cloud providers.",
        bullets: [
          "Core is Apache 2.0; enterprise features have their own license.",
          "Needs Node.js 22.13 or newer.",
          "Telemetry is on by default and can be switched off.",
          "Latest release reviewed: 1.91.0, dated 18 December 2026."
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "Quick Answer",
        anchor: "quick-answer"
      },
      {
        label: "Before You Install Mastra",
        anchor: "before-you-install"
      },
      {
        label: "What Is Mastra?",
        anchor: "what-is-mastra"
      },
      {
        label: "Get It",
        anchor: "get-it"
      },
      {
        label: "How to Set Up Mastra",
        anchor: "setup"
      },
      {
        label: "What You Need",
        anchor: "requirements"
      },
      {
        label: "Local Model Support",
        anchor: "local-models"
      },
      {
        label: "Features",
        anchor: "key-features"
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
        label: "Data Flow and Privacy",
        anchor: "privacy"
      },
      {
        label: "Who Should Use It",
        anchor: "who-should-use"
      },
      {
        label: "Limits to Know",
        anchor: "who-should-not-use"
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
            text: "Mastra is an open-source TypeScript framework for building agents, with optional paid hosting."
          },
          {
            type: "plain-terms",
            text: "You write agents and workflows in TypeScript, try them in a browser interface and connect them to a local or cloud model."
          }
        ],
        items: [
          "Price: the framework is free; the hosted platform starts at 0 dollars a month.",
          "Access: no login until you configure authentication.",
          "Telemetry: on by default; MASTRA_TELEMETRY_DISABLED turns it off.",
          "License: Apache 2.0 except the ee directories, which are source-available.",
          "Maintenance: release 1.91.0 is dated 18 December 2026."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum has not hands-on tested Mastra. This review rests on the documentation, the repository and public advisories."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Before You Install Mastra",
        content: "**Plan authentication and telemetry before you put a Mastra server on a network.**",
        items: [
          "Worth knowing first: without authentication, Studio and all API routes are publicly accessible, per the [documentation](https://mastra.ai/docs/studio/auth). Studio deployed on Mastra’s own platform gets a platform login by default.",
          "Known limit: a login configured only for Studio does not protect the API, the same page warns.",
          "Be careful: a high-severity [advisory](https://github.com/mastra-ai/mastra/security/advisories/GHSA-8982-g8xm-3x5h) of 12 October 2026 covers older server and deployer versions; update before exposing a server.",
          "Alternatives: [LangGraph](/power-local-llm/langgraph-review), [CrewAI](/power-local-llm/crewai-review) or [Pydantic AI](/power-local-llm/pydantic-ai-review)."
        ],
        note: "Documents and public advisories read on 25 December 2026; installation, Studio and models pages on 1 January 2027."
      },
      overview: {
        id: "what-is-mastra",
        title: "What Is Mastra?",
        content: [
          "**Mastra gives TypeScript developers agents, graph-based workflows, memory, evals and MCP support.** A development server offers Studio at localhost port 4111, where you can chat with agents and inspect runs.",
          "The company behind it is Kepler Software Inc., a Delaware corporation doing business as Mastra. The code is at [mastra-ai/mastra](https://github.com/mastra-ai/mastra)."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get It",
        itemHeadings: true,
        content: [
          "**You create a Mastra project with npm; it is a developer framework, not a desktop app.**"
        ],
        columns: [
          "Option",
          "How to get it"
        ],
        rows: [
          {
            Option: "Create a project",
            "How to get it": "`npm create mastra@latest`"
          },
          {
            Option: "Documentation",
            "How to get it": "[mastra.ai/docs](https://mastra.ai/docs)"
          },
          {
            Option: "Models",
            "How to get it": "[mastra.ai/models](https://mastra.ai/models)"
          },
          {
            Option: "Source code",
            "How to get it": "[github.com/mastra-ai/mastra](https://github.com/mastra-ai/mastra)"
          },
          {
            Option: "Platform pricing",
            "How to get it": "[mastra.ai/pricing](https://mastra.ai/pricing)"
          }
        ],
        note: "Version reviewed: @mastra/core 1.91.0, released on 18 December 2026 per GitHub. The repository also had commits on 1 January 2027. A terminal is required."
      },
      setup: {
        id: "setup",
        title: "How to Set Up Mastra",
        content: [
          "**The steps follow the installation and Studio pages.**"
        ],
        numberedItems: [
          "Install Node.js and get a model ready: a provider key, or a local server such as LM Studio.",
          "Create a project with `npm create mastra@latest`.",
          "Start the development server with `npm run dev`.",
          "Open Studio at `http://localhost:4111` and chat with the sample agent.",
          "Before others can reach the server, add a provider to `server.auth` ([authentication](https://mastra.ai/docs/studio/auth)).",
          "To opt out of telemetry, set `MASTRA_TELEMETRY_DISABLED`."
        ]
      },
      requirements: {
        id: "requirements",
        title: "What You Need",
        itemHeadings: true,
        content: [
          "**You need Node.js and a model to call.**"
        ],
        columns: [
          "Item",
          "What the sources say"
        ],
        rows: [
          {
            Item: "Node.js",
            "What the sources say": "22.13+ (packages); 22.18+ to run TypeScript files directly, per the install docs"
          },
          {
            Item: "Language",
            "What the sources say": "TypeScript"
          },
          {
            Item: "Local model",
            "What the sources say": "LM Studio, Ollama or an OpenAI-compatible API"
          },
          {
            Item: "Ollama",
            "What the sources say": "Needs the ollama-ai-provider-v2 package"
          },
          {
            Item: "Framework price",
            "What the sources say": "Free under Apache 2.0, except ee parts"
          },
          {
            Item: "Platform price",
            "What the sources say": "Free 0 dollars, Starter 25, Team 250 a month"
          }
        ],
        note: "No RAM or VRAM minimum for Mastra itself was found; that depends on the model you run. Platform prices are in US dollars, with usage fees beyond the allowances."
      },
      localModels: {
        id: "local-models",
        title: "Local Model Support",
        content: [
          "**Mastra connects to a local server through an OpenAI-compatible API.**"
        ],
        items: [
          "**LM Studio:** the [models page](https://mastra.ai/models) recommends it; the example uses an id such as `lmstudio/qwen/qwen3-30b-a3b-2507` with the URL `http://localhost:1234/v1`.",
          "**Other servers:** give the base URL, not a single chat route, and an id in the form `provider/model`.",
          "**Ollama:** use the `ollama-ai-provider-v2` package.",
          "**API type:** custom URLs use the Chat Completions API by default."
        ]
      },
      features: {
        id: "key-features",
        title: "Features",
        content: [
          "**Each item comes from the documentation.**"
        ],
        items: [
          "**Agents and subagents.** An agent can delegate tasks to specialised agents.",
          "**Workflows.** Graph-based steps with branches, parallel runs and suspend-and-resume.",
          "**Memory.** Conversation history, semantic recall and observational memory.",
          "**MCP.** Connect to MCP servers or publish your own tools.",
          "**Studio.** A browser interface to chat with agents and view traces."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Usage Examples",
        items: [
          "Chat with an agent in Studio and switch models or temperature.",
          "Run a workflow step by step with your own input and watch the active step.",
          "Run a single tool on its own to debug it.",
          "Build a test dataset, run experiments and review scorer results."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        items: [
          "**Protecting only Studio:** API requests stay open unless `server.auth` is set too.",
          "**Expecting data to survive a restart:** in-memory storage loses it; configure a storage adapter.",
          "**Writing tools as plain objects:** the docs say they silently fail to run; use `createTool()`.",
          "**Leaving out file extensions in local imports:** this causes import errors.",
          "**Missing provider key:** a model such as `openai/<model>` needs `OPENAI_API_KEY`."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Data Flow and Privacy",
        content: [
          "**According to the CLI reference, Mastra collects telemetry by default**, including OS, Mastra and Node.js versions, project identifiers and, with observability configured, token counts per model. It says no prompts or responses are sent in those token events.",
          "Set MASTRA_TELEMETRY_DISABLED before starting to opt out. The documentation notes the server events are not anonymous: a platform project ID is sent unhashed. Cloud models receive whatever your agents send them."
        ],
        callouts: [
          {
            type: "note",
            text: "Do not expose a development server to the internet. Configure authentication for the API, not only for Studio, and check which production features need an enterprise license."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Who Should Use It",
        items: [
          "**TypeScript teams** that want agents and workflows in one framework.",
          "**Developers with local models** who can point Mastra at their own server.",
          "**Teams ready to secure a server** with authentication before deployment."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Limits to Know",
        items: [
          "**Memory accuracy:** an open [user report](https://github.com/mastra-ai/mastra/issues/28890) says observational memory drops exact values from tool results.",
          "**Enterprise terms:** the Enterprise plan has custom pricing, so you have to ask Mastra for a quote."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "Competitors and Alternatives",
        itemHeadings: true,
        columns: [
          "Tool",
          "License",
          "Key difference"
        ],
        rows: [
          {
            Tool: "[LangGraph](/power-local-llm/langgraph-review)",
            License: "MIT",
            "Key difference": "Graph-based agent library from the LangChain team"
          },
          {
            Tool: "[CrewAI](/power-local-llm/crewai-review)",
            License: "MIT",
            "Key difference": "Python framework for teams of role-based agents"
          },
          {
            Tool: "[Pydantic AI](/power-local-llm/pydantic-ai-review)",
            License: "MIT",
            "Key difference": "Typed Python agent framework"
          }
        ],
        note: "Licences as listed in the directory. Check each project’s own page for current terms."
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Is Mastra free?",
            a: "The framework is free under Apache 2.0 outside the ee directories. Some enterprise features need a paid license in production, and hosting on the platform has paid plans."
          },
          {
            q: "Does Mastra work with Ollama?",
            a: "Yes, through the ollama-ai-provider-v2 package. Model strings such as ollama/name do not resolve in the model router."
          },
          {
            q: "Can I turn telemetry off?",
            a: "Yes, set MASTRA_TELEMETRY_DISABLED. The documentation says this covers the CLI, server and Studio analytics."
          },
          {
            q: "Is it open source?",
            a: "Most of it is Apache 2.0. The code in ee directories is source-available and needs a license for production use."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Mastra suits TypeScript developers who want agents, workflows and memory in one place and can run models locally. Before you deploy, add authentication to the API, decide on telemetry and check whether you use any enterprise feature."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Mastra website](https://mastra.ai) — official site.",
          "[Studio authentication](https://mastra.ai/docs/studio/auth) — access behaviour without authentication.",
          "[CLI reference and telemetry](https://mastra.ai/reference/cli/mastra) — commands and telemetry.",
          "[Models documentation](https://mastra.ai/models) — model routing and local models.",
          "[License documentation](https://mastra.ai/docs/license) — Apache 2.0 and enterprise split.",
          "[Pricing](https://mastra.ai/pricing) — platform plans and fees.",
          "[Advisory GHSA-8982-g8xm-3x5h](https://github.com/mastra-ai/mastra/security/advisories/GHSA-8982-g8xm-3x5h) — security advisory of 12 October 2026.",
          "[Release @mastra/core 1.91.0](https://github.com/mastra-ai/mastra/releases/tag/%40mastra/core%401.91.0) — release of 18 December 2026.",
          "[Installation](https://mastra.ai/docs/getting-started/installation): prerequisites and troubleshooting, read 1 January 2027.",
          "[Studio overview](https://mastra.ai/docs/studio/overview): how to start Studio and what it does, read 1 January 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[LangGraph](/power-local-llm/langgraph-review) — Graph-based agent library from the LangChain team",
          "[CrewAI](/power-local-llm/crewai-review) — Python framework for teams of role-based agents",
          "[Pydantic AI](/power-local-llm/pydantic-ai-review) — Typed Python agent framework",
          "[Local AI software directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: "Mastra Review: TypeScript Agent Framework for Local Models",
      description: "Mastra is a TypeScript framework for agents, workflows and memory that can call local models, with a Studio interface and API routes. Setup and limits.",
      url: "https://www.promptquorum.com/power-local-llm/mastra-review",
      inLanguage: "en",
      datePublished: "2026-12-25",
      dateModified: "2026-12-25",
      author: authorRef(),
      publisher: {
        "@type": "Organization",
        name: "PromptQuorum",
        url: "https://www.promptquorum.com"
      },
      educationalLevel: "Intermediate",
      about: [
        {
          "@type": "SoftwareApplication",
          name: "Mastra",
          url: "https://mastra.ai",
          operatingSystem: "macOS, Windows, Linux",
          license: "Apache-2.0 (ee/ directories: Mastra Enterprise License)",
          softwareVersion: "1.91.0"
        }
      ],
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/mastra-review"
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
          name: "Mastra Review",
          item: "https://www.promptquorum.com/power-local-llm/mastra-review"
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
    title: "Mastra Review: TypeScript-Agenten mit lokalen Modellen",
    seoTitle: "Mastra Review: TypeScript-Agenten mit lokalen Modellen",
    intro: "[Mastra](https://mastra.ai) ist ein TypeScript-Framework zum Bau von KI-Agenten und Workflows mit der Browseroberfläche Studio. Lokale Modelle laufen über LM Studio, Ollama oder einen anderen OpenAI-kompatiblen Server. Geprüft wurde die Version @mastra/core 1.91.0 vom 18. Dezember 2026.",
    metaDescription: "Mastra ist ein TypeScript-Framework für Agenten, Workflows und Gedächtnis, das lokale Modelle aufrufen kann, mit Studio-Oberfläche und API-Routen.",
    twitterDescription: "Mastra ist ein TypeScript-Framework für Agenten, Workflows und Gedächtnis, das lokale Modelle aufrufen kann, mit Studio-Oberfläche und API-Routen.",
    audience: "TypeScript-Entwickler, die Agenten bauen und Modelle auf eigener Hardware oder bei einem Anbieter ihrer Wahl nutzen wollen.",
    readTime: "5 Min. Lesezeit",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "mastra rezension",
    targetKeywords: [
      "mastra rezension",
      "mastra",
      "mastra ollama",
      "mastra lokale modelle",
      "mastra telemetrie",
      "mastra lizenz"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Mastra ist ein TypeScript-Framework für Agenten, Workflows und Memory, das lokale Modelle aufrufen kann und laut [Dokumentation](https://mastra.ai/docs/studio/overview) mit Studio eine Browseroberfläche zum Chatten mit Agenten und zum schrittweisen Ausführen von Workflows bietet.** **Studio und die API-Routen sind offen, bis Sie eine Authentifizierung einrichten; tun Sie das, bevor andere den Server erreichen.**",
    quickAnswerTop: {
      de: {
        question: "Läuft Mastra mit lokalen Modellen?",
        answer: "Ja. Die Dokumentation empfiehlt LM Studio und akzeptiert jeden OpenAI-kompatiblen Endpunkt. Ollama läuft über ein eigenes AI-SDK-Anbieterpaket. Der Schnellstart verweist neue Projekte sonst auf Cloud-Anbieter.",
        bullets: [
          "Kern unter Apache 2.0; Enterprise-Funktionen mit eigener Lizenz.",
          "Benötigt Node.js 22.13 oder neuer.",
          "Telemetrie ist standardmäßig aktiv und abschaltbar.",
          "Geprüfte Version: 1.91.0 vom 18. Dezember 2026."
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "Kurze Antwort",
        anchor: "quick-answer"
      },
      {
        label: "Vor der Installation von Mastra",
        anchor: "before-you-install"
      },
      {
        label: "Was ist Mastra?",
        anchor: "what-is-mastra"
      },
      {
        label: "Bezug und Download",
        anchor: "get-it"
      },
      {
        label: "Mastra einrichten",
        anchor: "setup"
      },
      {
        label: "Voraussetzungen",
        anchor: "requirements"
      },
      {
        label: "Lokale Modelle",
        anchor: "local-models"
      },
      {
        label: "Funktionen",
        anchor: "key-features"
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
        label: "Datenfluss und Datenschutz",
        anchor: "privacy"
      },
      {
        label: "Für wen es sich eignet",
        anchor: "who-should-use"
      },
      {
        label: "Einschränkungen",
        anchor: "who-should-not-use"
      },
      {
        label: "Konkurrenten und Alternativen",
        anchor: "vs-alternatives"
      },
      {
        label: "Häufige Fragen",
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
        id: "tldr",
        title: "Zusammenfassung",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Mastra ist ein quelloffenes TypeScript-Framework für Agenten mit optionalem Bezahl-Hosting."
          },
          {
            type: "plain-terms",
            text: "Sie schreiben Agenten und Workflows in TypeScript, probieren sie im Browser aus und verbinden sie mit einem lokalen oder Cloud-Modell."
          }
        ],
        items: [
          "Preis: Das Framework ist kostenlos; die Plattform beginnt bei 0 Dollar im Monat.",
          "Zugriff: kein Login, bis Sie Authentifizierung einrichten.",
          "Telemetrie: standardmäßig an; MASTRA_TELEMETRY_DISABLED schaltet sie ab.",
          "Lizenz: Apache 2.0 außer den ee-Verzeichnissen, die nur quelloffen einsehbar sind.",
          "Pflege: Version 1.91.0 vom 18. Dezember 2026."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum hat Mastra nicht selbst getestet. Diese Rezension stützt sich auf Dokumentation, Repository und öffentliche Sicherheitsmeldungen."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Vor der Installation von Mastra",
        content: "**Planen Sie Authentifizierung und Telemetrie, bevor ein Mastra-Server ins Netz kommt.**",
        items: [
          "Vorab wichtig: Ohne Authentifizierung sind Studio und alle API-Routen laut [Dokumentation](https://mastra.ai/docs/studio/auth) öffentlich zugänglich. Auf der Mastra-Plattform bekommt Studio standardmäßig einen Plattform-Login.",
          "Bekannte Grenze: Ein Login nur für Studio schützt laut derselben Seite die API nicht.",
          "Vorsicht: Eine [Sicherheitsmeldung](https://github.com/mastra-ai/mastra/security/advisories/GHSA-8982-g8xm-3x5h) hoher Stufe vom 12. Oktober 2026 betrifft ältere Server- und Deployer-Versionen; vor der Freigabe aktualisieren.",
          "Alternativen: [LangGraph](/de/power-local-llm/langgraph-review), [CrewAI](/de/power-local-llm/crewai-review) oder [Pydantic AI](/de/power-local-llm/pydantic-ai-review)."
        ],
        note: "Dokumente und öffentliche Meldungen gelesen am 25. Dezember 2026; Installations-, Studio- und Modellseiten am 1. Januar 2027."
      },
      overview: {
        id: "what-is-mastra",
        title: "Was ist Mastra?",
        content: [
          "**Mastra bietet TypeScript-Entwicklern Agenten, graphbasierte Workflows, Gedächtnis, Evals und MCP.** Der Entwicklungsserver stellt Studio auf localhost-Port 4111 bereit, wo Sie mit Agenten chatten und Läufe ansehen.",
          "Dahinter steht Kepler Software Inc., eine Gesellschaft aus Delaware, die als Mastra auftritt. Der Code liegt unter [mastra-ai/mastra](https://github.com/mastra-ai/mastra)."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Bezug und Download",
        itemHeadings: true,
        content: [
          "**Ein Mastra-Projekt erstellen Sie mit npm; es ist ein Entwickler-Framework, keine Desktop-App.**"
        ],
        columns: [
          "Weg",
          "So bekommst du es"
        ],
        rows: [
          {
            Weg: "Projekt erstellen",
            "So bekommst du es": "`npm create mastra@latest`"
          },
          {
            Weg: "Dokumentation",
            "So bekommst du es": "[mastra.ai/docs](https://mastra.ai/docs)"
          },
          {
            Weg: "Modelle",
            "So bekommst du es": "[mastra.ai/models](https://mastra.ai/models)"
          },
          {
            Weg: "Quellcode",
            "So bekommst du es": "[github.com/mastra-ai/mastra](https://github.com/mastra-ai/mastra)"
          },
          {
            Weg: "Plattformpreise",
            "So bekommst du es": "[mastra.ai/pricing](https://mastra.ai/pricing)"
          }
        ],
        note: "Geprüfte Version: @mastra/core 1.91.0, laut GitHub am 18. Dezember 2026 veröffentlicht; das Repository hatte auch am 1. Januar 2027 Commits. Ein Terminal ist nötig. Preise in US-Dollar; die Preise in Deutschland können abweichen."
      },
      setup: {
        id: "setup",
        title: "Mastra einrichten",
        content: [
          "**Die Schritte folgen den Seiten zu Installation und Studio.**"
        ],
        numberedItems: [
          "Node.js installieren und ein Modell bereitstellen: Anbieterschlüssel oder ein lokaler Server wie LM Studio.",
          "Mit `npm create mastra@latest` ein Projekt anlegen.",
          "Den Entwicklungsserver mit `npm run dev` starten.",
          "Studio unter `http://localhost:4111` öffnen und mit dem Beispielagenten chatten.",
          "Bevor andere den Server erreichen, einen Anbieter in `server.auth` eintragen ([Authentifizierung](https://mastra.ai/docs/studio/auth)).",
          "Zum Abschalten der Telemetrie `MASTRA_TELEMETRY_DISABLED` setzen."
        ]
      },
      requirements: {
        id: "requirements",
        title: "Voraussetzungen",
        itemHeadings: true,
        content: [
          "**Sie brauchen Node.js und ein Modell zum Ansprechen.**"
        ],
        columns: [
          "Punkt",
          "Laut Quellen"
        ],
        rows: [
          {
            Punkt: "Node.js",
            "Laut Quellen": "22.13+ (Pakete); 22.18+, um TypeScript-Dateien direkt auszuführen (Installationsseite)"
          },
          {
            Punkt: "Sprache",
            "Laut Quellen": "TypeScript"
          },
          {
            Punkt: "Lokales Modell",
            "Laut Quellen": "LM Studio, Ollama oder OpenAI-kompatible API"
          },
          {
            Punkt: "Ollama",
            "Laut Quellen": "Braucht das Paket ollama-ai-provider-v2"
          },
          {
            Punkt: "Framework-Preis",
            "Laut Quellen": "Kostenlos unter Apache 2.0, außer ee-Teile"
          },
          {
            Punkt: "Plattformpreis",
            "Laut Quellen": "0, Starter 25, Team 250 Dollar monatlich"
          }
        ],
        note: "Ein RAM- oder VRAM-Minimum für Mastra wurde nicht gefunden; das hängt vom Modell ab. Plattformpreise in US-Dollar, darüber fallen Nutzungsgebühren an."
      },
      localModels: {
        id: "local-models",
        title: "Lokale Modelle",
        content: [
          "**Mastra verbindet sich über eine OpenAI-kompatible API mit einem lokalen Server.**"
        ],
        items: [
          "**LM Studio:** Die [Modellseite](https://mastra.ai/models) empfiehlt es; das Beispiel nutzt eine ID wie `lmstudio/qwen/qwen3-30b-a3b-2507` mit der URL `http://localhost:1234/v1`.",
          "**Andere Server:** Basis-URL angeben, nicht eine einzelne Chat-Route, und eine ID der Form `provider/model`.",
          "**Ollama:** über das Paket `ollama-ai-provider-v2`.",
          "**API-Typ:** Eigene URLs nutzen standardmäßig die Chat-Completions-API."
        ]
      },
      features: {
        id: "key-features",
        title: "Funktionen",
        content: [
          "**Alle Angaben stammen aus der Dokumentation.**"
        ],
        items: [
          "**Agenten und Subagenten.** Ein Agent kann Aufgaben an spezialisierte Agenten weitergeben.",
          "**Workflows.** Graphbasierte Schritte mit Verzweigungen, Parallelläufen und Anhalten und Fortsetzen.",
          "**Gedächtnis.** Gesprächsverlauf, semantischer Abruf und beobachtendes Gedächtnis.",
          "**MCP.** MCP-Server anbinden oder eigene Werkzeuge veröffentlichen.",
          "**Studio.** Browser-Oberfläche zum Chatten und Ansehen von Traces."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Anwendungsbeispiele",
        items: [
          "In Studio mit einem Agenten chatten und Modell oder Temperatur wechseln.",
          "Einen Workflow schrittweise mit eigener Eingabe ausführen und den aktiven Schritt verfolgen.",
          "Ein einzelnes Tool zum Debuggen separat ausführen.",
          "Einen Testdatensatz anlegen, Experimente fahren und Bewertungen prüfen."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        items: [
          "**Nur Studio schützen:** API-Anfragen bleiben offen, solange `server.auth` nicht ebenfalls gesetzt ist.",
          "**Daten nach Neustart erwarten:** In-Memory-Speicher verliert sie; richten Sie einen Speicheradapter ein.",
          "**Tools als einfache Objekte definieren:** Laut Doku laufen sie stillschweigend nicht; nutzen Sie `createTool()`.",
          "**Dateiendungen bei lokalen Imports weglassen:** führt zu Importfehlern.",
          "**Fehlender Anbieterschlüssel:** Ein Modell wie `openai/<model>` braucht `OPENAI_API_KEY`."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Datenfluss und Datenschutz",
        content: [
          "**Laut CLI-Referenz sammelt Mastra standardmäßig Telemetrie**, darunter Betriebssystem, Mastra- und Node.js-Version, Projektkennungen und bei eingerichteter Beobachtbarkeit Token-Zahlen je Modell. Prompts oder Antworten würden in diesen Token-Ereignissen nicht gesendet.",
          "Zum Abschalten setzen Sie vor dem Start MASTRA_TELEMETRY_DISABLED. Laut Dokumentation sind die Serverereignisse nicht anonym: Eine Plattform-Projekt-ID wird ungehasht gesendet. Cloud-Modelle erhalten, was Ihre Agenten ihnen senden."
        ],
        callouts: [
          {
            type: "note",
            text: "Stellen Sie keinen Entwicklungsserver ins Internet. Sichern Sie die API selbst ab, nicht nur Studio, und prüfen Sie, welche Produktivfunktionen eine Enterprise-Lizenz brauchen."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Für wen es sich eignet",
        items: [
          "**TypeScript-Teams**, die Agenten und Workflows in einem Framework wollen.",
          "**Entwickler mit lokalen Modellen**, die Mastra auf den eigenen Server richten.",
          "**Teams**, die einen Server vor dem Einsatz mit Authentifizierung absichern."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Einschränkungen",
        items: [
          "**Genauigkeit des Memory:** Eine offene [Nutzermeldung](https://github.com/mastra-ai/mastra/issues/28890) berichtet, dass Observational Memory exakte Werte aus Tool-Ergebnissen verliert.",
          "**Enterprise-Konditionen:** Der Enterprise-Tarif hat individuelle Preise; ein Angebot müssen Sie bei Mastra anfragen."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "Konkurrenten und Alternativen",
        itemHeadings: true,
        columns: [
          "Tool",
          "Lizenz",
          "Wichtigster Unterschied"
        ],
        rows: [
          {
            Tool: "[LangGraph](/de/power-local-llm/langgraph-review)",
            Lizenz: "MIT",
            "Wichtigster Unterschied": "Graphbasierte Agentenbibliothek des LangChain-Teams"
          },
          {
            Tool: "[CrewAI](/de/power-local-llm/crewai-review)",
            Lizenz: "MIT",
            "Wichtigster Unterschied": "Python-Framework für Teams rollenbasierter Agenten"
          },
          {
            Tool: "[Pydantic AI](/de/power-local-llm/pydantic-ai-review)",
            Lizenz: "MIT",
            "Wichtigster Unterschied": "Typisiertes Python-Agentenframework"
          }
        ],
        note: "Lizenzen laut Verzeichnis. Aktuelle Bedingungen auf der Seite des jeweiligen Projekts prüfen."
      },
      faq: {
        id: "faq",
        title: "Häufige Fragen",
        faqs: [
          {
            q: "Ist Mastra kostenlos?",
            a: "Außerhalb der ee-Verzeichnisse ist das Framework unter Apache 2.0 kostenlos. Manche Enterprise-Funktionen brauchen produktiv eine Bezahllizenz, das Hosting hat Bezahltarife."
          },
          {
            q: "Funktioniert Mastra mit Ollama?",
            a: "Ja, über das Paket ollama-ai-provider-v2. Modellangaben wie ollama/name löst der Modell-Router nicht auf."
          },
          {
            q: "Kann ich Telemetrie abschalten?",
            a: "Ja, mit MASTRA_TELEMETRY_DISABLED. Laut Dokumentation gilt das für CLI, Server und Studio-Analyse."
          },
          {
            q: "Ist es Open Source?",
            a: "Der Großteil steht unter Apache 2.0. Code in ee-Verzeichnissen ist nur einsehbar und braucht produktiv eine Lizenz."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: "Mastra passt zu TypeScript-Entwicklern, die Agenten, Workflows und Gedächtnis an einem Ort wollen und Modelle lokal betreiben können. Sichern Sie vor dem Einsatz die API ab, entscheiden Sie über die Telemetrie und prüfen Sie, ob Sie Enterprise-Funktionen nutzen."
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[Mastra-Website](https://mastra.ai) — offizielle Website.",
          "[Studio-Authentifizierung](https://mastra.ai/docs/studio/auth) — Zugriff ohne Authentifizierung.",
          "[CLI-Referenz und Telemetrie](https://mastra.ai/reference/cli/mastra) — Befehle und Telemetrie.",
          "[Modell-Dokumentation](https://mastra.ai/models) — Modell-Routing und lokale Modelle.",
          "[Lizenz-Dokumentation](https://mastra.ai/docs/license) — Apache 2.0 und Enterprise-Trennung.",
          "[Preise](https://mastra.ai/pricing) — Plattformtarife und Gebühren.",
          "[Sicherheitsmeldung GHSA-8982-g8xm-3x5h](https://github.com/mastra-ai/mastra/security/advisories/GHSA-8982-g8xm-3x5h) — Sicherheitsmeldung vom 12. Oktober 2026.",
          "[Version @mastra/core 1.91.0](https://github.com/mastra-ai/mastra/releases/tag/%40mastra/core%401.91.0) — Version vom 18. Dezember 2026.",
          "[Installation](https://mastra.ai/docs/getting-started/installation): Voraussetzungen und Fehlerbehebung, gelesen am 1. Januar 2027.",
          "[Studio-Übersicht](https://mastra.ai/docs/studio/overview): Start und Funktionen von Studio, gelesen am 1. Januar 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterlesen",
        items: [
          "[LangGraph](/de/power-local-llm/langgraph-review) — Graphbasierte Agentenbibliothek des LangChain-Teams",
          "[CrewAI](/de/power-local-llm/crewai-review) — Python-Framework für Teams rollenbasierter Agenten",
          "[Pydantic AI](/de/power-local-llm/pydantic-ai-review) — Typisiertes Python-Agentenframework",
          "[Verzeichnis für Software für lokale KI](/de/directory) — der vollständige Katalog der Werkzeuge für lokale KI."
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
    title: "Mastra, avis : agents TypeScript pour modèles locaux",
    seoTitle: "Mastra, avis : agents TypeScript pour modèles locaux",
    intro: "[Mastra](https://mastra.ai) est un framework TypeScript pour créer des agents IA et des workflows, avec l’interface web Studio. Il peut utiliser des modèles locaux via LM Studio, Ollama ou un autre serveur compatible OpenAI. La version examinée est @mastra/core 1.91.0 du 18 décembre 2026.",
    metaDescription: "Mastra est un framework TypeScript pour agents, workflows et mémoire qui peut appeler des modèles locaux, avec interface Studio et routes d’API.",
    twitterDescription: "Mastra est un framework TypeScript pour agents, workflows et mémoire qui peut appeler des modèles locaux, avec interface Studio et routes d’API.",
    audience: "Développeurs TypeScript qui créent des agents et veulent faire tourner des modèles sur leur matériel ou chez un fournisseur de leur choix.",
    readTime: "5 min de lecture",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "avis mastra",
    targetKeywords: [
      "avis mastra",
      "mastra",
      "mastra ollama",
      "mastra modèles locaux",
      "mastra télémétrie",
      "mastra licence"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Mastra est un framework TypeScript pour agents, workflows et mémoire qui peut appeler des modèles locaux et propose, selon sa [documentation](https://mastra.ai/docs/studio/overview), l’interface web Studio pour discuter avec les agents et exécuter les workflows étape par étape.** **Studio et les routes API restent ouverts tant qu’aucune authentification n’est configurée : ajoutez-la avant d’ouvrir le serveur à d’autres.**",
    quickAnswerTop: {
      fr: {
        question: "Mastra fonctionne-t-il avec des modèles locaux ?",
        answer: "Oui. La documentation recommande LM Studio et accepte tout point d’accès compatible OpenAI. Ollama passe par un paquet fournisseur AI SDK séparé. Le démarrage rapide oriente sinon les nouveaux projets vers des fournisseurs cloud.",
        bullets: [
          "Cœur sous Apache 2.0 ; fonctions entreprise sous licence à part.",
          "Nécessite Node.js 22.13 ou plus.",
          "Télémétrie activée par défaut, désactivable.",
          "Version examinée : 1.91.0, du 18 décembre 2026."
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "Réponse rapide",
        anchor: "quick-answer"
      },
      {
        label: "Avant d’installer Mastra",
        anchor: "before-you-install"
      },
      {
        label: "Qu’est-ce que Mastra ?",
        anchor: "what-is-mastra"
      },
      {
        label: "Obtenir",
        anchor: "get-it"
      },
      {
        label: "Installer Mastra",
        anchor: "setup"
      },
      {
        label: "Configuration requise",
        anchor: "requirements"
      },
      {
        label: "Modèles locaux",
        anchor: "local-models"
      },
      {
        label: "Fonctions",
        anchor: "key-features"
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
        label: "Flux de données et confidentialité",
        anchor: "privacy"
      },
      {
        label: "À qui il convient",
        anchor: "who-should-use"
      },
      {
        label: "Limites à connaître",
        anchor: "who-should-not-use"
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
            text: "Mastra est un framework TypeScript open source pour agents, avec un hébergement payant facultatif."
          },
          {
            type: "plain-terms",
            text: "Vous écrivez agents et workflows en TypeScript, les essayez dans le navigateur et les reliez à un modèle local ou cloud."
          }
        ],
        items: [
          "Prix : framework gratuit ; plateforme à partir de 0 dollar par mois.",
          "Accès : aucune connexion requise tant que l’authentification n’est pas configurée.",
          "Télémétrie : activée par défaut ; MASTRA_TELEMETRY_DISABLED la coupe.",
          "Licence : Apache 2.0, sauf les dossiers ee, au code seulement consultable.",
          "Maintenance : version 1.91.0 du 18 décembre 2026."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum n’a pas essayé Mastra lui-même. Cet avis s’appuie sur la documentation, le dépôt et les avis de sécurité publics."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Avant d’installer Mastra",
        content: "**Prévoyez l’authentification et la télémétrie avant de placer un serveur Mastra sur un réseau.**",
        items: [
          "À savoir d’abord : sans authentification, Studio et toutes les routes d’API sont accessibles publiquement, selon la [documentation](https://mastra.ai/docs/studio/auth). Sur la plateforme Mastra, Studio reçoit par défaut une connexion de la plateforme.",
          "Limite connue : une connexion configurée uniquement pour Studio ne protège pas l’API, avertit la même page.",
          "Prudence : un [avis de sécurité](https://github.com/mastra-ai/mastra/security/advisories/GHSA-8982-g8xm-3x5h) de sévérité élevée du 12 octobre 2026 concerne d’anciennes versions du serveur et du déployeur ; mettez à jour avant exposition.",
          "Alternatives : [LangGraph](/fr/power-local-llm/langgraph-review), [CrewAI](/fr/power-local-llm/crewai-review) ou [Pydantic AI](/fr/power-local-llm/pydantic-ai-review)."
        ],
        note: "Documents et avis publics lus le 25 décembre 2026 ; pages installation, Studio et modèles le 1 janvier 2027."
      },
      overview: {
        id: "what-is-mastra",
        title: "Qu’est-ce que Mastra ?",
        content: [
          "**Mastra apporte aux développeurs TypeScript des agents, des workflows en graphe, de la mémoire, des évaluations et MCP.** Le serveur de développement propose Studio sur le port 4111 en localhost pour discuter avec les agents et inspecter les exécutions.",
          "L’éditeur est Kepler Software Inc., société du Delaware exerçant sous le nom Mastra. Le code est sur [mastra-ai/mastra](https://github.com/mastra-ai/mastra)."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Obtenir",
        itemHeadings: true,
        content: [
          "**Un projet Mastra se crée avec npm ; c’est un framework pour développeurs, pas une application de bureau.**"
        ],
        columns: [
          "Option",
          "Comment l’obtenir"
        ],
        rows: [
          {
            Option: "Créer un projet",
            "Comment l’obtenir": "`npm create mastra@latest`"
          },
          {
            Option: "Documentation",
            "Comment l’obtenir": "[mastra.ai/docs](https://mastra.ai/docs)"
          },
          {
            Option: "Modèles",
            "Comment l’obtenir": "[mastra.ai/models](https://mastra.ai/models)"
          },
          {
            Option: "Code source",
            "Comment l’obtenir": "[github.com/mastra-ai/mastra](https://github.com/mastra-ai/mastra)"
          },
          {
            Option: "Tarifs plateforme",
            "Comment l’obtenir": "[mastra.ai/pricing](https://mastra.ai/pricing)"
          }
        ],
        note: "Version examinée : @mastra/core 1.91.0, publiée le 18 décembre 2026 selon GitHub ; le dépôt comptait aussi des commits le 1 janvier 2027. Un terminal est requis. Prix en dollars US ; les prix en France peuvent varier."
      },
      setup: {
        id: "setup",
        title: "Installer Mastra",
        content: [
          "**Les étapes suivent les pages d’installation et de Studio.**"
        ],
        numberedItems: [
          "Installez Node.js et préparez un modèle : clé d’un fournisseur ou serveur local comme LM Studio.",
          "Créez un projet avec `npm create mastra@latest`.",
          "Lancez le serveur de développement avec `npm run dev`.",
          "Ouvrez Studio sur `http://localhost:4111` et discutez avec l’agent d’exemple.",
          "Avant d’ouvrir le serveur à d’autres, ajoutez un fournisseur dans `server.auth` ([authentification](https://mastra.ai/docs/studio/auth)).",
          "Pour désactiver la télémétrie, définissez `MASTRA_TELEMETRY_DISABLED`."
        ]
      },
      requirements: {
        id: "requirements",
        title: "Configuration requise",
        itemHeadings: true,
        content: [
          "**Il faut Node.js et un modèle à appeler.**"
        ],
        columns: [
          "Élément",
          "Selon les sources"
        ],
        rows: [
          {
            "Élément": "Node.js",
            "Selon les sources": "22.13+ (paquets) ; 22.18+ pour exécuter directement des fichiers TypeScript (page d’installation)"
          },
          {
            "Élément": "Langage",
            "Selon les sources": "TypeScript"
          },
          {
            "Élément": "Modèle local",
            "Selon les sources": "LM Studio, Ollama ou API compatible OpenAI"
          },
          {
            "Élément": "Ollama",
            "Selon les sources": "Demande le paquet ollama-ai-provider-v2"
          },
          {
            "Élément": "Prix du framework",
            "Selon les sources": "Gratuit sous Apache 2.0, hors parties ee"
          },
          {
            "Élément": "Prix plateforme",
            "Selon les sources": "0, Starter 25, Team 250 dollars par mois"
          }
        ],
        note: "Aucun minimum de RAM ou de VRAM trouvé pour Mastra ; cela dépend du modèle. Prix plateforme en dollars US, avec frais d’usage au-delà des quotas."
      },
      localModels: {
        id: "local-models",
        title: "Modèles locaux",
        content: [
          "**Mastra se connecte à un serveur local par une API compatible OpenAI.**"
        ],
        items: [
          "**LM Studio :** recommandé par la [page des modèles](https://mastra.ai/models) ; l’exemple utilise un identifiant comme `lmstudio/qwen/qwen3-30b-a3b-2507` avec l’URL `http://localhost:1234/v1`.",
          "**Autres serveurs :** indiquez l’URL de base, pas une route de chat précise, et un identifiant de la forme `provider/model`.",
          "**Ollama :** via le paquet `ollama-ai-provider-v2`.",
          "**Type d’API :** les URL personnalisées utilisent par défaut Chat Completions."
        ]
      },
      features: {
        id: "key-features",
        title: "Fonctions",
        content: [
          "**Chaque point vient de la documentation.**"
        ],
        items: [
          "**Agents et sous-agents.** Un agent peut déléguer à des agents spécialisés.",
          "**Workflows.** Étapes en graphe avec branches, parallélisme et suspension-reprise.",
          "**Mémoire.** Historique, rappel sémantique et mémoire d’observation.",
          "**MCP.** Se connecter à des serveurs MCP ou publier ses outils.",
          "**Studio.** Interface web pour discuter avec les agents et voir les traces."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemples d’utilisation",
        items: [
          "Discuter avec un agent dans Studio et changer de modèle ou de température.",
          "Exécuter un workflow étape par étape avec vos données et suivre l’étape active.",
          "Lancer un outil seul pour le déboguer.",
          "Créer un jeu de test, lancer des expériences et lire les scores."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs fréquentes",
        items: [
          "**Ne protéger que Studio :** les requêtes API restent ouvertes tant que `server.auth` n’est pas défini aussi.",
          "**Compter sur les données après un redémarrage :** le stockage en mémoire les perd ; configurez un adaptateur.",
          "**Déclarer des outils comme de simples objets :** selon la doc, ils échouent sans message ; utilisez `createTool()`.",
          "**Oublier les extensions dans les imports locaux :** cela provoque des erreurs d’import.",
          "**Clé fournisseur manquante :** un modèle comme `openai/<model>` exige `OPENAI_API_KEY`."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flux de données et confidentialité",
        content: [
          "**Selon la référence CLI, Mastra collecte de la télémétrie par défaut** : système, versions de Mastra et Node.js, identifiants de projet et, avec l’observabilité configurée, nombre de jetons par modèle. Elle indique qu’aucun prompt ni réponse n’est envoyé dans ces événements.",
          "Définissez MASTRA_TELEMETRY_DISABLED avant le démarrage pour refuser. La documentation précise que les événements serveur ne sont pas anonymes : un identifiant de projet de la plateforme est envoyé sans hachage. Les modèles cloud reçoivent ce que vos agents leur envoient."
        ],
        callouts: [
          {
            type: "note",
            text: "N’exposez pas un serveur de développement sur Internet. Protégez l’API elle-même, pas seulement Studio, et vérifiez quelles fonctions en production exigent une licence entreprise."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "À qui il convient",
        items: [
          "**Équipes TypeScript** voulant agents et workflows dans un même framework.",
          "**Développeurs avec modèles locaux** pouvant pointer Mastra vers leur serveur.",
          "**Équipes prêtes à sécuriser** un serveur avant de le déployer."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Limites à connaître",
        items: [
          "**Précision de la mémoire :** un [signalement d’utilisateur](https://github.com/mastra-ai/mastra/issues/28890) encore ouvert indique que la mémoire observationnelle perd des valeurs exactes issues des résultats d’outils.",
          "**Conditions Enterprise :** la formule Enterprise est sur devis, à demander à Mastra."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "Concurrents et alternatives",
        itemHeadings: true,
        columns: [
          "Outil",
          "Licence",
          "Différence principale"
        ],
        rows: [
          {
            Outil: "[LangGraph](/fr/power-local-llm/langgraph-review)",
            Licence: "MIT",
            "Différence principale": "Bibliothèque d’agents en graphe de l’équipe LangChain"
          },
          {
            Outil: "[CrewAI](/fr/power-local-llm/crewai-review)",
            Licence: "MIT",
            "Différence principale": "Framework Python pour équipes d’agents à rôles"
          },
          {
            Outil: "[Pydantic AI](/fr/power-local-llm/pydantic-ai-review)",
            Licence: "MIT",
            "Différence principale": "Framework d’agents Python typé"
          }
        ],
        note: "Licences telles qu’indiquées dans l’annuaire. Vérifiez les conditions actuelles sur la page de chaque projet."
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "Mastra est-il gratuit ?",
            a: "Hors dossiers ee, le framework est gratuit sous Apache 2.0. Certaines fonctions entreprise demandent une licence payante en production, et la plateforme a des offres payantes."
          },
          {
            q: "Mastra fonctionne-t-il avec Ollama ?",
            a: "Oui, via le paquet ollama-ai-provider-v2. Les chaînes du type ollama/nom ne sont pas résolues par le routeur."
          },
          {
            q: "Peut-on couper la télémétrie ?",
            a: "Oui, avec MASTRA_TELEMETRY_DISABLED, qui couvre selon la documentation CLI, serveur et analyses Studio."
          },
          {
            q: "Est-ce open source ?",
            a: "La majorité est sous Apache 2.0. Le code des dossiers ee est seulement consultable et exige une licence en production."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Mastra convient aux développeurs TypeScript qui veulent agents, workflows et mémoire au même endroit et peuvent exécuter des modèles localement. Avant de déployer, protégez l’API, décidez pour la télémétrie et vérifiez si vous utilisez des fonctions entreprise."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Site Mastra](https://mastra.ai) — site officiel.",
          "[Authentification de Studio](https://mastra.ai/docs/studio/auth) — accès sans authentification.",
          "[Référence CLI et télémétrie](https://mastra.ai/reference/cli/mastra) — commandes et télémétrie.",
          "[Documentation des modèles](https://mastra.ai/models) — routage et modèles locaux.",
          "[Documentation de licence](https://mastra.ai/docs/license) — Apache 2.0 et partie entreprise.",
          "[Tarifs](https://mastra.ai/pricing) — offres et frais de la plateforme.",
          "[Avis GHSA-8982-g8xm-3x5h](https://github.com/mastra-ai/mastra/security/advisories/GHSA-8982-g8xm-3x5h) — avis de sécurité du 12 octobre 2026.",
          "[Version @mastra/core 1.91.0](https://github.com/mastra-ai/mastra/releases/tag/%40mastra/core%401.91.0) — version du 18 décembre 2026.",
          "[Installation](https://mastra.ai/docs/getting-started/installation) : prérequis et dépannage, lu le 1 janvier 2027.",
          "[Présentation de Studio](https://mastra.ai/docs/studio/overview) : lancement et fonctions, lu le 1 janvier 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "À lire aussi",
        items: [
          "[LangGraph](/fr/power-local-llm/langgraph-review) — Bibliothèque d’agents en graphe de l’équipe LangChain",
          "[CrewAI](/fr/power-local-llm/crewai-review) — Framework Python pour équipes d’agents à rôles",
          "[Pydantic AI](/fr/power-local-llm/pydantic-ai-review) — Framework d’agents Python typé",
          "[Annuaire des logiciels d’IA locale](/fr/directory) — le catalogue complet des outils d’IA locale."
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
    title: "Reseña de Mastra: agentes TypeScript con modelos locales",
    seoTitle: "Reseña de Mastra: agentes TypeScript con modelos locales",
    intro: "[Mastra](https://mastra.ai) es un framework de TypeScript para crear agentes de IA y flujos de trabajo, con una interfaz web llamada Studio. Puede usar modelos locales con LM Studio, Ollama u otro servidor compatible con OpenAI. La versión revisada es @mastra/core 1.91.0 del 18 de diciembre de 2026.",
    metaDescription: "Mastra es un framework de TypeScript para agentes, flujos y memoria que puede llamar a modelos locales, con la interfaz Studio y rutas de API propias.",
    twitterDescription: "Mastra es un framework de TypeScript para agentes, flujos y memoria que puede llamar a modelos locales, con la interfaz Studio y rutas de API propias.",
    audience: "Desarrolladores TypeScript que crean agentes y quieren ejecutar modelos en su hardware o con el proveedor que elijan.",
    readTime: "5 min de lectura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "reseña mastra",
    targetKeywords: [
      "reseña mastra",
      "mastra",
      "mastra ollama",
      "mastra modelos locales",
      "mastra telemetría",
      "mastra licencia"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Mastra es un framework de TypeScript para agentes, flujos y memoria que puede llamar a modelos locales y ofrece, según su [documentación](https://mastra.ai/docs/studio/overview), la interfaz web Studio para chatear con los agentes y ejecutar los flujos paso a paso.** **Studio y las rutas de la API están abiertos hasta que configures la autenticación: añádela antes de que otras personas accedan al servidor.**",
    quickAnswerTop: {
      es: {
        question: "¿Funciona Mastra con modelos locales?",
        answer: "Sí. La documentación recomienda LM Studio y acepta cualquier punto compatible con OpenAI. Ollama funciona con un paquete de proveedor de AI SDK aparte. Por lo demás, el inicio rápido dirige los proyectos nuevos a proveedores en la nube.",
        bullets: [
          "Núcleo bajo Apache 2.0; funciones empresariales con licencia propia.",
          "Requiere Node.js 22.13 o superior.",
          "Telemetría activa por defecto y desactivable.",
          "Versión revisada: 1.91.0, del 18 de diciembre de 2026."
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "Respuesta rápida",
        anchor: "quick-answer"
      },
      {
        label: "Antes de instalar Mastra",
        anchor: "before-you-install"
      },
      {
        label: "¿Qué es Mastra?",
        anchor: "what-is-mastra"
      },
      {
        label: "Cómo conseguirlo",
        anchor: "get-it"
      },
      {
        label: "Cómo instalar Mastra",
        anchor: "setup"
      },
      {
        label: "Qué necesitas",
        anchor: "requirements"
      },
      {
        label: "Modelos locales",
        anchor: "local-models"
      },
      {
        label: "Funciones",
        anchor: "key-features"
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
        label: "Flujo de datos y privacidad",
        anchor: "privacy"
      },
      {
        label: "Para quién es",
        anchor: "who-should-use"
      },
      {
        label: "Límites que conviene saber",
        anchor: "who-should-not-use"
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
            text: "Mastra es un framework TypeScript de código abierto para agentes, con alojamiento de pago opcional."
          },
          {
            type: "plain-terms",
            text: "Escribes agentes y flujos en TypeScript, los pruebas en el navegador y los conectas a un modelo local o en la nube."
          }
        ],
        items: [
          "Precio: el framework es gratis; la plataforma empieza en 0 dólares al mes.",
          "Acceso: sin inicio de sesión hasta que configures la autenticación.",
          "Telemetría: activa por defecto; MASTRA_TELEMETRY_DISABLED la desactiva.",
          "Licencia: Apache 2.0 salvo los directorios ee, de código solo consultable.",
          "Mantenimiento: versión 1.91.0 del 18 de diciembre de 2026."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum no ha probado Mastra por sí mismo. Esta reseña se basa en la documentación, el repositorio y los avisos públicos de seguridad."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar Mastra",
        content: "**Planifica la autenticación y la telemetría antes de poner un servidor Mastra en una red.**",
        items: [
          "Conviene saber antes: sin autenticación, Studio y todas las rutas de la API son de acceso público, según la [documentación](https://mastra.ai/docs/studio/auth). En la plataforma de Mastra, Studio recibe por defecto un inicio de sesión propio.",
          "Límite conocido: un inicio de sesión configurado solo para Studio no protege la API, advierte la misma página.",
          "Cuidado: un [aviso de seguridad](https://github.com/mastra-ai/mastra/security/advisories/GHSA-8982-g8xm-3x5h) de gravedad alta del 12 de octubre de 2026 afecta a versiones antiguas del servidor y del desplegador; actualiza antes de exponerlo.",
          "Alternativas: [LangGraph](/es/power-local-llm/langgraph-review), [CrewAI](/es/power-local-llm/crewai-review) o [Pydantic AI](/es/power-local-llm/pydantic-ai-review)."
        ],
        note: "Documentos y avisos públicos leídos el 25 de diciembre de 2026; páginas de instalación, Studio y modelos el 1 de enero de 2027."
      },
      overview: {
        id: "what-is-mastra",
        title: "¿Qué es Mastra?",
        content: [
          "**Mastra ofrece a desarrolladores TypeScript agentes, flujos en grafo, memoria, evaluaciones y MCP.** El servidor de desarrollo sirve Studio en el puerto 4111 de localhost para conversar con agentes y revisar ejecuciones.",
          "La empresa es Kepler Software Inc., sociedad de Delaware que opera como Mastra. El código está en [mastra-ai/mastra](https://github.com/mastra-ai/mastra)."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Cómo conseguirlo",
        itemHeadings: true,
        content: [
          "**Un proyecto Mastra se crea con npm; es un framework para desarrolladores, no una app de escritorio.**"
        ],
        columns: [
          "Opción",
          "Cómo conseguirlo"
        ],
        rows: [
          {
            "Opción": "Crear un proyecto",
            "Cómo conseguirlo": "`npm create mastra@latest`"
          },
          {
            "Opción": "Documentación",
            "Cómo conseguirlo": "[mastra.ai/docs](https://mastra.ai/docs)"
          },
          {
            "Opción": "Modelos",
            "Cómo conseguirlo": "[mastra.ai/models](https://mastra.ai/models)"
          },
          {
            "Opción": "Código fuente",
            "Cómo conseguirlo": "[github.com/mastra-ai/mastra](https://github.com/mastra-ai/mastra)"
          },
          {
            "Opción": "Precios de la plataforma",
            "Cómo conseguirlo": "[mastra.ai/pricing](https://mastra.ai/pricing)"
          }
        ],
        note: "Versión revisada: @mastra/core 1.91.0, publicada el 18 de diciembre de 2026 según GitHub; el repositorio también tuvo commits el 1 de enero de 2027. Hace falta un terminal. Precios en dólares estadounidenses. Los precios en tu país pueden variar según impuestos locales."
      },
      setup: {
        id: "setup",
        title: "Cómo instalar Mastra",
        content: [
          "**Los pasos siguen las páginas de instalación y de Studio.**"
        ],
        numberedItems: [
          "Instala Node.js y prepara un modelo: una clave de proveedor o un servidor local como LM Studio.",
          "Crea un proyecto con `npm create mastra@latest`.",
          "Arranca el servidor de desarrollo con `npm run dev`.",
          "Abre Studio en `http://localhost:4111` y chatea con el agente de ejemplo.",
          "Antes de que otras personas accedan, añade un proveedor en `server.auth` ([autenticación](https://mastra.ai/docs/studio/auth)).",
          "Para desactivar la telemetría, define `MASTRA_TELEMETRY_DISABLED`."
        ]
      },
      requirements: {
        id: "requirements",
        title: "Qué necesitas",
        itemHeadings: true,
        content: [
          "**Necesitas Node.js y un modelo al que llamar.**"
        ],
        columns: [
          "Elemento",
          "Según las fuentes"
        ],
        rows: [
          {
            Elemento: "Node.js",
            "Según las fuentes": "22.13+ (paquetes); 22.18+ para ejecutar archivos TypeScript directamente, según la guía de instalación"
          },
          {
            Elemento: "Lenguaje",
            "Según las fuentes": "TypeScript"
          },
          {
            Elemento: "Modelo local",
            "Según las fuentes": "LM Studio, Ollama o API compatible con OpenAI"
          },
          {
            Elemento: "Ollama",
            "Según las fuentes": "Requiere el paquete ollama-ai-provider-v2"
          },
          {
            Elemento: "Precio del framework",
            "Según las fuentes": "Gratis bajo Apache 2.0, salvo partes ee"
          },
          {
            Elemento: "Precio plataforma",
            "Según las fuentes": "0, Starter 25, Team 250 dólares al mes"
          }
        ],
        note: "No se halló un mínimo de RAM o VRAM para Mastra; depende del modelo. Precios de la plataforma en dólares, con cargos por uso fuera de los límites."
      },
      localModels: {
        id: "local-models",
        title: "Modelos locales",
        content: [
          "**Mastra se conecta a un servidor local mediante una API compatible con OpenAI.**"
        ],
        items: [
          "**LM Studio:** lo recomienda la [página de modelos](https://mastra.ai/models); el ejemplo usa un id como `lmstudio/qwen/qwen3-30b-a3b-2507` con la URL `http://localhost:1234/v1`.",
          "**Otros servidores:** indica la URL base, no una ruta de chat concreta, y un id con la forma `provider/model`.",
          "**Ollama:** con el paquete `ollama-ai-provider-v2`.",
          "**Tipo de API:** las URL propias usan Chat Completions por defecto."
        ]
      },
      features: {
        id: "key-features",
        title: "Funciones",
        content: [
          "**Cada punto procede de la documentación.**"
        ],
        items: [
          "**Agentes y subagentes.** Un agente puede delegar en agentes especializados.",
          "**Flujos.** Pasos en grafo con ramas, ejecución paralela y pausa y reanudación.",
          "**Memoria.** Historial, recuperación semántica y memoria de observación.",
          "**MCP.** Conecta servidores MCP o publica tus herramientas.",
          "**Studio.** Interfaz web para conversar con agentes y ver trazas."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Ejemplos de uso",
        items: [
          "Chatear con un agente en Studio y cambiar de modelo o temperatura.",
          "Ejecutar un flujo paso a paso con tus datos y ver el paso activo.",
          "Ejecutar una herramienta por separado para depurarla.",
          "Crear un conjunto de pruebas, lanzar experimentos y revisar las puntuaciones."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores comunes",
        items: [
          "**Proteger solo Studio:** las peticiones a la API siguen abiertas si no configuras también `server.auth`.",
          "**Esperar que los datos sobrevivan a un reinicio:** el almacenamiento en memoria los pierde; configura un adaptador.",
          "**Definir herramientas como objetos simples:** según la documentación fallan en silencio; usa `createTool()`.",
          "**Omitir extensiones en las importaciones locales:** provoca errores de importación.",
          "**Falta la clave del proveedor:** un modelo como `openai/<model>` requiere `OPENAI_API_KEY`."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flujo de datos y privacidad",
        content: [
          "**Según la referencia de la CLI, Mastra recoge telemetría por defecto**: sistema, versiones de Mastra y Node.js, identificadores de proyecto y, con la observabilidad configurada, tokens por modelo. Indica que en esos eventos no se envían prompts ni respuestas.",
          "Define MASTRA_TELEMETRY_DISABLED antes de arrancar para desactivarla. La documentación advierte que los eventos del servidor no son anónimos: un ID de proyecto de la plataforma se envía sin hash. Los modelos en la nube reciben lo que tus agentes les mandan."
        ],
        callouts: [
          {
            type: "note",
            text: "No expongas un servidor de desarrollo a Internet. Protege la propia API, no solo Studio, y comprueba qué funciones en producción necesitan licencia empresarial."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quién es",
        items: [
          "**Equipos TypeScript** que quieren agentes y flujos en un framework.",
          "**Desarrolladores con modelos locales** que pueden apuntar Mastra a su servidor.",
          "**Equipos dispuestos a proteger** un servidor antes de desplegarlo."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Límites que conviene saber",
        items: [
          "**Precisión de la memoria:** un [informe de usuario](https://github.com/mastra-ai/mastra/issues/28890) abierto dice que la memoria observacional pierde valores exactos de los resultados de herramientas.",
          "**Condiciones Enterprise:** el plan Enterprise tiene precio a medida; hay que pedirlo a Mastra."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "Competidores y alternativas",
        itemHeadings: true,
        columns: [
          "Herramienta",
          "Licencia",
          "Diferencia principal"
        ],
        rows: [
          {
            Herramienta: "[LangGraph](/es/power-local-llm/langgraph-review)",
            Licencia: "MIT",
            "Diferencia principal": "Biblioteca de agentes en grafo del equipo de LangChain"
          },
          {
            Herramienta: "[CrewAI](/es/power-local-llm/crewai-review)",
            Licencia: "MIT",
            "Diferencia principal": "Framework Python para equipos de agentes con roles"
          },
          {
            Herramienta: "[Pydantic AI](/es/power-local-llm/pydantic-ai-review)",
            Licencia: "MIT",
            "Diferencia principal": "Framework de agentes Python tipado"
          }
        ],
        note: "Licencias según el directorio. Consulta las condiciones actuales en la página de cada proyecto."
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Mastra es gratis?",
            a: "Fuera de los directorios ee, el framework es gratis bajo Apache 2.0. Algunas funciones empresariales exigen licencia de pago en producción y la plataforma tiene planes de pago."
          },
          {
            q: "¿Funciona con Ollama?",
            a: "Sí, con el paquete ollama-ai-provider-v2. Cadenas como ollama/nombre no las resuelve el enrutador."
          },
          {
            q: "¿Puedo desactivar la telemetría?",
            a: "Sí, con MASTRA_TELEMETRY_DISABLED; según la documentación cubre CLI, servidor y analítica de Studio."
          },
          {
            q: "¿Es de código abierto?",
            a: "La mayor parte es Apache 2.0. El código de ee solo es consultable y requiere licencia en producción."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "Mastra encaja con desarrolladores TypeScript que quieren agentes, flujos y memoria en un solo sitio y pueden ejecutar modelos en local. Antes de desplegar, protege la API, decide sobre la telemetría y comprueba si usas funciones empresariales."
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[Sitio de Mastra](https://mastra.ai) — sitio oficial.",
          "[Autenticación de Studio](https://mastra.ai/docs/studio/auth) — acceso sin autenticación.",
          "[Referencia de CLI y telemetría](https://mastra.ai/reference/cli/mastra) — comandos y telemetría.",
          "[Documentación de modelos](https://mastra.ai/models) — enrutado y modelos locales.",
          "[Documentación de licencia](https://mastra.ai/docs/license) — Apache 2.0 y parte empresarial.",
          "[Precios](https://mastra.ai/pricing) — planes y cargos de la plataforma.",
          "[Aviso GHSA-8982-g8xm-3x5h](https://github.com/mastra-ai/mastra/security/advisories/GHSA-8982-g8xm-3x5h) — aviso de seguridad del 12 de octubre de 2026.",
          "[Versión @mastra/core 1.91.0](https://github.com/mastra-ai/mastra/releases/tag/%40mastra/core%401.91.0) — versión del 18 de diciembre de 2026.",
          "[Instalación](https://mastra.ai/docs/getting-started/installation): requisitos y solución de problemas, leído el 1 de enero de 2027.",
          "[Visión general de Studio](https://mastra.ai/docs/studio/overview): arranque y funciones, leído el 1 de enero de 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[LangGraph](/es/power-local-llm/langgraph-review) — Biblioteca de agentes en grafo del equipo de LangChain",
          "[CrewAI](/es/power-local-llm/crewai-review) — Framework Python para equipos de agentes con roles",
          "[Pydantic AI](/es/power-local-llm/pydantic-ai-review) — Framework de agentes Python tipado",
          "[Directorio de software de IA local](/es/directory) — el catálogo completo de herramientas de IA local."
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
    title: "Análise do Mastra: agentes TypeScript com modelos locais",
    seoTitle: "Análise do Mastra: agentes TypeScript com modelos locais",
    intro: "O [Mastra](https://mastra.ai) é um framework TypeScript para criar agentes de IA e workflows, com uma interface web chamada Studio. Pode usar modelos locais pelo LM Studio, Ollama ou outro servidor compatível com OpenAI. A versão analisada é a @mastra/core 1.91.0, de 18 de dezembro de 2026.",
    metaDescription: "O Mastra é um framework TypeScript para agentes, workflows e memória que pode chamar modelos locais, com a interface Studio e rotas de API próprias.",
    twitterDescription: "O Mastra é um framework TypeScript para agentes, workflows e memória que pode chamar modelos locais, com a interface Studio e rotas de API próprias.",
    audience: "Desenvolvedores TypeScript que criam agentes e querem rodar modelos no próprio hardware ou no provedor que escolherem.",
    readTime: "5 min de leitura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "análise mastra",
    targetKeywords: [
      "análise mastra",
      "mastra",
      "mastra ollama",
      "mastra modelos locais",
      "mastra telemetria",
      "mastra licença"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**O Mastra é um framework TypeScript para agentes, workflows e memória que pode chamar modelos locais e oferece, segundo a [documentação](https://mastra.ai/docs/studio/overview), a interface web Studio para conversar com agentes e executar workflows passo a passo.** **O Studio e as rotas da API ficam abertos até você configurar a autenticação: adicione-a antes que outras pessoas alcancem o servidor.**",
    quickAnswerTop: {
      pt: {
        question: "O Mastra funciona com modelos locais?",
        answer: "Sim. A documentação recomenda o LM Studio e aceita qualquer endpoint compatível com OpenAI. O Ollama funciona com um pacote de provedor do AI SDK à parte. No mais, o início rápido direciona projetos novos a provedores na nuvem.",
        bullets: [
          "Núcleo sob Apache 2.0; recursos corporativos com licença própria.",
          "Exige Node.js 22.13 ou mais recente.",
          "Telemetria ativa por padrão, mas pode ser desligada.",
          "Versão analisada: 1.91.0, de 18 de dezembro de 2026."
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "Resposta rápida",
        anchor: "quick-answer"
      },
      {
        label: "Antes de instalar o Mastra",
        anchor: "before-you-install"
      },
      {
        label: "O que é o Mastra?",
        anchor: "what-is-mastra"
      },
      {
        label: "Como obter",
        anchor: "get-it"
      },
      {
        label: "Como instalar o Mastra",
        anchor: "setup"
      },
      {
        label: "O que você precisa",
        anchor: "requirements"
      },
      {
        label: "Modelos locais",
        anchor: "local-models"
      },
      {
        label: "Recursos",
        anchor: "key-features"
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
        label: "Fluxo de dados e privacidade",
        anchor: "privacy"
      },
      {
        label: "Para quem serve",
        anchor: "who-should-use"
      },
      {
        label: "Limites a conhecer",
        anchor: "who-should-not-use"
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
            text: "O Mastra é um framework TypeScript de código aberto para agentes, com hospedagem paga opcional."
          },
          {
            type: "plain-terms",
            text: "Você escreve agentes e workflows em TypeScript, testa no navegador e os conecta a um modelo local ou na nuvem."
          }
        ],
        items: [
          "Preço: o framework é grátis; a plataforma começa em 0 dólar por mês.",
          "Acesso: sem login até você configurar a autenticação.",
          "Telemetria: ativa por padrão; MASTRA_TELEMETRY_DISABLED desliga.",
          "Licença: Apache 2.0, exceto as pastas ee, com código apenas visível.",
          "Manutenção: versão 1.91.0 de 18 de dezembro de 2026."
        ],
        callouts: [
          {
            type: "note",
            text: "O PromptQuorum não testou o Mastra na prática. Esta análise se baseia na documentação, no repositório e nos avisos públicos de segurança."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar o Mastra",
        content: "**Planeje autenticação e telemetria antes de colocar um servidor Mastra em uma rede.**",
        items: [
          "Vale saber antes: sem autenticação, o Studio e todas as rotas da API ficam publicamente acessíveis, segundo a [documentação](https://mastra.ai/docs/studio/auth). Na plataforma da Mastra, o Studio recebe por padrão um login da plataforma.",
          "Limite conhecido: um login configurado só para o Studio não protege a API, alerta a mesma página.",
          "Atenção: um [aviso de segurança](https://github.com/mastra-ai/mastra/security/advisories/GHSA-8982-g8xm-3x5h) de gravidade alta, de 12 de outubro de 2026, atinge versões antigas do servidor e do deployer; atualize antes de expor.",
          "Alternativas: [LangGraph](/pt/power-local-llm/langgraph-review), [CrewAI](/pt/power-local-llm/crewai-review) ou [Pydantic AI](/pt/power-local-llm/pydantic-ai-review)."
        ],
        note: "Documentos e avisos públicos lidos em 25 de dezembro de 2026; páginas de instalação, Studio e modelos em 1 de janeiro de 2027."
      },
      overview: {
        id: "what-is-mastra",
        title: "O que é o Mastra?",
        content: [
          "**O Mastra oferece a desenvolvedores TypeScript agentes, workflows em grafo, memória, avaliações e MCP.** O servidor de desenvolvimento serve o Studio na porta 4111 do localhost para conversar com agentes e inspecionar execuções.",
          "A empresa é a Kepler Software Inc., de Delaware, que atua como Mastra. O código está em [mastra-ai/mastra](https://github.com/mastra-ai/mastra)."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Como obter",
        itemHeadings: true,
        content: [
          "**Um projeto Mastra é criado com npm; é um framework para desenvolvedores, não um app de desktop.**"
        ],
        columns: [
          "Opção",
          "Como obter"
        ],
        rows: [
          {
            "Opção": "Criar um projeto",
            "Como obter": "`npm create mastra@latest`"
          },
          {
            "Opção": "Documentação",
            "Como obter": "[mastra.ai/docs](https://mastra.ai/docs)"
          },
          {
            "Opção": "Modelos",
            "Como obter": "[mastra.ai/models](https://mastra.ai/models)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[github.com/mastra-ai/mastra](https://github.com/mastra-ai/mastra)"
          },
          {
            "Opção": "Preços da plataforma",
            "Como obter": "[mastra.ai/pricing](https://mastra.ai/pricing)"
          }
        ],
        note: "Versão analisada: @mastra/core 1.91.0, publicada em 18 de dezembro de 2026 segundo o GitHub; o repositório também teve commits em 1 de janeiro de 2027. É necessário um terminal. Preços em dólares americanos. Os preços no Brasil podem variar bastante devido a impostos de importação."
      },
      setup: {
        id: "setup",
        title: "Como instalar o Mastra",
        content: [
          "**Os passos seguem as páginas de instalação e do Studio.**"
        ],
        numberedItems: [
          "Instale o Node.js e deixe um modelo pronto: chave de um provedor ou um servidor local como o LM Studio.",
          "Crie um projeto com `npm create mastra@latest`.",
          "Inicie o servidor de desenvolvimento com `npm run dev`.",
          "Abra o Studio em `http://localhost:4111` e converse com o agente de exemplo.",
          "Antes que outros acessem o servidor, adicione um provedor em `server.auth` ([autenticação](https://mastra.ai/docs/studio/auth)).",
          "Para desativar a telemetria, defina `MASTRA_TELEMETRY_DISABLED`."
        ]
      },
      requirements: {
        id: "requirements",
        title: "O que você precisa",
        itemHeadings: true,
        content: [
          "**Você precisa do Node.js e de um modelo para chamar.**"
        ],
        columns: [
          "Item",
          "Segundo as fontes"
        ],
        rows: [
          {
            Item: "Node.js",
            "Segundo as fontes": "22.13+ (pacotes); 22.18+ para executar arquivos TypeScript diretamente, segundo a instalação"
          },
          {
            Item: "Linguagem",
            "Segundo as fontes": "TypeScript"
          },
          {
            Item: "Modelo local",
            "Segundo as fontes": "LM Studio, Ollama ou API compatível com OpenAI"
          },
          {
            Item: "Ollama",
            "Segundo as fontes": "Precisa do pacote ollama-ai-provider-v2"
          },
          {
            Item: "Preço do framework",
            "Segundo as fontes": "Grátis sob Apache 2.0, exceto partes ee"
          },
          {
            Item: "Preço da plataforma",
            "Segundo as fontes": "0, Starter 25, Team 250 dólares por mês"
          }
        ],
        note: "Não achamos mínimo de RAM ou VRAM para o Mastra; depende do modelo. Preços da plataforma em dólares, com cobranças por uso acima dos limites."
      },
      localModels: {
        id: "local-models",
        title: "Modelos locais",
        content: [
          "**O Mastra se conecta a um servidor local por uma API compatível com OpenAI.**"
        ],
        items: [
          "**LM Studio:** recomendado pela [página de modelos](https://mastra.ai/models); o exemplo usa um id como `lmstudio/qwen/qwen3-30b-a3b-2507` com a URL `http://localhost:1234/v1`.",
          "**Outros servidores:** informe a URL base, não uma rota de chat específica, e um id no formato `provider/model`.",
          "**Ollama:** pelo pacote `ollama-ai-provider-v2`.",
          "**Tipo de API:** URLs próprias usam Chat Completions por padrão."
        ]
      },
      features: {
        id: "key-features",
        title: "Recursos",
        content: [
          "**Cada item vem da documentação.**"
        ],
        items: [
          "**Agentes e subagentes.** Um agente pode delegar a agentes especializados.",
          "**Workflows.** Passos em grafo com ramos, execução paralela e pausa e retomada.",
          "**Memória.** Histórico, recuperação semântica e memória de observação.",
          "**MCP.** Conecte servidores MCP ou publique suas ferramentas.",
          "**Studio.** Interface web para conversar com agentes e ver rastros."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemplos de uso",
        items: [
          "Conversar com um agente no Studio e trocar modelo ou temperatura.",
          "Executar um workflow passo a passo com sua entrada e acompanhar a etapa ativa.",
          "Rodar uma ferramenta isolada para depurá-la.",
          "Criar um conjunto de testes, rodar experimentos e ver as notas."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        items: [
          "**Proteger só o Studio:** as requisições à API continuam abertas sem `server.auth` também.",
          "**Esperar que os dados sobrevivam a um reinício:** o armazenamento em memória os perde; configure um adaptador.",
          "**Definir ferramentas como objetos simples:** segundo a documentação, falham em silêncio; use `createTool()`.",
          "**Omitir extensões nos imports locais:** causa erros de importação.",
          "**Falta a chave do provedor:** um modelo como `openai/<model>` precisa de `OPENAI_API_KEY`."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Fluxo de dados e privacidade",
        content: [
          "**Segundo a referência da CLI, o Mastra coleta telemetria por padrão**: sistema, versões do Mastra e do Node.js, identificadores de projeto e, com observabilidade configurada, tokens por modelo. Ela diz que nesses eventos não são enviados prompts nem respostas.",
          "Defina MASTRA_TELEMETRY_DISABLED antes de iniciar para desativar. A documentação avisa que os eventos do servidor não são anônimos: um ID de projeto da plataforma é enviado sem hash. Modelos na nuvem recebem o que seus agentes enviam."
        ],
        callouts: [
          {
            type: "note",
            text: "Não exponha um servidor de desenvolvimento à internet. Proteja a própria API, não só o Studio, e verifique quais recursos em produção exigem licença corporativa."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quem serve",
        items: [
          "**Equipes TypeScript** que querem agentes e workflows em um framework.",
          "**Desenvolvedores com modelos locais** que apontam o Mastra para o próprio servidor.",
          "**Equipes dispostas a proteger** um servidor antes de publicá-lo."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Limites a conhecer",
        items: [
          "**Precisão da memória:** um [relato de usuário](https://github.com/mastra-ai/mastra/issues/28890) ainda aberto diz que a memória observacional perde valores exatos dos resultados de ferramentas.",
          "**Condições Enterprise:** o plano Enterprise tem preço sob consulta; é preciso pedir à Mastra."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "Concorrentes e alternativas",
        itemHeadings: true,
        columns: [
          "Ferramenta",
          "Licença",
          "Principal diferença"
        ],
        rows: [
          {
            Ferramenta: "[LangGraph](/pt/power-local-llm/langgraph-review)",
            "Licença": "MIT",
            "Principal diferença": "Biblioteca de agentes em grafo da equipe do LangChain"
          },
          {
            Ferramenta: "[CrewAI](/pt/power-local-llm/crewai-review)",
            "Licença": "MIT",
            "Principal diferença": "Framework Python para equipes de agentes com papéis"
          },
          {
            Ferramenta: "[Pydantic AI](/pt/power-local-llm/pydantic-ai-review)",
            "Licença": "MIT",
            "Principal diferença": "Framework de agentes Python tipado"
          }
        ],
        note: "Licenças conforme o diretório. Confira os termos atuais na página de cada projeto."
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "O Mastra é grátis?",
            a: "Fora das pastas ee, o framework é grátis sob Apache 2.0. Alguns recursos corporativos exigem licença paga em produção, e a plataforma tem planos pagos."
          },
          {
            q: "Funciona com Ollama?",
            a: "Sim, com o pacote ollama-ai-provider-v2. Strings como ollama/nome não são resolvidas pelo roteador."
          },
          {
            q: "Posso desligar a telemetria?",
            a: "Sim, com MASTRA_TELEMETRY_DISABLED; segundo a documentação, vale para CLI, servidor e análises do Studio."
          },
          {
            q: "É de código aberto?",
            a: "A maior parte é Apache 2.0. O código em ee é apenas visível e exige licença em produção."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: "O Mastra serve a desenvolvedores TypeScript que querem agentes, workflows e memória em um só lugar e podem rodar modelos localmente. Antes de publicar, proteja a API, decida sobre a telemetria e verifique se usa recursos corporativos."
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[Site do Mastra](https://mastra.ai) — site oficial.",
          "[Autenticação do Studio](https://mastra.ai/docs/studio/auth) — acesso sem autenticação.",
          "[Referência da CLI e telemetria](https://mastra.ai/reference/cli/mastra) — comandos e telemetria.",
          "[Documentação de modelos](https://mastra.ai/models) — roteamento e modelos locais.",
          "[Documentação de licença](https://mastra.ai/docs/license) — Apache 2.0 e parte corporativa.",
          "[Preços](https://mastra.ai/pricing) — planos e cobranças da plataforma.",
          "[Aviso GHSA-8982-g8xm-3x5h](https://github.com/mastra-ai/mastra/security/advisories/GHSA-8982-g8xm-3x5h) — aviso de segurança de 12 de outubro de 2026.",
          "[Versão @mastra/core 1.91.0](https://github.com/mastra-ai/mastra/releases/tag/%40mastra/core%401.91.0) — versão de 18 de dezembro de 2026.",
          "[Instalação](https://mastra.ai/docs/getting-started/installation): pré-requisitos e solução de problemas, lido em 1 de janeiro de 2027.",
          "[Visão geral do Studio](https://mastra.ai/docs/studio/overview): como iniciar e o que faz, lido em 1 de janeiro de 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leitura relacionada",
        items: [
          "[LangGraph](/pt/power-local-llm/langgraph-review) — Biblioteca de agentes em grafo da equipe do LangChain",
          "[CrewAI](/pt/power-local-llm/crewai-review) — Framework Python para equipes de agentes com papéis",
          "[Pydantic AI](/pt/power-local-llm/pydantic-ai-review) — Framework de agentes Python tipado",
          "[Diretório de software de IA local](/pt/directory) — o catálogo completo de ferramentas de IA local."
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
    title: "Mastraレビュー：TypeScriptのAIエージェント基盤",
    seoTitle: "Mastraレビュー：TypeScriptのAIエージェント基盤",
    intro: "[Mastra](https://mastra.ai)はAIエージェントとワークフローを作るTypeScriptフレームワークで、Studioというブラウザー画面があります。LM Studio、Ollama、その他のOpenAI互換サーバー経由でローカルモデルを使えます。確認した版は2026年12月18日の@mastra/core 1.91.0です。",
    metaDescription: "MastraはエージェントやワークフローとメモリのためのTypeScriptフレームワークで、ローカルモデルを呼び出せ、StudioのUIとAPIルートを備えます。導入と制限を解説します。",
    twitterDescription: "MastraはエージェントやワークフローとメモリのためのTypeScriptフレームワークで、ローカルモデルを呼び出せ、StudioのUIとAPIルートを備えます。導入と制限を解説します。",
    audience: "手元のハードウェアや好みの提供元でモデルを動かしながら、エージェントを作るTypeScript開発者。",
    readTime: "5分で読める",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "mastra レビュー",
    targetKeywords: [
      "mastra レビュー",
      "mastra",
      "mastra ollama",
      "mastra ローカルモデル",
      "mastra テレメトリ",
      "mastra ライセンス"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Mastraはローカルモデルを呼び出せる、エージェント、ワークフロー、メモリ向けのTypeScriptフレームワークです。[ドキュメント](https://mastra.ai/docs/studio/overview)によれば、ブラウザー画面のStudioでエージェントと対話し、ワークフローを一歩ずつ実行できます。** **認証を設定するまでStudioとAPIルートは公開状態なので、他人がサーバーに届く前に設定してください。**",
    quickAnswerTop: {
      ja: {
        question: "ローカルモデルで使えますか？",
        answer: "使えます。公式はLM Studioを推奨し、OpenAI互換のエンドポイントも指定できます。Ollamaは別のAI SDK提供パッケージで利用します。クイックスタートは通常クラウド提供元を案内します。",
        bullets: [
          "中核はApache 2.0、企業向け機能は独自ライセンスです。",
          "Node.js 22.13以上が必要です。",
          "テレメトリは初期状態で有効で、無効化できます。",
          "確認した版は2026年12月18日の1.91.0です。"
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "簡単な答え",
        anchor: "quick-answer"
      },
      {
        label: "Mastraをインストールする前に",
        anchor: "before-you-install"
      },
      {
        label: "Mastraとは",
        anchor: "what-is-mastra"
      },
      {
        label: "入手方法",
        anchor: "get-it"
      },
      {
        label: "Mastraの導入手順",
        anchor: "setup"
      },
      {
        label: "必要な環境",
        anchor: "requirements"
      },
      {
        label: "ローカルモデル",
        anchor: "local-models"
      },
      {
        label: "機能",
        anchor: "key-features"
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
        label: "データの流れとプライバシー",
        anchor: "privacy"
      },
      {
        label: "向いている人",
        anchor: "who-should-use"
      },
      {
        label: "知っておきたい制約",
        anchor: "who-should-not-use"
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
            text: "Mastraはオープンソースのエージェント用TypeScriptフレームワークで、有料ホスティングは任意です。"
          },
          {
            type: "plain-terms",
            text: "TypeScriptでエージェントを書き、ブラウザで試して、ローカルかクラウドのモデルにつなぎます。"
          }
        ],
        items: [
          "価格：フレームワークは無料、プラットフォームは月0ドルから。",
          "アクセス：認証を設定するまでログインは不要です。",
          "テレメトリ：初期状態で有効。MASTRA_TELEMETRY_DISABLEDで停止します。",
          "ライセンス：eeディレクトリ（ソース公開のみ）を除きApache 2.0。",
          "保守状況：2026年12月18日のバージョン1.91.0。"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorumはMastraを実機で試していません。本レビューはドキュメント、リポジトリ、公開セキュリティ情報に基づきます。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Mastraをインストールする前に",
        content: "**Mastraのサーバーをネットワークに置く前に、認証とテレメトリを決めてください。**",
        items: [
          "先に知っておきたい点：[ドキュメント](https://mastra.ai/docs/studio/auth)によると、認証がなければStudioとすべてのAPIルートは公開状態です。Mastraのプラットフォームに配置したStudioには、既定でプラットフォームのログインが付きます。",
          "既知の制限：Studioだけに認証を設定してもAPIは守られないと同じページが注意しています。",
          "注意：2026年10月12日の深刻度「高」の[勧告](https://github.com/mastra-ai/mastra/security/advisories/GHSA-8982-g8xm-3x5h)は、古いサーバーとデプロイヤーが対象です。公開前に更新してください。",
          "代替：[LangGraph](/ja/power-local-llm/langgraph-review)、[CrewAI](/ja/power-local-llm/crewai-review)、[Pydantic AI](/ja/power-local-llm/pydantic-ai-review)。"
        ],
        note: "文書と公開勧告は2026年12月25日、インストール・Studio・モデルの各ページは2027年1月1日に確認。"
      },
      overview: {
        id: "what-is-mastra",
        title: "Mastraとは",
        content: [
          "**Mastraは、エージェント、グラフ型ワークフロー、記憶、評価、MCPをTypeScriptで提供します。** 開発サーバーはlocalhostの4111番でStudioを開き、エージェントとの会話や実行の確認ができます。",
          "開発元はデラウェア州法人のKepler Software Inc.で、Mastraの名で事業をしています。コードは[mastra-ai/mastra](https://github.com/mastra-ai/mastra)にあります。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "入手方法",
        itemHeadings: true,
        content: [
          "**Mastraはnpmでプロジェクトを作る開発者向けフレームワークで、デスクトップアプリではありません。**"
        ],
        columns: [
          "項目",
          "入手方法"
        ],
        rows: [
          {
            "項目": "プロジェクト作成",
            "入手方法": "`npm create mastra@latest`"
          },
          {
            "項目": "ドキュメント",
            "入手方法": "[mastra.ai/docs](https://mastra.ai/docs)"
          },
          {
            "項目": "モデル",
            "入手方法": "[mastra.ai/models](https://mastra.ai/models)"
          },
          {
            "項目": "ソースコード",
            "入手方法": "[github.com/mastra-ai/mastra](https://github.com/mastra-ai/mastra)"
          },
          {
            "項目": "プラットフォーム料金",
            "入手方法": "[mastra.ai/pricing](https://mastra.ai/pricing)"
          }
        ],
        note: "確認した版は@mastra/core 1.91.0で、GitHubによると2026年12月18日公開です。リポジトリには2027年1月1日のコミットもあります。ターミナルが必要です。価格は米ドル表記です。日本での価格は地域や販売店によって異なります。"
      },
      setup: {
        id: "setup",
        title: "Mastraの導入手順",
        content: [
          "**インストールとStudioのページに沿っています。**"
        ],
        numberedItems: [
          "Node.jsを入れ、モデルを用意します（事業者のキー、またはLM Studioなどのローカルサーバー）。",
          "`npm create mastra@latest`でプロジェクトを作成します。",
          "`npm run dev`で開発サーバーを起動します。",
          "`http://localhost:4111`でStudioを開き、サンプルエージェントと対話します。",
          "他人がアクセスする前に`server.auth`に認証プロバイダーを追加します（[認証](https://mastra.ai/docs/studio/auth)）。",
          "テレメトリーを止めるには`MASTRA_TELEMETRY_DISABLED`を設定します。"
        ]
      },
      requirements: {
        id: "requirements",
        title: "必要な環境",
        itemHeadings: true,
        content: [
          "**Node.jsと、呼び出すモデルが必要です。**"
        ],
        columns: [
          "項目",
          "情報源の記載"
        ],
        rows: [
          {
            "項目": "Node.js",
            "情報源の記載": "パッケージは22.13以上。インストール文書によると、TypeScriptファイルの直接実行は22.18以上"
          },
          {
            "項目": "言語",
            "情報源の記載": "TypeScript"
          },
          {
            "項目": "ローカルモデル",
            "情報源の記載": "LM Studio、Ollama、OpenAI互換API"
          },
          {
            "項目": "Ollama",
            "情報源の記載": "ollama-ai-provider-v2が必要"
          },
          {
            "項目": "フレームワーク料金",
            "情報源の記載": "ee部分以外はApache 2.0で無料"
          },
          {
            "項目": "プラットフォーム料金",
            "情報源の記載": "月0、Starter 25、Team 250ドル"
          }
        ],
        note: "Mastra本体のRAMやVRAMの下限は見つからず、モデル次第です。料金は米ドルで、枠を超えると従量課金があります。"
      },
      localModels: {
        id: "local-models",
        title: "ローカルモデル",
        content: [
          "**MastraはOpenAI互換APIでローカルサーバーに接続します。**"
        ],
        items: [
          "**LM Studio：**[モデルのページ](https://mastra.ai/models)が推奨しています。例では`lmstudio/qwen/qwen3-30b-a3b-2507`のようなidと`http://localhost:1234/v1`を使います。",
          "**その他のサーバー：**個別のチャット経路ではなくベースURLを指定し、idは`provider/model`の形にします。",
          "**Ollama：**`ollama-ai-provider-v2`パッケージを使います。",
          "**API形式：**独自URLは既定でChat Completions APIを使います。"
        ]
      },
      features: {
        id: "key-features",
        title: "機能",
        content: [
          "**各項目はドキュメントに基づきます。**"
        ],
        items: [
          "**エージェントとサブエージェント。** 専門エージェントに作業を任せられます。",
          "**ワークフロー。** 分岐、並列実行、中断と再開を持つグラフ型の手順です。",
          "**記憶。** 会話履歴、意味検索、観察型の記憶があります。",
          "**MCP。** MCPサーバーへの接続や、ツールの公開ができます。",
          "**Studio。** エージェントと会話し、トレースを見るブラウザ画面です。"
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使用例",
        items: [
          "Studioでエージェントと対話し、モデルや温度を切り替える。",
          "独自の入力でワークフローを一歩ずつ実行し、実行中の段階を確認する。",
          "ツール単体を実行してデバッグする。",
          "テストデータセットを作り、実験を実行して採点結果を確認する。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくある失敗",
        items: [
          "**Studioだけを保護する：**`server.auth`も設定しないとAPIは開いたままです。",
          "**再起動後もデータが残ると考える：**インメモリ保存は失われます。ストレージアダプターを設定してください。",
          "**ツールを素のオブジェクトで書く：**文書によると黙って実行されません。`createTool()`を使います。",
          "**ローカルimportの拡張子を省く：**importエラーになります。",
          "**プロバイダーキーがない：**`openai/<model>`のようなモデルには`OPENAI_API_KEY`が必要です。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "データの流れとプライバシー",
        content: [
          "**CLIリファレンスによると、Mastraは初期状態でテレメトリを収集します。** OS、MastraとNode.jsの版、プロジェクト識別子、観測機能を設定した場合はモデル別のトークン数です。このトークン通知にプロンプトや回答は含まれないとされています。",
          "停止するには起動前にMASTRA_TELEMETRY_DISABLEDを設定します。サーバーの通知は匿名ではなく、プラットフォームのプロジェクトIDはハッシュ化せず送られると記載されています。クラウドモデルにはエージェントが送る内容が届きます。"
        ],
        callouts: [
          {
            type: "note",
            text: "開発サーバーをインターネットに公開しないでください。StudioだけでなくAPI自体を認証で保護し、本番で企業ライセンスが必要な機能を確認してください。"
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "向いている人",
        items: [
          "**エージェントとワークフローを一つの基盤で扱いたいTypeScriptチーム。**",
          "**自前サーバーのローカルモデルにつなげたい開発者。**",
          "**公開前に認証でサーバーを保護できるチーム。**"
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "知っておきたい制約",
        items: [
          "**メモリの正確性：**未解決の[利用者報告](https://github.com/mastra-ai/mastra/issues/28890)は、observational memoryがツール結果の正確な値を失うと指摘しています。",
          "**Enterpriseの条件：**Enterpriseプランは個別価格で、Mastraに見積もりを依頼します。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "競合と代替",
        itemHeadings: true,
        columns: [
          "ツール",
          "ライセンス",
          "主な違い"
        ],
        rows: [
          {
            "ツール": "[LangGraph](/ja/power-local-llm/langgraph-review)",
            "ライセンス": "MIT",
            "主な違い": "LangChainチームのグラフ型エージェントライブラリ"
          },
          {
            "ツール": "[CrewAI](/ja/power-local-llm/crewai-review)",
            "ライセンス": "MIT",
            "主な違い": "役割を持つエージェント群のPythonフレームワーク"
          },
          {
            "ツール": "[Pydantic AI](/ja/power-local-llm/pydantic-ai-review)",
            "ライセンス": "MIT",
            "主な違い": "型付きのPythonエージェントフレームワーク"
          }
        ],
        note: "ライセンスはディレクトリ掲載に基づきます。最新の条件は各プロジェクトのページで確認してください。"
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "無料ですか？",
            a: "eeディレクトリ以外はApache 2.0で無料です。一部の企業向け機能は本番で有料ライセンスが必要で、ホスティングには有料プランがあります。"
          },
          {
            q: "Ollamaで使えますか？",
            a: "ollama-ai-provider-v2を使えば可能です。ollama/名前の指定はルーターでは解決されません。"
          },
          {
            q: "テレメトリは切れますか？",
            a: "MASTRA_TELEMETRY_DISABLEDで切れます。CLI、サーバー、Studioの分析が対象と記載されています。"
          },
          {
            q: "オープンソースですか？",
            a: "大部分はApache 2.0です。eeのコードはソース公開のみで、本番利用にはライセンスが必要です。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "結論",
        content: "Mastraは、エージェント・ワークフロー・記憶を一か所で扱い、モデルをローカルで動かしたいTypeScript開発者に向いています。公開前にAPIを保護し、テレメトリの扱いを決め、企業向け機能を使うか確認してください。"
      },
      sources: {
        id: "sources",
        title: "出典",
        items: [
          "[Mastra公式サイト](https://mastra.ai) — 公式サイト。",
          "[Studioの認証](https://mastra.ai/docs/studio/auth) — 認証がない場合のアクセス。",
          "[CLIリファレンスとテレメトリ](https://mastra.ai/reference/cli/mastra) — コマンドとテレメトリ。",
          "[モデルのドキュメント](https://mastra.ai/models) — モデル指定とローカルモデル。",
          "[ライセンスのドキュメント](https://mastra.ai/docs/license) — Apache 2.0と企業向けの区分。",
          "[料金](https://mastra.ai/pricing) — プランと料金。",
          "[勧告GHSA-8982-g8xm-3x5h](https://github.com/mastra-ai/mastra/security/advisories/GHSA-8982-g8xm-3x5h) — 2026年10月12日の勧告。",
          "[リリース@mastra/core 1.91.0](https://github.com/mastra-ai/mastra/releases/tag/%40mastra/core%401.91.0) — 2026年12月18日のリリース。",
          "[インストール](https://mastra.ai/docs/getting-started/installation)：前提条件とトラブル対処（2027年1月1日確認）。",
          "[Studioの概要](https://mastra.ai/docs/studio/overview)：起動方法と機能（2027年1月1日確認）。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[LangGraph](/ja/power-local-llm/langgraph-review) — LangChainチームのグラフ型エージェントライブラリ",
          "[CrewAI](/ja/power-local-llm/crewai-review) — 役割を持つエージェント群のPythonフレームワーク",
          "[Pydantic AI](/ja/power-local-llm/pydantic-ai-review) — 型付きのPythonエージェントフレームワーク",
          "[ローカルAIソフトウェア一覧](/ja/directory) — ローカルAIツールの全カタログ。"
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
    title: "Mastra 评测：支持本地模型的 TypeScript 框架",
    seoTitle: "Mastra 评测：支持本地模型的 TypeScript 框架",
    intro: "[Mastra](https://mastra.ai) 是用于构建 AI 智能体和工作流的 TypeScript 框架，带有名为 Studio 的浏览器界面。可通过 LM Studio、Ollama 或其他 OpenAI 兼容服务器使用本地模型。查阅版本为 2026 年 12 月 18 日的 @mastra/core 1.91.0。",
    metaDescription: "Mastra 是面向智能体、工作流和记忆的 TypeScript 框架，可调用本地模型，带有 Studio 界面和 API 路由。介绍部署与限制。",
    twitterDescription: "Mastra 是面向智能体、工作流和记忆的 TypeScript 框架，可调用本地模型，带有 Studio 界面和 API 路由。介绍部署与限制。",
    audience: "使用 TypeScript 构建智能体、希望在自有硬件或自选提供方上运行模型的开发者。",
    readTime: "阅读约5分钟",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "mastra 评测",
    targetKeywords: [
      "mastra 评测",
      "mastra",
      "mastra ollama",
      "mastra 本地模型",
      "mastra 遥测",
      "mastra 许可证"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Mastra 是可调用本地模型的 TypeScript 智能体、工作流与记忆框架；据[文档](https://mastra.ai/docs/studio/overview)，它的浏览器界面 Studio 可与智能体对话，并逐步运行工作流。** **在配置身份验证之前，Studio 和 API 路由都是开放的，请在他人能访问服务器前完成配置。**",
    quickAnswerTop: {
      zh: {
        question: "Mastra 能用本地模型吗？",
        answer: "可以。文档推荐 LM Studio，也接受任何兼容 OpenAI 的端点。Ollama 需要单独的 AI SDK 提供方软件包。快速入门通常让新项目使用云端提供方。",
        bullets: [
          "核心为 Apache 2.0；企业功能另有许可证。",
          "需要 Node.js 22.13 或更高版本。",
          "遥测默认开启，可关闭。",
          "查阅版本为 2026年12月18日的 1.91.0。"
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "快速回答",
        anchor: "quick-answer"
      },
      {
        label: "安装 Mastra 之前",
        anchor: "before-you-install"
      },
      {
        label: "Mastra 是什么？",
        anchor: "what-is-mastra"
      },
      {
        label: "获取方式",
        anchor: "get-it"
      },
      {
        label: "如何安装 Mastra",
        anchor: "setup"
      },
      {
        label: "使用条件",
        anchor: "requirements"
      },
      {
        label: "本地模型支持",
        anchor: "local-models"
      },
      {
        label: "功能",
        anchor: "key-features"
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
        label: "数据流向与隐私",
        anchor: "privacy"
      },
      {
        label: "适合谁",
        anchor: "who-should-use"
      },
      {
        label: "需要了解的限制",
        anchor: "who-should-not-use"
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
            text: "Mastra 是开源的 TypeScript 智能体框架，付费托管为可选项。"
          },
          {
            type: "plain-terms",
            text: "用 TypeScript 编写智能体和工作流，在浏览器里试用，并连接本地或云端模型。"
          }
        ],
        items: [
          "价格：框架免费；平台每月 0 美元起。",
          "访问：配置身份验证之前无需登录。",
          "遥测：默认开启，MASTRA_TELEMETRY_DISABLED 可关闭。",
          "许可证：除 ee 目录（仅源码可见）外为 Apache 2.0。",
          "维护情况：版本 1.91.0（2026 年 12 月 18 日）。"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum 未对 Mastra 进行实机体验。本评测依据文档、代码仓库和公开安全公告。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "安装 Mastra 之前",
        content: "**在把 Mastra 服务器放到网络上之前，先安排好身份验证和遥测。**",
        items: [
          "需要先了解：据[文档](https://mastra.ai/docs/studio/auth)，未配置身份验证时 Studio 和全部 API 路由可公开访问。部署在 Mastra 平台上的 Studio 默认带有平台登录。",
          "已知限制：同一页面提醒，只给 Studio 配置登录并不能保护 API。",
          "注意：2026年10月12日的高危[安全公告](https://github.com/mastra-ai/mastra/security/advisories/GHSA-8982-g8xm-3x5h)涉及旧版服务器和部署器，对外开放前请先升级。",
          "替代方案：[LangGraph](/zh/power-local-llm/langgraph-review)、[CrewAI](/zh/power-local-llm/crewai-review) 或 [Pydantic AI](/zh/power-local-llm/pydantic-ai-review)。"
        ],
        note: "文档与公开公告于 2026年12月25日查阅；安装、Studio 和模型页面于 2027 年 1 月 1 日查阅。"
      },
      overview: {
        id: "what-is-mastra",
        title: "Mastra 是什么？",
        content: [
          "**Mastra 为 TypeScript 开发者提供智能体、图式工作流、记忆、评测和 MCP。** 开发服务器在 localhost 的 4111 端口提供 Studio，可与智能体对话并查看运行记录。",
          "背后公司为 Kepler Software Inc.，一家以 Mastra 名义经营的特拉华州公司。代码位于 [mastra-ai/mastra](https://github.com/mastra-ai/mastra)。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "获取方式",
        itemHeadings: true,
        content: [
          "**Mastra 项目用 npm 创建；它是面向开发者的框架，不是桌面应用。**"
        ],
        columns: [
          "项目",
          "获取方法"
        ],
        rows: [
          {
            "项目": "创建项目",
            "获取方法": "`npm create mastra@latest`"
          },
          {
            "项目": "文档",
            "获取方法": "[mastra.ai/docs](https://mastra.ai/docs)"
          },
          {
            "项目": "模型",
            "获取方法": "[mastra.ai/models](https://mastra.ai/models)"
          },
          {
            "项目": "源代码",
            "获取方法": "[github.com/mastra-ai/mastra](https://github.com/mastra-ai/mastra)"
          },
          {
            "项目": "平台价格",
            "获取方法": "[mastra.ai/pricing](https://mastra.ai/pricing)"
          }
        ],
        note: "查阅版本为 @mastra/core 1.91.0，GitHub 显示于 2026年12月18日发布；仓库在 2027年1月1日也有提交。需要终端。价格以美元计。"
      },
      setup: {
        id: "setup",
        title: "如何安装 Mastra",
        content: [
          "**步骤依据安装页面和 Studio 页面。**"
        ],
        numberedItems: [
          "安装 Node.js 并准备模型：提供商密钥，或 LM Studio 等本地服务器。",
          "用 `npm create mastra@latest` 创建项目。",
          "用 `npm run dev` 启动开发服务器。",
          "打开 `http://localhost:4111` 进入 Studio，与示例智能体对话。",
          "在他人可访问前，向 `server.auth` 添加认证提供方（[身份验证](https://mastra.ai/docs/studio/auth)）。",
          "如需关闭遥测，设置 `MASTRA_TELEMETRY_DISABLED`。"
        ]
      },
      requirements: {
        id: "requirements",
        title: "使用条件",
        itemHeadings: true,
        content: [
          "**需要 Node.js 和一个可调用的模型。**"
        ],
        columns: [
          "项目",
          "来源说明"
        ],
        rows: [
          {
            "项目": "Node.js",
            "来源说明": "软件包要求 22.13+；据安装页面，直接运行 TypeScript 文件需 22.18+"
          },
          {
            "项目": "语言",
            "来源说明": "TypeScript"
          },
          {
            "项目": "本地模型",
            "来源说明": "LM Studio、Ollama 或兼容 OpenAI 的 API"
          },
          {
            "项目": "Ollama",
            "来源说明": "需要 ollama-ai-provider-v2 软件包"
          },
          {
            "项目": "框架价格",
            "来源说明": "除 ee 部分外 Apache 2.0 免费"
          },
          {
            "项目": "平台价格",
            "来源说明": "每月 0、Starter 25、Team 250 美元"
          }
        ],
        note: "未找到 Mastra 本身的内存或显存下限，取决于所运行的模型。平台价格以美元计，超出额度另收使用费。"
      },
      localModels: {
        id: "local-models",
        title: "本地模型支持",
        content: [
          "**Mastra 通过 OpenAI 兼容 API 连接本地服务器。**"
        ],
        items: [
          "**LM Studio：**[模型页面](https://mastra.ai/models)推荐使用；示例中的 id 形如 `lmstudio/qwen/qwen3-30b-a3b-2507`，URL 为 `http://localhost:1234/v1`。",
          "**其他服务器：**填写基础 URL 而非某个聊天路由，id 采用 `provider/model` 形式。",
          "**Ollama：**使用 `ollama-ai-provider-v2` 包。",
          "**API 类型：**自定义 URL 默认使用 Chat Completions API。"
        ]
      },
      features: {
        id: "key-features",
        title: "功能",
        content: [
          "**以下各项均来自文档。**"
        ],
        items: [
          "**智能体与子智能体。** 智能体可把任务委派给专门的智能体。",
          "**工作流。** 支持分支、并行、暂停和恢复的图式步骤。",
          "**记忆。** 对话历史、语义召回和观察式记忆。",
          "**MCP。** 连接 MCP 服务器或发布自己的工具。",
          "**Studio。** 与智能体对话、查看追踪记录的浏览器界面。"
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使用示例",
        items: [
          "在 Studio 中与智能体对话，切换模型或温度。",
          "用自己的输入逐步运行工作流，查看当前步骤。",
          "单独运行某个工具进行调试。",
          "建立测试数据集、运行实验并查看评分。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        items: [
          "**只保护 Studio：**若未同时设置 `server.auth`，API 请求仍然开放。",
          "**以为重启后数据仍在：**内存存储会丢失数据，请配置存储适配器。",
          "**把工具写成普通对象：**文档称会静默失败，请用 `createTool()`。",
          "**本地导入省略文件扩展名：**会导致导入错误。",
          "**缺少提供商密钥：**`openai/<model>` 之类的模型需要 `OPENAI_API_KEY`。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "数据流向与隐私",
        content: [
          "**据 CLI 参考文档，Mastra 默认收集遥测数据**，包括操作系统、Mastra 和 Node.js 版本、项目标识，以及在配置可观测性后按模型统计的令牌数；文档称这些令牌事件不发送提示词或回复。",
          "启动前设置 MASTRA_TELEMETRY_DISABLED 即可关闭。文档指出服务器事件并非匿名：平台项目 ID 会以未哈希形式发送。云端模型会收到智能体发送给它的内容。"
        ],
        callouts: [
          {
            type: "note",
            text: "不要把开发服务器暴露到互联网。请为 API 本身配置身份验证，而不只是 Studio，并确认生产环境中哪些功能需要企业许可证。"
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "适合谁",
        items: [
          "**希望在一个框架里做智能体和工作流的 TypeScript 团队。**",
          "**能把 Mastra 指向自有服务器的本地模型开发者。**",
          "**部署前愿意用身份验证保护服务器的团队。**"
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "需要了解的限制",
        items: [
          "**记忆准确性：**一条未关闭的[用户报告](https://github.com/mastra-ai/mastra/issues/28890)称 observational memory 会丢失工具结果中的精确数值。",
          "**企业条款：**Enterprise 套餐为定制报价，需向 Mastra 咨询。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "竞品与替代方案",
        itemHeadings: true,
        columns: [
          "工具",
          "许可证",
          "主要区别"
        ],
        rows: [
          {
            "工具": "[LangGraph](/zh/power-local-llm/langgraph-review)",
            "许可证": "MIT",
            "主要区别": "LangChain 团队的图式智能体库"
          },
          {
            "工具": "[CrewAI](/zh/power-local-llm/crewai-review)",
            "许可证": "MIT",
            "主要区别": "按角色组队的 Python 智能体框架"
          },
          {
            "工具": "[Pydantic AI](/zh/power-local-llm/pydantic-ai-review)",
            "许可证": "MIT",
            "主要区别": "带类型的 Python 智能体框架"
          }
        ],
        note: "许可证以目录所列为准，最新条款请在各项目页面核对。"
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "Mastra 免费吗？",
            a: "ee 目录以外按 Apache 2.0 免费。部分企业功能在生产环境需付费许可证，平台托管有付费方案。"
          },
          {
            q: "能配合 Ollama 使用吗？",
            a: "可以，使用 ollama-ai-provider-v2 软件包。ollama/名称 这类字符串无法被模型路由解析。"
          },
          {
            q: "能关闭遥测吗？",
            a: "可以，设置 MASTRA_TELEMETRY_DISABLED；文档称涵盖 CLI、服务器和 Studio 分析。"
          },
          {
            q: "它是开源的吗？",
            a: "大部分为 Apache 2.0。ee 目录代码仅源码可见，生产使用需要许可证。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: "Mastra 适合希望在一处处理智能体、工作流和记忆、并能在本地运行模型的 TypeScript 开发者。部署前请保护 API、决定如何处理遥测，并确认是否用到企业功能。"
      },
      sources: {
        id: "sources",
        title: "来源",
        items: [
          "[Mastra 官网](https://mastra.ai) — 官方网站。",
          "[Studio 身份验证](https://mastra.ai/docs/studio/auth) — 未配置身份验证时的访问情况。",
          "[CLI 参考与遥测](https://mastra.ai/reference/cli/mastra) — 命令与遥测。",
          "[模型文档](https://mastra.ai/models) — 模型路由与本地模型。",
          "[许可证文档](https://mastra.ai/docs/license) — Apache 2.0 与企业部分的划分。",
          "[价格](https://mastra.ai/pricing) — 平台方案与费用。",
          "[安全公告 GHSA-8982-g8xm-3x5h](https://github.com/mastra-ai/mastra/security/advisories/GHSA-8982-g8xm-3x5h) — 2026年10月12日的安全公告。",
          "[版本 @mastra/core 1.91.0](https://github.com/mastra-ai/mastra/releases/tag/%40mastra/core%401.91.0) — 2026年12月18日的版本。",
          "[安装文档](https://mastra.ai/docs/getting-started/installation)：前提条件与排错，2027 年 1 月 1 日查阅。",
          "[Studio 概览](https://mastra.ai/docs/studio/overview)：启动方式与功能，2027 年 1 月 1 日查阅。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
          "[LangGraph](/zh/power-local-llm/langgraph-review) — LangChain 团队的图式智能体库",
          "[CrewAI](/zh/power-local-llm/crewai-review) — 按角色组队的 Python 智能体框架",
          "[Pydantic AI](/zh/power-local-llm/pydantic-ai-review) — 带类型的 Python 智能体框架",
          "[本地 AI 软件目录](/zh/directory) — 本地 AI 工具的完整目录。"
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
    title: "مراجعة Mastra: إطار وكلاء TypeScript للنماذج المحلية",
    seoTitle: "مراجعة Mastra: إطار وكلاء TypeScript للنماذج المحلية",
    intro: "[Mastra](https://mastra.ai) إطار TypeScript لبناء وكلاء الذكاء الاصطناعي وسير العمل، وله واجهة متصفح اسمها Studio. يستطيع استخدام نماذج محلية عبر LM Studio أو Ollama أو أي خادم متوافق مع OpenAI. الإصدار المراجع هو @mastra/core 1.91.0 بتاريخ 18 ديسمبر 2026.",
    metaDescription: "Mastra إطار TypeScript للوكلاء وسير العمل والذاكرة يستطيع استدعاء نماذج محلية، مع واجهة Studio ومسارات API. الإعداد والحدود.",
    twitterDescription: "Mastra إطار TypeScript للوكلاء وسير العمل والذاكرة يستطيع استدعاء نماذج محلية، مع واجهة Studio ومسارات API. الإعداد والحدود.",
    audience: "مطورو TypeScript الذين يبنون وكلاء ويريدون تشغيل النماذج على أجهزتهم أو لدى مزود يختارونه.",
    readTime: "5 دقائق للقراءة",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "مراجعة mastra",
    targetKeywords: [
      "مراجعة mastra",
      "mastra",
      "mastra ollama",
      "mastra نماذج محلية",
      "mastra القياس عن بعد",
      "mastra الترخيص"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Mastra إطار TypeScript للوكلاء وسير العمل والذاكرة يمكنه استدعاء نماذج محلية، ويوفّر بحسب [التوثيق](https://mastra.ai/docs/studio/overview) واجهة المتصفح Studio للمحادثة مع الوكلاء وتشغيل سير العمل خطوة بخطوة.** **يبقى Studio ومسارات API مفتوحين حتى تضبط المصادقة، فأضفها قبل أن يصل غيرك إلى الخادم.**",
    quickAnswerTop: {
      ar: {
        question: "هل يعمل Mastra مع النماذج المحلية؟",
        answer: "نعم. توصي الوثائق بـ LM Studio وتقبل أي نقطة متوافقة مع OpenAI. أما Ollama فيعمل عبر حزمة مزود منفصلة من AI SDK. ويوجّه البدء السريع المشاريع الجديدة عادة إلى مزودين سحابيين.",
        bullets: [
          "النواة برخصة Apache 2.0 ولميزات المؤسسات رخصة خاصة.",
          "يحتاج Node.js 22.13 أو أحدث.",
          "القياس عن بعد مفعّل افتراضياً ويمكن إيقافه.",
          "الإصدار المراجع 1.91.0 بتاريخ 18 ديسمبر 2026."
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "إجابة سريعة",
        anchor: "quick-answer"
      },
      {
        label: "قبل تثبيت Mastra",
        anchor: "before-you-install"
      },
      {
        label: "ما هو Mastra؟",
        anchor: "what-is-mastra"
      },
      {
        label: "طريقة الحصول عليه",
        anchor: "get-it"
      },
      {
        label: "طريقة تثبيت Mastra",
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
        label: "الميزات",
        anchor: "key-features"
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
        label: "تدفق البيانات والخصوصية",
        anchor: "privacy"
      },
      {
        label: "لمن يناسب",
        anchor: "who-should-use"
      },
      {
        label: "قيود ينبغي معرفتها",
        anchor: "who-should-not-use"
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
            text: "Mastra إطار TypeScript مفتوح المصدر للوكلاء مع استضافة مدفوعة اختيارية."
          },
          {
            type: "plain-terms",
            text: "تكتب الوكلاء وسير العمل بلغة TypeScript وتجربها في المتصفح وتصلها بنموذج محلي أو سحابي."
          }
        ],
        items: [
          "السعر: الإطار مجاني، والمنصة تبدأ من 0 دولار شهرياً.",
          "الوصول: لا تسجيل دخول حتى تضبط المصادقة.",
          "القياس عن بعد: مفعّل افتراضياً ويوقفه MASTRA_TELEMETRY_DISABLED.",
          "الترخيص: Apache 2.0 عدا مجلدات ee المتاحة للاطلاع فقط.",
          "الصيانة: الإصدار 1.91.0 بتاريخ 18 ديسمبر 2026."
        ],
        callouts: [
          {
            type: "note",
            text: "لم يختبر PromptQuorum إطار Mastra عمليًا. تستند هذه المراجعة إلى التوثيق والمستودع وإشعارات الأمان العامة."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "قبل تثبيت Mastra",
        content: "**خطط للمصادقة والقياس عن بعد قبل وضع خادم Mastra على شبكة.**",
        items: [
          "يجدر معرفته أولاً: وفق [الوثائق](https://mastra.ai/docs/studio/auth) يكون Studio وكل مسارات API متاحين للعموم دون مصادقة. أما Studio المنشور على منصة Mastra فيحصل افتراضياً على تسجيل دخول المنصة.",
          "قيد معروف: تنبّه الصفحة نفسها إلى أن ضبط تسجيل الدخول لـ Studio وحده لا يحمي API.",
          "تنبيه: [إشعار أمني](https://github.com/mastra-ai/mastra/security/advisories/GHSA-8982-g8xm-3x5h) بدرجة عالية بتاريخ 12 أكتوبر 2026 يخص إصدارات قديمة من الخادم وأداة النشر، فحدّث قبل الإتاحة.",
          "البدائل: [LangGraph](/ar/power-local-llm/langgraph-review) أو [CrewAI](/ar/power-local-llm/crewai-review) أو [Pydantic AI](/ar/power-local-llm/pydantic-ai-review)."
        ],
        note: "قُرئت الوثائق والإشعارات في 25 ديسمبر 2026، وصفحات التثبيت وStudio والنماذج في 1 يناير 2027."
      },
      overview: {
        id: "what-is-mastra",
        title: "ما هو Mastra؟",
        content: [
          "**يقدم Mastra لمطوري TypeScript الوكلاء وسير العمل على شكل رسم بياني والذاكرة والتقييمات وMCP.** ويعرض خادم التطوير Studio على المنفذ 4111 في localhost لمحادثة الوكلاء وفحص التنفيذ.",
          "الشركة هي Kepler Software Inc. المسجلة في ديلاوير وتعمل باسم Mastra. الشيفرة في [mastra-ai/mastra](https://github.com/mastra-ai/mastra)."
        ]
      },
      getIt: {
        id: "get-it",
        title: "طريقة الحصول عليه",
        itemHeadings: true,
        content: [
          "**يُنشأ مشروع Mastra عبر npm، وهو إطار للمطورين لا تطبيق سطح مكتب.**"
        ],
        columns: [
          "الخيار",
          "كيفية الحصول عليه"
        ],
        rows: [
          {
            "الخيار": "إنشاء مشروع",
            "كيفية الحصول عليه": "`npm create mastra@latest`"
          },
          {
            "الخيار": "الوثائق",
            "كيفية الحصول عليه": "[mastra.ai/docs](https://mastra.ai/docs)"
          },
          {
            "الخيار": "النماذج",
            "كيفية الحصول عليه": "[mastra.ai/models](https://mastra.ai/models)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "كيفية الحصول عليه": "[github.com/mastra-ai/mastra](https://github.com/mastra-ai/mastra)"
          },
          {
            "الخيار": "أسعار المنصة",
            "كيفية الحصول عليه": "[mastra.ai/pricing](https://mastra.ai/pricing)"
          }
        ],
        note: "الإصدار المراجع @mastra/core 1.91.0 الصادر في 18 ديسمبر 2026 وفق GitHub، وفي المستودع إيداعات بتاريخ 1 يناير 2027. يلزم استخدام الطرفية. الأسعار بالدولار الأمريكي."
      },
      setup: {
        id: "setup",
        title: "طريقة تثبيت Mastra",
        content: [
          "**تتبع الخطوات صفحتي التثبيت وStudio.**"
        ],
        numberedItems: [
          "ثبّت Node.js وجهّز نموذجًا: مفتاح مزود أو خادمًا محليًا مثل LM Studio.",
          "أنشئ مشروعًا بالأمر `npm create mastra@latest`.",
          "شغّل خادم التطوير بالأمر `npm run dev`.",
          "افتح Studio على `http://localhost:4111` وحادث الوكيل التجريبي.",
          "قبل أن يصل غيرك إلى الخادم أضف مزود مصادقة في `server.auth` ([المصادقة](https://mastra.ai/docs/studio/auth)).",
          "لإيقاف القياس عن بُعد اضبط `MASTRA_TELEMETRY_DISABLED`."
        ]
      },
      requirements: {
        id: "requirements",
        title: "المتطلبات",
        itemHeadings: true,
        content: [
          "**تحتاج إلى Node.js ونموذج تستدعيه.**"
        ],
        columns: [
          "البند",
          "ما تقوله المصادر"
        ],
        rows: [
          {
            "البند": "Node.js",
            "ما تقوله المصادر": "22.13+ للحزم، وتشير صفحة التثبيت إلى 22.18+ لتشغيل ملفات TypeScript مباشرة"
          },
          {
            "البند": "اللغة",
            "ما تقوله المصادر": "TypeScript"
          },
          {
            "البند": "نموذج محلي",
            "ما تقوله المصادر": "LM Studio أو Ollama أو API متوافق مع OpenAI"
          },
          {
            "البند": "Ollama",
            "ما تقوله المصادر": "يتطلب حزمة ollama-ai-provider-v2"
          },
          {
            "البند": "سعر الإطار",
            "ما تقوله المصادر": "مجاني برخصة Apache 2.0 عدا أجزاء ee"
          },
          {
            "البند": "سعر المنصة",
            "ما تقوله المصادر": "0 وStarter 25 وTeam 250 دولاراً شهرياً"
          }
        ],
        note: "لم نجد حداً أدنى للذاكرة لإطار Mastra نفسه، فهو يعتمد على النموذج. أسعار المنصة بالدولار الأمريكي مع رسوم استخدام بعد الحصص."
      },
      localModels: {
        id: "local-models",
        title: "دعم النماذج المحلية",
        content: [
          "**يتصل Mastra بخادم محلي عبر واجهة متوافقة مع OpenAI.**"
        ],
        items: [
          "**LM Studio:** توصي به [صفحة النماذج](https://mastra.ai/models)، ويستخدم المثال معرّفًا مثل `lmstudio/qwen/qwen3-30b-a3b-2507` مع العنوان `http://localhost:1234/v1`.",
          "**خوادم أخرى:** أدخل عنوان القاعدة لا مسار محادثة بعينه، ومعرّفًا بصيغة `provider/model`.",
          "**Ollama:** عبر الحزمة `ollama-ai-provider-v2`.",
          "**نوع الواجهة:** العناوين المخصصة تستخدم Chat Completions افتراضيًا."
        ]
      },
      features: {
        id: "key-features",
        title: "الميزات",
        content: [
          "**كل بند مأخوذ من التوثيق.**"
        ],
        items: [
          "**الوكلاء والوكلاء الفرعيون.** يمكن لوكيل تفويض مهام لوكلاء متخصصين.",
          "**سير العمل.** خطوات على شكل رسم بياني مع تفرع وتوازٍ وإيقاف واستئناف.",
          "**الذاكرة.** سجل المحادثة والاسترجاع الدلالي وذاكرة الملاحظة.",
          "**MCP.** الاتصال بخوادم MCP أو نشر أدواتك.",
          "**Studio.** واجهة متصفح لمحادثة الوكلاء وعرض التتبعات."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "أمثلة على الاستخدام",
        items: [
          "حادث وكيلًا في Studio وبدّل النموذج أو درجة العشوائية.",
          "شغّل سير عمل خطوة بخطوة بمدخلاتك وراقب الخطوة النشطة.",
          "شغّل أداة بمفردها لتصحيحها.",
          "أنشئ مجموعة اختبار ونفّذ تجارب وراجع نتائج التقييم."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        items: [
          "**حماية Studio وحده:** تبقى طلبات API مفتوحة ما لم تضبط `server.auth` أيضًا.",
          "**توقع بقاء البيانات بعد إعادة التشغيل:** التخزين في الذاكرة يفقدها، فاضبط محول تخزين.",
          "**كتابة الأدوات ككائنات عادية:** يقول التوثيق إنها تفشل بصمت، فاستخدم `createTool()`.",
          "**حذف امتدادات الملفات في الاستيراد المحلي:** يسبب أخطاء استيراد.",
          "**غياب مفتاح المزود:** يحتاج نموذج مثل `openai/<model>` إلى `OPENAI_API_KEY`."
        ]
      },
      privacy: {
        id: "privacy",
        title: "تدفق البيانات والخصوصية",
        content: [
          "**وفق مرجع سطر الأوامر يجمع Mastra بيانات القياس افتراضياً**: نظام التشغيل وإصداري Mastra وNode.js ومعرفات المشروع، وعدد الرموز لكل نموذج عند ضبط المراقبة. ويقول إن أحداث الرموز لا ترسل الأوامر أو الردود.",
          "اضبط MASTRA_TELEMETRY_DISABLED قبل التشغيل للإيقاف. وتذكر الوثائق أن أحداث الخادم ليست مجهولة: يُرسل معرف مشروع المنصة دون تجزئة. وتتلقى النماذج السحابية ما يرسله وكلاؤك."
        ],
        callouts: [
          {
            type: "note",
            text: "لا تعرض خادم التطوير على الإنترنت. احمِ API نفسها لا Studio فقط، وتحقق من ميزات الإنتاج التي تتطلب رخصة مؤسسات."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "لمن يناسب",
        items: [
          "**فرق TypeScript** التي تريد الوكلاء وسير العمل في إطار واحد.",
          "**مطورو النماذج المحلية** القادرون على توجيه Mastra إلى خادمهم.",
          "**الفرق المستعدة لحماية** الخادم بالمصادقة قبل نشره."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "قيود ينبغي معرفتها",
        items: [
          "**دقة الذاكرة:** يفيد [بلاغ مستخدم](https://github.com/mastra-ai/mastra/issues/28890) ما زال مفتوحًا بأن الذاكرة الرصدية تُسقط قيمًا دقيقة من نتائج الأدوات.",
          "**شروط Enterprise:** سعر خطة Enterprise مخصص ويُطلب من Mastra."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "المنافسون والبدائل",
        itemHeadings: true,
        columns: [
          "الأداة",
          "الترخيص",
          "الفرق الرئيسي"
        ],
        rows: [
          {
            "الأداة": "[LangGraph](/ar/power-local-llm/langgraph-review)",
            "الترخيص": "MIT",
            "الفرق الرئيسي": "مكتبة وكلاء على شكل رسم بياني من فريق LangChain"
          },
          {
            "الأداة": "[CrewAI](/ar/power-local-llm/crewai-review)",
            "الترخيص": "MIT",
            "الفرق الرئيسي": "إطار Python لفرق وكلاء بأدوار"
          },
          {
            "الأداة": "[Pydantic AI](/ar/power-local-llm/pydantic-ai-review)",
            "الترخيص": "MIT",
            "الفرق الرئيسي": "إطار وكلاء Python بأنواع محددة"
          }
        ],
        note: "التراخيص كما ترد في الدليل. تحقق من الشروط الحالية في صفحة كل مشروع."
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل Mastra مجاني؟",
            a: "خارج مجلدات ee الإطار مجاني برخصة Apache 2.0. بعض ميزات المؤسسات تتطلب رخصة مدفوعة في الإنتاج، وللمنصة خطط مدفوعة."
          },
          {
            q: "هل يعمل مع Ollama؟",
            a: "نعم عبر حزمة ollama-ai-provider-v2. ولا يحل الموجّه صيغاً مثل ollama/name."
          },
          {
            q: "هل يمكن إيقاف القياس عن بعد؟",
            a: "نعم عبر MASTRA_TELEMETRY_DISABLED، ويشمل بحسب الوثائق سطر الأوامر والخادم وتحليلات Studio."
          },
          {
            q: "هل هو مفتوح المصدر؟",
            a: "معظمه برخصة Apache 2.0. شيفرة ee متاحة للاطلاع وتحتاج رخصة للإنتاج."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: "يناسب Mastra مطوري TypeScript الذين يريدون الوكلاء وسير العمل والذاكرة في مكان واحد ويمكنهم تشغيل النماذج محلياً. قبل النشر احمِ API وقرر بشأن القياس عن بعد وتحقق من استخدامك ميزات المؤسسات."
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[موقع Mastra](https://mastra.ai) — الموقع الرسمي.",
          "[مصادقة Studio](https://mastra.ai/docs/studio/auth) — الوصول دون مصادقة.",
          "[مرجع سطر الأوامر والقياس عن بعد](https://mastra.ai/reference/cli/mastra) — الأوامر والقياس عن بعد.",
          "[وثائق النماذج](https://mastra.ai/models) — توجيه النماذج والنماذج المحلية.",
          "[وثائق الترخيص](https://mastra.ai/docs/license) — انقسام Apache 2.0 ورخصة المؤسسات.",
          "[الأسعار](https://mastra.ai/pricing) — خطط المنصة ورسومها.",
          "[الإشعار GHSA-8982-g8xm-3x5h](https://github.com/mastra-ai/mastra/security/advisories/GHSA-8982-g8xm-3x5h) — إشعار أمني بتاريخ 12 أكتوبر 2026.",
          "[الإصدار @mastra/core 1.91.0](https://github.com/mastra-ai/mastra/releases/tag/%40mastra/core%401.91.0) — إصدار 18 ديسمبر 2026.",
          "[التثبيت](https://mastra.ai/docs/getting-started/installation): المتطلبات وحل المشكلات، قُرئت في 1 يناير 2027.",
          "[نظرة على Studio](https://mastra.ai/docs/studio/overview): طريقة تشغيله ووظائفه، قُرئت في 1 يناير 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[LangGraph](/ar/power-local-llm/langgraph-review) — مكتبة وكلاء على شكل رسم بياني من فريق LangChain",
          "[CrewAI](/ar/power-local-llm/crewai-review) — إطار Python لفرق وكلاء بأدوار",
          "[Pydantic AI](/ar/power-local-llm/pydantic-ai-review) — إطار وكلاء Python بأنواع محددة",
          "[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي."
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
    title: "Mastra 리뷰: 로컬 모델용 TypeScript 에이전트",
    seoTitle: "Mastra 리뷰: 로컬 모델용 TypeScript 에이전트",
    intro: "[Mastra](https://mastra.ai)는 AI 에이전트와 워크플로를 만드는 TypeScript 프레임워크이며 Studio라는 브라우저 화면이 있습니다. LM Studio, Ollama 또는 다른 OpenAI 호환 서버로 로컬 모델을 쓸 수 있습니다. 검토 버전은 2026년 12월 18일의 @mastra/core 1.91.0입니다.",
    metaDescription: "Mastra는 에이전트, 워크플로, 메모리를 위한 TypeScript 프레임워크로 로컬 모델을 호출할 수 있으며 Studio 인터페이스와 API 경로를 제공합니다.",
    twitterDescription: "Mastra는 에이전트, 워크플로, 메모리를 위한 TypeScript 프레임워크로 로컬 모델을 호출할 수 있으며 Studio 인터페이스와 API 경로를 제공합니다.",
    audience: "내 하드웨어나 원하는 제공자에서 모델을 돌리며 에이전트를 만드는 TypeScript 개발자.",
    readTime: "5분 읽기",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "mastra 리뷰",
    targetKeywords: [
      "mastra 리뷰",
      "mastra",
      "mastra ollama",
      "mastra 로컬 모델",
      "mastra 텔레메트리",
      "mastra 라이선스"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Mastra는 로컬 모델을 호출할 수 있는 에이전트·워크플로·메모리용 TypeScript 프레임워크이며, [문서](https://mastra.ai/docs/studio/overview)에 따르면 브라우저 화면 Studio에서 에이전트와 대화하고 워크플로를 단계별로 실행할 수 있습니다.** **인증을 설정하기 전에는 Studio와 API 경로가 열려 있으므로, 다른 사람이 접속하기 전에 설정하십시오.**",
    quickAnswerTop: {
      ko: {
        question: "로컬 모델로 사용할 수 있습니까?",
        answer: "가능합니다. 문서는 LM Studio를 권장하며 OpenAI 호환 엔드포인트도 받습니다. Ollama는 별도의 AI SDK 제공자 패키지를 씁니다. 그 밖에 빠른 시작은 새 프로젝트에 클라우드 제공자를 안내합니다.",
        bullets: [
          "핵심은 Apache 2.0, 기업 기능은 별도 라이선스입니다.",
          "Node.js 22.13 이상이 필요합니다.",
          "텔레메트리는 기본으로 켜져 있고 끌 수 있습니다.",
          "검토 버전은 2026년 12월 18일의 1.91.0입니다."
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "빠른 답변",
        anchor: "quick-answer"
      },
      {
        label: "Mastra 설치 전에",
        anchor: "before-you-install"
      },
      {
        label: "Mastra란?",
        anchor: "what-is-mastra"
      },
      {
        label: "받는 방법",
        anchor: "get-it"
      },
      {
        label: "Mastra 설치 방법",
        anchor: "setup"
      },
      {
        label: "필요한 환경",
        anchor: "requirements"
      },
      {
        label: "로컬 모델 지원",
        anchor: "local-models"
      },
      {
        label: "기능",
        anchor: "key-features"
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
        label: "데이터 흐름과 개인정보",
        anchor: "privacy"
      },
      {
        label: "누구에게 적합한가",
        anchor: "who-should-use"
      },
      {
        label: "알아 둘 한계",
        anchor: "who-should-not-use"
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
        label: "함께 읽기",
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
            text: "Mastra는 에이전트용 오픈소스 TypeScript 프레임워크이며 유료 호스팅은 선택입니다."
          },
          {
            type: "plain-terms",
            text: "TypeScript로 에이전트와 워크플로를 작성해 브라우저에서 시험하고 로컬이나 클라우드 모델에 연결합니다."
          }
        ],
        items: [
          "가격: 프레임워크는 무료, 플랫폼은 월 0달러부터입니다.",
          "접근: 인증을 설정하기 전까지 로그인이 없습니다.",
          "텔레메트리: 기본 켜짐, MASTRA_TELEMETRY_DISABLED로 끕니다.",
          "라이선스: 소스 열람만 가능한 ee 디렉터리를 제외하고 Apache 2.0입니다.",
          "유지 관리: 2026년 12월 18일 버전 1.91.0."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum은 Mastra를 직접 사용해 시험하지 않았습니다. 이 리뷰는 문서, 저장소, 공개 보안 권고를 바탕으로 합니다."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Mastra 설치 전에",
        content: "**Mastra 서버를 네트워크에 올리기 전에 인증과 텔레메트리를 정하십시오.**",
        items: [
          "먼저 알아둘 점: [문서](https://mastra.ai/docs/studio/auth)에 따르면 인증이 없으면 Studio와 모든 API 경로가 공개 상태입니다. Mastra 플랫폼에 배포한 Studio에는 기본으로 플랫폼 로그인이 붙습니다.",
          "알려진 제한: Studio에만 로그인을 설정해도 API는 보호되지 않는다고 같은 페이지가 경고합니다.",
          "주의: 2026년 10월 12일의 높음 등급 [보안 권고](https://github.com/mastra-ai/mastra/security/advisories/GHSA-8982-g8xm-3x5h)는 구버전 서버와 배포 도구가 대상이니 공개 전에 업데이트하십시오.",
          "대안: [LangGraph](/ko/power-local-llm/langgraph-review), [CrewAI](/ko/power-local-llm/crewai-review), [Pydantic AI](/ko/power-local-llm/pydantic-ai-review)."
        ],
        note: "문서와 공개 권고는 2026년 12월 25일, 설치·Studio·모델 페이지는 2027년 1월 1일에 확인했습니다."
      },
      overview: {
        id: "what-is-mastra",
        title: "Mastra란?",
        content: [
          "**Mastra는 TypeScript 개발자에게 에이전트, 그래프형 워크플로, 메모리, 평가, MCP를 제공합니다.** 개발 서버는 localhost 4111 포트에서 Studio를 열어 에이전트와 대화하고 실행을 확인하게 합니다.",
          "운영사는 Mastra라는 이름으로 사업하는 델라웨어 법인 Kepler Software Inc.입니다. 코드는 [mastra-ai/mastra](https://github.com/mastra-ai/mastra)에 있습니다."
        ]
      },
      getIt: {
        id: "get-it",
        title: "받는 방법",
        itemHeadings: true,
        content: [
          "**Mastra 프로젝트는 npm으로 만들며, 데스크톱 앱이 아닌 개발자용 프레임워크입니다.**"
        ],
        columns: [
          "항목",
          "받는 방법"
        ],
        rows: [
          {
            "항목": "프로젝트 만들기",
            "받는 방법": "`npm create mastra@latest`"
          },
          {
            "항목": "문서",
            "받는 방법": "[mastra.ai/docs](https://mastra.ai/docs)"
          },
          {
            "항목": "모델",
            "받는 방법": "[mastra.ai/models](https://mastra.ai/models)"
          },
          {
            "항목": "소스 코드",
            "받는 방법": "[github.com/mastra-ai/mastra](https://github.com/mastra-ai/mastra)"
          },
          {
            "항목": "플랫폼 가격",
            "받는 방법": "[mastra.ai/pricing](https://mastra.ai/pricing)"
          }
        ],
        note: "검토 버전은 GitHub 기준 2026년 12월 18일에 나온 @mastra/core 1.91.0이며 저장소에는 2027년 1월 1일 커밋도 있습니다. 터미널이 필요합니다. 가격은 미국 달러 기준이며, 한국에서의 가격은 판매처와 세금에 따라 다를 수 있습니다."
      },
      setup: {
        id: "setup",
        title: "Mastra 설치 방법",
        content: [
          "**설치 문서와 Studio 문서의 순서를 따릅니다.**"
        ],
        numberedItems: [
          "Node.js를 설치하고 모델을 준비합니다(제공업체 키 또는 LM Studio 같은 로컬 서버).",
          "`npm create mastra@latest`로 프로젝트를 만듭니다.",
          "`npm run dev`로 개발 서버를 시작합니다.",
          "`http://localhost:4111`에서 Studio를 열고 예제 에이전트와 대화합니다.",
          "다른 사람이 접속하기 전에 `server.auth`에 인증 제공자를 추가합니다([인증](https://mastra.ai/docs/studio/auth)).",
          "원격 분석을 끄려면 `MASTRA_TELEMETRY_DISABLED`를 설정합니다."
        ]
      },
      requirements: {
        id: "requirements",
        title: "필요한 환경",
        itemHeadings: true,
        content: [
          "**Node.js와 호출할 모델이 필요합니다.**"
        ],
        columns: [
          "항목",
          "출처 내용"
        ],
        rows: [
          {
            "항목": "Node.js",
            "출처 내용": "패키지 22.13+, 설치 문서에 따르면 TypeScript 파일 직접 실행은 22.18+"
          },
          {
            "항목": "언어",
            "출처 내용": "TypeScript"
          },
          {
            "항목": "로컬 모델",
            "출처 내용": "LM Studio, Ollama, OpenAI 호환 API"
          },
          {
            "항목": "Ollama",
            "출처 내용": "ollama-ai-provider-v2 패키지 필요"
          },
          {
            "항목": "프레임워크 가격",
            "출처 내용": "ee 부분 외 Apache 2.0 무료"
          },
          {
            "항목": "플랫폼 가격",
            "출처 내용": "월 0, Starter 25, Team 250달러"
          }
        ],
        note: "Mastra 자체의 RAM·VRAM 최소치는 찾지 못했으며 모델에 따라 다릅니다. 플랫폼 가격은 미국 달러이며 한도를 넘으면 사용료가 붙습니다."
      },
      localModels: {
        id: "local-models",
        title: "로컬 모델 지원",
        content: [
          "**Mastra는 OpenAI 호환 API로 로컬 서버에 연결합니다.**"
        ],
        items: [
          "**LM Studio:** [모델 페이지](https://mastra.ai/models)가 권장합니다. 예시는 `lmstudio/qwen/qwen3-30b-a3b-2507` 같은 id와 `http://localhost:1234/v1`을 씁니다.",
          "**기타 서버:** 개별 채팅 경로가 아닌 기본 URL을 넣고 id는 `provider/model` 형식으로 씁니다.",
          "**Ollama:** `ollama-ai-provider-v2` 패키지를 사용합니다.",
          "**API 유형:** 사용자 지정 URL은 기본적으로 Chat Completions API를 씁니다."
        ]
      },
      features: {
        id: "key-features",
        title: "기능",
        content: [
          "**모든 항목은 문서에 근거합니다.**"
        ],
        items: [
          "**에이전트와 하위 에이전트.** 전문 에이전트에게 작업을 맡깁니다.",
          "**워크플로.** 분기, 병렬 실행, 중단과 재개가 있는 그래프형 단계입니다.",
          "**메모리.** 대화 기록, 의미 검색, 관찰형 메모리가 있습니다.",
          "**MCP.** MCP 서버에 연결하거나 도구를 공개합니다.",
          "**Studio.** 에이전트와 대화하고 추적을 보는 브라우저 화면입니다."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "사용 예시",
        items: [
          "Studio에서 에이전트와 대화하며 모델이나 온도를 바꿉니다.",
          "직접 입력으로 워크플로를 단계별 실행하고 현재 단계를 확인합니다.",
          "도구 하나만 실행해 디버깅합니다.",
          "테스트 데이터셋을 만들고 실험을 실행해 점수를 검토합니다."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "자주 하는 실수",
        items: [
          "**Studio만 보호:** `server.auth`도 설정하지 않으면 API 요청은 계속 열려 있습니다.",
          "**재시작 후에도 데이터가 남는다고 기대:** 메모리 저장소는 잃습니다. 저장 어댑터를 설정하십시오.",
          "**도구를 일반 객체로 작성:** 문서에 따르면 조용히 실패합니다. `createTool()`을 쓰십시오.",
          "**로컬 import에서 확장자 생략:** import 오류가 납니다.",
          "**제공업체 키 누락:** `openai/<model>` 같은 모델에는 `OPENAI_API_KEY`가 필요합니다."
        ]
      },
      privacy: {
        id: "privacy",
        title: "데이터 흐름과 개인정보",
        content: [
          "**CLI 참조 문서에 따르면 Mastra는 기본적으로 텔레메트리를 수집합니다.** 운영체제, Mastra와 Node.js 버전, 프로젝트 식별자, 관측 기능을 설정한 경우 모델별 토큰 수입니다. 이 토큰 이벤트에는 프롬프트나 답변이 없다고 합니다.",
          "끄려면 시작 전에 MASTRA_TELEMETRY_DISABLED를 설정합니다. 문서는 서버 이벤트가 익명이 아니라고 밝힙니다. 플랫폼 프로젝트 ID는 해시 없이 전송됩니다. 클라우드 모델은 에이전트가 보내는 내용을 받습니다."
        ],
        callouts: [
          {
            type: "note",
            text: "개발 서버를 인터넷에 공개하지 마십시오. Studio만이 아니라 API 자체에 인증을 걸고, 운영에서 기업 라이선스가 필요한 기능을 확인하십시오."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "누구에게 적합한가",
        items: [
          "**에이전트와 워크플로를 한 프레임워크로 다루려는 TypeScript 팀.**",
          "**자체 서버의 로컬 모델에 연결하려는 개발자.**",
          "**배포 전에 인증으로 서버를 보호할 수 있는 팀.**"
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "알아 둘 한계",
        items: [
          "**메모리 정확도:** 아직 열려 있는 [사용자 보고](https://github.com/mastra-ai/mastra/issues/28890)는 observational memory가 도구 결과의 정확한 값을 잃는다고 합니다.",
          "**Enterprise 조건:** Enterprise 요금제는 맞춤 가격이라 Mastra에 문의해야 합니다."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "경쟁 도구와 대안",
        itemHeadings: true,
        columns: [
          "도구",
          "라이선스",
          "주요 차이"
        ],
        rows: [
          {
            "도구": "[LangGraph](/ko/power-local-llm/langgraph-review)",
            "라이선스": "MIT",
            "주요 차이": "LangChain 팀의 그래프형 에이전트 라이브러리"
          },
          {
            "도구": "[CrewAI](/ko/power-local-llm/crewai-review)",
            "라이선스": "MIT",
            "주요 차이": "역할 기반 에이전트 팀을 위한 Python 프레임워크"
          },
          {
            "도구": "[Pydantic AI](/ko/power-local-llm/pydantic-ai-review)",
            "라이선스": "MIT",
            "주요 차이": "타입이 지정된 Python 에이전트 프레임워크"
          }
        ],
        note: "라이선스는 디렉터리 기재 기준입니다. 최신 조건은 각 프로젝트 페이지에서 확인하십시오."
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "무료입니까?",
            a: "ee 디렉터리 밖은 Apache 2.0으로 무료입니다. 일부 기업 기능은 운영에서 유료 라이선스가 필요하며 호스팅에는 유료 요금제가 있습니다."
          },
          {
            q: "Ollama와 함께 쓸 수 있습니까?",
            a: "ollama-ai-provider-v2 패키지로 가능합니다. ollama/이름 형식은 모델 라우터가 해석하지 않습니다."
          },
          {
            q: "텔레메트리를 끌 수 있습니까?",
            a: "MASTRA_TELEMETRY_DISABLED로 끌 수 있으며 문서상 CLI, 서버, Studio 분석에 적용됩니다."
          },
          {
            q: "오픈소스입니까?",
            a: "대부분 Apache 2.0입니다. ee 코드는 열람만 가능하며 운영 사용에는 라이선스가 필요합니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "결론",
        content: "Mastra는 에이전트·워크플로·메모리를 한곳에서 다루고 모델을 로컬에서 돌리려는 TypeScript 개발자에게 맞습니다. 배포 전에 API를 보호하고 텔레메트리 처리를 정하며 기업 기능 사용 여부를 확인하십시오."
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[Mastra 웹사이트](https://mastra.ai) — 공식 사이트.",
          "[Studio 인증](https://mastra.ai/docs/studio/auth) — 인증이 없을 때의 접근.",
          "[CLI 참조와 텔레메트리](https://mastra.ai/reference/cli/mastra) — 명령과 텔레메트리.",
          "[모델 문서](https://mastra.ai/models) — 모델 라우팅과 로컬 모델.",
          "[라이선스 문서](https://mastra.ai/docs/license) — Apache 2.0과 기업 부분 구분.",
          "[가격](https://mastra.ai/pricing) — 플랫폼 요금제와 비용.",
          "[보안 권고 GHSA-8982-g8xm-3x5h](https://github.com/mastra-ai/mastra/security/advisories/GHSA-8982-g8xm-3x5h) — 2026년 10월 12일 보안 권고.",
          "[릴리스 @mastra/core 1.91.0](https://github.com/mastra-ai/mastra/releases/tag/%40mastra/core%401.91.0) — 2026년 12월 18일 릴리스.",
          "[설치](https://mastra.ai/docs/getting-started/installation): 사전 요구 사항과 문제 해결, 2027년 1월 1일 확인.",
          "[Studio 개요](https://mastra.ai/docs/studio/overview): 실행 방법과 기능, 2027년 1월 1일 확인."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "함께 읽기",
        items: [
          "[LangGraph](/ko/power-local-llm/langgraph-review) — LangChain 팀의 그래프형 에이전트 라이브러리",
          "[CrewAI](/ko/power-local-llm/crewai-review) — 역할 기반 에이전트 팀을 위한 Python 프레임워크",
          "[Pydantic AI](/ko/power-local-llm/pydantic-ai-review) — 타입이 지정된 Python 에이전트 프레임워크",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록."
        ]
      }
    }
  }
}
