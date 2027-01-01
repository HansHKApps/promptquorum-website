// Opik review — added 2026-12-25. Facts and sources: docs/name-search-facts/opik.md. Not installed or tested by PromptQuorum.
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
    theme: "Overview & Reference",
    originalSource: "https://www.comet.com/docs/opik/",
    nugget: {
      angle: "coding agent reads traces",
      fact: "The README says `uvx opik mcp configure` lets Claude Code, VS Code Copilot, Codex or opencode read traces, score outputs and run evaluations from chat, including self-hosted deployments.",
      sourceUrl: "https://github.com/comet-ml/opik#connect-your-coding-agent",
      readDate: "2027-01-01"
    },
    title: "Opik Review: Let Your Coding Agent Read Your LLM Traces",
    seoTitle: "Opik Review: Let Your Coding Agent Read Your LLM Traces",
    intro: "Opik is Comet’s Apache-2.0 platform for tracing, evaluating and improving LLM applications, available self-hosted or as a cloud service.",
    metaDescription: "Opik connects Claude Code, VS Code Copilot or Codex to your LLM traces with one command. Apache 2.0, self-hosted with Docker: setup, usage and alternatives.",
    twitterDescription: "Opik connects Claude Code, VS Code Copilot or Codex to your LLM traces with one command. Apache 2.0, self-hosted with Docker: setup, usage and alternatives.",
    audience: "Developers and teams who want LLM traces and evaluations on their own hardware and need to know what the open-source server leaves out.",
    readTime: "6 min read",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Opik Review",
    targetKeywords: [
      "opik review",
      "opik self hosted",
      "opik ollama",
      "opik authentication",
      "opik vs langfuse",
      "opik telemetry disable"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Per its README, Opik lets Claude Code, VS Code Copilot, Codex or opencode read your traces, score outputs and run evaluations from chat, set up with one command: `uvx opik mcp configure`.** It is Comet’s Apache-2.0 platform for tracing and evaluating LLM applications, and you can host all of it with Docker. Self-hosted installs have no user management, so keep access closed.",
    quickAnswerTop: {
      en: {
        question: "Can my coding agent read Opik traces?",
        answer: "Yes. `uvx opik mcp configure` connects Claude Code, VS Code Copilot, Codex or opencode, and the command also handles self-hosted installs.",
        bullets: [
          "Apache 2.0, free to self-host.",
          "Docker Compose for local use, Helm for production.",
          "Self-hosted installs have no user management."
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
        label: "Before You Install Opik",
        anchor: "before-you-install"
      },
      {
        label: "What Is Opik?",
        anchor: "what-is-opik"
      },
      {
        label: "Get It",
        anchor: "get-it"
      },
      {
        label: "How to Set Up Opik",
        anchor: "setup"
      },
      {
        label: "Usage Examples",
        anchor: "usage"
      },
      {
        label: "Features and Local Models",
        anchor: "key-features"
      },
      {
        label: "Data Flow and Privacy",
        anchor: "privacy"
      },
      {
        label: "Common Mistakes",
        anchor: "common-mistakes"
      },
      {
        label: "Who Should Use It, and Who Should Not",
        anchor: "who-should-use"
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
            text: "Opik is an open-source tool that logs every step of an AI app, tests its answers and helps you improve prompts."
          },
          {
            type: "plain-terms",
            text: "You run a server with Docker, add a few lines to your code and inspect each call in a web page."
          }
        ],
        items: [
          "Maintenance: version 2.5.27 was released on 31 December 2026.",
          "Maker: Comet ML, New York.",
          "Editions: free open source, a free cloud tier and paid plans.",
          "SDKs: Python and TypeScript, plus OpenTelemetry ingestion."
        ],
        callouts: [
          {
            type: "note",
            text: "Not hands-on tested. This review rests on the documentation, the GitHub repository, security advisories and Comet’s pricing and privacy pages, read on 1 January 2027."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Before You Install Opik",
        content: "**Settle access, reporting and versions first.**",
        items: [
          "No user management: the [overview](https://www.comet.com/docs/opik/self-host/overview) states this for self-hosted installs. Keep the port on your own machine or put your own access control in front.",
          "Local install is not for production: the [deployment guide](https://www.comet.com/docs/opik/self-host/local_deployment) points production users to the Kubernetes Helm chart.",
          "Daily usage report: [enabled by default](https://github.com/comet-ml/opik/blob/main/apps/opik-documentation/documentation/fern/docs-v2/self-host/configure/anonymous_usage_statistics.mdx) with counts of traces, datasets and clients, no trace content. Set OPIK_USAGE_REPORT_ENABLED=false.",
          "Update the SDKs: a [high-severity advisory](https://github.com/comet-ml/opik/security/advisories/GHSA-5mc6-2qfj-59cg) says Jinja2 prompt templates could run code before SDK 2.2.123."
        ]
      },
      overview: {
        id: "what-is-opik",
        title: "What Is Opik?",
        content: [
          "**Opik collects traces from your application, turns failures into test cases and scores new versions against them.** It also offers online evaluation rules, prompt management and prompt optimization.",
          "The source is at [comet-ml/opik](https://github.com/comet-ml/opik) under Apache 2.0. Comet sells the managed cloud service; this review focuses on running it yourself."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get It",
        content: [
          "**Self-hosting needs Git, Docker and a few terminal commands; the cloud version needs only an account.**"
        ],
        columns: [
          "Option",
          "How to get it"
        ],
        rows: [
          {
            Option: "Documentation",
            "How to get it": "[comet.com/docs/opik](https://www.comet.com/docs/opik/)"
          },
          {
            Option: "Self-host (Mac, Linux)",
            "How to get it": "git clone https://github.com/comet-ml/opik.git && cd opik && ./opik.sh"
          },
          {
            Option: "Self-host (Windows)",
            "How to get it": "powershell -ExecutionPolicy ByPass -c \".\\opik.ps1\""
          },
          {
            Option: "Source code",
            "How to get it": "[GitHub](https://github.com/comet-ml/opik)"
          },
          {
            Option: "License",
            "How to get it": "Apache 2.0"
          },
          {
            Option: "Privacy policy",
            "How to get it": "[Comet privacy policy](https://www.comet.com/site/privacy-policy/)"
          }
        ],
        note: "The local web page opens at localhost:5173. Per the guide, data is stored in the `~/opik` directory and survives stopping and restarting."
      },
      setup: {
        id: "setup",
        title: "How to Set Up Opik",
        content: [
          "**The order follows the [local deployment guide](https://www.comet.com/docs/opik/self-host/local_deployment).**"
        ],
        numberedItems: [
          "Install Git, Docker and Docker Compose.",
          "Run `git clone https://github.com/comet-ml/opik.git` and `cd opik`.",
          "Start it with `./opik.sh`, or on Windows `powershell -ExecutionPolicy ByPass -c \".\\opik.ps1\"`.",
          "Check the containers with `--verify` and open http://localhost:5173.",
          "Point the Python SDK at it with `pip install opik` and `opik configure --use_local`."
        ]
      },
      usage: {
        id: "usage",
        title: "Usage Examples",
        items: [
          "**Trace a function.** Add the SDK’s tracking decorator to a Python function; nested calls are logged too.",
          "**Ask your coding agent.** After `uvx opik mcp configure` (needs [uv](https://docs.astral.sh/uv/)), ask it to read recent traces or run an evaluation.",
          "**Log local models.** Wrap the [Ollama](https://www.comet.com/docs/opik/integrations/ollama) Python client to record messages, response, model and tokens."
        ]
      },
      features: {
        id: "key-features",
        title: "Features and Local Models",
        items: [
          "Traces for LLM calls, agents and RAG pipelines.",
          "Datasets, experiments, test suites and LLM-as-a-judge metrics.",
          "Prompt library, playground and an optimizer SDK.",
          "[Ollama integration](https://www.comet.com/docs/opik/integrations/ollama): wrap the Python client and messages, response, model and token use are logged.",
          "Optional guardrails, off in the default Docker Compose setup, and an MCP server for coding assistants."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Data Flow and Privacy",
        content: [
          "**When you self-host, traces stay in your own Docker or Kubernetes storage.** Text still goes to any hosted model you use for the app or as a judge.",
          "With Comet’s cloud, traces are stored by Comet; its [privacy policy](https://www.comet.com/site/privacy-policy/) says services are hosted in the United States. The [pricing page](https://www.comet.com/site/pricing/) lists 60-day data retention for the free cloud tier."
        ],
        callouts: [
          {
            type: "note",
            text: "These points come from the maker’s pages."
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        items: [
          "**Running `--clean` to restart.** It removes all Opik data volumes; use `--stop` and start the script again.",
          "**Using the Docker Compose setup for production.** The guide points to the Kubernetes Helm chart.",
          "**Connecting a self-hosted server with the cloud install badges.** The README says they target Opik Cloud; use the command.",
          "**Keeping an old SDK.** Update to 2.2.123 or newer because of the advisory above."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Who Should Use It, and Who Should Not",
        items: [
          "**Good fit:** developers who want tracing and evals on their own machine without paying for a license.",
          "**Good fit:** teams already running Kubernetes that can add their own access control.",
          "**Think twice:** anyone who needs logins and roles in a self-hosted server.",
          "**Think twice:** people who want a double-click app; Docker is required for self-hosting."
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
            App: "[Langfuse](/power-local-llm/langfuse-review)",
            Platforms: "Self-hosted",
            "Price / license": "Freemium / MIT core",
            "Key difference": "Focused on LLM traces and prompts"
          },
          {
            App: "[Agenta](/power-local-llm/agenta-review)",
            Platforms: "Self-hosted, web",
            "Price / license": "Freemium / MIT core",
            "Key difference": "Shared agents and prompts for teams"
          },
          {
            App: "[Torrix](/power-local-llm/torrix-review)",
            Platforms: "Mac, Windows, Linux",
            "Price / license": "Freemium / source-available",
            "Key difference": "Agent traces with spend caps"
          }
        ],
        note: "Check current terms on each project."
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Is Opik the same as Comet?",
            a: "No. Opik is one product from Comet ML; Comet also sells experiment tracking and production monitoring."
          },
          {
            q: "Does the usage report contain prompts?",
            a: "The documentation says no user data is sent; the report holds counts and a random installation ID."
          },
          {
            q: "Can I send traces from languages other than Python?",
            a: "Yes. There is a TypeScript SDK, and any language with an OpenTelemetry SDK can send traces."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Opik offers a broad open-source toolset for tracing and evaluation, with a documented path from a laptop to Kubernetes. Run it where only you can reach it, or add access control yourself, switch off the usage report if you do not want it, and keep server and SDKs current."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Opik documentation](https://www.comet.com/docs/opik/) — product overview",
          "[Self-hosting overview](https://www.comet.com/docs/opik/self-host/overview) — editions and user management",
          "[Local deployment](https://www.comet.com/docs/opik/self-host/local_deployment) — Docker setup and limits",
          "[Anonymous usage statistics](https://github.com/comet-ml/opik/blob/main/apps/opik-documentation/documentation/fern/docs-v2/self-host/configure/anonymous_usage_statistics.mdx) — what the report contains",
          "[GHSA-5mc6-2qfj-59cg](https://github.com/comet-ml/opik/security/advisories/GHSA-5mc6-2qfj-59cg) — prompt template advisory",
          "[Ollama integration](https://www.comet.com/docs/opik/integrations/ollama) — Ollama tracing",
          "[Comet pricing](https://www.comet.com/site/pricing/) — plans and retention",
          "[Comet privacy policy](https://www.comet.com/site/privacy-policy/) — company and data location",
          "[Opik 2.5.27](https://github.com/comet-ml/opik/releases/tag/2.5.27) — release"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[Langfuse Review](/power-local-llm/langfuse-review) — LLM observability you can self-host.",
          "[Torrix Review](/power-local-llm/torrix-review) — agent traces and spend limits.",
          "[Local AI App Directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: "Opik Review: Let Your Coding Agent Read Your LLM Traces",
      description: "Opik connects Claude Code, VS Code Copilot or Codex to your LLM traces with one command. Apache 2.0, self-hosted with Docker: setup, usage and alternatives.",
      url: "https://www.promptquorum.com/power-local-llm/opik-review",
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
        audienceType: "Developers who self-host LLM tracing and evaluation"
      },
      about: [
        {
          "@type": "SoftwareApplication",
          name: "Opik",
          url: "https://www.comet.com/docs/opik/",
          operatingSystem: "Docker on macOS, Windows, Linux",
          softwareVersion: "2.5.16"
        },
        {
          "@type": "Thing",
          name: "LLM observability"
        },
        {
          "@type": "Thing",
          name: "LLM evaluation"
        },
        {
          "@type": "Thing",
          name: "Local AI"
        }
      ],
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/opik-review"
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
          name: "Opik Review",
          item: "https://www.promptquorum.com/power-local-llm/opik-review"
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
    theme: "Overview & Reference",
    title: "Opik im Überblick: Der Coding-Agent liest Ihre LLM-Traces",
    seoTitle: "Opik im Überblick: Der Coding-Agent liest Ihre LLM-Traces",
    intro: "Opik ist die Apache-2.0-Plattform von Comet zum Tracen, Bewerten und Verbessern von LLM-Anwendungen, selbst gehostet oder als Cloud-Dienst.",
    metaDescription: "Opik verbindet Claude Code, VS Code Copilot oder Codex mit Ihren LLM-Traces per Befehl. Apache 2.0, mit Docker selbst gehostet: Einrichtung und Alternativen.",
    twitterDescription: "Opik verbindet Claude Code, VS Code Copilot oder Codex mit Ihren LLM-Traces per Befehl. Apache 2.0, mit Docker selbst gehostet: Einrichtung und Alternativen.",
    audience: "Für Entwickler und Teams, die LLM-Traces und Bewertungen auf eigener Hardware wollen und wissen müssen, was dem quelloffenen Server fehlt.",
    readTime: "6 Min. Lesezeit",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Opik Test",
    targetKeywords: [
      "opik test",
      "opik selbst hosten",
      "opik ollama",
      "opik anmeldung",
      "opik vs langfuse",
      "opik telemetrie abschalten"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Laut README lässt Opik Claude Code, VS Code Copilot, Codex oder opencode Ihre Traces lesen, Ausgaben bewerten und Auswertungen aus dem Chat starten, eingerichtet mit einem Befehl: `uvx opik mcp configure`.** Die Apache-2.0-Plattform von Comet zum Tracen und Bewerten von LLM-Anwendungen lässt sich vollständig mit Docker selbst hosten. Selbst gehostet gibt es keine Benutzerverwaltung, halten Sie den Zugriff also geschlossen.",
    quickAnswerTop: {
      de: {
        question: "Kann mein Coding-Agent Opik-Traces lesen?",
        answer: "Ja. `uvx opik mcp configure` verbindet Claude Code, VS Code Copilot, Codex oder opencode, und der Befehl deckt auch selbst gehostete Installationen ab.",
        bullets: [
          "Apache 2.0, Selbsthosting kostenlos.",
          "Docker Compose lokal, Helm für den Betrieb.",
          "Selbst gehostet ohne Benutzerverwaltung."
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
        label: "Bevor Sie Opik installieren",
        anchor: "before-you-install"
      },
      {
        label: "Was ist Opik?",
        anchor: "what-is-opik"
      },
      {
        label: "Bezugsquellen",
        anchor: "get-it"
      },
      {
        label: "Opik einrichten",
        anchor: "setup"
      },
      {
        label: "Anwendungsbeispiele",
        anchor: "usage"
      },
      {
        label: "Funktionen und lokale Modelle",
        anchor: "key-features"
      },
      {
        label: "Datenfluss und Datenschutz",
        anchor: "privacy"
      },
      {
        label: "Häufige Fehler",
        anchor: "common-mistakes"
      },
      {
        label: "Für wen es passt und für wen nicht",
        anchor: "who-should-use"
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
            text: "Opik ist ein quelloffenes Werkzeug, das jeden Schritt einer KI-App protokolliert, Antworten prüft und beim Verbessern von Prompts hilft."
          },
          {
            type: "plain-terms",
            text: "Sie starten einen Server mit Docker, ergänzen ein paar Codezeilen und sehen jeden Aufruf auf einer Webseite."
          }
        ],
        items: [
          "Pflege: Version 2.5.27 erschien am 31. Dezember 2026.",
          "Hersteller: Comet ML, New York.",
          "Varianten: kostenlos quelloffen, kostenlose Cloud-Stufe und Bezahltarife.",
          "SDKs: Python und TypeScript, dazu OpenTelemetry-Annahme."
        ],
        callouts: [
          {
            type: "note",
            text: "Nicht selbst ausprobiert. Grundlage sind Dokumentation, GitHub-Repository, Sicherheitsmeldungen sowie Preis- und Datenschutzseiten von Comet, gelesen am 1. Januar 2027."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Bevor Sie Opik installieren",
        content: "**Klären Sie zuerst Zugriff, Berichte und Versionen.**",
        items: [
          "Keine Benutzerverwaltung: Das nennt die [Übersicht](https://www.comet.com/docs/opik/self-host/overview) für selbst gehostete Installationen. Lassen Sie den Port auf dem eigenen Rechner oder setzen Sie eine eigene Zugriffskontrolle davor.",
          "Lokale Installation nicht für den Betrieb: Die [Anleitung](https://www.comet.com/docs/opik/self-host/local_deployment) verweist dafür auf das Kubernetes-Helm-Chart.",
          "Täglicher Nutzungsbericht: [standardmäßig aktiv](https://github.com/comet-ml/opik/blob/main/apps/opik-documentation/documentation/fern/docs-v2/self-host/configure/anonymous_usage_statistics.mdx), mit Zählwerten zu Traces, Datensätzen und Clients, ohne Trace-Inhalte. Setzen Sie OPIK_USAGE_REPORT_ENABLED=false.",
          "SDKs aktualisieren: Eine [Meldung mit hohem Schweregrad](https://github.com/comet-ml/opik/security/advisories/GHSA-5mc6-2qfj-59cg) besagt, dass Jinja2-Prompt-Vorlagen vor SDK 2.2.123 Code ausführen konnten."
        ]
      },
      overview: {
        id: "what-is-opik",
        title: "Was ist Opik?",
        content: [
          "**Opik sammelt Traces Ihrer Anwendung, macht aus Fehlern Testfälle und bewertet neue Versionen daran.** Dazu kommen Online-Bewertungsregeln, Prompt-Verwaltung und Prompt-Optimierung.",
          "Der Quellcode liegt unter Apache 2.0 bei [comet-ml/opik](https://github.com/comet-ml/opik). Comet verkauft den verwalteten Cloud-Dienst; dieser Bericht behandelt den Eigenbetrieb."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Bezugsquellen",
        content: [
          "**Selbsthosting braucht Git, Docker und ein paar Terminalbefehle; für die Cloud genügt ein Konto.**"
        ],
        columns: [
          "Option",
          "Bezugsweg"
        ],
        rows: [
          {
            Option: "Dokumentation",
            Bezugsweg: "[comet.com/docs/opik](https://www.comet.com/docs/opik/)"
          },
          {
            Option: "Selbst hosten (Mac, Linux)",
            Bezugsweg: "git clone https://github.com/comet-ml/opik.git && cd opik && ./opik.sh"
          },
          {
            Option: "Selbst hosten (Windows)",
            Bezugsweg: "powershell -ExecutionPolicy ByPass -c \".\\opik.ps1\""
          },
          {
            Option: "Quellcode",
            Bezugsweg: "[GitHub](https://github.com/comet-ml/opik)"
          },
          {
            Option: "Lizenz",
            Bezugsweg: "Apache 2.0"
          },
          {
            Option: "Datenschutzerklärung",
            Bezugsweg: "[Datenschutzerklärung von Comet](https://www.comet.com/site/privacy-policy/)"
          }
        ],
        note: "Die lokale Weboberfläche öffnet unter localhost:5173. Laut Anleitung liegen die Daten im Verzeichnis `~/opik` und bleiben beim Stoppen und Neustarten erhalten."
      },
      setup: {
        id: "setup",
        title: "Opik einrichten",
        content: [
          "**Die Reihenfolge folgt der [Anleitung zur lokalen Installation](https://www.comet.com/docs/opik/self-host/local_deployment).**"
        ],
        numberedItems: [
          "Installieren Sie Git, Docker und Docker Compose.",
          "Führen Sie `git clone https://github.com/comet-ml/opik.git` und `cd opik` aus.",
          "Starten Sie mit `./opik.sh`, unter Windows mit `powershell -ExecutionPolicy ByPass -c \".\\opik.ps1\"`.",
          "Prüfen Sie die Container mit `--verify` und öffnen Sie http://localhost:5173.",
          "Verbinden Sie das Python-SDK mit `pip install opik` und `opik configure --use_local`."
        ]
      },
      usage: {
        id: "usage",
        title: "Anwendungsbeispiele",
        items: [
          "**Funktion tracen.** Den Tracking-Dekorator des SDKs an eine Python-Funktion setzen; verschachtelte Aufrufe werden mit erfasst.",
          "**Den Coding-Agenten fragen.** Nach `uvx opik mcp configure` (benötigt [uv](https://docs.astral.sh/uv/)) lassen Sie ihn neue Traces lesen oder eine Auswertung starten.",
          "**Lokale Modelle erfassen.** Den [Ollama](https://www.comet.com/docs/opik/integrations/ollama)-Python-Client umhüllen, um Nachrichten, Antwort, Modell und Token zu protokollieren."
        ]
      },
      features: {
        id: "key-features",
        title: "Funktionen und lokale Modelle",
        items: [
          "Traces für LLM-Aufrufe, Agenten und RAG-Pipelines.",
          "Datensätze, Experimente, Testsuiten und LLM-Judge-Metriken.",
          "Prompt-Bibliothek, Playground und ein Optimizer-SDK.",
          "[Ollama-Integration](https://www.comet.com/docs/opik/integrations/ollama): Python-Client umhüllen, dann werden Nachrichten, Antwort, Modell und Token erfasst.",
          "Optionale Guardrails, im Standard-Compose-Setup aus, und ein MCP-Server für Coding-Assistenten."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Datenfluss und Datenschutz",
        content: [
          "**Beim Selbsthosting bleiben Traces in Ihrem eigenen Docker- oder Kubernetes-Speicher.** Text geht trotzdem an jedes gehostete Modell, das Sie für App oder Bewertung nutzen.",
          "In der Cloud speichert Comet die Traces; laut [Datenschutzerklärung](https://www.comet.com/site/privacy-policy/) werden die Dienste in den USA gehostet. Die [Preisseite](https://www.comet.com/site/pricing/) nennt 60 Tage Speicherdauer für die kostenlose Cloud-Stufe."
        ],
        callouts: [
          {
            type: "note",
            text: "Diese Punkte stammen von den Seiten des Herstellers."
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        items: [
          "**`--clean` zum Neustarten verwenden.** Es entfernt alle Opik-Datenvolumes; nutzen Sie `--stop` und starten Sie das Skript erneut.",
          "**Das Docker-Compose-Setup produktiv betreiben.** Die Anleitung verweist auf das Kubernetes-Helm-Chart.",
          "**Einen eigenen Server über die Cloud-Installationsbuttons anbinden.** Laut README zielen sie auf Opik Cloud; nutzen Sie den Befehl.",
          "**Ein altes SDK behalten.** Aktualisieren Sie wegen der Meldung oben auf 2.2.123 oder neuer."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Für wen es passt und für wen nicht",
        items: [
          "**Passt:** Entwickler, die Tracing und Evals auf dem eigenen Rechner ohne Lizenzkosten wollen.",
          "**Passt:** Teams mit Kubernetes, die eine eigene Zugriffskontrolle ergänzen können.",
          "**Eher nicht:** Wer im eigenen Server Logins und Rollen braucht.",
          "**Eher nicht:** Wer eine App per Doppelklick will; zum Selbsthosten ist Docker nötig."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Konkurrenz und Alternativen",
        columns: [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Wichtigster Unterschied"
        ],
        rows: [
          {
            App: "[Langfuse](/de/power-local-llm/langfuse-review)",
            Plattformen: "Selbst gehostet",
            "Preis / Lizenz": "Freemium / MIT-Kern",
            "Wichtigster Unterschied": "Auf LLM-Traces und Prompts ausgerichtet"
          },
          {
            App: "[Agenta](/de/power-local-llm/agenta-review)",
            Plattformen: "Selbst gehostet, Web",
            "Preis / Lizenz": "Freemium / MIT-Kern",
            "Wichtigster Unterschied": "Gemeinsame Agenten und Prompts im Team"
          },
          {
            App: "[Torrix](/de/power-local-llm/torrix-review)",
            Plattformen: "Mac, Windows, Linux",
            "Preis / Lizenz": "Freemium / Quellcode einsehbar",
            "Wichtigster Unterschied": "Agenten-Traces mit Ausgabenlimits"
          }
        ],
        note: "Prüfen Sie die aktuellen Bedingungen bei jedem Projekt."
      },
      faq: {
        id: "faq",
        title: "Häufige Fragen",
        faqs: [
          {
            q: "Ist Opik dasselbe wie Comet?",
            a: "Nein. Opik ist ein Produkt von Comet ML; Comet verkauft außerdem Experiment-Tracking und Produktionsmonitoring."
          },
          {
            q: "Enthält der Nutzungsbericht Prompts?",
            a: "Laut Dokumentation werden keine Nutzerdaten gesendet; der Bericht enthält Zählwerte und eine zufällige Installations-ID."
          },
          {
            q: "Geht das Tracing auch ohne Python?",
            a: "Ja. Es gibt ein TypeScript-SDK, und jede Sprache mit OpenTelemetry-SDK kann Traces senden."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: "Opik bietet einen breiten quelloffenen Werkzeugkasten für Tracing und Bewertung mit dokumentiertem Weg vom Laptop zu Kubernetes. Betreiben Sie es nur für sich erreichbar oder ergänzen Sie eine Zugriffskontrolle, schalten Sie bei Bedarf den Nutzungsbericht ab und halten Sie Server und SDKs aktuell."
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[Opik documentation](https://www.comet.com/docs/opik/) — Produktüberblick",
          "[Self-hosting overview](https://www.comet.com/docs/opik/self-host/overview) — Varianten und Benutzerverwaltung",
          "[Local deployment](https://www.comet.com/docs/opik/self-host/local_deployment) — Docker-Setup und Grenzen",
          "[Anonymous usage statistics](https://github.com/comet-ml/opik/blob/main/apps/opik-documentation/documentation/fern/docs-v2/self-host/configure/anonymous_usage_statistics.mdx) — Inhalt des Berichts",
          "[GHSA-5mc6-2qfj-59cg](https://github.com/comet-ml/opik/security/advisories/GHSA-5mc6-2qfj-59cg) — Meldung zu Prompt-Vorlagen",
          "[Ollama integration](https://www.comet.com/docs/opik/integrations/ollama) — Ollama-Tracing",
          "[Comet pricing](https://www.comet.com/site/pricing/) — Tarife und Speicherdauer",
          "[Comet privacy policy](https://www.comet.com/site/privacy-policy/) — Unternehmen und Datenstandort",
          "[Opik 2.5.27](https://github.com/comet-ml/opik/releases/tag/2.5.27) — Version"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterlesen",
        items: [
          "[Langfuse im Überblick](/de/power-local-llm/langfuse-review) — LLM-Observability zum Selbsthosten.",
          "[Torrix im Überblick](/de/power-local-llm/torrix-review) — Agenten-Traces und Ausgabenlimits.",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — alle Werkzeuge für lokale KI."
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
    theme: "Overview & Reference",
    title: "Avis Opik : votre agent de code lit vos traces LLM",
    seoTitle: "Avis Opik : votre agent de code lit vos traces LLM",
    intro: "Opik est la plateforme Apache 2.0 de Comet pour tracer, évaluer et améliorer des applications LLM, auto-hébergée ou en service cloud.",
    metaDescription: "Opik relie Claude Code, VS Code Copilot ou Codex à vos traces LLM en une commande. Apache 2.0, auto-hébergé avec Docker : installation et alternatives.",
    twitterDescription: "Opik relie Claude Code, VS Code Copilot ou Codex à vos traces LLM en une commande. Apache 2.0, auto-hébergé avec Docker : installation et alternatives.",
    audience: "Développeurs et équipes qui veulent traces et évaluations LLM sur leur matériel et doivent savoir ce que le serveur open source ne fournit pas.",
    readTime: "6 min de lecture",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Avis sur Opik",
    targetKeywords: [
      "avis opik",
      "opik auto-hébergé",
      "opik ollama",
      "opik authentification",
      "opik vs langfuse",
      "désactiver télémétrie opik"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Selon son README, Opik permet à Claude Code, VS Code Copilot, Codex ou opencode de lire vos traces, noter des sorties et lancer des évaluations depuis le chat, avec une seule commande : `uvx opik mcp configure`.** Cette plateforme Apache 2.0 de Comet pour tracer et évaluer les applications LLM peut être entièrement auto-hébergée avec Docker. En auto-hébergement, il n’y a pas de gestion des utilisateurs : gardez l’accès fermé.",
    quickAnswerTop: {
      fr: {
        question: "Mon agent de code peut-il lire les traces Opik ?",
        answer: "Oui. `uvx opik mcp configure` connecte Claude Code, VS Code Copilot, Codex ou opencode, et la commande gère aussi les installations auto-hébergées.",
        bullets: [
          "Apache 2.0, auto-hébergement gratuit.",
          "Docker Compose en local, Helm en production.",
          "Pas de gestion des utilisateurs en auto-hébergement."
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
        label: "Avant d’installer Opik",
        anchor: "before-you-install"
      },
      {
        label: "Qu’est-ce qu’Opik ?",
        anchor: "what-is-opik"
      },
      {
        label: "Comment l’obtenir",
        anchor: "get-it"
      },
      {
        label: "Installer Opik",
        anchor: "setup"
      },
      {
        label: "Exemples d’utilisation",
        anchor: "usage"
      },
      {
        label: "Fonctions et modèles locaux",
        anchor: "key-features"
      },
      {
        label: "Flux de données et confidentialité",
        anchor: "privacy"
      },
      {
        label: "Erreurs courantes",
        anchor: "common-mistakes"
      },
      {
        label: "Pour qui, et pour qui non",
        anchor: "who-should-use"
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
            text: "Opik est un outil open source qui journalise chaque étape d’une application d’IA, teste ses réponses et aide à améliorer les prompts."
          },
          {
            type: "plain-terms",
            text: "Vous lancez un serveur avec Docker, ajoutez quelques lignes au code et examinez chaque appel dans une page web."
          }
        ],
        items: [
          "Maintenance : la version 2.5.27 est sortie le 31 décembre 2026.",
          "Éditeur : Comet ML, New York.",
          "Éditions : open source gratuite, offre cloud gratuite et formules payantes.",
          "SDK : Python et TypeScript, plus la réception OpenTelemetry."
        ],
        callouts: [
          {
            type: "note",
            text: "Pas d’essai pratique de notre part. Cet avis repose sur la documentation, le dépôt GitHub, les avis de sécurité et les pages de tarifs et de confidentialité de Comet, lus le 1er janvier 2027."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Avant d’installer Opik",
        content: "**Réglez d’abord l’accès, les rapports et les versions.**",
        items: [
          "Pas de gestion des utilisateurs : la [présentation](https://www.comet.com/docs/opik/self-host/overview) le précise pour l’auto-hébergement. Gardez le port sur votre machine ou placez devant votre propre contrôle d’accès.",
          "L’installation locale n’est pas faite pour la production : le [guide](https://www.comet.com/docs/opik/self-host/local_deployment) renvoie vers le chart Helm Kubernetes.",
          "Rapport d’usage quotidien : [activé par défaut](https://github.com/comet-ml/opik/blob/main/apps/opik-documentation/documentation/fern/docs-v2/self-host/configure/anonymous_usage_statistics.mdx), avec des compteurs de traces, jeux de données et clients, sans contenu des traces. Définissez OPIK_USAGE_REPORT_ENABLED=false.",
          "Mettez les SDK à jour : une [alerte de gravité élevée](https://github.com/comet-ml/opik/security/advisories/GHSA-5mc6-2qfj-59cg) indique que des modèles de prompt Jinja2 pouvaient exécuter du code avant le SDK 2.2.123."
        ]
      },
      overview: {
        id: "what-is-opik",
        title: "Qu’est-ce qu’Opik ?",
        content: [
          "**Opik collecte les traces de votre application, transforme les échecs en cas de test et note les nouvelles versions.** Il propose aussi des règles d’évaluation en ligne, la gestion et l’optimisation des prompts.",
          "Le code est sur [comet-ml/opik](https://github.com/comet-ml/opik) sous Apache 2.0. Comet vend le service cloud géré ; cet avis porte sur l’exécution chez soi."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Comment l’obtenir",
        content: [
          "**L’auto-hébergement exige Git, Docker et quelques commandes ; le cloud demande seulement un compte.**"
        ],
        columns: [
          "Option",
          "Comment l’obtenir"
        ],
        rows: [
          {
            Option: "Documentation",
            "Comment l’obtenir": "[comet.com/docs/opik](https://www.comet.com/docs/opik/)"
          },
          {
            Option: "Auto-hébergement (Mac, Linux)",
            "Comment l’obtenir": "git clone https://github.com/comet-ml/opik.git && cd opik && ./opik.sh"
          },
          {
            Option: "Auto-hébergement (Windows)",
            "Comment l’obtenir": "powershell -ExecutionPolicy ByPass -c \".\\opik.ps1\""
          },
          {
            Option: "Code source",
            "Comment l’obtenir": "[GitHub](https://github.com/comet-ml/opik)"
          },
          {
            Option: "Licence",
            "Comment l’obtenir": "Apache 2.0"
          },
          {
            Option: "Politique de confidentialité",
            "Comment l’obtenir": "[Politique de Comet](https://www.comet.com/site/privacy-policy/)"
          }
        ],
        note: "L’interface locale s’ouvre sur localhost:5173. Selon le guide, les données sont dans le dossier `~/opik` et survivent à l’arrêt et au redémarrage."
      },
      setup: {
        id: "setup",
        title: "Installer Opik",
        content: [
          "**L’ordre suit le [guide de déploiement local](https://www.comet.com/docs/opik/self-host/local_deployment).**"
        ],
        numberedItems: [
          "Installez Git, Docker et Docker Compose.",
          "Exécutez `git clone https://github.com/comet-ml/opik.git` puis `cd opik`.",
          "Démarrez avec `./opik.sh`, ou sous Windows `powershell -ExecutionPolicy ByPass -c \".\\opik.ps1\"`.",
          "Vérifiez les conteneurs avec `--verify` et ouvrez http://localhost:5173.",
          "Reliez le SDK Python avec `pip install opik` et `opik configure --use_local`."
        ]
      },
      usage: {
        id: "usage",
        title: "Exemples d’utilisation",
        items: [
          "**Tracer une fonction.** Ajoutez le décorateur de suivi du SDK à une fonction Python ; les appels imbriqués sont aussi enregistrés.",
          "**Interroger votre agent de code.** Après `uvx opik mcp configure` (nécessite [uv](https://docs.astral.sh/uv/)), demandez-lui de lire les traces récentes ou de lancer une évaluation.",
          "**Journaliser des modèles locaux.** Enveloppez le client Python [Ollama](https://www.comet.com/docs/opik/integrations/ollama) pour enregistrer messages, réponse, modèle et jetons."
        ]
      },
      features: {
        id: "key-features",
        title: "Fonctions et modèles locaux",
        items: [
          "Traces des appels LLM, des agents et des pipelines RAG.",
          "Jeux de données, expériences, suites de tests et métriques avec LLM juge.",
          "Bibliothèque de prompts, bac à sable et SDK d’optimisation.",
          "[Intégration Ollama](https://www.comet.com/docs/opik/integrations/ollama) : enveloppez le client Python et messages, réponse, modèle et jetons sont enregistrés.",
          "Garde-fous optionnels, désactivés dans la configuration Compose par défaut, et serveur MCP pour assistants de code."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flux de données et confidentialité",
        content: [
          "**En auto-hébergement, les traces restent dans votre stockage Docker ou Kubernetes.** Le texte part tout de même vers chaque modèle hébergé utilisé par l’application ou comme juge.",
          "Avec le cloud, Comet stocke les traces ; sa [politique](https://www.comet.com/site/privacy-policy/) indique un hébergement aux États-Unis. La [page des tarifs](https://www.comet.com/site/pricing/) annonce 60 jours de conservation pour l’offre cloud gratuite."
        ],
        callouts: [
          {
            type: "note",
            text: "Ces points proviennent des pages de l’éditeur."
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs courantes",
        items: [
          "**Lancer `--clean` pour redémarrer.** Cela supprime tous les volumes de données Opik ; utilisez `--stop` puis relancez le script.",
          "**Utiliser Docker Compose en production.** Le guide renvoie au chart Helm Kubernetes.",
          "**Brancher un serveur auto-hébergé avec les boutons d’installation cloud.** Le README dit qu’ils visent Opik Cloud ; utilisez la commande.",
          "**Garder un ancien SDK.** Passez à la 2.2.123 ou plus à cause de l’avis ci-dessus."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Pour qui, et pour qui non",
        items: [
          "**Adapté :** les développeurs qui veulent traces et évaluations sur leur machine sans licence payante.",
          "**Adapté :** les équipes sous Kubernetes capables d’ajouter leur contrôle d’accès.",
          "**À éviter :** si vous exigez identifiants et rôles sur un serveur auto-hébergé.",
          "**À éviter :** si vous voulez une application à double-clic ; l’auto-hébergement demande Docker."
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
            Application: "[Langfuse](/fr/power-local-llm/langfuse-review)",
            Plateformes: "Auto-hébergé",
            "Prix / licence": "Freemium / cœur MIT",
            "Différence principale": "Centré sur les traces LLM et les prompts"
          },
          {
            Application: "[Agenta](/fr/power-local-llm/agenta-review)",
            Plateformes: "Auto-hébergé, web",
            "Prix / licence": "Freemium / cœur MIT",
            "Différence principale": "Agents et prompts partagés en équipe"
          },
          {
            Application: "[Torrix](/fr/power-local-llm/torrix-review)",
            Plateformes: "Mac, Windows, Linux",
            "Prix / licence": "Freemium / source disponible",
            "Différence principale": "Traces d’agents avec plafonds de dépense"
          }
        ],
        note: "Vérifiez les conditions actuelles de chaque projet."
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "Opik et Comet, est-ce la même chose ?",
            a: "Non. Opik est un produit de Comet ML, qui vend aussi le suivi d’expériences et la surveillance en production."
          },
          {
            q: "Le rapport d’usage contient-il des prompts ?",
            a: "La documentation indique qu’aucune donnée utilisateur n’est envoyée ; le rapport contient des compteurs et un identifiant d’installation aléatoire."
          },
          {
            q: "Peut-on tracer sans Python ?",
            a: "Oui. Il existe un SDK TypeScript, et tout langage doté d’un SDK OpenTelemetry peut envoyer des traces."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Opik réunit de nombreux outils open source de traçage et d’évaluation, avec un chemin documenté du portable à Kubernetes. Faites-le tourner là où vous seul y accédez ou ajoutez un contrôle d’accès, coupez le rapport d’usage si vous n’en voulez pas et tenez serveur et SDK à jour."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Opik documentation](https://www.comet.com/docs/opik/) — présentation du produit",
          "[Self-hosting overview](https://www.comet.com/docs/opik/self-host/overview) — éditions et utilisateurs",
          "[Local deployment](https://www.comet.com/docs/opik/self-host/local_deployment) — installation Docker et limites",
          "[Anonymous usage statistics](https://github.com/comet-ml/opik/blob/main/apps/opik-documentation/documentation/fern/docs-v2/self-host/configure/anonymous_usage_statistics.mdx) — contenu du rapport",
          "[GHSA-5mc6-2qfj-59cg](https://github.com/comet-ml/opik/security/advisories/GHSA-5mc6-2qfj-59cg) — alerte sur les modèles de prompt",
          "[Ollama integration](https://www.comet.com/docs/opik/integrations/ollama) — traçage d’Ollama",
          "[Comet pricing](https://www.comet.com/site/pricing/) — formules et conservation",
          "[Comet privacy policy](https://www.comet.com/site/privacy-policy/) — société et lieu des données",
          "[Opik 2.5.27](https://github.com/comet-ml/opik/releases/tag/2.5.27) — version"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "À lire aussi",
        items: [
          "[Avis sur Langfuse](/fr/power-local-llm/langfuse-review) — observabilité LLM à héberger.",
          "[Avis sur Torrix](/fr/power-local-llm/torrix-review) — traces d’agents et plafonds.",
          "[Annuaire des applications d’IA locale](/fr/directory) — tous les outils d’IA locale."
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
    theme: "Overview & Reference",
    title: "Reseña de Opik: tu agente de código lee tus trazas LLM",
    seoTitle: "Reseña de Opik: tu agente de código lee tus trazas LLM",
    intro: "Opik es la plataforma Apache 2.0 de Comet para trazar, evaluar y mejorar aplicaciones LLM, autoalojada o como servicio en la nube.",
    metaDescription: "Opik conecta Claude Code, VS Code Copilot o Codex con tus trazas LLM con un comando. Apache 2.0, autoalojado con Docker: instalación y alternativas.",
    twitterDescription: "Opik conecta Claude Code, VS Code Copilot o Codex con tus trazas LLM con un comando. Apache 2.0, autoalojado con Docker: instalación y alternativas.",
    audience: "Para desarrolladores y equipos que quieren trazas y evaluaciones LLM en su hardware y necesitan saber qué no incluye el servidor abierto.",
    readTime: "6 min de lectura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Análisis de Opik",
    targetKeywords: [
      "análisis opik",
      "opik autoalojado",
      "opik ollama",
      "opik autenticación",
      "opik vs langfuse",
      "desactivar telemetría opik"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Según su README, Opik permite que Claude Code, VS Code Copilot, Codex u opencode lean tus trazas, puntúen salidas y lancen evaluaciones desde el chat, con un solo comando: `uvx opik mcp configure`.** Es la plataforma Apache 2.0 de Comet para trazar y evaluar aplicaciones LLM, y puedes alojarla entera con Docker. El autoalojamiento no tiene gestión de usuarios, así que mantén cerrado el acceso.",
    quickAnswerTop: {
      es: {
        question: "¿Puede mi agente de código leer las trazas de Opik?",
        answer: "Sí. `uvx opik mcp configure` conecta Claude Code, VS Code Copilot, Codex u opencode, y el comando también sirve para instalaciones autoalojadas.",
        bullets: [
          "Apache 2.0, autoalojamiento gratuito.",
          "Docker Compose en local, Helm en producción.",
          "Autoalojado sin gestión de usuarios."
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
        label: "Antes de instalar Opik",
        anchor: "before-you-install"
      },
      {
        label: "¿Qué es Opik?",
        anchor: "what-is-opik"
      },
      {
        label: "Cómo obtenerlo",
        anchor: "get-it"
      },
      {
        label: "Cómo instalar Opik",
        anchor: "setup"
      },
      {
        label: "Ejemplos de uso",
        anchor: "usage"
      },
      {
        label: "Funciones y modelos locales",
        anchor: "key-features"
      },
      {
        label: "Flujo de datos y privacidad",
        anchor: "privacy"
      },
      {
        label: "Errores frecuentes",
        anchor: "common-mistakes"
      },
      {
        label: "Para quién es y para quién no",
        anchor: "who-should-use"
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
            text: "Opik es una herramienta abierta que registra cada paso de una app de IA, prueba sus respuestas y ayuda a mejorar prompts."
          },
          {
            type: "plain-terms",
            text: "Levantas un servidor con Docker, añades unas líneas a tu código y revisas cada llamada en una página web."
          }
        ],
        items: [
          "Mantenimiento: la versión 2.5.27 salió el 31 de diciembre de 2026.",
          "Fabricante: Comet ML, Nueva York.",
          "Ediciones: código abierto gratis, nivel gratuito en la nube y planes de pago.",
          "SDK: Python y TypeScript, además de ingesta OpenTelemetry."
        ],
        callouts: [
          {
            type: "note",
            text: "Sin pruebas prácticas propias. La reseña se basa en la documentación, el repositorio de GitHub, avisos de seguridad y las páginas de precios y privacidad de Comet, leídas el 1 de enero de 2027."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar Opik",
        content: "**Resuelve primero el acceso, los informes y las versiones.**",
        items: [
          "Sin gestión de usuarios: lo indica la [guía general](https://www.comet.com/docs/opik/self-host/overview) para instalaciones propias. Deja el puerto en tu equipo o pon delante tu propio control de acceso.",
          "La instalación local no es para producción: la [guía](https://www.comet.com/docs/opik/self-host/local_deployment) remite al chart Helm de Kubernetes.",
          "Informe de uso diario: [activado por defecto](https://github.com/comet-ml/opik/blob/main/apps/opik-documentation/documentation/fern/docs-v2/self-host/configure/anonymous_usage_statistics.mdx), con recuentos de trazas, datasets y clientes, sin contenido. Define OPIK_USAGE_REPORT_ENABLED=false.",
          "Actualiza los SDK: un [aviso de gravedad alta](https://github.com/comet-ml/opik/security/advisories/GHSA-5mc6-2qfj-59cg) indica que las plantillas Jinja2 podían ejecutar código antes del SDK 2.2.123."
        ]
      },
      overview: {
        id: "what-is-opik",
        title: "¿Qué es Opik?",
        content: [
          "**Opik recoge trazas de tu aplicación, convierte los fallos en casos de prueba y puntúa las versiones nuevas.** Ofrece además reglas de evaluación en línea, gestión y optimización de prompts.",
          "El código está en [comet-ml/opik](https://github.com/comet-ml/opik) con Apache 2.0. Comet vende el servicio gestionado en la nube; aquí se analiza la instalación propia."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Cómo obtenerlo",
        content: [
          "**Autoalojar exige Git, Docker y unos comandos; para la nube basta una cuenta.**"
        ],
        columns: [
          "Opción",
          "Cómo obtenerlo"
        ],
        rows: [
          {
            "Opción": "Documentación",
            "Cómo obtenerlo": "[comet.com/docs/opik](https://www.comet.com/docs/opik/)"
          },
          {
            "Opción": "Autoalojar (Mac, Linux)",
            "Cómo obtenerlo": "git clone https://github.com/comet-ml/opik.git && cd opik && ./opik.sh"
          },
          {
            "Opción": "Autoalojar (Windows)",
            "Cómo obtenerlo": "powershell -ExecutionPolicy ByPass -c \".\\opik.ps1\""
          },
          {
            "Opción": "Código fuente",
            "Cómo obtenerlo": "[GitHub](https://github.com/comet-ml/opik)"
          },
          {
            "Opción": "Licencia",
            "Cómo obtenerlo": "Apache 2.0"
          },
          {
            "Opción": "Política de privacidad",
            "Cómo obtenerlo": "[Política de Comet](https://www.comet.com/site/privacy-policy/)"
          }
        ],
        note: "La interfaz local se abre en localhost:5173. Según la guía, los datos se guardan en la carpeta `~/opik` y se conservan al parar y reiniciar."
      },
      setup: {
        id: "setup",
        title: "Cómo instalar Opik",
        content: [
          "**El orden sigue la [guía de despliegue local](https://www.comet.com/docs/opik/self-host/local_deployment).**"
        ],
        numberedItems: [
          "Instala Git, Docker y Docker Compose.",
          "Ejecuta `git clone https://github.com/comet-ml/opik.git` y `cd opik`.",
          "Arranca con `./opik.sh` o, en Windows, `powershell -ExecutionPolicy ByPass -c \".\\opik.ps1\"`.",
          "Comprueba los contenedores con `--verify` y abre http://localhost:5173.",
          "Conecta el SDK de Python con `pip install opik` y `opik configure --use_local`."
        ]
      },
      usage: {
        id: "usage",
        title: "Ejemplos de uso",
        items: [
          "**Trazar una función.** Añade el decorador de seguimiento del SDK a una función Python; las llamadas anidadas también se registran.",
          "**Preguntar a tu agente.** Tras `uvx opik mcp configure` (requiere [uv](https://docs.astral.sh/uv/)), pídele leer trazas recientes o lanzar una evaluación.",
          "**Registrar modelos locales.** Envuelve el cliente Python de [Ollama](https://www.comet.com/docs/opik/integrations/ollama) para guardar mensajes, respuesta, modelo y tokens."
        ]
      },
      features: {
        id: "key-features",
        title: "Funciones y modelos locales",
        items: [
          "Trazas de llamadas LLM, agentes y canalizaciones RAG.",
          "Datasets, experimentos, baterías de pruebas y métricas con LLM juez.",
          "Biblioteca de prompts, playground y SDK de optimización.",
          "[Integración con Ollama](https://www.comet.com/docs/opik/integrations/ollama): envuelve el cliente de Python y se registran mensajes, respuesta, modelo y tokens.",
          "Barreras de seguridad opcionales, apagadas en el Compose por defecto, y un servidor MCP para asistentes de código."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flujo de datos y privacidad",
        content: [
          "**Al autoalojar, las trazas quedan en tu almacenamiento Docker o Kubernetes.** El texto sigue yendo a cualquier modelo alojado que uses en la app o como juez.",
          "En la nube, Comet guarda las trazas; su [política](https://www.comet.com/site/privacy-policy/) dice que los servicios se alojan en Estados Unidos. La [página de precios](https://www.comet.com/site/pricing/) indica 60 días de retención en el nivel gratuito."
        ],
        callouts: [
          {
            type: "note",
            text: "Estos puntos proceden de las páginas del fabricante."
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores frecuentes",
        items: [
          "**Usar `--clean` para reiniciar.** Borra todos los volúmenes de datos de Opik; usa `--stop` y vuelve a lanzar el script.",
          "**Usar Docker Compose en producción.** La guía remite al chart de Helm para Kubernetes.",
          "**Conectar un servidor propio con los botones de instalación de la nube.** El README dice que apuntan a Opik Cloud; usa el comando.",
          "**Mantener un SDK antiguo.** Actualiza a 2.2.123 o posterior por el aviso anterior."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quién es y para quién no",
        items: [
          "**Encaja:** desarrolladores que quieren trazas y evaluaciones en su equipo sin pagar licencia.",
          "**Encaja:** equipos con Kubernetes que puedan añadir su control de acceso.",
          "**No encaja:** quien necesite inicios de sesión y roles en un servidor propio.",
          "**No encaja:** quien quiera una app de doble clic; autoalojar requiere Docker."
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
          "Diferencia principal"
        ],
        rows: [
          {
            "Aplicación": "[Langfuse](/es/power-local-llm/langfuse-review)",
            Plataformas: "Autoalojado",
            "Precio / licencia": "Freemium / núcleo MIT",
            "Diferencia principal": "Centrado en trazas LLM y prompts"
          },
          {
            "Aplicación": "[Agenta](/es/power-local-llm/agenta-review)",
            Plataformas: "Autoalojado, web",
            "Precio / licencia": "Freemium / núcleo MIT",
            "Diferencia principal": "Agentes y prompts compartidos en equipo"
          },
          {
            "Aplicación": "[Torrix](/es/power-local-llm/torrix-review)",
            Plataformas: "Mac, Windows, Linux",
            "Precio / licencia": "Freemium / código visible",
            "Diferencia principal": "Trazas de agentes con topes de gasto"
          }
        ],
        note: "Consulta las condiciones actuales de cada proyecto."
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Opik es lo mismo que Comet?",
            a: "No. Opik es un producto de Comet ML, que también vende seguimiento de experimentos y monitorización en producción."
          },
          {
            q: "¿El informe de uso contiene prompts?",
            a: "La documentación dice que no se envían datos de usuario; contiene recuentos y un identificador aleatorio de la instalación."
          },
          {
            q: "¿Se puede trazar sin Python?",
            a: "Sí. Hay SDK de TypeScript y cualquier lenguaje con SDK de OpenTelemetry puede enviar trazas."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "Opik ofrece un conjunto abierto y amplio de trazado y evaluación, con un camino documentado del portátil a Kubernetes. Ejecútalo donde solo tú llegues o añade control de acceso, apaga el informe de uso si no lo quieres y mantén servidor y SDK al día."
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[Opik documentation](https://www.comet.com/docs/opik/) — visión del producto",
          "[Self-hosting overview](https://www.comet.com/docs/opik/self-host/overview) — ediciones y usuarios",
          "[Local deployment](https://www.comet.com/docs/opik/self-host/local_deployment) — instalación con Docker y límites",
          "[Anonymous usage statistics](https://github.com/comet-ml/opik/blob/main/apps/opik-documentation/documentation/fern/docs-v2/self-host/configure/anonymous_usage_statistics.mdx) — contenido del informe",
          "[GHSA-5mc6-2qfj-59cg](https://github.com/comet-ml/opik/security/advisories/GHSA-5mc6-2qfj-59cg) — aviso sobre plantillas",
          "[Ollama integration](https://www.comet.com/docs/opik/integrations/ollama) — trazado de Ollama",
          "[Comet pricing](https://www.comet.com/site/pricing/) — planes y retención",
          "[Comet privacy policy](https://www.comet.com/site/privacy-policy/) — empresa y ubicación de datos",
          "[Opik 2.5.27](https://github.com/comet-ml/opik/releases/tag/2.5.27) — versión"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Análisis de Langfuse](/es/power-local-llm/langfuse-review) — observabilidad LLM autoalojada.",
          "[Análisis de Torrix](/es/power-local-llm/torrix-review) — trazas de agentes y topes de gasto.",
          "[Directorio de apps de IA local](/es/directory) — todas las herramientas de IA local."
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
    theme: "Overview & Reference",
    title: "Análise do Opik: seu agente de código lê seus traces de LLM",
    seoTitle: "Análise do Opik: seu agente de código lê seus traces de LLM",
    intro: "O Opik é a plataforma Apache 2.0 da Comet para rastrear, avaliar e melhorar aplicações de LLM, auto-hospedada ou como serviço na nuvem.",
    metaDescription: "O Opik liga Claude Code, VS Code Copilot ou Codex aos seus traces de LLM com um comando. Apache 2.0, auto-hospedado com Docker: instalação e alternativas.",
    twitterDescription: "O Opik liga Claude Code, VS Code Copilot ou Codex aos seus traces de LLM com um comando. Apache 2.0, auto-hospedado com Docker: instalação e alternativas.",
    audience: "Para desenvolvedores e equipes que querem rastros e avaliações de LLM no próprio hardware e precisam saber o que o servidor aberto não inclui.",
    readTime: "6 min de leitura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Análise do Opik",
    targetKeywords: [
      "análise opik",
      "opik self hosted",
      "opik ollama",
      "opik autenticação",
      "opik vs langfuse",
      "desativar telemetria opik"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Segundo o README, o Opik permite que Claude Code, VS Code Copilot, Codex ou opencode leiam seus traces, pontuem saídas e executem avaliações pelo chat, com um único comando: `uvx opik mcp configure`.** É a plataforma Apache 2.0 da Comet para rastrear e avaliar aplicações de LLM, e dá para hospedá-la inteira com Docker. A versão auto-hospedada não tem gestão de usuários, então mantenha o acesso fechado.",
    quickAnswerTop: {
      pt: {
        question: "Meu agente de código pode ler os traces do Opik?",
        answer: "Sim. `uvx opik mcp configure` conecta Claude Code, VS Code Copilot, Codex ou opencode, e o comando também atende instalações auto-hospedadas.",
        bullets: [
          "Apache 2.0, auto-hospedagem gratuita.",
          "Docker Compose local, Helm em produção.",
          "Sem gestão de usuários na versão auto-hospedada."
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
        label: "Antes de instalar o Opik",
        anchor: "before-you-install"
      },
      {
        label: "O que é o Opik?",
        anchor: "what-is-opik"
      },
      {
        label: "Como obter",
        anchor: "get-it"
      },
      {
        label: "Como instalar o Opik",
        anchor: "setup"
      },
      {
        label: "Exemplos de uso",
        anchor: "usage"
      },
      {
        label: "Recursos e modelos locais",
        anchor: "key-features"
      },
      {
        label: "Fluxo de dados e privacidade",
        anchor: "privacy"
      },
      {
        label: "Erros comuns",
        anchor: "common-mistakes"
      },
      {
        label: "Para quem serve e para quem não",
        anchor: "who-should-use"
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
            text: "O Opik é uma ferramenta aberta que registra cada etapa de um app de IA, testa as respostas e ajuda a melhorar prompts."
          },
          {
            type: "plain-terms",
            text: "Você sobe um servidor com Docker, acrescenta algumas linhas ao código e analisa cada chamada em uma página web."
          }
        ],
        items: [
          "Manutenção: a versão 2.5.27 saiu em 31 de dezembro de 2026.",
          "Fabricante: Comet ML, Nova York.",
          "Edições: código aberto grátis, nível gratuito em nuvem e planos pagos.",
          "SDKs: Python e TypeScript, além de ingestão OpenTelemetry."
        ],
        callouts: [
          {
            type: "note",
            text: "Não foi usado na prática por nós. A análise se baseia na documentação, no repositório do GitHub, em avisos de segurança e nas páginas de preços e privacidade da Comet, lidos em 1º de janeiro de 2027."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar o Opik",
        content: "**Resolva primeiro acesso, relatórios e versões.**",
        items: [
          "Sem gestão de usuários: a [visão geral](https://www.comet.com/docs/opik/self-host/overview) informa isso para instalações próprias. Mantenha a porta na sua máquina ou coloque seu próprio controle de acesso na frente.",
          "A instalação local não é para produção: o [guia](https://www.comet.com/docs/opik/self-host/local_deployment) indica o chart Helm do Kubernetes.",
          "Relatório diário de uso: [ligado por padrão](https://github.com/comet-ml/opik/blob/main/apps/opik-documentation/documentation/fern/docs-v2/self-host/configure/anonymous_usage_statistics.mdx), com contagens de rastros, datasets e clientes, sem conteúdo. Defina OPIK_USAGE_REPORT_ENABLED=false.",
          "Atualize os SDKs: um [aviso de gravidade alta](https://github.com/comet-ml/opik/security/advisories/GHSA-5mc6-2qfj-59cg) diz que modelos de prompt Jinja2 podiam executar código antes do SDK 2.2.123."
        ]
      },
      overview: {
        id: "what-is-opik",
        title: "O que é o Opik?",
        content: [
          "**O Opik coleta rastros da aplicação, transforma falhas em casos de teste e pontua novas versões.** Também oferece regras de avaliação online, gestão e otimização de prompts.",
          "O código está em [comet-ml/opik](https://github.com/comet-ml/opik) sob Apache 2.0. A Comet vende o serviço gerenciado em nuvem; esta análise trata da instalação própria."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Como obter",
        content: [
          "**Hospedar por conta própria exige Git, Docker e alguns comandos; na nuvem basta uma conta.**"
        ],
        columns: [
          "Opção",
          "Como obter"
        ],
        rows: [
          {
            "Opção": "Documentação",
            "Como obter": "[comet.com/docs/opik](https://www.comet.com/docs/opik/)"
          },
          {
            "Opção": "Auto-hospedar (Mac, Linux)",
            "Como obter": "git clone https://github.com/comet-ml/opik.git && cd opik && ./opik.sh"
          },
          {
            "Opção": "Auto-hospedar (Windows)",
            "Como obter": "powershell -ExecutionPolicy ByPass -c \".\\opik.ps1\""
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[GitHub](https://github.com/comet-ml/opik)"
          },
          {
            "Opção": "Licença",
            "Como obter": "Apache 2.0"
          },
          {
            "Opção": "Política de privacidade",
            "Como obter": "[Política da Comet](https://www.comet.com/site/privacy-policy/)"
          }
        ],
        note: "A interface local abre em localhost:5173. Segundo o guia, os dados ficam na pasta `~/opik` e sobrevivem à parada e ao reinício."
      },
      setup: {
        id: "setup",
        title: "Como instalar o Opik",
        content: [
          "**A ordem segue o [guia de implantação local](https://www.comet.com/docs/opik/self-host/local_deployment).**"
        ],
        numberedItems: [
          "Instale Git, Docker e Docker Compose.",
          "Execute `git clone https://github.com/comet-ml/opik.git` e `cd opik`.",
          "Inicie com `./opik.sh` ou, no Windows, `powershell -ExecutionPolicy ByPass -c \".\\opik.ps1\"`.",
          "Verifique os contêineres com `--verify` e abra http://localhost:5173.",
          "Conecte o SDK Python com `pip install opik` e `opik configure --use_local`."
        ]
      },
      usage: {
        id: "usage",
        title: "Exemplos de uso",
        items: [
          "**Rastrear uma função.** Adicione o decorador de rastreamento do SDK a uma função Python; chamadas aninhadas também são registradas.",
          "**Perguntar ao agente.** Depois de `uvx opik mcp configure` (requer [uv](https://docs.astral.sh/uv/)), peça para ler traces recentes ou rodar uma avaliação.",
          "**Registrar modelos locais.** Envolva o cliente Python do [Ollama](https://www.comet.com/docs/opik/integrations/ollama) para gravar mensagens, resposta, modelo e tokens."
        ]
      },
      features: {
        id: "key-features",
        title: "Recursos e modelos locais",
        items: [
          "Rastros de chamadas de LLM, agentes e pipelines RAG.",
          "Datasets, experimentos, suítes de teste e métricas com LLM juiz.",
          "Biblioteca de prompts, playground e SDK de otimização.",
          "[Integração com Ollama](https://www.comet.com/docs/opik/integrations/ollama): envolva o cliente Python e mensagens, resposta, modelo e tokens são registrados.",
          "Guardrails opcionais, desligados no Compose padrão, e um servidor MCP para assistentes de código."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Fluxo de dados e privacidade",
        content: [
          "**Na auto-hospedagem, os rastros ficam no seu armazenamento Docker ou Kubernetes.** O texto ainda vai para qualquer modelo hospedado usado no app ou como juiz.",
          "Na nuvem, a Comet guarda os rastros; a [política](https://www.comet.com/site/privacy-policy/) diz que os serviços são hospedados nos Estados Unidos. A [página de preços](https://www.comet.com/site/pricing/) indica 60 dias de retenção no nível gratuito."
        ],
        callouts: [
          {
            type: "note",
            text: "Estes pontos vêm das páginas do fabricante."
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        items: [
          "**Usar `--clean` para reiniciar.** Ele remove todos os volumes de dados do Opik; use `--stop` e rode o script de novo.",
          "**Usar Docker Compose em produção.** O guia indica o chart Helm para Kubernetes.",
          "**Ligar um servidor próprio pelos botões de instalação da nuvem.** O README diz que eles apontam para o Opik Cloud; use o comando.",
          "**Manter um SDK antigo.** Atualize para 2.2.123 ou mais novo por causa do aviso acima."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quem serve e para quem não",
        items: [
          "**Serve:** desenvolvedores que querem rastros e avaliações na própria máquina sem pagar licença.",
          "**Serve:** equipes com Kubernetes que possam adicionar controle de acesso.",
          "**Não serve:** quem precisa de login e perfis em servidor próprio.",
          "**Não serve:** quem quer app de duplo clique; a auto-hospedagem exige Docker."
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
            Aplicativo: "[Langfuse](/pt/power-local-llm/langfuse-review)",
            Plataformas: "Auto-hospedado",
            "Preço / licença": "Freemium / núcleo MIT",
            "Principal diferença": "Voltado a rastros de LLM e prompts"
          },
          {
            Aplicativo: "[Agenta](/pt/power-local-llm/agenta-review)",
            Plataformas: "Auto-hospedado, web",
            "Preço / licença": "Freemium / núcleo MIT",
            "Principal diferença": "Agentes e prompts compartilhados em equipe"
          },
          {
            Aplicativo: "[Torrix](/pt/power-local-llm/torrix-review)",
            Plataformas: "Mac, Windows, Linux",
            "Preço / licença": "Freemium / código visível",
            "Principal diferença": "Rastros de agentes com limite de gasto"
          }
        ],
        note: "Confira os termos atuais de cada projeto."
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "Opik é a mesma coisa que Comet?",
            a: "Não. O Opik é um produto da Comet ML, que também vende rastreamento de experimentos e monitoramento em produção."
          },
          {
            q: "O relatório de uso contém prompts?",
            a: "A documentação diz que nenhum dado de usuário é enviado; há contagens e um ID aleatório da instalação."
          },
          {
            q: "Dá para rastrear sem Python?",
            a: "Sim. Há SDK em TypeScript, e qualquer linguagem com SDK OpenTelemetry pode enviar rastros."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: "O Opik reúne um conjunto aberto e amplo de rastreamento e avaliação, com caminho documentado do notebook ao Kubernetes. Rode onde só você acessa ou adicione controle de acesso, desligue o relatório de uso se não o quiser e mantenha servidor e SDKs atualizados."
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[Opik documentation](https://www.comet.com/docs/opik/) — visão do produto",
          "[Self-hosting overview](https://www.comet.com/docs/opik/self-host/overview) — edições e usuários",
          "[Local deployment](https://www.comet.com/docs/opik/self-host/local_deployment) — instalação com Docker e limites",
          "[Anonymous usage statistics](https://github.com/comet-ml/opik/blob/main/apps/opik-documentation/documentation/fern/docs-v2/self-host/configure/anonymous_usage_statistics.mdx) — conteúdo do relatório",
          "[GHSA-5mc6-2qfj-59cg](https://github.com/comet-ml/opik/security/advisories/GHSA-5mc6-2qfj-59cg) — aviso sobre modelos de prompt",
          "[Ollama integration](https://www.comet.com/docs/opik/integrations/ollama) — rastreamento do Ollama",
          "[Comet pricing](https://www.comet.com/site/pricing/) — planos e retenção",
          "[Comet privacy policy](https://www.comet.com/site/privacy-policy/) — empresa e local dos dados",
          "[Opik 2.5.27](https://github.com/comet-ml/opik/releases/tag/2.5.27) — versão"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leitura relacionada",
        items: [
          "[Análise do Langfuse](/pt/power-local-llm/langfuse-review) — observabilidade de LLM auto-hospedada.",
          "[Análise do Torrix](/pt/power-local-llm/torrix-review) — rastros de agentes e limites de gasto.",
          "[Diretório de apps de IA local](/pt/directory) — todas as ferramentas de IA local."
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
    theme: "Overview & Reference",
    title: "Opikレビュー：コーディングエージェントにLLMトレースを読ませる",
    seoTitle: "Opikレビュー：コーディングエージェントにLLMトレースを読ませる",
    intro: "Opikは、LLMアプリを追跡・評価・改善するCometのApache 2.0プラットフォームで、自社ホストでもクラウドでも使えます。",
    metaDescription: "OpikはコマンドひとつでClaude CodeやCodexをLLMトレースにつなぎます。Apache 2.0でDocker自社ホストが可能。導入と代替候補を解説。",
    twitterDescription: "OpikはコマンドひとつでClaude CodeやCodexをLLMトレースにつなぎます。Apache 2.0でDocker自社ホストが可能。導入と代替候補を解説。",
    audience: "自分の機器でLLMのトレースと評価を行いたい開発者やチームで、オープンソース版にないものを知りたい人向けです。",
    readTime: "6分で読める",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Opikレビュー",
    targetKeywords: [
      "opik レビュー",
      "opik セルフホスト",
      "opik ollama",
      "opik 認証",
      "opik langfuse 比較",
      "opik テレメトリ 無効化"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**READMEによると、OpikはClaude Code、VS Code Copilot、Codex、opencodeがトレースを読み、出力を採点し、チャットから評価を実行できるようにします。設定は`uvx opik mcp configure`のひとつだけです。** LLMアプリの追跡と評価を行うCometのApache 2.0プラットフォームで、全体をDockerで自社ホストできます。自社ホスト版にはユーザー管理がないため、アクセスは閉じておきます。",
    quickAnswerTop: {
      ja: {
        question: "コーディングエージェントはOpikのトレースを読めますか？",
        answer: "はい。`uvx opik mcp configure`でClaude Code、VS Code Copilot、Codex、opencodeを接続でき、自社ホストにも対応します。",
        bullets: [
          "Apache 2.0で自社ホストは無料。",
          "ローカルはDocker Compose、本番はHelm。",
          "自社ホスト版にユーザー管理はありません。"
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "クイック回答",
        anchor: "quick-answer"
      },
      {
        label: "Opikを入れる前に",
        anchor: "before-you-install"
      },
      {
        label: "Opikとは",
        anchor: "what-is-opik"
      },
      {
        label: "入手方法",
        anchor: "get-it"
      },
      {
        label: "Opikの導入手順",
        anchor: "setup"
      },
      {
        label: "使い方の例",
        anchor: "usage"
      },
      {
        label: "機能とローカルモデル",
        anchor: "key-features"
      },
      {
        label: "データの流れとプライバシー",
        anchor: "privacy"
      },
      {
        label: "よくある失敗",
        anchor: "common-mistakes"
      },
      {
        label: "向いている人・向かない人",
        anchor: "who-should-use"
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
        label: "参考資料",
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
            text: "Opikは、AIアプリの各処理を記録し、回答を検査してプロンプト改善を助けるオープンソースツールです。"
          },
          {
            type: "plain-terms",
            text: "Dockerでサーバーを起動し、コードに数行足して、呼び出しをWeb画面で確認します。"
          }
        ],
        items: [
          "保守状況：バージョン2.5.27は2026年12月31日に公開されました。",
          "開発元：Comet ML（ニューヨーク）。",
          "提供形態：無料のオープンソース、無料クラウド枠、有料プラン。",
          "SDK：PythonとTypeScript、OpenTelemetryの受信にも対応。"
        ],
        callouts: [
          {
            type: "note",
            text: "実機では使用していません。ドキュメント、GitHubリポジトリ、セキュリティ勧告、Cometの料金・プライバシーページを2027年1月1日に確認してまとめています。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Opikを入れる前に",
        content: "**まずアクセス、レポート、バージョンを確認してください。**",
        items: [
          "ユーザー管理なし：[概要](https://www.comet.com/docs/opik/self-host/overview)がセルフホストについて明記しています。ポートは自分のマシン内にとどめるか、手前に独自のアクセス制御を置いてください。",
          "ローカル構成は本番向けではありません：[手順書](https://www.comet.com/docs/opik/self-host/local_deployment)は本番にKubernetesのHelmチャートを案内しています。",
          "日次の利用状況レポート：[既定で有効](https://github.com/comet-ml/opik/blob/main/apps/opik-documentation/documentation/fern/docs-v2/self-host/configure/anonymous_usage_statistics.mdx)で、トレースやデータセット、クライアントの件数を送り、内容は含みません。OPIK_USAGE_REPORT_ENABLED=falseで停止します。",
          "SDKを更新：[深刻度の高い勧告](https://github.com/comet-ml/opik/security/advisories/GHSA-5mc6-2qfj-59cg)は、SDK 2.2.123より前ではJinja2テンプレートがコードを実行し得たとしています。"
        ]
      },
      overview: {
        id: "what-is-opik",
        title: "Opikとは",
        content: [
          "**Opikはアプリのトレースを集め、失敗をテストケースに変え、新しい版を採点します。** オンライン評価ルール、プロンプト管理と最適化もあります。",
          "コードはApache 2.0で[comet-ml/opik](https://github.com/comet-ml/opik)にあります。Cometはマネージドのクラウドを販売していますが、本記事は自前運用を扱います。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "入手方法",
        content: [
          "**自前運用にはGit、Docker、数個のコマンドが必要で、クラウドはアカウントだけで使えます。**"
        ],
        columns: [
          "項目",
          "入手方法"
        ],
        rows: [
          {
            "項目": "ドキュメント",
            "入手方法": "[comet.com/docs/opik](https://www.comet.com/docs/opik/)"
          },
          {
            "項目": "セルフホスト（Mac、Linux）",
            "入手方法": "git clone https://github.com/comet-ml/opik.git && cd opik && ./opik.sh"
          },
          {
            "項目": "セルフホスト（Windows）",
            "入手方法": "powershell -ExecutionPolicy ByPass -c \".\\opik.ps1\""
          },
          {
            "項目": "ソースコード",
            "入手方法": "[GitHub](https://github.com/comet-ml/opik)"
          },
          {
            "項目": "ライセンス",
            "入手方法": "Apache 2.0"
          },
          {
            "項目": "プライバシーポリシー",
            "入手方法": "[Cometのポリシー](https://www.comet.com/site/privacy-policy/)"
          }
        ],
        note: "ローカルのWeb画面はlocalhost:5173で開きます。ガイドによると、データは`~/opik`ディレクトリに保存され、停止や再起動をしても残ります。"
      },
      setup: {
        id: "setup",
        title: "Opikの導入手順",
        content: [
          "**順序は[ローカル導入ガイド](https://www.comet.com/docs/opik/self-host/local_deployment)に沿っています。**"
        ],
        numberedItems: [
          "Git、Docker、Docker Composeをインストールします。",
          "`git clone https://github.com/comet-ml/opik.git`と`cd opik`を実行します。",
          "`./opik.sh`で起動します。Windowsでは`powershell -ExecutionPolicy ByPass -c \".\\opik.ps1\"`です。",
          "`--verify`でコンテナを確認し、http://localhost:5173 を開きます。",
          "`pip install opik`と`opik configure --use_local`でPython SDKを接続します。"
        ]
      },
      usage: {
        id: "usage",
        title: "使い方の例",
        items: [
          "**関数を追跡する。** SDKの追跡デコレータをPython関数に付けると、入れ子の呼び出しも記録されます。",
          "**コーディングエージェントに尋ねる。** `uvx opik mcp configure`（[uv](https://docs.astral.sh/uv/)が必要）の後、最近のトレースの確認や評価の実行を頼みます。",
          "**ローカルモデルを記録する。** [Ollama](https://www.comet.com/docs/opik/integrations/ollama)のPythonクライアントをラップすると、メッセージ、応答、モデル、トークンが記録されます。"
        ]
      },
      features: {
        id: "key-features",
        title: "機能とローカルモデル",
        items: [
          "LLM呼び出し、エージェント、RAGのトレース。",
          "データセット、実験、テストスイート、LLM評価者による指標。",
          "プロンプトライブラリ、プレイグラウンド、最適化SDK。",
          "[Ollama連携](https://www.comet.com/docs/opik/integrations/ollama)：Pythonクライアントを包むと、メッセージ、応答、モデル、トークン数が記録されます。",
          "任意のガードレール（標準のCompose構成では無効）と、コーディング支援向けMCPサーバー。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "データの流れとプライバシー",
        content: [
          "**自前運用ではトレースは自分のDockerやKubernetesのストレージに残ります。** アプリや評価役でクラウドのモデルを使う場合、テキストは送信されます。",
          "クラウド版ではCometがトレースを保存し、[プライバシーポリシー](https://www.comet.com/site/privacy-policy/)はサービスを米国でホストすると記しています。[料金ページ](https://www.comet.com/site/pricing/)では無料クラウド枠の保存期間は60日です。"
        ],
        callouts: [
          {
            type: "note",
            text: "これらは提供元のページに基づきます。"
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくある失敗",
        items: [
          "**再起動のつもりで`--clean`を使う。** Opikのデータボリュームがすべて削除されます。`--stop`して再度スクリプトを実行します。",
          "**Docker Compose構成を本番で使う。** ガイドはKubernetesのHelmチャートを案内しています。",
          "**自社ホストをクラウド用のインストールボタンでつなぐ。** READMEによるとOpik Cloud向けです。コマンドを使います。",
          "**古いSDKを使い続ける。** 上記の勧告があるため2.2.123以降に更新します。"
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "向いている人・向かない人",
        items: [
          "**向いている：** ライセンス料なしで自分のマシンにトレースと評価を置きたい開発者。",
          "**向いている：** Kubernetesを運用し、アクセス制御を追加できるチーム。",
          "**向かない：** 自前サーバーでログインと権限管理が必要な場合。",
          "**向かない：** ダブルクリックのアプリを望む人。自前運用にはDockerが必要です。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "競合と代替ツール",
        columns: [
          "アプリ",
          "対応環境",
          "価格 / ライセンス",
          "主な違い"
        ],
        rows: [
          {
            "アプリ": "[Langfuse](/ja/power-local-llm/langfuse-review)",
            "対応環境": "セルフホスト",
            "価格 / ライセンス": "フリーミアム / MITコア",
            "主な違い": "LLMのトレースとプロンプトが中心"
          },
          {
            "アプリ": "[Agenta](/ja/power-local-llm/agenta-review)",
            "対応環境": "セルフホスト、Web",
            "価格 / ライセンス": "フリーミアム / MITコア",
            "主な違い": "チームで共有するエージェントとプロンプト"
          },
          {
            "アプリ": "[Torrix](/ja/power-local-llm/torrix-review)",
            "対応環境": "Mac, Windows, Linux",
            "価格 / ライセンス": "フリーミアム / ソース公開型",
            "主な違い": "支出上限付きのエージェント追跡"
          }
        ],
        note: "各プロジェクトの最新の条件を確認してください。"
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "OpikとCometは同じですか？",
            a: "違います。OpikはComet MLの製品の1つで、同社は実験管理や本番監視も販売しています。"
          },
          {
            q: "利用状況レポートにプロンプトは含まれますか？",
            a: "ドキュメントは利用者のデータを送らないとしています。件数とランダムなインストールIDが含まれます。"
          },
          {
            q: "Python以外でもトレースできますか？",
            a: "はい。TypeScript SDKがあり、OpenTelemetry SDKを持つ言語なら送信できます。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "結論",
        content: "Opikはトレースと評価の幅広いオープンソース機能を備え、ノートPCからKubernetesへの道筋も文書化されています。自分だけが届く場所で動かすかアクセス制御を追加し、不要ならレポートを停止し、サーバーとSDKを最新に保ってください。"
      },
      sources: {
        id: "sources",
        title: "参考資料",
        items: [
          "[Opik documentation](https://www.comet.com/docs/opik/) — 製品概要",
          "[Self-hosting overview](https://www.comet.com/docs/opik/self-host/overview) — 提供形態とユーザー管理",
          "[Local deployment](https://www.comet.com/docs/opik/self-host/local_deployment) — Docker構成と制限",
          "[Anonymous usage statistics](https://github.com/comet-ml/opik/blob/main/apps/opik-documentation/documentation/fern/docs-v2/self-host/configure/anonymous_usage_statistics.mdx) — レポートの内容",
          "[GHSA-5mc6-2qfj-59cg](https://github.com/comet-ml/opik/security/advisories/GHSA-5mc6-2qfj-59cg) — テンプレートの勧告",
          "[Ollama integration](https://www.comet.com/docs/opik/integrations/ollama) — Ollamaのトレース",
          "[Comet pricing](https://www.comet.com/site/pricing/) — プランと保存期間",
          "[Comet privacy policy](https://www.comet.com/site/privacy-policy/) — 会社とデータの所在",
          "[Opik 2.5.27](https://github.com/comet-ml/opik/releases/tag/2.5.27) — リリース"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[Langfuseレビュー](/ja/power-local-llm/langfuse-review) — セルフホストできるLLM可観測性。",
          "[Torrixレビュー](/ja/power-local-llm/torrix-review) — エージェント追跡と支出上限。",
          "[ローカルAIアプリ一覧](/ja/directory) — ローカルAIツールの総合カタログ。"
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
    theme: "Overview & Reference",
    title: "Opik 评测：让编程代理读取你的 LLM 追踪记录",
    seoTitle: "Opik 评测：让编程代理读取你的 LLM 追踪记录",
    intro: "Opik 是 Comet 推出的 Apache 2.0 平台，用于追踪、评估和改进 LLM 应用，可自托管或使用云服务。",
    metaDescription: "Opik 用一条命令把 Claude Code、VS Code Copilot 或 Codex 接到你的 LLM 追踪记录上。Apache 2.0，可用 Docker 自托管：安装、用法与替代方案。",
    twitterDescription: "Opik 用一条命令把 Claude Code、VS Code Copilot 或 Codex 接到你的 LLM 追踪记录上。Apache 2.0，可用 Docker 自托管：安装、用法与替代方案。",
    audience: "适合想在自有硬件上做 LLM 追踪与评估、并需要了解开源服务器缺少什么的开发者和团队。",
    readTime: "阅读约6分钟",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Opik 评测",
    targetKeywords: [
      "opik 评测",
      "opik 自托管",
      "opik ollama",
      "opik 认证",
      "opik langfuse 对比",
      "关闭 opik 遥测"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**据其 README，Opik 让 Claude Code、VS Code Copilot、Codex 或 opencode 读取追踪记录、为输出打分并在对话中运行评估，只需一条命令：`uvx opik mcp configure`。** 它是 Comet 推出的 Apache 2.0 平台，用于追踪和评估 LLM 应用，可完全用 Docker 自托管。自托管版没有用户管理，请不要向外开放访问。",
    quickAnswerTop: {
      zh: {
        question: "编程代理能读取 Opik 的追踪记录吗？",
        answer: "可以。`uvx opik mcp configure` 可连接 Claude Code、VS Code Copilot、Codex 或 opencode，该命令也支持自托管。",
        bullets: [
          "Apache 2.0，自托管免费。",
          "本地用 Docker Compose，生产用 Helm。",
          "自托管版没有用户管理。"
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
        label: "安装 Opik 之前",
        anchor: "before-you-install"
      },
      {
        label: "Opik 是什么？",
        anchor: "what-is-opik"
      },
      {
        label: "获取方式",
        anchor: "get-it"
      },
      {
        label: "如何安装和设置 Opik",
        anchor: "setup"
      },
      {
        label: "使用示例",
        anchor: "usage"
      },
      {
        label: "功能与本地模型",
        anchor: "key-features"
      },
      {
        label: "数据流向与隐私",
        anchor: "privacy"
      },
      {
        label: "常见错误",
        anchor: "common-mistakes"
      },
      {
        label: "适合与不适合的人群",
        anchor: "who-should-use"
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
        label: "参考来源",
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
            text: "Opik 是开源工具，记录 AI 应用的每一步、检验回答并帮助改进提示词。"
          },
          {
            type: "plain-terms",
            text: "用 Docker 启动服务器，在代码里加几行，即可在网页中查看每次调用。"
          }
        ],
        items: [
          "维护情况：2.5.27 版于 2026 年 12 月 31 日发布。",
          "开发商：Comet ML（纽约）。",
          "版本：免费开源版、免费云层级和付费套餐。",
          "SDK：Python 和 TypeScript，并支持接收 OpenTelemetry。"
        ],
        callouts: [
          {
            type: "note",
            text: "我们未实际上手使用。本文依据文档、GitHub 代码库、安全公告以及 Comet 的价格和隐私页面（2027 年 1 月 1 日查阅）。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "安装 Opik 之前",
        content: "**先确认访问、上报和版本问题。**",
        items: [
          "没有用户管理：[概览](https://www.comet.com/docs/opik/self-host/overview)对自托管版有明确说明。请让端口仅限本机，或在前面加上自己的访问控制。",
          "本地安装不适合生产：[部署指南](https://www.comet.com/docs/opik/self-host/local_deployment)建议生产环境使用 Kubernetes Helm chart。",
          "每日使用情况上报：[默认开启](https://github.com/comet-ml/opik/blob/main/apps/opik-documentation/documentation/fern/docs-v2/self-host/configure/anonymous_usage_statistics.mdx)，发送追踪、数据集和客户端数量，不含内容。设置 OPIK_USAGE_REPORT_ENABLED=false 关闭。",
          "更新 SDK：一份[高危公告](https://github.com/comet-ml/opik/security/advisories/GHSA-5mc6-2qfj-59cg)称，SDK 2.2.123 之前的 Jinja2 提示词模板可能执行代码。"
        ]
      },
      overview: {
        id: "what-is-opik",
        title: "Opik 是什么？",
        content: [
          "**Opik 收集应用的追踪数据，把失败转为测试用例，并对新版本评分。** 还提供在线评估规则、提示词管理与优化。",
          "源代码以 Apache 2.0 发布在 [comet-ml/opik](https://github.com/comet-ml/opik)。Comet 出售托管云服务，本文关注自行运行。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "获取方式",
        content: [
          "**自托管需要 Git、Docker 和几条终端命令，云版本只需账户。**"
        ],
        columns: [
          "项目",
          "获取方式"
        ],
        rows: [
          {
            "项目": "文档",
            "获取方式": "[comet.com/docs/opik](https://www.comet.com/docs/opik/)"
          },
          {
            "项目": "自托管（Mac、Linux）",
            "获取方式": "git clone https://github.com/comet-ml/opik.git && cd opik && ./opik.sh"
          },
          {
            "项目": "自托管（Windows）",
            "获取方式": "powershell -ExecutionPolicy ByPass -c \".\\opik.ps1\""
          },
          {
            "项目": "源代码",
            "获取方式": "[GitHub](https://github.com/comet-ml/opik)"
          },
          {
            "项目": "许可证",
            "获取方式": "Apache 2.0"
          },
          {
            "项目": "隐私政策",
            "获取方式": "[Comet 隐私政策](https://www.comet.com/site/privacy-policy/)"
          }
        ],
        note: "本地网页在 localhost:5173 打开。指南称数据保存在 `~/opik` 目录中，停止和重启后仍保留。"
      },
      setup: {
        id: "setup",
        title: "如何安装和设置 Opik",
        content: [
          "**步骤依据[本地部署指南](https://www.comet.com/docs/opik/self-host/local_deployment)。**"
        ],
        numberedItems: [
          "安装 Git、Docker 和 Docker Compose。",
          "运行 `git clone https://github.com/comet-ml/opik.git` 和 `cd opik`。",
          "用 `./opik.sh` 启动；Windows 上用 `powershell -ExecutionPolicy ByPass -c \".\\opik.ps1\"`。",
          "用 `--verify` 检查容器，打开 http://localhost:5173。",
          "执行 `pip install opik` 和 `opik configure --use_local` 连接 Python SDK。"
        ]
      },
      usage: {
        id: "usage",
        title: "使用示例",
        items: [
          "**追踪函数。** 给 Python 函数加上 SDK 的追踪装饰器，嵌套调用也会记录。",
          "**询问编程代理。** 执行 `uvx opik mcp configure`（需要 [uv](https://docs.astral.sh/uv/)）后，让它读取最近的追踪记录或运行评估。",
          "**记录本地模型。** 包装 [Ollama](https://www.comet.com/docs/opik/integrations/ollama) 的 Python 客户端，记录消息、回复、模型和 token。"
        ]
      },
      features: {
        id: "key-features",
        title: "功能与本地模型",
        items: [
          "LLM 调用、智能体和 RAG 流程的追踪。",
          "数据集、实验、测试套件和 LLM 评判指标。",
          "提示词库、试验场和优化器 SDK。",
          "[Ollama 集成](https://www.comet.com/docs/opik/integrations/ollama)：包装 Python 客户端后，记录消息、回复、模型和 token 用量。",
          "可选护栏（默认 Compose 配置中关闭），以及面向编码助手的 MCP 服务器。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "数据流向与隐私",
        content: [
          "**自托管时追踪数据留在你自己的 Docker 或 Kubernetes 存储中。** 应用或评判使用云端模型时，文本仍会发出。",
          "使用云服务时由 Comet 保存追踪数据，其[隐私政策](https://www.comet.com/site/privacy-policy/)称服务托管在美国。[价格页](https://www.comet.com/site/pricing/)显示免费云层级数据保留60天。"
        ],
        callouts: [
          {
            type: "note",
            text: "以上内容来自厂商页面。"
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        items: [
          "**用 `--clean` 来重启。** 它会删除所有 Opik 数据卷；请用 `--stop` 后重新运行脚本。",
          "**把 Docker Compose 部署用于生产。** 指南建议用 Kubernetes Helm chart。",
          "**用云端安装按钮连接自托管服务器。** README 说明这些按钮指向 Opik Cloud；请使用命令。",
          "**沿用旧版 SDK。** 鉴于上述安全公告，请升级到 2.2.123 或更高版本。"
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "适合与不适合的人群",
        items: [
          "**适合：** 想在本机做追踪和评估且不付授权费的开发者。",
          "**适合：** 已运行 Kubernetes、能自行加访问控制的团队。",
          "**不适合：** 需要在自建服务器上使用登录和角色权限的人。",
          "**不适合：** 想要双击即用应用的人；自托管需要 Docker。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "竞品与替代方案",
        columns: [
          "应用",
          "平台",
          "价格 / 许可证",
          "主要区别"
        ],
        rows: [
          {
            "应用": "[Langfuse](/zh/power-local-llm/langfuse-review)",
            "平台": "自托管",
            "价格 / 许可证": "免费增值 / MIT 核心",
            "主要区别": "聚焦 LLM 追踪与提示词"
          },
          {
            "应用": "[Agenta](/zh/power-local-llm/agenta-review)",
            "平台": "自托管、网页",
            "价格 / 许可证": "免费增值 / MIT 核心",
            "主要区别": "团队共享智能体与提示词"
          },
          {
            "应用": "[Torrix](/zh/power-local-llm/torrix-review)",
            "平台": "Mac, Windows, Linux",
            "价格 / 许可证": "免费增值 / 源码可见",
            "主要区别": "带支出上限的智能体追踪"
          }
        ],
        note: "请查看各项目的最新条款。"
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "Opik 和 Comet 是一回事吗？",
            a: "不是。Opik 是 Comet ML 的产品之一，该公司还销售实验跟踪和生产监控。"
          },
          {
            q: "使用情况上报包含提示词吗？",
            a: "文档称不发送用户数据，内容为数量统计和随机安装 ID。"
          },
          {
            q: "不用 Python 也能追踪吗？",
            a: "可以。有 TypeScript SDK，任何带 OpenTelemetry SDK 的语言都能发送追踪。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: "Opik 提供较全面的开源追踪与评估工具，从笔记本到 Kubernetes 都有文档说明。请只在自己可访问的位置运行或另加访问控制，如不需要可关闭上报，并保持服务器和 SDK 为最新版本。"
      },
      sources: {
        id: "sources",
        title: "参考来源",
        items: [
          "[Opik documentation](https://www.comet.com/docs/opik/) — 产品概览",
          "[Self-hosting overview](https://www.comet.com/docs/opik/self-host/overview) — 版本与用户管理",
          "[Local deployment](https://www.comet.com/docs/opik/self-host/local_deployment) — Docker 部署与限制",
          "[Anonymous usage statistics](https://github.com/comet-ml/opik/blob/main/apps/opik-documentation/documentation/fern/docs-v2/self-host/configure/anonymous_usage_statistics.mdx) — 上报内容",
          "[GHSA-5mc6-2qfj-59cg](https://github.com/comet-ml/opik/security/advisories/GHSA-5mc6-2qfj-59cg) — 模板安全公告",
          "[Ollama integration](https://www.comet.com/docs/opik/integrations/ollama) — Ollama 追踪",
          "[Comet pricing](https://www.comet.com/site/pricing/) — 套餐与保留期限",
          "[Comet privacy policy](https://www.comet.com/site/privacy-policy/) — 公司与数据位置",
          "[Opik 2.5.27](https://github.com/comet-ml/opik/releases/tag/2.5.27) — 版本发布"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
          "[Langfuse 评测](/zh/power-local-llm/langfuse-review) — 可自托管的 LLM 可观测性工具。",
          "[Torrix 评测](/zh/power-local-llm/torrix-review) — 智能体追踪与支出上限。",
          "[本地 AI 应用目录](/zh/directory) — 本地 AI 工具总览。"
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
    theme: "Overview & Reference",
    title: "مراجعة Opik: وكيل البرمجة يقرأ آثار تطبيقك اللغوي",
    seoTitle: "مراجعة Opik: وكيل البرمجة يقرأ آثار تطبيقك اللغوي",
    intro: "Opik منصة من Comet بترخيص Apache 2.0 لتتبع تطبيقات LLM وتقييمها وتحسينها، تُستضاف ذاتيًا أو تُستخدم سحابيًا.",
    metaDescription: "يربط Opik أدوات Claude Code أو VS Code Copilot أو Codex بآثار تطبيقك بأمر واحد. Apache 2.0 مع استضافة ذاتية عبر Docker: الإعداد والبدائل.",
    twitterDescription: "يربط Opik أدوات Claude Code أو VS Code Copilot أو Codex بآثار تطبيقك بأمر واحد. Apache 2.0 مع استضافة ذاتية عبر Docker: الإعداد والبدائل.",
    audience: "للمطورين والفرق الذين يريدون تتبعًا وتقييمًا لتطبيقات LLM على أجهزتهم ويحتاجون إلى معرفة ما ينقص الخادم المفتوح.",
    readTime: "6 دقائق للقراءة",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "مراجعة Opik",
    targetKeywords: [
      "مراجعة opik",
      "استضافة opik ذاتيًا",
      "opik ollama",
      "مصادقة opik",
      "opik مقابل langfuse",
      "تعطيل قياس opik"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**بحسب README، يتيح Opik لـ Claude Code وVS Code Copilot وCodex وopencode قراءة الآثار وتقييم المخرجات وتشغيل التقييمات من الدردشة، بأمر واحد: `uvx opik mcp configure`.** وهو منصة Comet برخصة Apache 2.0 لتتبع تطبيقات LLM وتقييمها، ويمكن استضافتها كاملة عبر Docker. لا توجد في الاستضافة الذاتية إدارة للمستخدمين، لذا أبقِ الوصول مغلقًا.",
    quickAnswerTop: {
      ar: {
        question: "هل يستطيع وكيل البرمجة قراءة آثار Opik؟",
        answer: "نعم. يربط `uvx opik mcp configure` أدوات Claude Code وVS Code Copilot وCodex وopencode، ويعمل الأمر أيضًا مع التثبيت الذاتي.",
        bullets: [
          "Apache 2.0، والاستضافة الذاتية مجانية.",
          "Docker Compose محليًا وHelm للإنتاج.",
          "لا إدارة للمستخدمين في الاستضافة الذاتية."
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "الإجابة السريعة",
        anchor: "quick-answer"
      },
      {
        label: "قبل تثبيت Opik",
        anchor: "before-you-install"
      },
      {
        label: "ما هو Opik؟",
        anchor: "what-is-opik"
      },
      {
        label: "طريقة الحصول عليه",
        anchor: "get-it"
      },
      {
        label: "كيفية إعداد Opik",
        anchor: "setup"
      },
      {
        label: "أمثلة على الاستخدام",
        anchor: "usage"
      },
      {
        label: "الميزات والنماذج المحلية",
        anchor: "key-features"
      },
      {
        label: "تدفق البيانات والخصوصية",
        anchor: "privacy"
      },
      {
        label: "أخطاء شائعة",
        anchor: "common-mistakes"
      },
      {
        label: "لمن يناسب ولمن لا يناسب",
        anchor: "who-should-use"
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
            text: "Opik أداة مفتوحة المصدر تسجّل كل خطوة في تطبيق الذكاء الاصطناعي وتفحص إجاباته وتساعد على تحسين الأوامر."
          },
          {
            type: "plain-terms",
            text: "تشغّل خادمًا عبر Docker وتضيف بضعة أسطر إلى شيفرتك ثم تراجع كل استدعاء في صفحة ويب."
          }
        ],
        items: [
          "الصيانة: صدر الإصدار 2.5.27 في 31 ديسمبر 2026.",
          "المطوّر: Comet ML في نيويورك.",
          "النسخ: مفتوحة المصدر مجانية، وفئة سحابية مجانية، وخطط مدفوعة.",
          "الحزم البرمجية: Python وTypeScript مع استقبال OpenTelemetry."
        ],
        callouts: [
          {
            type: "note",
            text: "لم نجرّبه عمليًا. تستند المراجعة إلى الوثائق ومستودع GitHub والتنبيهات الأمنية وصفحتي الأسعار والخصوصية لدى Comet، وقد قُرئت في 1 يناير 2027."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "قبل تثبيت Opik",
        content: "**احسم أولًا الوصول والتقارير والإصدارات.**",
        items: [
          "لا إدارة للمستخدمين: تذكر [النظرة العامة](https://www.comet.com/docs/opik/self-host/overview) ذلك للتثبيت الذاتي. أبقِ المنفذ على جهازك أو ضع أمامه تحكمًا بالوصول من عندك.",
          "التثبيت المحلي ليس للإنتاج: يوجّه [دليل النشر](https://www.comet.com/docs/opik/self-host/local_deployment) إلى مخطط Helm لـ Kubernetes.",
          "تقرير استخدام يومي: [مفعّل افتراضيًا](https://github.com/comet-ml/opik/blob/main/apps/opik-documentation/documentation/fern/docs-v2/self-host/configure/anonymous_usage_statistics.mdx) بأعداد الآثار ومجموعات البيانات والعملاء دون المحتوى. اضبط OPIK_USAGE_REPORT_ENABLED=false.",
          "حدّث الحزم: يذكر [تنبيه عالي الخطورة](https://github.com/comet-ml/opik/security/advisories/GHSA-5mc6-2qfj-59cg) أن قوالب Jinja2 كان يمكنها تنفيذ شيفرة قبل الإصدار 2.2.123 من SDK."
        ]
      },
      overview: {
        id: "what-is-opik",
        title: "ما هو Opik؟",
        content: [
          "**يجمع Opik آثار تطبيقك، ويحوّل الإخفاقات إلى حالات اختبار، ويقيّم الإصدارات الجديدة.** ويقدّم أيضًا قواعد تقييم مباشرة وإدارة الأوامر وتحسينها.",
          "الشيفرة في [comet-ml/opik](https://github.com/comet-ml/opik) بترخيص Apache 2.0. تبيع Comet الخدمة السحابية المُدارة، وتركّز هذه المراجعة على التشغيل الذاتي."
        ]
      },
      getIt: {
        id: "get-it",
        title: "طريقة الحصول عليه",
        content: [
          "**تتطلب الاستضافة الذاتية Git وDocker وبضعة أوامر، أما السحابة فتكفيها حساب.**"
        ],
        columns: [
          "الخيار",
          "طريقة الحصول عليه"
        ],
        rows: [
          {
            "الخيار": "الوثائق",
            "طريقة الحصول عليه": "[comet.com/docs/opik](https://www.comet.com/docs/opik/)"
          },
          {
            "الخيار": "استضافة ذاتية (Mac وLinux)",
            "طريقة الحصول عليه": "git clone https://github.com/comet-ml/opik.git && cd opik && ./opik.sh"
          },
          {
            "الخيار": "استضافة ذاتية (Windows)",
            "طريقة الحصول عليه": "powershell -ExecutionPolicy ByPass -c \".\\opik.ps1\""
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "طريقة الحصول عليه": "[GitHub](https://github.com/comet-ml/opik)"
          },
          {
            "الخيار": "الترخيص",
            "طريقة الحصول عليه": "Apache 2.0"
          },
          {
            "الخيار": "سياسة الخصوصية",
            "طريقة الحصول عليه": "[سياسة Comet](https://www.comet.com/site/privacy-policy/)"
          }
        ],
        note: "تُفتح الصفحة المحلية على localhost:5173. وبحسب الدليل تُحفظ البيانات في المجلد `~/opik` وتبقى بعد الإيقاف وإعادة التشغيل."
      },
      setup: {
        id: "setup",
        title: "كيفية إعداد Opik",
        content: [
          "**يتبع الترتيب [دليل النشر المحلي](https://www.comet.com/docs/opik/self-host/local_deployment).**"
        ],
        numberedItems: [
          "ثبّت Git وDocker وDocker Compose.",
          "نفّذ `git clone https://github.com/comet-ml/opik.git` ثم `cd opik`.",
          "شغّل `./opik.sh`، أو على Windows ‏`powershell -ExecutionPolicy ByPass -c \".\\opik.ps1\"`.",
          "تحقق من الحاويات بـ `--verify` وافتح http://localhost:5173.",
          "اربط حزمة Python بـ `pip install opik` و`opik configure --use_local`."
        ]
      },
      usage: {
        id: "usage",
        title: "أمثلة على الاستخدام",
        items: [
          "**تتبع دالة.** أضف مزخرف التتبع من الحزمة إلى دالة Python، وتُسجَّل الاستدعاءات المتداخلة أيضًا.",
          "**اسأل وكيل البرمجة.** بعد `uvx opik mcp configure` (يتطلب [uv](https://docs.astral.sh/uv/)) اطلب منه قراءة الآثار الأخيرة أو تشغيل تقييم.",
          "**تسجيل النماذج المحلية.** غلّف عميل Python لـ [Ollama](https://www.comet.com/docs/opik/integrations/ollama) لتسجيل الرسائل والرد والنموذج والرموز."
        ]
      },
      features: {
        id: "key-features",
        title: "الميزات والنماذج المحلية",
        items: [
          "آثار لاستدعاءات LLM والوكلاء وخطوط RAG.",
          "مجموعات بيانات وتجارب وحزم اختبار ومقاييس بنموذج حَكَم.",
          "مكتبة أوامر وساحة تجربة وحزمة للتحسين.",
          "[تكامل Ollama](https://www.comet.com/docs/opik/integrations/ollama): غلّف عميل Python فتُسجَّل الرسائل والرد والنموذج واستهلاك الرموز.",
          "حواجز حماية اختيارية، معطّلة في إعداد Compose الافتراضي، وخادم MCP لمساعدي البرمجة."
        ]
      },
      privacy: {
        id: "privacy",
        title: "تدفق البيانات والخصوصية",
        content: [
          "**في الاستضافة الذاتية تبقى الآثار في تخزين Docker أو Kubernetes لديك.** ويظل النص يُرسَل إلى أي نموذج مستضاف تستخدمه في التطبيق أو للتحكيم.",
          "في السحابة تخزّن Comet الآثار، وتقول [سياستها](https://www.comet.com/site/privacy-policy/) إن خدماتها مستضافة في الولايات المتحدة. وتذكر [صفحة الأسعار](https://www.comet.com/site/pricing/) حفظ البيانات 60 يومًا في الفئة السحابية المجانية."
        ],
        callouts: [
          {
            type: "note",
            text: "هذه النقاط من صفحات المطوّر."
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        items: [
          "**استخدام `--clean` لإعادة التشغيل.** يحذف كل وحدات بيانات Opik؛ استخدم `--stop` ثم شغّل السكربت من جديد.",
          "**استخدام Docker Compose في الإنتاج.** يوجّه الدليل إلى مخطط Helm لـ Kubernetes.",
          "**ربط خادم ذاتي بأزرار تثبيت السحابة.** يقول README إنها تستهدف Opik Cloud؛ استخدم الأمر.",
          "**الإبقاء على حزمة قديمة.** حدّث إلى 2.2.123 أو أحدث بسبب التنبيه أعلاه."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "لمن يناسب ولمن لا يناسب",
        items: [
          "**مناسب:** للمطورين الذين يريدون التتبع والتقييم على أجهزتهم دون رسوم ترخيص.",
          "**مناسب:** للفرق التي تشغّل Kubernetes وتستطيع إضافة تحكم بالوصول.",
          "**غير مناسب:** لمن يحتاج تسجيل دخول وأدوارًا على خادمه الخاص.",
          "**غير مناسب:** لمن يريد تطبيقًا بنقرتين، فالاستضافة الذاتية تتطلب Docker."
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
            "التطبيق": "[Langfuse](/ar/power-local-llm/langfuse-review)",
            "المنصات": "مستضاف ذاتيًا",
            "السعر / الترخيص": "مجاني جزئيًا / نواة MIT",
            "الفرق الرئيسي": "يركز على آثار LLM والأوامر"
          },
          {
            "التطبيق": "[Agenta](/ar/power-local-llm/agenta-review)",
            "المنصات": "مستضاف ذاتيًا، ويب",
            "السعر / الترخيص": "مجاني جزئيًا / نواة MIT",
            "الفرق الرئيسي": "وكلاء وأوامر مشتركة للفرق"
          },
          {
            "التطبيق": "[Torrix](/ar/power-local-llm/torrix-review)",
            "المنصات": "Mac, Windows, Linux",
            "السعر / الترخيص": "مجاني جزئيًا / شيفرة متاحة",
            "الفرق الرئيسي": "تتبع الوكلاء مع حدود للإنفاق"
          }
        ],
        note: "راجع الشروط الحالية لكل مشروع."
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل Opik هو نفسه Comet؟",
            a: "لا. Opik أحد منتجات Comet ML التي تبيع أيضًا تتبع التجارب ومراقبة الإنتاج."
          },
          {
            q: "هل يتضمن تقرير الاستخدام الأوامر؟",
            a: "تقول الوثائق إنه لا تُرسل بيانات المستخدمين، بل أعداد ومعرّف تثبيت عشوائي."
          },
          {
            q: "هل يمكن التتبع دون Python؟",
            a: "نعم. توجد حزمة TypeScript، ويمكن لأي لغة لديها OpenTelemetry SDK إرسال الآثار."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: "يقدّم Opik أدوات مفتوحة واسعة للتتبع والتقييم مع مسار موثّق من الحاسوب المحمول إلى Kubernetes. شغّله حيث لا يصل إليه غيرك أو أضف تحكمًا بالوصول، وأوقف تقرير الاستخدام إن لم ترده، وحدّث الخادم والحزم باستمرار."
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[Opik documentation](https://www.comet.com/docs/opik/) — نظرة على المنتج",
          "[Self-hosting overview](https://www.comet.com/docs/opik/self-host/overview) — النسخ وإدارة المستخدمين",
          "[Local deployment](https://www.comet.com/docs/opik/self-host/local_deployment) — إعداد Docker وحدوده",
          "[Anonymous usage statistics](https://github.com/comet-ml/opik/blob/main/apps/opik-documentation/documentation/fern/docs-v2/self-host/configure/anonymous_usage_statistics.mdx) — محتوى التقرير",
          "[GHSA-5mc6-2qfj-59cg](https://github.com/comet-ml/opik/security/advisories/GHSA-5mc6-2qfj-59cg) — تنبيه القوالب",
          "[Ollama integration](https://www.comet.com/docs/opik/integrations/ollama) — تتبع Ollama",
          "[Comet pricing](https://www.comet.com/site/pricing/) — الخطط ومدة الحفظ",
          "[Comet privacy policy](https://www.comet.com/site/privacy-policy/) — الشركة وموقع البيانات",
          "[Opik 2.5.27](https://github.com/comet-ml/opik/releases/tag/2.5.27) — الإصدار"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[مراجعة Langfuse](/ar/power-local-llm/langfuse-review) — مراقبة LLM باستضافة ذاتية.",
          "[مراجعة Torrix](/ar/power-local-llm/torrix-review) — تتبع الوكلاء وحدود الإنفاق.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — جميع أدوات الذكاء الاصطناعي المحلي."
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
    theme: "Overview & Reference",
    title: "Opik 리뷰: 코딩 에이전트가 LLM 트레이스를 읽게 하기",
    seoTitle: "Opik 리뷰: 코딩 에이전트가 LLM 트레이스를 읽게 하기",
    intro: "Opik은 LLM 애플리케이션을 추적·평가·개선하는 Comet의 Apache 2.0 플랫폼으로, 셀프 호스팅하거나 클라우드로 쓸 수 있습니다.",
    metaDescription: "Opik은 명령 하나로 Claude Code, VS Code Copilot, Codex를 LLM 트레이스에 연결합니다. Apache 2.0, Docker로 셀프 호스팅: 설치, 활용, 대안.",
    twitterDescription: "Opik은 명령 하나로 Claude Code, VS Code Copilot, Codex를 LLM 트레이스에 연결합니다. Apache 2.0, Docker로 셀프 호스팅: 설치, 활용, 대안.",
    audience: "자체 장비에서 LLM 추적과 평가를 하려는 개발자와 팀 가운데 오픈소스 서버에 없는 기능을 알아야 하는 분을 위한 글입니다.",
    readTime: "6분 읽기",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Opik 리뷰",
    targetKeywords: [
      "opik 리뷰",
      "opik 셀프 호스팅",
      "opik ollama",
      "opik 인증",
      "opik langfuse 비교",
      "opik 텔레메트리 끄기"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**README에 따르면 Opik은 Claude Code, VS Code Copilot, Codex, opencode가 트레이스를 읽고 출력을 채점하고 채팅에서 평가를 실행하게 하며, 설정은 `uvx opik mcp configure` 명령 하나입니다.** LLM 애플리케이션을 추적하고 평가하는 Comet의 Apache 2.0 플랫폼이며 Docker로 전체를 셀프 호스팅할 수 있습니다. 셀프 호스팅에는 사용자 관리가 없으므로 접근을 닫아 두세요.",
    quickAnswerTop: {
      ko: {
        question: "코딩 에이전트가 Opik 트레이스를 읽을 수 있나요?",
        answer: "네. `uvx opik mcp configure`로 Claude Code, VS Code Copilot, Codex, opencode를 연결하며 셀프 호스팅 설치도 지원합니다.",
        bullets: [
          "Apache 2.0, 셀프 호스팅 무료.",
          "로컬은 Docker Compose, 운영은 Helm.",
          "셀프 호스팅에는 사용자 관리가 없습니다."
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
        label: "Opik을 설치하기 전에",
        anchor: "before-you-install"
      },
      {
        label: "Opik이란 무엇입니까?",
        anchor: "what-is-opik"
      },
      {
        label: "받는 방법",
        anchor: "get-it"
      },
      {
        label: "Opik 설치와 설정 방법",
        anchor: "setup"
      },
      {
        label: "활용 예시",
        anchor: "usage"
      },
      {
        label: "기능과 로컬 모델",
        anchor: "key-features"
      },
      {
        label: "데이터 흐름과 개인정보",
        anchor: "privacy"
      },
      {
        label: "흔한 실수",
        anchor: "common-mistakes"
      },
      {
        label: "적합한 사람과 그렇지 않은 사람",
        anchor: "who-should-use"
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
            text: "Opik은 AI 앱의 각 단계를 기록하고 답변을 검사하며 프롬프트 개선을 돕는 오픈소스 도구입니다."
          },
          {
            type: "plain-terms",
            text: "Docker로 서버를 띄우고 코드에 몇 줄을 더한 뒤 웹 화면에서 호출을 확인합니다."
          }
        ],
        items: [
          "유지 관리: 2.5.27 버전이 2026년 12월 31일에 나왔습니다.",
          "개발사: Comet ML(뉴욕).",
          "제공 형태: 무료 오픈소스, 무료 클라우드 등급, 유료 요금제.",
          "SDK: Python과 TypeScript, OpenTelemetry 수신 지원."
        ],
        callouts: [
          {
            type: "note",
            text: "직접 사용해 보지 않았습니다. 문서, GitHub 저장소, 보안 권고, Comet의 가격·개인정보 페이지를 2027년 1월 1일에 확인해 작성했습니다."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Opik을 설치하기 전에",
        content: "**접근, 통계 전송, 버전부터 정리하십시오.**",
        items: [
          "사용자 관리 없음: [개요](https://www.comet.com/docs/opik/self-host/overview)가 셀프 호스팅에 대해 명시합니다. 포트를 내 컴퓨터에만 두거나 앞단에 직접 접근 제어를 두십시오.",
          "로컬 설치는 운영용이 아닙니다. [배포 안내](https://www.comet.com/docs/opik/self-host/local_deployment)는 운영에 Kubernetes Helm 차트를 권합니다.",
          "일일 사용 통계: [기본으로 켜져](https://github.com/comet-ml/opik/blob/main/apps/opik-documentation/documentation/fern/docs-v2/self-host/configure/anonymous_usage_statistics.mdx) 추적, 데이터셋, 클라이언트 수를 보내며 내용은 포함하지 않습니다. OPIK_USAGE_REPORT_ENABLED=false로 끄십시오.",
          "SDK를 업데이트하십시오. [높은 심각도의 권고](https://github.com/comet-ml/opik/security/advisories/GHSA-5mc6-2qfj-59cg)는 SDK 2.2.123 이전에 Jinja2 프롬프트 템플릿이 코드를 실행할 수 있었다고 설명합니다."
        ]
      },
      overview: {
        id: "what-is-opik",
        title: "Opik이란 무엇입니까?",
        content: [
          "**Opik은 애플리케이션의 추적을 모으고, 실패를 테스트 사례로 만들며, 새 버전을 채점합니다.** 온라인 평가 규칙, 프롬프트 관리와 최적화도 제공합니다.",
          "소스 코드는 Apache 2.0으로 [comet-ml/opik](https://github.com/comet-ml/opik)에 있습니다. Comet은 관리형 클라우드를 판매하며, 이 글은 직접 운영을 다룹니다."
        ]
      },
      getIt: {
        id: "get-it",
        title: "받는 방법",
        content: [
          "**직접 운영에는 Git, Docker, 몇 개의 명령이 필요하고 클라우드는 계정만 있으면 됩니다.**"
        ],
        columns: [
          "항목",
          "받는 방법"
        ],
        rows: [
          {
            "항목": "문서",
            "받는 방법": "[comet.com/docs/opik](https://www.comet.com/docs/opik/)"
          },
          {
            "항목": "셀프 호스팅 (Mac, Linux)",
            "받는 방법": "git clone https://github.com/comet-ml/opik.git && cd opik && ./opik.sh"
          },
          {
            "항목": "셀프 호스팅 (Windows)",
            "받는 방법": "powershell -ExecutionPolicy ByPass -c \".\\opik.ps1\""
          },
          {
            "항목": "소스 코드",
            "받는 방법": "[GitHub](https://github.com/comet-ml/opik)"
          },
          {
            "항목": "라이선스",
            "받는 방법": "Apache 2.0"
          },
          {
            "항목": "개인정보 처리방침",
            "받는 방법": "[Comet 처리방침](https://www.comet.com/site/privacy-policy/)"
          }
        ],
        note: "로컬 웹 화면은 localhost:5173에서 열립니다. 안내에 따르면 데이터는 `~/opik` 디렉터리에 저장되며 중지·재시작해도 남습니다."
      },
      setup: {
        id: "setup",
        title: "Opik 설치와 설정 방법",
        content: [
          "**순서는 [로컬 배포 안내](https://www.comet.com/docs/opik/self-host/local_deployment)를 따릅니다.**"
        ],
        numberedItems: [
          "Git, Docker, Docker Compose를 설치합니다.",
          "`git clone https://github.com/comet-ml/opik.git`과 `cd opik`을 실행합니다.",
          "`./opik.sh`로 시작합니다. Windows에서는 `powershell -ExecutionPolicy ByPass -c \".\\opik.ps1\"`입니다.",
          "`--verify`로 컨테이너를 확인하고 http://localhost:5173 을 엽니다.",
          "`pip install opik`과 `opik configure --use_local`로 Python SDK를 연결합니다."
        ]
      },
      usage: {
        id: "usage",
        title: "활용 예시",
        items: [
          "**함수 추적.** SDK의 추적 데코레이터를 Python 함수에 붙이면 중첩 호출도 기록됩니다.",
          "**코딩 에이전트에게 묻기.** `uvx opik mcp configure`([uv](https://docs.astral.sh/uv/) 필요) 후 최근 트레이스를 읽거나 평가를 실행하라고 요청합니다.",
          "**로컬 모델 기록.** [Ollama](https://www.comet.com/docs/opik/integrations/ollama) Python 클라이언트를 감싸 메시지, 응답, 모델, 토큰을 기록합니다."
        ]
      },
      features: {
        id: "key-features",
        title: "기능과 로컬 모델",
        items: [
          "LLM 호출, 에이전트, RAG 파이프라인 추적.",
          "데이터셋, 실험, 테스트 모음, LLM 평가자 지표.",
          "프롬프트 라이브러리, 플레이그라운드, 최적화 SDK.",
          "[Ollama 연동](https://www.comet.com/docs/opik/integrations/ollama): Python 클라이언트를 감싸면 메시지, 응답, 모델, 토큰 사용량이 기록됩니다.",
          "선택형 가드레일(기본 Compose 구성에서는 꺼짐)과 코딩 도우미용 MCP 서버."
        ]
      },
      privacy: {
        id: "privacy",
        title: "데이터 흐름과 개인정보",
        content: [
          "**직접 운영하면 추적 기록은 본인의 Docker 또는 Kubernetes 저장소에 남습니다.** 앱이나 평가에 호스팅 모델을 쓰면 텍스트는 그곳으로 전송됩니다.",
          "클라우드에서는 Comet이 추적을 저장하며 [처리방침](https://www.comet.com/site/privacy-policy/)은 서비스가 미국에서 호스팅된다고 밝힙니다. [가격 페이지](https://www.comet.com/site/pricing/)는 무료 클라우드 등급의 보관 기간을 60일로 안내합니다."
        ],
        callouts: [
          {
            type: "note",
            text: "위 내용은 제공업체 페이지에 근거합니다."
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "흔한 실수",
        items: [
          "**재시작하려고 `--clean` 실행.** 모든 Opik 데이터 볼륨이 삭제됩니다. `--stop` 후 스크립트를 다시 실행하세요.",
          "**Docker Compose 구성을 운영에 사용.** 안내는 Kubernetes Helm 차트를 권합니다.",
          "**셀프 호스팅 서버를 클라우드 설치 버튼으로 연결.** README에 따르면 Opik Cloud용이므로 명령을 사용하세요.",
          "**오래된 SDK 유지.** 위 권고 때문에 2.2.123 이상으로 업데이트하세요."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "적합한 사람과 그렇지 않은 사람",
        items: [
          "**적합:** 라이선스 비용 없이 자신의 장비에서 추적과 평가를 하려는 개발자.",
          "**적합:** Kubernetes를 운영하며 접근 제어를 더할 수 있는 팀.",
          "**부적합:** 자체 서버에서 로그인과 역할 관리가 필요한 경우.",
          "**부적합:** 더블클릭 앱을 원하는 사람. 직접 운영에는 Docker가 필요합니다."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "경쟁 도구와 대안",
        columns: [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "주요 차이"
        ],
        rows: [
          {
            "앱": "[Langfuse](/ko/power-local-llm/langfuse-review)",
            "플랫폼": "셀프 호스팅",
            "가격 / 라이선스": "부분 유료 / MIT 코어",
            "주요 차이": "LLM 추적과 프롬프트 중심"
          },
          {
            "앱": "[Agenta](/ko/power-local-llm/agenta-review)",
            "플랫폼": "셀프 호스팅, 웹",
            "가격 / 라이선스": "부분 유료 / MIT 코어",
            "주요 차이": "팀이 공유하는 에이전트와 프롬프트"
          },
          {
            "앱": "[Torrix](/ko/power-local-llm/torrix-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "부분 유료 / 소스 공개",
            "주요 차이": "지출 한도가 있는 에이전트 추적"
          }
        ],
        note: "각 프로젝트의 최신 조건을 확인하세요."
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "Opik과 Comet은 같은 것입니까?",
            a: "아닙니다. Opik은 Comet ML의 제품 중 하나이며 회사는 실험 추적과 운영 모니터링도 판매합니다."
          },
          {
            q: "사용 통계에 프롬프트가 포함됩니까?",
            a: "문서는 사용자 데이터를 보내지 않는다고 밝힙니다. 개수와 무작위 설치 ID가 담깁니다."
          },
          {
            q: "Python 없이도 추적할 수 있습니까?",
            a: "가능합니다. TypeScript SDK가 있고 OpenTelemetry SDK가 있는 언어라면 전송할 수 있습니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "결론",
        content: "Opik은 추적과 평가를 위한 폭넓은 오픈소스 도구를 제공하며 노트북에서 Kubernetes까지의 경로가 문서화되어 있습니다. 본인만 접근할 수 있는 곳에서 실행하거나 접근 제어를 더하고, 원치 않으면 통계 전송을 끄며, 서버와 SDK를 최신으로 유지하십시오."
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[Opik documentation](https://www.comet.com/docs/opik/) — 제품 개요",
          "[Self-hosting overview](https://www.comet.com/docs/opik/self-host/overview) — 제공 형태와 사용자 관리",
          "[Local deployment](https://www.comet.com/docs/opik/self-host/local_deployment) — Docker 구성과 한계",
          "[Anonymous usage statistics](https://github.com/comet-ml/opik/blob/main/apps/opik-documentation/documentation/fern/docs-v2/self-host/configure/anonymous_usage_statistics.mdx) — 통계 내용",
          "[GHSA-5mc6-2qfj-59cg](https://github.com/comet-ml/opik/security/advisories/GHSA-5mc6-2qfj-59cg) — 템플릿 권고",
          "[Ollama integration](https://www.comet.com/docs/opik/integrations/ollama) — Ollama 추적",
          "[Comet pricing](https://www.comet.com/site/pricing/) — 요금제와 보관 기간",
          "[Comet privacy policy](https://www.comet.com/site/privacy-policy/) — 회사와 데이터 위치",
          "[Opik 2.5.27](https://github.com/comet-ml/opik/releases/tag/2.5.27) — 릴리스"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "관련 글",
        items: [
          "[Langfuse 리뷰](/ko/power-local-llm/langfuse-review) — 셀프 호스팅 LLM 관측 도구.",
          "[Torrix 리뷰](/ko/power-local-llm/torrix-review) — 에이전트 추적과 지출 한도.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록."
        ]
      }
    }
  }
}
