// Kestra Review: open-source workflow orchestration (Kestra Technologies)
// Slug: kestra-review
// Sources (all read 2026-12-25, no hands-on testing): kestra.io (home, pricing, docs: copilot, AI agents, installation, usage reporting,
// security hardening, privacy policy, about), github.com/kestra-io/kestra (README, LICENSE Apache-2.0, releases, commits, advisories).
// 2027-01-01: release v2.1.3, copilot, usage, security-hardening, installation and quickstart pages re-read.
// No prices published for Enterprise; Cloud is "usage-based" without a figure, so no currency localisation applies.

import { authorPerson } from '@/lib/author'
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Local AI Agents & Tool Use",
    originalSource: "https://kestra.io",
    nugget: {
      angle: "AI Copilot that can run on a local Ollama model",
      fact: "The Copilot documentation lists Ollama as a provider in the open-source edition; the README says the YAML editor, no-code editor and AI Copilot edit the same flow.",
      sourceUrl: "https://kestra.io/docs/develop-with-ai/ai-copilot",
      readDate: "2027-01-01"
    },
    title: "Kestra Review: YAML Workflows With an Ollama-Ready Copilot",
    seoTitle: "Kestra Review: YAML Workflows With an Ollama-Ready Copilot",
    intro: "Kestra is an open-source orchestration platform from [Kestra Technologies](https://kestra.io): you describe workflows in YAML, and it runs them on a schedule or on events, including steps that call AI models.",
    metaDescription: "Kestra is a self-hosted Apache 2.0 workflow engine: build flows in YAML, a no-code editor or with an AI Copilot that can run on a local Ollama model.",
    twitterDescription: "Kestra is a self-hosted Apache 2.0 workflow engine: build flows in YAML, a no-code editor or with an AI Copilot that can run on a local Ollama model.",
    audience: "Developers and operations teams who want to self-host workflow automation and decide where AI prompts and logs go.",
    readTime: "6 min read",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "kestra review",
    targetKeywords: [
      "kestra review",
      "kestra ollama",
      "kestra ai copilot local",
      "kestra self-hosted",
      "kestra docker",
      "kestra vs n8n"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Kestra's AI Copilot can write and edit YAML workflows with a local Ollama model, on a self-hosted Apache 2.0 engine.** The YAML editor, the no-code editor and the Copilot all edit the same flow, and the hosted Copilot free tier can be switched off.",
    quickAnswerTop: {
      en: {
        question: "Can Kestra use a local AI model?",
        answer: "Yes: the documentation lists Ollama as a provider for AI Copilot in the open-source edition, so the Copilot can write and edit flows with your own model.",
        bullets: [
          "One Docker command starts a local instance.",
          "At least 2 vCPUs and 4 GiB of memory.",
          "No model ships with Kestra."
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
        label: "Before You Install Kestra",
        anchor: "before-you-install"
      },
      {
        label: "What Is Kestra?",
        anchor: "what-is-kestra"
      },
      {
        label: "Get It",
        anchor: "get-it"
      },
      {
        label: "How to Set Up Kestra",
        anchor: "setup"
      },
      {
        label: "Requirements",
        anchor: "requirements"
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
        label: "Key Features",
        anchor: "key-features"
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
            text: "Kestra runs declarative YAML workflows on your own machine or server and adds AI tasks and agents as workflow steps."
          },
          {
            type: "plain-terms",
            text: "You write down the steps of a recurring job once, and Kestra runs them on time or when something happens."
          }
        ],
        items: [
          "Maintenance: version 2.1.3 was published on 29 December 2026 and the code was changed on 1 January 2027.",
          "License: the engine is Apache 2.0; SSO, roles and audit logs belong to the paid Enterprise and Cloud editions.",
          "AI: agents, retrieval workflows and a built-in MCP server are documented.",
          "Maker: Kestra Technologies, which names offices in France and the United States."
        ],
        callouts: [
          {
            type: "note",
            text: "Based on Kestra’s website, documentation and repository, read on 1 January 2027. PromptQuorum has not installed or tested Kestra."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Before You Install Kestra",
        content: "**Two defaults send information out of your instance, and both can be changed in the configuration.**",
        items: [
          "With no provider configured, Copilot uses a hosted free tier that sends your prompts, the flow YAML you are editing and tool results, which can include execution logs, to api.kestra.io, according to the [Copilot documentation](https://kestra.io/docs/develop-with-ai/ai-copilot).",
          "Anonymous usage reporting is on by default in two separate parts, server and browser, and [each needs its own switch](https://kestra.io/docs/administrator-guide/usage).",
          "Per the [security hardening guide](https://kestra.io/docs/security-hardening), a fresh install without configured credentials leaves the setup page open to whoever reaches it first.",
          "Alternatives: [Dagu](/power-local-llm/dagu-review) for a single binary without a separate database, or [n8n](/power-local-llm/n8n-review) if you prefer connecting nodes on a canvas."
        ],
        note: "Read on 1 January 2027 from Kestra’s own documentation."
      },
      overview: {
        id: "what-is-kestra",
        title: "What Is Kestra?",
        content: [
          "**Kestra is an event-driven orchestrator: each flow is a YAML file with tasks, inputs and triggers.** You can write it in the code editor, build it in the no-code editor or ask the AI Copilot, and all three edit the same definition.",
          "Plugins connect databases, cloud storage, APIs and scripts in languages such as Python, Node.js, R, Go or Shell. The project started in 2020 at the retailer Leroy Merlin, according to the [company page](https://kestra.io/about-us)."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get It",
        content: [
          "**The quickest route is the Docker command from the project README; a standalone file for Java 25 or later is the other documented local option.**"
        ],
        columns: [
          "Option",
          "How to get it"
        ],
        rows: [
          {
            Option: "Docker (quick start)",
            "How to get it": "`kestra/kestra:latest-slim` with `server local`, then open localhost:8080"
          },
          {
            Option: "Docker Compose",
            "How to get it": "Adds a PostgreSQL database for persistent use"
          },
          {
            Option: "Without Docker",
            "How to get it": "Standalone file from the GitHub releases, needs Java 25 or later"
          },
          {
            Option: "Website",
            "How to get it": "[kestra.io](https://kestra.io)"
          },
          {
            Option: "Source code",
            "How to get it": "[github.com/kestra-io/kestra](https://github.com/kestra-io/kestra)"
          },
          {
            Option: "Privacy policy",
            "How to get it": "[kestra.io/privacy-policy](https://kestra.io/privacy-policy) (covers the website)"
          }
        ],
        note: "Version reviewed: 2.1.3. A terminal is required. The documented quick-start command runs the container as root and mounts the Docker socket, which gives the container wide control over the host, so keep it to a machine used for evaluation."
      },
      setup: {
        id: "setup",
        title: "How to Set Up Kestra",
        content: [
          "**The steps follow the [quick start](https://kestra.io/docs/quickstart) and the [Copilot documentation](https://kestra.io/docs/develop-with-ai/ai-copilot).**"
        ],
        numberedItems: [
          "Install Docker; on Windows, make sure WSL is enabled.",
          "Run the quick-start command from the project README, then open http://localhost:8080.",
          "Set a username and password before anyone else can reach the port.",
          "In the configuration, add a provider under kestra.ai.providers with type ollama, your model name and base-url http://localhost:11434.",
          "To keep Copilot data local, set kestra.ai.free-tier.enabled to false.",
          "Create a first flow and run it."
        ]
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Requirements",
        content: [
          "**Kestra itself is modest; a local model needs its own memory on top.**"
        ],
        columns: [
          "Item",
          "What the sources say"
        ],
        rows: [
          {
            Item: "Minimum",
            "What the sources say": "2 vCPUs and 4 GiB of memory"
          },
          {
            Item: "Database",
            "What the sources say": "Embedded H2 for trials; PostgreSQL or MySQL for production"
          },
          {
            Item: "Local model",
            "What the sources say": "Your own Ollama server, with its address set as `base-url` for Copilot"
          },
          {
            Item: "Scaling",
            "What the sources say": "Kubernetes and cloud virtual machines are documented"
          }
        ],
        note: "The documentation gives no memory figure for running a model next to Kestra."
      },
      usage: {
        id: "usage-examples",
        title: "Usage Examples",
        content: [
          "**Four ways the documentation describes.**"
        ],
        items: [
          "A Hello World flow: one Log task in a YAML file, run from the UI.",
          "Copilot in Ask, Edit or Plan mode; changes to resources wait for your confirmation.",
          "Schedules and webhooks that start a flow without a manual click.",
          "The built-in MCP server, which offers your flows as tools to MCP clients."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        items: [
          "**Ollama on the host, Kestra in a container.** localhost then points to the container; use http://host.docker.internal:11434.",
          "**Picking a thinking model for Copilot.** Choose one with a non-thinking mode, or set thinking-enabled to false where supported.",
          "**Re-running the start command.** Docker may say the container name is in use; remove it with docker rm -f kestra.",
          "**A broken API key.** A declared provider that cannot start leaves Copilot unavailable; it does not fall back to the free tier."
        ]
      },
      features: {
        id: "key-features",
        title: "Key Features",
        content: [
          "**The project describes these functions.**"
        ],
        items: [
          "**AI Copilot.** Ask, Edit and Plan modes; changes to resources wait for your confirmation.",
          "**AI tasks and agents.** Fixed model calls, or an agent that chooses its tools at runtime, with retrieval workflows alongside.",
          "**MCP.** A built-in server lets MCP clients work with your instance, and a trigger exposes flows as tools.",
          "**Triggers.** Schedules, webhooks, polling and real-time events.",
          "**Code in Git.** Flows stay declarative YAML, so they can be versioned and deployed through CI/CD."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Data Flow and Privacy",
        content: [
          "**Where your data goes depends on the model provider you configure.** With Ollama on your own hardware, model requests stay there; with OpenAI, Anthropic, Gemini or another hosted service they go to that company.",
          "To stop the hosted Copilot tier, the documentation gives the setting `kestra.ai.free-tier.enabled: false`. Plugins that call outside services send data to those services as written in your flows."
        ],
        callouts: [
          {
            type: "note",
            text: "The published privacy policy names Kestra Technologies in La Madeleine, France, as data controller and describes the website, not your self-hosted instance."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Who Should Use It",
        items: [
          "**Teams with scheduled data or infrastructure jobs** who want them as reviewable YAML.",
          "**People adding model calls to existing pipelines** without writing a separate agent service.",
          "**Operators able to secure a server** before others can reach it."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Limits to Know",
        items: [
          "**Thinking models in Copilot.** The [Copilot documentation](https://kestra.io/docs/develop-with-ai/ai-copilot) says thinking models that cannot disable thinking produce incorrect YAML.",
          "**Paid prices.** Enterprise is on request and Cloud is described as usage-based, without figures.",
          "**Offline machines.** With the slim image, plugins are fetched from Maven Central the first time a flow needs them."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Competitors and Alternatives",
        columns: [
          "App",
          "Price / license",
          "Key difference"
        ],
        rows: [
          {
            App: "[Dagu](/power-local-llm/dagu-review)",
            "Price / license": "Free under GPL, paid tiers for teams",
            "Key difference": "One binary and no external database; fewer platform features"
          },
          {
            App: "[n8n](/power-local-llm/n8n-review)",
            "Price / license": "Free self-hosting under a fair-code license, paid plans",
            "Key difference": "Node canvas instead of YAML as the main way to build"
          },
          {
            App: "[Activepieces](/power-local-llm/activepieces-review)",
            "Price / license": "MIT core, paid enterprise features",
            "Key difference": "Automation builder aimed at chat-built flows and app connectors"
          }
        ],
        note: "Licenses and plans can change; check each project before choosing."
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Is Kestra free for commercial use?",
            a: "The open-source edition is under Apache 2.0, which permits commercial use subject to its terms. Enterprise features are sold separately."
          },
          {
            q: "Does Kestra run on Windows?",
            a: "The README gives Docker commands for PowerShell, Command Prompt and WSL, and the quick start asks Windows users to enable WSL."
          },
          {
            q: "Are there known security issues?",
            a: "The repository publishes security advisories, including fixes released during autumn 2026; run a current release and do not expose an unconfigured instance."
          },
          {
            q: "How are secrets stored in the free edition?",
            a: "The documentation describes base64-encoded environment variables; an external secrets manager belongs to the paid editions."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Kestra suits people who want recurring jobs as versioned YAML with optional AI steps and are comfortable running a server. The free engine covers a lot, while access control and audit features are paid. For a local setup, configure Ollama or disable the hosted Copilot tier, turn off usage reporting if you do not want it, and set credentials before anyone else can reach the port."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Kestra website](https://kestra.io) — product description and editions, read 1 January 2027.",
          "[Kestra repository](https://github.com/kestra-io/kestra) — README, license, releases and commit history, read 1 January 2027.",
          "[AI Copilot documentation](https://kestra.io/docs/develop-with-ai/ai-copilot) — providers, hosted free tier and data sent, read 1 January 2027.",
          "[Installation guide](https://kestra.io/docs/installation) — install methods and minimum requirements, read 1 January 2027.",
          "[Usage reporting](https://kestra.io/docs/administrator-guide/usage) — default reporting and how to disable it, read 1 January 2027.",
          "[Security hardening](https://kestra.io/docs/security-hardening) — setup page and container advice, read 1 January 2027.",
          "[Privacy policy](https://kestra.io/privacy-policy) — data controller and address, read 1 January 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[Dagu Review](/power-local-llm/dagu-review) — a single-binary YAML workflow engine.",
          "[n8n Review](/power-local-llm/n8n-review) — node-based automation with AI steps.",
          "[Activepieces Review](/power-local-llm/activepieces-review) — open-source automation with an MCP server.",
          "[Local LLM Software Directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: "Kestra Review: YAML Workflows With an Ollama-Ready Copilot",
      description: "Kestra is a self-hosted Apache 2.0 workflow engine: build flows in YAML, a no-code editor or with an AI Copilot that can run on a local Ollama model.",
      url: "https://www.promptquorum.com/power-local-llm/kestra-review",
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
      audience: {
        "@type": "Audience",
        audienceType: "Developers and operations teams who want to self-host workflow automation and decide where AI prompts and logs go."
      },
      about: [
        {
          "@type": "Thing",
          name: "Kestra"
        },
        {
          "@type": "Thing",
          name: "Workflow orchestration"
        },
        {
          "@type": "Thing",
          name: "AI agents"
        },
        {
          "@type": "Thing",
          name: "Ollama"
        }
      ],
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/kestra-review"
      },
      speakable: {
        "@type": "SpeakableSpecification",
        cssSelector: [
          ".article-intro",
          ".key-takeaways"
        ]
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
          name: "Kestra Review",
          item: "https://www.promptquorum.com/power-local-llm/kestra-review"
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
    title: "Kestra im Check: YAML-Workflows mit Ollama-Copilot",
    seoTitle: "Kestra im Check: YAML-Workflows mit Ollama-Copilot",
    intro: "Kestra ist eine quelloffene Orchestrierungsplattform von [Kestra Technologies](https://kestra.io): Sie beschreiben Workflows in YAML, und Kestra führt sie zeitgesteuert oder bei Ereignissen aus, auch mit Schritten, die KI-Modelle aufrufen.",
    metaDescription: "Kestra ist eine selbst gehostete Workflow-Engine unter Apache 2.0: Flows in YAML, im No-Code-Editor oder per KI-Copilot mit lokalem Ollama-Modell.",
    twitterDescription: "Kestra ist eine selbst gehostete Workflow-Engine unter Apache 2.0: Flows in YAML, im No-Code-Editor oder per KI-Copilot mit lokalem Ollama-Modell.",
    audience: "Entwickler und Betriebsteams, die Workflow-Automatisierung selbst hosten und bestimmen wollen, wohin Prompts und Logs gehen.",
    readTime: "6 Min. Lesezeit",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "kestra test",
    targetKeywords: [
      "kestra test",
      "kestra ollama",
      "kestra ai copilot lokal",
      "kestra selbst hosten",
      "kestra docker",
      "kestra vs n8n"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Der KI-Copilot von Kestra kann YAML-Workflows mit einem lokalen Ollama-Modell schreiben und ändern, auf einer selbst gehosteten Engine unter Apache 2.0.** YAML-Editor, No-Code-Editor und Copilot bearbeiten denselben Flow, und das gehostete Gratiskontingent lässt sich abschalten.",
    quickAnswerTop: {
      de: {
        question: "Kann Kestra ein lokales KI-Modell nutzen?",
        answer: "Ja: Die Dokumentation nennt Ollama als Anbieter für den AI Copilot in der Open-Source-Edition, der Copilot kann Flows also mit deinem eigenen Modell schreiben und ändern.",
        bullets: [
          "Ein Docker-Befehl startet eine lokale Instanz.",
          "Mindestens 2 vCPUs und 4 GiB Arbeitsspeicher.",
          "Kestra liefert kein Modell mit."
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
        label: "Bevor Sie Kestra installieren",
        anchor: "before-you-install"
      },
      {
        label: "Was ist Kestra?",
        anchor: "what-is-kestra"
      },
      {
        label: "Bezugsquellen",
        anchor: "get-it"
      },
      {
        label: "So richten Sie Kestra ein",
        anchor: "setup"
      },
      {
        label: "Voraussetzungen",
        anchor: "requirements"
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
        label: "Wichtige Funktionen",
        anchor: "key-features"
      },
      {
        label: "Datenfluss und Datenschutz",
        anchor: "privacy"
      },
      {
        label: "Für wen geeignet",
        anchor: "who-should-use"
      },
      {
        label: "Grenzen, die man kennen sollte",
        anchor: "who-should-not-use"
      },
      {
        label: "Konkurrenz und Alternativen",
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
            text: "Kestra führt deklarative YAML-Workflows auf Ihrem Rechner oder Server aus und ergänzt KI-Aufgaben und Agenten als Workflow-Schritte."
          },
          {
            type: "plain-terms",
            text: "Sie halten die Schritte einer wiederkehrenden Aufgabe einmal fest, und Kestra führt sie pünktlich oder bei einem Ereignis aus."
          }
        ],
        items: [
          "Wartung: Version 2.1.3 erschien am 29. Dezember 2026, der Code wurde am 1. Januar 2027 geändert.",
          "Lizenz: Die Engine steht unter Apache 2.0; SSO, Rollen und Audit-Logs gehören zu den kostenpflichtigen Editionen Enterprise und Cloud.",
          "KI: Agenten, Retrieval-Workflows und ein eingebauter MCP-Server sind dokumentiert.",
          "Anbieter: Kestra Technologies mit Standorten in Frankreich und den USA."
        ],
        callouts: [
          {
            type: "note",
            text: "Grundlage sind Website, Dokumentation und Repository von Kestra, gelesen am 1. Januar 2027. PromptQuorum hat Kestra weder installiert noch getestet."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Bevor Sie Kestra installieren",
        content: "**Zwei Voreinstellungen senden Informationen aus Ihrer Instanz hinaus, beide lassen sich in der Konfiguration ändern.**",
        items: [
          "Ohne eingetragenen Anbieter nutzt der Copilot laut [Copilot-Dokumentation](https://kestra.io/docs/develop-with-ai/ai-copilot) ein gehostetes Gratiskontingent, das Prompts, das bearbeitete Workflow-YAML und Werkzeugergebnisse, darunter womöglich Ausführungs-Logs, an api.kestra.io sendet.",
          "Die anonyme Nutzungsstatistik ist standardmäßig in zwei Teilen aktiv, Server und Browser; [jeder braucht seinen eigenen Schalter](https://kestra.io/docs/administrator-guide/usage).",
          "Laut [Härtungsanleitung](https://kestra.io/docs/security-hardening) ist bei einer neuen Installation ohne hinterlegte Zugangsdaten die Einrichtungsseite für den offen, der sie zuerst erreicht.",
          "Alternativen: [Dagu](/de/power-local-llm/dagu-review) als einzelne Binärdatei ohne separate Datenbank oder [n8n](/de/power-local-llm/n8n-review), wenn Sie lieber Knoten auf einer Fläche verbinden."
        ],
        note: "Gelesen am 1. Januar 2027 in der Dokumentation von Kestra."
      },
      overview: {
        id: "what-is-kestra",
        title: "Was ist Kestra?",
        content: [
          "**Kestra ist ein ereignisgesteuerter Orchestrator: Jeder Flow ist eine YAML-Datei mit Aufgaben, Eingaben und Auslösern.** Sie schreiben ihn im Code-Editor, bauen ihn im No-Code-Editor oder lassen ihn vom AI Copilot erstellen; alle drei bearbeiten dieselbe Definition.",
          "Plugins verbinden Datenbanken, Cloud-Speicher, APIs und Skripte in Sprachen wie Python, Node.js, R, Go oder Shell. Laut [Unternehmensseite](https://kestra.io/about-us) begann das Projekt 2020 beim Händler Leroy Merlin."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Bezugsquellen",
        content: [
          "**Am schnellsten geht es mit dem Docker-Befehl aus der README; die zweite dokumentierte lokale Variante ist eine eigenständige Datei für Java 25 oder neuer.**"
        ],
        columns: [
          "Option",
          "So bekommen Sie es"
        ],
        rows: [
          {
            Option: "Docker (Schnellstart)",
            "So bekommen Sie es": "`kestra/kestra:latest-slim` mit `server local`, dann localhost:8080 öffnen"
          },
          {
            Option: "Docker Compose",
            "So bekommen Sie es": "Ergänzt eine PostgreSQL-Datenbank für dauerhaften Betrieb"
          },
          {
            Option: "Ohne Docker",
            "So bekommen Sie es": "Eigenständige Datei aus den GitHub-Releases, benötigt Java 25 oder neuer"
          },
          {
            Option: "Website",
            "So bekommen Sie es": "[kestra.io](https://kestra.io)"
          },
          {
            Option: "Quellcode",
            "So bekommen Sie es": "[github.com/kestra-io/kestra](https://github.com/kestra-io/kestra)"
          },
          {
            Option: "Datenschutzerklärung",
            "So bekommen Sie es": "[kestra.io/privacy-policy](https://kestra.io/privacy-policy) (gilt für die Website)"
          }
        ],
        note: "Geprüfte Version: 2.1.3. Ein Terminal ist erforderlich. Der dokumentierte Schnellstart-Befehl startet den Container als root und bindet den Docker-Socket ein, womit der Container weitreichende Kontrolle über den Host erhält; nutzen Sie ihn nur auf einem Testrechner."
      },
      setup: {
        id: "setup",
        title: "So richten Sie Kestra ein",
        content: [
          "**Die Schritte folgen dem [Schnellstart](https://kestra.io/docs/quickstart) und der [Copilot-Dokumentation](https://kestra.io/docs/develop-with-ai/ai-copilot).**"
        ],
        numberedItems: [
          "Installieren Sie Docker; unter Windows muss WSL aktiviert sein.",
          "Führen Sie den Schnellstart-Befehl aus der README aus und öffnen Sie http://localhost:8080.",
          "Legen Sie Benutzername und Passwort fest, bevor andere den Port erreichen.",
          "Tragen Sie in der Konfiguration unter kestra.ai.providers einen Anbieter mit type ollama, Modellname und base-url http://localhost:11434 ein.",
          "Damit Copilot-Daten lokal bleiben, setzen Sie kestra.ai.free-tier.enabled auf false.",
          "Legen Sie einen ersten Flow an und starten Sie ihn."
        ]
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Voraussetzungen",
        content: [
          "**Kestra selbst ist genügsam; ein lokales Modell braucht zusätzlichen eigenen Speicher.**"
        ],
        columns: [
          "Punkt",
          "Laut Quellen"
        ],
        rows: [
          {
            Punkt: "Minimum",
            "Laut Quellen": "2 vCPUs und 4 GiB Arbeitsspeicher"
          },
          {
            Punkt: "Datenbank",
            "Laut Quellen": "Eingebettetes H2 zum Ausprobieren; PostgreSQL oder MySQL für den Produktivbetrieb"
          },
          {
            Punkt: "Lokales Modell",
            "Laut Quellen": "Eigener Ollama-Server, dessen Adresse beim Copilot als `base-url` eingetragen wird"
          },
          {
            Punkt: "Skalierung",
            "Laut Quellen": "Kubernetes und Cloud-VMs sind dokumentiert"
          }
        ],
        note: "Die Dokumentation nennt keinen Speicherbedarf für ein Modell neben Kestra."
      },
      usage: {
        id: "usage-examples",
        title: "Anwendungsbeispiele",
        content: [
          "**Vier Wege, die die Dokumentation beschreibt.**"
        ],
        items: [
          "Ein Hello-World-Flow: eine Log-Aufgabe in einer YAML-Datei, gestartet in der Oberfläche.",
          "Copilot im Modus Ask, Edit oder Plan; Änderungen an Ressourcen warten auf Ihre Bestätigung.",
          "Zeitpläne und Webhooks, die einen Flow ohne Klick starten.",
          "Der eingebaute MCP-Server stellt Ihre Flows MCP-Clients als Werkzeuge bereit."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        items: [
          "**Ollama auf dem Host, Kestra im Container.** localhost meint dann den Container; nutzen Sie http://host.docker.internal:11434.",
          "**Ein Thinking-Modell für den Copilot wählen.** Nehmen Sie eines mit abschaltbarem Denkmodus oder setzen Sie, wo unterstützt, thinking-enabled auf false.",
          "**Den Startbefehl erneut ausführen.** Docker kann melden, dass der Containername belegt ist; entfernen Sie ihn mit docker rm -f kestra.",
          "**Ein fehlerhafter API-Schlüssel.** Startet ein eingetragener Anbieter nicht, ist der Copilot nicht verfügbar; er fällt nicht auf die Gratisstufe zurück."
        ]
      },
      features: {
        id: "key-features",
        title: "Wichtige Funktionen",
        content: [
          "**Diese Funktionen beschreibt das Projekt.**"
        ],
        items: [
          "**AI Copilot.** Modi Ask, Edit und Plan; Änderungen an Ressourcen warten auf Ihre Bestätigung.",
          "**KI-Aufgaben und Agenten.** Feste Modellaufrufe oder ein Agent, der seine Werkzeuge zur Laufzeit wählt, dazu Retrieval-Workflows.",
          "**MCP.** Ein eingebauter Server lässt MCP-Clients mit Ihrer Instanz arbeiten, ein Trigger stellt Flows als Werkzeuge bereit.",
          "**Auslöser.** Zeitpläne, Webhooks, Abfragen und Echtzeit-Ereignisse.",
          "**Code in Git.** Flows bleiben deklaratives YAML und lassen sich versionieren und per CI/CD ausrollen."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Datenfluss und Datenschutz",
        content: [
          "**Wohin Ihre Daten gehen, hängt vom eingetragenen Modellanbieter ab.** Mit Ollama auf eigener Hardware bleiben die Modellanfragen dort; mit OpenAI, Anthropic, Gemini oder einem anderen gehosteten Dienst gehen sie an dieses Unternehmen.",
          "Das gehostete Copilot-Kontingent schalten Sie laut Dokumentation mit `kestra.ai.free-tier.enabled: false` ab. Plugins, die externe Dienste aufrufen, senden Daten dorthin, so wie Ihre Flows es vorgeben."
        ],
        callouts: [
          {
            type: "note",
            text: "Die veröffentlichte Datenschutzerklärung nennt Kestra Technologies in La Madeleine, Frankreich, als Verantwortlichen und beschreibt die Website, nicht Ihre selbst gehostete Instanz."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Für wen geeignet",
        items: [
          "**Teams mit geplanten Daten- oder Infrastrukturaufgaben**, die diese als prüfbares YAML wollen.",
          "**Wer Modellaufrufe in bestehende Pipelines einbauen will**, ohne einen eigenen Agentendienst zu schreiben.",
          "**Betreiber, die einen Server absichern können**, bevor andere ihn erreichen."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Grenzen, die man kennen sollte",
        items: [
          "**Thinking-Modelle im Copilot.** Laut [Copilot-Dokumentation](https://kestra.io/docs/develop-with-ai/ai-copilot) erzeugen Thinking-Modelle, deren Denkmodus sich nicht abschalten lässt, fehlerhaftes YAML.",
          "**Preise der Bezahlversionen.** Enterprise gibt es auf Anfrage, Cloud wird als nutzungsabhängig beschrieben, ohne Zahlen.",
          "**Rechner ohne Internet.** Mit dem Slim-Image werden Plugins beim ersten Einsatz von Maven Central geladen."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Konkurrenz und Alternativen",
        columns: [
          "App",
          "Preis / Lizenz",
          "Wichtigster Unterschied"
        ],
        rows: [
          {
            App: "[Dagu](/de/power-local-llm/dagu-review)",
            "Preis / Lizenz": "Kostenlos unter GPL, Bezahlstufen für Teams",
            "Wichtigster Unterschied": "Eine Binärdatei ohne externe Datenbank; weniger Plattformfunktionen"
          },
          {
            App: "[n8n](/de/power-local-llm/n8n-review)",
            "Preis / Lizenz": "Kostenlos selbst hostbar unter Fair-Code-Lizenz, Bezahlpläne",
            "Wichtigster Unterschied": "Knotenfläche statt YAML als Hauptweg"
          },
          {
            App: "[Activepieces](/de/power-local-llm/activepieces-review)",
            "Preis / Lizenz": "MIT-Kern, kostenpflichtige Enterprise-Funktionen",
            "Wichtigster Unterschied": "Automatisierungsbaukasten mit Flows per Chat und App-Konnektoren"
          }
        ],
        note: "Lizenzen und Tarife können sich ändern; prüfen Sie jedes Projekt vor der Wahl."
      },
      faq: {
        id: "faq",
        title: "Häufige Fragen",
        faqs: [
          {
            q: "Darf man Kestra kostenlos gewerblich nutzen?",
            a: "Die Open-Source-Edition steht unter Apache 2.0, das eine gewerbliche Nutzung im Rahmen der Lizenzbedingungen erlaubt. Enterprise-Funktionen werden getrennt verkauft."
          },
          {
            q: "Läuft Kestra unter Windows?",
            a: "Die README enthält Docker-Befehle für PowerShell, Eingabeaufforderung und WSL, und der Schnellstart verlangt unter Windows aktiviertes WSL."
          },
          {
            q: "Gibt es bekannte Sicherheitslücken?",
            a: "Das Repository veröffentlicht Sicherheitshinweise, darunter im Herbst 2026 behobene; nutzen Sie eine aktuelle Version und stellen Sie keine unkonfigurierte Instanz ins Netz."
          },
          {
            q: "Wie werden Secrets in der freien Edition gespeichert?",
            a: "Die Dokumentation beschreibt base64-kodierte Umgebungsvariablen; ein externer Secrets-Manager gehört zu den Bezahleditionen."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: "Kestra passt zu allen, die wiederkehrende Aufgaben als versioniertes YAML mit optionalen KI-Schritten wollen und einen Server betreiben können. Die freie Engine deckt viel ab, Zugriffskontrolle und Audit-Funktionen kosten Geld. Für einen lokalen Aufbau tragen Sie Ollama ein oder schalten das gehostete Copilot-Kontingent ab, deaktivieren bei Bedarf die Nutzungsstatistik und setzen Zugangsdaten, bevor andere den Port erreichen."
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[Kestra website](https://kestra.io) — Produktbeschreibung und Editionen, gelesen am 1. Januar 2027.",
          "[Kestra repository](https://github.com/kestra-io/kestra) — README, Lizenz, Releases und Commit-Verlauf, gelesen am 1. Januar 2027.",
          "[AI Copilot documentation](https://kestra.io/docs/develop-with-ai/ai-copilot) — Anbieter, gehostetes Gratiskontingent und gesendete Daten, gelesen am 1. Januar 2027.",
          "[Installation guide](https://kestra.io/docs/installation) — Installationswege und Mindestanforderungen, gelesen am 1. Januar 2027.",
          "[Usage reporting](https://kestra.io/docs/administrator-guide/usage) — Voreingestellte Statistik und Abschaltung, gelesen am 1. Januar 2027.",
          "[Security hardening](https://kestra.io/docs/security-hardening) — Einrichtungsseite und Container-Hinweise, gelesen am 1. Januar 2027.",
          "[Privacy policy](https://kestra.io/privacy-policy) — Verantwortlicher und Anschrift, gelesen am 1. Januar 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterlesen",
        items: [
          "[Dagu im Test](/de/power-local-llm/dagu-review) — YAML-Workflow-Engine als einzelne Binärdatei.",
          "[n8n im Test](/de/power-local-llm/n8n-review) — Knotenbasierte Automatisierung mit KI-Schritten.",
          "[Activepieces im Test](/de/power-local-llm/activepieces-review) — Quelloffene Automatisierung mit MCP-Server.",
          "[Verzeichnis für lokale LLM-Software](/de/directory) — der vollständige Katalog lokaler KI-Werkzeuge."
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
    title: "Reseña de Kestra: flujos YAML con un Copilot para Ollama",
    seoTitle: "Reseña de Kestra: flujos YAML con un Copilot para Ollama",
    intro: "Kestra es una plataforma de orquestación de código abierto de [Kestra Technologies](https://kestra.io): describes flujos en YAML y los ejecuta según un horario o ante eventos, incluidos pasos que llaman a modelos de IA.",
    metaDescription: "Kestra es un motor de flujos autoalojado con Apache 2.0: flujos en YAML, editor sin código o un Copilot de IA con un modelo local de Ollama.",
    twitterDescription: "Kestra es un motor de flujos autoalojado con Apache 2.0: flujos en YAML, editor sin código o un Copilot de IA con un modelo local de Ollama.",
    audience: "Desarrolladores y equipos de operaciones que quieren autoalojar la automatización y decidir a dónde van los prompts y los registros.",
    readTime: "6 min de lectura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "kestra opiniones",
    targetKeywords: [
      "kestra opiniones",
      "kestra ollama",
      "kestra ai copilot local",
      "kestra autoalojado",
      "kestra docker",
      "kestra vs n8n"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**El Copilot de IA de Kestra puede escribir y editar flujos YAML con un modelo local de Ollama, sobre un motor autoalojado con licencia Apache 2.0.** El editor YAML, el editor sin código y el Copilot editan el mismo flujo, y el nivel gratuito alojado se puede desactivar.",
    quickAnswerTop: {
      es: {
        question: "¿Puede Kestra usar un modelo de IA local?",
        answer: "Sí: la documentación incluye Ollama entre los proveedores de AI Copilot en la edición de código abierto, así que el Copilot puede escribir y editar flujos con tu propio modelo.",
        bullets: [
          "Un comando de Docker arranca una instancia local.",
          "Al menos 2 vCPU y 4 GiB de memoria.",
          "Kestra no incluye ningún modelo."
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
        label: "Antes de instalar Kestra",
        anchor: "before-you-install"
      },
      {
        label: "¿Qué es Kestra?",
        anchor: "what-is-kestra"
      },
      {
        label: "Cómo conseguirlo",
        anchor: "get-it"
      },
      {
        label: "Cómo configurar Kestra",
        anchor: "setup"
      },
      {
        label: "Requisitos",
        anchor: "requirements"
      },
      {
        label: "Ejemplos de uso",
        anchor: "usage-examples"
      },
      {
        label: "Errores frecuentes",
        anchor: "common-mistakes"
      },
      {
        label: "Funciones principales",
        anchor: "key-features"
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
        label: "Límites que conviene conocer",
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
            text: "Kestra ejecuta flujos YAML declarativos en tu equipo o servidor y añade tareas y agentes de IA como pasos."
          },
          {
            type: "plain-terms",
            text: "Describes una vez los pasos de un trabajo repetitivo y Kestra los ejecuta a su hora o cuando ocurre algo."
          }
        ],
        items: [
          "Mantenimiento: la versión 2.1.3 salió el 29 de diciembre de 2026 y el código cambió el 1 de enero de 2027.",
          "Licencia: el motor es Apache 2.0; SSO, roles y registros de auditoría pertenecen a las ediciones de pago Enterprise y Cloud.",
          "IA: hay documentación sobre agentes, flujos de recuperación y un servidor MCP integrado.",
          "Fabricante: Kestra Technologies, con sedes en Francia y Estados Unidos."
        ],
        callouts: [
          {
            type: "note",
            text: "Basado en la web, la documentación y el repositorio de Kestra, leídos el 1 de enero de 2027. PromptQuorum no ha instalado ni probado Kestra."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar Kestra",
        content: "**Dos ajustes por defecto sacan información de tu instancia, y ambos se pueden cambiar en la configuración.**",
        items: [
          "Sin proveedor configurado, Copilot usa un nivel gratuito alojado que envía tus prompts, el YAML que editas y los resultados de herramientas, que pueden incluir registros de ejecución, a api.kestra.io, según la [documentación de Copilot](https://kestra.io/docs/develop-with-ai/ai-copilot).",
          "Las estadísticas anónimas de uso vienen activadas en dos partes, servidor y navegador, y [cada una tiene su propio interruptor](https://kestra.io/docs/administrator-guide/usage).",
          "Según la [guía de seguridad](https://kestra.io/docs/security-hardening), una instalación nueva sin credenciales deja la página de configuración abierta a quien llegue primero.",
          "Alternativas: [Dagu](/es/power-local-llm/dagu-review) si quieres un solo binario sin base de datos aparte, o [n8n](/es/power-local-llm/n8n-review) si prefieres unir nodos en un lienzo."
        ],
        note: "Leído el 1 de enero de 2027 en la documentación de Kestra."
      },
      overview: {
        id: "what-is-kestra",
        title: "¿Qué es Kestra?",
        content: [
          "**Kestra es un orquestador guiado por eventos: cada flujo es un archivo YAML con tareas, entradas y disparadores.** Puedes escribirlo en el editor de código, montarlo en el editor sin código o pedírselo al AI Copilot; los tres editan la misma definición.",
          "Los plugins conectan bases de datos, almacenamiento en la nube, API y scripts en lenguajes como Python, Node.js, R, Go o Shell. Según la [página de la empresa](https://kestra.io/about-us), el proyecto nació en 2020 en el minorista Leroy Merlin."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Cómo conseguirlo",
        content: [
          "**La vía más rápida es el comando de Docker del README; la otra opción local documentada es un archivo independiente para Java 25 o posterior.**"
        ],
        columns: [
          "Opción",
          "Cómo obtenerlo"
        ],
        rows: [
          {
            "Opción": "Docker (inicio rápido)",
            "Cómo obtenerlo": "`kestra/kestra:latest-slim` con `server local` y luego abrir localhost:8080"
          },
          {
            "Opción": "Docker Compose",
            "Cómo obtenerlo": "Añade una base de datos PostgreSQL para un uso permanente"
          },
          {
            "Opción": "Sin Docker",
            "Cómo obtenerlo": "Archivo independiente de las publicaciones de GitHub, requiere Java 25 o posterior"
          },
          {
            "Opción": "Sitio web",
            "Cómo obtenerlo": "[kestra.io](https://kestra.io)"
          },
          {
            "Opción": "Código fuente",
            "Cómo obtenerlo": "[github.com/kestra-io/kestra](https://github.com/kestra-io/kestra)"
          },
          {
            "Opción": "Política de privacidad",
            "Cómo obtenerlo": "[kestra.io/privacy-policy](https://kestra.io/privacy-policy) (cubre el sitio web)"
          }
        ],
        note: "Versión analizada: 2.1.3. Se necesita terminal. El comando de inicio rápido ejecuta el contenedor como root y monta el socket de Docker, lo que le da amplio control sobre el equipo; úsalo solo en una máquina de pruebas."
      },
      setup: {
        id: "setup",
        title: "Cómo configurar Kestra",
        content: [
          "**Los pasos siguen el [inicio rápido](https://kestra.io/docs/quickstart) y la [documentación de Copilot](https://kestra.io/docs/develop-with-ai/ai-copilot).**"
        ],
        numberedItems: [
          "Instala Docker; en Windows, activa WSL.",
          "Ejecuta el comando de inicio rápido del README y abre http://localhost:8080.",
          "Define usuario y contraseña antes de que otros puedan alcanzar el puerto.",
          "En la configuración, añade en kestra.ai.providers un proveedor de tipo ollama con el nombre del modelo y base-url http://localhost:11434.",
          "Para que los datos de Copilot no salgan, pon kestra.ai.free-tier.enabled en false.",
          "Crea un primer flujo y ejecútalo."
        ]
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Requisitos",
        content: [
          "**Kestra en sí es ligero; un modelo local necesita además su propia memoria.**"
        ],
        columns: [
          "Aspecto",
          "Qué dicen las fuentes"
        ],
        rows: [
          {
            Aspecto: "Mínimo",
            "Qué dicen las fuentes": "2 vCPU y 4 GiB de memoria"
          },
          {
            Aspecto: "Base de datos",
            "Qué dicen las fuentes": "H2 integrada para pruebas; PostgreSQL o MySQL para producción"
          },
          {
            Aspecto: "Modelo local",
            "Qué dicen las fuentes": "Tu propio servidor Ollama, con su dirección como `base-url` en Copilot"
          },
          {
            Aspecto: "Escalado",
            "Qué dicen las fuentes": "Se documentan Kubernetes y máquinas virtuales en la nube"
          }
        ],
        note: "La documentación no da cifras de memoria para ejecutar un modelo junto a Kestra."
      },
      usage: {
        id: "usage-examples",
        title: "Ejemplos de uso",
        content: [
          "**Cuatro usos que describe la documentación.**"
        ],
        items: [
          "Un flujo Hello World: una tarea Log en un archivo YAML, lanzada desde la interfaz.",
          "Copilot en modo Ask, Edit o Plan; los cambios en recursos esperan tu confirmación.",
          "Horarios y webhooks que inician un flujo sin hacer clic.",
          "El servidor MCP integrado, que ofrece tus flujos como herramientas a clientes MCP."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores frecuentes",
        items: [
          "**Ollama en el host y Kestra en un contenedor.** localhost apunta entonces al contenedor; usa http://host.docker.internal:11434.",
          "**Elegir un modelo con razonamiento para Copilot.** Usa uno con modo sin razonamiento o pon thinking-enabled en false si se admite.",
          "**Repetir el comando de arranque.** Docker puede decir que el nombre del contenedor está en uso; elimínalo con docker rm -f kestra.",
          "**Una clave de API errónea.** Si un proveedor declarado no arranca, Copilot no está disponible; no pasa al nivel gratuito."
        ]
      },
      features: {
        id: "key-features",
        title: "Funciones principales",
        content: [
          "**El proyecto describe estas funciones.**"
        ],
        items: [
          "**AI Copilot.** Modos Ask, Edit y Plan; los cambios en recursos esperan tu confirmación.",
          "**Tareas y agentes de IA.** Llamadas fijas al modelo o un agente que elige herramientas en ejecución, además de flujos de recuperación.",
          "**MCP.** Un servidor integrado permite a clientes MCP trabajar con tu instancia y un disparador expone flujos como herramientas.",
          "**Disparadores.** Horarios, webhooks, sondeo y eventos en tiempo real.",
          "**Código en Git.** Los flujos siguen siendo YAML declarativo, versionable y desplegable con CI/CD."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flujo de datos y privacidad",
        content: [
          "**A dónde van tus datos depende del proveedor de modelos que configures.** Con Ollama en tu hardware, las peticiones al modelo se quedan ahí; con OpenAI, Anthropic, Gemini u otro servicio alojado van a esa empresa.",
          "Para detener el nivel alojado de Copilot, la documentación indica `kestra.ai.free-tier.enabled: false`. Los plugins que llaman a servicios externos les envían datos tal como lo definan tus flujos."
        ],
        callouts: [
          {
            type: "note",
            text: "La política de privacidad publicada nombra a Kestra Technologies, en La Madeleine (Francia), como responsable y describe el sitio web, no tu instancia autoalojada."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quién es",
        items: [
          "**Equipos con tareas programadas de datos o infraestructura** que las quieren como YAML revisable.",
          "**Quien quiera añadir llamadas a modelos a sus pipelines** sin escribir un servicio de agentes aparte.",
          "**Administradores capaces de proteger un servidor** antes de que otros accedan."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Límites que conviene conocer",
        items: [
          "**Modelos con razonamiento en Copilot.** Según la [documentación de Copilot](https://kestra.io/docs/develop-with-ai/ai-copilot), los modelos que no pueden desactivar el razonamiento generan YAML incorrecto.",
          "**Precios de pago.** Enterprise se cotiza a petición y Cloud se describe como pago por uso, sin cifras.",
          "**Equipos sin conexión.** Con la imagen slim, los plugins se descargan de Maven Central la primera vez que un flujo los necesita."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Competidores y alternativas",
        columns: [
          "App",
          "Precio / licencia",
          "Diferencia principal"
        ],
        rows: [
          {
            App: "[Dagu](/es/power-local-llm/dagu-review)",
            "Precio / licencia": "Gratis bajo GPL, planes de pago para equipos",
            "Diferencia principal": "Un solo binario sin base de datos externa; menos funciones de plataforma"
          },
          {
            App: "[n8n](/es/power-local-llm/n8n-review)",
            "Precio / licencia": "Autoalojable gratis con licencia fair-code, planes de pago",
            "Diferencia principal": "Lienzo de nodos en lugar de YAML como forma principal"
          },
          {
            App: "[Activepieces](/es/power-local-llm/activepieces-review)",
            "Precio / licencia": "Núcleo MIT, funciones empresariales de pago",
            "Diferencia principal": "Automatización con flujos creados por chat y conectores de apps"
          }
        ],
        note: "Las licencias y los planes cambian; revisa cada proyecto antes de elegir."
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Se puede usar Kestra gratis en una empresa?",
            a: "La edición abierta tiene licencia Apache 2.0, que permite el uso comercial según sus condiciones. Las funciones Enterprise se venden aparte."
          },
          {
            q: "¿Funciona Kestra en Windows?",
            a: "El README da comandos de Docker para PowerShell, símbolo del sistema y WSL, y el inicio rápido pide activar WSL en Windows."
          },
          {
            q: "¿Hay problemas de seguridad conocidos?",
            a: "El repositorio publica avisos de seguridad, incluidos arreglos del otoño de 2026; usa una versión actual y no expongas una instancia sin configurar."
          },
          {
            q: "¿Cómo se guardan los secretos en la edición gratuita?",
            a: "La documentación describe variables de entorno codificadas en base64; un gestor externo de secretos pertenece a las ediciones de pago."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "Kestra encaja con quien quiere trabajos repetitivos como YAML versionado con pasos de IA opcionales y sabe mantener un servidor. El motor gratuito cubre mucho; el control de acceso y la auditoría son de pago. Para un uso local, configura Ollama o desactiva el nivel alojado de Copilot, apaga las estadísticas si no las quieres y define credenciales antes de que otros alcancen el puerto."
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[Kestra website](https://kestra.io) — descripción del producto y ediciones, leído el 1 de enero de 2027.",
          "[Kestra repository](https://github.com/kestra-io/kestra) — README, licencia, versiones e historial de cambios, leído el 1 de enero de 2027.",
          "[AI Copilot documentation](https://kestra.io/docs/develop-with-ai/ai-copilot) — proveedores, nivel alojado y datos enviados, leído el 1 de enero de 2027.",
          "[Installation guide](https://kestra.io/docs/installation) — métodos de instalación y requisitos mínimos, leído el 1 de enero de 2027.",
          "[Usage reporting](https://kestra.io/docs/administrator-guide/usage) — estadísticas por defecto y cómo desactivarlas, leído el 1 de enero de 2027.",
          "[Security hardening](https://kestra.io/docs/security-hardening) — página de configuración y consejos de contenedor, leído el 1 de enero de 2027.",
          "[Privacy policy](https://kestra.io/privacy-policy) — responsable del tratamiento y dirección, leído el 1 de enero de 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Análisis de Dagu](/es/power-local-llm/dagu-review) — motor de flujos YAML en un solo binario.",
          "[Análisis de n8n](/es/power-local-llm/n8n-review) — automatización por nodos con pasos de IA.",
          "[Análisis de Activepieces](/es/power-local-llm/activepieces-review) — automatización abierta con servidor MCP.",
          "[Directorio de software para LLM locales](/es/directory) — el catálogo completo de herramientas de IA local."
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
    title: "Avis Kestra : workflows YAML et Copilot avec Ollama",
    seoTitle: "Avis Kestra : workflows YAML et Copilot avec Ollama",
    intro: "Kestra est une plateforme d’orchestration open source de [Kestra Technologies](https://kestra.io) : vous décrivez des workflows en YAML, exécutés selon un horaire ou sur événement, y compris des étapes qui appellent des modèles d’IA.",
    metaDescription: "Kestra est un moteur de workflows auto-hébergé sous Apache 2.0 : flux en YAML, éditeur no-code ou Copilot IA fonctionnant avec un modèle local Ollama.",
    twitterDescription: "Kestra est un moteur de workflows auto-hébergé sous Apache 2.0 : flux en YAML, éditeur no-code ou Copilot IA fonctionnant avec un modèle local Ollama.",
    audience: "Développeurs et équipes d’exploitation qui veulent auto-héberger leur automatisation et maîtriser la destination des prompts et des journaux.",
    readTime: "6 min de lecture",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "test kestra",
    targetKeywords: [
      "test kestra",
      "kestra ollama",
      "kestra ai copilot local",
      "kestra auto-hébergé",
      "kestra docker",
      "kestra vs n8n"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Le Copilot IA de Kestra peut écrire et modifier des workflows YAML avec un modèle local Ollama, sur un moteur auto-hébergé sous Apache 2.0.** L’éditeur YAML, l’éditeur no-code et le Copilot modifient le même flux, et le palier gratuit hébergé peut être désactivé.",
    quickAnswerTop: {
      fr: {
        question: "Kestra peut-il utiliser un modèle d’IA local ?",
        answer: "Oui : la documentation cite Ollama parmi les fournisseurs d’AI Copilot dans l’édition open source ; le Copilot peut donc écrire et modifier des flux avec votre propre modèle.",
        bullets: [
          "Une commande Docker lance une instance locale.",
          "Au moins 2 vCPU et 4 Gio de mémoire.",
          "Aucun modèle n’est fourni."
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
        label: "Avant d’installer Kestra",
        anchor: "before-you-install"
      },
      {
        label: "Qu’est-ce que Kestra ?",
        anchor: "what-is-kestra"
      },
      {
        label: "Où l’obtenir",
        anchor: "get-it"
      },
      {
        label: "Installer et configurer Kestra",
        anchor: "setup"
      },
      {
        label: "Configuration requise",
        anchor: "requirements"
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
        label: "Fonctions principales",
        anchor: "key-features"
      },
      {
        label: "Circulation des données et confidentialité",
        anchor: "privacy"
      },
      {
        label: "À qui s’adresse l’outil",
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
            text: "Kestra exécute des workflows YAML déclaratifs sur votre machine ou serveur et ajoute des tâches et des agents d’IA comme étapes."
          },
          {
            type: "plain-terms",
            text: "Vous décrivez une fois les étapes d’un travail récurrent, et Kestra les exécute à l’heure voulue ou quand un événement survient."
          }
        ],
        items: [
          "Suivi : la version 2.1.3 est parue le 29 décembre 2026 et le code a été modifié le 1er janvier 2027.",
          "Licence : le moteur est sous Apache 2.0 ; SSO, rôles et journaux d’audit relèvent des éditions payantes Enterprise et Cloud.",
          "IA : agents, workflows de recherche documentaire et serveur MCP intégré sont documentés.",
          "Éditeur : Kestra Technologies, qui indique des bureaux en France et aux États-Unis."
        ],
        callouts: [
          {
            type: "note",
            text: "D’après le site, la documentation et le dépôt de Kestra, lus le 1er janvier 2027. PromptQuorum n’a ni installé ni testé Kestra."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Avant d’installer Kestra",
        content: "**Deux réglages par défaut envoient des informations hors de votre instance ; tous deux se modifient dans la configuration.**",
        items: [
          "Sans fournisseur configuré, Copilot utilise un palier gratuit hébergé qui envoie vos prompts, le YAML en cours et les résultats d’outils, journaux d’exécution compris le cas échéant, à api.kestra.io, selon la [documentation de Copilot](https://kestra.io/docs/develop-with-ai/ai-copilot).",
          "Les statistiques d’usage anonymes sont activées en deux volets, serveur et navigateur, et [chacun a son propre réglage](https://kestra.io/docs/administrator-guide/usage).",
          "Selon le [guide de durcissement](https://kestra.io/docs/security-hardening), une installation neuve sans identifiants laisse la page de configuration ouverte au premier venu.",
          "Alternatives : [Dagu](/fr/power-local-llm/dagu-review) pour un binaire unique sans base séparée, ou [n8n](/fr/power-local-llm/n8n-review) si vous préférez relier des nœuds sur un canevas."
        ],
        note: "Lu le 1er janvier 2027 dans la documentation de Kestra."
      },
      overview: {
        id: "what-is-kestra",
        title: "Qu’est-ce que Kestra ?",
        content: [
          "**Kestra est un orchestrateur piloté par les événements : chaque flux est un fichier YAML avec tâches, entrées et déclencheurs.** On l’écrit dans l’éditeur de code, on le compose dans l’éditeur no-code ou on le demande au AI Copilot ; les trois modifient la même définition.",
          "Des plugins relient bases de données, stockage cloud, API et scripts en Python, Node.js, R, Go ou Shell. Selon la [page de l’entreprise](https://kestra.io/about-us), le projet est né en 2020 chez le distributeur Leroy Merlin."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Où l’obtenir",
        content: [
          "**Le plus rapide est la commande Docker du README ; l’autre option locale documentée est un fichier autonome pour Java 25 ou plus récent.**"
        ],
        columns: [
          "Option",
          "Comment l’obtenir"
        ],
        rows: [
          {
            Option: "Docker (démarrage rapide)",
            "Comment l’obtenir": "`kestra/kestra:latest-slim` avec `server local`, puis ouvrir localhost:8080"
          },
          {
            Option: "Docker Compose",
            "Comment l’obtenir": "Ajoute une base PostgreSQL pour un usage durable"
          },
          {
            Option: "Sans Docker",
            "Comment l’obtenir": "Fichier autonome des versions GitHub, Java 25 ou plus récent requis"
          },
          {
            Option: "Site web",
            "Comment l’obtenir": "[kestra.io](https://kestra.io)"
          },
          {
            Option: "Code source",
            "Comment l’obtenir": "[github.com/kestra-io/kestra](https://github.com/kestra-io/kestra)"
          },
          {
            Option: "Politique de confidentialité",
            "Comment l’obtenir": "[kestra.io/privacy-policy](https://kestra.io/privacy-policy) (porte sur le site web)"
          }
        ],
        note: "Version examinée : 2.1.3. Un terminal est nécessaire. La commande de démarrage rapide lance le conteneur en root et monte le socket Docker, ce qui lui donne un large contrôle sur l’hôte ; réservez-la à une machine d’essai."
      },
      setup: {
        id: "setup",
        title: "Installer et configurer Kestra",
        content: [
          "**Les étapes suivent le [démarrage rapide](https://kestra.io/docs/quickstart) et la [documentation de Copilot](https://kestra.io/docs/develop-with-ai/ai-copilot).**"
        ],
        numberedItems: [
          "Installez Docker ; sous Windows, activez WSL.",
          "Lancez la commande de démarrage rapide du README, puis ouvrez http://localhost:8080.",
          "Définissez identifiant et mot de passe avant que d’autres puissent atteindre le port.",
          "Dans la configuration, ajoutez sous kestra.ai.providers un fournisseur de type ollama avec le nom du modèle et base-url http://localhost:11434.",
          "Pour garder les données de Copilot chez vous, mettez kestra.ai.free-tier.enabled à false.",
          "Créez un premier flux et exécutez-le."
        ]
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Configuration requise",
        content: [
          "**Kestra est peu gourmand ; un modèle local demande en plus sa propre mémoire.**"
        ],
        columns: [
          "Élément",
          "Ce que disent les sources"
        ],
        rows: [
          {
            "Élément": "Minimum",
            "Ce que disent les sources": "2 vCPU et 4 Gio de mémoire"
          },
          {
            "Élément": "Base de données",
            "Ce que disent les sources": "H2 embarquée pour les essais ; PostgreSQL ou MySQL en production"
          },
          {
            "Élément": "Modèle local",
            "Ce que disent les sources": "Votre serveur Ollama, dont l’adresse est saisie comme `base-url` pour Copilot"
          },
          {
            "Élément": "Montée en charge",
            "Ce que disent les sources": "Kubernetes et machines virtuelles cloud documentés"
          }
        ],
        note: "La documentation ne chiffre pas la mémoire nécessaire à un modèle exécuté à côté de Kestra."
      },
      usage: {
        id: "usage-examples",
        title: "Exemples d’utilisation",
        content: [
          "**Quatre usages décrits par la documentation.**"
        ],
        items: [
          "Un flux Hello World : une tâche Log dans un fichier YAML, lancée depuis l’interface.",
          "Copilot en mode Ask, Edit ou Plan ; les changements de ressources attendent votre confirmation.",
          "Des planifications et des webhooks qui lancent un flux sans clic.",
          "Le serveur MCP intégré, qui expose vos flux comme outils aux clients MCP."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs courantes",
        items: [
          "**Ollama sur l’hôte, Kestra dans un conteneur.** localhost désigne alors le conteneur ; utilisez http://host.docker.internal:11434.",
          "**Choisir un modèle « thinking » pour Copilot.** Prenez-en un avec un mode sans raisonnement, ou mettez thinking-enabled à false si c’est possible.",
          "**Relancer la commande de démarrage.** Docker peut signaler que le nom du conteneur est pris ; supprimez-le avec docker rm -f kestra.",
          "**Une clé d’API erronée.** Si un fournisseur déclaré ne démarre pas, Copilot est indisponible ; il ne bascule pas sur le palier gratuit."
        ]
      },
      features: {
        id: "key-features",
        title: "Fonctions principales",
        content: [
          "**Le projet décrit les fonctions suivantes.**"
        ],
        items: [
          "**AI Copilot.** Modes Ask, Edit et Plan ; toute modification de ressource attend votre confirmation.",
          "**Tâches et agents d’IA.** Appels fixes au modèle ou agent qui choisit ses outils à l’exécution, avec des workflows de recherche documentaire.",
          "**MCP.** Un serveur intégré permet aux clients MCP de travailler avec l’instance, et un déclencheur expose des flux comme outils.",
          "**Déclencheurs.** Planification, webhooks, interrogation et événements en temps réel.",
          "**Code dans Git.** Les flux restent du YAML déclaratif, versionnable et déployable en CI/CD."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Circulation des données et confidentialité",
        content: [
          "**La destination de vos données dépend du fournisseur de modèles configuré.** Avec Ollama sur votre matériel, les requêtes au modèle restent sur place ; avec OpenAI, Anthropic, Gemini ou un autre service hébergé, elles partent chez cette entreprise.",
          "Pour couper le palier hébergé de Copilot, la documentation donne `kestra.ai.free-tier.enabled: false`. Les plugins qui appellent des services externes leur transmettent les données prévues par vos flux."
        ],
        callouts: [
          {
            type: "note",
            text: "La politique de confidentialité publiée désigne Kestra Technologies, à La Madeleine (France), comme responsable du traitement et concerne le site web, non votre instance auto-hébergée."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "À qui s’adresse l’outil",
        items: [
          "**Les équipes aux tâches planifiées de données ou d’infrastructure** qui les veulent en YAML relisible.",
          "**Ceux qui ajoutent des appels de modèle à des pipelines** sans écrire un service d’agents à part.",
          "**Les exploitants capables de sécuriser un serveur** avant qu’il soit accessible à d’autres."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Limites à connaître",
        items: [
          "**Modèles « thinking » dans Copilot.** Selon la [documentation de Copilot](https://kestra.io/docs/develop-with-ai/ai-copilot), les modèles dont le raisonnement ne peut pas être désactivé produisent un YAML incorrect.",
          "**Prix des offres payantes.** Enterprise est sur devis et Cloud est décrit comme facturé à l’usage, sans chiffres.",
          "**Machines hors ligne.** Avec l’image slim, les plugins sont téléchargés depuis Maven Central au premier emploi."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Concurrents et alternatives",
        columns: [
          "Application",
          "Prix / licence",
          "Différence principale"
        ],
        rows: [
          {
            Application: "[Dagu](/fr/power-local-llm/dagu-review)",
            "Prix / licence": "Gratuit sous GPL, formules payantes pour les équipes",
            "Différence principale": "Un seul binaire sans base externe ; moins de fonctions de plateforme"
          },
          {
            Application: "[n8n](/fr/power-local-llm/n8n-review)",
            "Prix / licence": "Auto-hébergeable gratuitement sous licence fair-code, formules payantes",
            "Différence principale": "Canevas de nœuds plutôt que YAML comme voie principale"
          },
          {
            Application: "[Activepieces](/fr/power-local-llm/activepieces-review)",
            "Prix / licence": "Cœur MIT, fonctions entreprise payantes",
            "Différence principale": "Automatisation avec flux créés par chat et connecteurs d’applications"
          }
        ],
        note: "Licences et formules évoluent ; vérifiez chaque projet avant de choisir."
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "Peut-on utiliser Kestra gratuitement en entreprise ?",
            a: "L’édition open source est sous Apache 2.0, qui autorise l’usage commercial dans le respect de ses conditions. Les fonctions Enterprise sont vendues à part."
          },
          {
            q: "Kestra fonctionne-t-il sous Windows ?",
            a: "Le README propose des commandes Docker pour PowerShell, l’invite de commandes et WSL, et le démarrage rapide demande d’activer WSL sous Windows."
          },
          {
            q: "Existe-t-il des failles connues ?",
            a: "Le dépôt publie des avis de sécurité, dont des correctifs de l’automne 2026 ; utilisez une version récente et n’exposez pas une instance non configurée."
          },
          {
            q: "Comment les secrets sont-ils stockés en édition gratuite ?",
            a: "La documentation décrit des variables d’environnement encodées en base64 ; un gestionnaire externe de secrets relève des éditions payantes."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Kestra convient à qui veut des tâches récurrentes en YAML versionné avec des étapes d’IA facultatives et sait administrer un serveur. Le moteur gratuit couvre beaucoup, tandis que le contrôle d’accès et l’audit sont payants. En local, configurez Ollama ou désactivez le palier hébergé de Copilot, coupez les statistiques si vous n’en voulez pas et définissez des identifiants avant que d’autres atteignent le port."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Kestra website](https://kestra.io) — description du produit et éditions, lu le 1er janvier 2027.",
          "[Kestra repository](https://github.com/kestra-io/kestra) — README, licence, versions et historique, lus le 1er janvier 2027.",
          "[AI Copilot documentation](https://kestra.io/docs/develop-with-ai/ai-copilot) — fournisseurs, palier hébergé et données envoyées, lu le 1er janvier 2027.",
          "[Installation guide](https://kestra.io/docs/installation) — méthodes d’installation et configuration minimale, lu le 1er janvier 2027.",
          "[Usage reporting](https://kestra.io/docs/administrator-guide/usage) — statistiques par défaut et désactivation, lu le 1er janvier 2027.",
          "[Security hardening](https://kestra.io/docs/security-hardening) — page de configuration et conseils sur le conteneur, lu le 1er janvier 2027.",
          "[Privacy policy](https://kestra.io/privacy-policy) — responsable du traitement et adresse, lu le 1er janvier 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "À lire aussi",
        items: [
          "[Test de Dagu](/fr/power-local-llm/dagu-review) — moteur de workflows YAML en un seul binaire.",
          "[Test de n8n](/fr/power-local-llm/n8n-review) — automatisation par nœuds avec étapes d’IA.",
          "[Test d’Activepieces](/fr/power-local-llm/activepieces-review) — automatisation open source avec serveur MCP.",
          "[Annuaire des logiciels pour LLM locaux](/fr/directory) — le catalogue complet des outils d’IA locale."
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
    title: "Kestraレビュー：Ollama対応コパイロット付きYAML",
    seoTitle: "Kestraレビュー：Ollama対応コパイロット付きYAML",
    intro: "Kestraは[Kestra Technologies](https://kestra.io)のオープンソースのオーケストレーション基盤です。ワークフローをYAMLで記述すると、スケジュールやイベントに応じて実行し、AIモデルを呼ぶ手順も組み込めます。",
    metaDescription: "Kestraは、Apache 2.0のセルフホスト型ワークフローエンジンです。YAML、ノーコードエディター、AIコパイロットでフローを作れ、コパイロットはOllamaのローカルモデルに対応します。",
    twitterDescription: "Kestraは、Apache 2.0のセルフホスト型ワークフローエンジンです。YAML、ノーコードエディター、AIコパイロットでフローを作れ、コパイロットはOllamaのローカルモデルに対応します。",
    audience: "自動化を自前でホストし、プロンプトやログの送り先を自分で決めたい開発者と運用担当者。",
    readTime: "6分で読める",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "kestra レビュー",
    targetKeywords: [
      "kestra レビュー",
      "kestra ollama",
      "kestra ai copilot ローカル",
      "kestra セルフホスト",
      "kestra docker",
      "kestra n8n 比較"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**KestraのAIコパイロットは、Ollamaのローカルモデルを使ってYAMLワークフローを作成・編集でき、エンジンはApache 2.0でセルフホストできます。** YAMLエディター、ノーコードエディター、コパイロットは同じフローを編集し、ホスト型の無料枠はオフにできます。",
    quickAnswerTop: {
      ja: {
        question: "KestraでローカルのAIモデルは使えますか。",
        answer: "はい。ドキュメントはオープンソース版のAI CopilotのプロバイダーにOllamaを挙げており、自分のモデルでフローを作成・編集できます。",
        bullets: [
          "Dockerコマンド1つでローカル環境が起動します。",
          "最低2 vCPUと4 GiBのメモリが必要です。",
          "モデルは同梱されません。"
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "簡単な回答",
        anchor: "quick-answer"
      },
      {
        label: "Kestraを導入する前に",
        anchor: "before-you-install"
      },
      {
        label: "Kestraとは",
        anchor: "what-is-kestra"
      },
      {
        label: "入手方法",
        anchor: "get-it"
      },
      {
        label: "Kestraのセットアップ手順",
        anchor: "setup"
      },
      {
        label: "動作要件",
        anchor: "requirements"
      },
      {
        label: "使い方の例",
        anchor: "usage-examples"
      },
      {
        label: "よくあるつまずき",
        anchor: "common-mistakes"
      },
      {
        label: "主な機能",
        anchor: "key-features"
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
        label: "知っておきたい制限",
        anchor: "who-should-not-use"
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
        label: "まとめ",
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
            text: "Kestraは宣言的なYAMLワークフローを自分のマシンやサーバーで実行し、AIのタスクやエージェントを手順として組み込めます。"
          },
          {
            type: "plain-terms",
            text: "繰り返し作業の手順を一度書けば、決まった時刻や出来事に合わせてKestraが実行します。"
          }
        ],
        items: [
          "保守状況：バージョン2.1.3は2026年12月29日公開、コードは2027年1月1日に更新されました。",
          "ライセンス：エンジンはApache 2.0。SSO、ロール、監査ログは有料のEnterprise版とCloud版の機能です。",
          "AI機能：エージェント、検索拡張のワークフロー、内蔵MCPサーバーが文書化されています。",
          "開発元：Kestra Technologies。フランスと米国に拠点があるとしています。"
        ],
        callouts: [
          {
            type: "note",
            text: "2027年1月1日に確認したKestraの公式サイト、ドキュメント、リポジトリに基づきます。PromptQuorumはKestraを導入もテストもしていません。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Kestraを導入する前に",
        content: "**初期設定のうち2つは情報を外部に送ります。どちらも設定ファイルで変更できます。**",
        items: [
          "[Copilotのドキュメント](https://kestra.io/docs/develop-with-ai/ai-copilot)によると、プロバイダー未設定の場合はホスト型の無料枠が使われ、プロンプト、編集中のYAML、ツールの結果（実行ログを含む場合があります）がapi.kestra.ioに送られます。",
          "匿名の利用統計はサーバー側とブラウザ側の2系統が初期状態で有効で、[それぞれ別に無効化します](https://kestra.io/docs/administrator-guide/usage)。",
          "[セキュリティ強化ガイド](https://kestra.io/docs/security-hardening)によると、認証情報を設定していない新規環境では、初期設定ページに最初にアクセスした人が認証情報を決められます。",
          "代替手段：別データベース不要の単一バイナリなら[Dagu](/ja/power-local-llm/dagu-review)、ノードを画面でつなぎたいなら[n8n](/ja/power-local-llm/n8n-review)があります。"
        ],
        note: "2027年1月1日にKestraのドキュメントで確認しました。"
      },
      overview: {
        id: "what-is-kestra",
        title: "Kestraとは",
        content: [
          "**Kestraはイベント駆動のオーケストレーターで、各フローはタスク、入力、トリガーを記述したYAMLファイルです。** コードエディタで書く、ノーコードエディタで組む、AI Copilotに頼むという3つの方法は同じ定義を編集します。",
          "プラグインでデータベース、クラウドストレージ、API、Python、Node.js、R、Go、Shellなどのスクリプトを接続します。[会社紹介](https://kestra.io/about-us)によると、2020年に小売大手Leroy Merlinで始まりました。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "入手方法",
        content: [
          "**最も手早いのはREADMEのDockerコマンドです。ローカル向けにはJava 25以降で動く単体ファイルも案内されています。**"
        ],
        columns: [
          "項目",
          "入手方法"
        ],
        rows: [
          {
            "項目": "Docker（クイックスタート）",
            "入手方法": "`kestra/kestra:latest-slim`を`server local`で起動し、localhost:8080を開く"
          },
          {
            "項目": "Docker Compose",
            "入手方法": "継続利用向けにPostgreSQLを追加"
          },
          {
            "項目": "Dockerなし",
            "入手方法": "GitHubのリリースから単体ファイルを取得。Java 25以降が必要"
          },
          {
            "項目": "公式サイト",
            "入手方法": "[kestra.io](https://kestra.io)"
          },
          {
            "項目": "ソースコード",
            "入手方法": "[github.com/kestra-io/kestra](https://github.com/kestra-io/kestra)"
          },
          {
            "項目": "プライバシーポリシー",
            "入手方法": "[kestra.io/privacy-policy](https://kestra.io/privacy-policy)（対象はウェブサイト）"
          }
        ],
        note: "確認したバージョンは2.1.3です。ターミナル操作が必要です。クイックスタートのコマンドはコンテナをrootで動かしDockerソケットを渡すため、ホストを広く操作できます。検証用マシンでの利用にとどめてください。"
      },
      setup: {
        id: "setup",
        title: "Kestraのセットアップ手順",
        content: [
          "**手順は[クイックスタート](https://kestra.io/docs/quickstart)と[Copilotのドキュメント](https://kestra.io/docs/develop-with-ai/ai-copilot)に沿っています。**"
        ],
        numberedItems: [
          "Dockerをインストールします。WindowsではWSLを有効にします。",
          "READMEのクイックスタートのコマンドを実行し、http://localhost:8080 を開きます。",
          "ほかの人がポートに届く前に、ユーザー名とパスワードを設定します。",
          "設定のkestra.ai.providersに、type ollama、モデル名、base-url http://localhost:11434 のプロバイダーを追加します。",
          "コパイロットのデータを手元に留めるには、kestra.ai.free-tier.enabledをfalseにします。",
          "最初のフローを作って実行します。"
        ]
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "動作要件",
        content: [
          "**Kestra本体は軽量ですが、ローカルモデルには別途メモリが必要です。**"
        ],
        columns: [
          "条件",
          "情報源の記載"
        ],
        rows: [
          {
            "条件": "最低要件",
            "情報源の記載": "2 vCPU、メモリ4 GiB"
          },
          {
            "条件": "データベース",
            "情報源の記載": "試用は組み込みH2、本番はPostgreSQLまたはMySQL"
          },
          {
            "条件": "ローカルモデル",
            "情報源の記載": "自前のOllamaサーバー。Copilotでは接続先を`base-url`に指定"
          },
          {
            "条件": "拡張",
            "情報源の記載": "Kubernetesとクラウドの仮想マシンが文書化されています"
          }
        ],
        note: "Kestraと並べてモデルを動かす場合のメモリ量は、ドキュメントに記載がありません。"
      },
      usage: {
        id: "usage-examples",
        title: "使い方の例",
        content: [
          "**ドキュメントが説明する4つの使い方です。**"
        ],
        items: [
          "Hello Worldフロー：YAMLにLogタスクを1つ書き、画面から実行します。",
          "CopilotのAsk、Edit、Planモード。リソースの変更は確認を待ちます。",
          "スケジュールやWebhookで、クリックせずにフローを開始します。",
          "内蔵MCPサーバーが、フローをMCPクライアント向けのツールとして公開します。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくあるつまずき",
        items: [
          "**Ollamaはホスト、Kestraはコンテナ。** localhostはコンテナを指すため、http://host.docker.internal:11434 を使います。",
          "**コパイロットに思考モデルを選ぶ。** 思考なしのモードがあるモデルを選ぶか、対応していればthinking-enabledをfalseにします。",
          "**起動コマンドを再実行する。** コンテナ名が使用中と表示される場合は、docker rm -f kestraで削除します。",
          "**APIキーの誤り。** 登録したプロバイダーが起動できないとコパイロットは使えず、無料枠には切り替わりません。"
        ]
      },
      features: {
        id: "key-features",
        title: "主な機能",
        content: [
          "**プロジェクトが説明している機能です。**"
        ],
        items: [
          "**AI Copilot。** Ask、Edit、Planの3モードがあり、リソースの変更は確認後に反映されます。",
          "**AIタスクとエージェント。** 決まったモデル呼び出しと、実行時にツールを選ぶエージェントがあり、検索拡張のワークフローも組めます。",
          "**MCP。** 内蔵サーバーでMCPクライアントから操作でき、トリガーでフローをツールとして公開できます。",
          "**トリガー。** スケジュール、Webhook、ポーリング、リアルタイムイベントに対応します。",
          "**Gitで管理。** フローは宣言的YAMLのままなので、版管理とCI/CDでの配備ができます。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "データの流れとプライバシー",
        content: [
          "**データの送り先は、設定するモデルプロバイダーで決まります。** 自分のハードウェア上のOllamaならモデルへの要求はそこに留まり、OpenAI、Anthropic、Geminiなどのホスト型サービスならその事業者に送られます。",
          "Copilotのホスト型無料枠は、ドキュメントにある`kestra.ai.free-tier.enabled: false`で停止できます。外部サービスを呼ぶプラグインは、フローの記述どおりにデータを送ります。"
        ],
        callouts: [
          {
            type: "note",
            text: "公開されているプライバシーポリシーは、フランスのLa MadeleineにあるKestra Technologiesを管理者とし、対象はウェブサイトであって自前の環境ではありません。"
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "向いている人",
        items: [
          "**データやインフラの定期処理をレビュー可能なYAMLで管理したいチーム。**",
          "**専用のエージェント基盤を作らず、既存の処理にモデル呼び出しを足したい人。**",
          "**他者がアクセスする前にサーバーを保護できる運用者。**"
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "知っておきたい制限",
        items: [
          "**コパイロットの思考モデル。** [Copilotのドキュメント](https://kestra.io/docs/develop-with-ai/ai-copilot)によると、思考をオフにできない思考モデルは誤ったYAMLを出力します。",
          "**有料版の価格。** Enterpriseは問い合わせ制、Cloudは従量制とだけ説明されています。",
          "**オフライン環境。** slimイメージでは、プラグインは初めて使うときにMaven Centralから取得されます。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "競合と代替ツール",
        columns: [
          "アプリ",
          "価格・ライセンス",
          "主な違い"
        ],
        rows: [
          {
            "アプリ": "[Dagu](/ja/power-local-llm/dagu-review)",
            "価格・ライセンス": "GPLで無料、チーム向け有料プラン",
            "主な違い": "外部データベース不要の単一バイナリ。基盤機能は少なめ"
          },
          {
            "アプリ": "[n8n](/ja/power-local-llm/n8n-review)",
            "価格・ライセンス": "フェアコードライセンスで無料セルフホスト、有料プランあり",
            "主な違い": "YAMLではなくノード画面が中心"
          },
          {
            "アプリ": "[Activepieces](/ja/power-local-llm/activepieces-review)",
            "価格・ライセンス": "コアはMIT、企業向け機能は有料",
            "主な違い": "チャットでフローを作る自動化とアプリ連携が中心"
          }
        ],
        note: "ライセンスやプランは変わるため、選ぶ前に各プロジェクトで確認してください。"
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "商用で無料利用できますか。",
            a: "オープンソース版はApache 2.0で、条件の範囲で商用利用が認められます。Enterprise機能は別売りです。"
          },
          {
            q: "Windowsで動きますか。",
            a: "READMEにPowerShell、コマンドプロンプト、WSL向けのDockerコマンドがあり、クイックスタートはWindowsでWSLを有効にするよう求めています。"
          },
          {
            q: "既知の脆弱性はありますか。",
            a: "リポジトリで2026年秋の修正を含むセキュリティ情報が公開されています。最新版を使い、未設定の環境を公開しないでください。"
          },
          {
            q: "無料版でシークレットはどう保存しますか。",
            a: "ドキュメントではbase64でエンコードした環境変数とされ、外部のシークレット管理は有料版の機能です。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "まとめ",
        content: "Kestraは、繰り返し処理を版管理できるYAMLにまとめ、必要に応じてAI手順を加えたい、サーバー運用ができる人に向きます。無料エンジンの範囲は広く、アクセス制御と監査は有料です。ローカルで使うならOllamaを設定するかCopilotのホスト型無料枠を止め、不要なら利用統計を無効にし、他者がポートに届く前に認証情報を設定してください。"
      },
      sources: {
        id: "sources",
        title: "情報源",
        items: [
          "[Kestra website](https://kestra.io) — 製品説明と各エディション。2027年1月1日確認。",
          "[Kestra repository](https://github.com/kestra-io/kestra) — README、ライセンス、リリース、変更履歴。2027年1月1日確認。",
          "[AI Copilot documentation](https://kestra.io/docs/develop-with-ai/ai-copilot) — プロバイダー、ホスト型無料枠、送信データ。2027年1月1日確認。",
          "[Installation guide](https://kestra.io/docs/installation) — 導入方法と最低要件。2027年1月1日確認。",
          "[Usage reporting](https://kestra.io/docs/administrator-guide/usage) — 初期の利用統計と無効化方法。2027年1月1日確認。",
          "[Security hardening](https://kestra.io/docs/security-hardening) — 初期設定ページとコンテナの注意。2027年1月1日確認。",
          "[Privacy policy](https://kestra.io/privacy-policy) — 管理者と所在地。2027年1月1日確認。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[Daguレビュー](/ja/power-local-llm/dagu-review) — 単一バイナリのYAMLワークフローエンジン。",
          "[n8nレビュー](/ja/power-local-llm/n8n-review) — AI手順を組み込めるノード型自動化。",
          "[Activepiecesレビュー](/ja/power-local-llm/activepieces-review) — MCPサーバーを備えたオープンソースの自動化。",
          "[ローカルLLMソフトウェア一覧](/ja/directory) — ローカルAIツールの総合カタログです。"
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
    title: "Análise do Kestra: fluxos YAML com Copilot para Ollama",
    seoTitle: "Análise do Kestra: fluxos YAML com Copilot para Ollama",
    intro: "Kestra é uma plataforma de orquestração de código aberto da [Kestra Technologies](https://kestra.io): você descreve fluxos em YAML e ela os executa por agendamento ou evento, inclusive etapas que chamam modelos de IA.",
    metaDescription: "O Kestra é um motor de fluxos auto-hospedado sob Apache 2.0: fluxos em YAML, editor sem código ou um Copilot de IA com modelo local do Ollama.",
    twitterDescription: "O Kestra é um motor de fluxos auto-hospedado sob Apache 2.0: fluxos em YAML, editor sem código ou um Copilot de IA com modelo local do Ollama.",
    audience: "Desenvolvedores e equipes de operações que querem hospedar a própria automação e decidir para onde vão prompts e logs.",
    readTime: "6 min de leitura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "kestra análise",
    targetKeywords: [
      "kestra análise",
      "kestra ollama",
      "kestra ai copilot local",
      "kestra auto-hospedado",
      "kestra docker",
      "kestra vs n8n"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**O Copilot de IA do Kestra pode escrever e editar fluxos YAML com um modelo local do Ollama, em um motor auto-hospedado sob licença Apache 2.0.** O editor YAML, o editor sem código e o Copilot editam o mesmo fluxo, e o nível gratuito hospedado pode ser desativado.",
    quickAnswerTop: {
      pt: {
        question: "O Kestra pode usar um modelo de IA local?",
        answer: "Sim: a documentação lista o Ollama entre os provedores do AI Copilot na edição de código aberto, então o Copilot pode escrever e editar fluxos com o seu próprio modelo.",
        bullets: [
          "Um comando Docker inicia uma instância local.",
          "Pelo menos 2 vCPUs e 4 GiB de memória.",
          "Nenhum modelo acompanha o Kestra."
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
        label: "Antes de instalar o Kestra",
        anchor: "before-you-install"
      },
      {
        label: "O que é o Kestra?",
        anchor: "what-is-kestra"
      },
      {
        label: "Como obter",
        anchor: "get-it"
      },
      {
        label: "Como configurar o Kestra",
        anchor: "setup"
      },
      {
        label: "Requisitos",
        anchor: "requirements"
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
        label: "Principais recursos",
        anchor: "key-features"
      },
      {
        label: "Fluxo de dados e privacidade",
        anchor: "privacy"
      },
      {
        label: "Para quem é",
        anchor: "who-should-use"
      },
      {
        label: "Limites para conhecer",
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
        label: "Leia também",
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
            text: "Kestra executa fluxos YAML declarativos na sua máquina ou servidor e adiciona tarefas e agentes de IA como etapas."
          },
          {
            type: "plain-terms",
            text: "Você descreve uma vez os passos de um trabalho repetitivo, e o Kestra os executa na hora certa ou quando algo acontece."
          }
        ],
        items: [
          "Manutenção: a versão 2.1.3 saiu em 29 de dezembro de 2026 e o código mudou em 1 de janeiro de 2027.",
          "Licença: o motor é Apache 2.0; SSO, papéis e logs de auditoria são das edições pagas Enterprise e Cloud.",
          "IA: agentes, fluxos de recuperação e um servidor MCP embutido estão documentados.",
          "Fabricante: Kestra Technologies, que informa sedes na França e nos Estados Unidos."
        ],
        callouts: [
          {
            type: "note",
            text: "Com base no site, na documentação e no repositório do Kestra, lidos em 1 de janeiro de 2027. O PromptQuorum não instalou nem testou o Kestra."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar o Kestra",
        content: "**Dois padrões enviam informações para fora da sua instância, e ambos podem ser alterados na configuração.**",
        items: [
          "Sem provedor configurado, o Copilot usa um nível gratuito hospedado que envia seus prompts, o YAML em edição e resultados de ferramentas, que podem incluir logs de execução, para api.kestra.io, segundo a [documentação do Copilot](https://kestra.io/docs/develop-with-ai/ai-copilot).",
          "As estatísticas anônimas de uso vêm ligadas em duas partes, servidor e navegador, e [cada uma tem seu próprio ajuste](https://kestra.io/docs/administrator-guide/usage).",
          "Segundo o [guia de segurança](https://kestra.io/docs/security-hardening), uma instalação nova sem credenciais deixa a página de configuração aberta a quem chegar primeiro.",
          "Alternativas: [Dagu](/pt/power-local-llm/dagu-review) para um único binário sem banco separado, ou [n8n](/pt/power-local-llm/n8n-review) se você prefere ligar nós em uma tela."
        ],
        note: "Lido em 1 de janeiro de 2027 na documentação do Kestra."
      },
      overview: {
        id: "what-is-kestra",
        title: "O que é o Kestra?",
        content: [
          "**Kestra é um orquestrador orientado a eventos: cada fluxo é um arquivo YAML com tarefas, entradas e gatilhos.** Você pode escrevê-lo no editor de código, montá-lo no editor sem código ou pedir ao AI Copilot; os três editam a mesma definição.",
          "Plugins conectam bancos de dados, armazenamento em nuvem, APIs e scripts em Python, Node.js, R, Go ou Shell. Segundo a [página da empresa](https://kestra.io/about-us), o projeto começou em 2020 na varejista Leroy Merlin."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Como obter",
        content: [
          "**O caminho mais rápido é o comando Docker do README; a outra opção local documentada é um arquivo independente para Java 25 ou mais novo.**"
        ],
        columns: [
          "Opção",
          "Como obter"
        ],
        rows: [
          {
            "Opção": "Docker (início rápido)",
            "Como obter": "`kestra/kestra:latest-slim` com `server local` e depois abrir localhost:8080"
          },
          {
            "Opção": "Docker Compose",
            "Como obter": "Acrescenta um banco PostgreSQL para uso contínuo"
          },
          {
            "Opção": "Sem Docker",
            "Como obter": "Arquivo independente das versões no GitHub, requer Java 25 ou mais novo"
          },
          {
            "Opção": "Site",
            "Como obter": "[kestra.io](https://kestra.io)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[github.com/kestra-io/kestra](https://github.com/kestra-io/kestra)"
          },
          {
            "Opção": "Política de privacidade",
            "Como obter": "[kestra.io/privacy-policy](https://kestra.io/privacy-policy) (abrange o site)"
          }
        ],
        note: "Versão analisada: 2.1.3. É preciso usar o terminal. O comando de início rápido roda o contêiner como root e monta o socket do Docker, o que lhe dá amplo controle sobre o host; use-o apenas em uma máquina de testes."
      },
      setup: {
        id: "setup",
        title: "Como configurar o Kestra",
        content: [
          "**Os passos seguem o [início rápido](https://kestra.io/docs/quickstart) e a [documentação do Copilot](https://kestra.io/docs/develop-with-ai/ai-copilot).**"
        ],
        numberedItems: [
          "Instale o Docker; no Windows, ative o WSL.",
          "Execute o comando de início rápido do README e abra http://localhost:8080.",
          "Defina usuário e senha antes que outros alcancem a porta.",
          "Na configuração, adicione em kestra.ai.providers um provedor do tipo ollama com o nome do modelo e base-url http://localhost:11434.",
          "Para os dados do Copilot ficarem locais, defina kestra.ai.free-tier.enabled como false.",
          "Crie um primeiro fluxo e execute-o."
        ]
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Requisitos",
        content: [
          "**O Kestra em si é leve; um modelo local precisa de memória própria à parte.**"
        ],
        columns: [
          "Item",
          "O que dizem as fontes"
        ],
        rows: [
          {
            Item: "Mínimo",
            "O que dizem as fontes": "2 vCPUs e 4 GiB de memória"
          },
          {
            Item: "Banco de dados",
            "O que dizem as fontes": "H2 embutido para testes; PostgreSQL ou MySQL em produção"
          },
          {
            Item: "Modelo local",
            "O que dizem as fontes": "Seu servidor Ollama, com o endereço informado como `base-url` no Copilot"
          },
          {
            Item: "Escala",
            "O que dizem as fontes": "Kubernetes e máquinas virtuais na nuvem documentados"
          }
        ],
        note: "A documentação não informa quanta memória um modelo precisa ao lado do Kestra."
      },
      usage: {
        id: "usage-examples",
        title: "Exemplos de uso",
        content: [
          "**Quatro usos descritos na documentação.**"
        ],
        items: [
          "Um fluxo Hello World: uma tarefa Log em um arquivo YAML, executada pela interface.",
          "Copilot no modo Ask, Edit ou Plan; mudanças em recursos aguardam sua confirmação.",
          "Agendamentos e webhooks que iniciam um fluxo sem clique.",
          "O servidor MCP integrado, que oferece seus fluxos como ferramentas a clientes MCP."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        items: [
          "**Ollama no host e Kestra em contêiner.** localhost passa a ser o contêiner; use http://host.docker.internal:11434.",
          "**Escolher um modelo com raciocínio para o Copilot.** Use um com modo sem raciocínio ou defina thinking-enabled como false quando houver suporte.",
          "**Repetir o comando de início.** O Docker pode avisar que o nome do contêiner está em uso; remova-o com docker rm -f kestra.",
          "**Uma chave de API errada.** Se um provedor declarado não inicia, o Copilot fica indisponível; ele não volta ao nível gratuito."
        ]
      },
      features: {
        id: "key-features",
        title: "Principais recursos",
        content: [
          "**O projeto descreve estas funções.**"
        ],
        items: [
          "**AI Copilot.** Modos Ask, Edit e Plan; alterações em recursos esperam sua confirmação.",
          "**Tarefas e agentes de IA.** Chamadas fixas ao modelo ou um agente que escolhe ferramentas na execução, além de fluxos de recuperação.",
          "**MCP.** Um servidor embutido permite que clientes MCP trabalhem com a instância, e um gatilho expõe fluxos como ferramentas.",
          "**Gatilhos.** Agendamentos, webhooks, consultas periódicas e eventos em tempo real.",
          "**Código no Git.** Os fluxos continuam em YAML declarativo, versionáveis e publicáveis via CI/CD."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Fluxo de dados e privacidade",
        content: [
          "**Para onde seus dados vão depende do provedor de modelos configurado.** Com Ollama no seu hardware, as requisições ao modelo ficam ali; com OpenAI, Anthropic, Gemini ou outro serviço hospedado, elas vão para essa empresa.",
          "Para desligar o nível hospedado do Copilot, a documentação indica `kestra.ai.free-tier.enabled: false`. Plugins que chamam serviços externos enviam a eles os dados definidos nos seus fluxos."
        ],
        callouts: [
          {
            type: "note",
            text: "A política de privacidade publicada aponta a Kestra Technologies, em La Madeleine, França, como controladora e trata do site, não da sua instância auto-hospedada."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quem é",
        items: [
          "**Equipes com tarefas agendadas de dados ou infraestrutura** que as querem como YAML revisável.",
          "**Quem quer adicionar chamadas de modelo a pipelines** sem escrever um serviço de agentes à parte.",
          "**Operadores capazes de proteger um servidor** antes que outros o acessem."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Limites para conhecer",
        items: [
          "**Modelos com raciocínio no Copilot.** Segundo a [documentação do Copilot](https://kestra.io/docs/develop-with-ai/ai-copilot), modelos que não permitem desligar o raciocínio geram YAML incorreto.",
          "**Preços pagos.** Enterprise é sob consulta e Cloud é descrito como cobrança por uso, sem valores.",
          "**Máquinas sem internet.** Com a imagem slim, os plugins são baixados do Maven Central no primeiro uso."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Concorrentes e alternativas",
        columns: [
          "App",
          "Preço / licença",
          "Principal diferença"
        ],
        rows: [
          {
            App: "[Dagu](/pt/power-local-llm/dagu-review)",
            "Preço / licença": "Gratuito sob GPL, planos pagos para equipes",
            "Principal diferença": "Um único binário sem banco externo; menos funções de plataforma"
          },
          {
            App: "[n8n](/pt/power-local-llm/n8n-review)",
            "Preço / licença": "Auto-hospedagem gratuita sob licença fair-code, planos pagos",
            "Principal diferença": "Tela de nós em vez de YAML como caminho principal"
          },
          {
            App: "[Activepieces](/pt/power-local-llm/activepieces-review)",
            "Preço / licença": "Núcleo MIT, recursos empresariais pagos",
            "Principal diferença": "Automação com fluxos criados por chat e conectores de apps"
          }
        ],
        note: "Licenças e planos mudam; confira cada projeto antes de escolher."
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "Posso usar o Kestra de graça na empresa?",
            a: "A edição de código aberto é Apache 2.0, que permite uso comercial conforme seus termos. Os recursos Enterprise são vendidos à parte."
          },
          {
            q: "O Kestra roda no Windows?",
            a: "O README traz comandos Docker para PowerShell, Prompt de Comando e WSL, e o início rápido pede o WSL ativado no Windows."
          },
          {
            q: "Há problemas de segurança conhecidos?",
            a: "O repositório publica avisos de segurança, incluindo correções do segundo semestre de 2026; use uma versão atual e não exponha uma instância sem configuração."
          },
          {
            q: "Como os segredos são guardados na edição gratuita?",
            a: "A documentação descreve variáveis de ambiente codificadas em base64; um gerenciador externo de segredos é das edições pagas."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: "O Kestra serve a quem quer trabalhos recorrentes como YAML versionado com etapas de IA opcionais e sabe manter um servidor. O motor gratuito cobre muita coisa; controle de acesso e auditoria são pagos. Para uso local, configure o Ollama ou desligue o nível hospedado do Copilot, desative as estatísticas se não as quiser e defina credenciais antes que outros alcancem a porta."
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[Kestra website](https://kestra.io) — descrição do produto e edições, lido em 1 de janeiro de 2027.",
          "[Kestra repository](https://github.com/kestra-io/kestra) — README, licença, versões e histórico, lidos em 1 de janeiro de 2027.",
          "[AI Copilot documentation](https://kestra.io/docs/develop-with-ai/ai-copilot) — provedores, nível hospedado e dados enviados, lido em 1 de janeiro de 2027.",
          "[Installation guide](https://kestra.io/docs/installation) — métodos de instalação e requisitos mínimos, lido em 1 de janeiro de 2027.",
          "[Usage reporting](https://kestra.io/docs/administrator-guide/usage) — estatísticas padrão e como desativá-las, lido em 1 de janeiro de 2027.",
          "[Security hardening](https://kestra.io/docs/security-hardening) — página de configuração e cuidados com o contêiner, lido em 1 de janeiro de 2027.",
          "[Privacy policy](https://kestra.io/privacy-policy) — controladora e endereço, lido em 1 de janeiro de 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leia também",
        items: [
          "[Análise do Dagu](/pt/power-local-llm/dagu-review) — motor de fluxos YAML em um único binário.",
          "[Análise do n8n](/pt/power-local-llm/n8n-review) — automação por nós com etapas de IA.",
          "[Análise do Activepieces](/pt/power-local-llm/activepieces-review) — automação de código aberto com servidor MCP.",
          "[Diretório de software para LLMs locais](/pt/directory) — o catálogo completo de ferramentas de IA local."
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
    title: "مراجعة Kestra: سير عمل YAML ومساعد يعمل مع Ollama",
    seoTitle: "مراجعة Kestra: سير عمل YAML ومساعد يعمل مع Ollama",
    intro: "Kestra منصة تنسيق مفتوحة المصدر من [Kestra Technologies](https://kestra.io): تصف سير العمل بملفات YAML فتُشغّلها وفق جدول أو عند وقوع أحداث، بما في ذلك خطوات تستدعي نماذج الذكاء الاصطناعي.",
    metaDescription: "Kestra محرك سير عمل مستضاف ذاتيًا برخصة Apache 2.0: ملفات YAML أو محرر بلا شيفرة أو مساعد Copilot يعمل مع نموذج Ollama محلي.",
    twitterDescription: "Kestra محرك سير عمل مستضاف ذاتيًا برخصة Apache 2.0: ملفات YAML أو محرر بلا شيفرة أو مساعد Copilot يعمل مع نموذج Ollama محلي.",
    audience: "المطورون وفرق التشغيل الراغبون في استضافة الأتمتة بأنفسهم وتحديد وجهة التعليمات والسجلات.",
    readTime: "6 دقائق للقراءة",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "مراجعة kestra",
    targetKeywords: [
      "مراجعة kestra",
      "kestra ollama",
      "kestra ai copilot محلي",
      "استضافة kestra ذاتيا",
      "kestra docker",
      "kestra مقابل n8n"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**يستطيع مساعد Copilot في Kestra كتابة سير العمل بصيغة YAML وتعديله بنموذج محلي عبر Ollama، على محرك مستضاف ذاتيًا برخصة Apache 2.0.** يعمل محرر YAML والمحرر بلا شيفرة وCopilot على التدفق نفسه، ويمكن إيقاف الطبقة المجانية المستضافة.",
    quickAnswerTop: {
      ar: {
        question: "هل يستطيع Kestra استخدام نموذج ذكاء اصطناعي محلي؟",
        answer: "نعم: يذكر التوثيق Ollama ضمن مزوّدي AI Copilot في الإصدار المفتوح المصدر، فيمكن للمساعد كتابة التدفقات وتعديلها بنموذجك.",
        bullets: [
          "أمر Docker واحد يشغّل نسخة محلية.",
          "الحد الأدنى 2 vCPU و4 GiB من الذاكرة.",
          "لا يأتي Kestra مع أي نموذج."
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
        label: "قبل تثبيت Kestra",
        anchor: "before-you-install"
      },
      {
        label: "ما هو Kestra؟",
        anchor: "what-is-kestra"
      },
      {
        label: "طريقة الحصول عليه",
        anchor: "get-it"
      },
      {
        label: "طريقة إعداد Kestra",
        anchor: "setup"
      },
      {
        label: "المتطلبات",
        anchor: "requirements"
      },
      {
        label: "أمثلة الاستخدام",
        anchor: "usage-examples"
      },
      {
        label: "أخطاء شائعة",
        anchor: "common-mistakes"
      },
      {
        label: "الميزات الرئيسية",
        anchor: "key-features"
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
        label: "حدود ينبغي معرفتها",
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
            text: "يشغّل Kestra ملفات YAML التصريحية على جهازك أو خادمك ويضيف مهام ووكلاء ذكاء اصطناعي كخطوات."
          },
          {
            type: "plain-terms",
            text: "تكتب خطوات العمل المتكرر مرة واحدة، فينفّذها Kestra في موعدها أو عند حدوث أمر ما."
          }
        ],
        items: [
          "الصيانة: صدر الإصدار 2.1.3 في 29 ديسمبر 2026 وعُدّلت الشيفرة في 1 يناير 2027.",
          "الترخيص: المحرّك برخصة Apache 2.0، أما SSO والأدوار وسجلات التدقيق فضمن إصداري Enterprise وCloud المدفوعين.",
          "الذكاء الاصطناعي: يوثّق المشروع الوكلاء وسير عمل الاسترجاع وخادم MCP مدمجًا.",
          "الجهة المطوّرة: Kestra Technologies، وتذكر مقارّ في فرنسا والولايات المتحدة."
        ],
        callouts: [
          {
            type: "note",
            text: "استنادًا إلى موقع Kestra وتوثيقه ومستودعه كما قُرئت في 1 يناير 2027. لم يثبّت PromptQuorum أداة Kestra ولم يختبرها."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "قبل تثبيت Kestra",
        content: "**هناك إعدادان افتراضيان يرسلان معلومات خارج نسختك، ويمكن تغيير كليهما من ملف الإعدادات.**",
        items: [
          "عند عدم ضبط أي مزوّد يستخدم Copilot طبقة مجانية مستضافة ترسل تعليماتك وملف YAML الذي تحرّره ونتائج الأدوات، وقد تشمل سجلات التنفيذ، إلى api.kestra.io وفق [توثيق Copilot](https://kestra.io/docs/develop-with-ai/ai-copilot).",
          "إحصاءات الاستخدام المجهولة مفعّلة افتراضيًا في جزأين، الخادم والمتصفح، و[لكل منهما مفتاح تعطيل مستقل](https://kestra.io/docs/administrator-guide/usage).",
          "وفق [دليل تعزيز الأمان](https://kestra.io/docs/security-hardening) تبقى صفحة الإعداد في التثبيت الجديد دون بيانات دخول متاحة لأول من يصل إليها.",
          "البدائل: [Dagu](/ar/power-local-llm/dagu-review) إن أردت ملفًا تنفيذيًا واحدًا دون قاعدة بيانات منفصلة، أو [n8n](/ar/power-local-llm/n8n-review) إن فضّلت ربط العقد على لوحة مرئية."
        ],
        note: "قُرئ من توثيق Kestra في 1 يناير 2027."
      },
      overview: {
        id: "what-is-kestra",
        title: "ما هو Kestra؟",
        content: [
          "**Kestra منسّق تحرّكه الأحداث: كل سير عمل ملف YAML يضم مهام ومدخلات ومشغّلات.** يمكنك كتابته في محرّر الشيفرة أو بناؤه في المحرّر دون برمجة أو طلبه من AI Copilot، والثلاثة تحرّر التعريف نفسه.",
          "تربط الإضافات قواعد البيانات والتخزين السحابي والواجهات البرمجية ونصوص Python وNode.js وR وGo وShell. ووفق [صفحة الشركة](https://kestra.io/about-us) بدأ المشروع عام 2020 لدى شركة التجزئة Leroy Merlin."
        ]
      },
      getIt: {
        id: "get-it",
        title: "طريقة الحصول عليه",
        content: [
          "**أسرع طريقة هي أمر Docker الوارد في ملف README، والخيار المحلي الموثّق الآخر ملف مستقل يتطلب Java 25 أو أحدث.**"
        ],
        columns: [
          "الخيار",
          "طريقة الحصول"
        ],
        rows: [
          {
            "الخيار": "Docker (بدء سريع)",
            "طريقة الحصول": "`kestra/kestra:latest-slim` مع `server local` ثم فتح localhost:8080"
          },
          {
            "الخيار": "Docker Compose",
            "طريقة الحصول": "يضيف قاعدة PostgreSQL للاستخدام الدائم"
          },
          {
            "الخيار": "دون Docker",
            "طريقة الحصول": "ملف مستقل من إصدارات GitHub ويتطلب Java 25 أو أحدث"
          },
          {
            "الخيار": "الموقع",
            "طريقة الحصول": "[kestra.io](https://kestra.io)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "طريقة الحصول": "[github.com/kestra-io/kestra](https://github.com/kestra-io/kestra)"
          },
          {
            "الخيار": "سياسة الخصوصية",
            "طريقة الحصول": "[kestra.io/privacy-policy](https://kestra.io/privacy-policy) (تخص الموقع)"
          }
        ],
        note: "الإصدار المراجَع: 2.1.3. يلزم استخدام الطرفية. يشغّل أمر البدء السريع الحاوية بصلاحيات root ويمرّر مقبس Docker، ما يمنحها تحكمًا واسعًا في الجهاز المضيف، فاقصره على جهاز للتجربة."
      },
      setup: {
        id: "setup",
        title: "طريقة إعداد Kestra",
        content: [
          "**تتبع الخطوات [دليل البدء السريع](https://kestra.io/docs/quickstart) و[توثيق Copilot](https://kestra.io/docs/develop-with-ai/ai-copilot).**"
        ],
        numberedItems: [
          "ثبّت Docker، وعلى Windows تأكد من تفعيل WSL.",
          "نفّذ أمر البدء السريع من ملف README ثم افتح http://localhost:8080.",
          "اضبط اسم المستخدم وكلمة المرور قبل أن يصل غيرك إلى المنفذ.",
          "أضف في الإعدادات تحت kestra.ai.providers مزوّدًا من النوع ollama مع اسم النموذج وbase-url http://localhost:11434.",
          "لإبقاء بيانات Copilot محليًا اضبط kestra.ai.free-tier.enabled على false.",
          "أنشئ تدفقًا أول وشغّله."
        ]
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "المتطلبات",
        content: [
          "**Kestra نفسه خفيف، أما النموذج المحلي فيحتاج ذاكرة خاصة به.**"
        ],
        columns: [
          "البند",
          "ما تقوله المصادر"
        ],
        rows: [
          {
            "البند": "الحد الأدنى",
            "ما تقوله المصادر": "2 vCPU و4 GiB من الذاكرة"
          },
          {
            "البند": "قاعدة البيانات",
            "ما تقوله المصادر": "H2 مدمجة للتجربة، وPostgreSQL أو MySQL للإنتاج"
          },
          {
            "البند": "النموذج المحلي",
            "ما تقوله المصادر": "خادم Ollama الخاص بك، ويُضبط عنوانه في Copilot بالحقل `base-url`"
          },
          {
            "البند": "التوسّع",
            "ما تقوله المصادر": "Kubernetes والأجهزة الافتراضية السحابية موثّقة"
          }
        ],
        note: "لا يذكر التوثيق مقدار الذاكرة اللازمة لتشغيل نموذج إلى جانب Kestra."
      },
      usage: {
        id: "usage-examples",
        title: "أمثلة الاستخدام",
        content: [
          "**أربعة استخدامات يصفها التوثيق.**"
        ],
        items: [
          "تدفق Hello World: مهمة Log واحدة في ملف YAML تُشغَّل من الواجهة.",
          "Copilot في أوضاع Ask وEdit وPlan، وتنتظر تغييرات الموارد تأكيدك.",
          "جداول زمنية وWebhooks تبدأ التدفق دون نقرة.",
          "خادم MCP المدمج يعرض تدفقاتك أدواتٍ لعملاء MCP."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        items: [
          "**Ollama على المضيف وKestra في حاوية.** يشير localhost حينها إلى الحاوية، فاستخدم http://host.docker.internal:11434.",
          "**اختيار نموذج تفكير لـ Copilot.** اختر نموذجًا بوضع دون تفكير، أو اضبط thinking-enabled على false إن كان مدعومًا.",
          "**إعادة تنفيذ أمر التشغيل.** قد يفيد Docker بأن اسم الحاوية مستخدم، فاحذفها بالأمر docker rm -f kestra.",
          "**مفتاح API خاطئ.** إذا تعذّر تشغيل مزوّد معرَّف يصبح Copilot غير متاح ولا يعود إلى الطبقة المجانية."
        ]
      },
      features: {
        id: "key-features",
        title: "الميزات الرئيسية",
        content: [
          "**يصف المشروع هذه الوظائف.**"
        ],
        items: [
          "**AI Copilot.** أوضاع Ask وEdit وPlan، وتنتظر تعديلات الموارد موافقتك.",
          "**مهام ووكلاء الذكاء الاصطناعي.** استدعاءات ثابتة للنموذج أو وكيل يختار أدواته أثناء التشغيل، إضافة إلى سير عمل الاسترجاع.",
          "**MCP.** خادم مدمج يتيح لعملاء MCP العمل مع نسختك، ومشغّل يعرض سير العمل كأدوات.",
          "**المشغّلات.** الجداول الزمنية وwebhooks والاستطلاع الدوري والأحداث الفورية.",
          "**الشيفرة في Git.** يبقى سير العمل ملفات YAML قابلة لإدارة الإصدارات والنشر عبر CI/CD."
        ]
      },
      privacy: {
        id: "privacy",
        title: "تدفق البيانات والخصوصية",
        content: [
          "**تتحدد وجهة بياناتك بمزوّد النماذج الذي تضبطه.** مع Ollama على عتادك تبقى طلبات النموذج هناك، ومع OpenAI أو Anthropic أو Gemini أو خدمة مستضافة أخرى تذهب إلى تلك الشركة.",
          "لإيقاف طبقة Copilot المستضافة يذكر التوثيق الإعداد `kestra.ai.free-tier.enabled: false`. وترسل الإضافات التي تستدعي خدمات خارجية البيانات إليها كما تحددها ملفاتك."
        ],
        callouts: [
          {
            type: "note",
            text: "تسمّي سياسة الخصوصية المنشورة شركة Kestra Technologies في La Madeleine بفرنسا مسؤولةً عن البيانات، وهي تخص الموقع لا نسختك المستضافة ذاتيًا."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "لمن يناسب",
        items: [
          "**الفرق التي لديها مهام مجدولة للبيانات أو البنية التحتية** وتريدها ملفات YAML قابلة للمراجعة.",
          "**من يريد إضافة استدعاءات نماذج إلى خطوط عمل قائمة** دون كتابة خدمة وكلاء منفصلة.",
          "**المشغّلون القادرون على تأمين الخادم** قبل أن يصل إليه غيرهم."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "حدود ينبغي معرفتها",
        items: [
          "**نماذج التفكير في Copilot.** وفق [توثيق Copilot](https://kestra.io/docs/develop-with-ai/ai-copilot) تُنتج نماذج التفكير التي لا يمكن إيقاف تفكيرها ملفات YAML غير صحيحة.",
          "**أسعار الإصدارات المدفوعة.** Enterprise عند الطلب، وCloud موصوف بأنه حسب الاستخدام دون أرقام.",
          "**الأجهزة غير المتصلة.** مع صورة slim تُنزَّل الإضافات من Maven Central عند أول حاجة إليها."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "المنافسون والبدائل",
        columns: [
          "التطبيق",
          "السعر / الترخيص",
          "الفرق الأساسي"
        ],
        rows: [
          {
            "التطبيق": "[Dagu](/ar/power-local-llm/dagu-review)",
            "السعر / الترخيص": "مجاني برخصة GPL مع خطط مدفوعة للفرق",
            "الفرق الأساسي": "ملف تنفيذي واحد دون قاعدة خارجية، ووظائف منصة أقل"
          },
          {
            "التطبيق": "[n8n](/ar/power-local-llm/n8n-review)",
            "السعر / الترخيص": "استضافة ذاتية مجانية برخصة fair-code وخطط مدفوعة",
            "الفرق الأساسي": "لوحة عقد بدل YAML طريقةً أساسية"
          },
          {
            "التطبيق": "[Activepieces](/ar/power-local-llm/activepieces-review)",
            "السعر / الترخيص": "نواة برخصة MIT وميزات مؤسسية مدفوعة",
            "الفرق الأساسي": "أتمتة تبني سير العمل بالمحادثة مع موصلات للتطبيقات"
          }
        ],
        note: "قد تتغير التراخيص والخطط، فراجع كل مشروع قبل الاختيار."
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل يمكن استخدام Kestra تجاريًا دون مقابل؟",
            a: "الإصدار مفتوح المصدر برخصة Apache 2.0 التي تسمح بالاستخدام التجاري وفق شروطها، وتُباع ميزات Enterprise منفصلة."
          },
          {
            q: "هل يعمل Kestra على Windows؟",
            a: "يقدّم ملف README أوامر Docker لـ PowerShell وموجّه الأوامر وWSL، ويطلب دليل البدء تفعيل WSL على Windows."
          },
          {
            q: "هل توجد مشكلات أمنية معروفة؟",
            a: "ينشر المستودع تنبيهات أمنية منها إصلاحات في خريف 2026، فاستخدم إصدارًا حديثًا ولا تعرض نسخة غير مضبوطة على الشبكة."
          },
          {
            q: "كيف تُحفظ الأسرار في الإصدار المجاني؟",
            a: "يصف التوثيق متغيرات بيئة مرمّزة بـ base64، أما مدير الأسرار الخارجي فضمن الإصدارات المدفوعة."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: "يناسب Kestra من يريد مهامه المتكررة ملفات YAML بإدارة إصدارات مع خطوات ذكاء اصطناعي اختيارية، ويستطيع إدارة خادم. يغطي المحرّك المجاني الكثير، بينما التحكم بالوصول والتدقيق مدفوعان. للإعداد المحلي اضبط Ollama أو عطّل طبقة Copilot المستضافة، وأوقف الإحصاءات إن لم ترغب فيها، وحدّد بيانات الدخول قبل أن يصل غيرك إلى المنفذ."
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[Kestra website](https://kestra.io) — وصف المنتج والإصدارات، قُرئ في 1 يناير 2027.",
          "[Kestra repository](https://github.com/kestra-io/kestra) — ملف README والترخيص والإصدارات وسجل التغييرات، قُرئت في 1 يناير 2027.",
          "[AI Copilot documentation](https://kestra.io/docs/develop-with-ai/ai-copilot) — المزوّدون والطبقة المستضافة والبيانات المرسلة، قُرئ في 1 يناير 2027.",
          "[Installation guide](https://kestra.io/docs/installation) — طرق التثبيت والحد الأدنى للمتطلبات، قُرئ في 1 يناير 2027.",
          "[Usage reporting](https://kestra.io/docs/administrator-guide/usage) — الإحصاءات الافتراضية وطريقة تعطيلها، قُرئ في 1 يناير 2027.",
          "[Security hardening](https://kestra.io/docs/security-hardening) — صفحة الإعداد ونصائح الحاوية، قُرئ في 1 يناير 2027.",
          "[Privacy policy](https://kestra.io/privacy-policy) — المسؤول عن البيانات وعنوانه، قُرئ في 1 يناير 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[مراجعة Dagu](/ar/power-local-llm/dagu-review) — محرّك سير عمل YAML في ملف واحد.",
          "[مراجعة n8n](/ar/power-local-llm/n8n-review) — أتمتة بالعقد مع خطوات ذكاء اصطناعي.",
          "[مراجعة Activepieces](/ar/power-local-llm/activepieces-review) — أتمتة مفتوحة المصدر مع خادم MCP.",
          "[دليل برمجيات LLM المحلية](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي."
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
    title: "Kestra 评测：支持 Ollama 的 YAML 工作流引擎",
    seoTitle: "Kestra 评测：支持 Ollama 的 YAML 工作流引擎",
    intro: "Kestra 是 [Kestra Technologies](https://kestra.io) 推出的开源编排平台：用 YAML 描述工作流，按计划或事件执行，其中也可以加入调用 AI 模型的步骤。",
    metaDescription: "Kestra 是 Apache 2.0 许可的自托管工作流引擎：用 YAML、无代码编辑器或 AI Copilot 编排流程，Copilot 支持 Ollama 本地模型。",
    twitterDescription: "Kestra 是 Apache 2.0 许可的自托管工作流引擎：用 YAML、无代码编辑器或 AI Copilot 编排流程，Copilot 支持 Ollama 本地模型。",
    audience: "希望自行托管自动化、并决定提示词和日志去向的开发者与运维团队。",
    readTime: "阅读约6分钟",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "kestra 评测",
    targetKeywords: [
      "kestra 评测",
      "kestra ollama",
      "kestra ai copilot 本地",
      "kestra 自托管",
      "kestra docker",
      "kestra 对比 n8n"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Kestra 的 AI Copilot 可以用 Ollama 本地模型编写和修改 YAML 工作流，引擎采用 Apache 2.0 许可证，可自托管。** YAML 编辑器、无代码编辑器和 Copilot 编辑的是同一个流程，托管免费层可以关闭。",
    quickAnswerTop: {
      zh: {
        question: "Kestra 能使用本地 AI 模型吗？",
        answer: "可以。文档把 Ollama 列为开源版 AI Copilot 的提供方之一，因此 Copilot 能用你自己的模型编写和修改流程。",
        bullets: [
          "一条 Docker 命令即可启动本地实例。",
          "至少需要 2 个 vCPU 和 4 GiB 内存。",
          "Kestra 不附带任何模型。"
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
        label: "安装 Kestra 之前",
        anchor: "before-you-install"
      },
      {
        label: "Kestra 是什么？",
        anchor: "what-is-kestra"
      },
      {
        label: "获取方式",
        anchor: "get-it"
      },
      {
        label: "如何设置 Kestra",
        anchor: "setup"
      },
      {
        label: "运行要求",
        anchor: "requirements"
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
        label: "主要功能",
        anchor: "key-features"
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
        label: "同类工具与替代方案",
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
        label: "延伸阅读",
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
            text: "Kestra 在你的电脑或服务器上执行声明式 YAML 工作流，并可把 AI 任务和智能体作为步骤。"
          },
          {
            type: "plain-terms",
            text: "把重复性工作的步骤写一次，Kestra 就会按时或在事件发生时执行。"
          }
        ],
        items: [
          "维护情况：2.1.3 版于 2026年12月29日发布，代码在 2027年1月1日有更新。",
          "许可证：引擎为 Apache 2.0；单点登录、角色和审计日志属于付费的 Enterprise 与 Cloud 版本。",
          "AI 功能：文档介绍了智能体、检索工作流和内置 MCP 服务器。",
          "开发方：Kestra Technologies，称在法国和美国设有总部。"
        ],
        callouts: [
          {
            type: "note",
            text: "依据 2027年1月1日阅读的 Kestra 官网、文档和代码仓库。PromptQuorum 未安装也未测试 Kestra。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "安装 Kestra 之前",
        content: "**有两项默认设置会把信息发送到实例之外，均可在配置中修改。**",
        items: [
          "据 [Copilot 文档](https://kestra.io/docs/develop-with-ai/ai-copilot)，未配置提供方时，Copilot 使用托管免费额度，会把提示词、正在编辑的工作流 YAML 和工具结果（可能包含执行日志）发送到 api.kestra.io。",
          "匿名使用统计默认开启，分服务器和浏览器两部分，[需要分别关闭](https://kestra.io/docs/administrator-guide/usage)。",
          "据[安全加固指南](https://kestra.io/docs/security-hardening)，未设置账号密码的新装实例，设置页面对最先访问的人开放。",
          "替代方案：想要无需单独数据库的单一二进制文件可看 [Dagu](/zh/power-local-llm/dagu-review)，喜欢在画布上连接节点可看 [n8n](/zh/power-local-llm/n8n-review)。"
        ],
        note: "2027年1月1日阅读自 Kestra 文档。"
      },
      overview: {
        id: "what-is-kestra",
        title: "Kestra 是什么？",
        content: [
          "**Kestra 是事件驱动的编排器：每个流程是一个包含任务、输入和触发器的 YAML 文件。** 可以在代码编辑器中编写、在无代码编辑器中搭建，或让 AI Copilot 生成，三种方式编辑的是同一份定义。",
          "插件可连接数据库、云存储、API，以及 Python、Node.js、R、Go、Shell 等脚本。据[公司页面](https://kestra.io/about-us)，项目于 2020 年始于零售商 Leroy Merlin。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "获取方式",
        content: [
          "**最快的方式是 README 中的 Docker 命令；另一种有文档的本地方式是需要 Java 25 或更高版本的独立文件。**"
        ],
        columns: [
          "项目",
          "获取方式"
        ],
        rows: [
          {
            "项目": "Docker（快速开始）",
            "获取方式": "用 `server local` 运行 `kestra/kestra:latest-slim`，然后打开 localhost:8080"
          },
          {
            "项目": "Docker Compose",
            "获取方式": "增加 PostgreSQL 数据库，适合长期使用"
          },
          {
            "项目": "不用 Docker",
            "获取方式": "从 GitHub 发布页下载独立文件，需要 Java 25 或更高版本"
          },
          {
            "项目": "官网",
            "获取方式": "[kestra.io](https://kestra.io)"
          },
          {
            "项目": "源代码",
            "获取方式": "[github.com/kestra-io/kestra](https://github.com/kestra-io/kestra)"
          },
          {
            "项目": "隐私政策",
            "获取方式": "[kestra.io/privacy-policy](https://kestra.io/privacy-policy)（适用于网站）"
          }
        ],
        note: "本文查看的版本为 2.1.3。需要使用终端。快速开始命令以 root 身份运行容器并挂载 Docker 套接字，容器因此能较大范围地控制宿主机，建议只在测试机上使用。"
      },
      setup: {
        id: "setup",
        title: "如何设置 Kestra",
        content: [
          "**步骤依照[快速入门](https://kestra.io/docs/quickstart)和 [Copilot 文档](https://kestra.io/docs/develop-with-ai/ai-copilot)。**"
        ],
        numberedItems: [
          "安装 Docker；Windows 需启用 WSL。",
          "运行 README 中的快速启动命令，然后打开 http://localhost:8080。",
          "在他人能访问该端口之前设置用户名和密码。",
          "在配置的 kestra.ai.providers 下添加 type 为 ollama 的提供方，填写模型名和 base-url http://localhost:11434。",
          "若要让 Copilot 数据留在本地，把 kestra.ai.free-tier.enabled 设为 false。",
          "创建第一个流程并运行。"
        ]
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "运行要求",
        content: [
          "**Kestra 本身要求不高，本地模型还需要额外的内存。**"
        ],
        columns: [
          "条件",
          "来源说明"
        ],
        rows: [
          {
            "条件": "最低配置",
            "来源说明": "2 个 vCPU、4 GiB 内存"
          },
          {
            "条件": "数据库",
            "来源说明": "试用用内置 H2，生产环境用 PostgreSQL 或 MySQL"
          },
          {
            "条件": "本地模型",
            "来源说明": "自建 Ollama 服务器，在 Copilot 中用 `base-url` 填写地址"
          },
          {
            "条件": "扩展",
            "来源说明": "文档涵盖 Kubernetes 和云虚拟机"
          }
        ],
        note: "文档没有给出与 Kestra 一起运行模型所需的内存数字。"
      },
      usage: {
        id: "usage-examples",
        title: "使用示例",
        content: [
          "**文档描述的四种用法。**"
        ],
        items: [
          "Hello World 流程：YAML 文件中一个 Log 任务，在界面中运行。",
          "Copilot 的 Ask、Edit、Plan 模式；对资源的修改需你确认。",
          "用定时计划和 Webhook 自动启动流程。",
          "内置 MCP 服务器把你的流程作为工具提供给 MCP 客户端。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        items: [
          "**Ollama 在宿主机、Kestra 在容器中。** 此时 localhost 指向容器，请用 http://host.docker.internal:11434。",
          "**给 Copilot 选思考模型。** 选择带非思考模式的模型，或在支持时把 thinking-enabled 设为 false。",
          "**重复执行启动命令。** Docker 可能提示容器名已被占用，用 docker rm -f kestra 删除。",
          "**API 密钥错误。** 已声明的提供方无法启动时，Copilot 不可用，也不会退回免费层。"
        ]
      },
      features: {
        id: "key-features",
        title: "主要功能",
        content: [
          "**以下功能来自项目说明。**"
        ],
        items: [
          "**AI Copilot。** 提供 Ask、Edit、Plan 三种模式，修改资源前需要你确认。",
          "**AI 任务与智能体。** 固定的模型调用，或运行时自行选择工具的智能体，另有检索工作流。",
          "**MCP。** 内置服务器让 MCP 客户端操作实例，触发器可把流程暴露为工具。",
          "**触发器。** 定时、Webhook、轮询和实时事件。",
          "**用 Git 管理。** 流程始终是声明式 YAML，可做版本管理并通过 CI/CD 部署。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "数据流向与隐私",
        content: [
          "**数据去向取决于你配置的模型提供方。** 用自己硬件上的 Ollama，模型请求就留在本机；用 OpenAI、Anthropic、Gemini 等托管服务，请求会发给对应公司。",
          "要停用 Copilot 托管额度，文档给出的设置是 `kestra.ai.free-tier.enabled: false`。调用外部服务的插件会按流程定义向这些服务发送数据。"
        ],
        callouts: [
          {
            type: "note",
            text: "公开的隐私政策写明数据控制者是位于法国 La Madeleine 的 Kestra Technologies，内容针对网站，而非你自托管的实例。"
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "适合谁",
        items: [
          "**有定时数据或基础设施任务、希望用可评审的 YAML 管理的团队。**",
          "**想在现有流水线中加入模型调用、又不想另写智能体服务的人。**",
          "**能在他人访问前做好服务器防护的运维者。**"
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "需要了解的限制",
        items: [
          "**Copilot 中的思考模型。** 据 [Copilot 文档](https://kestra.io/docs/develop-with-ai/ai-copilot)，无法关闭思考的思考模型会生成错误的 YAML。",
          "**付费价格。** Enterprise 需询价，Cloud 仅说明按用量计费，没有数字。",
          "**离线机器。** 使用 slim 镜像时，插件会在流程首次需要时从 Maven Central 下载。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "同类工具与替代方案",
        columns: [
          "应用",
          "价格 / 许可证",
          "主要区别"
        ],
        rows: [
          {
            "应用": "[Dagu](/zh/power-local-llm/dagu-review)",
            "价格 / 许可证": "GPL 下免费，团队版付费",
            "主要区别": "单一二进制文件、无需外部数据库，平台功能较少"
          },
          {
            "应用": "[n8n](/zh/power-local-llm/n8n-review)",
            "价格 / 许可证": "公平代码许可证下可免费自托管，另有付费方案",
            "主要区别": "以节点画布而非 YAML 为主要方式"
          },
          {
            "应用": "[Activepieces](/zh/power-local-llm/activepieces-review)",
            "价格 / 许可证": "核心为 MIT，企业功能付费",
            "主要区别": "以对话生成流程和应用连接器为主的自动化工具"
          }
        ],
        note: "许可证和方案可能变化，选择前请查看各项目官网。"
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "Kestra 能免费商用吗？",
            a: "开源版采用 Apache 2.0，在遵守条款的前提下允许商业使用；Enterprise 功能另行销售。"
          },
          {
            q: "Kestra 支持 Windows 吗？",
            a: "README 提供 PowerShell、命令提示符和 WSL 的 Docker 命令，快速开始文档要求 Windows 启用 WSL。"
          },
          {
            q: "有已知安全问题吗？",
            a: "代码仓库发布了安全公告，包括 2026 年秋季的修复；请使用新版本，不要暴露未配置的实例。"
          },
          {
            q: "免费版如何保存密钥？",
            a: "文档说明是 base64 编码的环境变量；外部密钥管理器属于付费版本。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: "Kestra 适合希望把重复任务写成可版本管理的 YAML、按需加入 AI 步骤，并且能维护服务器的用户。免费引擎覆盖面较广，访问控制和审计功能需付费。本地使用时，请配置 Ollama 或关闭 Copilot 托管额度，不需要统计就关掉，并在他人能访问端口之前设好账号密码。"
      },
      sources: {
        id: "sources",
        title: "来源",
        items: [
          "[Kestra website](https://kestra.io) — 产品介绍与版本划分，2027年1月1日阅读。",
          "[Kestra repository](https://github.com/kestra-io/kestra) — README、许可证、发布记录与提交历史，2027年1月1日阅读。",
          "[AI Copilot documentation](https://kestra.io/docs/develop-with-ai/ai-copilot) — 提供方、托管免费额度与发送的数据，2027年1月1日阅读。",
          "[Installation guide](https://kestra.io/docs/installation) — 安装方式与最低要求，2027年1月1日阅读。",
          "[Usage reporting](https://kestra.io/docs/administrator-guide/usage) — 默认统计及关闭方法，2027年1月1日阅读。",
          "[Security hardening](https://kestra.io/docs/security-hardening) — 设置页面与容器注意事项，2027年1月1日阅读。",
          "[Privacy policy](https://kestra.io/privacy-policy) — 数据控制者及地址，2027年1月1日阅读。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "延伸阅读",
        items: [
          "[Dagu 评测](/zh/power-local-llm/dagu-review) — 单一二进制的 YAML 工作流引擎。",
          "[n8n 评测](/zh/power-local-llm/n8n-review) — 带 AI 步骤的节点式自动化。",
          "[Activepieces 评测](/zh/power-local-llm/activepieces-review) — 带 MCP 服务器的开源自动化。",
          "[本地 LLM 软件目录](/zh/directory) — 本地 AI 工具完整目录。"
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
    title: "Kestra 리뷰: Ollama 코파일럿 YAML 워크플로",
    seoTitle: "Kestra 리뷰: Ollama 코파일럿 YAML 워크플로",
    intro: "Kestra는 [Kestra Technologies](https://kestra.io)의 오픈소스 오케스트레이션 플랫폼입니다. YAML로 워크플로를 작성하면 일정이나 이벤트에 맞춰 실행하며 AI 모델을 호출하는 단계도 넣을 수 있습니다.",
    metaDescription: "Kestra는 Apache 2.0 라이선스의 셀프 호스팅 워크플로 엔진입니다. YAML, 노코드 편집기, AI 코파일럿으로 플로를 만들며 Ollama 로컬 모델을 지원합니다.",
    twitterDescription: "Kestra는 Apache 2.0 라이선스의 셀프 호스팅 워크플로 엔진입니다. YAML, 노코드 편집기, AI 코파일럿으로 플로를 만들며 Ollama 로컬 모델을 지원합니다.",
    audience: "자동화를 직접 호스팅하면서 프롬프트와 로그의 전송처를 정하려는 개발자와 운영팀.",
    readTime: "6분 읽기",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "kestra 리뷰",
    targetKeywords: [
      "kestra 리뷰",
      "kestra ollama",
      "kestra ai copilot 로컬",
      "kestra 셀프 호스팅",
      "kestra docker",
      "kestra n8n 비교"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Kestra의 AI 코파일럿은 Ollama 로컬 모델로 YAML 워크플로를 작성하고 수정할 수 있으며, 엔진은 Apache 2.0 라이선스로 직접 호스팅합니다.** YAML 편집기, 노코드 편집기, 코파일럿이 같은 플로를 편집하며 호스팅 무료 구간은 끌 수 있습니다.",
    quickAnswerTop: {
      ko: {
        question: "Kestra에서 로컬 AI 모델을 쓸 수 있습니까?",
        answer: "네. 문서는 오픈소스 에디션의 AI Copilot 제공자로 Ollama를 안내하므로 내 모델로 플로를 작성하고 수정할 수 있습니다.",
        bullets: [
          "Docker 명령 하나로 로컬 인스턴스가 실행됩니다.",
          "최소 2 vCPU와 4 GiB 메모리가 필요합니다.",
          "모델은 포함되지 않습니다."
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
        label: "Kestra 설치 전에 확인할 것",
        anchor: "before-you-install"
      },
      {
        label: "Kestra란 무엇입니까",
        anchor: "what-is-kestra"
      },
      {
        label: "설치 경로",
        anchor: "get-it"
      },
      {
        label: "Kestra 설정 방법",
        anchor: "setup"
      },
      {
        label: "요구 사양",
        anchor: "requirements"
      },
      {
        label: "사용 예",
        anchor: "usage-examples"
      },
      {
        label: "자주 하는 실수",
        anchor: "common-mistakes"
      },
      {
        label: "주요 기능",
        anchor: "key-features"
      },
      {
        label: "데이터 흐름과 개인정보",
        anchor: "privacy"
      },
      {
        label: "이런 분께 적합합니다",
        anchor: "who-should-use"
      },
      {
        label: "알아 둘 제한",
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
            text: "Kestra는 선언형 YAML 워크플로를 내 컴퓨터나 서버에서 실행하고 AI 작업과 에이전트를 단계로 추가합니다."
          },
          {
            type: "plain-terms",
            text: "반복 작업의 순서를 한 번 적어 두면 Kestra가 정해진 시각이나 이벤트에 맞춰 실행합니다."
          }
        ],
        items: [
          "유지 관리: 2.1.3 버전은 2026년 12월 29일에 나왔고 코드는 2027년 1월 1일에 변경되었습니다.",
          "라이선스: 엔진은 Apache 2.0이며 SSO, 역할, 감사 로그는 유료 Enterprise와 Cloud 판에 속합니다.",
          "AI: 에이전트, 검색 증강 워크플로, 내장 MCP 서버가 문서화되어 있습니다.",
          "개발사: Kestra Technologies이며 프랑스와 미국에 본사를 두었다고 밝힙니다."
        ],
        callouts: [
          {
            type: "note",
            text: "2027년 1월 1일에 읽은 Kestra 공식 사이트, 문서, 저장소를 바탕으로 합니다. PromptQuorum은 Kestra를 설치하거나 테스트하지 않았습니다."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Kestra 설치 전에 확인할 것",
        content: "**기본 설정 두 가지가 정보를 인스턴스 밖으로 보내며 둘 다 설정 파일에서 바꿀 수 있습니다.**",
        items: [
          "[Copilot 문서](https://kestra.io/docs/develop-with-ai/ai-copilot)에 따르면 제공자를 설정하지 않으면 Copilot은 호스팅 무료 구간을 사용하며 프롬프트, 편집 중인 워크플로 YAML, 실행 로그가 포함될 수 있는 도구 결과를 api.kestra.io로 보냅니다.",
          "익명 사용 통계는 서버와 브라우저 두 갈래가 기본으로 켜져 있고 [각각 따로 꺼야 합니다](https://kestra.io/docs/administrator-guide/usage).",
          "[보안 강화 가이드](https://kestra.io/docs/security-hardening)에 따르면 계정 정보를 설정하지 않은 새 설치본은 설정 페이지가 먼저 접속한 사람에게 열려 있습니다.",
          "대안: 별도 데이터베이스 없는 단일 바이너리를 원하면 [Dagu](/ko/power-local-llm/dagu-review), 캔버스에서 노드를 잇고 싶다면 [n8n](/ko/power-local-llm/n8n-review)이 있습니다."
        ],
        note: "2027년 1월 1일에 Kestra 문서에서 확인했습니다."
      },
      overview: {
        id: "what-is-kestra",
        title: "Kestra란 무엇입니까",
        content: [
          "**Kestra는 이벤트 기반 오케스트레이터로, 각 플로는 작업, 입력, 트리거를 담은 YAML 파일입니다.** 코드 편집기에서 쓰거나 노코드 편집기에서 만들거나 AI Copilot에게 요청할 수 있으며 세 방식 모두 같은 정의를 편집합니다.",
          "플러그인으로 데이터베이스, 클라우드 저장소, API, Python, Node.js, R, Go, Shell 스크립트를 연결합니다. [회사 소개](https://kestra.io/about-us)에 따르면 2020년 유통업체 Leroy Merlin에서 시작했습니다."
        ]
      },
      getIt: {
        id: "get-it",
        title: "설치 경로",
        content: [
          "**가장 빠른 방법은 README의 Docker 명령이며, 문서화된 다른 로컬 방식은 Java 25 이상에서 동작하는 단독 실행 파일입니다.**"
        ],
        columns: [
          "항목",
          "받는 방법"
        ],
        rows: [
          {
            "항목": "Docker(빠른 시작)",
            "받는 방법": "`kestra/kestra:latest-slim`을 `server local`로 실행한 뒤 localhost:8080 접속"
          },
          {
            "항목": "Docker Compose",
            "받는 방법": "상시 사용을 위해 PostgreSQL 데이터베이스 추가"
          },
          {
            "항목": "Docker 없이",
            "받는 방법": "GitHub 릴리스의 단독 파일, Java 25 이상 필요"
          },
          {
            "항목": "웹사이트",
            "받는 방법": "[kestra.io](https://kestra.io)"
          },
          {
            "항목": "소스 코드",
            "받는 방법": "[github.com/kestra-io/kestra](https://github.com/kestra-io/kestra)"
          },
          {
            "항목": "개인정보 처리방침",
            "받는 방법": "[kestra.io/privacy-policy](https://kestra.io/privacy-policy)(웹사이트 대상)"
          }
        ],
        note: "확인한 버전은 2.1.3입니다. 터미널이 필요합니다. 빠른 시작 명령은 컨테이너를 root로 실행하고 Docker 소켓을 연결해 호스트를 폭넓게 제어할 수 있게 하므로 시험용 장비에서만 쓰십시오."
      },
      setup: {
        id: "setup",
        title: "Kestra 설정 방법",
        content: [
          "**단계는 [빠른 시작](https://kestra.io/docs/quickstart)과 [Copilot 문서](https://kestra.io/docs/develop-with-ai/ai-copilot)를 따릅니다.**"
        ],
        numberedItems: [
          "Docker를 설치합니다. Windows는 WSL을 켜야 합니다.",
          "README의 빠른 시작 명령을 실행한 뒤 http://localhost:8080 을 엽니다.",
          "다른 사람이 포트에 접근하기 전에 사용자 이름과 비밀번호를 설정합니다.",
          "설정의 kestra.ai.providers에 type ollama, 모델 이름, base-url http://localhost:11434 제공자를 추가합니다.",
          "코파일럿 데이터를 로컬에 두려면 kestra.ai.free-tier.enabled를 false로 설정합니다.",
          "첫 플로를 만들어 실행합니다."
        ]
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "요구 사양",
        content: [
          "**Kestra 자체는 가볍지만 로컬 모델에는 별도의 메모리가 필요합니다.**"
        ],
        columns: [
          "조건",
          "출처의 설명"
        ],
        rows: [
          {
            "조건": "최소 사양",
            "출처의 설명": "2 vCPU, 메모리 4 GiB"
          },
          {
            "조건": "데이터베이스",
            "출처의 설명": "시험은 내장 H2, 운영은 PostgreSQL 또는 MySQL"
          },
          {
            "조건": "로컬 모델",
            "출처의 설명": "직접 운영하는 Ollama 서버, Copilot에서는 주소를 `base-url`로 지정"
          },
          {
            "조건": "확장",
            "출처의 설명": "Kubernetes와 클라우드 가상 머신이 문서화됨"
          }
        ],
        note: "Kestra와 함께 모델을 돌릴 때 필요한 메모리는 문서에 나와 있지 않습니다."
      },
      usage: {
        id: "usage-examples",
        title: "사용 예",
        content: [
          "**문서가 설명하는 네 가지 사용 방식입니다.**"
        ],
        items: [
          "Hello World 플로: YAML에 Log 작업 하나를 쓰고 화면에서 실행합니다.",
          "Copilot의 Ask, Edit, Plan 모드. 리소스 변경은 확인을 기다립니다.",
          "일정과 웹훅으로 클릭 없이 플로를 시작합니다.",
          "내장 MCP 서버가 플로를 MCP 클라이언트의 도구로 제공합니다."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "자주 하는 실수",
        items: [
          "**Ollama는 호스트, Kestra는 컨테이너.** 이때 localhost는 컨테이너를 가리키므로 http://host.docker.internal:11434 를 사용합니다.",
          "**코파일럿에 사고 모델 선택.** 사고 없는 모드가 있는 모델을 고르거나, 지원되면 thinking-enabled를 false로 설정합니다.",
          "**시작 명령 다시 실행.** 컨테이너 이름이 사용 중이라는 메시지가 나오면 docker rm -f kestra로 제거합니다.",
          "**잘못된 API 키.** 등록한 제공자가 시작되지 않으면 코파일럿을 쓸 수 없고 무료 구간으로 넘어가지 않습니다."
        ]
      },
      features: {
        id: "key-features",
        title: "주요 기능",
        content: [
          "**프로젝트가 설명하는 기능입니다.**"
        ],
        items: [
          "**AI Copilot.** Ask, Edit, Plan 모드가 있고 리소스 변경은 확인을 받은 뒤 적용됩니다.",
          "**AI 작업과 에이전트.** 정해진 모델 호출이나 실행 중에 도구를 고르는 에이전트, 검색 증강 워크플로를 제공합니다.",
          "**MCP.** 내장 서버로 MCP 클라이언트가 인스턴스를 다루고, 트리거로 플로를 도구로 노출합니다.",
          "**트리거.** 일정, 웹훅, 폴링, 실시간 이벤트를 지원합니다.",
          "**Git 관리.** 플로는 선언형 YAML로 남아 버전 관리와 CI/CD 배포가 가능합니다."
        ]
      },
      privacy: {
        id: "privacy",
        title: "데이터 흐름과 개인정보",
        content: [
          "**데이터가 어디로 가는지는 설정한 모델 제공자에 달려 있습니다.** 내 하드웨어의 Ollama를 쓰면 모델 요청은 그곳에 남고, OpenAI, Anthropic, Gemini 등 호스팅 서비스를 쓰면 해당 회사로 전송됩니다.",
          "호스팅 Copilot 구간은 문서에 나온 `kestra.ai.free-tier.enabled: false`로 끕니다. 외부 서비스를 호출하는 플러그인은 플로에 정한 대로 그 서비스에 데이터를 보냅니다."
        ],
        callouts: [
          {
            type: "note",
            text: "공개된 개인정보 처리방침은 프랑스 La Madeleine의 Kestra Technologies를 처리 책임자로 밝히며 웹사이트를 대상으로 할 뿐 직접 호스팅한 인스턴스를 다루지 않습니다."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "이런 분께 적합합니다",
        items: [
          "**예약된 데이터·인프라 작업을 검토 가능한 YAML로 관리하려는 팀.**",
          "**별도 에이전트 서비스를 만들지 않고 기존 파이프라인에 모델 호출을 더하려는 분.**",
          "**다른 사람이 접속하기 전에 서버를 보호할 수 있는 운영자.**"
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "알아 둘 제한",
        items: [
          "**코파일럿의 사고(thinking) 모델.** [Copilot 문서](https://kestra.io/docs/develop-with-ai/ai-copilot)에 따르면 사고 기능을 끌 수 없는 모델은 잘못된 YAML을 만듭니다.",
          "**유료 가격.** Enterprise는 문의, Cloud는 사용량 기반이라고만 하며 금액이 없습니다.",
          "**오프라인 장비.** slim 이미지는 플러그인을 처음 필요할 때 Maven Central에서 내려받습니다."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "경쟁 도구와 대안",
        columns: [
          "앱",
          "가격 / 라이선스",
          "주요 차이"
        ],
        rows: [
          {
            "앱": "[Dagu](/ko/power-local-llm/dagu-review)",
            "가격 / 라이선스": "GPL로 무료, 팀용 유료 요금제",
            "주요 차이": "외부 데이터베이스 없는 단일 바이너리, 플랫폼 기능은 적음"
          },
          {
            "앱": "[n8n](/ko/power-local-llm/n8n-review)",
            "가격 / 라이선스": "페어코드 라이선스로 무료 셀프 호스팅, 유료 요금제",
            "주요 차이": "YAML보다 노드 캔버스가 중심"
          },
          {
            "앱": "[Activepieces](/ko/power-local-llm/activepieces-review)",
            "가격 / 라이선스": "코어는 MIT, 기업 기능은 유료",
            "주요 차이": "대화로 플로를 만들고 앱 커넥터를 쓰는 자동화"
          }
        ],
        note: "라이선스와 요금제는 바뀔 수 있으니 선택 전에 각 프로젝트를 확인하십시오."
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "Kestra를 업무에 무료로 쓸 수 있습니까?",
            a: "오픈소스판은 Apache 2.0이며 조건을 지키면 상업적 이용이 허용됩니다. Enterprise 기능은 별도 판매입니다."
          },
          {
            q: "Windows에서 실행됩니까?",
            a: "README에 PowerShell, 명령 프롬프트, WSL용 Docker 명령이 있고 빠른 시작 문서는 Windows에서 WSL을 켜도록 안내합니다."
          },
          {
            q: "알려진 보안 문제가 있습니까?",
            a: "저장소는 2026년 가을 수정 사항을 포함한 보안 권고를 공개합니다. 최신 버전을 쓰고 설정하지 않은 인스턴스를 외부에 열지 마십시오."
          },
          {
            q: "무료판은 비밀값을 어떻게 저장합니까?",
            a: "문서는 base64로 인코딩한 환경 변수를 설명하며 외부 시크릿 관리자는 유료판 기능입니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "결론",
        content: "Kestra는 반복 작업을 버전 관리되는 YAML로 두고 필요할 때 AI 단계를 더하려는, 서버를 운영할 수 있는 사용자에게 맞습니다. 무료 엔진의 범위는 넓고 접근 제어와 감사 기능은 유료입니다. 로컬로 쓰려면 Ollama를 설정하거나 호스팅 Copilot 구간을 끄고, 원치 않으면 사용 통계를 끄며, 다른 사람이 포트에 접근하기 전에 계정 정보를 설정하십시오."
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[Kestra website](https://kestra.io) — 제품 설명과 에디션, 2027년 1월 1일 확인.",
          "[Kestra repository](https://github.com/kestra-io/kestra) — README, 라이선스, 릴리스, 커밋 기록, 2027년 1월 1일 확인.",
          "[AI Copilot documentation](https://kestra.io/docs/develop-with-ai/ai-copilot) — 제공자, 호스팅 무료 구간, 전송 데이터, 2027년 1월 1일 확인.",
          "[Installation guide](https://kestra.io/docs/installation) — 설치 방법과 최소 사양, 2027년 1월 1일 확인.",
          "[Usage reporting](https://kestra.io/docs/administrator-guide/usage) — 기본 통계와 끄는 방법, 2027년 1월 1일 확인.",
          "[Security hardening](https://kestra.io/docs/security-hardening) — 설정 페이지와 컨테이너 주의점, 2027년 1월 1일 확인.",
          "[Privacy policy](https://kestra.io/privacy-policy) — 처리 책임자와 주소, 2027년 1월 1일 확인."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "함께 읽기",
        items: [
          "[Dagu 리뷰](/ko/power-local-llm/dagu-review) — 단일 바이너리 YAML 워크플로 엔진.",
          "[n8n 리뷰](/ko/power-local-llm/n8n-review) — AI 단계를 넣는 노드 기반 자동화.",
          "[Activepieces 리뷰](/ko/power-local-llm/activepieces-review) — MCP 서버를 갖춘 오픈소스 자동화.",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록입니다."
        ]
      }
    }
  }
}
