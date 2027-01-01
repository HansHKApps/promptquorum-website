// Claude Command Center Review: local dashboard for coding agents
// Slug: claude-command-center-review
// Companion to: opcode-review, t3-code-review, emdash-review
// Sources (all read 2026-12-25, no hands-on testing): ccc.amirfish.ai, github.com/amirfish1/ccc (README, SECURITY.md, LICENSE, NOTICE,
// CHANGELOG, releases, docs/telemetry.md, free-models.md, phone-access.md, install.md, engine-support.md).
// Facts: docs/name-search-facts/claude-command-center.md. No founder badge. Free: no prices to localise.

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
    originalSource: "https://ccc.amirfish.ai",
    nugget: {
      angle: "one board for 13 coding agents",
      fact: "The README says CCC spawns and tracks 13 engines, including Claude Code and Codex, in one view.",
      sourceUrl: "https://github.com/amirfish1/ccc",
      readDate: "2027-01-01"
    },
    title: "Claude Command Center Review: 13 Coding Agents, One Board",
    seoTitle: "Claude Command Center Review: One Board for 13 Agents",
    intro: "[Claude Command Center](https://ccc.amirfish.ai) (CCC) is a dashboard on your own computer that lists, starts and steers sessions from Claude Code, Codex and other coding agents. It is a control layer: the thinking is done by the agents and the models behind them, most of them cloud services.",
    metaDescription: "Claude Command Center shows Claude Code, Codex and other agent sessions on one local dashboard. Free to use. Setup, requirements and safety checks.",
    twitterDescription: "Claude Command Center review: one local dashboard for 13 coding agents, with setup steps, requirements, fixes and what to check for safety.",
    audience: "Developers who run several coding agents at once and want to know what CCC can do on their machine, what it sends out and what it costs.",
    readTime: "6 min read",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Claude Command Center review",
    targetKeywords: [
      "Claude Command Center review",
      "CCC coding agent dashboard",
      "Claude Code dashboard",
      "is Claude Command Center safe",
      "Claude Command Center install",
      "multi agent coding IDE"
    ],
    current_models_mentioned: [
      "Claude"
    ],
    current_hardware_mentioned: [
      "Mac",
      "Linux",
      "Windows"
    ],
    leadAnswerBlock: "**Claude Command Center puts the sessions of 13 coding agents, including Claude Code and Codex, on one local dashboard, per the maker.** It is free and source-available for macOS, Linux and Windows; its security policy says it has no login and starts Claude runs that skip permission prompts, so keep it on your own machine.",
    quickAnswerTop: {
      en: {
        question: "What access does Claude Command Center have on your computer?",
        answer: "Broad access. Its security policy says anyone who can reach the local API can make a headless Claude session read your files, write to disk, run commands and use the network.",
        bullets: [
          "The server listens on your own machine by default.",
          "One anonymous daily ping is on until you switch it off.",
          "Version 7.12.0 was released on 30 December 2026.",
          "It reads the session files the agent tools already keep."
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
        label: "What Is Claude Command Center?",
        anchor: "what-is-claude-command-center"
      },
      {
        label: "Before You Install Claude Command Center",
        anchor: "before-you-install"
      },
      {
        label: "Get It",
        anchor: "get-it"
      },
      {
        label: "How to Set Up Claude Command Center",
        anchor: "setup"
      },
      {
        label: "Requirements and Price",
        anchor: "requirements"
      },
      {
        label: "Local Model Support",
        anchor: "local-models"
      },
      {
        label: "What It Does",
        anchor: "key-features"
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
            text: "CCC puts the sessions of many coding agents into one browser view where you can follow and direct them."
          },
          {
            type: "plain-terms",
            text: "It is a control room for coding assistants you already use, not an assistant or model of its own."
          }
        ],
        items: [
          "Maintenance: version 7.12.0 was released on 30 December 2026.",
          "Price and licence: free, under FSL-1.1-MIT; you may not sell it or offer a competing service, and each release becomes MIT after two years.",
          "Engines: the maker lists 13 coding agents, with uneven support between them.",
          "Free-model option: sessions can run on third-party free tiers, which receive your prompts and files.",
          "Needs Git and Python 3.9 or later for the script and source installs."
        ],
        callouts: [
          {
            type: "note",
            text: "Based on the CCC site, repository, security policy and documentation. PromptQuorum has not run CCC, so stability, speed and agent quality are not assessed."
          }
        ]
      },
      overview: {
        id: "what-is-claude-command-center",
        title: "What Is Claude Command Center?",
        content: [
          "**Claude Command Center is a single-user web dashboard for coding agents, built by Amir Fish.** The server is written in Python, runs on your machine and opens at localhost:8090. It reads the state that each agent already stores, so existing sessions show up without moving them.",
          "The maker says it is not affiliated with Anthropic. The source is at [amirfish1/ccc](https://github.com/amirfish1/ccc)."
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Before You Install Claude Command Center",
        content: "**Read the [security policy](https://github.com/amirfish1/ccc/blob/main/SECURITY.md) first; it is frank about what the dashboard can do.**",
        items: [
          "No login: the policy says there is no authentication beyond an optional PIN for phone access, and warns against exposing the port to a network.",
          "Skipped prompts: it states that CCC starts headless Claude sessions with --dangerously-skip-permissions and without a sandbox.",
          "Phone access: with [Tailscale access](https://github.com/amirfish1/ccc/blob/main/docs/phone-access.md) on, devices on your tailnet that reach the machine can run commands as you unless you restrict them or set a PIN.",
          "Data out: a daily [anonymous ping](https://github.com/amirfish1/ccc/blob/main/docs/telemetry.md) is on by default; set CCC_TELEMETRY_DISABLED=1 to stop it. [Free-model runs](https://github.com/amirfish1/ccc/blob/main/docs/free-models.md) send prompts and file contents to the provider.",
          "Alternatives: [opcode](/power-local-llm/opcode-review) for a Claude Code desktop GUI, [T3 Code](/power-local-llm/t3-code-review) for a web and phone front end, [Emdash](/power-local-llm/emdash-review) for parallel agents in git worktrees."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get It",
        content: [
          "**CCC is downloaded from [ccc.amirfish.ai](https://ccc.amirfish.ai) or installed from the [GitHub repository](https://github.com/amirfish1/ccc).**"
        ],
        columns: [
          "Platform",
          "How to get it"
        ],
        rows: [
          {
            Platform: "macOS app",
            "How to get it": "[DMG, version 7.12.0](https://github.com/amirfish1/ccc/releases/download/v7.12.0/ccc-v7.12.0.dmg)"
          },
          {
            Platform: "Homebrew",
            "How to get it": "brew install amirfish1/tap/ccc"
          },
          {
            Platform: "Linux / macOS",
            "How to get it": "curl -fsSL https://raw.githubusercontent.com/amirfish1/ccc/main/scripts/install.sh | bash"
          },
          {
            Platform: "Windows",
            "How to get it": "irm https://raw.githubusercontent.com/amirfish1/ccc/main/scripts/install.ps1 | iex"
          },
          {
            Platform: "Website",
            "How to get it": "[ccc.amirfish.ai](https://ccc.amirfish.ai)"
          },
          {
            Platform: "Source code",
            "How to get it": "[github.com/amirfish1/ccc](https://github.com/amirfish1/ccc)"
          }
        ],
        note: "Piping a script from the internet into a shell runs it directly; read it first. No privacy policy page was found on the website."
      },
      setup: {
        id: "setup",
        title: "How to Set Up Claude Command Center",
        content: [
          "**Install one agent CLI first, then CCC.**"
        ],
        numberedItems: [
          "Install at least one supported agent (for example Claude Code or Codex), plus Git and Python 3.9 or later.",
          "macOS: download the DMG and drag `CCC.app` to Applications, or run `brew install amirfish1/tap/ccc`.",
          "Linux or WSL2: use the install script after reading it. Windows: clone the repository and run `.\\run.ps1`.",
          "Open `http://localhost:8090` and pick a repository.",
          "Decide on the anonymous ping (`CCC_TELEMETRY_DISABLED=1`) and leave phone access off until you have read the security policy."
        ]
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Requirements and Price",
        content: [
          "**CCC needs at least one supported coding agent; any paid model plan is billed by that agent's provider.**"
        ],
        columns: [
          "Item",
          "What the sources say"
        ],
        rows: [
          {
            Item: "Systems",
            "What the sources say": "macOS, Linux, Windows"
          },
          {
            Item: "Software",
            "What the sources say": "Git and Python 3.9 or later; gh is optional"
          },
          {
            Item: "Price",
            "What the sources say": "Free; no paid tier found"
          },
          {
            Item: "Windows limits",
            "What the sources say": "Runs in the foreground; some desktop features are hidden"
          },
          {
            Item: "Models",
            "What the sources say": "Those of your agent tool, or free third-party tiers"
          }
        ],
        note: "Details for Windows and Linux are in the [install guide](https://github.com/amirfish1/ccc/blob/main/docs/install.md)."
      },
      localModels: {
        id: "local-models",
        title: "Local Model Support",
        content: [
          "**CCC runs no model itself; your agents bring their models.**"
        ],
        items: [
          "Cloud models come from the agent tool you use, billed by its provider.",
          "The free-model router can also use a gateway you already run, such as Ollama on port 11434.",
          "Free third-party tiers receive your prompts and files."
        ]
      },
      features: {
        id: "key-features",
        title: "What It Does",
        content: [
          "**The main functions, as the maker describes them.**"
        ],
        items: [
          "One session list across Claude Code, Codex, Cursor, OpenCode, Gemini CLI and more, with limits noted per agent in the [engine matrix](https://github.com/amirfish1/ccc/blob/main/docs/engine-support.md).",
          "One-tap next-step buttons, side-by-side previews and search across past sessions.",
          "Queues for bugs and tasks, with an optional On-call preview that is off by default.",
          "A local free-model router; CCC can also use a gateway you already run, such as one on the Ollama port."
        ]
      },
      usage: {
        id: "usage",
        title: "Usage Examples",
        content: [
          "**Common uses:**"
        ],
        items: [
          "**Watch several agents:** one session list with search across past sessions.",
          "**Steer a session:** send a follow-up or use the one-tap next-step buttons.",
          "**Phone:** reach the dashboard over your own tailnet with Tailscale access.",
          "**Clean removal:** `ccc installed` lists what CCC added and `ccc uninstall` removes it."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        content: [
          "**From the security policy and install guide:**"
        ],
        items: [
          "**Exposing the port.** Never open it to a LAN or the internet; anyone who reaches it can run commands as you.",
          "**Homebrew refuses the tap.** Use the full name `amirfish1/tap/ccc`.",
          "**Worker shown as unavailable on Windows.** Python without Unix sockets skips it; use WSL2 if you need it.",
          "**macOS app install fails.** It shows the log with Retry, Open Log and Quit."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Data Flow and Privacy",
        content: [
          "**The dashboard is not hosted by the maker, but the agents it drives still talk to their own providers.** Session transcripts stay in files on your machine, and the security policy says CCC’s own state files are plain text, not encrypted.",
          "The [telemetry document](https://github.com/amirfish1/ccc/blob/main/docs/telemetry.md) says the ping carries the app version, platform and install-age buckets, with no identifier, and that the receiving service stores a country and region. The website uses separate analytics."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Who Should Use It",
        items: [
          "**Developers juggling several agent sessions** who accept that the tool can run commands on their machine.",
          "**Users who keep it on a personal computer** and read the security policy first.",
          "**Shared servers and teams that need accounts** should choose something else."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Limits to Know",
        items: [
          "**Frequent releases.** The project ships new versions every few days, so check the changelog before updating.",
          "**Claims about other tools.** Comparisons on the project site are the maker’s own.",
          "**Maker location.** No company, address or imprint was found.",
          "**Windows.** It runs in the foreground there; native service installation is not implemented."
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
            App: "[opcode](/power-local-llm/opcode-review)",
            Platforms: "Mac, Linux",
            "Price / license": "Free / AGPL-3.0",
            "Key difference": "Desktop GUI for Claude Code only"
          },
          {
            App: "[T3 Code](/power-local-llm/t3-code-review)",
            Platforms: "Desktop, web, phone",
            "Price / license": "Free / MIT",
            "Key difference": "Simple front end for your agents"
          },
          {
            App: "[Emdash](/power-local-llm/emdash-review)",
            Platforms: "Mac, Windows, Linux",
            "Price / license": "Free / Apache-2.0",
            "Key difference": "Parallel agents in git worktrees"
          }
        ],
        note: "Claude and other model subscriptions are separate from all of these."
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Is Claude Command Center made by Anthropic?",
            a: "No. The repository states it is not affiliated with Anthropic."
          },
          {
            q: "Is it open source?",
            a: "The licence is source-available: internal and work use is allowed, competing products are not. Versions from before 28 July 2026 remain under MIT."
          },
          {
            q: "Can it run without a paid model plan?",
            a: "The maker says free third-party tiers can be used through its router; those providers set their own limits and one keyless provider logs prompts for training."
          },
          {
            q: "Can I use it from my phone?",
            a: "Yes, through Tailscale on your own network. The project states it does not publish the port to the public internet with that setup."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "CCC is a fast-moving, free way to watch and steer many coding agents from one place, and its documentation is unusually open about the risks. Those risks are real: no accounts, agents that skip permission prompts, and add-ons and free providers that bring in third parties. It suits a developer on a personal machine who reads the security policy; it is a poor fit for shared or exposed hosts."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[CCC website](https://ccc.amirfish.ai): features and downloads, read 25 December 2026.",
          "[Repository and README](https://github.com/amirfish1/ccc) and [releases](https://github.com/amirfish1/ccc/releases), read 25 December 2026.",
          "[Security policy](https://github.com/amirfish1/ccc/blob/main/SECURITY.md) and [licence](https://github.com/amirfish1/ccc/blob/main/LICENSE), read 25 December 2026.",
          "[Telemetry](https://github.com/amirfish1/ccc/blob/main/docs/telemetry.md), [free models](https://github.com/amirfish1/ccc/blob/main/docs/free-models.md) and [phone access](https://github.com/amirfish1/ccc/blob/main/docs/phone-access.md) documents, read 25 December 2026."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[opcode Review](/power-local-llm/opcode-review): desktop GUI for Claude Code.",
          "[T3 Code Review](/power-local-llm/t3-code-review): front end for coding agents.",
          "[Emdash Review](/power-local-llm/emdash-review): parallel coding agents.",
          "[Local LLM Software Directory](/directory): all local AI tools."
        ]
      }
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      author: authorRef(),
      headline: "Claude Command Center Review: 13 Coding Agents, One Board",
      description: "Claude Command Center shows Claude Code, Codex and other agent sessions on one local dashboard. Free to use. Setup, requirements and safety checks.",
      url: "https://www.promptquorum.com/power-local-llm/claude-command-center-review",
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
        audienceType: "Developers running several coding agents"
      },
      about: [
        {
          "@type": "Thing",
          name: "Claude Command Center"
        },
        {
          "@type": "Thing",
          name: "Claude Code"
        },
        {
          "@type": "Thing",
          name: "Coding agents"
        },
        {
          "@type": "Thing",
          name: "Developer tools"
        }
      ],
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/claude-command-center-review"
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
          name: "Claude Command Center Review",
          item: "https://www.promptquorum.com/power-local-llm/claude-command-center-review"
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
    title: "Claude-Command-Center-Rezension: 13 Agenten im Blick",
    seoTitle: "Claude-Command-Center-Rezension: ein Board für 13 Agenten",
    intro: "[Claude Command Center](https://ccc.amirfish.ai) (CCC) ist ein Dashboard auf dem eigenen Rechner, das Sitzungen von Claude Code, Codex und anderen Coding-Agenten auflistet, startet und steuert. Es ist eine Steuerungsschicht: Die Arbeit erledigen die Agenten und ihre Modelle, meist Cloud-Dienste.",
    metaDescription: "Claude Command Center zeigt Sitzungen von Claude Code, Codex und anderen Agenten auf einem lokalen Dashboard. Kostenlos. Einrichtung und Sicherheit.",
    twitterDescription: "Claude-Command-Center-Rezension: ein lokales Dashboard für 13 Coding-Agenten, mit Einrichtung, Anforderungen, Fehlerhilfe und Sicherheitspunkten.",
    audience: "Entwickler mit mehreren Coding-Agenten, die wissen wollen, was CCC auf ihrem Rechner darf, was es sendet und was es kostet.",
    readTime: "6 Min. Lesezeit",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Claude Command Center Test",
    targetKeywords: [
      "Claude Command Center Test",
      "CCC Coding-Agenten Dashboard",
      "Claude Code Dashboard",
      "ist Claude Command Center sicher",
      "Claude Command Center installieren",
      "Multi-Agent Coding IDE"
    ],
    current_models_mentioned: [
      "Claude"
    ],
    current_hardware_mentioned: [
      "Mac",
      "Linux",
      "Windows"
    ],
    leadAnswerBlock: "**Claude Command Center zeigt laut Hersteller die Sitzungen von 13 Coding-Agenten, darunter Claude Code und Codex, auf einem lokalen Dashboard.** Es ist kostenlos und source-available für macOS, Linux und Windows; laut Sicherheitsrichtlinie hat es keinen Login und startet Claude-Läufe, die Berechtigungsabfragen überspringen, also lassen Sie es auf Ihrem Rechner.",
    quickAnswerTop: {
      de: {
        question: "Welchen Zugriff hat Claude Command Center auf Ihrem Computer?",
        answer: "Weitreichenden. Laut Sicherheitsrichtlinie kann jeder, der die lokale API erreicht, eine Claude-Sitzung im Hintergrund Dateien lesen und schreiben, Befehle ausführen und das Netzwerk nutzen lassen.",
        bullets: [
          "Der Server hört standardmäßig nur auf dem eigenen Rechner.",
          "Ein anonymer täglicher Ping ist aktiv, bis Sie ihn abschalten.",
          "Version 7.12.0 erschien am 30. Dezember 2026.",
          "Es liest die Sitzungsdateien, die die Agenten ohnehin anlegen."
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
        label: "Was ist Claude Command Center?",
        anchor: "what-is-claude-command-center"
      },
      {
        label: "Vor der Installation",
        anchor: "before-you-install"
      },
      {
        label: "Bezugsquellen",
        anchor: "get-it"
      },
      {
        label: "Claude Command Center einrichten",
        anchor: "setup"
      },
      {
        label: "Anforderungen und Preis",
        anchor: "requirements"
      },
      {
        label: "Unterstützung lokaler Modelle",
        anchor: "local-models"
      },
      {
        label: "Funktionen",
        anchor: "key-features"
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
        label: "Für wen geeignet",
        anchor: "who-should-use"
      },
      {
        label: "Grenzen, die Sie kennen sollten",
        anchor: "who-should-not-use"
      },
      {
        label: "Alternativen im Vergleich",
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
            text: "CCC bündelt die Sitzungen vieler Coding-Agenten in einer Browser-Ansicht zum Verfolgen und Steuern."
          },
          {
            type: "plain-terms",
            text: "Eine Leitstelle für Coding-Assistenten, die Sie schon nutzen, kein eigener Assistent und kein eigenes Modell."
          }
        ],
        items: [
          "Pflege: Version 7.12.0 erschien am 30. Dezember 2026.",
          "Preis und Lizenz: kostenlos unter FSL-1.1-MIT; Verkauf oder Konkurrenzdienst sind untersagt, jedes Release wird nach zwei Jahren MIT.",
          "Engines: Der Entwickler nennt 13 Coding-Agenten, unterschiedlich gut unterstützt.",
          "Gratis-Modelle: Sitzungen können über freie Tarife Dritter laufen, die Prompts und Dateien erhalten.",
          "Skript- und Quellcode-Installation brauchen Git und Python 3.9 oder neuer."
        ],
        callouts: [
          {
            type: "note",
            text: "Grundlage: CCC-Website, Repository, Sicherheitsrichtlinie und Dokumentation. PromptQuorum hat CCC nicht ausgeführt; Stabilität, Tempo und Qualität sind nicht bewertet."
          }
        ]
      },
      overview: {
        id: "what-is-claude-command-center",
        title: "Was ist Claude Command Center?",
        content: [
          "**Claude Command Center ist ein Web-Dashboard für Coding-Agenten für einen einzelnen Nutzer, entwickelt von Amir Fish.** Der Python-Server läuft auf Ihrem Rechner unter localhost:8090 und liest den Zustand, den jeder Agent speichert; bestehende Sitzungen erscheinen ohne Umzug.",
          "Laut Entwickler besteht keine Verbindung zu Anthropic. Der Quellcode liegt unter [amirfish1/ccc](https://github.com/amirfish1/ccc)."
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Vor der Installation",
        content: "**Lesen Sie zuerst die [Sicherheitsrichtlinie](https://github.com/amirfish1/ccc/blob/main/SECURITY.md); sie benennt offen, was das Dashboard kann.**",
        items: [
          "Keine Anmeldung: Laut Richtlinie gibt es außer einer optionalen PIN für den Telefonzugriff keine Authentifizierung; der Port soll nicht ins Netz.",
          "Übersprungene Rückfragen: CCC startet laut Richtlinie Claude-Sitzungen mit --dangerously-skip-permissions und ohne Sandbox.",
          "Telefonzugriff: Mit aktiviertem [Tailscale-Zugriff](https://github.com/amirfish1/ccc/blob/main/docs/phone-access.md) können Geräte im Tailnet, die den Rechner erreichen, Befehle unter Ihrem Konto ausführen, sofern Sie das nicht beschränken oder eine PIN setzen.",
          "Datenabfluss: Ein täglicher [anonymer Ping](https://github.com/amirfish1/ccc/blob/main/docs/telemetry.md) ist voreingestellt; CCC_TELEMETRY_DISABLED=1 stoppt ihn. [Gratis-Modell-Läufe](https://github.com/amirfish1/ccc/blob/main/docs/free-models.md) senden Prompts und Dateiinhalte an den Anbieter.",
          "Alternativen: [opcode](/de/power-local-llm/opcode-review) als Desktop-Oberfläche für Claude Code, [T3 Code](/de/power-local-llm/t3-code-review) für Web und Telefon, [Emdash](/de/power-local-llm/emdash-review) für parallele Agenten in Git-Worktrees."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Bezugsquellen",
        content: [
          "**CCC gibt es auf [ccc.amirfish.ai](https://ccc.amirfish.ai) oder im [GitHub-Repository](https://github.com/amirfish1/ccc).**"
        ],
        columns: [
          "Plattform",
          "Bezug"
        ],
        rows: [
          {
            Plattform: "macOS-App",
            Bezug: "[DMG, Version 7.12.0](https://github.com/amirfish1/ccc/releases/download/v7.12.0/ccc-v7.12.0.dmg)"
          },
          {
            Plattform: "Homebrew",
            Bezug: "brew install amirfish1/tap/ccc"
          },
          {
            Plattform: "Linux / macOS",
            Bezug: "curl -fsSL https://raw.githubusercontent.com/amirfish1/ccc/main/scripts/install.sh | bash"
          },
          {
            Plattform: "Windows",
            Bezug: "irm https://raw.githubusercontent.com/amirfish1/ccc/main/scripts/install.ps1 | iex"
          },
          {
            Plattform: "Website",
            Bezug: "[ccc.amirfish.ai](https://ccc.amirfish.ai)"
          },
          {
            Plattform: "Quellcode",
            Bezug: "[github.com/amirfish1/ccc](https://github.com/amirfish1/ccc)"
          }
        ],
        note: "Ein Skript aus dem Internet in die Shell zu leiten führt es direkt aus; lesen Sie es vorher. Auf der Website wurde keine Datenschutzerklärung gefunden."
      },
      setup: {
        id: "setup",
        title: "Claude Command Center einrichten",
        content: [
          "**Zuerst eine Agenten-CLI installieren, dann CCC.**"
        ],
        numberedItems: [
          "Installieren Sie mindestens einen unterstützten Agenten (etwa Claude Code oder Codex) sowie Git und Python 3.9 oder neuer.",
          "macOS: DMG laden und `CCC.app` in den Programme-Ordner ziehen oder `brew install amirfish1/tap/ccc`.",
          "Linux oder WSL2: das Installationsskript nach dem Lesen nutzen. Windows: Repository klonen und `.\\run.ps1` ausführen.",
          "Öffnen Sie `http://localhost:8090` und wählen Sie ein Repository.",
          "Entscheiden Sie über den anonymen Ping (`CCC_TELEMETRY_DISABLED=1`) und lassen Sie den Telefonzugriff aus, bis Sie die Sicherheitsrichtlinie gelesen haben."
        ]
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Anforderungen und Preis",
        content: [
          "**CCC braucht mindestens einen unterstützten Coding-Agenten; kostenpflichtige Modelltarife rechnet dessen Anbieter ab.**"
        ],
        columns: [
          "Punkt",
          "Laut Quellen"
        ],
        rows: [
          {
            Punkt: "Systeme",
            "Laut Quellen": "macOS, Linux, Windows"
          },
          {
            Punkt: "Software",
            "Laut Quellen": "Git und Python 3.9 oder neuer; gh optional"
          },
          {
            Punkt: "Preis",
            "Laut Quellen": "Kostenlos; kein Bezahltarif gefunden"
          },
          {
            Punkt: "Windows-Grenzen",
            "Laut Quellen": "Läuft im Vordergrund; manche Funktionen fehlen"
          },
          {
            Punkt: "Modelle",
            "Laut Quellen": "Die Ihres Agenten oder freie Tarife Dritter"
          }
        ],
        note: "Details zu Windows und Linux stehen in der [Installationsanleitung](https://github.com/amirfish1/ccc/blob/main/docs/install.md)."
      },
      localModels: {
        id: "local-models",
        title: "Unterstützung lokaler Modelle",
        content: [
          "**CCC führt selbst kein Modell aus; Ihre Agenten bringen ihre Modelle mit.**"
        ],
        items: [
          "Cloud-Modelle kommen vom Agenten-Werkzeug und werden von dessen Anbieter abgerechnet.",
          "Der Router für Gratis-Modelle kann auch ein Gateway nutzen, das Sie schon betreiben, etwa Ollama auf Port 11434.",
          "Kostenlose Drittanbieter-Stufen erhalten Ihre Prompts und Dateien."
        ]
      },
      features: {
        id: "key-features",
        title: "Funktionen",
        content: [
          "**Die wichtigsten Funktionen, wie der Hersteller sie beschreibt.**"
        ],
        items: [
          "Eine Sitzungsliste für Claude Code, Codex, Cursor, OpenCode, Gemini CLI und weitere; Einschränkungen je Agent zeigt die [Engine-Matrix](https://github.com/amirfish1/ccc/blob/main/docs/engine-support.md).",
          "Schaltflächen für nächste Schritte, Vorschauen nebeneinander und Suche in alten Sitzungen.",
          "Warteschlangen für Fehler und Aufgaben, dazu eine optionale On-call-Vorschau, standardmäßig aus.",
          "Ein lokaler Router für Gratis-Modelle; auch ein vorhandenes Gateway, etwa auf dem Ollama-Port, lässt sich nutzen."
        ]
      },
      usage: {
        id: "usage",
        title: "Anwendungsbeispiele",
        content: [
          "**Typische Nutzung:**"
        ],
        items: [
          "**Mehrere Agenten beobachten:** eine Sitzungsliste mit Suche über alte Sitzungen.",
          "**Sitzung steuern:** Folgeanweisung senden oder die Ein-Tipp-Knöpfe für nächste Schritte nutzen.",
          "**Telefon:** Dashboard über Ihr eigenes Tailnet per Tailscale erreichen.",
          "**Sauber entfernen:** `ccc installed` listet alles, `ccc uninstall` entfernt es."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        content: [
          "**Aus Sicherheitsrichtlinie und Installationsanleitung:**"
        ],
        items: [
          "**Port freigeben.** Nie ins LAN oder Internet öffnen; wer ihn erreicht, kann in Ihrem Namen Befehle ausführen.",
          "**Homebrew lehnt den Tap ab.** Den vollen Namen `amirfish1/tap/ccc` verwenden.",
          "**Worker unter Windows nicht verfügbar.** Python ohne Unix-Sockets überspringt ihn; bei Bedarf WSL2 nutzen.",
          "**macOS-App-Installation scheitert.** Sie zeigt das Log mit Retry, Open Log und Quit."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Datenfluss und Datenschutz",
        content: [
          "**Das Dashboard wird nicht vom Entwickler gehostet, die gesteuerten Agenten sprechen aber weiter mit ihren Anbietern.** Sitzungsprotokolle liegen als Dateien auf Ihrem Rechner; die Statusdateien von CCC sind laut Richtlinie Klartext ohne Verschlüsselung.",
          "Laut [Telemetrie-Dokument](https://github.com/amirfish1/ccc/blob/main/docs/telemetry.md) enthält der Ping Version, Plattform und Altersklassen der Installation ohne Kennung; der Empfangsdienst speichert Land und Region. Die Website nutzt eigene Analyse."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Für wen geeignet",
        items: [
          "**Entwickler mit vielen parallelen Agentensitzungen**, die akzeptieren, dass das Werkzeug Befehle ausführt.",
          "**Wer es auf dem eigenen Rechner betreibt** und vorher die Sicherheitsrichtlinie liest.",
          "**Für geteilte Server und Teams mit Konten** ist etwas anderes besser."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Grenzen, die Sie kennen sollten",
        items: [
          "**Häufige Releases.** Neue Versionen erscheinen alle paar Tage; lesen Sie vor dem Update das Changelog.",
          "**Aussagen über andere Werkzeuge.** Vergleiche auf der Projektseite stammen vom Hersteller.",
          "**Standort des Anbieters.** Weder Firma noch Anschrift oder Impressum wurden gefunden.",
          "**Windows.** Dort läuft es im Vordergrund; eine native Dienstinstallation gibt es nicht."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Alternativen im Vergleich",
        columns: [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Unterschied"
        ],
        rows: [
          {
            App: "[opcode](/de/power-local-llm/opcode-review)",
            Plattformen: "Mac, Linux",
            "Preis / Lizenz": "Gratis / AGPL-3.0",
            Unterschied: "Desktop-Oberfläche nur für Claude Code"
          },
          {
            App: "[T3 Code](/de/power-local-llm/t3-code-review)",
            Plattformen: "Desktop, Web, Telefon",
            "Preis / Lizenz": "Gratis / MIT",
            Unterschied: "Schlanke Oberfläche für Ihre Agenten"
          },
          {
            App: "[Emdash](/de/power-local-llm/emdash-review)",
            Plattformen: "Mac, Windows, Linux",
            "Preis / Lizenz": "Gratis / Apache-2.0",
            Unterschied: "Parallele Agenten in Git-Worktrees"
          }
        ],
        note: "Abos für Claude und andere Modelle kommen bei allen separat hinzu."
      },
      faq: {
        id: "faq",
        title: "Häufige Fragen",
        faqs: [
          {
            q: "Stammt Claude Command Center von Anthropic?",
            a: "Nein. Das Repository erklärt, dass keine Verbindung zu Anthropic besteht."
          },
          {
            q: "Ist es Open Source?",
            a: "Die Lizenz ist source-available: interne und berufliche Nutzung ist erlaubt, Konkurrenzprodukte nicht. Versionen vor dem 28. Juli 2026 bleiben unter MIT."
          },
          {
            q: "Geht es ohne kostenpflichtigen Modelltarif?",
            a: "Laut Entwickler lassen sich freie Tarife Dritter über den Router nutzen; diese setzen eigene Grenzen, und ein Anbieter ohne Schlüssel protokolliert Prompts zum Training."
          },
          {
            q: "Kann ich es vom Telefon nutzen?",
            a: "Ja, über Tailscale in Ihrem eigenen Netz. Laut Projekt wird der Port dabei nicht ins öffentliche Internet gestellt."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: "CCC ist ein schnell weiterentwickeltes, kostenloses Werkzeug, um viele Coding-Agenten an einem Ort zu verfolgen, und die Dokumentation benennt die Risiken ungewöhnlich offen. Die Risiken bleiben: keine Konten, Agenten ohne Rückfragen und Dritte durch Add-ons und Gratis-Anbieter. Geeignet für Entwickler am eigenen Rechner, die die Richtlinie lesen; ungeeignet für geteilte oder erreichbare Server."
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[CCC-Website](https://ccc.amirfish.ai): Funktionen und Downloads, gelesen am 25. Dezember 2026.",
          "[Repository und README](https://github.com/amirfish1/ccc) sowie [Releases](https://github.com/amirfish1/ccc/releases), gelesen am 25. Dezember 2026.",
          "[Sicherheitsrichtlinie](https://github.com/amirfish1/ccc/blob/main/SECURITY.md) und [Lizenz](https://github.com/amirfish1/ccc/blob/main/LICENSE), gelesen am 25. Dezember 2026.",
          "Dokumente zu [Telemetrie](https://github.com/amirfish1/ccc/blob/main/docs/telemetry.md), [Gratis-Modellen](https://github.com/amirfish1/ccc/blob/main/docs/free-models.md) und [Telefonzugriff](https://github.com/amirfish1/ccc/blob/main/docs/phone-access.md), gelesen am 25. Dezember 2026."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterlesen",
        items: [
          "[opcode-Rezension](/de/power-local-llm/opcode-review): Desktop-Oberfläche für Claude Code.",
          "[T3-Code-Rezension](/de/power-local-llm/t3-code-review): Oberfläche für Coding-Agenten.",
          "[Emdash-Rezension](/de/power-local-llm/emdash-review): parallele Coding-Agenten.",
          "[Verzeichnis lokaler KI-Software](/de/directory): alle lokalen KI-Werkzeuge."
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
    title: "Avis Claude Command Center : 13 agents sur un écran",
    seoTitle: "Avis Claude Command Center : un tableau pour 13 agents",
    intro: "[Claude Command Center](https://ccc.amirfish.ai) (CCC) est un tableau de bord sur votre ordinateur qui liste, lance et pilote les sessions de Claude Code, Codex et d’autres agents de code. C’est une couche de contrôle : le travail est fait par les agents et leurs modèles, surtout dans le cloud.",
    metaDescription: "Claude Command Center réunit les sessions de Claude Code, Codex et d’autres agents dans un tableau local gratuit. Installation et points de sécurité.",
    twitterDescription: "Avis Claude Command Center : un tableau local pour 13 agents de code, avec installation, prérequis, dépannage et points de sécurité à vérifier.",
    audience: "Développeurs utilisant plusieurs agents de code et voulant savoir ce que CCC peut faire, ce qu’il envoie et ce qu’il coûte.",
    readTime: "6 min de lecture",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "avis Claude Command Center",
    targetKeywords: [
      "avis Claude Command Center",
      "tableau de bord agents de code",
      "dashboard Claude Code",
      "Claude Command Center est-il sûr",
      "installer Claude Command Center",
      "IDE multi-agents"
    ],
    current_models_mentioned: [
      "Claude"
    ],
    current_hardware_mentioned: [
      "Mac",
      "Linux",
      "Windows"
    ],
    leadAnswerBlock: "**Claude Command Center réunit sur un tableau de bord local les sessions de 13 agents de code, dont Claude Code et Codex, selon l’éditeur.** Gratuit et à code source disponible pour macOS, Linux et Windows ; sa politique de sécurité indique qu’il n’a pas de connexion et lance des exécutions de Claude qui ignorent les demandes d’autorisation : gardez-le sur votre machine.",
    quickAnswerTop: {
      fr: {
        question: "Quel accès Claude Command Center a-t-il à votre ordinateur ?",
        answer: "Un accès large. Selon la politique de sécurité, quiconque atteint l’API locale peut faire lire et écrire des fichiers, exécuter des commandes et utiliser le réseau à une session Claude en arrière-plan.",
        bullets: [
          "Le serveur n’écoute par défaut que sur votre machine.",
          "Un ping anonyme quotidien reste actif tant que vous ne le coupez pas.",
          "La version 7.12.0 date du 30 décembre 2026.",
          "Il lit les fichiers de session que les agents conservent déjà."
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
        label: "Qu’est-ce que Claude Command Center ?",
        anchor: "what-is-claude-command-center"
      },
      {
        label: "Avant d’installer",
        anchor: "before-you-install"
      },
      {
        label: "Où l’obtenir",
        anchor: "get-it"
      },
      {
        label: "Installer et configurer Claude Command Center",
        anchor: "setup"
      },
      {
        label: "Configuration et prix",
        anchor: "requirements"
      },
      {
        label: "Prise en charge des modèles locaux",
        anchor: "local-models"
      },
      {
        label: "Fonctions",
        anchor: "key-features"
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
        label: "Flux de données et vie privée",
        anchor: "privacy"
      },
      {
        label: "Pour qui",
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
            text: "CCC réunit les sessions de nombreux agents de code dans une vue navigateur pour les suivre et les diriger."
          },
          {
            type: "plain-terms",
            text: "Une salle de contrôle pour les assistants que vous utilisez déjà, pas un assistant ni un modèle de plus."
          }
        ],
        items: [
          "Maintenance : la version 7.12.0 est sortie le 30 décembre 2026.",
          "Prix et licence : gratuit sous FSL-1.1-MIT ; vente et service concurrent interdits, chaque version passe sous MIT après deux ans.",
          "Moteurs : l’auteur annonce 13 agents de code, avec une prise en charge inégale.",
          "Modèles gratuits : les sessions peuvent passer par des offres tierces qui reçoivent prompts et fichiers.",
          "Les installations par script ou source exigent Git et Python 3.9 ou plus."
        ],
        callouts: [
          {
            type: "note",
            text: "Sources : site CCC, dépôt, politique de sécurité et documentation. PromptQuorum n’a pas exécuté CCC ; stabilité, vitesse et qualité ne sont pas évaluées."
          }
        ]
      },
      overview: {
        id: "what-is-claude-command-center",
        title: "Qu’est-ce que Claude Command Center ?",
        content: [
          "**Claude Command Center est un tableau de bord web mono-utilisateur pour agents de code, créé par Amir Fish.** Le serveur Python tourne chez vous sur localhost:8090 et lit l’état que chaque agent enregistre : les sessions existantes apparaissent sans migration.",
          "L’auteur précise ne pas être affilié à Anthropic. Le code est sur [amirfish1/ccc](https://github.com/amirfish1/ccc)."
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Avant d’installer",
        content: "**Lisez d’abord la [politique de sécurité](https://github.com/amirfish1/ccc/blob/main/SECURITY.md) : elle dit clairement ce que peut faire l’outil.**",
        items: [
          "Pas de connexion : hors un code PIN facultatif pour le téléphone, aucune authentification ; n’exposez pas le port au réseau.",
          "Confirmations ignorées : CCC lance, selon ce texte, des sessions Claude avec --dangerously-skip-permissions et sans bac à sable.",
          "Téléphone : avec l’[accès Tailscale](https://github.com/amirfish1/ccc/blob/main/docs/phone-access.md), les appareils de votre tailnet qui atteignent la machine peuvent exécuter des commandes à votre nom, sauf restriction ou code PIN.",
          "Données sortantes : un [ping anonyme](https://github.com/amirfish1/ccc/blob/main/docs/telemetry.md) quotidien est actif par défaut ; CCC_TELEMETRY_DISABLED=1 le coupe. Les [sessions gratuites](https://github.com/amirfish1/ccc/blob/main/docs/free-models.md) envoient prompts et fichiers au fournisseur.",
          "Alternatives : [opcode](/fr/power-local-llm/opcode-review) pour une interface Claude Code, [T3 Code](/fr/power-local-llm/t3-code-review) pour le web et le téléphone, [Emdash](/fr/power-local-llm/emdash-review) pour des agents en parallèle."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Où l’obtenir",
        content: [
          "**CCC se télécharge sur [ccc.amirfish.ai](https://ccc.amirfish.ai) ou depuis le [dépôt GitHub](https://github.com/amirfish1/ccc).**"
        ],
        columns: [
          "Plateforme",
          "Comment l’obtenir"
        ],
        rows: [
          {
            Plateforme: "Application macOS",
            "Comment l’obtenir": "[DMG, version 7.12.0](https://github.com/amirfish1/ccc/releases/download/v7.12.0/ccc-v7.12.0.dmg)"
          },
          {
            Plateforme: "Homebrew",
            "Comment l’obtenir": "brew install amirfish1/tap/ccc"
          },
          {
            Plateforme: "Linux / macOS",
            "Comment l’obtenir": "curl -fsSL https://raw.githubusercontent.com/amirfish1/ccc/main/scripts/install.sh | bash"
          },
          {
            Plateforme: "Windows",
            "Comment l’obtenir": "irm https://raw.githubusercontent.com/amirfish1/ccc/main/scripts/install.ps1 | iex"
          },
          {
            Plateforme: "Site officiel",
            "Comment l’obtenir": "[ccc.amirfish.ai](https://ccc.amirfish.ai)"
          },
          {
            Plateforme: "Code source",
            "Comment l’obtenir": "[github.com/amirfish1/ccc](https://github.com/amirfish1/ccc)"
          }
        ],
        note: "Envoyer un script d’internet dans un shell l’exécute directement ; lisez-le d’abord. Aucune politique de confidentialité n’a été trouvée sur le site."
      },
      setup: {
        id: "setup",
        title: "Installer et configurer Claude Command Center",
        content: [
          "**Installez d’abord une CLI d’agent, puis CCC.**"
        ],
        numberedItems: [
          "Installez au moins un agent pris en charge (Claude Code ou Codex par exemple), ainsi que Git et Python 3.9 ou plus.",
          "macOS : téléchargez le DMG et glissez `CCC.app` dans Applications, ou `brew install amirfish1/tap/ccc`.",
          "Linux ou WSL2 : utilisez le script après l’avoir lu. Windows : clonez le dépôt et lancez `.\\run.ps1`.",
          "Ouvrez `http://localhost:8090` et choisissez un dépôt.",
          "Décidez du ping anonyme (`CCC_TELEMETRY_DISABLED=1`) et laissez l’accès mobile désactivé avant d’avoir lu la politique de sécurité."
        ]
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Configuration et prix",
        content: [
          "**CCC a besoin d’au moins un agent de code pris en charge ; les abonnements aux modèles sont facturés par leur fournisseur.**"
        ],
        columns: [
          "Élément",
          "D’après les sources"
        ],
        rows: [
          {
            "Élément": "Systèmes",
            "D’après les sources": "macOS, Linux, Windows"
          },
          {
            "Élément": "Logiciels",
            "D’après les sources": "Git et Python 3.9 ou plus ; gh en option"
          },
          {
            "Élément": "Prix",
            "D’après les sources": "Gratuit ; aucune offre payante trouvée"
          },
          {
            "Élément": "Limites Windows",
            "D’après les sources": "Au premier plan ; certaines fonctions absentes"
          },
          {
            "Élément": "Modèles",
            "D’après les sources": "Ceux de l’agent ou des offres gratuites tierces"
          }
        ],
        note: "Détails pour Windows et Linux dans le [guide d’installation](https://github.com/amirfish1/ccc/blob/main/docs/install.md)."
      },
      localModels: {
        id: "local-models",
        title: "Prise en charge des modèles locaux",
        content: [
          "**CCC n’exécute aucun modèle ; vos agents apportent les leurs.**"
        ],
        items: [
          "Les modèles cloud viennent de votre outil d’agent et sont facturés par son fournisseur.",
          "Le routeur de modèles gratuits peut aussi utiliser une passerelle existante, comme Ollama sur le port 11434.",
          "Les offres gratuites tierces reçoivent vos prompts et fichiers."
        ]
      },
      features: {
        id: "key-features",
        title: "Fonctions",
        content: [
          "**Les principales fonctions, telles que l’éditeur les décrit.**"
        ],
        items: [
          "Une liste unique pour Claude Code, Codex, Cursor, OpenCode, Gemini CLI et d’autres ; limites par agent dans la [matrice](https://github.com/amirfish1/ccc/blob/main/docs/engine-support.md).",
          "Boutons d’étape suivante, aperçus côte à côte et recherche dans l’historique.",
          "Files de bugs et de tâches, avec un aperçu On-call facultatif, désactivé par défaut.",
          "Un routeur local de modèles gratuits ; une passerelle existante, par exemple sur le port d’Ollama, peut aussi servir."
        ]
      },
      usage: {
        id: "usage",
        title: "Exemples d’utilisation",
        content: [
          "**Usages courants :**"
        ],
        items: [
          "**Suivre plusieurs agents :** une liste de sessions avec recherche dans les anciennes.",
          "**Piloter une session :** envoyez une relance ou utilisez les boutons d’étape suivante.",
          "**Téléphone :** accédez au tableau via votre tailnet Tailscale.",
          "**Désinstaller proprement :** `ccc installed` liste les ajouts et `ccc uninstall` les retire."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs courantes",
        content: [
          "**D’après la politique de sécurité et le guide d’installation :**"
        ],
        items: [
          "**Exposer le port.** Ne l’ouvrez jamais au réseau local ni à internet ; quiconque l’atteint peut exécuter des commandes à votre place.",
          "**Homebrew refuse le tap.** Utilisez le nom complet `amirfish1/tap/ccc`.",
          "**Worker indisponible sous Windows.** Un Python sans sockets Unix l’ignore ; passez par WSL2 si besoin.",
          "**Échec d’installation de l’app macOS.** Elle affiche le journal avec Retry, Open Log et Quit."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flux de données et vie privée",
        content: [
          "**L’auteur n’héberge pas le tableau de bord, mais les agents continuent de parler à leurs fournisseurs.** Les transcriptions restent dans des fichiers locaux ; selon la politique, les fichiers d’état de CCC sont en clair, sans chiffrement.",
          "Selon le [document de télémétrie](https://github.com/amirfish1/ccc/blob/main/docs/telemetry.md), le ping contient version, plateforme et ancienneté d’installation par tranche, sans identifiant ; le service receveur stocke pays et région. Le site web a sa propre mesure d’audience."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Pour qui",
        items: [
          "**Développeurs jonglant avec plusieurs sessions** et acceptant que l’outil exécute des commandes.",
          "**Ceux qui le gardent sur leur poste** et lisent la politique de sécurité.",
          "**Serveurs partagés et équipes avec comptes** : choisissez autre chose."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Limites à connaître",
        items: [
          "**Publications fréquentes.** De nouvelles versions sortent tous les quelques jours ; lisez le journal avant de mettre à jour.",
          "**Affirmations sur d’autres outils.** Les comparaisons du site sont celles de l’éditeur.",
          "**Localisation de l’éditeur.** Aucune société, adresse ni mention légale trouvée.",
          "**Windows.** L’outil y tourne au premier plan ; l’installation en service natif n’existe pas."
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
          "Différence"
        ],
        rows: [
          {
            Application: "[opcode](/fr/power-local-llm/opcode-review)",
            Plateformes: "Mac, Linux",
            "Prix / licence": "Gratuit / AGPL-3.0",
            "Différence": "Interface de bureau pour Claude Code seul"
          },
          {
            Application: "[T3 Code](/fr/power-local-llm/t3-code-review)",
            Plateformes: "Bureau, web, mobile",
            "Prix / licence": "Gratuit / MIT",
            "Différence": "Interface simple pour vos agents"
          },
          {
            Application: "[Emdash](/fr/power-local-llm/emdash-review)",
            Plateformes: "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / Apache-2.0",
            "Différence": "Agents en parallèle en worktrees git"
          }
        ],
        note: "Les abonnements aux modèles restent à part pour tous."
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "Claude Command Center vient-il d’Anthropic ?",
            a: "Non. Le dépôt indique n’avoir aucune affiliation avec Anthropic."
          },
          {
            q: "Est-il open source ?",
            a: "La licence est « source-available » : l’usage interne et professionnel est permis, pas un produit concurrent. Les versions antérieures au 28 juillet 2026 restent sous MIT."
          },
          {
            q: "Fonctionne-t-il sans abonnement à un modèle ?",
            a: "L’auteur dit que des offres gratuites tierces sont utilisables via son routeur ; elles ont leurs limites et un fournisseur sans clé conserve les prompts pour l’entraînement."
          },
          {
            q: "Peut-on l’utiliser depuis son téléphone ?",
            a: "Oui, via Tailscale sur votre réseau. Le projet indique ne pas publier le port sur l’internet public avec ce réglage."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "CCC est un moyen gratuit et très actif de suivre plusieurs agents de code au même endroit, et sa documentation expose les risques avec franchise. Ils restent réels : pas de comptes, des agents sans confirmation, des tiers via les extensions et les offres gratuites. Il convient à un développeur sur son poste qui lit la politique ; évitez-le sur un serveur partagé ou exposé."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Site CCC](https://ccc.amirfish.ai) : fonctions et téléchargements, lu le 25 décembre 2026.",
          "[Dépôt et README](https://github.com/amirfish1/ccc) et [versions](https://github.com/amirfish1/ccc/releases), lus le 25 décembre 2026.",
          "[Politique de sécurité](https://github.com/amirfish1/ccc/blob/main/SECURITY.md) et [licence](https://github.com/amirfish1/ccc/blob/main/LICENSE), lues le 25 décembre 2026.",
          "Documents [télémétrie](https://github.com/amirfish1/ccc/blob/main/docs/telemetry.md), [modèles gratuits](https://github.com/amirfish1/ccc/blob/main/docs/free-models.md) et [accès téléphone](https://github.com/amirfish1/ccc/blob/main/docs/phone-access.md), lus le 25 décembre 2026."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "À lire aussi",
        items: [
          "[Avis opcode](/fr/power-local-llm/opcode-review) : interface pour Claude Code.",
          "[Avis T3 Code](/fr/power-local-llm/t3-code-review) : interface pour agents de code.",
          "[Avis Emdash](/fr/power-local-llm/emdash-review) : agents en parallèle.",
          "[Annuaire des logiciels d’IA locale](/fr/directory) : tous les outils d’IA locale."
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
    title: "Reseña de Claude Command Center: 13 agentes, un panel",
    seoTitle: "Reseña de Claude Command Center: un panel, 13 agentes",
    intro: "[Claude Command Center](https://ccc.amirfish.ai) (CCC) es un panel en tu propio equipo que lista, lanza y dirige sesiones de Claude Code, Codex y otros agentes de programación. Es una capa de control: el trabajo lo hacen los agentes y sus modelos, casi siempre en la nube.",
    metaDescription: "Claude Command Center reúne las sesiones de Claude Code, Codex y otros agentes en un panel local gratuito. Instalación, requisitos y seguridad.",
    twitterDescription: "Reseña de Claude Command Center: un panel local para 13 agentes de código, con instalación, requisitos, soluciones y puntos de seguridad.",
    audience: "Desarrolladores que usan varios agentes y quieren saber qué puede hacer CCC, qué envía y cuánto cuesta.",
    readTime: "6 min de lectura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Claude Command Center análisis",
    targetKeywords: [
      "Claude Command Center análisis",
      "panel de agentes de programación",
      "dashboard Claude Code",
      "es seguro Claude Command Center",
      "instalar Claude Command Center",
      "IDE multiagente"
    ],
    current_models_mentioned: [
      "Claude"
    ],
    current_hardware_mentioned: [
      "Mac",
      "Linux",
      "Windows"
    ],
    leadAnswerBlock: "**Claude Command Center reúne en un panel local las sesiones de 13 agentes de código, entre ellos Claude Code y Codex, según el autor.** Es gratuito y de código disponible para macOS, Linux y Windows; su política de seguridad dice que no tiene inicio de sesión y lanza ejecuciones de Claude que omiten las peticiones de permiso, así que mantenlo en tu equipo.",
    quickAnswerTop: {
      es: {
        question: "¿Qué acceso tiene Claude Command Center a tu ordenador?",
        answer: "Amplio. Según su política de seguridad, quien llegue a la API local puede hacer que una sesión de Claude en segundo plano lea y escriba archivos, ejecute comandos y use la red.",
        bullets: [
          "Por defecto, el servidor solo escucha en tu equipo.",
          "Un ping anónimo diario está activo hasta que lo apagues.",
          "La versión 7.12.0 salió el 30 de diciembre de 2026.",
          "Lee los archivos de sesión que los agentes ya guardan."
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
        label: "¿Qué es Claude Command Center?",
        anchor: "what-is-claude-command-center"
      },
      {
        label: "Antes de instalarlo",
        anchor: "before-you-install"
      },
      {
        label: "Cómo conseguirlo",
        anchor: "get-it"
      },
      {
        label: "Cómo configurar Claude Command Center",
        anchor: "setup"
      },
      {
        label: "Requisitos y precio",
        anchor: "requirements"
      },
      {
        label: "Compatibilidad con modelos locales",
        anchor: "local-models"
      },
      {
        label: "Qué hace",
        anchor: "key-features"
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
            text: "CCC reúne las sesiones de muchos agentes de programación en una vista del navegador para seguirlas y dirigirlas."
          },
          {
            type: "plain-terms",
            text: "Una sala de control para asistentes que ya usas, no otro asistente ni otro modelo."
          }
        ],
        items: [
          "Mantenimiento: la versión 7.12.0 se publicó el 30 de diciembre de 2026.",
          "Precio y licencia: gratis con FSL-1.1-MIT; no se puede vender ni ofrecer un servicio competidor, y cada versión pasa a MIT a los dos años.",
          "Motores: el autor enumera 13 agentes, con soporte desigual.",
          "Modelos gratuitos: las sesiones pueden usar planes de terceros que reciben tus prompts y archivos.",
          "La instalación por script o código requiere Git y Python 3.9 o posterior."
        ],
        callouts: [
          {
            type: "note",
            text: "Basado en la web de CCC, el repositorio, la política de seguridad y la documentación. PromptQuorum no lo ha ejecutado; no se evalúan estabilidad, velocidad ni calidad."
          }
        ]
      },
      overview: {
        id: "what-is-claude-command-center",
        title: "¿Qué es Claude Command Center?",
        content: [
          "**Claude Command Center es un panel web de un solo usuario para agentes de programación, creado por Amir Fish.** El servidor en Python corre en tu equipo en localhost:8090 y lee el estado que cada agente guarda, así que las sesiones existentes aparecen sin moverlas.",
          "El autor indica que no está afiliado a Anthropic. El código está en [amirfish1/ccc](https://github.com/amirfish1/ccc)."
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalarlo",
        content: "**Lee primero la [política de seguridad](https://github.com/amirfish1/ccc/blob/main/SECURITY.md); dice con claridad lo que puede hacer.**",
        items: [
          "Sin inicio de sesión: salvo un PIN opcional para el teléfono, no hay autenticación; no expongas el puerto a la red.",
          "Confirmaciones omitidas: según el texto, CCC lanza sesiones de Claude con --dangerously-skip-permissions y sin aislamiento.",
          "Teléfono: con el [acceso por Tailscale](https://github.com/amirfish1/ccc/blob/main/docs/phone-access.md), los equipos de tu tailnet que lleguen a la máquina pueden ejecutar comandos como tú, salvo que lo restrinjas o pongas PIN.",
          "Datos que salen: un [ping anónimo](https://github.com/amirfish1/ccc/blob/main/docs/telemetry.md) diario viene activado; CCC_TELEMETRY_DISABLED=1 lo detiene. Las [sesiones gratuitas](https://github.com/amirfish1/ccc/blob/main/docs/free-models.md) envían prompts y archivos al proveedor.",
          "Alternativas: [opcode](/es/power-local-llm/opcode-review) como interfaz de Claude Code, [T3 Code](/es/power-local-llm/t3-code-review) para web y móvil, [Emdash](/es/power-local-llm/emdash-review) para agentes en paralelo."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Cómo conseguirlo",
        content: [
          "**CCC se descarga en [ccc.amirfish.ai](https://ccc.amirfish.ai) o desde el [repositorio de GitHub](https://github.com/amirfish1/ccc).**"
        ],
        columns: [
          "Plataforma",
          "Cómo obtenerlo"
        ],
        rows: [
          {
            Plataforma: "App de macOS",
            "Cómo obtenerlo": "[DMG, versión 7.12.0](https://github.com/amirfish1/ccc/releases/download/v7.12.0/ccc-v7.12.0.dmg)"
          },
          {
            Plataforma: "Homebrew",
            "Cómo obtenerlo": "brew install amirfish1/tap/ccc"
          },
          {
            Plataforma: "Linux / macOS",
            "Cómo obtenerlo": "curl -fsSL https://raw.githubusercontent.com/amirfish1/ccc/main/scripts/install.sh | bash"
          },
          {
            Plataforma: "Windows",
            "Cómo obtenerlo": "irm https://raw.githubusercontent.com/amirfish1/ccc/main/scripts/install.ps1 | iex"
          },
          {
            Plataforma: "Sitio web",
            "Cómo obtenerlo": "[ccc.amirfish.ai](https://ccc.amirfish.ai)"
          },
          {
            Plataforma: "Código fuente",
            "Cómo obtenerlo": "[github.com/amirfish1/ccc](https://github.com/amirfish1/ccc)"
          }
        ],
        note: "Enviar un script de internet directamente al shell lo ejecuta sin más; léelo antes. No se encontró una política de privacidad en la web."
      },
      setup: {
        id: "setup",
        title: "Cómo configurar Claude Command Center",
        content: [
          "**Instala primero una CLI de agente y después CCC.**"
        ],
        numberedItems: [
          "Instala al menos un agente compatible (por ejemplo Claude Code o Codex), además de Git y Python 3.9 o posterior.",
          "macOS: descarga el DMG y arrastra `CCC.app` a Aplicaciones, o usa `brew install amirfish1/tap/ccc`.",
          "Linux o WSL2: usa el script después de leerlo. Windows: clona el repositorio y ejecuta `.\\run.ps1`.",
          "Abre `http://localhost:8090` y elige un repositorio.",
          "Decide sobre el ping anónimo (`CCC_TELEMETRY_DISABLED=1`) y deja el acceso desde el móvil apagado hasta leer la política de seguridad."
        ]
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Requisitos y precio",
        content: [
          "**CCC necesita al menos un agente compatible; los planes de pago de modelos los cobra su proveedor.**"
        ],
        columns: [
          "Elemento",
          "Según las fuentes"
        ],
        rows: [
          {
            Elemento: "Sistemas",
            "Según las fuentes": "macOS, Linux, Windows"
          },
          {
            Elemento: "Software",
            "Según las fuentes": "Git y Python 3.9 o posterior; gh opcional"
          },
          {
            Elemento: "Precio",
            "Según las fuentes": "Gratis; no hallamos plan de pago"
          },
          {
            Elemento: "Límites en Windows",
            "Según las fuentes": "En primer plano; faltan algunas funciones"
          },
          {
            Elemento: "Modelos",
            "Según las fuentes": "Los de tu agente o planes gratuitos de terceros"
          }
        ],
        note: "Detalles de Windows y Linux en la [guía de instalación](https://github.com/amirfish1/ccc/blob/main/docs/install.md)."
      },
      localModels: {
        id: "local-models",
        title: "Compatibilidad con modelos locales",
        content: [
          "**CCC no ejecuta ningún modelo; tus agentes aportan los suyos.**"
        ],
        items: [
          "Los modelos en la nube vienen de tu herramienta de agente y los cobra su proveedor.",
          "El enrutador de modelos gratuitos puede usar una pasarela que ya tengas, como Ollama en el puerto 11434.",
          "Los niveles gratuitos de terceros reciben tus prompts y archivos."
        ]
      },
      features: {
        id: "key-features",
        title: "Qué hace",
        content: [
          "**Las funciones principales, tal como las describe el autor.**"
        ],
        items: [
          "Una sola lista para Claude Code, Codex, Cursor, OpenCode, Gemini CLI y más; límites por agente en la [matriz](https://github.com/amirfish1/ccc/blob/main/docs/engine-support.md).",
          "Botones de siguiente paso, vistas previas en paralelo y búsqueda en el historial.",
          "Colas de errores y tareas, con una vista previa On-call opcional, apagada por defecto.",
          "Un router local de modelos gratuitos; también puede usar una pasarela que ya tengas, por ejemplo en el puerto de Ollama."
        ]
      },
      usage: {
        id: "usage",
        title: "Ejemplos de uso",
        content: [
          "**Usos habituales:**"
        ],
        items: [
          "**Vigilar varios agentes:** una lista de sesiones con búsqueda en las anteriores.",
          "**Dirigir una sesión:** envía un seguimiento o usa los botones de siguiente paso.",
          "**Móvil:** accede al panel por tu tailnet con Tailscale.",
          "**Desinstalar bien:** `ccc installed` lista lo añadido y `ccc uninstall` lo quita."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores comunes",
        content: [
          "**Según la política de seguridad y la guía de instalación:**"
        ],
        items: [
          "**Exponer el puerto.** Nunca lo abras a la red local ni a internet; quien llegue puede ejecutar comandos como tú.",
          "**Homebrew rechaza el tap.** Usa el nombre completo `amirfish1/tap/ccc`.",
          "**Worker no disponible en Windows.** Un Python sin sockets Unix lo omite; usa WSL2 si lo necesitas.",
          "**Falla la instalación de la app de macOS.** Muestra el registro con Retry, Open Log y Quit."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flujo de datos y privacidad",
        content: [
          "**El autor no aloja el panel, pero los agentes siguen hablando con sus proveedores.** Las transcripciones quedan en archivos locales; según la política, los archivos de estado de CCC son texto sin cifrar.",
          "Según el [documento de telemetría](https://github.com/amirfish1/ccc/blob/main/docs/telemetry.md), el ping lleva versión, plataforma y antigüedad por tramos, sin identificador; el servicio receptor guarda país y región. La web usa su propia analítica."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quién es",
        items: [
          "**Desarrolladores con varias sesiones de agentes** que aceptan que la herramienta ejecute comandos.",
          "**Quien lo mantenga en su equipo** y lea la política de seguridad.",
          "**Servidores compartidos o equipos con cuentas** deberían elegir otra cosa."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Límites que conviene saber",
        items: [
          "**Versiones frecuentes.** Salen versiones nuevas cada pocos días; revisa el registro de cambios antes de actualizar.",
          "**Afirmaciones sobre otras herramientas.** Las comparaciones de la web son del autor.",
          "**Ubicación del autor.** No se halló empresa, dirección ni aviso legal.",
          "**Windows.** Allí se ejecuta en primer plano; no hay instalación nativa como servicio."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Competidores y alternativas",
        columns: [
          "App",
          "Plataformas",
          "Precio / licencia",
          "Diferencia"
        ],
        rows: [
          {
            App: "[opcode](/es/power-local-llm/opcode-review)",
            Plataformas: "Mac, Linux",
            "Precio / licencia": "Gratis / AGPL-3.0",
            Diferencia: "Interfaz de escritorio solo para Claude Code"
          },
          {
            App: "[T3 Code](/es/power-local-llm/t3-code-review)",
            Plataformas: "Escritorio, web, móvil",
            "Precio / licencia": "Gratis / MIT",
            Diferencia: "Interfaz sencilla para tus agentes"
          },
          {
            App: "[Emdash](/es/power-local-llm/emdash-review)",
            Plataformas: "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / Apache-2.0",
            Diferencia: "Agentes en paralelo en worktrees"
          }
        ],
        note: "Las suscripciones a modelos van aparte en todos."
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Es de Anthropic?",
            a: "No. El repositorio dice que no está afiliado a Anthropic."
          },
          {
            q: "¿Es código abierto?",
            a: "La licencia es de código visible: se permite el uso interno y laboral, no productos competidores. Las versiones anteriores al 28 de julio de 2026 siguen con MIT."
          },
          {
            q: "¿Funciona sin un plan de pago de modelos?",
            a: "Según el autor se pueden usar planes gratuitos de terceros con su router; tienen sus límites y un proveedor sin clave registra los prompts para entrenamiento."
          },
          {
            q: "¿Se puede usar desde el móvil?",
            a: "Sí, mediante Tailscale en tu propia red. El proyecto indica que así no publica el puerto en internet."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "CCC es una forma gratuita y muy activa de seguir varios agentes de programación desde un sitio, y su documentación expone los riesgos con franqueza. Los riesgos siguen ahí: sin cuentas, agentes sin confirmaciones y terceros a través de complementos y planes gratuitos. Sirve a quien trabaja en su propio equipo y lee la política; no para servidores compartidos o expuestos."
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[Web de CCC](https://ccc.amirfish.ai): funciones y descargas, leído el 25 de diciembre de 2026.",
          "[Repositorio y README](https://github.com/amirfish1/ccc) y [versiones](https://github.com/amirfish1/ccc/releases), leídos el 25 de diciembre de 2026.",
          "[Política de seguridad](https://github.com/amirfish1/ccc/blob/main/SECURITY.md) y [licencia](https://github.com/amirfish1/ccc/blob/main/LICENSE), leídas el 25 de diciembre de 2026.",
          "Documentos de [telemetría](https://github.com/amirfish1/ccc/blob/main/docs/telemetry.md), [modelos gratuitos](https://github.com/amirfish1/ccc/blob/main/docs/free-models.md) y [acceso móvil](https://github.com/amirfish1/ccc/blob/main/docs/phone-access.md), leídos el 25 de diciembre de 2026."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Análisis de opcode](/es/power-local-llm/opcode-review): interfaz para Claude Code.",
          "[Análisis de T3 Code](/es/power-local-llm/t3-code-review): interfaz para agentes.",
          "[Análisis de Emdash](/es/power-local-llm/emdash-review): agentes en paralelo.",
          "[Directorio de software de IA local](/es/directory): todas las herramientas de IA local."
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
    title: "Análise do Claude Command Center: 13 agentes, 1 painel",
    seoTitle: "Análise do Claude Command Center: 13 agentes em 1 painel",
    intro: "O [Claude Command Center](https://ccc.amirfish.ai) (CCC) é um painel no seu computador que lista, inicia e conduz sessões do Claude Code, do Codex e de outros agentes de código. É uma camada de controle: o trabalho é feito pelos agentes e seus modelos, em geral na nuvem.",
    metaDescription: "O Claude Command Center reúne sessões do Claude Code, Codex e de outros agentes num painel local gratuito. Instalação, requisitos e segurança.",
    twitterDescription: "Análise do Claude Command Center: um painel local para 13 agentes de código, com instalação, requisitos, soluções e pontos de segurança.",
    audience: "Desenvolvedores que usam vários agentes e querem saber o que o CCC pode fazer, o que envia e quanto custa.",
    readTime: "6 min de leitura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Claude Command Center análise",
    targetKeywords: [
      "Claude Command Center análise",
      "painel de agentes de código",
      "dashboard Claude Code",
      "Claude Command Center é seguro",
      "instalar Claude Command Center",
      "IDE multiagente"
    ],
    current_models_mentioned: [
      "Claude"
    ],
    current_hardware_mentioned: [
      "Mac",
      "Linux",
      "Windows"
    ],
    leadAnswerBlock: "**O Claude Command Center reúne num painel local as sessões de 13 agentes de código, incluindo Claude Code e Codex, segundo o autor.** É gratuito e de código disponível para macOS, Linux e Windows; a política de segurança diz que ele não tem login e inicia execuções do Claude que ignoram os pedidos de permissão, então mantenha-o na sua máquina.",
    quickAnswerTop: {
      pt: {
        question: "Que acesso o Claude Command Center tem ao seu computador?",
        answer: "Amplo. Segundo a política de segurança, quem alcançar a API local pode fazer uma sessão do Claude em segundo plano ler e gravar arquivos, executar comandos e usar a rede.",
        bullets: [
          "Por padrão, o servidor escuta só no seu computador.",
          "Um ping anônimo diário fica ativo até você desligar.",
          "A versão 7.12.0 saiu em 30 de dezembro de 2026.",
          "Ele lê os arquivos de sessão que os agentes já guardam."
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
        label: "O que é o Claude Command Center?",
        anchor: "what-is-claude-command-center"
      },
      {
        label: "Antes de instalar",
        anchor: "before-you-install"
      },
      {
        label: "Onde obter",
        anchor: "get-it"
      },
      {
        label: "Como configurar o Claude Command Center",
        anchor: "setup"
      },
      {
        label: "Requisitos e preço",
        anchor: "requirements"
      },
      {
        label: "Suporte a modelos locais",
        anchor: "local-models"
      },
      {
        label: "O que ele faz",
        anchor: "key-features"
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
        label: "Para quem serve",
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
            text: "O CCC junta as sessões de vários agentes de código numa visão no navegador para acompanhar e conduzir."
          },
          {
            type: "plain-terms",
            text: "Uma central para assistentes que você já usa, não mais um assistente nem um modelo."
          }
        ],
        items: [
          "Manutenção: a versão 7.12.0 saiu em 30 de dezembro de 2026.",
          "Preço e licença: grátis sob FSL-1.1-MIT; vender ou oferecer serviço concorrente é proibido, e cada versão vira MIT após dois anos.",
          "Motores: o autor lista 13 agentes, com suporte desigual.",
          "Modelos grátis: sessões podem usar planos de terceiros que recebem prompts e arquivos.",
          "Instalar por script ou código exige Git e Python 3.9 ou superior."
        ],
        callouts: [
          {
            type: "note",
            text: "Baseado no site do CCC, no repositório, na política de segurança e na documentação. O PromptQuorum não o executou; estabilidade, velocidade e qualidade não foram avaliadas."
          }
        ]
      },
      overview: {
        id: "what-is-claude-command-center",
        title: "O que é o Claude Command Center?",
        content: [
          "**O Claude Command Center é um painel web de um único usuário para agentes de código, criado por Amir Fish.** O servidor em Python roda no seu computador em localhost:8090 e lê o estado que cada agente salva; sessões existentes aparecem sem migração.",
          "O autor informa que não é afiliado à Anthropic. O código está em [amirfish1/ccc](https://github.com/amirfish1/ccc)."
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar",
        content: "**Leia primeiro a [política de segurança](https://github.com/amirfish1/ccc/blob/main/SECURITY.md); ela é direta sobre o que o painel pode fazer.**",
        items: [
          "Sem login: fora um PIN opcional para o celular, não há autenticação; não exponha a porta à rede.",
          "Confirmações puladas: segundo o texto, o CCC inicia sessões do Claude com --dangerously-skip-permissions e sem sandbox.",
          "Celular: com o [acesso via Tailscale](https://github.com/amirfish1/ccc/blob/main/docs/phone-access.md), aparelhos do seu tailnet que alcancem a máquina podem executar comandos como você, a menos que você restrinja ou defina um PIN.",
          "Dados que saem: um [ping anônimo](https://github.com/amirfish1/ccc/blob/main/docs/telemetry.md) diário vem ligado; CCC_TELEMETRY_DISABLED=1 desliga. [Sessões com modelos grátis](https://github.com/amirfish1/ccc/blob/main/docs/free-models.md) enviam prompts e arquivos ao provedor.",
          "Alternativas: [opcode](/pt/power-local-llm/opcode-review) como interface do Claude Code, [T3 Code](/pt/power-local-llm/t3-code-review) para web e celular, [Emdash](/pt/power-local-llm/emdash-review) para agentes em paralelo."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Onde obter",
        content: [
          "**O CCC está em [ccc.amirfish.ai](https://ccc.amirfish.ai) ou no [repositório do GitHub](https://github.com/amirfish1/ccc).**"
        ],
        columns: [
          "Plataforma",
          "Como obter"
        ],
        rows: [
          {
            Plataforma: "App para macOS",
            "Como obter": "[DMG, versão 7.12.0](https://github.com/amirfish1/ccc/releases/download/v7.12.0/ccc-v7.12.0.dmg)"
          },
          {
            Plataforma: "Homebrew",
            "Como obter": "brew install amirfish1/tap/ccc"
          },
          {
            Plataforma: "Linux / macOS",
            "Como obter": "curl -fsSL https://raw.githubusercontent.com/amirfish1/ccc/main/scripts/install.sh | bash"
          },
          {
            Plataforma: "Windows",
            "Como obter": "irm https://raw.githubusercontent.com/amirfish1/ccc/main/scripts/install.ps1 | iex"
          },
          {
            Plataforma: "Site oficial",
            "Como obter": "[ccc.amirfish.ai](https://ccc.amirfish.ai)"
          },
          {
            Plataforma: "Código-fonte",
            "Como obter": "[github.com/amirfish1/ccc](https://github.com/amirfish1/ccc)"
          }
        ],
        note: "Enviar um script da internet direto para o shell o executa na hora; leia antes. Não foi encontrada política de privacidade no site."
      },
      setup: {
        id: "setup",
        title: "Como configurar o Claude Command Center",
        content: [
          "**Instale primeiro uma CLI de agente e depois o CCC.**"
        ],
        numberedItems: [
          "Instale ao menos um agente compatível (Claude Code ou Codex, por exemplo), além de Git e Python 3.9 ou superior.",
          "macOS: baixe o DMG e arraste `CCC.app` para Aplicativos, ou use `brew install amirfish1/tap/ccc`.",
          "Linux ou WSL2: use o script depois de lê-lo. Windows: clone o repositório e rode `.\\run.ps1`.",
          "Abra `http://localhost:8090` e escolha um repositório.",
          "Decida sobre o ping anônimo (`CCC_TELEMETRY_DISABLED=1`) e deixe o acesso pelo celular desligado até ler a política de segurança."
        ]
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Requisitos e preço",
        content: [
          "**O CCC precisa de pelo menos um agente compatível; planos pagos de modelos são cobrados pelo provedor.**"
        ],
        columns: [
          "Item",
          "Segundo as fontes"
        ],
        rows: [
          {
            Item: "Sistemas",
            "Segundo as fontes": "macOS, Linux, Windows"
          },
          {
            Item: "Software",
            "Segundo as fontes": "Git e Python 3.9 ou superior; gh opcional"
          },
          {
            Item: "Preço",
            "Segundo as fontes": "Grátis; nenhum plano pago encontrado"
          },
          {
            Item: "Limites no Windows",
            "Segundo as fontes": "Em primeiro plano; faltam alguns recursos"
          },
          {
            Item: "Modelos",
            "Segundo as fontes": "Os do seu agente ou planos grátis de terceiros"
          }
        ],
        note: "Detalhes de Windows e Linux no [guia de instalação](https://github.com/amirfish1/ccc/blob/main/docs/install.md)."
      },
      localModels: {
        id: "local-models",
        title: "Suporte a modelos locais",
        content: [
          "**O CCC não roda nenhum modelo; seus agentes trazem os deles.**"
        ],
        items: [
          "Os modelos na nuvem vêm da ferramenta de agente e são cobrados pelo provedor dela.",
          "O roteador de modelos gratuitos também pode usar um gateway que você já tenha, como o Ollama na porta 11434.",
          "Os planos gratuitos de terceiros recebem seus prompts e arquivos."
        ]
      },
      features: {
        id: "key-features",
        title: "O que ele faz",
        content: [
          "**As principais funções, como o autor as descreve.**"
        ],
        items: [
          "Uma lista única para Claude Code, Codex, Cursor, OpenCode, Gemini CLI e outros; limites por agente na [matriz](https://github.com/amirfish1/ccc/blob/main/docs/engine-support.md).",
          "Botões de próximo passo, prévias lado a lado e busca no histórico.",
          "Filas de bugs e tarefas, com uma prévia On-call opcional, desligada por padrão.",
          "Um roteador local de modelos grátis; um gateway que você já tenha, por exemplo na porta do Ollama, também pode ser usado."
        ]
      },
      usage: {
        id: "usage",
        title: "Exemplos de uso",
        content: [
          "**Usos comuns:**"
        ],
        items: [
          "**Acompanhar vários agentes:** uma lista de sessões com busca nas antigas.",
          "**Conduzir uma sessão:** envie um complemento ou use os botões de próximo passo.",
          "**Celular:** acesse o painel pela sua tailnet com o Tailscale.",
          "**Remover por completo:** `ccc installed` lista o que foi adicionado e `ccc uninstall` remove."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        content: [
          "**Da política de segurança e do guia de instalação:**"
        ],
        items: [
          "**Expor a porta.** Nunca a abra na rede local ou na internet; quem a alcançar pode rodar comandos como você.",
          "**O Homebrew recusa o tap.** Use o nome completo `amirfish1/tap/ccc`.",
          "**Worker indisponível no Windows.** Um Python sem sockets Unix o ignora; use WSL2 se precisar.",
          "**Falha na instalação do app no macOS.** Ele mostra o log com Retry, Open Log e Quit."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Fluxo de dados e privacidade",
        content: [
          "**O autor não hospeda o painel, mas os agentes continuam falando com seus provedores.** As transcrições ficam em arquivos locais; segundo a política, os arquivos de estado do CCC são texto sem criptografia.",
          "Segundo o [documento de telemetria](https://github.com/amirfish1/ccc/blob/main/docs/telemetry.md), o ping leva versão, plataforma e tempo de instalação em faixas, sem identificador; o serviço receptor grava país e região. O site usa análise própria."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quem serve",
        items: [
          "**Desenvolvedores com várias sessões de agentes** que aceitam que a ferramenta execute comandos.",
          "**Quem o mantém no próprio computador** e lê a política de segurança.",
          "**Servidores compartilhados ou equipes com contas** devem procurar outra opção."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Limites para conhecer",
        items: [
          "**Lançamentos frequentes.** Novas versões saem a cada poucos dias; leia o changelog antes de atualizar.",
          "**Afirmações sobre outras ferramentas.** As comparações no site são do autor.",
          "**Localização do autor.** Não há empresa, endereço nem aviso legal encontrados.",
          "**Windows.** Lá ele roda em primeiro plano; não há instalação nativa como serviço."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Concorrentes e alternativas",
        columns: [
          "App",
          "Plataformas",
          "Preço / licença",
          "Diferença"
        ],
        rows: [
          {
            App: "[opcode](/pt/power-local-llm/opcode-review)",
            Plataformas: "Mac, Linux",
            "Preço / licença": "Grátis / AGPL-3.0",
            "Diferença": "Interface de desktop só para Claude Code"
          },
          {
            App: "[T3 Code](/pt/power-local-llm/t3-code-review)",
            Plataformas: "Desktop, web, celular",
            "Preço / licença": "Grátis / MIT",
            "Diferença": "Interface simples para seus agentes"
          },
          {
            App: "[Emdash](/pt/power-local-llm/emdash-review)",
            Plataformas: "Mac, Windows, Linux",
            "Preço / licença": "Grátis / Apache-2.0",
            "Diferença": "Agentes em paralelo em worktrees"
          }
        ],
        note: "Assinaturas de modelos são à parte em todos."
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "É da Anthropic?",
            a: "Não. O repositório diz não ter afiliação com a Anthropic."
          },
          {
            q: "É open source?",
            a: "A licença é de código disponível: uso interno e profissional é permitido, produto concorrente não. Versões anteriores a 28 de julho de 2026 seguem sob MIT."
          },
          {
            q: "Funciona sem plano pago de modelo?",
            a: "Segundo o autor, planos grátis de terceiros podem ser usados pelo roteador; eles têm limites e um provedor sem chave registra prompts para treinamento."
          },
          {
            q: "Dá para usar no celular?",
            a: "Sim, via Tailscale na sua própria rede. O projeto informa que assim não publica a porta na internet."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: "O CCC é um jeito gratuito e muito ativo de acompanhar vários agentes de código num só lugar, e a documentação expõe os riscos com franqueza. Eles continuam: sem contas, agentes sem confirmação e terceiros por meio de complementos e planos grátis. Serve a quem usa o próprio computador e lê a política; não serve para servidor compartilhado ou exposto."
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[Site do CCC](https://ccc.amirfish.ai): recursos e downloads, lido em 25 de dezembro de 2026.",
          "[Repositório e README](https://github.com/amirfish1/ccc) e [versões](https://github.com/amirfish1/ccc/releases), lidos em 25 de dezembro de 2026.",
          "[Política de segurança](https://github.com/amirfish1/ccc/blob/main/SECURITY.md) e [licença](https://github.com/amirfish1/ccc/blob/main/LICENSE), lidas em 25 de dezembro de 2026.",
          "Documentos de [telemetria](https://github.com/amirfish1/ccc/blob/main/docs/telemetry.md), [modelos grátis](https://github.com/amirfish1/ccc/blob/main/docs/free-models.md) e [acesso pelo celular](https://github.com/amirfish1/ccc/blob/main/docs/phone-access.md), lidos em 25 de dezembro de 2026."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leia também",
        items: [
          "[Análise do opcode](/pt/power-local-llm/opcode-review): interface para Claude Code.",
          "[Análise do T3 Code](/pt/power-local-llm/t3-code-review): interface para agentes.",
          "[Análise do Emdash](/pt/power-local-llm/emdash-review): agentes em paralelo.",
          "[Diretório de software de IA local](/pt/directory): todas as ferramentas de IA local."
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
    title: "Claude Command Centerレビュー：13エージェント管理",
    seoTitle: "Claude Command Centerレビュー：一括管理",
    intro: "[Claude Command Center](https://ccc.amirfish.ai)（CCC）は、Claude CodeやCodexなどのコーディングエージェントのセッションを一覧・起動・操作する、自分のPC上のダッシュボードです。あくまで操作の層で、実際の作業はエージェントとそのモデル（多くはクラウド）が行います。本レビューは公式サイト、リポジトリ、資料（2026年12月25日確認）に基づきます。",
    metaDescription: "Claude Command CenterはClaude CodeやCodexなどのセッションをローカルの1画面にまとめる無料ツール。設定手順、必要環境、安全面を解説。",
    twitterDescription: "Claude Command Centerレビュー：13のコーディングエージェントを扱うローカルダッシュボード。設定手順、必要環境、対処法、安全面。",
    audience: "複数のコーディングエージェントを使い、CCCができること、送信内容、費用を知りたい開発者。",
    readTime: "6分で読める",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Claude Command Center レビュー",
    targetKeywords: [
      "Claude Command Center レビュー",
      "コーディングエージェント 管理画面",
      "Claude Code ダッシュボード",
      "Claude Command Center 安全性",
      "Claude Command Center インストール",
      "マルチエージェント IDE"
    ],
    current_models_mentioned: [
      "Claude"
    ],
    current_hardware_mentioned: [
      "Mac",
      "Linux",
      "Windows"
    ],
    leadAnswerBlock: "**開発者によると、Claude Command CenterはClaude CodeやCodexを含む13のコーディングエージェントのセッションを、ローカルの1つのダッシュボードにまとめます。** macOS・Linux・Windows向けの無料のソース公開ツールです。セキュリティポリシーによるとログインがなく、権限確認を省くClaudeを起動するため、自分のマシン内で使ってください。",
    quickAnswerTop: {
      ja: {
        question: "Claude Command CenterはPCにどこまでアクセスできますか？",
        answer: "広範囲です。セキュリティ方針によると、ローカルAPIに届く人は、裏で動くClaudeセッションにファイルの読み書き、コマンド実行、ネットワーク利用をさせられます。",
        bullets: [
          "サーバーは初期設定では自分のPCでのみ待ち受けます。",
          "匿名の日次通信は停止するまで有効です。",
          "バージョン7.12.0は2026年12月30日公開です。",
          "エージェントが保存済みのセッションファイルを読みます。"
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
        label: "Claude Command Centerとは",
        anchor: "what-is-claude-command-center"
      },
      {
        label: "導入前に確認すること",
        anchor: "before-you-install"
      },
      {
        label: "入手方法",
        anchor: "get-it"
      },
      {
        label: "Claude Command Centerのセットアップ手順",
        anchor: "setup"
      },
      {
        label: "動作条件と価格",
        anchor: "requirements"
      },
      {
        label: "ローカルモデル対応",
        anchor: "local-models"
      },
      {
        label: "主な機能",
        anchor: "key-features"
      },
      {
        label: "使用例",
        anchor: "usage"
      },
      {
        label: "よくあるつまずき",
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
        label: "知っておきたい制限",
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
        label: "総評",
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
            text: "CCCは複数のコーディングエージェントのセッションをブラウザの1画面にまとめて操作できます。"
          },
          {
            type: "plain-terms",
            text: "普段使う開発支援ツールの管制室であり、新しいアシスタントやモデルではありません。"
          }
        ],
        items: [
          "メンテナンス：バージョン7.12.0は2026年12月30日に公開されました。",
          "価格とライセンス：FSL-1.1-MITで無料。販売や競合サービスは禁止で、各版は2年後にMITになります。",
          "対応エンジン：作者は13種のエージェントを挙げていますが、対応の程度には差があります。",
          "無料モデル：第三者の無料枠を使うと、プロンプトとファイルが事業者に送られます。",
          "スクリプトやソースからの導入にはGitとPython 3.9以降が必要です。"
        ],
        callouts: [
          {
            type: "note",
            text: "CCC公式サイト、リポジトリ、セキュリティ方針、資料に基づきます。PromptQuorumは実行していないため、安定性・速度・品質は評価していません。"
          }
        ]
      },
      overview: {
        id: "what-is-claude-command-center",
        title: "Claude Command Centerとは",
        content: [
          "**Claude Command Centerは、Amir Fish氏が開発する単一ユーザー向けのエージェント管理画面です。**Pythonのサーバーが自分のPCのlocalhost:8090で動き、各エージェントが保存する状態を読むため、既存のセッションが移行なしで表示されます。",
          "作者はAnthropicと無関係と明記しています。コードは[amirfish1/ccc](https://github.com/amirfish1/ccc)にあります。"
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "導入前に確認すること",
        content: "**まず[セキュリティ方針](https://github.com/amirfish1/ccc/blob/main/SECURITY.md)を読んでください。できることが率直に書かれています。**",
        items: [
          "ログインなし：電話アクセス用の任意PIN以外に認証はなく、ポートをネットワークに公開しないよう警告しています。",
          "確認の省略：CCCは--dangerously-skip-permissions付き、サンドボックスなしでClaudeを起動すると記載されています。",
          "電話アクセス：[Tailscale接続](https://github.com/amirfish1/ccc/blob/main/docs/phone-access.md)を有効にすると、制限やPINがなければ、そのPCに届くtailnet内の機器があなたの権限でコマンドを実行できます。",
          "外部送信：日次の[匿名通信](https://github.com/amirfish1/ccc/blob/main/docs/telemetry.md)は初期状態で有効で、CCC_TELEMETRY_DISABLED=1で止まります。[無料モデル実行](https://github.com/amirfish1/ccc/blob/main/docs/free-models.md)はプロンプトとファイル内容を事業者に送ります。",
          "代替：Claude Code用デスクトップGUIの[opcode](/ja/power-local-llm/opcode-review)、Webと電話向けの[T3 Code](/ja/power-local-llm/t3-code-review)、git worktreeで並列実行する[Emdash](/ja/power-local-llm/emdash-review)。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "入手方法",
        content: [
          "**CCCは[ccc.amirfish.ai](https://ccc.amirfish.ai)または[GitHubリポジトリ](https://github.com/amirfish1/ccc)から入手します。**"
        ],
        columns: [
          "対象",
          "入手先"
        ],
        rows: [
          {
            "対象": "macOSアプリ",
            "入手先": "[DMG（バージョン7.12.0）](https://github.com/amirfish1/ccc/releases/download/v7.12.0/ccc-v7.12.0.dmg)"
          },
          {
            "対象": "Homebrew",
            "入手先": "brew install amirfish1/tap/ccc"
          },
          {
            "対象": "Linux / macOS",
            "入手先": "curl -fsSL https://raw.githubusercontent.com/amirfish1/ccc/main/scripts/install.sh | bash"
          },
          {
            "対象": "Windows",
            "入手先": "irm https://raw.githubusercontent.com/amirfish1/ccc/main/scripts/install.ps1 | iex"
          },
          {
            "対象": "公式サイト",
            "入手先": "[ccc.amirfish.ai](https://ccc.amirfish.ai)"
          },
          {
            "対象": "ソースコード",
            "入手先": "[github.com/amirfish1/ccc](https://github.com/amirfish1/ccc)"
          }
        ],
        note: "ネットのスクリプトをシェルに直接流すとそのまま実行されます。先に内容を読んでください。サイトにプライバシーポリシーは見つかりませんでした。"
      },
      setup: {
        id: "setup",
        title: "Claude Command Centerのセットアップ手順",
        content: [
          "**先にエージェントCLIを1つ入れ、その後CCCを入れます。**"
        ],
        numberedItems: [
          "対応エージェント（Claude CodeやCodexなど）を1つ以上、加えてGitとPython 3.9以上を用意します。",
          "macOS：DMGを入手して `CCC.app` をアプリケーションへ移すか、`brew install amirfish1/tap/ccc`。",
          "LinuxかWSL2：内容を読んでからインストールスクリプトを使います。Windows：リポジトリを複製して `.\\run.ps1`。",
          "`http://localhost:8090` を開き、リポジトリを選びます。",
          "匿名ping（`CCC_TELEMETRY_DISABLED=1`）の扱いを決め、セキュリティポリシーを読むまで電話アクセスはオフにします。"
        ]
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "動作条件と価格",
        content: [
          "**対応するエージェントが少なくとも1つ必要で、有料モデルの料金はその提供元に支払います。**"
        ],
        columns: [
          "項目",
          "情報源の記載"
        ],
        rows: [
          {
            "項目": "対応OS",
            "情報源の記載": "macOS、Linux、Windows"
          },
          {
            "項目": "ソフト",
            "情報源の記載": "GitとPython 3.9以降（ghは任意）"
          },
          {
            "項目": "価格",
            "情報源の記載": "無料（有料プランは確認できず）"
          },
          {
            "項目": "Windowsの制限",
            "情報源の記載": "前面実行のみ、一部機能は非表示"
          },
          {
            "項目": "モデル",
            "情報源の記載": "各エージェントのモデルか第三者の無料枠"
          }
        ],
        note: "WindowsとLinuxの詳細は[インストールガイド](https://github.com/amirfish1/ccc/blob/main/docs/install.md)にあります。"
      },
      localModels: {
        id: "local-models",
        title: "ローカルモデル対応",
        content: [
          "**CCC自体はモデルを実行せず、エージェントのモデルを使います。**"
        ],
        items: [
          "クラウドモデルはエージェントツール側のもので、料金はその提供元に支払います。",
          "無料モデル用ルーターは、ポート11434のOllamaなど、すでに動かしているゲートウェイも利用できます。",
          "無料の外部サービスにはプロンプトとファイルが渡ります。"
        ]
      },
      features: {
        id: "key-features",
        title: "主な機能",
        content: [
          "**開発者が説明する主な機能です。**"
        ],
        items: [
          "Claude Code、Codex、Cursor、OpenCode、Gemini CLIなどを1つの一覧に。エージェントごとの制限は[対応表](https://github.com/amirfish1/ccc/blob/main/docs/engine-support.md)参照。",
          "次の操作ボタン、並べて見るプレビュー、過去セッションの検索。",
          "不具合やタスクの待ち行列と、初期状態でオフのOn-callプレビュー。",
          "ローカルの無料モデルルーター。Ollamaのポートなど既存のゲートウェイも利用できます。"
        ]
      },
      usage: {
        id: "usage",
        title: "使用例",
        content: [
          "**主な使い方：**"
        ],
        items: [
          "**複数エージェントの監視：** 過去分も検索できるセッション一覧。",
          "**セッションの操作：** 追加指示を送るか、次の一手ボタンを使います。",
          "**スマートフォン：** Tailscaleで自分のtailnet経由で開きます。",
          "**きれいに削除：** `ccc installed` で追加物を確認し、`ccc uninstall` で削除します。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくあるつまずき",
        content: [
          "**セキュリティポリシーとインストールガイドより：**"
        ],
        items: [
          "**ポートの公開。** LANやインターネットに開けないでください。到達した人はあなたとしてコマンドを実行できます。",
          "**Homebrewがtapを拒否する。** 正式名 `amirfish1/tap/ccc` を使います。",
          "**Windowsでworkerが使えない。** Unixソケットのないpythonでは省かれます。必要ならWSL2を使います。",
          "**macOSアプリの導入に失敗する。** ログとRetry、Open Log、Quitが表示されます。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "データの流れとプライバシー",
        content: [
          "**画面は作者のサーバーではありませんが、操作されるエージェントは各社と通信します。**セッション記録はPC上のファイルに残ります。方針によると、CCCの状態ファイルは暗号化されない平文です。",
          "[テレメトリ資料](https://github.com/amirfish1/ccc/blob/main/docs/telemetry.md)によると、通信内容は版、OS、導入期間の区分で識別子はなく、受信側は国と地域を保存します。公式サイトには別の解析があります。"
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "向いている人",
        items: [
          "**複数のエージェントを同時に使う開発者**で、コマンド実行権限を受け入れられる人。",
          "**自分のPCで使い**、先にセキュリティ方針を読める人。",
          "**共有サーバーやアカウント管理が必要なチーム**は別の手段を。"
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "知っておきたい制限",
        items: [
          "**リリースが頻繁。** 数日ごとに新版が出るため、更新前に変更履歴を確認してください。",
          "**他ツールに関する主張。** サイトの比較は開発者によるものです。",
          "**開発者の所在地。** 会社名、住所、運営者情報は見つかりませんでした。",
          "**Windows。** フォアグラウンドで動作し、ネイティブのサービス化は未実装です。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "競合と代替",
        columns: [
          "アプリ",
          "対応OS",
          "価格／ライセンス",
          "違い"
        ],
        rows: [
          {
            "アプリ": "[opcode](/ja/power-local-llm/opcode-review)",
            "対応OS": "Mac、Linux",
            "価格／ライセンス": "無料／AGPL-3.0",
            "違い": "Claude Code専用のデスクトップGUI"
          },
          {
            "アプリ": "[T3 Code](/ja/power-local-llm/t3-code-review)",
            "対応OS": "PC、Web、電話",
            "価格／ライセンス": "無料／MIT",
            "違い": "手持ちのエージェント用の簡潔な画面"
          },
          {
            "アプリ": "[Emdash](/ja/power-local-llm/emdash-review)",
            "対応OS": "Mac、Windows、Linux",
            "価格／ライセンス": "無料／Apache-2.0",
            "違い": "git worktreeで並列実行"
          }
        ],
        note: "いずれもモデルの契約は別です。"
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "Anthropic製ですか？",
            a: "いいえ。リポジトリはAnthropicと無関係と明記しています。"
          },
          {
            q: "オープンソースですか？",
            a: "ソース公開型ライセンスで、社内・業務利用は可、競合製品は不可です。2026年7月28日より前の版はMITのままです。"
          },
          {
            q: "有料プランなしで使えますか？",
            a: "作者によるとルーター経由で第三者の無料枠を使えます。制限があり、鍵不要の事業者はプロンプトを学習用に記録します。"
          },
          {
            q: "電話から使えますか？",
            a: "はい、自分のネットワーク内のTailscale経由で使えます。この設定ではポートを公開インターネットに出さないとされています。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "総評",
        content: "CCCは多数のコーディングエージェントを一か所で追える無料で更新の活発なツールで、資料はリスクを率直に示しています。アカウントがない、確認を省くエージェント、拡張や無料事業者経由の第三者といった点は残ります。自分のPCで方針を読んで使う開発者向きで、共有や公開されたサーバーには向きません。"
      },
      sources: {
        id: "sources",
        title: "出典",
        items: [
          "[CCC公式サイト](https://ccc.amirfish.ai)：機能とダウンロード（2026年12月25日確認）。",
          "[リポジトリとREADME](https://github.com/amirfish1/ccc)、[リリース](https://github.com/amirfish1/ccc/releases)（2026年12月25日確認）。",
          "[セキュリティ方針](https://github.com/amirfish1/ccc/blob/main/SECURITY.md)と[ライセンス](https://github.com/amirfish1/ccc/blob/main/LICENSE)（2026年12月25日確認）。",
          "[テレメトリ](https://github.com/amirfish1/ccc/blob/main/docs/telemetry.md)、[無料モデル](https://github.com/amirfish1/ccc/blob/main/docs/free-models.md)、[電話アクセス](https://github.com/amirfish1/ccc/blob/main/docs/phone-access.md)の資料（2026年12月25日確認）。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[opcodeレビュー](/ja/power-local-llm/opcode-review)：Claude CodeのデスクトップGUI。",
          "[T3 Codeレビュー](/ja/power-local-llm/t3-code-review)：エージェント用の画面。",
          "[Emdashレビュー](/ja/power-local-llm/emdash-review)：並列エージェント。",
          "[ローカルAIソフトウェア一覧](/ja/directory)：ローカルAIツールの総覧。"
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
    title: "Claude Command Center 评测：13 个代理一屏管理",
    seoTitle: "Claude Command Center 评测：一屏管理代理",
    intro: "[Claude Command Center](https://ccc.amirfish.ai)（CCC）是运行在你自己电脑上的控制台，可列出、启动和操控 Claude Code、Codex 等编程代理的会话。它只是控制层，实际工作由代理及其模型完成，多数为云端服务。",
    metaDescription: "Claude Command Center 把 Claude Code、Codex 等编程代理的会话集中到本地面板，免费使用。本文介绍安装步骤、环境要求与安全注意事项。",
    twitterDescription: "Claude Command Center 评测：管理 13 种编程代理的本地面板，含安装步骤、环境要求、排错与安全要点。",
    audience: "同时使用多个编程代理、想了解 CCC 能做什么、发送什么、费用如何的开发者。",
    readTime: "阅读约6分钟",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Claude Command Center 评测",
    targetKeywords: [
      "Claude Command Center 评测",
      "编程代理控制台",
      "Claude Code 控制面板",
      "Claude Command Center 安全吗",
      "Claude Command Center 安装",
      "多代理 IDE"
    ],
    current_models_mentioned: [
      "Claude"
    ],
    current_hardware_mentioned: [
      "Mac",
      "Linux",
      "Windows"
    ],
    leadAnswerBlock: "**开发者称，Claude Command Center 把 Claude Code、Codex 等 13 种编程代理的会话集中到一个本地面板上。** 它免费、源码可见，支持 macOS、Linux 和 Windows；其安全政策称它没有登录机制，且启动的 Claude 会跳过权限确认，因此请只在自己的电脑上使用。",
    quickAnswerTop: {
      zh: {
        question: "Claude Command Center 对你的电脑有多大访问权限？",
        answer: "很大。其安全政策称，任何能访问本地 API 的人，都可以让后台 Claude 会话读写文件、执行命令并访问网络。",
        bullets: [
          "服务器默认只在本机监听。",
          "每日匿名上报默认开启，需手动关闭。",
          "7.12.0 版本于2026年12月23日发布。",
          "它读取各代理本来就保存的会话文件。"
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
        label: "Claude Command Center 是什么？",
        anchor: "what-is-claude-command-center"
      },
      {
        label: "安装之前",
        anchor: "before-you-install"
      },
      {
        label: "获取方式",
        anchor: "get-it"
      },
      {
        label: "如何设置 Claude Command Center",
        anchor: "setup"
      },
      {
        label: "系统要求与价格",
        anchor: "requirements"
      },
      {
        label: "本地模型支持",
        anchor: "local-models"
      },
      {
        label: "主要功能",
        anchor: "key-features"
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
        label: "资料来源",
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
            text: "CCC 把多个编程代理的会话汇总到浏览器的一个界面中查看和指挥。"
          },
          {
            type: "plain-terms",
            text: "它是你现有编程助手的总控室，本身不是新的助手或模型。"
          }
        ],
        items: [
          "维护情况：7.12.0 版本发布于 2026 年 12 月 30 日。",
          "价格与许可：按 FSL-1.1-MIT 免费；禁止出售或提供竞争服务，每个版本两年后转为 MIT。",
          "引擎：作者列出 13 种编程代理，支持程度不一。",
          "免费模型：可走第三方免费额度，提示词和文件会发送给对方。",
          "脚本或源码安装需要 Git 和 Python 3.9 及以上。"
        ],
        callouts: [
          {
            type: "note",
            text: "依据 CCC 官网、仓库、安全政策和文档。PromptQuorum 未运行过 CCC，因此未评估稳定性、速度和效果。"
          }
        ]
      },
      overview: {
        id: "what-is-claude-command-center",
        title: "Claude Command Center 是什么？",
        content: [
          "**Claude Command Center 是 Amir Fish 开发的单用户编程代理网页控制台。**Python 服务器运行在你的电脑上（localhost:8090），读取各代理保存的状态，已有会话无需迁移即可显示。",
          "作者声明与 Anthropic 无关联。代码位于 [amirfish1/ccc](https://github.com/amirfish1/ccc)。"
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "安装之前",
        content: "**请先阅读[安全政策](https://github.com/amirfish1/ccc/blob/main/SECURITY.md)，它坦率说明了控制台能做什么。**",
        items: [
          "没有登录：除手机访问的可选 PIN 外没有身份验证，并警告不要把端口暴露到网络。",
          "跳过确认：政策称 CCC 以 --dangerously-skip-permissions 启动 Claude 会话，且没有沙盒。",
          "手机访问：启用 [Tailscale 访问](https://github.com/amirfish1/ccc/blob/main/docs/phone-access.md)后，若不加限制或设置 PIN，tailnet 内能连到该电脑的设备可用你的身份执行命令。",
          "数据外发：每日[匿名上报](https://github.com/amirfish1/ccc/blob/main/docs/telemetry.md)默认开启，设置 CCC_TELEMETRY_DISABLED=1 可关闭。[免费模型运行](https://github.com/amirfish1/ccc/blob/main/docs/free-models.md)会把提示词和文件内容发给服务商。",
          "替代选择：Claude Code 桌面界面 [opcode](/zh/power-local-llm/opcode-review)、网页与手机端 [T3 Code](/zh/power-local-llm/t3-code-review)、在 git worktree 并行运行的 [Emdash](/zh/power-local-llm/emdash-review)。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "获取方式",
        content: [
          "**可从 [ccc.amirfish.ai](https://ccc.amirfish.ai) 下载，或通过 [GitHub 仓库](https://github.com/amirfish1/ccc)安装。**"
        ],
        columns: [
          "平台",
          "如何获取"
        ],
        rows: [
          {
            "平台": "macOS 应用",
            "如何获取": "[DMG，7.12.0 版](https://github.com/amirfish1/ccc/releases/download/v7.12.0/ccc-v7.12.0.dmg)"
          },
          {
            "平台": "Homebrew",
            "如何获取": "brew install amirfish1/tap/ccc"
          },
          {
            "平台": "Linux / macOS",
            "如何获取": "curl -fsSL https://raw.githubusercontent.com/amirfish1/ccc/main/scripts/install.sh | bash"
          },
          {
            "平台": "Windows",
            "如何获取": "irm https://raw.githubusercontent.com/amirfish1/ccc/main/scripts/install.ps1 | iex"
          },
          {
            "平台": "官网",
            "如何获取": "[ccc.amirfish.ai](https://ccc.amirfish.ai)"
          },
          {
            "平台": "源代码",
            "如何获取": "[github.com/amirfish1/ccc](https://github.com/amirfish1/ccc)"
          }
        ],
        note: "把网上脚本直接交给 shell 会立即执行，请先阅读。网站上未找到隐私政策页面。"
      },
      setup: {
        id: "setup",
        title: "如何设置 Claude Command Center",
        content: [
          "**先装一个代理 CLI，再装 CCC。**"
        ],
        numberedItems: [
          "安装至少一个受支持的代理（如 Claude Code 或 Codex），以及 Git 和 Python 3.9 及以上。",
          "macOS：下载 DMG 并把 `CCC.app` 拖入“应用程序”，或执行 `brew install amirfish1/tap/ccc`。",
          "Linux 或 WSL2：先阅读再运行安装脚本。Windows：克隆仓库并运行 `.\\run.ps1`。",
          "打开 `http://localhost:8090` 并选择仓库。",
          "决定是否发送匿名 ping（`CCC_TELEMETRY_DISABLED=1`），读完安全政策前保持手机访问关闭。"
        ]
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "系统要求与价格",
        content: [
          "**至少需要一个受支持的编程代理；付费模型费用由其服务商收取。**"
        ],
        columns: [
          "项目",
          "资料说明"
        ],
        rows: [
          {
            "项目": "系统",
            "资料说明": "macOS、Linux、Windows"
          },
          {
            "项目": "软件",
            "资料说明": "Git 和 Python 3.9+，gh 可选"
          },
          {
            "项目": "价格",
            "资料说明": "免费，未发现付费方案"
          },
          {
            "项目": "Windows 限制",
            "资料说明": "仅前台运行，部分功能隐藏"
          },
          {
            "项目": "模型",
            "资料说明": "代理自带模型或第三方免费额度"
          }
        ],
        note: "Windows 和 Linux 详情见[安装指南](https://github.com/amirfish1/ccc/blob/main/docs/install.md)。"
      },
      localModels: {
        id: "local-models",
        title: "本地模型支持",
        content: [
          "**CCC 本身不运行模型，模型由你的代理提供。**"
        ],
        items: [
          "云端模型来自你所用的代理工具，费用由其提供方收取。",
          "免费模型路由器也可使用你已运行的网关，例如 11434 端口上的 Ollama。",
          "第三方免费额度会收到你的提示词和文件。"
        ]
      },
      features: {
        id: "key-features",
        title: "主要功能",
        content: [
          "**以下是开发者描述的主要功能。**"
        ],
        items: [
          "Claude Code、Codex、Cursor、OpenCode、Gemini CLI 等汇总在一个列表，各代理限制见[引擎对照表](https://github.com/amirfish1/ccc/blob/main/docs/engine-support.md)。",
          "一键下一步按钮、并排预览、历史会话搜索。",
          "问题和任务队列，另有默认关闭的 On-call 预览功能。",
          "本地免费模型路由器；也可使用你已有的网关，例如占用 Ollama 端口的服务。"
        ]
      },
      usage: {
        id: "usage",
        title: "使用示例",
        content: [
          "**常见用法：**"
        ],
        items: [
          "**同时查看多个代理：** 一个会话列表，可搜索历史会话。",
          "**操控会话：** 发送后续指令或使用下一步按钮。",
          "**手机访问：** 通过 Tailscale 在自己的 tailnet 内打开面板。",
          "**彻底卸载：** `ccc installed` 列出添加内容，`ccc uninstall` 删除。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        content: [
          "**来自安全政策与安装指南：**"
        ],
        items: [
          "**暴露端口。** 切勿向局域网或互联网开放，能访问到的人可以以你的身份执行命令。",
          "**Homebrew 拒绝该 tap。** 使用完整名称 `amirfish1/tap/ccc`。",
          "**Windows 上 worker 不可用。** 缺少 Unix 套接字的 Python 会跳过它，需要时用 WSL2。",
          "**macOS 应用安装失败。** 会显示日志以及 Retry、Open Log、Quit。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "数据流向与隐私",
        content: [
          "**控制台并非由作者托管，但被操控的代理仍会与各自服务商通信。**会话记录以文件形式保存在本机；政策称 CCC 的状态文件是未加密的明文。",
          "[遥测文档](https://github.com/amirfish1/ccc/blob/main/docs/telemetry.md)称上报内容为版本、平台和安装时长分档，不含标识符；接收端保存国家和地区。官网另有访问分析。"
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "适合谁",
        items: [
          "**同时操作多个代理会话的开发者**，且能接受工具执行命令。",
          "**只在个人电脑上使用**并先读安全政策的人。",
          "**共享服务器或需要账号体系的团队**应另选方案。"
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "需要了解的限制",
        items: [
          "**发布频繁。** 每隔几天就有新版本，升级前请看更新日志。",
          "**对其他工具的说法。** 网站上的对比是开发者自己的说法。",
          "**开发者所在地。** 未找到公司、地址或法律声明。",
          "**Windows。** 在前台运行，尚未实现原生服务安装。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "竞品与替代方案",
        columns: [
          "应用",
          "平台",
          "价格／许可证",
          "主要区别"
        ],
        rows: [
          {
            "应用": "[opcode](/zh/power-local-llm/opcode-review)",
            "平台": "Mac、Linux",
            "价格／许可证": "免费／AGPL-3.0",
            "主要区别": "仅面向 Claude Code 的桌面界面"
          },
          {
            "应用": "[T3 Code](/zh/power-local-llm/t3-code-review)",
            "平台": "桌面、网页、手机",
            "价格／许可证": "免费／MIT",
            "主要区别": "简洁的代理前端"
          },
          {
            "应用": "[Emdash](/zh/power-local-llm/emdash-review)",
            "平台": "Mac、Windows、Linux",
            "价格／许可证": "免费／Apache-2.0",
            "主要区别": "git worktree 并行代理"
          }
        ],
        note: "各产品的模型订阅均另行计费。"
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "它是 Anthropic 出品的吗？",
            a: "不是。仓库声明与 Anthropic 无关联。"
          },
          {
            q: "是开源软件吗？",
            a: "属于源码可见许可：允许内部和工作使用，不允许做竞品。2026年7月28日之前的版本仍为 MIT。"
          },
          {
            q: "没有付费模型订阅能用吗？",
            a: "作者称可经路由器使用第三方免费额度；它们有各自限制，其中无需密钥的服务商会记录提示词用于训练。"
          },
          {
            q: "可以用手机操作吗？",
            a: "可以，通过自己网络内的 Tailscale。项目称此设置不会把端口发布到公网。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: "CCC 是免费且更新活跃的多代理总控工具，文档对风险的说明很坦率。风险依然存在：没有账号体系、代理跳过确认、插件和免费服务商引入第三方。适合在个人电脑上、读过安全政策的开发者；不适合共享或对外开放的服务器。"
      },
      sources: {
        id: "sources",
        title: "资料来源",
        items: [
          "[CCC 官网](https://ccc.amirfish.ai)：功能与下载（2026年12月25日读取）。",
          "[仓库与 README](https://github.com/amirfish1/ccc)及[发布页](https://github.com/amirfish1/ccc/releases)（2026年12月25日读取）。",
          "[安全政策](https://github.com/amirfish1/ccc/blob/main/SECURITY.md)与[许可证](https://github.com/amirfish1/ccc/blob/main/LICENSE)（2026年12月25日读取）。",
          "[遥测](https://github.com/amirfish1/ccc/blob/main/docs/telemetry.md)、[免费模型](https://github.com/amirfish1/ccc/blob/main/docs/free-models.md)与[手机访问](https://github.com/amirfish1/ccc/blob/main/docs/phone-access.md)文档（2026年12月25日读取）。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
          "[opcode 评测](/zh/power-local-llm/opcode-review)：Claude Code 桌面界面。",
          "[T3 Code 评测](/zh/power-local-llm/t3-code-review)：编程代理前端。",
          "[Emdash 评测](/zh/power-local-llm/emdash-review)：并行编程代理。",
          "[本地 AI 软件目录](/zh/directory)：全部本地 AI 工具。"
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
    title: "مراجعة Claude Command Center: لوحة لـ13 وكيلًا",
    seoTitle: "مراجعة Claude Command Center: لوحة لـ13 وكيلًا",
    intro: "[Claude Command Center](https://ccc.amirfish.ai) ‏(CCC) لوحة تحكم على جهازك تعرض جلسات Claude Code وCodex ووكلاء برمجة آخرين وتشغّلها وتوجّهها. إنها طبقة تحكم فقط، أما العمل فينجزه الوكلاء ونماذجهم، ومعظمها خدمات سحابية.",
    metaDescription: "يجمع Claude Command Center جلسات Claude Code وCodex ووكلاء آخرين في لوحة محلية مجانية. الإعداد والمتطلبات ونقاط الأمان قبل التثبيت.",
    twitterDescription: "مراجعة Claude Command Center: لوحة محلية لـ13 وكيل برمجة، مع خطوات الإعداد والمتطلبات والحلول ونقاط الأمان.",
    audience: "مطورون يشغّلون عدة وكلاء ويريدون معرفة ما يستطيع CCC فعله وما يرسله وما تكلفته.",
    readTime: "6 دقائق للقراءة",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "مراجعة Claude Command Center",
    targetKeywords: [
      "مراجعة Claude Command Center",
      "لوحة وكلاء البرمجة",
      "لوحة Claude Code",
      "هل Claude Command Center آمن",
      "تثبيت Claude Command Center",
      "بيئة متعددة الوكلاء"
    ],
    current_models_mentioned: [
      "Claude"
    ],
    current_hardware_mentioned: [
      "Mac",
      "Linux",
      "Windows"
    ],
    leadAnswerBlock: "**يقول المطوّر إن Claude Command Center يجمع جلسات 13 وكيل برمجة، منها Claude Code وCodex، في لوحة محلية واحدة.** الأداة مجانية وشيفرتها متاحة لأنظمة macOS وLinux وWindows، وتقول سياسة الأمان إنها بلا تسجيل دخول وتشغّل Claude متجاوزًا طلبات الأذونات، فأبقها على جهازك.",
    quickAnswerTop: {
      ar: {
        question: "ما مدى وصول Claude Command Center إلى جهازك؟",
        answer: "واسع. تقول سياسة الأمان إن كل من يصل إلى الواجهة المحلية يستطيع جعل جلسة Claude في الخلفية تقرأ الملفات وتكتبها وتنفّذ الأوامر وتستخدم الشبكة.",
        bullets: [
          "يستمع الخادم افتراضياً على جهازك فقط.",
          "إشارة يومية مجهولة تبقى مفعّلة حتى توقفها.",
          "صدر الإصدار 7.12.0 في 30 ديسمبر 2026.",
          "يقرأ ملفات الجلسات التي يحفظها الوكلاء أصلاً."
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
        label: "ما هو Claude Command Center؟",
        anchor: "what-is-claude-command-center"
      },
      {
        label: "قبل التثبيت",
        anchor: "before-you-install"
      },
      {
        label: "كيفية الحصول عليه",
        anchor: "get-it"
      },
      {
        label: "طريقة إعداد Claude Command Center",
        anchor: "setup"
      },
      {
        label: "المتطلبات والسعر",
        anchor: "requirements"
      },
      {
        label: "دعم النماذج المحلية",
        anchor: "local-models"
      },
      {
        label: "ماذا يفعل",
        anchor: "key-features"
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
            text: "يجمع CCC جلسات عدة وكلاء برمجة في عرض واحد بالمتصفح لمتابعتها وتوجيهها."
          },
          {
            type: "plain-terms",
            text: "غرفة تحكم لمساعدين تستخدمهم بالفعل، لا مساعد جديد ولا نموذج."
          }
        ],
        items: [
          "الصيانة: صدر الإصدار 7.12.0 في 30 ديسمبر 2026.",
          "السعر والرخصة: مجاني برخصة FSL-1.1-MIT؛ يُمنع بيعه أو تقديم خدمة منافسة، ويصبح كل إصدار MIT بعد عامين.",
          "المحركات: يذكر المؤلف 13 وكيلاً بدعم متفاوت.",
          "النماذج المجانية: قد تمر الجلسات عبر خطط طرف ثالث تستقبل أوامرك وملفاتك.",
          "التثبيت بالسكربت أو من المصدر يحتاج Git وPython 3.9 فأحدث."
        ],
        callouts: [
          {
            type: "note",
            text: "استناداً إلى موقع CCC والمستودع وسياسة الأمان والتوثيق. لم يشغّله PromptQuorum، لذا لم تُقيَّم الموثوقية ولا السرعة ولا الجودة."
          }
        ]
      },
      overview: {
        id: "what-is-claude-command-center",
        title: "ما هو Claude Command Center؟",
        content: [
          "**Claude Command Center لوحة ويب لمستخدم واحد لوكلاء البرمجة، من تطوير Amir Fish.** يعمل خادم Python على جهازك على localhost:8090 ويقرأ الحالة التي يحفظها كل وكيل، فتظهر الجلسات القائمة دون نقل.",
          "يصرّح المؤلف بأنه غير تابع لشركة Anthropic. الشيفرة في [amirfish1/ccc](https://github.com/amirfish1/ccc)."
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "قبل التثبيت",
        content: "**اقرأ أولاً [سياسة الأمان](https://github.com/amirfish1/ccc/blob/main/SECURITY.md)، فهي صريحة بشأن قدرات اللوحة.**",
        items: [
          "لا تسجيل دخول: لا توجد مصادقة سوى رمز PIN اختياري للهاتف، وتحذّر من كشف المنفذ على الشبكة.",
          "تجاوز الأذونات: تذكر أن CCC يشغّل جلسات Claude بالخيار --dangerously-skip-permissions ودون بيئة معزولة.",
          "الهاتف: عند تفعيل [الوصول عبر Tailscale](https://github.com/amirfish1/ccc/blob/main/docs/phone-access.md) تستطيع أجهزة شبكتك التي تصل إلى الحاسوب تنفيذ الأوامر بصلاحياتك ما لم تقيّدها أو تضع PIN.",
          "بيانات خارجة: [إشارة مجهولة](https://github.com/amirfish1/ccc/blob/main/docs/telemetry.md) يومية مفعّلة افتراضياً، ويوقفها CCC_TELEMETRY_DISABLED=1. [جلسات النماذج المجانية](https://github.com/amirfish1/ccc/blob/main/docs/free-models.md) ترسل الأوامر ومحتوى الملفات إلى المزوّد.",
          "البدائل: [opcode](/ar/power-local-llm/opcode-review) واجهة سطح مكتب لـ Claude Code، و[T3 Code](/ar/power-local-llm/t3-code-review) للويب والهاتف، و[Emdash](/ar/power-local-llm/emdash-review) لوكلاء متوازين."
        ]
      },
      getIt: {
        id: "get-it",
        title: "كيفية الحصول عليه",
        content: [
          "**يُنزَّل CCC من [ccc.amirfish.ai](https://ccc.amirfish.ai) أو يُثبَّت من [مستودع GitHub](https://github.com/amirfish1/ccc).**"
        ],
        columns: [
          "المنصة",
          "طريقة الحصول"
        ],
        rows: [
          {
            "المنصة": "تطبيق macOS",
            "طريقة الحصول": "[DMG، الإصدار 7.12.0](https://github.com/amirfish1/ccc/releases/download/v7.12.0/ccc-v7.12.0.dmg)"
          },
          {
            "المنصة": "Homebrew",
            "طريقة الحصول": "brew install amirfish1/tap/ccc"
          },
          {
            "المنصة": "Linux / macOS",
            "طريقة الحصول": "curl -fsSL https://raw.githubusercontent.com/amirfish1/ccc/main/scripts/install.sh | bash"
          },
          {
            "المنصة": "Windows",
            "طريقة الحصول": "irm https://raw.githubusercontent.com/amirfish1/ccc/main/scripts/install.ps1 | iex"
          },
          {
            "المنصة": "الموقع",
            "طريقة الحصول": "[ccc.amirfish.ai](https://ccc.amirfish.ai)"
          },
          {
            "المنصة": "الشيفرة",
            "طريقة الحصول": "[github.com/amirfish1/ccc](https://github.com/amirfish1/ccc)"
          }
        ],
        note: "تمرير سكربت من الإنترنت إلى الطرفية يشغّله مباشرة، فاقرأه أولًا. لم يُعثر على صفحة سياسة خصوصية في الموقع."
      },
      setup: {
        id: "setup",
        title: "طريقة إعداد Claude Command Center",
        content: [
          "**ثبّت واجهة وكيل أولًا ثم CCC.**"
        ],
        numberedItems: [
          "ثبّت وكيلًا مدعومًا واحدًا على الأقل (مثل Claude Code أو Codex) مع Git وPython 3.9 أو أحدث.",
          "macOS: نزّل DMG واسحب `CCC.app` إلى التطبيقات، أو نفّذ `brew install amirfish1/tap/ccc`.",
          "Linux أو WSL2: استخدم سكربت التثبيت بعد قراءته. Windows: انسخ المستودع ونفّذ `.\\run.ps1`.",
          "افتح `http://localhost:8090` واختر مستودعًا.",
          "قرّر بشأن الإشارة المجهولة (`CCC_TELEMETRY_DISABLED=1`) وأبقِ الوصول من الهاتف مغلقًا حتى تقرأ سياسة الأمان."
        ]
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "المتطلبات والسعر",
        content: [
          "**يحتاج CCC إلى وكيل برمجة مدعوم واحد على الأقل، وتُحاسَب خطط النماذج المدفوعة لدى مزوّدها.**"
        ],
        columns: [
          "البند",
          "ما تقوله المصادر"
        ],
        rows: [
          {
            "البند": "الأنظمة",
            "ما تقوله المصادر": "macOS وLinux وWindows"
          },
          {
            "البند": "البرمجيات",
            "ما تقوله المصادر": "Git وPython 3.9 فأحدث، وgh اختياري"
          },
          {
            "البند": "السعر",
            "ما تقوله المصادر": "مجاني ولم نجد خطة مدفوعة"
          },
          {
            "البند": "قيود Windows",
            "ما تقوله المصادر": "يعمل في الواجهة وتغيب بعض الميزات"
          },
          {
            "البند": "النماذج",
            "ما تقوله المصادر": "نماذج وكيلك أو خطط مجانية خارجية"
          }
        ],
        note: "تفاصيل Windows وLinux في [دليل التثبيت](https://github.com/amirfish1/ccc/blob/main/docs/install.md)."
      },
      localModels: {
        id: "local-models",
        title: "دعم النماذج المحلية",
        content: [
          "**لا يشغّل CCC أي نموذج بنفسه، فالنماذج يأتي بها وكلاؤك.**"
        ],
        items: [
          "النماذج السحابية تأتي من أداة الوكيل ويحاسبك مزودها.",
          "يمكن لموجّه النماذج المجانية استخدام بوابة تشغّلها أصلًا، مثل Ollama على المنفذ 11434.",
          "تتلقى الخدمات المجانية الخارجية أوامرك وملفاتك."
        ]
      },
      features: {
        id: "key-features",
        title: "ماذا يفعل",
        content: [
          "**الوظائف الأساسية كما يصفها المطوّر.**"
        ],
        items: [
          "قائمة واحدة لـ Claude Code وCodex وCursor وOpenCode وGemini CLI وغيرها؛ وقيود كل وكيل في [جدول المحركات](https://github.com/amirfish1/ccc/blob/main/docs/engine-support.md).",
          "أزرار للخطوة التالية ومعاينات متجاورة وبحث في الجلسات السابقة.",
          "طوابير للأخطاء والمهام، مع معاينة On-call اختيارية معطّلة افتراضياً.",
          "موجّه محلي للنماذج المجانية، ويمكن استخدام بوابة قائمة لديك مثل ما يعمل على منفذ Ollama."
        ]
      },
      usage: {
        id: "usage",
        title: "أمثلة على الاستخدام",
        content: [
          "**استخدامات شائعة:**"
        ],
        items: [
          "**مراقبة عدة وكلاء:** قائمة جلسات واحدة مع البحث في القديمة.",
          "**توجيه جلسة:** أرسل متابعة أو استخدم أزرار الخطوة التالية.",
          "**الهاتف:** افتح اللوحة عبر شبكة tailnet الخاصة بك باستخدام Tailscale.",
          "**الإزالة الكاملة:** يعرض `ccc installed` ما أُضيف ويزيله `ccc uninstall`."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        content: [
          "**من سياسة الأمان ودليل التثبيت:**"
        ],
        items: [
          "**كشف المنفذ.** لا تفتحه للشبكة المحلية أو الإنترنت، فمن يصل إليه ينفّذ أوامر باسمك.",
          "**يرفض Homebrew المصدر.** استخدم الاسم الكامل `amirfish1/tap/ccc`.",
          "**العامل الخلفي غير متاح على Windows.** يتخطاه Python دون مقابس Unix، فاستخدم WSL2 عند الحاجة.",
          "**فشل تثبيت تطبيق macOS.** يعرض السجل مع Retry وOpen Log وQuit."
        ]
      },
      privacy: {
        id: "privacy",
        title: "تدفق البيانات والخصوصية",
        content: [
          "**لا يستضيف المؤلف اللوحة، لكن الوكلاء الذين تديرهم يتصلون بمزوّديهم.** تبقى سجلات الجلسات في ملفات على جهازك، وتقول السياسة إن ملفات الحالة الخاصة بـ CCC نص عادي غير مشفّر.",
          "وفق [وثيقة القياس](https://github.com/amirfish1/ccc/blob/main/docs/telemetry.md) تحمل الإشارة الإصدار والمنصة وعمر التثبيت ضمن فئات دون معرّف، وتخزّن خدمة الاستقبال البلد والمنطقة. وللموقع تحليلاته الخاصة."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "لمن يناسب",
        items: [
          "**مطورون يديرون عدة جلسات وكلاء** ويقبلون أن الأداة تنفّذ أوامر.",
          "**من يبقيه على جهازه الشخصي** ويقرأ سياسة الأمان.",
          "**الخوادم المشتركة والفرق التي تحتاج حسابات** يلزمها خيار آخر."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "حدود ينبغي معرفتها",
        items: [
          "**إصدارات متكررة.** تصدر نسخ جديدة كل بضعة أيام، فراجع سجل التغييرات قبل التحديث.",
          "**ادعاءات حول أدوات أخرى.** المقارنات في الموقع هي قول المطوّر.",
          "**مكان المطوّر.** لم يُعثر على شركة أو عنوان أو بيانات ناشر.",
          "**Windows.** تعمل هناك في الواجهة، وتثبيتها كخدمة أصلية غير منفّذ."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "المنافسون والبدائل",
        columns: [
          "التطبيق",
          "المنصات",
          "السعر / الرخصة",
          "الفرق"
        ],
        rows: [
          {
            "التطبيق": "[opcode](/ar/power-local-llm/opcode-review)",
            "المنصات": "Mac وLinux",
            "السعر / الرخصة": "مجاني / AGPL-3.0",
            "الفرق": "واجهة سطح مكتب لـ Claude Code فقط"
          },
          {
            "التطبيق": "[T3 Code](/ar/power-local-llm/t3-code-review)",
            "المنصات": "حاسوب وويب وهاتف",
            "السعر / الرخصة": "مجاني / MIT",
            "الفرق": "واجهة بسيطة لوكلائك"
          },
          {
            "التطبيق": "[Emdash](/ar/power-local-llm/emdash-review)",
            "المنصات": "Mac وWindows وLinux",
            "السعر / الرخصة": "مجاني / Apache-2.0",
            "الفرق": "وكلاء متوازون في git worktree"
          }
        ],
        note: "اشتراكات النماذج منفصلة في جميعها."
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل هو من Anthropic؟",
            a: "لا. يذكر المستودع أنه غير تابع لها."
          },
          {
            q: "هل هو مفتوح المصدر؟",
            a: "رخصته تتيح الاطلاع على المصدر: الاستخدام الداخلي والمهني مسموح دون المنتجات المنافسة. وتبقى الإصدارات قبل 28 يوليو 2026 برخصة MIT."
          },
          {
            q: "هل يعمل دون اشتراك نموذج مدفوع؟",
            a: "يقول المؤلف إن خططاً مجانية خارجية تعمل عبر موجّهه؛ ولها حدودها، ومزوّد بلا مفتاح يسجّل الأوامر للتدريب."
          },
          {
            q: "هل يمكن استخدامه من الهاتف؟",
            a: "نعم عبر Tailscale على شبكتك. ويذكر المشروع أنه لا ينشر المنفذ على الإنترنت العام بهذا الإعداد."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: "CCC وسيلة مجانية نشطة التطوير لمتابعة عدة وكلاء برمجة من مكان واحد، وتوثيقه صريح بشأن المخاطر. وهي قائمة: لا حسابات، ووكلاء يتجاوزون الأذونات، وأطراف خارجية عبر الإضافات والمزوّدين المجانيين. يناسب مطوراً على جهازه يقرأ السياسة، ولا يناسب الخوادم المشتركة أو المكشوفة."
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[موقع CCC](https://ccc.amirfish.ai): الميزات والتنزيلات، قُرئ في 25 ديسمبر 2026.",
          "[المستودع وREADME](https://github.com/amirfish1/ccc) و[الإصدارات](https://github.com/amirfish1/ccc/releases)، قُرئت في 25 ديسمبر 2026.",
          "[سياسة الأمان](https://github.com/amirfish1/ccc/blob/main/SECURITY.md) و[الرخصة](https://github.com/amirfish1/ccc/blob/main/LICENSE)، قُرئتا في 25 ديسمبر 2026.",
          "وثائق [القياس](https://github.com/amirfish1/ccc/blob/main/docs/telemetry.md) و[النماذج المجانية](https://github.com/amirfish1/ccc/blob/main/docs/free-models.md) و[الوصول من الهاتف](https://github.com/amirfish1/ccc/blob/main/docs/phone-access.md)، قُرئت في 25 ديسمبر 2026."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[مراجعة opcode](/ar/power-local-llm/opcode-review): واجهة لـ Claude Code.",
          "[مراجعة T3 Code](/ar/power-local-llm/t3-code-review): واجهة لوكلاء البرمجة.",
          "[مراجعة Emdash](/ar/power-local-llm/emdash-review): وكلاء متوازون.",
          "[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory): جميع أدوات الذكاء المحلي."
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
    title: "Claude Command Center 리뷰: 13개 에이전트 한눈에",
    seoTitle: "Claude Command Center 리뷰: 13개 에이전트",
    intro: "[Claude Command Center](https://ccc.amirfish.ai)(CCC)는 Claude Code, Codex 등 코딩 에이전트 세션을 목록으로 보고 시작하고 조작하는, 내 컴퓨터의 대시보드입니다. 제어 계층일 뿐이며 실제 작업은 에이전트와 그 모델(대부분 클라우드)이 합니다.",
    metaDescription: "Claude Command Center는 Claude Code, Codex 등 코딩 에이전트 세션을 로컬 대시보드에 모으는 무료 도구입니다. 설치, 사양, 안전 점검 정리.",
    twitterDescription: "Claude Command Center 리뷰: 13개 코딩 에이전트를 위한 로컬 대시보드. 설치 단계, 사양, 문제 해결, 안전 확인 사항.",
    audience: "여러 코딩 에이전트를 쓰며 CCC가 무엇을 할 수 있고 무엇을 보내며 비용이 얼마인지 알고 싶은 개발자.",
    readTime: "6분 읽기",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Claude Command Center 리뷰",
    targetKeywords: [
      "Claude Command Center 리뷰",
      "코딩 에이전트 대시보드",
      "Claude Code 대시보드",
      "Claude Command Center 안전",
      "Claude Command Center 설치",
      "멀티 에이전트 IDE"
    ],
    current_models_mentioned: [
      "Claude"
    ],
    current_hardware_mentioned: [
      "Mac",
      "Linux",
      "Windows"
    ],
    leadAnswerBlock: "**개발자에 따르면 Claude Command Center는 Claude Code, Codex를 포함한 13개 코딩 에이전트의 세션을 로컬 대시보드 하나에 모읍니다.** macOS, Linux, Windows용 무료 소스 공개 도구입니다. 보안 정책상 로그인이 없고 권한 확인을 건너뛰는 Claude를 실행하므로 본인 컴퓨터 안에서만 쓰십시오.",
    quickAnswerTop: {
      ko: {
        question: "Claude Command Center는 컴퓨터에 어느 정도까지 접근합니까?",
        answer: "폭넓습니다. 보안 정책에 따르면 로컬 API에 접근하는 누구든 백그라운드 Claude 세션이 파일을 읽고 쓰며 명령을 실행하고 네트워크를 쓰게 할 수 있습니다.",
        bullets: [
          "서버는 기본적으로 본인 컴퓨터에서만 수신합니다.",
          "익명 일일 핑은 끄기 전까지 켜져 있습니다.",
          "7.12.0 버전은 2026년 12월 30일에 나왔습니다.",
          "에이전트가 이미 저장하는 세션 파일을 읽습니다."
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
        label: "Claude Command Center란",
        anchor: "what-is-claude-command-center"
      },
      {
        label: "설치 전 확인",
        anchor: "before-you-install"
      },
      {
        label: "받는 방법",
        anchor: "get-it"
      },
      {
        label: "Claude Command Center 설정 방법",
        anchor: "setup"
      },
      {
        label: "요구 사항과 가격",
        anchor: "requirements"
      },
      {
        label: "로컬 모델 지원",
        anchor: "local-models"
      },
      {
        label: "주요 기능",
        anchor: "key-features"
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
        label: "추천 대상",
        anchor: "who-should-use"
      },
      {
        label: "알아 둘 제한",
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
        label: "총평",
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
            text: "CCC는 여러 코딩 에이전트 세션을 브라우저 한 화면에 모아 지켜보고 지시할 수 있게 합니다."
          },
          {
            type: "plain-terms",
            text: "이미 쓰는 코딩 도우미들의 관제실이며 새로운 도우미나 모델이 아닙니다."
          }
        ],
        items: [
          "유지보수: 7.12.0 버전은 2026년 12월 30일에 출시되었습니다.",
          "가격과 라이선스: FSL-1.1-MIT로 무료이며 판매와 경쟁 서비스는 금지되고 각 버전은 2년 뒤 MIT가 됩니다.",
          "엔진: 개발자는 13개 코딩 에이전트를 안내하며 지원 수준은 다릅니다.",
          "무료 모델: 제3자 무료 요금제를 쓰면 프롬프트와 파일이 전달됩니다.",
          "스크립트·소스 설치에는 Git과 Python 3.9 이상이 필요합니다."
        ],
        callouts: [
          {
            type: "note",
            text: "CCC 사이트, 저장소, 보안 정책, 문서를 근거로 합니다. PromptQuorum은 실행하지 않았으므로 안정성, 속도, 품질은 평가하지 않았습니다."
          }
        ]
      },
      overview: {
        id: "what-is-claude-command-center",
        title: "Claude Command Center란",
        content: [
          "**Claude Command Center는 Amir Fish가 만든 1인용 코딩 에이전트 웹 대시보드입니다.** Python 서버가 내 컴퓨터의 localhost:8090에서 동작하며 각 에이전트가 저장한 상태를 읽어 기존 세션이 이전 없이 표시됩니다.",
          "개발자는 Anthropic과 무관하다고 밝힙니다. 코드는 [amirfish1/ccc](https://github.com/amirfish1/ccc)에 있습니다."
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "설치 전 확인",
        content: "**먼저 [보안 정책](https://github.com/amirfish1/ccc/blob/main/SECURITY.md)을 읽으십시오. 대시보드가 할 수 있는 일을 솔직히 설명합니다.**",
        items: [
          "로그인 없음: 휴대폰 접속용 선택 PIN 외에는 인증이 없으며 포트를 네트워크에 노출하지 말라고 경고합니다.",
          "권한 확인 생략: CCC는 --dangerously-skip-permissions로, 샌드박스 없이 Claude 세션을 시작한다고 명시합니다.",
          "휴대폰 접속: [Tailscale 접속](https://github.com/amirfish1/ccc/blob/main/docs/phone-access.md)을 켜면 제한하거나 PIN을 걸지 않는 한 해당 컴퓨터에 닿는 tailnet 기기가 내 권한으로 명령을 실행할 수 있습니다.",
          "외부 전송: 일일 [익명 핑](https://github.com/amirfish1/ccc/blob/main/docs/telemetry.md)이 기본 켜짐이며 CCC_TELEMETRY_DISABLED=1로 끕니다. [무료 모델 실행](https://github.com/amirfish1/ccc/blob/main/docs/free-models.md)은 프롬프트와 파일 내용을 제공자에게 보냅니다.",
          "대안: Claude Code 데스크톱 GUI [opcode](/ko/power-local-llm/opcode-review), 웹·휴대폰용 [T3 Code](/ko/power-local-llm/t3-code-review), git worktree 병렬 실행 [Emdash](/ko/power-local-llm/emdash-review)."
        ]
      },
      getIt: {
        id: "get-it",
        title: "받는 방법",
        content: [
          "**[ccc.amirfish.ai](https://ccc.amirfish.ai) 또는 [GitHub 저장소](https://github.com/amirfish1/ccc)에서 받습니다.**"
        ],
        columns: [
          "플랫폼",
          "받는 곳"
        ],
        rows: [
          {
            "플랫폼": "macOS 앱",
            "받는 곳": "[DMG, 7.12.0 버전](https://github.com/amirfish1/ccc/releases/download/v7.12.0/ccc-v7.12.0.dmg)"
          },
          {
            "플랫폼": "Homebrew",
            "받는 곳": "brew install amirfish1/tap/ccc"
          },
          {
            "플랫폼": "Linux / macOS",
            "받는 곳": "curl -fsSL https://raw.githubusercontent.com/amirfish1/ccc/main/scripts/install.sh | bash"
          },
          {
            "플랫폼": "Windows",
            "받는 곳": "irm https://raw.githubusercontent.com/amirfish1/ccc/main/scripts/install.ps1 | iex"
          },
          {
            "플랫폼": "공식 사이트",
            "받는 곳": "[ccc.amirfish.ai](https://ccc.amirfish.ai)"
          },
          {
            "플랫폼": "소스 코드",
            "받는 곳": "[github.com/amirfish1/ccc](https://github.com/amirfish1/ccc)"
          }
        ],
        note: "인터넷 스크립트를 셸에 바로 넘기면 즉시 실행됩니다. 먼저 읽어 보십시오. 웹사이트에서 개인정보 처리방침 페이지는 찾지 못했습니다."
      },
      setup: {
        id: "setup",
        title: "Claude Command Center 설정 방법",
        content: [
          "**에이전트 CLI를 먼저 설치한 뒤 CCC를 설치합니다.**"
        ],
        numberedItems: [
          "지원 에이전트(Claude Code나 Codex 등) 하나 이상과 Git, Python 3.9 이상을 준비합니다.",
          "macOS: DMG를 받아 `CCC.app`을 응용 프로그램으로 옮기거나 `brew install amirfish1/tap/ccc`.",
          "Linux나 WSL2: 설치 스크립트를 읽은 뒤 사용합니다. Windows: 저장소를 복제하고 `.\\run.ps1`.",
          "`http://localhost:8090`을 열고 저장소를 선택합니다.",
          "익명 핑(`CCC_TELEMETRY_DISABLED=1`) 여부를 정하고, 보안 정책을 읽기 전까지 휴대전화 접속은 꺼 둡니다."
        ]
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "요구 사항과 가격",
        content: [
          "**지원되는 코딩 에이전트가 하나 이상 필요하며 유료 모델 요금은 해당 제공자가 청구합니다.**"
        ],
        columns: [
          "항목",
          "출처 내용"
        ],
        rows: [
          {
            "항목": "운영체제",
            "출처 내용": "macOS, Linux, Windows"
          },
          {
            "항목": "소프트웨어",
            "출처 내용": "Git, Python 3.9 이상, gh 선택"
          },
          {
            "항목": "가격",
            "출처 내용": "무료, 유료 요금제 확인 안 됨"
          },
          {
            "항목": "Windows 제한",
            "출처 내용": "포그라운드 실행, 일부 기능 숨김"
          },
          {
            "항목": "모델",
            "출처 내용": "에이전트의 모델 또는 제3자 무료 요금제"
          }
        ],
        note: "Windows와 Linux 세부 사항은 [설치 가이드](https://github.com/amirfish1/ccc/blob/main/docs/install.md)에 있습니다."
      },
      localModels: {
        id: "local-models",
        title: "로컬 모델 지원",
        content: [
          "**CCC는 모델을 직접 실행하지 않으며 모델은 에이전트가 가져옵니다.**"
        ],
        items: [
          "클라우드 모델은 사용하는 에이전트 도구의 것이며 해당 업체가 요금을 청구합니다.",
          "무료 모델 라우터는 11434 포트의 Ollama처럼 이미 운영 중인 게이트웨이도 쓸 수 있습니다.",
          "무료 외부 요금제에는 프롬프트와 파일이 전달됩니다."
        ]
      },
      features: {
        id: "key-features",
        title: "주요 기능",
        content: [
          "**개발자가 설명하는 주요 기능입니다.**"
        ],
        items: [
          "Claude Code, Codex, Cursor, OpenCode, Gemini CLI 등을 한 목록에 표시하며 에이전트별 제한은 [엔진 표](https://github.com/amirfish1/ccc/blob/main/docs/engine-support.md)에 있습니다.",
          "다음 단계 버튼, 나란히 보는 미리보기, 지난 세션 검색.",
          "버그·작업 대기열과 기본 꺼짐인 On-call 미리보기.",
          "로컬 무료 모델 라우터. Ollama 포트 등 이미 쓰는 게이트웨이도 활용할 수 있습니다."
        ]
      },
      usage: {
        id: "usage",
        title: "사용 예시",
        content: [
          "**주요 쓰임:**"
        ],
        items: [
          "**여러 에이전트 보기:** 지난 세션 검색이 되는 세션 목록.",
          "**세션 조작:** 후속 지시를 보내거나 다음 단계 버튼을 사용합니다.",
          "**휴대전화:** Tailscale로 내 tailnet에서 접속합니다.",
          "**깔끔한 삭제:** `ccc installed`로 추가 항목을 보고 `ccc uninstall`로 제거합니다."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "흔한 실수",
        content: [
          "**보안 정책과 설치 안내 기준:**"
        ],
        items: [
          "**포트 노출.** LAN이나 인터넷에 열지 마십시오. 접근한 사람은 내 권한으로 명령을 실행할 수 있습니다.",
          "**Homebrew가 탭을 거부.** 전체 이름 `amirfish1/tap/ccc`를 사용합니다.",
          "**Windows에서 worker 사용 불가.** Unix 소켓이 없는 Python은 건너뜁니다. 필요하면 WSL2를 씁니다.",
          "**macOS 앱 설치 실패.** 로그와 Retry, Open Log, Quit이 표시됩니다."
        ]
      },
      privacy: {
        id: "privacy",
        title: "데이터 흐름과 개인정보",
        content: [
          "**대시보드는 개발자 서버에 있지 않지만, 제어되는 에이전트는 각 제공자와 통신합니다.** 세션 기록은 로컬 파일에 남습니다. 정책에 따르면 CCC의 상태 파일은 암호화되지 않은 평문입니다.",
          "[원격 측정 문서](https://github.com/amirfish1/ccc/blob/main/docs/telemetry.md)에 따르면 핑에는 버전, 플랫폼, 설치 기간 구간만 담기고 식별자는 없으며 수신 서비스는 국가와 지역을 저장합니다. 웹사이트는 별도 분석을 씁니다."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "추천 대상",
        items: [
          "**여러 에이전트 세션을 동시에 다루는 개발자**로 명령 실행 권한을 받아들일 수 있는 분.",
          "**개인 컴퓨터에서 쓰고** 보안 정책을 먼저 읽는 분.",
          "**공유 서버나 계정 관리가 필요한 팀**은 다른 선택이 낫습니다."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "알아 둘 제한",
        items: [
          "**잦은 릴리스.** 며칠마다 새 버전이 나오므로 업데이트 전에 변경 기록을 확인하십시오.",
          "**다른 도구에 대한 주장.** 사이트의 비교는 개발자의 설명입니다.",
          "**개발자 위치.** 회사, 주소, 사업자 정보를 찾지 못했습니다.",
          "**Windows.** 포그라운드에서 실행되며 네이티브 서비스 설치는 구현되지 않았습니다."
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
          "차이"
        ],
        rows: [
          {
            "앱": "[opcode](/ko/power-local-llm/opcode-review)",
            "플랫폼": "Mac, Linux",
            "가격 / 라이선스": "무료 / AGPL-3.0",
            "차이": "Claude Code 전용 데스크톱 GUI"
          },
          {
            "앱": "[T3 Code](/ko/power-local-llm/t3-code-review)",
            "플랫폼": "데스크톱, 웹, 휴대폰",
            "가격 / 라이선스": "무료 / MIT",
            "차이": "에이전트용 간결한 화면"
          },
          {
            "앱": "[Emdash](/ko/power-local-llm/emdash-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / Apache-2.0",
            "차이": "git worktree 병렬 에이전트"
          }
        ],
        note: "모델 구독은 모두 별도입니다."
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "Anthropic에서 만들었습니까?",
            a: "아닙니다. 저장소는 Anthropic과 무관하다고 밝힙니다."
          },
          {
            q: "오픈 소스입니까?",
            a: "소스 공개형 라이선스로 내부·업무 사용은 허용하고 경쟁 제품은 금지합니다. 2026년 7월 28일 이전 버전은 MIT로 남습니다."
          },
          {
            q: "유료 모델 요금제 없이 쓸 수 있습니까?",
            a: "개발자에 따르면 라우터로 제3자 무료 요금제를 쓸 수 있습니다. 각자 제한이 있고 키가 필요 없는 제공자는 프롬프트를 학습용으로 기록합니다."
          },
          {
            q: "휴대폰에서 쓸 수 있습니까?",
            a: "네, 본인 네트워크의 Tailscale을 통해 가능합니다. 이 설정에서는 포트를 공개 인터넷에 내놓지 않는다고 설명합니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "총평",
        content: "CCC는 여러 코딩 에이전트를 한곳에서 지켜보는 무료이며 활발히 개발되는 도구이고, 문서가 위험을 솔직하게 밝힙니다. 계정 없음, 권한 확인을 건너뛰는 에이전트, 확장 기능과 무료 제공자를 통한 제3자 개입은 남는 위험입니다. 개인 컴퓨터에서 정책을 읽고 쓰는 개발자에게 맞고 공유되거나 노출된 서버에는 맞지 않습니다."
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[CCC 사이트](https://ccc.amirfish.ai): 기능과 다운로드, 2026년 12월 25일 확인.",
          "[저장소와 README](https://github.com/amirfish1/ccc), [릴리스](https://github.com/amirfish1/ccc/releases), 2026년 12월 25일 확인.",
          "[보안 정책](https://github.com/amirfish1/ccc/blob/main/SECURITY.md)과 [라이선스](https://github.com/amirfish1/ccc/blob/main/LICENSE), 2026년 12월 25일 확인.",
          "[원격 측정](https://github.com/amirfish1/ccc/blob/main/docs/telemetry.md), [무료 모델](https://github.com/amirfish1/ccc/blob/main/docs/free-models.md), [휴대폰 접속](https://github.com/amirfish1/ccc/blob/main/docs/phone-access.md) 문서, 2026년 12월 25일 확인."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "함께 읽기",
        items: [
          "[opcode 리뷰](/ko/power-local-llm/opcode-review): Claude Code 데스크톱 GUI.",
          "[T3 Code 리뷰](/ko/power-local-llm/t3-code-review): 에이전트용 화면.",
          "[Emdash 리뷰](/ko/power-local-llm/emdash-review): 병렬 코딩 에이전트.",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory): 로컬 AI 도구 전체."
        ]
      }
    }
  }
}
