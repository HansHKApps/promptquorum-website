// Emdash Review: open-source desktop app (repo name "Emdash Classic") that runs coding agent CLIs in parallel Git worktrees; AI angle = ships no model, detects agent CLIs that bring their own provider
// Slug: emdash-review
// Facts read 2026-12-23 from emdash.com (home, /classic, docs providers + telemetry, privacy policy, terms), the GitHub README and API (generalaction/emdash: Apache-2.0, release v1.2.22 published 2026-12-21, last commit 2026-12-23).
// Not hands-on tested; no local model was connected. Stale-project warning is OFF. HQ flag US from the privacy policy (General Action, Inc., San Francisco).
// The maker says new development moved to Emdash 2.0 (a cloud product, early access); this review covers the open-source desktop app only.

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
    heroImage: "/images/emdash-review-hero-en.webp",
    title: "Emdash Review: Run Parallel Coding Agents Locally or Over SSH",
    seoTitle: "Emdash Classic Review: Parallel Coding Agents Over SSH",
    intro: "Emdash is an open-source desktop app that runs coding agent CLIs such as Claude Code, Codex and OpenCode in parallel, each in its own Git worktree. This review covers setup, requirements, model connections and what stays on your machine.",
    metaDescription: "Emdash runs coding agent CLIs in parallel Git worktrees, locally or over SSH, with diff review and pull requests. Free, Apache-2.0, 35 CLIs supported.",
    twitterDescription: "Emdash review: a free, open-source desktop app that runs coding agent CLIs side by side in separate Git worktrees, on your machine or over SSH.",
    audience: "Developers who use coding agent CLIs and want to know how Emdash runs them and what stays on their machine.",
    readTime: "5 min read",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "emdash review",
    targetKeywords: [
      "emdash review",
      "emdash coding agents",
      "emdash classic",
      "run coding agents in parallel",
      "emdash local model"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Emdash runs coding agents such as Claude Code, Codex and OpenCode in parallel, each in its own Git worktree, on your machine or on a remote one over SSH.** It is free under Apache-2.0, and its docs list 35 supported agent CLIs. The maker says new development has moved to Emdash 2.0, a cloud product, while this desktop app, Emdash Classic, stays available and keeps getting fixes.",
    quickAnswerTop: {
      en: {
        question: "Which desktop app runs several coding agents in parallel?",
        answer: "Emdash does: each task can get its own Git worktree and branch, which keeps agents from overwriting each other, and you review diffs and open pull requests in the same window. It runs on macOS, Windows and Linux.",
        bullets: [
          "The docs list 35 supported agent CLIs, including Claude Code, Codex, OpenCode, Qwen Code and Goose.",
          "Projects can live on your own computer or on a remote machine reached over SSH.",
          "Emdash ships no model: each agent CLI uses its own provider settings."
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
        label: "Get Emdash",
        anchor: "get-it"
      },
      {
        label: "At a Glance",
        anchor: "at-a-glance"
      },
      {
        label: "What Emdash Does",
        anchor: "what-is-emdash"
      },
      {
        label: "How to Set Up Emdash",
        anchor: "setup"
      },
      {
        label: "System Requirements",
        anchor: "hardware-requirements"
      },
      {
        label: "Agents and Model Connections",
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
            text: "Emdash is a desktop app that lets you run several coding agents at once without mixing their changes."
          },
          {
            type: "plain-terms",
            text: "Each task gets its own Git worktree and branch, and you review diffs, open pull requests and check CI from the same window."
          }
        ],
        items: [
          "Emdash runs coding agent CLIs in parallel, each in its own Git worktree and branch.",
          "The docs list 35 supported agent CLIs, and the app detects installed ones automatically.",
          "It can also work on remote machines over SSH/SFTP.",
          "The license is Apache-2.0; macOS, Windows and Linux builds are on GitHub Releases.",
          "The maker says new development moved to Emdash 2.0, a cloud product; this desktop app is Emdash Classic."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum has not hands-on tested Emdash. This review rests on the project's website, documentation and GitHub repository."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get Emdash",
        content: [
          "**Download Emdash from GitHub Releases or install it with Homebrew on macOS; Windows and Linux builds are also published.** The README lists a macOS DMG for Apple Silicon and Intel, a Windows installer, and Linux AppImage, DEB and RPM packages."
        ],
        columns: [
          "Item",
          "Link"
        ],
        rows: [
          {
            Item: "Website",
            Link: "[Emdash Classic](https://emdash.com/classic)"
          },
          {
            Item: "Download",
            Link: "[GitHub Releases](https://github.com/generalaction/emdash/releases/latest)"
          },
          {
            Item: "Providers docs",
            Link: "[Supported agent CLIs](https://emdash.com/docs/providers)"
          },
          {
            Item: "Source code",
            Link: "[Emdash on GitHub](https://github.com/generalaction/emdash)"
          },
          {
            Item: "Telemetry docs",
            Link: "[Telemetry](https://emdash.com/docs/telemetry)"
          },
          {
            Item: "Privacy policy",
            Link: "[Emdash privacy policy](https://emdash.com/privacy)"
          },
          {
            Item: "License",
            Link: "[License text](https://github.com/generalaction/emdash/blob/main/LICENSE.md)"
          }
        ],
        note: "You also need the coding agent CLIs you want to use; Emdash detects installed ones."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "At a Glance",
        columns: [
          "Attribute",
          "Emdash"
        ],
        rows: [
          {
            Attribute: "Version",
            Emdash: "1.2.35"
          },
          {
            Attribute: "Last updated",
            Emdash: "30 December 2026"
          },
          {
            Attribute: "License",
            Emdash: "Apache-2.0"
          },
          {
            Attribute: "Platform",
            Emdash: "macOS, Windows and Linux desktop"
          },
          {
            Attribute: "Hardware",
            Emdash: "No model hardware needed by the app itself"
          },
          {
            Attribute: "GPU",
            Emdash: "Not used by Emdash; a local model needs its own"
          },
          {
            Attribute: "Price",
            Emdash: "Free (open source)"
          },
          {
            Attribute: "Company",
            Emdash: "General Action, Inc."
          }
        ]
      },
      whatIs: {
        id: "what-is-emdash",
        title: "What Emdash Does",
        content: [
          "**Emdash organizes coding work as tasks, and each task keeps its Git worktree, branch, terminal, conversation and review state together.** According to its README, you can send issues from Linear, GitHub, Jira, GitLab and other trackers to an agent, review diffs, create pull requests and inspect CI checks.",
          "The README says remote projects work over SSH/SFTP with an SSH agent, a key or a password, and that credentials are stored in the OS keychain.",
          "The website calls the desktop app Emdash Classic and says it still gets fixes, while new development has moved to Emdash 2.0, which is in early access."
        ]
      },
      setup: {
        id: "setup",
        title: "How to Set Up Emdash",
        content: [
          "**The order follows the installation docs: install Emdash and one agent CLI, open a project, then create a task.**"
        ],
        numberedItems: [
          "Download the build for your system from GitHub Releases, or run `brew install --cask emdash` on macOS.",
          "Install at least one coding agent CLI; Emdash detects installed ones automatically.",
          "Open Emdash and add a local project, clone a GitHub repository or connect a remote machine.",
          "Create a task and choose an installed agent.",
          "Optional: under Settings, Integrations, connect GitHub or a tracker such as Linear or Jira to pass issues to agents."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "System Requirements",
        content: [
          "**Emdash is a desktop front end for agent CLIs, so what you need is mainly a supported system, Git and an agent.**"
        ],
        items: [
          "**macOS:** builds for Apple Silicon and Intel.",
          "**Windows:** 64-bit (x64) installer or MSI.",
          "**Linux:** x64 and ARM64 packages (AppImage, DEB, RPM).",
          "**Remote machines:** Git must be installed there; tmux is optional.",
          "**Models:** a local model, if your agent CLI supports one, needs its own memory and processor power."
        ]
      },
      details: {
        id: "local-ai-tools",
        title: "Agents and Model Connections",
        content: [
          "**Emdash runs no model: it detects agent CLIs that you install, and each CLI sends requests to its own provider.** The providers page lists 35 CLIs, among them Claude Code, Codex, Cursor, OpenCode, Qwen Code, Goose, Cline and Continue.",
          "The README says agent CLIs may send code, prompts and context to their own providers, and that data handling depends on the provider you choose. For agents that support lifecycle hooks, the app adds marked entries to the agent's user config.",
          "The Emdash docs do not describe a local-model setup. Whether a given agent CLI can use a local model is a question for that CLI's own documentation."
        ],
        columns: [
          "Part",
          "What it does"
        ],
        rows: [
          {
            Part: "Task",
            "What it does": "One worktree, branch, terminal and chat"
          },
          {
            Part: "Agent CLIs",
            "What it does": "Detected on your machine; 35 listed"
          },
          {
            Part: "Issues",
            "What it does": "Linear, GitHub, Jira and others go to an agent"
          },
          {
            Part: "Review",
            "What it does": "Diffs, pull requests and CI checks"
          },
          {
            Part: "Remote",
            "What it does": "SSH/SFTP projects on other machines"
          }
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Usage Examples",
        items: [
          "**Two tasks at once.** Give one agent a bug fix and another a refactor, each in a new worktree, then compare the diffs.",
          "**Issue to pull request.** Pass an issue from GitHub, Linear or Jira to an agent, review the changes and open the pull request from the app.",
          "**Agents on a bigger machine.** Open a project over SSH; the repository, agents and tools stay on that machine, and Emdash forwards your dev server to your computer.",
          "**Long runs.** Enable tmux so terminal agents keep running when you close Emdash or lose the connection."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        items: [
          "**No agent CLI installed.** Emdash runs agents through their official CLIs, so install and sign in to at least one first.",
          "**Two tasks in the same directory.** The docs say they share files and changes; use separate worktrees for isolated work.",
          "**Expecting tmux to survive a reboot.** It keeps processes through a disconnect, not through a restart of the host; local Windows sessions do not use tmux.",
          "**Missing MCP credentials.** A user reports that environment variables referenced as `${VAR}` in MCP configs do not reach the agent ([open issue #3103](https://github.com/generalaction/emdash/issues/3103))."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Privacy and Limits",
        content: [
          "**According to the README, Emdash is local-first: it keeps app state in a local SQLite database and does not send your code or chats to Emdash servers.**"
        ],
        items: [
          "The telemetry docs say anonymous telemetry is on by default in production builds, goes to PostHog, and can be switched off in Settings or with TELEMETRY_ENABLED=false.",
          "Those docs say normal usage events do not include code, file contents, prompts or file paths, but error events may include exception messages and stack traces.",
          "The privacy policy names General Action, Inc. in San Francisco and says Emdash does not access, read or store your code.",
          "Each agent CLI has its own provider and privacy terms; read them before you give an agent private code.",
          "The telemetry docs say events carry a random app instance ID by default; if you sign in, your GitHub username and account ID may be attached."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Emdash vs. Alternatives",
        content: [
          "These tools wrap coding agents in a desktop workspace, but they differ in focus."
        ],
        columns: [
          "Tool",
          "Pick it when",
          "Price"
        ],
        rows: [
          {
            Tool: "Emdash",
            "Pick it when": "You want several coding agents in parallel worktrees",
            Price: "Free (open source)"
          },
          {
            Tool: "[Orca](/power-local-llm/orca-review)",
            "Pick it when": "You want a similar agent workspace with phone companion apps",
            Price: "Free (open source)"
          },
          {
            Tool: "[T3 Code](/power-local-llm/t3-code-review)",
            "Pick it when": "You want one interface for the coding agents you already use",
            Price: "Free (open source)"
          },
          {
            Tool: "[CC Switch](/power-local-llm/cc-switch-review)",
            "Pick it when": "You want to manage config and routing across coding tools",
            Price: "Free (open source)"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Is Emdash free?",
            a: "The desktop app is open source under Apache-2.0. The agent CLIs you connect have their own subscriptions or API costs."
          },
          {
            q: "Which operating systems does it support?",
            a: "macOS, Windows and Linux, according to the README."
          },
          {
            q: "Is Emdash Classic still maintained?",
            a: "The maker says it still gets fixes and that new development has moved to Emdash 2.0. Release 1.2.35 was published on 30 December 2026."
          },
          {
            q: "Does Emdash need a GPU?",
            a: "No. It runs no model; a local model would need its own hardware."
          },
          {
            q: "Can Emdash use a local model?",
            a: "The Emdash docs do not describe one. Emdash launches agent CLIs, and each CLI uses its own provider settings, so check the documentation of the CLI you want to use."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: [
          "Emdash is worth trying if you already use coding agent CLIs and want several of them working side by side in isolated worktrees, with diff review in one free desktop app.",
          "Before you install: it ships no model, its docs do not cover local models, telemetry is on by default (it can be switched off), and new development has moved to the cloud product Emdash 2.0."
        ]
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[GitHub](https://github.com/generalaction/emdash) — README, license and releases.",
          "[Emdash Classic website](https://emdash.com/classic) — features and the move to Emdash 2.0.",
          "[Providers docs](https://emdash.com/docs/providers) — supported agent CLIs.",
          "[Telemetry docs](https://emdash.com/docs/telemetry) — what is collected and how to opt out.",
          "[Privacy policy](https://emdash.com/privacy) — company name and address.",
          "[Release v1.2.35](https://github.com/generalaction/emdash/releases/tag/v1.2.35) — latest version and date.",
          "[Installation docs](https://emdash.com/docs/installation) — download and setup order.",
          "[Remote projects docs](https://emdash.com/docs/remote-development/remote-projects) — SSH projects, worktrees and previews.",
          "[Tmux sessions docs](https://emdash.com/docs/tmux-sessions) — what keeps running after a disconnect.",
          "[Issue #3103](https://github.com/generalaction/emdash/issues/3103) — user request about environment variables for agents."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[Orca Review](/power-local-llm/orca-review) — an agent workspace with parallel worktrees.",
          "[T3 Code Review](/power-local-llm/t3-code-review) — one interface for several coding agents.",
          "[Local AI App Directory](/directory) — more local AI tools."
        ]
      }
    },
    originalSource: "https://emdash.com/classic",
    nugget: {
      angle: "parallel coding agents, locally or over SSH",
      fact: "Emdash runs coding agent CLIs in parallel, each in its own Git worktree, locally or on remote machines over SSH (maker's README).",
      sourceUrl: "https://github.com/generalaction/emdash",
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
    heroImage: "/images/emdash-review-hero-de.webp",
    title: "Emdash Review: Coding-Agenten parallel, lokal oder per SSH",
    seoTitle: "Emdash Classic Review: Parallele Coding-Agenten per SSH",
    intro: "Emdash ist eine Open-Source-Desktop-App, die Coding-Agenten-CLIs wie Claude Code, Codex und OpenCode parallel ausführt, jeden in einem eigenen Git-Worktree. Diese Rezension behandelt Einrichtung, Voraussetzungen, Modellanbindung und was auf Ihrem Rechner bleibt.",
    metaDescription: "Emdash führt Coding-Agenten parallel in Git-Worktrees aus, lokal oder per SSH, mit Diff-Review und Pull Requests. Kostenlos, Apache-2.0, 35 CLIs.",
    twitterDescription: "Emdash Review: kostenlose Open-Source-Desktop-App, die Coding-Agenten-CLIs nebeneinander in eigenen Git-Worktrees ausführt, lokal oder per SSH.",
    audience: "Entwickler, die Coding-Agenten-CLIs nutzen und wissen wollen, wie Emdash sie ausführt und was auf ihrem Rechner bleibt.",
    readTime: "5 Min. Lesezeit",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "emdash review",
    targetKeywords: [
      "emdash test",
      "emdash coding agenten",
      "emdash classic",
      "coding agenten parallel ausführen",
      "emdash lokales modell"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Emdash führt Coding-Agenten wie Claude Code, Codex und OpenCode parallel aus, jeden in einem eigenen Git-Worktree, auf Ihrem Rechner oder per SSH auf einem entfernten.** Die App ist kostenlos unter Apache-2.0, und die Doku listet 35 unterstützte Agenten-CLIs. Laut Hersteller ist die Neuentwicklung zu Emdash 2.0, einem Cloud-Produkt, umgezogen, während diese Desktop-App, Emdash Classic, verfügbar bleibt und weiter Korrekturen erhält.",
    quickAnswerTop: {
      de: {
        question: "Welche Desktop-App führt mehrere Coding-Agenten parallel aus?",
        answer: "Emdash: Jede Aufgabe kann einen eigenen Git-Worktree und Branch bekommen, damit sich die Agenten nicht überschreiben, und Sie prüfen Diffs und öffnen Pull Requests im selben Fenster. Die App läuft unter macOS, Windows und Linux.",
        bullets: [
          "Die Doku listet 35 unterstützte Agenten-CLIs, darunter Claude Code, Codex, OpenCode, Qwen Code und Goose.",
          "Projekte können auf Ihrem Rechner oder auf einer per SSH erreichten Maschine liegen.",
          "Emdash liefert kein Modell mit: Jede Agenten-CLI nutzt ihre eigenen Anbieter-Einstellungen."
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
        label: "Emdash holen",
        anchor: "get-it"
      },
      {
        label: "Auf einen Blick",
        anchor: "at-a-glance"
      },
      {
        label: "Was Emdash kann",
        anchor: "what-is-emdash"
      },
      {
        label: "Emdash einrichten",
        anchor: "setup"
      },
      {
        label: "Systemanforderungen",
        anchor: "hardware-requirements"
      },
      {
        label: "Agenten und Modellanbindung",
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
            text: "Emdash ist eine Desktop-App, mit der Sie mehrere Coding-Agenten gleichzeitig ausführen, ohne ihre Änderungen zu vermischen."
          },
          {
            type: "plain-terms",
            text: "Jede Aufgabe bekommt einen eigenen Git-Worktree und Branch, und Sie prüfen Diffs, öffnen Pull Requests und kontrollieren CI im selben Fenster."
          }
        ],
        items: [
          "Emdash führt Coding-Agenten-CLIs parallel aus, jeden in einem eigenen Git-Worktree und Branch.",
          "Die Doku listet 35 unterstützte Agenten-CLIs, und die App erkennt installierte automatisch.",
          "Sie kann auch auf entfernten Rechnern per SSH/SFTP arbeiten.",
          "Die Lizenz ist Apache-2.0; Builds für macOS, Windows und Linux liegen auf GitHub Releases.",
          "Laut Hersteller ist die Neuentwicklung zu Emdash 2.0, einem Cloud-Produkt, umgezogen; diese Desktop-App ist Emdash Classic."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum hat Emdash nicht selbst getestet. Diese Rezension stützt sich auf Website, Dokumentation und GitHub-Repository des Projekts."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Emdash holen",
        content: [
          "**Laden Sie Emdash von GitHub Releases oder installieren Sie es unter macOS mit Homebrew; Builds für Windows und Linux gibt es ebenfalls.** Die README nennt ein macOS-DMG für Apple Silicon und Intel, einen Windows-Installer sowie Linux-Pakete als AppImage, DEB und RPM."
        ],
        columns: [
          "Angebot",
          "Link"
        ],
        rows: [
          {
            Angebot: "Website",
            Link: "[Emdash Classic](https://emdash.com/classic)"
          },
          {
            Angebot: "Download",
            Link: "[GitHub Releases](https://github.com/generalaction/emdash/releases/latest)"
          },
          {
            Angebot: "Doku zu Anbietern",
            Link: "[Unterstützte Agenten-CLIs](https://emdash.com/docs/providers)"
          },
          {
            Angebot: "Quellcode",
            Link: "[Emdash auf GitHub](https://github.com/generalaction/emdash)"
          },
          {
            Angebot: "Doku zur Telemetrie",
            Link: "[Telemetrie](https://emdash.com/docs/telemetry)"
          },
          {
            Angebot: "Datenschutzerklärung",
            Link: "[Datenschutzerklärung von Emdash](https://emdash.com/privacy)"
          },
          {
            Angebot: "Lizenz",
            Link: "[Lizenztext](https://github.com/generalaction/emdash/blob/main/LICENSE.md)"
          }
        ],
        note: "Sie brauchen außerdem die Coding-Agenten-CLIs, die Sie nutzen wollen; Emdash erkennt installierte."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "Auf einen Blick",
        columns: [
          "Merkmal",
          "Emdash"
        ],
        rows: [
          {
            Merkmal: "Version",
            Emdash: "1.2.35"
          },
          {
            Merkmal: "Letztes Update",
            Emdash: "30. Dezember 2026"
          },
          {
            Merkmal: "Lizenz",
            Emdash: "Apache-2.0"
          },
          {
            Merkmal: "Plattform",
            Emdash: "Desktop für macOS, Windows und Linux"
          },
          {
            Merkmal: "Hardware",
            Emdash: "Die App selbst braucht keine Modell-Hardware"
          },
          {
            Merkmal: "GPU",
            Emdash: "Von Emdash nicht genutzt; ein lokales Modell braucht eigene"
          },
          {
            Merkmal: "Preis",
            Emdash: "Kostenlos (Open Source)"
          },
          {
            Merkmal: "Firma",
            Emdash: "General Action, Inc."
          }
        ]
      },
      whatIs: {
        id: "what-is-emdash",
        title: "Was Emdash kann",
        content: [
          "**Emdash organisiert Coding-Arbeit als Aufgaben, und jede Aufgabe hält Git-Worktree, Branch, Terminal, Unterhaltung und Review-Status zusammen.** Laut README können Sie Tickets aus Linear, GitHub, Jira, GitLab und anderen Trackern an einen Agenten schicken, Diffs prüfen, Pull Requests erstellen und CI-Checks ansehen.",
          "Laut README funktionieren Remote-Projekte per SSH/SFTP mit SSH-Agent, Schlüssel oder Passwort, und die Zugangsdaten liegen im Schlüsselbund des Betriebssystems.",
          "Die Website nennt die Desktop-App Emdash Classic und sagt, sie erhalte weiter Korrekturen, während die Neuentwicklung zu Emdash 2.0 umgezogen ist, das im Early Access ist."
        ]
      },
      setup: {
        id: "setup",
        title: "Emdash einrichten",
        content: [
          "**Die Reihenfolge folgt der Installationsdoku: Emdash und eine Agenten-CLI installieren, ein Projekt öffnen, dann eine Aufgabe anlegen.**"
        ],
        numberedItems: [
          "Laden Sie den Build für Ihr System von GitHub Releases herunter oder führen Sie unter macOS `brew install --cask emdash` aus.",
          "Installieren Sie mindestens eine Coding-Agenten-CLI; Emdash erkennt installierte automatisch.",
          "Öffnen Sie Emdash und fügen Sie ein lokales Projekt hinzu, klonen Sie ein GitHub-Repository oder verbinden Sie eine entfernte Maschine.",
          "Legen Sie eine Aufgabe an und wählen Sie einen installierten Agenten.",
          "Optional: Verbinden Sie unter Settings, Integrations GitHub oder einen Tracker wie Linear oder Jira, um Tickets an Agenten zu übergeben."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Systemanforderungen",
        content: [
          "**Emdash ist eine Desktop-Oberfläche für Agenten-CLIs; Sie brauchen vor allem ein unterstütztes System, Git und einen Agenten.**"
        ],
        items: [
          "**macOS:** Builds für Apple Silicon und Intel.",
          "**Windows:** 64-Bit-Installer (x64) oder MSI.",
          "**Linux:** Pakete für x64 und ARM64 (AppImage, DEB, RPM).",
          "**Entfernte Maschinen:** Git muss dort installiert sein; tmux ist optional.",
          "**Modelle:** Ein lokales Modell, sofern Ihre Agenten-CLI eines unterstützt, braucht eigenen Speicher und eigene Rechenleistung."
        ]
      },
      details: {
        id: "local-ai-tools",
        title: "Agenten und Modellanbindung",
        content: [
          "**Emdash führt kein Modell aus: Es erkennt Agenten-CLIs, die Sie installieren, und jede CLI sendet Anfragen an ihren eigenen Anbieter.** Die Seite zu den Anbietern listet 35 CLIs, darunter Claude Code, Codex, Cursor, OpenCode, Qwen Code, Goose, Cline und Continue.",
          "Laut README können Agenten-CLIs Code, Prompts und Kontext an ihre eigenen Anbieter senden, und der Umgang mit Daten hängt vom gewählten Anbieter ab. Für Agenten mit Lifecycle-Hooks fügt die App markierte Einträge in die Nutzerkonfiguration des Agenten ein.",
          "Die Emdash-Doku beschreibt keine Einrichtung mit lokalen Modellen. Ob eine bestimmte Agenten-CLI ein lokales Modell nutzen kann, steht in der Dokumentation dieser CLI."
        ],
        columns: [
          "Teil",
          "Was er tut"
        ],
        rows: [
          {
            Teil: "Aufgabe",
            "Was er tut": "Ein Worktree, Branch, Terminal und Chat"
          },
          {
            Teil: "Agenten-CLIs",
            "Was er tut": "Auf Ihrem Rechner erkannt; 35 gelistet"
          },
          {
            Teil: "Tickets",
            "Was er tut": "Linear, GitHub, Jira u. a. gehen an einen Agenten"
          },
          {
            Teil: "Review",
            "Was er tut": "Diffs, Pull Requests und CI-Checks"
          },
          {
            Teil: "Remote",
            "Was er tut": "SSH/SFTP-Projekte auf anderen Rechnern"
          }
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Anwendungsbeispiele",
        items: [
          "**Zwei Aufgaben gleichzeitig.** Ein Agent behebt einen Fehler, ein anderer refaktoriert, jeder in einem neuen Worktree; danach vergleichen Sie die Diffs.",
          "**Vom Ticket zum Pull Request.** Übergeben Sie ein Ticket aus GitHub, Linear oder Jira an einen Agenten, prüfen Sie die Änderungen und öffnen Sie den Pull Request in der App.",
          "**Agenten auf einer stärkeren Maschine.** Öffnen Sie ein Projekt per SSH; Repository, Agenten und Werkzeuge bleiben dort, und Emdash leitet Ihren Dev-Server auf Ihren Rechner weiter.",
          "**Lange Läufe.** Aktivieren Sie tmux, damit Terminal-Agenten weiterlaufen, wenn Sie Emdash schließen oder die Verbindung verlieren."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        items: [
          "**Keine Agenten-CLI installiert.** Emdash führt Agenten über deren offizielle CLIs aus; installieren Sie mindestens eine und melden Sie sich an.",
          "**Zwei Aufgaben im selben Verzeichnis.** Laut Doku teilen sie Dateien und Änderungen; für isoliertes Arbeiten nutzen Sie getrennte Worktrees.",
          "**Erwarten, dass tmux einen Neustart übersteht.** Es hält Prozesse über einen Verbindungsabbruch, nicht über einen Neustart des Hosts; lokale Windows-Sitzungen nutzen kein tmux.",
          "**Fehlende MCP-Zugangsdaten.** Ein Nutzer berichtet, dass in MCP-Konfigurationen als `${VAR}` referenzierte Umgebungsvariablen den Agenten nicht erreichen ([offenes Issue #3103](https://github.com/generalaction/emdash/issues/3103))."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Datenschutz und Grenzen",
        content: [
          "**Laut README ist Emdash Local-first: Es hält den App-Zustand in einer lokalen SQLite-Datenbank und sendet Ihren Code und Ihre Chats nicht an Emdash-Server.**"
        ],
        items: [
          "Laut Telemetrie-Doku ist anonyme Telemetrie in Produktionsbuilds standardmäßig an, geht an PostHog und lässt sich in den Einstellungen oder mit TELEMETRY_ENABLED=false abschalten.",
          "Laut dieser Doku enthalten normale Nutzungsereignisse weder Code, Dateiinhalte, Prompts noch Dateipfade, Fehlerereignisse können aber Fehlermeldungen und Stacktraces enthalten.",
          "Die Datenschutzerklärung nennt General Action, Inc. in San Francisco und sagt, Emdash greife nicht auf Ihren Code zu, lese ihn nicht und speichere ihn nicht.",
          "Jede Agenten-CLI hat einen eigenen Anbieter und eigene Datenschutzbedingungen; lesen Sie diese, bevor Sie einem Agenten privaten Code geben.",
          "Laut Telemetrie-Doku tragen Ereignisse standardmäßig eine zufällige Instanz-ID; wenn Sie sich anmelden, können GitHub-Benutzername und Konto-ID hinzukommen."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Emdash im Vergleich zu Alternativen",
        content: [
          "Diese Werkzeuge packen Coding-Agenten in einen Desktop-Arbeitsplatz, setzen aber unterschiedliche Schwerpunkte."
        ],
        columns: [
          "Werkzeug",
          "Sinnvoll, wenn",
          "Preis"
        ],
        rows: [
          {
            Werkzeug: "Emdash",
            "Sinnvoll, wenn": "Sie wollen mehrere Coding-Agenten in parallelen Worktrees",
            Preis: "Kostenlos (Open Source)"
          },
          {
            Werkzeug: "[Orca](/de/power-local-llm/orca-review)",
            "Sinnvoll, wenn": "Sie wollen einen ähnlichen Agenten-Arbeitsplatz mit Handy-Apps",
            Preis: "Kostenlos (Open Source)"
          },
          {
            Werkzeug: "[T3 Code](/de/power-local-llm/t3-code-review)",
            "Sinnvoll, wenn": "Sie wollen eine Oberfläche für Ihre bisherigen Coding-Agenten",
            Preis: "Kostenlos (Open Source)"
          },
          {
            Werkzeug: "[CC Switch](/de/power-local-llm/cc-switch-review)",
            "Sinnvoll, wenn": "Sie wollen Konfiguration und Routing mehrerer Coding-Tools verwalten",
            Preis: "Kostenlos (Open Source)"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Häufige Fragen",
        faqs: [
          {
            q: "Ist Emdash kostenlos?",
            a: "Die Desktop-App ist Open Source unter Apache-2.0. Die angebundenen Agenten-CLIs haben eigene Abonnements oder API-Kosten."
          },
          {
            q: "Welche Betriebssysteme unterstützt es?",
            a: "Laut README macOS, Windows und Linux."
          },
          {
            q: "Wird Emdash Classic noch gepflegt?",
            a: "Laut Hersteller erhält es weiter Korrekturen, und die Neuentwicklung ist zu Emdash 2.0 umgezogen. Version 1.2.35 wurde am 30. Dezember 2026 veröffentlicht."
          },
          {
            q: "Braucht Emdash eine GPU?",
            a: "Nein. Es führt kein Modell aus; ein lokales Modell bräuchte eigene Hardware."
          },
          {
            q: "Kann Emdash ein lokales Modell nutzen?",
            a: "Die Emdash-Doku beschreibt das nicht. Emdash startet Agenten-CLIs, und jede CLI nutzt ihre eigenen Anbieter-Einstellungen; prüfen Sie daher die Dokumentation der gewünschten CLI."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: [
          "Emdash lohnt einen Versuch, wenn Sie bereits Coding-Agenten-CLIs nutzen und mehrere davon nebeneinander in isolierten Worktrees arbeiten lassen wollen, mit Diff-Review in einer kostenlosen Desktop-App.",
          "Vor der Installation: Die App liefert kein Modell, die Doku behandelt keine lokalen Modelle, die Telemetrie ist standardmäßig an (abschaltbar), und die Neuentwicklung ist in das Cloud-Produkt Emdash 2.0 umgezogen."
        ]
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[GitHub](https://github.com/generalaction/emdash) — README, Lizenz und Releases.",
          "[Website von Emdash Classic](https://emdash.com/classic) — Funktionen und der Wechsel zu Emdash 2.0.",
          "[Doku zu Anbietern](https://emdash.com/docs/providers) — unterstützte Agenten-CLIs.",
          "[Telemetrie-Doku](https://emdash.com/docs/telemetry) — was erhoben wird und wie man abwählt.",
          "[Datenschutzerklärung](https://emdash.com/privacy) — Firmenname und Adresse.",
          "[Release v1.2.35](https://github.com/generalaction/emdash/releases/tag/v1.2.35) — neueste Version und Datum.",
          "[Installationsdoku](https://emdash.com/docs/installation) — Download und Reihenfolge der Einrichtung.",
          "[Doku zu Remote-Projekten](https://emdash.com/docs/remote-development/remote-projects) — SSH-Projekte, Worktrees und Vorschau.",
          "[Doku zu tmux-Sitzungen](https://emdash.com/docs/tmux-sessions) — was nach einem Verbindungsabbruch weiterläuft.",
          "[Issue #3103](https://github.com/generalaction/emdash/issues/3103) — Nutzerwunsch zu Umgebungsvariablen für Agenten."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterlesen",
        items: [
          "[Orca Test](/de/power-local-llm/orca-review) — ein Agenten-Arbeitsplatz mit parallelen Worktrees.",
          "[T3 Code Test](/de/power-local-llm/t3-code-review) — eine Oberfläche für mehrere Coding-Agenten.",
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
    heroImage: "/images/emdash-review-hero-es.webp",
    title: "Emdash Reseña: agentes de código en paralelo, local o por SSH",
    seoTitle: "Emdash Classic Reseña: agentes de código en paralelo",
    intro: "Emdash es una app de escritorio de código abierto que ejecuta CLIs de agentes de programación como Claude Code, Codex y OpenCode en paralelo, cada uno en su propio git worktree. Esta reseña trata la instalación, los requisitos, los modelos y lo que permanece en tu equipo.",
    metaDescription: "Emdash ejecuta agentes de programación en paralelo en git worktrees, en local o por SSH, con revisión de diffs. Gratis, Apache-2.0, 35 CLIs.",
    twitterDescription: "Reseña de Emdash: app de escritorio gratuita y de código abierto que pone a trabajar varios agentes de código en git worktrees separados, en local o por SSH.",
    audience: "Desarrolladores que usan CLIs de agentes de programación y quieren saber cómo las ejecuta Emdash y qué se queda en su equipo.",
    readTime: "5 min de lectura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "emdash review",
    targetKeywords: [
      "reseña de emdash",
      "emdash agentes de programación",
      "emdash classic",
      "ejecutar agentes de programación en paralelo",
      "emdash modelo local"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Emdash ejecuta en paralelo agentes de programación como Claude Code, Codex y OpenCode, cada uno en su propio git worktree, en tu equipo o en uno remoto por SSH.** Es gratis bajo licencia Apache-2.0 y su documentación lista 35 CLIs de agentes compatibles. Según el desarrollador, el desarrollo nuevo se ha trasladado a Emdash 2.0, un producto en la nube, mientras que esta app de escritorio, Emdash Classic, sigue disponible y recibe correcciones.",
    quickAnswerTop: {
      es: {
        question: "¿Qué app de escritorio ejecuta varios agentes de programación en paralelo?",
        answer: "Emdash: cada tarea puede tener su propio git worktree y rama, lo que evita que los agentes se sobrescriban, y revisas diffs y abres pull requests en la misma ventana. Funciona en macOS, Windows y Linux.",
        bullets: [
          "La documentación lista 35 CLIs de agentes, entre ellos Claude Code, Codex, OpenCode, Qwen Code y Goose.",
          "Los proyectos pueden estar en tu ordenador o en una máquina remota por SSH.",
          "Emdash no incluye ningún modelo: cada CLI usa los ajustes de su propio proveedor."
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
        label: "Obtener Emdash",
        anchor: "get-it"
      },
      {
        label: "De un vistazo",
        anchor: "at-a-glance"
      },
      {
        label: "Qué hace Emdash",
        anchor: "what-is-emdash"
      },
      {
        label: "Cómo configurar Emdash",
        anchor: "setup"
      },
      {
        label: "Requisitos del sistema",
        anchor: "hardware-requirements"
      },
      {
        label: "Agentes y conexión con modelos",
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
            text: "Emdash es una app de escritorio que te permite ejecutar varios agentes de programación a la vez sin mezclar sus cambios."
          },
          {
            type: "plain-terms",
            text: "Cada tarea tiene su propio git worktree y rama, y revisas diffs, abres pull requests y compruebas la CI desde la misma ventana."
          }
        ],
        items: [
          "Emdash ejecuta CLIs de agentes de programación en paralelo, cada una en su propio git worktree y rama.",
          "La documentación lista 35 CLIs de agentes compatibles, y la app detecta automáticamente las instaladas.",
          "También puede trabajar en máquinas remotas por SSH/SFTP.",
          "La licencia es Apache-2.0; las compilaciones para macOS, Windows y Linux están en GitHub Releases.",
          "El fabricante dice que el desarrollo nuevo se trasladó a Emdash 2.0, un producto en la nube; esta app de escritorio es Emdash Classic."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum no ha probado Emdash en la práctica. Esta reseña se basa en el sitio web, la documentación y el repositorio de GitHub del proyecto."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Obtener Emdash",
        content: [
          "**Descarga Emdash desde GitHub Releases o instálalo con Homebrew en macOS; también hay compilaciones para Windows y Linux.** El README lista un DMG de macOS para Apple Silicon e Intel, un instalador para Windows y paquetes Linux AppImage, DEB y RPM."
        ],
        columns: [
          "Elemento",
          "Enlace"
        ],
        rows: [
          {
            Elemento: "Sitio web",
            Enlace: "[Emdash Classic](https://emdash.com/classic)"
          },
          {
            Elemento: "Descarga",
            Enlace: "[GitHub Releases](https://github.com/generalaction/emdash/releases/latest)"
          },
          {
            Elemento: "Documentación de proveedores",
            Enlace: "[CLIs de agentes compatibles](https://emdash.com/docs/providers)"
          },
          {
            Elemento: "Código fuente",
            Enlace: "[Emdash en GitHub](https://github.com/generalaction/emdash)"
          },
          {
            Elemento: "Documentación de telemetría",
            Enlace: "[Telemetría](https://emdash.com/docs/telemetry)"
          },
          {
            Elemento: "Política de privacidad",
            Enlace: "[Política de privacidad de Emdash](https://emdash.com/privacy)"
          },
          {
            Elemento: "Licencia",
            Enlace: "[Texto de la licencia](https://github.com/generalaction/emdash/blob/main/LICENSE.md)"
          }
        ],
        note: "También necesitas las CLIs de agentes de programación que quieras usar; Emdash detecta las instaladas."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "De un vistazo",
        columns: [
          "Atributo",
          "Emdash"
        ],
        rows: [
          {
            Atributo: "Versión",
            Emdash: "1.2.35"
          },
          {
            Atributo: "Última actualización",
            Emdash: "30 de diciembre de 2026"
          },
          {
            Atributo: "Licencia",
            Emdash: "Apache-2.0"
          },
          {
            Atributo: "Plataforma",
            Emdash: "Escritorio para macOS, Windows y Linux"
          },
          {
            Atributo: "Hardware",
            Emdash: "La app en sí no necesita hardware para modelos"
          },
          {
            Atributo: "GPU",
            Emdash: "Emdash no la usa; un modelo local necesita la suya"
          },
          {
            Atributo: "Precio",
            Emdash: "Gratis (código abierto)"
          },
          {
            Atributo: "Empresa",
            Emdash: "General Action, Inc."
          }
        ]
      },
      whatIs: {
        id: "what-is-emdash",
        title: "Qué hace Emdash",
        content: [
          "**Emdash organiza el trabajo de programación en tareas, y cada tarea mantiene juntos su git worktree, rama, terminal, conversación y estado de revisión.** Según su README, puedes enviar issues de Linear, GitHub, Jira, GitLab y otros gestores a un agente, revisar diffs, crear pull requests y consultar comprobaciones de CI.",
          "El README dice que los proyectos remotos funcionan por SSH/SFTP con un agente SSH, una clave o una contraseña, y que las credenciales se guardan en el llavero del sistema operativo.",
          "El sitio web llama a la app de escritorio Emdash Classic y dice que sigue recibiendo correcciones, mientras que el desarrollo nuevo se ha trasladado a Emdash 2.0, que está en acceso anticipado."
        ]
      },
      setup: {
        id: "setup",
        title: "Cómo configurar Emdash",
        content: [
          "**El orden sigue la documentación de instalación: instala Emdash y una CLI de agente, abre un proyecto y crea una tarea.**"
        ],
        numberedItems: [
          "Descarga la versión para tu sistema desde GitHub Releases o ejecuta `brew install --cask emdash` en macOS.",
          "Instala al menos una CLI de agente de programación; Emdash detecta las instaladas automáticamente.",
          "Abre Emdash y añade un proyecto local, clona un repositorio de GitHub o conecta una máquina remota.",
          "Crea una tarea y elige un agente instalado.",
          "Opcional: en Settings, Integrations, conecta GitHub o un gestor como Linear o Jira para pasar incidencias a los agentes."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Requisitos del sistema",
        content: [
          "**Emdash es una interfaz de escritorio para CLIs de agentes: necesitas sobre todo un sistema compatible, Git y un agente.**"
        ],
        items: [
          "**macOS:** versiones para Apple Silicon e Intel.",
          "**Windows:** instalador de 64 bits (x64) o MSI.",
          "**Linux:** paquetes x64 y ARM64 (AppImage, DEB, RPM).",
          "**Máquinas remotas:** deben tener Git instalado; tmux es opcional.",
          "**Modelos:** un modelo local, si tu CLI lo admite, necesita su propia memoria y capacidad de cálculo."
        ]
      },
      details: {
        id: "local-ai-tools",
        title: "Agentes y conexión con modelos",
        content: [
          "**Emdash no ejecuta ningún modelo: detecta las CLIs de agentes que instalas, y cada CLI envía solicitudes a su propio proveedor.** La página de proveedores lista 35 CLIs, entre ellas Claude Code, Codex, Cursor, OpenCode, Qwen Code, Goose, Cline y Continue.",
          "El README dice que las CLIs de agentes pueden enviar código, prompts y contexto a sus propios proveedores, y que el tratamiento de los datos depende del proveedor que elijas. Para los agentes con hooks de ciclo de vida, la app añade entradas marcadas a la configuración de usuario del agente.",
          "La documentación de Emdash no describe una configuración con modelos locales. Para saber si una CLI de agente puede usar uno, consulta la documentación de esa CLI."
        ],
        columns: [
          "Parte",
          "Qué hace"
        ],
        rows: [
          {
            Parte: "Tarea",
            "Qué hace": "Un worktree, rama, terminal y chat"
          },
          {
            Parte: "CLIs de agentes",
            "Qué hace": "Detectadas en tu equipo; 35 listadas"
          },
          {
            Parte: "Issues",
            "Qué hace": "Linear, GitHub, Jira y otros van a un agente"
          },
          {
            Parte: "Revisión",
            "Qué hace": "Diffs, pull requests y comprobaciones de CI"
          },
          {
            Parte: "Remoto",
            "Qué hace": "Proyectos SSH/SFTP en otras máquinas"
          }
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Ejemplos de uso",
        items: [
          "**Dos tareas a la vez.** Da una corrección a un agente y una refactorización a otro, cada uno en un worktree nuevo, y compara los diffs.",
          "**De la incidencia al pull request.** Pasa una incidencia de GitHub, Linear o Jira a un agente, revisa los cambios y abre el pull request desde la app.",
          "**Agentes en una máquina más potente.** Abre un proyecto por SSH; el repositorio, los agentes y las herramientas se quedan allí, y Emdash reenvía tu servidor de desarrollo a tu ordenador.",
          "**Ejecuciones largas.** Activa tmux para que los agentes de terminal sigan corriendo si cierras Emdash o pierdes la conexión."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores comunes",
        items: [
          "**No tener ninguna CLI de agente.** Emdash ejecuta los agentes con sus CLIs oficiales: instala al menos una e inicia sesión.",
          "**Dos tareas en el mismo directorio.** Según la documentación, comparten archivos y cambios; usa worktrees separados.",
          "**Esperar que tmux sobreviva a un reinicio.** Mantiene los procesos tras una desconexión, no tras reiniciar el host; las sesiones locales de Windows no usan tmux.",
          "**Faltan credenciales MCP.** Un usuario informa de que las variables de entorno referenciadas como `${VAR}` en configuraciones MCP no llegan al agente ([incidencia abierta #3103](https://github.com/generalaction/emdash/issues/3103))."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Privacidad y límites",
        content: [
          "**Según el README, Emdash es «local-first»: guarda el estado de la app en una base SQLite local y no envía tu código ni tus chats a los servidores de Emdash.**"
        ],
        items: [
          "La documentación de telemetría dice que la telemetría anónima está activada por defecto en las compilaciones de producción, va a PostHog y se puede desactivar en Ajustes o con TELEMETRY_ENABLED=false.",
          "Esa documentación dice que los eventos de uso normales no incluyen código, contenido de archivos, prompts ni rutas de archivos, pero los eventos de error pueden incluir mensajes de excepción y trazas de pila.",
          "La política de privacidad nombra a General Action, Inc. en San Francisco y dice que Emdash no accede a tu código, no lo lee ni lo almacena.",
          "Cada CLI de agente tiene su propio proveedor y sus condiciones de privacidad; léelas antes de dar código privado a un agente.",
          "Según la documentación de telemetría, los eventos llevan por defecto un identificador aleatorio de la instancia; si inicias sesión, pueden añadirse tu usuario de GitHub y el identificador de la cuenta."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Emdash frente a alternativas",
        content: [
          "Estas herramientas envuelven agentes de programación en un espacio de trabajo de escritorio, pero se centran en cosas distintas."
        ],
        columns: [
          "Herramienta",
          "Elígela si",
          "Precio"
        ],
        rows: [
          {
            Herramienta: "Emdash",
            "Elígela si": "Quieres varios agentes de programación en worktrees paralelos",
            Precio: "Gratis (código abierto)"
          },
          {
            Herramienta: "[Orca](/es/power-local-llm/orca-review)",
            "Elígela si": "Quieres un espacio de agentes similar con apps para el móvil",
            Precio: "Gratis (código abierto)"
          },
          {
            Herramienta: "[T3 Code](/es/power-local-llm/t3-code-review)",
            "Elígela si": "Quieres una sola interfaz para los agentes que ya usas",
            Precio: "Gratis (código abierto)"
          },
          {
            Herramienta: "[CC Switch](/es/power-local-llm/cc-switch-review)",
            "Elígela si": "Quieres gestionar configuración y enrutado de varias herramientas",
            Precio: "Gratis (código abierto)"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Es Emdash gratis?",
            a: "La app de escritorio es de código abierto con licencia Apache-2.0. Las CLIs de agentes que conectes tienen sus propias suscripciones o costes de API."
          },
          {
            q: "¿Qué sistemas operativos admite?",
            a: "macOS, Windows y Linux, según el README."
          },
          {
            q: "¿Se mantiene todavía Emdash Classic?",
            a: "El desarrollador dice que sigue recibiendo correcciones y que el desarrollo nuevo pasó a Emdash 2.0. La versión 1.2.35 se publicó el 30 de diciembre de 2026."
          },
          {
            q: "¿Necesita Emdash una GPU?",
            a: "No. No ejecuta ningún modelo; un modelo local necesitaría su propio hardware."
          },
          {
            q: "¿Puede Emdash usar un modelo local?",
            a: "La documentación de Emdash no lo describe. Emdash lanza CLIs de agentes y cada una usa los ajustes de su proveedor, así que revisa la documentación de la CLI que quieras usar."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: [
          "Vale la pena probar Emdash si ya usas CLIs de agentes de programación y quieres que varios trabajen a la vez en worktrees aislados, con revisión de diffs en una app de escritorio gratuita.",
          "Antes de instalar: no incluye ningún modelo, su documentación no cubre los modelos locales, la telemetría viene activada (se puede desactivar) y el desarrollo nuevo pasó al producto en la nube Emdash 2.0."
        ]
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[GitHub](https://github.com/generalaction/emdash) — README, licencia y versiones.",
          "[Sitio web de Emdash Classic](https://emdash.com/classic) — funciones y el paso a Emdash 2.0.",
          "[Documentación de proveedores](https://emdash.com/docs/providers) — CLIs de agentes compatibles.",
          "[Documentación de telemetría](https://emdash.com/docs/telemetry) — qué se recopila y cómo desactivarlo.",
          "[Política de privacidad](https://emdash.com/privacy) — nombre de la empresa y dirección.",
          "[Release v1.2.35](https://github.com/generalaction/emdash/releases/tag/v1.2.35) — última versión y fecha.",
          "[Documentación de instalación](https://emdash.com/docs/installation) — descarga y orden de configuración.",
          "[Documentación de proyectos remotos](https://emdash.com/docs/remote-development/remote-projects) — proyectos SSH, worktrees y vistas previas.",
          "[Documentación de sesiones tmux](https://emdash.com/docs/tmux-sessions) — qué sigue en marcha tras una desconexión.",
          "[Issue #3103](https://github.com/generalaction/emdash/issues/3103) — petición de un usuario sobre variables de entorno para agentes."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Reseña de Orca](/es/power-local-llm/orca-review) — un espacio de agentes con worktrees paralelos.",
          "[Reseña de T3 Code](/es/power-local-llm/t3-code-review) — una interfaz para varios agentes de programación.",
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
    heroImage: "/images/emdash-review-hero-fr.webp",
    title: "Emdash Avis : des agents de code en parallèle, en local ou SSH",
    seoTitle: "Emdash Classic Avis : agents de code parallèles en SSH",
    intro: "Emdash est une application de bureau open source qui exécute des CLI d’agents de code comme Claude Code, Codex et OpenCode en parallèle, chacun dans son propre git worktree. Cet avis traite de l’installation, des prérequis, des modèles et de ce qui reste sur votre machine.",
    metaDescription: "Emdash exécute des agents de code en parallèle dans des git worktrees, en local ou en SSH, avec revue des diffs. Gratuit, Apache-2.0, 35 CLI.",
    twitterDescription: "Avis Emdash : application de bureau gratuite et open source qui fait travailler des agents de code côte à côte dans des git worktrees séparés, en local ou en SSH.",
    audience: "Développeurs qui utilisent des CLI d’agents de code et veulent savoir comment Emdash les exécute et ce qui reste sur leur machine.",
    readTime: "5 min de lecture",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "emdash review",
    targetKeywords: [
      "test d’emdash",
      "emdash agents de code",
      "emdash classic",
      "exécuter des agents de code en parallèle",
      "emdash modèle local"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Emdash exécute en parallèle des agents de code comme Claude Code, Codex et OpenCode, chacun dans son propre git worktree, sur votre machine ou à distance en SSH.** L’application est gratuite sous licence Apache-2.0 et sa documentation recense 35 CLI d’agents pris en charge. Selon l’éditeur, le nouveau développement est passé à Emdash 2.0, un produit cloud, tandis que cette application de bureau, Emdash Classic, reste disponible et reçoit toujours des correctifs.",
    quickAnswerTop: {
      fr: {
        question: "Quelle application de bureau exécute plusieurs agents de code en parallèle ?",
        answer: "Emdash : chaque tâche peut avoir son git worktree et sa branche, ce qui évite que les agents s’écrasent, et vous relisez les diffs et ouvrez des pull requests dans la même fenêtre. L’application fonctionne sous macOS, Windows et Linux.",
        bullets: [
          "La documentation recense 35 CLI d’agents, dont Claude Code, Codex, OpenCode, Qwen Code et Goose.",
          "Les projets peuvent se trouver sur votre ordinateur ou sur une machine distante en SSH.",
          "Emdash ne fournit aucun modèle : chaque CLI utilise les réglages de son propre fournisseur."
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
        label: "Obtenir Emdash",
        anchor: "get-it"
      },
      {
        label: "En bref",
        anchor: "at-a-glance"
      },
      {
        label: "Ce que fait Emdash",
        anchor: "what-is-emdash"
      },
      {
        label: "Installer et configurer Emdash",
        anchor: "setup"
      },
      {
        label: "Configuration requise",
        anchor: "hardware-requirements"
      },
      {
        label: "Agents et connexion aux modèles",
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
            text: "Emdash est une application de bureau qui permet d’exécuter plusieurs agents de code à la fois sans mélanger leurs modifications."
          },
          {
            type: "plain-terms",
            text: "Chaque tâche a son propre git worktree et sa branche, et vous relisez les diffs, ouvrez des pull requests et vérifiez la CI dans la même fenêtre."
          }
        ],
        items: [
          "Emdash exécute des CLI d’agents de code en parallèle, chacune dans son propre git worktree et sa branche.",
          "La documentation liste 35 CLI d’agents prises en charge, et l’application détecte automatiquement celles qui sont installées.",
          "Elle peut aussi travailler sur des machines distantes via SSH/SFTP.",
          "La licence est Apache-2.0 ; les versions macOS, Windows et Linux sont sur GitHub Releases.",
          "L’éditeur indique que le développement nouveau a migré vers Emdash 2.0, un produit cloud ; cette application de bureau est Emdash Classic."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum n’a pas testé Emdash en conditions réelles. Cet avis s’appuie sur le site, la documentation et le dépôt GitHub du projet."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Obtenir Emdash",
        content: [
          "**Téléchargez Emdash depuis GitHub Releases ou installez-le avec Homebrew sur macOS ; des versions Windows et Linux sont aussi publiées.** Le README liste un DMG macOS pour Apple Silicon et Intel, un installateur Windows et des paquets Linux AppImage, DEB et RPM."
        ],
        columns: [
          "Élément",
          "Lien"
        ],
        rows: [
          {
            "Élément": "Site web",
            Lien: "[Emdash Classic](https://emdash.com/classic)"
          },
          {
            "Élément": "Téléchargement",
            Lien: "[GitHub Releases](https://github.com/generalaction/emdash/releases/latest)"
          },
          {
            "Élément": "Documentation des fournisseurs",
            Lien: "[CLI d’agents prises en charge](https://emdash.com/docs/providers)"
          },
          {
            "Élément": "Code source",
            Lien: "[Emdash sur GitHub](https://github.com/generalaction/emdash)"
          },
          {
            "Élément": "Documentation de la télémétrie",
            Lien: "[Télémétrie](https://emdash.com/docs/telemetry)"
          },
          {
            "Élément": "Politique de confidentialité",
            Lien: "[Politique de confidentialité d’Emdash](https://emdash.com/privacy)"
          },
          {
            "Élément": "Licence",
            Lien: "[Texte de la licence](https://github.com/generalaction/emdash/blob/main/LICENSE.md)"
          }
        ],
        note: "Il vous faut aussi les CLI d’agents de code que vous voulez utiliser ; Emdash détecte celles qui sont installées."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "En bref",
        columns: [
          "Critère",
          "Emdash"
        ],
        rows: [
          {
            "Critère": "Version",
            Emdash: "1.2.35"
          },
          {
            "Critère": "Dernière mise à jour",
            Emdash: "30 décembre 2026"
          },
          {
            "Critère": "Licence",
            Emdash: "Apache-2.0"
          },
          {
            "Critère": "Plateforme",
            Emdash: "Bureau macOS, Windows et Linux"
          },
          {
            "Critère": "Matériel",
            Emdash: "L’application elle-même n’exige aucun matériel pour modèle"
          },
          {
            "Critère": "GPU",
            Emdash: "Inutile pour Emdash ; un modèle local a la sienne"
          },
          {
            "Critère": "Prix",
            Emdash: "Gratuit (open source)"
          },
          {
            "Critère": "Société",
            Emdash: "General Action, Inc."
          }
        ]
      },
      whatIs: {
        id: "what-is-emdash",
        title: "Ce que fait Emdash",
        content: [
          "**Emdash organise le travail de codage en tâches, et chaque tâche réunit son git worktree, sa branche, son terminal, sa conversation et son état de relecture.** Selon son README, vous pouvez envoyer à un agent des tickets de Linear, GitHub, Jira, GitLab et d’autres outils, relire les diffs, créer des pull requests et consulter les contrôles de CI.",
          "Le README indique que les projets distants fonctionnent via SSH/SFTP avec un agent SSH, une clé ou un mot de passe, et que les identifiants sont stockés dans le trousseau du système.",
          "Le site web appelle l’application de bureau Emdash Classic et dit qu’elle reçoit encore des correctifs, tandis que le développement nouveau a migré vers Emdash 2.0, en accès anticipé."
        ]
      },
      setup: {
        id: "setup",
        title: "Installer et configurer Emdash",
        content: [
          "**L’ordre suit la documentation d’installation : installez Emdash et une CLI d’agent, ouvrez un projet, puis créez une tâche.**"
        ],
        numberedItems: [
          "Téléchargez le build de votre système sur GitHub Releases, ou lancez `brew install --cask emdash` sur macOS.",
          "Installez au moins une CLI d’agent de code ; Emdash détecte automatiquement celles qui sont installées.",
          "Ouvrez Emdash et ajoutez un projet local, clonez un dépôt GitHub ou connectez une machine distante.",
          "Créez une tâche et choisissez un agent installé.",
          "Facultatif : dans Settings, Integrations, connectez GitHub ou un outil de suivi comme Linear ou Jira pour transmettre des tickets aux agents."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Configuration requise",
        content: [
          "**Emdash est une interface de bureau pour des CLI d’agents : il faut surtout un système pris en charge, Git et un agent.**"
        ],
        items: [
          "**macOS :** builds pour Apple Silicon et Intel.",
          "**Windows :** installateur 64 bits (x64) ou MSI.",
          "**Linux :** paquets x64 et ARM64 (AppImage, DEB, RPM).",
          "**Machines distantes :** Git doit y être installé ; tmux est facultatif.",
          "**Modèles :** un modèle local, si votre CLI en prend en charge un, demande sa propre mémoire et sa propre puissance de calcul."
        ]
      },
      details: {
        id: "local-ai-tools",
        title: "Agents et connexion aux modèles",
        content: [
          "**Emdash n’exécute aucun modèle : il détecte les CLI d’agents que vous installez, et chaque CLI envoie ses requêtes à son propre fournisseur.** La page des fournisseurs liste 35 CLI, dont Claude Code, Codex, Cursor, OpenCode, Qwen Code, Goose, Cline et Continue.",
          "Le README indique que les CLI d’agents peuvent envoyer code, prompts et contexte à leurs propres fournisseurs, et que le traitement des données dépend du fournisseur choisi. Pour les agents compatibles avec les hooks de cycle de vie, l’application ajoute des entrées marquées à la configuration utilisateur de l’agent.",
          "La documentation d’Emdash ne décrit pas de configuration avec un modèle local. Pour savoir si une CLI d’agent peut en utiliser un, consultez la documentation de cette CLI."
        ],
        columns: [
          "Élément",
          "Ce qu’il fait"
        ],
        rows: [
          {
            "Élément": "Tâche",
            "Ce qu’il fait": "Un worktree, une branche, un terminal et un chat"
          },
          {
            "Élément": "CLI d’agents",
            "Ce qu’il fait": "Détectées sur votre machine ; 35 listées"
          },
          {
            "Élément": "Tickets",
            "Ce qu’il fait": "Linear, GitHub, Jira et autres vers un agent"
          },
          {
            "Élément": "Relecture",
            "Ce qu’il fait": "Diffs, pull requests et contrôles de CI"
          },
          {
            "Élément": "Distant",
            "Ce qu’il fait": "Projets SSH/SFTP sur d’autres machines"
          }
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemples d’utilisation",
        items: [
          "**Deux tâches à la fois.** Confiez un correctif à un agent et une refactorisation à un autre, chacun dans un nouveau worktree, puis comparez les diffs.",
          "**Du ticket à la pull request.** Transmettez un ticket GitHub, Linear ou Jira à un agent, relisez les changements et ouvrez la pull request depuis l’application.",
          "**Des agents sur une machine plus puissante.** Ouvrez un projet en SSH ; le dépôt, les agents et les outils restent sur cette machine, et Emdash redirige votre serveur de développement vers votre ordinateur.",
          "**Longues exécutions.** Activez tmux pour que les agents en terminal continuent quand vous fermez Emdash ou perdez la connexion."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs courantes",
        items: [
          "**Aucune CLI d’agent installée.** Emdash exécute les agents via leurs CLI officielles : installez-en au moins une et connectez-vous.",
          "**Deux tâches dans le même dossier.** D’après la documentation, elles partagent fichiers et changements ; utilisez des worktrees séparés.",
          "**Croire que tmux survit à un redémarrage.** Il conserve les processus après une déconnexion, pas après un redémarrage de l’hôte ; les sessions Windows locales n’utilisent pas tmux.",
          "**Identifiants MCP absents.** Un utilisateur signale que les variables d’environnement référencées sous la forme `${VAR}` dans les configurations MCP n’arrivent pas jusqu’à l’agent ([ticket ouvert #3103](https://github.com/generalaction/emdash/issues/3103))."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Confidentialité et limites",
        content: [
          "**Selon le README, Emdash est « local-first » : il conserve l’état de l’application dans une base SQLite locale et n’envoie ni votre code ni vos conversations aux serveurs d’Emdash.**"
        ],
        items: [
          "La documentation sur la télémétrie indique que la télémétrie anonyme est activée par défaut dans les versions de production, part vers PostHog et peut être désactivée dans les Réglages ou avec TELEMETRY_ENABLED=false.",
          "Cette documentation précise que les événements d’usage normaux n’incluent ni code, ni contenu de fichiers, ni prompts, ni chemins de fichiers, mais que les événements d’erreur peuvent contenir des messages d’exception et des traces de pile.",
          "La politique de confidentialité nomme General Action, Inc. à San Francisco et indique qu’Emdash n’accède pas à votre code, ne le lit pas et ne le stocke pas.",
          "Chaque CLI d’agent a son propre fournisseur et ses conditions de confidentialité ; lisez-les avant de confier du code privé à un agent.",
          "Selon la documentation sur la télémétrie, les événements portent par défaut un identifiant aléatoire d’instance ; si vous vous connectez, votre nom d’utilisateur GitHub et l’identifiant du compte peuvent y être associés."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Emdash face aux alternatives",
        content: [
          "Ces outils enveloppent des agents de code dans un espace de travail de bureau, mais leurs priorités diffèrent."
        ],
        columns: [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        rows: [
          {
            Outil: "Emdash",
            "À choisir si": "Vous voulez plusieurs agents de code en worktrees parallèles",
            Prix: "Gratuit (open source)"
          },
          {
            Outil: "[Orca](/fr/power-local-llm/orca-review)",
            "À choisir si": "Vous voulez un espace d’agents similaire avec applis mobiles",
            Prix: "Gratuit (open source)"
          },
          {
            Outil: "[T3 Code](/fr/power-local-llm/t3-code-review)",
            "À choisir si": "Vous voulez une seule interface pour vos agents de code",
            Prix: "Gratuit (open source)"
          },
          {
            Outil: "[CC Switch](/fr/power-local-llm/cc-switch-review)",
            "À choisir si": "Vous voulez gérer configuration et routage de plusieurs outils",
            Prix: "Gratuit (open source)"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "Emdash est-il gratuit ?",
            a: "L’application de bureau est open source sous licence Apache-2.0. Les CLI d’agents que vous connectez ont leurs propres abonnements ou coûts d’API."
          },
          {
            q: "Quels systèmes d’exploitation prend-il en charge ?",
            a: "macOS, Windows et Linux, selon le README."
          },
          {
            q: "Emdash Classic est-il encore maintenu ?",
            a: "L’éditeur indique qu’il reçoit toujours des correctifs et que le nouveau développement est passé à Emdash 2.0. La version 1.2.35 a été publiée le 30 décembre 2026."
          },
          {
            q: "Emdash a-t-il besoin d’un GPU ?",
            a: "Non. Il n’exécute aucun modèle ; un modèle local aurait besoin de son propre matériel."
          },
          {
            q: "Emdash peut-il utiliser un modèle local ?",
            a: "La documentation d’Emdash n’en décrit pas. Emdash lance des CLI d’agents qui utilisent chacune les réglages de leur fournisseur ; vérifiez donc la documentation de la CLI choisie."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: [
          "Emdash mérite un essai si vous utilisez déjà des CLI d’agents de code et voulez en faire travailler plusieurs côte à côte dans des worktrees isolés, avec revue des diffs dans une application gratuite.",
          "Avant d’installer : l’application ne fournit aucun modèle, sa documentation ne traite pas des modèles locaux, la télémétrie est activée par défaut (désactivable) et le nouveau développement est passé au produit cloud Emdash 2.0."
        ]
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[GitHub](https://github.com/generalaction/emdash) — README, licence et versions.",
          "[Site d’Emdash Classic](https://emdash.com/classic) — fonctions et passage à Emdash 2.0.",
          "[Documentation des fournisseurs](https://emdash.com/docs/providers) — CLI d’agents prises en charge.",
          "[Documentation de la télémétrie](https://emdash.com/docs/telemetry) — ce qui est collecté et comment se désinscrire.",
          "[Politique de confidentialité](https://emdash.com/privacy) — nom de la société et adresse.",
          "[Release v1.2.35](https://github.com/generalaction/emdash/releases/tag/v1.2.35) — dernière version et date.",
          "[Documentation d’installation](https://emdash.com/docs/installation) — téléchargement et ordre de configuration.",
          "[Documentation des projets distants](https://emdash.com/docs/remote-development/remote-projects) — projets SSH, worktrees et aperçus.",
          "[Documentation des sessions tmux](https://emdash.com/docs/tmux-sessions) — ce qui continue après une déconnexion.",
          "[Issue #3103](https://github.com/generalaction/emdash/issues/3103) — demande d’un utilisateur sur les variables d’environnement des agents."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lectures associées",
        items: [
          "[Test d’Orca](/fr/power-local-llm/orca-review) — un espace d’agents avec worktrees parallèles.",
          "[Test de T3 Code](/fr/power-local-llm/t3-code-review) — une interface pour plusieurs agents de code.",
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
    heroImage: "/images/emdash-review-hero-ja.webp",
    title: "Emdashレビュー：コーディングエージェントを並列実行、SSHにも対応",
    seoTitle: "Emdash Classicレビュー：SSHで並列エージェント",
    intro: "Emdashは、Claude Code、Codex、OpenCodeなどのコーディングエージェントCLIを、それぞれ専用のgit worktreeで並列実行するオープンソースのデスクトップアプリです。本レビューではセットアップ、動作条件、モデル接続、手元に残るデータを扱います。",
    metaDescription: "Emdashはコーディングエージェントをgit worktreeで並列実行。ローカルでもSSHでも使え、diff確認とプルリクエストに対応。無料・Apache-2.0、35種のCLIに対応。",
    twitterDescription: "Emdashレビュー：無料のオープンソースデスクトップアプリ。コーディングエージェントを別々のgit worktreeで並べて実行でき、SSHにも対応します。",
    audience: "コーディングエージェントCLIを使っていて、Emdashがそれらをどう実行し、何が手元に残るのかを知りたい開発者向けです。",
    readTime: "読了5分",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "emdash review",
    targetKeywords: [
      "emdash レビュー",
      "emdash コーディングエージェント",
      "emdash classic",
      "コーディングエージェント 並列実行",
      "emdash ローカルモデル"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Emdashは、Claude Code、Codex、OpenCodeなどのコーディングエージェントを専用のgit worktreeで並列実行でき、手元のPCでもSSH接続先でも使えます。** Apache-2.0ライセンスの無料アプリで、ドキュメントには対応エージェントCLIが35種類掲載されています。開発元によると新規開発はクラウド製品のEmdash 2.0に移りましたが、このデスクトップ版（Emdash Classic）は引き続き提供され、修正も続きます。",
    quickAnswerTop: {
      ja: {
        question: "複数のコーディングエージェントを並列実行できるデスクトップアプリは？",
        answer: "Emdashです。タスクごとにgit worktreeとブランチを分けられるのでエージェント同士の上書きを防げ、同じ画面でdiffの確認とプルリクエストの作成ができます。macOS、Windows、Linuxに対応します。",
        bullets: [
          "ドキュメントにはClaude Code、Codex、OpenCode、Qwen Code、Gooseなど35種類のエージェントCLIが掲載されています。",
          "プロジェクトは手元のPCにも、SSHで接続するリモートマシンにも置けます。",
          "Emdashはモデルを同梱せず、各CLIが自身のプロバイダー設定を使います。"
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
        label: "Emdashの入手方法",
        anchor: "get-it"
      },
      {
        label: "概要表",
        anchor: "at-a-glance"
      },
      {
        label: "Emdashでできること",
        anchor: "what-is-emdash"
      },
      {
        label: "Emdashのセットアップ手順",
        anchor: "setup"
      },
      {
        label: "動作条件",
        anchor: "hardware-requirements"
      },
      {
        label: "エージェントとモデルの接続",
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
            text: "Emdashは、複数のコーディングエージェントを変更が混ざらないように同時に動かせるデスクトップアプリです。"
          },
          {
            type: "plain-terms",
            text: "タスクごとに専用のGit worktreeとブランチが用意され、差分の確認、プルリクエストの作成、CIの確認を同じウィンドウで行えます。"
          }
        ],
        items: [
          "Emdashはコーディングエージェントを、それぞれ専用のGit worktreeとブランチで並列実行します。",
          "ドキュメントは35のエージェントCLIを対応として挙げ、アプリはインストール済みのものを自動で検出します。",
          "SSH/SFTP経由でリモートマシン上でも作業できます。",
          "ライセンスはApache-2.0で、macOS、Windows、Linux向けのビルドがGitHub Releasesにあります。",
          "開発元によれば新規開発はクラウド製品のEmdash 2.0に移っており、このデスクトップアプリはEmdash Classicです。"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorumはEmdashを実機で試していません。本レビューはプロジェクトの公式サイト、ドキュメント、GitHubリポジトリに基づきます。"
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Emdashの入手方法",
        content: [
          "**EmdashはGitHub Releasesからダウンロードするか、macOSではHomebrewでインストールできます。WindowsとLinux向けのビルドも公開されています。** READMEには、Apple SiliconとIntel向けのmacOS用DMG、Windows用インストーラー、Linux用のAppImage、DEB、RPMが挙げられています。"
        ],
        columns: [
          "項目",
          "リンク"
        ],
        rows: [
          {
            "項目": "公式サイト",
            "リンク": "[Emdash Classic](https://emdash.com/classic)"
          },
          {
            "項目": "ダウンロード",
            "リンク": "[GitHub Releases](https://github.com/generalaction/emdash/releases/latest)"
          },
          {
            "項目": "プロバイダーのドキュメント",
            "リンク": "[対応エージェントCLI](https://emdash.com/docs/providers)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[GitHubのEmdash](https://github.com/generalaction/emdash)"
          },
          {
            "項目": "テレメトリーのドキュメント",
            "リンク": "[テレメトリー](https://emdash.com/docs/telemetry)"
          },
          {
            "項目": "プライバシーポリシー",
            "リンク": "[Emdashのプライバシーポリシー](https://emdash.com/privacy)"
          },
          {
            "項目": "ライセンス",
            "リンク": "[ライセンス全文](https://github.com/generalaction/emdash/blob/main/LICENSE.md)"
          }
        ],
        note: "使いたいコーディングエージェントCLIは別途必要で、Emdashはインストール済みのものを検出します。"
      },
      atAGlance: {
        id: "at-a-glance",
        title: "概要表",
        columns: [
          "項目",
          "Emdash"
        ],
        rows: [
          {
            "項目": "バージョン",
            Emdash: "1.2.35"
          },
          {
            "項目": "最終更新",
            Emdash: "2026年12月30日"
          },
          {
            "項目": "ライセンス",
            Emdash: "Apache-2.0"
          },
          {
            "項目": "対応環境",
            Emdash: "macOS・Windows・Linuxのデスクトップ"
          },
          {
            "項目": "必要環境",
            Emdash: "アプリ本体にモデル用ハードウェアは不要"
          },
          {
            "項目": "GPU",
            Emdash: "Emdashは使わない。ローカルモデルには別途必要"
          },
          {
            "項目": "料金",
            Emdash: "無料（オープンソース）"
          },
          {
            "項目": "運営会社",
            Emdash: "General Action, Inc."
          }
        ]
      },
      whatIs: {
        id: "what-is-emdash",
        title: "Emdashでできること",
        content: [
          "**Emdashはコーディング作業をタスクとして整理し、各タスクにGit worktree、ブランチ、ターミナル、会話、レビュー状態をまとめて持たせます。** READMEによると、Linear、GitHub、Jira、GitLabなどのトラッカーのチケットをエージェントに渡し、差分を確認し、プルリクエストを作成し、CIチェックを確認できます。",
          "READMEによると、リモートプロジェクトはSSH/SFTPで動作し、SSHエージェント、鍵、パスワードで認証でき、認証情報はOSのキーチェーンに保存されます。",
          "ウェブサイトはこのデスクトップアプリをEmdash Classicと呼び、修正は続いているものの、新規開発は早期アクセス中のEmdash 2.0に移ったと説明しています。"
        ]
      },
      setup: {
        id: "setup",
        title: "Emdashのセットアップ手順",
        content: [
          "**順序はインストールドキュメントに沿っています。EmdashとエージェントCLIを入れ、プロジェクトを開いてタスクを作成します。**"
        ],
        numberedItems: [
          "GitHub Releasesから自分のOS向けビルドをダウンロードします。macOSでは`brew install --cask emdash`も使えます。",
          "コーディングエージェントCLIを1つ以上インストールします。インストール済みのものは自動で検出されます。",
          "Emdashを開き、ローカルプロジェクトの追加、GitHubリポジトリのクローン、リモートマシンの接続のいずれかを行います。",
          "タスクを作成し、インストール済みのエージェントを選びます。",
          "任意：Settings → IntegrationsでGitHubやLinear、Jiraなどを接続すると、Issueをエージェントに渡せます。"
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "動作条件",
        content: [
          "**EmdashはエージェントCLI用のデスクトップ画面なので、必要なのは主に対応OS、Git、エージェントです。**"
        ],
        items: [
          "**macOS：** Apple SiliconとIntel向けのビルドがあります。",
          "**Windows：** 64ビット（x64）のインストーラーまたはMSI。",
          "**Linux：** x64とARM64向けパッケージ（AppImage、DEB、RPM）。",
          "**リモートマシン：** Gitが必要です。tmuxは任意です。",
          "**モデル：** エージェントCLIが対応する場合のローカルモデルには、別途メモリと処理性能が必要です。"
        ]
      },
      details: {
        id: "local-ai-tools",
        title: "エージェントとモデルの接続",
        content: [
          "**Emdashはモデルを動かしません。インストールしたエージェントCLIを検出し、各CLIが自分のプロバイダーにリクエストを送ります。** プロバイダーのページには、Claude Code、Codex、Cursor、OpenCode、Qwen Code、Goose、Cline、Continueなど35のCLIが載っています。",
          "READMEによると、エージェントCLIはコード、プロンプト、コンテキストをそれぞれのプロバイダーに送る場合があり、データの扱いは選んだプロバイダーによって変わります。ライフサイクルフックに対応するエージェントについては、アプリがエージェントのユーザー設定に目印付きの項目を追加します。",
          "Emdashのドキュメントにはローカルモデルの設定手順がありません。各エージェントCLIがローカルモデルを使えるかは、そのCLIのドキュメントで確認してください。"
        ],
        columns: [
          "部分",
          "役割"
        ],
        rows: [
          {
            "部分": "タスク",
            "役割": "1つのworktree、ブランチ、ターミナル、チャット"
          },
          {
            "部分": "エージェントCLI",
            "役割": "手元で検出。35を掲載"
          },
          {
            "部分": "チケット",
            "役割": "LinearやGitHub、Jiraなどからエージェントへ"
          },
          {
            "部分": "レビュー",
            "役割": "差分、プルリクエスト、CIチェック"
          },
          {
            "部分": "リモート",
            "役割": "他のマシン上のSSH/SFTPプロジェクト"
          }
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使用例",
        items: [
          "**2つの作業を同時に。** 一方のエージェントにバグ修正、もう一方にリファクタリングを任せ、新しいworktreeのdiffを比べます。",
          "**Issueからプルリクエストまで。** GitHub、Linear、JiraのIssueをエージェントに渡し、変更を確認してアプリからプルリクエストを作ります。",
          "**性能の高いマシンで実行。** SSHでプロジェクトを開くと、リポジトリやエージェントは接続先に置いたまま、開発サーバーを手元に転送できます。",
          "**長時間の実行。** tmuxを有効にすると、Emdashを閉じたり接続が切れたりしてもターミナルのエージェントが動き続けます。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくある失敗",
        items: [
          "**エージェントCLIが未インストール。** Emdashは公式CLI経由でエージェントを動かすため、少なくとも1つ入れてサインインしてください。",
          "**同じディレクトリで2つのタスク。** ドキュメントによるとファイルと変更が共有されます。分離するには別々のworktreeを使います。",
          "**tmuxが再起動後も残ると思う。** 接続切断には耐えますが、ホストの再起動には耐えません。ローカルのWindowsセッションはtmuxを使いません。",
          "**MCPの認証情報が届かない。** MCP設定で`${VAR}`として参照した環境変数がエージェントに渡らないというユーザー報告があります（[未解決のIssue #3103](https://github.com/generalaction/emdash/issues/3103)）。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "プライバシーと制限",
        content: [
          "**READMEによると、Emdashはローカルファーストで、アプリの状態をローカルのSQLiteに保存し、コードやチャットをEmdashのサーバーに送りません。**"
        ],
        items: [
          "テレメトリーのドキュメントによると、匿名テレメトリーは本番ビルドで既定でオンで、PostHogに送られ、設定またはTELEMETRY_ENABLED=falseでオフにできます。",
          "同ドキュメントによると、通常の利用イベントにはコード、ファイルの内容、プロンプト、ファイルパスは含まれませんが、エラーイベントには例外メッセージやスタックトレースが含まれることがあります。",
          "プライバシーポリシーにはサンフランシスコのGeneral Action, Inc.と記載され、Emdashはユーザーのコードにアクセスせず、読み取らず、保存しないと述べています。",
          "エージェントCLIごとにプロバイダーとプライバシー条件が異なります。非公開のコードを渡す前に確認してください。",
          "テレメトリのドキュメントによると、イベントには既定でランダムなインスタンスIDが付き、サインインするとGitHubのユーザー名とアカウントIDが関連付けられる場合があります。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Emdashと代替候補",
        content: [
          "どのツールもコーディングエージェントをデスクトップの作業環境にまとめますが、重点は異なります。"
        ],
        columns: [
          "ツール",
          "向いている場合",
          "料金"
        ],
        rows: [
          {
            "ツール": "Emdash",
            "向いている場合": "複数のコーディングエージェントを並列のworktreeで動かしたい",
            "料金": "無料（オープンソース）"
          },
          {
            "ツール": "[Orca](/ja/power-local-llm/orca-review)",
            "向いている場合": "スマホ用アプリ付きの同様の作業環境が欲しい",
            "料金": "無料（オープンソース）"
          },
          {
            "ツール": "[T3 Code](/ja/power-local-llm/t3-code-review)",
            "向いている場合": "普段使うコーディングエージェントを1つの画面で使いたい",
            "料金": "無料（オープンソース）"
          },
          {
            "ツール": "[CC Switch](/ja/power-local-llm/cc-switch-review)",
            "向いている場合": "複数のコーディングツールの設定とルーティングを管理したい",
            "料金": "無料（オープンソース）"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "Emdashは無料ですか？",
            a: "デスクトップアプリはApache-2.0のオープンソースです。接続するエージェントCLIには、それぞれ独自のサブスクリプションやAPI費用がかかります。"
          },
          {
            q: "対応OSは何ですか？",
            a: "READMEによると、macOS、Windows、Linuxです。"
          },
          {
            q: "Emdash Classicは今も保守されていますか？",
            a: "開発元は、修正は続けるが新規開発はEmdash 2.0に移ったと説明しています。バージョン1.2.35は2026年12月30日に公開されました。"
          },
          {
            q: "EmdashにGPUは必要ですか？",
            a: "いいえ。Emdashはモデルを動かしません。ローカルモデルには別にハードウェアが必要です。"
          },
          {
            q: "Emdashでローカルモデルは使えますか？",
            a: "Emdashのドキュメントに手順はありません。EmdashはエージェントCLIを起動し、各CLIが自身のプロバイダー設定を使うため、使いたいCLIのドキュメントを確認してください。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "結論",
        content: [
          "すでにコーディングエージェントCLIを使っていて、分離したworktreeで複数を並行させ、diff確認まで無料のデスクトップアプリで行いたい人は試す価値があります。",
          "導入前の注意：モデルは同梱されず、ドキュメントはローカルモデルを扱いません。テレメトリは既定でオン（無効化可能）で、新規開発はクラウド製品のEmdash 2.0に移っています。"
        ]
      },
      sources: {
        id: "sources",
        title: "出典",
        items: [
          "[GitHub](https://github.com/generalaction/emdash) — README、ライセンス、リリース。",
          "[Emdash Classicのサイト](https://emdash.com/classic) — 機能とEmdash 2.0への移行。",
          "[プロバイダーのドキュメント](https://emdash.com/docs/providers) — 対応エージェントCLI。",
          "[テレメトリーのドキュメント](https://emdash.com/docs/telemetry) — 収集内容とオプトアウト方法。",
          "[プライバシーポリシー](https://emdash.com/privacy) — 会社名と所在地。",
          "[Release v1.2.35](https://github.com/generalaction/emdash/releases/tag/v1.2.35) — 最新版と公開日.",
          "[インストールドキュメント](https://emdash.com/docs/installation) — ダウンロードと設定の順序.",
          "[リモートプロジェクトのドキュメント](https://emdash.com/docs/remote-development/remote-projects) — SSHプロジェクト、worktree、プレビュー.",
          "[tmuxセッションのドキュメント](https://emdash.com/docs/tmux-sessions) — 切断後も動き続けるもの.",
          "[Issue #3103](https://github.com/generalaction/emdash/issues/3103) — エージェントの環境変数に関するユーザーの要望."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[Orcaレビュー](/ja/power-local-llm/orca-review) — 並列worktreeを備えたエージェント作業環境。",
          "[T3 Codeレビュー](/ja/power-local-llm/t3-code-review) — 複数のコーディングエージェント用の1つの画面。",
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
    heroImage: "/images/emdash-review-hero-zh.webp",
    title: "Emdash 评测：并行运行编程智能体，支持本地与 SSH",
    seoTitle: "Emdash Classic 评测：SSH 并行编程智能体",
    intro: "Emdash 是一款开源桌面应用，可并行运行 Claude Code、Codex、OpenCode 等编程智能体 CLI，每个都在独立的 git worktree 中。本评测介绍安装设置、运行条件、模型接入以及哪些数据留在本机。",
    metaDescription: "Emdash 在独立 git worktree 中并行运行编程智能体，支持本地与 SSH，可查看 diff 并创建拉取请求。免费、Apache-2.0，支持 35 种 CLI。",
    twitterDescription: "Emdash 评测：免费开源桌面应用，让多个编程智能体在各自的 git worktree 中同时工作，支持本地与 SSH。",
    audience: "使用编程智能体 CLI、想了解 Emdash 如何运行它们以及哪些内容留在本机的开发者。",
    readTime: "阅读约5分钟",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "emdash review",
    targetKeywords: [
      "emdash 评测",
      "emdash 编程智能体",
      "emdash classic",
      "并行运行编程智能体",
      "emdash 本地模型"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Emdash 可让 Claude Code、Codex、OpenCode 等编程智能体在各自的 git worktree 中并行工作，既能在本机运行，也能通过 SSH 在远程机器上运行。** 它以 Apache-2.0 许可免费提供，文档列出 35 种受支持的智能体 CLI。开发方称新功能开发已转向云产品 Emdash 2.0，而这款桌面应用 Emdash Classic 仍可使用并继续获得修复。",
    quickAnswerTop: {
      zh: {
        question: "哪款桌面应用可以并行运行多个编程智能体？",
        answer: "Emdash 可以：每个任务可以使用独立的 git worktree 和分支，避免智能体互相覆盖，并可在同一窗口查看 diff、创建拉取请求。支持 macOS、Windows 和 Linux。",
        bullets: [
          "文档列出 35 种智能体 CLI，包括 Claude Code、Codex、OpenCode、Qwen Code 和 Goose。",
          "项目可以放在本机，也可以放在通过 SSH 连接的远程机器上。",
          "Emdash 不附带模型：每个 CLI 使用各自的服务商设置。"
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
        label: "获取 Emdash",
        anchor: "get-it"
      },
      {
        label: "概览",
        anchor: "at-a-glance"
      },
      {
        label: "Emdash 能做什么",
        anchor: "what-is-emdash"
      },
      {
        label: "如何设置 Emdash",
        anchor: "setup"
      },
      {
        label: "系统要求",
        anchor: "hardware-requirements"
      },
      {
        label: "智能体与模型连接",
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
            text: "Emdash 是一款桌面应用，可以同时运行多个编程智能体，而不会混淆它们的改动。"
          },
          {
            type: "plain-terms",
            text: "每个任务都有自己的 Git worktree 和分支，你可以在同一窗口中审查差异、创建拉取请求并查看 CI。"
          }
        ],
        items: [
          "Emdash 并行运行编程智能体 CLI，每个都有自己的 Git worktree 和分支。",
          "文档列出 35 个受支持的智能体 CLI，应用会自动检测已安装的。",
          "它还可以通过 SSH/SFTP 在远程机器上工作。",
          "许可证为 Apache-2.0；macOS、Windows 和 Linux 版本发布在 GitHub Releases。",
          "开发方称新的开发工作已转到云产品 Emdash 2.0；这款桌面应用是 Emdash Classic。"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum 未对 Emdash 进行实测。本评测依据该项目的官网、文档和 GitHub 仓库。"
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "获取 Emdash",
        content: [
          "**可从 GitHub Releases 下载 Emdash，或在 macOS 上用 Homebrew 安装；也提供 Windows 和 Linux 版本。** README 列出了适用于 Apple Silicon 和 Intel 的 macOS DMG、Windows 安装程序，以及 Linux 的 AppImage、DEB 和 RPM 包。"
        ],
        columns: [
          "项目",
          "链接"
        ],
        rows: [
          {
            "项目": "官网",
            "链接": "[Emdash Classic](https://emdash.com/classic)"
          },
          {
            "项目": "下载",
            "链接": "[GitHub Releases](https://github.com/generalaction/emdash/releases/latest)"
          },
          {
            "项目": "提供商文档",
            "链接": "[支持的智能体 CLI](https://emdash.com/docs/providers)"
          },
          {
            "项目": "源代码",
            "链接": "[GitHub 上的 Emdash](https://github.com/generalaction/emdash)"
          },
          {
            "项目": "遥测文档",
            "链接": "[遥测](https://emdash.com/docs/telemetry)"
          },
          {
            "项目": "隐私政策",
            "链接": "[Emdash 隐私政策](https://emdash.com/privacy)"
          },
          {
            "项目": "许可证",
            "链接": "[许可证全文](https://github.com/generalaction/emdash/blob/main/LICENSE.md)"
          }
        ],
        note: "你还需要自行安装想用的编程智能体 CLI；Emdash 会检测已安装的。"
      },
      atAGlance: {
        id: "at-a-glance",
        title: "概览",
        columns: [
          "项目",
          "Emdash"
        ],
        rows: [
          {
            "项目": "版本",
            Emdash: "1.2.35"
          },
          {
            "项目": "最后更新",
            Emdash: "2026年12月30日"
          },
          {
            "项目": "许可证",
            Emdash: "Apache-2.0"
          },
          {
            "项目": "平台",
            Emdash: "macOS、Windows 和 Linux 桌面端"
          },
          {
            "项目": "硬件",
            Emdash: "应用本身不需要运行模型的硬件"
          },
          {
            "项目": "GPU",
            Emdash: "Emdash 不使用；本地模型需自备"
          },
          {
            "项目": "价格",
            Emdash: "免费（开源）"
          },
          {
            "项目": "公司",
            Emdash: "General Action, Inc."
          }
        ]
      },
      whatIs: {
        id: "what-is-emdash",
        title: "Emdash 能做什么",
        content: [
          "**Emdash 把编码工作组织成任务，每个任务的 Git worktree、分支、终端、对话和审查状态都放在一起。** 据其 README，你可以把 Linear、GitHub、Jira、GitLab 等跟踪器中的工单交给智能体，审查差异、创建拉取请求并查看 CI 检查。",
          "README 称远程项目通过 SSH/SFTP 工作，可使用 SSH 代理、密钥或密码认证，凭据保存在操作系统钥匙串中。",
          "官网把这款桌面应用称为 Emdash Classic，并称它仍会收到修复，而新的开发工作已转到处于抢先体验阶段的 Emdash 2.0。"
        ]
      },
      setup: {
        id: "setup",
        title: "如何设置 Emdash",
        content: [
          "**顺序依照安装文档：安装 Emdash 和一个智能体 CLI，打开项目，然后创建任务。**"
        ],
        numberedItems: [
          "从 GitHub Releases 下载适合您系统的版本，macOS 也可运行 `brew install --cask emdash`。",
          "至少安装一个编程智能体 CLI；Emdash 会自动检测已安装的工具。",
          "打开 Emdash，添加本地项目、克隆 GitHub 仓库或连接远程机器。",
          "创建任务并选择已安装的智能体。",
          "可选：在 Settings → Integrations 中连接 GitHub 或 Linear、Jira 等工具，把工单交给智能体。"
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "系统要求",
        content: [
          "**Emdash 是智能体 CLI 的桌面前端，主要需要受支持的系统、Git 和一个智能体。**"
        ],
        items: [
          "**macOS：** 提供 Apple Silicon 和 Intel 版本。",
          "**Windows：** 64 位（x64）安装程序或 MSI。",
          "**Linux：** x64 和 ARM64 安装包（AppImage、DEB、RPM）。",
          "**远程机器：** 需安装 Git；tmux 为可选。",
          "**模型：** 若您的智能体 CLI 支持本地模型，该模型需要额外的内存和算力。"
        ]
      },
      details: {
        id: "local-ai-tools",
        title: "智能体与模型连接",
        content: [
          "**Emdash 本身不运行模型：它检测你安装的智能体 CLI，每个 CLI 把请求发送给自己的提供商。** 提供商页面列出 35 个 CLI，包括 Claude Code、Codex、Cursor、OpenCode、Qwen Code、Goose、Cline 和 Continue。",
          "README 称智能体 CLI 可能把代码、提示词和上下文发送给各自的提供商，数据处理方式取决于你选择的提供商。对支持生命周期钩子的智能体，应用会向智能体的用户配置添加带标记的条目。",
          "Emdash 文档没有介绍本地模型的配置方法。某个智能体 CLI 能否使用本地模型，请查看该 CLI 自己的文档。"
        ],
        columns: [
          "部分",
          "作用"
        ],
        rows: [
          {
            "部分": "任务",
            "作用": "一个 worktree、分支、终端和聊天"
          },
          {
            "部分": "智能体 CLI",
            "作用": "在本机检测；列出 35 个"
          },
          {
            "部分": "工单",
            "作用": "Linear、GitHub、Jira 等交给智能体"
          },
          {
            "部分": "审查",
            "作用": "差异、拉取请求和 CI 检查"
          },
          {
            "部分": "远程",
            "作用": "其他机器上的 SSH/SFTP 项目"
          }
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使用示例",
        items: [
          "**同时处理两个任务。** 一个智能体修 bug，另一个做重构，各用新的 worktree，然后比较 diff。",
          "**从工单到拉取请求。** 把 GitHub、Linear 或 Jira 工单交给智能体，检查改动后在应用内创建拉取请求。",
          "**在性能更强的机器上运行。** 通过 SSH 打开项目，仓库、智能体和工具都留在远程机器上，Emdash 把开发服务器转发到本机。",
          "**长时间任务。** 启用 tmux，即使关闭 Emdash 或断开连接，终端智能体仍继续运行。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        items: [
          "**没有安装任何智能体 CLI。** Emdash 通过官方 CLI 运行智能体，请至少安装一个并登录。",
          "**两个任务使用同一目录。** 文档指出它们会共享文件和改动；需要隔离请用不同的 worktree。",
          "**以为 tmux 能在重启后保留进程。** 它能应对断线，但无法应对主机重启；本机 Windows 会话不使用 tmux。",
          "**MCP 凭据缺失。** 有用户反映，MCP 配置中以 `${VAR}` 引用的环境变量无法传给智能体（[未解决的 issue #3103](https://github.com/generalaction/emdash/issues/3103)）。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "隐私与限制",
        content: [
          "**据 README，Emdash 以本地优先为原则：应用状态保存在本地 SQLite 数据库中，不会把您的代码或对话发送到 Emdash 服务器。**"
        ],
        items: [
          "遥测文档称，匿名遥测在正式版构建中默认开启，发送到 PostHog，可在设置中或用 TELEMETRY_ENABLED=false 关闭。",
          "该文档称，普通使用事件不包含代码、文件内容、提示词或文件路径，但错误事件可能包含异常信息和堆栈跟踪。",
          "隐私政策写明 General Action, Inc. 位于旧金山，并称 Emdash 不访问、不读取、不存储你的代码。",
          "每个智能体 CLI 有自己的服务商和隐私条款，交给智能体私有代码前请先阅读。",
          "遥测文档称，事件默认带有随机的应用实例 ID；如果您登录账号，GitHub 用户名和账号 ID 可能会被关联。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Emdash 与同类工具",
        content: [
          "这些工具都把编程智能体包进桌面工作区，但侧重点不同。"
        ],
        columns: [
          "工具",
          "适合场景",
          "价格"
        ],
        rows: [
          {
            "工具": "Emdash",
            "适合场景": "想在并行 worktree 中运行多个编程智能体",
            "价格": "免费（开源）"
          },
          {
            "工具": "[Orca](/zh/power-local-llm/orca-review)",
            "适合场景": "想要带手机配套应用的类似智能体工作区",
            "价格": "免费（开源）"
          },
          {
            "工具": "[T3 Code](/zh/power-local-llm/t3-code-review)",
            "适合场景": "想用一个界面操作已在用的编程智能体",
            "价格": "免费（开源）"
          },
          {
            "工具": "[CC Switch](/zh/power-local-llm/cc-switch-review)",
            "适合场景": "想管理多个编程工具的配置和路由",
            "价格": "免费（开源）"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "Emdash 免费吗？",
            a: "这款桌面应用以 Apache-2.0 开源。你接入的智能体 CLI 有各自的订阅或 API 费用。"
          },
          {
            q: "支持哪些操作系统？",
            a: "据 README，支持 macOS、Windows 和 Linux。"
          },
          {
            q: "Emdash Classic 还在维护吗？",
            a: "开发方称它仍会获得修复，新功能开发已转向 Emdash 2.0。1.2.35 版本于 2026年12月30日发布。"
          },
          {
            q: "Emdash 需要 GPU 吗？",
            a: "不需要。它不运行模型；本地模型需要自己的硬件。"
          },
          {
            q: "Emdash 能使用本地模型吗？",
            a: "Emdash 文档没有介绍。Emdash 启动的是智能体 CLI，每个 CLI 使用自己的服务商设置，因此请查阅您想用的 CLI 的文档。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: [
          "如果您已经在用编程智能体 CLI，并希望让多个智能体在隔离的 worktree 中同时工作、在一款免费桌面应用里查看 diff，Emdash 值得一试。",
          "安装前须知：它不附带模型，文档未涉及本地模型，遥测默认开启（可关闭），新功能开发已转向云产品 Emdash 2.0。"
        ]
      },
      sources: {
        id: "sources",
        title: "来源",
        items: [
          "[GitHub](https://github.com/generalaction/emdash) — README、许可证和版本发布。",
          "[Emdash Classic 官网](https://emdash.com/classic) — 功能以及转向 Emdash 2.0。",
          "[提供商文档](https://emdash.com/docs/providers) — 受支持的智能体 CLI。",
          "[遥测文档](https://emdash.com/docs/telemetry) — 收集内容以及如何退出。",
          "[隐私政策](https://emdash.com/privacy) — 公司名称和地址。",
          "[Release v1.2.35](https://github.com/generalaction/emdash/releases/tag/v1.2.35) — 最新版本与发布日期.",
          "[安装文档](https://emdash.com/docs/installation) — 下载与设置顺序.",
          "[远程项目文档](https://emdash.com/docs/remote-development/remote-projects) — SSH 项目、worktree 与预览.",
          "[tmux 会话文档](https://emdash.com/docs/tmux-sessions) — 断线后哪些进程继续运行.",
          "[Issue #3103](https://github.com/generalaction/emdash/issues/3103) — 用户关于智能体环境变量的请求."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
          "[Orca 评测](/zh/power-local-llm/orca-review) — 带并行 worktree 的智能体工作区。",
          "[T3 Code 评测](/zh/power-local-llm/t3-code-review) — 面向多个编程智能体的统一界面。",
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
    heroImage: "/images/emdash-review-hero-pt.webp",
    title: "Emdash Análise: agentes de código em paralelo, local ou SSH",
    seoTitle: "Emdash Classic Análise: agentes de código em paralelo",
    intro: "O Emdash é um app de desktop de código aberto que executa CLIs de agentes de programação como Claude Code, Codex e OpenCode em paralelo, cada um em seu próprio git worktree. Esta análise trata de instalação, requisitos, modelos e do que fica na sua máquina.",
    metaDescription: "O Emdash executa agentes de programação em paralelo em git worktrees, local ou por SSH, com revisão de diffs. Grátis, Apache-2.0, 35 CLIs.",
    twitterDescription: "Análise do Emdash: app de desktop gratuito e de código aberto que coloca vários agentes de código para trabalhar em git worktrees separados, local ou por SSH.",
    audience: "Desenvolvedores que usam CLIs de agentes de programação e querem saber como o Emdash as executa e o que fica na máquina deles.",
    readTime: "5 min de leitura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "emdash review",
    targetKeywords: [
      "análise do emdash",
      "emdash agentes de programação",
      "emdash classic",
      "executar agentes de programação em paralelo",
      "emdash modelo local"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**O Emdash executa em paralelo agentes de programação como Claude Code, Codex e OpenCode, cada um em seu próprio git worktree, na sua máquina ou em uma remota por SSH.** É gratuito sob licença Apache-2.0, e a documentação lista 35 CLIs de agentes compatíveis. Segundo o desenvolvedor, o desenvolvimento novo passou para o Emdash 2.0, um produto em nuvem, enquanto este app de desktop, o Emdash Classic, continua disponível e recebendo correções.",
    quickAnswerTop: {
      pt: {
        question: "Qual app de desktop executa vários agentes de programação em paralelo?",
        answer: "O Emdash: cada tarefa pode ter seu próprio git worktree e branch, o que evita que um agente sobrescreva outro, e você revisa diffs e abre pull requests na mesma janela. Roda em macOS, Windows e Linux.",
        bullets: [
          "A documentação lista 35 CLIs de agentes, incluindo Claude Code, Codex, OpenCode, Qwen Code e Goose.",
          "Os projetos podem ficar no seu computador ou em uma máquina remota acessada por SSH.",
          "O Emdash não traz nenhum modelo: cada CLI usa as configurações do próprio provedor."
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
        label: "Obter o Emdash",
        anchor: "get-it"
      },
      {
        label: "Visão geral",
        anchor: "at-a-glance"
      },
      {
        label: "O que o Emdash faz",
        anchor: "what-is-emdash"
      },
      {
        label: "Como configurar o Emdash",
        anchor: "setup"
      },
      {
        label: "Requisitos do sistema",
        anchor: "hardware-requirements"
      },
      {
        label: "Agentes e conexão com modelos",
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
            text: "O Emdash é um app de desktop que permite executar vários agentes de programação ao mesmo tempo sem misturar as alterações deles."
          },
          {
            type: "plain-terms",
            text: "Cada tarefa tem seu próprio git worktree e branch, e você revisa diffs, abre pull requests e confere a CI na mesma janela."
          }
        ],
        items: [
          "O Emdash executa CLIs de agentes de programação em paralelo, cada uma em seu próprio git worktree e branch.",
          "A documentação lista 35 CLIs de agentes compatíveis, e o app detecta automaticamente as instaladas.",
          "Ele também pode trabalhar em máquinas remotas por SSH/SFTP.",
          "A licença é Apache-2.0; as versões para macOS, Windows e Linux estão no GitHub Releases.",
          "O fabricante diz que o desenvolvimento novo passou para o Emdash 2.0, um produto na nuvem; este app de desktop é o Emdash Classic."
        ],
        callouts: [
          {
            type: "note",
            text: "A PromptQuorum não testou o Emdash na prática. Esta análise se baseia no site, na documentação e no repositório do projeto no GitHub."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Obter o Emdash",
        content: [
          "**Baixe o Emdash no GitHub Releases ou instale com Homebrew no macOS; também há versões para Windows e Linux.** O README lista um DMG de macOS para Apple Silicon e Intel, um instalador para Windows e pacotes Linux AppImage, DEB e RPM."
        ],
        columns: [
          "Item",
          "Link"
        ],
        rows: [
          {
            Item: "Site",
            Link: "[Emdash Classic](https://emdash.com/classic)"
          },
          {
            Item: "Download",
            Link: "[GitHub Releases](https://github.com/generalaction/emdash/releases/latest)"
          },
          {
            Item: "Documentação de provedores",
            Link: "[CLIs de agentes compatíveis](https://emdash.com/docs/providers)"
          },
          {
            Item: "Código-fonte",
            Link: "[Emdash no GitHub](https://github.com/generalaction/emdash)"
          },
          {
            Item: "Documentação de telemetria",
            Link: "[Telemetria](https://emdash.com/docs/telemetry)"
          },
          {
            Item: "Política de privacidade",
            Link: "[Política de privacidade do Emdash](https://emdash.com/privacy)"
          },
          {
            Item: "Licença",
            Link: "[Texto da licença](https://github.com/generalaction/emdash/blob/main/LICENSE.md)"
          }
        ],
        note: "Você também precisa das CLIs de agentes de programação que quiser usar; o Emdash detecta as instaladas."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "Visão geral",
        columns: [
          "Atributo",
          "Emdash"
        ],
        rows: [
          {
            Atributo: "Versão",
            Emdash: "1.2.35"
          },
          {
            Atributo: "Última atualização",
            Emdash: "30 de dezembro de 2026"
          },
          {
            Atributo: "Licença",
            Emdash: "Apache-2.0"
          },
          {
            Atributo: "Plataforma",
            Emdash: "Desktop para macOS, Windows e Linux"
          },
          {
            Atributo: "Hardware",
            Emdash: "O app em si não exige hardware para modelos"
          },
          {
            Atributo: "GPU",
            Emdash: "O Emdash não usa; um modelo local precisa da sua"
          },
          {
            Atributo: "Preço",
            Emdash: "Grátis (código aberto)"
          },
          {
            Atributo: "Empresa",
            Emdash: "General Action, Inc."
          }
        ]
      },
      whatIs: {
        id: "what-is-emdash",
        title: "O que o Emdash faz",
        content: [
          "**O Emdash organiza o trabalho de programação em tarefas, e cada tarefa mantém juntos seu git worktree, branch, terminal, conversa e estado de revisão.** Segundo o README, você pode enviar issues do Linear, GitHub, Jira, GitLab e outros gerenciadores a um agente, revisar diffs, criar pull requests e inspecionar verificações de CI.",
          "O README diz que projetos remotos funcionam por SSH/SFTP com um agente SSH, uma chave ou uma senha, e que as credenciais ficam no chaveiro do sistema operacional.",
          "O site chama o app de desktop de Emdash Classic e diz que ele ainda recebe correções, enquanto o desenvolvimento novo passou para o Emdash 2.0, que está em acesso antecipado."
        ]
      },
      setup: {
        id: "setup",
        title: "Como configurar o Emdash",
        content: [
          "**A ordem segue a documentação de instalação: instale o Emdash e uma CLI de agente, abra um projeto e crie uma tarefa.**"
        ],
        numberedItems: [
          "Baixe a versão para o seu sistema no GitHub Releases ou execute `brew install --cask emdash` no macOS.",
          "Instale pelo menos uma CLI de agente de programação; o Emdash detecta as instaladas automaticamente.",
          "Abra o Emdash e adicione um projeto local, clone um repositório do GitHub ou conecte uma máquina remota.",
          "Crie uma tarefa e escolha um agente instalado.",
          "Opcional: em Settings, Integrations, conecte o GitHub ou um rastreador como Linear ou Jira para passar issues aos agentes."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Requisitos do sistema",
        content: [
          "**O Emdash é uma interface de desktop para CLIs de agentes: você precisa principalmente de um sistema compatível, Git e um agente.**"
        ],
        items: [
          "**macOS:** versões para Apple Silicon e Intel.",
          "**Windows:** instalador de 64 bits (x64) ou MSI.",
          "**Linux:** pacotes x64 e ARM64 (AppImage, DEB, RPM).",
          "**Máquinas remotas:** precisam ter Git instalado; o tmux é opcional.",
          "**Modelos:** um modelo local, se a sua CLI aceitar, precisa de memória e processamento próprios."
        ]
      },
      details: {
        id: "local-ai-tools",
        title: "Agentes e conexão com modelos",
        content: [
          "**O Emdash não executa nenhum modelo: ele detecta as CLIs de agentes que você instala, e cada CLI envia solicitações ao seu próprio provedor.** A página de provedores lista 35 CLIs, entre elas Claude Code, Codex, Cursor, OpenCode, Qwen Code, Goose, Cline e Continue.",
          "O README diz que as CLIs de agentes podem enviar código, prompts e contexto aos seus próprios provedores, e que o tratamento dos dados depende do provedor escolhido. Para agentes com hooks de ciclo de vida, o app adiciona entradas marcadas à configuração de usuário do agente.",
          "A documentação do Emdash não descreve uma configuração com modelos locais. Para saber se uma CLI de agente consegue usar um, consulte a documentação dessa CLI."
        ],
        columns: [
          "Parte",
          "O que faz"
        ],
        rows: [
          {
            Parte: "Tarefa",
            "O que faz": "Um worktree, branch, terminal e chat"
          },
          {
            Parte: "CLIs de agentes",
            "O que faz": "Detectadas na sua máquina; 35 listadas"
          },
          {
            Parte: "Issues",
            "O que faz": "Linear, GitHub, Jira e outros vão a um agente"
          },
          {
            Parte: "Revisão",
            "O que faz": "Diffs, pull requests e verificações de CI"
          },
          {
            Parte: "Remoto",
            "O que faz": "Projetos SSH/SFTP em outras máquinas"
          }
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemplos de uso",
        items: [
          "**Duas tarefas de uma vez.** Dê uma correção a um agente e uma refatoração a outro, cada um em um worktree novo, e compare os diffs.",
          "**Da issue ao pull request.** Passe uma issue do GitHub, Linear ou Jira a um agente, revise as mudanças e abra o pull request no app.",
          "**Agentes em uma máquina mais potente.** Abra um projeto por SSH; repositório, agentes e ferramentas ficam nessa máquina, e o Emdash encaminha o servidor de desenvolvimento para o seu computador.",
          "**Execuções longas.** Ative o tmux para que os agentes de terminal continuem rodando se você fechar o Emdash ou perder a conexão."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        items: [
          "**Nenhuma CLI de agente instalada.** O Emdash executa agentes pelas CLIs oficiais: instale pelo menos uma e faça login.",
          "**Duas tarefas no mesmo diretório.** Segundo a documentação, elas compartilham arquivos e mudanças; use worktrees separados.",
          "**Esperar que o tmux sobreviva a uma reinicialização.** Ele mantém processos após uma desconexão, não após reiniciar o host; sessões locais no Windows não usam tmux.",
          "**Credenciais MCP ausentes.** Um usuário relata que variáveis de ambiente referenciadas como `${VAR}` em configurações MCP não chegam ao agente ([issue aberta #3103](https://github.com/generalaction/emdash/issues/3103))."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Privacidade e limites",
        content: [
          "**Segundo o README, o Emdash é “local-first”: guarda o estado do app em um banco SQLite local e não envia seu código nem suas conversas aos servidores do Emdash.**"
        ],
        items: [
          "A documentação de telemetria diz que a telemetria anônima vem ativada por padrão nas versões de produção, vai para o PostHog e pode ser desativada em Configurações ou com TELEMETRY_ENABLED=false.",
          "Essa documentação diz que eventos de uso normais não incluem código, conteúdo de arquivos, prompts nem caminhos de arquivos, mas eventos de erro podem incluir mensagens de exceção e stack traces.",
          "A política de privacidade cita a General Action, Inc. em San Francisco e diz que o Emdash não acessa, não lê nem armazena seu código.",
          "Cada CLI de agente tem seu próprio provedor e termos de privacidade; leia-os antes de entregar código privado a um agente.",
          "Segundo a documentação de telemetria, os eventos levam por padrão um ID aleatório da instância; se você fizer login, seu usuário do GitHub e o ID da conta podem ser associados."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Emdash frente às alternativas",
        content: [
          "Estas ferramentas envolvem agentes de programação em um espaço de trabalho de desktop, mas têm focos diferentes."
        ],
        columns: [
          "Ferramenta",
          "Escolha se",
          "Preço"
        ],
        rows: [
          {
            Ferramenta: "Emdash",
            "Escolha se": "Você quer vários agentes de programação em worktrees paralelos",
            "Preço": "Grátis (código aberto)"
          },
          {
            Ferramenta: "[Orca](/pt/power-local-llm/orca-review)",
            "Escolha se": "Você quer um espaço de agentes parecido com apps de celular",
            "Preço": "Grátis (código aberto)"
          },
          {
            Ferramenta: "[T3 Code](/pt/power-local-llm/t3-code-review)",
            "Escolha se": "Você quer uma só interface para os agentes que já usa",
            "Preço": "Grátis (código aberto)"
          },
          {
            Ferramenta: "[CC Switch](/pt/power-local-llm/cc-switch-review)",
            "Escolha se": "Você quer gerenciar configuração e roteamento de várias ferramentas",
            "Preço": "Grátis (código aberto)"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "O Emdash é grátis?",
            a: "O app de desktop é de código aberto sob a licença Apache-2.0. As CLIs de agentes que você conectar têm suas próprias assinaturas ou custos de API."
          },
          {
            q: "Quais sistemas operacionais ele suporta?",
            a: "macOS, Windows e Linux, segundo o README."
          },
          {
            q: "O Emdash Classic ainda é mantido?",
            a: "O desenvolvedor diz que ele continua recebendo correções e que o desenvolvimento novo passou para o Emdash 2.0. A versão 1.2.35 foi publicada em 30 de dezembro de 2026."
          },
          {
            q: "O Emdash precisa de GPU?",
            a: "Não. Ele não executa nenhum modelo; um modelo local precisaria do seu próprio hardware."
          },
          {
            q: "O Emdash pode usar um modelo local?",
            a: "A documentação do Emdash não descreve isso. O Emdash inicia CLIs de agentes, e cada uma usa as configurações do seu provedor; verifique a documentação da CLI que pretende usar."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: [
          "Vale experimentar o Emdash se você já usa CLIs de agentes de programação e quer vários trabalhando lado a lado em worktrees isolados, com revisão de diffs em um app de desktop gratuito.",
          "Antes de instalar: ele não traz nenhum modelo, a documentação não cobre modelos locais, a telemetria vem ativada (pode ser desativada) e o desenvolvimento novo passou para o produto em nuvem Emdash 2.0."
        ]
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[GitHub](https://github.com/generalaction/emdash) — README, licença e versões.",
          "[Site do Emdash Classic](https://emdash.com/classic) — recursos e a mudança para o Emdash 2.0.",
          "[Documentação de provedores](https://emdash.com/docs/providers) — CLIs de agentes compatíveis.",
          "[Documentação de telemetria](https://emdash.com/docs/telemetry) — o que é coletado e como desativar.",
          "[Política de privacidade](https://emdash.com/privacy) — nome da empresa e endereço.",
          "[Release v1.2.35](https://github.com/generalaction/emdash/releases/tag/v1.2.35) — versão mais recente e data.",
          "[Documentação de instalação](https://emdash.com/docs/installation) — download e ordem de configuração.",
          "[Documentação de projetos remotos](https://emdash.com/docs/remote-development/remote-projects) — projetos SSH, worktrees e prévias.",
          "[Documentação de sessões tmux](https://emdash.com/docs/tmux-sessions) — o que continua rodando após uma desconexão.",
          "[Issue #3103](https://github.com/generalaction/emdash/issues/3103) — pedido de um usuário sobre variáveis de ambiente para agentes."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leituras relacionadas",
        items: [
          "[Análise do Orca](/pt/power-local-llm/orca-review) — um espaço de agentes com worktrees paralelos.",
          "[Análise do T3 Code](/pt/power-local-llm/t3-code-review) — uma interface para vários agentes de programação.",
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
    heroImage: "/images/emdash-review-hero-ar.webp",
    title: "مراجعة Emdash: وكلاء برمجة بالتوازي محليًا أو عبر SSH",
    seoTitle: "مراجعة Emdash Classic: وكلاء برمجة متوازون عبر SSH",
    intro: "Emdash تطبيق سطح مكتب مفتوح المصدر يشغّل واجهات وكلاء البرمجة مثل Claude Code وCodex وOpenCode بالتوازي، كل منها في git worktree خاص به. تتناول هذه المراجعة الإعداد والمتطلبات وربط النماذج وما يبقى على جهازك.",
    metaDescription: "يشغّل Emdash وكلاء البرمجة بالتوازي في git worktrees محليًا أو عبر SSH مع مراجعة الفروقات. مجاني بترخيص Apache-2.0 ويدعم 35 واجهة.",
    twitterDescription: "مراجعة Emdash: تطبيق سطح مكتب مجاني ومفتوح المصدر يشغّل عدة وكلاء برمجة جنبًا إلى جنب في git worktrees منفصلة، محليًا أو عبر SSH.",
    audience: "المطورون الذين يستخدمون واجهات وكلاء البرمجة ويريدون معرفة كيف يشغّلها Emdash وما الذي يبقى على أجهزتهم.",
    readTime: "قراءة 5 دقائق",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "emdash review",
    targetKeywords: [
      "مراجعة emdash",
      "emdash وكلاء البرمجة",
      "emdash classic",
      "تشغيل وكلاء البرمجة بالتوازي",
      "emdash نموذج محلي"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**يشغّل Emdash وكلاء البرمجة مثل Claude Code وCodex وOpenCode بالتوازي، كل منهم في git worktree خاص به، على جهازك أو على جهاز بعيد عبر SSH.** التطبيق مجاني بترخيص Apache-2.0، وتسرد وثائقه 35 واجهة وكلاء مدعومة. ويقول المطوّر إن التطوير الجديد انتقل إلى Emdash 2.0، وهو منتج سحابي، بينما يظل تطبيق سطح المكتب هذا، Emdash Classic، متاحًا ويتلقى الإصلاحات.",
    quickAnswerTop: {
      ar: {
        question: "ما تطبيق سطح المكتب الذي يشغّل عدة وكلاء برمجة بالتوازي؟",
        answer: "Emdash: يمكن أن يكون لكل مهمة git worktree وفرع خاصان بها، فلا يكتب وكيل فوق عمل آخر، وتراجع الفروقات وتفتح طلبات الدمج في النافذة نفسها. يعمل على macOS وWindows وLinux.",
        bullets: [
          "تسرد الوثائق 35 واجهة وكلاء، منها Claude Code وCodex وOpenCode وQwen Code وGoose.",
          "يمكن أن تكون المشاريع على حاسوبك أو على جهاز بعيد عبر SSH.",
          "لا يأتي Emdash بأي نموذج: تستخدم كل واجهة إعدادات مزوّدها الخاص."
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
        label: "الحصول على Emdash",
        anchor: "get-it"
      },
      {
        label: "نظرة سريعة",
        anchor: "at-a-glance"
      },
      {
        label: "ماذا يفعل Emdash",
        anchor: "what-is-emdash"
      },
      {
        label: "كيفية إعداد Emdash",
        anchor: "setup"
      },
      {
        label: "متطلبات النظام",
        anchor: "hardware-requirements"
      },
      {
        label: "الوكلاء وربط النماذج",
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
            text: "Emdash تطبيق سطح مكتب يتيح لك تشغيل عدة وكلاء برمجة في وقت واحد دون خلط تغييراتهم."
          },
          {
            type: "plain-terms",
            text: "تحصل كل مهمة على git worktree وفرع خاصين بها، وتراجع الفروق وتفتح طلبات السحب وتتحقق من CI في النافذة نفسها."
          }
        ],
        items: [
          "يشغّل Emdash واجهات وكلاء البرمجة بالتوازي، كلٌّ في git worktree وفرع خاصين.",
          "يسرد التوثيق 35 واجهة وكيل مدعومة، ويكتشف التطبيق المثبّت منها تلقائيًا.",
          "يمكنه العمل أيضًا على أجهزة بعيدة عبر SSH/SFTP.",
          "الرخصة Apache-2.0؛ ونسخ macOS وWindows وLinux متاحة على GitHub Releases.",
          "تقول الجهة المطوِّرة إن التطوير الجديد انتقل إلى Emdash 2.0، وهو منتج سحابي؛ وهذا التطبيق هو Emdash Classic."
        ],
        callouts: [
          {
            type: "note",
            text: "لم تختبر PromptQuorum تطبيق Emdash عمليًا. تستند هذه المراجعة إلى موقع المشروع ووثائقه ومستودعه على GitHub."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "الحصول على Emdash",
        content: [
          "**نزّل Emdash من GitHub Releases أو ثبّته بواسطة Homebrew على macOS؛ وتتوفر أيضًا نسخ لنظامي Windows وLinux.** يذكر README ملف DMG لنظام macOS لمعالجات Apple Silicon وIntel، ومثبّتًا لنظام Windows، وحزم Linux بصيغ AppImage وDEB وRPM."
        ],
        columns: [
          "البند",
          "الرابط"
        ],
        rows: [
          {
            "البند": "الموقع",
            "الرابط": "[Emdash Classic](https://emdash.com/classic)"
          },
          {
            "البند": "التنزيل",
            "الرابط": "[GitHub Releases](https://github.com/generalaction/emdash/releases/latest)"
          },
          {
            "البند": "توثيق المزوّدين",
            "الرابط": "[واجهات الوكلاء المدعومة](https://emdash.com/docs/providers)"
          },
          {
            "البند": "الشيفرة المصدرية",
            "الرابط": "[Emdash على GitHub](https://github.com/generalaction/emdash)"
          },
          {
            "البند": "توثيق القياس عن بُعد",
            "الرابط": "[القياس عن بُعد](https://emdash.com/docs/telemetry)"
          },
          {
            "البند": "سياسة الخصوصية",
            "الرابط": "[سياسة خصوصية Emdash](https://emdash.com/privacy)"
          },
          {
            "البند": "الترخيص",
            "الرابط": "[نص الرخصة](https://github.com/generalaction/emdash/blob/main/LICENSE.md)"
          }
        ],
        note: "تحتاج أيضًا إلى واجهات وكلاء البرمجة التي تريد استخدامها؛ ويكتشف Emdash المثبّت منها."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "نظرة سريعة",
        columns: [
          "البند",
          "Emdash"
        ],
        rows: [
          {
            "البند": "الإصدار",
            Emdash: "1.2.35"
          },
          {
            "البند": "آخر تحديث",
            Emdash: "30 ديسمبر 2026"
          },
          {
            "البند": "الرخصة",
            Emdash: "Apache-2.0"
          },
          {
            "البند": "المنصة",
            Emdash: "سطح مكتب لأنظمة macOS وWindows وLinux"
          },
          {
            "البند": "العتاد",
            Emdash: "التطبيق نفسه لا يحتاج إلى عتاد للنماذج"
          },
          {
            "البند": "GPU",
            Emdash: "لا يستخدمها Emdash؛ والنموذج المحلي يحتاج إلى معالجه"
          },
          {
            "البند": "السعر",
            Emdash: "مجاني (مفتوح المصدر)"
          },
          {
            "البند": "الشركة",
            Emdash: "General Action, Inc."
          }
        ]
      },
      whatIs: {
        id: "what-is-emdash",
        title: "ماذا يفعل Emdash",
        content: [
          "**ينظّم Emdash عمل البرمجة في مهام، وتحتفظ كل مهمة بـ git worktree والفرع والطرفية والمحادثة وحالة المراجعة معًا.** وفق README، يمكنك إرسال تذاكر من Linear وGitHub وJira وGitLab وغيرها إلى وكيل، ومراجعة الفروق وإنشاء طلبات السحب وفحص نتائج CI.",
          "يقول README إن المشاريع البعيدة تعمل عبر SSH/SFTP بوكيل SSH أو مفتاح أو كلمة مرور، وإن بيانات الاعتماد تُخزَّن في سلسلة مفاتيح نظام التشغيل.",
          "يسمّي الموقع تطبيق سطح المكتب Emdash Classic ويقول إنه ما زال يتلقى الإصلاحات، بينما انتقل التطوير الجديد إلى Emdash 2.0 الموجود في مرحلة الوصول المبكر."
        ]
      },
      setup: {
        id: "setup",
        title: "كيفية إعداد Emdash",
        content: [
          "**الترتيب يتبع وثائق التثبيت: ثبّت Emdash وواجهة وكيل واحدة، وافتح مشروعًا، ثم أنشئ مهمة.**"
        ],
        numberedItems: [
          "نزّل النسخة المناسبة لنظامك من GitHub Releases، أو نفّذ `brew install --cask emdash` على macOS.",
          "ثبّت واجهة وكيل برمجة واحدة على الأقل؛ يكتشف Emdash الواجهات المثبتة تلقائيًا.",
          "افتح Emdash وأضف مشروعًا محليًا أو انسخ مستودع GitHub أو صِل جهازًا بعيدًا.",
          "أنشئ مهمة واختر وكيلًا مثبتًا.",
          "اختياري: من Settings ثم Integrations صِل GitHub أو أداة مثل Linear أو Jira لتمرير المهام إلى الوكلاء."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "متطلبات النظام",
        content: [
          "**Emdash واجهة سطح مكتب لواجهات الوكلاء، فأنت تحتاج أساسًا إلى نظام مدعوم وGit ووكيل.**"
        ],
        items: [
          "**macOS:** نسخ لمعالجات Apple Silicon وIntel.",
          "**Windows:** مثبّت 64 بت (x64) أو MSI.",
          "**Linux:** حزم x64 وARM64 (AppImage وDEB وRPM).",
          "**الأجهزة البعيدة:** يجب أن يكون Git مثبتًا عليها؛ أما tmux فاختياري.",
          "**النماذج:** النموذج المحلي، إن دعمته واجهتك، يحتاج إلى ذاكرة وقدرة معالجة خاصة به."
        ]
      },
      details: {
        id: "local-ai-tools",
        title: "الوكلاء وربط النماذج",
        content: [
          "**لا يشغّل Emdash أي نموذج: يكتشف واجهات الوكلاء التي تثبّتها، وترسل كل واجهة طلباتها إلى مزوّدها الخاص.** تسرد صفحة المزوّدين 35 واجهة، منها Claude Code وCodex وCursor وOpenCode وQwen Code وGoose وCline وContinue.",
          "يقول README إن واجهات الوكلاء قد ترسل الشيفرة والموجّهات والسياق إلى مزوّديها، وإن معالجة البيانات تعتمد على المزوّد الذي تختاره. وللوكلاء الذين يدعمون خطافات دورة الحياة، يضيف التطبيق مدخلات موسومة إلى إعدادات المستخدم الخاصة بالوكيل.",
          "لا تصف وثائق Emdash إعدادًا لنموذج محلي. ولمعرفة ما إذا كانت واجهة وكيل معينة تستطيع استخدام نموذج محلي، راجع وثائق تلك الواجهة."
        ],
        columns: [
          "الجزء",
          "ماذا يفعل"
        ],
        rows: [
          {
            "الجزء": "المهمة",
            "ماذا يفعل": "worktree وفرع وطرفية ومحادثة واحدة"
          },
          {
            "الجزء": "واجهات الوكلاء",
            "ماذا يفعل": "تُكتشف على جهازك؛ 35 مدرجة"
          },
          {
            "الجزء": "التذاكر",
            "ماذا يفعل": "من Linear وGitHub وJira وغيرها إلى وكيل"
          },
          {
            "الجزء": "المراجعة",
            "ماذا يفعل": "الفروق وطلبات السحب وفحوص CI"
          },
          {
            "الجزء": "عن بُعد",
            "ماذا يفعل": "مشاريع SSH/SFTP على أجهزة أخرى"
          }
        ]
      },
      usage: {
        id: "usage-examples",
        title: "أمثلة على الاستخدام",
        items: [
          "**مهمتان في وقت واحد.** كلّف وكيلًا بإصلاح خطأ وآخر بإعادة هيكلة، كل في worktree جديد، ثم قارن الفروقات.",
          "**من البلاغ إلى طلب الدمج.** مرّر بلاغًا من GitHub أو Linear أو Jira إلى وكيل، وراجع التغييرات وافتح طلب الدمج من التطبيق.",
          "**وكلاء على جهاز أقوى.** افتح مشروعًا عبر SSH؛ يبقى المستودع والوكلاء والأدوات على ذلك الجهاز، ويعيد Emdash توجيه خادم التطوير إلى حاسوبك.",
          "**التشغيل الطويل.** فعّل tmux كي تستمر وكلاء الطرفية في العمل إذا أغلقت Emdash أو انقطع الاتصال."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        items: [
          "**عدم تثبيت أي واجهة وكيل.** يشغّل Emdash الوكلاء عبر واجهاتهم الرسمية، فثبّت واحدة على الأقل وسجّل الدخول.",
          "**مهمتان في المجلد نفسه.** تقول الوثائق إنهما تتشاركان الملفات والتغييرات؛ استخدم worktrees منفصلة للعزل.",
          "**توقّع بقاء tmux بعد إعادة التشغيل.** يحافظ على العمليات عند انقطاع الاتصال لا عند إعادة تشغيل المضيف؛ وجلسات Windows المحلية لا تستخدم tmux.",
          "**غياب بيانات اعتماد MCP.** يفيد أحد المستخدمين بأن متغيرات البيئة المشار إليها بصيغة `${VAR}` في إعدادات MCP لا تصل إلى الوكيل ([بلاغ مفتوح رقم 3103](https://github.com/generalaction/emdash/issues/3103))."
        ]
      },
      privacy: {
        id: "privacy",
        title: "الخصوصية والقيود",
        content: [
          "**بحسب ملف README، يعتمد Emdash مبدأ «المحلي أولًا»: يحفظ حالة التطبيق في قاعدة SQLite محلية ولا يرسل شيفرتك أو محادثاتك إلى خوادم Emdash.**"
        ],
        items: [
          "يقول توثيق القياس عن بُعد إن القياسات المجهولة مفعّلة افتراضيًا في نسخ الإنتاج، وتُرسل إلى PostHog، ويمكن إيقافها من الإعدادات أو بالمتغير TELEMETRY_ENABLED=false.",
          "يقول التوثيق نفسه إن أحداث الاستخدام العادية لا تتضمن شيفرة أو محتوى ملفات أو موجّهات أو مسارات ملفات، لكن أحداث الأخطاء قد تتضمن رسائل الاستثناء وتتبّع المكدّس.",
          "تذكر سياسة الخصوصية شركة General Action, Inc. في سان فرانسيسكو وتقول إن Emdash لا يصل إلى شيفرتك ولا يقرؤها ولا يخزّنها.",
          "لكل واجهة وكيل مزوّدها وشروط خصوصيتها؛ اقرأها قبل أن تعطي وكيلًا شيفرة خاصة.",
          "تقول وثائق القياس عن بُعد إن الأحداث تحمل افتراضيًا معرّفًا عشوائيًا لنسخة التطبيق؛ وإذا سجّلت الدخول فقد يُربط بها اسم مستخدم GitHub ومعرّف الحساب."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Emdash مقابل البدائل",
        content: [
          "تضع هذه الأدوات وكلاء البرمجة في مساحة عمل على سطح المكتب، لكن تركيزها يختلف."
        ],
        columns: [
          "الأداة",
          "اخترها إذا",
          "السعر"
        ],
        rows: [
          {
            "الأداة": "Emdash",
            "اخترها إذا": "تريد عدة وكلاء برمجة في worktrees متوازية",
            "السعر": "مجاني (مفتوح المصدر)"
          },
          {
            "الأداة": "[Orca](/ar/power-local-llm/orca-review)",
            "اخترها إذا": "تريد مساحة وكلاء مشابهة مع تطبيقات للهاتف",
            "السعر": "مجاني (مفتوح المصدر)"
          },
          {
            "الأداة": "[T3 Code](/ar/power-local-llm/t3-code-review)",
            "اخترها إذا": "تريد واجهة واحدة لوكلاء البرمجة الذين تستخدمهم",
            "السعر": "مجاني (مفتوح المصدر)"
          },
          {
            "الأداة": "[CC Switch](/ar/power-local-llm/cc-switch-review)",
            "اخترها إذا": "تريد إدارة إعدادات عدة أدوات برمجة وتوجيهها",
            "السعر": "مجاني (مفتوح المصدر)"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل Emdash مجاني؟",
            a: "تطبيق سطح المكتب مفتوح المصدر برخصة Apache-2.0. أما واجهات الوكلاء التي تربطها فلها اشتراكاتها أو تكاليف API الخاصة بها."
          },
          {
            q: "ما أنظمة التشغيل المدعومة؟",
            a: "وفق README: macOS وWindows وLinux."
          },
          {
            q: "هل ما زال Emdash Classic مُصانًا؟",
            a: "يقول المطوّر إنه ما زال يتلقى الإصلاحات وإن التطوير الجديد انتقل إلى Emdash 2.0. نُشر الإصدار 1.2.35 في 30 ديسمبر 2026."
          },
          {
            q: "هل يحتاج Emdash إلى GPU؟",
            a: "لا. لا يشغّل نموذجًا؛ والنموذج المحلي يحتاج إلى عتاده الخاص."
          },
          {
            q: "هل يمكن لـ Emdash استخدام نموذج محلي؟",
            a: "لا تصف وثائق Emdash ذلك. يشغّل Emdash واجهات الوكلاء وتستخدم كل واجهة إعدادات مزوّدها، لذا راجع وثائق الواجهة التي تريد استخدامها."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: [
          "يستحق Emdash التجربة إذا كنت تستخدم واجهات وكلاء البرمجة وتريد أن يعمل عدة وكلاء جنبًا إلى جنب في worktrees معزولة مع مراجعة الفروقات في تطبيق مجاني.",
          "قبل التثبيت: لا يأتي بأي نموذج، ووثائقه لا تغطي النماذج المحلية، والقياس عن بُعد مفعّل افتراضيًا (يمكن إيقافه)، والتطوير الجديد انتقل إلى المنتج السحابي Emdash 2.0."
        ]
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[GitHub](https://github.com/generalaction/emdash) — README والرخصة والإصدارات.",
          "[موقع Emdash Classic](https://emdash.com/classic) — الميزات والانتقال إلى Emdash 2.0.",
          "[توثيق المزوّدين](https://emdash.com/docs/providers) — واجهات الوكلاء المدعومة.",
          "[توثيق القياس عن بُعد](https://emdash.com/docs/telemetry) — ما يُجمع وكيفية الإيقاف.",
          "[سياسة الخصوصية](https://emdash.com/privacy) — اسم الشركة وعنوانها.",
          "[Release v1.2.35](https://github.com/generalaction/emdash/releases/tag/v1.2.35) — أحدث إصدار وتاريخه.",
          "[وثائق التثبيت](https://emdash.com/docs/installation) — التنزيل وترتيب الإعداد.",
          "[وثائق المشاريع البعيدة](https://emdash.com/docs/remote-development/remote-projects) — مشاريع SSH وworktrees والمعاينة.",
          "[وثائق جلسات tmux](https://emdash.com/docs/tmux-sessions) — ما يستمر في العمل بعد انقطاع الاتصال.",
          "[Issue #3103](https://github.com/generalaction/emdash/issues/3103) — طلب مستخدم بشأن متغيرات البيئة للوكلاء."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[مراجعة Orca](/ar/power-local-llm/orca-review) — مساحة وكلاء بـ worktrees متوازية.",
          "[مراجعة T3 Code](/ar/power-local-llm/t3-code-review) — واجهة واحدة لعدة وكلاء برمجة.",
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
    heroImage: "/images/emdash-review-hero-ko.webp",
    title: "Emdash 리뷰: 코딩 에이전트 병렬 실행, 로컬과 SSH 지원",
    seoTitle: "Emdash Classic 리뷰: SSH로 코딩 에이전트 병렬 실행",
    intro: "Emdash는 Claude Code, Codex, OpenCode 같은 코딩 에이전트 CLI를 각각의 git worktree에서 병렬로 실행하는 오픈소스 데스크톱 앱입니다. 이 리뷰는 설치, 실행 조건, 모델 연결, 내 컴퓨터에 남는 데이터를 다룹니다.",
    metaDescription: "Emdash는 코딩 에이전트를 git worktree에서 병렬 실행합니다. 로컬과 SSH를 지원하고 diff 검토와 PR 생성이 가능합니다. 무료, Apache-2.0, CLI 35종.",
    twitterDescription: "Emdash 리뷰: 여러 코딩 에이전트를 분리된 git worktree에서 나란히 실행하는 무료 오픈소스 데스크톱 앱이며, 로컬과 SSH를 지원합니다.",
    audience: "코딩 에이전트 CLI를 사용하며 Emdash가 이를 어떻게 실행하는지, 무엇이 내 컴퓨터에 남는지 알고 싶은 개발자입니다.",
    readTime: "5분 읽기",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "emdash review",
    targetKeywords: [
      "emdash 리뷰",
      "emdash 코딩 에이전트",
      "emdash classic",
      "코딩 에이전트 병렬 실행",
      "emdash 로컬 모델"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Emdash는 Claude Code, Codex, OpenCode 같은 코딩 에이전트를 각자의 git worktree에서 병렬로 실행하며, 내 컴퓨터나 SSH로 접속한 원격 컴퓨터에서 사용할 수 있습니다.** Apache-2.0 라이선스의 무료 앱이며, 문서에는 지원 에이전트 CLI 35종이 나와 있습니다. 개발사는 신규 개발이 클라우드 제품 Emdash 2.0으로 옮겨 갔고, 이 데스크톱 앱인 Emdash Classic은 계속 제공되며 수정도 이어진다고 밝힙니다.",
    quickAnswerTop: {
      ko: {
        question: "여러 코딩 에이전트를 병렬로 실행하는 데스크톱 앱은 무엇입니까?",
        answer: "Emdash입니다. 작업마다 git worktree와 브랜치를 분리할 수 있어 에이전트끼리 덮어쓰는 것을 막을 수 있으며, 같은 창에서 diff를 검토하고 PR을 만듭니다. macOS, Windows, Linux에서 동작합니다.",
        bullets: [
          "문서에는 Claude Code, Codex, OpenCode, Qwen Code, Goose를 포함한 에이전트 CLI 35종이 나와 있습니다.",
          "프로젝트는 내 컴퓨터에 두거나 SSH로 접속하는 원격 컴퓨터에 둘 수 있습니다.",
          "Emdash에는 모델이 포함되지 않으며 각 CLI가 자체 제공업체 설정을 사용합니다."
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
        label: "Emdash 받기",
        anchor: "get-it"
      },
      {
        label: "한눈에 보기",
        anchor: "at-a-glance"
      },
      {
        label: "Emdash가 하는 일",
        anchor: "what-is-emdash"
      },
      {
        label: "Emdash 설정 방법",
        anchor: "setup"
      },
      {
        label: "시스템 요구 사항",
        anchor: "hardware-requirements"
      },
      {
        label: "에이전트와 모델 연결",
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
            text: "Emdash는 여러 코딩 에이전트의 변경 사항이 섞이지 않게 동시에 실행하는 데스크톱 앱입니다."
          },
          {
            type: "plain-terms",
            text: "작업마다 별도의 Git worktree와 브랜치가 생기며, 같은 창에서 diff를 검토하고 풀 리퀘스트를 열고 CI를 확인합니다."
          }
        ],
        items: [
          "Emdash는 코딩 에이전트 CLI를 각자 별도의 Git worktree와 브랜치에서 병렬로 실행합니다.",
          "문서는 35개의 에이전트 CLI를 지원 대상으로 나열하며, 앱은 설치된 CLI를 자동으로 감지합니다.",
          "SSH/SFTP로 원격 머신에서도 작업할 수 있습니다.",
          "라이선스는 Apache-2.0이며 macOS, Windows, Linux 빌드가 GitHub Releases에 있습니다.",
          "개발사는 새로운 개발이 클라우드 제품인 Emdash 2.0으로 옮겨 갔다고 밝히며, 이 데스크톱 앱은 Emdash Classic입니다."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum은 Emdash를 직접 테스트하지 않았습니다. 이 리뷰는 프로젝트의 웹사이트, 문서, GitHub 저장소를 바탕으로 합니다."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Emdash 받기",
        content: [
          "**Emdash는 GitHub Releases에서 내려받거나 macOS에서는 Homebrew로 설치할 수 있으며, Windows와 Linux 빌드도 배포됩니다.** README에는 Apple Silicon과 Intel용 macOS DMG, Windows 설치 프로그램, Linux용 AppImage, DEB, RPM 패키지가 나와 있습니다."
        ],
        columns: [
          "항목",
          "링크"
        ],
        rows: [
          {
            "항목": "웹사이트",
            "링크": "[Emdash Classic](https://emdash.com/classic)"
          },
          {
            "항목": "다운로드",
            "링크": "[GitHub Releases](https://github.com/generalaction/emdash/releases/latest)"
          },
          {
            "항목": "제공업체 문서",
            "링크": "[지원하는 에이전트 CLI](https://emdash.com/docs/providers)"
          },
          {
            "항목": "소스 코드",
            "링크": "[GitHub의 Emdash](https://github.com/generalaction/emdash)"
          },
          {
            "항목": "텔레메트리 문서",
            "링크": "[텔레메트리](https://emdash.com/docs/telemetry)"
          },
          {
            "항목": "개인정보 처리방침",
            "링크": "[Emdash 개인정보 처리방침](https://emdash.com/privacy)"
          },
          {
            "항목": "라이선스",
            "링크": "[라이선스 전문](https://github.com/generalaction/emdash/blob/main/LICENSE.md)"
          }
        ],
        note: "사용하려는 코딩 에이전트 CLI는 별도로 설치해야 하며, Emdash는 설치된 CLI를 감지합니다."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "한눈에 보기",
        columns: [
          "항목",
          "Emdash"
        ],
        rows: [
          {
            "항목": "버전",
            Emdash: "1.2.35"
          },
          {
            "항목": "최근 업데이트",
            Emdash: "2026년 12월 30일"
          },
          {
            "항목": "라이선스",
            Emdash: "Apache-2.0"
          },
          {
            "항목": "플랫폼",
            Emdash: "macOS, Windows, Linux 데스크톱"
          },
          {
            "항목": "사양",
            Emdash: "앱 자체에는 모델용 하드웨어가 필요 없음"
          },
          {
            "항목": "GPU",
            Emdash: "Emdash는 사용하지 않음, 로컬 모델은 자체 GPU 필요"
          },
          {
            "항목": "가격",
            Emdash: "무료(오픈소스)"
          },
          {
            "항목": "회사",
            Emdash: "General Action, Inc."
          }
        ]
      },
      whatIs: {
        id: "what-is-emdash",
        title: "Emdash가 하는 일",
        content: [
          "**Emdash는 코딩 작업을 작업(task) 단위로 정리하며, 각 작업이 Git worktree, 브랜치, 터미널, 대화, 검토 상태를 함께 유지합니다.** README에 따르면 Linear, GitHub, Jira, GitLab 등의 이슈를 에이전트에게 넘기고, diff를 검토하고, 풀 리퀘스트를 만들고, CI 검사를 확인할 수 있습니다.",
          "README에 따르면 원격 프로젝트는 SSH/SFTP로 동작하며 SSH 에이전트, 키, 비밀번호로 인증할 수 있고 자격 증명은 OS 키체인에 저장됩니다.",
          "웹사이트는 이 데스크톱 앱을 Emdash Classic이라고 부르며 수정은 계속되지만 새로운 개발은 얼리 액세스 중인 Emdash 2.0으로 옮겨 갔다고 설명합니다."
        ]
      },
      setup: {
        id: "setup",
        title: "Emdash 설정 방법",
        content: [
          "**순서는 설치 문서를 따릅니다. Emdash와 에이전트 CLI를 설치하고 프로젝트를 연 뒤 작업을 만듭니다.**"
        ],
        numberedItems: [
          "GitHub Releases에서 운영체제에 맞는 빌드를 내려받거나 macOS에서 `brew install --cask emdash`를 실행합니다.",
          "코딩 에이전트 CLI를 하나 이상 설치합니다. 설치된 도구는 자동으로 감지됩니다.",
          "Emdash를 열고 로컬 프로젝트를 추가하거나 GitHub 저장소를 복제하거나 원격 컴퓨터를 연결합니다.",
          "작업을 만들고 설치된 에이전트를 선택합니다.",
          "선택 사항: Settings → Integrations에서 GitHub나 Linear, Jira 같은 도구를 연결하면 이슈를 에이전트에 넘길 수 있습니다."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "시스템 요구 사항",
        content: [
          "**Emdash는 에이전트 CLI용 데스크톱 화면이므로 주로 지원 운영체제, Git, 에이전트가 필요합니다.**"
        ],
        items: [
          "**macOS:** Apple Silicon과 Intel용 빌드가 있습니다.",
          "**Windows:** 64비트(x64) 설치 프로그램 또는 MSI.",
          "**Linux:** x64와 ARM64 패키지(AppImage, DEB, RPM).",
          "**원격 컴퓨터:** Git이 설치되어 있어야 하며 tmux는 선택 사항입니다.",
          "**모델:** 에이전트 CLI가 지원하는 경우의 로컬 모델은 별도의 메모리와 연산 능력이 필요합니다."
        ]
      },
      details: {
        id: "local-ai-tools",
        title: "에이전트와 모델 연결",
        content: [
          "**Emdash는 모델을 실행하지 않습니다. 설치한 에이전트 CLI를 감지하고, 각 CLI가 자체 제공업체로 요청을 보냅니다.** 제공업체 페이지에는 Claude Code, Codex, Cursor, OpenCode, Qwen Code, Goose, Cline, Continue 등 35개의 CLI가 나와 있습니다.",
          "README에 따르면 에이전트 CLI는 코드, 프롬프트, 컨텍스트를 각자의 제공업체로 보낼 수 있으며 데이터 처리 방식은 선택한 제공업체에 따라 달라집니다. 수명 주기 훅을 지원하는 에이전트의 경우 앱이 에이전트의 사용자 설정에 표시된 항목을 추가합니다.",
          "Emdash 문서에는 로컬 모델 설정 방법이 없습니다. 특정 에이전트 CLI가 로컬 모델을 쓸 수 있는지는 해당 CLI의 문서를 확인하십시오."
        ],
        columns: [
          "부분",
          "역할"
        ],
        rows: [
          {
            "부분": "작업",
            "역할": "하나의 worktree, 브랜치, 터미널, 채팅"
          },
          {
            "부분": "에이전트 CLI",
            "역할": "내 컴퓨터에서 감지, 35개 나열"
          },
          {
            "부분": "이슈",
            "역할": "Linear, GitHub, Jira 등을 에이전트로 전달"
          },
          {
            "부분": "검토",
            "역할": "diff, 풀 리퀘스트, CI 검사"
          },
          {
            "부분": "원격",
            "역할": "다른 머신의 SSH/SFTP 프로젝트"
          }
        ]
      },
      usage: {
        id: "usage-examples",
        title: "사용 예",
        items: [
          "**두 작업을 동시에.** 한 에이전트에는 버그 수정을, 다른 에이전트에는 리팩터링을 맡기고 각 worktree의 diff를 비교합니다.",
          "**이슈에서 PR까지.** GitHub, Linear, Jira 이슈를 에이전트에 넘기고 변경 사항을 검토한 뒤 앱에서 PR을 만듭니다.",
          "**더 강력한 컴퓨터에서 실행.** SSH로 프로젝트를 열면 저장소와 에이전트는 원격 컴퓨터에 두고 개발 서버만 내 컴퓨터로 전달됩니다.",
          "**긴 작업.** tmux를 켜면 Emdash를 닫거나 연결이 끊겨도 터미널 에이전트가 계속 실행됩니다."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "흔한 실수",
        items: [
          "**에이전트 CLI를 설치하지 않음.** Emdash는 공식 CLI로 에이전트를 실행하므로 하나 이상 설치하고 로그인하십시오.",
          "**같은 디렉터리에서 두 작업.** 문서에 따르면 파일과 변경 사항을 공유합니다. 분리하려면 별도 worktree를 사용하십시오.",
          "**tmux가 재부팅 후에도 유지된다고 생각함.** 연결이 끊겨도 유지되지만 호스트 재시작에는 유지되지 않으며, 로컬 Windows 세션은 tmux를 쓰지 않습니다.",
          "**MCP 자격 증명이 전달되지 않음.** MCP 설정에서 `${VAR}`로 참조한 환경 변수가 에이전트에 전달되지 않는다는 사용자 보고가 있습니다([열린 이슈 #3103](https://github.com/generalaction/emdash/issues/3103))."
        ]
      },
      privacy: {
        id: "privacy",
        title: "개인정보와 한계",
        content: [
          "**README에 따르면 Emdash는 로컬 우선 방식으로, 앱 상태를 로컬 SQLite 데이터베이스에 저장하며 코드나 대화를 Emdash 서버로 보내지 않습니다.**"
        ],
        items: [
          "텔레메트리 문서에 따르면 익명 텔레메트리는 프로덕션 빌드에서 기본으로 켜져 있고 PostHog로 전송되며, 설정 또는 TELEMETRY_ENABLED=false로 끌 수 있습니다.",
          "같은 문서에 따르면 일반 사용 이벤트에는 코드, 파일 내용, 프롬프트, 파일 경로가 포함되지 않지만 오류 이벤트에는 예외 메시지와 스택 트레이스가 포함될 수 있습니다.",
          "개인정보 처리방침은 샌프란시스코의 General Action, Inc.를 명시하고 Emdash가 사용자의 코드에 접근하거나 읽거나 저장하지 않는다고 밝힙니다.",
          "에이전트 CLI마다 제공업체와 개인정보 조건이 다르므로, 비공개 코드를 맡기기 전에 확인하십시오.",
          "텔레메트리 문서에 따르면 이벤트에는 기본적으로 무작위 인스턴스 ID가 붙으며, 로그인하면 GitHub 사용자 이름과 계정 ID가 연결될 수 있습니다."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Emdash과 대안 비교",
        content: [
          "이 도구들은 코딩 에이전트를 데스크톱 작업 공간으로 묶지만 초점이 다릅니다."
        ],
        columns: [
          "도구",
          "이럴 때 선택",
          "가격"
        ],
        rows: [
          {
            "도구": "Emdash",
            "이럴 때 선택": "여러 코딩 에이전트를 병렬 worktree에서 실행하고 싶을 때",
            "가격": "무료(오픈소스)"
          },
          {
            "도구": "[Orca](/ko/power-local-llm/orca-review)",
            "이럴 때 선택": "모바일 동반 앱이 있는 비슷한 에이전트 작업 공간이 필요할 때",
            "가격": "무료(오픈소스)"
          },
          {
            "도구": "[T3 Code](/ko/power-local-llm/t3-code-review)",
            "이럴 때 선택": "이미 쓰는 코딩 에이전트를 하나의 화면에서 쓰고 싶을 때",
            "가격": "무료(오픈소스)"
          },
          {
            "도구": "[CC Switch](/ko/power-local-llm/cc-switch-review)",
            "이럴 때 선택": "여러 코딩 도구의 설정과 라우팅을 관리하고 싶을 때",
            "가격": "무료(오픈소스)"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "Emdash는 무료인가요?",
            a: "데스크톱 앱은 Apache-2.0 오픈소스입니다. 연결하는 에이전트 CLI에는 각자의 구독이나 API 비용이 있습니다."
          },
          {
            q: "어떤 운영 체제를 지원하나요?",
            a: "README에 따르면 macOS, Windows, Linux입니다."
          },
          {
            q: "Emdash Classic은 아직 유지보수되나요?",
            a: "개발사는 수정은 계속되며 신규 개발은 Emdash 2.0으로 옮겨 갔다고 밝힙니다. 버전 1.2.35는 2026년 12월 30일에 공개되었습니다."
          },
          {
            q: "Emdash에 GPU가 필요한가요?",
            a: "아니요. Emdash는 모델을 실행하지 않으며, 로컬 모델에는 별도의 하드웨어가 필요합니다."
          },
          {
            q: "Emdash에서 로컬 모델을 사용할 수 있습니까?",
            a: "Emdash 문서에는 설명이 없습니다. Emdash는 에이전트 CLI를 실행하고 각 CLI는 자체 제공업체 설정을 사용하므로, 사용할 CLI의 문서를 확인하십시오."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "결론",
        content: [
          "이미 코딩 에이전트 CLI를 사용하고 있고, 분리된 worktree에서 여러 에이전트를 나란히 돌리며 diff 검토까지 무료 데스크톱 앱에서 하고 싶다면 써 볼 만합니다.",
          "설치 전 확인 사항: 모델이 포함되지 않고, 문서는 로컬 모델을 다루지 않으며, 텔레메트리는 기본으로 켜져 있고(끌 수 있음), 신규 개발은 클라우드 제품 Emdash 2.0으로 옮겨 갔습니다."
        ]
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[GitHub](https://github.com/generalaction/emdash) — README, 라이선스, 릴리스.",
          "[Emdash Classic 웹사이트](https://emdash.com/classic) — 기능과 Emdash 2.0으로의 이동.",
          "[제공업체 문서](https://emdash.com/docs/providers) — 지원하는 에이전트 CLI.",
          "[텔레메트리 문서](https://emdash.com/docs/telemetry) — 수집 항목과 거부 방법.",
          "[개인정보 처리방침](https://emdash.com/privacy) — 회사명과 주소.",
          "[Release v1.2.35](https://github.com/generalaction/emdash/releases/tag/v1.2.35) — 최신 버전과 날짜.",
          "[설치 문서](https://emdash.com/docs/installation) — 다운로드와 설정 순서.",
          "[원격 프로젝트 문서](https://emdash.com/docs/remote-development/remote-projects) — SSH 프로젝트, worktree, 미리보기.",
          "[tmux 세션 문서](https://emdash.com/docs/tmux-sessions) — 연결이 끊긴 뒤에도 실행되는 것.",
          "[Issue #3103](https://github.com/generalaction/emdash/issues/3103) — 에이전트 환경 변수에 관한 사용자 요청."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "관련 글",
        items: [
          "[Orca 리뷰](/ko/power-local-llm/orca-review) — 병렬 worktree를 갖춘 에이전트 작업 공간.",
          "[T3 Code 리뷰](/ko/power-local-llm/t3-code-review) — 여러 코딩 에이전트를 위한 하나의 화면.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  }
}
