// Helix Review: self-hosted coding-agent fleet (HelixML Inc.)
// Slug: helix-review
// Sources (all read 2026-12-25, no hands-on testing): helix.ml (home, pricing, privacy policy, docs: install-mac, deploy-linux-kubernetes,
// deploy-mac-operators, guide-llm-providers, ref-configuration), README, LICENSE, api/pkg/version/ping.go, release 2.12.84 (2026-12-24),
// open issues #3520 and #3461. Vendor-billed USD licence prices only (canonical fallback note in de/fr/es/ja/pt/ko). No founder badge.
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
    originalSource: "https://helix.ml",
    nugget: {
      angle: "a desktop sandbox for every coding agent, with plan approval before code",
      fact: "Helix gives each agent an isolated desktop sandbox and uses a spec-review step before coding (README and docs).",
      sourceUrl: "https://github.com/helixml/helix",
      readDate: "2027-01-01"
    },
    title: "Helix Review: A Desktop Sandbox for Every Coding Agent",
    seoTitle: "Helix Review: Coding Agents in Their Own Desktops",
    intro: "Helix, from [HelixML](https://helix.ml), runs a fleet of coding agents, each with its own desktop sandbox, on a Mac, a Linux server or a Kubernetes cluster. This review is based on the official site, docs and repository, read on 25 December 2026.",
    metaDescription: "Helix by HelixML gives each coding agent its own desktop sandbox on a Mac, Linux server or Kubernetes. Setup, requirements, licence and data flow.",
    twitterDescription: "Helix gives each coding agent its own desktop sandbox on your own Mac, Linux server or Kubernetes cluster, with plan review before code.",
    audience: "Developers and team leads who want to know what self-hosting Helix costs, what hardware it needs and what it sends to its maker.",
    readTime: "7 min read",
    educationalLevel: "Advanced",
    affiliateDisclosure: false,
    primaryTerm: "helix review",
    targetKeywords: [
      "helix review",
      "helix ml",
      "helixml helix",
      "self-hosted coding agents",
      "helix mac app",
      "helix license",
      "helix self-hosting"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Apple Silicon",
      "NVIDIA GPU",
      "AMD GPU"
    ],
    leadAnswerBlock: "**Helix gives every coding agent its own desktop sandbox, and you approve the agent’s plan before it writes code.** It runs on your Mac, Linux server or Kubernetes cluster; self-hosting uses a paid licence for the Linux, Kubernetes and Mac routes.",
    quickAnswerTop: {
      en: {
        question: "Is Helix free to self-host?",
        answer: "Do not assume so. The README says the source can be run for free for personal, educational and small business use, but the install docs state that a licence is required on Linux or Kubernetes and link to a purchase page.",
        bullets: [
          "Developer licence for Linux: from $199 per year.",
          "Mac app: $299 per year, or included with a personal Helix Cloud subscription.",
          "Helix bundles no models; you connect a provider or a local server.",
          "Fully local use on a Mac needs 64 GB or more of unified memory, per the docs."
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
        label: "Before You Install Helix",
        anchor: "before-you-install"
      },
      {
        label: "What Is Helix?",
        anchor: "what-is-helix"
      },
      {
        label: "Get It",
        anchor: "get-it"
      },
      {
        label: "Requirements",
        anchor: "requirements"
      },
      {
        label: "How to Set Up Helix",
        anchor: "setup"
      },
      {
        label: "Main Features",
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
        label: "Points to Check Before Rollout",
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
            text: "Helix is a platform that gives each coding agent its own desktop sandbox on your own hardware or in the vendor’s cloud."
          },
          {
            type: "plain-terms",
            text: "You describe a task, an agent writes a plan, you approve it, and the agent codes it and opens a pull request."
          }
        ],
        items: [
          "Newest release: 2.12.85 of 26 December 2026; the code was last updated on 1 January 2027.",
          "Licence: a source-available subscription agreement, not an open-source licence.",
          "Agents: Claude Code, Codex, Gemini CLI, Qwen Code, Goose, Zed Agent and others that speak ACP.",
          "Maker: HelixML Inc., Bend, Oregon, United States."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum has not hands-on tested Helix. This review rests on the maker’s pages, repository and source code."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Before You Install Helix",
        content: "**Check the licence, the memory budget and the version check before you install.**",
        items: [
          "Not up front: the [README](https://github.com/helixml/helix) describes free use for small users, while the [install docs](https://helix.ml/docs/deploy-linux-kubernetes) require a licence key.",
          "Known problems, as open user reports: one asks for a [private security contact](https://github.com/helixml/helix/issues/3520), another says finished [task workspaces filled a disk](https://github.com/helixml/helix/issues/3461).",
          "Be careful: the [ping source code](https://github.com/helixml/helix/blob/main/api/pkg/version/ping.go) sends version, app count, user count and a deployment ID to the maker every hour unless disabled.",
          "Alternatives: [OpenHands](/power-local-llm/openhands-review), [Goose](/power-local-llm/goose-review) or [Agent Zero](/power-local-llm/agent-zero-review) if you want one free agent rather than a fleet platform."
        ],
        note: "Read on 25 December 2026."
      },
      overview: {
        id: "what-is-helix",
        title: "What Is Helix?",
        content: [
          "**Helix is a server platform for running many coding agents in parallel, with a shared Kanban board for planning, spec review and pull requests.** Each agent gets a sandbox with a browser, terminal and filesystem that you can watch and interrupt.",
          "The [repository](https://github.com/helixml/helix) also lists document retrieval, MCP server support, tracing, role-based access and scheduled tasks. It connects to GitHub, GitLab and Azure DevOps."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get It",
        content: [
          "**There are three self-hosted routes and a hosted cloud; each self-hosted route is tied to a licence.**"
        ],
        columns: [
          "Option",
          "How to get it"
        ],
        rows: [
          {
            Option: "Mac app",
            "How to get it": "[Download the .dmg from the Mac docs](https://helix.ml/docs/install-mac); $299 per year"
          },
          {
            Option: "Linux server",
            "How to get it": "[One install script](https://helix.ml/docs/deploy-linux-kubernetes), developer licence from $199 per year"
          },
          {
            Option: "Kubernetes",
            "How to get it": "[Helm charts](https://helix.ml/docs/deploy-linux-kubernetes), licence key required"
          },
          {
            Option: "Helix Cloud",
            "How to get it": "Hosted by the maker, $499 per user per month ([pricing](https://helix.ml/pricing))"
          },
          {
            Option: "Website",
            "How to get it": "[helix.ml](https://helix.ml)"
          },
          {
            Option: "Privacy policy",
            "How to get it": "[helix.ml/privacy-policy](https://helix.ml/privacy-policy)"
          },
          {
            Option: "Source code",
            "How to get it": "[helixml/helix](https://github.com/helixml/helix)"
          }
        ],
        note: "Prices are the maker’s listed prices on 25 December 2026. The pricing page also lists enterprise and hardware offers for larger organisations."
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Requirements",
        content: [
          "**The Mac app needs Apple Silicon; a Linux server install is documented with NVIDIA or AMD GPUs.**"
        ],
        columns: [
          "Item",
          "What the sources say"
        ],
        rows: [
          {
            Item: "Mac",
            "What the sources say": "Apple Silicon (M1 or later), 16 GB or more, macOS 14 or later ([docs](https://helix.ml/docs/install-mac))"
          },
          {
            Item: "Agent desktops on a Mac",
            "What the sources say": "About 2 to 3 at 16 GB, 6 to 8 at 32 GB, 12 to 15 at 64 GB or more"
          },
          {
            Item: "Local models on a Mac",
            "What the sources say": "Through Ollama on 64 GB or more of unified memory"
          },
          {
            Item: "Linux server",
            "What the sources say": "Single-server install with NVIDIA or AMD GPU support"
          },
          {
            Item: "Kubernetes",
            "What the sources say": "Version 1.28 or later; at least 8 vCPU and 24 GiB RAM for a minimal control plane; Autopilot clusters not supported"
          }
        ],
        note: "All figures are the maker’s own."
      },
      setup: {
        id: "setup",
        title: "How to Set Up Helix",
        content: [
          "**Buy a licence first, then run the installer for your route.**"
        ],
        numberedItems: [
          "Get a developer or enterprise licence from the maker; the [install docs](https://helix.ml/docs/deploy-linux-kubernetes) require one on Linux and Kubernetes.",
          "On a Linux server with NVIDIA or AMD GPUs, run `curl -sL -O https://get.helixml.tech/install.sh && bash install.sh` (read the script first).",
          "Open `http://localhost:8080`; the first registered user becomes admin.",
          "On a Mac, download the app from the [Mac docs](https://helix.ml/docs/install-mac), finish the setup wizard and add an AI provider under Account, AI Providers.",
          "On Kubernetes, install the `helix-controlplane` and `helix-sandbox` Helm charts from https://charts.helixml.tech."
        ]
      },
      features: {
        id: "key-features",
        title: "Main Features",
        content: [
          "**According to the README and docs, Helix offers these features.**"
        ],
        items: [
          "**Spec-driven tasks.** An agent writes requirements and a task breakdown that you approve before it codes.",
          "**Your choice of model.** Providers include Ollama, LM Studio, vLLM through an OpenAI-compatible endpoint, and hosted APIs ([provider guide](https://helix.ml/docs/guide-llm-providers)).",
          "**Agent switching.** You can change the agent harness during a task.",
          "**Offline operation.** The [operator docs](https://helix.ml/docs/deploy-mac-operators) say the Mac app can run without internet with a local model and local git server."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Usage Examples",
        items: [
          "**Spec-driven change.** Describe a task, review the agent’s plan, then let it open a pull request.",
          "**Parallel tasks.** Run several agents side by side and follow them on the Kanban board.",
          "**Local inference.** On a Mac with 64 GB or more, the docs describe running models through Ollama.",
          "**Team access.** Share a Mac install over the LAN so colleagues can open it in a browser."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        items: [
          "**No GPU quota.** On fresh AWS, Azure or Google Cloud accounts the GPU quota is 0 by default.",
          "**Autopilot clusters.** AKS, EKS and GKE Autopilot are not supported because sandboxes need privileged pods.",
          "**Open LAN sharing.** The [operator docs](https://helix.ml/docs/deploy-mac-operators) say it has no per-user authentication on the LAN address by default.",
          "**Letting workspaces pile up.** An open [user report](https://github.com/helixml/helix/issues/3461) says finished task workspaces filled a disk."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Data Flow and Privacy",
        content: [
          "**Where your code goes depends on the model provider you pick.** The Mac docs say credentials and code stay on your machine, but a hosted provider such as Anthropic or OpenAI still receives the prompts the agent sends it.",
          "The source code of the [version ping](https://github.com/helixml/helix/blob/main/api/pkg/version/ping.go) shows an hourly request to the maker’s server with the Helix version, the number of apps and users, a deployment ID derived from the licence key and, if set, the edition. The [configuration reference](https://helix.ml/docs/ref-configuration) documents HELIX_DISABLE_VERSION_CHECK to turn the check off.",
          "The docs also say the Mac app’s [LAN sharing](https://helix.ml/docs/deploy-mac-operators) has no per-user authentication on the LAN address by default."
        ],
        callouts: [
          {
            type: "note",
            text: "The ping description comes from reading the source on the main branch. The website privacy policy covers the company’s site and services and does not describe this ping."
          }
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Points to Check Before Rollout",
        items: [
          "**Source builds.** The README’s free-use wording and the install docs’ licence requirement differ, so ask the maker which applies to you.",
          "**Security.** The maker lists SOC 2 Type II and ISO 27001 for enterprise use; ask for the reports before relying on them.",
          "**Capacity.** Desktop counts and speed depend on your hardware."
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
            App: "[OpenHands](/power-local-llm/openhands-review)",
            Platforms: "macOS, Windows, Linux",
            "Price / license": "Free / MIT",
            "Key difference": "An AI software engineer agent without a fleet platform"
          },
          {
            App: "[Goose](/power-local-llm/goose-review)",
            Platforms: "macOS, Windows, Linux",
            "Price / license": "Free / Apache-2.0",
            "Key difference": "Desktop and terminal agent for coding and automation"
          },
          {
            App: "[Agent Zero](/power-local-llm/agent-zero-review)",
            Platforms: "macOS, Windows, Linux",
            "Price / license": "Free / MIT",
            "Key difference": "Small autonomous agent with a web and command-line interface"
          }
        ],
        note: "Check each project’s own page for current terms."
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Can a company use the developer licence?",
            a: "The install docs describe it for individuals, testing and businesses with less than $10M annual revenue or fewer than 250 employees. The full agreement defines the small business case with both limits, so read it before relying on the shorter wording."
          },
          {
            q: "Does Helix run on Windows?",
            a: "No Windows server install is documented. The releases include a Windows command-line client, and the web interface opens in a browser."
          },
          {
            q: "Does Helix include a model?",
            a: "No. The provider guide says Helix bundles no models and routes requests to the providers you configure."
          },
          {
            q: "Which version does this page describe?",
            a: "Release 2.12.85 of 26 December 2026; the project releases often, so newer builds may differ."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Helix suits teams that want many agents on their own servers, a review step before code is merged and control over the model provider. It asks for a licence, capable hardware and some operations work, and it checks in with its maker unless you switch that off. A single developer who wants one free local AI agent will find the alternatives simpler."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Helix repository and README](https://github.com/helixml/helix), read 25 December 2026.",
          "[Release 2.12.84](https://github.com/helixml/helix/releases/tag/2.12.84), 24 December 2026.",
          "[Linux and Kubernetes docs](https://helix.ml/docs/deploy-linux-kubernetes) and [Mac docs](https://helix.ml/docs/install-mac).",
          "[Pricing](https://helix.ml/pricing) and [privacy policy](https://helix.ml/privacy-policy).",
          "[Version ping source code](https://github.com/helixml/helix/blob/main/api/pkg/version/ping.go) and [configuration reference](https://helix.ml/docs/ref-configuration).",
          "[Release 2.12.85](https://github.com/helixml/helix/releases/tag/2.12.85) — newest release."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[OpenHands](/power-local-llm/openhands-review) — an open-source software engineering agent.",
          "[Goose](/power-local-llm/goose-review) — a local-first agent for desktop and terminal.",
          "[Agent Zero](/power-local-llm/agent-zero-review) — a compact autonomous agent.",
          "[Local LLM Software Directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      author: authorRef(),
      headline: "Helix Review: A Desktop Sandbox for Every Coding Agent",
      description: "Helix by HelixML gives each coding agent its own desktop sandbox on a Mac, Linux server or Kubernetes. Setup, requirements, licence and data flow.",
      url: "https://www.promptquorum.com/power-local-llm/helix-review",
      inLanguage: "en",
      datePublished: "2026-12-25",
      dateModified: "2026-12-25",
      publisher: {
        "@type": "Organization",
        name: "PromptQuorum",
        url: "https://www.promptquorum.com"
      },
      educationalLevel: "Advanced",
      proficiencyLevel: "Advanced",
      audience: {
        "@type": "Audience",
        audienceType: "Developers and teams evaluating self-hosted coding agents"
      },
      about: [
        {
          "@type": "Thing",
          name: "Helix"
        },
        {
          "@type": "Thing",
          name: "HelixML"
        },
        {
          "@type": "Thing",
          name: "Coding agents"
        },
        {
          "@type": "Thing",
          name: "Self-hosting"
        }
      ],
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/helix-review"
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
          name: "Helix Review",
          item: "https://www.promptquorum.com/power-local-llm/helix-review"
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
    title: "Helix Review: Eine Desktop-Sandbox für jeden Coding-Agenten",
    seoTitle: "Helix Review: Coding-Agenten mit eigenem Desktop",
    intro: "Helix von [HelixML](https://helix.ml) betreibt eine Flotte von Coding-Agenten mit je eigener Desktop-Sandbox auf einem Mac, einem Linux-Server oder einem Kubernetes-Cluster. Diese Rezension stützt sich auf die offizielle Website, die Dokumentation und das Repository, gelesen am 25. Dezember 2026.",
    metaDescription: "Helix von HelixML gibt jedem Coding-Agenten eine eigene Desktop-Sandbox auf Mac, Linux-Server oder Kubernetes. Einrichtung, Lizenz, Datenfluss.",
    twitterDescription: "Helix gibt jedem Coding-Agenten eine eigene Desktop-Sandbox auf Ihrem Mac, Linux-Server oder Kubernetes-Cluster, mit Planfreigabe vor dem Code.",
    audience: "Entwickler und Teamleitungen, die wissen wollen, was Self-Hosting von Helix kostet, welche Hardware nötig ist und was an den Hersteller gesendet wird.",
    readTime: "7 Min. Lesezeit",
    educationalLevel: "Advanced",
    affiliateDisclosure: false,
    primaryTerm: "helix review",
    targetKeywords: [
      "helix review",
      "helix ml",
      "helixml helix",
      "selbst gehostete coding agenten",
      "helix mac app",
      "helix lizenz",
      "helix self-hosting"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Apple Silicon",
      "NVIDIA GPU",
      "AMD GPU"
    ],
    leadAnswerBlock: "**Helix gibt jedem Coding-Agenten eine eigene Desktop-Sandbox, und Sie geben seinen Plan frei, bevor er Code schreibt.** Es läuft auf Ihrem Mac, Linux-Server oder Kubernetes-Cluster; die selbst gehosteten Wege für Linux, Kubernetes und Mac erfordern eine kostenpflichtige Lizenz.",
    quickAnswerTop: {
      de: {
        question: "Ist das Self-Hosting von Helix kostenlos?",
        answer: "Davon sollten Sie nicht ausgehen. Laut README darf der Quellcode für private, schulische und kleine geschäftliche Nutzung kostenlos ausgeführt werden, die Installationsanleitung verlangt unter Linux oder Kubernetes jedoch eine Lizenz und verweist auf eine Kaufseite.",
        bullets: [
          "Entwicklerlizenz für Linux: ab 199 $ pro Jahr.",
          "Mac-App: 299 $ pro Jahr oder im persönlichen Helix-Cloud-Abo enthalten.",
          "Helix liefert keine Modelle mit; Sie binden einen Anbieter oder lokalen Server an.",
          "Rein lokaler Betrieb auf dem Mac braucht laut Doku mindestens 64 GB Unified Memory."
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
        label: "Vor der Installation von Helix",
        anchor: "before-you-install"
      },
      {
        label: "Was ist Helix?",
        anchor: "what-is-helix"
      },
      {
        label: "Bezugsquelle",
        anchor: "get-it"
      },
      {
        label: "Anforderungen",
        anchor: "requirements"
      },
      {
        label: "Helix einrichten",
        anchor: "setup"
      },
      {
        label: "Wichtigste Funktionen",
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
        label: "Vor dem Rollout prüfen",
        anchor: "who-should-not-use"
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
            text: "Helix ist eine Plattform, die jedem Coding-Agenten eine eigene Desktop-Sandbox auf eigener Hardware oder in der Cloud des Herstellers gibt."
          },
          {
            type: "plain-terms",
            text: "Sie beschreiben eine Aufgabe, ein Agent schreibt einen Plan, Sie geben ihn frei, und der Agent programmiert und öffnet einen Pull Request."
          }
        ],
        items: [
          "Neueste Version: 2.12.85 vom 26. Dezember 2026; der Code wurde zuletzt am 1. Januar 2027 aktualisiert.",
          "Lizenz: ein Abonnementvertrag mit einsehbarem Quellcode, keine Open-Source-Lizenz.",
          "Agenten: Claude Code, Codex, Gemini CLI, Qwen Code, Goose, Zed Agent und weitere mit ACP.",
          "Hersteller: HelixML Inc., Bend, Oregon, USA."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum hat Helix nicht selbst getestet. Diese Rezension stützt sich auf Herstellerseiten, Repository und Quellcode. Preise in US-Dollar; die Preise in Deutschland können abweichen."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Vor der Installation von Helix",
        content: "**Prüfen Sie vor der Installation Lizenz, Speicherbedarf und Versionscheck.**",
        items: [
          "Nicht sofort sichtbar: Das [README](https://github.com/helixml/helix) beschreibt kostenlose Nutzung für kleine Anwender, die [Installationsanleitung](https://helix.ml/docs/deploy-linux-kubernetes) verlangt einen Lizenzschlüssel.",
          "Bekannte Probleme als offene Nutzermeldungen: Eine bittet um einen [privaten Sicherheitskontakt](https://github.com/helixml/helix/issues/3520), eine andere berichtet, dass [Aufgaben-Arbeitsverzeichnisse eine Festplatte füllten](https://github.com/helixml/helix/issues/3461).",
          "Vorsicht: Der [Ping-Quellcode](https://github.com/helixml/helix/blob/main/api/pkg/version/ping.go) sendet stündlich Version, App-Anzahl, Nutzeranzahl und eine Deployment-ID an den Hersteller, sofern nicht deaktiviert.",
          "Alternativen: [OpenHands](/de/power-local-llm/openhands-review), [Goose](/de/power-local-llm/goose-review) oder [Agent Zero](/de/power-local-llm/agent-zero-review), wenn Sie einen kostenlosen Einzelagenten statt einer Flottenplattform wollen."
        ],
        note: "Gelesen am 25. Dezember 2026."
      },
      overview: {
        id: "what-is-helix",
        title: "Was ist Helix?",
        content: [
          "**Helix ist eine Serverplattform, um viele Coding-Agenten parallel zu betreiben, mit einem gemeinsamen Kanban-Board für Planung, Spezifikationsprüfung und Pull Requests.** Jeder Agent erhält eine Sandbox mit Browser, Terminal und Dateisystem, die Sie beobachten und unterbrechen können.",
          "Das [Repository](https://github.com/helixml/helix) nennt außerdem Dokumentensuche, MCP-Server-Unterstützung, Tracing, rollenbasierte Rechte und geplante Aufgaben. Angebunden werden GitHub, GitLab und Azure DevOps."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Bezugsquelle",
        content: [
          "**Es gibt drei selbst gehostete Wege und eine gehostete Cloud; jeder selbst gehostete Weg ist an eine Lizenz gebunden.**"
        ],
        columns: [
          "Option",
          "Bezug"
        ],
        rows: [
          {
            Option: "Mac-App",
            Bezug: "[.dmg über die Mac-Doku herunterladen](https://helix.ml/docs/install-mac); 299 $ pro Jahr"
          },
          {
            Option: "Linux-Server",
            Bezug: "[Ein Installationsskript](https://helix.ml/docs/deploy-linux-kubernetes), Entwicklerlizenz ab 199 $ pro Jahr"
          },
          {
            Option: "Kubernetes",
            Bezug: "[Helm-Charts](https://helix.ml/docs/deploy-linux-kubernetes), Lizenzschlüssel erforderlich"
          },
          {
            Option: "Helix Cloud",
            Bezug: "Vom Hersteller gehostet, 499 € pro Nutzer und Monat in der Eurozone ([Preise](https://helix.ml/pricing))"
          },
          {
            Option: "Website",
            Bezug: "[helix.ml](https://helix.ml)"
          },
          {
            Option: "Datenschutzerklärung",
            Bezug: "[helix.ml/privacy-policy](https://helix.ml/privacy-policy)"
          },
          {
            Option: "Quellcode",
            Bezug: "[helixml/helix](https://github.com/helixml/helix)"
          }
        ],
        note: "Listenpreise des Herstellers am 25. Dezember 2026. Die Preisseite nennt auch Angebote für Unternehmen und Hardware."
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Anforderungen",
        content: [
          "**Die Mac-App braucht Apple Silicon; die Linux-Installation ist mit NVIDIA- oder AMD-GPUs dokumentiert.**"
        ],
        columns: [
          "Punkt",
          "Angaben der Quellen"
        ],
        rows: [
          {
            Punkt: "Mac",
            "Angaben der Quellen": "Apple Silicon (M1 oder neuer), mindestens 16 GB, macOS 14 oder neuer ([Doku](https://helix.ml/docs/install-mac))"
          },
          {
            Punkt: "Agenten-Desktops auf dem Mac",
            "Angaben der Quellen": "Etwa 2 bis 3 bei 16 GB, 6 bis 8 bei 32 GB, 12 bis 15 ab 64 GB"
          },
          {
            Punkt: "Lokale Modelle auf dem Mac",
            "Angaben der Quellen": "Über Ollama ab 64 GB Unified Memory"
          },
          {
            Punkt: "Linux-Server",
            "Angaben der Quellen": "Einzelserver-Installation mit NVIDIA- oder AMD-GPU-Unterstützung"
          },
          {
            Punkt: "Kubernetes",
            "Angaben der Quellen": "Version 1.28 oder neuer; mindestens 8 vCPU und 24 GiB RAM für eine minimale Control Plane; Autopilot-Cluster nicht unterstützt"
          }
        ],
        note: "Alle Werte stammen vom Hersteller."
      },
      setup: {
        id: "setup",
        title: "Helix einrichten",
        content: [
          "**Zuerst eine Lizenz besorgen, dann den Installer für Ihren Weg ausführen.**"
        ],
        numberedItems: [
          "Entwickler- oder Enterprise-Lizenz beim Hersteller holen; die [Installationsanleitung](https://helix.ml/docs/deploy-linux-kubernetes) verlangt sie unter Linux und Kubernetes.",
          "Auf einem Linux-Server mit NVIDIA- oder AMD-GPUs `curl -sL -O https://get.helixml.tech/install.sh && bash install.sh` ausführen (Skript vorher lesen).",
          "`http://localhost:8080` öffnen; der erste registrierte Benutzer wird Administrator.",
          "Auf dem Mac die App aus der [Mac-Doku](https://helix.ml/docs/install-mac) laden, den Assistenten abschließen und unter Account, AI Providers einen KI-Anbieter eintragen.",
          "Unter Kubernetes die Helm-Charts `helix-controlplane` und `helix-sandbox` von https://charts.helixml.tech installieren."
        ]
      },
      features: {
        id: "key-features",
        title: "Wichtigste Funktionen",
        content: [
          "**Laut README und Dokumentation bietet Helix diese Funktionen.**"
        ],
        items: [
          "**Spezifikationsgesteuerte Aufgaben.** Ein Agent schreibt Anforderungen und Arbeitsschritte, die Sie vor dem Programmieren freigeben.",
          "**Freie Modellwahl.** Anbieter sind unter anderem Ollama, LM Studio, vLLM über eine OpenAI-kompatible Schnittstelle und gehostete APIs ([Anbieter-Anleitung](https://helix.ml/docs/guide-llm-providers)).",
          "**Agentenwechsel.** Der Agenten-Harness lässt sich während einer Aufgabe wechseln.",
          "**Offline-Betrieb.** Laut [Betreiberdoku](https://helix.ml/docs/deploy-mac-operators) läuft die Mac-App mit lokalem Modell und lokalem Git-Server ohne Internet."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Anwendungsbeispiele",
        items: [
          "**Änderung nach Spezifikation.** Aufgabe beschreiben, Plan des Agenten prüfen und ihn einen Pull Request öffnen lassen.",
          "**Parallele Aufgaben.** Mehrere Agenten nebeneinander laufen lassen und auf dem Kanban-Board verfolgen.",
          "**Lokale Inferenz.** Auf einem Mac ab 64 GB beschreibt die Doku Modelle über Ollama.",
          "**Teamzugriff.** Eine Mac-Installation im LAN freigeben, damit Kollegen sie im Browser öffnen."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        items: [
          "**Kein GPU-Kontingent.** Bei neuen AWS-, Azure- oder Google-Cloud-Konten ist das GPU-Kontingent standardmäßig 0.",
          "**Autopilot-Cluster.** AKS-, EKS- und GKE-Autopilot werden nicht unterstützt, weil die Sandboxes privilegierte Pods brauchen.",
          "**Offene LAN-Freigabe.** Laut [Betreiber-Doku](https://helix.ml/docs/deploy-mac-operators) gibt es auf der LAN-Adresse standardmäßig keine Anmeldung je Benutzer.",
          "**Arbeitsverzeichnisse anhäufen.** Eine offene [Nutzermeldung](https://github.com/helixml/helix/issues/3461) berichtet, dass abgeschlossene Aufgaben eine Festplatte füllten."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Datenfluss und Datenschutz",
        content: [
          "**Wohin Ihr Code gelangt, hängt vom gewählten Modellanbieter ab.** Laut Mac-Doku bleiben Zugangsdaten und Code auf Ihrem Rechner, ein gehosteter Anbieter wie Anthropic oder OpenAI erhält aber weiterhin die Prompts des Agenten.",
          "Der Quellcode des [Versions-Pings](https://github.com/helixml/helix/blob/main/api/pkg/version/ping.go) zeigt eine stündliche Anfrage an den Server des Herstellers mit Helix-Version, Anzahl der Apps und Nutzer, einer aus dem Lizenzschlüssel abgeleiteten Deployment-ID und gegebenenfalls der Edition. Die [Konfigurationsreferenz](https://helix.ml/docs/ref-configuration) dokumentiert HELIX_DISABLE_VERSION_CHECK zum Abschalten.",
          "Laut Doku hat die [LAN-Freigabe](https://helix.ml/docs/deploy-mac-operators) der Mac-App standardmäßig keine Anmeldung pro Nutzer an der LAN-Adresse."
        ],
        callouts: [
          {
            type: "note",
            text: "Die Beschreibung des Pings beruht auf dem Quellcode im Hauptzweig. Die Datenschutzerklärung der Website behandelt Website und Dienste des Unternehmens und beschreibt diesen Ping nicht."
          }
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Vor dem Rollout prüfen",
        items: [
          "**Eigene Builds.** Die Gratisnutzung laut README und die Lizenzpflicht laut Installationsanleitung weichen voneinander ab; fragen Sie den Hersteller, was für Sie gilt.",
          "**Sicherheit.** Der Hersteller nennt SOC 2 Type II und ISO 27001 für den Unternehmenseinsatz; lassen Sie sich die Berichte geben, bevor Sie darauf bauen.",
          "**Kapazität.** Zahl der Desktops und Tempo hängen von Ihrer Hardware ab."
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
            App: "[OpenHands](/de/power-local-llm/openhands-review)",
            Plattformen: "macOS, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            Hauptunterschied: "KI-Softwareentwickler-Agent ohne Flottenplattform"
          },
          {
            App: "[Goose](/de/power-local-llm/goose-review)",
            Plattformen: "macOS, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / Apache-2.0",
            Hauptunterschied: "Desktop- und Terminal-Agent für Code und Automatisierung"
          },
          {
            App: "[Agent Zero](/de/power-local-llm/agent-zero-review)",
            Plattformen: "macOS, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            Hauptunterschied: "Kleiner autonomer Agent mit Web- und Kommandozeilenoberfläche"
          }
        ],
        note: "Aktuelle Bedingungen auf der jeweiligen Projektseite prüfen."
      },
      faq: {
        id: "faq",
        title: "Häufig gestellte Fragen",
        faqs: [
          {
            q: "Darf ein Unternehmen die Entwicklerlizenz nutzen?",
            a: "Die Installationsanleitung nennt Einzelpersonen, Tests und Firmen mit weniger als 10 Mio. $ Jahresumsatz oder weniger als 250 Beschäftigten. Der vollständige Vertrag verlangt für kleine Unternehmen beide Grenzen; lesen Sie ihn, bevor Sie sich auf die Kurzfassung verlassen."
          },
          {
            q: "Läuft Helix unter Windows?",
            a: "Eine Windows-Serverinstallation ist nicht dokumentiert. Die Releases enthalten einen Windows-Kommandozeilenclient, die Weboberfläche öffnet im Browser."
          },
          {
            q: "Bringt Helix ein Modell mit?",
            a: "Nein. Laut Anbieter-Anleitung liefert Helix keine Modelle und leitet Anfragen an die von Ihnen eingerichteten Anbieter."
          },
          {
            q: "Welche Version beschreibt diese Seite?",
            a: "Version 2.12.85 vom 26. Dezember 2026; das Projekt veröffentlicht häufig, neuere Builds können abweichen."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: "Helix passt zu Teams, die viele Agenten auf eigenen Servern, eine Prüfung vor dem Merge und Kontrolle über den Modellanbieter wollen. Dafür sind Lizenz, leistungsfähige Hardware und Betriebsaufwand nötig, und die Software meldet sich beim Hersteller, sofern Sie das nicht abschalten. Wer allein einen kostenlosen lokalen KI-Agenten sucht, ist mit den Alternativen einfacher bedient."
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[Helix-Repository und README](https://github.com/helixml/helix), gelesen am 25. Dezember 2026.",
          "[Release 2.12.84](https://github.com/helixml/helix/releases/tag/2.12.84), 24. Dezember 2026.",
          "[Linux- und Kubernetes-Doku](https://helix.ml/docs/deploy-linux-kubernetes) und [Mac-Doku](https://helix.ml/docs/install-mac).",
          "[Preise](https://helix.ml/pricing) und [Datenschutzerklärung](https://helix.ml/privacy-policy).",
          "[Quellcode des Versions-Pings](https://github.com/helixml/helix/blob/main/api/pkg/version/ping.go) und [Konfigurationsreferenz](https://helix.ml/docs/ref-configuration).",
          "[Version 2.12.85](https://github.com/helixml/helix/releases/tag/2.12.85) — neueste Version."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterführende Artikel",
        items: [
          "[OpenHands](/de/power-local-llm/openhands-review) — ein quelloffener Agent für Softwareentwicklung.",
          "[Goose](/de/power-local-llm/goose-review) — ein lokal ausgerichteter Agent für Desktop und Terminal.",
          "[Agent Zero](/de/power-local-llm/agent-zero-review) — ein kompakter autonomer Agent.",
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
    title: "Helix Avis : un bureau isolé pour chaque agent de code",
    seoTitle: "Helix Avis : des agents de code, chacun son bureau",
    intro: "Helix, de [HelixML](https://helix.ml), fait tourner une flotte d’agents de code, chacun avec son bureau isolé, sur un Mac, un serveur Linux ou un cluster Kubernetes. Cet avis s’appuie sur le site officiel, la documentation et le dépôt, lus le 25 décembre 2026.",
    metaDescription: "Helix de HelixML donne à chaque agent de code son bureau isolé sur Mac, serveur Linux ou Kubernetes. Installation, prérequis, licence, données.",
    twitterDescription: "Helix donne à chaque agent de code son bureau isolé sur votre Mac, serveur Linux ou cluster Kubernetes, avec validation du plan avant le code.",
    audience: "Développeurs et responsables d’équipe qui veulent savoir ce que coûte l’auto-hébergement de Helix, quel matériel il faut et ce qui est envoyé à l’éditeur.",
    readTime: "7 min de lecture",
    educationalLevel: "Advanced",
    affiliateDisclosure: false,
    primaryTerm: "helix avis",
    targetKeywords: [
      "helix avis",
      "helix ml",
      "helixml helix",
      "agents de code auto-hébergés",
      "helix app mac",
      "helix licence",
      "helix auto-hébergement"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Apple Silicon",
      "NVIDIA GPU",
      "AMD GPU"
    ],
    leadAnswerBlock: "**Helix donne à chaque agent de code son propre bureau isolé, et vous validez son plan avant qu’il écrive du code.** Il tourne sur votre Mac, serveur Linux ou cluster Kubernetes ; les voies auto-hébergées Linux, Kubernetes et Mac demandent une licence payante.",
    quickAnswerTop: {
      fr: {
        question: "L’auto-hébergement de Helix est-il gratuit ?",
        answer: "Ne le tenez pas pour acquis. Le README indique que le code source peut être exécuté gratuitement pour un usage personnel, éducatif ou de petite entreprise, mais la documentation exige une licence sous Linux ou Kubernetes et renvoie vers une page d’achat.",
        bullets: [
          "Licence développeur pour Linux : à partir de 199 $ par an.",
          "App Mac : 299 $ par an, ou incluse dans un abonnement personnel Helix Cloud.",
          "Helix n’embarque aucun modèle ; vous reliez un fournisseur ou un serveur local.",
          "Un usage entièrement local sur Mac demande au moins 64 Go de mémoire unifiée, selon la documentation."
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
        label: "Avant d’installer Helix",
        anchor: "before-you-install"
      },
      {
        label: "Qu’est-ce que Helix ?",
        anchor: "what-is-helix"
      },
      {
        label: "Où l’obtenir",
        anchor: "get-it"
      },
      {
        label: "Prérequis",
        anchor: "requirements"
      },
      {
        label: "Installer Helix",
        anchor: "setup"
      },
      {
        label: "Fonctions principales",
        anchor: "key-features"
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
        label: "Flux de données et confidentialité",
        anchor: "privacy"
      },
      {
        label: "Points à vérifier avant le déploiement",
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
            text: "Helix est une plateforme qui donne à chaque agent de code son propre bureau isolé, sur votre matériel ou dans le cloud de l’éditeur."
          },
          {
            type: "plain-terms",
            text: "Vous décrivez une tâche, un agent rédige un plan, vous l’approuvez, puis il code et ouvre une pull request."
          }
        ],
        items: [
          "Dernière version : 2.12.85, du 26 décembre 2026 ; code mis à jour le 1er janvier 2027.",
          "Licence : un contrat d’abonnement à code consultable, pas une licence open source.",
          "Agents : Claude Code, Codex, Gemini CLI, Qwen Code, Goose, Zed Agent et d’autres compatibles ACP.",
          "Éditeur : HelixML Inc., Bend, Oregon, États-Unis."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum n’a pas testé Helix en conditions réelles. Cet avis s’appuie sur les pages de l’éditeur, le dépôt et le code source. Prix en dollars US ; les prix en France peuvent varier."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Avant d’installer Helix",
        content: "**Vérifiez la licence, la mémoire nécessaire et la vérification de version avant d’installer.**",
        items: [
          "Pas visible d’emblée : le [README](https://github.com/helixml/helix) décrit un usage gratuit pour les petits utilisateurs, tandis que la [documentation d’installation](https://helix.ml/docs/deploy-linux-kubernetes) exige une clé de licence.",
          "Problèmes connus, sous forme de signalements ouverts d’utilisateurs : l’un demande un [contact de sécurité privé](https://github.com/helixml/helix/issues/3520), un autre dit que des [espaces de travail terminés ont rempli un disque](https://github.com/helixml/helix/issues/3461).",
          "Prudence : le [code du ping](https://github.com/helixml/helix/blob/main/api/pkg/version/ping.go) envoie chaque heure à l’éditeur la version, le nombre d’apps et d’utilisateurs et un identifiant de déploiement, sauf désactivation.",
          "Alternatives : [OpenHands](/fr/power-local-llm/openhands-review), [Goose](/fr/power-local-llm/goose-review) ou [Agent Zero](/fr/power-local-llm/agent-zero-review) si vous voulez un agent gratuit plutôt qu’une plateforme de flotte."
        ],
        note: "Lu le 25 décembre 2026."
      },
      overview: {
        id: "what-is-helix",
        title: "Qu’est-ce que Helix ?",
        content: [
          "**Helix est une plateforme serveur pour exécuter de nombreux agents de code en parallèle, avec un tableau Kanban partagé pour la planification, la relecture des spécifications et les pull requests.** Chaque agent dispose d’un bac à sable avec navigateur, terminal et fichiers, que vous pouvez observer et interrompre.",
          "Le [dépôt](https://github.com/helixml/helix) mentionne aussi la recherche documentaire, la prise en charge de serveurs MCP, le traçage, les droits par rôle et les tâches planifiées. Il se connecte à GitHub, GitLab et Azure DevOps."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Où l’obtenir",
        content: [
          "**Trois voies auto-hébergées et un cloud hébergé existent ; chaque voie auto-hébergée est liée à une licence.**"
        ],
        columns: [
          "Option",
          "Comment l’obtenir"
        ],
        rows: [
          {
            Option: "App Mac",
            "Comment l’obtenir": "[Télécharger le .dmg depuis la doc Mac](https://helix.ml/docs/install-mac) ; 299 $ par an"
          },
          {
            Option: "Serveur Linux",
            "Comment l’obtenir": "[Un script d’installation](https://helix.ml/docs/deploy-linux-kubernetes), licence développeur à partir de 199 $ par an"
          },
          {
            Option: "Kubernetes",
            "Comment l’obtenir": "[Charts Helm](https://helix.ml/docs/deploy-linux-kubernetes), clé de licence obligatoire"
          },
          {
            Option: "Helix Cloud",
            "Comment l’obtenir": "Hébergé par l’éditeur, 499 € par utilisateur et par mois en zone euro ([tarifs](https://helix.ml/pricing))"
          },
          {
            Option: "Site web",
            "Comment l’obtenir": "[helix.ml](https://helix.ml)"
          },
          {
            Option: "Confidentialité",
            "Comment l’obtenir": "[helix.ml/privacy-policy](https://helix.ml/privacy-policy)"
          },
          {
            Option: "Code source",
            "Comment l’obtenir": "[helixml/helix](https://github.com/helixml/helix)"
          }
        ],
        note: "Prix affichés par l’éditeur le 25 décembre 2026. La page des tarifs présente aussi des offres pour entreprises et matériel."
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Prérequis",
        content: [
          "**L’app Mac exige Apple Silicon ; l’installation Linux est documentée avec des GPU NVIDIA ou AMD.**"
        ],
        columns: [
          "Élément",
          "Ce qu’indiquent les sources"
        ],
        rows: [
          {
            "Élément": "Mac",
            "Ce qu’indiquent les sources": "Apple Silicon (M1 ou plus récent), 16 Go ou plus, macOS 14 ou plus récent ([doc](https://helix.ml/docs/install-mac))"
          },
          {
            "Élément": "Bureaux d’agents sur Mac",
            "Ce qu’indiquent les sources": "Environ 2 à 3 avec 16 Go, 6 à 8 avec 32 Go, 12 à 15 avec 64 Go ou plus"
          },
          {
            "Élément": "Modèles locaux sur Mac",
            "Ce qu’indiquent les sources": "Via Ollama à partir de 64 Go de mémoire unifiée"
          },
          {
            "Élément": "Serveur Linux",
            "Ce qu’indiquent les sources": "Installation sur un serveur avec prise en charge GPU NVIDIA ou AMD"
          },
          {
            "Élément": "Kubernetes",
            "Ce qu’indiquent les sources": "Version 1.28 ou plus ; au moins 8 vCPU et 24 Gio de RAM pour un plan de contrôle minimal ; clusters Autopilot non pris en charge"
          }
        ],
        note: "Tous les chiffres viennent de l’éditeur."
      },
      setup: {
        id: "setup",
        title: "Installer Helix",
        content: [
          "**Obtenez d’abord une licence, puis lancez l’installation de votre voie.**"
        ],
        numberedItems: [
          "Prenez une licence développeur ou entreprise ; la [documentation d’installation](https://helix.ml/docs/deploy-linux-kubernetes) l’exige sous Linux et Kubernetes.",
          "Sur un serveur Linux avec GPU NVIDIA ou AMD, lancez `curl -sL -O https://get.helixml.tech/install.sh && bash install.sh` (lisez d’abord le script).",
          "Ouvrez `http://localhost:8080` ; le premier utilisateur inscrit devient administrateur.",
          "Sur Mac, téléchargez l’app depuis la [documentation Mac](https://helix.ml/docs/install-mac), terminez l’assistant et ajoutez un fournisseur d’IA dans Account, AI Providers.",
          "Sur Kubernetes, installez les charts Helm `helix-controlplane` et `helix-sandbox` depuis https://charts.helixml.tech."
        ]
      },
      features: {
        id: "key-features",
        title: "Fonctions principales",
        content: [
          "**Selon le README et la documentation, Helix propose ces fonctions.**"
        ],
        items: [
          "**Tâches guidées par spécification.** Un agent rédige exigences et découpage que vous approuvez avant qu’il code.",
          "**Choix du modèle.** Parmi les fournisseurs : Ollama, LM Studio, vLLM via une interface compatible OpenAI et des API hébergées ([guide des fournisseurs](https://helix.ml/docs/guide-llm-providers)).",
          "**Changement d’agent.** Vous pouvez changer d’agent au cours d’une tâche.",
          "**Fonctionnement hors ligne.** La [doc opérateur](https://helix.ml/docs/deploy-mac-operators) indique que l’app Mac fonctionne sans internet avec un modèle et un serveur git locaux."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemples d’utilisation",
        items: [
          "**Modification guidée par spécification.** Décrivez la tâche, relisez le plan puis laissez l’agent ouvrir une pull request.",
          "**Tâches en parallèle.** Faites tourner plusieurs agents et suivez-les sur le tableau Kanban.",
          "**Inférence locale.** Sur un Mac de 64 Go ou plus, la documentation décrit des modèles via Ollama.",
          "**Accès d’équipe.** Partagez une installation Mac sur le réseau local pour l’ouvrir depuis un navigateur."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs courantes",
        items: [
          "**Aucun quota GPU.** Sur un compte AWS, Azure ou Google Cloud neuf, le quota GPU vaut 0 par défaut.",
          "**Clusters Autopilot.** AKS, EKS et GKE Autopilot ne sont pas pris en charge, les bacs à sable exigeant des pods privilégiés.",
          "**Partage réseau ouvert.** La [documentation d’exploitation](https://helix.ml/docs/deploy-mac-operators) indique qu’il n’y a pas d’authentification par utilisateur sur l’adresse LAN par défaut.",
          "**Laisser s’accumuler les espaces de travail.** Un [signalement ouvert](https://github.com/helixml/helix/issues/3461) d’utilisateur indique que des tâches terminées ont rempli un disque."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flux de données et confidentialité",
        content: [
          "**La destination de votre code dépend du fournisseur de modèle choisi.** La doc Mac indique que identifiants et code restent sur votre machine, mais un fournisseur hébergé comme Anthropic ou OpenAI reçoit toujours les prompts envoyés par l’agent.",
          "Le code source du [ping de version](https://github.com/helixml/helix/blob/main/api/pkg/version/ping.go) montre une requête horaire vers le serveur de l’éditeur avec la version de Helix, le nombre d’apps et d’utilisateurs, un identifiant dérivé de la clé de licence et, le cas échéant, l’édition. La [référence de configuration](https://helix.ml/docs/ref-configuration) documente HELIX_DISABLE_VERSION_CHECK pour la désactiver.",
          "La documentation précise aussi que le [partage LAN](https://helix.ml/docs/deploy-mac-operators) de l’app Mac n’a pas d’authentification par utilisateur par défaut."
        ],
        callouts: [
          {
            type: "note",
            text: "La description du ping vient de la lecture du code de la branche principale. La politique de confidentialité du site couvre le site et les services de la société et ne décrit pas ce ping."
          }
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Points à vérifier avant le déploiement",
        items: [
          "**Builds depuis les sources.** La gratuité annoncée dans le README et la licence exigée par la documentation diffèrent : demandez à l’éditeur ce qui s’applique.",
          "**Sécurité.** L’éditeur cite SOC 2 Type II et ISO 27001 pour l’entreprise ; demandez les rapports avant de vous y fier.",
          "**Capacité.** Le nombre de bureaux et la vitesse dépendent de votre matériel."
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
            Application: "[OpenHands](/fr/power-local-llm/openhands-review)",
            Plateformes: "macOS, Windows, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Agent ingénieur logiciel sans plateforme de flotte"
          },
          {
            Application: "[Goose](/fr/power-local-llm/goose-review)",
            Plateformes: "macOS, Windows, Linux",
            "Prix / licence": "Gratuit / Apache-2.0",
            "Différence principale": "Agent de bureau et de terminal pour code et automatisation"
          },
          {
            Application: "[Agent Zero](/fr/power-local-llm/agent-zero-review)",
            Plateformes: "macOS, Windows, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Petit agent autonome avec interface web et ligne de commande"
          }
        ],
        note: "Vérifiez les conditions à jour sur chaque page de projet."
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "Une entreprise peut-elle utiliser la licence développeur ?",
            a: "La documentation la destine aux particuliers, aux tests et aux entreprises de moins de 10 M$ de revenu annuel ou de moins de 250 salariés. Le contrat complet exige les deux seuils pour la petite entreprise : lisez-le avant de vous fier à la version courte."
          },
          {
            q: "Helix tourne-t-il sous Windows ?",
            a: "Aucune installation serveur Windows n’est documentée. Les versions publiées incluent un client en ligne de commande Windows, et l’interface web s’ouvre dans un navigateur."
          },
          {
            q: "Helix inclut-il un modèle ?",
            a: "Non. Selon le guide, Helix n’embarque aucun modèle et transmet les requêtes aux fournisseurs que vous configurez."
          },
          {
            q: "Quelle version cette page décrit-elle ?",
            a: "La version 2.12.85 du 26 décembre 2026 ; le projet publie souvent, les versions suivantes peuvent différer."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Helix convient aux équipes qui veulent de nombreux agents sur leurs serveurs, une relecture avant fusion et le choix du fournisseur de modèle. Il demande une licence, du matériel solide et du travail d’exploitation, et contacte son éditeur tant que vous ne coupez pas cette vérification. Un développeur seul qui cherche un agent d’IA locale gratuit trouvera les alternatives plus simples."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Dépôt et README de Helix](https://github.com/helixml/helix), lus le 25 décembre 2026.",
          "[Version 2.12.84](https://github.com/helixml/helix/releases/tag/2.12.84), 24 décembre 2026.",
          "[Doc Linux et Kubernetes](https://helix.ml/docs/deploy-linux-kubernetes) et [doc Mac](https://helix.ml/docs/install-mac).",
          "[Tarifs](https://helix.ml/pricing) et [confidentialité](https://helix.ml/privacy-policy).",
          "[Code du ping de version](https://github.com/helixml/helix/blob/main/api/pkg/version/ping.go) et [référence de configuration](https://helix.ml/docs/ref-configuration).",
          "[Version 2.12.85](https://github.com/helixml/helix/releases/tag/2.12.85) — dernière version."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "À lire aussi",
        items: [
          "[OpenHands](/fr/power-local-llm/openhands-review) — un agent open source de développement logiciel.",
          "[Goose](/fr/power-local-llm/goose-review) — un agent local pour bureau et terminal.",
          "[Agent Zero](/fr/power-local-llm/agent-zero-review) — un agent autonome compact.",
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
    title: "Helix Reseña: un escritorio aislado para cada agente",
    seoTitle: "Helix Reseña: agentes de código con escritorio propio",
    intro: "Helix, de [HelixML](https://helix.ml), ejecuta una flota de agentes de programación, cada uno con su propio escritorio aislado, en un Mac, un servidor Linux o un clúster Kubernetes. Esta reseña se basa en el sitio oficial, la documentación y el repositorio, leídos el 25 de diciembre de 2026.",
    metaDescription: "Helix de HelixML da a cada agente de código su escritorio aislado en Mac, servidor Linux o Kubernetes. Instalación, requisitos, licencia y datos.",
    twitterDescription: "Helix da a cada agente de programación su propio escritorio aislado en tu Mac, servidor Linux o Kubernetes, con revisión del plan antes del código.",
    audience: "Desarrolladores y responsables de equipo que quieren saber cuánto cuesta autoalojar Helix, qué hardware pide y qué envía al fabricante.",
    readTime: "7 min de lectura",
    educationalLevel: "Advanced",
    affiliateDisclosure: false,
    primaryTerm: "helix reseña",
    targetKeywords: [
      "helix reseña",
      "helix ml",
      "helixml helix",
      "agentes de programación autoalojados",
      "helix app mac",
      "helix licencia",
      "helix autoalojado"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Apple Silicon",
      "NVIDIA GPU",
      "AMD GPU"
    ],
    leadAnswerBlock: "**Helix da a cada agente de programación su propio escritorio aislado, y tú apruebas su plan antes de que escriba código.** Funciona en tu Mac, servidor Linux o clúster Kubernetes; las vías autoalojadas para Linux, Kubernetes y Mac requieren una licencia de pago.",
    quickAnswerTop: {
      es: {
        question: "¿Es gratis autoalojar Helix?",
        answer: "No lo des por hecho. El README dice que el código puede ejecutarse gratis para uso personal, educativo o de pequeña empresa, pero la documentación exige una licencia en Linux o Kubernetes y enlaza a una página de compra.",
        bullets: [
          "Licencia de desarrollador para Linux: desde 199 $ al año.",
          "App de Mac: 299 $ al año, o incluida en una suscripción personal de Helix Cloud.",
          "Helix no trae modelos; tú conectas un proveedor o un servidor local.",
          "El uso totalmente local en Mac pide 64 GB o más de memoria unificada, según la documentación."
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
        label: "Antes de instalar Helix",
        anchor: "before-you-install"
      },
      {
        label: "¿Qué es Helix?",
        anchor: "what-is-helix"
      },
      {
        label: "Dónde conseguirlo",
        anchor: "get-it"
      },
      {
        label: "Requisitos",
        anchor: "requirements"
      },
      {
        label: "Cómo instalar Helix",
        anchor: "setup"
      },
      {
        label: "Funciones principales",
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
        label: "Puntos a revisar antes de desplegar",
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
            text: "Helix es una plataforma que da a cada agente de programación su propio escritorio aislado, en tu hardware o en la nube del fabricante."
          },
          {
            type: "plain-terms",
            text: "Describes una tarea, un agente escribe un plan, lo apruebas y el agente programa y abre un pull request."
          }
        ],
        items: [
          "Última versión: 2.12.85, del 26 de diciembre de 2026; código actualizado el 1 de enero de 2027.",
          "Licencia: un contrato de suscripción con código disponible, no una licencia de código abierto.",
          "Agentes: Claude Code, Codex, Gemini CLI, Qwen Code, Goose, Zed Agent y otros compatibles con ACP.",
          "Fabricante: HelixML Inc., Bend, Oregón, Estados Unidos."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum no ha probado Helix en la práctica. Esta reseña se basa en las páginas del fabricante, el repositorio y el código fuente."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar Helix",
        content: "**Revisa la licencia, la memoria necesaria y la comprobación de versión antes de instalar.**",
        items: [
          "No se ve de entrada: el [README](https://github.com/helixml/helix) describe uso gratuito para usuarios pequeños, pero la [documentación de instalación](https://helix.ml/docs/deploy-linux-kubernetes) exige una clave de licencia.",
          "Problemas conocidos, como avisos abiertos de usuarios: uno pide un [contacto privado de seguridad](https://github.com/helixml/helix/issues/3520) y otro dice que [espacios de trabajo terminados llenaron un disco](https://github.com/helixml/helix/issues/3461).",
          "Cuidado: el [código del ping](https://github.com/helixml/helix/blob/main/api/pkg/version/ping.go) envía cada hora al fabricante la versión, el número de apps y usuarios y un identificador de despliegue, salvo que se desactive.",
          "Alternativas: [OpenHands](/es/power-local-llm/openhands-review), [Goose](/es/power-local-llm/goose-review) o [Agent Zero](/es/power-local-llm/agent-zero-review) si quieres un agente gratuito en vez de una plataforma de flota."
        ],
        note: "Leído el 25 de diciembre de 2026."
      },
      overview: {
        id: "what-is-helix",
        title: "¿Qué es Helix?",
        content: [
          "**Helix es una plataforma de servidor para ejecutar muchos agentes de programación en paralelo, con un tablero Kanban compartido para planificar, revisar especificaciones y gestionar pull requests.** Cada agente recibe un entorno aislado con navegador, terminal y archivos que puedes observar e interrumpir.",
          "El [repositorio](https://github.com/helixml/helix) menciona además búsqueda en documentos, soporte de servidores MCP, trazas, permisos por rol y tareas programadas. Se conecta con GitHub, GitLab y Azure DevOps."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Dónde conseguirlo",
        content: [
          "**Hay tres vías autoalojadas y una nube alojada; cada vía autoalojada va ligada a una licencia.**"
        ],
        columns: [
          "Opción",
          "Cómo conseguirlo"
        ],
        rows: [
          {
            "Opción": "App de Mac",
            "Cómo conseguirlo": "[Descargar el .dmg desde la documentación de Mac](https://helix.ml/docs/install-mac); 299 $ al año"
          },
          {
            "Opción": "Servidor Linux",
            "Cómo conseguirlo": "[Un script de instalación](https://helix.ml/docs/deploy-linux-kubernetes), licencia de desarrollador desde 199 $ al año"
          },
          {
            "Opción": "Kubernetes",
            "Cómo conseguirlo": "[Charts de Helm](https://helix.ml/docs/deploy-linux-kubernetes), requiere clave de licencia"
          },
          {
            "Opción": "Helix Cloud",
            "Cómo conseguirlo": "Alojado por el fabricante, 499 € por usuario y mes en la eurozona ([precios](https://helix.ml/pricing))"
          },
          {
            "Opción": "Sitio web",
            "Cómo conseguirlo": "[helix.ml](https://helix.ml)"
          },
          {
            "Opción": "Política de privacidad",
            "Cómo conseguirlo": "[helix.ml/privacy-policy](https://helix.ml/privacy-policy)"
          },
          {
            "Opción": "Código fuente",
            "Cómo conseguirlo": "[helixml/helix](https://github.com/helixml/helix)"
          }
        ],
        note: "Precios publicados por el fabricante el 25 de diciembre de 2026. La página de precios incluye también ofertas para empresas y hardware."
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Requisitos",
        content: [
          "**La app de Mac requiere Apple Silicon; la instalación en Linux está documentada con GPU NVIDIA o AMD.**"
        ],
        columns: [
          "Aspecto",
          "Lo que dicen las fuentes"
        ],
        rows: [
          {
            Aspecto: "Mac",
            "Lo que dicen las fuentes": "Apple Silicon (M1 o posterior), 16 GB o más, macOS 14 o posterior ([documentación](https://helix.ml/docs/install-mac))"
          },
          {
            Aspecto: "Escritorios de agentes en Mac",
            "Lo que dicen las fuentes": "Unos 2 o 3 con 16 GB, de 6 a 8 con 32 GB y de 12 a 15 con 64 GB o más"
          },
          {
            Aspecto: "Modelos locales en Mac",
            "Lo que dicen las fuentes": "Mediante Ollama con 64 GB o más de memoria unificada"
          },
          {
            Aspecto: "Servidor Linux",
            "Lo que dicen las fuentes": "Instalación en un solo servidor con soporte para GPU NVIDIA o AMD"
          },
          {
            Aspecto: "Kubernetes",
            "Lo que dicen las fuentes": "Versión 1.28 o posterior; al menos 8 vCPU y 24 GiB de RAM para un plano de control mínimo; no se admiten clústeres Autopilot"
          }
        ],
        note: "Todas las cifras son del fabricante."
      },
      setup: {
        id: "setup",
        title: "Cómo instalar Helix",
        content: [
          "**Consigue primero una licencia y después ejecuta el instalador de tu vía.**"
        ],
        numberedItems: [
          "Obtén una licencia de desarrollador o empresa; la [documentación de instalación](https://helix.ml/docs/deploy-linux-kubernetes) la exige en Linux y Kubernetes.",
          "En un servidor Linux con GPU NVIDIA o AMD, ejecuta `curl -sL -O https://get.helixml.tech/install.sh && bash install.sh` (lee antes el script).",
          "Abre `http://localhost:8080`; el primer usuario registrado es el administrador.",
          "En Mac, descarga la app desde la [documentación de Mac](https://helix.ml/docs/install-mac), completa el asistente y añade un proveedor de IA en Account, AI Providers.",
          "En Kubernetes, instala los charts de Helm `helix-controlplane` y `helix-sandbox` desde https://charts.helixml.tech."
        ]
      },
      features: {
        id: "key-features",
        title: "Funciones principales",
        content: [
          "**Según el README y la documentación, Helix ofrece estas funciones.**"
        ],
        items: [
          "**Tareas guiadas por especificación.** Un agente escribe requisitos y pasos que apruebas antes de que programe.",
          "**Modelo a elegir.** Entre los proveedores están Ollama, LM Studio, vLLM mediante una interfaz compatible con OpenAI y API alojadas ([guía de proveedores](https://helix.ml/docs/guide-llm-providers)).",
          "**Cambio de agente.** Puedes cambiar de agente durante una tarea.",
          "**Funcionamiento sin conexión.** La [guía del operador](https://helix.ml/docs/deploy-mac-operators) dice que la app de Mac funciona sin internet con un modelo y un servidor git locales."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Ejemplos de uso",
        items: [
          "**Cambio guiado por especificación.** Describe la tarea, revisa el plan y deja que el agente abra un pull request.",
          "**Tareas en paralelo.** Ejecuta varios agentes a la vez y síguelos en el tablero Kanban.",
          "**Inferencia local.** En un Mac de 64 GB o más, la documentación describe modelos mediante Ollama.",
          "**Acceso del equipo.** Comparte una instalación de Mac en la red local para abrirla en el navegador."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores comunes",
        items: [
          "**Sin cuota de GPU.** En cuentas nuevas de AWS, Azure o Google Cloud la cuota de GPU es 0 por defecto.",
          "**Clústeres Autopilot.** AKS, EKS y GKE Autopilot no son compatibles porque los sandboxes necesitan pods privilegiados.",
          "**Uso compartido abierto.** La [documentación de operación](https://helix.ml/docs/deploy-mac-operators) indica que por defecto no hay autenticación por usuario en la dirección LAN.",
          "**Acumular espacios de trabajo.** Un [aviso abierto](https://github.com/helixml/helix/issues/3461) de un usuario dice que tareas terminadas llenaron un disco."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flujo de datos y privacidad",
        content: [
          "**Adónde va tu código depende del proveedor de modelos que elijas.** La documentación de Mac dice que credenciales y código se quedan en tu equipo, pero un proveedor alojado como Anthropic u OpenAI sigue recibiendo los prompts del agente.",
          "El código del [ping de versión](https://github.com/helixml/helix/blob/main/api/pkg/version/ping.go) muestra una petición cada hora al servidor del fabricante con la versión de Helix, el número de apps y usuarios, un identificador derivado de la clave de licencia y, si existe, la edición. La [referencia de configuración](https://helix.ml/docs/ref-configuration) documenta HELIX_DISABLE_VERSION_CHECK para desactivarlo.",
          "La documentación indica además que el [uso compartido en red local](https://helix.ml/docs/deploy-mac-operators) de la app de Mac no tiene autenticación por usuario por defecto."
        ],
        callouts: [
          {
            type: "note",
            text: "La descripción del ping procede de leer el código de la rama principal. La política de privacidad cubre el sitio y los servicios de la empresa y no describe este ping."
          }
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Puntos a revisar antes de desplegar",
        items: [
          "**Compilaciones propias.** El uso gratuito que describe el README y la licencia que exige la documentación difieren; pregunta al fabricante cuál te corresponde.",
          "**Seguridad.** El fabricante cita SOC 2 Type II e ISO 27001 para empresas; pide los informes antes de confiar en ellos.",
          "**Capacidad.** El número de escritorios y la velocidad dependen de tu hardware."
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
            "Aplicación": "[OpenHands](/es/power-local-llm/openhands-review)",
            Plataformas: "macOS, Windows, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia clave": "Agente ingeniero de software sin plataforma de flota"
          },
          {
            "Aplicación": "[Goose](/es/power-local-llm/goose-review)",
            Plataformas: "macOS, Windows, Linux",
            "Precio / licencia": "Gratis / Apache-2.0",
            "Diferencia clave": "Agente de escritorio y terminal para código y automatización"
          },
          {
            "Aplicación": "[Agent Zero](/es/power-local-llm/agent-zero-review)",
            Plataformas: "macOS, Windows, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia clave": "Agente autónomo pequeño con interfaz web y de línea de comandos"
          }
        ],
        note: "Comprueba las condiciones actuales en cada proyecto."
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Puede una empresa usar la licencia de desarrollador?",
            a: "La documentación la describe para particulares, pruebas y empresas con menos de 10 millones de dólares de ingresos anuales o menos de 250 empleados. El contrato completo exige ambos límites para la pequeña empresa, así que léelo antes de fiarte del texto breve."
          },
          {
            q: "¿Funciona Helix en Windows?",
            a: "No hay instalación de servidor para Windows documentada. Las versiones incluyen un cliente de línea de comandos para Windows y la interfaz web se abre en el navegador."
          },
          {
            q: "¿Incluye Helix un modelo?",
            a: "No. La guía dice que Helix no trae modelos y envía las peticiones a los proveedores que configures."
          },
          {
            q: "¿Qué versión describe esta página?",
            a: "La versión 2.12.85 del 26 de diciembre de 2026; el proyecto publica a menudo y las versiones posteriores pueden cambiar."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "Helix encaja en equipos que quieren muchos agentes en sus servidores, revisión antes de fusionar y control del proveedor de modelos. Pide licencia, hardware capaz y trabajo de operación, y contacta con su fabricante mientras no lo desactives. Quien solo quiera un agente de IA local gratuito encontrará más sencillas las alternativas."
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[Repositorio y README de Helix](https://github.com/helixml/helix), leídos el 25 de diciembre de 2026.",
          "[Versión 2.12.84](https://github.com/helixml/helix/releases/tag/2.12.84), 24 de diciembre de 2026.",
          "[Documentación de Linux y Kubernetes](https://helix.ml/docs/deploy-linux-kubernetes) y [de Mac](https://helix.ml/docs/install-mac).",
          "[Precios](https://helix.ml/pricing) y [privacidad](https://helix.ml/privacy-policy).",
          "[Código del ping de versión](https://github.com/helixml/helix/blob/main/api/pkg/version/ping.go) y [referencia de configuración](https://helix.ml/docs/ref-configuration).",
          "[Versión 2.12.85](https://github.com/helixml/helix/releases/tag/2.12.85) — última versión."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[OpenHands](/es/power-local-llm/openhands-review) — un agente de ingeniería de software de código abierto.",
          "[Goose](/es/power-local-llm/goose-review) — un agente local para escritorio y terminal.",
          "[Agent Zero](/es/power-local-llm/agent-zero-review) — un agente autónomo compacto.",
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
    title: "Helix Análise: um desktop isolado para cada agente de código",
    seoTitle: "Helix Análise: agentes de código com desktop próprio",
    intro: "O Helix, da [HelixML](https://helix.ml), roda uma frota de agentes de programação, cada um com seu próprio desktop isolado, em um Mac, um servidor Linux ou um cluster Kubernetes. Esta análise se baseia no site oficial, na documentação e no repositório, lidos em 25 de dezembro de 2026.",
    metaDescription: "O Helix, da HelixML, dá a cada agente de código um desktop isolado em Mac, servidor Linux ou Kubernetes. Instalação, requisitos, licença, dados.",
    twitterDescription: "O Helix dá a cada agente de programação um desktop isolado no seu Mac, servidor Linux ou Kubernetes, com aprovação do plano antes do código.",
    audience: "Desenvolvedores e líderes de equipe que querem saber quanto custa auto-hospedar o Helix, que hardware ele pede e o que envia ao fabricante.",
    readTime: "7 min de leitura",
    educationalLevel: "Advanced",
    affiliateDisclosure: false,
    primaryTerm: "helix análise",
    targetKeywords: [
      "helix análise",
      "helix ml",
      "helixml helix",
      "agentes de código auto-hospedados",
      "helix app mac",
      "helix licença",
      "helix self-hosting"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Apple Silicon",
      "NVIDIA GPU",
      "AMD GPU"
    ],
    leadAnswerBlock: "**O Helix dá a cada agente de programação um desktop isolado próprio, e você aprova o plano antes que ele escreva código.** Ele roda no seu Mac, servidor Linux ou cluster Kubernetes; as rotas auto-hospedadas para Linux, Kubernetes e Mac exigem licença paga.",
    quickAnswerTop: {
      pt: {
        question: "Auto-hospedar o Helix é de graça?",
        answer: "Não conte com isso. O README diz que o código pode ser executado de graça para uso pessoal, educacional ou de pequena empresa, mas a documentação exige uma licença no Linux ou no Kubernetes e aponta para uma página de compra.",
        bullets: [
          "Licença de desenvolvedor para Linux: a partir de US$ 199 por ano.",
          "App para Mac: US$ 299 por ano, ou incluído em uma assinatura pessoal do Helix Cloud.",
          "O Helix não traz modelos; você conecta um provedor ou um servidor local.",
          "Uso totalmente local no Mac pede 64 GB ou mais de memória unificada, segundo a documentação."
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
        label: "Antes de instalar o Helix",
        anchor: "before-you-install"
      },
      {
        label: "O que é o Helix?",
        anchor: "what-is-helix"
      },
      {
        label: "Onde obter",
        anchor: "get-it"
      },
      {
        label: "Requisitos",
        anchor: "requirements"
      },
      {
        label: "Como instalar o Helix",
        anchor: "setup"
      },
      {
        label: "Principais recursos",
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
        label: "Pontos a conferir antes de implantar",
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
            text: "O Helix é uma plataforma que dá a cada agente de programação um desktop isolado próprio, no seu hardware ou na nuvem do fabricante."
          },
          {
            type: "plain-terms",
            text: "Você descreve uma tarefa, um agente escreve um plano, você aprova, e o agente programa e abre um pull request."
          }
        ],
        items: [
          "Versão mais recente: 2.12.85, de 26 de dezembro de 2026; código atualizado em 1º de janeiro de 2027.",
          "Licença: um contrato de assinatura com código disponível, não uma licença de código aberto.",
          "Agentes: Claude Code, Codex, Gemini CLI, Qwen Code, Goose, Zed Agent e outros compatíveis com ACP.",
          "Fabricante: HelixML Inc., Bend, Oregon, Estados Unidos."
        ],
        callouts: [
          {
            type: "note",
            text: "A PromptQuorum não testou o Helix na prática. Esta análise se baseia nas páginas do desenvolvedor, no repositório e no código-fonte. Os preços no Brasil podem variar bastante devido a impostos de importação."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar o Helix",
        content: "**Confira a licença, a memória necessária e a checagem de versão antes de instalar.**",
        items: [
          "Não aparece de cara: o [README](https://github.com/helixml/helix) descreve uso gratuito para pequenos usuários, mas a [documentação de instalação](https://helix.ml/docs/deploy-linux-kubernetes) exige uma chave de licença.",
          "Problemas conhecidos, como relatos abertos de usuários: um pede um [contato privado de segurança](https://github.com/helixml/helix/issues/3520) e outro diz que [áreas de trabalho concluídas encheram um disco](https://github.com/helixml/helix/issues/3461).",
          "Cuidado: o [código do ping](https://github.com/helixml/helix/blob/main/api/pkg/version/ping.go) envia de hora em hora ao fabricante a versão, o número de apps e usuários e um ID de implantação, a menos que seja desativado.",
          "Alternativas: [OpenHands](/pt/power-local-llm/openhands-review), [Goose](/pt/power-local-llm/goose-review) ou [Agent Zero](/pt/power-local-llm/agent-zero-review) se você quer um agente gratuito em vez de uma plataforma de frota."
        ],
        note: "Lido em 25 de dezembro de 2026."
      },
      overview: {
        id: "what-is-helix",
        title: "O que é o Helix?",
        content: [
          "**O Helix é uma plataforma de servidor para rodar muitos agentes de programação em paralelo, com um quadro Kanban compartilhado para planejamento, revisão de especificações e pull requests.** Cada agente ganha um ambiente isolado com navegador, terminal e arquivos que você pode acompanhar e interromper.",
          "O [repositório](https://github.com/helixml/helix) também cita busca em documentos, suporte a servidores MCP, rastreamento, permissões por função e tarefas agendadas. Conecta-se ao GitHub, GitLab e Azure DevOps."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Onde obter",
        content: [
          "**Há três caminhos auto-hospedados e uma nuvem hospedada; cada caminho auto-hospedado está atrelado a uma licença.**"
        ],
        columns: [
          "Opção",
          "Como obter"
        ],
        rows: [
          {
            "Opção": "App para Mac",
            "Como obter": "[Baixar o .dmg pela documentação do Mac](https://helix.ml/docs/install-mac); US$ 299 por ano"
          },
          {
            "Opção": "Servidor Linux",
            "Como obter": "[Um script de instalação](https://helix.ml/docs/deploy-linux-kubernetes), licença de desenvolvedor a partir de US$ 199 por ano"
          },
          {
            "Opção": "Kubernetes",
            "Como obter": "[Charts Helm](https://helix.ml/docs/deploy-linux-kubernetes), exige chave de licença"
          },
          {
            "Opção": "Helix Cloud",
            "Como obter": "Hospedado pelo fabricante, US$ 499 por usuário por mês ([preços](https://helix.ml/pricing))"
          },
          {
            "Opção": "Site",
            "Como obter": "[helix.ml](https://helix.ml)"
          },
          {
            "Opção": "Política de privacidade",
            "Como obter": "[helix.ml/privacy-policy](https://helix.ml/privacy-policy)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[helixml/helix](https://github.com/helixml/helix)"
          }
        ],
        note: "Preços publicados pelo fabricante em 25 de dezembro de 2026. A página de preços também traz ofertas para empresas e hardware."
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Requisitos",
        content: [
          "**O app para Mac exige Apple Silicon; a instalação em Linux é documentada com GPUs NVIDIA ou AMD.**"
        ],
        columns: [
          "Item",
          "O que dizem as fontes"
        ],
        rows: [
          {
            Item: "Mac",
            "O que dizem as fontes": "Apple Silicon (M1 ou posterior), 16 GB ou mais, macOS 14 ou posterior ([documentação](https://helix.ml/docs/install-mac))"
          },
          {
            Item: "Desktops de agentes no Mac",
            "O que dizem as fontes": "Cerca de 2 a 3 com 16 GB, 6 a 8 com 32 GB e 12 a 15 com 64 GB ou mais"
          },
          {
            Item: "Modelos locais no Mac",
            "O que dizem as fontes": "Via Ollama com 64 GB ou mais de memória unificada"
          },
          {
            Item: "Servidor Linux",
            "O que dizem as fontes": "Instalação em um único servidor com suporte a GPU NVIDIA ou AMD"
          },
          {
            Item: "Kubernetes",
            "O que dizem as fontes": "Versão 1.28 ou posterior; pelo menos 8 vCPU e 24 GiB de RAM para um plano de controle mínimo; clusters Autopilot não são aceitos"
          }
        ],
        note: "Todos os números são do desenvolvedor."
      },
      setup: {
        id: "setup",
        title: "Como instalar o Helix",
        content: [
          "**Obtenha primeiro uma licença e depois rode o instalador da sua rota.**"
        ],
        numberedItems: [
          "Obtenha uma licença de desenvolvedor ou empresarial; a [documentação de instalação](https://helix.ml/docs/deploy-linux-kubernetes) exige no Linux e no Kubernetes.",
          "Em um servidor Linux com GPUs NVIDIA ou AMD, execute `curl -sL -O https://get.helixml.tech/install.sh && bash install.sh` (leia o script antes).",
          "Abra `http://localhost:8080`; o primeiro usuário cadastrado vira administrador.",
          "No Mac, baixe o app na [documentação para Mac](https://helix.ml/docs/install-mac), conclua o assistente e adicione um provedor de IA em Account, AI Providers.",
          "No Kubernetes, instale os charts Helm `helix-controlplane` e `helix-sandbox` de https://charts.helixml.tech."
        ]
      },
      features: {
        id: "key-features",
        title: "Principais recursos",
        content: [
          "**Segundo o README e a documentação, o Helix oferece estes recursos.**"
        ],
        items: [
          "**Tarefas guiadas por especificação.** Um agente escreve requisitos e etapas que você aprova antes de ele programar.",
          "**Modelo à sua escolha.** Entre os provedores estão Ollama, LM Studio, vLLM por uma interface compatível com OpenAI e APIs hospedadas ([guia de provedores](https://helix.ml/docs/guide-llm-providers)).",
          "**Troca de agente.** É possível trocar o agente durante uma tarefa.",
          "**Operação offline.** A [documentação do operador](https://helix.ml/docs/deploy-mac-operators) diz que o app para Mac funciona sem internet com modelo e servidor git locais."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemplos de uso",
        items: [
          "**Mudança guiada por especificação.** Descreva a tarefa, revise o plano e deixe o agente abrir um pull request.",
          "**Tarefas em paralelo.** Rode vários agentes lado a lado e acompanhe no quadro Kanban.",
          "**Inferência local.** Em um Mac com 64 GB ou mais, a documentação descreve modelos via Ollama.",
          "**Acesso da equipe.** Compartilhe uma instalação Mac na rede local para abrir no navegador."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        items: [
          "**Sem cota de GPU.** Em contas novas de AWS, Azure ou Google Cloud a cota de GPU é 0 por padrão.",
          "**Clusters Autopilot.** AKS, EKS e GKE Autopilot não são suportados porque os sandboxes precisam de pods privilegiados.",
          "**Compartilhamento aberto.** A [documentação de operação](https://helix.ml/docs/deploy-mac-operators) diz que por padrão não há autenticação por usuário no endereço de rede local.",
          "**Acumular áreas de trabalho.** Um [relato aberto](https://github.com/helixml/helix/issues/3461) de usuário diz que tarefas concluídas encheram um disco."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Fluxo de dados e privacidade",
        content: [
          "**Para onde seu código vai depende do provedor de modelo escolhido.** A documentação do Mac diz que credenciais e código ficam na sua máquina, mas um provedor hospedado como Anthropic ou OpenAI ainda recebe os prompts do agente.",
          "O código do [ping de versão](https://github.com/helixml/helix/blob/main/api/pkg/version/ping.go) mostra uma requisição de hora em hora ao servidor do fabricante com a versão do Helix, o número de apps e usuários, um ID derivado da chave de licença e, se houver, a edição. A [referência de configuração](https://helix.ml/docs/ref-configuration) documenta HELIX_DISABLE_VERSION_CHECK para desligar.",
          "A documentação também informa que o [compartilhamento na rede local](https://helix.ml/docs/deploy-mac-operators) do app para Mac não tem autenticação por usuário por padrão."
        ],
        callouts: [
          {
            type: "note",
            text: "A descrição do ping vem da leitura do código no ramo principal. A política de privacidade cobre o site e os serviços da empresa e não descreve esse ping."
          }
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Pontos a conferir antes de implantar",
        items: [
          "**Builds próprios.** O uso gratuito descrito no README e a licença exigida na documentação diferem; pergunte ao desenvolvedor o que vale para você.",
          "**Segurança.** O desenvolvedor cita SOC 2 Type II e ISO 27001 para empresas; peça os relatórios antes de confiar neles.",
          "**Capacidade.** O número de desktops e a velocidade dependem do seu hardware."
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
            Aplicativo: "[OpenHands](/pt/power-local-llm/openhands-review)",
            Plataformas: "macOS, Windows, Linux",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "Agente engenheiro de software sem plataforma de frota"
          },
          {
            Aplicativo: "[Goose](/pt/power-local-llm/goose-review)",
            Plataformas: "macOS, Windows, Linux",
            "Preço / licença": "Grátis / Apache-2.0",
            "Principal diferença": "Agente de desktop e terminal para código e automação"
          },
          {
            Aplicativo: "[Agent Zero](/pt/power-local-llm/agent-zero-review)",
            Plataformas: "macOS, Windows, Linux",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "Agente autônomo pequeno com interface web e de linha de comando"
          }
        ],
        note: "Confira os termos atuais em cada projeto."
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "Uma empresa pode usar a licença de desenvolvedor?",
            a: "A documentação a descreve para indivíduos, testes e empresas com menos de US$ 10 milhões de receita anual ou menos de 250 funcionários. O contrato completo exige os dois limites para a pequena empresa, então leia-o antes de confiar no texto curto."
          },
          {
            q: "O Helix roda no Windows?",
            a: "Não há instalação de servidor para Windows documentada. As versões incluem um cliente de linha de comando para Windows, e a interface web abre no navegador."
          },
          {
            q: "O Helix inclui um modelo?",
            a: "Não. O guia diz que o Helix não traz modelos e encaminha as requisições aos provedores que você configurar."
          },
          {
            q: "Que versão esta página descreve?",
            a: "A versão 2.12.85, de 26 de dezembro de 2026; o projeto publica com frequência e versões novas podem mudar."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: "O Helix serve a equipes que querem muitos agentes em servidores próprios, revisão antes do merge e controle sobre o provedor de modelos. Exige licença, hardware capaz e trabalho de operação, e contata o fabricante enquanto você não desligar isso. Quem quer apenas um agente de IA local gratuito achará as alternativas mais simples."
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[Repositório e README do Helix](https://github.com/helixml/helix), lidos em 25 de dezembro de 2026.",
          "[Versão 2.12.84](https://github.com/helixml/helix/releases/tag/2.12.84), 24 de dezembro de 2026.",
          "[Documentação de Linux e Kubernetes](https://helix.ml/docs/deploy-linux-kubernetes) e [de Mac](https://helix.ml/docs/install-mac).",
          "[Preços](https://helix.ml/pricing) e [privacidade](https://helix.ml/privacy-policy).",
          "[Código do ping de versão](https://github.com/helixml/helix/blob/main/api/pkg/version/ping.go) e [referência de configuração](https://helix.ml/docs/ref-configuration).",
          "[Versão 2.12.85](https://github.com/helixml/helix/releases/tag/2.12.85) — versão mais recente."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leitura relacionada",
        items: [
          "[OpenHands](/pt/power-local-llm/openhands-review) — um agente de engenharia de software de código aberto.",
          "[Goose](/pt/power-local-llm/goose-review) — um agente local para desktop e terminal.",
          "[Agent Zero](/pt/power-local-llm/agent-zero-review) — um agente autônomo compacto.",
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
    title: "Helixレビュー：コーディングエージェント専用の隔離デスクトップ",
    seoTitle: "Helixレビュー：専用デスクトップで動くAIエージェント",
    intro: "[HelixML](https://helix.ml)のHelixは、専用デスクトップのサンドボックスを持つ複数のコーディングエージェントを、Mac、Linuxサーバー、Kubernetesクラスターで動かします。本レビューは2026年12月25日に確認した公式サイト、ドキュメント、リポジトリに基づきます。",
    metaDescription: "HelixMLのHelixは、コーディングエージェントごとに隔離デスクトップを用意します。Mac、Linux、Kubernetesでの導入、要件、ライセンス、データの流れ。",
    twitterDescription: "Helixはコーディングエージェントごとに専用の隔離デスクトップを用意し、自分のMacやLinuxサーバー、Kubernetesで動かせます。",
    audience: "Helixの自前運用にかかる費用、必要な機材、開発元へ送られる情報を知りたい開発者やチーム責任者。",
    readTime: "7分で読める",
    educationalLevel: "Advanced",
    affiliateDisclosure: false,
    primaryTerm: "helix レビュー",
    targetKeywords: [
      "helix レビュー",
      "helix ml",
      "helixml helix",
      "コーディングエージェント 自前運用",
      "helix mac アプリ",
      "helix ライセンス",
      "helix セルフホスト"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Apple Silicon",
      "NVIDIA GPU",
      "AMD GPU"
    ],
    leadAnswerBlock: "**Helixはコーディングエージェントごとに専用の隔離デスクトップを用意し、コードを書く前に計画を承認できます。** Mac、Linuxサーバー、Kubernetesクラスターで動きます。Linux、Kubernetes、Macの自前運用には有料ライセンスを使います。",
    quickAnswerTop: {
      ja: {
        question: "Helixの自前運用は無料ですか？",
        answer: "無料とは考えないでください。READMEは個人、教育、小規模事業の利用ではソースを無料で実行できるとしていますが、導入文書はLinuxやKubernetesではライセンスが必要と明記し、購入ページへ案内しています。",
        bullets: [
          "Linux向け開発者ライセンスは年199ドルからです。",
          "Macアプリは年299ドル、または個人向けHelix Cloud契約に含まれます。",
          "モデルは同梱されず、プロバイダーかローカルサーバーを接続します。",
          "Macで完全にローカル利用するには、文書によれば64GB以上のユニファイドメモリが必要です。"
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
        label: "Helixを入れる前に",
        anchor: "before-you-install"
      },
      {
        label: "Helixとは",
        anchor: "what-is-helix"
      },
      {
        label: "入手方法",
        anchor: "get-it"
      },
      {
        label: "動作要件",
        anchor: "requirements"
      },
      {
        label: "Helixの導入手順",
        anchor: "setup"
      },
      {
        label: "主な機能",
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
        label: "導入前の確認事項",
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
            text: "Helixは、各コーディングエージェントに専用のデスクトップサンドボックスを、自社の機材か開発元のクラウド上で割り当てる基盤です。"
          },
          {
            type: "plain-terms",
            text: "作業内容を書くとエージェントが計画を作り、承認すると実装してプルリクエストを出します。"
          }
        ],
        items: [
          "最新版は2026年12月26日の2.12.85です。コードの最終更新は2027年1月1日です。",
          "ライセンス：ソースを閲覧できる購読契約であり、オープンソースライセンスではありません。",
          "対応エージェント：Claude Code、Codex、Gemini CLI、Qwen Code、Goose、Zed AgentなどACP対応のもの。",
          "開発元：HelixML Inc.（米国オレゴン州ベンド）。"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorumはHelixを実機で試していません。本レビューは開発元のページ、リポジトリ、ソースコードに基づきます。価格は米ドル表記です。日本での価格は地域や販売店によって異なります。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Helixを入れる前に",
        content: "**導入前にライセンス、必要メモリ、バージョン確認の設定を確認してください。**",
        items: [
          "見落としやすい点：[README](https://github.com/helixml/helix)は小規模利用を無料と説明していますが、[導入文書](https://helix.ml/docs/deploy-linux-kubernetes)はライセンスキーを求めています。",
          "既知の問題（利用者の未解決の報告）：[非公開のセキュリティ連絡先](https://github.com/helixml/helix/issues/3520)を求めるものと、[完了したタスクの作業領域でディスクが埋まった](https://github.com/helixml/helix/issues/3461)とするものがあります。",
          "注意：[ping のソースコード](https://github.com/helixml/helix/blob/main/api/pkg/version/ping.go)は、無効にしない限り、バージョン、アプリ数、利用者数、デプロイIDを1時間ごとに開発元へ送ります。",
          "代替候補：群管理基盤ではなく無料の単体エージェントが欲しいなら、[OpenHands](/ja/power-local-llm/openhands-review)、[Goose](/ja/power-local-llm/goose-review)、[Agent Zero](/ja/power-local-llm/agent-zero-review)があります。"
        ],
        note: "2026年12月25日に確認しました。"
      },
      overview: {
        id: "what-is-helix",
        title: "Helixとは",
        content: [
          "**Helixは多数のコーディングエージェントを並行して動かすサーバー基盤で、計画、仕様レビュー、プルリクエストを管理する共有カンバンを備えます。** 各エージェントはブラウザ、端末、ファイルを持つサンドボックスで動き、様子を見て割り込めます。",
          "[リポジトリ](https://github.com/helixml/helix)は文書検索、MCPサーバー対応、トレース、役割ベースの権限、定期タスクも挙げています。GitHub、GitLab、Azure DevOpsに接続します。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "入手方法",
        content: [
          "**自前運用の方法は3つあり、ほかにホスト型クラウドがあります。自前運用はいずれもライセンスが前提です。**"
        ],
        columns: [
          "項目",
          "入手先"
        ],
        rows: [
          {
            "項目": "Macアプリ",
            "入手先": "[Mac文書から.dmgをダウンロード](https://helix.ml/docs/install-mac)。年299ドル"
          },
          {
            "項目": "Linuxサーバー",
            "入手先": "[インストールスクリプト](https://helix.ml/docs/deploy-linux-kubernetes)。開発者ライセンスは年199ドルから"
          },
          {
            "項目": "Kubernetes",
            "入手先": "[Helmチャート](https://helix.ml/docs/deploy-linux-kubernetes)。ライセンスキーが必要"
          },
          {
            "項目": "Helix Cloud",
            "入手先": "開発元がホスト。1ユーザー月499ドル（[料金](https://helix.ml/pricing)）"
          },
          {
            "項目": "公式サイト",
            "入手先": "[helix.ml](https://helix.ml)"
          },
          {
            "項目": "プライバシーポリシー",
            "入手先": "[helix.ml/privacy-policy](https://helix.ml/privacy-policy)"
          },
          {
            "項目": "ソースコード",
            "入手先": "[helixml/helix](https://github.com/helixml/helix)"
          }
        ],
        note: "2026年12月25日時点の開発元の掲載価格です。料金ページには法人向けや機材の提供もあります。"
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "動作要件",
        content: [
          "**MacアプリはApple Siliconが必要です。Linux版はNVIDIAまたはAMDのGPU構成が文書化されています。**"
        ],
        columns: [
          "項目",
          "出典の記載"
        ],
        rows: [
          {
            "項目": "Mac",
            "出典の記載": "Apple Silicon（M1以降）、16GB以上、macOS 14以降（[文書](https://helix.ml/docs/install-mac)）"
          },
          {
            "項目": "Macでのエージェントデスクトップ数",
            "出典の記載": "16GBで約2〜3、32GBで6〜8、64GB以上で12〜15"
          },
          {
            "項目": "Macでのローカルモデル",
            "出典の記載": "64GB以上のユニファイドメモリでOllama経由"
          },
          {
            "項目": "Linuxサーバー",
            "出典の記載": "NVIDIAまたはAMD GPUに対応する単体サーバー構成"
          },
          {
            "項目": "Kubernetes",
            "出典の記載": "1.28以降。最小のコントロールプレーンで8 vCPUと24GiB RAM以上。Autopilotクラスターは非対応"
          }
        ],
        note: "数値はすべて開発元のものです。"
      },
      setup: {
        id: "setup",
        title: "Helixの導入手順",
        content: [
          "**まずライセンスを取得し、使う環境のインストーラーを実行します。**"
        ],
        numberedItems: [
          "開発者または企業向けライセンスを取得します。[導入文書](https://helix.ml/docs/deploy-linux-kubernetes)ではLinuxとKubernetesで必須です。",
          "NVIDIAかAMDのGPUを積むLinuxサーバーで`curl -sL -O https://get.helixml.tech/install.sh && bash install.sh`を実行します（実行前にスクリプトを確認）。",
          "`http://localhost:8080`を開きます。最初に登録したユーザーが管理者になります。",
          "Macでは[Mac向け文書](https://helix.ml/docs/install-mac)からアプリを入手し、初期設定後にAccountのAI ProvidersでAIの接続先を追加します。",
          "Kubernetesではhttps://charts.helixml.tech から`helix-controlplane`と`helix-sandbox`のHelmチャートを導入します。"
        ]
      },
      features: {
        id: "key-features",
        title: "主な機能",
        content: [
          "**READMEとドキュメントによると、Helixには次の機能があります。**"
        ],
        items: [
          "**仕様主導のタスク。** エージェントが要件と作業分解を書き、承認後に実装します。",
          "**モデルを選択可能。** Ollama、LM Studio、OpenAI互換の接続先としてのvLLM、ホスト型APIなどを使えます（[プロバイダー案内](https://helix.ml/docs/guide-llm-providers)）。",
          "**エージェント切り替え。** タスクの途中で実行エージェントを変更できます。",
          "**オフライン動作。** [運用者向け文書](https://helix.ml/docs/deploy-mac-operators)は、ローカルモデルとローカルgitサーバーがあればMacアプリはネットなしで動くとしています。"
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使用例",
        items: [
          "**仕様から始める変更。** 作業内容を伝え、計画を確認してからプルリクエストを作らせます。",
          "**並行作業。** 複数のエージェントを同時に動かし、カンバンボードで追います。",
          "**ローカル推論。** 64 GB以上のMacではOllama経由のモデル利用が文書に記載されています。",
          "**チーム利用。** Mac版をLANで共有し、ブラウザーから開きます。日本語の指示の精度は使うモデルで確認してください。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくある失敗",
        items: [
          "**GPUの割り当てがない。** 新規のAWS、Azure、Google CloudではGPU割り当てが初期値0です。",
          "**Autopilotクラスター。** サンドボックスに特権Podが必要なため、AKS、EKS、GKEのAutopilotは非対応です。",
          "**LAN共有の開けっ放し。** [運用文書](https://helix.ml/docs/deploy-mac-operators)によると、LANアドレスには初期状態で利用者ごとの認証がありません。",
          "**作業領域を溜める。** 完了したタスクの作業領域でディスクが埋まったという未解決の[利用者報告](https://github.com/helixml/helix/issues/3461)があります。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "データの流れとプライバシー",
        content: [
          "**コードの送り先は選ぶモデルプロバイダーで決まります。** Mac文書は認証情報とコードが手元に残るとしていますが、AnthropicやOpenAIのようなホスト型には、エージェントが送るプロンプトが届きます。",
          "[バージョンpingのソースコード](https://github.com/helixml/helix/blob/main/api/pkg/version/ping.go)では、Helixのバージョン、アプリ数と利用者数、ライセンスキーから作るデプロイID、設定があればエディションを、1時間ごとに開発元のサーバーへ送ります。[設定リファレンス](https://helix.ml/docs/ref-configuration)には停止用のHELIX_DISABLE_VERSION_CHECKが載っています。",
          "文書によると、Macアプリの[LAN共有](https://helix.ml/docs/deploy-mac-operators)は初期状態ではLANアドレスに利用者ごとの認証がありません。"
        ],
        callouts: [
          {
            type: "note",
            text: "pingの説明はメインブランチのソースを読んだものです。サイトのプライバシーポリシーは会社のサイトとサービスが対象で、このpingには触れていません。"
          }
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "導入前の確認事項",
        items: [
          "**ソースからのビルド。** READMEの無料利用の説明と導入文書のライセンス要件は異なるため、どちらが適用されるかを開発元に確認してください。",
          "**セキュリティ。** 開発元は企業向けにSOC 2 Type IIとISO 27001を挙げています。頼る前に報告書を確認してください。",
          "**処理能力。** デスクトップ数と速度は使う機器に左右されます。"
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
            "アプリ": "[OpenHands](/ja/power-local-llm/openhands-review)",
            "対応環境": "macOS、Windows、Linux",
            "価格／ライセンス": "無料／MIT",
            "主な違い": "群管理基盤を持たないソフトウェア開発エージェント"
          },
          {
            "アプリ": "[Goose](/ja/power-local-llm/goose-review)",
            "対応環境": "macOS、Windows、Linux",
            "価格／ライセンス": "無料／Apache-2.0",
            "主な違い": "コーディングと自動化向けのデスクトップ／端末エージェント"
          },
          {
            "アプリ": "[Agent Zero](/ja/power-local-llm/agent-zero-review)",
            "対応環境": "macOS、Windows、Linux",
            "価格／ライセンス": "無料／MIT",
            "主な違い": "Webとコマンドラインで使う小型の自律エージェント"
          }
        ],
        note: "最新の条件は各プロジェクトのページで確認してください。"
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "会社で開発者ライセンスを使えますか？",
            a: "導入文書は個人、テスト、年間売上1000万ドル未満または従業員250人未満の企業向けと説明しています。契約全文は小規模事業に両方の条件を求めるため、短い説明だけで判断せず確認してください。"
          },
          {
            q: "HelixはWindowsで動きますか？",
            a: "Windowsサーバーへの導入は文書化されていません。リリースにはWindows用コマンドラインクライアントがあり、Web画面はブラウザで開けます。"
          },
          {
            q: "モデルは付属しますか？",
            a: "いいえ。案内では、Helixはモデルを同梱せず、設定したプロバイダーへ要求を送ります。"
          },
          {
            q: "このページはどの版が対象ですか？",
            a: "2026年12月26日の2.12.85です。更新が頻繁なため、新しい版では異なる場合があります。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "結論",
        content: "Helixは、自社サーバーで多数のエージェントを動かし、マージ前の確認とモデル提供元の管理を望むチームに向きます。ライセンス、相応の機材、運用の手間が必要で、停止しない限り開発元へ確認通信を行います。無料のローカルAIエージェントを1つ使いたい個人には、代替候補の方が手軽です。"
      },
      sources: {
        id: "sources",
        title: "出典",
        items: [
          "[HelixのリポジトリとREADME](https://github.com/helixml/helix)、2026年12月25日確認。",
          "[リリース2.12.84](https://github.com/helixml/helix/releases/tag/2.12.84)、2026年12月24日。",
          "[Linux・Kubernetes文書](https://helix.ml/docs/deploy-linux-kubernetes)と[Mac文書](https://helix.ml/docs/install-mac)。",
          "[料金](https://helix.ml/pricing)と[プライバシーポリシー](https://helix.ml/privacy-policy)。",
          "[バージョンpingのソースコード](https://github.com/helixml/helix/blob/main/api/pkg/version/ping.go)と[設定リファレンス](https://helix.ml/docs/ref-configuration)。",
          "[リリース2.12.85](https://github.com/helixml/helix/releases/tag/2.12.85) — 最新版。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[OpenHands](/ja/power-local-llm/openhands-review) — オープンソースのソフトウェア開発エージェント。",
          "[Goose](/ja/power-local-llm/goose-review) — デスクトップと端末向けのローカル志向エージェント。",
          "[Agent Zero](/ja/power-local-llm/agent-zero-review) — 小型の自律エージェント。",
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
    title: "Helix 评测：为每个编程智能体提供独立桌面沙箱",
    seoTitle: "Helix 评测：每个编程智能体一个独立桌面",
    intro: "[HelixML](https://helix.ml) 的 Helix 在 Mac、Linux 服务器或 Kubernetes 集群上运行一组编程智能体，每个智能体都有独立的桌面沙箱。本评测依据 2026年12月25日读取的官方网站、文档和代码仓库。",
    metaDescription: "HelixML 的 Helix 为每个编程智能体提供独立桌面沙箱，可部署在 Mac、Linux 服务器或 Kubernetes。部署、要求、许可证与数据流向。",
    twitterDescription: "Helix 为每个编程智能体提供独立桌面沙箱，可运行在你的 Mac、Linux 服务器或 Kubernetes 上，写代码前先审核计划。",
    audience: "想了解 Helix 自托管费用、硬件要求以及向厂商发送哪些信息的开发者和团队负责人。",
    readTime: "阅读约7分钟",
    educationalLevel: "Advanced",
    affiliateDisclosure: false,
    primaryTerm: "helix 评测",
    targetKeywords: [
      "helix 评测",
      "helix ml",
      "helixml helix",
      "自托管编程智能体",
      "helix mac 应用",
      "helix 许可证",
      "helix 自托管"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Apple Silicon",
      "NVIDIA GPU",
      "AMD GPU"
    ],
    leadAnswerBlock: "**Helix 为每个编程智能体提供独立的桌面沙箱，并在它写代码前由你审核计划。** 它运行在你的 Mac、Linux 服务器或 Kubernetes 集群上；Linux、Kubernetes 和 Mac 的自托管方式需要付费许可证。",
    quickAnswerTop: {
      zh: {
        question: "自托管 Helix 免费吗？",
        answer: "不要默认免费。README 称个人、教育和小型企业可免费运行源代码，但安装文档写明在 Linux 或 Kubernetes 上运行需要许可证，并链接到购买页面。",
        bullets: [
          "Linux 开发者许可证每年 199 美元起。",
          "Mac 应用每年 299 美元，个人 Helix Cloud 订阅也包含。",
          "Helix 不附带模型，需接入服务商或本地服务器。",
          "文档称 Mac 上完全本地使用需要 64GB 以上统一内存。"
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
        label: "安装 Helix 之前",
        anchor: "before-you-install"
      },
      {
        label: "Helix 是什么？",
        anchor: "what-is-helix"
      },
      {
        label: "获取方式",
        anchor: "get-it"
      },
      {
        label: "系统要求",
        anchor: "requirements"
      },
      {
        label: "如何部署 Helix",
        anchor: "setup"
      },
      {
        label: "主要功能",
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
        label: "部署前需确认的事项",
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
            text: "Helix 是一个平台，让每个编程智能体在你自己的硬件或厂商云端拥有独立的桌面沙箱。"
          },
          {
            type: "plain-terms",
            text: "你描述任务，智能体写出计划，经你批准后编写代码并发起拉取请求。"
          }
        ],
        items: [
          "最新版本为 2026年12月26日的 2.12.85；代码最近更新于 2027年1月1日。",
          "许可：可查看源码的订阅协议，并非开源许可证。",
          "智能体：Claude Code、Codex、Gemini CLI、Qwen Code、Goose、Zed Agent 及其他支持 ACP 的工具。",
          "厂商：HelixML Inc.，美国俄勒冈州本德市。"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum 未对 Helix 进行实测。本评测依据厂商页面、代码仓库和源代码。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "安装 Helix 之前",
        content: "**安装前请确认许可证、内存需求和版本检查设置。**",
        items: [
          "容易忽略：[README](https://github.com/helixml/helix) 说小型用户可免费使用，而[安装文档](https://helix.ml/docs/deploy-linux-kubernetes)要求许可证密钥。",
          "已知问题（用户提交、尚未关闭）：一条要求[私密安全联系方式](https://github.com/helixml/helix/issues/3520)，另一条称[已完成任务的工作目录占满了磁盘](https://github.com/helixml/helix/issues/3461)。",
          "注意：[ping 源代码](https://github.com/helixml/helix/blob/main/api/pkg/version/ping.go)显示，除非关闭，否则每小时向厂商发送版本、应用数量、用户数量和部署 ID。",
          "替代方案：如果只需要一个免费的单体智能体而非集群平台，可看 [OpenHands](/zh/power-local-llm/openhands-review)、[Goose](/zh/power-local-llm/goose-review) 或 [Agent Zero](/zh/power-local-llm/agent-zero-review)。"
        ],
        note: "读取日期：2026年12月25日。"
      },
      overview: {
        id: "what-is-helix",
        title: "Helix 是什么？",
        content: [
          "**Helix 是并行运行多个编程智能体的服务器平台，配有用于规划、规格审核和拉取请求的共享看板。** 每个智能体在带浏览器、终端和文件系统的沙箱中工作，可随时观看和打断。",
          "[代码仓库](https://github.com/helixml/helix)还列出文档检索、MCP 服务器支持、追踪、基于角色的权限和定时任务，可连接 GitHub、GitLab 和 Azure DevOps。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "获取方式",
        content: [
          "**有三种自托管方式和一个托管云服务，每种自托管方式都与许可证挂钩。**"
        ],
        columns: [
          "项目",
          "获取途径"
        ],
        rows: [
          {
            "项目": "Mac 应用",
            "获取途径": "[从 Mac 文档下载 .dmg](https://helix.ml/docs/install-mac)，每年 299 美元"
          },
          {
            "项目": "Linux 服务器",
            "获取途径": "[一个安装脚本](https://helix.ml/docs/deploy-linux-kubernetes)，开发者许可证每年 199 美元起"
          },
          {
            "项目": "Kubernetes",
            "获取途径": "[Helm Chart](https://helix.ml/docs/deploy-linux-kubernetes)，需要许可证密钥"
          },
          {
            "项目": "Helix Cloud",
            "获取途径": "厂商托管，每用户每月 499 美元（[价格](https://helix.ml/pricing)）"
          },
          {
            "项目": "官网",
            "获取途径": "[helix.ml](https://helix.ml)"
          },
          {
            "项目": "隐私政策",
            "获取途径": "[helix.ml/privacy-policy](https://helix.ml/privacy-policy)"
          },
          {
            "项目": "源代码",
            "获取途径": "[helixml/helix](https://github.com/helixml/helix)"
          }
        ],
        note: "以上为 2026年12月25日厂商公布的价格，价格页另有面向企业和硬件的方案。"
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "系统要求",
        content: [
          "**Mac 应用需要 Apple Silicon；Linux 安装文档面向 NVIDIA 或 AMD GPU。**"
        ],
        columns: [
          "项目",
          "来源说明"
        ],
        rows: [
          {
            "项目": "Mac",
            "来源说明": "Apple Silicon（M1 及以上）、16GB 以上、macOS 14 及以上（[文档](https://helix.ml/docs/install-mac)）"
          },
          {
            "项目": "Mac 上的智能体桌面数",
            "来源说明": "16GB 约 2 至 3 个，32GB 约 6 至 8 个，64GB 以上约 12 至 15 个"
          },
          {
            "项目": "Mac 上的本地模型",
            "来源说明": "统一内存 64GB 以上时通过 Ollama 运行"
          },
          {
            "项目": "Linux 服务器",
            "来源说明": "支持 NVIDIA 或 AMD GPU 的单机安装"
          },
          {
            "项目": "Kubernetes",
            "来源说明": "1.28 及以上；最小控制平面至少 8 vCPU 和 24GiB 内存；不支持 Autopilot 集群"
          }
        ],
        note: "所有数字均来自厂商。"
      },
      setup: {
        id: "setup",
        title: "如何部署 Helix",
        content: [
          "**先取得许可证，再按所选方式运行安装程序。**"
        ],
        numberedItems: [
          "向厂商获取开发者或企业许可证；[安装文档](https://helix.ml/docs/deploy-linux-kubernetes)要求 Linux 和 Kubernetes 必须持有。",
          "在配备 NVIDIA 或 AMD GPU 的 Linux 服务器上运行 `curl -sL -O https://get.helixml.tech/install.sh && bash install.sh`（运行前先查看脚本）。",
          "打开 `http://localhost:8080`，首个注册用户成为管理员。",
          "Mac 用户从 [Mac 文档](https://helix.ml/docs/install-mac)下载应用，完成向导后在 Account 的 AI Providers 中添加模型服务。",
          "Kubernetes 上从 https://charts.helixml.tech 安装 `helix-controlplane` 和 `helix-sandbox` 两个 Helm chart。"
        ]
      },
      features: {
        id: "key-features",
        title: "主要功能",
        content: [
          "**根据 README 和文档，Helix 提供以下功能。**"
        ],
        items: [
          "**规格驱动任务。** 智能体先写出需求和任务拆分，经你批准后再编码。",
          "**模型可选。** 支持 Ollama、LM Studio、经 OpenAI 兼容接口接入的 vLLM 以及托管 API（[服务商指南](https://helix.ml/docs/guide-llm-providers)）。",
          "**切换智能体。** 任务进行中可更换执行智能体。",
          "**离线运行。** [运维文档](https://helix.ml/docs/deploy-mac-operators)称，配合本地模型和本地 git 服务器，Mac 应用可断网运行。"
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使用示例",
        items: [
          "**按规格改代码。** 描述任务，审核智能体的计划，再让它提交拉取请求。",
          "**并行任务。** 同时运行多个智能体，在看板上跟踪。",
          "**本地推理。** 文档说明在 64 GB 以上的 Mac 上可通过 Ollama 运行模型。",
          "**团队访问。** 在局域网共享 Mac 实例，同事用浏览器打开。中文指令效果取决于所接模型。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        items: [
          "**没有 GPU 配额。** 新的 AWS、Azure 或 Google Cloud 账户 GPU 配额默认为 0。",
          "**Autopilot 集群。** 沙箱需要特权 Pod，因此不支持 AKS、EKS、GKE 的 Autopilot。",
          "**局域网共享不设防。** [运维文档](https://helix.ml/docs/deploy-mac-operators)称默认情况下局域网地址没有按用户的认证。",
          "**任务目录堆积。** 一条未关闭的[用户报告](https://github.com/helixml/helix/issues/3461)称已完成任务的工作目录占满了磁盘。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "数据流向与隐私",
        content: [
          "**代码流向取决于所选模型服务商。** Mac 文档称凭据和代码留在本机，但 Anthropic、OpenAI 等托管服务商仍会收到智能体发送的提示词。",
          "[版本 ping 的源代码](https://github.com/helixml/helix/blob/main/api/pkg/version/ping.go)显示，每小时向厂商服务器发送 Helix 版本、应用数和用户数、由许可证密钥派生的部署 ID，以及已设置时的版本类型。[配置参考](https://helix.ml/docs/ref-configuration)记载可用 HELIX_DISABLE_VERSION_CHECK 关闭。",
          "文档还指出，Mac 应用的[局域网共享](https://helix.ml/docs/deploy-mac-operators)默认在局域网地址上没有按用户的身份验证。"
        ],
        callouts: [
          {
            type: "note",
            text: "以上 ping 说明来自阅读主分支源代码。网站隐私政策针对公司网站和服务，并未描述该 ping。"
          }
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "部署前需确认的事项",
        items: [
          "**源码构建。** README 的免费使用说法与安装文档的许可证要求不一致，请向厂商确认你适用哪一种。",
          "**安全。** 厂商为企业用途列出 SOC 2 Type II 和 ISO 27001；依赖之前请索取报告。",
          "**容量。** 可运行的桌面数量和速度取决于你的硬件。"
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
            "应用": "[OpenHands](/zh/power-local-llm/openhands-review)",
            "平台": "macOS、Windows、Linux",
            "价格 / 许可": "免费 / MIT",
            "主要区别": "软件工程智能体，不含集群平台"
          },
          {
            "应用": "[Goose](/zh/power-local-llm/goose-review)",
            "平台": "macOS、Windows、Linux",
            "价格 / 许可": "免费 / Apache-2.0",
            "主要区别": "用于编程和自动化的桌面与终端智能体"
          },
          {
            "应用": "[Agent Zero](/zh/power-local-llm/agent-zero-review)",
            "平台": "macOS、Windows、Linux",
            "价格 / 许可": "免费 / MIT",
            "主要区别": "带网页和命令行界面的小型自主智能体"
          }
        ],
        note: "请以各项目页面的现行条款为准。"
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "公司可以用开发者许可证吗？",
            a: "安装文档称它面向个人、测试，以及年收入低于 1000 万美元或员工少于 250 人的企业。完整协议对小型企业要求同时满足两项，请勿只看简述。"
          },
          {
            q: "Helix 能在 Windows 上运行吗？",
            a: "文档没有 Windows 服务器安装方式。发行版包含 Windows 命令行客户端，网页界面可在浏览器打开。"
          },
          {
            q: "Helix 自带模型吗？",
            a: "不带。服务商指南称 Helix 不附带模型，请求会转发给你配置的服务商。"
          },
          {
            q: "本页描述哪个版本？",
            a: "2026年12月26日的 2.12.85。项目发布频繁，新版本可能有变化。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: "Helix 适合想在自有服务器上运行多个智能体、合并前有人审核并自行控制模型服务商的团队。它需要许可证、足够的硬件和运维投入，且在你关闭之前会向厂商发送版本检查。只想要一个免费本地 AI 智能体的个人开发者，选择替代方案更简单。"
      },
      sources: {
        id: "sources",
        title: "来源",
        items: [
          "[Helix 代码仓库与 README](https://github.com/helixml/helix)，2026年12月25日读取。",
          "[版本 2.12.84](https://github.com/helixml/helix/releases/tag/2.12.84)，2026年12月24日。",
          "[Linux 与 Kubernetes 文档](https://helix.ml/docs/deploy-linux-kubernetes)和 [Mac 文档](https://helix.ml/docs/install-mac)。",
          "[价格](https://helix.ml/pricing)和[隐私政策](https://helix.ml/privacy-policy)。",
          "[版本 ping 源代码](https://github.com/helixml/helix/blob/main/api/pkg/version/ping.go)和[配置参考](https://helix.ml/docs/ref-configuration)。",
          "[版本 2.12.85](https://github.com/helixml/helix/releases/tag/2.12.85) — 最新版本。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
          "[OpenHands](/zh/power-local-llm/openhands-review) — 开源软件工程智能体。",
          "[Goose](/zh/power-local-llm/goose-review) — 面向桌面和终端的本地优先智能体。",
          "[Agent Zero](/zh/power-local-llm/agent-zero-review) — 小巧的自主智能体。",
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
    title: "مراجعة Helix: سطح مكتب معزول لكل وكيل برمجة",
    seoTitle: "مراجعة Helix: وكلاء برمجة في أسطح مكتب خاصة",
    intro: "تشغّل Helix من [HelixML](https://helix.ml) مجموعة من وكلاء البرمجة، لكل منهم سطح مكتب معزول، على جهاز Mac أو خادم Linux أو عنقود Kubernetes. تستند هذه المراجعة إلى الموقع الرسمي والتوثيق والمستودع كما قُرئت في 25 ديسمبر 2026.",
    metaDescription: "تمنح Helix من HelixML كل وكيل برمجة سطح مكتب معزولًا على Mac أو خادم Linux أو Kubernetes. الإعداد والمتطلبات والرخصة ومسار البيانات.",
    twitterDescription: "تمنح Helix كل وكيل برمجة سطح مكتب معزولًا على جهاز Mac أو خادم Linux أو Kubernetes لديك، مع مراجعة الخطة قبل كتابة الشيفرة.",
    audience: "مطورون وقادة فرق يريدون معرفة تكلفة استضافة Helix ذاتيا والعتاد المطلوب وما يُرسل إلى الشركة المطورة.",
    readTime: "7 دقائق للقراءة",
    educationalLevel: "Advanced",
    affiliateDisclosure: false,
    primaryTerm: "مراجعة helix",
    targetKeywords: [
      "مراجعة helix",
      "helix ml",
      "helixml helix",
      "وكلاء برمجة باستضافة ذاتية",
      "تطبيق helix لماك",
      "رخصة helix",
      "استضافة helix"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Apple Silicon",
      "NVIDIA GPU",
      "AMD GPU"
    ],
    leadAnswerBlock: "**تمنح Helix كل وكيل برمجة سطح مكتب معزولًا خاصًا به، وتوافق أنت على خطته قبل أن يكتب الشيفرة.** تعمل على جهاز Mac أو خادم Linux أو عنقود Kubernetes، ومسارات الاستضافة الذاتية على Linux وKubernetes وMac تتطلب رخصة مدفوعة.",
    quickAnswerTop: {
      ar: {
        question: "هل الاستضافة الذاتية لـ Helix مجانية؟",
        answer: "لا تفترض ذلك. يذكر ملف README أن تشغيل الشيفرة مجاني للاستخدام الشخصي والتعليمي وللشركات الصغيرة، لكن توثيق التثبيت يشترط رخصة على Linux أو Kubernetes ويحيل إلى صفحة شراء.",
        bullets: [
          "رخصة المطور لنظام Linux تبدأ من 199 دولارا سنويا.",
          "تطبيق Mac بسعر 299 دولارا سنويا، أو ضمن اشتراك Helix Cloud الشخصي.",
          "لا تتضمن Helix أي نماذج، بل تربطها بمزوّد أو خادم محلي.",
          "الاستخدام المحلي الكامل على Mac يحتاج إلى 64 جيجابايت أو أكثر من الذاكرة الموحدة وفق التوثيق."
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
        label: "قبل تثبيت Helix",
        anchor: "before-you-install"
      },
      {
        label: "ما هو Helix؟",
        anchor: "what-is-helix"
      },
      {
        label: "طرق الحصول عليه",
        anchor: "get-it"
      },
      {
        label: "المتطلبات",
        anchor: "requirements"
      },
      {
        label: "كيفية إعداد Helix",
        anchor: "setup"
      },
      {
        label: "الميزات الرئيسية",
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
        label: "نقاط تُراجع قبل النشر",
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
            text: "Helix منصة تمنح كل وكيل برمجة سطح مكتب معزولا خاصا به على عتادك أو في سحابة الشركة."
          },
          {
            type: "plain-terms",
            text: "تصف المهمة فيكتب الوكيل خطة، وبعد موافقتك يبرمج ويفتح طلب دمج."
          }
        ],
        items: [
          "أحدث إصدار: 2.12.85 بتاريخ 26 ديسمبر 2026، وآخر تحديث للشيفرة في 1 يناير 2027.",
          "الرخصة: اتفاقية اشتراك مع إتاحة الشيفرة للاطلاع، وليست رخصة مفتوحة المصدر.",
          "الوكلاء: Claude Code وCodex وGemini CLI وQwen Code وGoose وZed Agent وغيرها مما يدعم ACP.",
          "الشركة: HelixML Inc. في مدينة Bend بولاية أوريغون الأمريكية."
        ],
        callouts: [
          {
            type: "note",
            text: "لم تختبر PromptQuorum أداة Helix عمليًا. تستند هذه المراجعة إلى صفحات الشركة والمستودع والشيفرة المصدرية."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "قبل تثبيت Helix",
        content: "**تحقق من الرخصة والذاكرة المطلوبة وفحص الإصدار قبل التثبيت.**",
        items: [
          "ما لا يظهر أولا: يصف ملف [README](https://github.com/helixml/helix) استخداما مجانيا للمستخدمين الصغار، بينما يشترط [توثيق التثبيت](https://helix.ml/docs/deploy-linux-kubernetes) مفتاح رخصة.",
          "مشكلات معروفة على شكل بلاغات مفتوحة من مستخدمين: أحدها يطلب [قناة أمنية خاصة](https://github.com/helixml/helix/issues/3520)، وآخر يقول إن [مجلدات عمل المهام المنتهية ملأت القرص](https://github.com/helixml/helix/issues/3461).",
          "تنبيه: تُظهر [شيفرة الـ ping](https://github.com/helixml/helix/blob/main/api/pkg/version/ping.go) إرسال الإصدار وعدد التطبيقات والمستخدمين ومعرّف النشر إلى الشركة كل ساعة ما لم يُعطَّل.",
          "البدائل: [OpenHands](/ar/power-local-llm/openhands-review) أو [Goose](/ar/power-local-llm/goose-review) أو [Agent Zero](/ar/power-local-llm/agent-zero-review) إن أردت وكيلا مجانيا واحدا بدلا من منصة لإدارة مجموعة وكلاء."
        ],
        note: "قُرئت المصادر في 25 ديسمبر 2026."
      },
      overview: {
        id: "what-is-helix",
        title: "ما هو Helix؟",
        content: [
          "**Helix منصة خادم لتشغيل عدة وكلاء برمجة بالتوازي، مع لوحة Kanban مشتركة للتخطيط ومراجعة المواصفات وطلبات الدمج.** يعمل كل وكيل في بيئة معزولة تضم متصفحا وطرفية وملفات، ويمكنك متابعته وإيقافه.",
          "يذكر [المستودع](https://github.com/helixml/helix) أيضا البحث في المستندات ودعم خوادم MCP والتتبع وصلاحيات الأدوار والمهام المجدولة، ويتصل بـ GitHub وGitLab وAzure DevOps."
        ]
      },
      getIt: {
        id: "get-it",
        title: "طرق الحصول عليه",
        content: [
          "**توجد ثلاث طرق للاستضافة الذاتية وخدمة سحابية مُدارة، وكل طرق الاستضافة الذاتية مرتبطة برخصة.**"
        ],
        columns: [
          "الخيار",
          "طريقة الحصول"
        ],
        rows: [
          {
            "الخيار": "تطبيق Mac",
            "طريقة الحصول": "[تنزيل ملف .dmg من توثيق Mac](https://helix.ml/docs/install-mac) بسعر 299 دولارا سنويا"
          },
          {
            "الخيار": "خادم Linux",
            "طريقة الحصول": "[سكربت تثبيت واحد](https://helix.ml/docs/deploy-linux-kubernetes)، ورخصة المطور من 199 دولارا سنويا"
          },
          {
            "الخيار": "Kubernetes",
            "طريقة الحصول": "[مخططات Helm](https://helix.ml/docs/deploy-linux-kubernetes)، مع اشتراط مفتاح رخصة"
          },
          {
            "الخيار": "Helix Cloud",
            "طريقة الحصول": "تستضيفها الشركة بسعر 499 دولارا للمستخدم شهريا ([الأسعار](https://helix.ml/pricing))"
          },
          {
            "الخيار": "الموقع",
            "طريقة الحصول": "[helix.ml](https://helix.ml)"
          },
          {
            "الخيار": "سياسة الخصوصية",
            "طريقة الحصول": "[helix.ml/privacy-policy](https://helix.ml/privacy-policy)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "طريقة الحصول": "[helixml/helix](https://github.com/helixml/helix)"
          }
        ],
        note: "هذه أسعار الشركة المعلنة في 25 ديسمبر 2026، وتعرض صفحة الأسعار أيضا خيارات للمؤسسات والعتاد."
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "المتطلبات",
        content: [
          "**يتطلب تطبيق Mac معالج Apple Silicon، وتوثيق Linux يخص معالجات رسوميات NVIDIA أو AMD.**"
        ],
        columns: [
          "البند",
          "ما تذكره المصادر"
        ],
        rows: [
          {
            "البند": "Mac",
            "ما تذكره المصادر": "Apple Silicon (M1 أو أحدث) وذاكرة 16 جيجابايت أو أكثر وmacOS 14 أو أحدث ([التوثيق](https://helix.ml/docs/install-mac))"
          },
          {
            "البند": "أسطح مكتب الوكلاء على Mac",
            "ما تذكره المصادر": "نحو 2 إلى 3 مع 16 جيجابايت، و6 إلى 8 مع 32، و12 إلى 15 مع 64 أو أكثر"
          },
          {
            "البند": "النماذج المحلية على Mac",
            "ما تذكره المصادر": "عبر Ollama مع 64 جيجابايت أو أكثر من الذاكرة الموحدة"
          },
          {
            "البند": "خادم Linux",
            "ما تذكره المصادر": "تثبيت على خادم واحد مع دعم NVIDIA أو AMD"
          },
          {
            "البند": "Kubernetes",
            "ما تذكره المصادر": "الإصدار 1.28 أو أحدث، و8 vCPU و24 GiB على الأقل للتحكم بالحد الأدنى، ولا تُدعم عناقيد Autopilot"
          }
        ],
        note: "جميع الأرقام من الشركة."
      },
      setup: {
        id: "setup",
        title: "كيفية إعداد Helix",
        content: [
          "**احصل على رخصة أولًا ثم شغّل مثبّت المسار الذي تختاره.**"
        ],
        numberedItems: [
          "احصل على رخصة مطوّر أو مؤسسة من الشركة؛ يشترطها [توثيق التثبيت](https://helix.ml/docs/deploy-linux-kubernetes) على Linux وKubernetes.",
          "على خادم Linux بمعالجات رسوميات NVIDIA أو AMD نفّذ `curl -sL -O https://get.helixml.tech/install.sh && bash install.sh` (اقرأ السكربت أولًا).",
          "افتح `http://localhost:8080`؛ أول مستخدم يسجل يصبح المدير.",
          "على Mac نزّل التطبيق من [توثيق Mac](https://helix.ml/docs/install-mac) وأكمل المعالج ثم أضف مزوّد ذكاء اصطناعي من Account ثم AI Providers.",
          "على Kubernetes ثبّت مخططي Helm `helix-controlplane` و`helix-sandbox` من https://charts.helixml.tech."
        ]
      },
      features: {
        id: "key-features",
        title: "الميزات الرئيسية",
        content: [
          "**بحسب README والتوثيق تقدم Helix الميزات التالية.**"
        ],
        items: [
          "**مهام تقودها المواصفات.** يكتب الوكيل المتطلبات وتقسيم العمل لتوافق عليها قبل البرمجة.",
          "**اختيار النموذج.** من المزوّدين Ollama وLM Studio وvLLM عبر واجهة متوافقة مع OpenAI وواجهات API المستضافة ([دليل المزوّدين](https://helix.ml/docs/guide-llm-providers)).",
          "**تبديل الوكيل.** يمكنك تغيير الوكيل أثناء المهمة.",
          "**العمل دون اتصال.** يذكر [توثيق المشغّل](https://helix.ml/docs/deploy-mac-operators) أن تطبيق Mac يعمل دون إنترنت مع نموذج وخادم git محليين."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "أمثلة على الاستخدام",
        items: [
          "**تغيير وفق مواصفة.** صف المهمة وراجع خطة الوكيل ثم دعه يفتح طلب دمج.",
          "**مهام متوازية.** شغّل عدة وكلاء معًا وتابعها على لوحة Kanban.",
          "**استدلال محلي.** على Mac بذاكرة 64 GB أو أكثر يصف التوثيق تشغيل النماذج عبر Ollama.",
          "**وصول الفريق.** شارك تثبيت Mac على الشبكة المحلية ليفتحه الزملاء من المتصفح."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        items: [
          "**لا حصة GPU.** في حسابات AWS أو Azure أو Google Cloud الجديدة تكون الحصة 0 افتراضيًا.",
          "**عناقيد Autopilot.** لا يُدعم AKS وEKS وGKE بنمط Autopilot لأن البيئات المعزولة تحتاج إلى حاويات بصلاحيات مرتفعة.",
          "**مشاركة مفتوحة على الشبكة.** يذكر [توثيق التشغيل](https://helix.ml/docs/deploy-mac-operators) أنه لا توجد مصادقة لكل مستخدم على عنوان الشبكة المحلية افتراضيًا.",
          "**تراكم مجلدات العمل.** يقول [بلاغ مفتوح](https://github.com/helixml/helix/issues/3461) من مستخدم إن مجلدات المهام المنتهية ملأت القرص."
        ]
      },
      privacy: {
        id: "privacy",
        title: "تدفق البيانات والخصوصية",
        content: [
          "**وجهة شيفرتك تعتمد على مزوّد النموذج الذي تختاره.** يقول توثيق Mac إن بيانات الدخول والشيفرة تبقى على جهازك، لكن المزوّد المستضاف مثل Anthropic أو OpenAI يتلقى المطالبات التي يرسلها الوكيل.",
          "تُظهر شيفرة [فحص الإصدار](https://github.com/helixml/helix/blob/main/api/pkg/version/ping.go) طلبا كل ساعة إلى خادم الشركة يتضمن إصدار Helix وعدد التطبيقات والمستخدمين ومعرّف نشر مشتقا من مفتاح الرخصة، ونوع النسخة إن وُجد. ويوثّق [مرجع الإعدادات](https://helix.ml/docs/ref-configuration) المتغير HELIX_DISABLE_VERSION_CHECK لإيقافه.",
          "ويذكر التوثيق أن [المشاركة عبر الشبكة المحلية](https://helix.ml/docs/deploy-mac-operators) في تطبيق Mac لا تتضمن مصادقة لكل مستخدم افتراضيا."
        ],
        callouts: [
          {
            type: "note",
            text: "وصف الفحص مأخوذ من قراءة شيفرة الفرع الرئيسي. سياسة خصوصية الموقع تخص موقع الشركة وخدماتها ولا تصف هذا الفحص."
          }
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "نقاط تُراجع قبل النشر",
        items: [
          "**البناء من المصدر.** يختلف وصف الاستخدام المجاني في README عن اشتراط الرخصة في توثيق التثبيت، فاسأل الشركة أيهما ينطبق عليك.",
          "**الأمان.** تذكر الشركة SOC 2 Type II وISO 27001 للاستخدام المؤسسي؛ اطلب التقارير قبل الاعتماد عليها.",
          "**السعة.** يتوقف عدد أسطح المكتب والسرعة على عتادك."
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
            "التطبيق": "[OpenHands](/ar/power-local-llm/openhands-review)",
            "المنصات": "macOS وWindows وLinux",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الرئيسي": "وكيل هندسة برمجيات دون منصة لإدارة المجموعات"
          },
          {
            "التطبيق": "[Goose](/ar/power-local-llm/goose-review)",
            "المنصات": "macOS وWindows وLinux",
            "السعر / الترخيص": "مجاني / Apache-2.0",
            "الفرق الرئيسي": "وكيل لسطح المكتب والطرفية للبرمجة والأتمتة"
          },
          {
            "التطبيق": "[Agent Zero](/ar/power-local-llm/agent-zero-review)",
            "المنصات": "macOS وWindows وLinux",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الرئيسي": "وكيل مستقل صغير بواجهة ويب وسطر أوامر"
          }
        ],
        note: "تحقق من الشروط الحالية في صفحة كل مشروع."
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل يمكن لشركة استخدام رخصة المطور؟",
            a: "يصفها توثيق التثبيت للأفراد والتجارب وللشركات التي يقل إيرادها السنوي عن 10 ملايين دولار أو يقل موظفوها عن 250. تشترط الاتفاقية الكاملة الحدّين معا للشركة الصغيرة، فاقرأها قبل الاعتماد على النص المختصر."
          },
          {
            q: "هل تعمل Helix على Windows؟",
            a: "لا يوثَّق تثبيت خادم على Windows. تتضمن الإصدارات عميل سطر أوامر لـ Windows، وتُفتح واجهة الويب في المتصفح."
          },
          {
            q: "هل تتضمن Helix نموذجا؟",
            a: "لا. يذكر الدليل أنها لا تأتي بنماذج وتوجّه الطلبات إلى المزوّدين الذين تضبطهم."
          },
          {
            q: "أي إصدار تصف هذه الصفحة؟",
            a: "الإصدار 2.12.85 بتاريخ 26 ديسمبر 2026. يصدر المشروع تحديثات كثيرة وقد تختلف النسخ الأحدث."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: "تناسب Helix الفرق التي تريد عدة وكلاء على خوادمها مع مراجعة قبل الدمج وتحكم بمزوّد النماذج. لكنها تتطلب رخصة وعتادا قويا وجهدا تشغيليا، وتتصل بالشركة ما لم توقف ذلك. ومن يريد وكيل ذكاء اصطناعي محليا مجانيا واحدا سيجد البدائل أبسط."
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[مستودع Helix وملف README](https://github.com/helixml/helix)، قُرئ في 25 ديسمبر 2026.",
          "[الإصدار 2.12.84](https://github.com/helixml/helix/releases/tag/2.12.84) بتاريخ 24 ديسمبر 2026.",
          "[توثيق Linux وKubernetes](https://helix.ml/docs/deploy-linux-kubernetes) و[توثيق Mac](https://helix.ml/docs/install-mac).",
          "[الأسعار](https://helix.ml/pricing) و[سياسة الخصوصية](https://helix.ml/privacy-policy).",
          "[شيفرة فحص الإصدار](https://github.com/helixml/helix/blob/main/api/pkg/version/ping.go) و[مرجع الإعدادات](https://helix.ml/docs/ref-configuration).",
          "[الإصدار 2.12.85](https://github.com/helixml/helix/releases/tag/2.12.85) — أحدث إصدار."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[OpenHands](/ar/power-local-llm/openhands-review) — وكيل مفتوح المصدر لهندسة البرمجيات.",
          "[Goose](/ar/power-local-llm/goose-review) — وكيل محلي التوجه لسطح المكتب والطرفية.",
          "[Agent Zero](/ar/power-local-llm/agent-zero-review) — وكيل مستقل صغير.",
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
    title: "Helix 리뷰: 코딩 에이전트마다 격리된 데스크톱",
    seoTitle: "Helix 리뷰: 전용 데스크톱에서 일하는 코딩 에이전트",
    intro: "[HelixML](https://helix.ml)의 Helix는 각자 데스크톱 샌드박스를 가진 여러 코딩 에이전트를 Mac, Linux 서버, Kubernetes 클러스터에서 실행합니다. 이 리뷰는 2026년 12월 25일에 확인한 공식 사이트, 문서, 저장소를 바탕으로 합니다.",
    metaDescription: "HelixML의 Helix는 코딩 에이전트마다 격리된 데스크톱을 제공합니다. Mac, Linux 서버, Kubernetes 설치, 요구 사항, 라이선스, 데이터 흐름.",
    twitterDescription: "Helix는 코딩 에이전트마다 격리된 데스크톱을 주며, 내 Mac이나 Linux 서버, Kubernetes에서 실행하고 코드 전에 계획을 검토합니다.",
    audience: "Helix 자체 호스팅 비용, 필요한 하드웨어, 개발사로 전송되는 정보를 알고 싶은 개발자와 팀 책임자.",
    readTime: "7분 읽기",
    educationalLevel: "Advanced",
    affiliateDisclosure: false,
    primaryTerm: "helix 리뷰",
    targetKeywords: [
      "helix 리뷰",
      "helix ml",
      "helixml helix",
      "자체 호스팅 코딩 에이전트",
      "helix 맥 앱",
      "helix 라이선스",
      "helix 셀프 호스팅"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Apple Silicon",
      "NVIDIA GPU",
      "AMD GPU"
    ],
    leadAnswerBlock: "**Helix는 코딩 에이전트마다 전용 격리 데스크톱을 주고, 코드를 쓰기 전에 계획을 사용자가 승인하게 합니다.** Mac, Linux 서버, Kubernetes 클러스터에서 실행되며, Linux·Kubernetes·Mac 자체 호스팅에는 유료 라이선스가 필요합니다.",
    quickAnswerTop: {
      ko: {
        question: "Helix 자체 호스팅은 무료입니까?",
        answer: "무료라고 가정하지 마십시오. README는 개인, 교육, 소규모 사업 용도로 소스를 무료 실행할 수 있다고 하지만, 설치 문서는 Linux나 Kubernetes에서 라이선스가 필요하다고 명시하고 구매 페이지로 연결합니다.",
        bullets: [
          "Linux 개발자 라이선스는 연 199달러부터입니다.",
          "Mac 앱은 연 299달러이며, 개인 Helix Cloud 구독에도 포함됩니다.",
          "모델은 포함되지 않으며 제공업체나 로컬 서버를 연결합니다.",
          "문서에 따르면 Mac에서 완전 로컬로 쓰려면 통합 메모리 64GB 이상이 필요합니다."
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
        label: "Helix 설치 전에",
        anchor: "before-you-install"
      },
      {
        label: "Helix란 무엇입니까?",
        anchor: "what-is-helix"
      },
      {
        label: "받는 방법",
        anchor: "get-it"
      },
      {
        label: "요구 사항",
        anchor: "requirements"
      },
      {
        label: "Helix 설치 방법",
        anchor: "setup"
      },
      {
        label: "주요 기능",
        anchor: "key-features"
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
        label: "데이터 흐름과 개인정보",
        anchor: "privacy"
      },
      {
        label: "도입 전 확인 사항",
        anchor: "who-should-not-use"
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
            text: "Helix는 코딩 에이전트마다 자체 하드웨어나 개발사 클라우드에서 전용 데스크톱 샌드박스를 제공하는 플랫폼입니다."
          },
          {
            type: "plain-terms",
            text: "작업을 설명하면 에이전트가 계획을 작성하고, 승인하면 코드를 작성해 풀 리퀘스트를 엽니다."
          }
        ],
        items: [
          "최신 버전은 2026년 12월 26일의 2.12.85이며, 코드는 2027년 1월 1일에 마지막으로 업데이트되었습니다.",
          "라이선스: 소스를 볼 수 있는 구독 계약이며 오픈소스 라이선스가 아닙니다.",
          "에이전트: Claude Code, Codex, Gemini CLI, Qwen Code, Goose, Zed Agent 등 ACP 지원 도구.",
          "개발사: HelixML Inc., 미국 오리건주 벤드."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum은 Helix를 직접 테스트하지 않았습니다. 이 리뷰는 개발사 페이지, 저장소, 소스 코드를 바탕으로 합니다. 가격은 미국 달러 기준이며, 한국에서의 가격은 판매처와 세금에 따라 다를 수 있습니다."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Helix 설치 전에",
        content: "**설치 전에 라이선스, 필요한 메모리, 버전 확인 설정을 점검하십시오.**",
        items: [
          "처음에 드러나지 않는 점: [README](https://github.com/helixml/helix)는 소규모 사용자의 무료 이용을 설명하지만 [설치 문서](https://helix.ml/docs/deploy-linux-kubernetes)는 라이선스 키를 요구합니다.",
          "알려진 문제(해결되지 않은 사용자 신고): 하나는 [비공개 보안 연락처](https://github.com/helixml/helix/issues/3520)를 요청하고, 다른 하나는 [완료된 작업 폴더가 디스크를 채웠다](https://github.com/helixml/helix/issues/3461)고 합니다.",
          "주의: [ping 소스 코드](https://github.com/helixml/helix/blob/main/api/pkg/version/ping.go)에 따르면 끄지 않는 한 버전, 앱 수, 사용자 수, 배포 ID가 매시간 개발사로 전송됩니다.",
          "대안: 플릿 플랫폼 대신 무료 단일 에이전트를 원하면 [OpenHands](/ko/power-local-llm/openhands-review), [Goose](/ko/power-local-llm/goose-review), [Agent Zero](/ko/power-local-llm/agent-zero-review)가 있습니다."
        ],
        note: "2026년 12월 25일에 확인했습니다."
      },
      overview: {
        id: "what-is-helix",
        title: "Helix란 무엇입니까?",
        content: [
          "**Helix는 여러 코딩 에이전트를 병렬로 실행하는 서버 플랫폼이며, 계획, 명세 검토, 풀 리퀘스트를 위한 공유 칸반 보드를 제공합니다.** 각 에이전트는 브라우저, 터미널, 파일 시스템이 있는 샌드박스에서 작업하며 지켜보다가 개입할 수 있습니다.",
          "[저장소](https://github.com/helixml/helix)에는 문서 검색, MCP 서버 지원, 추적, 역할 기반 권한, 예약 작업도 소개되어 있습니다. GitHub, GitLab, Azure DevOps에 연결합니다."
        ]
      },
      getIt: {
        id: "get-it",
        title: "받는 방법",
        content: [
          "**자체 호스팅 경로는 세 가지이고 별도의 호스팅 클라우드가 있으며, 자체 호스팅은 모두 라이선스가 필요합니다.**"
        ],
        columns: [
          "항목",
          "받는 곳"
        ],
        rows: [
          {
            "항목": "Mac 앱",
            "받는 곳": "[Mac 문서에서 .dmg 내려받기](https://helix.ml/docs/install-mac), 연 299달러"
          },
          {
            "항목": "Linux 서버",
            "받는 곳": "[설치 스크립트](https://helix.ml/docs/deploy-linux-kubernetes), 개발자 라이선스 연 199달러부터"
          },
          {
            "항목": "Kubernetes",
            "받는 곳": "[Helm 차트](https://helix.ml/docs/deploy-linux-kubernetes), 라이선스 키 필요"
          },
          {
            "항목": "Helix Cloud",
            "받는 곳": "개발사 호스팅, 사용자당 월 499달러([요금](https://helix.ml/pricing))"
          },
          {
            "항목": "웹사이트",
            "받는 곳": "[helix.ml](https://helix.ml)"
          },
          {
            "항목": "개인정보처리방침",
            "받는 곳": "[helix.ml/privacy-policy](https://helix.ml/privacy-policy)"
          },
          {
            "항목": "소스 코드",
            "받는 곳": "[helixml/helix](https://github.com/helixml/helix)"
          }
        ],
        note: "2026년 12월 25일 기준 개발사 표시 가격입니다. 요금 페이지에는 기업 및 하드웨어 상품도 있습니다."
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "요구 사항",
        content: [
          "**Mac 앱은 Apple Silicon이 필요하며, Linux 설치는 NVIDIA 또는 AMD GPU 기준으로 문서화되어 있습니다.**"
        ],
        columns: [
          "항목",
          "출처의 설명"
        ],
        rows: [
          {
            "항목": "Mac",
            "출처의 설명": "Apple Silicon(M1 이상), 16GB 이상, macOS 14 이상([문서](https://helix.ml/docs/install-mac))"
          },
          {
            "항목": "Mac의 에이전트 데스크톱 수",
            "출처의 설명": "16GB에서 약 2~3개, 32GB에서 6~8개, 64GB 이상에서 12~15개"
          },
          {
            "항목": "Mac의 로컬 모델",
            "출처의 설명": "통합 메모리 64GB 이상에서 Ollama 사용"
          },
          {
            "항목": "Linux 서버",
            "출처의 설명": "NVIDIA 또는 AMD GPU를 지원하는 단일 서버 설치"
          },
          {
            "항목": "Kubernetes",
            "출처의 설명": "1.28 이상, 최소 구성의 컨트롤 플레인에 8 vCPU와 24GiB RAM 이상, Autopilot 클러스터 미지원"
          }
        ],
        note: "모든 수치는 개발사가 제시한 것입니다."
      },
      setup: {
        id: "setup",
        title: "Helix 설치 방법",
        content: [
          "**먼저 라이선스를 받은 뒤 사용할 환경의 설치 프로그램을 실행합니다.**"
        ],
        numberedItems: [
          "개발자 또는 기업 라이선스를 받습니다. [설치 문서](https://helix.ml/docs/deploy-linux-kubernetes)는 Linux와 Kubernetes에 이를 요구합니다.",
          "NVIDIA나 AMD GPU가 있는 Linux 서버에서 `curl -sL -O https://get.helixml.tech/install.sh && bash install.sh`를 실행합니다(스크립트를 먼저 읽으십시오).",
          "`http://localhost:8080`을 엽니다. 처음 가입한 사용자가 관리자가 됩니다.",
          "Mac에서는 [Mac 문서](https://helix.ml/docs/install-mac)에서 앱을 받아 설정을 마친 뒤 Account의 AI Providers에서 AI 제공업체를 추가합니다.",
          "Kubernetes에서는 https://charts.helixml.tech 의 `helix-controlplane`과 `helix-sandbox` Helm 차트를 설치합니다."
        ]
      },
      features: {
        id: "key-features",
        title: "주요 기능",
        content: [
          "**README와 문서에 따르면 Helix는 다음 기능을 제공합니다.**"
        ],
        items: [
          "**명세 기반 작업.** 에이전트가 요구 사항과 작업 분해를 작성하고 승인 후 코딩합니다.",
          "**모델 선택.** Ollama, LM Studio, OpenAI 호환 엔드포인트를 통한 vLLM, 호스팅 API 등을 연결합니다([제공업체 안내](https://helix.ml/docs/guide-llm-providers)).",
          "**에이전트 전환.** 작업 중에 실행 에이전트를 바꿀 수 있습니다.",
          "**오프라인 동작.** [운영자 문서](https://helix.ml/docs/deploy-mac-operators)는 로컬 모델과 로컬 git 서버가 있으면 Mac 앱이 인터넷 없이 동작한다고 설명합니다."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "사용 예",
        items: [
          "**명세 기반 변경.** 작업을 설명하고 계획을 검토한 뒤 풀 리퀘스트를 만들게 합니다.",
          "**병렬 작업.** 여러 에이전트를 동시에 돌리고 칸반 보드에서 확인합니다.",
          "**로컬 추론.** 문서는 64 GB 이상 Mac에서 Ollama로 모델을 실행하는 방법을 설명합니다.",
          "**팀 접속.** Mac 설치를 LAN에 공유해 브라우저로 엽니다. 한국어 지시 품질은 연결한 모델로 확인하십시오."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "흔한 실수",
        items: [
          "**GPU 할당량 없음.** 새 AWS, Azure, Google Cloud 계정은 GPU 할당량이 기본 0입니다.",
          "**Autopilot 클러스터.** 샌드박스에 권한 있는 Pod가 필요해 AKS, EKS, GKE Autopilot은 지원되지 않습니다.",
          "**LAN 공유 방치.** [운영 문서](https://helix.ml/docs/deploy-mac-operators)에 따르면 LAN 주소에는 기본적으로 사용자별 인증이 없습니다.",
          "**작업 폴더 누적.** 완료된 작업 폴더가 디스크를 채웠다는 미해결 [사용자 신고](https://github.com/helixml/helix/issues/3461)가 있습니다."
        ]
      },
      privacy: {
        id: "privacy",
        title: "데이터 흐름과 개인정보",
        content: [
          "**코드가 어디로 가는지는 선택한 모델 제공업체에 달려 있습니다.** Mac 문서는 인증 정보와 코드가 기기에 남는다고 하지만, Anthropic이나 OpenAI 같은 호스팅 제공업체는 에이전트가 보내는 프롬프트를 받습니다.",
          "[버전 ping 소스 코드](https://github.com/helixml/helix/blob/main/api/pkg/version/ping.go)를 보면 Helix 버전, 앱 수와 사용자 수, 라이선스 키에서 만든 배포 ID, 설정된 경우 에디션이 매시간 개발사 서버로 전송됩니다. [설정 참조](https://helix.ml/docs/ref-configuration)에는 이를 끄는 HELIX_DISABLE_VERSION_CHECK가 있습니다.",
          "문서에 따르면 Mac 앱의 [LAN 공유](https://helix.ml/docs/deploy-mac-operators)는 기본적으로 LAN 주소에 사용자별 인증이 없습니다."
        ],
        callouts: [
          {
            type: "note",
            text: "ping 설명은 메인 브랜치의 소스를 읽은 것입니다. 웹사이트 개인정보처리방침은 회사 사이트와 서비스를 다루며 이 ping은 설명하지 않습니다."
          }
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "도입 전 확인 사항",
        items: [
          "**소스 빌드.** README의 무료 사용 설명과 설치 문서의 라이선스 요건이 다르므로, 어느 쪽이 적용되는지 개발사에 문의하십시오.",
          "**보안.** 개발사는 기업용으로 SOC 2 Type II와 ISO 27001을 제시합니다. 의존하기 전에 보고서를 요청하십시오.",
          "**처리 용량.** 데스크톱 수와 속도는 하드웨어에 따라 달라집니다."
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
            "앱": "[OpenHands](/ko/power-local-llm/openhands-review)",
            "플랫폼": "macOS, Windows, Linux",
            "가격 / 라이선스": "무료 / MIT",
            "주요 차이": "플릿 플랫폼이 없는 소프트웨어 개발 에이전트"
          },
          {
            "앱": "[Goose](/ko/power-local-llm/goose-review)",
            "플랫폼": "macOS, Windows, Linux",
            "가격 / 라이선스": "무료 / Apache-2.0",
            "주요 차이": "코딩과 자동화를 위한 데스크톱·터미널 에이전트"
          },
          {
            "앱": "[Agent Zero](/ko/power-local-llm/agent-zero-review)",
            "플랫폼": "macOS, Windows, Linux",
            "가격 / 라이선스": "무료 / MIT",
            "주요 차이": "웹과 명령줄 인터페이스를 갖춘 소형 자율 에이전트"
          }
        ],
        note: "각 프로젝트 페이지에서 현재 조건을 확인하십시오."
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "회사가 개발자 라이선스를 쓸 수 있습니까?",
            a: "설치 문서는 개인, 테스트, 연 매출 1,000만 달러 미만 또는 직원 250명 미만 기업용으로 설명합니다. 전체 계약은 소기업에 두 조건을 모두 요구하므로 짧은 설명만 믿지 말고 읽어 보십시오."
          },
          {
            q: "Helix는 Windows에서 실행됩니까?",
            a: "Windows 서버 설치는 문서화되어 있지 않습니다. 릴리스에는 Windows 명령줄 클라이언트가 있고 웹 화면은 브라우저에서 열립니다."
          },
          {
            q: "Helix에 모델이 포함됩니까?",
            a: "아닙니다. 안내에 따르면 모델을 포함하지 않으며 설정한 제공업체로 요청을 보냅니다."
          },
          {
            q: "이 페이지는 어느 버전을 설명합니까?",
            a: "2026년 12월 26일의 2.12.85입니다. 릴리스가 잦아 새 버전은 다를 수 있습니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "결론",
        content: "Helix는 자체 서버에서 여러 에이전트를 운영하고, 병합 전 검토와 모델 제공업체 통제를 원하는 팀에 적합합니다. 라이선스, 충분한 하드웨어, 운영 노력이 필요하며 끄지 않으면 개발사에 확인 신호를 보냅니다. 무료 로컬 AI 에이전트 하나만 원하는 개인에게는 대안이 더 간단합니다."
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[Helix 저장소와 README](https://github.com/helixml/helix), 2026년 12월 25일 확인.",
          "[릴리스 2.12.84](https://github.com/helixml/helix/releases/tag/2.12.84), 2026년 12월 24일.",
          "[Linux 및 Kubernetes 문서](https://helix.ml/docs/deploy-linux-kubernetes)와 [Mac 문서](https://helix.ml/docs/install-mac).",
          "[요금](https://helix.ml/pricing)과 [개인정보처리방침](https://helix.ml/privacy-policy).",
          "[버전 ping 소스 코드](https://github.com/helixml/helix/blob/main/api/pkg/version/ping.go)와 [설정 참조](https://helix.ml/docs/ref-configuration).",
          "[릴리스 2.12.85](https://github.com/helixml/helix/releases/tag/2.12.85) — 최신 버전."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "관련 글",
        items: [
          "[OpenHands](/ko/power-local-llm/openhands-review) — 오픈소스 소프트웨어 개발 에이전트.",
          "[Goose](/ko/power-local-llm/goose-review) — 데스크톱과 터미널용 로컬 우선 에이전트.",
          "[Agent Zero](/ko/power-local-llm/agent-zero-review) — 소형 자율 에이전트.",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구의 전체 목록입니다."
        ]
      }
    }
  }
}
