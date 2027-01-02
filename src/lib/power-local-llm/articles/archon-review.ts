// Archon Review: open-source workflow engine for coding agents, by coleam00
// Slug: archon-review. Sources read 2026-12-25 (no hands-on testing): archon.diy (home, llms-full.txt), README, docs reference/security.md at v0.20.2,
// release v0.20.2 (2026-12-19). archon.diy/privacy and /terms are 404. Software is free (MIT); no prices in the text.
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: "https://archon.diy/reference/security/",
    nugget: {
      angle: "repeatable agent workflows with approval steps",
      fact: "Per the documentation, Archon runs coding agents through YAML workflows with approval steps, each repository run in its own git worktree by default.",
      sourceUrl: "https://archon.diy/getting-started/quick-start/",
      readDate: "2027-01-01"
    },
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Coding Assistants",
    title: "Archon Review: Repeatable YAML Workflows for Coding Agents",
    seoTitle: "Archon Review: Repeatable YAML Workflows for Coding Agents",
    intro: "[Archon](https://archon.diy/) is a free, MIT-licensed tool from the GitHub account coleam00 that runs AI coding agents such as Claude Code, Codex and Pi through workflows you write in YAML. It runs on your own machine or server, while the agents call whichever model provider you sign in to. This review is based on the official website, the documentation and the repository.",
    metaDescription: "Archon review: run Claude Code, Codex or Pi through repeatable YAML workflows with approval steps. Setup, local models, permissions and common mistakes.",
    twitterDescription: "Archon review: run Claude Code, Codex or Pi through repeatable YAML workflows with approval steps. Setup, local models, permissions and common mistakes.",
    audience: "Developers and small teams who already use a coding agent and want repeatable steps, review gates and run records around it.",
    readTime: "6 min read",
    educationalLevel: "Advanced",
    affiliateDisclosure: false,
    primaryTerm: "Archon review",
    targetKeywords: [
      "archon review",
      "archon coding agent workflow",
      "archon claude code",
      "archon local model",
      "archon telemetry",
      "archon install"
    ],
    current_models_mentioned: [
      "Claude",
      "Codex",
      "Ollama"
    ],
    current_hardware_mentioned: [
      "x64 with AVX2",
      "ARM64"
    ],
    leadAnswerBlock: "**Archon is a free, open-source engine that runs Claude Code, Codex and Pi through repeatable YAML workflows with approval steps, giving each repository run its own git worktree.** **The point to check first: its Claude agent runs without permission prompts, and a git worktree does not sandbox it.**",
    quickAnswerTop: {
      en: {
        question: "Can Archon work with local models?",
        answer: "Yes, through the Pi provider, which the documentation says reaches local servers such as LM Studio, Ollama and llama.cpp. The Claude and Codex providers use their own accounts. What sets Archon apart is that the same workflow steps run every time and pause where you want to decide.",
        bullets: [
          "Add Pi with archon provider add pi.",
          "Local endpoints are registered in Pi’s own models file.",
          "Claude and Codex must be installed and signed in separately."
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
        label: "Before You Install",
        anchor: "before-you-install"
      },
      {
        label: "What Is Archon?",
        anchor: "what-is-archon"
      },
      {
        label: "Get It",
        anchor: "get-it"
      },
      {
        label: "How to Set Up Archon",
        anchor: "setup"
      },
      {
        label: "Archon System Requirements",
        anchor: "hardware"
      },
      {
        label: "Local Models in Archon",
        anchor: "local-models"
      },
      {
        label: "Features",
        anchor: "key-features"
      },
      {
        label: "Archon Usage Examples",
        anchor: "usage"
      },
      {
        label: "Common Mistakes With Archon",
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
            text: "Archon is a workflow engine that drives AI coding agents from the command line or a web console."
          },
          {
            type: "plain-terms",
            text: "You describe the steps once, for example plan, build, test and review, and Archon runs them with your agent and pauses when it needs your decision."
          }
        ],
        items: [
          "License: MIT; model or agent subscriptions are paid to their vendors.",
          "Version 0.21.2, released on 29 December 2026; code commits followed on 1 January 2027.",
          "Installs on macOS, Linux and Windows with one command.",
          "Each repository run gets its own git worktree and branch by default.",
          "Approval steps pause a run until you decide."
        ],
        callouts: [
          {
            type: "note",
            text: "Based on the official website, documentation and repository, read on 1 January 2027. PromptQuorum has not installed or tested Archon."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Before You Install Archon",
        content: "**Decide where the agent may run and set the telemetry switch before your first workflow.**",
        items: [
          "Security updates: if you run `archon serve`, use [v0.21.2](https://github.com/coleam00/Archon/releases/tag/v0.21.2) or newer. Its release notes say a website open in your browser could call an Archon server and start a workflow, which runs commands.",
          "Permissions: the [security documentation](https://archon.diy/reference/security/) says Archon runs the Claude Code SDK in bypassPermissions mode, so the agent can change files and run commands without asking.",
          "Isolation: a git worktree keeps edits out of your checkout but is not a security or network boundary. Commands still run on the host. Folder projects run in place; container isolation is opt-in.",
          "Agents and accounts: release binaries ship without AI providers. You add Claude, Codex or Pi and sign in to each separately. The [installation page](https://archon.diy/getting-started/installation/) says x64 binaries need a CPU with AVX2.",
          "Telemetry: anonymous events about workflows, models and outcomes are on by default; the project says code, prompts and messages are not sent. Set ARCHON_TELEMETRY_DISABLED=1 or DO_NOT_TRACK=1 to opt out.",
          "Privacy page: archon.diy has no privacy policy or terms page (both addresses returned 404 on 1 January 2027); the telemetry fields are listed in the documentation."
        ],
        note: "These points describe version 0.21.2 and the documentation read on 1 January 2027."
      },
      overview: {
        id: "what-is-archon",
        title: "What Is Archon?",
        content: [
          "**Archon treats a coding task as a graph of steps: agent prompts, shell or script steps and points where a person decides.** A run against a repository gets its own git worktree and branch by default.",
          "The current product differs from the first Archon, a Python tool for task management and retrieval that is kept on an [archive branch](https://github.com/coleam00/Archon/tree/archive/v1-task-management-rag)."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get It",
        content: [
          "**Install from the [official website](https://archon.diy/) or take a binary from the [latest release](https://github.com/coleam00/Archon/releases/tag/v0.21.2).**"
        ],
        columns: [
          "Source",
          "Where"
        ],
        rows: [
          {
            Source: "Official website",
            Where: "[archon.diy](https://archon.diy/)"
          },
          {
            Source: "macOS and Linux",
            Where: "curl -fsSL https://archon.diy/install | bash"
          },
          {
            Source: "Windows (PowerShell)",
            Where: "irm https://archon.diy/install.ps1 | iex"
          },
          {
            Source: "Homebrew",
            Where: "brew install coleam00/archon/archon"
          },
          {
            Source: "Source code",
            Where: "[GitHub](https://github.com/coleam00/Archon)"
          }
        ],
        note: "With Homebrew, add a provider afterwards with archon setup. Read an install script before piping it to a shell."
      },
      setup: {
        id: "setup",
        title: "How to Set Up Archon",
        content: "**Install a coding agent first, then Archon and its provider plugin.**",
        numberedItems: [
          "Install Claude Code or Codex and sign in, or plan to use Pi.",
          "Install Archon with `curl -fsSL https://archon.diy/install | bash` (macOS, Linux) or `irm https://archon.diy/install.ps1 | iex` (Windows).",
          "Add providers when the installer asks, or run `archon provider add claude`.",
          "Check with `archon version` and `archon doctor`.",
          "In a git repository run `cd your-project && archon project add --path . --name your-project`.",
          "Start a run with `archon workflow run --workflow archon-investigate --project your-project --message \"Why does the login test fail?\"`."
        ],
        note: "Source: [quickstart](https://archon.diy/getting-started/quick-start/)."
      },
      hardware: {
        id: "hardware",
        title: "Archon System Requirements",
        content: "**Archon runs on macOS, Linux and Windows; x64 binaries need a CPU with AVX2.**",
        items: [
          "Older x64 CPUs and virtual machines that hide AVX2 must install from source, per the [installation page](https://archon.diy/getting-started/installation/).",
          "ARM64 quick installs are not affected.",
          "The model itself runs at your provider or, through Pi, on a local server."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Local Models in Archon",
        content: "**Local models run through the Pi provider, with the endpoint registered in Pi, not in Archon.**",
        items: [
          "Add Pi with `archon provider add pi`.",
          "Register a local server such as Ollama, LM Studio or llama.cpp in `~/.pi/agent/models.json`.",
          "Reference it in a workflow as `<pi-provider-id>/<model-id>`.",
          "Source: [AI assistants guide](https://archon.diy/getting-started/ai-assistants/)."
        ]
      },
      features: {
        id: "key-features",
        title: "Features and Local Models",
        content: [
          "**The project documents these functions.**"
        ],
        items: [
          "YAML workflows with loops, approval steps and resumable runs.",
          "A command line and a web console started with archon serve; SQLite installs listen on 127.0.0.1 unless you set a host.",
          "Adapters for GitHub and Slack, and a REST API.",
          "MCP servers can be declared for individual workflow steps.",
          "Local models through the [Pi provider](https://archon.diy/getting-started/ai-assistants/), for example Ollama, LM Studio or llama.cpp.",
          "SQLite by default, PostgreSQL optional; a Docker image for server setups."
        ]
      },
      usage: {
        id: "usage",
        title: "Archon Usage Examples",
        content: "**The command line starts runs and the web console shows them.**",
        items: [
          "`archon workflow list` shows the available workflows.",
          "`archon-investigate` traces a question through your code and leaves the repository as it found it.",
          "`archon workflow attention` lists paused runs; answer with `archon workflow answer`.",
          "`archon serve` opens the console in the browser.",
          "`archon-ship` takes an issue to a reviewed pull request; add the forge plugin first."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes With Archon",
        content: "**These come from the installation, provider and upgrade documentation.**",
        items: [
          "Starting a run without adding the provider: it fails before it starts and names the add command.",
          "Upgrading the CLI without running `archon provider add` again for each provider.",
          "Running Claude nodes with Claude Code older than 2.1.327 after moving to 0.21.",
          "Expecting webhooks to start work after upgrading before running `archon event move` ([upgrade guide](https://archon.diy/upgrading/0-21/)).",
          "Using a Claude Pro or Max login through Pi, which is not supported."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Competitors and Alternatives",
        columns: [
          "Tool",
          "Interface",
          "License",
          "When it fits better"
        ],
        rows: [
          {
            Tool: "[Dagu](/power-local-llm/dagu-review)",
            Interface: "Desktop, Web, CLI",
            License: "GPL 3.0",
            "When it fits better": "General scheduled jobs in YAML, not centred on coding agents."
          },
          {
            Tool: "[Kestra](/power-local-llm/kestra-review)",
            Interface: "Web, CLI",
            License: "Apache-2.0",
            "When it fits better": "Server-based orchestration of recurring data and automation jobs."
          },
          {
            Tool: "[Emdash](/power-local-llm/emdash-review)",
            Interface: "Desktop",
            License: "Apache-2.0",
            "When it fits better": "Running several coding agent CLIs side by side in a desktop window."
          },
          {
            Tool: "[opcode](/power-local-llm/opcode-review)",
            Interface: "Desktop",
            License: "AGPL-3.0",
            "When it fits better": "A desktop interface for Claude Code sessions."
          }
        ],
        note: "Licences and interfaces as listed in the PromptQuorum directory."
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Is Archon free?",
            a: "The software is MIT-licensed. Claude, Codex or any hosted model you connect is billed by that vendor."
          },
          {
            q: "Does Archon run fully offline?",
            a: "Archon itself runs on your machine. Claude and Codex use cloud services; local models are possible through Pi."
          },
          {
            q: "Is the Archon app safe to use?",
            a: "Treat it with care. The agent has file and shell access, and Pi also loads extensions found in the repository unless you disable them."
          },
          {
            q: "How do I stop telemetry?",
            a: "Set ARCHON_TELEMETRY_DISABLED=1 in your environment or in ~/.archon/.env, then check with archon telemetry status."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "**Archon suits developers who want the same plan, build and review steps every time they use a coding agent.** Run it where the agent is allowed to change and execute everything it can reach, ideally a separate machine or container, and switch telemetry off if you do not want it. If you run archon serve, use version 0.21.2 or newer."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Quickstart](https://archon.diy/getting-started/quick-start/) and [upgrade guide](https://archon.diy/upgrading/0-21/), read 1 January 2027.",
          "[Official website](https://archon.diy/)",
          "[Security reference](https://archon.diy/reference/security/)",
          "[Installation](https://archon.diy/getting-started/installation/)",
          "[AI providers](https://archon.diy/getting-started/ai-assistants/)",
          "[Repository and README](https://github.com/coleam00/Archon)",
          "[Release v0.21.2](https://github.com/coleam00/Archon/releases/tag/v0.21.2)"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[Local AI App Directory](/directory)",
          "[Dagu Review](/power-local-llm/dagu-review)",
          "[Emdash Review](/power-local-llm/emdash-review)",
          "[Local AI code and development tools compared](/power-local-llm/local-llm-code-development-compared)"
        ]
      }
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: "Archon Review: Repeatable YAML Workflows for Coding Agents",
      description: "Archon review: run Claude Code, Codex or Pi through repeatable YAML workflows with approval steps. Setup, local models, permissions and common mistakes.",
      url: "https://www.promptquorum.com/power-local-llm/archon-review",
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
        audienceType: "Developers who run AI coding agents in repeatable workflows"
      },
      about: [
        {
          "@type": "SoftwareApplication",
          name: "Archon",
          url: "https://archon.diy/",
          operatingSystem: "macOS, Windows, Linux",
          softwareVersion: "0.21.2",
          license: "https://opensource.org/license/mit"
        },
        {
          "@type": "Thing",
          name: "AI coding agent workflows"
        }
      ],
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/archon-review"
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
          name: "Archon Review",
          item: "https://www.promptquorum.com/power-local-llm/archon-review"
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
    title: "Archon Review: YAML-Workflows für Coding-Agenten",
    seoTitle: "Archon Review: YAML-Workflows für Coding-Agenten",
    intro: "[Archon](https://archon.diy/) ist ein kostenloses Werkzeug unter MIT-Lizenz vom GitHub-Konto coleam00. Es führt Coding-Agenten wie Claude Code, Codex und Pi durch Workflows, die du in YAML schreibst. Archon läuft auf deinem Rechner oder Server, die Agenten rufen den Modellanbieter auf, bei dem du dich anmeldest. Grundlage sind die offizielle Website, die Dokumentation und das Repository.",
    metaDescription: "Archon Review: Claude Code, Codex oder Pi in wiederholbaren YAML-Workflows mit Freigaben. Einrichtung, lokale Modelle, Rechtemodus und häufige Fehler.",
    twitterDescription: "Archon Review: Claude Code, Codex oder Pi in wiederholbaren YAML-Workflows mit Freigaben. Einrichtung, lokale Modelle, Rechtemodus und häufige Fehler.",
    audience: "Entwickler und kleine Teams, die bereits einen Coding-Agenten nutzen und feste Schritte, Prüfpunkte und Laufprotokolle wollen.",
    readTime: "6 Min. Lesezeit",
    educationalLevel: "Advanced",
    affiliateDisclosure: false,
    primaryTerm: "Archon review",
    targetKeywords: [
      "archon test",
      "archon coding agent workflow",
      "archon claude code",
      "archon lokales modell",
      "archon telemetrie",
      "archon installieren"
    ],
    current_models_mentioned: [
      "Claude",
      "Codex",
      "Ollama"
    ],
    current_hardware_mentioned: [
      "x64 with AVX2",
      "ARM64"
    ],
    leadAnswerBlock: "**Archon ist eine kostenlose Open-Source-Engine, die Claude Code, Codex und Pi durch wiederholbare YAML-Workflows mit Freigaben führt und jedem Repository-Lauf einen eigenen Git-Worktree gibt.** **Zuerst prüfen: Der Claude-Agent arbeitet ohne Berechtigungsabfragen, und ein Git-Worktree sperrt ihn nicht ein.**",
    quickAnswerTop: {
      de: {
        question: "Funktioniert Archon mit lokalen Modellen?",
        answer: "Ja, über den Anbieter Pi, der laut Dokumentation lokale Server wie LM Studio, Ollama und llama.cpp erreicht. Claude und Codex nutzen ihre eigenen Konten. Das Besondere an Archon: Dieselben Schritte laufen jedes Mal ab und halten dort an, wo Sie entscheiden wollen.",
        bullets: [
          "Pi mit archon provider add pi hinzufügen.",
          "Lokale Endpunkte werden in der Modelldatei von Pi eingetragen.",
          "Claude und Codex musst du separat installieren und anmelden."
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
        label: "Vor der Installation",
        anchor: "before-you-install"
      },
      {
        label: "Was ist Archon?",
        anchor: "what-is-archon"
      },
      {
        label: "Bezug",
        anchor: "get-it"
      },
      {
        label: "So richtest du Archon ein",
        anchor: "setup"
      },
      {
        label: "Systemanforderungen von Archon",
        anchor: "hardware"
      },
      {
        label: "Lokale Modelle in Archon",
        anchor: "local-models"
      },
      {
        label: "Funktionen",
        anchor: "key-features"
      },
      {
        label: "Archon in der Praxis",
        anchor: "usage"
      },
      {
        label: "Häufige Fehler mit Archon",
        anchor: "common-mistakes"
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
            text: "Archon ist eine Workflow-Engine, die KI-Coding-Agenten über Kommandozeile oder Web-Konsole steuert."
          },
          {
            type: "plain-terms",
            text: "Du beschreibst die Schritte einmal, etwa planen, bauen, testen und prüfen, und Archon führt sie mit deinem Agenten aus und hält an, wenn es deine Entscheidung braucht."
          }
        ],
        items: [
          "Lizenz: MIT; Abos für Modelle oder Agenten bezahlst du beim Anbieter.",
          "Version 0.21.2 vom 29. Dezember 2026; Code-Commits folgten am 1. Januar 2027.",
          "Installation unter macOS, Linux und Windows mit einem Befehl.",
          "Jeder Repository-Lauf bekommt standardmäßig einen eigenen Git-Worktree und Branch.",
          "Freigabeschritte halten einen Lauf an, bis du entscheidest."
        ],
        callouts: [
          {
            type: "note",
            text: "Grundlage sind Website, Dokumentation und Repository, gelesen am 1. Januar 2027. PromptQuorum hat Archon nicht installiert oder getestet."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Vor der Installation von Archon",
        content: "**Lege fest, wo der Agent laufen darf, und setze den Telemetrie-Schalter vor dem ersten Workflow.**",
        items: [
          "Sicherheitsupdates: Wenn du `archon serve` nutzt, verwende [v0.21.2](https://github.com/coleam00/Archon/releases/tag/v0.21.2) oder neuer. Laut Release Notes konnte eine im Browser geöffnete Website einen Archon-Server aufrufen und einen Workflow starten, der Befehle ausführt.",
          "Berechtigungen: Laut [Sicherheitsdokumentation](https://archon.diy/reference/security/) startet Archon das Claude Code SDK im Modus bypassPermissions. Der Agent ändert Dateien und führt Befehle ohne Rückfrage aus.",
          "Isolation: Ein Git-Worktree hält Änderungen aus deinem Arbeitsverzeichnis fern, ist aber keine Sicherheits- oder Netzwerkgrenze. Befehle laufen auf dem Host. Ordnerprojekte laufen direkt im Ordner; Container sind optional.",
          "Agenten und Konten: Die Release-Dateien enthalten keine KI-Anbieter. Claude, Codex oder Pi fügst du hinzu und meldest dich jeweils separat an. Laut [Installationsseite](https://archon.diy/getting-started/installation/) brauchen die x64-Programme eine CPU mit AVX2.",
          "Telemetrie: Anonyme Ereignisse zu Workflows, Modellen und Ergebnissen sind ab Werk aktiv; laut Projekt werden weder Code noch Prompts oder Nachrichten gesendet. Abschalten mit ARCHON_TELEMETRY_DISABLED=1 oder DO_NOT_TRACK=1.",
          "Datenschutzseite: archon.diy hat keine Datenschutzerklärung und keine Nutzungsbedingungen (beide Adressen lieferten am 1. Januar 2027 den Fehler 404); die Telemetriefelder stehen in der Dokumentation."
        ],
        note: "Die Angaben beziehen sich auf Version 0.21.2 und die am 1. Januar 2027 gelesene Dokumentation."
      },
      overview: {
        id: "what-is-archon",
        title: "Was ist Archon?",
        content: [
          "**Archon behandelt eine Programmieraufgabe als Graph aus Schritten: Agenten-Prompts, Shell- oder Skriptschritte und Punkte, an denen ein Mensch entscheidet.** Ein Lauf in einem Repository bekommt standardmäßig einen eigenen Git-Worktree und Branch.",
          "Das heutige Produkt unterscheidet sich vom ersten Archon, einem Python-Werkzeug für Aufgabenverwaltung und Retrieval, das auf einem [Archiv-Branch](https://github.com/coleam00/Archon/tree/archive/v1-task-management-rag) erhalten ist."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Bezug",
        content: [
          "**Installiere über die [offizielle Website](https://archon.diy/) oder lade eine Programmdatei aus dem [aktuellen Release](https://github.com/coleam00/Archon/releases/tag/v0.21.2).**"
        ],
        columns: [
          "Quelle",
          "Wo"
        ],
        rows: [
          {
            Quelle: "Offizielle Website",
            Wo: "[archon.diy](https://archon.diy/)"
          },
          {
            Quelle: "macOS und Linux",
            Wo: "curl -fsSL https://archon.diy/install | bash"
          },
          {
            Quelle: "Windows (PowerShell)",
            Wo: "irm https://archon.diy/install.ps1 | iex"
          },
          {
            Quelle: "Homebrew",
            Wo: "brew install coleam00/archon/archon"
          },
          {
            Quelle: "Quellcode",
            Wo: "[GitHub](https://github.com/coleam00/Archon)"
          }
        ],
        note: "Bei Homebrew fügst du danach mit archon setup einen Anbieter hinzu. Lies ein Installationsskript, bevor du es an eine Shell weitergibst."
      },
      setup: {
        id: "setup",
        title: "So richtest du Archon ein",
        content: "**Installiere zuerst einen Coding-Agenten, dann Archon und das Provider-Plugin.**",
        numberedItems: [
          "Installiere Claude Code oder Codex und melde dich an, oder plane Pi ein.",
          "Installiere Archon mit `curl -fsSL https://archon.diy/install | bash` (macOS, Linux) oder `irm https://archon.diy/install.ps1 | iex` (Windows).",
          "Füge Provider hinzu, wenn der Installer fragt, oder führe `archon provider add claude` aus.",
          "Prüfe mit `archon version` und `archon doctor`.",
          "Führe in einem Git-Repository `cd your-project && archon project add --path . --name your-project` aus.",
          "Starte einen Lauf mit `archon workflow run --workflow archon-investigate --project your-project --message \"Why does the login test fail?\"`."
        ],
        note: "Quelle: [Schnellstart](https://archon.diy/getting-started/quick-start/)."
      },
      hardware: {
        id: "hardware",
        title: "Systemanforderungen von Archon",
        content: "**Archon läuft unter macOS, Linux und Windows; x64-Binaries brauchen eine CPU mit AVX2.**",
        items: [
          "Ältere x64-CPUs und virtuelle Maschinen ohne AVX2 müssen laut [Installationsseite](https://archon.diy/getting-started/installation/) aus dem Quellcode installieren.",
          "ARM64-Schnellinstallationen sind nicht betroffen.",
          "Das Modell läuft beim Anbieter oder über Pi auf einem lokalen Server."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Lokale Modelle in Archon",
        content: "**Lokale Modelle laufen über den Pi-Provider; den Endpunkt trägst du in Pi ein, nicht in Archon.**",
        items: [
          "Füge Pi mit `archon provider add pi` hinzu.",
          "Trage einen lokalen Server wie Ollama, LM Studio oder llama.cpp in `~/.pi/agent/models.json` ein.",
          "Verweise im Workflow als `<pi-provider-id>/<model-id>` darauf.",
          "Quelle: [Anleitung zu KI-Assistenten](https://archon.diy/getting-started/ai-assistants/)."
        ]
      },
      features: {
        id: "key-features",
        title: "Funktionen und lokale Modelle",
        content: [
          "**Diese Funktionen dokumentiert das Projekt.**"
        ],
        items: [
          "YAML-Workflows mit Schleifen, Freigabeschritten und fortsetzbaren Läufen.",
          "Kommandozeile und Web-Konsole (Start mit archon serve); SQLite-Installationen hören auf 127.0.0.1, solange du keinen Host setzt.",
          "Adapter für GitHub und Slack sowie eine REST-API.",
          "MCP-Server lassen sich für einzelne Workflow-Schritte angeben.",
          "Lokale Modelle über den [Anbieter Pi](https://archon.diy/getting-started/ai-assistants/), zum Beispiel Ollama, LM Studio oder llama.cpp.",
          "Standardmäßig SQLite, optional PostgreSQL; ein Docker-Image für den Serverbetrieb."
        ]
      },
      usage: {
        id: "usage",
        title: "Archon in der Praxis",
        content: "**Die Kommandozeile startet Läufe, die Web-Konsole zeigt sie.**",
        items: [
          "`archon workflow list` zeigt die verfügbaren Workflows.",
          "`archon-investigate` verfolgt eine Frage durch deinen Code und lässt das Repository unverändert.",
          "`archon workflow attention` listet pausierte Läufe; antworte mit `archon workflow answer`.",
          "`archon serve` öffnet die Konsole im Browser.",
          "`archon-ship` führt ein Issue zu einem geprüften Pull Request; zuerst das Forge-Plugin hinzufügen."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler mit Archon",
        content: "**Sie stammen aus der Dokumentation zu Installation, Providern und Upgrade.**",
        items: [
          "Einen Lauf starten, ohne den Provider hinzugefügt zu haben: Er scheitert vor dem Start und nennt den Befehl.",
          "Die CLI aktualisieren, ohne `archon provider add` für jeden Provider erneut auszuführen.",
          "Claude-Knoten nach dem Wechsel auf 0.21 mit Claude Code unter 2.1.327 ausführen.",
          "Nach dem Upgrade auf Webhooks warten, ohne `archon event move` ausgeführt zu haben ([Upgrade-Anleitung](https://archon.diy/upgrading/0-21/)).",
          "Eine Claude-Pro- oder Max-Anmeldung über Pi nutzen, was nicht unterstützt wird."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Alternativen im Vergleich",
        columns: [
          "Werkzeug",
          "Oberfläche",
          "Lizenz",
          "Wann es besser passt"
        ],
        rows: [
          {
            Werkzeug: "[Dagu](/de/power-local-llm/dagu-review)",
            "Oberfläche": "Desktop, Web, CLI",
            Lizenz: "GPL 3.0",
            "Wann es besser passt": "Allgemeine geplante Jobs in YAML, nicht auf Coding-Agenten ausgerichtet."
          },
          {
            Werkzeug: "[Kestra](/de/power-local-llm/kestra-review)",
            "Oberfläche": "Web, CLI",
            Lizenz: "Apache-2.0",
            "Wann es besser passt": "Serverbasierte Orchestrierung wiederkehrender Daten- und Automatisierungsjobs."
          },
          {
            Werkzeug: "[Emdash](/de/power-local-llm/emdash-review)",
            "Oberfläche": "Desktop",
            Lizenz: "Apache-2.0",
            "Wann es besser passt": "Mehrere Coding-Agenten-CLIs nebeneinander in einem Desktop-Fenster."
          },
          {
            Werkzeug: "[opcode](/de/power-local-llm/opcode-review)",
            "Oberfläche": "Desktop",
            Lizenz: "AGPL-3.0",
            "Wann es besser passt": "Eine Desktop-Oberfläche für Claude-Code-Sitzungen."
          }
        ],
        note: "Lizenzen und Oberflächen wie im PromptQuorum-Verzeichnis angegeben."
      },
      faq: {
        id: "faq",
        title: "Häufige Fragen",
        faqs: [
          {
            q: "Ist Archon kostenlos?",
            a: "Die Software steht unter MIT-Lizenz. Claude, Codex oder ein anderes gehostetes Modell rechnet der jeweilige Anbieter ab."
          },
          {
            q: "Läuft Archon komplett offline?",
            a: "Archon selbst läuft auf deinem Rechner. Claude und Codex nutzen Cloud-Dienste; lokale Modelle sind über Pi möglich."
          },
          {
            q: "Ist die Archon-App sicher?",
            a: "Mit Vorsicht. Der Agent hat Zugriff auf Dateien und Shell, und Pi lädt auch Erweiterungen aus dem Repository, sofern du sie nicht abschaltest."
          },
          {
            q: "Wie schalte ich die Telemetrie ab?",
            a: "Setze ARCHON_TELEMETRY_DISABLED=1 in deiner Umgebung oder in ~/.archon/.env und prüfe mit archon telemetry status."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: "**Archon passt zu Entwicklern, die bei jedem Einsatz eines Coding-Agenten dieselben Schritte für Planung, Umsetzung und Prüfung wollen.** Betreibe es dort, wo der Agent alles ändern und ausführen darf, was er erreicht, am besten auf einem separaten Rechner oder in einem Container, und schalte die Telemetrie ab, wenn du sie nicht willst. Wenn du archon serve nutzt, verwende Version 0.21.2 oder neuer."
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[Schnellstart](https://archon.diy/getting-started/quick-start/) und [Upgrade-Anleitung](https://archon.diy/upgrading/0-21/), gelesen am 1. Januar 2027.",
          "[Offizielle Website](https://archon.diy/)",
          "[Sicherheitsreferenz](https://archon.diy/reference/security/)",
          "[Installation](https://archon.diy/getting-started/installation/)",
          "[KI-Anbieter](https://archon.diy/getting-started/ai-assistants/)",
          "[Repository und README](https://github.com/coleam00/Archon)",
          "[Release v0.21.2](https://github.com/coleam00/Archon/releases/tag/v0.21.2)"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterlesen",
        items: [
          "[Verzeichnis für lokale KI-Apps](/de/directory)",
          "[Dagu im Test](/de/power-local-llm/dagu-review)",
          "[Emdash im Test](/de/power-local-llm/emdash-review)",
          "[Werkzeuge für Code und Entwicklung mit lokaler KI im Vergleich](/de/power-local-llm/local-llm-code-development-compared)"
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
    title: "Avis Archon : workflows YAML pour agents de code",
    seoTitle: "Avis Archon : workflows YAML pour agents de code",
    intro: "[Archon](https://archon.diy/) est un outil gratuit sous licence MIT, publié par le compte GitHub coleam00, qui fait exécuter à des agents de code comme Claude Code, Codex et Pi des workflows écrits en YAML. Il tourne sur votre machine ou votre serveur, tandis que les agents appellent le fournisseur de modèles auquel vous vous connectez. Cet avis repose sur le site officiel, la documentation et le dépôt.",
    metaDescription: "Avis Archon : Claude Code, Codex ou Pi dans des workflows YAML répétables avec validations. Installation, modèles locaux, permissions et erreurs courantes.",
    twitterDescription: "Avis Archon : Claude Code, Codex ou Pi dans des workflows YAML répétables avec validations. Installation, modèles locaux, permissions et erreurs courantes.",
    audience: "Développeurs et petites équipes qui utilisent déjà un agent de code et veulent des étapes répétables, des points de validation et un historique.",
    readTime: "6 min de lecture",
    educationalLevel: "Advanced",
    affiliateDisclosure: false,
    primaryTerm: "Archon review",
    targetKeywords: [
      "avis archon",
      "archon workflow agent de code",
      "archon claude code",
      "archon modèle local",
      "archon télémétrie",
      "installer archon"
    ],
    current_models_mentioned: [
      "Claude",
      "Codex",
      "Ollama"
    ],
    current_hardware_mentioned: [
      "x64 with AVX2",
      "ARM64"
    ],
    leadAnswerBlock: "**Archon est un moteur open source gratuit qui fait suivre à Claude Code, Codex et Pi des workflows YAML répétables avec validations, chaque exécution sur un dépôt ayant son propre worktree git.** **À vérifier en premier : son agent Claude agit sans demande d’autorisation, et un worktree git ne l’isole pas.**",
    quickAnswerTop: {
      fr: {
        question: "Archon fonctionne-t-il avec des modèles locaux ?",
        answer: "Oui, via le fournisseur Pi, qui d’après la documentation atteint des serveurs locaux comme LM Studio, Ollama et llama.cpp. Claude et Codex utilisent leurs propres comptes. Sa particularité : les mêmes étapes s’exécutent à chaque fois et s’arrêtent là où vous voulez décider.",
        bullets: [
          "Ajoutez Pi avec archon provider add pi.",
          "Les points d’accès locaux se déclarent dans le fichier de modèles de Pi.",
          "Claude et Codex s’installent et se connectent à part."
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
        label: "Avant d’installer",
        anchor: "before-you-install"
      },
      {
        label: "Qu’est-ce qu’Archon ?",
        anchor: "what-is-archon"
      },
      {
        label: "Où l’obtenir",
        anchor: "get-it"
      },
      {
        label: "Installer Archon",
        anchor: "setup"
      },
      {
        label: "Configuration requise pour Archon",
        anchor: "hardware"
      },
      {
        label: "Modèles locaux dans Archon",
        anchor: "local-models"
      },
      {
        label: "Fonctions",
        anchor: "key-features"
      },
      {
        label: "Exemples d’utilisation d’Archon",
        anchor: "usage"
      },
      {
        label: "Erreurs fréquentes avec Archon",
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
            text: "Archon est un moteur de workflows qui pilote des agents de code depuis le terminal ou une console web."
          },
          {
            type: "plain-terms",
            text: "Vous décrivez les étapes une fois, par exemple planifier, construire, tester et relire, et Archon les exécute avec votre agent puis s’arrête quand votre décision est nécessaire."
          }
        ],
        items: [
          "Licence MIT ; les abonnements aux modèles ou agents se paient chez leurs éditeurs.",
          "Version 0.21.2 du 29 décembre 2026 ; des commits de code ont suivi le 1er janvier 2027.",
          "Installation en une commande sur macOS, Linux et Windows.",
          "Chaque exécution sur un dépôt dispose par défaut de son propre worktree et de sa branche.",
          "Les étapes de validation mettent l’exécution en pause jusqu’à votre décision."
        ],
        callouts: [
          {
            type: "note",
            text: "D’après le site officiel, la documentation et le dépôt, lus le 1er janvier 2027. PromptQuorum n’a ni installé ni testé Archon."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Avant d’installer Archon",
        content: "**Décidez où l’agent peut s’exécuter et réglez la télémétrie avant le premier workflow.**",
        items: [
          "Mises à jour de sécurité : si vous utilisez `archon serve`, prenez la [v0.21.2](https://github.com/coleam00/Archon/releases/tag/v0.21.2) ou plus récente. Ses notes de version indiquent qu’un site ouvert dans votre navigateur pouvait appeler un serveur Archon et lancer un workflow, qui exécute des commandes.",
          "Permissions : selon la [documentation de sécurité](https://archon.diy/reference/security/), Archon lance le SDK de Claude Code en mode bypassPermissions. L’agent modifie des fichiers et exécute des commandes sans demander.",
          "Isolation : un worktree git garde les modifications hors de votre copie de travail, mais ce n’est pas une barrière de sécurité ni réseau. Les commandes tournent sur la machine hôte. Les projets dossier s’exécutent sur place ; le conteneur est optionnel.",
          "Agents et comptes : les binaires publiés n’incluent aucun fournisseur d’IA. Vous ajoutez Claude, Codex ou Pi et vous connectez à chacun. La [page d’installation](https://archon.diy/getting-started/installation/) indique que les binaires x64 exigent un processeur avec AVX2.",
          "Télémétrie : des événements anonymes sur les workflows, les modèles et les résultats sont actifs par défaut ; le projet indique ne pas envoyer le code, les prompts ni les messages. Désactivez-les avec ARCHON_TELEMETRY_DISABLED=1 ou DO_NOT_TRACK=1.",
          "Confidentialité : archon.diy n’a ni politique de confidentialité ni conditions (les deux adresses renvoyaient une erreur 404 le 1er janvier 2027) ; les champs de télémétrie figurent dans la documentation."
        ],
        note: "Ces points concernent la version 0.21.2 et la documentation lue le 1er janvier 2027."
      },
      overview: {
        id: "what-is-archon",
        title: "Qu’est-ce qu’Archon ?",
        content: [
          "**Archon traite une tâche de code comme un graphe d’étapes : prompts d’agent, étapes shell ou script et points où une personne décide.** Par défaut, une exécution sur un dépôt obtient son propre worktree et sa branche.",
          "Le produit actuel diffère du premier Archon, un outil Python de gestion de tâches et de recherche documentaire conservé sur une [branche d’archive](https://github.com/coleam00/Archon/tree/archive/v1-task-management-rag)."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Où l’obtenir",
        content: [
          "**Installez depuis le [site officiel](https://archon.diy/) ou prenez un binaire de la [dernière version](https://github.com/coleam00/Archon/releases/tag/v0.21.2).**"
        ],
        columns: [
          "Source",
          "Où"
        ],
        rows: [
          {
            Source: "Site officiel",
            "Où": "[archon.diy](https://archon.diy/)"
          },
          {
            Source: "macOS et Linux",
            "Où": "curl -fsSL https://archon.diy/install | bash"
          },
          {
            Source: "Windows (PowerShell)",
            "Où": "irm https://archon.diy/install.ps1 | iex"
          },
          {
            Source: "Homebrew",
            "Où": "brew install coleam00/archon/archon"
          },
          {
            Source: "Code source",
            "Où": "[GitHub](https://github.com/coleam00/Archon)"
          }
        ],
        note: "Avec Homebrew, ajoutez ensuite un fournisseur avec archon setup. Lisez un script d’installation avant de le transmettre à un shell."
      },
      setup: {
        id: "setup",
        title: "Installer Archon",
        content: "**Installez d’abord un agent de code, puis Archon et son plugin de fournisseur.**",
        numberedItems: [
          "Installez Claude Code ou Codex et connectez-vous, ou prévoyez Pi.",
          "Installez Archon avec `curl -fsSL https://archon.diy/install | bash` (macOS, Linux) ou `irm https://archon.diy/install.ps1 | iex` (Windows).",
          "Ajoutez les fournisseurs quand l’installateur le demande, ou lancez `archon provider add claude`.",
          "Vérifiez avec `archon version` et `archon doctor`.",
          "Dans un dépôt git, lancez `cd your-project && archon project add --path . --name your-project`.",
          "Démarrez une exécution avec `archon workflow run --workflow archon-investigate --project your-project --message \"Why does the login test fail?\"`."
        ],
        note: "Source : [démarrage rapide](https://archon.diy/getting-started/quick-start/)."
      },
      hardware: {
        id: "hardware",
        title: "Configuration requise pour Archon",
        content: "**Archon fonctionne sur macOS, Linux et Windows ; les binaires x64 exigent un processeur avec AVX2.**",
        items: [
          "Les anciens processeurs x64 et les machines virtuelles masquant AVX2 doivent installer depuis les sources, selon la [page d’installation](https://archon.diy/getting-started/installation/).",
          "Les installations rapides ARM64 ne sont pas concernées.",
          "Le modèle tourne chez votre fournisseur ou, via Pi, sur un serveur local."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Modèles locaux dans Archon",
        content: "**Les modèles locaux passent par le fournisseur Pi ; le point d’accès se déclare dans Pi, pas dans Archon.**",
        items: [
          "Ajoutez Pi avec `archon provider add pi`.",
          "Déclarez un serveur local comme Ollama, LM Studio ou llama.cpp dans `~/.pi/agent/models.json`.",
          "Référencez-le dans un workflow sous la forme `<pi-provider-id>/<model-id>`.",
          "Source : [guide des assistants IA](https://archon.diy/getting-started/ai-assistants/)."
        ]
      },
      features: {
        id: "key-features",
        title: "Fonctions et modèles locaux",
        content: [
          "**Le projet documente ces fonctions.**"
        ],
        items: [
          "Workflows YAML avec boucles, étapes de validation et reprise des exécutions.",
          "Ligne de commande et console web lancée avec archon serve ; les installations SQLite écoutent sur 127.0.0.1 tant qu’aucun hôte n’est défini.",
          "Adaptateurs GitHub et Slack, et une API REST.",
          "Des serveurs MCP peuvent être déclarés pour des étapes précises.",
          "Modèles locaux via le [fournisseur Pi](https://archon.diy/getting-started/ai-assistants/), par exemple Ollama, LM Studio ou llama.cpp.",
          "SQLite par défaut, PostgreSQL en option ; une image Docker pour un serveur."
        ]
      },
      usage: {
        id: "usage",
        title: "Exemples d’utilisation d’Archon",
        content: "**La ligne de commande lance les exécutions, la console web les affiche.**",
        items: [
          "`archon workflow list` affiche les workflows disponibles.",
          "`archon-investigate` remonte une question dans votre code et laisse le dépôt tel quel.",
          "`archon workflow attention` liste les exécutions en pause ; répondez avec `archon workflow answer`.",
          "`archon serve` ouvre la console dans le navigateur.",
          "`archon-ship` mène un ticket à une pull request relue ; ajoutez d’abord le plugin forge."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs fréquentes avec Archon",
        content: "**Elles viennent de la documentation d’installation, des fournisseurs et de mise à niveau.**",
        items: [
          "Lancer une exécution sans avoir ajouté le fournisseur : elle échoue avant de démarrer et nomme la commande.",
          "Mettre à jour la CLI sans relancer `archon provider add` pour chaque fournisseur.",
          "Exécuter des nœuds Claude avec Claude Code antérieur à 2.1.327 après le passage à 0.21.",
          "Attendre les webhooks après la mise à niveau sans avoir lancé `archon event move` ([guide de mise à niveau](https://archon.diy/upgrading/0-21/)).",
          "Utiliser une connexion Claude Pro ou Max via Pi, ce qui n’est pas pris en charge."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Concurrents et alternatives",
        columns: [
          "Outil",
          "Interface",
          "Licence",
          "Quand le préférer"
        ],
        rows: [
          {
            Outil: "[Dagu](/fr/power-local-llm/dagu-review)",
            Interface: "Desktop, Web, CLI",
            Licence: "GPL 3.0",
            "Quand le préférer": "Tâches planifiées générales en YAML, sans priorité aux agents de code."
          },
          {
            Outil: "[Kestra](/fr/power-local-llm/kestra-review)",
            Interface: "Web, CLI",
            Licence: "Apache-2.0",
            "Quand le préférer": "Orchestration sur serveur de traitements de données et d’automatisations récurrents."
          },
          {
            Outil: "[Emdash](/fr/power-local-llm/emdash-review)",
            Interface: "Desktop",
            Licence: "Apache-2.0",
            "Quand le préférer": "Plusieurs agents de code en parallèle dans une application de bureau."
          },
          {
            Outil: "[opcode](/fr/power-local-llm/opcode-review)",
            Interface: "Desktop",
            Licence: "AGPL-3.0",
            "Quand le préférer": "Une interface de bureau pour les sessions Claude Code."
          }
        ],
        note: "Licences et interfaces telles qu’indiquées dans l’annuaire PromptQuorum."
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "Archon est-il gratuit ?",
            a: "Le logiciel est sous licence MIT. Claude, Codex ou tout modèle hébergé est facturé par son éditeur."
          },
          {
            q: "Archon fonctionne-t-il entièrement hors ligne ?",
            a: "Archon tourne sur votre machine. Claude et Codex utilisent des services en ligne ; des modèles locaux sont possibles via Pi."
          },
          {
            q: "L’application Archon est-elle sûre ?",
            a: "Avec prudence. L’agent accède aux fichiers et au shell, et Pi charge aussi les extensions présentes dans le dépôt sauf si vous les désactivez."
          },
          {
            q: "Comment couper la télémétrie ?",
            a: "Définissez ARCHON_TELEMETRY_DISABLED=1 dans votre environnement ou dans ~/.archon/.env, puis vérifiez avec archon telemetry status."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "**Archon convient aux développeurs qui veulent les mêmes étapes de plan, de construction et de relecture à chaque usage d’un agent de code.** Exécutez-le là où l’agent a le droit de modifier et de lancer tout ce qu’il atteint, idéalement une machine séparée ou un conteneur, et coupez la télémétrie si vous n’en voulez pas. Si vous utilisez archon serve, prenez la version 0.21.2 ou plus récente."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Démarrage rapide](https://archon.diy/getting-started/quick-start/) et [guide de mise à niveau](https://archon.diy/upgrading/0-21/), consultés le 1er janvier 2027.",
          "[Site officiel](https://archon.diy/)",
          "[Référence de sécurité](https://archon.diy/reference/security/)",
          "[Installation](https://archon.diy/getting-started/installation/)",
          "[Fournisseurs d’IA](https://archon.diy/getting-started/ai-assistants/)",
          "[Dépôt et README](https://github.com/coleam00/Archon)",
          "[Version 0.21.2](https://github.com/coleam00/Archon/releases/tag/v0.21.2)"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "À lire aussi",
        items: [
          "[Annuaire des applications d’IA locale](/fr/directory)",
          "[Avis Dagu](/fr/power-local-llm/dagu-review)",
          "[Avis Emdash](/fr/power-local-llm/emdash-review)",
          "[Comparatif des outils de code et de développement en IA locale](/fr/power-local-llm/local-llm-code-development-compared)"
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
    title: "Reseña de Archon: flujos YAML para agentes de código",
    seoTitle: "Reseña de Archon: flujos YAML para agentes de código",
    intro: "[Archon](https://archon.diy/) es una herramienta gratuita con licencia MIT, publicada por la cuenta de GitHub coleam00, que hace que agentes de código como Claude Code, Codex y Pi sigan flujos escritos en YAML. Se ejecuta en tu equipo o servidor, mientras los agentes llaman al proveedor de modelos en el que inicias sesión. Esta reseña se basa en la web oficial, la documentación y el repositorio.",
    metaDescription: "Reseña de Archon: Claude Code, Codex o Pi en flujos YAML repetibles con aprobaciones. Instalación, modelos locales, modo de permisos y errores habituales.",
    twitterDescription: "Reseña de Archon: Claude Code, Codex o Pi en flujos YAML repetibles con aprobaciones. Instalación, modelos locales, modo de permisos y errores habituales.",
    audience: "Desarrolladores y equipos pequeños que ya usan un agente de código y quieren pasos repetibles, puntos de revisión y registro de ejecuciones.",
    readTime: "6 min de lectura",
    educationalLevel: "Advanced",
    affiliateDisclosure: false,
    primaryTerm: "Archon review",
    targetKeywords: [
      "análisis archon",
      "archon flujos agente de código",
      "archon claude code",
      "archon modelo local",
      "archon telemetría",
      "instalar archon"
    ],
    current_models_mentioned: [
      "Claude",
      "Codex",
      "Ollama"
    ],
    current_hardware_mentioned: [
      "x64 with AVX2",
      "ARM64"
    ],
    leadAnswerBlock: "**Archon es un motor gratuito de código abierto que guía a Claude Code, Codex y Pi por flujos YAML repetibles con aprobaciones y da a cada ejecución sobre un repositorio su propio worktree de git.** **Lo primero que revisar: su agente Claude actúa sin pedir permiso y un worktree de git no lo aísla.**",
    quickAnswerTop: {
      es: {
        question: "¿Archon funciona con modelos locales?",
        answer: "Sí, mediante el proveedor Pi, que según la documentación llega a servidores locales como LM Studio, Ollama y llama.cpp. Claude y Codex usan sus propias cuentas. Lo distintivo de Archon: los mismos pasos se ejecutan siempre y se detienen donde quieres decidir.",
        bullets: [
          "Añade Pi con archon provider add pi.",
          "Los puntos de acceso locales se declaran en el archivo de modelos de Pi.",
          "Claude y Codex se instalan y conectan por separado."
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
        label: "Antes de instalar",
        anchor: "before-you-install"
      },
      {
        label: "¿Qué es Archon?",
        anchor: "what-is-archon"
      },
      {
        label: "Dónde conseguirlo",
        anchor: "get-it"
      },
      {
        label: "Cómo instalar Archon",
        anchor: "setup"
      },
      {
        label: "Requisitos de Archon",
        anchor: "hardware"
      },
      {
        label: "Modelos locales en Archon",
        anchor: "local-models"
      },
      {
        label: "Funciones",
        anchor: "key-features"
      },
      {
        label: "Ejemplos de uso de Archon",
        anchor: "usage"
      },
      {
        label: "Errores habituales con Archon",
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
            text: "Archon es un motor de flujos que maneja agentes de código desde la terminal o una consola web."
          },
          {
            type: "plain-terms",
            text: "Describes los pasos una vez, por ejemplo planificar, construir, probar y revisar, y Archon los ejecuta con tu agente y se detiene cuando necesita tu decisión."
          }
        ],
        items: [
          "Licencia MIT; las suscripciones de modelos o agentes se pagan a sus proveedores.",
          "Versión 0.21.2 del 29 de diciembre de 2026; hubo commits de código el 1 de enero de 2027.",
          "Se instala con un comando en macOS, Linux y Windows.",
          "Cada ejecución sobre un repositorio tiene por defecto su propio worktree y rama.",
          "Los pasos de aprobación pausan la ejecución hasta que decidas."
        ],
        callouts: [
          {
            type: "note",
            text: "Basado en la web oficial, la documentación y el repositorio, leídos el 1 de enero de 2027. PromptQuorum no ha instalado ni probado Archon."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar Archon",
        content: "**Decide dónde puede ejecutarse el agente y ajusta la telemetría antes del primer flujo.**",
        items: [
          "Actualizaciones de seguridad: si usas `archon serve`, emplea [v0.21.2](https://github.com/coleam00/Archon/releases/tag/v0.21.2) o posterior. Según sus notas, una web abierta en tu navegador podía llamar a un servidor Archon y lanzar un flujo, que ejecuta comandos.",
          "Permisos: según la [documentación de seguridad](https://archon.diy/reference/security/), Archon ejecuta el SDK de Claude Code en modo bypassPermissions. El agente cambia archivos y ejecuta comandos sin preguntar.",
          "Aislamiento: un worktree de git mantiene los cambios fuera de tu copia de trabajo, pero no es una barrera de seguridad ni de red. Los comandos se ejecutan en el equipo anfitrión. Los proyectos de carpeta corren en su sitio; el contenedor es opcional.",
          "Agentes y cuentas: los binarios publicados no incluyen proveedores de IA. Añades Claude, Codex o Pi e inicias sesión en cada uno. La [página de instalación](https://archon.diy/getting-started/installation/) indica que los binarios x64 necesitan una CPU con AVX2.",
          "Telemetría: los eventos anónimos sobre flujos, modelos y resultados vienen activados; según el proyecto no se envían código, prompts ni mensajes. Desactívalos con ARCHON_TELEMETRY_DISABLED=1 o DO_NOT_TRACK=1.",
          "Privacidad: archon.diy no tiene política de privacidad ni condiciones (ambas direcciones devolvían 404 el 1 de enero de 2027); los campos de telemetría están en la documentación."
        ],
        note: "Estos puntos se refieren a la versión 0.21.2 y a la documentación leída el 1 de enero de 2027."
      },
      overview: {
        id: "what-is-archon",
        title: "¿Qué es Archon?",
        content: [
          "**Archon trata una tarea de programación como un grafo de pasos: prompts de agente, pasos de shell o script y momentos en los que decide una persona.** Por defecto, cada ejecución sobre un repositorio recibe su propio worktree y rama.",
          "El producto actual es distinto del primer Archon, una herramienta en Python de gestión de tareas y recuperación que se conserva en una [rama de archivo](https://github.com/coleam00/Archon/tree/archive/v1-task-management-rag)."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Dónde conseguirlo",
        content: [
          "**Instálalo desde la [web oficial](https://archon.diy/) o descarga un binario de la [última versión](https://github.com/coleam00/Archon/releases/tag/v0.21.2).**"
        ],
        columns: [
          "Fuente",
          "Dónde"
        ],
        rows: [
          {
            Fuente: "Web oficial",
            "Dónde": "[archon.diy](https://archon.diy/)"
          },
          {
            Fuente: "macOS y Linux",
            "Dónde": "curl -fsSL https://archon.diy/install | bash"
          },
          {
            Fuente: "Windows (PowerShell)",
            "Dónde": "irm https://archon.diy/install.ps1 | iex"
          },
          {
            Fuente: "Homebrew",
            "Dónde": "brew install coleam00/archon/archon"
          },
          {
            Fuente: "Código fuente",
            "Dónde": "[GitHub](https://github.com/coleam00/Archon)"
          }
        ],
        note: "Con Homebrew, añade después un proveedor con archon setup. Lee un script de instalación antes de pasarlo a una shell."
      },
      setup: {
        id: "setup",
        title: "Cómo instalar Archon",
        content: "**Instala primero un agente de código y después Archon y su plugin de proveedor.**",
        numberedItems: [
          "Instala Claude Code o Codex e inicia sesión, o prevé usar Pi.",
          "Instala Archon con `curl -fsSL https://archon.diy/install | bash` (macOS, Linux) o `irm https://archon.diy/install.ps1 | iex` (Windows).",
          "Añade proveedores cuando el instalador lo pida, o ejecuta `archon provider add claude`.",
          "Comprueba con `archon version` y `archon doctor`.",
          "En un repositorio git ejecuta `cd your-project && archon project add --path . --name your-project`.",
          "Inicia una ejecución con `archon workflow run --workflow archon-investigate --project your-project --message \"Why does the login test fail?\"`."
        ],
        note: "Fuente: [inicio rápido](https://archon.diy/getting-started/quick-start/)."
      },
      hardware: {
        id: "hardware",
        title: "Requisitos de Archon",
        content: "**Archon funciona en macOS, Linux y Windows; los binarios x64 necesitan una CPU con AVX2.**",
        items: [
          "Las CPU x64 antiguas y las máquinas virtuales que ocultan AVX2 deben instalar desde el código, según la [página de instalación](https://archon.diy/getting-started/installation/).",
          "Las instalaciones rápidas ARM64 no se ven afectadas.",
          "El modelo se ejecuta en tu proveedor o, mediante Pi, en un servidor local."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Modelos locales en Archon",
        content: "**Los modelos locales funcionan con el proveedor Pi; el endpoint se registra en Pi, no en Archon.**",
        items: [
          "Añade Pi con `archon provider add pi`.",
          "Registra un servidor local como Ollama, LM Studio o llama.cpp en `~/.pi/agent/models.json`.",
          "Refiérete a él en un flujo como `<pi-provider-id>/<model-id>`.",
          "Fuente: [guía de asistentes de IA](https://archon.diy/getting-started/ai-assistants/)."
        ]
      },
      features: {
        id: "key-features",
        title: "Funciones y modelos locales",
        content: [
          "**El proyecto documenta estas funciones.**"
        ],
        items: [
          "Flujos YAML con bucles, pasos de aprobación y ejecuciones reanudables.",
          "Línea de comandos y consola web iniciada con archon serve; las instalaciones con SQLite escuchan en 127.0.0.1 salvo que definas un host.",
          "Adaptadores para GitHub y Slack, y una API REST.",
          "Se pueden declarar servidores MCP para pasos concretos.",
          "Modelos locales mediante el [proveedor Pi](https://archon.diy/getting-started/ai-assistants/), por ejemplo Ollama, LM Studio o llama.cpp.",
          "SQLite por defecto y PostgreSQL opcional; imagen Docker para servidores."
        ]
      },
      usage: {
        id: "usage",
        title: "Ejemplos de uso de Archon",
        content: "**La línea de comandos lanza ejecuciones y la consola web las muestra.**",
        items: [
          "`archon workflow list` muestra los flujos disponibles.",
          "`archon-investigate` rastrea una pregunta en tu código y deja el repositorio como estaba.",
          "`archon workflow attention` lista las ejecuciones en pausa; responde con `archon workflow answer`.",
          "`archon serve` abre la consola en el navegador.",
          "`archon-ship` lleva un issue hasta una pull request revisada; añade antes el plugin forge."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores habituales con Archon",
        content: "**Salen de la documentación de instalación, proveedores y actualización.**",
        items: [
          "Lanzar una ejecución sin añadir el proveedor: falla antes de empezar e indica el comando.",
          "Actualizar la CLI sin volver a ejecutar `archon provider add` para cada proveedor.",
          "Ejecutar nodos Claude con Claude Code anterior a 2.1.327 tras pasar a 0.21.",
          "Esperar webhooks tras actualizar sin haber ejecutado `archon event move` ([guía de actualización](https://archon.diy/upgrading/0-21/)).",
          "Usar un inicio de sesión Claude Pro o Max mediante Pi, que no está soportado."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Competidores y alternativas",
        columns: [
          "Herramienta",
          "Interfaz",
          "Licencia",
          "Cuándo encaja mejor"
        ],
        rows: [
          {
            Herramienta: "[Dagu](/es/power-local-llm/dagu-review)",
            Interfaz: "Desktop, Web, CLI",
            Licencia: "GPL 3.0",
            "Cuándo encaja mejor": "Tareas programadas generales en YAML, sin centrarse en agentes de código."
          },
          {
            Herramienta: "[Kestra](/es/power-local-llm/kestra-review)",
            Interfaz: "Web, CLI",
            Licencia: "Apache-2.0",
            "Cuándo encaja mejor": "Orquestación en servidor de trabajos recurrentes de datos y automatización."
          },
          {
            Herramienta: "[Emdash](/es/power-local-llm/emdash-review)",
            Interfaz: "Desktop",
            Licencia: "Apache-2.0",
            "Cuándo encaja mejor": "Varios agentes de código en paralelo en una aplicación de escritorio."
          },
          {
            Herramienta: "[opcode](/es/power-local-llm/opcode-review)",
            Interfaz: "Desktop",
            Licencia: "AGPL-3.0",
            "Cuándo encaja mejor": "Una interfaz de escritorio para las sesiones de Claude Code."
          }
        ],
        note: "Licencias e interfaces según el directorio de PromptQuorum."
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Archon es gratis?",
            a: "El software tiene licencia MIT. Claude, Codex o cualquier modelo alojado lo factura su proveedor."
          },
          {
            q: "¿Funciona Archon totalmente sin conexión?",
            a: "Archon se ejecuta en tu equipo. Claude y Codex usan servicios en la nube; los modelos locales son posibles con Pi."
          },
          {
            q: "¿Es segura la app Archon?",
            a: "Con cuidado. El agente accede a archivos y shell, y Pi también carga las extensiones del repositorio salvo que las desactives."
          },
          {
            q: "¿Cómo desactivo la telemetría?",
            a: "Define ARCHON_TELEMETRY_DISABLED=1 en tu entorno o en ~/.archon/.env y compruébalo con archon telemetry status."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "**Archon encaja con desarrolladores que quieren los mismos pasos de plan, construcción y revisión cada vez que usan un agente de código.** Ejecútalo donde el agente pueda cambiar y lanzar todo lo que alcance, idealmente una máquina aparte o un contenedor, y desactiva la telemetría si no la quieres. Si usas archon serve, emplea la versión 0.21.2 o posterior."
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[Inicio rápido](https://archon.diy/getting-started/quick-start/) y [guía de actualización](https://archon.diy/upgrading/0-21/), leídos el 1 de enero de 2027.",
          "[Web oficial](https://archon.diy/)",
          "[Referencia de seguridad](https://archon.diy/reference/security/)",
          "[Instalación](https://archon.diy/getting-started/installation/)",
          "[Proveedores de IA](https://archon.diy/getting-started/ai-assistants/)",
          "[Repositorio y README](https://github.com/coleam00/Archon)",
          "[Versión 0.21.2](https://github.com/coleam00/Archon/releases/tag/v0.21.2)"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Directorio de aplicaciones de IA local](/es/directory)",
          "[Análisis de Dagu](/es/power-local-llm/dagu-review)",
          "[Análisis de Emdash](/es/power-local-llm/emdash-review)",
          "[Comparativa de herramientas de código y desarrollo con IA local](/es/power-local-llm/local-llm-code-development-compared)"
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
    title: "Análise do Archon: fluxos YAML para agentes de código",
    seoTitle: "Análise do Archon: fluxos YAML para agentes de código",
    intro: "O [Archon](https://archon.diy/) é uma ferramenta gratuita com licença MIT, publicada pela conta coleam00 no GitHub, que faz agentes de código como Claude Code, Codex e Pi seguirem fluxos escritos em YAML. Ele roda na sua máquina ou servidor, enquanto os agentes chamam o provedor de modelos em que você entra. Esta análise se baseia no site oficial, na documentação e no repositório.",
    metaDescription: "Análise do Archon: Claude Code, Codex ou Pi em fluxos YAML repetíveis com aprovações. Instalação, modelos locais, modo de permissão e erros comuns.",
    twitterDescription: "Análise do Archon: Claude Code, Codex ou Pi em fluxos YAML repetíveis com aprovações. Instalação, modelos locais, modo de permissão e erros comuns.",
    audience: "Desenvolvedores e equipes pequenas que já usam um agente de código e querem etapas repetíveis, pontos de revisão e histórico de execuções.",
    readTime: "6 min de leitura",
    educationalLevel: "Advanced",
    affiliateDisclosure: false,
    primaryTerm: "Archon review",
    targetKeywords: [
      "análise archon",
      "archon fluxo agente de código",
      "archon claude code",
      "archon modelo local",
      "archon telemetria",
      "instalar archon"
    ],
    current_models_mentioned: [
      "Claude",
      "Codex",
      "Ollama"
    ],
    current_hardware_mentioned: [
      "x64 with AVX2",
      "ARM64"
    ],
    leadAnswerBlock: "**O Archon é um motor gratuito de código aberto que conduz Claude Code, Codex e Pi por fluxos YAML repetíveis com aprovações e dá a cada execução em um repositório o próprio worktree do git.** **O que verificar primeiro: o agente Claude age sem pedir permissão, e um worktree do git não o isola.**",
    quickAnswerTop: {
      pt: {
        question: "O Archon funciona com modelos locais?",
        answer: "Sim, pelo provedor Pi, que segundo a documentação alcança servidores locais como LM Studio, Ollama e llama.cpp. Claude e Codex usam suas próprias contas. O diferencial do Archon: os mesmos passos rodam sempre e param onde você quer decidir.",
        bullets: [
          "Adicione o Pi com archon provider add pi.",
          "Os endpoints locais são registrados no arquivo de modelos do Pi.",
          "Claude e Codex são instalados e conectados à parte."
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
        label: "Antes de instalar",
        anchor: "before-you-install"
      },
      {
        label: "O que é o Archon?",
        anchor: "what-is-archon"
      },
      {
        label: "Onde obter",
        anchor: "get-it"
      },
      {
        label: "Como instalar o Archon",
        anchor: "setup"
      },
      {
        label: "Requisitos do Archon",
        anchor: "hardware"
      },
      {
        label: "Modelos locais no Archon",
        anchor: "local-models"
      },
      {
        label: "Recursos",
        anchor: "key-features"
      },
      {
        label: "Exemplos de uso do Archon",
        anchor: "usage"
      },
      {
        label: "Erros comuns com o Archon",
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
            text: "O Archon é um motor de fluxos que comanda agentes de código pelo terminal ou por um console web."
          },
          {
            type: "plain-terms",
            text: "Você descreve as etapas uma vez, por exemplo planejar, construir, testar e revisar, e o Archon as executa com seu agente e para quando precisa da sua decisão."
          }
        ],
        items: [
          "Licença MIT; assinaturas de modelos ou agentes são pagas aos fornecedores.",
          "Versão 0.21.2 de 29 de dezembro de 2026; houve commits de código em 1º de janeiro de 2027.",
          "Instala com um comando em macOS, Linux e Windows.",
          "Cada execução em um repositório ganha, por padrão, o próprio worktree e branch.",
          "Etapas de aprovação pausam a execução até você decidir."
        ],
        callouts: [
          {
            type: "note",
            text: "Com base no site oficial, na documentação e no repositório, lidos em 1º de janeiro de 2027. O PromptQuorum não instalou nem testou o Archon."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar o Archon",
        content: "**Decida onde o agente pode rodar e ajuste a telemetria antes do primeiro fluxo.**",
        items: [
          "Atualizações de segurança: se você usa `archon serve`, use a [v0.21.2](https://github.com/coleam00/Archon/releases/tag/v0.21.2) ou mais nova. Segundo as notas, um site aberto no seu navegador podia chamar um servidor Archon e iniciar um fluxo, que executa comandos.",
          "Permissões: segundo a [documentação de segurança](https://archon.diy/reference/security/), o Archon executa o SDK do Claude Code no modo bypassPermissions. O agente altera arquivos e executa comandos sem perguntar.",
          "Isolamento: um worktree do git mantém as alterações fora da sua cópia de trabalho, mas não é uma barreira de segurança nem de rede. Os comandos rodam no próprio computador. Projetos de pasta rodam no local; o contêiner é opcional.",
          "Agentes e contas: os binários publicados não trazem provedores de IA. Você adiciona Claude, Codex ou Pi e entra em cada um. A [página de instalação](https://archon.diy/getting-started/installation/) informa que os binários x64 exigem CPU com AVX2.",
          "Telemetria: eventos anônimos sobre fluxos, modelos e resultados vêm ativados; segundo o projeto, código, prompts e mensagens não são enviados. Desative com ARCHON_TELEMETRY_DISABLED=1 ou DO_NOT_TRACK=1.",
          "Privacidade: o archon.diy não tem política de privacidade nem termos (os dois endereços retornavam 404 em 1º de janeiro de 2027); os campos de telemetria estão na documentação."
        ],
        note: "Esses pontos se referem à versão 0.21.2 e à documentação lida em 1º de janeiro de 2027."
      },
      overview: {
        id: "what-is-archon",
        title: "O que é o Archon?",
        content: [
          "**O Archon trata uma tarefa de programação como um grafo de etapas: prompts de agente, etapas de shell ou script e pontos em que uma pessoa decide.** Por padrão, cada execução em um repositório ganha worktree e branch próprios.",
          "O produto atual é diferente do primeiro Archon, uma ferramenta em Python de gestão de tarefas e recuperação mantida em um [branch de arquivo](https://github.com/coleam00/Archon/tree/archive/v1-task-management-rag)."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Onde obter",
        content: [
          "**Instale pelo [site oficial](https://archon.diy/) ou baixe um binário da [versão mais recente](https://github.com/coleam00/Archon/releases/tag/v0.21.2).**"
        ],
        columns: [
          "Fonte",
          "Onde"
        ],
        rows: [
          {
            Fonte: "Site oficial",
            Onde: "[archon.diy](https://archon.diy/)"
          },
          {
            Fonte: "macOS e Linux",
            Onde: "curl -fsSL https://archon.diy/install | bash"
          },
          {
            Fonte: "Windows (PowerShell)",
            Onde: "irm https://archon.diy/install.ps1 | iex"
          },
          {
            Fonte: "Homebrew",
            Onde: "brew install coleam00/archon/archon"
          },
          {
            Fonte: "Código-fonte",
            Onde: "[GitHub](https://github.com/coleam00/Archon)"
          }
        ],
        note: "Com o Homebrew, adicione depois um provedor com archon setup. Leia um script de instalação antes de enviá-lo a um shell."
      },
      setup: {
        id: "setup",
        title: "Como instalar o Archon",
        content: "**Instale primeiro um agente de código, depois o Archon e o plugin do provedor.**",
        numberedItems: [
          "Instale o Claude Code ou o Codex e entre na conta, ou planeje usar o Pi.",
          "Instale o Archon com `curl -fsSL https://archon.diy/install | bash` (macOS, Linux) ou `irm https://archon.diy/install.ps1 | iex` (Windows).",
          "Adicione provedores quando o instalador perguntar, ou rode `archon provider add claude`.",
          "Confira com `archon version` e `archon doctor`.",
          "Em um repositório git, rode `cd your-project && archon project add --path . --name your-project`.",
          "Inicie uma execução com `archon workflow run --workflow archon-investigate --project your-project --message \"Why does the login test fail?\"`."
        ],
        note: "Fonte: [início rápido](https://archon.diy/getting-started/quick-start/)."
      },
      hardware: {
        id: "hardware",
        title: "Requisitos do Archon",
        content: "**O Archon roda em macOS, Linux e Windows; binários x64 exigem CPU com AVX2.**",
        items: [
          "CPUs x64 antigas e máquinas virtuais que escondem AVX2 precisam instalar pelo código-fonte, segundo a [página de instalação](https://archon.diy/getting-started/installation/).",
          "Instalações rápidas ARM64 não são afetadas.",
          "O modelo roda no seu provedor ou, via Pi, em um servidor local."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Modelos locais no Archon",
        content: "**Modelos locais passam pelo provedor Pi; o endpoint é registrado no Pi, não no Archon.**",
        items: [
          "Adicione o Pi com `archon provider add pi`.",
          "Registre um servidor local como Ollama, LM Studio ou llama.cpp em `~/.pi/agent/models.json`.",
          "Referencie-o no fluxo como `<pi-provider-id>/<model-id>`.",
          "Fonte: [guia de assistentes de IA](https://archon.diy/getting-started/ai-assistants/)."
        ]
      },
      features: {
        id: "key-features",
        title: "Recursos e modelos locais",
        content: [
          "**O projeto documenta estes recursos.**"
        ],
        items: [
          "Fluxos YAML com laços, etapas de aprovação e execuções que podem ser retomadas.",
          "Linha de comando e console web iniciado com archon serve; instalações com SQLite escutam em 127.0.0.1 se nenhum host for definido.",
          "Adaptadores para GitHub e Slack, e uma API REST.",
          "É possível declarar servidores MCP para etapas específicas.",
          "Modelos locais pelo [provedor Pi](https://archon.diy/getting-started/ai-assistants/), por exemplo Ollama, LM Studio ou llama.cpp.",
          "SQLite por padrão e PostgreSQL opcional; imagem Docker para servidores."
        ]
      },
      usage: {
        id: "usage",
        title: "Exemplos de uso do Archon",
        content: "**A linha de comando inicia execuções e o console web as mostra.**",
        items: [
          "`archon workflow list` mostra os fluxos disponíveis.",
          "`archon-investigate` rastreia uma pergunta no seu código e deixa o repositório como estava.",
          "`archon workflow attention` lista execuções pausadas; responda com `archon workflow answer`.",
          "`archon serve` abre o console no navegador.",
          "`archon-ship` leva uma issue até um pull request revisado; adicione antes o plugin forge."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns com o Archon",
        content: "**Vêm da documentação de instalação, provedores e atualização.**",
        items: [
          "Iniciar uma execução sem adicionar o provedor: ela falha antes de começar e informa o comando.",
          "Atualizar a CLI sem rodar `archon provider add` de novo para cada provedor.",
          "Rodar nós Claude com Claude Code anterior à 2.1.327 após ir para a 0.21.",
          "Esperar webhooks depois de atualizar sem ter rodado `archon event move` ([guia de atualização](https://archon.diy/upgrading/0-21/)).",
          "Usar login Claude Pro ou Max pelo Pi, o que não é suportado."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Concorrentes e alternativas",
        columns: [
          "Ferramenta",
          "Interface",
          "Licença",
          "Quando combina mais"
        ],
        rows: [
          {
            Ferramenta: "[Dagu](/pt/power-local-llm/dagu-review)",
            Interface: "Desktop, Web, CLI",
            "Licença": "GPL 3.0",
            "Quando combina mais": "Tarefas agendadas gerais em YAML, sem foco em agentes de código."
          },
          {
            Ferramenta: "[Kestra](/pt/power-local-llm/kestra-review)",
            Interface: "Web, CLI",
            "Licença": "Apache-2.0",
            "Quando combina mais": "Orquestração em servidor de rotinas recorrentes de dados e automação."
          },
          {
            Ferramenta: "[Emdash](/pt/power-local-llm/emdash-review)",
            Interface: "Desktop",
            "Licença": "Apache-2.0",
            "Quando combina mais": "Vários agentes de código lado a lado em um aplicativo de desktop."
          },
          {
            Ferramenta: "[opcode](/pt/power-local-llm/opcode-review)",
            Interface: "Desktop",
            "Licença": "AGPL-3.0",
            "Quando combina mais": "Uma interface de desktop para sessões do Claude Code."
          }
        ],
        note: "Licenças e interfaces conforme o diretório do PromptQuorum."
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "O Archon é gratuito?",
            a: "O software tem licença MIT. Claude, Codex ou qualquer modelo hospedado é cobrado pelo respectivo fornecedor."
          },
          {
            q: "O Archon funciona totalmente offline?",
            a: "O Archon roda na sua máquina. Claude e Codex usam serviços em nuvem; modelos locais são possíveis com o Pi."
          },
          {
            q: "O app Archon é seguro?",
            a: "Com cuidado. O agente acessa arquivos e shell, e o Pi também carrega extensões do repositório, a menos que você as desative."
          },
          {
            q: "Como desativo a telemetria?",
            a: "Defina ARCHON_TELEMETRY_DISABLED=1 no ambiente ou em ~/.archon/.env e confira com archon telemetry status."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: "**O Archon combina com desenvolvedores que querem as mesmas etapas de plano, construção e revisão sempre que usam um agente de código.** Rode-o onde o agente possa alterar e executar tudo o que alcançar, de preferência em máquina separada ou contêiner, e desative a telemetria se não a quiser. Se você usa archon serve, use a versão 0.21.2 ou mais nova."
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[Início rápido](https://archon.diy/getting-started/quick-start/) e [guia de atualização](https://archon.diy/upgrading/0-21/), lidos em 1º de janeiro de 2027.",
          "[Site oficial](https://archon.diy/)",
          "[Referência de segurança](https://archon.diy/reference/security/)",
          "[Instalação](https://archon.diy/getting-started/installation/)",
          "[Provedores de IA](https://archon.diy/getting-started/ai-assistants/)",
          "[Repositório e README](https://github.com/coleam00/Archon)",
          "[Versão 0.21.2](https://github.com/coleam00/Archon/releases/tag/v0.21.2)"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leia também",
        items: [
          "[Diretório de apps de IA local](/pt/directory)",
          "[Análise do Dagu](/pt/power-local-llm/dagu-review)",
          "[Análise do Emdash](/pt/power-local-llm/emdash-review)",
          "[Comparativo de ferramentas de código e desenvolvimento com IA local](/pt/power-local-llm/local-llm-code-development-compared)"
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
    title: "Archonレビュー：YAMLで繰り返せるエージェント作業",
    seoTitle: "Archonレビュー：YAMLで繰り返せるエージェント作業",
    intro: "[Archon](https://archon.diy/)は、GitHubアカウントcoleam00が公開するMITライセンスの無料ツールです。Claude Code、Codex、Piといったコーディングエージェントを、YAMLで書いたワークフローに沿って動かします。Archon自体は自分のPCやサーバーで動き、エージェントはサインインしたモデル提供元を呼び出します。本レビューは公式サイト、ドキュメント、リポジトリに基づいています。",
    metaDescription: "Archonレビュー。Claude Code、Codex、Piを承認付きのYAMLワークフローで繰り返し実行。導入手順、ローカルモデル、権限モード、よくあるミスを解説。",
    twitterDescription: "Archonレビュー。Claude Code、Codex、Piを承認付きのYAMLワークフローで繰り返し実行。導入手順、ローカルモデル、権限モード、よくあるミスを解説。",
    audience: "すでにコーディングエージェントを使っていて、手順の再現性、承認ポイント、実行記録がほしい開発者や小規模チーム。",
    readTime: "6分で読める",
    educationalLevel: "Advanced",
    affiliateDisclosure: false,
    primaryTerm: "Archon review",
    targetKeywords: [
      "archon レビュー",
      "archon コーディングエージェント ワークフロー",
      "archon claude code",
      "archon ローカルモデル",
      "archon テレメトリ",
      "archon インストール"
    ],
    current_models_mentioned: [
      "Claude",
      "Codex",
      "Ollama"
    ],
    current_hardware_mentioned: [
      "x64 with AVX2",
      "ARM64"
    ],
    leadAnswerBlock: "**ArchonはClaude Code、Codex、Piを承認ステップ付きの繰り返し使えるYAMLワークフローで動かす無料のオープンソースエンジンで、リポジトリでの実行ごとに専用のgitワークツリーを用意します。** **最初に確認したい点は、Claudeエージェントが許可確認なしで動作し、git worktreeでは隔離されないことです。**",
    quickAnswerTop: {
      ja: {
        question: "Archonはローカルモデルで使えますか？",
        answer: "はい。Piプロバイダー経由で、ドキュメントによればLM Studio、Ollama、llama.cppなどのローカルサーバーに接続できます。ClaudeとCodexはそれぞれのアカウントを使います。Archonの特長は、同じ手順が毎回実行され、判断したい箇所で停止することです。",
        bullets: [
          "archon provider add piでPiを追加します。",
          "ローカルの接続先はPiのモデル設定ファイルに登録します。",
          "ClaudeとCodexは別途インストールしてサインインします。"
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "すぐに答え",
        anchor: "quick-answer"
      },
      {
        label: "インストール前に",
        anchor: "before-you-install"
      },
      {
        label: "Archonとは",
        anchor: "what-is-archon"
      },
      {
        label: "入手方法",
        anchor: "get-it"
      },
      {
        label: "Archonの導入手順",
        anchor: "setup"
      },
      {
        label: "Archonの動作要件",
        anchor: "hardware"
      },
      {
        label: "Archonのローカルモデル",
        anchor: "local-models"
      },
      {
        label: "機能",
        anchor: "key-features"
      },
      {
        label: "Archonの使い方の例",
        anchor: "usage"
      },
      {
        label: "Archonでよくあるミス",
        anchor: "common-mistakes"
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
            text: "Archonは、ターミナルやWebコンソールからAIコーディングエージェントを動かすワークフローエンジンです。"
          },
          {
            type: "plain-terms",
            text: "計画、実装、テスト、レビューなどの手順を一度書けば、Archonがエージェントを使って実行し、判断が必要なところで止まります。"
          }
        ],
        items: [
          "ライセンスはMIT。モデルやエージェントの利用料は各社への支払いです。",
          "バージョン0.21.2は2026年12月29日公開。2027年1月1日にもコードのコミットがあります。",
          "macOS、Linux、Windowsにコマンド1つで導入できます。",
          "リポジトリでの実行には、既定で専用のgitワークツリーとブランチが割り当てられます。",
          "承認ステップは、判断するまで実行を止めます。"
        ],
        callouts: [
          {
            type: "note",
            text: "2027年1月1日に確認した公式サイト、ドキュメント、リポジトリに基づきます。PromptQuorumはインストールもテストもしていません。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Archonをインストールする前に",
        content: "**エージェントを動かしてよい場所を決め、最初のワークフローの前にテレメトリを設定してください。**",
        items: [
          "セキュリティ更新：`archon serve`を使う場合は[v0.21.2](https://github.com/coleam00/Archon/releases/tag/v0.21.2)以降にしてください。リリースノートによると、ブラウザーで開いたWebサイトがArchonサーバーを呼び出し、コマンドを実行するワークフローを開始できました。",
          "権限：[セキュリティ文書](https://archon.diy/reference/security/)によると、ArchonはClaude Code SDKをbypassPermissionsモードで実行します。エージェントは確認せずにファイルを変更し、コマンドを実行します。",
          "分離：git worktreeは変更を作業コピーから分けますが、セキュリティやネットワークの境界ではありません。コマンドはホスト上で動きます。フォルダープロジェクトはその場で実行され、コンテナ分離は任意設定です。",
          "エージェントとアカウント：配布バイナリにAIプロバイダーは含まれません。Claude、Codex、Piを追加して個別にサインインします。[インストールページ](https://archon.diy/getting-started/installation/)によると、x64版はAVX2対応CPUが必要です。",
          "テレメトリ：ワークフロー、モデル、結果に関する匿名イベントは初期状態で有効です。プロジェクトはコード、プロンプト、メッセージを送らないとしています。ARCHON_TELEMETRY_DISABLED=1かDO_NOT_TRACK=1で停止できます。",
          "プライバシー：archon.diyにはプライバシーポリシーも利用規約もありません（2027年1月1日時点で両アドレスは404）。テレメトリー項目はドキュメントに記載されています。"
        ],
        note: "バージョン0.21.2と2027年1月1日に確認した文書に基づく内容です。"
      },
      overview: {
        id: "what-is-archon",
        title: "Archonとは",
        content: [
          "**Archonは開発タスクを手順のグラフとして扱います。エージェントへの指示、シェルやスクリプトの処理、人が判断する地点で構成されます。** リポジトリに対する実行には、標準で専用のworktreeとブランチが作られます。",
          "現在の製品は、タスク管理と検索拡張のためのPython製だった初代Archonとは別物です。初代は[アーカイブブランチ](https://github.com/coleam00/Archon/tree/archive/v1-task-management-rag)に残されています。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "入手方法",
        content: [
          "**[公式サイト](https://archon.diy/)からインストールするか、[最新リリース](https://github.com/coleam00/Archon/releases/tag/v0.21.2)のバイナリを取得します。**"
        ],
        columns: [
          "入手元",
          "場所"
        ],
        rows: [
          {
            "入手元": "公式サイト",
            "場所": "[archon.diy](https://archon.diy/)"
          },
          {
            "入手元": "macOSとLinux",
            "場所": "curl -fsSL https://archon.diy/install | bash"
          },
          {
            "入手元": "Windows（PowerShell）",
            "場所": "irm https://archon.diy/install.ps1 | iex"
          },
          {
            "入手元": "Homebrew",
            "場所": "brew install coleam00/archon/archon"
          },
          {
            "入手元": "ソースコード",
            "場所": "[GitHub](https://github.com/coleam00/Archon)"
          }
        ],
        note: "Homebrewの場合は、その後archon setupでプロバイダーを追加します。インストールスクリプトはシェルに渡す前に内容を確認してください。"
      },
      setup: {
        id: "setup",
        title: "Archonの導入手順",
        content: "**先にコーディングエージェントを入れ、その後Archonとプロバイダープラグインを追加します。**",
        numberedItems: [
          "Claude CodeかCodexを導入してサインインします。Piを使う方法もあります。",
          "`curl -fsSL https://archon.diy/install | bash`（macOS、Linux）または`irm https://archon.diy/install.ps1 | iex`（Windows）でArchonを導入します。",
          "インストーラーの質問でプロバイダーを追加するか、`archon provider add claude`を実行します。",
          "`archon version`と`archon doctor`で確認します。",
          "gitリポジトリで`cd your-project && archon project add --path . --name your-project`を実行します。",
          "`archon workflow run --workflow archon-investigate --project your-project --message \"Why does the login test fail?\"`で実行を開始します。"
        ],
        note: "出典：[クイックスタート](https://archon.diy/getting-started/quick-start/)。"
      },
      hardware: {
        id: "hardware",
        title: "Archonの動作要件",
        content: "**ArchonはmacOS、Linux、Windowsで動作し、x64版にはAVX2対応CPUが必要です。**",
        items: [
          "古いx64 CPUやAVX2を隠す仮想マシンでは、[インストールページ](https://archon.diy/getting-started/installation/)のとおりソースから導入します。",
          "ARM64の簡易インストールは影響を受けません。",
          "モデルは提供元側、またはPi経由でローカルサーバーで動きます。"
        ]
      },
      localModels: {
        id: "local-models",
        title: "Archonのローカルモデル",
        content: "**ローカルモデルはPiプロバイダー経由で使い、接続先はArchonではなくPiに登録します。**",
        items: [
          "`archon provider add pi`でPiを追加します。",
          "Ollama、LM Studio、llama.cppなどのローカルサーバーを`~/.pi/agent/models.json`に登録します。",
          "ワークフローでは`<pi-provider-id>/<model-id>`で指定します。",
          "出典：[AIアシスタントの説明](https://archon.diy/getting-started/ai-assistants/)。"
        ]
      },
      features: {
        id: "key-features",
        title: "機能とローカルモデル",
        content: [
          "**プロジェクトは次の機能を説明しています。**"
        ],
        items: [
          "繰り返し、承認ステップ、再開できる実行に対応したYAMLワークフロー。",
          "コマンドラインとarchon serveで起動するWebコンソール。SQLite構成はホストを指定しない限り127.0.0.1で待ち受けます。",
          "GitHubとSlackのアダプター、REST API。",
          "ステップごとにMCPサーバーを指定できます。",
          "[Piプロバイダー](https://archon.diy/getting-started/ai-assistants/)経由のローカルモデル（Ollama、LM Studio、llama.cppなど）。",
          "標準はSQLite、PostgreSQLも選択可能。サーバー向けのDockerイメージあり。"
        ]
      },
      usage: {
        id: "usage",
        title: "Archonの使い方の例",
        content: "**コマンドラインで実行を開始し、Webコンソールで確認します。**",
        items: [
          "`archon workflow list`で利用できるワークフローを表示します。",
          "`archon-investigate`はコードをたどって質問を調べ、リポジトリを変更せずに終わります。",
          "`archon workflow attention`で停止中の実行を確認し、`archon workflow answer`で回答します。",
          "`archon serve`でブラウザーのコンソールを開きます。",
          "`archon-ship`は課題をレビュー済みのプルリクエストにします。先にforgeプラグインを追加してください。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Archonでよくあるミス",
        content: "**インストール、プロバイダー、アップグレードの文書に基づきます。**",
        items: [
          "プロバイダーを追加せずに実行する：開始前に失敗し、追加コマンドが表示されます。",
          "CLIを更新した後、各プロバイダーで`archon provider add`を再実行しない。",
          "0.21移行後、2.1.327より古いClaude CodeでClaudeノードを実行する。",
          "`archon event move`を実行せずに、更新後もWebhookが動くと考える（[アップグレードガイド](https://archon.diy/upgrading/0-21/)）。",
          "Pi経由でClaude ProやMaxのログインを使う（非対応）。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "競合と代替",
        columns: [
          "ツール",
          "画面",
          "ライセンス",
          "向いている場面"
        ],
        rows: [
          {
            "ツール": "[Dagu](/ja/power-local-llm/dagu-review)",
            "画面": "Desktop, Web, CLI",
            "ライセンス": "GPL 3.0",
            "向いている場面": "コーディングエージェントに限らない、YAMLでの定期ジョブ全般。"
          },
          {
            "ツール": "[Kestra](/ja/power-local-llm/kestra-review)",
            "画面": "Web, CLI",
            "ライセンス": "Apache-2.0",
            "向いている場面": "サーバーで定期的なデータ処理や自動化を管理したい場合。"
          },
          {
            "ツール": "[Emdash](/ja/power-local-llm/emdash-review)",
            "画面": "Desktop",
            "ライセンス": "Apache-2.0",
            "向いている場面": "複数のコーディングエージェントをデスクトップで並行して使う場合。"
          },
          {
            "ツール": "[opcode](/ja/power-local-llm/opcode-review)",
            "画面": "Desktop",
            "ライセンス": "AGPL-3.0",
            "向いている場面": "Claude Codeのセッションをデスクトップ画面で扱う場合。"
          }
        ],
        note: "ライセンスと画面はPromptQuorumのディレクトリ掲載内容です。"
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "Archonは無料ですか？",
            a: "ソフトウェアはMITライセンスです。ClaudeやCodex、その他のホスト型モデルは各社が課金します。"
          },
          {
            q: "完全にオフラインで動きますか？",
            a: "Archon自体は手元で動きます。ClaudeとCodexはクラウドを使い、ローカルモデルはPi経由で利用できます。"
          },
          {
            q: "Archonアプリは安全ですか？",
            a: "注意が必要です。エージェントはファイルとシェルにアクセスでき、Piは無効にしない限りリポジトリ内の拡張も読み込みます。"
          },
          {
            q: "テレメトリを止めるには？",
            a: "環境変数か~/.archon/.envにARCHON_TELEMETRY_DISABLED=1を設定し、archon telemetry statusで確認します。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "結論",
        content: "**コーディングエージェントを使うたびに、同じ計画、実装、レビューの手順を踏みたい開発者に向いています。** エージェントが届く範囲を自由に変更、実行してよい環境、できれば専用機かコンテナで動かし、不要ならテレメトリを止めてください。archon serveを使う場合はバージョン0.21.2以降にしてください。"
      },
      sources: {
        id: "sources",
        title: "出典",
        items: [
          "[クイックスタート](https://archon.diy/getting-started/quick-start/)と[アップグレードガイド](https://archon.diy/upgrading/0-21/)（2027年1月1日確認）。",
          "[公式サイト](https://archon.diy/)",
          "[セキュリティ資料](https://archon.diy/reference/security/)",
          "[インストール](https://archon.diy/getting-started/installation/)",
          "[AIプロバイダー](https://archon.diy/getting-started/ai-assistants/)",
          "[リポジトリとREADME](https://github.com/coleam00/Archon)",
          "[リリースv0.21.2](https://github.com/coleam00/Archon/releases/tag/v0.21.2)"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[ローカルAIアプリディレクトリ](/ja/directory)",
          "[Daguレビュー](/ja/power-local-llm/dagu-review)",
          "[Emdashレビュー](/ja/power-local-llm/emdash-review)",
          "[ローカルAIのコード・開発ツール比較](/ja/power-local-llm/local-llm-code-development-compared)"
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
    title: "Archon评测：可重复的 YAML 编程代理工作流",
    seoTitle: "Archon评测：可重复的 YAML 编程代理工作流",
    intro: "[Archon](https://archon.diy/) 是 GitHub 账号 coleam00 发布的免费工具，采用 MIT 许可证。它让 Claude Code、Codex 和 Pi 等编程代理按你用 YAML 编写的工作流执行。Archon 本身运行在你的电脑或服务器上，代理则调用你登录的模型提供商。本评测依据官网、文档和代码仓库。",
    metaDescription: "Archon评测：用带审批步骤的可重复 YAML 工作流驱动 Claude Code、Codex 或 Pi。含部署步骤、本地模型、权限模式与常见错误。",
    twitterDescription: "Archon评测：用带审批步骤的可重复 YAML 工作流驱动 Claude Code、Codex 或 Pi。含部署步骤、本地模型、权限模式与常见错误。",
    audience: "已经在用编程代理、希望步骤可重复、有人工确认点和运行记录的开发者和小团队。",
    readTime: "阅读约6分钟",
    educationalLevel: "Advanced",
    affiliateDisclosure: false,
    primaryTerm: "Archon review",
    targetKeywords: [
      "archon 评测",
      "archon 编程代理 工作流",
      "archon claude code",
      "archon 本地模型",
      "archon 遥测",
      "archon 安装"
    ],
    current_models_mentioned: [
      "Claude",
      "Codex",
      "Ollama"
    ],
    current_hardware_mentioned: [
      "x64 with AVX2",
      "ARM64"
    ],
    leadAnswerBlock: "**Archon 是免费开源引擎，用带审批步骤、可重复使用的 YAML 工作流驱动 Claude Code、Codex 和 Pi，每次在代码仓库中运行都有独立的 git worktree。** **首先要确认的一点：其中的 Claude 代理运行时不请求权限，git worktree 也不能起到沙箱作用。**",
    quickAnswerTop: {
      zh: {
        question: "Archon 能用本地模型吗？",
        answer: "可以，通过 Pi 提供商。文档称它能连接 LM Studio、Ollama 和 llama.cpp 等本地服务。Claude 和 Codex 使用各自的账号。Archon 的特点是同样的步骤每次照做，并在你需要决定的地方暂停。",
        bullets: [
          "用 archon provider add pi 添加 Pi。",
          "本地端点登记在 Pi 自己的模型文件中。",
          "Claude 和 Codex 需单独安装并登录。"
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "快速解答",
        anchor: "quick-answer"
      },
      {
        label: "安装之前",
        anchor: "before-you-install"
      },
      {
        label: "Archon 是什么",
        anchor: "what-is-archon"
      },
      {
        label: "获取方式",
        anchor: "get-it"
      },
      {
        label: "Archon 部署步骤",
        anchor: "setup"
      },
      {
        label: "Archon 系统要求",
        anchor: "hardware"
      },
      {
        label: "Archon 的本地模型",
        anchor: "local-models"
      },
      {
        label: "功能",
        anchor: "key-features"
      },
      {
        label: "Archon 使用示例",
        anchor: "usage"
      },
      {
        label: "Archon 常见错误",
        anchor: "common-mistakes"
      },
      {
        label: "竞品与替代",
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
            text: "Archon 是一款工作流引擎，可通过命令行或网页控制台驱动 AI 编程代理。"
          },
          {
            type: "plain-terms",
            text: "你把规划、实现、测试、评审等步骤写一次，Archon 就用你的代理执行，需要你拍板时会暂停。"
          }
        ],
        items: [
          "许可证为 MIT；模型或代理订阅费用付给相应厂商。",
          "0.21.2 版发布于 2026年12月29日，2027年1月1日仍有代码提交。",
          "macOS、Linux 和 Windows 均可一条命令安装。",
          "在仓库中运行时，默认每次使用独立的 git worktree 和分支。",
          "审批步骤会让运行暂停，直到你做出决定。"
        ],
        callouts: [
          {
            type: "note",
            text: "依据 2027年1月1日读取的官网、文档和仓库。PromptQuorum 未安装或测试过。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "安装 Archon 之前",
        content: "**先决定代理可以在哪里运行，并在第一个工作流之前设置好遥测开关。**",
        items: [
          "安全更新：如果使用 `archon serve`，请升级到 [v0.21.2](https://github.com/coleam00/Archon/releases/tag/v0.21.2) 或更高版本。其发布说明称，浏览器中打开的网站曾可调用 Archon 服务器并启动会执行命令的工作流。",
          "权限：[安全文档](https://archon.diy/reference/security/)称 Archon 以 bypassPermissions 模式运行 Claude Code SDK，代理可以不经询问就修改文件、执行命令。",
          "隔离：git worktree 让改动不进入你的工作副本，但它不是安全或网络边界，命令仍在本机执行。文件夹项目直接在原目录运行，容器隔离需另行开启。",
          "代理与账号：发布的二进制不含 AI 提供商，需要添加 Claude、Codex 或 Pi 并分别登录。[安装页面](https://archon.diy/getting-started/installation/)称 x64 版本要求支持 AVX2 的处理器。",
          "遥测：关于工作流、模型和结果的匿名事件默认开启；项目称不会发送代码、提示词或消息。设置 ARCHON_TELEMETRY_DISABLED=1 或 DO_NOT_TRACK=1 即可关闭。",
          "隐私页面：archon.diy 没有隐私政策或使用条款（2027年1月1日两个地址均返回 404）；遥测字段列在文档中。"
        ],
        note: "以上内容针对 0.21.2 版和 2027年1月1日读取的文档。"
      },
      overview: {
        id: "what-is-archon",
        title: "Archon 是什么",
        content: [
          "**Archon 把一个编程任务看作步骤图：代理提示、Shell 或脚本步骤，以及由人决定的节点。** 针对仓库的运行默认获得独立的 worktree 和分支。",
          "现在的产品与最初的 Archon 不同，后者是用 Python 写的任务管理与检索工具，保留在[归档分支](https://github.com/coleam00/Archon/tree/archive/v1-task-management-rag)上。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "获取方式",
        content: [
          "**通过[官网](https://archon.diy/)安装，或从[最新版本](https://github.com/coleam00/Archon/releases/tag/v0.21.2)下载二进制文件。**"
        ],
        columns: [
          "来源",
          "位置"
        ],
        rows: [
          {
            "来源": "官网",
            "位置": "[archon.diy](https://archon.diy/)"
          },
          {
            "来源": "macOS 和 Linux",
            "位置": "curl -fsSL https://archon.diy/install | bash"
          },
          {
            "来源": "Windows（PowerShell）",
            "位置": "irm https://archon.diy/install.ps1 | iex"
          },
          {
            "来源": "Homebrew",
            "位置": "brew install coleam00/archon/archon"
          },
          {
            "来源": "源代码",
            "位置": "[GitHub](https://github.com/coleam00/Archon)"
          }
        ],
        note: "用 Homebrew 安装后，需再运行 archon setup 添加提供商。把安装脚本交给 Shell 之前请先阅读内容。"
      },
      setup: {
        id: "setup",
        title: "Archon 部署步骤",
        content: "**先安装编程代理，再安装 Archon 及其提供商插件。**",
        numberedItems: [
          "安装 Claude Code 或 Codex 并登录，或计划使用 Pi。",
          "用 `curl -fsSL https://archon.diy/install | bash`（macOS、Linux）或 `irm https://archon.diy/install.ps1 | iex`（Windows）安装 Archon。",
          "按安装程序提示添加提供商，或运行 `archon provider add claude`。",
          "用 `archon version` 和 `archon doctor` 检查。",
          "在 git 仓库中运行 `cd your-project && archon project add --path . --name your-project`。",
          "用 `archon workflow run --workflow archon-investigate --project your-project --message \"Why does the login test fail?\"` 启动一次运行。"
        ],
        note: "来源：[快速入门](https://archon.diy/getting-started/quick-start/)。"
      },
      hardware: {
        id: "hardware",
        title: "Archon 系统要求",
        content: "**Archon 支持 macOS、Linux 和 Windows；x64 二进制文件需要支持 AVX2 的 CPU。**",
        items: [
          "较旧的 x64 CPU 和屏蔽 AVX2 的虚拟机需按[安装页面](https://archon.diy/getting-started/installation/)从源码安装。",
          "ARM64 快速安装不受影响。",
          "模型运行在提供商端，或经 Pi 运行在本地服务器上。"
        ]
      },
      localModels: {
        id: "local-models",
        title: "Archon 的本地模型",
        content: "**本地模型经 Pi 提供商使用，接口在 Pi 中登记，而不是在 Archon 中。**",
        items: [
          "用 `archon provider add pi` 添加 Pi。",
          "在 `~/.pi/agent/models.json` 中登记 Ollama、LM Studio 或 llama.cpp 等本地服务。",
          "在工作流中以 `<pi-provider-id>/<model-id>` 引用。",
          "来源：[AI 助手说明](https://archon.diy/getting-started/ai-assistants/)。"
        ]
      },
      features: {
        id: "key-features",
        title: "功能与本地模型",
        content: [
          "**项目文档列出了以下功能。**"
        ],
        items: [
          "支持循环、审批步骤和可续跑的 YAML 工作流。",
          "命令行，以及用 archon serve 启动的网页控制台；SQLite 安装在未指定主机时只监听 127.0.0.1。",
          "GitHub 和 Slack 适配器，以及 REST API。",
          "可为单个步骤声明 MCP 服务器。",
          "通过 [Pi 提供商](https://archon.diy/getting-started/ai-assistants/)使用本地模型，例如 Ollama、LM Studio 或 llama.cpp。",
          "默认使用 SQLite，可选 PostgreSQL；提供用于服务器部署的 Docker 镜像。"
        ]
      },
      usage: {
        id: "usage",
        title: "Archon 使用示例",
        content: "**命令行启动运行，网页控制台查看结果。**",
        items: [
          "`archon workflow list` 列出可用工作流。",
          "`archon-investigate` 在代码中追查问题，并保持仓库原样。",
          "`archon workflow attention` 列出暂停的运行，用 `archon workflow answer` 回应。",
          "`archon serve` 在浏览器中打开控制台。",
          "`archon-ship` 把一个 issue 做成经过审查的 pull request；需先添加 forge 插件。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Archon 常见错误",
        content: "**以下内容来自安装、提供商和升级文档。**",
        items: [
          "未添加提供商就启动运行：会在开始前失败并提示添加命令。",
          "升级 CLI 后没有为每个提供商重新运行 `archon provider add`。",
          "升级到 0.21 后仍用低于 2.1.327 的 Claude Code 运行 Claude 节点。",
          "升级后未运行 `archon event move` 就指望 webhook 生效（[升级指南](https://archon.diy/upgrading/0-21/)）。",
          "通过 Pi 使用 Claude Pro 或 Max 登录，这不受支持。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "竞品与替代",
        columns: [
          "工具",
          "界面",
          "许可证",
          "更适合的场景"
        ],
        rows: [
          {
            "工具": "[Dagu](/zh/power-local-llm/dagu-review)",
            "界面": "Desktop, Web, CLI",
            "许可证": "GPL 3.0",
            "更适合的场景": "用 YAML 写通用定时任务，并不以编程代理为中心。"
          },
          {
            "工具": "[Kestra](/zh/power-local-llm/kestra-review)",
            "界面": "Web, CLI",
            "许可证": "Apache-2.0",
            "更适合的场景": "在服务器上编排周期性的数据与自动化任务。"
          },
          {
            "工具": "[Emdash](/zh/power-local-llm/emdash-review)",
            "界面": "Desktop",
            "许可证": "Apache-2.0",
            "更适合的场景": "在桌面窗口中并行运行多个编程代理命令行工具。"
          },
          {
            "工具": "[opcode](/zh/power-local-llm/opcode-review)",
            "界面": "Desktop",
            "许可证": "AGPL-3.0",
            "更适合的场景": "为 Claude Code 会话提供桌面界面。"
          }
        ],
        note: "许可证与界面信息以 PromptQuorum 目录为准。"
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "Archon 免费吗？",
            a: "软件采用 MIT 许可证。Claude、Codex 或其他托管模型由各自厂商收费。"
          },
          {
            q: "能完全离线运行吗？",
            a: "Archon 本身在本机运行。Claude 和 Codex 依赖云服务，本地模型可通过 Pi 使用。"
          },
          {
            q: "Archon 应用安全吗？",
            a: "需要谨慎。代理可访问文件和 Shell，且除非关闭，Pi 还会加载仓库中的扩展。"
          },
          {
            q: "如何关闭遥测？",
            a: "在环境变量或 ~/.archon/.env 中设置 ARCHON_TELEMETRY_DISABLED=1，再用 archon telemetry status 检查。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: "**如果你希望每次使用编程代理时都走同样的规划、实现和评审步骤，Archon 很合适。** 请在允许代理修改和执行其所能触及一切内容的环境中运行，最好是独立机器或容器；不想上报就关闭遥测。如果使用 archon serve，请用 0.21.2 或更高版本。"
      },
      sources: {
        id: "sources",
        title: "来源",
        items: [
          "[快速入门](https://archon.diy/getting-started/quick-start/)和[升级指南](https://archon.diy/upgrading/0-21/)（2027年1月1日查阅）。",
          "[官网](https://archon.diy/)",
          "[安全参考](https://archon.diy/reference/security/)",
          "[安装说明](https://archon.diy/getting-started/installation/)",
          "[AI 提供商](https://archon.diy/getting-started/ai-assistants/)",
          "[仓库与 README](https://github.com/coleam00/Archon)",
          "[v0.21.2 版本](https://github.com/coleam00/Archon/releases/tag/v0.21.2)"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
          "[本地 AI 应用目录](/zh/directory)",
          "[Dagu 评测](/zh/power-local-llm/dagu-review)",
          "[Emdash 评测](/zh/power-local-llm/emdash-review)",
          "[本地 AI 代码与开发工具对比](/zh/power-local-llm/local-llm-code-development-compared)"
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
    title: "مراجعة Archon: مسارات YAML متكررة لوكلاء البرمجة",
    seoTitle: "مراجعة Archon: مسارات YAML متكررة لوكلاء البرمجة",
    intro: "[Archon](https://archon.diy/) أداة مجانية برخصة MIT ينشرها حساب coleam00 على GitHub، وتجعل وكلاء برمجة مثل Claude Code وCodex وPi يتبعون مسارات عمل مكتوبة بصيغة YAML. تعمل الأداة على جهازك أو خادمك، بينما يتصل الوكلاء بمزوّد النماذج الذي تسجّل الدخول إليه. تستند هذه المراجعة إلى الموقع الرسمي والوثائق والمستودع.",
    metaDescription: "مراجعة Archon: تشغيل Claude Code أو Codex أو Pi عبر مسارات YAML متكررة مع خطوات موافقة، مع التثبيت والنماذج المحلية ووضع الأذونات والأخطاء الشائعة.",
    twitterDescription: "مراجعة Archon: تشغيل Claude Code أو Codex أو Pi عبر مسارات YAML متكررة مع خطوات موافقة، مع التثبيت والنماذج المحلية ووضع الأذونات والأخطاء الشائعة.",
    audience: "مطورون وفرق صغيرة يستخدمون وكيل برمجة ويريدون خطوات قابلة للتكرار ونقاط مراجعة وسجلًا للتشغيل.",
    readTime: "6 دقائق للقراءة",
    educationalLevel: "Advanced",
    affiliateDisclosure: false,
    primaryTerm: "Archon review",
    targetKeywords: [
      "مراجعة archon",
      "مسارات عمل وكيل البرمجة",
      "archon claude code",
      "archon نموذج محلي",
      "archon القياس عن بعد",
      "تثبيت archon"
    ],
    current_models_mentioned: [
      "Claude",
      "Codex",
      "Ollama"
    ],
    current_hardware_mentioned: [
      "x64 with AVX2",
      "ARM64"
    ],
    leadAnswerBlock: "**Archon محرك مجاني مفتوح المصدر يدير Claude Code وCodex وPi عبر مسارات YAML قابلة للتكرار مع خطوات موافقة، ويمنح كل تشغيل على مستودع شجرة عمل git خاصة به.** **أول ما يجب التحقق منه: وكيل Claude فيه يعمل دون طلب إذن، وشجرة عمل git لا تعزله.**",
    quickAnswerTop: {
      ar: {
        question: "هل يعمل Archon مع النماذج المحلية؟",
        answer: "نعم، عبر المزوّد Pi الذي تقول الوثائق إنه يصل إلى خوادم محلية مثل LM Studio وOllama وllama.cpp. أما Claude وCodex فيستخدمان حساباتهما. ما يميز Archon أن الخطوات نفسها تُنفَّذ كل مرة وتتوقف حيث تريد أن تقرر.",
        bullets: [
          "أضف Pi بالأمر archon provider add pi.",
          "تُسجَّل نقاط الاتصال المحلية في ملف نماذج Pi.",
          "يُثبَّت Claude وCodex ويُسجَّل الدخول إليهما على حدة."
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
        label: "قبل التثبيت",
        anchor: "before-you-install"
      },
      {
        label: "ما هو Archon؟",
        anchor: "what-is-archon"
      },
      {
        label: "طرق الحصول عليه",
        anchor: "get-it"
      },
      {
        label: "طريقة تثبيت Archon",
        anchor: "setup"
      },
      {
        label: "متطلبات Archon",
        anchor: "hardware"
      },
      {
        label: "النماذج المحلية في Archon",
        anchor: "local-models"
      },
      {
        label: "الميزات",
        anchor: "key-features"
      },
      {
        label: "أمثلة على استخدام Archon",
        anchor: "usage"
      },
      {
        label: "أخطاء شائعة مع Archon",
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
        label: "قراءة ذات صلة",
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
            text: "Archon محرك مسارات عمل يدير وكلاء البرمجة من سطر الأوامر أو من لوحة ويب."
          },
          {
            type: "plain-terms",
            text: "تصف الخطوات مرة واحدة، مثل التخطيط والبناء والاختبار والمراجعة، فينفذها Archon مع وكيلك ويتوقف عندما يحتاج إلى قرارك."
          }
        ],
        items: [
          "الرخصة MIT، وتُدفع اشتراكات النماذج أو الوكلاء لمزوّديها.",
          "الإصدار 0.21.2 بتاريخ 29 ديسمبر 2026، وتلته تعديلات برمجية في 1 يناير 2027.",
          "يُثبَّت بأمر واحد على macOS وLinux وWindows.",
          "يحصل كل تشغيل على مستودع افتراضياً على شجرة عمل وفرع خاصين به.",
          "خطوات الموافقة توقف التشغيل إلى أن تقرر."
        ],
        callouts: [
          {
            type: "note",
            text: "استنادًا إلى الموقع الرسمي والوثائق والمستودع كما قُرئت في 1 يناير 2027. لم يثبّت PromptQuorum الأداة ولم يختبرها."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "قبل تثبيت Archon",
        content: "**حدّد أين يُسمح للوكيل بالعمل واضبط القياس عن بُعد قبل أول مسار.**",
        items: [
          "تحديثات الأمان: إن كنت تستخدم `archon serve` فاستعمل [v0.21.2](https://github.com/coleam00/Archon/releases/tag/v0.21.2) أو أحدث. تذكر ملاحظات الإصدار أن موقعاً مفتوحاً في متصفحك كان قادراً على استدعاء خادم Archon وبدء مسار عمل ينفذ أوامر.",
          "الأذونات: تقول [وثائق الأمان](https://archon.diy/reference/security/) إن Archon يشغّل Claude Code SDK في وضع bypassPermissions، فيغيّر الوكيل الملفات وينفذ الأوامر دون سؤال.",
          "العزل: تُبقي شجرة عمل git التعديلات خارج نسختك، لكنها ليست حاجزًا أمنيًا أو شبكيًا، إذ تُنفَّذ الأوامر على الجهاز نفسه. مشاريع المجلدات تعمل في مكانها، وعزل الحاويات اختياري.",
          "الوكلاء والحسابات: لا تتضمن ملفات الإصدار أي مزوّد ذكاء اصطناعي، فتضيف Claude أو Codex أو Pi وتسجّل الدخول إلى كل منها. وتذكر [صفحة التثبيت](https://archon.diy/getting-started/installation/) أن ملفات x64 تتطلب معالجًا يدعم AVX2.",
          "القياس عن بُعد: أحداث مجهولة عن المسارات والنماذج والنتائج مفعّلة افتراضيًا، ويقول المشروع إنه لا يرسل الشيفرة ولا الأوامر النصية ولا الرسائل. أوقفها بضبط ARCHON_TELEMETRY_DISABLED=1 أو DO_NOT_TRACK=1.",
          "الخصوصية: لا توجد على archon.diy سياسة خصوصية أو شروط استخدام (أعاد العنوانان 404 في 1 يناير 2027)، وحقول القياس مذكورة في الوثائق."
        ],
        note: "تخص هذه النقاط الإصدار 0.21.2 والوثائق المقروءة في 1 يناير 2027."
      },
      overview: {
        id: "what-is-archon",
        title: "ما هو Archon؟",
        content: [
          "**يتعامل Archon مع مهمة البرمجة كمخطط خطوات: أوامر للوكيل وخطوات سطر أوامر أو سكربت ونقاط يقرر فيها إنسان.** ويحصل كل تشغيل على مستودع على شجرة عمل وفرع خاصين به افتراضيًا.",
          "يختلف المنتج الحالي عن Archon الأول، وهو أداة Python لإدارة المهام والاسترجاع محفوظة في [فرع أرشيفي](https://github.com/coleam00/Archon/tree/archive/v1-task-management-rag)."
        ]
      },
      getIt: {
        id: "get-it",
        title: "طرق الحصول عليه",
        content: [
          "**ثبّته من [الموقع الرسمي](https://archon.diy/) أو نزّل ملفًا تنفيذيًا من [أحدث إصدار](https://github.com/coleam00/Archon/releases/tag/v0.21.2).**"
        ],
        columns: [
          "المصدر",
          "المكان"
        ],
        rows: [
          {
            "المصدر": "الموقع الرسمي",
            "المكان": "[archon.diy](https://archon.diy/)"
          },
          {
            "المصدر": "macOS وLinux",
            "المكان": "curl -fsSL https://archon.diy/install | bash"
          },
          {
            "المصدر": "Windows (PowerShell)",
            "المكان": "irm https://archon.diy/install.ps1 | iex"
          },
          {
            "المصدر": "Homebrew",
            "المكان": "brew install coleam00/archon/archon"
          },
          {
            "المصدر": "الشيفرة المصدرية",
            "المكان": "[GitHub](https://github.com/coleam00/Archon)"
          }
        ],
        note: "مع Homebrew أضف مزوّدًا بعد ذلك بالأمر archon setup. واقرأ سكربت التثبيت قبل تمريره إلى الصدفة."
      },
      setup: {
        id: "setup",
        title: "طريقة تثبيت Archon",
        content: "**ثبّت وكيل البرمجة أولاً، ثم Archon وإضافة المزوّد.**",
        numberedItems: [
          "ثبّت Claude Code أو Codex وسجّل الدخول، أو خطط لاستخدام Pi.",
          "ثبّت Archon بالأمر `curl -fsSL https://archon.diy/install | bash` (macOS وLinux) أو `irm https://archon.diy/install.ps1 | iex` (Windows).",
          "أضف المزوّدين حين يسأل المثبّت، أو شغّل `archon provider add claude`.",
          "تحقق بالأمرين `archon version` و`archon doctor`.",
          "داخل مستودع git شغّل `cd your-project && archon project add --path . --name your-project`.",
          "ابدأ تشغيلاً بالأمر `archon workflow run --workflow archon-investigate --project your-project --message \"Why does the login test fail?\"`."
        ],
        note: "المصدر: [البدء السريع](https://archon.diy/getting-started/quick-start/)."
      },
      hardware: {
        id: "hardware",
        title: "متطلبات Archon",
        content: "**يعمل Archon على macOS وLinux وWindows، وتحتاج ملفات x64 إلى معالج يدعم AVX2.**",
        items: [
          "على معالجات x64 القديمة والأجهزة الافتراضية التي تخفي AVX2 التثبيت من المصدر، بحسب [صفحة التثبيت](https://archon.diy/getting-started/installation/).",
          "لا يتأثر التثبيت السريع على ARM64.",
          "يعمل النموذج لدى المزوّد أو، عبر Pi، على خادم محلي."
        ]
      },
      localModels: {
        id: "local-models",
        title: "النماذج المحلية في Archon",
        content: "**تعمل النماذج المحلية عبر مزوّد Pi، وتُسجَّل نقطة الوصول في Pi لا في Archon.**",
        items: [
          "أضف Pi بالأمر `archon provider add pi`.",
          "سجّل خادماً محلياً مثل Ollama أو LM Studio أو llama.cpp في `~/.pi/agent/models.json`.",
          "أشر إليه في مسار العمل بصيغة `<pi-provider-id>/<model-id>`.",
          "المصدر: [دليل مساعدي الذكاء الاصطناعي](https://archon.diy/getting-started/ai-assistants/)."
        ]
      },
      features: {
        id: "key-features",
        title: "الميزات والنماذج المحلية",
        content: [
          "**يوثّق المشروع هذه الوظائف.**"
        ],
        items: [
          "مسارات YAML مع حلقات وخطوات موافقة وتشغيلات يمكن استئنافها.",
          "سطر أوامر ولوحة ويب تُشغَّل بالأمر archon serve، وتستمع تثبيتات SQLite على 127.0.0.1 ما لم تحدد مضيفًا.",
          "موصلات لـ GitHub وSlack وواجهة REST API.",
          "يمكن تحديد خوادم MCP لخطوات بعينها.",
          "نماذج محلية عبر [المزوّد Pi](https://archon.diy/getting-started/ai-assistants/)، مثل Ollama أو LM Studio أو llama.cpp.",
          "SQLite افتراضيًا وPostgreSQL اختياري، مع صورة Docker للخوادم."
        ]
      },
      usage: {
        id: "usage",
        title: "أمثلة على استخدام Archon",
        content: "**يبدأ سطر الأوامر التشغيلات وتعرضها لوحة الويب.**",
        items: [
          "يعرض `archon workflow list` مسارات العمل المتاحة.",
          "يتتبع `archon-investigate` سؤالاً في شيفرتك ويترك المستودع كما وجده.",
          "يسرد `archon workflow attention` التشغيلات المتوقفة، وتجيب بالأمر `archon workflow answer`.",
          "يفتح `archon serve` لوحة التحكم في المتصفح.",
          "يحوّل `archon-ship` مشكلة إلى طلب سحب مُراجَع، بعد إضافة إضافة forge."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة مع Archon",
        content: "**مصدرها وثائق التثبيت والمزوّدين والترقية.**",
        items: [
          "بدء تشغيل دون إضافة المزوّد: يفشل قبل أن يبدأ ويذكر أمر الإضافة.",
          "ترقية سطر الأوامر دون إعادة تشغيل `archon provider add` لكل مزوّد.",
          "تشغيل عقد Claude بإصدار Claude Code أقدم من 2.1.327 بعد الانتقال إلى 0.21.",
          "انتظار عمل webhooks بعد الترقية دون تشغيل `archon event move` ([دليل الترقية](https://archon.diy/upgrading/0-21/)).",
          "استخدام تسجيل دخول Claude Pro أو Max عبر Pi، وهو غير مدعوم."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "المنافسون والبدائل",
        columns: [
          "الأداة",
          "الواجهة",
          "الرخصة",
          "متى تناسب أكثر"
        ],
        rows: [
          {
            "الأداة": "[Dagu](/ar/power-local-llm/dagu-review)",
            "الواجهة": "Desktop, Web, CLI",
            "الرخصة": "GPL 3.0",
            "متى تناسب أكثر": "مهام مجدولة عامة بصيغة YAML لا تتمحور حول وكلاء البرمجة."
          },
          {
            "الأداة": "[Kestra](/ar/power-local-llm/kestra-review)",
            "الواجهة": "Web, CLI",
            "الرخصة": "Apache-2.0",
            "متى تناسب أكثر": "تنسيق أعمال البيانات والأتمتة المتكررة على خادم."
          },
          {
            "الأداة": "[Emdash](/ar/power-local-llm/emdash-review)",
            "الواجهة": "Desktop",
            "الرخصة": "Apache-2.0",
            "متى تناسب أكثر": "تشغيل عدة وكلاء برمجة جنبًا إلى جنب في تطبيق مكتبي."
          },
          {
            "الأداة": "[opcode](/ar/power-local-llm/opcode-review)",
            "الواجهة": "Desktop",
            "الرخصة": "AGPL-3.0",
            "متى تناسب أكثر": "واجهة مكتبية لجلسات Claude Code."
          }
        ],
        note: "الرخص والواجهات كما هي مدرجة في دليل PromptQuorum."
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل Archon مجاني؟",
            a: "البرنامج برخصة MIT، أما Claude وCodex وأي نموذج مستضاف فيحاسبك عليه مزوّده."
          },
          {
            q: "هل يعمل دون اتصال تمامًا؟",
            a: "يعمل Archon على جهازك، لكن Claude وCodex يعتمدان على خدمات سحابية. النماذج المحلية ممكنة عبر Pi."
          },
          {
            q: "هل تطبيق Archon آمن؟",
            a: "بحذر، فالوكيل يصل إلى الملفات وسطر الأوامر، ويحمّل Pi أيضًا إضافات المستودع ما لم تعطّلها."
          },
          {
            q: "كيف أوقف القياس عن بُعد؟",
            a: "اضبط ARCHON_TELEMETRY_DISABLED=1 في البيئة أو في ~/.archon/.env ثم تحقق بالأمر archon telemetry status."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: "**يناسب Archon المطورين الذين يريدون خطوات التخطيط والبناء والمراجعة نفسها في كل استخدام لوكيل برمجة.** شغّله حيث يُسمح للوكيل بتغيير وتنفيذ كل ما يصل إليه، ويُفضَّل جهاز منفصل أو حاوية، وأوقف القياس عن بُعد إن لم ترغب فيه. إن كنت تستخدم archon serve فاستعمل الإصدار 0.21.2 أو أحدث."
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[البدء السريع](https://archon.diy/getting-started/quick-start/) و[دليل الترقية](https://archon.diy/upgrading/0-21/)، قُرئا في 1 يناير 2027.",
          "[الموقع الرسمي](https://archon.diy/)",
          "[مرجع الأمان](https://archon.diy/reference/security/)",
          "[التثبيت](https://archon.diy/getting-started/installation/)",
          "[مزوّدو الذكاء الاصطناعي](https://archon.diy/getting-started/ai-assistants/)",
          "[المستودع وملف README](https://github.com/coleam00/Archon)",
          "[الإصدار v0.21.2](https://github.com/coleam00/Archon/releases/tag/v0.21.2)"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءة ذات صلة",
        items: [
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory)",
          "[مراجعة Dagu](/ar/power-local-llm/dagu-review)",
          "[مراجعة Emdash](/ar/power-local-llm/emdash-review)",
          "[مقارنة أدوات البرمجة والتطوير بالذكاء الاصطناعي المحلي](/ar/power-local-llm/local-llm-code-development-compared)"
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
    title: "Archon 리뷰: 반복 가능한 YAML 에이전트 워크플로",
    seoTitle: "Archon 리뷰: 반복 가능한 YAML 에이전트 워크플로",
    intro: "[Archon](https://archon.diy/)은 GitHub 계정 coleam00이 공개한 MIT 라이선스 무료 도구로, Claude Code, Codex, Pi 같은 코딩 에이전트가 YAML로 작성한 워크플로를 따라 작업하게 합니다. Archon은 내 컴퓨터나 서버에서 실행되고 에이전트는 로그인한 모델 제공업체를 호출합니다. 이 리뷰는 공식 사이트, 문서, 저장소를 바탕으로 합니다.",
    metaDescription: "Archon 리뷰: Claude Code, Codex, Pi를 승인 단계가 있는 반복형 YAML 워크플로로 실행. 설치, 로컬 모델, 권한 모드, 흔한 실수.",
    twitterDescription: "Archon 리뷰: Claude Code, Codex, Pi를 승인 단계가 있는 반복형 YAML 워크플로로 실행. 설치, 로컬 모델, 권한 모드, 흔한 실수.",
    audience: "이미 코딩 에이전트를 쓰면서 반복 가능한 단계, 승인 지점, 실행 기록이 필요한 개발자와 소규모 팀.",
    readTime: "6분 읽기",
    educationalLevel: "Advanced",
    affiliateDisclosure: false,
    primaryTerm: "Archon review",
    targetKeywords: [
      "archon 리뷰",
      "archon 코딩 에이전트 워크플로",
      "archon claude code",
      "archon 로컬 모델",
      "archon 텔레메트리",
      "archon 설치"
    ],
    current_models_mentioned: [
      "Claude",
      "Codex",
      "Ollama"
    ],
    current_hardware_mentioned: [
      "x64 with AVX2",
      "ARM64"
    ],
    leadAnswerBlock: "**Archon은 Claude Code, Codex, Pi를 승인 단계가 있는 반복 가능한 YAML 워크플로로 실행하는 무료 오픈 소스 엔진으로, 저장소 실행마다 전용 git worktree를 만듭니다.** **먼저 확인할 점은 Claude 에이전트가 권한 확인 없이 동작하며 git worktree가 이를 격리해 주지 않는다는 것입니다.**",
    quickAnswerTop: {
      ko: {
        question: "Archon은 로컬 모델을 지원하나요?",
        answer: "예, Pi 제공자를 통해 가능합니다. 문서에 따르면 LM Studio, Ollama, llama.cpp 같은 로컬 서버에 연결됩니다. Claude와 Codex는 각자의 계정을 사용합니다. Archon의 특징은 같은 단계가 매번 실행되고 결정이 필요한 곳에서 멈춘다는 점입니다.",
        bullets: [
          "archon provider add pi로 Pi를 추가합니다.",
          "로컬 엔드포인트는 Pi의 모델 파일에 등록합니다.",
          "Claude와 Codex는 따로 설치하고 로그인합니다."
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
        label: "설치 전에",
        anchor: "before-you-install"
      },
      {
        label: "Archon이란",
        anchor: "what-is-archon"
      },
      {
        label: "받는 방법",
        anchor: "get-it"
      },
      {
        label: "Archon 설치 방법",
        anchor: "setup"
      },
      {
        label: "Archon 시스템 요구 사항",
        anchor: "hardware"
      },
      {
        label: "Archon의 로컬 모델",
        anchor: "local-models"
      },
      {
        label: "기능",
        anchor: "key-features"
      },
      {
        label: "Archon 사용 예",
        anchor: "usage"
      },
      {
        label: "Archon의 흔한 실수",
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
            text: "Archon은 터미널이나 웹 콘솔에서 AI 코딩 에이전트를 움직이는 워크플로 엔진입니다."
          },
          {
            type: "plain-terms",
            text: "계획, 구현, 테스트, 검토 같은 단계를 한 번 작성해 두면 Archon이 에이전트로 실행하고 결정이 필요할 때 멈춥니다."
          }
        ],
        items: [
          "라이선스는 MIT이며 모델이나 에이전트 구독료는 각 업체에 지불합니다.",
          "버전 0.21.2는 2026년 12월 29일 출시, 2027년 1월 1일에도 코드 커밋이 있습니다.",
          "macOS, Linux, Windows에 명령 한 줄로 설치합니다.",
          "저장소 실행은 기본적으로 전용 git worktree와 브랜치를 사용합니다.",
          "승인 단계는 결정할 때까지 실행을 멈춥니다."
        ],
        callouts: [
          {
            type: "note",
            text: "2027년 1월 1일에 확인한 공식 사이트, 문서, 저장소 기준입니다. PromptQuorum은 설치하거나 테스트하지 않았습니다."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Archon 설치 전에",
        content: "**에이전트가 실행되어도 되는 위치를 정하고 첫 워크플로 전에 텔레메트리를 설정하세요.**",
        items: [
          "보안 업데이트: `archon serve`를 사용한다면 [v0.21.2](https://github.com/coleam00/Archon/releases/tag/v0.21.2) 이상을 쓰십시오. 릴리스 노트에 따르면 브라우저에 열린 웹사이트가 Archon 서버를 호출해 명령을 실행하는 워크플로를 시작할 수 있었습니다.",
          "권한: [보안 문서](https://archon.diy/reference/security/)에 따르면 Archon은 Claude Code SDK를 bypassPermissions 모드로 실행합니다. 에이전트는 묻지 않고 파일을 바꾸고 명령을 실행합니다.",
          "격리: git worktree는 변경 사항을 작업 사본과 분리하지만 보안이나 네트워크 경계가 아닙니다. 명령은 호스트에서 실행됩니다. 폴더 프로젝트는 해당 위치에서 실행되며 컨테이너 격리는 선택 사항입니다.",
          "에이전트와 계정: 배포 바이너리에는 AI 제공자가 없습니다. Claude, Codex, Pi를 추가하고 각각 로그인합니다. [설치 페이지](https://archon.diy/getting-started/installation/)에 따르면 x64 바이너리는 AVX2 지원 CPU가 필요합니다.",
          "텔레메트리: 워크플로, 모델, 결과에 관한 익명 이벤트가 기본으로 켜져 있으며 프로젝트는 코드, 프롬프트, 메시지는 보내지 않는다고 설명합니다. ARCHON_TELEMETRY_DISABLED=1 또는 DO_NOT_TRACK=1로 끕니다.",
          "개인정보: archon.diy에는 개인정보처리방침이나 이용약관 페이지가 없습니다(2027년 1월 1일 두 주소 모두 404). 텔레메트리 항목은 문서에 있습니다."
        ],
        note: "버전 0.21.2와 2027년 1월 1일에 읽은 문서를 기준으로 합니다."
      },
      overview: {
        id: "what-is-archon",
        title: "Archon이란",
        content: [
          "**Archon은 코딩 작업을 단계 그래프로 다룹니다. 에이전트 프롬프트, 셸이나 스크립트 단계, 사람이 결정하는 지점으로 구성됩니다.** 저장소에 대한 실행은 기본적으로 전용 worktree와 브랜치를 받습니다.",
          "현재 제품은 Python 기반 작업 관리 및 검색 도구였던 첫 Archon과 다르며, 첫 버전은 [보관 브랜치](https://github.com/coleam00/Archon/tree/archive/v1-task-management-rag)에 남아 있습니다."
        ]
      },
      getIt: {
        id: "get-it",
        title: "받는 방법",
        content: [
          "**[공식 사이트](https://archon.diy/)에서 설치하거나 [최신 릴리스](https://github.com/coleam00/Archon/releases/tag/v0.21.2)의 바이너리를 받으세요.**"
        ],
        columns: [
          "출처",
          "위치"
        ],
        rows: [
          {
            "출처": "공식 사이트",
            "위치": "[archon.diy](https://archon.diy/)"
          },
          {
            "출처": "macOS 및 Linux",
            "위치": "curl -fsSL https://archon.diy/install | bash"
          },
          {
            "출처": "Windows (PowerShell)",
            "위치": "irm https://archon.diy/install.ps1 | iex"
          },
          {
            "출처": "Homebrew",
            "위치": "brew install coleam00/archon/archon"
          },
          {
            "출처": "소스 코드",
            "위치": "[GitHub](https://github.com/coleam00/Archon)"
          }
        ],
        note: "Homebrew로 설치했다면 이후 archon setup으로 제공자를 추가하세요. 설치 스크립트는 셸에 넘기기 전에 내용을 확인하세요."
      },
      setup: {
        id: "setup",
        title: "Archon 설치 방법",
        content: "**먼저 코딩 에이전트를 설치한 뒤 Archon과 제공자 플러그인을 추가합니다.**",
        numberedItems: [
          "Claude Code나 Codex를 설치하고 로그인하거나 Pi 사용을 계획합니다.",
          "`curl -fsSL https://archon.diy/install | bash`(macOS, Linux) 또는 `irm https://archon.diy/install.ps1 | iex`(Windows)로 Archon을 설치합니다.",
          "설치 프로그램이 물을 때 제공자를 추가하거나 `archon provider add claude`를 실행합니다.",
          "`archon version`과 `archon doctor`로 확인합니다.",
          "git 저장소에서 `cd your-project && archon project add --path . --name your-project`를 실행합니다.",
          "`archon workflow run --workflow archon-investigate --project your-project --message \"Why does the login test fail?\"`로 실행을 시작합니다."
        ],
        note: "출처: [빠른 시작](https://archon.diy/getting-started/quick-start/)."
      },
      hardware: {
        id: "hardware",
        title: "Archon 시스템 요구 사항",
        content: "**Archon은 macOS, Linux, Windows에서 실행되며 x64 바이너리는 AVX2 지원 CPU가 필요합니다.**",
        items: [
          "오래된 x64 CPU와 AVX2를 숨기는 가상 머신은 [설치 페이지](https://archon.diy/getting-started/installation/)에 따라 소스에서 설치해야 합니다.",
          "ARM64 빠른 설치는 영향이 없습니다.",
          "모델은 제공업체에서, 또는 Pi를 통해 로컬 서버에서 실행됩니다."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Archon의 로컬 모델",
        content: "**로컬 모델은 Pi 제공자를 통해 사용하며, 엔드포인트는 Archon이 아닌 Pi에 등록합니다.**",
        items: [
          "`archon provider add pi`로 Pi를 추가합니다.",
          "Ollama, LM Studio, llama.cpp 같은 로컬 서버를 `~/.pi/agent/models.json`에 등록합니다.",
          "워크플로에서 `<pi-provider-id>/<model-id>`로 참조합니다.",
          "출처: [AI 어시스턴트 안내](https://archon.diy/getting-started/ai-assistants/)."
        ]
      },
      features: {
        id: "key-features",
        title: "기능과 로컬 모델",
        content: [
          "**프로젝트 문서에 있는 기능입니다.**"
        ],
        items: [
          "반복, 승인 단계, 이어서 실행할 수 있는 YAML 워크플로.",
          "명령줄과 archon serve로 시작하는 웹 콘솔. SQLite 설치는 호스트를 지정하지 않으면 127.0.0.1에서만 수신합니다.",
          "GitHub와 Slack 어댑터, REST API.",
          "단계별로 MCP 서버를 지정할 수 있습니다.",
          "[Pi 제공자](https://archon.diy/getting-started/ai-assistants/)를 통한 로컬 모델(Ollama, LM Studio, llama.cpp 등).",
          "기본은 SQLite, PostgreSQL 선택 가능. 서버용 Docker 이미지 제공."
        ]
      },
      usage: {
        id: "usage",
        title: "Archon 사용 예",
        content: "**명령줄에서 실행을 시작하고 웹 콘솔에서 확인합니다.**",
        items: [
          "`archon workflow list`는 사용할 수 있는 워크플로를 보여 줍니다.",
          "`archon-investigate`는 코드를 따라 질문을 조사하고 저장소를 그대로 둡니다.",
          "`archon workflow attention`은 멈춘 실행을 나열하며 `archon workflow answer`로 응답합니다.",
          "`archon serve`는 브라우저에서 콘솔을 엽니다.",
          "`archon-ship`은 이슈를 검토된 풀 리퀘스트로 만듭니다. 먼저 forge 플러그인을 추가하십시오."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Archon의 흔한 실수",
        content: "**설치, 제공자, 업그레이드 문서에 근거합니다.**",
        items: [
          "제공자를 추가하지 않고 실행하기: 시작 전에 실패하며 추가 명령이 표시됩니다.",
          "CLI를 업그레이드한 뒤 제공자마다 `archon provider add`를 다시 실행하지 않기.",
          "0.21로 올린 뒤 2.1.327보다 낮은 Claude Code로 Claude 노드를 실행하기.",
          "`archon event move`를 실행하지 않고 업그레이드 후 웹훅이 작동하기를 기대하기([업그레이드 안내](https://archon.diy/upgrading/0-21/)).",
          "Pi를 통해 Claude Pro 또는 Max 로그인을 사용하기(지원되지 않음)."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "경쟁 도구와 대안",
        columns: [
          "도구",
          "인터페이스",
          "라이선스",
          "더 적합한 경우"
        ],
        rows: [
          {
            "도구": "[Dagu](/ko/power-local-llm/dagu-review)",
            "인터페이스": "Desktop, Web, CLI",
            "라이선스": "GPL 3.0",
            "더 적합한 경우": "코딩 에이전트에 한정되지 않는 일반 YAML 예약 작업."
          },
          {
            "도구": "[Kestra](/ko/power-local-llm/kestra-review)",
            "인터페이스": "Web, CLI",
            "라이선스": "Apache-2.0",
            "더 적합한 경우": "서버에서 반복되는 데이터 및 자동화 작업을 관리할 때."
          },
          {
            "도구": "[Emdash](/ko/power-local-llm/emdash-review)",
            "인터페이스": "Desktop",
            "라이선스": "Apache-2.0",
            "더 적합한 경우": "여러 코딩 에이전트를 데스크톱 창에서 나란히 쓸 때."
          },
          {
            "도구": "[opcode](/ko/power-local-llm/opcode-review)",
            "인터페이스": "Desktop",
            "라이선스": "AGPL-3.0",
            "더 적합한 경우": "Claude Code 세션을 위한 데스크톱 화면이 필요할 때."
          }
        ],
        note: "라이선스와 인터페이스는 PromptQuorum 디렉터리 기준입니다."
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "Archon은 무료인가요?",
            a: "소프트웨어는 MIT 라이선스입니다. Claude, Codex 등 호스팅 모델 비용은 각 업체가 청구합니다."
          },
          {
            q: "완전히 오프라인으로 동작하나요?",
            a: "Archon 자체는 내 컴퓨터에서 실행됩니다. Claude와 Codex는 클라우드를 사용하며 로컬 모델은 Pi로 가능합니다."
          },
          {
            q: "Archon 앱은 안전합니까?",
            a: "주의가 필요합니다. 에이전트는 파일과 셸에 접근하며, 끄지 않으면 Pi가 저장소의 확장 기능도 불러옵니다."
          },
          {
            q: "텔레메트리는 어떻게 끄나요?",
            a: "환경 변수나 ~/.archon/.env에 ARCHON_TELEMETRY_DISABLED=1을 설정하고 archon telemetry status로 확인하세요."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "결론",
        content: "**코딩 에이전트를 쓸 때마다 같은 계획, 구현, 검토 단계를 거치고 싶은 개발자에게 맞습니다.** 에이전트가 닿는 모든 것을 바꾸고 실행해도 되는 환경, 가능하면 별도 장비나 컨테이너에서 실행하고 원하지 않으면 텔레메트리를 끄세요. archon serve를 사용한다면 0.21.2 이상을 쓰십시오."
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[빠른 시작](https://archon.diy/getting-started/quick-start/)과 [업그레이드 안내](https://archon.diy/upgrading/0-21/), 2027년 1월 1일 확인.",
          "[공식 사이트](https://archon.diy/)",
          "[보안 참고 문서](https://archon.diy/reference/security/)",
          "[설치](https://archon.diy/getting-started/installation/)",
          "[AI 제공자](https://archon.diy/getting-started/ai-assistants/)",
          "[저장소와 README](https://github.com/coleam00/Archon)",
          "[릴리스 v0.21.2](https://github.com/coleam00/Archon/releases/tag/v0.21.2)"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "관련 글",
        items: [
          "[로컬 AI 앱 디렉터리](/ko/directory)",
          "[Dagu 리뷰](/ko/power-local-llm/dagu-review)",
          "[Emdash 리뷰](/ko/power-local-llm/emdash-review)",
          "[로컬 AI 코드·개발 도구 비교](/ko/power-local-llm/local-llm-code-development-compared)"
        ]
      }
    }
  }
}
