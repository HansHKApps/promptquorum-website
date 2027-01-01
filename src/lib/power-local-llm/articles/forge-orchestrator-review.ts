// Forge Orchestrator Review (NXTG.AI, task board and file locks for coding agents)
// Slug: forge-orchestrator-review. Companion to: emdash-review, codeg-review, cloud-cli-review.
// Sources (all read 2026-12-25, no hands-on testing): forge.nxtg.ai, nxtg-ai/forge-orchestrator README, source (state.rs), release v1.8.8,
// two GitHub security advisories, NXTG.AI privacy policy, Homebrew tap. Facts file: docs/name-search-facts/forge-orchestrator.md.
// No prices (free, open source), so no currency localisation. No founder badge.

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
    originalSource: "https://forge.nxtg.ai",
    nugget: {
      angle: "one task board for Claude Code, Codex CLI and Antigravity CLI",
      fact: "The README describes a single Rust binary that keeps tasks, file locks and knowledge in one state directory for Claude Code, Codex CLI and Antigravity CLI.",
      sourceUrl: "https://github.com/nxtg-ai/forge-orchestrator#readme",
      readDate: "2027-01-01"
    },
    theme: "Coding Assistants",
    title: "Forge Orchestrator Review: One Task Board for Claude Code and Codex",
    seoTitle: "Forge Orchestrator Review: Claude Code and Codex",
    intro: "[Forge Orchestrator](https://forge.nxtg.ai) is a free, open-source Rust command-line tool from NXTG.AI. It gives coding agents working on one repository a shared task board, file locks and a knowledge store. This review covers setup, file locking, security, data flow and alternatives.",
    metaDescription: "Forge Orchestrator gives Claude Code, Codex CLI and Antigravity one task board, file-lock records and project knowledge. Free, Apache-2.0. Setup.",
    twitterDescription: "Forge Orchestrator review: one task board and knowledge store for Claude Code, Codex CLI and Antigravity, as a free Rust binary.",
    audience: "Developers who run Claude Code together with Codex CLI or Antigravity CLI and want to know what the coordination layer does and does not guarantee.",
    readTime: "6 min read",
    educationalLevel: "Advanced",
    affiliateDisclosure: false,
    primaryTerm: "forge orchestrator review",
    targetKeywords: [
      "forge orchestrator review",
      "nxtg forge orchestrator",
      "forge mcp server",
      "multi agent file locking",
      "claude code codex orchestration",
      "forge install"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Forge Orchestrator gives Claude Code, Codex CLI and Antigravity CLI one shared task board, file-lock records and a knowledge store inside your repository, as a single free Apache-2.0 Rust binary.** It is in alpha, and the agents it coordinates are separate products with their own model accounts.",
    quickAnswerTop: {
      en: {
        question: "What does Forge Orchestrator do for your coding agents?",
        answer: "It gives them one shared record of tasks, files and decisions in a `.forge` folder, so a task does not start while another running task holds one of its files.",
        bullets: [
          "Latest release: 1.11.0, published on 1 January 2027.",
          "Locks govern task starts, not edits: a tool can still write a file its task did not name, per the README.",
          "Tasks that name no files run without the file check."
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
        label: "Before You Install",
        anchor: "before-you-install"
      },
      {
        label: "What Is Forge Orchestrator?",
        anchor: "what-is-forge-orchestrator"
      },
      {
        label: "Get It",
        anchor: "get-it"
      },
      {
        label: "How to Set Up Forge Orchestrator",
        anchor: "setup"
      },
      {
        label: "What It Coordinates",
        anchor: "how-it-works"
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
        label: "Data Flow and Safety",
        anchor: "data-and-security"
      },
      {
        label: "Who Should Use It",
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
            text: "Forge Orchestrator is a single Rust binary that keeps tasks, decisions and lock records for several coding agents in a `.forge` folder."
          },
          {
            type: "plain-terms",
            text: "It works like a shared to-do list with notes, which your AI coding tools read and update."
          }
        ],
        items: [
          "One task board and knowledge store for Claude Code, Codex CLI and Antigravity CLI.",
          "Latest release: [1.11.0](https://github.com/nxtg-ai/forge-orchestrator/releases/tag/v1.11.0), published on 1 January 2027.",
          "Licence: Apache-2.0 from version 1.8.2; releases 1.4.2 to 1.8.1 remain under FSL-1.1-ALv2.",
          "Maker: NXTG.AI LLC, a company that describes itself as solo-founder and based in the United States; the project calls itself alpha."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum has not hands-on tested Forge Orchestrator. This review rests on the README, source code, release notes, advisories and policies."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Before You Install Forge Orchestrator",
        content: "**Install the current release and read what the installer changes before you run it in a repository you care about.**",
        items: [
          "Security: four advisories cover earlier versions and are patched in 1.8.9 or before, among them a [project-file issue](https://github.com/nxtg-ai/forge-orchestrator/security/advisories/GHSA-hrcf-mhp6-3cc4) and an [`.env` issue](https://github.com/nxtg-ai/forge-orchestrator/security/advisories/GHSA-p6pq-2688-r6g4), both rated high. Use the current release.",
          "What the one-line install does: it adds a PATH line to shell profile files and, if the `claude` CLI is present, adds the nxtg-forge marketplace and its companion plugin to Claude Code. `FORGE_NO_MODIFY_PATH=1` and `FORGE_NO_CLAUDE_PLUGIN=1` switch these off.",
          "File locks: per the [README](https://github.com/nxtg-ai/forge-orchestrator#how-file-locking-works), a lock governs starts, not edits; it does not stop a tool from writing a file its task did not name.",
          "Default to check: the [source](https://github.com/nxtg-ai/forge-orchestrator/blob/main/src/core/state.rs) enables an automatic git commit after each completed task.",
          "Permissions: agents default to `safe`; `yolo` lets an agent act without asking.",
          "Alternatives: [Emdash](/power-local-llm/emdash-review), [Codeg](/power-local-llm/codeg-review) and [CloudCLI](/power-local-llm/cloud-cli-review) give you a graphical workspace for running coding agents."
        ],
        note: "Read on 1 January 2027."
      },
      overview: {
        id: "what-is-forge-orchestrator",
        title: "What Is Forge Orchestrator?",
        content: [
          "**The orchestrator exists for one problem: several AI coding tools editing the same repository with no shared state.** It splits a spec into tasks with dependencies, tracks who holds which files and stores decisions for later sessions.",
          "Claude Code connects through MCP, while Codex CLI and Antigravity CLI (`agy`) run tasks. A companion plugin and a separate browser dashboard, Forge UI, are released on their own."
        ]
      },
      getIt: {
        id: "get-it",
        itemHeadings: true,
        title: "Get It",
        content: [
          "**Forge Orchestrator is installed from a terminal; binaries are attached to the GitHub releases.**"
        ],
        columns: [
          "Option",
          "How to get it"
        ],
        rows: [
          {
            Option: "Install script (macOS, Linux)",
            "How to get it": "`curl -fsSL https://forge.nxtg.ai/install.sh | sh`"
          },
          {
            Option: "Homebrew",
            "How to get it": "`brew tap nxtg-ai/tap && brew install forge`"
          },
          {
            Option: "Cargo",
            "How to get it": "`cargo install forge-orchestrator --locked`"
          },
          {
            Option: "Manual download",
            "How to get it": "[Release files](https://github.com/nxtg-ai/forge-orchestrator/releases) for Linux, macOS and Windows"
          },
          {
            Option: "Website",
            "How to get it": "[forge.nxtg.ai](https://forge.nxtg.ai)"
          },
          {
            Option: "Source code",
            "How to get it": "[nxtg-ai/forge-orchestrator](https://github.com/nxtg-ai/forge-orchestrator), Apache-2.0"
          },
          {
            Option: "Privacy policy",
            "How to get it": "[NXTG.AI privacy policy](https://nxtg.ai/legal/privacy-policy)"
          }
        ],
        note: "A Windows archive is published, but the product page says native Windows is not supported yet and points to WSL."
      },
      setup: {
        id: "setup",
        title: "How to Set Up Forge Orchestrator",
        content: [
          "**Install the binary on macOS or Linux, then run `forge init` in your repository.** The order follows the [README](https://github.com/nxtg-ai/forge-orchestrator#readme)."
        ],
        numberedItems: [
          "Install with `curl -fsSL https://forge.nxtg.ai/install.sh | sh`, or use Homebrew or Cargo. Read the script first, and set the two variables above if you want no shell or Claude Code changes.",
          "In your project, run `forge init` to create the `.forge` folder.",
          "Pick the planning brain: `forge config brain rule-based` (free) or `forge config brain openai` (needs an API key).",
          "Write a `SPEC.md`; a line such as `Files: src/a.rs` under a heading names that task’s files.",
          "Run `forge plan --generate`, then `forge status`.",
          "For Codex CLI, register the MCP server with `codex mcp add forge -- forge mcp`."
        ]
      },
      howItWorks: {
        id: "how-it-works",
        itemHeadings: true,
        title: "What It Coordinates",
        content: [
          "**State is kept in files inside the project; there is no daemon or database.**"
        ],
        columns: [
          "Topic",
          "What the sources say"
        ],
        rows: [
          {
            Topic: "Task planning",
            "What the sources say": "Builds a dependency-aware task list from a spec or README"
          },
          {
            Topic: "Planning brain",
            "What the sources say": "Rule-based (free) or OpenAI (needs an API key)"
          },
          {
            Topic: "Drift detection",
            "What the sources say": "Compares finished tasks with the spec by their words; the OpenAI brain is optional"
          },
          {
            Topic: "Knowledge store",
            "What the sources say": "Saves decisions and patterns under `.forge/knowledge/`"
          },
          {
            Topic: "MCP server",
            "What the sources say": "12 tools over stdio"
          },
          {
            Topic: "Dashboard",
            "What the sources say": "Terminal view with agent panes, task and lock state"
          }
        ],
        note: "It is a single binary with no runtime dependencies, per the README; no hardware requirements are stated."
      },
      usage: {
        id: "usage",
        title: "Usage Examples",
        content: [
          "**The daily commands cover planning, watching and running tasks.**"
        ],
        items: [
          "`forge task files T-001 src/a.rs` names the files of an existing task.",
          "`forge dashboard` opens the terminal view with tasks and lock state; `--pty` adds agent panes.",
          "`forge run` executes tasks headlessly; run `forge allow` first for a project you have looked at.",
          "Run `forge plan --generate` again after adding headings to `SPEC.md`; it adds only what is new."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        content: [
          "**Most of these come from the defaults and from upgrades.**"
        ],
        items: [
          "Leaving tasks without named files: they run without the file check.",
          "Treating a lock as write protection: it controls when a task starts.",
          "Mixing versions in one project: releases up to 1.8.9 do not know the current lock step, so update every copy.",
          "Running more than one computer on the same network-drive project: the README says to use one at a time.",
          "Scripts that expect exit code 0: since 1.9.0 a failed or blocked task returns 1, and a task left to someone else returns 3."
        ]
      },
      dataAndSecurity: {
        id: "data-and-security",
        title: "Data Flow and Safety",
        content: [
          "**The [privacy policy](https://nxtg.ai/legal/privacy-policy) says the orchestrator runs on your machine with no network calls, telemetry or data collection.** The README also documents an optional OpenAI brain, which by design sends planning requests to OpenAI, and the coding agents send your code to their own providers under their own terms.",
          "Forge hands project tasks to agents with the permissions stored in `.forge/state.json`. Since 1.8.9 it asks once per project before it runs that project’s tasks or checks."
        ],
        callouts: [
          {
            type: "note",
            text: "The statements on data handling are the maker’s."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Who Should Use It",
        items: [
          "**Developers already juggling two or more coding agents** on one repository.",
          "**Teams that want a task log and decision notes** stored next to the code.",
          "**Terminal users** comfortable with alpha software and version pinning."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Competitors and Alternatives",
        columns: [
          "Tool",
          "Platforms",
          "Price / license",
          "Key difference"
        ],
        rows: [
          {
            Tool: "[Emdash](/power-local-llm/emdash-review)",
            Platforms: "Mac, Windows, Linux",
            "Price / license": "Free / Apache-2.0",
            "Key difference": "Desktop app that runs agent CLIs in parallel git worktrees"
          },
          {
            Tool: "[Codeg](/power-local-llm/codeg-review)",
            Platforms: "Desktop, server, Docker",
            "Price / license": "Free / Apache-2.0",
            "Key difference": "Workspace that runs several coding agents together"
          },
          {
            Tool: "[CloudCLI](/power-local-llm/cloud-cli-review)",
            Platforms: "Web and desktop",
            "Price / license": "Freemium / AGPL-3.0",
            "Key difference": "Graphical interface for agent CLIs, with a paid hosted option"
          }
        ],
        note: "Check current licences and platforms on each project’s own pages."
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Which AI tools does it work with?",
            a: "The README names Claude Code, Codex CLI and Antigravity CLI (`agy`). Codex can also register the MCP server."
          },
          {
            q: "Do I need an API key?",
            a: "Not for the rule-based brain. The OpenAI brain needs a key, and each coding agent needs its own access."
          },
          {
            q: "What is the difference between the orchestrator and the plugin?",
            a: "The orchestrator holds shared state. The plugin adds commands, skills and guard hooks inside Claude Code."
          },
          {
            q: "How do I remove it?",
            a: "The binary has a `forge uninstall` command, which can also remove project data if you choose."
          },
          {
            q: "Can two agents work on the same file at once?",
            a: "Not through task starts: since 1.9.0 a task does not start while another running task holds one of its files. The lock does not stop a tool from writing a file its task did not name."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Forge Orchestrator is an actively released, open-source way to keep several coding agents from working blind to each other, with a README that states what its locks cover. Keep commits small, review agent permissions and stay on the current release. For hard isolation, use separate git worktrees or branches."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Forge product page](https://forge.nxtg.ai): product page: stage, licence and platforms, read on 1 January 2027.",
          "[forge-orchestrator repository](https://github.com/nxtg-ai/forge-orchestrator): repository and README: install, features and file locks, read on 1 January 2027.",
          "[Release v1.11.0](https://github.com/nxtg-ai/forge-orchestrator/releases/tag/v1.11.0): release 1.11.0, read on 1 January 2027.",
          "[Security advisories](https://github.com/nxtg-ai/forge-orchestrator/security/advisories): security advisories, read on 1 January 2027.",
          "[state.rs](https://github.com/nxtg-ai/forge-orchestrator/blob/main/src/core/state.rs): default settings for commits and permissions, read on 1 January 2027.",
          "[NXTG.AI privacy policy](https://nxtg.ai/legal/privacy-policy): the maker’s statements on data handling, read on 1 January 2027.",
          "[Homebrew tap](https://github.com/nxtg-ai/homebrew-tap): Homebrew install, checked 25 December 2026."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[Emdash Review](/power-local-llm/emdash-review): parallel agent work in git worktrees.",
          "[Codeg Review](/power-local-llm/codeg-review): a workspace for running agents together.",
          "[CloudCLI Review](/power-local-llm/cloud-cli-review): a web and desktop interface for agent CLIs.",
          "[Local LLM Software Directory](/directory): the full catalogue of local AI tools."
        ]
      }
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: "Forge Orchestrator Review: One Task Board for Claude Code and Codex",
      description: "Forge Orchestrator gives Claude Code, Codex CLI and Antigravity one task board, file-lock records and project knowledge. Free, Apache-2.0. Setup.",
      url: "https://www.promptquorum.com/power-local-llm/forge-orchestrator-review",
      inLanguage: "en",
      datePublished: "2026-12-25",
      dateModified: "2026-12-25",
      author: authorRef(),
      publisher: {
        "@type": "Organization",
        name: "PromptQuorum",
        url: "https://www.promptquorum.com"
      },
      educationalLevel: "Advanced",
      proficiencyLevel: "Advanced",
      audience: {
        "@type": "Audience",
        audienceType: "Developers who run several AI coding agents on one repository"
      },
      about: [
        {
          "@type": "Thing",
          name: "Forge Orchestrator"
        },
        {
          "@type": "Thing",
          name: "Multi-agent orchestration"
        },
        {
          "@type": "Thing",
          name: "Model Context Protocol"
        },
        {
          "@type": "Thing",
          name: "Claude Code"
        },
        {
          "@type": "Thing",
          name: "Codex CLI"
        }
      ],
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/forge-orchestrator-review"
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
          name: "Forge Orchestrator Review",
          item: "https://www.promptquorum.com/power-local-llm/forge-orchestrator-review"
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
    theme: "Coding Assistants",
    title: "Forge Orchestrator Review: Ein Task-Board für Claude Code und Codex",
    seoTitle: "Forge Orchestrator Review: Claude Code & Codex",
    intro: "[Forge Orchestrator](https://forge.nxtg.ai) ist ein kostenloses, quelloffenes Kommandozeilenwerkzeug in Rust von NXTG.AI. Es gibt Coding-Agenten an einem Repository ein gemeinsames Task-Board, Dateisperren und einen Wissensspeicher. Diese Rezension behandelt Einrichtung, Dateisperren, Sicherheit, Datenfluss und Alternativen.",
    metaDescription: "Forge Orchestrator gibt Claude Code, Codex CLI und Antigravity ein gemeinsames Task-Board, Dateisperren und Projektwissen. Kostenlos, Apache-2.0.",
    twitterDescription: "Forge Orchestrator: gemeinsames Task-Board und Wissensspeicher für Claude Code, Codex CLI und Antigravity als kostenloses Rust-Programm.",
    audience: "Entwickler, die Claude Code zusammen mit Codex CLI oder Antigravity CLI nutzen und wissen möchten, was die Koordinationsschicht zusichert und was nicht.",
    readTime: "6 Min. Lesezeit",
    educationalLevel: "Advanced",
    affiliateDisclosure: false,
    primaryTerm: "forge orchestrator test",
    targetKeywords: [
      "forge orchestrator test",
      "nxtg forge orchestrator",
      "forge mcp server",
      "multi-agenten dateisperren",
      "claude code codex orchestrierung",
      "forge installieren"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Forge Orchestrator gibt Claude Code, Codex CLI und Antigravity CLI ein gemeinsames Task-Board, Dateisperren und einen Wissensspeicher in Ihrem Repository, als einzelnes kostenloses Rust-Programm unter Apache-2.0.** Das Projekt ist im Alpha-Stadium, und die koordinierten Agenten sind eigene Produkte mit eigenen Modellkonten.",
    quickAnswerTop: {
      de: {
        question: "Was bringt Forge Orchestrator Ihren Coding-Agenten?",
        answer: "Eine gemeinsame Aufzeichnung von Aufgaben, Dateien und Entscheidungen in einem Ordner `.forge`: Eine Aufgabe startet nicht, solange eine andere laufende eine ihrer Dateien hält.",
        bullets: [
          "Neueste Version: 1.11.0, erschienen am 1. Januar 2027.",
          "Sperren regeln den Start, nicht das Schreiben: Ein Werkzeug kann laut README weiterhin eine Datei ändern, die seine Aufgabe nicht nennt.",
          "Aufgaben ohne genannte Dateien laufen ohne diese Prüfung."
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
        label: "Vor der Installation",
        anchor: "before-you-install"
      },
      {
        label: "Was ist Forge Orchestrator?",
        anchor: "what-is-forge-orchestrator"
      },
      {
        label: "Bezugsquelle",
        anchor: "get-it"
      },
      {
        label: "Forge Orchestrator einrichten",
        anchor: "setup"
      },
      {
        label: "Was koordiniert wird",
        anchor: "how-it-works"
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
        label: "Datenfluss und Sicherheit",
        anchor: "data-and-security"
      },
      {
        label: "Für wen geeignet",
        anchor: "who-should-use"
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
            text: "Forge Orchestrator ist ein einzelnes Rust-Programm, das Tasks, Entscheidungen und Sperren für mehrere Coding-Agenten in einem Ordner `.forge` führt."
          },
          {
            type: "plain-terms",
            text: "Es ist wie eine gemeinsame Aufgabenliste mit Notizen, die Ihre KI-Werkzeuge lesen und aktualisieren."
          }
        ],
        items: [
          "Ein Task-Board und Wissensspeicher für Claude Code, Codex CLI und Antigravity CLI.",
          "Neueste Version: [1.11.0](https://github.com/nxtg-ai/forge-orchestrator/releases/tag/v1.11.0), erschienen am 1. Januar 2027.",
          "Lizenz: Apache-2.0 ab Version 1.8.2; die Versionen 1.4.2 bis 1.8.1 bleiben unter FSL-1.1-ALv2.",
          "Anbieter: NXTG.AI LLC, laut eigener Angabe ein Ein-Gründer-Unternehmen in den USA; das Projekt nennt sich Alpha."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum hat Forge Orchestrator nicht selbst getestet. Diese Rezension stützt sich auf README, Quellcode, Release-Notizen, Sicherheitshinweise und Richtlinien."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Bevor Sie Forge Orchestrator installieren",
        content: "**Installieren Sie die aktuelle Version und lesen Sie, was das Installationsskript ändert, bevor Sie es in einem wichtigen Repository nutzen.**",
        items: [
          "Sicherheit: Vier Sicherheitshinweise betreffen ältere Versionen und sind bis Version 1.8.9 behoben, darunter ein [Problem mit Projektdateien](https://github.com/nxtg-ai/forge-orchestrator/security/advisories/GHSA-hrcf-mhp6-3cc4) und eines mit [`.env`](https://github.com/nxtg-ai/forge-orchestrator/security/advisories/GHSA-p6pq-2688-r6g4), beide als hoch eingestuft. Nutzen Sie die aktuelle Version.",
          "Was die Einzeiler-Installation tut: Sie ergänzt eine PATH-Zeile in Shell-Profilen und fügt, falls die `claude`-CLI vorhanden ist, den Marktplatz nxtg-forge samt Begleit-Plugin zu Claude Code hinzu. `FORGE_NO_MODIFY_PATH=1` und `FORGE_NO_CLAUDE_PLUGIN=1` schalten das ab.",
          "Dateisperren: Laut [README](https://github.com/nxtg-ai/forge-orchestrator#how-file-locking-works) regelt eine Sperre den Start, nicht das Bearbeiten; sie verhindert nicht, dass ein Werkzeug eine nicht genannte Datei schreibt.",
          "Voreinstellung prüfen: Der [Quellcode](https://github.com/nxtg-ai/forge-orchestrator/blob/main/src/core/state.rs) aktiviert nach jeder erledigten Aufgabe einen automatischen Git-Commit.",
          "Berechtigungen: Agenten stehen auf `safe`; mit `yolo` handelt ein Agent ohne Rückfrage.",
          "Alternativen: [Emdash](/de/power-local-llm/emdash-review), [Codeg](/de/power-local-llm/codeg-review) und [CloudCLI](/de/power-local-llm/cloud-cli-review) bieten eine grafische Arbeitsumgebung für Coding-Agenten."
        ],
        note: "Gelesen am 1. Januar 2027."
      },
      overview: {
        id: "what-is-forge-orchestrator",
        title: "Was ist Forge Orchestrator?",
        content: [
          "**Der Orchestrator löst ein Problem: Mehrere KI-Werkzeuge ändern dasselbe Repository, ohne voneinander zu wissen.** Er zerlegt eine Spezifikation in abhängige Tasks, merkt sich, wer welche Dateien hält, und speichert Entscheidungen für spätere Sitzungen.",
          "Claude Code wird über MCP angebunden, Codex CLI und Antigravity CLI (`agy`) führen Tasks aus. Ein Begleit-Plugin und das separate Browser-Dashboard Forge UI erscheinen eigenständig."
        ]
      },
      getIt: {
        id: "get-it",
        itemHeadings: true,
        title: "Bezugsquelle",
        content: [
          "**Die Installation läuft über das Terminal; fertige Programme hängen an den GitHub-Releases.**"
        ],
        columns: [
          "Option",
          "So erhalten Sie es"
        ],
        rows: [
          {
            Option: "Installationsskript (macOS, Linux)",
            "So erhalten Sie es": "`curl -fsSL https://forge.nxtg.ai/install.sh | sh`"
          },
          {
            Option: "Homebrew",
            "So erhalten Sie es": "`brew tap nxtg-ai/tap && brew install forge`"
          },
          {
            Option: "Cargo",
            "So erhalten Sie es": "`cargo install forge-orchestrator --locked`"
          },
          {
            Option: "Manueller Download",
            "So erhalten Sie es": "[Release-Dateien](https://github.com/nxtg-ai/forge-orchestrator/releases) für Linux, macOS und Windows"
          },
          {
            Option: "Website",
            "So erhalten Sie es": "[forge.nxtg.ai](https://forge.nxtg.ai)"
          },
          {
            Option: "Quellcode",
            "So erhalten Sie es": "[nxtg-ai/forge-orchestrator](https://github.com/nxtg-ai/forge-orchestrator), Apache-2.0"
          },
          {
            Option: "Datenschutzerklärung",
            "So erhalten Sie es": "[Datenschutz von NXTG.AI](https://nxtg.ai/legal/privacy-policy)"
          }
        ],
        note: "Ein Windows-Archiv wird veröffentlicht, die Produktseite nennt natives Windows jedoch noch nicht unterstützt und verweist auf WSL."
      },
      setup: {
        id: "setup",
        title: "Forge Orchestrator einrichten",
        content: [
          "**Installieren Sie das Programm unter macOS oder Linux und führen Sie dann `forge init` im Repository aus.** Die Reihenfolge folgt dem [README](https://github.com/nxtg-ai/forge-orchestrator#readme)."
        ],
        numberedItems: [
          "Installieren Sie mit `curl -fsSL https://forge.nxtg.ai/install.sh | sh`, oder per Homebrew oder Cargo. Lesen Sie das Skript vorher und setzen Sie die beiden Variablen oben, wenn weder Shell noch Claude Code geändert werden sollen.",
          "Führen Sie im Projekt `forge init` aus, um den Ordner `.forge` anzulegen.",
          "Wählen Sie das Planungs-Brain: `forge config brain rule-based` (kostenlos) oder `forge config brain openai` (API-Schlüssel nötig).",
          "Schreiben Sie eine `SPEC.md`; eine Zeile wie `Files: src/a.rs` unter einer Überschrift nennt die Dateien dieser Aufgabe.",
          "Führen Sie `forge plan --generate` und dann `forge status` aus.",
          "Für Codex CLI registrieren Sie den MCP-Server mit `codex mcp add forge -- forge mcp`."
        ]
      },
      howItWorks: {
        id: "how-it-works",
        itemHeadings: true,
        title: "Was koordiniert wird",
        content: [
          "**Der Zustand liegt in Dateien im Projekt; es gibt weder Daemon noch Datenbank.**"
        ],
        columns: [
          "Thema",
          "Was die Quellen sagen"
        ],
        rows: [
          {
            Thema: "Aufgabenplanung",
            "Was die Quellen sagen": "Erstellt aus Spezifikation oder README eine Task-Liste mit Abhängigkeiten"
          },
          {
            Thema: "Planungslogik",
            "Was die Quellen sagen": "Regelbasiert (kostenlos) oder OpenAI (API-Schlüssel nötig)"
          },
          {
            Thema: "Abweichungsprüfung",
            "Was die Quellen sagen": "Vergleicht erledigte Aufgaben wortweise mit der Spezifikation; das OpenAI-Brain ist optional"
          },
          {
            Thema: "Wissensspeicher",
            "Was die Quellen sagen": "Sichert Entscheidungen unter `.forge/knowledge/`"
          },
          {
            Thema: "MCP-Server",
            "Was die Quellen sagen": "12 Werkzeuge über stdio"
          },
          {
            Thema: "Dashboard",
            "Was die Quellen sagen": "Terminalansicht mit Agenten, Tasks und Sperren"
          }
        ],
        note: "Laut README ein einzelnes Programm ohne Laufzeitabhängigkeiten; Hardwareanforderungen sind nicht angegeben."
      },
      usage: {
        id: "usage",
        title: "Anwendungsbeispiele",
        content: [
          "**Die täglichen Befehle decken Planen, Beobachten und Ausführen ab.**"
        ],
        items: [
          "`forge task files T-001 src/a.rs` nennt die Dateien einer bestehenden Aufgabe.",
          "`forge dashboard` öffnet die Terminalansicht mit Aufgaben und Sperrstand; `--pty` ergänzt Agentenfenster.",
          "`forge run` führt Aufgaben ohne Oberfläche aus; führen Sie vorher `forge allow` für ein Projekt aus, das Sie geprüft haben.",
          "Nach neuen Überschriften in `SPEC.md` erneut `forge plan --generate` ausführen; es ergänzt nur Neues."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        content: [
          "**Die meisten entstehen durch Voreinstellungen und Upgrades.**"
        ],
        items: [
          "Aufgaben ohne genannte Dateien lassen: Sie laufen ohne Dateiprüfung.",
          "Eine Sperre für einen Schreibschutz halten: Sie steuert nur, wann eine Aufgabe startet.",
          "Versionen mischen: Bis 1.8.9 kennen die Programme den aktuellen Sperrschritt nicht, also aktualisieren Sie jede Kopie.",
          "Ein Projekt auf einem Netzlaufwerk von mehreren Rechnern aus bearbeiten: Laut README nur einen zur Zeit nutzen.",
          "Skripte, die Exit-Code 0 erwarten: Seit 1.9.0 liefert eine fehlgeschlagene oder blockierte Aufgabe 1, eine anderen überlassene 3."
        ]
      },
      dataAndSecurity: {
        id: "data-and-security",
        title: "Datenfluss und Sicherheit",
        content: [
          "**Laut [Datenschutzerklärung](https://nxtg.ai/legal/privacy-policy) läuft der Orchestrator auf Ihrem Rechner ohne Netzwerkaufrufe, Telemetrie oder Datenerhebung.** Die README beschreibt zusätzlich eine optionale OpenAI-Planung, die naturgemäß Anfragen an OpenAI sendet, und die Coding-Agenten übertragen Code an ihre Anbieter nach deren Bedingungen.",
          "Forge übergibt Projektaufgaben an Agenten mit den Rechten aus `.forge/state.json`. Seit 1.8.9 fragt es einmal pro Projekt, bevor es dessen Aufgaben oder Prüfungen ausführt."
        ],
        callouts: [
          {
            type: "note",
            text: "Die Angaben zum Datenumgang stammen vom Anbieter."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Für wen geeignet",
        items: [
          "**Entwickler, die bereits mit zwei oder mehr Coding-Agenten** an einem Repository arbeiten.",
          "**Teams, die Task-Protokoll und Entscheidungsnotizen** neben dem Code ablegen wollen.",
          "**Terminal-Nutzer**, die mit Alpha-Software und festen Versionen umgehen können."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Alternativen im Vergleich",
        columns: [
          "Tool",
          "Plattformen",
          "Preis / Lizenz",
          "Wichtigster Unterschied"
        ],
        rows: [
          {
            Tool: "[Emdash](/de/power-local-llm/emdash-review)",
            Plattformen: "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / Apache-2.0",
            "Wichtigster Unterschied": "Desktop-App, die Agenten-CLIs parallel in Git-Worktrees führt"
          },
          {
            Tool: "[Codeg](/de/power-local-llm/codeg-review)",
            Plattformen: "Desktop, Server, Docker",
            "Preis / Lizenz": "Kostenlos / Apache-2.0",
            "Wichtigster Unterschied": "Arbeitsbereich für mehrere Coding-Agenten zugleich"
          },
          {
            Tool: "[CloudCLI](/de/power-local-llm/cloud-cli-review)",
            Plattformen: "Web und Desktop",
            "Preis / Lizenz": "Freemium / AGPL-3.0",
            "Wichtigster Unterschied": "Grafische Oberfläche für Agenten-CLIs, mit bezahltem Hosting"
          }
        ],
        note: "Aktuelle Lizenzen und Plattformen auf den Seiten der Projekte prüfen."
      },
      faq: {
        id: "faq",
        title: "Häufige Fragen",
        faqs: [
          {
            q: "Mit welchen KI-Werkzeugen arbeitet es?",
            a: "Die README nennt Claude Code, Codex CLI und Antigravity CLI (`agy`). Codex kann den MCP-Server auch registrieren."
          },
          {
            q: "Brauche ich einen API-Schlüssel?",
            a: "Für die regelbasierte Planung nicht. Die OpenAI-Planung braucht einen Schlüssel, und jeder Coding-Agent seinen eigenen Zugang."
          },
          {
            q: "Worin unterscheiden sich Orchestrator und Plugin?",
            a: "Der Orchestrator hält den gemeinsamen Zustand. Das Plugin ergänzt Befehle, Skills und Schutz-Hooks in Claude Code."
          },
          {
            q: "Wie entferne ich es?",
            a: "Das Programm hat den Befehl `forge uninstall`, der auf Wunsch auch Projektdaten löscht."
          },
          {
            q: "Können zwei Agenten gleichzeitig an derselben Datei arbeiten?",
            a: "Nicht über den Aufgabenstart: Seit 1.9.0 startet eine Aufgabe nicht, solange eine andere laufende eine ihrer Dateien hält. Die Sperre verhindert aber nicht, dass ein Werkzeug eine nicht genannte Datei schreibt."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: "Forge Orchestrator ist ein aktiv weiterentwickelter, quelloffener Weg, damit mehrere Coding-Agenten nicht blind nebeneinander arbeiten; das README beschreibt, was die Sperren abdecken. Halten Sie Commits klein, prüfen Sie die Agentenrechte und bleiben Sie auf der aktuellen Version. Für harte Trennung nutzen Sie eigene Git-Worktrees oder Branches."
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[Forge product page](https://forge.nxtg.ai): Produktseite: Stadium, Lizenz und Plattformen, gelesen am 1. Januar 2027.",
          "[forge-orchestrator repository](https://github.com/nxtg-ai/forge-orchestrator): Repository und README: Installation, Funktionen und Dateisperren, gelesen am 1. Januar 2027.",
          "[Release v1.11.0](https://github.com/nxtg-ai/forge-orchestrator/releases/tag/v1.11.0): Release 1.11.0, gelesen am 1. Januar 2027.",
          "[Security advisories](https://github.com/nxtg-ai/forge-orchestrator/security/advisories): Sicherheitshinweise, gelesen am 1. Januar 2027.",
          "[state.rs](https://github.com/nxtg-ai/forge-orchestrator/blob/main/src/core/state.rs): Voreinstellungen zu Commits und Rechten, gelesen am 1. Januar 2027.",
          "[NXTG.AI privacy policy](https://nxtg.ai/legal/privacy-policy): Angaben des Anbieters zum Datenumgang, gelesen am 1. Januar 2027.",
          "[Homebrew tap](https://github.com/nxtg-ai/homebrew-tap): Installation per Homebrew, geprüft am 25. Dezember 2026."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterlesen",
        items: [
          "[Emdash Review](/de/power-local-llm/emdash-review): parallele Agentenarbeit in Git-Worktrees.",
          "[Codeg Review](/de/power-local-llm/codeg-review): ein Arbeitsbereich für mehrere Agenten.",
          "[CloudCLI Review](/de/power-local-llm/cloud-cli-review): eine Web- und Desktop-Oberfläche für Agenten-CLIs.",
          "[Verzeichnis lokaler LLM-Software](/de/directory): der vollständige Katalog lokaler KI-Werkzeuge."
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
    theme: "Coding Assistants",
    title: "Avis Forge Orchestrator : un tableau de tâches pour Claude Code et Codex",
    seoTitle: "Avis Forge Orchestrator : Claude Code et Codex",
    intro: "[Forge Orchestrator](https://forge.nxtg.ai) est un outil en ligne de commande gratuit et open source, écrit en Rust par NXTG.AI. Il donne aux agents de code d’un même dépôt un tableau de tâches partagé, des verrous de fichiers et une base de connaissances. Cet avis couvre l’installation, les verrous, la sécurité, les flux de données et les alternatives.",
    metaDescription: "Forge Orchestrator donne à Claude Code, Codex CLI et Antigravity un tableau de tâches commun, des verrous de fichiers et une mémoire de projet. Gratuit.",
    twitterDescription: "Avis Forge Orchestrator : tableau de tâches et base de connaissances communs à Claude Code, Codex CLI et Antigravity, en binaire Rust gratuit.",
    audience: "Développeurs qui utilisent Claude Code avec Codex CLI ou Antigravity CLI et veulent savoir ce que la couche de coordination garantit ou non.",
    readTime: "6 min de lecture",
    educationalLevel: "Advanced",
    affiliateDisclosure: false,
    primaryTerm: "avis forge orchestrator",
    targetKeywords: [
      "avis forge orchestrator",
      "nxtg forge orchestrator",
      "serveur mcp forge",
      "verrous de fichiers multi-agents",
      "orchestration claude code codex",
      "installer forge"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Forge Orchestrator donne à Claude Code, Codex CLI et Antigravity CLI un tableau de tâches commun, des verrous de fichiers et une base de connaissances dans votre dépôt, sous forme d’un unique binaire Rust gratuit sous Apache-2.0.** Il est en version alpha, et les agents coordonnés sont des produits distincts avec leurs propres comptes de modèles.",
    quickAnswerTop: {
      fr: {
        question: "Qu’apporte Forge Orchestrator à vos agents de code ?",
        answer: "Un registre commun des tâches, fichiers et décisions dans un dossier `.forge` : une tâche ne démarre pas tant qu’une autre en cours détient l’un de ses fichiers.",
        bullets: [
          "Dernière version : 1.11.0, publiée le 1er janvier 2027.",
          "Les verrous règlent le démarrage, pas l’édition : selon le README, un outil peut toujours écrire un fichier que sa tâche ne nomme pas.",
          "Les tâches sans fichiers nommés s’exécutent sans cette vérification."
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
        label: "Avant d’installer",
        anchor: "before-you-install"
      },
      {
        label: "Qu’est-ce que Forge Orchestrator ?",
        anchor: "what-is-forge-orchestrator"
      },
      {
        label: "Où l’obtenir",
        anchor: "get-it"
      },
      {
        label: "Installer et configurer Forge Orchestrator",
        anchor: "setup"
      },
      {
        label: "Ce qu’il coordonne",
        anchor: "how-it-works"
      },
      {
        label: "Exemples d’utilisation",
        anchor: "usage"
      },
      {
        label: "Erreurs fréquentes",
        anchor: "common-mistakes"
      },
      {
        label: "Flux de données et sécurité",
        anchor: "data-and-security"
      },
      {
        label: "À qui il convient",
        anchor: "who-should-use"
      },
      {
        label: "Alternatives et concurrents",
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
            text: "Forge Orchestrator est un binaire Rust unique qui conserve tâches, décisions et verrous de plusieurs agents dans un dossier `.forge`."
          },
          {
            type: "plain-terms",
            text: "C’est une liste de tâches partagée avec des notes, que vos outils d’IA lisent et mettent à jour."
          }
        ],
        items: [
          "Un tableau de tâches et une base de connaissances pour Claude Code, Codex CLI et Antigravity CLI.",
          "Dernière version : [1.11.0](https://github.com/nxtg-ai/forge-orchestrator/releases/tag/v1.11.0), publiée le 1er janvier 2027.",
          "Licence : Apache-2.0 depuis la version 1.8.2 ; les versions 1.4.2 à 1.8.1 restent sous FSL-1.1-ALv2.",
          "Éditeur : NXTG.AI LLC, qui se présente comme une entreprise à fondateur unique basée aux États-Unis ; le projet se dit en alpha."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum n’a pas testé Forge Orchestrator en conditions réelles. Cet avis s’appuie sur le README, le code source, les notes de version, les avis de sécurité et les politiques."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Avant d’installer Forge Orchestrator",
        content: "**Installez la version actuelle et lisez ce que l’installateur modifie avant de l’utiliser sur un dépôt important.**",
        items: [
          "Sécurité : quatre avis visent d’anciennes versions et sont corrigés au plus tard en 1.8.9, dont un [problème lié aux fichiers de projet](https://github.com/nxtg-ai/forge-orchestrator/security/advisories/GHSA-hrcf-mhp6-3cc4) et un [problème de `.env`](https://github.com/nxtg-ai/forge-orchestrator/security/advisories/GHSA-p6pq-2688-r6g4), tous deux jugés élevés. Utilisez la version actuelle.",
          "Effet de l’installation en une ligne : elle ajoute une ligne PATH aux profils du shell et, si la CLI `claude` est présente, ajoute le marketplace nxtg-forge et son plugin compagnon à Claude Code. `FORGE_NO_MODIFY_PATH=1` et `FORGE_NO_CLAUDE_PLUGIN=1` désactivent cela.",
          "Verrous : selon le [README](https://github.com/nxtg-ai/forge-orchestrator#how-file-locking-works), un verrou règle le démarrage, pas l’édition ; il n’empêche pas un outil d’écrire un fichier non nommé par sa tâche.",
          "Réglage à vérifier : le [code source](https://github.com/nxtg-ai/forge-orchestrator/blob/main/src/core/state.rs) active un commit git automatique après chaque tâche terminée.",
          "Permissions : les agents sont en `safe` ; `yolo` laisse un agent agir sans demander.",
          "Alternatives : [Emdash](/fr/power-local-llm/emdash-review), [Codeg](/fr/power-local-llm/codeg-review) et [CloudCLI](/fr/power-local-llm/cloud-cli-review) offrent un espace de travail graphique pour les agents de code."
        ],
        note: "Consulté le 1er janvier 2027."
      },
      overview: {
        id: "what-is-forge-orchestrator",
        title: "Qu’est-ce que Forge Orchestrator ?",
        content: [
          "**L’orchestrateur répond à un problème : plusieurs outils d’IA modifient le même dépôt sans rien partager.** Il découpe une spécification en tâches liées, note qui détient quels fichiers et garde les décisions pour les sessions suivantes.",
          "Claude Code se connecte par MCP, tandis que Codex CLI et Antigravity CLI (`agy`) exécutent des tâches. Un plugin compagnon et le tableau de bord navigateur Forge UI sont publiés à part."
        ]
      },
      getIt: {
        id: "get-it",
        itemHeadings: true,
        title: "Où l’obtenir",
        content: [
          "**L’installation se fait dans un terminal ; les binaires sont joints aux versions GitHub.**"
        ],
        columns: [
          "Option",
          "Comment l’obtenir"
        ],
        rows: [
          {
            Option: "Script d’installation (macOS, Linux)",
            "Comment l’obtenir": "`curl -fsSL https://forge.nxtg.ai/install.sh | sh`"
          },
          {
            Option: "Homebrew",
            "Comment l’obtenir": "`brew tap nxtg-ai/tap && brew install forge`"
          },
          {
            Option: "Cargo",
            "Comment l’obtenir": "`cargo install forge-orchestrator --locked`"
          },
          {
            Option: "Téléchargement manuel",
            "Comment l’obtenir": "[Fichiers des versions](https://github.com/nxtg-ai/forge-orchestrator/releases) pour Linux, macOS et Windows"
          },
          {
            Option: "Site web",
            "Comment l’obtenir": "[forge.nxtg.ai](https://forge.nxtg.ai)"
          },
          {
            Option: "Code source",
            "Comment l’obtenir": "[nxtg-ai/forge-orchestrator](https://github.com/nxtg-ai/forge-orchestrator), Apache-2.0"
          },
          {
            Option: "Politique de confidentialité",
            "Comment l’obtenir": "[Confidentialité NXTG.AI](https://nxtg.ai/legal/privacy-policy)"
          }
        ],
        note: "Une archive Windows est publiée, mais la page produit indique que Windows natif n’est pas encore pris en charge et renvoie vers WSL."
      },
      setup: {
        id: "setup",
        title: "Installer et configurer Forge Orchestrator",
        content: [
          "**Installez le binaire sur macOS ou Linux, puis lancez `forge init` dans votre dépôt.** L’ordre suit le [README](https://github.com/nxtg-ai/forge-orchestrator#readme)."
        ],
        numberedItems: [
          "Installez avec `curl -fsSL https://forge.nxtg.ai/install.sh | sh`, ou via Homebrew ou Cargo. Lisez d’abord le script et définissez les deux variables ci-dessus pour ne rien changer au shell ni à Claude Code.",
          "Dans le projet, lancez `forge init` pour créer le dossier `.forge`.",
          "Choisissez le cerveau de planification : `forge config brain rule-based` (gratuit) ou `forge config brain openai` (clé d’API requise).",
          "Rédigez un `SPEC.md` ; une ligne comme `Files: src/a.rs` sous un titre nomme les fichiers de la tâche.",
          "Lancez `forge plan --generate`, puis `forge status`.",
          "Pour Codex CLI, enregistrez le serveur MCP avec `codex mcp add forge -- forge mcp`."
        ]
      },
      howItWorks: {
        id: "how-it-works",
        itemHeadings: true,
        title: "Ce qu’il coordonne",
        content: [
          "**L’état est stocké dans des fichiers du projet, sans démon ni base de données.**"
        ],
        columns: [
          "Sujet",
          "Ce que disent les sources"
        ],
        rows: [
          {
            Sujet: "Planification",
            "Ce que disent les sources": "Crée une liste de tâches liées à partir d’une spécification ou du README"
          },
          {
            Sujet: "Moteur de planification",
            "Ce que disent les sources": "Règles (gratuit) ou OpenAI (clé API requise)"
          },
          {
            Sujet: "Détection d’écart",
            "Ce que disent les sources": "Compare les tâches finies à la spécification par leurs mots ; le cerveau OpenAI est facultatif"
          },
          {
            Sujet: "Base de connaissances",
            "Ce que disent les sources": "Conserve les décisions dans `.forge/knowledge/`"
          },
          {
            Sujet: "Serveur MCP",
            "Ce que disent les sources": "12 outils via stdio"
          },
          {
            Sujet: "Tableau de bord",
            "Ce que disent les sources": "Vue terminal des agents, tâches et verrous"
          }
        ],
        note: "Selon le README, un seul binaire sans dépendance d’exécution ; aucune exigence matérielle n’est indiquée."
      },
      usage: {
        id: "usage",
        title: "Exemples d’utilisation",
        content: [
          "**Les commandes courantes couvrent la planification, le suivi et l’exécution.**"
        ],
        items: [
          "`forge task files T-001 src/a.rs` nomme les fichiers d’une tâche existante.",
          "`forge dashboard` ouvre la vue terminal avec les tâches et les verrous ; `--pty` ajoute les volets d’agents.",
          "`forge run` exécute les tâches sans interface ; lancez d’abord `forge allow` sur un projet que vous avez examiné.",
          "Après ajout de titres dans `SPEC.md`, relancez `forge plan --generate` ; seul le nouveau est ajouté."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs fréquentes",
        content: [
          "**La plupart viennent des réglages par défaut et des mises à jour.**"
        ],
        items: [
          "Laisser des tâches sans fichiers nommés : elles s’exécutent sans vérification.",
          "Prendre un verrou pour une protection en écriture : il règle seulement le moment du démarrage.",
          "Mélanger les versions : jusqu’à la 1.8.9, le pas de verrouillage actuel est inconnu, mettez donc chaque copie à jour.",
          "Travailler à plusieurs machines sur un projet en lecteur réseau : selon le README, une à la fois.",
          "Des scripts qui attendent le code 0 : depuis la 1.9.0, une tâche échouée ou bloquée renvoie 1, une tâche laissée à un autre 3."
        ]
      },
      dataAndSecurity: {
        id: "data-and-security",
        title: "Flux de données et sécurité",
        content: [
          "**La [politique de confidentialité](https://nxtg.ai/legal/privacy-policy) affirme que l’orchestrateur tourne sur votre machine sans appel réseau, télémétrie ni collecte.** Le README décrit aussi un moteur OpenAI facultatif, qui envoie par nature des requêtes à OpenAI, et les agents de code transmettent votre code à leurs fournisseurs selon leurs conditions.",
          "Forge confie les tâches aux agents avec les permissions de `.forge/state.json`. Depuis la 1.8.9, il demande une fois par projet avant d’exécuter ses tâches ou vérifications."
        ],
        callouts: [
          {
            type: "note",
            text: "Les déclarations sur les données sont celles de l’éditeur."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "À qui il convient",
        items: [
          "**Développeurs qui jonglent déjà avec plusieurs agents de code** sur un même dépôt.",
          "**Équipes qui veulent un journal des tâches et des décisions** rangé à côté du code.",
          "**Habitués du terminal** à l’aise avec un logiciel alpha et des versions figées."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Alternatives et concurrents",
        columns: [
          "Outil",
          "Plateformes",
          "Prix / licence",
          "Différence principale"
        ],
        rows: [
          {
            Outil: "[Emdash](/fr/power-local-llm/emdash-review)",
            Plateformes: "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / Apache-2.0",
            "Différence principale": "Application de bureau lançant des agents en parallèle dans des worktrees git"
          },
          {
            Outil: "[Codeg](/fr/power-local-llm/codeg-review)",
            Plateformes: "Bureau, serveur, Docker",
            "Prix / licence": "Gratuit / Apache-2.0",
            "Différence principale": "Espace de travail réunissant plusieurs agents de code"
          },
          {
            Outil: "[CloudCLI](/fr/power-local-llm/cloud-cli-review)",
            Plateformes: "Web et bureau",
            "Prix / licence": "Freemium / AGPL-3.0",
            "Différence principale": "Interface graphique pour les agents, avec hébergement payant"
          }
        ],
        note: "Vérifiez les licences et plateformes actuelles sur les pages de chaque projet."
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "Avec quels outils d’IA fonctionne-t-il ?",
            a: "Le README cite Claude Code, Codex CLI et Antigravity CLI (`agy`). Codex peut aussi enregistrer le serveur MCP."
          },
          {
            q: "Faut-il une clé API ?",
            a: "Pas pour le moteur à règles. Le moteur OpenAI en exige une, et chaque agent de code a son propre accès."
          },
          {
            q: "Quelle différence entre l’orchestrateur et le plugin ?",
            a: "L’orchestrateur détient l’état partagé. Le plugin ajoute des commandes, des skills et des garde-fous dans Claude Code."
          },
          {
            q: "Comment le désinstaller ?",
            a: "Le binaire propose la commande `forge uninstall`, qui peut aussi supprimer les données du projet."
          },
          {
            q: "Deux agents peuvent-ils travailler sur le même fichier à la fois ?",
            a: "Pas via le démarrage des tâches : depuis la 1.9.0, une tâche ne démarre pas tant qu’une autre en cours détient l’un de ses fichiers. Le verrou n’empêche pas un outil d’écrire un fichier non nommé."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Forge Orchestrator est une solution open source activement publiée pour éviter que plusieurs agents de code travaillent à l’aveugle, avec un README qui précise la portée des verrous. Gardez des commits réduits, vérifiez les permissions et restez sur la version actuelle. Pour une isolation stricte, utilisez des worktrees ou branches distincts."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Forge product page](https://forge.nxtg.ai): page produit : stade, licence et plateformes, consulté le 1er janvier 2027.",
          "[forge-orchestrator repository](https://github.com/nxtg-ai/forge-orchestrator): dépôt et README : installation, fonctions et verrous, consulté le 1er janvier 2027.",
          "[Release v1.11.0](https://github.com/nxtg-ai/forge-orchestrator/releases/tag/v1.11.0): version 1.11.0, consulté le 1er janvier 2027.",
          "[Security advisories](https://github.com/nxtg-ai/forge-orchestrator/security/advisories): avis de sécurité, consulté le 1er janvier 2027.",
          "[state.rs](https://github.com/nxtg-ai/forge-orchestrator/blob/main/src/core/state.rs): réglages par défaut des commits et permissions, consulté le 1er janvier 2027.",
          "[NXTG.AI privacy policy](https://nxtg.ai/legal/privacy-policy): déclarations de l’éditeur sur les données, consulté le 1er janvier 2027.",
          "[Homebrew tap](https://github.com/nxtg-ai/homebrew-tap): installation Homebrew, consulté le 25 décembre 2026."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "À lire aussi",
        items: [
          "[Avis sur Emdash](/fr/power-local-llm/emdash-review): agents en parallèle dans des worktrees git.",
          "[Avis sur Codeg](/fr/power-local-llm/codeg-review): un espace de travail pour plusieurs agents.",
          "[Avis sur CloudCLI](/fr/power-local-llm/cloud-cli-review): une interface web et bureau pour les agents en ligne de commande.",
          "[Annuaire des logiciels LLM locaux](/fr/directory): le catalogue complet des outils d’IA locale."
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
    theme: "Coding Assistants",
    title: "Reseña de Forge Orchestrator: un tablero para Claude Code y Codex",
    seoTitle: "Forge Orchestrator, reseña: Claude Code y Codex",
    intro: "[Forge Orchestrator](https://forge.nxtg.ai) es una herramienta de línea de comandos gratuita y de código abierto, escrita en Rust por NXTG.AI. Ofrece a los agentes de código de un mismo repositorio un tablero de tareas compartido, bloqueos de archivos y una base de conocimiento. Esta reseña cubre instalación, bloqueos, seguridad, flujo de datos y alternativas.",
    metaDescription: "Forge Orchestrator da a Claude Code, Codex CLI y Antigravity un tablero de tareas, bloqueos de archivos y conocimiento del proyecto. Gratis.",
    twitterDescription: "Reseña de Forge Orchestrator: tablero de tareas y base de conocimiento compartidos para Claude Code, Codex CLI y Antigravity.",
    audience: "Desarrolladores que usan Claude Code junto con Codex CLI o Antigravity CLI y quieren saber qué garantiza la capa de coordinación y qué no.",
    readTime: "6 min de lectura",
    educationalLevel: "Advanced",
    affiliateDisclosure: false,
    primaryTerm: "forge orchestrator análisis",
    targetKeywords: [
      "forge orchestrator análisis",
      "nxtg forge orchestrator",
      "servidor mcp forge",
      "bloqueo de archivos multiagente",
      "orquestación claude code codex",
      "instalar forge"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Forge Orchestrator da a Claude Code, Codex CLI y Antigravity CLI un tablero de tareas compartido, bloqueos de archivos y una base de conocimiento dentro de tu repositorio, como un único binario Rust gratuito con licencia Apache-2.0.** Está en fase alfa, y los agentes que coordina son productos aparte con sus propias cuentas de modelos.",
    quickAnswerTop: {
      es: {
        question: "¿Qué aporta Forge Orchestrator a tus agentes de código?",
        answer: "Un registro común de tareas, archivos y decisiones en una carpeta `.forge`: una tarea no arranca mientras otra en curso retenga alguno de sus archivos.",
        bullets: [
          "Última versión: 1.11.0, publicada el 1 de enero de 2027.",
          "Los bloqueos regulan el arranque, no la edición: según el README, una herramienta puede escribir un archivo que su tarea no nombra.",
          "Las tareas sin archivos nombrados se ejecutan sin esa comprobación."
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
        label: "Antes de instalar",
        anchor: "before-you-install"
      },
      {
        label: "¿Qué es Forge Orchestrator?",
        anchor: "what-is-forge-orchestrator"
      },
      {
        label: "Cómo conseguirlo",
        anchor: "get-it"
      },
      {
        label: "Cómo configurar Forge Orchestrator",
        anchor: "setup"
      },
      {
        label: "Qué coordina",
        anchor: "how-it-works"
      },
      {
        label: "Ejemplos de uso",
        anchor: "usage"
      },
      {
        label: "Errores frecuentes",
        anchor: "common-mistakes"
      },
      {
        label: "Flujo de datos y seguridad",
        anchor: "data-and-security"
      },
      {
        label: "A quién le sirve",
        anchor: "who-should-use"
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
        id: "tldr",
        title: "Puntos clave",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Forge Orchestrator es un único binario en Rust que guarda tareas, decisiones y bloqueos de varios agentes en una carpeta `.forge`."
          },
          {
            type: "plain-terms",
            text: "Es como una lista de tareas compartida con notas que tus herramientas de IA leen y actualizan."
          }
        ],
        items: [
          "Un tablero de tareas y base de conocimiento para Claude Code, Codex CLI y Antigravity CLI.",
          "Última versión: [1.11.0](https://github.com/nxtg-ai/forge-orchestrator/releases/tag/v1.11.0), publicada el 1 de enero de 2027.",
          "Licencia: Apache-2.0 desde la versión 1.8.2; las versiones 1.4.2 a 1.8.1 siguen bajo FSL-1.1-ALv2.",
          "Autor: NXTG.AI LLC, que se describe como empresa de un solo fundador con sede en Estados Unidos; el proyecto se declara en alfa."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum no ha probado Forge Orchestrator en la práctica. Esta reseña se basa en el README, el código, las notas de versión, los avisos de seguridad y las políticas."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar Forge Orchestrator",
        content: "**Instala la versión actual y lee qué cambia el instalador antes de usarlo en un repositorio importante.**",
        items: [
          "Seguridad: cuatro avisos afectan a versiones anteriores y están corregidos como tarde en la 1.8.9, entre ellos un [problema con archivos de proyecto](https://github.com/nxtg-ai/forge-orchestrator/security/advisories/GHSA-hrcf-mhp6-3cc4) y otro de [`.env`](https://github.com/nxtg-ai/forge-orchestrator/security/advisories/GHSA-p6pq-2688-r6g4), ambos de gravedad alta. Usa la versión actual.",
          "Qué hace la instalación de una línea: añade una línea PATH a los perfiles del shell y, si está la CLI `claude`, añade el marketplace nxtg-forge y su plugin a Claude Code. `FORGE_NO_MODIFY_PATH=1` y `FORGE_NO_CLAUDE_PLUGIN=1` lo desactivan.",
          "Bloqueos: según el [README](https://github.com/nxtg-ai/forge-orchestrator#how-file-locking-works), un bloqueo regula el arranque, no la edición; no impide que una herramienta escriba un archivo que su tarea no nombra.",
          "Ajuste a revisar: el [código](https://github.com/nxtg-ai/forge-orchestrator/blob/main/src/core/state.rs) activa un commit automático de git tras cada tarea completada.",
          "Permisos: los agentes están en `safe`; `yolo` permite actuar sin preguntar.",
          "Alternativas: [Emdash](/es/power-local-llm/emdash-review), [Codeg](/es/power-local-llm/codeg-review) y [CloudCLI](/es/power-local-llm/cloud-cli-review) ofrecen un entorno gráfico para agentes de código."
        ],
        note: "Consultado el 1 de enero de 2027."
      },
      overview: {
        id: "what-is-forge-orchestrator",
        title: "¿Qué es Forge Orchestrator?",
        content: [
          "**El orquestador resuelve un problema: varias herramientas de IA editan el mismo repositorio sin compartir nada.** Divide una especificación en tareas con dependencias, anota quién tiene qué archivos y guarda decisiones para sesiones posteriores.",
          "Claude Code se conecta por MCP, y Codex CLI y Antigravity CLI (`agy`) ejecutan tareas. Un plugin complementario y el panel web Forge UI se publican por separado."
        ]
      },
      getIt: {
        id: "get-it",
        itemHeadings: true,
        title: "Cómo conseguirlo",
        content: [
          "**Se instala desde la terminal; los binarios van adjuntos a las versiones de GitHub.**"
        ],
        columns: [
          "Opción",
          "Cómo conseguirlo"
        ],
        rows: [
          {
            "Opción": "Script de instalación (macOS, Linux)",
            "Cómo conseguirlo": "`curl -fsSL https://forge.nxtg.ai/install.sh | sh`"
          },
          {
            "Opción": "Homebrew",
            "Cómo conseguirlo": "`brew tap nxtg-ai/tap && brew install forge`"
          },
          {
            "Opción": "Cargo",
            "Cómo conseguirlo": "`cargo install forge-orchestrator --locked`"
          },
          {
            "Opción": "Descarga manual",
            "Cómo conseguirlo": "[Archivos de versión](https://github.com/nxtg-ai/forge-orchestrator/releases) para Linux, macOS y Windows"
          },
          {
            "Opción": "Sitio web",
            "Cómo conseguirlo": "[forge.nxtg.ai](https://forge.nxtg.ai)"
          },
          {
            "Opción": "Código fuente",
            "Cómo conseguirlo": "[nxtg-ai/forge-orchestrator](https://github.com/nxtg-ai/forge-orchestrator), Apache-2.0"
          },
          {
            "Opción": "Política de privacidad",
            "Cómo conseguirlo": "[Privacidad de NXTG.AI](https://nxtg.ai/legal/privacy-policy)"
          }
        ],
        note: "Se publica un archivo para Windows, pero la página del producto dice que Windows nativo aún no está admitido y remite a WSL."
      },
      setup: {
        id: "setup",
        title: "Cómo configurar Forge Orchestrator",
        content: [
          "**Instala el binario en macOS o Linux y ejecuta `forge init` en tu repositorio.** El orden sigue el [README](https://github.com/nxtg-ai/forge-orchestrator#readme)."
        ],
        numberedItems: [
          "Instala con `curl -fsSL https://forge.nxtg.ai/install.sh | sh`, o con Homebrew o Cargo. Lee antes el script y define las dos variables anteriores si no quieres cambios en el shell ni en Claude Code.",
          "En el proyecto, ejecuta `forge init` para crear la carpeta `.forge`.",
          "Elige el cerebro de planificación: `forge config brain rule-based` (gratis) o `forge config brain openai` (requiere clave de API).",
          "Escribe un `SPEC.md`; una línea como `Files: src/a.rs` bajo un encabezado nombra los archivos de la tarea.",
          "Ejecuta `forge plan --generate` y luego `forge status`.",
          "Para Codex CLI, registra el servidor MCP con `codex mcp add forge -- forge mcp`."
        ]
      },
      howItWorks: {
        id: "how-it-works",
        itemHeadings: true,
        title: "Qué coordina",
        content: [
          "**El estado se guarda en archivos del proyecto; no hay demonio ni base de datos.**"
        ],
        columns: [
          "Tema",
          "Lo que dicen las fuentes"
        ],
        rows: [
          {
            Tema: "Planificación",
            "Lo que dicen las fuentes": "Crea tareas con dependencias a partir de una especificación o del README"
          },
          {
            Tema: "Motor de planificación",
            "Lo que dicen las fuentes": "Por reglas (gratis) u OpenAI (requiere clave API)"
          },
          {
            Tema: "Detección de desviaciones",
            "Lo que dicen las fuentes": "Compara las tareas terminadas con la especificación por sus palabras; el cerebro OpenAI es opcional"
          },
          {
            Tema: "Almacén de conocimiento",
            "Lo que dicen las fuentes": "Guarda decisiones en `.forge/knowledge/`"
          },
          {
            Tema: "Servidor MCP",
            "Lo que dicen las fuentes": "12 herramientas por stdio"
          },
          {
            Tema: "Panel",
            "Lo que dicen las fuentes": "Vista en terminal de agentes, tareas y bloqueos"
          }
        ],
        note: "Según el README, un único binario sin dependencias de ejecución; no se indican requisitos de hardware."
      },
      usage: {
        id: "usage",
        title: "Ejemplos de uso",
        content: [
          "**Los comandos diarios cubren planificar, observar y ejecutar.**"
        ],
        items: [
          "`forge task files T-001 src/a.rs` nombra los archivos de una tarea existente.",
          "`forge dashboard` abre la vista de terminal con tareas y bloqueos; `--pty` añade paneles de agentes.",
          "`forge run` ejecuta tareas sin interfaz; ejecuta antes `forge allow` en un proyecto que hayas revisado.",
          "Tras añadir encabezados a `SPEC.md`, vuelve a ejecutar `forge plan --generate`; solo añade lo nuevo."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores frecuentes",
        content: [
          "**La mayoría vienen de los valores por defecto y las actualizaciones.**"
        ],
        items: [
          "Dejar tareas sin archivos nombrados: se ejecutan sin comprobación.",
          "Tomar el bloqueo por protección de escritura: solo decide cuándo arranca una tarea.",
          "Mezclar versiones: hasta la 1.8.9 no conocen el bloqueo actual, así que actualiza todas las copias.",
          "Usar varios equipos sobre un proyecto en unidad de red: según el README, uno a la vez.",
          "Scripts que esperan código 0: desde la 1.9.0 una tarea fallida o bloqueada devuelve 1, y una cedida a otro, 3."
        ]
      },
      dataAndSecurity: {
        id: "data-and-security",
        title: "Flujo de datos y seguridad",
        content: [
          "**La [política de privacidad](https://nxtg.ai/legal/privacy-policy) afirma que el orquestador se ejecuta en tu equipo sin llamadas de red, telemetría ni recogida de datos.** El README describe además un motor OpenAI opcional, que por su naturaleza envía peticiones a OpenAI, y los agentes de código mandan tu código a sus proveedores según sus condiciones.",
          "Forge entrega las tareas a los agentes con los permisos de `.forge/state.json`. Desde la 1.8.9 pregunta una vez por proyecto antes de ejecutar sus tareas o comprobaciones."
        ],
        callouts: [
          {
            type: "note",
            text: "Las afirmaciones sobre datos son del autor."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "A quién le sirve",
        items: [
          "**Desarrolladores que ya alternan varios agentes de código** en un repositorio.",
          "**Equipos que quieren un registro de tareas y decisiones** junto al código.",
          "**Usuarios de terminal** cómodos con software alfa y versiones fijadas."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Alternativas",
        columns: [
          "Herramienta",
          "Plataformas",
          "Precio / licencia",
          "Diferencia principal"
        ],
        rows: [
          {
            Herramienta: "[Emdash](/es/power-local-llm/emdash-review)",
            Plataformas: "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / Apache-2.0",
            "Diferencia principal": "App de escritorio que lanza agentes en paralelo en worktrees de git"
          },
          {
            Herramienta: "[Codeg](/es/power-local-llm/codeg-review)",
            Plataformas: "Escritorio, servidor, Docker",
            "Precio / licencia": "Gratis / Apache-2.0",
            "Diferencia principal": "Espacio de trabajo para varios agentes de código"
          },
          {
            Herramienta: "[CloudCLI](/es/power-local-llm/cloud-cli-review)",
            Plataformas: "Web y escritorio",
            "Precio / licencia": "Freemium / AGPL-3.0",
            "Diferencia principal": "Interfaz gráfica para agentes, con alojamiento de pago"
          }
        ],
        note: "Comprueba licencias y plataformas actuales en las páginas de cada proyecto."
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Con qué herramientas de IA funciona?",
            a: "El README cita Claude Code, Codex CLI y Antigravity CLI (`agy`). Codex también puede registrar el servidor MCP."
          },
          {
            q: "¿Hace falta una clave API?",
            a: "Para el motor por reglas, no. El motor OpenAI la necesita y cada agente de código usa su propio acceso."
          },
          {
            q: "¿En qué se diferencian el orquestador y el plugin?",
            a: "El orquestador guarda el estado compartido. El plugin añade comandos, skills y protecciones dentro de Claude Code."
          },
          {
            q: "¿Cómo lo desinstalo?",
            a: "El binario tiene el comando `forge uninstall`, que también puede borrar los datos del proyecto."
          },
          {
            q: "¿Pueden dos agentes trabajar a la vez en el mismo archivo?",
            a: "No a través del arranque de tareas: desde la 1.9.0 una tarea no arranca mientras otra en curso retenga uno de sus archivos. El bloqueo no impide que una herramienta escriba un archivo no nombrado."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "Forge Orchestrator es una vía de código abierto, con publicaciones activas, para que varios agentes de código no trabajen a ciegas; su README explica qué cubren los bloqueos. Haz commits pequeños, revisa los permisos y mantente en la versión actual. Para aislamiento estricto, usa worktrees o ramas separadas."
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[Forge product page](https://forge.nxtg.ai): página del producto: fase, licencia y plataformas, consultado el 1 de enero de 2027.",
          "[forge-orchestrator repository](https://github.com/nxtg-ai/forge-orchestrator): repositorio y README: instalación, funciones y bloqueos, consultado el 1 de enero de 2027.",
          "[Release v1.11.0](https://github.com/nxtg-ai/forge-orchestrator/releases/tag/v1.11.0): versión 1.11.0, consultado el 1 de enero de 2027.",
          "[Security advisories](https://github.com/nxtg-ai/forge-orchestrator/security/advisories): avisos de seguridad, consultado el 1 de enero de 2027.",
          "[state.rs](https://github.com/nxtg-ai/forge-orchestrator/blob/main/src/core/state.rs): ajustes por defecto de commits y permisos, consultado el 1 de enero de 2027.",
          "[NXTG.AI privacy policy](https://nxtg.ai/legal/privacy-policy): declaraciones del autor sobre datos, consultado el 1 de enero de 2027.",
          "[Homebrew tap](https://github.com/nxtg-ai/homebrew-tap): instalación con Homebrew, consultado el 25 de diciembre de 2026."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Análisis de Emdash](/es/power-local-llm/emdash-review): agentes en paralelo en worktrees de git.",
          "[Análisis de Codeg](/es/power-local-llm/codeg-review): un espacio de trabajo para varios agentes.",
          "[Análisis de CloudCLI](/es/power-local-llm/cloud-cli-review): una interfaz web y de escritorio para agentes de terminal.",
          "[Directorio de software LLM local](/es/directory): el catálogo completo de herramientas de IA local."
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
    theme: "Coding Assistants",
    title: "Análise do Forge Orchestrator: um quadro para Claude Code e Codex",
    seoTitle: "Forge Orchestrator, análise: Claude Code e Codex",
    intro: "O [Forge Orchestrator](https://forge.nxtg.ai) é uma ferramenta de linha de comando gratuita e de código aberto, escrita em Rust pela NXTG.AI. Ela oferece a agentes de código no mesmo repositório um quadro de tarefas compartilhado, bloqueios de arquivos e uma base de conhecimento. Esta análise cobre instalação, bloqueios, segurança, fluxo de dados e alternativas.",
    metaDescription: "O Forge Orchestrator dá ao Claude Code, Codex CLI e Antigravity um quadro de tarefas, bloqueios de arquivos e conhecimento do projeto. Grátis.",
    twitterDescription: "Análise do Forge Orchestrator: quadro de tarefas e base de conhecimento compartilhados para Claude Code, Codex CLI e Antigravity.",
    audience: "Desenvolvedores que usam o Claude Code junto com Codex CLI ou Antigravity CLI e querem saber o que a camada de coordenação garante ou não.",
    readTime: "6 min de leitura",
    educationalLevel: "Advanced",
    affiliateDisclosure: false,
    primaryTerm: "forge orchestrator análise",
    targetKeywords: [
      "forge orchestrator análise",
      "nxtg forge orchestrator",
      "servidor mcp forge",
      "bloqueio de arquivos multiagente",
      "orquestração claude code codex",
      "instalar forge"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**O Forge Orchestrator dá ao Claude Code, Codex CLI e Antigravity CLI um quadro de tarefas compartilhado, bloqueios de arquivos e uma base de conhecimento dentro do seu repositório, em um único binário Rust gratuito sob Apache-2.0.** Ele está em alfa, e os agentes que coordena são produtos separados com suas próprias contas de modelos.",
    quickAnswerTop: {
      pt: {
        question: "O que o Forge Orchestrator faz pelos seus agentes de código?",
        answer: "Dá a eles um registro comum de tarefas, arquivos e decisões em uma pasta `.forge`: uma tarefa não começa enquanto outra em execução segurar um de seus arquivos.",
        bullets: [
          "Versão mais recente: 1.11.0, publicada em 1º de janeiro de 2027.",
          "Os bloqueios regulam o início, não a edição: segundo o README, uma ferramenta ainda pode gravar um arquivo que sua tarefa não cita.",
          "Tarefas sem arquivos nomeados rodam sem essa checagem."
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
        label: "Antes de instalar",
        anchor: "before-you-install"
      },
      {
        label: "O que é Forge Orchestrator?",
        anchor: "what-is-forge-orchestrator"
      },
      {
        label: "Como obter",
        anchor: "get-it"
      },
      {
        label: "Como configurar o Forge Orchestrator",
        anchor: "setup"
      },
      {
        label: "O que ele coordena",
        anchor: "how-it-works"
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
        label: "Fluxo de dados e segurança",
        anchor: "data-and-security"
      },
      {
        label: "Para quem serve",
        anchor: "who-should-use"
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
        id: "tldr",
        title: "Pontos principais",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "O Forge Orchestrator é um único binário em Rust que guarda tarefas, decisões e bloqueios de vários agentes em uma pasta `.forge`."
          },
          {
            type: "plain-terms",
            text: "É como uma lista de tarefas compartilhada com anotações, que suas ferramentas de IA leem e atualizam."
          }
        ],
        items: [
          "Um quadro de tarefas e base de conhecimento para Claude Code, Codex CLI e Antigravity CLI.",
          "Versão mais recente: [1.11.0](https://github.com/nxtg-ai/forge-orchestrator/releases/tag/v1.11.0), publicada em 1º de janeiro de 2027.",
          "Licença: Apache-2.0 a partir da versão 1.8.2; as versões 1.4.2 a 1.8.1 continuam sob FSL-1.1-ALv2.",
          "Autor: NXTG.AI LLC, que se descreve como empresa de um único fundador nos Estados Unidos; o projeto se declara alfa."
        ],
        callouts: [
          {
            type: "note",
            text: "A PromptQuorum não testou o Forge Orchestrator na prática. Esta análise se baseia no README, no código, nas notas de versão, nos avisos de segurança e nas políticas."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar o Forge Orchestrator",
        content: "**Instale a versão atual e leia o que o instalador altera antes de usá-lo em um repositório importante.**",
        items: [
          "Segurança: quatro avisos afetam versões anteriores e foram corrigidos até a 1.8.9, entre eles um [problema com arquivos de projeto](https://github.com/nxtg-ai/forge-orchestrator/security/advisories/GHSA-hrcf-mhp6-3cc4) e um de [`.env`](https://github.com/nxtg-ai/forge-orchestrator/security/advisories/GHSA-p6pq-2688-r6g4), ambos de gravidade alta. Use a versão atual.",
          "O que a instalação de uma linha faz: acrescenta uma linha PATH aos perfis do shell e, se a CLI `claude` existir, adiciona o marketplace nxtg-forge e seu plugin ao Claude Code. `FORGE_NO_MODIFY_PATH=1` e `FORGE_NO_CLAUDE_PLUGIN=1` desligam isso.",
          "Bloqueios: segundo o [README](https://github.com/nxtg-ai/forge-orchestrator#how-file-locking-works), um bloqueio regula o início, não a edição; ele não impede que uma ferramenta grave um arquivo que a tarefa não cita.",
          "Padrão a conferir: o [código](https://github.com/nxtg-ai/forge-orchestrator/blob/main/src/core/state.rs) ativa um commit automático do git após cada tarefa concluída.",
          "Permissões: os agentes vêm em `safe`; `yolo` deixa agir sem perguntar.",
          "Alternativas: [Emdash](/pt/power-local-llm/emdash-review), [Codeg](/pt/power-local-llm/codeg-review) e [CloudCLI](/pt/power-local-llm/cloud-cli-review) oferecem um ambiente gráfico para agentes de código."
        ],
        note: "Consultado em 1º de janeiro de 2027."
      },
      overview: {
        id: "what-is-forge-orchestrator",
        title: "O que é Forge Orchestrator?",
        content: [
          "**O orquestrador resolve um problema: várias ferramentas de IA editam o mesmo repositório sem compartilhar nada.** Ele divide uma especificação em tarefas com dependências, anota quem está com quais arquivos e guarda decisões para sessões futuras.",
          "O Claude Code se conecta por MCP, enquanto Codex CLI e Antigravity CLI (`agy`) executam tarefas. Um plugin complementar e o painel web Forge UI são lançados à parte."
        ]
      },
      getIt: {
        id: "get-it",
        itemHeadings: true,
        title: "Como obter",
        content: [
          "**A instalação é feita pelo terminal; os binários ficam anexados às versões no GitHub.**"
        ],
        columns: [
          "Opção",
          "Como obter"
        ],
        rows: [
          {
            "Opção": "Script de instalação (macOS, Linux)",
            "Como obter": "`curl -fsSL https://forge.nxtg.ai/install.sh | sh`"
          },
          {
            "Opção": "Homebrew",
            "Como obter": "`brew tap nxtg-ai/tap && brew install forge`"
          },
          {
            "Opção": "Cargo",
            "Como obter": "`cargo install forge-orchestrator --locked`"
          },
          {
            "Opção": "Download manual",
            "Como obter": "[Arquivos das versões](https://github.com/nxtg-ai/forge-orchestrator/releases) para Linux, macOS e Windows"
          },
          {
            "Opção": "Site",
            "Como obter": "[forge.nxtg.ai](https://forge.nxtg.ai)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[nxtg-ai/forge-orchestrator](https://github.com/nxtg-ai/forge-orchestrator), Apache-2.0"
          },
          {
            "Opção": "Política de privacidade",
            "Como obter": "[Privacidade da NXTG.AI](https://nxtg.ai/legal/privacy-policy)"
          }
        ],
        note: "Há um pacote para Windows, mas a página do produto diz que o Windows nativo ainda não é suportado e indica o WSL."
      },
      setup: {
        id: "setup",
        title: "Como configurar o Forge Orchestrator",
        content: [
          "**Instale o binário no macOS ou Linux e rode `forge init` no repositório.** A ordem segue o [README](https://github.com/nxtg-ai/forge-orchestrator#readme)."
        ],
        numberedItems: [
          "Instale com `curl -fsSL https://forge.nxtg.ai/install.sh | sh`, ou via Homebrew ou Cargo. Leia o script antes e defina as duas variáveis acima se não quiser mudanças no shell ou no Claude Code.",
          "No projeto, rode `forge init` para criar a pasta `.forge`.",
          "Escolha o cérebro de planejamento: `forge config brain rule-based` (grátis) ou `forge config brain openai` (exige chave de API).",
          "Escreva um `SPEC.md`; uma linha como `Files: src/a.rs` sob um título nomeia os arquivos da tarefa.",
          "Rode `forge plan --generate` e depois `forge status`.",
          "Para o Codex CLI, registre o servidor MCP com `codex mcp add forge -- forge mcp`."
        ]
      },
      howItWorks: {
        id: "how-it-works",
        itemHeadings: true,
        title: "O que ele coordena",
        content: [
          "**O estado fica em arquivos do projeto; não há daemon nem banco de dados.**"
        ],
        columns: [
          "Tema",
          "O que dizem as fontes"
        ],
        rows: [
          {
            Tema: "Planejamento",
            "O que dizem as fontes": "Cria tarefas com dependências a partir de uma especificação ou do README"
          },
          {
            Tema: "Motor de planejamento",
            "O que dizem as fontes": "Por regras (grátis) ou OpenAI (exige chave de API)"
          },
          {
            Tema: "Detecção de desvios",
            "O que dizem as fontes": "Compara as tarefas concluídas com a especificação pelas palavras; o cérebro OpenAI é opcional"
          },
          {
            Tema: "Base de conhecimento",
            "O que dizem as fontes": "Salva decisões em `.forge/knowledge/`"
          },
          {
            Tema: "Servidor MCP",
            "O que dizem as fontes": "12 ferramentas via stdio"
          },
          {
            Tema: "Painel",
            "O que dizem as fontes": "Visão no terminal de agentes, tarefas e bloqueios"
          }
        ],
        note: "Segundo o README, um único binário sem dependências de execução; não há requisitos de hardware informados."
      },
      usage: {
        id: "usage",
        title: "Exemplos de uso",
        content: [
          "**Os comandos do dia a dia cobrem planejar, acompanhar e executar.**"
        ],
        items: [
          "`forge task files T-001 src/a.rs` nomeia os arquivos de uma tarefa existente.",
          "`forge dashboard` abre a visão no terminal com tarefas e bloqueios; `--pty` adiciona painéis de agentes.",
          "`forge run` executa tarefas sem interface; antes, rode `forge allow` em um projeto que você revisou.",
          "Após acrescentar títulos ao `SPEC.md`, rode de novo `forge plan --generate`; só o novo é adicionado."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        content: [
          "**A maioria vem dos padrões e das atualizações.**"
        ],
        items: [
          "Deixar tarefas sem arquivos nomeados: rodam sem checagem.",
          "Tratar o bloqueio como proteção de escrita: ele só define quando a tarefa começa.",
          "Misturar versões: até a 1.8.9 elas não conhecem o bloqueio atual, então atualize todas as cópias.",
          "Usar vários computadores no mesmo projeto em unidade de rede: segundo o README, um de cada vez.",
          "Scripts que esperam código 0: desde a 1.9.0, tarefa que falha ou trava retorna 1, e tarefa deixada a outro, 3."
        ]
      },
      dataAndSecurity: {
        id: "data-and-security",
        title: "Fluxo de dados e segurança",
        content: [
          "**A [política de privacidade](https://nxtg.ai/legal/privacy-policy) afirma que o orquestrador roda na sua máquina sem chamadas de rede, telemetria ou coleta de dados.** O README também descreve um motor OpenAI opcional, que por natureza envia requisições à OpenAI, e os agentes de código enviam seu código aos próprios provedores, conforme os termos deles.",
          "O Forge entrega as tarefas aos agentes com as permissões de `.forge/state.json`. Desde a 1.8.9 ele pergunta uma vez por projeto antes de rodar tarefas ou checagens."
        ],
        callouts: [
          {
            type: "note",
            text: "As afirmações sobre dados são do autor."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quem serve",
        items: [
          "**Desenvolvedores que já alternam entre vários agentes de código** no mesmo repositório.",
          "**Equipes que querem um registro de tarefas e decisões** junto do código.",
          "**Usuários de terminal** à vontade com software alfa e versões fixadas."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Alternativas",
        columns: [
          "Ferramenta",
          "Plataformas",
          "Preço / licença",
          "Principal diferença"
        ],
        rows: [
          {
            Ferramenta: "[Emdash](/pt/power-local-llm/emdash-review)",
            Plataformas: "Mac, Windows, Linux",
            "Preço / licença": "Grátis / Apache-2.0",
            "Principal diferença": "App de desktop que roda agentes em paralelo em worktrees do git"
          },
          {
            Ferramenta: "[Codeg](/pt/power-local-llm/codeg-review)",
            Plataformas: "Desktop, servidor, Docker",
            "Preço / licença": "Grátis / Apache-2.0",
            "Principal diferença": "Ambiente para vários agentes de código juntos"
          },
          {
            Ferramenta: "[CloudCLI](/pt/power-local-llm/cloud-cli-review)",
            Plataformas: "Web e desktop",
            "Preço / licença": "Freemium / AGPL-3.0",
            "Principal diferença": "Interface gráfica para agentes, com hospedagem paga"
          }
        ],
        note: "Confira licenças e plataformas atuais nas páginas de cada projeto."
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "Com quais ferramentas de IA ele funciona?",
            a: "O README cita Claude Code, Codex CLI e Antigravity CLI (`agy`). O Codex também pode registrar o servidor MCP."
          },
          {
            q: "Preciso de chave de API?",
            a: "Para o motor por regras, não. O motor OpenAI exige uma, e cada agente de código usa o próprio acesso."
          },
          {
            q: "Qual a diferença entre o orquestrador e o plugin?",
            a: "O orquestrador guarda o estado compartilhado. O plugin adiciona comandos, skills e proteções dentro do Claude Code."
          },
          {
            q: "Como remover?",
            a: "O binário tem o comando `forge uninstall`, que também pode apagar os dados do projeto."
          },
          {
            q: "Dois agentes podem trabalhar no mesmo arquivo ao mesmo tempo?",
            a: "Não pelo início de tarefas: desde a 1.9.0 uma tarefa não começa enquanto outra em execução segurar um de seus arquivos. O bloqueio não impede que uma ferramenta grave um arquivo não citado."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: "O Forge Orchestrator é um caminho de código aberto, com lançamentos ativos, para que vários agentes de código não trabalhem às cegas; o README explica o que os bloqueios cobrem. Faça commits pequenos, revise as permissões e fique na versão atual. Para isolamento rígido, use worktrees ou branches separados."
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[Forge product page](https://forge.nxtg.ai): página do produto: fase, licença e plataformas, consultado em 1º de janeiro de 2027.",
          "[forge-orchestrator repository](https://github.com/nxtg-ai/forge-orchestrator): repositório e README: instalação, recursos e bloqueios, consultado em 1º de janeiro de 2027.",
          "[Release v1.11.0](https://github.com/nxtg-ai/forge-orchestrator/releases/tag/v1.11.0): versão 1.11.0, consultado em 1º de janeiro de 2027.",
          "[Security advisories](https://github.com/nxtg-ai/forge-orchestrator/security/advisories): avisos de segurança, consultado em 1º de janeiro de 2027.",
          "[state.rs](https://github.com/nxtg-ai/forge-orchestrator/blob/main/src/core/state.rs): padrões de commit e permissões, consultado em 1º de janeiro de 2027.",
          "[NXTG.AI privacy policy](https://nxtg.ai/legal/privacy-policy): declarações do autor sobre dados, consultado em 1º de janeiro de 2027.",
          "[Homebrew tap](https://github.com/nxtg-ai/homebrew-tap): instalação via Homebrew, consultado em 25 de dezembro de 2026."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leitura relacionada",
        items: [
          "[Análise do Emdash](/pt/power-local-llm/emdash-review): agentes em paralelo em worktrees do git.",
          "[Análise do Codeg](/pt/power-local-llm/codeg-review): um ambiente para vários agentes.",
          "[Análise do CloudCLI](/pt/power-local-llm/cloud-cli-review): uma interface web e desktop para agentes de terminal.",
          "[Diretório de software LLM local](/pt/directory): o catálogo completo de ferramentas de IA local."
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
    theme: "Coding Assistants",
    title: "Forge Orchestratorレビュー：Claude CodeとCodexで共有するタスクボード",
    seoTitle: "Forge Orchestratorレビュー：タスク共有",
    intro: "[Forge Orchestrator](https://forge.nxtg.ai)はNXTG.AIによる無料でオープンソースのRust製コマンドラインツールです。同じリポジトリで働くコーディングエージェントに、共有タスクボード、ファイルロック、知識の記録を提供します。このレビューでは導入、ロック、安全性、データの流れ、代替候補を扱います。",
    metaDescription: "Forge OrchestratorはClaude Code、Codex CLI、Antigravityにタスクボード、ファイルロック、知識の記録を共有させる無料のApache-2.0ツール。導入手順。",
    twitterDescription: "Forge Orchestratorレビュー：Claude Code、Codex CLI、Antigravityでタスクと知識を共有する無料のRust製ツール。",
    audience: "Claude CodeをCodex CLIやAntigravity CLIと併用し、調整レイヤーが何を保証し、何を保証しないかを知りたい開発者向けです。",
    readTime: "6分で読める",
    educationalLevel: "Advanced",
    affiliateDisclosure: false,
    primaryTerm: "forge orchestrator レビュー",
    targetKeywords: [
      "forge orchestrator レビュー",
      "nxtg forge orchestrator",
      "forge mcpサーバー",
      "マルチエージェント ファイルロック",
      "claude code codex 連携",
      "forge インストール"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Forge Orchestratorは、Claude Code、Codex CLI、Antigravity CLIに、リポジトリ内の共有タスクボード、ファイルロック、知識の記録を与える、Apache-2.0の無料の単一Rustバイナリです。** アルファ段階で、調整されるエージェントはそれぞれ独自のモデルアカウントを持つ別製品です。",
    quickAnswerTop: {
      ja: {
        question: "Forge Orchestratorはコーディングエージェントに何をもたらしますか？",
        answer: "`.forge` フォルダーにタスク、ファイル、決定の共有記録を持たせます。実行中の別タスクがファイルを保持している間は、そのファイルを使うタスクは開始しません。",
        bullets: [
          "最新リリース：1.11.0（2027年1月1日公開）。",
          "ロックは開始を制御するもので編集は防ぎません。READMEによると、タスクが指定していないファイルへの書き込みは可能です。",
          "ファイルを指定しないタスクはこの確認なしで実行されます。"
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
        label: "インストール前に",
        anchor: "before-you-install"
      },
      {
        label: "Forge Orchestratorとは",
        anchor: "what-is-forge-orchestrator"
      },
      {
        label: "入手方法",
        anchor: "get-it"
      },
      {
        label: "Forge Orchestratorの導入手順",
        anchor: "setup"
      },
      {
        label: "調整する内容",
        anchor: "how-it-works"
      },
      {
        label: "使い方の例",
        anchor: "usage"
      },
      {
        label: "よくあるつまずき",
        anchor: "common-mistakes"
      },
      {
        label: "データの流れと安全性",
        anchor: "data-and-security"
      },
      {
        label: "向いている人",
        anchor: "who-should-use"
      },
      {
        label: "代替ツールとの比較",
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
            text: "Forge Orchestratorは、複数のコーディングエージェントのタスク、決定事項、ロックを`.forge`フォルダーで管理するRust製の単一バイナリです。"
          },
          {
            type: "plain-terms",
            text: "AIツールが読み書きする、メモ付きの共有ToDoリストのようなものです。"
          }
        ],
        items: [
          "Claude Code、Codex CLI、Antigravity CLIで使える共有タスクボードと知識の記録。",
          "最新リリース：[1.11.0](https://github.com/nxtg-ai/forge-orchestrator/releases/tag/v1.11.0)（2027年1月1日公開）。",
          "ライセンス：バージョン1.8.2以降はApache-2.0。1.4.2〜1.8.1はFSL-1.1-ALv2のままです。",
          "開発元：NXTG.AI LLC。米国拠点の創業者1人の会社と自称しています。プロジェクトはアルファ段階です。"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorumはForge Orchestratorを実機で試していません。本レビューはREADME、ソースコード、リリースノート、セキュリティアドバイザリ、各ポリシーに基づきます。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Forge Orchestratorをインストールする前に",
        content: "**最新版を入れ、大事なリポジトリで使う前にインストーラーが何を変えるかを読んでください。**",
        items: [
          "セキュリティ：4件のアドバイザリが旧版を対象としており、いずれも1.8.9までに修正されています。[プロジェクトファイルの問題](https://github.com/nxtg-ai/forge-orchestrator/security/advisories/GHSA-hrcf-mhp6-3cc4)と[`.env`の問題](https://github.com/nxtg-ai/forge-orchestrator/security/advisories/GHSA-p6pq-2688-r6g4)は深刻度「高」です。最新版を使ってください。",
          "ワンライナーの動作：シェルのプロファイルにPATHの行を追加し、`claude` CLIがあればClaude Codeにnxtg-forgeマーケットプレイスと付属プラグインを追加します。`FORGE_NO_MODIFY_PATH=1` と `FORGE_NO_CLAUDE_PLUGIN=1` で無効にできます。",
          "ファイルロック：[README](https://github.com/nxtg-ai/forge-orchestrator#how-file-locking-works)によると、ロックは開始を制御するもので編集は制御せず、タスクが指定していないファイルへの書き込みは防ぎません。",
          "確認したい既定値：[ソース](https://github.com/nxtg-ai/forge-orchestrator/blob/main/src/core/state.rs)では、タスク完了ごとのgit自動コミットが有効です。",
          "権限：エージェントの既定は `safe` で、`yolo` は確認なしの実行を許します。",
          "代替：[Emdash](/ja/power-local-llm/emdash-review)、[Codeg](/ja/power-local-llm/codeg-review)、[CloudCLI](/ja/power-local-llm/cloud-cli-review)はコーディングエージェント用のGUI環境を提供します。"
        ],
        note: "2027年1月1日に確認。"
      },
      overview: {
        id: "what-is-forge-orchestrator",
        title: "Forge Orchestratorとは",
        content: [
          "**目的は1つで、複数のAIツールが状態を共有せずに同じリポジトリを編集する問題の解消です。** 仕様書を依存関係のあるタスクに分け、誰がどのファイルを担当しているかを記録し、決定事項を次のセッションに残します。",
          "Claude CodeはMCPで接続し、Codex CLIとAntigravity CLI（`agy`）はタスクを実行します。補助プラグインとブラウザー版のForge UIは別々に公開されています。"
        ]
      },
      getIt: {
        id: "get-it",
        itemHeadings: true,
        title: "入手方法",
        content: [
          "**インストールはターミナルで行います。バイナリはGitHubのリリースに添付されています。**"
        ],
        columns: [
          "項目",
          "入手方法"
        ],
        rows: [
          {
            "項目": "インストールスクリプト（macOS、Linux）",
            "入手方法": "`curl -fsSL https://forge.nxtg.ai/install.sh | sh`"
          },
          {
            "項目": "Homebrew",
            "入手方法": "`brew tap nxtg-ai/tap && brew install forge`"
          },
          {
            "項目": "Cargo",
            "入手方法": "`cargo install forge-orchestrator --locked`"
          },
          {
            "項目": "手動ダウンロード",
            "入手方法": "Linux、macOS、Windows向けの[リリースファイル](https://github.com/nxtg-ai/forge-orchestrator/releases)"
          },
          {
            "項目": "公式サイト",
            "入手方法": "[forge.nxtg.ai](https://forge.nxtg.ai)"
          },
          {
            "項目": "ソースコード",
            "入手方法": "[nxtg-ai/forge-orchestrator](https://github.com/nxtg-ai/forge-orchestrator)、Apache-2.0"
          },
          {
            "項目": "プライバシーポリシー",
            "入手方法": "[NXTG.AIのポリシー](https://nxtg.ai/legal/privacy-policy)"
          }
        ],
        note: "Windows用アーカイブは公開されていますが、製品ページはネイティブWindowsは未対応としてWSLを案内しています。"
      },
      setup: {
        id: "setup",
        title: "Forge Orchestratorの導入手順",
        content: [
          "**macOSかLinuxにバイナリを入れ、リポジトリで `forge init` を実行します。** 順序は[README](https://github.com/nxtg-ai/forge-orchestrator#readme)に沿っています。"
        ],
        numberedItems: [
          "`curl -fsSL https://forge.nxtg.ai/install.sh | sh` で導入するか、HomebrewやCargoを使います。先にスクリプトを読み、シェルやClaude Codeを変えたくない場合は上の2つの変数を設定します。",
          "プロジェクトで `forge init` を実行して `.forge` フォルダーを作ります。",
          "計画用ブレインを選びます。`forge config brain rule-based`（無料）か `forge config brain openai`（APIキーが必要）です。",
          "`SPEC.md` を書きます。見出しの下に `Files: src/a.rs` の行を置くと、そのタスクのファイルになります。",
          "`forge plan --generate`、続けて `forge status` を実行します。",
          "Codex CLIでは `codex mcp add forge -- forge mcp` でMCPサーバーを登録します。"
        ]
      },
      howItWorks: {
        id: "how-it-works",
        itemHeadings: true,
        title: "調整する内容",
        content: [
          "**状態はプロジェクト内のファイルに保存され、常駐プロセスもデータベースもありません。**"
        ],
        columns: [
          "項目",
          "情報源の記載"
        ],
        rows: [
          {
            "項目": "タスク計画",
            "情報源の記載": "仕様書やREADMEから依存関係付きのタスク一覧を作成"
          },
          {
            "項目": "計画エンジン",
            "情報源の記載": "ルールベース（無料）またはOpenAI（APIキーが必要）"
          },
          {
            "項目": "逸脱検出",
            "情報源の記載": "完了タスクと仕様を語句で照合。OpenAIブレインは任意"
          },
          {
            "項目": "ナレッジ保存",
            "情報源の記載": "決定事項を`.forge/knowledge/`に保存"
          },
          {
            "項目": "MCPサーバー",
            "情報源の記載": "stdioで12個のツール"
          },
          {
            "項目": "ダッシュボード",
            "情報源の記載": "エージェント、タスク、ロックを表示する端末画面"
          }
        ],
        note: "READMEによると実行時の依存がない単一バイナリです。ハードウェア要件は示されていません。"
      },
      usage: {
        id: "usage",
        title: "使い方の例",
        content: [
          "**日常のコマンドで計画、監視、実行ができます。**"
        ],
        items: [
          "`forge task files T-001 src/a.rs` で既存タスクのファイルを指定します。",
          "`forge dashboard` はタスクとロック状態を端末に表示し、`--pty` でエージェント画面を追加します。",
          "`forge run` は画面なしでタスクを実行します。内容を確認したプロジェクトで先に `forge allow` を実行します。",
          "`SPEC.md` に見出しを足したら `forge plan --generate` を再実行すると、新しい分だけ追加されます。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくあるつまずき",
        content: [
          "**多くは既定値とアップグレードに起因します。**"
        ],
        items: [
          "ファイルを指定しないタスクのままにする：確認なしで実行されます。",
          "ロックを書き込み保護と考える：タスクの開始時期を制御するだけです。",
          "版を混在させる：1.8.9以前は現在のロック処理を認識しないため、すべてのコピーを更新します。",
          "ネットワークドライブ上の同じプロジェクトを複数台で使う：READMEは1台ずつ使うよう案内しています。",
          "終了コード0を前提にしたスクリプト：1.9.0以降、失敗や開始できないタスクは1、他に任せたタスクは3を返します。"
        ]
      },
      dataAndSecurity: {
        id: "data-and-security",
        title: "データの流れと安全性",
        content: [
          "**[プライバシーポリシー](https://nxtg.ai/legal/privacy-policy)は、本ツールは手元のマシンで動き、ネットワーク通信、テレメトリ、データ収集はないとしています。** 一方READMEには任意のOpenAIエンジンがあり、その性質上OpenAIへリクエストを送ります。コーディングエージェントも各社の規約に従ってコードを提供元へ送ります。",
          "Forgeは `.forge/state.json` の権限でタスクをエージェントに渡します。1.8.9以降は、そのプロジェクトのタスクや検査を実行する前に、プロジェクトごとに一度確認します。"
        ],
        callouts: [
          {
            type: "note",
            text: "データの扱いに関する記述は開発元の説明です。"
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "向いている人",
        items: [
          "**すでに複数のコーディングエージェントを併用**している開発者。",
          "**タスク履歴と決定メモをコードのそばに残したい**チーム。",
          "**アルファ版とバージョン固定に慣れた**ターミナル利用者。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "代替ツールとの比較",
        columns: [
          "ツール",
          "対応環境",
          "価格・ライセンス",
          "主な違い"
        ],
        rows: [
          {
            "ツール": "[Emdash](/ja/power-local-llm/emdash-review)",
            "対応環境": "Mac、Windows、Linux",
            "価格・ライセンス": "無料／Apache-2.0",
            "主な違い": "git worktreeでエージェントCLIを並列実行するデスクトップアプリ"
          },
          {
            "ツール": "[Codeg](/ja/power-local-llm/codeg-review)",
            "対応環境": "デスクトップ、サーバー、Docker",
            "価格・ライセンス": "無料／Apache-2.0",
            "主な違い": "複数のコーディングエージェントをまとめて使う作業環境"
          },
          {
            "ツール": "[CloudCLI](/ja/power-local-llm/cloud-cli-review)",
            "対応環境": "Webとデスクトップ",
            "価格・ライセンス": "フリーミアム／AGPL-3.0",
            "主な違い": "エージェントCLIのGUI。有料ホスティングあり"
          }
        ],
        note: "各ツールの最新のライセンスと対応環境は公式ページで確認してください。"
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "どのAIツールに対応していますか？",
            a: "READMEはClaude Code、Codex CLI、Antigravity CLI（`agy`）を挙げています。CodexはMCPサーバーの登録もできます。"
          },
          {
            q: "APIキーは必要ですか？",
            a: "ルールベースの計画には不要です。OpenAIエンジンにはキーが必要で、各エージェントにもそれぞれの契約が要ります。"
          },
          {
            q: "本体とプラグインの違いは？",
            a: "本体は共有状態を管理します。プラグインはClaude Code内にコマンド、スキル、保護フックを追加します。"
          },
          {
            q: "削除するには？",
            a: "`forge uninstall`コマンドがあり、必要に応じてプロジェクトのデータも削除できます。"
          },
          {
            q: "2つのエージェントが同じファイルを同時に扱えますか？",
            a: "タスクの開始を通じてはできません。1.9.0以降、実行中の別タスクがファイルを保持している間は開始しません。ただしロックは、指定していないファイルへの書き込みを防ぎません。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "結論",
        content: "Forge Orchestratorは、複数のコーディングエージェントが互いを知らずに作業するのを防ぐ、活発にリリースされているオープンソースの手段です。READMEはロックの範囲を説明しています。コミットは小さくし、権限を確認し、最新版を使ってください。厳密に分離するならgitのworktreeやブランチを分けます。"
      },
      sources: {
        id: "sources",
        title: "出典",
        items: [
          "[Forge product page](https://forge.nxtg.ai): 製品ページ：開発段階、ライセンス、対応環境, 2027年1月1日に確認。",
          "[forge-orchestrator repository](https://github.com/nxtg-ai/forge-orchestrator): リポジトリとREADME：導入、機能、ファイルロック, 2027年1月1日に確認。",
          "[Release v1.11.0](https://github.com/nxtg-ai/forge-orchestrator/releases/tag/v1.11.0): リリース1.11.0, 2027年1月1日に確認。",
          "[Security advisories](https://github.com/nxtg-ai/forge-orchestrator/security/advisories): セキュリティアドバイザリ, 2027年1月1日に確認。",
          "[state.rs](https://github.com/nxtg-ai/forge-orchestrator/blob/main/src/core/state.rs): コミットと権限の既定値, 2027年1月1日に確認。",
          "[NXTG.AI privacy policy](https://nxtg.ai/legal/privacy-policy): データの扱いに関する開発元の説明, 2027年1月1日に確認。",
          "[Homebrew tap](https://github.com/nxtg-ai/homebrew-tap): Homebrewでの導入, 2026年12月25日に確認."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[Emdashレビュー](/ja/power-local-llm/emdash-review): git worktreeでのエージェント並列作業。",
          "[Codegレビュー](/ja/power-local-llm/codeg-review): 複数エージェント用の作業環境。",
          "[CloudCLIレビュー](/ja/power-local-llm/cloud-cli-review): エージェントCLI向けのWeb・デスクトップ画面。",
          "[ローカルLLMソフトウェア一覧](/ja/directory): ローカルAIツールの総合カタログ."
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
    theme: "Coding Assistants",
    title: "Forge Orchestrator 评测：Claude Code 与 Codex 共用一块任务板",
    seoTitle: "Forge Orchestrator 评测：任务协同",
    intro: "[Forge Orchestrator](https://forge.nxtg.ai) 是 NXTG.AI 开发的免费开源 Rust 命令行工具。它为同一仓库中的编程智能体提供共享任务板、文件锁和知识库。本评测介绍安装、文件锁、安全、数据流向和同类工具。",
    metaDescription: "Forge Orchestrator 让 Claude Code、Codex CLI 和 Antigravity 共用任务板、文件锁和项目知识库。免费、Apache-2.0。含安装步骤。",
    twitterDescription: "Forge Orchestrator 评测：Claude Code、Codex CLI 和 Antigravity 共享任务与知识的免费 Rust 工具。",
    audience: "同时使用 Claude Code 与 Codex CLI 或 Antigravity CLI、想了解协调层能保证什么和不能保证什么的开发者。",
    readTime: "阅读约6分钟",
    educationalLevel: "Advanced",
    affiliateDisclosure: false,
    primaryTerm: "forge orchestrator 评测",
    targetKeywords: [
      "forge orchestrator 评测",
      "nxtg forge orchestrator",
      "forge mcp 服务器",
      "多智能体 文件锁",
      "claude code codex 编排",
      "forge 安装"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Forge Orchestrator 让 Claude Code、Codex CLI 和 Antigravity CLI 在你的仓库里共用任务板、文件锁和知识库，它是单个免费的 Rust 程序，采用 Apache-2.0。** 目前处于 alpha 阶段，被协调的智能体是各自使用模型账户的独立产品。",
    quickAnswerTop: {
      zh: {
        question: "Forge Orchestrator 能为你的编程智能体做什么？",
        answer: "它在 `.forge` 文件夹中为它们保存任务、文件和决策的共享记录：当另一个运行中的任务占用某个文件时，需要该文件的任务不会启动。",
        bullets: [
          "最新版本：1.11.0，发布于 2027年1月1日。",
          "锁控制任务启动而非编辑：据 README，工具仍可写入其任务未列出的文件。",
          "未列出文件的任务不做这项检查。"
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
        label: "安装前须知",
        anchor: "before-you-install"
      },
      {
        label: "Forge Orchestrator 是什么",
        anchor: "what-is-forge-orchestrator"
      },
      {
        label: "获取方式",
        anchor: "get-it"
      },
      {
        label: "如何安装并设置 Forge Orchestrator",
        anchor: "setup"
      },
      {
        label: "协调哪些内容",
        anchor: "how-it-works"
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
        label: "数据流向与安全",
        anchor: "data-and-security"
      },
      {
        label: "适合谁",
        anchor: "who-should-use"
      },
      {
        label: "替代方案对比",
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
            text: "Forge Orchestrator 是一个 Rust 单文件程序，把多个编程智能体的任务、决策和锁记录保存在 `.forge` 文件夹中。"
          },
          {
            type: "plain-terms",
            text: "它像一份带备注的共享待办清单，供你的 AI 工具读取和更新。"
          }
        ],
        items: [
          "为 Claude Code、Codex CLI 和 Antigravity CLI 提供共享任务板和知识库。",
          "最新版本：[1.11.0](https://github.com/nxtg-ai/forge-orchestrator/releases/tag/v1.11.0)，发布于 2027年1月1日。",
          "许可证：1.8.2 起为 Apache-2.0；1.4.2 至 1.8.1 版本仍为 FSL-1.1-ALv2。",
          "开发方：NXTG.AI LLC，自称位于美国的单一创始人公司；项目自称处于 alpha。"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum 未对 Forge Orchestrator 进行实测。本评测依据 README、源代码、发布说明、安全公告和相关政策。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "安装 Forge Orchestrator 之前",
        content: "**请安装当前版本，并在重要仓库中使用前先了解安装脚本会改动什么。**",
        items: [
          "安全：有四条安全公告针对旧版本，均已在 1.8.9 及之前修复，其中[项目文件问题](https://github.com/nxtg-ai/forge-orchestrator/security/advisories/GHSA-hrcf-mhp6-3cc4)和 [`.env` 问题](https://github.com/nxtg-ai/forge-orchestrator/security/advisories/GHSA-p6pq-2688-r6g4)评级为高危。请使用当前版本。",
          "一行安装脚本会做什么：在 shell 配置文件中添加 PATH 行；若存在 `claude` CLI，还会向 Claude Code 添加 nxtg-forge 市场及配套插件。可用 `FORGE_NO_MODIFY_PATH=1` 和 `FORGE_NO_CLAUDE_PLUGIN=1` 关闭。",
          "文件锁：据 [README](https://github.com/nxtg-ai/forge-orchestrator#how-file-locking-works)，锁控制启动而非编辑，不会阻止工具写入其任务未列出的文件。",
          "需检查的默认值：[源代码](https://github.com/nxtg-ai/forge-orchestrator/blob/main/src/core/state.rs)启用了每完成一个任务自动 git commit。",
          "权限：智能体默认为 `safe`；`yolo` 允许不经询问直接操作。",
          "替代工具：[Emdash](/zh/power-local-llm/emdash-review)、[Codeg](/zh/power-local-llm/codeg-review)、[CloudCLI](/zh/power-local-llm/cloud-cli-review) 提供运行编程智能体的图形界面。"
        ],
        note: "查阅日期：2027年1月1日。"
      },
      overview: {
        id: "what-is-forge-orchestrator",
        title: "Forge Orchestrator 是什么",
        content: [
          "**它要解决的问题是：多个 AI 编程工具在没有共享状态的情况下修改同一仓库。** 它把需求文档拆成带依赖关系的任务，记录谁占用哪些文件，并为之后的会话保存决策。",
          "Claude Code 通过 MCP 连接，Codex CLI 和 Antigravity CLI（`agy`）负责执行任务。配套插件和浏览器面板 Forge UI 单独发布。"
        ]
      },
      getIt: {
        id: "get-it",
        itemHeadings: true,
        title: "获取方式",
        content: [
          "**需在终端中安装，二进制文件附在 GitHub 版本发布页。**"
        ],
        columns: [
          "选项",
          "获取方式"
        ],
        rows: [
          {
            "选项": "安装脚本（macOS、Linux）",
            "获取方式": "`curl -fsSL https://forge.nxtg.ai/install.sh | sh`"
          },
          {
            "选项": "Homebrew",
            "获取方式": "`brew tap nxtg-ai/tap && brew install forge`"
          },
          {
            "选项": "Cargo",
            "获取方式": "`cargo install forge-orchestrator --locked`"
          },
          {
            "选项": "手动下载",
            "获取方式": "适用于 Linux、macOS 和 Windows 的[发布文件](https://github.com/nxtg-ai/forge-orchestrator/releases)"
          },
          {
            "选项": "官网",
            "获取方式": "[forge.nxtg.ai](https://forge.nxtg.ai)"
          },
          {
            "选项": "源代码",
            "获取方式": "[nxtg-ai/forge-orchestrator](https://github.com/nxtg-ai/forge-orchestrator)，Apache-2.0"
          },
          {
            "选项": "隐私政策",
            "获取方式": "[NXTG.AI 隐私政策](https://nxtg.ai/legal/privacy-policy)"
          }
        ],
        note: "虽然发布了 Windows 压缩包，但产品页面称暂不支持原生 Windows，建议使用 WSL。"
      },
      setup: {
        id: "setup",
        title: "如何安装并设置 Forge Orchestrator",
        content: [
          "**在 macOS 或 Linux 上安装程序，然后在仓库中运行 `forge init`。** 顺序依据 [README](https://github.com/nxtg-ai/forge-orchestrator#readme)。"
        ],
        numberedItems: [
          "运行 `curl -fsSL https://forge.nxtg.ai/install.sh | sh` 安装，或使用 Homebrew、Cargo。请先阅读脚本；若不想改动 shell 或 Claude Code，请设置上述两个变量。",
          "在项目中运行 `forge init` 创建 `.forge` 文件夹。",
          "选择规划大脑：`forge config brain rule-based`（免费）或 `forge config brain openai`（需 API 密钥）。",
          "编写 `SPEC.md`；在标题下加一行 `Files: src/a.rs` 即指定该任务的文件。",
          "运行 `forge plan --generate`，再运行 `forge status`。",
          "Codex CLI 用 `codex mcp add forge -- forge mcp` 注册 MCP 服务器。"
        ]
      },
      howItWorks: {
        id: "how-it-works",
        itemHeadings: true,
        title: "协调哪些内容",
        content: [
          "**状态保存在项目内的文件中，没有常驻进程和数据库。**"
        ],
        columns: [
          "主题",
          "来源的说法"
        ],
        rows: [
          {
            "主题": "任务规划",
            "来源的说法": "根据需求文档或 README 生成带依赖关系的任务列表"
          },
          {
            "主题": "规划引擎",
            "来源的说法": "规则引擎（免费）或 OpenAI（需要 API 密钥）"
          },
          {
            "主题": "偏离检测",
            "来源的说法": "按文字比对已完成任务与需求；OpenAI 大脑为可选"
          },
          {
            "主题": "知识库",
            "来源的说法": "决策保存在 `.forge/knowledge/`"
          },
          {
            "主题": "MCP 服务器",
            "来源的说法": "通过 stdio 提供 12 个工具"
          },
          {
            "主题": "面板",
            "来源的说法": "在终端显示智能体、任务和锁状态"
          }
        ],
        note: "据 README，这是无运行时依赖的单个程序；未说明硬件要求。"
      },
      usage: {
        id: "usage",
        title: "使用示例",
        content: [
          "**常用命令覆盖规划、查看和执行任务。**"
        ],
        items: [
          "`forge task files T-001 src/a.rs` 为已有任务指定文件。",
          "`forge dashboard` 在终端中显示任务和锁状态；`--pty` 增加智能体窗格。",
          "`forge run` 无界面执行任务；请先对查看过的项目运行 `forge allow`。",
          "在 `SPEC.md` 中新增标题后再次运行 `forge plan --generate`，只会添加新内容。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        content: [
          "**多数与默认设置和升级有关。**"
        ],
        items: [
          "任务不列出文件：将不做文件检查直接运行。",
          "把锁当作写保护：它只控制任务何时启动。",
          "混用版本：1.8.9 及更早版本不识别当前的锁定步骤，请更新所有副本。",
          "多台电脑同时使用网络盘上的同一项目：README 要求一次只用一台。",
          "脚本假定退出码为 0：自 1.9.0 起，失败或无法启动返回 1，交给他人的任务返回 3。"
        ]
      },
      dataAndSecurity: {
        id: "data-and-security",
        title: "数据流向与安全",
        content: [
          "**[隐私政策](https://nxtg.ai/legal/privacy-policy)称该工具在你的电脑上运行，没有网络请求、遥测或数据收集。** README 同时介绍了可选的 OpenAI 引擎，它按设计会向 OpenAI 发送请求；编程智能体也会按各自条款把代码发送给其服务商。",
          "Forge 按 `.forge/state.json` 中的权限把任务交给智能体。自 1.8.9 起，在运行某项目的任务或检查前会按项目询问一次。"
        ],
        callouts: [
          {
            type: "note",
            text: "数据处理的说法来自开发方。"
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "适合谁",
        items: [
          "**已经同时使用多个编程智能体**处理同一仓库的开发者。",
          "**希望把任务记录和决策笔记**放在代码旁的团队。",
          "**习惯终端**、能接受 alpha 软件并固定版本的用户。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "替代方案对比",
        columns: [
          "工具",
          "支持平台",
          "价格 / 许可证",
          "主要区别"
        ],
        rows: [
          {
            "工具": "[Emdash](/zh/power-local-llm/emdash-review)",
            "支持平台": "Mac、Windows、Linux",
            "价格 / 许可证": "免费 / Apache-2.0",
            "主要区别": "在 git worktree 中并行运行智能体 CLI 的桌面应用"
          },
          {
            "工具": "[Codeg](/zh/power-local-llm/codeg-review)",
            "支持平台": "桌面、服务器、Docker",
            "价格 / 许可证": "免费 / Apache-2.0",
            "主要区别": "同时运行多个编程智能体的工作区"
          },
          {
            "工具": "[CloudCLI](/zh/power-local-llm/cloud-cli-review)",
            "支持平台": "网页和桌面",
            "价格 / 许可证": "免费增值 / AGPL-3.0",
            "主要区别": "智能体 CLI 的图形界面，另有付费托管"
          }
        ],
        note: "请在各项目自己的页面核对当前许可证和平台。"
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "支持哪些 AI 工具？",
            a: "README 列出 Claude Code、Codex CLI 和 Antigravity CLI（`agy`）。Codex 也可以注册 MCP 服务器。"
          },
          {
            q: "需要 API 密钥吗？",
            a: "规则引擎不需要。OpenAI 引擎需要密钥，各编程智能体也需要各自的访问权限。"
          },
          {
            q: "主程序和插件有什么区别？",
            a: "主程序保存共享状态；插件在 Claude Code 内增加命令、技能和防护钩子。"
          },
          {
            q: "如何卸载？",
            a: "程序提供 `forge uninstall` 命令，也可选择删除项目数据。"
          },
          {
            q: "两个智能体能同时处理同一个文件吗？",
            a: "通过任务启动不行：自 1.9.0 起，当另一个运行中的任务占用某文件时，相关任务不会启动。锁不会阻止工具写入未列出的文件。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: "Forge Orchestrator 是一个持续发布的开源方案，让多个编程智能体不再各自为战，其 README 说明了锁的覆盖范围。请保持提交粒度小、检查权限并使用当前版本。如需严格隔离，请使用独立的 git worktree 或分支。"
      },
      sources: {
        id: "sources",
        title: "来源",
        items: [
          "[Forge product page](https://forge.nxtg.ai): 产品页面：阶段、许可证和平台, 2027年1月1日查阅。",
          "[forge-orchestrator repository](https://github.com/nxtg-ai/forge-orchestrator): 仓库与 README：安装、功能和文件锁, 2027年1月1日查阅。",
          "[Release v1.11.0](https://github.com/nxtg-ai/forge-orchestrator/releases/tag/v1.11.0): 1.11.0 版本, 2027年1月1日查阅。",
          "[Security advisories](https://github.com/nxtg-ai/forge-orchestrator/security/advisories): 安全公告, 2027年1月1日查阅。",
          "[state.rs](https://github.com/nxtg-ai/forge-orchestrator/blob/main/src/core/state.rs): 提交与权限的默认设置, 2027年1月1日查阅。",
          "[NXTG.AI privacy policy](https://nxtg.ai/legal/privacy-policy): 开发方关于数据处理的说明, 2027年1月1日查阅。",
          "[Homebrew tap](https://github.com/nxtg-ai/homebrew-tap): Homebrew 安装, 2026年12月25日查阅."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "延伸阅读",
        items: [
          "[Emdash 评测](/zh/power-local-llm/emdash-review): 在 git worktree 中并行运行智能体。",
          "[Codeg 评测](/zh/power-local-llm/codeg-review): 多智能体工作区。",
          "[CloudCLI 评测](/zh/power-local-llm/cloud-cli-review): 智能体 CLI 的网页和桌面界面。",
          "[本地 LLM 软件目录](/zh/directory): 本地 AI 工具完整目录."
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
    theme: "Coding Assistants",
    title: "مراجعة Forge Orchestrator: لوحة مهام واحدة لـ Claude Code وCodex",
    seoTitle: "مراجعة Forge Orchestrator: مهام مشتركة",
    intro: "[Forge Orchestrator](https://forge.nxtg.ai) أداة سطر أوامر مجانية ومفتوحة المصدر بلغة Rust من NXTG.AI. تمنح وكلاء البرمجة في المستودع نفسه لوحة مهام مشتركة وأقفال ملفات وقاعدة معرفة. تغطي هذه المراجعة الإعداد والأقفال والأمان ومسار البيانات والبدائل.",
    metaDescription: "يمنح Forge Orchestrator أدوات Claude Code وCodex CLI وAntigravity لوحة مهام وأقفال ملفات ومعرفة مشتركة للمشروع. مجاني برخصة Apache-2.0.",
    twitterDescription: "مراجعة Forge Orchestrator: لوحة مهام وقاعدة معرفة مشتركة لـ Claude Code وCodex CLI وAntigravity ببرنامج Rust مجاني.",
    audience: "المطورون الذين يستخدمون Claude Code مع Codex CLI أو Antigravity CLI ويريدون معرفة ما تضمنه طبقة التنسيق وما لا تضمنه.",
    readTime: "6 دقائق للقراءة",
    educationalLevel: "Advanced",
    affiliateDisclosure: false,
    primaryTerm: "مراجعة forge orchestrator",
    targetKeywords: [
      "مراجعة forge orchestrator",
      "nxtg forge orchestrator",
      "خادم forge mcp",
      "أقفال ملفات للوكلاء المتعددين",
      "تنسيق claude code و codex",
      "تثبيت forge"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**يمنح Forge Orchestrator أدوات Claude Code وCodex CLI وAntigravity CLI لوحة مهام مشتركة وأقفال ملفات وقاعدة معرفة داخل مستودعك، ببرنامج Rust واحد مجاني برخصة Apache-2.0.** وهو في مرحلة ألفا، والوكلاء الذين ينسقهم منتجات مستقلة لكل منها حساب نماذج خاص.",
    quickAnswerTop: {
      ar: {
        question: "ماذا يقدّم Forge Orchestrator لوكلاء البرمجة لديك؟",
        answer: "سجلاً مشتركاً للمهام والملفات والقرارات في مجلد `.forge`: لا تبدأ مهمة ما دامت مهمة أخرى قيد التشغيل تحتجز أحد ملفاتها.",
        bullets: [
          "أحدث إصدار: 1.11.0 بتاريخ 1 يناير 2027.",
          "الأقفال تنظّم بدء المهام لا التعديل: فحسب README يمكن لأداة أن تكتب ملفاً لم تذكره مهمتها.",
          "المهام التي لا تحدد ملفات تعمل دون هذا الفحص."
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
        label: "قبل التثبيت",
        anchor: "before-you-install"
      },
      {
        label: "ما هو Forge Orchestrator؟",
        anchor: "what-is-forge-orchestrator"
      },
      {
        label: "طرق الحصول عليه",
        anchor: "get-it"
      },
      {
        label: "كيفية إعداد Forge Orchestrator",
        anchor: "setup"
      },
      {
        label: "ما الذي ينسقه",
        anchor: "how-it-works"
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
        label: "تدفق البيانات والأمان",
        anchor: "data-and-security"
      },
      {
        label: "لمن يناسب",
        anchor: "who-should-use"
      },
      {
        label: "البدائل والمنافسون",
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
            text: "Forge Orchestrator ملف تنفيذي واحد بلغة Rust يحفظ مهام عدة وكلاء برمجة وقراراتهم وأقفالهم في مجلد `.forge`."
          },
          {
            type: "plain-terms",
            text: "يشبه قائمة مهام مشتركة مع ملاحظات تقرؤها أدوات الذكاء الاصطناعي لديك وتحدّثها."
          }
        ],
        items: [
          "لوحة مهام وقاعدة معرفة لـ Claude Code وCodex CLI وAntigravity CLI.",
          "أحدث إصدار: [1.11.0](https://github.com/nxtg-ai/forge-orchestrator/releases/tag/v1.11.0) بتاريخ 1 يناير 2027.",
          "الرخصة: Apache-2.0 اعتباراً من الإصدار 1.8.2؛ والإصدارات 1.4.2 إلى 1.8.1 تبقى برخصة FSL-1.1-ALv2.",
          "المطوّر: NXTG.AI LLC التي تصف نفسها بأنها شركة مؤسس واحد في الولايات المتحدة؛ ويصف المشروع نفسه بأنه ألفا."
        ],
        callouts: [
          {
            type: "note",
            text: "لم تختبر PromptQuorum أداة Forge Orchestrator عملياً. تستند هذه المراجعة إلى README والشيفرة وملاحظات الإصدارات والتنبيهات الأمنية والسياسات."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "قبل تثبيت Forge Orchestrator",
        content: "**ثبّت الإصدار الحالي واقرأ ما يغيّره المثبّت قبل استخدامه في مستودع مهم.**",
        items: [
          "الأمان: أربعة تنبيهات تخص إصدارات أقدم وأُصلحت في 1.8.9 أو قبله، منها [مشكلة ملفات المشروع](https://github.com/nxtg-ai/forge-orchestrator/security/advisories/GHSA-hrcf-mhp6-3cc4) و[مشكلة `.env`](https://github.com/nxtg-ai/forge-orchestrator/security/advisories/GHSA-p6pq-2688-r6g4) وكلتاهما مصنفة عالية الخطورة. استخدم الإصدار الحالي.",
          "ما يفعله التثبيت بسطر واحد: يضيف سطر PATH إلى ملفات إعداد الصدفة، وإن وُجدت أداة `claude` أضاف متجر nxtg-forge وإضافته المرافقة إلى Claude Code. ويوقف ذلك المتغيران `FORGE_NO_MODIFY_PATH=1` و`FORGE_NO_CLAUDE_PLUGIN=1`.",
          "أقفال الملفات: حسب [README](https://github.com/nxtg-ai/forge-orchestrator#how-file-locking-works) ينظم القفل البدء لا التعديل، ولا يمنع أداة من كتابة ملف لم تذكره مهمتها.",
          "إعداد ينبغي فحصه: تفعّل [الشيفرة](https://github.com/nxtg-ai/forge-orchestrator/blob/main/src/core/state.rs) commit تلقائياً في git بعد كل مهمة منجزة.",
          "الصلاحيات: الوكلاء على `safe` افتراضياً، أما `yolo` فيسمح بالتصرف دون سؤال.",
          "البدائل: [Emdash](/ar/power-local-llm/emdash-review) و[Codeg](/ar/power-local-llm/codeg-review) و[CloudCLI](/ar/power-local-llm/cloud-cli-review) تقدم واجهة رسومية لتشغيل وكلاء البرمجة."
        ],
        note: "تمت القراءة في 1 يناير 2027."
      },
      overview: {
        id: "what-is-forge-orchestrator",
        title: "ما هو Forge Orchestrator؟",
        content: [
          "**وُجدت الأداة لحل مشكلة واحدة: عدة أدوات برمجة تعدّل المستودع نفسه دون حالة مشتركة.** فهي تقسم المواصفات إلى مهام مترابطة، وتسجل من يحجز أي ملفات، وتحفظ القرارات للجلسات اللاحقة.",
          "يتصل Claude Code عبر MCP، وينفّذ Codex CLI وAntigravity CLI (`agy`) المهام. وتصدر إضافة مرافقة ولوحة المتصفح Forge UI كلٌّ على حدة."
        ]
      },
      getIt: {
        id: "get-it",
        itemHeadings: true,
        title: "طرق الحصول عليه",
        content: [
          "**يُثبَّت من الطرفية، والملفات التنفيذية مرفقة بإصدارات GitHub.**"
        ],
        columns: [
          "الخيار",
          "طريقة الحصول عليه"
        ],
        rows: [
          {
            "الخيار": "سكربت التثبيت (macOS وLinux)",
            "طريقة الحصول عليه": "`curl -fsSL https://forge.nxtg.ai/install.sh | sh`"
          },
          {
            "الخيار": "Homebrew",
            "طريقة الحصول عليه": "`brew tap nxtg-ai/tap && brew install forge`"
          },
          {
            "الخيار": "Cargo",
            "طريقة الحصول عليه": "`cargo install forge-orchestrator --locked`"
          },
          {
            "الخيار": "تنزيل يدوي",
            "طريقة الحصول عليه": "[ملفات الإصدارات](https://github.com/nxtg-ai/forge-orchestrator/releases) لأنظمة Linux وmacOS وWindows"
          },
          {
            "الخيار": "الموقع",
            "طريقة الحصول عليه": "[forge.nxtg.ai](https://forge.nxtg.ai)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "طريقة الحصول عليه": "[nxtg-ai/forge-orchestrator](https://github.com/nxtg-ai/forge-orchestrator)، Apache-2.0"
          },
          {
            "الخيار": "سياسة الخصوصية",
            "طريقة الحصول عليه": "[خصوصية NXTG.AI](https://nxtg.ai/legal/privacy-policy)"
          }
        ],
        note: "يُنشر أرشيف لنظام Windows، لكن صفحة المنتج تقول إن Windows الأصلي غير مدعوم بعد وتحيل إلى WSL."
      },
      setup: {
        id: "setup",
        title: "كيفية إعداد Forge Orchestrator",
        content: [
          "**ثبّت البرنامج على macOS أو Linux ثم نفّذ `forge init` في مستودعك.** يتبع الترتيب [README](https://github.com/nxtg-ai/forge-orchestrator#readme)."
        ],
        numberedItems: [
          "ثبّت بالأمر `curl -fsSL https://forge.nxtg.ai/install.sh | sh` أو عبر Homebrew أو Cargo. اقرأ النص أولاً واضبط المتغيرين أعلاه إن لم ترد تغيير الصدفة أو Claude Code.",
          "في المشروع نفّذ `forge init` لإنشاء مجلد `.forge`.",
          "اختر دماغ التخطيط: `forge config brain rule-based` (مجاني) أو `forge config brain openai` (يتطلب مفتاح API).",
          "اكتب `SPEC.md`؛ وسطر مثل `Files: src/a.rs` تحت عنوان يحدد ملفات المهمة.",
          "نفّذ `forge plan --generate` ثم `forge status`.",
          "في Codex CLI سجّل خادم MCP بالأمر `codex mcp add forge -- forge mcp`."
        ]
      },
      howItWorks: {
        id: "how-it-works",
        itemHeadings: true,
        title: "ما الذي ينسقه",
        content: [
          "**تُحفظ الحالة في ملفات داخل المشروع، دون خدمة خلفية أو قاعدة بيانات.**"
        ],
        columns: [
          "الموضوع",
          "ما تقوله المصادر"
        ],
        rows: [
          {
            "الموضوع": "تخطيط المهام",
            "ما تقوله المصادر": "ينشئ قائمة مهام مترابطة من المواصفات أو README"
          },
          {
            "الموضوع": "محرك التخطيط",
            "ما تقوله المصادر": "قائم على القواعد (مجاني) أو OpenAI (يحتاج مفتاح API)"
          },
          {
            "الموضوع": "كشف الانحراف",
            "ما تقوله المصادر": "تقارن المهام المنجزة بالمواصفة حسب الكلمات؛ ودماغ OpenAI اختياري"
          },
          {
            "الموضوع": "مخزن المعرفة",
            "ما تقوله المصادر": "يحفظ القرارات في `.forge/knowledge/`"
          },
          {
            "الموضوع": "خادم MCP",
            "ما تقوله المصادر": "12 أداة عبر stdio"
          },
          {
            "الموضوع": "لوحة المتابعة",
            "ما تقوله المصادر": "عرض طرفي للوكلاء والمهام والأقفال"
          }
        ],
        note: "حسب README برنامج واحد بلا اعتماديات تشغيل؛ ولا تُذكر متطلبات عتاد."
      },
      usage: {
        id: "usage",
        title: "أمثلة على الاستخدام",
        content: [
          "**الأوامر اليومية تشمل التخطيط والمتابعة والتنفيذ.**"
        ],
        items: [
          "يحدد `forge task files T-001 src/a.rs` ملفات مهمة قائمة.",
          "يفتح `forge dashboard` عرض الطرفية للمهام وحالة الأقفال؛ ويضيف `--pty` نوافذ الوكلاء.",
          "ينفّذ `forge run` المهام دون واجهة؛ نفّذ قبله `forge allow` لمشروع راجعته.",
          "بعد إضافة عناوين إلى `SPEC.md` أعد تنفيذ `forge plan --generate` فيضيف الجديد فقط."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        content: [
          "**معظمها من الإعدادات الافتراضية والترقيات.**"
        ],
        items: [
          "ترك مهام دون ملفات محددة: تعمل دون فحص.",
          "اعتبار القفل حماية من الكتابة: فهو يحدد فقط متى تبدأ المهمة.",
          "خلط الإصدارات: حتى 1.8.9 لا تعرف خطوة القفل الحالية، فحدّث كل النسخ.",
          "العمل بعدة حواسيب على مشروع في قرص شبكي: يطلب README استخدام واحد في كل مرة.",
          "نصوص تفترض رمز الخروج 0: منذ 1.9.0 تعيد المهمة الفاشلة أو المتعذر بدؤها 1، والمتروكة لغيرك 3."
        ]
      },
      dataAndSecurity: {
        id: "data-and-security",
        title: "تدفق البيانات والأمان",
        content: [
          "**تقول [سياسة الخصوصية](https://nxtg.ai/legal/privacy-policy) إن الأداة تعمل على جهازك دون اتصالات شبكية أو قياس عن بُعد أو جمع بيانات.** ويوثّق README أيضًا محرك OpenAI اختياريًا يرسل بطبيعته طلبات إلى OpenAI، كما يرسل وكلاء البرمجة شيفرتك إلى مزوديهم وفق شروطهم.",
          "يسلّم Forge المهام للوكلاء بالصلاحيات المحفوظة في `.forge/state.json`. ومنذ 1.8.9 يسأل مرة لكل مشروع قبل تشغيل مهامه أو فحوصه."
        ],
        callouts: [
          {
            type: "note",
            text: "أقوال التعامل مع البيانات من المطوّر."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "لمن يناسب",
        items: [
          "**المطورون الذين يتنقلون بين عدة وكلاء برمجة** في مستودع واحد.",
          "**الفرق التي تريد سجل مهام وملاحظات قرارات** بجوار الشيفرة.",
          "**مستخدمو الطرفية** المرتاحون لبرمجيات ألفا وتثبيت الإصدارات."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "البدائل والمنافسون",
        columns: [
          "الأداة",
          "المنصات",
          "السعر / الترخيص",
          "الفرق الرئيسي"
        ],
        rows: [
          {
            "الأداة": "[Emdash](/ar/power-local-llm/emdash-review)",
            "المنصات": "Mac وWindows وLinux",
            "السعر / الترخيص": "مجاني / Apache-2.0",
            "الفرق الرئيسي": "تطبيق مكتبي يشغّل أدوات الوكلاء بالتوازي في git worktrees"
          },
          {
            "الأداة": "[Codeg](/ar/power-local-llm/codeg-review)",
            "المنصات": "سطح المكتب والخادم وDocker",
            "السعر / الترخيص": "مجاني / Apache-2.0",
            "الفرق الرئيسي": "بيئة تجمع عدة وكلاء برمجة"
          },
          {
            "الأداة": "[CloudCLI](/ar/power-local-llm/cloud-cli-review)",
            "المنصات": "الويب وسطح المكتب",
            "السعر / الترخيص": "مجاني مع خطط مدفوعة / AGPL-3.0",
            "الفرق الرئيسي": "واجهة رسومية للوكلاء مع استضافة مدفوعة"
          }
        ],
        note: "تحقق من الرخص والمنصات الحالية في صفحات كل مشروع."
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "مع أي أدوات ذكاء اصطناعي يعمل؟",
            a: "يذكر README كلًا من Claude Code وCodex CLI وAntigravity CLI (`agy`). ويمكن لـ Codex أيضًا تسجيل خادم MCP."
          },
          {
            q: "هل أحتاج إلى مفتاح API؟",
            a: "ليس لمحرك القواعد. أما محرك OpenAI فيحتاج مفتاحًا، ولكل وكيل برمجة وصوله الخاص."
          },
          {
            q: "ما الفرق بين الأداة والإضافة؟",
            a: "تحفظ الأداة الحالة المشتركة، وتضيف الإضافة أوامر ومهارات وخطافات حماية داخل Claude Code."
          },
          {
            q: "كيف أزيلها؟",
            a: "توفر الأداة الأمر `forge uninstall`، ويمكنه حذف بيانات المشروع أيضًا."
          },
          {
            q: "هل يمكن لوكيلين العمل على الملف نفسه معاً؟",
            a: "ليس عبر بدء المهام: منذ 1.9.0 لا تبدأ مهمة ما دامت أخرى قيد التشغيل تحتجز أحد ملفاتها. ولا يمنع القفل أداة من كتابة ملف لم تذكره."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: "Forge Orchestrator وسيلة مفتوحة المصدر نشطة الإصدارات لئلا تعمل عدة وكلاء برمجة دون علم بعضها ببعض، ويوضح README ما تغطيه الأقفال. اجعل الـ commit صغيراً وراجع الصلاحيات وابقَ على الإصدار الحالي. وللعزل الصارم استخدم worktree أو فروعاً منفصلة."
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[Forge product page](https://forge.nxtg.ai): صفحة المنتج: المرحلة والرخصة والمنصات, تمت القراءة في 1 يناير 2027.",
          "[forge-orchestrator repository](https://github.com/nxtg-ai/forge-orchestrator): المستودع وREADME: التثبيت والميزات والأقفال, تمت القراءة في 1 يناير 2027.",
          "[Release v1.11.0](https://github.com/nxtg-ai/forge-orchestrator/releases/tag/v1.11.0): الإصدار 1.11.0, تمت القراءة في 1 يناير 2027.",
          "[Security advisories](https://github.com/nxtg-ai/forge-orchestrator/security/advisories): التنبيهات الأمنية, تمت القراءة في 1 يناير 2027.",
          "[state.rs](https://github.com/nxtg-ai/forge-orchestrator/blob/main/src/core/state.rs): الإعدادات الافتراضية للـ commit والصلاحيات, تمت القراءة في 1 يناير 2027.",
          "[NXTG.AI privacy policy](https://nxtg.ai/legal/privacy-policy): أقوال المطوّر عن البيانات, تمت القراءة في 1 يناير 2027.",
          "[Homebrew tap](https://github.com/nxtg-ai/homebrew-tap): التثبيت عبر Homebrew, اطُّلع عليه في 25 ديسمبر 2026."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[مراجعة Emdash](/ar/power-local-llm/emdash-review): عمل الوكلاء بالتوازي في git worktrees.",
          "[مراجعة Codeg](/ar/power-local-llm/codeg-review): بيئة لتشغيل عدة وكلاء.",
          "[مراجعة CloudCLI](/ar/power-local-llm/cloud-cli-review): واجهة ويب وسطح مكتب لأدوات الوكلاء.",
          "[دليل برامج LLM المحلية](/ar/directory): الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي."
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
    theme: "Coding Assistants",
    title: "Forge Orchestrator 리뷰: Claude Code와 Codex가 함께 쓰는 작업 보드",
    seoTitle: "Forge Orchestrator 리뷰: 작업 공유",
    intro: "[Forge Orchestrator](https://forge.nxtg.ai)는 NXTG.AI가 만든 무료 오픈소스 Rust 명령줄 도구입니다. 한 저장소에서 일하는 코딩 에이전트에 공유 작업 보드, 파일 잠금, 지식 저장소를 제공합니다. 이 리뷰는 설치, 잠금, 보안, 데이터 흐름, 대안을 다룹니다.",
    metaDescription: "Forge Orchestrator는 Claude Code, Codex CLI, Antigravity가 작업 보드, 파일 잠금, 프로젝트 지식을 공유하게 하는 무료 Apache-2.0 도구입니다.",
    twitterDescription: "Forge Orchestrator 리뷰: Claude Code, Codex CLI, Antigravity가 작업과 지식을 공유하는 무료 Rust 도구.",
    audience: "Claude Code를 Codex CLI나 Antigravity CLI와 함께 쓰며 조율 계층이 무엇을 보장하고 무엇을 보장하지 않는지 알고 싶은 개발자를 위한 글입니다.",
    readTime: "6분 읽기",
    educationalLevel: "Advanced",
    affiliateDisclosure: false,
    primaryTerm: "forge orchestrator 리뷰",
    targetKeywords: [
      "forge orchestrator 리뷰",
      "nxtg forge orchestrator",
      "forge mcp 서버",
      "멀티 에이전트 파일 잠금",
      "claude code codex 연동",
      "forge 설치"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Forge Orchestrator는 Claude Code, Codex CLI, Antigravity CLI가 저장소 안에서 작업 보드, 파일 잠금, 지식 저장소를 함께 쓰게 하는 Apache-2.0의 무료 단일 Rust 실행 파일입니다.** 알파 단계이며, 조율 대상 에이전트는 각자 모델 계정을 쓰는 별도 제품입니다.",
    quickAnswerTop: {
      ko: {
        question: "Forge Orchestrator는 코딩 에이전트에 무엇을 해 줍니까?",
        answer: "`.forge` 폴더에 작업, 파일, 결정의 공유 기록을 두어, 실행 중인 다른 작업이 파일을 점유하고 있으면 해당 파일을 쓰는 작업은 시작되지 않습니다.",
        bullets: [
          "최신 릴리스: 1.11.0 (2027년 1월 1일 공개).",
          "잠금은 편집이 아니라 시작을 제어합니다. README에 따르면 작업이 지정하지 않은 파일은 여전히 쓸 수 있습니다.",
          "파일을 지정하지 않은 작업은 이 검사 없이 실행됩니다."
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
        label: "설치 전 확인",
        anchor: "before-you-install"
      },
      {
        label: "Forge Orchestrator란",
        anchor: "what-is-forge-orchestrator"
      },
      {
        label: "설치 방법",
        anchor: "get-it"
      },
      {
        label: "Forge Orchestrator 설치 및 설정 방법",
        anchor: "setup"
      },
      {
        label: "조율하는 항목",
        anchor: "how-it-works"
      },
      {
        label: "사용 예시",
        anchor: "usage"
      },
      {
        label: "자주 하는 실수",
        anchor: "common-mistakes"
      },
      {
        label: "데이터 흐름과 안전",
        anchor: "data-and-security"
      },
      {
        label: "적합한 사용자",
        anchor: "who-should-use"
      },
      {
        label: "대안 비교",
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
            text: "Forge Orchestrator는 여러 코딩 에이전트의 작업, 결정, 잠금 기록을 `.forge` 폴더에 보관하는 Rust 단일 바이너리입니다."
          },
          {
            type: "plain-terms",
            text: "AI 도구들이 읽고 갱신하는, 메모가 달린 공유 할 일 목록과 같습니다."
          }
        ],
        items: [
          "Claude Code, Codex CLI, Antigravity CLI용 공유 작업 보드와 지식 저장소.",
          "최신 릴리스: [1.11.0](https://github.com/nxtg-ai/forge-orchestrator/releases/tag/v1.11.0), 2027년 1월 1일 공개.",
          "라이선스: 1.8.2부터 Apache-2.0이며 1.4.2~1.8.1 버전은 FSL-1.1-ALv2로 남습니다.",
          "개발: 미국에 기반한 1인 창업 회사라고 밝힌 NXTG.AI LLC. 프로젝트는 알파라고 밝힙니다."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum은 Forge Orchestrator를 직접 테스트하지 않았습니다. 이 리뷰는 README, 소스 코드, 릴리스 노트, 보안 권고, 정책을 바탕으로 합니다."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Forge Orchestrator 설치 전에 확인할 점",
        content: "**최신 버전을 설치하고, 중요한 저장소에 쓰기 전에 설치 스크립트가 무엇을 바꾸는지 확인하십시오.**",
        items: [
          "보안: 네 건의 보안 권고가 이전 버전에 해당하며 1.8.9까지 모두 수정되었습니다. [프로젝트 파일 문제](https://github.com/nxtg-ai/forge-orchestrator/security/advisories/GHSA-hrcf-mhp6-3cc4)와 [`.env` 문제](https://github.com/nxtg-ai/forge-orchestrator/security/advisories/GHSA-p6pq-2688-r6g4)는 심각도 높음입니다. 최신 버전을 사용하십시오.",
          "한 줄 설치가 하는 일: 셸 프로필 파일에 PATH 줄을 추가하고, `claude` CLI가 있으면 Claude Code에 nxtg-forge 마켓플레이스와 동반 플러그인을 추가합니다. `FORGE_NO_MODIFY_PATH=1`과 `FORGE_NO_CLAUDE_PLUGIN=1`로 끌 수 있습니다.",
          "파일 잠금: [README](https://github.com/nxtg-ai/forge-orchestrator#how-file-locking-works)에 따르면 잠금은 시작을 제어할 뿐 편집은 막지 않으며, 작업이 지정하지 않은 파일의 쓰기를 막지 않습니다.",
          "확인할 기본값: [소스](https://github.com/nxtg-ai/forge-orchestrator/blob/main/src/core/state.rs)는 작업을 마칠 때마다 git 자동 커밋을 활성화합니다.",
          "권한: 에이전트 기본값은 `safe`이며 `yolo`는 묻지 않고 실행합니다.",
          "대안: [Emdash](/ko/power-local-llm/emdash-review), [Codeg](/ko/power-local-llm/codeg-review), [CloudCLI](/ko/power-local-llm/cloud-cli-review)는 코딩 에이전트용 그래픽 작업 환경을 제공합니다."
        ],
        note: "2027년 1월 1일 확인."
      },
      overview: {
        id: "what-is-forge-orchestrator",
        title: "Forge Orchestrator란",
        content: [
          "**해결하려는 문제는 하나입니다. 여러 AI 도구가 상태를 공유하지 않은 채 같은 저장소를 고치는 상황입니다.** 명세를 의존 관계가 있는 작업으로 나누고, 누가 어떤 파일을 맡았는지 기록하며, 결정을 다음 세션에 남깁니다.",
          "Claude Code는 MCP로 연결되고 Codex CLI와 Antigravity CLI(`agy`)는 작업을 실행합니다. 보조 플러그인과 브라우저 대시보드 Forge UI는 따로 배포됩니다."
        ]
      },
      getIt: {
        id: "get-it",
        itemHeadings: true,
        title: "설치 방법",
        content: [
          "**터미널에서 설치하며 바이너리는 GitHub 릴리스에 첨부됩니다.**"
        ],
        columns: [
          "항목",
          "설치 방법"
        ],
        rows: [
          {
            "항목": "설치 스크립트(macOS, Linux)",
            "설치 방법": "`curl -fsSL https://forge.nxtg.ai/install.sh | sh`"
          },
          {
            "항목": "Homebrew",
            "설치 방법": "`brew tap nxtg-ai/tap && brew install forge`"
          },
          {
            "항목": "Cargo",
            "설치 방법": "`cargo install forge-orchestrator --locked`"
          },
          {
            "항목": "수동 다운로드",
            "설치 방법": "Linux, macOS, Windows용 [릴리스 파일](https://github.com/nxtg-ai/forge-orchestrator/releases)"
          },
          {
            "항목": "웹사이트",
            "설치 방법": "[forge.nxtg.ai](https://forge.nxtg.ai)"
          },
          {
            "항목": "소스 코드",
            "설치 방법": "[nxtg-ai/forge-orchestrator](https://github.com/nxtg-ai/forge-orchestrator), Apache-2.0"
          },
          {
            "항목": "개인정보 처리방침",
            "설치 방법": "[NXTG.AI 처리방침](https://nxtg.ai/legal/privacy-policy)"
          }
        ],
        note: "Windows용 압축 파일은 배포되지만 제품 페이지는 네이티브 Windows를 아직 지원하지 않는다며 WSL을 안내합니다."
      },
      setup: {
        id: "setup",
        title: "Forge Orchestrator 설치 및 설정 방법",
        content: [
          "**macOS나 Linux에 실행 파일을 설치한 뒤 저장소에서 `forge init`을 실행합니다.** 순서는 [README](https://github.com/nxtg-ai/forge-orchestrator#readme)를 따릅니다."
        ],
        numberedItems: [
          "`curl -fsSL https://forge.nxtg.ai/install.sh | sh`로 설치하거나 Homebrew, Cargo를 씁니다. 스크립트를 먼저 읽고, 셸이나 Claude Code를 바꾸고 싶지 않으면 위의 두 변수를 설정합니다.",
          "프로젝트에서 `forge init`을 실행해 `.forge` 폴더를 만듭니다.",
          "계획 브레인을 고릅니다. `forge config brain rule-based`(무료) 또는 `forge config brain openai`(API 키 필요).",
          "`SPEC.md`를 작성합니다. 제목 아래 `Files: src/a.rs` 줄이 해당 작업의 파일을 지정합니다.",
          "`forge plan --generate` 후 `forge status`를 실행합니다.",
          "Codex CLI는 `codex mcp add forge -- forge mcp`로 MCP 서버를 등록합니다."
        ]
      },
      howItWorks: {
        id: "how-it-works",
        itemHeadings: true,
        title: "조율하는 항목",
        content: [
          "**상태는 프로젝트 안의 파일에 저장되며 데몬이나 데이터베이스가 없습니다.**"
        ],
        columns: [
          "항목",
          "출처의 설명"
        ],
        rows: [
          {
            "항목": "작업 계획",
            "출처의 설명": "명세나 README에서 의존 관계가 있는 작업 목록 생성"
          },
          {
            "항목": "계획 엔진",
            "출처의 설명": "규칙 기반(무료) 또는 OpenAI(API 키 필요)"
          },
          {
            "항목": "이탈 감지",
            "출처의 설명": "완료한 작업을 명세와 단어로 비교하며 OpenAI 브레인은 선택 사항"
          },
          {
            "항목": "지식 저장소",
            "출처의 설명": "결정을 `.forge/knowledge/`에 저장"
          },
          {
            "항목": "MCP 서버",
            "출처의 설명": "stdio로 도구 12개"
          },
          {
            "항목": "대시보드",
            "출처의 설명": "에이전트, 작업, 잠금을 보여 주는 터미널 화면"
          }
        ],
        note: "README에 따르면 실행 의존성이 없는 단일 파일이며 하드웨어 요구 사항은 명시되어 있지 않습니다."
      },
      usage: {
        id: "usage",
        title: "사용 예시",
        content: [
          "**일상 명령으로 계획, 확인, 실행을 처리합니다.**"
        ],
        items: [
          "`forge task files T-001 src/a.rs`로 기존 작업의 파일을 지정합니다.",
          "`forge dashboard`는 작업과 잠금 상태를 터미널에 보여 주며 `--pty`는 에이전트 창을 추가합니다.",
          "`forge run`은 화면 없이 작업을 실행합니다. 확인한 프로젝트에서 먼저 `forge allow`를 실행합니다.",
          "`SPEC.md`에 제목을 추가한 뒤 `forge plan --generate`를 다시 실행하면 새 항목만 추가됩니다."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "자주 하는 실수",
        content: [
          "**대부분 기본값과 업그레이드에서 생깁니다.**"
        ],
        items: [
          "파일을 지정하지 않은 작업 두기: 검사 없이 실행됩니다.",
          "잠금을 쓰기 보호로 여기기: 작업 시작 시점만 제어합니다.",
          "버전 혼용: 1.8.9 이하는 현재 잠금 단계를 모르므로 모든 사본을 업데이트합니다.",
          "네트워크 드라이브의 같은 프로젝트를 여러 컴퓨터에서 사용하기: README는 한 번에 하나만 쓰라고 합니다.",
          "종료 코드 0을 가정한 스크립트: 1.9.0부터 실패하거나 시작하지 못한 작업은 1, 다른 쪽에 맡긴 작업은 3을 반환합니다."
        ]
      },
      dataAndSecurity: {
        id: "data-and-security",
        title: "데이터 흐름과 안전",
        content: [
          "**[개인정보 처리방침](https://nxtg.ai/legal/privacy-policy)은 이 도구가 사용자 컴퓨터에서 네트워크 호출, 원격 측정, 데이터 수집 없이 실행된다고 밝힙니다.** README에는 선택형 OpenAI 엔진도 있으며 이 엔진은 구조상 OpenAI로 요청을 보냅니다. 코딩 에이전트도 각 약관에 따라 코드를 제공업체로 보냅니다.",
          "Forge는 `.forge/state.json`의 권한으로 작업을 에이전트에 넘깁니다. 1.8.9부터는 프로젝트의 작업이나 검사를 실행하기 전에 프로젝트마다 한 번 묻습니다."
        ],
        callouts: [
          {
            type: "note",
            text: "데이터 처리에 관한 내용은 개발사의 설명입니다."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "적합한 사용자",
        items: [
          "**이미 여러 코딩 에이전트를 함께 쓰는** 개발자.",
          "**작업 기록과 결정 메모를 코드 옆에** 남기려는 팀.",
          "**알파 소프트웨어와 버전 고정에 익숙한** 터미널 사용자."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "대안 비교",
        columns: [
          "도구",
          "지원 플랫폼",
          "가격 / 라이선스",
          "주요 차이"
        ],
        rows: [
          {
            "도구": "[Emdash](/ko/power-local-llm/emdash-review)",
            "지원 플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / Apache-2.0",
            "주요 차이": "git worktree에서 에이전트 CLI를 병렬 실행하는 데스크톱 앱"
          },
          {
            "도구": "[Codeg](/ko/power-local-llm/codeg-review)",
            "지원 플랫폼": "데스크톱, 서버, Docker",
            "가격 / 라이선스": "무료 / Apache-2.0",
            "주요 차이": "여러 코딩 에이전트를 함께 쓰는 작업 공간"
          },
          {
            "도구": "[CloudCLI](/ko/power-local-llm/cloud-cli-review)",
            "지원 플랫폼": "웹과 데스크톱",
            "가격 / 라이선스": "부분 유료 / AGPL-3.0",
            "주요 차이": "에이전트 CLI용 그래픽 화면, 유료 호스팅 제공"
          }
        ],
        note: "각 프로젝트 페이지에서 현재 라이선스와 플랫폼을 확인하십시오."
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "어떤 AI 도구와 함께 씁니까?",
            a: "README는 Claude Code, Codex CLI, Antigravity CLI(`agy`)를 명시합니다. Codex는 MCP 서버 등록도 가능합니다."
          },
          {
            q: "API 키가 필요합니까?",
            a: "규칙 기반 계획에는 필요 없습니다. OpenAI 엔진은 키가 필요하고 각 에이전트도 자체 이용 권한이 있어야 합니다."
          },
          {
            q: "본체와 플러그인은 무엇이 다릅니까?",
            a: "본체는 공유 상태를 보관하고, 플러그인은 Claude Code 안에 명령, 스킬, 보호 훅을 더합니다."
          },
          {
            q: "어떻게 제거합니까?",
            a: "`forge uninstall` 명령이 있으며 원하면 프로젝트 데이터도 지울 수 있습니다."
          },
          {
            q: "두 에이전트가 같은 파일을 동시에 작업할 수 있습니까?",
            a: "작업 시작을 통해서는 안 됩니다. 1.9.0부터 실행 중인 다른 작업이 파일을 점유하면 해당 작업은 시작하지 않습니다. 다만 잠금은 지정하지 않은 파일의 쓰기를 막지 않습니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "결론",
        content: "Forge Orchestrator는 여러 코딩 에이전트가 서로 모른 채 작업하지 않도록 하는, 꾸준히 릴리스되는 오픈소스 도구이며 README가 잠금의 범위를 설명합니다. 커밋은 작게, 권한은 점검하고, 최신 버전을 유지하십시오. 엄격한 분리가 필요하면 git worktree나 브랜치를 나눕니다."
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[Forge product page](https://forge.nxtg.ai): 제품 페이지: 단계, 라이선스, 플랫폼, 2027년 1월 1일 확인.",
          "[forge-orchestrator repository](https://github.com/nxtg-ai/forge-orchestrator): 저장소와 README: 설치, 기능, 파일 잠금, 2027년 1월 1일 확인.",
          "[Release v1.11.0](https://github.com/nxtg-ai/forge-orchestrator/releases/tag/v1.11.0): 1.11.0 릴리스, 2027년 1월 1일 확인.",
          "[Security advisories](https://github.com/nxtg-ai/forge-orchestrator/security/advisories): 보안 권고, 2027년 1월 1일 확인.",
          "[state.rs](https://github.com/nxtg-ai/forge-orchestrator/blob/main/src/core/state.rs): 커밋과 권한의 기본값, 2027년 1월 1일 확인.",
          "[NXTG.AI privacy policy](https://nxtg.ai/legal/privacy-policy): 데이터 처리에 관한 개발사의 설명, 2027년 1월 1일 확인.",
          "[Homebrew tap](https://github.com/nxtg-ai/homebrew-tap): Homebrew 설치, 2026년 12월 25일 확인."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "관련 글",
        items: [
          "[Emdash 리뷰](/ko/power-local-llm/emdash-review): git worktree에서의 병렬 에이전트 작업.",
          "[Codeg 리뷰](/ko/power-local-llm/codeg-review): 여러 에이전트용 작업 공간.",
          "[CloudCLI 리뷰](/ko/power-local-llm/cloud-cli-review): 에이전트 CLI용 웹·데스크톱 화면.",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory): 로컬 AI 도구 전체 목록."
        ]
      }
    }
  }
}
