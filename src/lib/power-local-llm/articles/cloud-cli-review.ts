// CloudCLI (aka Claude Code UI) Review: open-source (AGPL-3.0) web and desktop UI for coding agent CLIs; AI angle = no model of its own
// Slug: cloud-cli-review
// Facts read 2026-12-25 from cloudcli.ai (download, open-source, privacy, terms, docs) and github.com/siteboon/claudecodeui (README, server/index.ts,
// .env.example, electron/localServer.js, releases, advisories). Fact file: docs/name-search-facts/cloud-cli.md. Not hands-on tested.
// Version 1.37.14 (2026-12-21); last upstream update 2026-12-22 -> stale-project warning OFF. HQ NL (privacy policy, terms). No founder badge.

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
    heroImage: "/images/cloud-cli-review-hero-en.webp",
    title: "CloudCLI Review: Run Claude Code From Browser or Phone",
    seoTitle: "CloudCLI Review: Run Claude Code From Browser or Phone",
    originalSource: "https://cloudcli.ai",
    nugget: {
      angle: "Claude Code from browser or phone",
      fact: "Per the README, CloudCLI shows Claude Code, Codex and Cursor CLI sessions, including ones started in the CLI, in a browser on desktop or phone; the self-hosted interface is free under AGPL-3.0-or-later.",
      sourceUrl: "https://github.com/siteboon/claudecodeui#readme",
      readDate: "2027-01-01"
    },
    intro: "CloudCLI, also known as Claude Code UI, is an open-source web and desktop interface for coding agent CLIs such as Claude Code, Codex and Cursor CLI, published by [Siteboon AI B.V.](https://cloudcli.ai/privacy) in the Netherlands. This review uses the official website, documentation and source code.",
    metaDescription: "CloudCLI review: use Claude Code, Codex and Cursor CLI sessions in a browser or on your phone. Free to self-host; setup, network settings and limits.",
    twitterDescription: "CloudCLI review: use Claude Code, Codex and Cursor CLI sessions in a browser or on your phone. Free to self-host; setup, network settings and limits.",
    audience: "Developers who use Claude Code, Codex, Cursor CLI or OpenCode and want a browser or desktop interface, and need to know what is reachable on their network.",
    readTime: "5 min read",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "CloudCLI review",
    targetKeywords: [
      "cloudcli review",
      "claude code ui",
      "cloudcli",
      "claude code web ui",
      "cloudcli self hosted",
      "claude code on phone"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Apple Silicon"
    ],
    leadAnswerBlock: "**CloudCLI puts your Claude Code, Codex and Cursor CLI sessions in a browser, on your computer or your phone, including sessions you started in the terminal.** **The self-hosted interface is free and open source, and uses your own agent accounts.**",
    quickAnswerTop: {
      en: {
        question: "Can I use Claude Code from my phone with CloudCLI?",
        answer: "Yes. Run the server on your computer and open it in the phone’s browser on the same network. The npm server listens on all interfaces by default (HOST 0.0.0.0), so set HOST=127.0.0.1 if only your computer should reach it; the Desktop app binds to 127.0.0.1 unless you turn network access on.",
        bullets: [
          "Set HOST=127.0.0.1 to limit the npm server to your computer.",
          "The first visit to a new install creates its only account.",
          "The server itself speaks plain HTTP."
        ],
        updatedDate: "2027-01-01"
      }
    },
    toc: [
      {
        label: "Quick Answer",
        anchor: "quick-answer"
      },
      {
        label: "Before You Install",
        anchor: "before-you-install"
      },
      {
        label: "Get CloudCLI",
        anchor: "get-it"
      },
      {
        label: "At a Glance",
        anchor: "at-a-glance"
      },
      {
        label: "What CloudCLI Does",
        anchor: "what-is-cloud-cli"
      },
      {
        label: "How to Set Up CloudCLI",
        anchor: "setup"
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
        label: "Network, Login and Data",
        anchor: "network-and-data"
      },
      {
        label: "Common Mistakes",
        anchor: "common-mistakes"
      },
      {
        label: "What to Weigh",
        anchor: "who-should-not-use"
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
            text: "CloudCLI is a web and desktop interface that manages coding agent sessions, files, Git and a terminal on the machine where it runs."
          },
          {
            type: "plain-terms",
            text: "You install the agent you want to use, sign in with your own subscription or API key, and control it from a browser or the desktop app instead of a terminal."
          }
        ],
        items: [
          "Agents: Claude Code, Cursor CLI, Codex and OpenCode; the current README also lists Antigravity, added to the code on 30 December 2026. Each sends prompts to the provider it is configured for.",
          "Version 1.37.15 was released on 27 December 2026; the latest code change is from 30 December 2026.",
          "The self-hosted interface is licensed AGPL-3.0-or-later and free; the hosted CloudCLI Cloud starts at €7 per month, per the vendor.",
          "Maker: Siteboon AI B.V., Hilversum, the Netherlands."
        ],
        callouts: [
          {
            type: "note",
            text: "Sources were read on 25 December 2026 and 1 January 2027. PromptQuorum has not installed, run or tested CloudCLI."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Before You Install CloudCLI",
        content: "**Decide who should be able to reach the server before you start it.**",
        items: [
          "`npx @cloudcli-ai/cloudcli` prints a localhost address, but the default bind address is every interface; details are under Network, Login and Data.",
          "Known limit: the desktop installers are older than the npm release, and the Mac installer is for Apple Silicon only.",
          "Be careful: anyone who signs in gets a shell on your machine as the user who started CloudCLI.",
          "Runs started through the REST API do not wait for approval: per the README they use `bypassPermissions` unless the request sets another mode.",
          "Alternatives: [opcode](/power-local-llm/opcode-review), [T3 Code](/power-local-llm/t3-code-review), [Orca](/power-local-llm/orca-review) or [Emdash](/power-local-llm/emdash-review)."
        ],
        note: "Read on 1 January 2027."
      },
      getIt: {
        id: "get-it",
        title: "Get CloudCLI",
        content: [
          "**Pick the desktop app for a double-click install, or run the server with one npm command (Node.js 22 or higher).** The coding agent you want to use is installed separately."
        ],
        columns: [
          "Option",
          "Where to get it"
        ],
        rows: [
          {
            Option: "macOS desktop app",
            "Where to get it": "[cloudcli.ai/download/macos](https://cloudcli.ai/download/macos) (DMG, Apple Silicon)"
          },
          {
            Option: "Windows desktop app",
            "Where to get it": "[cloudcli.ai/download/windows](https://cloudcli.ai/download/windows) (EXE, x64)"
          },
          {
            Option: "Linux desktop app",
            "Where to get it": "[GitHub v1.37.9](https://github.com/siteboon/claudecodeui/releases/tag/v1.37.9) (.deb, amd64)"
          },
          {
            Option: "npm (self-hosted)",
            "Where to get it": "`npx @cloudcli-ai/cloudcli`"
          },
          {
            Option: "Docker Sandbox (experimental)",
            "Where to get it": "`npx @cloudcli-ai/cloudcli@latest sandbox ~/my-project`"
          },
          {
            Option: "Website",
            "Where to get it": "[cloudcli.ai](https://cloudcli.ai)"
          },
          {
            Option: "Documentation",
            "Where to get it": "[cloudcli.ai/docs](https://cloudcli.ai/docs)"
          },
          {
            Option: "Source code",
            "Where to get it": "[siteboon/claudecodeui](https://github.com/siteboon/claudecodeui)"
          },
          {
            Option: "README",
            "Where to get it": "[README](https://github.com/siteboon/claudecodeui#readme)"
          },
          {
            Option: "Privacy policy",
            "Where to get it": "[cloudcli.ai/privacy](https://cloudcli.ai/privacy)"
          }
        ],
        note: "The desktop downloads pointed to version 1.37.9 of 16 November 2026 when checked on 1 January 2027; release 1.37.15 carries no desktop files."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "At a Glance",
        columns: [
          "Attribute",
          "CloudCLI"
        ],
        rows: [
          {
            Attribute: "Version",
            CloudCLI: "1.37.15 (desktop installers: 1.37.9)"
          },
          {
            Attribute: "Last upstream update",
            CloudCLI: "30 December 2026"
          },
          {
            Attribute: "License",
            CloudCLI: "AGPL-3.0-or-later, with additional terms under Section 7"
          },
          {
            Attribute: "Platforms",
            CloudCLI: "macOS, Windows, Linux; phones through the browser"
          },
          {
            Attribute: "Price",
            CloudCLI: "Self-hosted free; CloudCLI Cloud from €7 per month"
          },
          {
            Attribute: "Models",
            CloudCLI: "None included; bring your own subscription or API key"
          },
          {
            Attribute: "Agent mode",
            CloudCLI: "Yes, through the connected coding agents"
          },
          {
            Attribute: "MCP",
            CloudCLI: "Server management in the interface, per the README"
          },
          {
            Attribute: "Hardware",
            CloudCLI: "Node.js 22 or higher for npm; desktop installers for Apple Silicon Macs and x64 Windows"
          }
        ]
      },
      whatIs: {
        id: "what-is-cloud-cli",
        title: "What CloudCLI Does",
        content: [
          "**CloudCLI gives coding agents a shared interface with chat, a file explorer and editor, Git, a shell terminal and session history.** The documentation says it finds existing sessions in the ~/.claude folder, so work started in the terminal appears in the interface.",
          "The README also describes a plugin system, an opt-in browser tool for agents and an optional TaskMaster AI integration. The website additionally names Gemini CLI, which the README and the installation guide do not list.",
          "The repository contains interface translations in 15 languages, among them German, Spanish, French, Japanese, Korean, Simplified Chinese and Brazilian Portuguese."
        ]
      },
      setup: {
        id: "setup",
        title: "How to Set Up CloudCLI",
        numberedItems: [
          "Install Node.js 22 or higher, then install and sign in to the coding agent you want to use.",
          "Start the server for your computer only: `HOST=127.0.0.1 npx @cloudcli-ai/cloudcli`.",
          "Open `http://localhost:3001`; existing sessions are discovered automatically.",
          "Create the account on the first visit, before anyone else can.",
          "For other devices, start without the HOST setting and put a reverse proxy with HTTPS in front if the server is reachable from the internet."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Local Model Support",
        columns: [
          "Part",
          "What the sources say"
        ],
        rows: [
          {
            Part: "Models",
            "What the sources say": "CloudCLI hosts none; the agent you connect decides which model answers"
          },
          {
            Part: "Claude Code",
            "What the sources say": "Can be pointed to another Anthropic-compatible endpoint; whether a model works depends on the agent"
          },
          {
            Part: "Voice (optional)",
            "What the sources say": "Any OpenAI-compatible audio backend; the README names a local server as one option"
          },
          {
            Part: "Custom models",
            "What the sources say": "The model pickers also show your own custom models"
          }
        ]
      },
      usage: {
        id: "usage",
        title: "Usage Examples",
        items: [
          "**Continue a terminal session.** Sessions from Claude Code’s `~/.claude` folder appear in the interface.",
          "**Steer from the sofa.** Open `[yourip]:3001` on your phone and answer tool approval requests in the chat.",
          "**Review changes.** View, stage and commit in the Git explorer.",
          "**Queue work.** Send the next message while the agent is still working, or schedule one.",
          "**Automate.** Start agent runs from your own tools through `/api/agent` with an API key."
        ]
      },
      privacy: {
        id: "network-and-data",
        title: "Network, Login and Data",
        content: [
          "**Where CloudCLI listens depends on how you start it.** The npm server uses HOST 0.0.0.0 unless you change it, so other devices on the same network can reach the sign-in page; the documentation uses this for phone access. The Desktop app defaults to 127.0.0.1.",
          "Self-hosting is single-user: the first visit creates the only account, and there is no password change or email reset. The documentation advises HTTPS through a reverse proxy when the server is reachable from the internet."
        ],
        items: [
          "Claude Code tools are disabled by default; permissions you enable are written to your ~/.claude settings and also affect the terminal version.",
          "The privacy policy says it does not cover the self-hosted open-source software; it governs the website, cloud service and apps.",
          "The repository lists three critical security advisories published in March 2026 (command injection and remote code execution), marked as patched in versions 1.24.0 and 1.25.0. Run a current version."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        items: [
          "**Leaving HOST at the default on a shared network.** Anyone who can reach the server sees the sign-in page, and a signed-in user gets a shell.",
          "**Forgetting the API permission mode.** API runs bypass approvals unless you set `permissionMode`.",
          "**Switching on “skip permission prompts”.** It runs every tool without asking.",
          "**Installing a private plugin repository without git credentials.** The server cannot answer password prompts, so the install fails."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "What to Weigh",
        items: [
          "**Not a local model runtime.** The documentation says CloudCLI does not sell or host models. Claude Code can be pointed to another Anthropic-compatible endpoint, and whether a given model works depends on the agent.",
          "**Installer signing.** The build settings request Apple notarization for the Mac app; we found no statement on signing of the Windows installer.",
          "**Android app.** The README says the Google Play app works with CloudCLI Cloud and does not connect to a self-hosted server; on a self-hosted setup use the phone’s browser."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "CloudCLI vs. Alternatives",
        content: [
          "These tools also put an interface around coding agents, with different scope."
        ],
        columns: [
          "Tool",
          "Pick it when",
          "Price"
        ],
        rows: [
          {
            Tool: "CloudCLI",
            "Pick it when": "You want a browser interface you can open from other devices",
            Price: "Free self-hosted; paid cloud"
          },
          {
            Tool: "[opcode](/power-local-llm/opcode-review)",
            "Pick it when": "You only need a desktop GUI for Claude Code",
            Price: "Free (open source)"
          },
          {
            Tool: "[T3 Code](/power-local-llm/t3-code-review)",
            "Pick it when": "You want one desktop, web and phone interface for your agents",
            Price: "Free (open source)"
          },
          {
            Tool: "[Orca](/power-local-llm/orca-review)",
            "Pick it when": "You want agents working in parallel git worktrees",
            Price: "Free (open source)"
          },
          {
            Tool: "[Emdash](/power-local-llm/emdash-review)",
            "Pick it when": "You want many agent CLIs in worktrees, also over SSH",
            Price: "Free (open source)"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Is CloudCLI the same as Claude Code UI?",
            a: "Yes. The repository is named claudecodeui and calls the project CloudCLI, also known as Claude Code UI. It is not made by Anthropic."
          },
          {
            q: "Does CloudCLI Cloud include tax?",
            a: "The terms say prices are shown excluding VAT and other taxes unless stated otherwise. Model access from your agent provider is billed separately."
          },
          {
            q: "How do I reset a forgotten password?",
            a: "The documentation says to move the local database file (by default ~/.cloudcli/auth.db) aside and create a new account; app settings stored in it are reset."
          },
          {
            q: "Where do agent prompts go?",
            a: "To the AI provider each agent is configured for, under that provider's terms. CloudCLI is the interface around it."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "CloudCLI suits developers who already pay for a coding agent and want to follow and steer it from a browser, including from a phone on the same network. Set HOST and create the account before anything else, keep the version current, and use HTTPS for remote access. If you want a model that runs on your own hardware, CloudCLI alone does not give you that."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[CloudCLI](https://cloudcli.ai) — website, pricing and open-source pages, read 25 December 2026.",
          "[GitHub](https://github.com/siteboon/claudecodeui) — README, license and repository data.",
          "[server/index.ts](https://github.com/siteboon/claudecodeui/blob/v1.37.14/server/index.ts) — default bind address.",
          "[electron/localServer.js](https://github.com/siteboon/claudecodeui/blob/main/electron/localServer.js) — bind address of the Desktop app.",
          "[Releases](https://github.com/siteboon/claudecodeui/releases) — versions and desktop files.",
          "[Security advisories](https://github.com/siteboon/claudecodeui/security/advisories) — published advisories and patched versions.",
          "[Docs: remote server](https://cloudcli.ai/docs/installation/remote-server) — HTTP, reverse proxy and shell access.",
          "[Docs: login and accounts](https://cloudcli.ai/docs/configuration/login-and-accounts) — single account and password reset.",
          "[Privacy policy](https://cloudcli.ai/privacy) — company and scope.",
          "[Terms](https://cloudcli.ai/terms) — taxes and company.",
          "[README](https://github.com/siteboon/claudecodeui#readme) and [release 1.37.15](https://github.com/siteboon/claudecodeui/releases/tag/v1.37.15), read 1 January 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[opcode Review](/power-local-llm/opcode-review) — a desktop GUI for Claude Code.",
          "[T3 Code Review](/power-local-llm/t3-code-review) — an interface for the agents you already use.",
          "[Orca Review](/power-local-llm/orca-review) — parallel agents in git worktrees.",
          "[Emdash Review](/power-local-llm/emdash-review) — agent CLIs side by side.",
          "[Local AI App Directory](/directory) — more local AI tools."
        ]
      }
    }
  },
  de: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Local AI Agents & Tool Use",
    heroImage: "/images/cloud-cli-review-hero-de.webp",
    title: "CloudCLI Rezension: Claude Code im Browser und am Handy",
    seoTitle: "CloudCLI Rezension: Claude Code im Browser und am Handy",
    intro: "CloudCLI, auch Claude Code UI genannt, ist eine quelloffene Web- und Desktop-Oberfläche für Coding-Agenten-CLIs wie Claude Code, Codex und Cursor CLI, herausgegeben von [Siteboon AI B.V.](https://cloudcli.ai/privacy) in den Niederlanden. Diese Rezension stützt sich auf Website, Dokumentation und Quellcode.",
    metaDescription: "CloudCLI Rezension: Claude Code, Codex und Cursor CLI im Browser oder am Handy nutzen. Selbst gehostet kostenlos; Einrichtung, Netzwerk und Grenzen.",
    twitterDescription: "CloudCLI Rezension: Claude Code, Codex und Cursor CLI im Browser oder am Handy nutzen. Selbst gehostet kostenlos; Einrichtung, Netzwerk und Grenzen.",
    audience: "Entwickler, die Claude Code, Codex, Cursor CLI oder OpenCode nutzen, eine Oberfläche im Browser oder auf dem Desktop möchten und wissen müssen, was im Netzwerk erreichbar ist.",
    readTime: "5 Min. Lesezeit",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "CloudCLI Test",
    targetKeywords: [
      "cloudcli test",
      "claude code ui",
      "cloudcli",
      "claude code weboberfläche",
      "cloudcli selbst hosten",
      "claude code am handy"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Apple Silicon"
    ],
    leadAnswerBlock: "**CloudCLI bringt Ihre Sitzungen mit Claude Code, Codex und Cursor CLI in den Browser am Rechner oder Handy, auch die im Terminal begonnenen.** **Die selbst gehostete Oberfläche ist kostenlos und quelloffen und nutzt Ihre eigenen Agentenkonten.**",
    quickAnswerTop: {
      de: {
        question: "Kann ich Claude Code mit CloudCLI vom Handy aus nutzen?",
        answer: "Ja. Starten Sie den Server auf Ihrem Rechner und öffnen Sie ihn im Handy-Browser im selben Netz. Der npm-Server lauscht standardmäßig auf allen Schnittstellen (HOST 0.0.0.0); setzen Sie HOST=127.0.0.1, wenn nur Ihr Rechner zugreifen soll. Die Desktop-App bindet an 127.0.0.1, solange Sie den Netzwerkzugriff nicht einschalten.",
        bullets: [
          "Mit HOST=127.0.0.1 beschränken Sie den npm-Server auf Ihren Rechner.",
          "Der erste Besuch einer neuen Installation legt ihr einziges Konto an.",
          "Der Server selbst spricht unverschlüsseltes HTTP."
        ],
        updatedDate: "2027-01-01"
      }
    },
    toc: [
      {
        label: "Kurzantwort",
        anchor: "quick-answer"
      },
      {
        label: "Vor der Installation",
        anchor: "before-you-install"
      },
      {
        label: "CloudCLI beziehen",
        anchor: "get-it"
      },
      {
        label: "Auf einen Blick",
        anchor: "at-a-glance"
      },
      {
        label: "Was CloudCLI macht",
        anchor: "what-is-cloud-cli"
      },
      {
        label: "CloudCLI einrichten",
        anchor: "setup"
      },
      {
        label: "Lokale Modelle",
        anchor: "local-models"
      },
      {
        label: "Anwendungsbeispiele",
        anchor: "usage"
      },
      {
        label: "Netzwerk, Anmeldung und Daten",
        anchor: "network-and-data"
      },
      {
        label: "Häufige Fehler",
        anchor: "common-mistakes"
      },
      {
        label: "Was abzuwägen ist",
        anchor: "who-should-not-use"
      },
      {
        label: "Alternativen",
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
        label: "Weiterführende Artikel",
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
            text: "CloudCLI ist eine Web- und Desktop-Oberfläche, die Agentensitzungen, Dateien, Git und ein Terminal auf dem Rechner verwaltet, auf dem sie läuft."
          },
          {
            type: "plain-terms",
            text: "Sie installieren den gewünschten Agenten, melden sich mit eigenem Abo oder API-Schlüssel an und steuern ihn im Browser oder in der Desktop-App statt im Terminal."
          }
        ],
        items: [
          "Agenten: Claude Code, Cursor CLI, Codex und OpenCode; das aktuelle README nennt auch Antigravity, am 30. Dezember 2026 in den Code aufgenommen. Jeder sendet Prompts an den eingestellten Anbieter.",
          "Version 1.37.15 erschien am 27. Dezember 2026; die jüngste Codeänderung stammt vom 30. Dezember 2026.",
          "Die selbst betriebene Oberfläche steht unter AGPL-3.0-or-later und ist kostenlos; die gehostete CloudCLI Cloud beginnt laut Anbieter bei 7 € pro Monat.",
          "Hersteller: Siteboon AI B.V., Hilversum, Niederlande."
        ],
        callouts: [
          {
            type: "note",
            text: "Quellen gelesen am 25. Dezember 2026 und 1. Januar 2027. PromptQuorum hat CloudCLI weder installiert noch ausgeführt oder getestet."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Vor der Installation von CloudCLI",
        content: "**Entscheiden Sie vor dem Start, wer den Server erreichen darf.**",
        items: [
          "`npx @cloudcli-ai/cloudcli` zeigt eine localhost-Adresse an, die Standard-Bindung gilt aber für alle Schnittstellen; Details unter Netzwerk, Anmeldung und Daten.",
          "Bekannte Grenze: Die Desktop-Installer sind älter als die npm-Version, und den Mac-Installer gibt es nur für Apple Silicon.",
          "Vorsicht: Wer sich anmeldet, erhält eine Shell auf Ihrem Rechner mit den Rechten des Benutzers, der CloudCLI gestartet hat.",
          "Über die REST-API gestartete Läufe warten nicht auf Freigabe: Laut README nutzen sie `bypassPermissions`, sofern die Anfrage keinen anderen Modus setzt.",
          "Alternativen: [opcode](/de/power-local-llm/opcode-review), [T3 Code](/de/power-local-llm/t3-code-review), [Orca](/de/power-local-llm/orca-review) oder [Emdash](/de/power-local-llm/emdash-review)."
        ],
        note: "Gelesen am 1. Januar 2027."
      },
      getIt: {
        id: "get-it",
        title: "CloudCLI beziehen",
        content: [
          "**Für die Installation per Doppelklick wählen Sie die Desktop-App, sonst starten Sie den Server mit einem npm-Befehl (Node.js 22 oder höher).** Den gewünschten Coding-Agenten installieren Sie separat."
        ],
        columns: [
          "Option",
          "Bezugsquelle"
        ],
        rows: [
          {
            Option: "Desktop-App für macOS",
            Bezugsquelle: "[cloudcli.ai/download/macos](https://cloudcli.ai/download/macos) (DMG, Apple Silicon)"
          },
          {
            Option: "Desktop-App für Windows",
            Bezugsquelle: "[cloudcli.ai/download/windows](https://cloudcli.ai/download/windows) (EXE, x64)"
          },
          {
            Option: "Desktop-App für Linux",
            Bezugsquelle: "[GitHub v1.37.9](https://github.com/siteboon/claudecodeui/releases/tag/v1.37.9) (.deb, amd64)"
          },
          {
            Option: "npm (selbst betrieben)",
            Bezugsquelle: "`npx @cloudcli-ai/cloudcli`"
          },
          {
            Option: "Docker Sandbox (experimentell)",
            Bezugsquelle: "`npx @cloudcli-ai/cloudcli@latest sandbox ~/my-project`"
          },
          {
            Option: "Website",
            Bezugsquelle: "[cloudcli.ai](https://cloudcli.ai)"
          },
          {
            Option: "Dokumentation",
            Bezugsquelle: "[cloudcli.ai/docs](https://cloudcli.ai/docs)"
          },
          {
            Option: "Quellcode",
            Bezugsquelle: "[siteboon/claudecodeui](https://github.com/siteboon/claudecodeui)"
          },
          {
            Option: "README",
            Bezugsquelle: "[README](https://github.com/siteboon/claudecodeui/blob/main/docs/README.de.md)"
          },
          {
            Option: "Datenschutzerklärung",
            Bezugsquelle: "[cloudcli.ai/privacy](https://cloudcli.ai/privacy)"
          }
        ],
        note: "Die Desktop-Downloads zeigten bei der Prüfung am 1. Januar 2027 auf Version 1.37.9 vom 16. November 2026; Release 1.37.15 enthält keine Desktop-Dateien."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "Auf einen Blick",
        columns: [
          "Merkmal",
          "CloudCLI"
        ],
        rows: [
          {
            Merkmal: "Version",
            CloudCLI: "1.37.15 (Desktop-Installer: 1.37.9)"
          },
          {
            Merkmal: "Letztes Update des Projekts",
            CloudCLI: "30. Dezember 2026"
          },
          {
            Merkmal: "Lizenz",
            CloudCLI: "AGPL-3.0-or-later mit Zusatzbedingungen nach Abschnitt 7"
          },
          {
            Merkmal: "Plattformen",
            CloudCLI: "macOS, Windows, Linux; Smartphones über den Browser"
          },
          {
            Merkmal: "Preis",
            CloudCLI: "Selbst betrieben kostenlos; CloudCLI Cloud ab 7 € pro Monat"
          },
          {
            Merkmal: "Modelle",
            CloudCLI: "Keine enthalten; eigenes Abo oder API-Schlüssel nötig"
          },
          {
            Merkmal: "Agentenmodus",
            CloudCLI: "Ja, über die angebundenen Coding-Agenten"
          },
          {
            Merkmal: "MCP",
            CloudCLI: "Serververwaltung in der Oberfläche, laut README"
          },
          {
            Merkmal: "Hardware",
            CloudCLI: "Node.js 22 oder höher für npm; Desktop-Installer für Macs mit Apple Silicon und Windows x64"
          }
        ]
      },
      whatIs: {
        id: "what-is-cloud-cli",
        title: "Was CloudCLI macht",
        content: [
          "**CloudCLI gibt Coding-Agenten eine gemeinsame Oberfläche mit Chat, Dateiexplorer und Editor, Git, Terminal und Sitzungsverlauf.** Laut Dokumentation findet die App vorhandene Sitzungen im Ordner ~/.claude, sodass im Terminal begonnene Arbeit in der Oberfläche erscheint.",
          "Das README beschreibt außerdem ein Plugin-System, ein optional aktivierbares Browser-Werkzeug für Agenten und eine freiwillige TaskMaster-AI-Anbindung. Die Website nennt zusätzlich Gemini CLI, das README und Installationsanleitung nicht aufführen.",
          "Das Repository enthält Übersetzungen der Oberfläche in 15 Sprachen, darunter Deutsch, Spanisch, Französisch, Japanisch, Koreanisch, vereinfachtes Chinesisch und brasilianisches Portugiesisch."
        ]
      },
      setup: {
        id: "setup",
        title: "CloudCLI einrichten",
        numberedItems: [
          "Node.js 22 oder höher installieren, dann den gewünschten Coding-Agenten installieren und anmelden.",
          "Den Server nur für den eigenen Rechner starten: `HOST=127.0.0.1 npx @cloudcli-ai/cloudcli`.",
          "`http://localhost:3001` öffnen; vorhandene Sitzungen werden automatisch gefunden.",
          "Beim ersten Besuch das Konto anlegen, bevor es jemand anderes tut.",
          "Für andere Geräte ohne HOST-Einstellung starten und bei Erreichbarkeit aus dem Internet einen Reverse Proxy mit HTTPS vorschalten."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Lokale Modelle",
        columns: [
          "Teil",
          "Was die Quellen sagen"
        ],
        rows: [
          {
            Teil: "Modelle",
            "Was die Quellen sagen": "CloudCLI hostet keine; der verbundene Agent bestimmt, welches Modell antwortet"
          },
          {
            Teil: "Claude Code",
            "Was die Quellen sagen": "Lässt sich auf einen anderen Anthropic-kompatiblen Endpunkt richten; ob ein Modell funktioniert, hängt vom Agenten ab"
          },
          {
            Teil: "Sprache (optional)",
            "Was die Quellen sagen": "Jedes OpenAI-kompatible Audio-Backend; das README nennt auch einen lokalen Server"
          },
          {
            Teil: "Eigene Modelle",
            "Was die Quellen sagen": "Die Modellauswahl zeigt auch eigene Modelle"
          }
        ]
      },
      usage: {
        id: "usage",
        title: "Anwendungsbeispiele",
        items: [
          "**Terminal-Sitzung fortsetzen.** Sitzungen aus dem Ordner `~/.claude` erscheinen in der Oberfläche.",
          "**Vom Sofa steuern.** `[yourip]:3001` am Handy öffnen und Werkzeugfreigaben im Chat beantworten.",
          "**Änderungen prüfen.** Im Git-Explorer ansehen, vormerken und committen.",
          "**Arbeit einreihen.** Die nächste Nachricht senden, während der Agent noch arbeitet, oder planen.",
          "**Automatisieren.** Läufe per `/api/agent` mit API-Schlüssel aus eigenen Werkzeugen starten."
        ]
      },
      privacy: {
        id: "network-and-data",
        title: "Netzwerk, Anmeldung und Daten",
        content: [
          "**Wo CloudCLI lauscht, hängt von der Startart ab.** Der npm-Server verwendet HOST 0.0.0.0, solange Sie nichts ändern; andere Geräte im selben Netzwerk erreichen damit die Anmeldeseite, was die Dokumentation für den Zugriff per Smartphone nutzt. Die Desktop-App verwendet standardmäßig 127.0.0.1.",
          "Die selbst betriebene Variante ist für einen Benutzer ausgelegt: Der erste Besuch legt das einzige Konto an, ein Passwortwechsel oder eine Rücksetzung per E-Mail ist nicht vorgesehen. Ist der Server aus dem Internet erreichbar, rät die Dokumentation zu HTTPS über einen Reverse Proxy."
        ],
        items: [
          "Die Werkzeuge von Claude Code sind standardmäßig deaktiviert; freigegebene Berechtigungen werden in Ihre ~/.claude-Einstellungen geschrieben und gelten auch in der Terminal-Version.",
          "Die Datenschutzerklärung erfasst laut eigener Aussage die selbst betriebene Open-Source-Software nicht; sie regelt Website, Cloud-Dienst und Apps.",
          "Das Repository führt drei kritische Sicherheitshinweise vom März 2026 (Befehlsinjektion und Remote-Codeausführung), als behoben markiert in 1.24.0 und 1.25.0. Nutzen Sie eine aktuelle Version."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        items: [
          "**HOST im gemeinsamen Netz auf Standard lassen.** Wer den Server erreicht, sieht die Anmeldeseite, und wer angemeldet ist, erhält eine Shell.",
          "**Den API-Berechtigungsmodus vergessen.** API-Läufe umgehen Freigaben, wenn Sie `permissionMode` nicht setzen.",
          "**Berechtigungsabfragen überspringen.** Dann läuft jedes Werkzeug ohne Rückfrage.",
          "**Private Plugin-Repositories ohne Git-Zugangsdaten installieren.** Der Server kann Passwortabfragen nicht beantworten, die Installation scheitert."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Was abzuwägen ist",
        items: [
          "**Keine Laufzeitumgebung für lokale Modelle.** Laut Dokumentation verkauft und hostet CloudCLI keine Modelle. Claude Code lässt sich auf einen anderen Anthropic-kompatiblen Endpunkt richten; ob ein Modell funktioniert, hängt vom Agenten ab.",
          "**Signatur der Installer.** Die Build-Einstellungen sehen für die Mac-App eine Apple-Notarisierung vor; zur Signatur des Windows-Installers haben wir keine Angabe gefunden.",
          "**Android-App.** Laut README arbeitet die App im Google Play Store mit CloudCLI Cloud und verbindet sich nicht mit einem selbst gehosteten Server; dort nutzen Sie den Handy-Browser."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "CloudCLI im Vergleich zu Alternativen",
        content: [
          "Auch diese Werkzeuge legen eine Oberfläche um Coding-Agenten, mit unterschiedlichem Umfang."
        ],
        columns: [
          "Tool",
          "Sinnvoll, wenn",
          "Preis"
        ],
        rows: [
          {
            Tool: "CloudCLI",
            "Sinnvoll, wenn": "Sie eine Browser-Oberfläche auch von anderen Geräten öffnen möchten",
            Preis: "Selbst betrieben kostenlos; Cloud kostenpflichtig"
          },
          {
            Tool: "[opcode](/de/power-local-llm/opcode-review)",
            "Sinnvoll, wenn": "Sie nur eine Desktop-Oberfläche für Claude Code brauchen",
            Preis: "Kostenlos (Open Source)"
          },
          {
            Tool: "[T3 Code](/de/power-local-llm/t3-code-review)",
            "Sinnvoll, wenn": "Sie eine Oberfläche für Desktop, Web und Smartphone möchten",
            Preis: "Kostenlos (Open Source)"
          },
          {
            Tool: "[Orca](/de/power-local-llm/orca-review)",
            "Sinnvoll, wenn": "Agenten parallel in Git-Worktrees arbeiten sollen",
            Preis: "Kostenlos (Open Source)"
          },
          {
            Tool: "[Emdash](/de/power-local-llm/emdash-review)",
            "Sinnvoll, wenn": "Sie viele Agent-CLIs in Worktrees nutzen, auch per SSH",
            Preis: "Kostenlos (Open Source)"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Häufige Fragen",
        faqs: [
          {
            q: "Ist CloudCLI dasselbe wie Claude Code UI?",
            a: "Ja. Das Repository heißt claudecodeui und nennt das Projekt CloudCLI, auch bekannt als Claude Code UI. Es stammt nicht von Anthropic."
          },
          {
            q: "Ist bei CloudCLI Cloud die Steuer enthalten?",
            a: "Laut den Nutzungsbedingungen verstehen sich die Preise ohne Mehrwertsteuer und andere Steuern, sofern nichts anderes angegeben ist. Den Modellzugang rechnet Ihr Agentenanbieter separat ab."
          },
          {
            q: "Wie setze ich ein vergessenes Passwort zurück?",
            a: "Laut Dokumentation verschieben Sie die lokale Datenbankdatei (standardmäßig ~/.cloudcli/auth.db) und legen ein neues Konto an; die darin gespeicherten Einstellungen werden dabei zurückgesetzt."
          },
          {
            q: "Wohin gehen die Prompts?",
            a: "An den KI-Anbieter, für den der jeweilige Agent eingerichtet ist, zu dessen Bedingungen. CloudCLI ist die Oberfläche darum herum."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: "CloudCLI passt zu Entwicklern, die bereits für einen Coding-Agenten bezahlen und ihn im Browser verfolgen und steuern möchten, auch vom Smartphone im selben Netzwerk. Setzen Sie zuerst HOST und legen Sie das Konto an, halten Sie die Version aktuell und nutzen Sie für den Fernzugriff HTTPS. Ein Modell auf eigener Hardware liefert CloudCLI allein nicht."
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[CloudCLI](https://cloudcli.ai) — Website, Preise und Open-Source-Seite, gelesen am 25. Dezember 2026.",
          "[GitHub](https://github.com/siteboon/claudecodeui) — README, Lizenz und Repository-Daten.",
          "[server/index.ts](https://github.com/siteboon/claudecodeui/blob/v1.37.14/server/index.ts) — Standard-Bind-Adresse.",
          "[electron/localServer.js](https://github.com/siteboon/claudecodeui/blob/main/electron/localServer.js) — Bind-Adresse der Desktop-App.",
          "[Releases](https://github.com/siteboon/claudecodeui/releases) — Versionen und Desktop-Dateien.",
          "[Security advisories](https://github.com/siteboon/claudecodeui/security/advisories) — veröffentlichte Hinweise und behobene Versionen.",
          "[Docs: remote server](https://cloudcli.ai/docs/installation/remote-server) — HTTP, Reverse Proxy und Shell-Zugriff.",
          "[Docs: login and accounts](https://cloudcli.ai/docs/configuration/login-and-accounts) — Einzelkonto und Passwort-Rücksetzung.",
          "[Privacy policy](https://cloudcli.ai/privacy) — Unternehmen und Geltungsbereich.",
          "[Terms](https://cloudcli.ai/terms) — Steuern und Unternehmen.",
          "[README](https://github.com/siteboon/claudecodeui#readme) und [Release 1.37.15](https://github.com/siteboon/claudecodeui/releases/tag/v1.37.15), gelesen am 1. Januar 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterführende Artikel",
        items: [
          "[opcode im Test](/de/power-local-llm/opcode-review) — eine Desktop-Oberfläche für Claude Code.",
          "[T3 Code im Test](/de/power-local-llm/t3-code-review) — eine Oberfläche für vorhandene Agenten.",
          "[Orca im Test](/de/power-local-llm/orca-review) — parallele Agenten in Git-Worktrees.",
          "[Emdash im Test](/de/power-local-llm/emdash-review) — Agent-CLIs nebeneinander.",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — weitere Werkzeuge für lokale KI."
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
    heroImage: "/images/cloud-cli-review-hero-es.webp",
    title: "Reseña de CloudCLI: Claude Code en navegador y móvil",
    seoTitle: "Reseña de CloudCLI: Claude Code en navegador y móvil",
    intro: "CloudCLI, también llamado Claude Code UI, es una interfaz web y de escritorio de código abierto para CLI de agentes de programación como Claude Code, Codex y Cursor CLI, publicada por [Siteboon AI B.V.](https://cloudcli.ai/privacy) en los Países Bajos. Esta reseña se basa en el sitio oficial, la documentación y el código fuente.",
    metaDescription: "Reseña de CloudCLI: usa Claude Code, Codex y Cursor CLI desde el navegador o el móvil. Gratis si lo alojas tú, con instalación, red y límites.",
    twitterDescription: "Reseña de CloudCLI: usa Claude Code, Codex y Cursor CLI desde el navegador o el móvil. Gratis si lo alojas tú, con instalación, red y límites.",
    audience: "Desarrolladores que usan Claude Code, Codex, Cursor CLI u OpenCode, quieren una interfaz en el navegador o el escritorio y necesitan saber qué queda accesible en su red.",
    readTime: "5 min de lectura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "CloudCLI análisis",
    targetKeywords: [
      "cloudcli análisis",
      "claude code ui",
      "cloudcli",
      "interfaz web claude code",
      "cloudcli autoalojado",
      "claude code en el móvil"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Apple Silicon"
    ],
    leadAnswerBlock: "**CloudCLI muestra tus sesiones de Claude Code, Codex y Cursor CLI en el navegador del ordenador o del móvil, incluidas las que empezaste en la terminal.** **La interfaz autoalojada es gratuita, de código abierto y usa tus propias cuentas de agentes.**",
    quickAnswerTop: {
      es: {
        question: "¿Puedo usar Claude Code desde el móvil con CloudCLI?",
        answer: "Sí. Arranca el servidor en tu ordenador y ábrelo en el navegador del móvil en la misma red. El servidor npm escucha por defecto en todas las interfaces (HOST 0.0.0.0); define HOST=127.0.0.1 si solo debe acceder tu ordenador. La app de escritorio se limita a 127.0.0.1 salvo que actives el acceso por red.",
        bullets: [
          "Define HOST=127.0.0.1 para limitar el servidor npm a tu equipo.",
          "La primera visita a una instalación nueva crea su única cuenta.",
          "El servidor en sí usa HTTP sin cifrar."
        ],
        updatedDate: "2027-01-01"
      }
    },
    toc: [
      {
        label: "Respuesta rápida",
        anchor: "quick-answer"
      },
      {
        label: "Antes de instalar",
        anchor: "before-you-install"
      },
      {
        label: "Cómo conseguir CloudCLI",
        anchor: "get-it"
      },
      {
        label: "De un vistazo",
        anchor: "at-a-glance"
      },
      {
        label: "Qué hace CloudCLI",
        anchor: "what-is-cloud-cli"
      },
      {
        label: "Cómo instalar CloudCLI",
        anchor: "setup"
      },
      {
        label: "Modelos locales compatibles",
        anchor: "local-models"
      },
      {
        label: "Ejemplos de uso",
        anchor: "usage"
      },
      {
        label: "Red, acceso y datos",
        anchor: "network-and-data"
      },
      {
        label: "Errores frecuentes",
        anchor: "common-mistakes"
      },
      {
        label: "Qué sopesar",
        anchor: "who-should-not-use"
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
            text: "CloudCLI es una interfaz web y de escritorio que gestiona sesiones de agentes, archivos, Git y una terminal en el equipo donde se ejecuta."
          },
          {
            type: "plain-terms",
            text: "Instalas el agente que quieras, inicias sesión con tu suscripción o clave de API y lo controlas desde el navegador o la app en lugar de la terminal."
          }
        ],
        items: [
          "Agentes: Claude Code, Cursor CLI, Codex y OpenCode; el README actual cita también Antigravity, añadido al código el 30 de diciembre de 2026. Cada uno envía los prompts a su proveedor configurado.",
          "La versión 1.37.15 se publicó el 27 de diciembre de 2026; el último cambio de código es del 30 de diciembre de 2026.",
          "La interfaz autoalojada tiene licencia AGPL-3.0-or-later y es gratuita; CloudCLI Cloud, alojada, parte de 7 € al mes según el proveedor.",
          "Fabricante: Siteboon AI B.V., Hilversum, Países Bajos."
        ],
        callouts: [
          {
            type: "note",
            text: "Fuentes leídas el 25 de diciembre de 2026 y el 1 de enero de 2027. PromptQuorum no ha instalado, ejecutado ni probado CloudCLI."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar CloudCLI",
        content: "**Decide quién debe poder llegar al servidor antes de arrancarlo.**",
        items: [
          "`npx @cloudcli-ai/cloudcli` muestra una dirección localhost, pero por defecto escucha en todas las interfaces; detalles en Red, acceso y datos.",
          "Límite conocido: los instaladores de escritorio son más antiguos que la versión de npm, y el de Mac es solo para Apple Silicon.",
          "Precaución: quien inicia sesión obtiene una shell en tu equipo con el usuario que arrancó CloudCLI.",
          "Las ejecuciones lanzadas por la API REST no esperan aprobación: según el README usan `bypassPermissions` salvo que la petición fije otro modo.",
          "Alternativas: [opcode](/es/power-local-llm/opcode-review), [T3 Code](/es/power-local-llm/t3-code-review), [Orca](/es/power-local-llm/orca-review) o [Emdash](/es/power-local-llm/emdash-review)."
        ],
        note: "Leído el 1 de enero de 2027."
      },
      getIt: {
        id: "get-it",
        title: "Cómo conseguir CloudCLI",
        content: [
          "**Elige la app de escritorio para instalar con doble clic o ejecuta el servidor con un solo comando npm (Node.js 22 o superior).** El agente de programación se instala aparte."
        ],
        columns: [
          "Opción",
          "Dónde obtenerlo"
        ],
        rows: [
          {
            "Opción": "App de escritorio para macOS",
            "Dónde obtenerlo": "[cloudcli.ai/download/macos](https://cloudcli.ai/download/macos) (DMG, Apple Silicon)"
          },
          {
            "Opción": "App de escritorio para Windows",
            "Dónde obtenerlo": "[cloudcli.ai/download/windows](https://cloudcli.ai/download/windows) (EXE, x64)"
          },
          {
            "Opción": "App de escritorio para Linux",
            "Dónde obtenerlo": "[GitHub v1.37.9](https://github.com/siteboon/claudecodeui/releases/tag/v1.37.9) (.deb, amd64)"
          },
          {
            "Opción": "npm (autoalojado)",
            "Dónde obtenerlo": "`npx @cloudcli-ai/cloudcli`"
          },
          {
            "Opción": "Docker Sandbox (experimental)",
            "Dónde obtenerlo": "`npx @cloudcli-ai/cloudcli@latest sandbox ~/my-project`"
          },
          {
            "Opción": "Sitio web",
            "Dónde obtenerlo": "[cloudcli.ai](https://cloudcli.ai)"
          },
          {
            "Opción": "Documentación",
            "Dónde obtenerlo": "[cloudcli.ai/docs](https://cloudcli.ai/docs)"
          },
          {
            "Opción": "Código fuente",
            "Dónde obtenerlo": "[siteboon/claudecodeui](https://github.com/siteboon/claudecodeui)"
          },
          {
            "Opción": "README",
            "Dónde obtenerlo": "[README](https://github.com/siteboon/claudecodeui#readme)"
          },
          {
            "Opción": "Política de privacidad",
            "Dónde obtenerlo": "[cloudcli.ai/privacy](https://cloudcli.ai/privacy)"
          }
        ],
        note: "Al comprobarlo el 1 de enero de 2027, las descargas de escritorio apuntaban a la versión 1.37.9 del 16 de noviembre de 2026; la versión 1.37.15 no incluye archivos de escritorio."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "De un vistazo",
        columns: [
          "Característica",
          "CloudCLI"
        ],
        rows: [
          {
            "Característica": "Versión",
            CloudCLI: "1.37.15 (instaladores de escritorio: 1.37.9)"
          },
          {
            "Característica": "Última actualización del proyecto",
            CloudCLI: "30 de diciembre de 2026"
          },
          {
            "Característica": "Licencia",
            CloudCLI: "AGPL-3.0-or-later, con términos adicionales de la sección 7"
          },
          {
            "Característica": "Plataformas",
            CloudCLI: "macOS, Windows, Linux; móviles mediante el navegador"
          },
          {
            "Característica": "Precio",
            CloudCLI: "Autoalojado gratis; CloudCLI Cloud desde 7 € al mes"
          },
          {
            "Característica": "Modelos",
            CloudCLI: "Ninguno incluido; usas tu suscripción o clave de API"
          },
          {
            "Característica": "Modo agente",
            CloudCLI: "Sí, a través de los agentes conectados"
          },
          {
            "Característica": "MCP",
            CloudCLI: "Gestión de servidores en la interfaz, según el README"
          },
          {
            "Característica": "Hardware",
            CloudCLI: "Node.js 22 o superior para npm; instaladores para Mac con Apple Silicon y Windows x64"
          }
        ]
      },
      whatIs: {
        id: "what-is-cloud-cli",
        title: "Qué hace CloudCLI",
        content: [
          "**CloudCLI ofrece a los agentes de programación una interfaz común con chat, explorador y editor de archivos, Git, terminal e historial de sesiones.** Según la documentación, detecta las sesiones existentes en la carpeta ~/.claude, de modo que el trabajo iniciado en la terminal aparece en la interfaz.",
          "El README describe además un sistema de plugins, una herramienta de navegador para agentes que se activa aparte y una integración opcional con TaskMaster AI. El sitio web menciona también Gemini CLI, que el README y la guía de instalación no incluyen.",
          "El repositorio contiene traducciones de la interfaz a 15 idiomas, entre ellos español, alemán, francés, japonés, coreano, chino simplificado y portugués de Brasil."
        ]
      },
      setup: {
        id: "setup",
        title: "Cómo instalar CloudCLI",
        numberedItems: [
          "Instala Node.js 22 o superior y luego el agente de programación que quieras, e inicia sesión.",
          "Arranca el servidor solo para tu ordenador: `HOST=127.0.0.1 npx @cloudcli-ai/cloudcli`.",
          "Abre `http://localhost:3001`; las sesiones existentes se detectan solas.",
          "Crea la cuenta en la primera visita, antes que nadie.",
          "Para otros dispositivos, arranca sin HOST y pon un proxy inverso con HTTPS si el servidor es accesible desde Internet."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Modelos locales compatibles",
        columns: [
          "Parte",
          "Qué dicen las fuentes"
        ],
        rows: [
          {
            Parte: "Modelos",
            "Qué dicen las fuentes": "CloudCLI no aloja ninguno; el agente conectado decide qué modelo responde"
          },
          {
            Parte: "Claude Code",
            "Qué dicen las fuentes": "Puede apuntar a otro endpoint compatible con Anthropic; que un modelo funcione depende del agente"
          },
          {
            Parte: "Voz (opcional)",
            "Qué dicen las fuentes": "Cualquier backend de audio compatible con OpenAI; el README cita también un servidor local"
          },
          {
            Parte: "Modelos propios",
            "Qué dicen las fuentes": "Los selectores muestran también tus modelos personalizados"
          }
        ]
      },
      usage: {
        id: "usage",
        title: "Ejemplos de uso",
        items: [
          "**Continuar una sesión de terminal.** Las sesiones de la carpeta `~/.claude` aparecen en la interfaz.",
          "**Dirigir desde el sofá.** Abre `[yourip]:3001` en el móvil y responde a las solicitudes de permiso en el chat.",
          "**Revisar cambios.** Ver, preparar y confirmar en el explorador Git.",
          "**Encolar trabajo.** Envía el siguiente mensaje mientras el agente trabaja, o prográmalo.",
          "**Automatizar.** Lanza ejecuciones desde tus herramientas con `/api/agent` y una clave API."
        ]
      },
      privacy: {
        id: "network-and-data",
        title: "Red, acceso y datos",
        content: [
          "**Dónde escucha CloudCLI depende de cómo lo arranques.** El servidor npm usa HOST 0.0.0.0 si no lo cambias, así que otros dispositivos de la misma red llegan a la página de acceso; la documentación lo aprovecha para entrar desde el móvil. La app de escritorio usa 127.0.0.1 por defecto.",
          "El autoalojamiento es monousuario: la primera visita crea la única cuenta y no hay cambio de contraseña ni recuperación por correo. Si el servidor es accesible desde internet, la documentación recomienda HTTPS mediante un proxy inverso."
        ],
        items: [
          "Las herramientas de Claude Code vienen desactivadas; los permisos que actives se escriben en tu configuración ~/.claude y afectan también a la versión de terminal.",
          "La política de privacidad declara que no cubre el software de código abierto autoalojado; regula el sitio web, el servicio en la nube y las apps.",
          "El repositorio enumera tres avisos de seguridad críticos publicados en marzo de 2026 (inyección de comandos y ejecución remota de código), marcados como corregidos en las versiones 1.24.0 y 1.25.0. Usa una versión actual."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores frecuentes",
        items: [
          "**Dejar HOST por defecto en una red compartida.** Quien llegue al servidor ve la página de acceso, y un usuario conectado obtiene una shell.",
          "**Olvidar el modo de permisos de la API.** Las ejecuciones por API se saltan las aprobaciones sin `permissionMode`.",
          "**Activar la omisión de solicitudes de permiso.** Todas las herramientas se ejecutan sin preguntar.",
          "**Instalar un repositorio de plugin privado sin credenciales git.** El servidor no puede responder a peticiones de contraseña y la instalación falla."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Qué sopesar",
        items: [
          "**No es un motor de modelos locales.** La documentación dice que CloudCLI no vende ni aloja modelos. Claude Code puede apuntar a otro endpoint compatible con Anthropic, y que un modelo funcione depende del agente.",
          "**Firma de los instaladores.** La configuración de compilación solicita la notarización de Apple para la app de Mac; no encontramos ninguna indicación sobre la firma del instalador de Windows.",
          "**App de Android.** Según el README, la app de Google Play funciona con CloudCLI Cloud y no se conecta a un servidor autoalojado; en ese caso usa el navegador del móvil."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "CloudCLI frente a las alternativas",
        content: [
          "Estas herramientas también envuelven a los agentes de programación en una interfaz, con distinto alcance."
        ],
        columns: [
          "Herramienta",
          "Elígela si",
          "Precio"
        ],
        rows: [
          {
            Herramienta: "CloudCLI",
            "Elígela si": "Quieres una interfaz de navegador que abrir desde otros dispositivos",
            Precio: "Autoalojado gratis; nube de pago"
          },
          {
            Herramienta: "[opcode](/es/power-local-llm/opcode-review)",
            "Elígela si": "Solo necesitas una interfaz de escritorio para Claude Code",
            Precio: "Gratis (código abierto)"
          },
          {
            Herramienta: "[T3 Code](/es/power-local-llm/t3-code-review)",
            "Elígela si": "Quieres una interfaz de escritorio, web y móvil para tus agentes",
            Precio: "Gratis (código abierto)"
          },
          {
            Herramienta: "[Orca](/es/power-local-llm/orca-review)",
            "Elígela si": "Quieres agentes en paralelo en git worktrees",
            Precio: "Gratis (código abierto)"
          },
          {
            Herramienta: "[Emdash](/es/power-local-llm/emdash-review)",
            "Elígela si": "Quieres muchos CLIs de agentes en worktrees, también por SSH",
            Precio: "Gratis (código abierto)"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿CloudCLI es lo mismo que Claude Code UI?",
            a: "Sí. El repositorio se llama claudecodeui y denomina al proyecto CloudCLI, también conocido como Claude Code UI. No lo desarrolla Anthropic."
          },
          {
            q: "¿El precio de CloudCLI Cloud incluye impuestos?",
            a: "Los términos dicen que los precios se muestran sin IVA ni otros impuestos salvo que se indique lo contrario. El acceso al modelo lo factura aparte el proveedor del agente."
          },
          {
            q: "¿Cómo restablezco una contraseña olvidada?",
            a: "La documentación indica apartar el archivo de base de datos local (por defecto ~/.cloudcli/auth.db) y crear una cuenta nueva; los ajustes guardados en él se reinician."
          },
          {
            q: "¿Adónde van los prompts?",
            a: "Al proveedor de IA que tenga configurado cada agente, según sus condiciones. CloudCLI es la interfaz que lo envuelve."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "CloudCLI encaja con desarrolladores que ya pagan un agente de programación y quieren seguirlo y dirigirlo desde el navegador, también desde un móvil en la misma red. Lo primero: define HOST y crea la cuenta, mantén la versión al día y usa HTTPS para el acceso remoto. Si buscas un modelo que se ejecute en tu propio hardware, CloudCLI por sí solo no lo ofrece."
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[CloudCLI](https://cloudcli.ai) — sitio web, precios y página de código abierto, leídos el 25 de diciembre de 2026.",
          "[GitHub](https://github.com/siteboon/claudecodeui) — README, licencia y datos del repositorio.",
          "[server/index.ts](https://github.com/siteboon/claudecodeui/blob/v1.37.14/server/index.ts) — dirección de escucha por defecto.",
          "[electron/localServer.js](https://github.com/siteboon/claudecodeui/blob/main/electron/localServer.js) — dirección de escucha de la app de escritorio.",
          "[Releases](https://github.com/siteboon/claudecodeui/releases) — versiones y archivos de escritorio.",
          "[Security advisories](https://github.com/siteboon/claudecodeui/security/advisories) — avisos publicados y versiones corregidas.",
          "[Docs: remote server](https://cloudcli.ai/docs/installation/remote-server) — HTTP, proxy inverso y acceso a la shell.",
          "[Docs: login and accounts](https://cloudcli.ai/docs/configuration/login-and-accounts) — cuenta única y restablecimiento de contraseña.",
          "[Privacy policy](https://cloudcli.ai/privacy) — empresa y alcance.",
          "[Terms](https://cloudcli.ai/terms) — impuestos y empresa.",
          "[README](https://github.com/siteboon/claudecodeui#readme) y [versión 1.37.15](https://github.com/siteboon/claudecodeui/releases/tag/v1.37.15), leídos el 1 de enero de 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Análisis de opcode](/es/power-local-llm/opcode-review) — una interfaz de escritorio para Claude Code.",
          "[Análisis de T3 Code](/es/power-local-llm/t3-code-review) — una interfaz para los agentes que ya usas.",
          "[Análisis de Orca](/es/power-local-llm/orca-review) — agentes en paralelo en git worktrees.",
          "[Análisis de Emdash](/es/power-local-llm/emdash-review) — CLIs de agentes en paralelo.",
          "[Directorio de apps de IA local](/es/directory) — más herramientas de IA local."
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
    heroImage: "/images/cloud-cli-review-hero-fr.webp",
    title: "Avis CloudCLI : Claude Code sur navigateur et mobile",
    seoTitle: "Avis CloudCLI : Claude Code sur navigateur et mobile",
    intro: "CloudCLI, aussi appelé Claude Code UI, est une interface web et de bureau open source pour les CLI d’agents de code comme Claude Code, Codex et Cursor CLI, publiée par [Siteboon AI B.V.](https://cloudcli.ai/privacy) aux Pays-Bas. Cet avis s’appuie sur le site officiel, la documentation et le code source.",
    metaDescription: "Avis CloudCLI : utilisez Claude Code, Codex et Cursor CLI dans un navigateur ou sur mobile. Auto-hébergement gratuit ; installation, réseau et limites.",
    twitterDescription: "Avis CloudCLI : utilisez Claude Code, Codex et Cursor CLI dans un navigateur ou sur mobile. Auto-hébergement gratuit ; installation, réseau et limites.",
    audience: "Développeurs qui utilisent Claude Code, Codex, Cursor CLI ou OpenCode, veulent une interface dans le navigateur ou sur le bureau et doivent savoir ce qui est joignable sur leur réseau.",
    readTime: "5 min de lecture",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "CloudCLI avis",
    targetKeywords: [
      "cloudcli avis",
      "claude code ui",
      "cloudcli",
      "interface web claude code",
      "cloudcli auto-hébergé",
      "claude code sur téléphone"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Apple Silicon"
    ],
    leadAnswerBlock: "**CloudCLI affiche vos sessions Claude Code, Codex et Cursor CLI dans un navigateur, sur ordinateur ou téléphone, y compris celles commencées dans le terminal.** **L’interface auto-hébergée est gratuite, open source, et utilise vos propres comptes d’agents.**",
    quickAnswerTop: {
      fr: {
        question: "Puis-je utiliser Claude Code depuis mon téléphone avec CloudCLI ?",
        answer: "Oui. Lancez le serveur sur votre ordinateur et ouvrez-le dans le navigateur du téléphone, sur le même réseau. Le serveur npm écoute par défaut sur toutes les interfaces (HOST 0.0.0.0) ; définissez HOST=127.0.0.1 si seul l’ordinateur doit y accéder. L’appli de bureau se limite à 127.0.0.1 tant que l’accès réseau est désactivé.",
        bullets: [
          "Définissez HOST=127.0.0.1 pour limiter le serveur npm à votre ordinateur.",
          "La première visite d’une nouvelle installation crée son unique compte.",
          "Le serveur lui-même parle en HTTP non chiffré."
        ],
        updatedDate: "2027-01-01"
      }
    },
    toc: [
      {
        label: "Réponse rapide",
        anchor: "quick-answer"
      },
      {
        label: "Avant d’installer",
        anchor: "before-you-install"
      },
      {
        label: "Obtenir CloudCLI",
        anchor: "get-it"
      },
      {
        label: "En un coup d’œil",
        anchor: "at-a-glance"
      },
      {
        label: "Ce que fait CloudCLI",
        anchor: "what-is-cloud-cli"
      },
      {
        label: "Installer CloudCLI",
        anchor: "setup"
      },
      {
        label: "Modèles locaux pris en charge",
        anchor: "local-models"
      },
      {
        label: "Exemples d’utilisation",
        anchor: "usage"
      },
      {
        label: "Réseau, connexion et données",
        anchor: "network-and-data"
      },
      {
        label: "Erreurs fréquentes",
        anchor: "common-mistakes"
      },
      {
        label: "Points à peser",
        anchor: "who-should-not-use"
      },
      {
        label: "Alternatives",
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
        id: "key-takeaways",
        title: "Points clés",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "CloudCLI est une interface web et de bureau qui gère les sessions d’agents, les fichiers, Git et un terminal sur la machine où elle tourne."
          },
          {
            type: "plain-terms",
            text: "Vous installez l’agent voulu, vous vous connectez avec votre abonnement ou votre clé d’API et vous le pilotez depuis le navigateur ou l’application au lieu du terminal."
          }
        ],
        items: [
          "Agents : Claude Code, Cursor CLI, Codex et OpenCode ; le README actuel cite aussi Antigravity, ajouté au code le 30 décembre 2026. Chacun envoie les prompts au fournisseur configuré.",
          "La version 1.37.15 date du 27 décembre 2026 ; la dernière modification du code, du 30 décembre 2026.",
          "L’interface auto-hébergée est sous licence AGPL-3.0-or-later et gratuite ; CloudCLI Cloud, hébergé, démarre à 7 € par mois selon l’éditeur.",
          "Éditeur : Siteboon AI B.V., Hilversum, Pays-Bas."
        ],
        callouts: [
          {
            type: "note",
            text: "Sources lues le 25 décembre 2026 et le 1er janvier 2027. PromptQuorum n’a ni installé, ni exécuté, ni testé CloudCLI."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Avant d’installer CloudCLI",
        content: "**Décidez qui doit pouvoir joindre le serveur avant de le lancer.**",
        items: [
          "`npx @cloudcli-ai/cloudcli` affiche une adresse localhost, mais l’écoute par défaut porte sur toutes les interfaces ; détails sous Réseau, connexion et données.",
          "Limite connue : les installateurs de bureau sont plus anciens que la version npm, et celui pour Mac ne vise qu’Apple Silicon.",
          "Prudence : toute personne connectée obtient un shell sur votre machine avec l’utilisateur qui a lancé CloudCLI.",
          "Les exécutions lancées par l’API REST n’attendent pas d’autorisation : selon le README, elles utilisent `bypassPermissions` sauf si la requête fixe un autre mode.",
          "Alternatives : [opcode](/fr/power-local-llm/opcode-review), [T3 Code](/fr/power-local-llm/t3-code-review), [Orca](/fr/power-local-llm/orca-review) ou [Emdash](/fr/power-local-llm/emdash-review)."
        ],
        note: "Lu le 1er janvier 2027."
      },
      getIt: {
        id: "get-it",
        title: "Obtenir CloudCLI",
        content: [
          "**Choisissez l’application de bureau pour une installation en double-clic, ou lancez le serveur avec une commande npm (Node.js 22 ou plus).** L’agent de code s’installe séparément."
        ],
        columns: [
          "Option",
          "Où l’obtenir"
        ],
        rows: [
          {
            Option: "Application macOS",
            "Où l’obtenir": "[cloudcli.ai/download/macos](https://cloudcli.ai/download/macos) (DMG, Apple Silicon)"
          },
          {
            Option: "Application Windows",
            "Où l’obtenir": "[cloudcli.ai/download/windows](https://cloudcli.ai/download/windows) (EXE, x64)"
          },
          {
            Option: "Application Linux",
            "Où l’obtenir": "[GitHub v1.37.9](https://github.com/siteboon/claudecodeui/releases/tag/v1.37.9) (.deb, amd64)"
          },
          {
            Option: "npm (auto-hébergé)",
            "Où l’obtenir": "`npx @cloudcli-ai/cloudcli`"
          },
          {
            Option: "Docker Sandbox (expérimental)",
            "Où l’obtenir": "`npx @cloudcli-ai/cloudcli@latest sandbox ~/my-project`"
          },
          {
            Option: "Site web",
            "Où l’obtenir": "[cloudcli.ai](https://cloudcli.ai)"
          },
          {
            Option: "Documentation",
            "Où l’obtenir": "[cloudcli.ai/docs](https://cloudcli.ai/docs)"
          },
          {
            Option: "Code source",
            "Où l’obtenir": "[siteboon/claudecodeui](https://github.com/siteboon/claudecodeui)"
          },
          {
            Option: "README",
            "Où l’obtenir": "[README](https://github.com/siteboon/claudecodeui#readme)"
          },
          {
            Option: "Politique de confidentialité",
            "Où l’obtenir": "[cloudcli.ai/privacy](https://cloudcli.ai/privacy)"
          }
        ],
        note: "Le 1er janvier 2027, les téléchargements de bureau pointaient vers la version 1.37.9 du 16 novembre 2026 ; la version 1.37.15 ne contient pas de fichiers de bureau."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "En un coup d’œil",
        columns: [
          "Critère",
          "CloudCLI"
        ],
        rows: [
          {
            "Critère": "Version",
            CloudCLI: "1.37.15 (installateurs de bureau : 1.37.9)"
          },
          {
            "Critère": "Dernière mise à jour du projet",
            CloudCLI: "30 décembre 2026"
          },
          {
            "Critère": "Licence",
            CloudCLI: "AGPL-3.0-or-later, avec des clauses additionnelles au titre de la section 7"
          },
          {
            "Critère": "Plateformes",
            CloudCLI: "macOS, Windows, Linux ; téléphones via le navigateur"
          },
          {
            "Critère": "Prix",
            CloudCLI: "Auto-hébergé gratuit ; CloudCLI Cloud dès 7 € par mois"
          },
          {
            "Critère": "Modèles",
            CloudCLI: "Aucun inclus ; votre abonnement ou clé d’API"
          },
          {
            "Critère": "Mode agent",
            CloudCLI: "Oui, via les agents connectés"
          },
          {
            "Critère": "MCP",
            CloudCLI: "Gestion des serveurs dans l’interface, selon le README"
          },
          {
            "Critère": "Matériel",
            CloudCLI: "Node.js 22 ou plus pour npm ; installateurs pour Mac Apple Silicon et Windows x64"
          }
        ]
      },
      whatIs: {
        id: "what-is-cloud-cli",
        title: "Ce que fait CloudCLI",
        content: [
          "**CloudCLI offre aux agents de code une interface commune avec chat, explorateur et éditeur de fichiers, Git, terminal et historique des sessions.** Selon la documentation, elle détecte les sessions existantes du dossier ~/.claude : le travail commencé au terminal apparaît dans l’interface.",
          "Le README décrit aussi un système de plugins, un outil de navigation pour agents à activer et une intégration TaskMaster AI facultative. Le site cite en plus Gemini CLI, absent du README et du guide d’installation.",
          "Le dépôt contient des traductions de l’interface en 15 langues, dont le français, l’allemand, l’espagnol, le japonais, le coréen, le chinois simplifié et le portugais du Brésil."
        ]
      },
      setup: {
        id: "setup",
        title: "Installer CloudCLI",
        numberedItems: [
          "Installer Node.js 22 ou plus, puis l’agent de code voulu, et s’y connecter.",
          "Lancer le serveur pour le seul ordinateur : `HOST=127.0.0.1 npx @cloudcli-ai/cloudcli`.",
          "Ouvrir `http://localhost:3001` ; les sessions existantes sont détectées automatiquement.",
          "Créer le compte à la première visite, avant que quelqu’un d’autre ne le fasse.",
          "Pour d’autres appareils, démarrer sans HOST et placer un proxy inverse HTTPS si le serveur est accessible depuis Internet."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Modèles locaux pris en charge",
        columns: [
          "Élément",
          "Ce que disent les sources"
        ],
        rows: [
          {
            "Élément": "Modèles",
            "Ce que disent les sources": "CloudCLI n’en héberge aucun ; l’agent connecté détermine le modèle"
          },
          {
            "Élément": "Claude Code",
            "Ce que disent les sources": "Peut viser un autre point d’accès compatible Anthropic ; le fonctionnement d’un modèle dépend de l’agent"
          },
          {
            "Élément": "Voix (en option)",
            "Ce que disent les sources": "Tout backend audio compatible OpenAI ; le README cite aussi un serveur local"
          },
          {
            "Élément": "Modèles personnalisés",
            "Ce que disent les sources": "Les sélecteurs affichent aussi vos propres modèles"
          }
        ]
      },
      usage: {
        id: "usage",
        title: "Exemples d’utilisation",
        items: [
          "**Reprendre une session du terminal.** Les sessions du dossier `~/.claude` apparaissent dans l’interface.",
          "**Piloter depuis le canapé.** Ouvrir `[yourip]:3001` sur le téléphone et répondre aux demandes d’autorisation dans le chat.",
          "**Relire les changements.** Consulter, indexer et valider dans l’explorateur Git.",
          "**Mettre en file.** Envoyer le message suivant pendant que l’agent travaille, ou le programmer.",
          "**Automatiser.** Lancer des exécutions depuis vos outils via `/api/agent` avec une clé API."
        ]
      },
      privacy: {
        id: "network-and-data",
        title: "Réseau, connexion et données",
        content: [
          "**L’adresse d’écoute de CloudCLI dépend du mode de lancement.** Le serveur npm utilise HOST 0.0.0.0 sauf changement : les autres appareils du même réseau atteignent la page de connexion, ce que la documentation exploite pour l’accès depuis un téléphone. L’application de bureau utilise 127.0.0.1 par défaut.",
          "L’auto-hébergement est mono-utilisateur : la première visite crée l’unique compte, sans changement de mot de passe ni réinitialisation par e-mail. Si le serveur est exposé sur internet, la documentation conseille HTTPS via un proxy inverse."
        ],
        items: [
          "Les outils de Claude Code sont désactivés par défaut ; les autorisations activées sont écrites dans vos réglages ~/.claude et s’appliquent aussi à la version terminal.",
          "La politique de confidentialité indique ne pas couvrir le logiciel open source auto-hébergé ; elle régit le site, le service cloud et les applications.",
          "Le dépôt recense trois avis de sécurité critiques publiés en mars 2026 (injection de commandes et exécution de code à distance), indiqués comme corrigés dans les versions 1.24.0 et 1.25.0. Utilisez une version récente."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs fréquentes",
        items: [
          "**Laisser HOST par défaut sur un réseau partagé.** Quiconque atteint le serveur voit la page de connexion, et un utilisateur connecté obtient un shell.",
          "**Oublier le mode d’autorisation de l’API.** Les exécutions par API contournent les autorisations sans `permissionMode`.",
          "**Activer le contournement des demandes d’autorisation.** Chaque outil s’exécute alors sans question.",
          "**Installer un dépôt de plugin privé sans identifiants git.** Le serveur ne répond pas aux demandes de mot de passe ; l’installation échoue."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Points à peser",
        items: [
          "**Pas un moteur de modèles locaux.** Selon la documentation, CloudCLI ne vend ni n’héberge de modèles. Claude Code peut viser un autre point d’accès compatible Anthropic ; le bon fonctionnement d’un modèle dépend de l’agent.",
          "**Signature des installateurs.** La configuration de build demande la notarisation Apple pour l’application Mac ; nous n’avons rien trouvé sur la signature de l’installateur Windows.",
          "**Appli Android.** Selon le README, l’appli du Google Play fonctionne avec CloudCLI Cloud et ne se connecte pas à un serveur auto-hébergé ; dans ce cas, passez par le navigateur du téléphone."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "CloudCLI face aux alternatives",
        content: [
          "Ces outils placent eux aussi une interface autour des agents de code, avec une portée différente."
        ],
        columns: [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        rows: [
          {
            Outil: "CloudCLI",
            "À choisir si": "Vous voulez une interface navigateur accessible depuis d’autres appareils",
            Prix: "Auto-hébergé gratuit ; cloud payant"
          },
          {
            Outil: "[opcode](/fr/power-local-llm/opcode-review)",
            "À choisir si": "Une interface de bureau pour Claude Code vous suffit",
            Prix: "Gratuit (open source)"
          },
          {
            Outil: "[T3 Code](/fr/power-local-llm/t3-code-review)",
            "À choisir si": "Vous voulez une interface bureau, web et téléphone pour vos agents",
            Prix: "Gratuit (open source)"
          },
          {
            Outil: "[Orca](/fr/power-local-llm/orca-review)",
            "À choisir si": "Vous voulez des agents en parallèle dans des git worktrees",
            Prix: "Gratuit (open source)"
          },
          {
            Outil: "[Emdash](/fr/power-local-llm/emdash-review)",
            "À choisir si": "Vous voulez de nombreux CLI d’agents en worktrees, aussi en SSH",
            Prix: "Gratuit (open source)"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "CloudCLI et Claude Code UI, est-ce la même chose ?",
            a: "Oui. Le dépôt s’appelle claudecodeui et nomme le projet CloudCLI, aussi appelé Claude Code UI. Il n’est pas édité par Anthropic."
          },
          {
            q: "Les prix de CloudCLI Cloud sont-ils toutes taxes comprises ?",
            a: "Les conditions indiquent que les prix s’entendent hors TVA et autres taxes, sauf mention contraire. L’accès au modèle est facturé séparément par le fournisseur de l’agent."
          },
          {
            q: "Comment réinitialiser un mot de passe oublié ?",
            a: "La documentation demande de déplacer le fichier de base de données local (par défaut ~/.cloudcli/auth.db) puis de créer un nouveau compte ; les réglages qu’il contient sont remis à zéro."
          },
          {
            q: "Où partent les prompts ?",
            a: "Chez le fournisseur d’IA configuré pour chaque agent, selon ses conditions. CloudCLI est l’interface qui l’entoure."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "CloudCLI convient aux développeurs qui paient déjà un agent de code et veulent le suivre et le diriger depuis un navigateur, y compris sur un téléphone du même réseau. Commencez par définir HOST et créer le compte, gardez la version à jour et passez par HTTPS pour l’accès distant. Si vous cherchez un modèle exécuté sur votre propre matériel, CloudCLI seul ne le fournit pas."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[CloudCLI](https://cloudcli.ai) — site, tarifs et page open source, lus le 25 décembre 2026.",
          "[GitHub](https://github.com/siteboon/claudecodeui) — README, licence et données du dépôt.",
          "[server/index.ts](https://github.com/siteboon/claudecodeui/blob/v1.37.14/server/index.ts) — adresse d’écoute par défaut.",
          "[electron/localServer.js](https://github.com/siteboon/claudecodeui/blob/main/electron/localServer.js) — adresse d’écoute de l’application de bureau.",
          "[Releases](https://github.com/siteboon/claudecodeui/releases) — versions et fichiers de bureau.",
          "[Security advisories](https://github.com/siteboon/claudecodeui/security/advisories) — avis publiés et versions corrigées.",
          "[Docs: remote server](https://cloudcli.ai/docs/installation/remote-server) — HTTP, proxy inverse et accès shell.",
          "[Docs: login and accounts](https://cloudcli.ai/docs/configuration/login-and-accounts) — compte unique et réinitialisation.",
          "[Privacy policy](https://cloudcli.ai/privacy) — société et portée.",
          "[Terms](https://cloudcli.ai/terms) — taxes et société.",
          "[README](https://github.com/siteboon/claudecodeui#readme) et [version 1.37.15](https://github.com/siteboon/claudecodeui/releases/tag/v1.37.15), lus le 1er janvier 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "À lire aussi",
        items: [
          "[Avis sur opcode](/fr/power-local-llm/opcode-review) — une interface de bureau pour Claude Code.",
          "[Avis sur T3 Code](/fr/power-local-llm/t3-code-review) — une interface pour vos agents actuels.",
          "[Avis sur Orca](/fr/power-local-llm/orca-review) — des agents en parallèle dans des git worktrees.",
          "[Avis sur Emdash](/fr/power-local-llm/emdash-review) — des CLI d’agents côte à côte.",
          "[Annuaire des applications d’IA locale](/fr/directory) — d’autres outils d’IA locale."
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
    heroImage: "/images/cloud-cli-review-hero-ja.webp",
    title: "CloudCLIレビュー：Claude Codeをスマホから操作",
    seoTitle: "CloudCLIレビュー：Claude Codeをスマホから操作",
    intro: "CloudCLI（別名Claude Code UI）は、Claude Code、Codex、Cursor CLIなどのコーディングエージェントCLI向けのオープンソースのWeb・デスクトップ画面で、オランダの[Siteboon AI B.V.](https://cloudcli.ai/privacy)が公開しています。このレビューは公式サイト、ドキュメント、ソースコードに基づきます。",
    metaDescription: "CloudCLIレビュー：Claude Code、Codex、Cursor CLIのセッションをブラウザやスマホから操作。自前ホストは無料。導入手順、ネットワーク設定と制限を解説。",
    twitterDescription: "CloudCLIレビュー：Claude Code、Codex、Cursor CLIのセッションをブラウザやスマホから操作。自前ホストは無料。導入手順、ネットワーク設定と制限を解説。",
    audience: "Claude Code、Codex、Cursor CLI、OpenCodeを使い、ブラウザやデスクトップから操作したい開発者で、ネットワークに何が公開されるかを知りたい方。",
    readTime: "5分で読める",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "CloudCLI レビュー",
    targetKeywords: [
      "cloudcli レビュー",
      "claude code ui",
      "cloudcli",
      "claude code web ui",
      "cloudcli セルフホスト",
      "claude code スマホ"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Apple Silicon"
    ],
    leadAnswerBlock: "**CloudCLIは、Claude Code、Codex、Cursor CLIのセッションをPCやスマホのブラウザで扱えるようにします。ターミナルで始めたセッションも表示されます。** **自前ホスト版は無料のオープンソースで、自分のエージェントアカウントを使います。**",
    quickAnswerTop: {
      ja: {
        question: "CloudCLIでスマホからClaude Codeを使えますか？",
        answer: "使えます。PCでサーバーを起動し、同じネットワーク内のスマホのブラウザで開きます。npm版は初期設定で全インターフェースで待ち受けます（HOST 0.0.0.0）。自分のPCだけに限るならHOST=127.0.0.1にします。デスクトップアプリはネットワークアクセスを有効にしない限り127.0.0.1のみです。",
        bullets: [
          "HOST=127.0.0.1でnpm版を自分のPCだけに限定できます。",
          "新規インストールは最初のアクセス者が唯一のアカウントを作ります。",
          "サーバー自体は暗号化されないHTTPです。"
        ],
        updatedDate: "2027-01-01"
      }
    },
    toc: [
      {
        label: "クイックアンサー",
        anchor: "quick-answer"
      },
      {
        label: "インストール前に",
        anchor: "before-you-install"
      },
      {
        label: "CloudCLIの入手",
        anchor: "get-it"
      },
      {
        label: "ひと目で分かる概要",
        anchor: "at-a-glance"
      },
      {
        label: "CloudCLIでできること",
        anchor: "what-is-cloud-cli"
      },
      {
        label: "CloudCLIの導入手順",
        anchor: "setup"
      },
      {
        label: "対応するローカルモデル",
        anchor: "local-models"
      },
      {
        label: "使用例",
        anchor: "usage"
      },
      {
        label: "ネットワーク・ログイン・データ",
        anchor: "network-and-data"
      },
      {
        label: "よくある失敗",
        anchor: "common-mistakes"
      },
      {
        label: "検討したい点",
        anchor: "who-should-not-use"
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
            text: "CloudCLIは、実行しているマシン上のエージェントのセッション、ファイル、Git、ターミナルを管理するWeb／デスクトップUIです。"
          },
          {
            type: "plain-terms",
            text: "使いたいエージェントを入れ、自分のサブスクリプションかAPIキーでサインインし、ターミナルの代わりにブラウザやアプリから操作します。"
          }
        ],
        items: [
          "対応エージェント：Claude Code、Cursor CLI、Codex、OpenCode。現在のREADMEには2026年12月30日にコードへ追加されたAntigravityもあります。各エージェントは設定した提供元にプロンプトを送ります。",
          "バージョン1.37.15は2026年12月27日公開。直近のコード変更は2026年12月30日です。",
          "セルフホスト版はAGPL-3.0-or-laterで無料。ホスト型のCloudCLI Cloudは公式によると月€7からです。",
          "開発元はオランダ・ヒルフェルスムのSiteboon AI B.V.です。"
        ],
        callouts: [
          {
            type: "note",
            text: "出典は2026年12月25日と2027年1月1日に確認。PromptQuorumはCloudCLIをインストールも実行もテストもしていません。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "CloudCLIをインストールする前に",
        content: "**起動する前に、誰がサーバーに接続できるべきかを決めてください。**",
        items: [
          "`npx @cloudcli-ai/cloudcli`はlocalhostのアドレスを表示しますが、初期設定の待ち受けは全インターフェースです。詳しくは「ネットワーク、ログイン、データ」を参照してください。",
          "既知の制限：デスクトップ版インストーラーはnpm版より古く、Mac版はApple Silicon専用です。",
          "注意点：サインインできる人は、CloudCLIを起動したユーザー権限でシェルを使えます。",
          "REST APIから始めた実行は承認を待ちません。READMEによると、リクエストで別のモードを指定しない限り`bypassPermissions`が使われます。",
          "代替ツール：[opcode](/ja/power-local-llm/opcode-review)、[T3 Code](/ja/power-local-llm/t3-code-review)、[Orca](/ja/power-local-llm/orca-review)、[Emdash](/ja/power-local-llm/emdash-review)。"
        ],
        note: "2027年1月1日に確認。"
      },
      getIt: {
        id: "get-it",
        title: "CloudCLIの入手",
        content: [
          "**ダブルクリックで入れるならデスクトップ版、サーバーとして使うならnpmコマンド1つ（Node.js 22以上）です。** コーディングエージェントは別途インストールします。"
        ],
        columns: [
          "種類",
          "入手先"
        ],
        rows: [
          {
            "種類": "macOSデスクトップ版",
            "入手先": "[cloudcli.ai/download/macos](https://cloudcli.ai/download/macos)（DMG、Apple Silicon）"
          },
          {
            "種類": "Windowsデスクトップ版",
            "入手先": "[cloudcli.ai/download/windows](https://cloudcli.ai/download/windows)（EXE、x64）"
          },
          {
            "種類": "Linuxデスクトップ版",
            "入手先": "[GitHub v1.37.9](https://github.com/siteboon/claudecodeui/releases/tag/v1.37.9)（.deb、amd64）"
          },
          {
            "種類": "npm（セルフホスト）",
            "入手先": "`npx @cloudcli-ai/cloudcli`"
          },
          {
            "種類": "Docker Sandbox（実験的）",
            "入手先": "`npx @cloudcli-ai/cloudcli@latest sandbox ~/my-project`"
          },
          {
            "種類": "公式サイト",
            "入手先": "[cloudcli.ai](https://cloudcli.ai)"
          },
          {
            "種類": "ドキュメント",
            "入手先": "[cloudcli.ai/docs](https://cloudcli.ai/docs)"
          },
          {
            "種類": "ソースコード",
            "入手先": "[siteboon/claudecodeui](https://github.com/siteboon/claudecodeui)"
          },
          {
            "種類": "README",
            "入手先": "[README](https://github.com/siteboon/claudecodeui/blob/main/docs/README.ja.md)（日本語版）"
          },
          {
            "種類": "プライバシーポリシー",
            "入手先": "[cloudcli.ai/privacy](https://cloudcli.ai/privacy)"
          }
        ],
        note: "2027年1月1日の確認では、デスクトップ版のダウンロードは2026年11月16日の1.37.9を指していました。1.37.15のリリースにはデスクトップ用ファイルがありません。"
      },
      atAGlance: {
        id: "at-a-glance",
        title: "ひと目で分かる概要",
        columns: [
          "項目",
          "CloudCLI"
        ],
        rows: [
          {
            "項目": "バージョン",
            CloudCLI: "1.37.15（デスクトップ版は1.37.9）"
          },
          {
            "項目": "開発側の最終更新",
            CloudCLI: "2026年12月30日"
          },
          {
            "項目": "ライセンス",
            CloudCLI: "AGPL-3.0-or-later（第7条の追加条項あり）"
          },
          {
            "項目": "対応環境",
            CloudCLI: "macOS、Windows、Linux。スマートフォンはブラウザ経由"
          },
          {
            "項目": "料金",
            CloudCLI: "セルフホストは無料。CloudCLI Cloudは月€7から"
          },
          {
            "項目": "モデル",
            CloudCLI: "同梱なし。自分の契約またはAPIキーを使用"
          },
          {
            "項目": "エージェント機能",
            CloudCLI: "あり（接続するコーディングエージェント経由）"
          },
          {
            "項目": "MCP",
            CloudCLI: "READMEによるとUIからサーバーを管理可能"
          },
          {
            "項目": "必要スペック",
            CloudCLI: "npm版はNode.js 22以上。デスクトップ版はApple SiliconのMacとx64のWindows"
          }
        ]
      },
      whatIs: {
        id: "what-is-cloud-cli",
        title: "CloudCLIでできること",
        content: [
          "**CloudCLIは、チャット、ファイル閲覧・編集、Git、ターミナル、セッション履歴を備えた共通の画面をコーディングエージェントに提供します。** ドキュメントによると~/.claudeフォルダーの既存セッションを検出するため、ターミナルで始めた作業も画面に表示されます。",
          "READMEにはプラグイン機構、有効化して使うエージェント向けブラウザ機能、任意のTaskMaster AI連携も記載されています。公式サイトはGemini CLIも挙げていますが、READMEと導入ガイドにはありません。",
          "UIは日本語を含む15言語の翻訳がリポジトリにあり、READMEにも日本語版があります。"
        ]
      },
      setup: {
        id: "setup",
        title: "CloudCLIの導入手順",
        numberedItems: [
          "Node.js 22以上を入れ、使いたいコーディングエージェントを導入してサインインします。",
          "自分のPCだけで使うサーバーを起動します：`HOST=127.0.0.1 npx @cloudcli-ai/cloudcli`",
          "`http://localhost:3001`を開きます。既存のセッションは自動で見つかります。",
          "他の人より先に、初回アクセスでアカウントを作ります。",
          "他の端末から使うときはHOSTを指定せず起動し、インターネットに公開するならHTTPSのリバースプロキシを前に置きます。"
        ]
      },
      localModels: {
        id: "local-models",
        title: "対応するローカルモデル",
        columns: [
          "項目",
          "出典の説明"
        ],
        rows: [
          {
            "項目": "モデル",
            "出典の説明": "CloudCLIはモデルを持たず、接続するエージェント側で決まります"
          },
          {
            "項目": "Claude Code",
            "出典の説明": "別のAnthropic互換エンドポイントを指定可能。モデルが動くかはエージェント次第"
          },
          {
            "項目": "音声（任意）",
            "出典の説明": "OpenAI互換の音声バックエンド。READMEはローカルサーバーも例に挙げています"
          },
          {
            "項目": "独自モデル",
            "出典の説明": "モデル選択欄に自分で追加したモデルも表示"
          }
        ]
      },
      usage: {
        id: "usage",
        title: "使用例",
        items: [
          "**ターミナルの続き。** `~/.claude`フォルダのセッションが画面に表示されます。",
          "**ソファから操作。** スマホで`[yourip]:3001`を開き、ツールの承認要求にチャットで答えます。",
          "**変更の確認。** Git画面で確認、ステージ、コミットができます。",
          "**順番待ち。** エージェントの作業中に次のメッセージを送るか、予約できます。",
          "**自動化。** APIキーを使い`/api/agent`から実行を開始します。"
        ]
      },
      privacy: {
        id: "network-and-data",
        title: "ネットワーク・ログイン・データ",
        content: [
          "**待ち受け先は起動方法で変わります。** npm版は変更しない限りHOSTが0.0.0.0のため、同じネットワークの他の端末がログイン画面に到達できます。ドキュメントはこれをスマートフォンからの接続に使っています。デスクトップ版の既定は127.0.0.1です。",
          "セルフホストは単一ユーザー向けです。最初のアクセスで唯一のアカウントが作られ、パスワード変更やメールでの再設定はありません。インターネットから到達できる場合、ドキュメントはリバースプロキシによるHTTPSを勧めています。"
        ],
        items: [
          "Claude Codeのツールは初期状態で無効です。有効にした権限は~/.claudeの設定に書き込まれ、ターミナル版にも反映されます。",
          "プライバシーポリシーは、セルフホストのオープンソース版を対象外と明記しています。対象は公式サイト、クラウドサービス、アプリです。",
          "リポジトリには2026年3月公開の重大なセキュリティ勧告が3件（コマンドインジェクションと遠隔コード実行）あり、1.24.0と1.25.0で修正済みと記載されています。最新版を使ってください。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくある失敗",
        items: [
          "**共有ネットワークでHOSTを初期値のままにする。** 到達できる人はログイン画面を見られ、ログインした人はシェルを使えます。",
          "**APIの権限モードを忘れる。** `permissionMode`を指定しないと承認が省略されます。",
          "**権限確認のスキップを有効にする。** すべてのツールが確認なしで動きます。",
          "**git認証情報なしで非公開のプラグインを入れる。** サーバーはパスワード入力に応えられず、失敗します。"
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "検討したい点",
        items: [
          "**ローカルモデルの実行環境ではありません。** ドキュメントによるとCloudCLIはモデルの販売もホスティングもしません。Claude Codeは別のAnthropic互換エンドポイントに向けられますが、動作するかはエージェント次第です。",
          "**インストーラーの署名。** ビルド設定ではMac版にApple公証が指定されています。Windows版の署名に関する記載は見つかりませんでした。",
          "**Androidアプリ。** READMEによると、Google PlayのアプリはCloudCLI Cloud向けで、自前ホストのサーバーには接続しません。自前ホストではスマホのブラウザを使います。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "CloudCLIと代替ツールの比較",
        content: [
          "以下もコーディングエージェントにUIを付けるツールですが、範囲が異なります。"
        ],
        columns: [
          "ツール",
          "向いている場面",
          "料金"
        ],
        rows: [
          {
            "ツール": "CloudCLI",
            "向いている場面": "他の端末からもブラウザで開きたい",
            "料金": "セルフホスト無料、クラウドは有料"
          },
          {
            "ツール": "[opcode](/ja/power-local-llm/opcode-review)",
            "向いている場面": "Claude Code用のデスクトップUIだけでよい",
            "料金": "無料（オープンソース）"
          },
          {
            "ツール": "[T3 Code](/ja/power-local-llm/t3-code-review)",
            "向いている場面": "デスクトップ・Web・スマホで使いたい",
            "料金": "無料（オープンソース）"
          },
          {
            "ツール": "[Orca](/ja/power-local-llm/orca-review)",
            "向いている場面": "git worktreeでエージェントを並列実行したい",
            "料金": "無料（オープンソース）"
          },
          {
            "ツール": "[Emdash](/ja/power-local-llm/emdash-review)",
            "向いている場面": "多数のエージェントCLIをworktreeやSSHで使いたい",
            "料金": "無料（オープンソース）"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "CloudCLIとClaude Code UIは同じものですか？",
            a: "はい。リポジトリ名はclaudecodeuiで、プロジェクトはCloudCLI（別名Claude Code UI）と呼ばれています。Anthropic製ではありません。"
          },
          {
            q: "CloudCLI Cloudの料金は税込みですか？",
            a: "利用規約では、明記がない限りVATなどの税を含まない表示とされています。モデルの利用料はエージェントの提供元から別途請求されます。"
          },
          {
            q: "パスワードを忘れたらどうしますか？",
            a: "ドキュメントによると、ローカルのデータベースファイル（既定は~/.cloudcli/auth.db）を移動して新しいアカウントを作ります。保存されていた設定は初期化されます。"
          },
          {
            q: "プロンプトはどこに送られますか？",
            a: "各エージェントに設定されたAIプロバイダーに送られ、その規約が適用されます。CloudCLIはそれを囲むUIです。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "結論",
        content: "CloudCLIは、すでにコーディングエージェントを契約していて、同じネットワークのスマートフォンを含むブラウザから進行を見て操作したい開発者に向きます。まずHOSTを設定してアカウントを作り、最新版を保ち、遠隔接続にはHTTPSを使ってください。手元のハードウェアでモデルを動かしたい場合、CloudCLIだけでは実現できません。"
      },
      sources: {
        id: "sources",
        title: "出典",
        items: [
          "[CloudCLI](https://cloudcli.ai) — 公式サイト、料金、オープンソースのページ（2026年12月25日確認）。",
          "[GitHub](https://github.com/siteboon/claudecodeui) — README、ライセンス、リポジトリ情報。",
          "[server/index.ts](https://github.com/siteboon/claudecodeui/blob/v1.37.14/server/index.ts) — 既定の待ち受けアドレス。",
          "[electron/localServer.js](https://github.com/siteboon/claudecodeui/blob/main/electron/localServer.js) — デスクトップ版の待ち受けアドレス。",
          "[Releases](https://github.com/siteboon/claudecodeui/releases) — バージョンとデスクトップ用ファイル。",
          "[Security advisories](https://github.com/siteboon/claudecodeui/security/advisories) — 公開された勧告と修正版。",
          "[Docs: remote server](https://cloudcli.ai/docs/installation/remote-server) — HTTP、リバースプロキシ、シェルアクセス。",
          "[Docs: login and accounts](https://cloudcli.ai/docs/configuration/login-and-accounts) — 単一アカウントとパスワード再設定。",
          "[Privacy policy](https://cloudcli.ai/privacy) — 運営会社と適用範囲。",
          "[Terms](https://cloudcli.ai/terms) — 税と運営会社。",
          "[README](https://github.com/siteboon/claudecodeui#readme)と[リリース1.37.15](https://github.com/siteboon/claudecodeui/releases/tag/v1.37.15)（2027年1月1日確認）"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[opcodeレビュー](/ja/power-local-llm/opcode-review) — Claude Code向けのデスクトップUI。",
          "[T3 Codeレビュー](/ja/power-local-llm/t3-code-review) — 使用中のエージェント向けの画面。",
          "[Orcaレビュー](/ja/power-local-llm/orca-review) — git worktreeでの並列エージェント。",
          "[Emdashレビュー](/ja/power-local-llm/emdash-review) — 複数のエージェントCLIを並べて実行。",
          "[ローカルAIアプリ一覧](/ja/directory) — 他のローカルAIツール。"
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
    heroImage: "/images/cloud-cli-review-hero-zh.webp",
    title: "CloudCLI 评测：手机浏览器操作 Claude Code",
    seoTitle: "CloudCLI 评测：手机浏览器操作 Claude Code",
    intro: "CloudCLI（也叫 Claude Code UI）是面向 Claude Code、Codex、Cursor CLI 等编程智能体命令行工具的开源网页与桌面界面，由荷兰的 [Siteboon AI B.V.](https://cloudcli.ai/privacy) 发布。本评测依据官网、文档和源代码。",
    metaDescription: "CloudCLI 评测：在浏览器或手机上使用 Claude Code、Codex 和 Cursor CLI 会话。自托管免费，本文介绍安装步骤、网络设置、本地模型支持和限制。",
    twitterDescription: "CloudCLI 评测：在浏览器或手机上使用 Claude Code、Codex 和 Cursor CLI 会话。自托管免费，本文介绍安装步骤、网络设置、本地模型支持和限制。",
    audience: "使用 Claude Code、Codex、Cursor CLI 或 OpenCode、希望在浏览器或桌面操作，并需要了解哪些内容在网络上可访问的开发者。",
    readTime: "阅读约5分钟",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "CloudCLI 评测",
    targetKeywords: [
      "cloudcli 评测",
      "claude code ui",
      "cloudcli",
      "claude code 网页界面",
      "cloudcli 自托管",
      "手机使用 claude code"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Apple Silicon"
    ],
    leadAnswerBlock: "**CloudCLI 让你在电脑或手机的浏览器中使用 Claude Code、Codex 和 Cursor CLI 会话，包括在终端里开始的会话。** **自托管版本免费开源，使用你自己的智能体账户。**",
    quickAnswerTop: {
      zh: {
        question: "能用 CloudCLI 在手机上使用 Claude Code 吗？",
        answer: "能。在电脑上运行服务器，再用同一网络中的手机浏览器打开。npm 版默认监听所有网络接口（HOST 0.0.0.0）；若只允许本机访问，请设置 HOST=127.0.0.1。桌面应用在未开启网络访问时只绑定 127.0.0.1。",
        bullets: [
          "设置 HOST=127.0.0.1 可让 npm 版仅限本机访问。",
          "新安装的首次访问会创建唯一账号。",
          "服务器本身使用未加密的 HTTP。"
        ],
        updatedDate: "2027-01-01"
      }
    },
    toc: [
      {
        label: "快速解答",
        anchor: "quick-answer"
      },
      {
        label: "安装前须知",
        anchor: "before-you-install"
      },
      {
        label: "获取 CloudCLI",
        anchor: "get-it"
      },
      {
        label: "一览",
        anchor: "at-a-glance"
      },
      {
        label: "CloudCLI 的功能",
        anchor: "what-is-cloud-cli"
      },
      {
        label: "CloudCLI 安装步骤",
        anchor: "setup"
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
        label: "网络、登录与数据",
        anchor: "network-and-data"
      },
      {
        label: "常见错误",
        anchor: "common-mistakes"
      },
      {
        label: "需要权衡的方面",
        anchor: "who-should-not-use"
      },
      {
        label: "替代工具",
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
            text: "CloudCLI 是一个网页与桌面界面，用来在运行它的电脑上管理智能体会话、文件、Git 和终端。"
          },
          {
            type: "plain-terms",
            text: "安装你要用的智能体，用自己的订阅或 API 密钥登录，然后在浏览器或桌面应用里操作，而不是在终端里。"
          }
        ],
        items: [
          "支持的智能体：Claude Code、Cursor CLI、Codex 和 OpenCode；当前 README 还列出 2026 年 12 月 30 日加入代码的 Antigravity。各自把提示词发送给其配置的服务商。",
          "1.37.15 版于 2026 年 12 月 27 日发布；最近一次代码变更为 2026 年 12 月 30 日。",
          "自托管界面采用 AGPL-3.0-or-later 许可且免费；据厂商称，托管的 CloudCLI Cloud 起价为每月 €7。",
          "开发方：荷兰希尔弗瑟姆的 Siteboon AI B.V.。"
        ],
        callouts: [
          {
            type: "note",
            text: "来源于 2026 年 12 月 25 日和 2027 年 1 月 1 日查阅。PromptQuorum 未安装、运行或测试过 CloudCLI。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "安装 CloudCLI 之前",
        content: "**启动之前，先决定谁可以访问这台服务器。**",
        items: [
          "`npx @cloudcli-ai/cloudcli` 显示的是 localhost 地址，但默认监听所有网络接口；详见“网络、登录与数据”。",
          "已知限制：桌面安装包版本落后于 npm 版，且 Mac 安装包仅支持 Apple Silicon。",
          "注意：能登录的人即可用启动 CloudCLI 的系统账户获得命令行权限。",
          "通过 REST API 发起的运行不会等待批准：README 称，除非请求指定其他模式，否则使用 `bypassPermissions`。",
          "替代工具：[opcode](/zh/power-local-llm/opcode-review)、[T3 Code](/zh/power-local-llm/t3-code-review)、[Orca](/zh/power-local-llm/orca-review) 或 [Emdash](/zh/power-local-llm/emdash-review)。"
        ],
        note: "2027 年 1 月 1 日查阅。"
      },
      getIt: {
        id: "get-it",
        title: "获取 CloudCLI",
        content: [
          "**想双击安装就选桌面版；也可用一条 npm 命令运行服务器（需 Node.js 22 或更高）。** 编程智能体需另行安装。"
        ],
        columns: [
          "方式",
          "获取地址"
        ],
        rows: [
          {
            "方式": "macOS 桌面版",
            "获取地址": "[cloudcli.ai/download/macos](https://cloudcli.ai/download/macos)（DMG，Apple Silicon）"
          },
          {
            "方式": "Windows 桌面版",
            "获取地址": "[cloudcli.ai/download/windows](https://cloudcli.ai/download/windows)（EXE，x64）"
          },
          {
            "方式": "Linux 桌面版",
            "获取地址": "[GitHub v1.37.9](https://github.com/siteboon/claudecodeui/releases/tag/v1.37.9)（.deb，amd64）"
          },
          {
            "方式": "npm（自托管）",
            "获取地址": "`npx @cloudcli-ai/cloudcli`"
          },
          {
            "方式": "Docker Sandbox（实验性）",
            "获取地址": "`npx @cloudcli-ai/cloudcli@latest sandbox ~/my-project`"
          },
          {
            "方式": "官方网站",
            "获取地址": "[cloudcli.ai](https://cloudcli.ai)"
          },
          {
            "方式": "文档",
            "获取地址": "[cloudcli.ai/docs](https://cloudcli.ai/docs)"
          },
          {
            "方式": "源代码",
            "获取地址": "[siteboon/claudecodeui](https://github.com/siteboon/claudecodeui)"
          },
          {
            "方式": "README",
            "获取地址": "[README](https://github.com/siteboon/claudecodeui/blob/main/docs/README.zh-CN.md)（中文版）"
          },
          {
            "方式": "隐私政策",
            "获取地址": "[cloudcli.ai/privacy](https://cloudcli.ai/privacy)"
          }
        ],
        note: "2027 年 1 月 1 日核查时，桌面版下载链接指向 2026 年 11 月 16 日的 1.37.9；1.37.15 发布中不含桌面文件。"
      },
      atAGlance: {
        id: "at-a-glance",
        title: "一览",
        columns: [
          "项目",
          "CloudCLI"
        ],
        rows: [
          {
            "项目": "版本",
            CloudCLI: "1.37.15（桌面安装包：1.37.9）"
          },
          {
            "项目": "项目最近更新",
            CloudCLI: "2026 年 12 月 30 日"
          },
          {
            "项目": "许可证",
            CloudCLI: "AGPL-3.0-or-later，附第 7 条附加条款"
          },
          {
            "项目": "平台",
            CloudCLI: "macOS、Windows、Linux；手机通过浏览器访问"
          },
          {
            "项目": "价格",
            CloudCLI: "自托管免费；CloudCLI Cloud 每月 €7 起"
          },
          {
            "项目": "模型",
            CloudCLI: "不内置；使用自己的订阅或 API 密钥"
          },
          {
            "项目": "智能体模式",
            CloudCLI: "支持，通过所连接的编程智能体"
          },
          {
            "项目": "MCP",
            CloudCLI: "据 README，可在界面中管理服务器"
          },
          {
            "项目": "硬件",
            CloudCLI: "npm 版需 Node.js 22 或更高；桌面安装包支持 Apple Silicon 版 Mac 和 x64 版 Windows"
          }
        ]
      },
      whatIs: {
        id: "what-is-cloud-cli",
        title: "CloudCLI 的功能",
        content: [
          "**CloudCLI 为编程智能体提供统一界面，包括对话、文件浏览与编辑、Git、终端和会话历史。** 文档称它会发现 ~/.claude 文件夹中的现有会话，因此在终端里开始的工作也会出现在界面中。",
          "README 还介绍了插件系统、需手动开启的智能体浏览器工具，以及可选的 TaskMaster AI 集成。官网另外提到 Gemini CLI，但 README 和安装指南未列出。",
          "仓库中包含 15 种语言的界面翻译，其中有简体中文和繁体中文，也提供中文版 README。"
        ]
      },
      setup: {
        id: "setup",
        title: "CloudCLI 安装步骤",
        numberedItems: [
          "安装 Node.js 22 或更高版本，再安装并登录你要用的编程智能体。",
          "只供本机使用时这样启动服务器：`HOST=127.0.0.1 npx @cloudcli-ai/cloudcli`。",
          "打开 `http://localhost:3001`，已有会话会自动发现。",
          "在首次访问时抢先创建账户。",
          "供其他设备使用时不设 HOST 启动，若可从互联网访问，请在前面加 HTTPS 反向代理。"
        ]
      },
      localModels: {
        id: "local-models",
        title: "本地模型支持",
        columns: [
          "项目",
          "来源说明"
        ],
        rows: [
          {
            "项目": "模型",
            "来源说明": "CloudCLI 不托管模型，由所连接的智能体决定"
          },
          {
            "项目": "Claude Code",
            "来源说明": "可指向其他兼容 Anthropic 的端点；模型能否使用取决于智能体"
          },
          {
            "项目": "语音（可选）",
            "来源说明": "任意兼容 OpenAI 的音频后端；README 也提到本地服务器"
          },
          {
            "项目": "自定义模型",
            "来源说明": "模型选择器也会显示你自己的模型"
          }
        ]
      },
      usage: {
        id: "usage",
        title: "使用示例",
        items: [
          "**接续终端会话。** `~/.claude` 文件夹中的会话会显示在界面里。",
          "**躺在沙发上操控。** 手机打开 `[yourip]:3001`，在聊天中回应工具授权请求。",
          "**审查改动。** 在 Git 浏览器中查看、暂存和提交。",
          "**排队任务。** 智能体工作时发送下一条消息，或定时发送。",
          "**自动化。** 用 API 密钥通过 `/api/agent` 从自己的工具发起运行。"
        ]
      },
      privacy: {
        id: "network-and-data",
        title: "网络、登录与数据",
        content: [
          "**CloudCLI 监听哪个地址取决于启动方式。** npm 版在未修改时使用 HOST 0.0.0.0，同一网络中的其他设备可以打开登录页；文档正是借此从手机访问。桌面版默认使用 127.0.0.1。",
          "自托管版为单用户设计：首次访问创建唯一账号，没有修改密码或邮件重置功能。若服务器可从互联网访问，文档建议通过反向代理启用 HTTPS。"
        ],
        items: [
          "Claude Code 的工具默认关闭；你开启的权限会写入 ~/.claude 设置，终端版同样生效。",
          "隐私政策写明不涵盖自托管的开源软件；它适用于官网、云服务和应用。",
          "仓库列出 2026年3月发布的三条严重安全公告（命令注入和远程代码执行），标注已在 1.24.0 和 1.25.0 中修复。请使用最新版本。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        items: [
          "**在共享网络中保留默认 HOST。** 能访问服务器的人会看到登录页，登录者能获得 shell。",
          "**忘记 API 的权限模式。** 不设 `permissionMode` 时 API 运行会跳过审批。",
          "**开启跳过权限确认。** 所有工具都将直接运行。",
          "**没有 git 凭据就安装私有插件仓库。** 服务器无法回应密码提示，安装会失败。"
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "需要权衡的方面",
        items: [
          "**它不是本地模型运行环境。** 文档称 CloudCLI 不出售也不托管模型。Claude Code 可指向其他兼容 Anthropic 的端点，某个模型能否工作取决于智能体。",
          "**安装包签名。** 构建配置要求对 Mac 应用做 Apple 公证；未找到关于 Windows 安装包签名的说明。",
          "**Android 应用。** README 称 Google Play 上的应用用于 CloudCLI Cloud，不能连接自托管服务器；自托管时请用手机浏览器。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "CloudCLI 与替代工具",
        content: [
          "以下工具同样为编程智能体提供界面，但覆盖范围不同。"
        ],
        columns: [
          "工具",
          "适用场景",
          "价格"
        ],
        rows: [
          {
            "工具": "CloudCLI",
            "适用场景": "希望从其他设备用浏览器打开",
            "价格": "自托管免费；云服务付费"
          },
          {
            "工具": "[opcode](/zh/power-local-llm/opcode-review)",
            "适用场景": "只需要 Claude Code 的桌面界面",
            "价格": "免费（开源）"
          },
          {
            "工具": "[T3 Code](/zh/power-local-llm/t3-code-review)",
            "适用场景": "希望桌面、网页和手机通用",
            "价格": "免费（开源）"
          },
          {
            "工具": "[Orca](/zh/power-local-llm/orca-review)",
            "适用场景": "希望在 git worktree 中并行运行智能体",
            "价格": "免费（开源）"
          },
          {
            "工具": "[Emdash](/zh/power-local-llm/emdash-review)",
            "适用场景": "需要在 worktree 中运行多种智能体 CLI，并支持 SSH",
            "价格": "免费（开源）"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "CloudCLI 和 Claude Code UI 是一回事吗？",
            a: "是的。仓库名为 claudecodeui，项目名为 CloudCLI，又称 Claude Code UI。它并非 Anthropic 出品。"
          },
          {
            q: "CloudCLI Cloud 的价格含税吗？",
            a: "服务条款称，除另有说明外，价格不含增值税及其他税费。模型访问费用由智能体服务商另行收取。"
          },
          {
            q: "忘记密码怎么办？",
            a: "文档的做法是移走本地数据库文件（默认 ~/.cloudcli/auth.db）后新建账号；其中保存的应用设置会被重置。"
          },
          {
            q: "提示词会发到哪里？",
            a: "发送到各智能体所配置的 AI 服务商，并适用其条款。CloudCLI 只是外层界面。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: "CloudCLI 适合已经订阅编程智能体、希望在浏览器（包括同一网络内的手机）里查看和指挥它的开发者。请先设置 HOST 并创建账号，保持版本更新，远程访问时使用 HTTPS。如果你想让模型运行在自己的硬件上，单靠 CloudCLI 无法实现。"
      },
      sources: {
        id: "sources",
        title: "来源",
        items: [
          "[CloudCLI](https://cloudcli.ai) — 官网、价格与开源页面，查阅于 2026年12月25日。",
          "[GitHub](https://github.com/siteboon/claudecodeui) — README、许可证和仓库数据。",
          "[server/index.ts](https://github.com/siteboon/claudecodeui/blob/v1.37.14/server/index.ts) — 默认监听地址。",
          "[electron/localServer.js](https://github.com/siteboon/claudecodeui/blob/main/electron/localServer.js) — 桌面版监听地址。",
          "[Releases](https://github.com/siteboon/claudecodeui/releases) — 版本和桌面文件。",
          "[Security advisories](https://github.com/siteboon/claudecodeui/security/advisories) — 已发布的公告及修复版本。",
          "[Docs: remote server](https://cloudcli.ai/docs/installation/remote-server) — HTTP、反向代理与命令行权限。",
          "[Docs: login and accounts](https://cloudcli.ai/docs/configuration/login-and-accounts) — 单一账号与密码重置。",
          "[Privacy policy](https://cloudcli.ai/privacy) — 公司与适用范围。",
          "[Terms](https://cloudcli.ai/terms) — 税费与公司。",
          "[README](https://github.com/siteboon/claudecodeui#readme) 和 [1.37.15 版本](https://github.com/siteboon/claudecodeui/releases/tag/v1.37.15)，2027 年 1 月 1 日查阅。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
          "[opcode 评测](/zh/power-local-llm/opcode-review) — Claude Code 的桌面界面。",
          "[T3 Code 评测](/zh/power-local-llm/t3-code-review) — 为现有智能体提供界面。",
          "[Orca 评测](/zh/power-local-llm/orca-review) — 在 git worktree 中并行运行智能体。",
          "[Emdash 评测](/zh/power-local-llm/emdash-review) — 并排运行多个智能体 CLI。",
          "[本地 AI 应用目录](/zh/directory) — 更多本地 AI 工具。"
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
    heroImage: "/images/cloud-cli-review-hero-pt.webp",
    title: "Análise do CloudCLI: Claude Code no navegador e celular",
    seoTitle: "Análise do CloudCLI: Claude Code no navegador e celular",
    intro: "O CloudCLI, também chamado Claude Code UI, é uma interface web e de desktop de código aberto para CLIs de agentes de programação como Claude Code, Codex e Cursor CLI, publicada pela [Siteboon AI B.V.](https://cloudcli.ai/privacy), na Holanda. Esta análise usa o site oficial, a documentação e o código-fonte.",
    metaDescription: "Análise do CloudCLI: use Claude Code, Codex e Cursor CLI no navegador ou no celular. Gratuito se auto-hospedado; instalação, rede e limites.",
    twitterDescription: "Análise do CloudCLI: use Claude Code, Codex e Cursor CLI no navegador ou no celular. Gratuito se auto-hospedado; instalação, rede e limites.",
    audience: "Desenvolvedores que usam Claude Code, Codex, Cursor CLI ou OpenCode, querem uma interface no navegador ou no desktop e precisam saber o que fica acessível na rede.",
    readTime: "5 min de leitura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "CloudCLI análise",
    targetKeywords: [
      "cloudcli análise",
      "claude code ui",
      "cloudcli",
      "interface web claude code",
      "cloudcli auto-hospedado",
      "claude code no celular"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Apple Silicon"
    ],
    leadAnswerBlock: "**O CloudCLI mostra suas sessões do Claude Code, Codex e Cursor CLI no navegador do computador ou do celular, inclusive as iniciadas no terminal.** **A interface auto-hospedada é gratuita, de código aberto e usa suas próprias contas de agentes.**",
    quickAnswerTop: {
      pt: {
        question: "Posso usar o Claude Code no celular com o CloudCLI?",
        answer: "Sim. Rode o servidor no computador e abra no navegador do celular na mesma rede. O servidor npm escuta por padrão em todas as interfaces (HOST 0.0.0.0); defina HOST=127.0.0.1 se só o computador deve acessar. O app de desktop fica em 127.0.0.1 enquanto o acesso de rede estiver desligado.",
        bullets: [
          "Defina HOST=127.0.0.1 para limitar o servidor npm ao seu computador.",
          "A primeira visita a uma instalação nova cria a única conta.",
          "O servidor em si usa HTTP sem criptografia."
        ],
        updatedDate: "2027-01-01"
      }
    },
    toc: [
      {
        label: "Resposta rápida",
        anchor: "quick-answer"
      },
      {
        label: "Antes de instalar",
        anchor: "before-you-install"
      },
      {
        label: "Como obter o CloudCLI",
        anchor: "get-it"
      },
      {
        label: "Visão geral",
        anchor: "at-a-glance"
      },
      {
        label: "O que o CloudCLI faz",
        anchor: "what-is-cloud-cli"
      },
      {
        label: "Como instalar o CloudCLI",
        anchor: "setup"
      },
      {
        label: "Modelos locais compatíveis",
        anchor: "local-models"
      },
      {
        label: "Exemplos de uso",
        anchor: "usage"
      },
      {
        label: "Rede, login e dados",
        anchor: "network-and-data"
      },
      {
        label: "Erros comuns",
        anchor: "common-mistakes"
      },
      {
        label: "O que pesar",
        anchor: "who-should-not-use"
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
        label: "Leitura relacionada",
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
            text: "O CloudCLI é uma interface web e de desktop que gerencia sessões de agentes, arquivos, Git e um terminal no computador onde é executado."
          },
          {
            type: "plain-terms",
            text: "Você instala o agente desejado, entra com sua assinatura ou chave de API e o controla pelo navegador ou pelo app em vez do terminal."
          }
        ],
        items: [
          "Agentes: Claude Code, Cursor CLI, Codex e OpenCode; o README atual também lista o Antigravity, incluído no código em 30 de dezembro de 2026. Cada um envia prompts ao provedor configurado.",
          "A versão 1.37.15 saiu em 27 de dezembro de 2026; a alteração de código mais recente é de 30 de dezembro de 2026.",
          "A interface auto-hospedada tem licença AGPL-3.0-or-later e é gratuita; o CloudCLI Cloud, hospedado, começa em €7 por mês, segundo o fornecedor.",
          "Fabricante: Siteboon AI B.V., Hilversum, Holanda."
        ],
        callouts: [
          {
            type: "note",
            text: "Fontes lidas em 25 de dezembro de 2026 e 1º de janeiro de 2027. A PromptQuorum não instalou, executou nem testou o CloudCLI."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar o CloudCLI",
        content: "**Decida quem deve conseguir acessar o servidor antes de iniciá-lo.**",
        items: [
          "`npx @cloudcli-ai/cloudcli` mostra um endereço localhost, mas por padrão escuta em todas as interfaces; detalhes em Rede, login e dados.",
          "Limite conhecido: os instaladores de desktop são mais antigos que a versão do npm, e o de Mac é só para Apple Silicon.",
          "Cuidado: quem faz login ganha um shell na sua máquina com o usuário que iniciou o CloudCLI.",
          "Execuções iniciadas pela API REST não esperam aprovação: segundo o README, usam `bypassPermissions` se a requisição não definir outro modo.",
          "Alternativas: [opcode](/pt/power-local-llm/opcode-review), [T3 Code](/pt/power-local-llm/t3-code-review), [Orca](/pt/power-local-llm/orca-review) ou [Emdash](/pt/power-local-llm/emdash-review)."
        ],
        note: "Lido em 1º de janeiro de 2027."
      },
      getIt: {
        id: "get-it",
        title: "Como obter o CloudCLI",
        content: [
          "**Escolha o app de desktop para instalar com duplo clique ou rode o servidor com um comando npm (Node.js 22 ou superior).** O agente de programação é instalado separadamente."
        ],
        columns: [
          "Opção",
          "Onde obter"
        ],
        rows: [
          {
            "Opção": "App para macOS",
            "Onde obter": "[cloudcli.ai/download/macos](https://cloudcli.ai/download/macos) (DMG, Apple Silicon)"
          },
          {
            "Opção": "App para Windows",
            "Onde obter": "[cloudcli.ai/download/windows](https://cloudcli.ai/download/windows) (EXE, x64)"
          },
          {
            "Opção": "App para Linux",
            "Onde obter": "[GitHub v1.37.9](https://github.com/siteboon/claudecodeui/releases/tag/v1.37.9) (.deb, amd64)"
          },
          {
            "Opção": "npm (auto-hospedado)",
            "Onde obter": "`npx @cloudcli-ai/cloudcli`"
          },
          {
            "Opção": "Docker Sandbox (experimental)",
            "Onde obter": "`npx @cloudcli-ai/cloudcli@latest sandbox ~/my-project`"
          },
          {
            "Opção": "Site",
            "Onde obter": "[cloudcli.ai](https://cloudcli.ai)"
          },
          {
            "Opção": "Documentação",
            "Onde obter": "[cloudcli.ai/docs](https://cloudcli.ai/docs)"
          },
          {
            "Opção": "Código-fonte",
            "Onde obter": "[siteboon/claudecodeui](https://github.com/siteboon/claudecodeui)"
          },
          {
            "Opção": "README",
            "Onde obter": "[README](https://github.com/siteboon/claudecodeui#readme)"
          },
          {
            "Opção": "Política de privacidade",
            "Onde obter": "[cloudcli.ai/privacy](https://cloudcli.ai/privacy)"
          }
        ],
        note: "Na conferência de 1º de janeiro de 2027, os downloads de desktop apontavam para a versão 1.37.9 de 16 de novembro de 2026; a versão 1.37.15 não traz arquivos de desktop."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "Visão geral",
        columns: [
          "Característica",
          "CloudCLI"
        ],
        rows: [
          {
            "Característica": "Versão",
            CloudCLI: "1.37.15 (instaladores de desktop: 1.37.9)"
          },
          {
            "Característica": "Última atualização do projeto",
            CloudCLI: "30 de dezembro de 2026"
          },
          {
            "Característica": "Licença",
            CloudCLI: "AGPL-3.0-or-later, com termos adicionais da seção 7"
          },
          {
            "Característica": "Plataformas",
            CloudCLI: "macOS, Windows, Linux; celulares pelo navegador"
          },
          {
            "Característica": "Preço",
            CloudCLI: "Auto-hospedado grátis; CloudCLI Cloud a partir de €7 por mês"
          },
          {
            "Característica": "Modelos",
            CloudCLI: "Nenhum incluído; use sua assinatura ou chave de API"
          },
          {
            "Característica": "Modo agente",
            CloudCLI: "Sim, pelos agentes conectados"
          },
          {
            "Característica": "MCP",
            CloudCLI: "Gerenciamento de servidores na interface, segundo o README"
          },
          {
            "Característica": "Hardware",
            CloudCLI: "Node.js 22 ou superior para npm; instaladores para Mac com Apple Silicon e Windows x64"
          }
        ]
      },
      whatIs: {
        id: "what-is-cloud-cli",
        title: "O que o CloudCLI faz",
        content: [
          "**O CloudCLI dá aos agentes de programação uma interface comum com chat, explorador e editor de arquivos, Git, terminal e histórico de sessões.** Segundo a documentação, ele encontra as sessões existentes na pasta ~/.claude, então o trabalho iniciado no terminal aparece na interface.",
          "O README também descreve um sistema de plugins, uma ferramenta de navegador para agentes que precisa ser ativada e uma integração opcional com o TaskMaster AI. O site cita ainda o Gemini CLI, que o README e o guia de instalação não listam.",
          "O repositório traz traduções da interface em 15 idiomas, entre eles português do Brasil, alemão, espanhol, francês, japonês, coreano e chinês simplificado."
        ]
      },
      setup: {
        id: "setup",
        title: "Como instalar o CloudCLI",
        numberedItems: [
          "Instale o Node.js 22 ou superior, depois o agente de programação desejado e faça login nele.",
          "Inicie o servidor só para o seu computador: `HOST=127.0.0.1 npx @cloudcli-ai/cloudcli`.",
          "Abra `http://localhost:3001`; as sessões existentes são detectadas sozinhas.",
          "Crie a conta no primeiro acesso, antes que outra pessoa o faça.",
          "Para outros aparelhos, inicie sem HOST e coloque um proxy reverso com HTTPS se o servidor for acessível pela internet."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Modelos locais compatíveis",
        columns: [
          "Parte",
          "O que dizem as fontes"
        ],
        rows: [
          {
            Parte: "Modelos",
            "O que dizem as fontes": "O CloudCLI não hospeda nenhum; o agente conectado decide qual modelo responde"
          },
          {
            Parte: "Claude Code",
            "O que dizem as fontes": "Pode apontar para outro endpoint compatível com a Anthropic; o funcionamento depende do agente"
          },
          {
            Parte: "Voz (opcional)",
            "O que dizem as fontes": "Qualquer backend de áudio compatível com OpenAI; o README cita também um servidor local"
          },
          {
            Parte: "Modelos próprios",
            "O que dizem as fontes": "Os seletores também mostram seus modelos personalizados"
          }
        ]
      },
      usage: {
        id: "usage",
        title: "Exemplos de uso",
        items: [
          "**Continuar uma sessão do terminal.** As sessões da pasta `~/.claude` aparecem na interface.",
          "**Comandar do sofá.** Abra `[yourip]:3001` no celular e responda aos pedidos de permissão no chat.",
          "**Revisar mudanças.** Ver, preparar e fazer commit no explorador Git.",
          "**Enfileirar trabalho.** Envie a próxima mensagem enquanto o agente trabalha, ou agende.",
          "**Automatizar.** Dispare execuções pelas suas ferramentas via `/api/agent` com uma chave de API."
        ]
      },
      privacy: {
        id: "network-and-data",
        title: "Rede, login e dados",
        content: [
          "**Onde o CloudCLI escuta depende de como você o inicia.** O servidor npm usa HOST 0.0.0.0 se nada mudar, então outros aparelhos da mesma rede chegam à tela de login; a documentação usa isso para o acesso pelo celular. O app de desktop usa 127.0.0.1 por padrão.",
          "A auto-hospedagem é para um único usuário: a primeira visita cria a única conta, sem troca de senha nem redefinição por e-mail. Se o servidor for acessível pela internet, a documentação recomenda HTTPS por meio de um proxy reverso."
        ],
        items: [
          "As ferramentas do Claude Code vêm desativadas; as permissões que você ativar são gravadas nas configurações ~/.claude e valem também para a versão de terminal.",
          "A política de privacidade declara que não cobre o software de código aberto auto-hospedado; ela trata do site, do serviço em nuvem e dos apps.",
          "O repositório lista três alertas de segurança críticos publicados em março de 2026 (injeção de comandos e execução remota de código), marcados como corrigidos nas versões 1.24.0 e 1.25.0. Use uma versão atual."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        items: [
          "**Deixar HOST no padrão em rede compartilhada.** Quem alcançar o servidor vê a tela de login, e um usuário logado ganha um shell.",
          "**Esquecer o modo de permissão da API.** Execuções via API pulam aprovações sem `permissionMode`.",
          "**Ligar o pular pedidos de permissão.** Todas as ferramentas rodam sem perguntar.",
          "**Instalar repositório de plugin privado sem credenciais git.** O servidor não responde a pedidos de senha e a instalação falha."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "O que pesar",
        items: [
          "**Não é um motor de modelos locais.** A documentação diz que o CloudCLI não vende nem hospeda modelos. O Claude Code pode apontar para outro endpoint compatível com a Anthropic, e o funcionamento de um modelo depende do agente.",
          "**Assinatura dos instaladores.** A configuração de build pede a notarização da Apple para o app de Mac; não encontramos informação sobre a assinatura do instalador do Windows.",
          "**App Android.** Segundo o README, o app da Google Play funciona com o CloudCLI Cloud e não se conecta a um servidor auto-hospedado; nesse caso use o navegador do celular."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "CloudCLI em comparação com as alternativas",
        content: [
          "Estas ferramentas também colocam uma interface em volta dos agentes de programação, com escopos diferentes."
        ],
        columns: [
          "Ferramenta",
          "Escolha quando",
          "Preço"
        ],
        rows: [
          {
            Ferramenta: "CloudCLI",
            "Escolha quando": "Você quer uma interface no navegador acessível de outros aparelhos",
            "Preço": "Auto-hospedado grátis; nuvem paga"
          },
          {
            Ferramenta: "[opcode](/pt/power-local-llm/opcode-review)",
            "Escolha quando": "Só precisa de uma interface de desktop para o Claude Code",
            "Preço": "Grátis (código aberto)"
          },
          {
            Ferramenta: "[T3 Code](/pt/power-local-llm/t3-code-review)",
            "Escolha quando": "Quer uma interface de desktop, web e celular para seus agentes",
            "Preço": "Grátis (código aberto)"
          },
          {
            Ferramenta: "[Orca](/pt/power-local-llm/orca-review)",
            "Escolha quando": "Quer agentes em paralelo em git worktrees",
            "Preço": "Grátis (código aberto)"
          },
          {
            Ferramenta: "[Emdash](/pt/power-local-llm/emdash-review)",
            "Escolha quando": "Quer muitos CLIs de agentes em worktrees, também via SSH",
            "Preço": "Grátis (código aberto)"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "CloudCLI é o mesmo que Claude Code UI?",
            a: "Sim. O repositório se chama claudecodeui e chama o projeto de CloudCLI, também conhecido como Claude Code UI. Ele não é feito pela Anthropic."
          },
          {
            q: "O preço do CloudCLI Cloud inclui impostos?",
            a: "Os termos dizem que os preços são exibidos sem IVA e outros impostos, salvo indicação em contrário. O acesso ao modelo é cobrado à parte pelo provedor do agente."
          },
          {
            q: "Como redefinir uma senha esquecida?",
            a: "A documentação orienta a mover o arquivo de banco de dados local (por padrão ~/.cloudcli/auth.db) e criar uma conta nova; as configurações guardadas nele são zeradas."
          },
          {
            q: "Para onde vão os prompts?",
            a: "Para o provedor de IA configurado em cada agente, sob os termos dele. O CloudCLI é a interface em volta."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: "O CloudCLI combina com desenvolvedores que já pagam por um agente de programação e querem acompanhá-lo e conduzi-lo pelo navegador, inclusive por um celular na mesma rede. Antes de tudo, defina HOST e crie a conta, mantenha a versão atualizada e use HTTPS no acesso remoto. Se você procura um modelo rodando no próprio hardware, o CloudCLI sozinho não oferece isso."
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[CloudCLI](https://cloudcli.ai) — site, preços e página de código aberto, lidos em 25 de dezembro de 2026.",
          "[GitHub](https://github.com/siteboon/claudecodeui) — README, licença e dados do repositório.",
          "[server/index.ts](https://github.com/siteboon/claudecodeui/blob/v1.37.14/server/index.ts) — endereço de escuta padrão.",
          "[electron/localServer.js](https://github.com/siteboon/claudecodeui/blob/main/electron/localServer.js) — endereço de escuta do app de desktop.",
          "[Releases](https://github.com/siteboon/claudecodeui/releases) — versões e arquivos de desktop.",
          "[Security advisories](https://github.com/siteboon/claudecodeui/security/advisories) — alertas publicados e versões corrigidas.",
          "[Docs: remote server](https://cloudcli.ai/docs/installation/remote-server) — HTTP, proxy reverso e acesso ao shell.",
          "[Docs: login and accounts](https://cloudcli.ai/docs/configuration/login-and-accounts) — conta única e redefinição de senha.",
          "[Privacy policy](https://cloudcli.ai/privacy) — empresa e alcance.",
          "[Terms](https://cloudcli.ai/terms) — impostos e empresa.",
          "[README](https://github.com/siteboon/claudecodeui#readme) e [versão 1.37.15](https://github.com/siteboon/claudecodeui/releases/tag/v1.37.15), lidos em 1º de janeiro de 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leitura relacionada",
        items: [
          "[Análise do opcode](/pt/power-local-llm/opcode-review) — uma interface de desktop para o Claude Code.",
          "[Análise do T3 Code](/pt/power-local-llm/t3-code-review) — uma interface para os agentes que você já usa.",
          "[Análise do Orca](/pt/power-local-llm/orca-review) — agentes em paralelo em git worktrees.",
          "[Análise do Emdash](/pt/power-local-llm/emdash-review) — CLIs de agentes lado a lado.",
          "[Diretório de apps de IA local](/pt/directory) — mais ferramentas de IA local."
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
    heroImage: "/images/cloud-cli-review-hero-ar.webp",
    title: "مراجعة CloudCLI: تشغيل Claude Code من المتصفح والهاتف",
    seoTitle: "مراجعة CloudCLI: تشغيل Claude Code من المتصفح والهاتف",
    intro: "CloudCLI، ويُعرف أيضا باسم Claude Code UI، واجهة ويب وسطح مكتب مفتوحة المصدر لأدوات وكلاء البرمجة مثل Claude Code وCodex وCursor CLI، تنشرها [Siteboon AI B.V.](https://cloudcli.ai/privacy) في هولندا. تعتمد هذه المراجعة على الموقع الرسمي والتوثيق والشيفرة المصدرية.",
    metaDescription: "مراجعة CloudCLI: استخدم جلسات Claude Code وCodex وCursor CLI من المتصفح أو الهاتف. الاستضافة الذاتية مجانية، مع خطوات الإعداد والشبكة والقيود.",
    twitterDescription: "مراجعة CloudCLI: استخدم جلسات Claude Code وCodex وCursor CLI من المتصفح أو الهاتف. الاستضافة الذاتية مجانية، مع خطوات الإعداد والشبكة والقيود.",
    audience: "المطورون الذين يستخدمون Claude Code أو Codex أو Cursor CLI أو OpenCode ويريدون واجهة في المتصفح أو سطح المكتب ويحتاجون إلى معرفة ما يمكن الوصول إليه على شبكتهم.",
    readTime: "5 دقائق للقراءة",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "مراجعة CloudCLI",
    targetKeywords: [
      "مراجعة cloudcli",
      "claude code ui",
      "cloudcli",
      "واجهة ويب claude code",
      "استضافة cloudcli ذاتياً",
      "claude code على الهاتف"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Apple Silicon"
    ],
    leadAnswerBlock: "**يعرض CloudCLI جلسات Claude Code وCodex وCursor CLI في المتصفح على الحاسوب أو الهاتف، بما فيها الجلسات التي بدأتها في الطرفية.** **الواجهة المستضافة ذاتيا مجانية ومفتوحة المصدر وتستخدم حساباتك لدى الوكلاء.**",
    quickAnswerTop: {
      ar: {
        question: "هل أستطيع استخدام Claude Code من هاتفي عبر CloudCLI؟",
        answer: "نعم. شغّل الخادم على حاسوبك وافتحه في متصفح الهاتف على الشبكة نفسها. خادم npm يستمع افتراضيا على كل الواجهات (HOST 0.0.0.0)؛ اضبط HOST=127.0.0.1 إذا أردت أن يصل إليه حاسوبك فقط. وتقتصر تطبيقات سطح المكتب على 127.0.0.1 ما لم تفعّل الوصول عبر الشبكة.",
        bullets: [
          "اضبط HOST=127.0.0.1 لقصر خادم npm على جهازك.",
          "أول زيارة لتثبيت جديد تنشئ حسابه الوحيد.",
          "الخادم نفسه يستخدم HTTP غير مشفّر."
        ],
        updatedDate: "2027-01-01"
      }
    },
    toc: [
      {
        label: "إجابة سريعة",
        anchor: "quick-answer"
      },
      {
        label: "قبل التثبيت",
        anchor: "before-you-install"
      },
      {
        label: "الحصول على CloudCLI",
        anchor: "get-it"
      },
      {
        label: "نظرة سريعة",
        anchor: "at-a-glance"
      },
      {
        label: "ماذا يفعل CloudCLI",
        anchor: "what-is-cloud-cli"
      },
      {
        label: "إعداد CloudCLI",
        anchor: "setup"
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
        label: "الشبكة وتسجيل الدخول والبيانات",
        anchor: "network-and-data"
      },
      {
        label: "أخطاء شائعة",
        anchor: "common-mistakes"
      },
      {
        label: "ما ينبغي موازنته",
        anchor: "who-should-not-use"
      },
      {
        label: "البدائل",
        anchor: "vs-alternatives"
      },
      {
        label: "أسئلة شائعة",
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
            text: "‏CloudCLI واجهة ويب وسطح مكتب تدير جلسات الوكلاء والملفات وGit وطرفية على الجهاز الذي تعمل عليه."
          },
          {
            type: "plain-terms",
            text: "تثبّت الوكيل الذي تريده وتسجّل الدخول باشتراكك أو بمفتاح API وتتحكم فيه من المتصفح أو التطبيق بدلاً من الطرفية."
          }
        ],
        items: [
          "الوكلاء: Claude Code وCursor CLI وCodex وOpenCode؛ ويذكر README الحالي أيضا Antigravity المضاف إلى الشيفرة في 30 ديسمبر 2026. يرسل كل منها المطالبات إلى مزوّده المضبوط.",
          "صدر الإصدار 1.37.15 في 27 ديسمبر 2026، وآخر تغيير في الشيفرة بتاريخ 30 ديسمبر 2026.",
          "الواجهة المستضافة ذاتياً مرخّصة بموجب AGPL-3.0-or-later ومجانية، وتبدأ الخدمة المستضافة CloudCLI Cloud من €7 شهرياً بحسب الشركة.",
          "المطوّر: Siteboon AI B.V.، هيلفرسوم، هولندا."
        ],
        callouts: [
          {
            type: "note",
            text: "قُرئت المصادر في 25 ديسمبر 2026 و1 يناير 2027. لم تثبّت PromptQuorum أداة CloudCLI ولم تشغّلها ولم تختبرها."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "قبل تثبيت CloudCLI",
        content: "**قرر من يحق له الوصول إلى الخادم قبل تشغيله.**",
        items: [
          "يعرض `npx @cloudcli-ai/cloudcli` عنوان localhost، لكن الاستماع الافتراضي على كل الواجهات؛ التفاصيل في قسم الشبكة وتسجيل الدخول والبيانات.",
          "قيد معروف: مثبّتات سطح المكتب أقدم من إصدار npm، ومثبّت Mac مخصص لمعالجات Apple Silicon فقط.",
          "احذر: من يسجّل الدخول يحصل على صدفة أوامر على جهازك بصلاحيات المستخدم الذي شغّل CloudCLI.",
          "التشغيلات التي تبدأ عبر REST API لا تنتظر الموافقة: بحسب README تستخدم `bypassPermissions` ما لم يحدد الطلب وضعا آخر.",
          "البدائل: [opcode](/ar/power-local-llm/opcode-review) أو [T3 Code](/ar/power-local-llm/t3-code-review) أو [Orca](/ar/power-local-llm/orca-review) أو [Emdash](/ar/power-local-llm/emdash-review)."
        ],
        note: "قُرئ في 1 يناير 2027."
      },
      getIt: {
        id: "get-it",
        title: "الحصول على CloudCLI",
        content: [
          "**اختر تطبيق سطح المكتب للتثبيت بنقرتين، أو شغّل الخادم بأمر npm واحد (يتطلب Node.js 22 أو أحدث).** ويُثبَّت وكيل البرمجة بشكل منفصل."
        ],
        columns: [
          "الخيار",
          "مكان الحصول عليه"
        ],
        rows: [
          {
            "الخيار": "تطبيق macOS",
            "مكان الحصول عليه": "[cloudcli.ai/download/macos](https://cloudcli.ai/download/macos) (DMG، Apple Silicon)"
          },
          {
            "الخيار": "تطبيق Windows",
            "مكان الحصول عليه": "[cloudcli.ai/download/windows](https://cloudcli.ai/download/windows) (EXE، x64)"
          },
          {
            "الخيار": "تطبيق Linux",
            "مكان الحصول عليه": "[GitHub v1.37.9](https://github.com/siteboon/claudecodeui/releases/tag/v1.37.9) (.deb، amd64)"
          },
          {
            "الخيار": "npm (استضافة ذاتية)",
            "مكان الحصول عليه": "`npx @cloudcli-ai/cloudcli`"
          },
          {
            "الخيار": "Docker Sandbox (تجريبي)",
            "مكان الحصول عليه": "`npx @cloudcli-ai/cloudcli@latest sandbox ~/my-project`"
          },
          {
            "الخيار": "الموقع",
            "مكان الحصول عليه": "[cloudcli.ai](https://cloudcli.ai)"
          },
          {
            "الخيار": "الوثائق",
            "مكان الحصول عليه": "[cloudcli.ai/docs](https://cloudcli.ai/docs)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "مكان الحصول عليه": "[siteboon/claudecodeui](https://github.com/siteboon/claudecodeui)"
          },
          {
            "الخيار": "README",
            "مكان الحصول عليه": "[README](https://github.com/siteboon/claudecodeui#readme)"
          },
          {
            "الخيار": "سياسة الخصوصية",
            "مكان الحصول عليه": "[cloudcli.ai/privacy](https://cloudcli.ai/privacy)"
          }
        ],
        note: "عند التحقق في 1 يناير 2027 كانت تنزيلات سطح المكتب تشير إلى الإصدار 1.37.9 بتاريخ 16 نوفمبر 2026؛ ولا يحمل الإصدار 1.37.15 ملفات سطح مكتب."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "نظرة سريعة",
        columns: [
          "الخاصية",
          "CloudCLI"
        ],
        rows: [
          {
            "الخاصية": "الإصدار",
            CloudCLI: "1.37.15 (مثبّتات سطح المكتب: 1.37.9)"
          },
          {
            "الخاصية": "آخر تحديث للمشروع",
            CloudCLI: "30 ديسمبر 2026"
          },
          {
            "الخاصية": "الترخيص",
            CloudCLI: "AGPL-3.0-or-later مع شروط إضافية بموجب القسم 7"
          },
          {
            "الخاصية": "المنصات",
            CloudCLI: "macOS وWindows وLinux؛ والهواتف عبر المتصفح"
          },
          {
            "الخاصية": "السعر",
            CloudCLI: "الاستضافة الذاتية مجانية؛ CloudCLI Cloud من €7 شهرياً"
          },
          {
            "الخاصية": "النماذج",
            CloudCLI: "لا توجد نماذج مضمّنة؛ استخدم اشتراكك أو مفتاح API"
          },
          {
            "الخاصية": "وضع الوكيل",
            CloudCLI: "نعم، عبر وكلاء البرمجة المتصلين"
          },
          {
            "الخاصية": "MCP",
            CloudCLI: "إدارة الخوادم من الواجهة بحسب README"
          },
          {
            "الخاصية": "العتاد",
            CloudCLI: "Node.js 22 أو أحدث لنسخة npm؛ ومثبّتات لأجهزة Mac بمعالج Apple Silicon وWindows x64"
          }
        ]
      },
      whatIs: {
        id: "what-is-cloud-cli",
        title: "ماذا يفعل CloudCLI",
        content: [
          "**يمنح CloudCLI وكلاء البرمجة واجهة موحدة تضم الدردشة ومستكشف الملفات ومحررها وGit وطرفية وسجل الجلسات.** وتقول الوثائق إنه يكتشف الجلسات الموجودة في مجلد ‎~/.claude، فيظهر العمل الذي بدأته في الطرفية داخل الواجهة.",
          "ويصف ملف README كذلك نظام إضافات وأداة تصفح للوكلاء تُفعَّل يدوياً وتكاملاً اختيارياً مع TaskMaster AI. ويذكر الموقع أيضاً Gemini CLI الذي لا يرد في README ولا في دليل التثبيت.",
          "يحتوي المستودع على ترجمات للواجهة بخمس عشرة لغة، منها الألمانية والإسبانية والفرنسية واليابانية والكورية والصينية المبسطة والبرتغالية البرازيلية."
        ]
      },
      setup: {
        id: "setup",
        title: "إعداد CloudCLI",
        numberedItems: [
          "ثبّت Node.js 22 أو أحدث، ثم وكيل البرمجة الذي تريده وسجّل الدخول إليه.",
          "شغّل الخادم لحاسوبك فقط: `HOST=127.0.0.1 npx @cloudcli-ai/cloudcli`.",
          "افتح `http://localhost:3001`؛ تُكتشف الجلسات الموجودة تلقائيا.",
          "أنشئ الحساب في أول زيارة قبل أن يفعل غيرك.",
          "للأجهزة الأخرى شغّله دون ضبط HOST، وضع وكيلا عكسيا مع HTTPS إذا كان متاحا من الإنترنت."
        ]
      },
      localModels: {
        id: "local-models",
        title: "دعم النماذج المحلية",
        columns: [
          "الجزء",
          "ما تقوله المصادر"
        ],
        rows: [
          {
            "الجزء": "النماذج",
            "ما تقوله المصادر": "لا يستضيف CloudCLI أي نموذج؛ والوكيل المتصل هو ما يحدده"
          },
          {
            "الجزء": "Claude Code",
            "ما تقوله المصادر": "يمكن توجيهه إلى نقطة نهاية أخرى متوافقة مع Anthropic؛ وعمل النموذج يتوقف على الوكيل"
          },
          {
            "الجزء": "الصوت (اختياري)",
            "ما تقوله المصادر": "أي خلفية صوتية متوافقة مع OpenAI؛ ويذكر README خادما محليا أيضا"
          },
          {
            "الجزء": "نماذج مخصصة",
            "ما تقوله المصادر": "تعرض قوائم النماذج نماذجك الخاصة أيضا"
          }
        ]
      },
      usage: {
        id: "usage",
        title: "أمثلة على الاستخدام",
        items: [
          "**متابعة جلسة الطرفية.** تظهر جلسات مجلد `~/.claude` في الواجهة.",
          "**التحكم من بعيد.** افتح `[yourip]:3001` على الهاتف وأجب عن طلبات الأذونات في المحادثة.",
          "**مراجعة التغييرات.** اعرضها وجهّزها وثبّتها في مستعرض Git.",
          "**ترتيب المهام.** أرسل الرسالة التالية أثناء عمل الوكيل أو جدولها.",
          "**الأتمتة.** ابدأ التشغيل من أدواتك عبر `/api/agent` بمفتاح API."
        ]
      },
      privacy: {
        id: "network-and-data",
        title: "الشبكة وتسجيل الدخول والبيانات",
        content: [
          "**يتوقف عنوان استماع CloudCLI على طريقة تشغيله.** يستخدم خادم npm القيمة HOST 0.0.0.0 ما لم تغيّرها، فتصل الأجهزة الأخرى على الشبكة نفسها إلى صفحة الدخول؛ وتستفيد الوثائق من ذلك للوصول من الهاتف. أما تطبيق سطح المكتب فيستخدم 127.0.0.1 افتراضياً.",
          "الاستضافة الذاتية لمستخدم واحد: أول زيارة تنشئ الحساب الوحيد، ولا يوجد تغيير لكلمة المرور ولا استعادة بالبريد. وإذا كان الخادم متاحاً من الإنترنت فتنصح الوثائق باستخدام HTTPS عبر وكيل عكسي."
        ],
        items: [
          "أدوات Claude Code معطّلة افتراضياً؛ وتُكتب الأذونات التي تفعّلها في إعدادات ‎~/.claude فتسري أيضاً على نسخة الطرفية.",
          "تنص سياسة الخصوصية على أنها لا تشمل البرنامج مفتوح المصدر المستضاف ذاتياً؛ فهي تخص الموقع والخدمة السحابية والتطبيقات.",
          "يدرج المستودع ثلاثة تنبيهات أمنية حرجة نُشرت في مارس 2026 (حقن أوامر وتنفيذ شيفرة عن بُعد)، وموسومة بأنها أُصلحت في 1.24.0 و1.25.0. استخدم إصداراً حديثاً."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        items: [
          "**ترك HOST الافتراضي على شبكة مشتركة.** من يصل إلى الخادم يرى صفحة الدخول، ومن يسجّل دخوله يحصل على طرفية.",
          "**نسيان وضع أذونات API.** تتجاوز تشغيلات API الموافقات دون `permissionMode`.",
          "**تفعيل تخطي طلبات الأذونات.** تعمل كل أداة دون سؤال.",
          "**تثبيت مستودع إضافة خاص دون بيانات git.** لا يستطيع الخادم الرد على طلب كلمة المرور فيفشل التثبيت."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "ما ينبغي موازنته",
        items: [
          "**ليس بيئة لتشغيل النماذج المحلية.** تقول الوثائق إن CloudCLI لا يبيع النماذج ولا يستضيفها. يمكن توجيه Claude Code إلى نقطة وصول أخرى متوافقة مع Anthropic، وعمل أي نموذج يتوقف على الوكيل.",
          "**توقيع المثبّتات.** تطلب إعدادات البناء توثيق Apple لتطبيق Mac؛ ولم نجد أي إشارة إلى توقيع مثبّت Windows.",
          "**تطبيق Android.** بحسب README يعمل تطبيق Google Play مع CloudCLI Cloud ولا يتصل بخادم مستضاف ذاتيا؛ استخدم متصفح الهاتف في هذه الحالة."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "CloudCLI مقارنة بالبدائل",
        content: [
          "تضيف هذه الأدوات أيضاً واجهة حول وكلاء البرمجة، بنطاقات مختلفة."
        ],
        columns: [
          "الأداة",
          "اخترها إذا",
          "السعر"
        ],
        rows: [
          {
            "الأداة": "CloudCLI",
            "اخترها إذا": "أردت واجهة في المتصفح تفتحها من أجهزة أخرى",
            "السعر": "ذاتياً مجاناً؛ السحابة مدفوعة"
          },
          {
            "الأداة": "[opcode](/ar/power-local-llm/opcode-review)",
            "اخترها إذا": "احتجت فقط إلى واجهة سطح مكتب لـ Claude Code",
            "السعر": "مجاني (مفتوح المصدر)"
          },
          {
            "الأداة": "[T3 Code](/ar/power-local-llm/t3-code-review)",
            "اخترها إذا": "أردت واجهة واحدة لسطح المكتب والويب والهاتف",
            "السعر": "مجاني (مفتوح المصدر)"
          },
          {
            "الأداة": "[Orca](/ar/power-local-llm/orca-review)",
            "اخترها إذا": "أردت وكلاء يعملون بالتوازي في git worktrees",
            "السعر": "مجاني (مفتوح المصدر)"
          },
          {
            "الأداة": "[Emdash](/ar/power-local-llm/emdash-review)",
            "اخترها إذا": "أردت أدوات وكلاء كثيرة في worktrees وعبر SSH أيضاً",
            "السعر": "مجاني (مفتوح المصدر)"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "أسئلة شائعة",
        faqs: [
          {
            q: "هل CloudCLI هو نفسه Claude Code UI؟",
            a: "نعم. يحمل المستودع اسم claudecodeui ويسمي المشروع CloudCLI، المعروف أيضاً باسم Claude Code UI. وليس من تطوير Anthropic."
          },
          {
            q: "هل يشمل سعر CloudCLI Cloud الضرائب؟",
            a: "تقول الشروط إن الأسعار معروضة دون ضريبة القيمة المضافة وغيرها ما لم يُذكر خلاف ذلك. ويُحاسب مزوّد الوكيل على استخدام النموذج بشكل منفصل."
          },
          {
            q: "كيف أستعيد كلمة مرور منسية؟",
            a: "بحسب الوثائق، انقل ملف قاعدة البيانات المحلي (افتراضياً ‎~/.cloudcli/auth.db) ثم أنشئ حساباً جديداً؛ وتُصفَّر الإعدادات المخزنة فيه."
          },
          {
            q: "إلى أين تذهب الأوامر؟",
            a: "إلى مزوّد الذكاء الاصطناعي المضبوط لكل وكيل ووفق شروطه. وCloudCLI هو الواجهة المحيطة به."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: "يناسب CloudCLI المطورين الذين يدفعون أصلاً لوكيل برمجة ويريدون متابعته وتوجيهه من المتصفح، بما في ذلك هاتف على الشبكة نفسها. ابدأ بضبط HOST وإنشاء الحساب، وحافظ على حداثة الإصدار، واستخدم HTTPS للوصول عن بُعد. وإذا أردت نموذجاً يعمل على عتادك فلن يوفّر CloudCLI ذلك وحده."
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[CloudCLI](https://cloudcli.ai) — الموقع وصفحة الأسعار وصفحة المصدر المفتوح، قُرئت في 25 ديسمبر 2026.",
          "[GitHub](https://github.com/siteboon/claudecodeui) — README والترخيص وبيانات المستودع.",
          "[server/index.ts](https://github.com/siteboon/claudecodeui/blob/v1.37.14/server/index.ts) — عنوان الاستماع الافتراضي.",
          "[electron/localServer.js](https://github.com/siteboon/claudecodeui/blob/main/electron/localServer.js) — عنوان استماع تطبيق سطح المكتب.",
          "[Releases](https://github.com/siteboon/claudecodeui/releases) — الإصدارات وملفات سطح المكتب.",
          "[Security advisories](https://github.com/siteboon/claudecodeui/security/advisories) — التنبيهات المنشورة والإصدارات المصلحة.",
          "[Docs: remote server](https://cloudcli.ai/docs/installation/remote-server) — HTTP والوكيل العكسي والوصول إلى الصدفة.",
          "[Docs: login and accounts](https://cloudcli.ai/docs/configuration/login-and-accounts) — الحساب الوحيد واستعادة كلمة المرور.",
          "[Privacy policy](https://cloudcli.ai/privacy) — الشركة ونطاق السياسة.",
          "[Terms](https://cloudcli.ai/terms) — الضرائب والشركة.",
          "[README](https://github.com/siteboon/claudecodeui#readme) و[الإصدار 1.37.15](https://github.com/siteboon/claudecodeui/releases/tag/v1.37.15)، قُرئا في 1 يناير 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[مراجعة opcode](/ar/power-local-llm/opcode-review) — واجهة سطح مكتب لـ Claude Code.",
          "[مراجعة T3 Code](/ar/power-local-llm/t3-code-review) — واجهة للوكلاء الذين تستخدمهم.",
          "[مراجعة Orca](/ar/power-local-llm/orca-review) — وكلاء بالتوازي في git worktrees.",
          "[مراجعة Emdash](/ar/power-local-llm/emdash-review) — أدوات وكلاء جنباً إلى جنب.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — المزيد من أدوات الذكاء الاصطناعي المحلي."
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
    heroImage: "/images/cloud-cli-review-hero-ko.webp",
    title: "CloudCLI 리뷰: 휴대폰 브라우저에서 Claude Code",
    seoTitle: "CloudCLI 리뷰: 휴대폰 브라우저에서 Claude Code",
    intro: "CloudCLI(Claude Code UI라고도 함)는 Claude Code, Codex, Cursor CLI 같은 코딩 에이전트 CLI를 위한 오픈소스 웹·데스크톱 화면이며 네덜란드의 [Siteboon AI B.V.](https://cloudcli.ai/privacy)가 공개합니다. 이 리뷰는 공식 사이트, 문서, 소스 코드를 바탕으로 합니다.",
    metaDescription: "CloudCLI 리뷰: Claude Code, Codex, Cursor CLI 세션을 브라우저나 휴대폰에서 사용합니다. 자체 호스팅은 무료. 설치, 네트워크 설정과 한계를 정리했습니다.",
    twitterDescription: "CloudCLI 리뷰: Claude Code, Codex, Cursor CLI 세션을 브라우저나 휴대폰에서 사용합니다. 자체 호스팅은 무료. 설치, 네트워크 설정과 한계를 정리했습니다.",
    audience: "Claude Code, Codex, Cursor CLI, OpenCode를 사용하며 브라우저나 데스크톱 화면을 원하고, 네트워크에 무엇이 노출되는지 알아야 하는 개발자.",
    readTime: "5분 읽기",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "CloudCLI 리뷰",
    targetKeywords: [
      "cloudcli 리뷰",
      "claude code ui",
      "cloudcli",
      "claude code 웹 ui",
      "cloudcli 셀프 호스팅",
      "휴대폰에서 claude code"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Apple Silicon"
    ],
    leadAnswerBlock: "**CloudCLI는 터미널에서 시작한 것까지 Claude Code, Codex, Cursor CLI 세션을 컴퓨터나 휴대폰 브라우저에서 보여 줍니다.** **자체 호스팅 화면은 무료 오픈소스이며 본인의 에이전트 계정을 씁니다.**",
    quickAnswerTop: {
      ko: {
        question: "CloudCLI로 휴대폰에서 Claude Code를 쓸 수 있나요?",
        answer: "네. 컴퓨터에서 서버를 실행하고 같은 네트워크의 휴대폰 브라우저로 엽니다. npm 서버는 기본적으로 모든 인터페이스에서 수신합니다(HOST 0.0.0.0). 내 컴퓨터에서만 접속하려면 HOST=127.0.0.1로 설정합니다. 데스크톱 앱은 네트워크 접속을 켜지 않으면 127.0.0.1만 사용합니다.",
        bullets: [
          "HOST=127.0.0.1로 npm 서버를 내 컴퓨터로 제한할 수 있습니다.",
          "새 설치에 처음 접속하면 유일한 계정이 만들어집니다.",
          "서버 자체는 암호화되지 않은 HTTP를 사용합니다."
        ],
        updatedDate: "2027-01-01"
      }
    },
    toc: [
      {
        label: "빠른 답변",
        anchor: "quick-answer"
      },
      {
        label: "설치 전 확인",
        anchor: "before-you-install"
      },
      {
        label: "CloudCLI 받기",
        anchor: "get-it"
      },
      {
        label: "한눈에 보기",
        anchor: "at-a-glance"
      },
      {
        label: "CloudCLI의 기능",
        anchor: "what-is-cloud-cli"
      },
      {
        label: "CloudCLI 설치 방법",
        anchor: "setup"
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
        label: "네트워크·로그인·데이터",
        anchor: "network-and-data"
      },
      {
        label: "자주 하는 실수",
        anchor: "common-mistakes"
      },
      {
        label: "따져 볼 점",
        anchor: "who-should-not-use"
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
            text: "CloudCLI는 실행 중인 컴퓨터의 에이전트 세션, 파일, Git, 터미널을 관리하는 웹·데스크톱 UI입니다."
          },
          {
            type: "plain-terms",
            text: "원하는 에이전트를 설치하고 본인의 구독이나 API 키로 로그인한 뒤, 터미널 대신 브라우저나 앱에서 조작합니다."
          }
        ],
        items: [
          "에이전트: Claude Code, Cursor CLI, Codex, OpenCode. 현재 README에는 2026년 12월 30일 코드에 추가된 Antigravity도 있습니다. 각자 설정된 제공업체로 프롬프트를 보냅니다.",
          "버전 1.37.15는 2026년 12월 27일에 출시되었고 최근 코드 변경은 2026년 12월 30일입니다.",
          "셀프 호스팅 UI는 AGPL-3.0-or-later 라이선스로 무료이며, 호스팅형 CloudCLI Cloud는 업체에 따르면 월 €7부터입니다.",
          "개발사: 네덜란드 힐베르쉼의 Siteboon AI B.V."
        ],
        callouts: [
          {
            type: "note",
            text: "출처는 2026년 12월 25일과 2027년 1월 1일에 확인했습니다. PromptQuorum은 CloudCLI를 설치하거나 실행하거나 테스트하지 않았습니다."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "CloudCLI를 설치하기 전에",
        content: "**실행하기 전에 누가 서버에 접속할 수 있어야 하는지 정하십시오.**",
        items: [
          "`npx @cloudcli-ai/cloudcli`는 localhost 주소를 표시하지만 기본 수신 범위는 모든 인터페이스입니다. 자세한 내용은 네트워크, 로그인, 데이터 항목을 참고하십시오.",
          "알려진 제한: 데스크톱 설치 파일은 npm 버전보다 오래되었고, Mac 설치 파일은 Apple Silicon 전용입니다.",
          "주의: 로그인한 사람은 CloudCLI를 실행한 사용자 권한으로 셸을 얻습니다.",
          "REST API로 시작한 실행은 승인을 기다리지 않습니다. README에 따르면 요청에서 다른 모드를 정하지 않으면 `bypassPermissions`를 사용합니다.",
          "대안: [opcode](/ko/power-local-llm/opcode-review), [T3 Code](/ko/power-local-llm/t3-code-review), [Orca](/ko/power-local-llm/orca-review), [Emdash](/ko/power-local-llm/emdash-review)."
        ],
        note: "2027년 1월 1일에 확인."
      },
      getIt: {
        id: "get-it",
        title: "CloudCLI 받기",
        content: [
          "**더블 클릭 설치는 데스크톱 앱을, 서버 실행은 npm 명령 하나(Node.js 22 이상)를 선택하십시오.** 코딩 에이전트는 따로 설치합니다."
        ],
        columns: [
          "방식",
          "받는 곳"
        ],
        rows: [
          {
            "방식": "macOS 데스크톱 앱",
            "받는 곳": "[cloudcli.ai/download/macos](https://cloudcli.ai/download/macos) (DMG, Apple Silicon)"
          },
          {
            "방식": "Windows 데스크톱 앱",
            "받는 곳": "[cloudcli.ai/download/windows](https://cloudcli.ai/download/windows) (EXE, x64)"
          },
          {
            "방식": "Linux 데스크톱 앱",
            "받는 곳": "[GitHub v1.37.9](https://github.com/siteboon/claudecodeui/releases/tag/v1.37.9) (.deb, amd64)"
          },
          {
            "방식": "npm(셀프 호스팅)",
            "받는 곳": "`npx @cloudcli-ai/cloudcli`"
          },
          {
            "방식": "Docker Sandbox(실험적)",
            "받는 곳": "`npx @cloudcli-ai/cloudcli@latest sandbox ~/my-project`"
          },
          {
            "방식": "웹사이트",
            "받는 곳": "[cloudcli.ai](https://cloudcli.ai)"
          },
          {
            "방식": "문서",
            "받는 곳": "[cloudcli.ai/docs](https://cloudcli.ai/docs)"
          },
          {
            "방식": "소스 코드",
            "받는 곳": "[siteboon/claudecodeui](https://github.com/siteboon/claudecodeui)"
          },
          {
            "방식": "README",
            "받는 곳": "[README](https://github.com/siteboon/claudecodeui/blob/main/docs/README.ko.md) (한국어판)"
          },
          {
            "방식": "개인정보처리방침",
            "받는 곳": "[cloudcli.ai/privacy](https://cloudcli.ai/privacy)"
          }
        ],
        note: "2027년 1월 1일 확인 시 데스크톱 다운로드는 2026년 11월 16일의 1.37.9를 가리켰고, 1.37.15 릴리스에는 데스크톱 파일이 없습니다."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "한눈에 보기",
        columns: [
          "항목",
          "CloudCLI"
        ],
        rows: [
          {
            "항목": "버전",
            CloudCLI: "1.37.15 (데스크톱 설치 파일: 1.37.9)"
          },
          {
            "항목": "프로젝트 마지막 업데이트",
            CloudCLI: "2026년 12월 30일"
          },
          {
            "항목": "라이선스",
            CloudCLI: "AGPL-3.0-or-later, 제7조 추가 조건 포함"
          },
          {
            "항목": "플랫폼",
            CloudCLI: "macOS, Windows, Linux. 휴대폰은 브라우저 사용"
          },
          {
            "항목": "가격",
            CloudCLI: "셀프 호스팅 무료, CloudCLI Cloud 월 €7부터"
          },
          {
            "항목": "모델",
            CloudCLI: "내장 없음. 본인 구독이나 API 키 사용"
          },
          {
            "항목": "에이전트 모드",
            CloudCLI: "있음(연결한 코딩 에이전트를 통해)"
          },
          {
            "항목": "MCP",
            CloudCLI: "README에 따르면 UI에서 서버 관리"
          },
          {
            "항목": "하드웨어",
            CloudCLI: "npm은 Node.js 22 이상, 데스크톱 설치 파일은 Apple Silicon Mac과 x64 Windows"
          }
        ]
      },
      whatIs: {
        id: "what-is-cloud-cli",
        title: "CloudCLI의 기능",
        content: [
          "**CloudCLI는 채팅, 파일 탐색기와 편집기, Git, 셸 터미널, 세션 기록을 갖춘 공통 화면을 코딩 에이전트에 제공합니다.** 문서에 따르면 ~/.claude 폴더의 기존 세션을 찾아내므로 터미널에서 시작한 작업도 화면에 나타납니다.",
          "README에는 플러그인 시스템, 켜서 사용하는 에이전트용 브라우저 도구, 선택형 TaskMaster AI 연동도 설명되어 있습니다. 웹사이트는 Gemini CLI도 언급하지만 README와 설치 안내서에는 없습니다.",
          "저장소에는 한국어를 포함한 15개 언어의 UI 번역이 있고 한국어 README도 제공됩니다."
        ]
      },
      setup: {
        id: "setup",
        title: "CloudCLI 설치 방법",
        numberedItems: [
          "Node.js 22 이상을 설치한 뒤 사용할 코딩 에이전트를 설치하고 로그인합니다.",
          "내 컴퓨터 전용으로 서버를 시작합니다: `HOST=127.0.0.1 npx @cloudcli-ai/cloudcli`",
          "`http://localhost:3001`을 엽니다. 기존 세션은 자동으로 표시됩니다.",
          "다른 사람보다 먼저 첫 접속에서 계정을 만듭니다.",
          "다른 기기에서 쓰려면 HOST 없이 시작하고, 인터넷에서 접근되면 HTTPS 리버스 프록시를 앞에 둡니다."
        ]
      },
      localModels: {
        id: "local-models",
        title: "로컬 모델 지원",
        columns: [
          "항목",
          "출처의 설명"
        ],
        rows: [
          {
            "항목": "모델",
            "출처의 설명": "CloudCLI는 모델을 제공하지 않으며 연결한 에이전트가 결정합니다"
          },
          {
            "항목": "Claude Code",
            "출처의 설명": "다른 Anthropic 호환 엔드포인트를 지정할 수 있으며 모델 작동 여부는 에이전트에 달려 있습니다"
          },
          {
            "항목": "음성(선택)",
            "출처의 설명": "OpenAI 호환 오디오 백엔드. README는 로컬 서버도 예로 듭니다"
          },
          {
            "항목": "사용자 지정 모델",
            "출처의 설명": "모델 선택 목록에 직접 추가한 모델도 표시됩니다"
          }
        ]
      },
      usage: {
        id: "usage",
        title: "사용 예시",
        items: [
          "**터미널 작업 이어가기.** `~/.claude` 폴더의 세션이 화면에 나타납니다.",
          "**소파에서 조작.** 휴대폰에서 `[yourip]:3001`을 열고 채팅에서 도구 승인 요청에 답합니다.",
          "**변경 검토.** Git 탐색기에서 보고 스테이징하고 커밋합니다.",
          "**작업 대기열.** 에이전트가 일하는 동안 다음 메시지를 보내거나 예약합니다.",
          "**자동화.** API 키로 `/api/agent`를 통해 내 도구에서 실행을 시작합니다."
        ]
      },
      privacy: {
        id: "network-and-data",
        title: "네트워크·로그인·데이터",
        content: [
          "**CloudCLI의 수신 주소는 실행 방식에 따라 다릅니다.** npm 서버는 변경하지 않으면 HOST 0.0.0.0을 사용하므로 같은 네트워크의 다른 기기가 로그인 화면에 접근할 수 있으며, 문서는 이를 휴대폰 접속에 활용합니다. 데스크톱 앱의 기본값은 127.0.0.1입니다.",
          "셀프 호스팅은 단일 사용자용입니다. 첫 접속이 유일한 계정을 만들며 비밀번호 변경이나 이메일 재설정 기능은 없습니다. 인터넷에서 접속 가능한 서버라면 문서는 리버스 프록시를 통한 HTTPS를 권합니다."
        ],
        items: [
          "Claude Code 도구는 기본적으로 꺼져 있습니다. 켠 권한은 ~/.claude 설정에 기록되어 터미널 버전에도 적용됩니다.",
          "개인정보처리방침은 셀프 호스팅 오픈소스 소프트웨어를 대상에서 제외한다고 밝힙니다. 웹사이트, 클라우드 서비스, 앱에 적용됩니다.",
          "저장소에는 2026년 3월 공개된 치명적 보안 권고 3건(명령어 삽입과 원격 코드 실행)이 있으며 1.24.0과 1.25.0에서 수정된 것으로 표시되어 있습니다. 최신 버전을 사용하십시오."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "자주 하는 실수",
        items: [
          "**공유 네트워크에서 HOST 기본값 유지.** 서버에 접근할 수 있으면 로그인 화면이 보이고, 로그인하면 셸을 얻습니다.",
          "**API 권한 모드를 잊음.** `permissionMode`가 없으면 API 실행은 승인을 건너뜁니다.",
          "**권한 확인 건너뛰기 켜기.** 모든 도구가 묻지 않고 실행됩니다.",
          "**git 자격 증명 없이 비공개 플러그인 설치.** 서버는 비밀번호 요청에 응답할 수 없어 실패합니다."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "따져 볼 점",
        items: [
          "**로컬 모델 실행 환경이 아닙니다.** 문서에 따르면 CloudCLI는 모델을 판매하거나 호스팅하지 않습니다. Claude Code는 다른 Anthropic 호환 엔드포인트를 가리킬 수 있으며, 특정 모델의 동작 여부는 에이전트에 달려 있습니다.",
          "**설치 파일 서명.** 빌드 설정은 Mac 앱에 Apple 공증을 지정합니다. Windows 설치 파일의 서명에 관한 설명은 찾지 못했습니다.",
          "**Android 앱.** README에 따르면 Google Play 앱은 CloudCLI Cloud용이며 자체 호스팅 서버에는 연결되지 않습니다. 자체 호스팅에서는 휴대폰 브라우저를 씁니다."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "CloudCLI와 대안 비교",
        content: [
          "다음 도구도 코딩 에이전트에 화면을 제공하지만 범위가 다릅니다."
        ],
        columns: [
          "도구",
          "이럴 때 선택",
          "가격"
        ],
        rows: [
          {
            "도구": "CloudCLI",
            "이럴 때 선택": "다른 기기에서도 브라우저로 열고 싶을 때",
            "가격": "셀프 호스팅 무료, 클라우드 유료"
          },
          {
            "도구": "[opcode](/ko/power-local-llm/opcode-review)",
            "이럴 때 선택": "Claude Code용 데스크톱 UI만 필요할 때",
            "가격": "무료(오픈소스)"
          },
          {
            "도구": "[T3 Code](/ko/power-local-llm/t3-code-review)",
            "이럴 때 선택": "데스크톱, 웹, 휴대폰에서 함께 쓰고 싶을 때",
            "가격": "무료(오픈소스)"
          },
          {
            "도구": "[Orca](/ko/power-local-llm/orca-review)",
            "이럴 때 선택": "git worktree에서 에이전트를 병렬로 돌릴 때",
            "가격": "무료(오픈소스)"
          },
          {
            "도구": "[Emdash](/ko/power-local-llm/emdash-review)",
            "이럴 때 선택": "여러 에이전트 CLI를 worktree와 SSH로 쓸 때",
            "가격": "무료(오픈소스)"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "CloudCLI와 Claude Code UI는 같은 것입니까?",
            a: "그렇습니다. 저장소 이름은 claudecodeui이고 프로젝트를 CloudCLI(Claude Code UI)라고 부릅니다. Anthropic이 만든 것은 아닙니다."
          },
          {
            q: "CloudCLI Cloud 가격에 세금이 포함됩니까?",
            a: "약관에 따르면 별도 표시가 없으면 가격은 VAT 등 세금을 제외한 금액입니다. 모델 이용료는 에이전트 제공업체가 따로 청구합니다."
          },
          {
            q: "비밀번호를 잊으면 어떻게 합니까?",
            a: "문서에 따르면 로컬 데이터베이스 파일(기본값 ~/.cloudcli/auth.db)을 옮기고 새 계정을 만듭니다. 그 안에 저장된 설정은 초기화됩니다."
          },
          {
            q: "프롬프트는 어디로 전송됩니까?",
            a: "각 에이전트에 설정된 AI 제공업체로 전송되며 해당 업체의 약관이 적용됩니다. CloudCLI는 이를 감싸는 화면입니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "결론",
        content: "CloudCLI는 이미 코딩 에이전트를 구독하고 있고, 같은 네트워크의 휴대폰을 포함한 브라우저에서 진행 상황을 보고 지시하려는 개발자에게 맞습니다. 먼저 HOST를 설정하고 계정을 만든 다음 최신 버전을 유지하고 원격 접속에는 HTTPS를 사용하십시오. 내 하드웨어에서 도는 모델을 원한다면 CloudCLI만으로는 해결되지 않습니다."
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[CloudCLI](https://cloudcli.ai) — 웹사이트, 가격, 오픈소스 페이지(2026년 12월 25일 확인).",
          "[GitHub](https://github.com/siteboon/claudecodeui) — README, 라이선스, 저장소 데이터.",
          "[server/index.ts](https://github.com/siteboon/claudecodeui/blob/v1.37.14/server/index.ts) — 기본 수신 주소.",
          "[electron/localServer.js](https://github.com/siteboon/claudecodeui/blob/main/electron/localServer.js) — 데스크톱 앱의 수신 주소.",
          "[Releases](https://github.com/siteboon/claudecodeui/releases) — 버전과 데스크톱 파일.",
          "[Security advisories](https://github.com/siteboon/claudecodeui/security/advisories) — 공개된 권고와 수정 버전.",
          "[Docs: remote server](https://cloudcli.ai/docs/installation/remote-server) — HTTP, 리버스 프록시, 셸 접근.",
          "[Docs: login and accounts](https://cloudcli.ai/docs/configuration/login-and-accounts) — 단일 계정과 비밀번호 재설정.",
          "[Privacy policy](https://cloudcli.ai/privacy) — 회사와 적용 범위.",
          "[Terms](https://cloudcli.ai/terms) — 세금과 회사.",
          "[README](https://github.com/siteboon/claudecodeui#readme)와 [릴리스 1.37.15](https://github.com/siteboon/claudecodeui/releases/tag/v1.37.15), 2027년 1월 1일 확인."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "관련 글",
        items: [
          "[opcode 리뷰](/ko/power-local-llm/opcode-review) — Claude Code용 데스크톱 UI.",
          "[T3 Code 리뷰](/ko/power-local-llm/t3-code-review) — 기존 에이전트를 위한 화면.",
          "[Orca 리뷰](/ko/power-local-llm/orca-review) — git worktree의 병렬 에이전트.",
          "[Emdash 리뷰](/ko/power-local-llm/emdash-review) — 에이전트 CLI 나란히 실행.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  }
}
