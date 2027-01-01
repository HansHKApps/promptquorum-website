// Nanocoder Review: open-source terminal coding agent by the Nano Collective
// Slug: nanocoder-review
// Facts read 2026-12-25: nanocollective.org (nanocoder page, privacy), github.com/Nano-Collective/nanocoder (README, LICENSE MIT, docs: installation, configuration, development modes, tune, providers, Ollama, VS Code extension; releases v1.32.0; commits), npm registry. Not hands-on tested. No pictures (owner rule 2026-12-25).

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
    originalSource: "https://docs.nanocollective.org/nanocoder",
    nugget: {
      angle: "Read-before-edit guard for local models",
      fact: "Release 1.33.0 blocks edits to lines the agent has not read; the release notes say this prevents small local models from making destructive edits.",
      sourceUrl: "https://github.com/Nano-Collective/nanocoder/releases/tag/v1.33.0",
      readDate: "2027-01-01"
    },
    title: "Nanocoder Review: Read-Before-Edit Guard for Local Models",
    seoTitle: "Nanocoder Review: Read-Before-Edit Guard for Local Models",
    intro: "[Nanocoder](https://docs.nanocollective.org/nanocoder) is an MIT-licensed coding agent for the terminal, built by the Nano Collective. You bring the model: a local one through Ollama, LM Studio or llama.cpp, or a cloud provider. This review covers setup, local models, the sandbox and modes, and what to compare it with.",
    metaDescription: "Nanocoder is a free MIT terminal coding agent for local or cloud models. Version 1.33.0 blocks edits to lines it has not read. Setup, sandbox and modes.",
    twitterDescription: "Nanocoder review: MIT terminal coding agent for local or cloud models, with a read-before-edit guard in 1.33.0. Setup, sandbox and modes.",
    audience: "Developers who want a terminal coding agent with a local model and need the safety and setup facts first.",
    readTime: "5 min read",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "nanocoder review",
    targetKeywords: [
      "nanocoder review",
      "nanocoder ollama",
      "nanocoder sandbox",
      "nanocoder install",
      "nanocollective nanocoder"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Nanocoder 1.33.0 only lets the agent edit lines it has read, which the release notes say stops small local models from making destructive edits from guesswork.** It is a free, MIT-licensed terminal coding agent for local or cloud models; shell commands run with your full user privileges unless you turn on the sandbox, which does not support Windows.",
    quickAnswerTop: {
      en: {
        question: "Does Nanocoder work with local models?",
        answer: "Yes. The documentation lists Ollama, llama.cpp, LM Studio, MLX Server, vLLM, LocalAI and other local servers, next to cloud providers. The [1.33.0 release notes](https://github.com/Nano-Collective/nanocoder/releases/tag/v1.33.0) add a guard that blocks edits to lines the agent has not read, aimed at small local models.",
        bullets: [
          "MIT licence; installs with npm (Node.js 22.19 or newer), Homebrew or Nix.",
          "Latest release: [v1.33.0](https://github.com/Nano-Collective/nanocoder/releases/tag/v1.33.0), published on 29 December 2026.",
          "A VS Code extension is included in the project."
        ],
        updatedDate: "2026-12-25"
      }
    },
    toc: [
      {
        label: "Quick Answer",
        anchor: "quick-answer"
      },
      {
        label: "Before You Install Nanocoder",
        anchor: "before-you-install"
      },
      {
        label: "Get Nanocoder",
        anchor: "get-it"
      },
      {
        label: "At a Glance",
        anchor: "at-a-glance"
      },
      {
        label: "What Nanocoder Does",
        anchor: "what-is"
      },
      {
        label: "How to Set Up Nanocoder",
        anchor: "setup"
      },
      {
        label: "Models and Local Use",
        anchor: "models-and-local-use"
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
            text: "Nanocoder is an open-source coding agent for the terminal that works with local or cloud models."
          },
          {
            type: "plain-terms",
            text: "You start it in a project folder, pick a model and describe a task. It reads and edits files and runs commands; the mode you choose decides when it asks first."
          }
        ],
        items: [
          "Free and MIT-licensed, built by the Nano Collective.",
          "Local models through Ollama, llama.cpp, LM Studio and other servers, or cloud providers.",
          "Five modes, from approval before every change to yolo mode without prompts.",
          "The shell sandbox is off by default and not available on Windows.",
          "Read-before-edit: since 1.33.0 the agent can only change lines it has read."
        ],
        callouts: [
          {
            type: "note",
            text: "Not hands-on tested by PromptQuorum. Based on the website, repository and documentation, read on 1 January 2027."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Before You Install Nanocoder",
        content: "**Decide how much freedom the agent gets before the first task.**",
        items: [
          "Sandbox: the [configuration docs](https://github.com/Nano-Collective/nanocoder/blob/main/docs/configuration/index.md) say shell commands run with your full user privileges unless nanocoder.sandbox is true. Even then the command can read the rest of your files, and Windows is not supported.",
          "Modes: the [mode docs](https://github.com/Nano-Collective/nanocoder/blob/main/docs/features/development-modes.md) say yolo mode runs every tool without a prompt; non-interactive run mode defaults to auto-accept.",
          "Small local models: the [tune docs](https://github.com/Nano-Collective/nanocoder/blob/main/docs/features/tune.md) say the automatic tool profile reduces the tools for models up to 15B parameters and hides MCP tools there.",
          "Ollama: its [setup page](https://github.com/Nano-Collective/nanocoder/blob/main/docs/configuration/providers/ollama.md) warns that Ollama’s default context window is too small for agent work and shows how to raise it.",
          "Data: with a cloud provider, your prompts and code context go to that provider."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get Nanocoder",
        content: [
          "**Install Nanocoder with one command, then run nanocoder in your project folder.** The line is npm install -g @nanocollective/nanocoder; Homebrew works on macOS and Linux, and Nix flakes are also documented."
        ],
        columns: [
          "Item",
          "Link"
        ],
        rows: [
          {
            Item: "Website",
            Link: "[Website](https://docs.nanocollective.org/nanocoder)"
          },
          {
            Item: "Documentation",
            Link: "[Documentation](https://docs.nanocollective.org/nanocoder/docs)"
          },
          {
            Item: "Source code",
            Link: "[Source code](https://github.com/Nano-Collective/nanocoder)"
          },
          {
            Item: "Releases",
            Link: "[Releases](https://github.com/Nano-Collective/nanocoder/releases)"
          },
          {
            Item: "Licence",
            Link: "[Licence](https://github.com/Nano-Collective/nanocoder/blob/main/LICENSE)"
          }
        ],
        note: "The npm package requires Node.js 22.19 or newer. No memory requirement is stated for the tool itself; it depends on the model you run."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "At a Glance",
        columns: [
          "Attribute",
          "Nanocoder"
        ],
        rows: [
          {
            Attribute: "Version",
            Nanocoder: "v1.33.0"
          },
          {
            Attribute: "Last updated",
            Nanocoder: "29 December 2026 (release v1.33.0)"
          },
          {
            Attribute: "Licence",
            Nanocoder: "MIT"
          },
          {
            Attribute: "Platforms",
            Nanocoder: "macOS, Linux, Windows"
          },
          {
            Attribute: "Price",
            Nanocoder: "Free; model costs depend on your provider"
          },
          {
            Attribute: "Maker",
            Nanocoder: "Nano Collective"
          }
        ]
      },
      whatIs: {
        id: "what-is",
        title: "What Nanocoder Does",
        content: [
          "**Nanocoder is a coding agent that reads and edits files and runs shell commands from your terminal.** The documentation lists plan and architect review modes, checkpoints, subagents, custom commands and tools, hooks, MCP support and a code review command.",
          "The VS Code extension adds a sidebar chat with diff previews and starts the agent for you."
        ]
      },
      setup: {
        id: "setup",
        title: "How to Set Up Nanocoder",
        content: [
          "**The order follows the installation and configuration docs.**"
        ],
        numberedItems: [
          "Install Node.js 22.19 or newer, then run `npm install -g @nanocollective/nanocoder`. Homebrew and Nix are also documented.",
          "Start `nanocoder` in your project folder.",
          "Apply a detected local or cloud provider, or run `/settings providers`.",
          "For Ollama, raise the context window, for example `OLLAMA_CONTEXT_LENGTH=32768 ollama serve` ([Ollama page](https://github.com/Nano-Collective/nanocoder/blob/main/docs/configuration/providers/ollama.md)).",
          "On macOS or Linux, set `nanocoder.sandbox` to `true` in `agents.config.json`; Linux needs `bwrap` ([configuration docs](https://github.com/Nano-Collective/nanocoder/blob/main/docs/configuration/index.md)).",
          "Stay in normal mode for unfamiliar code; Shift+Tab changes the mode."
        ]
      },
      details: {
        id: "models-and-local-use",
        title: "Models and Local Use",
        content: [
          "**Nanocoder is hybrid: you choose the provider.** The maker says your codebase does not leave your machine unless you send it to an API you chose."
        ],
        columns: [
          "Item",
          "What the project says"
        ],
        rows: [
          {
            Item: "Local providers",
            "What the project says": "Ollama, llama.cpp, LM Studio, MLX Server, vLLM, LocalAI, llama-swap, Rapid-MLX, Atomic Chat"
          },
          {
            Item: "Cloud providers",
            "What the project says": "OpenRouter, Anthropic, Google, OpenAI, Mistral, Groq and others"
          },
          {
            Item: "Modes",
            "What the project says": "Normal, auto-accept, yolo, plan, architect"
          },
          {
            Item: "Extensions",
            "What the project says": "MCP servers, custom tools, skills, hooks, VS Code"
          },
          {
            Item: "Cost of the tool",
            "What the project says": "No paid tiers, according to the README"
          }
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Usage Examples",
        items: [
          "**Plan first.** `nanocoder --mode plan run \"audit the auth module\"` plans without writing.",
          "**Review a branch.** `nanocoder review main` checks the diff; it needs an interactive terminal.",
          "**Pick a local model at start.** `nanocoder --provider ollama --model llama3.1`.",
          "**Undo safely.** `/checkpoint create` saves file snapshots that `/checkpoint load` restores."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        items: [
          "**Keeping Ollama’s default context.** The [Ollama page](https://github.com/Nano-Collective/nanocoder/blob/main/docs/configuration/providers/ollama.md) says it is too small for agent work.",
          "**Writing `\"true\"` as a string.** The sandbox setting must be the boolean `true`, otherwise it stays off ([docs](https://github.com/Nano-Collective/nanocoder/blob/main/docs/configuration/index.md)).",
          "**Running `git commit` through sandboxed bash.** `.git` is read-only there; use the git tools.",
          "**Expecting `run` mode to ask first.** It [defaults to auto-accept](https://github.com/Nano-Collective/nanocoder/blob/main/docs/features/development-modes.md).",
          "**Missing MCP tools on a small model.** The automatic profile for models up to 15B hides them."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Privacy and Limits",
        content: [
          "**The project states that it sends no telemetry with your prompts.**"
        ],
        items: [
          "The [privacy policy](https://nanocollective.org/privacy) covers the website only, not the app.",
          "According to the sandbox docs, custom tools and MCP servers are not sandboxed.",
          "A small set of destructive commands is refused in every mode, but the docs call this no security boundary.",
          "Built by a community collective rather than a company, according to the README."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Nanocoder vs. Alternatives",
        content: [
          "These terminal coding agents are also in the directory."
        ],
        columns: [
          "Tool",
          "Pick it when",
          "Price"
        ],
        rows: [
          {
            Tool: "Nanocoder",
            "Pick it when": "You want a community-built terminal agent with a VS Code sidebar",
            Price: "Free; MIT"
          },
          {
            Tool: "[OpenCode](/power-local-llm/opencode-review)",
            "Pick it when": "You want a terminal-first agent with 75+ model providers",
            Price: "Free core; paid hosted models; MIT"
          },
          {
            Tool: "[Aider](/power-local-llm/aider-review)",
            "Pick it when": "You want a terminal pair programmer with git-native diffs",
            Price: "Free; Apache 2.0"
          },
          {
            Tool: "[Crush](/power-local-llm/crush-review)",
            "Pick it when": "You want a polished terminal agent and accept a source-available licence",
            Price: "Free; FSL-1.1-MIT"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Is Nanocoder free?",
            a: "Yes, the tool is MIT-licensed with no paid tiers. A cloud provider bills you for model use."
          },
          {
            q: "Does Nanocoder work offline?",
            a: "With a local model the model calls stay on your machine; web search and fetch tools use the network."
          },
          {
            q: "Is Nanocoder safe to run?",
            a: "It can run commands as you. The sandbox and normal mode reduce the risk but do not remove it; this is not security advice."
          },
          {
            q: "How is Nanocoder different from OpenCode?",
            a: "Both are MIT terminal agents. Pick Nanocoder for a community-built agent with a VS Code sidebar and a read-before-edit guard; pick OpenCode for a terminal-first agent with 75+ model providers."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: [
          "Nanocoder suits developers who want an open-source terminal agent that runs with local models and a VS Code sidebar.",
          "Turn on the sandbox on macOS or Linux, keep normal mode for unfamiliar code, and raise the context size for Ollama."
        ]
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Nanocoder page](https://docs.nanocollective.org/nanocoder) — official project page.",
          "[GitHub README](https://github.com/Nano-Collective/nanocoder) — providers, install and project principles.",
          "[Configuration docs](https://github.com/Nano-Collective/nanocoder/blob/main/docs/configuration/index.md) — sandbox behaviour.",
          "[Development modes](https://github.com/Nano-Collective/nanocoder/blob/main/docs/features/development-modes.md) — approval modes.",
          "[Tune docs](https://github.com/Nano-Collective/nanocoder/blob/main/docs/features/tune.md) — tool profiles for small models.",
          "[Releases](https://github.com/Nano-Collective/nanocoder/releases) — version v1.33.0 and date.",
          "[Privacy policy](https://nanocollective.org/privacy) — website data handling.",
          "[Release notes v1.33.0](https://github.com/Nano-Collective/nanocoder/releases/tag/v1.33.0) — read-before-edit guard."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[OpenCode review](/power-local-llm/opencode-review) — another open-source terminal agent.",
          "[Aider review](/power-local-llm/aider-review) — terminal pair programming.",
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
    theme: "Overview & Reference",
    title: "Nanocoder Review: Erst lesen, dann ändern mit lokaler KI",
    seoTitle: "Nanocoder Review: Erst lesen, dann ändern mit lokaler KI",
    intro: "[Nanocoder](https://docs.nanocollective.org/nanocoder) ist ein Coding-Agent fürs Terminal unter MIT-Lizenz, entwickelt vom Nano Collective. Das Modell bringen Sie mit: lokal über Ollama, LM Studio oder llama.cpp oder bei einem Cloud-Anbieter. Dieses Review behandelt Einrichtung, lokale Modelle, Sandbox und Modi sowie Vergleichsmöglichkeiten.",
    metaDescription: "Nanocoder ist ein freier MIT-Coding-Agent im Terminal für lokale oder Cloud-Modelle. Version 1.33.0 blockt Änderungen an ungelesenen Zeilen. Setup, Modi.",
    twitterDescription: "Nanocoder im Review: MIT-Coding-Agent im Terminal für lokale oder Cloud-Modelle, seit 1.33.0 mit Lesepflicht vor dem Ändern. Setup, Sandbox, Modi.",
    audience: "Entwickler, die einen Terminal-Agenten mit lokalem Modell wollen und zuerst Sicherheit und Einrichtung kennen müssen.",
    readTime: "5 Min. Lesezeit",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "nanocoder review",
    targetKeywords: [
      "nanocoder review",
      "nanocoder ollama",
      "nanocoder sandbox",
      "nanocoder installieren",
      "nanocollective nanocoder"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Nanocoder 1.33.0 lässt den Agenten nur Zeilen ändern, die er gelesen hat; laut Release Notes verhindert das, dass kleine lokale Modelle aus Vermutungen heraus Code zerstören.** Es ist ein freier Coding-Agent fürs Terminal unter MIT-Lizenz für lokale oder Cloud-Modelle; Shell-Befehle laufen mit Ihren vollen Benutzerrechten, solange Sie die Sandbox nicht einschalten, die Windows nicht unterstützt.",
    quickAnswerTop: {
      de: {
        question: "Arbeitet Nanocoder mit lokalen Modellen?",
        answer: "Ja. Die Dokumentation nennt Ollama, llama.cpp, LM Studio, MLX Server, vLLM, LocalAI und weitere lokale Server neben Cloud-Anbietern. Laut [Release Notes 1.33.0](https://github.com/Nano-Collective/nanocoder/releases/tag/v1.33.0) blockiert eine Schutzfunktion Änderungen an Zeilen, die der Agent nicht gelesen hat, gedacht für kleine lokale Modelle.",
        bullets: [
          "MIT-Lizenz; Installation per npm (Node.js 22.19 oder neuer), Homebrew oder Nix.",
          "Aktuelle Version: [v1.33.0](https://github.com/Nano-Collective/nanocoder/releases/tag/v1.33.0), veröffentlicht am 29. Dezember 2026.",
          "Eine VS-Code-Erweiterung gehört zum Projekt."
        ],
        updatedDate: "2026-12-25"
      }
    },
    toc: [
      {
        label: "Kurzantwort",
        anchor: "quick-answer"
      },
      {
        label: "Bevor Sie Nanocoder installieren",
        anchor: "before-you-install"
      },
      {
        label: "Nanocoder bekommen",
        anchor: "get-it"
      },
      {
        label: "Auf einen Blick",
        anchor: "at-a-glance"
      },
      {
        label: "Was Nanocoder macht",
        anchor: "what-is"
      },
      {
        label: "Nanocoder einrichten",
        anchor: "setup"
      },
      {
        label: "Modelle und lokale Nutzung",
        anchor: "models-and-local-use"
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
            text: "Nanocoder ist ein Open-Source-Coding-Agent fürs Terminal, der mit lokalen oder Cloud-Modellen arbeitet."
          },
          {
            type: "plain-terms",
            text: "Sie starten ihn im Projektordner, wählen ein Modell und beschreiben eine Aufgabe. Er liest und ändert Dateien und führt Befehle aus; der Modus entscheidet, wann er vorher fragt."
          }
        ],
        items: [
          "Kostenlos und unter MIT-Lizenz, entwickelt vom Nano Collective.",
          "Lokale Modelle über Ollama, llama.cpp, LM Studio und weitere Server oder Cloud-Anbieter.",
          "Fünf Modi, von Freigabe vor jeder Änderung bis zum Yolo-Modus ohne Abfragen.",
          "Die Shell-Sandbox ist standardmäßig aus und unter Windows nicht verfügbar.",
          "Lesen vor Ändern: Seit 1.33.0 kann der Agent nur gelesene Zeilen ändern."
        ],
        callouts: [
          {
            type: "note",
            text: "Von PromptQuorum nicht praktisch getestet. Grundlage sind Website, Repository und Dokumentation, gelesen am 1. Januar 2027."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Bevor Sie Nanocoder installieren",
        content: "**Legen Sie vor der ersten Aufgabe fest, wie viel Freiheit der Agent bekommt.**",
        items: [
          "Sandbox: Laut [Konfigurationsdokumentation](https://github.com/Nano-Collective/nanocoder/blob/main/docs/configuration/index.md) laufen Shell-Befehle mit Ihren vollen Rechten, solange nanocoder.sandbox nicht auf true steht. Auch dann kann der Befehl Ihre übrigen Dateien lesen; Windows wird nicht unterstützt.",
          "Modi: Laut [Modus-Dokumentation](https://github.com/Nano-Collective/nanocoder/blob/main/docs/features/development-modes.md) führt der Yolo-Modus jedes Werkzeug ohne Abfrage aus; der nicht interaktive run-Modus nutzt standardmäßig auto-accept.",
          "Kleine lokale Modelle: Laut [Tune-Dokumentation](https://github.com/Nano-Collective/nanocoder/blob/main/docs/features/tune.md) reduziert das automatische Werkzeugprofil die Werkzeuge für Modelle bis 15 Mrd. Parameter und blendet dort MCP-Werkzeuge aus.",
          "Ollama: Die [Einrichtungsseite](https://github.com/Nano-Collective/nanocoder/blob/main/docs/configuration/providers/ollama.md) warnt, dass Ollamas Standard-Kontextfenster für Agentenarbeit zu klein ist, und zeigt, wie man es vergrößert.",
          "Daten: Bei einem Cloud-Anbieter gehen Eingaben und Code-Kontext an diesen Anbieter."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Nanocoder bekommen",
        content: [
          "**Installieren Sie Nanocoder mit einem Befehl und starten Sie dann nanocoder im Projektordner.** Der Befehl lautet npm install -g @nanocollective/nanocoder; Homebrew geht unter macOS und Linux, Nix Flakes sind ebenfalls dokumentiert."
        ],
        columns: [
          "Angebot",
          "Link"
        ],
        rows: [
          {
            Angebot: "Website",
            Link: "[Website](https://docs.nanocollective.org/nanocoder)"
          },
          {
            Angebot: "Dokumentation",
            Link: "[Dokumentation](https://docs.nanocollective.org/nanocoder/docs)"
          },
          {
            Angebot: "Quellcode",
            Link: "[Quellcode](https://github.com/Nano-Collective/nanocoder)"
          },
          {
            Angebot: "Releases",
            Link: "[Releases](https://github.com/Nano-Collective/nanocoder/releases)"
          },
          {
            Angebot: "Lizenz",
            Link: "[Lizenz](https://github.com/Nano-Collective/nanocoder/blob/main/LICENSE)"
          }
        ],
        note: "Das npm-Paket verlangt Node.js 22.19 oder neuer. Eine Speicheranforderung für das Werkzeug selbst wird nicht genannt; sie hängt vom Modell ab."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "Auf einen Blick",
        columns: [
          "Merkmal",
          "Nanocoder"
        ],
        rows: [
          {
            Merkmal: "Version",
            Nanocoder: "v1.33.0"
          },
          {
            Merkmal: "Zuletzt aktualisiert",
            Nanocoder: "29. Dezember 2026 (Release v1.33.0)"
          },
          {
            Merkmal: "Lizenz",
            Nanocoder: "MIT"
          },
          {
            Merkmal: "Plattformen",
            Nanocoder: "macOS, Linux, Windows"
          },
          {
            Merkmal: "Preis",
            Nanocoder: "Kostenlos; Modellkosten je nach Anbieter"
          },
          {
            Merkmal: "Entwickler",
            Nanocoder: "Nano Collective"
          }
        ]
      },
      whatIs: {
        id: "what-is",
        title: "Was Nanocoder macht",
        content: [
          "**Nanocoder ist ein Coding-Agent, der vom Terminal aus Dateien liest und ändert und Shell-Befehle ausführt.** Die Dokumentation nennt Plan- und Architect-Modus, Checkpoints, Unteragenten, eigene Befehle und Werkzeuge, Hooks, MCP-Unterstützung und einen Code-Review-Befehl.",
          "Die VS-Code-Erweiterung ergänzt einen Seitenleisten-Chat mit Diff-Vorschau und startet den Agenten selbst."
        ]
      },
      setup: {
        id: "setup",
        title: "Nanocoder einrichten",
        content: [
          "**Die Reihenfolge folgt der Installations- und Konfigurationsdokumentation.**"
        ],
        numberedItems: [
          "Installieren Sie Node.js 22.19 oder neuer und führen Sie `npm install -g @nanocollective/nanocoder` aus. Homebrew und Nix sind ebenfalls dokumentiert.",
          "Starten Sie `nanocoder` in Ihrem Projektordner.",
          "Übernehmen Sie einen erkannten lokalen oder Cloud-Anbieter oder rufen Sie `/settings providers` auf.",
          "Vergrößern Sie bei Ollama das Kontextfenster, etwa mit `OLLAMA_CONTEXT_LENGTH=32768 ollama serve` ([Ollama-Seite](https://github.com/Nano-Collective/nanocoder/blob/main/docs/configuration/providers/ollama.md)).",
          "Setzen Sie unter macOS oder Linux `nanocoder.sandbox` in `agents.config.json` auf `true`; Linux braucht `bwrap` ([Konfigurationsdoku](https://github.com/Nano-Collective/nanocoder/blob/main/docs/configuration/index.md)).",
          "Bleiben Sie bei fremdem Code im Normalmodus; Umschalt+Tab wechselt den Modus."
        ]
      },
      details: {
        id: "models-and-local-use",
        title: "Modelle und lokale Nutzung",
        content: [
          "**Nanocoder ist hybrid: Sie wählen den Anbieter.** Laut Hersteller verlässt Ihr Code den Rechner nur, wenn Sie ihn an eine von Ihnen gewählte API senden."
        ],
        columns: [
          "Angebot",
          "Laut Projekt"
        ],
        rows: [
          {
            Angebot: "Lokale Anbieter",
            "Laut Projekt": "Ollama, llama.cpp, LM Studio, MLX Server, vLLM, LocalAI, llama-swap, Rapid-MLX, Atomic Chat"
          },
          {
            Angebot: "Cloud-Anbieter",
            "Laut Projekt": "OpenRouter, Anthropic, Google, OpenAI, Mistral, Groq und weitere"
          },
          {
            Angebot: "Modi",
            "Laut Projekt": "Normal, auto-accept, yolo, plan, architect"
          },
          {
            Angebot: "Erweiterungen",
            "Laut Projekt": "MCP-Server, eigene Werkzeuge, Skills, Hooks, VS Code"
          },
          {
            Angebot: "Kosten des Werkzeugs",
            "Laut Projekt": "Laut README keine Bezahlstufen"
          }
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Anwendungsbeispiele",
        items: [
          "**Erst planen.** `nanocoder --mode plan run \"audit the auth module\"` plant, ohne zu schreiben.",
          "**Branch prüfen.** `nanocoder review main` prüft den Diff und braucht ein interaktives Terminal.",
          "**Lokales Modell beim Start wählen.** `nanocoder --provider ollama --model llama3.1`.",
          "**Sicher zurückrollen.** `/checkpoint create` speichert Dateistände, `/checkpoint load` stellt sie wieder her."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        items: [
          "**Ollamas Standardkontext behalten.** Laut [Ollama-Seite](https://github.com/Nano-Collective/nanocoder/blob/main/docs/configuration/providers/ollama.md) ist er für Agentenarbeit zu klein.",
          "**`\"true\"` als Zeichenkette schreiben.** Die Sandbox-Einstellung muss der boolesche Wert `true` sein, sonst bleibt sie aus ([Doku](https://github.com/Nano-Collective/nanocoder/blob/main/docs/configuration/index.md)).",
          "**`git commit` über die Bash in der Sandbox ausführen.** `.git` ist dort schreibgeschützt; nutzen Sie die Git-Werkzeuge.",
          "**Erwarten, dass der `run`-Modus nachfragt.** Er nutzt [standardmäßig auto-accept](https://github.com/Nano-Collective/nanocoder/blob/main/docs/features/development-modes.md).",
          "**MCP-Werkzeuge bei kleinem Modell vermissen.** Das automatische Profil bis 15B blendet sie aus."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Datenschutz und Grenzen",
        content: [
          "**Laut Projekt wird keine Telemetrie mit Ihren Eingaben versendet.**"
        ],
        items: [
          "Die [Datenschutzerklärung](https://nanocollective.org/privacy) betrifft nur die Website, nicht die App.",
          "Laut Sandbox-Dokumentation laufen eigene Werkzeuge und MCP-Server nicht in der Sandbox.",
          "Einige zerstörerische Befehle werden in jedem Modus abgelehnt; die Dokumentation nennt das keine Sicherheitsgrenze.",
          "Laut README von einem Community-Kollektiv statt von einer Firma entwickelt."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Nanocoder im Vergleich mit Alternativen",
        content: [
          "Diese Terminal-Coding-Agenten stehen ebenfalls im Verzeichnis."
        ],
        columns: [
          "Werkzeug",
          "Wählen, wenn",
          "Preis"
        ],
        rows: [
          {
            Werkzeug: "Nanocoder",
            "Wählen, wenn": "Sie wollen einen von der Community gebauten Terminal-Agenten mit VS-Code-Seitenleiste",
            Preis: "Kostenlos; MIT"
          },
          {
            Werkzeug: "[OpenCode](/de/power-local-llm/opencode-review)",
            "Wählen, wenn": "Sie wollen einen Terminal-Agenten mit über 75 Modellanbietern",
            Preis: "Kern kostenlos; bezahlte gehostete Modelle; MIT"
          },
          {
            Werkzeug: "[Aider](/de/power-local-llm/aider-review)",
            "Wählen, wenn": "Sie wollen Pair Programming im Terminal mit Git-nativen Diffs",
            Preis: "Kostenlos; Apache 2.0"
          },
          {
            Werkzeug: "[Crush](/de/power-local-llm/crush-review)",
            "Wählen, wenn": "Sie wollen einen ausgefeilten Terminal-Agenten und akzeptieren eine Source-available-Lizenz",
            Preis: "Kostenlos; FSL-1.1-MIT"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Häufige Fragen",
        faqs: [
          {
            q: "Ist Nanocoder kostenlos?",
            a: "Ja, das Werkzeug steht unter MIT-Lizenz ohne Bezahlstufen. Ein Cloud-Anbieter rechnet die Modellnutzung ab."
          },
          {
            q: "Funktioniert Nanocoder offline?",
            a: "Mit lokalem Modell bleiben die Modellaufrufe auf Ihrem Rechner; Websuche und Abruf nutzen das Netz."
          },
          {
            q: "Ist Nanocoder sicher?",
            a: "Er kann Befehle in Ihrem Namen ausführen. Sandbox und Normalmodus senken das Risiko, beseitigen es aber nicht; dies ist keine Sicherheitsberatung."
          },
          {
            q: "Wie unterscheidet sich Nanocoder von OpenCode?",
            a: "Beide sind Terminal-Agenten unter MIT-Lizenz. Nanocoder passt, wenn Sie einen Community-Agenten mit VS-Code-Seitenleiste und Lesepflicht vor dem Ändern wollen; OpenCode, wenn Sie einen Terminal-Agenten mit über 75 Modellanbietern suchen."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: [
          "Nanocoder passt zu Entwicklern, die einen Open-Source-Terminal-Agenten mit lokalen Modellen und VS-Code-Seitenleiste wollen.",
          "Aktivieren Sie unter macOS oder Linux die Sandbox, bleiben Sie bei fremdem Code im Normalmodus und vergrößern Sie den Kontext für Ollama."
        ]
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[Nanocoder-Seite](https://docs.nanocollective.org/nanocoder) — offizielle Projektseite.",
          "[README auf GitHub](https://github.com/Nano-Collective/nanocoder) — Anbieter, Installation und Grundsätze.",
          "[Konfigurationsdokumentation](https://github.com/Nano-Collective/nanocoder/blob/main/docs/configuration/index.md) — Verhalten der Sandbox.",
          "[Entwicklungsmodi](https://github.com/Nano-Collective/nanocoder/blob/main/docs/features/development-modes.md) — Freigabemodi.",
          "[Tune-Dokumentation](https://github.com/Nano-Collective/nanocoder/blob/main/docs/features/tune.md) — Werkzeugprofile für kleine Modelle.",
          "[Releases](https://github.com/Nano-Collective/nanocoder/releases) — Version v1.33.0 und Datum.",
          "[Datenschutzerklärung](https://nanocollective.org/privacy) — Daten auf der Website.",
          "[Release Notes v1.33.0](https://github.com/Nano-Collective/nanocoder/releases/tag/v1.33.0) — Lesepflicht vor Änderungen."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterlesen",
        items: [
          "[OpenCode im Überblick](/de/power-local-llm/opencode-review) — ein weiterer Open-Source-Terminal-Agent.",
          "[Aider im Überblick](/de/power-local-llm/aider-review) — Pair Programming im Terminal.",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — weitere Werkzeuge für lokale KI."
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
    title: "Nanocoder Avis : lire avant de modifier, en IA locale",
    seoTitle: "Nanocoder Avis : lire avant de modifier, en IA locale",
    intro: "[Nanocoder](https://docs.nanocollective.org/nanocoder) est un agent de code pour le terminal sous licence MIT, développé par le Nano Collective. Vous apportez le modèle : local via Ollama, LM Studio ou llama.cpp, ou chez un fournisseur cloud. Cet avis couvre l’installation, les modèles locaux, le bac à sable et les modes, ainsi que les alternatives.",
    metaDescription: "Nanocoder est un agent de code MIT gratuit en terminal, pour modèles locaux ou cloud. La 1.33.0 bloque l’édition de lignes non lues. Installation, modes.",
    twitterDescription: "Avis sur Nanocoder : agent de code MIT en terminal pour modèles locaux ou cloud, avec lecture obligatoire avant édition depuis la 1.33.0.",
    audience: "Les développeurs qui veulent un agent en terminal avec un modèle local et ont d’abord besoin des faits de sécurité et d’installation.",
    readTime: "5 min de lecture",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "nanocoder review",
    targetKeywords: [
      "nanocoder avis",
      "nanocoder ollama",
      "nanocoder bac à sable",
      "installer nanocoder",
      "nanocollective nanocoder"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Nanocoder 1.33.0 ne laisse l’agent modifier que les lignes qu’il a lues ; d’après les notes de version, cela évite aux petits modèles locaux des modifications destructrices faites au jugé.** C’est un agent de code gratuit en terminal, sous licence MIT, pour modèles locaux ou cloud ; les commandes shell s’exécutent avec tous vos droits tant que vous n’activez pas le bac à sable, non pris en charge sous Windows.",
    quickAnswerTop: {
      fr: {
        question: "Nanocoder fonctionne-t-il avec des modèles locaux ?",
        answer: "Oui. La documentation cite Ollama, llama.cpp, LM Studio, MLX Server, vLLM, LocalAI et d’autres serveurs locaux, en plus des fournisseurs cloud. Les [notes de la 1.33.0](https://github.com/Nano-Collective/nanocoder/releases/tag/v1.33.0) ajoutent une protection qui bloque l’édition de lignes non lues, pensée pour les petits modèles locaux.",
        bullets: [
          "Licence MIT ; installation par npm (Node.js 22.19 ou plus récent), Homebrew ou Nix.",
          "Dernière version : [v1.33.0](https://github.com/Nano-Collective/nanocoder/releases/tag/v1.33.0), publiée le 29 décembre 2026.",
          "Une extension VS Code fait partie du projet."
        ],
        updatedDate: "2026-12-25"
      }
    },
    toc: [
      {
        label: "Réponse rapide",
        anchor: "quick-answer"
      },
      {
        label: "Avant d’installer Nanocoder",
        anchor: "before-you-install"
      },
      {
        label: "Obtenir Nanocoder",
        anchor: "get-it"
      },
      {
        label: "En un coup d’œil",
        anchor: "at-a-glance"
      },
      {
        label: "Ce que fait Nanocoder",
        anchor: "what-is"
      },
      {
        label: "Installer Nanocoder",
        anchor: "setup"
      },
      {
        label: "Modèles et usage local",
        anchor: "models-and-local-use"
      },
      {
        label: "Exemples d’usage",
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
            text: "Nanocoder est un agent de code open source pour le terminal, avec des modèles locaux ou cloud."
          },
          {
            type: "plain-terms",
            text: "Vous le lancez dans le dossier du projet, choisissez un modèle et décrivez une tâche. Il lit et modifie des fichiers et lance des commandes ; le mode choisi décide quand il demande d’abord."
          }
        ],
        items: [
          "Gratuit, sous licence MIT, développé par le Nano Collective.",
          "Modèles locaux via Ollama, llama.cpp, LM Studio et d’autres serveurs, ou fournisseurs cloud.",
          "Cinq modes, de l’approbation avant chaque changement au mode yolo sans demande.",
          "Le bac à sable shell est désactivé par défaut et absent sous Windows.",
          "Lire avant de modifier : depuis la 1.33.0, l’agent ne peut changer que des lignes lues."
        ],
        callouts: [
          {
            type: "note",
            text: "Non testé en pratique par PromptQuorum. Fondé sur le site, le dépôt et la documentation, lus le 1er janvier 2027."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Avant d’installer Nanocoder",
        content: "**Décidez de la liberté laissée à l’agent avant la première tâche.**",
        items: [
          "Bac à sable : la [documentation de configuration](https://github.com/Nano-Collective/nanocoder/blob/main/docs/configuration/index.md) indique que les commandes shell s’exécutent avec tous vos droits tant que nanocoder.sandbox n’est pas sur true. Même alors, la commande peut lire le reste de vos fichiers, et Windows n’est pas pris en charge.",
          "Modes : la [documentation des modes](https://github.com/Nano-Collective/nanocoder/blob/main/docs/features/development-modes.md) indique que le mode yolo exécute tout outil sans demander ; le mode non interactif run est en auto-accept par défaut.",
          "Petits modèles locaux : la [documentation tune](https://github.com/Nano-Collective/nanocoder/blob/main/docs/features/tune.md) indique que le profil automatique réduit les outils pour les modèles jusqu’à 15 milliards de paramètres et y masque les outils MCP.",
          "Ollama : sa [page de configuration](https://github.com/Nano-Collective/nanocoder/blob/main/docs/configuration/providers/ollama.md) avertit que la fenêtre de contexte par défaut d’Ollama est trop petite pour un agent et montre comment l’agrandir.",
          "Données : avec un fournisseur cloud, vos demandes et le contexte de code vont chez lui."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Obtenir Nanocoder",
        content: [
          "**Installez Nanocoder avec une commande, puis lancez nanocoder dans le dossier du projet.** La commande est npm install -g @nanocollective/nanocoder ; Homebrew fonctionne sous macOS et Linux, et les flakes Nix sont aussi documentés."
        ],
        columns: [
          "Élément",
          "Lien"
        ],
        rows: [
          {
            "Élément": "Site web",
            Lien: "[Site web](https://docs.nanocollective.org/nanocoder)"
          },
          {
            "Élément": "Documentation",
            Lien: "[Documentation](https://docs.nanocollective.org/nanocoder/docs)"
          },
          {
            "Élément": "Code source",
            Lien: "[Code source](https://github.com/Nano-Collective/nanocoder)"
          },
          {
            "Élément": "Versions",
            Lien: "[Versions](https://github.com/Nano-Collective/nanocoder/releases)"
          },
          {
            "Élément": "Licence",
            Lien: "[Licence](https://github.com/Nano-Collective/nanocoder/blob/main/LICENSE)"
          }
        ],
        note: "Le paquet npm exige Node.js 22.19 ou plus récent. Aucune exigence de mémoire n’est indiquée pour l’outil ; elle dépend du modèle."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "En un coup d’œil",
        columns: [
          "Critère",
          "Nanocoder"
        ],
        rows: [
          {
            "Critère": "Version",
            Nanocoder: "v1.33.0"
          },
          {
            "Critère": "Dernière mise à jour",
            Nanocoder: "29 décembre 2026 (version v1.33.0)"
          },
          {
            "Critère": "Licence",
            Nanocoder: "MIT"
          },
          {
            "Critère": "Plateformes",
            Nanocoder: "macOS, Linux, Windows"
          },
          {
            "Critère": "Prix",
            Nanocoder: "Gratuit ; coût des modèles selon le fournisseur"
          },
          {
            "Critère": "Éditeur",
            Nanocoder: "Nano Collective"
          }
        ]
      },
      whatIs: {
        id: "what-is",
        title: "Ce que fait Nanocoder",
        content: [
          "**Nanocoder lit et modifie des fichiers et lance des commandes depuis votre terminal.** La documentation cite les modes plan et architect, les points de contrôle, les sous-agents, des commandes et outils personnalisés, les hooks, le support MCP et une commande de revue de code.",
          "L’extension VS Code ajoute un chat latéral avec aperçu des diffs et démarre l’agent pour vous."
        ]
      },
      setup: {
        id: "setup",
        title: "Installer Nanocoder",
        content: [
          "**L’ordre suit la documentation d’installation et de configuration.**"
        ],
        numberedItems: [
          "Installez Node.js 22.19 ou plus récent, puis lancez `npm install -g @nanocollective/nanocoder`. Homebrew et Nix sont aussi documentés.",
          "Lancez `nanocoder` dans le dossier de votre projet.",
          "Appliquez un fournisseur local ou cloud détecté, ou utilisez `/settings providers`.",
          "Avec Ollama, agrandissez la fenêtre de contexte, par exemple `OLLAMA_CONTEXT_LENGTH=32768 ollama serve` ([page Ollama](https://github.com/Nano-Collective/nanocoder/blob/main/docs/configuration/providers/ollama.md)).",
          "Sous macOS ou Linux, mettez `nanocoder.sandbox` à `true` dans `agents.config.json` ; Linux nécessite `bwrap` ([documentation](https://github.com/Nano-Collective/nanocoder/blob/main/docs/configuration/index.md)).",
          "Restez en mode normal sur du code inconnu ; Maj+Tab change de mode."
        ]
      },
      details: {
        id: "models-and-local-use",
        title: "Modèles et usage local",
        content: [
          "**Nanocoder est hybride : vous choisissez le fournisseur.** L’éditeur indique que votre code ne quitte pas la machine sauf si vous l’envoyez à une API que vous avez choisie."
        ],
        columns: [
          "Élément",
          "Selon le projet"
        ],
        rows: [
          {
            "Élément": "Fournisseurs locaux",
            "Selon le projet": "Ollama, llama.cpp, LM Studio, MLX Server, vLLM, LocalAI, llama-swap, Rapid-MLX, Atomic Chat"
          },
          {
            "Élément": "Fournisseurs cloud",
            "Selon le projet": "OpenRouter, Anthropic, Google, OpenAI, Mistral, Groq et d’autres"
          },
          {
            "Élément": "Modes",
            "Selon le projet": "Normal, auto-accept, yolo, plan, architect"
          },
          {
            "Élément": "Extensions",
            "Selon le projet": "Serveurs MCP, outils personnalisés, skills, hooks, VS Code"
          },
          {
            "Élément": "Coût de l’outil",
            "Selon le projet": "Aucune offre payante, selon le README"
          }
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemples d’usage",
        items: [
          "**Planifier d’abord.** `nanocoder --mode plan run \"audit the auth module\"` planifie sans écrire.",
          "**Relire une branche.** `nanocoder review main` examine le diff et exige un terminal interactif.",
          "**Choisir un modèle local au lancement.** `nanocoder --provider ollama --model llama3.1`.",
          "**Revenir en arrière.** `/checkpoint create` enregistre des instantanés que `/checkpoint load` restaure."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs courantes",
        items: [
          "**Garder le contexte par défaut d’Ollama.** La [page Ollama](https://github.com/Nano-Collective/nanocoder/blob/main/docs/configuration/providers/ollama.md) le juge trop petit pour un agent.",
          "**Écrire `\"true\"` comme texte.** Le réglage du bac à sable doit être le booléen `true`, sinon il reste désactivé ([doc](https://github.com/Nano-Collective/nanocoder/blob/main/docs/configuration/index.md)).",
          "**Lancer `git commit` via le bash du bac à sable.** `.git` y est en lecture seule ; utilisez les outils git.",
          "**Croire que le mode `run` demande confirmation.** Il est [en auto-accept par défaut](https://github.com/Nano-Collective/nanocoder/blob/main/docs/features/development-modes.md).",
          "**Chercher les outils MCP avec un petit modèle.** Le profil automatique jusqu’à 15B les masque."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Confidentialité et limites",
        content: [
          "**Le projet indique ne pas envoyer de télémétrie avec vos demandes.**"
        ],
        items: [
          "La [politique de confidentialité](https://nanocollective.org/privacy) ne couvre que le site web, pas l’application.",
          "Selon la documentation du bac à sable, les outils personnalisés et les serveurs MCP ne sont pas isolés.",
          "Quelques commandes destructrices sont refusées dans tous les modes, mais la documentation précise que ce n’est pas une barrière de sécurité.",
          "D’après le README, développé par un collectif communautaire et non par une entreprise."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Nanocoder face aux alternatives",
        content: [
          "Ces agents de code en terminal figurent aussi dans l’annuaire."
        ],
        columns: [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        rows: [
          {
            Outil: "Nanocoder",
            "À choisir si": "Vous voulez un agent communautaire en terminal avec un panneau VS Code",
            Prix: "Gratuit ; MIT"
          },
          {
            Outil: "[OpenCode](/fr/power-local-llm/opencode-review)",
            "À choisir si": "Vous voulez un agent en terminal avec plus de 75 fournisseurs",
            Prix: "Cœur gratuit ; modèles hébergés payants ; MIT"
          },
          {
            Outil: "[Aider](/fr/power-local-llm/aider-review)",
            "À choisir si": "Vous voulez un binôme de code en terminal avec des diffs git",
            Prix: "Gratuit ; Apache 2.0"
          },
          {
            Outil: "[Crush](/fr/power-local-llm/crush-review)",
            "À choisir si": "Vous voulez un agent soigné et acceptez une licence source disponible",
            Prix: "Gratuit ; FSL-1.1-MIT"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "Nanocoder est-il gratuit ?",
            a: "Oui, l’outil est sous licence MIT sans offre payante. Un fournisseur cloud facture l’usage des modèles."
          },
          {
            q: "Nanocoder fonctionne-t-il hors ligne ?",
            a: "Avec un modèle local, les appels au modèle restent sur votre machine ; la recherche web et la récupération de pages utilisent le réseau."
          },
          {
            q: "Nanocoder est-il sûr ?",
            a: "Il peut lancer des commandes en votre nom. Le bac à sable et le mode normal réduisent le risque sans l’éliminer ; ceci n’est pas un conseil de sécurité."
          },
          {
            q: "Quelle différence entre Nanocoder et OpenCode ?",
            a: "Ce sont deux agents en terminal sous licence MIT. Choisissez Nanocoder pour un agent communautaire avec barre latérale VS Code et lecture obligatoire avant édition ; OpenCode pour un agent pensé pour le terminal avec plus de 75 fournisseurs de modèles."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: [
          "Nanocoder convient aux développeurs qui veulent un agent open source en terminal avec des modèles locaux et un panneau VS Code.",
          "Activez le bac à sable sous macOS ou Linux, restez en mode normal sur du code inconnu et augmentez le contexte pour Ollama."
        ]
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Page Nanocoder](https://docs.nanocollective.org/nanocoder) — page officielle du projet.",
          "[README sur GitHub](https://github.com/Nano-Collective/nanocoder) — fournisseurs, installation et principes.",
          "[Documentation de configuration](https://github.com/Nano-Collective/nanocoder/blob/main/docs/configuration/index.md) — comportement du bac à sable.",
          "[Modes de développement](https://github.com/Nano-Collective/nanocoder/blob/main/docs/features/development-modes.md) — modes d’approbation.",
          "[Documentation tune](https://github.com/Nano-Collective/nanocoder/blob/main/docs/features/tune.md) — profils d’outils pour petits modèles.",
          "[Versions](https://github.com/Nano-Collective/nanocoder/releases) — version v1.33.0 et date.",
          "[Politique de confidentialité](https://nanocollective.org/privacy) — données du site web.",
          "[Notes de version v1.33.0](https://github.com/Nano-Collective/nanocoder/releases/tag/v1.33.0) — lecture obligatoire avant édition."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "À lire aussi",
        items: [
          "[Fiche OpenCode](/fr/power-local-llm/opencode-review) — un autre agent open source en terminal.",
          "[Fiche Aider](/fr/power-local-llm/aider-review) — programmation en binôme dans le terminal.",
          "[Annuaire des applications d’IA locale](/fr/directory) — d’autres outils d’IA locale."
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
    title: "Nanocoder Reseña: leer antes de editar con IA local",
    seoTitle: "Nanocoder Reseña: leer antes de editar con IA local",
    intro: "[Nanocoder](https://docs.nanocollective.org/nanocoder) es un agente de código para terminal con licencia MIT, creado por Nano Collective. Tú pones el modelo: local con Ollama, LM Studio o llama.cpp, o de un proveedor en la nube. Esta reseña trata la instalación, los modelos locales, el sandbox y los modos, y con qué compararlo.",
    metaDescription: "Nanocoder es un agente de código MIT gratuito en terminal para modelos locales o en la nube. La 1.33.0 impide editar líneas no leídas. Instalación y modos.",
    twitterDescription: "Reseña de Nanocoder: agente de código MIT en terminal para modelos locales o en la nube, con lectura previa obligatoria desde la 1.33.0.",
    audience: "Desarrolladores que quieren un agente en terminal con un modelo local y necesitan antes los datos de seguridad e instalación.",
    readTime: "5 min de lectura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "nanocoder review",
    targetKeywords: [
      "nanocoder análisis",
      "nanocoder ollama",
      "nanocoder sandbox",
      "instalar nanocoder",
      "nanocollective nanocoder"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Nanocoder 1.33.0 solo permite al agente editar líneas que ha leído; según las notas de la versión, así los modelos locales pequeños no hacen cambios destructivos a partir de suposiciones.** Es un agente de código gratuito en terminal, con licencia MIT, para modelos locales o en la nube; los comandos de shell se ejecutan con todos tus permisos salvo que actives el sandbox, que no admite Windows.",
    quickAnswerTop: {
      es: {
        question: "¿Funciona Nanocoder con modelos locales?",
        answer: "Sí. La documentación cita Ollama, llama.cpp, LM Studio, MLX Server, vLLM, LocalAI y otros servidores locales, además de proveedores en la nube. Las [notas de la 1.33.0](https://github.com/Nano-Collective/nanocoder/releases/tag/v1.33.0) añaden una protección que bloquea cambios en líneas no leídas, pensada para modelos locales pequeños.",
        bullets: [
          "Licencia MIT; se instala con npm (Node.js 22.19 o posterior), Homebrew o Nix.",
          "Última versión: [v1.33.0](https://github.com/Nano-Collective/nanocoder/releases/tag/v1.33.0), publicada el 29 de diciembre de 2026.",
          "El proyecto incluye una extensión de VS Code."
        ],
        updatedDate: "2026-12-25"
      }
    },
    toc: [
      {
        label: "Respuesta rápida",
        anchor: "quick-answer"
      },
      {
        label: "Antes de instalar Nanocoder",
        anchor: "before-you-install"
      },
      {
        label: "Conseguir Nanocoder",
        anchor: "get-it"
      },
      {
        label: "De un vistazo",
        anchor: "at-a-glance"
      },
      {
        label: "Qué hace Nanocoder",
        anchor: "what-is"
      },
      {
        label: "Cómo instalar Nanocoder",
        anchor: "setup"
      },
      {
        label: "Modelos y uso local",
        anchor: "models-and-local-use"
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
            text: "Nanocoder es un agente de programación de código abierto para la terminal que trabaja con modelos locales o en la nube."
          },
          {
            type: "plain-terms",
            text: "Lo abres en la carpeta del proyecto, eliges un modelo y describes una tarea. Lee y edita archivos y ejecuta comandos; el modo que elijas decide cuándo pregunta antes."
          }
        ],
        items: [
          "Gratis, con licencia MIT, creado por el Nano Collective.",
          "Modelos locales con Ollama, llama.cpp, LM Studio y otros servidores, o proveedores en la nube.",
          "Cinco modos, desde aprobar cada cambio hasta el modo yolo sin preguntas.",
          "El sandbox de la shell viene desactivado y no existe en Windows.",
          "Leer antes de editar: desde la 1.33.0 el agente solo cambia líneas que ha leído."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum no lo ha probado en la práctica. Basado en la web, el repositorio y la documentación, leídos el 1 de enero de 2027."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar Nanocoder",
        content: "**Decide cuánta libertad tiene el agente antes de la primera tarea.**",
        items: [
          "Sandbox: la [documentación de configuración](https://github.com/Nano-Collective/nanocoder/blob/main/docs/configuration/index.md) dice que los comandos de la shell se ejecutan con todos tus permisos salvo que nanocoder.sandbox sea true. Aun así, el comando puede leer el resto de tus archivos, y Windows no es compatible.",
          "Modos: la [documentación de modos](https://github.com/Nano-Collective/nanocoder/blob/main/docs/features/development-modes.md) dice que el modo yolo ejecuta cualquier herramienta sin preguntar; el modo no interactivo run usa auto-accept por defecto.",
          "Modelos locales pequeños: la [documentación de tune](https://github.com/Nano-Collective/nanocoder/blob/main/docs/features/tune.md) dice que el perfil automático reduce las herramientas para modelos de hasta 15.000 millones de parámetros y oculta allí las herramientas MCP.",
          "Ollama: su [página de configuración](https://github.com/Nano-Collective/nanocoder/blob/main/docs/configuration/providers/ollama.md) avisa de que la ventana de contexto predeterminada de Ollama es demasiado pequeña para un agente y explica cómo ampliarla.",
          "Datos: con un proveedor en la nube, tus peticiones y el contexto de código van a ese proveedor."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Conseguir Nanocoder",
        content: [
          "**Instala Nanocoder con un comando y ejecuta nanocoder en la carpeta de tu proyecto.** El comando es npm install -g @nanocollective/nanocoder; Homebrew funciona en macOS y Linux, y también se documentan los flakes de Nix."
        ],
        columns: [
          "Elemento",
          "Enlace"
        ],
        rows: [
          {
            Elemento: "Sitio web",
            Enlace: "[Sitio web](https://docs.nanocollective.org/nanocoder)"
          },
          {
            Elemento: "Documentación",
            Enlace: "[Documentación](https://docs.nanocollective.org/nanocoder/docs)"
          },
          {
            Elemento: "Código fuente",
            Enlace: "[Código fuente](https://github.com/Nano-Collective/nanocoder)"
          },
          {
            Elemento: "Versiones",
            Enlace: "[Versiones](https://github.com/Nano-Collective/nanocoder/releases)"
          },
          {
            Elemento: "Licencia",
            Enlace: "[Licencia](https://github.com/Nano-Collective/nanocoder/blob/main/LICENSE)"
          }
        ],
        note: "El paquete npm requiere Node.js 22.19 o posterior. No se indica un requisito de memoria para la herramienta; depende del modelo."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "De un vistazo",
        columns: [
          "Atributo",
          "Nanocoder"
        ],
        rows: [
          {
            Atributo: "Versión",
            Nanocoder: "v1.33.0"
          },
          {
            Atributo: "Última actualización",
            Nanocoder: "29 de diciembre de 2026 (versión v1.33.0)"
          },
          {
            Atributo: "Licencia",
            Nanocoder: "MIT"
          },
          {
            Atributo: "Plataformas",
            Nanocoder: "macOS, Linux, Windows"
          },
          {
            Atributo: "Precio",
            Nanocoder: "Gratis; el coste del modelo depende del proveedor"
          },
          {
            Atributo: "Desarrollador",
            Nanocoder: "Nano Collective"
          }
        ]
      },
      whatIs: {
        id: "what-is",
        title: "Qué hace Nanocoder",
        content: [
          "**Nanocoder lee y edita archivos y ejecuta comandos desde tu terminal.** La documentación cita los modos plan y architect, puntos de control, subagentes, comandos y herramientas propios, hooks, compatibilidad con MCP y un comando de revisión de código.",
          "La extensión de VS Code añade un chat lateral con vista previa de diferencias e inicia el agente por ti."
        ]
      },
      setup: {
        id: "setup",
        title: "Cómo instalar Nanocoder",
        content: [
          "**El orden sigue la documentación de instalación y configuración.**"
        ],
        numberedItems: [
          "Instala Node.js 22.19 o posterior y ejecuta `npm install -g @nanocollective/nanocoder`. También están documentados Homebrew y Nix.",
          "Inicia `nanocoder` en la carpeta de tu proyecto.",
          "Aplica un proveedor local o en la nube detectado, o usa `/settings providers`.",
          "Con Ollama, amplía la ventana de contexto, por ejemplo `OLLAMA_CONTEXT_LENGTH=32768 ollama serve` ([página de Ollama](https://github.com/Nano-Collective/nanocoder/blob/main/docs/configuration/providers/ollama.md)).",
          "En macOS o Linux, pon `nanocoder.sandbox` en `true` en `agents.config.json`; Linux necesita `bwrap` ([documentación](https://github.com/Nano-Collective/nanocoder/blob/main/docs/configuration/index.md)).",
          "Usa el modo normal con código desconocido; Mayús+Tab cambia de modo."
        ]
      },
      details: {
        id: "models-and-local-use",
        title: "Modelos y uso local",
        content: [
          "**Nanocoder es híbrido: tú eliges el proveedor.** El fabricante dice que tu código no sale del equipo salvo que lo envíes a una API que hayas elegido."
        ],
        columns: [
          "Elemento",
          "Según el proyecto"
        ],
        rows: [
          {
            Elemento: "Proveedores locales",
            "Según el proyecto": "Ollama, llama.cpp, LM Studio, MLX Server, vLLM, LocalAI, llama-swap, Rapid-MLX, Atomic Chat"
          },
          {
            Elemento: "Proveedores en la nube",
            "Según el proyecto": "OpenRouter, Anthropic, Google, OpenAI, Mistral, Groq y otros"
          },
          {
            Elemento: "Modos",
            "Según el proyecto": "Normal, auto-accept, yolo, plan, architect"
          },
          {
            Elemento: "Ampliaciones",
            "Según el proyecto": "Servidores MCP, herramientas propias, skills, hooks, VS Code"
          },
          {
            Elemento: "Coste de la herramienta",
            "Según el proyecto": "Sin planes de pago, según el README"
          }
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Ejemplos de uso",
        items: [
          "**Planificar primero.** `nanocoder --mode plan run \"audit the auth module\"` planifica sin escribir.",
          "**Revisar una rama.** `nanocoder review main` analiza el diff y necesita una terminal interactiva.",
          "**Elegir un modelo local al arrancar.** `nanocoder --provider ollama --model llama3.1`.",
          "**Deshacer con seguridad.** `/checkpoint create` guarda copias que `/checkpoint load` restaura."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores frecuentes",
        items: [
          "**Dejar el contexto por defecto de Ollama.** La [página de Ollama](https://github.com/Nano-Collective/nanocoder/blob/main/docs/configuration/providers/ollama.md) dice que es demasiado pequeño para un agente.",
          "**Escribir `\"true\"` como texto.** El ajuste del sandbox debe ser el booleano `true`; si no, sigue desactivado ([docs](https://github.com/Nano-Collective/nanocoder/blob/main/docs/configuration/index.md)).",
          "**Hacer `git commit` desde el bash del sandbox.** `.git` es de solo lectura allí; usa las herramientas de git.",
          "**Esperar que el modo `run` pregunte.** Usa [auto-accept por defecto](https://github.com/Nano-Collective/nanocoder/blob/main/docs/features/development-modes.md).",
          "**Echar de menos herramientas MCP con un modelo pequeño.** El perfil automático hasta 15B las oculta."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Privacidad y límites",
        content: [
          "**El proyecto afirma que no envía telemetría con tus peticiones.**"
        ],
        items: [
          "La [política de privacidad](https://nanocollective.org/privacy) solo cubre la web, no la aplicación.",
          "Según la documentación del sandbox, las herramientas propias y los servidores MCP no se aíslan.",
          "Algunos comandos destructivos se rechazan en todos los modos, pero la documentación aclara que no es una barrera de seguridad.",
          "Según el README, lo desarrolla un colectivo comunitario y no una empresa."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Nanocoder frente a las alternativas",
        content: [
          "Estos agentes de programación de terminal también están en el directorio."
        ],
        columns: [
          "Herramienta",
          "Elígela si",
          "Precio"
        ],
        rows: [
          {
            Herramienta: "Nanocoder",
            "Elígela si": "Quieres un agente de terminal hecho por la comunidad con panel en VS Code",
            Precio: "Gratis; MIT"
          },
          {
            Herramienta: "[OpenCode](/es/power-local-llm/opencode-review)",
            "Elígela si": "Quieres un agente de terminal con más de 75 proveedores",
            Precio: "Núcleo gratis; modelos alojados de pago; MIT"
          },
          {
            Herramienta: "[Aider](/es/power-local-llm/aider-review)",
            "Elígela si": "Quieres programar en pareja en la terminal con diffs de git",
            Precio: "Gratis; Apache 2.0"
          },
          {
            Herramienta: "[Crush](/es/power-local-llm/crush-review)",
            "Elígela si": "Quieres un agente cuidado y aceptas una licencia de código disponible",
            Precio: "Gratis; FSL-1.1-MIT"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Es gratis Nanocoder?",
            a: "Sí, la herramienta tiene licencia MIT y no hay planes de pago. Un proveedor en la nube cobra el uso de los modelos."
          },
          {
            q: "¿Funciona Nanocoder sin conexión?",
            a: "Con un modelo local, las llamadas al modelo se quedan en tu equipo; la búsqueda y la descarga de páginas usan la red."
          },
          {
            q: "¿Es seguro Nanocoder?",
            a: "Puede ejecutar comandos en tu nombre. El sandbox y el modo normal reducen el riesgo, pero no lo eliminan; esto no es asesoramiento de seguridad."
          },
          {
            q: "¿En qué se diferencia Nanocoder de OpenCode?",
            a: "Ambos son agentes de terminal con licencia MIT. Elige Nanocoder si quieres un agente comunitario con panel en VS Code y lectura previa obligatoria; OpenCode si quieres un agente centrado en la terminal con más de 75 proveedores de modelos."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: [
          "Nanocoder encaja con quien quiera un agente de terminal de código abierto con modelos locales y panel en VS Code.",
          "Activa el sandbox en macOS o Linux, usa el modo normal con código desconocido y amplía el contexto de Ollama."
        ]
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[Página de Nanocoder](https://docs.nanocollective.org/nanocoder) — página oficial del proyecto.",
          "[README en GitHub](https://github.com/Nano-Collective/nanocoder) — proveedores, instalación y principios.",
          "[Documentación de configuración](https://github.com/Nano-Collective/nanocoder/blob/main/docs/configuration/index.md) — comportamiento del sandbox.",
          "[Modos de desarrollo](https://github.com/Nano-Collective/nanocoder/blob/main/docs/features/development-modes.md) — modos de aprobación.",
          "[Documentación de tune](https://github.com/Nano-Collective/nanocoder/blob/main/docs/features/tune.md) — perfiles para modelos pequeños.",
          "[Versiones](https://github.com/Nano-Collective/nanocoder/releases) — versión v1.33.0 y fecha.",
          "[Política de privacidad](https://nanocollective.org/privacy) — datos de la web.",
          "[Notas de la versión v1.33.0](https://github.com/Nano-Collective/nanocoder/releases/tag/v1.33.0) — lectura previa a la edición."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Análisis de OpenCode](/es/power-local-llm/opencode-review) — otro agente de terminal de código abierto.",
          "[Análisis de Aider](/es/power-local-llm/aider-review) — programación en pareja en terminal.",
          "[Directorio de apps de IA local](/es/directory) — más herramientas de IA local."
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
    title: "Nanocoder Análise: ler antes de editar com IA local",
    seoTitle: "Nanocoder Análise: ler antes de editar com IA local",
    intro: "O [Nanocoder](https://docs.nanocollective.org/nanocoder) é um agente de código para terminal sob licença MIT, criado pelo Nano Collective. Você traz o modelo: local com Ollama, LM Studio ou llama.cpp, ou de um provedor na nuvem. Esta análise cobre instalação, modelos locais, sandbox e modos, além de alternativas.",
    metaDescription: "O Nanocoder é um agente de código MIT gratuito no terminal para modelos locais ou na nuvem. A 1.33.0 impede editar linhas não lidas. Instalação e modos.",
    twitterDescription: "Análise do Nanocoder: agente de código MIT no terminal para modelos locais ou na nuvem, com leitura obrigatória antes de editar na 1.33.0.",
    audience: "Desenvolvedores que querem um agente no terminal com modelo local e precisam antes dos fatos de segurança e instalação.",
    readTime: "5 min de leitura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "nanocoder review",
    targetKeywords: [
      "nanocoder análise",
      "nanocoder ollama",
      "nanocoder sandbox",
      "instalar nanocoder",
      "nanocollective nanocoder"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**O Nanocoder 1.33.0 só deixa o agente editar linhas que ele leu; segundo as notas de versão, isso evita que modelos locais pequenos façam mudanças destrutivas por suposição.** É um agente de código gratuito no terminal, sob licença MIT, para modelos locais ou na nuvem; os comandos de shell rodam com todos os seus privilégios, a menos que você ative o sandbox, que não tem suporte no Windows.",
    quickAnswerTop: {
      pt: {
        question: "O Nanocoder funciona com modelos locais?",
        answer: "Sim. A documentação cita Ollama, llama.cpp, LM Studio, MLX Server, vLLM, LocalAI e outros servidores locais, além de provedores na nuvem. As [notas da 1.33.0](https://github.com/Nano-Collective/nanocoder/releases/tag/v1.33.0) acrescentam uma proteção que bloqueia edições em linhas não lidas, voltada a modelos locais pequenos.",
        bullets: [
          "Licença MIT; instala com npm (Node.js 22.19 ou mais recente), Homebrew ou Nix.",
          "Versão mais recente: [v1.33.0](https://github.com/Nano-Collective/nanocoder/releases/tag/v1.33.0), publicada em 29 de dezembro de 2026.",
          "O projeto inclui uma extensão para o VS Code."
        ],
        updatedDate: "2026-12-25"
      }
    },
    toc: [
      {
        label: "Resposta rápida",
        anchor: "quick-answer"
      },
      {
        label: "Antes de instalar o Nanocoder",
        anchor: "before-you-install"
      },
      {
        label: "Obter o Nanocoder",
        anchor: "get-it"
      },
      {
        label: "Visão geral",
        anchor: "at-a-glance"
      },
      {
        label: "O que o Nanocoder faz",
        anchor: "what-is"
      },
      {
        label: "Como instalar o Nanocoder",
        anchor: "setup"
      },
      {
        label: "Modelos e uso local",
        anchor: "models-and-local-use"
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
            text: "O Nanocoder é um agente de programação de código aberto para o terminal que usa modelos locais ou em nuvem."
          },
          {
            type: "plain-terms",
            text: "Você o abre na pasta do projeto, escolhe um modelo e descreve a tarefa. Ele lê e edita arquivos e executa comandos; o modo escolhido decide quando ele pergunta antes."
          }
        ],
        items: [
          "Gratuito, com licença MIT, feito pelo Nano Collective.",
          "Modelos locais com Ollama, llama.cpp, LM Studio e outros servidores, ou provedores em nuvem.",
          "Cinco modos, da aprovação de cada mudança ao modo yolo sem perguntas.",
          "O sandbox do shell vem desativado e não existe no Windows.",
          "Ler antes de editar: desde a 1.33.0 o agente só altera linhas que leu."
        ],
        callouts: [
          {
            type: "note",
            text: "Não testado na prática pelo PromptQuorum. Com base no site, no repositório e na documentação, lidos em 1º de janeiro de 2027."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar o Nanocoder",
        content: "**Decida quanta liberdade o agente terá antes da primeira tarefa.**",
        items: [
          "Sandbox: a [documentação de configuração](https://github.com/Nano-Collective/nanocoder/blob/main/docs/configuration/index.md) diz que os comandos do shell rodam com todas as suas permissões, a menos que nanocoder.sandbox seja true. Mesmo assim o comando pode ler o resto dos seus arquivos, e o Windows não é suportado.",
          "Modos: a [documentação dos modos](https://github.com/Nano-Collective/nanocoder/blob/main/docs/features/development-modes.md) diz que o modo yolo executa qualquer ferramenta sem perguntar; o modo não interativo run usa auto-accept por padrão.",
          "Modelos locais pequenos: a [documentação do tune](https://github.com/Nano-Collective/nanocoder/blob/main/docs/features/tune.md) diz que o perfil automático reduz as ferramentas para modelos de até 15 bilhões de parâmetros e oculta ali as ferramentas MCP.",
          "Ollama: a [página de configuração](https://github.com/Nano-Collective/nanocoder/blob/main/docs/configuration/providers/ollama.md) avisa que a janela de contexto padrão do Ollama é pequena demais para um agente e mostra como aumentá-la.",
          "Dados: com um provedor em nuvem, seus pedidos e o contexto de código vão para ele."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Obter o Nanocoder",
        content: [
          "**Instale o Nanocoder com um comando e rode nanocoder na pasta do projeto.** O comando é npm install -g @nanocollective/nanocoder; o Homebrew funciona em macOS e Linux, e os flakes do Nix também são documentados."
        ],
        columns: [
          "Item",
          "Link"
        ],
        rows: [
          {
            Item: "Site",
            Link: "[Site](https://docs.nanocollective.org/nanocoder)"
          },
          {
            Item: "Documentação",
            Link: "[Documentação](https://docs.nanocollective.org/nanocoder/docs)"
          },
          {
            Item: "Código-fonte",
            Link: "[Código-fonte](https://github.com/Nano-Collective/nanocoder)"
          },
          {
            Item: "Versões",
            Link: "[Versões](https://github.com/Nano-Collective/nanocoder/releases)"
          },
          {
            Item: "Licença",
            Link: "[Licença](https://github.com/Nano-Collective/nanocoder/blob/main/LICENSE)"
          }
        ],
        note: "O pacote npm exige Node.js 22.19 ou mais recente. Não há requisito de memória informado para a ferramenta; depende do modelo."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "Visão geral",
        columns: [
          "Atributo",
          "Nanocoder"
        ],
        rows: [
          {
            Atributo: "Versão",
            Nanocoder: "v1.33.0"
          },
          {
            Atributo: "Última atualização",
            Nanocoder: "29 de dezembro de 2026 (versão v1.33.0)"
          },
          {
            Atributo: "Licença",
            Nanocoder: "MIT"
          },
          {
            Atributo: "Plataformas",
            Nanocoder: "macOS, Linux, Windows"
          },
          {
            Atributo: "Preço",
            Nanocoder: "Grátis; o custo do modelo depende do provedor"
          },
          {
            Atributo: "Desenvolvedor",
            Nanocoder: "Nano Collective"
          }
        ]
      },
      whatIs: {
        id: "what-is",
        title: "O que o Nanocoder faz",
        content: [
          "**O Nanocoder lê e edita arquivos e executa comandos a partir do terminal.** A documentação cita os modos plan e architect, checkpoints, subagentes, comandos e ferramentas próprios, hooks, suporte a MCP e um comando de revisão de código.",
          "A extensão do VS Code adiciona um chat lateral com prévia de diffs e inicia o agente para você."
        ]
      },
      setup: {
        id: "setup",
        title: "Como instalar o Nanocoder",
        content: [
          "**A ordem segue a documentação de instalação e configuração.**"
        ],
        numberedItems: [
          "Instale o Node.js 22.19 ou mais recente e rode `npm install -g @nanocollective/nanocoder`. Homebrew e Nix também estão documentados.",
          "Inicie `nanocoder` na pasta do projeto.",
          "Aplique um provedor local ou na nuvem detectado, ou use `/settings providers`.",
          "No Ollama, aumente a janela de contexto, por exemplo `OLLAMA_CONTEXT_LENGTH=32768 ollama serve` ([página do Ollama](https://github.com/Nano-Collective/nanocoder/blob/main/docs/configuration/providers/ollama.md)).",
          "No macOS ou Linux, defina `nanocoder.sandbox` como `true` em `agents.config.json`; no Linux é preciso o `bwrap` ([documentação](https://github.com/Nano-Collective/nanocoder/blob/main/docs/configuration/index.md)).",
          "Fique no modo normal em código desconhecido; Shift+Tab muda o modo."
        ]
      },
      details: {
        id: "models-and-local-use",
        title: "Modelos e uso local",
        content: [
          "**O Nanocoder é híbrido: você escolhe o provedor.** O fabricante diz que seu código não sai da máquina, a menos que você o envie a uma API escolhida por você."
        ],
        columns: [
          "Item",
          "Segundo o projeto"
        ],
        rows: [
          {
            Item: "Provedores locais",
            "Segundo o projeto": "Ollama, llama.cpp, LM Studio, MLX Server, vLLM, LocalAI, llama-swap, Rapid-MLX, Atomic Chat"
          },
          {
            Item: "Provedores em nuvem",
            "Segundo o projeto": "OpenRouter, Anthropic, Google, OpenAI, Mistral, Groq e outros"
          },
          {
            Item: "Modos",
            "Segundo o projeto": "Normal, auto-accept, yolo, plan, architect"
          },
          {
            Item: "Extensões",
            "Segundo o projeto": "Servidores MCP, ferramentas próprias, skills, hooks, VS Code"
          },
          {
            Item: "Custo da ferramenta",
            "Segundo o projeto": "Sem planos pagos, segundo o README"
          }
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemplos de uso",
        items: [
          "**Planejar antes.** `nanocoder --mode plan run \"audit the auth module\"` planeja sem escrever.",
          "**Revisar um branch.** `nanocoder review main` analisa o diff e exige terminal interativo.",
          "**Escolher um modelo local ao iniciar.** `nanocoder --provider ollama --model llama3.1`.",
          "**Desfazer com segurança.** `/checkpoint create` salva cópias que `/checkpoint load` restaura."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        items: [
          "**Manter o contexto padrão do Ollama.** A [página do Ollama](https://github.com/Nano-Collective/nanocoder/blob/main/docs/configuration/providers/ollama.md) diz que ele é pequeno demais para um agente.",
          "**Escrever `\"true\"` como texto.** A opção do sandbox precisa ser o booleano `true`, senão fica desligada ([docs](https://github.com/Nano-Collective/nanocoder/blob/main/docs/configuration/index.md)).",
          "**Rodar `git commit` pelo bash do sandbox.** `.git` é somente leitura ali; use as ferramentas de git.",
          "**Esperar que o modo `run` pergunte.** Ele usa [auto-accept por padrão](https://github.com/Nano-Collective/nanocoder/blob/main/docs/features/development-modes.md).",
          "**Sentir falta de ferramentas MCP com modelo pequeno.** O perfil automático até 15B as oculta."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Privacidade e limites",
        content: [
          "**O projeto afirma não enviar telemetria com seus pedidos.**"
        ],
        items: [
          "A [política de privacidade](https://nanocollective.org/privacy) cobre só o site, não o aplicativo.",
          "Segundo a documentação do sandbox, ferramentas próprias e servidores MCP não são isolados.",
          "Alguns comandos destrutivos são recusados em todos os modos, mas a documentação diz que isso não é uma barreira de segurança.",
          "Segundo o README, é desenvolvido por um coletivo comunitário, não por uma empresa."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Nanocoder x alternativas",
        content: [
          "Estes agentes de programação de terminal também estão no diretório."
        ],
        columns: [
          "Ferramenta",
          "Escolha quando",
          "Preço"
        ],
        rows: [
          {
            Ferramenta: "Nanocoder",
            "Escolha quando": "Você quer um agente de terminal feito pela comunidade, com painel no VS Code",
            "Preço": "Grátis; MIT"
          },
          {
            Ferramenta: "[OpenCode](/pt/power-local-llm/opencode-review)",
            "Escolha quando": "Você quer um agente de terminal com mais de 75 provedores",
            "Preço": "Núcleo grátis; modelos hospedados pagos; MIT"
          },
          {
            Ferramenta: "[Aider](/pt/power-local-llm/aider-review)",
            "Escolha quando": "Você quer programar em par no terminal com diffs do git",
            "Preço": "Grátis; Apache 2.0"
          },
          {
            Ferramenta: "[Crush](/pt/power-local-llm/crush-review)",
            "Escolha quando": "Você quer um agente bem acabado e aceita licença de código disponível",
            "Preço": "Grátis; FSL-1.1-MIT"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "O Nanocoder é grátis?",
            a: "Sim, a ferramenta tem licença MIT e não há planos pagos. Um provedor em nuvem cobra pelo uso dos modelos."
          },
          {
            q: "O Nanocoder funciona offline?",
            a: "Com um modelo local, as chamadas ao modelo ficam na sua máquina; busca e leitura de páginas usam a rede."
          },
          {
            q: "O Nanocoder é seguro?",
            a: "Ele pode executar comandos em seu nome. O sandbox e o modo normal reduzem o risco, mas não o eliminam; isto não é consultoria de segurança."
          },
          {
            q: "Qual a diferença entre o Nanocoder e o OpenCode?",
            a: "Os dois são agentes de terminal sob licença MIT. Escolha o Nanocoder para um agente comunitário com painel no VS Code e leitura obrigatória antes de editar; o OpenCode para um agente focado no terminal com mais de 75 provedores de modelos."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: [
          "O Nanocoder combina com quem quer um agente de terminal de código aberto com modelos locais e painel no VS Code.",
          "Ative o sandbox no macOS ou Linux, use o modo normal em código desconhecido e aumente o contexto do Ollama."
        ]
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[Página do Nanocoder](https://docs.nanocollective.org/nanocoder) — página oficial do projeto.",
          "[README no GitHub](https://github.com/Nano-Collective/nanocoder) — provedores, instalação e princípios.",
          "[Documentação de configuração](https://github.com/Nano-Collective/nanocoder/blob/main/docs/configuration/index.md) — comportamento do sandbox.",
          "[Modos de desenvolvimento](https://github.com/Nano-Collective/nanocoder/blob/main/docs/features/development-modes.md) — modos de aprovação.",
          "[Documentação do tune](https://github.com/Nano-Collective/nanocoder/blob/main/docs/features/tune.md) — perfis para modelos pequenos.",
          "[Versões](https://github.com/Nano-Collective/nanocoder/releases) — versão v1.33.0 e data.",
          "[Política de privacidade](https://nanocollective.org/privacy) — dados do site.",
          "[Notas da versão v1.33.0](https://github.com/Nano-Collective/nanocoder/releases/tag/v1.33.0) — leitura antes da edição."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leitura relacionada",
        items: [
          "[Análise do OpenCode](/pt/power-local-llm/opencode-review) — outro agente de terminal de código aberto.",
          "[Análise do Aider](/pt/power-local-llm/aider-review) — programação em par no terminal.",
          "[Diretório de apps de IA local](/pt/directory) — mais ferramentas de IA local."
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
    title: "Nanocoderレビュー：読んでから編集する機能",
    seoTitle: "Nanocoderレビュー：読んでから編集する機能",
    intro: "[Nanocoder](https://docs.nanocollective.org/nanocoder)は、Nano Collectiveが開発するMITライセンスのターミナル型コーディングエージェントです。モデルは自分で用意します。Ollama、LM Studio、llama.cppによるローカルモデルか、クラウドのプロバイダーを使えます。このレビューでは、導入、ローカルモデル、サンドボックスとモード、比較先を紹介します。",
    metaDescription: "NanocoderはMITライセンスの無料ターミナル型コーディングエージェントで、ローカルとクラウドのモデルに対応します。1.33.0は未読の行の編集を防ぎます。導入手順とモードも解説。",
    twitterDescription: "Nanocoderレビュー：ローカルとクラウドのモデルに対応するMITのターミナル型コーディングエージェント。1.33.0で読んでから編集する保護が追加されました。",
    audience: "ローカルモデルでターミナルエージェントを使いたく、安全性と導入の事実を先に知りたい開発者。",
    readTime: "5分で読める",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "nanocoder review",
    targetKeywords: [
      "nanocoder レビュー",
      "nanocoder ollama",
      "nanocoder サンドボックス",
      "nanocoder インストール",
      "nanocollective nanocoder"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Nanocoder 1.33.0では、エージェントは読んだ行しか編集できません。リリースノートによると、小型のローカルモデルが推測で破壊的な編集をするのを防ぎます。** ローカルやクラウドのモデルで使える、MITライセンスの無料ターミナル型コーディングエージェントです。サンドボックスを有効にしない限り、シェルコマンドはユーザーの全権限で実行され、サンドボックスはWindowsに対応していません。",
    quickAnswerTop: {
      ja: {
        question: "Nanocoderはローカルモデルで使えますか？",
        answer: "はい。ドキュメントはOllama、llama.cpp、LM Studio、MLX Server、vLLM、LocalAIなどのローカルサーバーとクラウドのプロバイダーを挙げています。[1.33.0のリリースノート](https://github.com/Nano-Collective/nanocoder/releases/tag/v1.33.0)によると、読んでいない行の編集を防ぐ保護が追加され、小型のローカルモデルを想定しています。",
        bullets: [
          "MITライセンス。npm（Node.js 22.19以降）、Homebrew、Nixで導入できます。",
          "最新版は[v1.33.0](https://github.com/Nano-Collective/nanocoder/releases/tag/v1.33.0)（2026年12月29日公開）。",
          "プロジェクトにはVS Code拡張機能が含まれます。"
        ],
        updatedDate: "2026-12-25"
      }
    },
    toc: [
      {
        label: "クイックアンサー",
        anchor: "quick-answer"
      },
      {
        label: "Nanocoderをインストールする前に",
        anchor: "before-you-install"
      },
      {
        label: "Nanocoderの入手方法",
        anchor: "get-it"
      },
      {
        label: "概要",
        anchor: "at-a-glance"
      },
      {
        label: "Nanocoderでできること",
        anchor: "what-is"
      },
      {
        label: "Nanocoderの導入手順",
        anchor: "setup"
      },
      {
        label: "モデルとローカル利用",
        anchor: "models-and-local-use"
      },
      {
        label: "使い方の例",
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
        label: "代替ツール",
        anchor: "vs-alternatives"
      },
      {
        label: "FAQ",
        anchor: "faq"
      },
      {
        label: "評価",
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
            text: "Nanocoderは、ローカルまたはクラウドのモデルで動くオープンソースのターミナル用コーディングエージェントです。"
          },
          {
            type: "plain-terms",
            text: "プロジェクトのフォルダで起動し、モデルを選んで作業を説明します。ファイルの読み書きとコマンド実行を行い、いつ確認するかはモードで決まります。"
          }
        ],
        items: [
          "無料でMITライセンス。Nano Collectiveが開発しています。",
          "Ollama、llama.cpp、LM Studioなどのローカルモデル、またはクラウド提供元。",
          "モードは5つで、毎回の承認から確認なしのyoloモードまであります。",
          "シェルのサンドボックスは初期状態でオフで、Windowsでは使えません。",
          "読んでから編集：1.33.0以降、エージェントは読んだ行だけを変更できます。"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorumは実機で検証していません。2027年1月1日に読んだWebサイト、リポジトリ、ドキュメントに基づきます。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Nanocoderをインストールする前に",
        content: "**最初の作業の前に、エージェントにどこまで任せるか決めてください。**",
        items: [
          "サンドボックス：[設定ドキュメント](https://github.com/Nano-Collective/nanocoder/blob/main/docs/configuration/index.md)によると、nanocoder.sandboxをtrueにしない限り、シェルコマンドは利用者の全権限で実行されます。有効にしてもほかのファイルは読め、Windowsは非対応です。",
          "モード：[モードの説明](https://github.com/Nano-Collective/nanocoder/blob/main/docs/features/development-modes.md)では、yoloモードはすべてのツールを確認なしで実行し、非対話のrunモードは既定でauto-acceptです。",
          "小型のローカルモデル：[tuneの説明](https://github.com/Nano-Collective/nanocoder/blob/main/docs/features/tune.md)によると、自動プロファイルは150億パラメータまでのモデルでツールを減らし、MCPツールを隠します。",
          "Ollama：[設定ページ](https://github.com/Nano-Collective/nanocoder/blob/main/docs/configuration/providers/ollama.md)は、Ollamaの既定のコンテキスト長がエージェント作業には小さすぎると注意し、広げ方を示しています。",
          "データ：クラウド提供元を使うと、依頼内容とコードの文脈はその提供元に送られます。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "Nanocoderの入手方法",
        content: [
          "**1つのコマンドで導入し、プロジェクトのフォルダでnanocoderを実行します。**コマンドはnpm install -g @nanocollective/nanocoderです。HomebrewはmacOSとLinuxで使え、Nix flakesも案内されています。"
        ],
        columns: [
          "項目",
          "リンク"
        ],
        rows: [
          {
            "項目": "公式サイト",
            "リンク": "[公式サイト](https://docs.nanocollective.org/nanocoder)"
          },
          {
            "項目": "ドキュメント",
            "リンク": "[ドキュメント](https://docs.nanocollective.org/nanocoder/docs)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[ソースコード](https://github.com/Nano-Collective/nanocoder)"
          },
          {
            "項目": "リリース",
            "リンク": "[リリース](https://github.com/Nano-Collective/nanocoder/releases)"
          },
          {
            "項目": "ライセンス",
            "リンク": "[ライセンス](https://github.com/Nano-Collective/nanocoder/blob/main/LICENSE)"
          }
        ],
        note: "npmパッケージはNode.js 22.19以降が必要です。ツール自体のメモリ要件は示されておらず、使うモデル次第です。"
      },
      atAGlance: {
        id: "at-a-glance",
        title: "概要",
        columns: [
          "項目",
          "Nanocoder"
        ],
        rows: [
          {
            "項目": "バージョン",
            Nanocoder: "v1.33.0"
          },
          {
            "項目": "最終更新",
            Nanocoder: "2026年12月29日（v1.33.0のリリース）"
          },
          {
            "項目": "ライセンス",
            Nanocoder: "MIT"
          },
          {
            "項目": "対応環境",
            Nanocoder: "macOS、Linux、Windows"
          },
          {
            "項目": "価格",
            Nanocoder: "無料（モデル費用は提供元による）"
          },
          {
            "項目": "開発元",
            Nanocoder: "Nano Collective"
          }
        ]
      },
      whatIs: {
        id: "what-is",
        title: "Nanocoderでできること",
        content: [
          "**Nanocoderはターミナルからファイルを読み書きし、コマンドを実行します。**ドキュメントには、planとarchitectの確認モード、チェックポイント、サブエージェント、独自コマンドとツール、フック、MCP対応、コードレビューのコマンドが挙げられています。",
          "VS Code拡張機能は差分プレビュー付きのサイドバーチャットを追加し、エージェントも自動で起動します。"
        ]
      },
      setup: {
        id: "setup",
        title: "Nanocoderの導入手順",
        content: [
          "**順序は導入と設定のドキュメントに沿っています。**"
        ],
        numberedItems: [
          "Node.js 22.19以降を入れ、`npm install -g @nanocollective/nanocoder` を実行します。HomebrewとNixの手順もあります。",
          "プロジェクトのフォルダで `nanocoder` を起動します。",
          "検出されたローカルまたはクラウドのプロバイダーを適用するか、`/settings providers` を実行します。",
          "Ollamaではコンテキスト長を増やします（例：`OLLAMA_CONTEXT_LENGTH=32768 ollama serve`、[Ollamaのページ](https://github.com/Nano-Collective/nanocoder/blob/main/docs/configuration/providers/ollama.md)）。",
          "macOSとLinuxでは `agents.config.json` の `nanocoder.sandbox` を `true` にします。Linuxには `bwrap` が必要です（[設定ドキュメント](https://github.com/Nano-Collective/nanocoder/blob/main/docs/configuration/index.md)）。",
          "初めてのコードではnormalモードのまま使います。Shift+Tabでモードを切り替えます。"
        ]
      },
      details: {
        id: "models-and-local-use",
        title: "モデルとローカル利用",
        content: [
          "**Nanocoderはハイブリッド型で、提供元は利用者が選びます。**開発元は、選んだAPIに送らない限りコードはマシンから出ないとしています。"
        ],
        columns: [
          "項目",
          "プロジェクトの説明"
        ],
        rows: [
          {
            "項目": "ローカル提供元",
            "プロジェクトの説明": "Ollama、llama.cpp、LM Studio、MLX Server、vLLM、LocalAI、llama-swap、Rapid-MLX、Atomic Chat"
          },
          {
            "項目": "クラウド提供元",
            "プロジェクトの説明": "OpenRouter、Anthropic、Google、OpenAI、Mistral、Groqなど"
          },
          {
            "項目": "モード",
            "プロジェクトの説明": "Normal、auto-accept、yolo、plan、architect"
          },
          {
            "項目": "拡張",
            "プロジェクトの説明": "MCPサーバー、独自ツール、スキル、フック、VS Code"
          },
          {
            "項目": "ツールの費用",
            "プロジェクトの説明": "READMEによると有料プランなし"
          }
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使い方の例",
        items: [
          "**先に計画。** `nanocoder --mode plan run \"audit the auth module\"` は書き込まずに計画します。",
          "**ブランチのレビュー。** `nanocoder review main` は差分を確認します。対話型ターミナルが必要です。",
          "**起動時にローカルモデルを指定。** `nanocoder --provider ollama --model llama3.1`。",
          "**安全に戻す。** `/checkpoint create` でファイルを保存し、`/checkpoint load` で復元します。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくある失敗",
        items: [
          "**Ollamaの初期コンテキストのまま使う。** [Ollamaのページ](https://github.com/Nano-Collective/nanocoder/blob/main/docs/configuration/providers/ollama.md)はエージェント用途には小さすぎるとしています。",
          "**`\"true\"` を文字列で書く。** サンドボックス設定は真偽値の `true` でないと無効のままです（[ドキュメント](https://github.com/Nano-Collective/nanocoder/blob/main/docs/configuration/index.md)）。",
          "**サンドボックス内のbashで `git commit` する。** そこでは `.git` が読み取り専用のため、gitツールを使います。",
          "**`run` モードが確認してくれると思う。** [初期設定はauto-accept](https://github.com/Nano-Collective/nanocoder/blob/main/docs/features/development-modes.md)です。",
          "**小型モデルでMCPツールが見当たらない。** 15Bまでの自動プロファイルでは非表示になります。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "プライバシーと制限",
        content: [
          "**プロジェクトは、依頼内容をテレメトリーとして送らないとしています。**"
        ],
        items: [
          "[プライバシーポリシー](https://nanocollective.org/privacy)の対象はウェブサイトのみで、アプリは含みません。",
          "サンドボックスの説明では、独自ツールとMCPサーバーは隔離されません。",
          "一部の破壊的なコマンドは全モードで拒否されますが、ドキュメントは安全の境界ではないとしています。",
          "READMEによると、企業ではなくコミュニティ団体が開発しています。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Nanocoderと代替ツール",
        content: [
          "次のターミナル用コーディングエージェントもディレクトリに掲載しています。"
        ],
        columns: [
          "ツール",
          "向いている場合",
          "価格"
        ],
        rows: [
          {
            "ツール": "Nanocoder",
            "向いている場合": "VS Codeのサイドバーがあるコミュニティ製のターミナルエージェントが欲しい",
            "価格": "無料、MIT"
          },
          {
            "ツール": "[OpenCode](/ja/power-local-llm/opencode-review)",
            "向いている場合": "75以上の提供元に対応するターミナル向けエージェントが欲しい",
            "価格": "本体は無料、ホスト型モデルは有料、MIT"
          },
          {
            "ツール": "[Aider](/ja/power-local-llm/aider-review)",
            "向いている場合": "gitの差分と連携するターミナルのペアプログラマが欲しい",
            "価格": "無料、Apache 2.0"
          },
          {
            "ツール": "[Crush](/ja/power-local-llm/crush-review)",
            "向いている場合": "作り込まれたエージェントが欲しく、ソース公開型ライセンスを許容できる",
            "価格": "無料、FSL-1.1-MIT"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "Nanocoderは無料ですか？",
            a: "はい。ツールはMITライセンスで有料プランはありません。クラウド提供元はモデル利用料を請求します。"
          },
          {
            q: "オフラインで動きますか？",
            a: "ローカルモデルならモデル呼び出しは手元で完結します。Web検索やページ取得は通信します。"
          },
          {
            q: "Nanocoderは安全ですか？",
            a: "利用者の権限でコマンドを実行できます。サンドボックスと通常モードは危険を減らしますがなくしません。セキュリティ助言ではありません。"
          },
          {
            q: "NanocoderとOpenCodeの違いは何ですか？",
            a: "どちらもMITライセンスのターミナル型エージェントです。VS Codeのサイドバーと読んでから編集する保護を備えたコミュニティ製を選ぶならNanocoder、75以上のモデル提供元に対応するターミナル中心の製品ならOpenCodeです。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "評価",
        content: [
          "Nanocoderは、ローカルモデルとVS Codeサイドバーを使えるオープンソースのターミナルエージェントを求める開発者に向きます。",
          "macOSやLinuxではサンドボックスを有効にし、慣れないコードでは通常モードを使い、Ollamaのコンテキストを広げてください。"
        ]
      },
      sources: {
        id: "sources",
        title: "出典",
        items: [
          "[Nanocoderのページ](https://docs.nanocollective.org/nanocoder) — 公式プロジェクトページ。",
          "[GitHubのREADME](https://github.com/Nano-Collective/nanocoder) — 提供元、導入、方針。",
          "[設定ドキュメント](https://github.com/Nano-Collective/nanocoder/blob/main/docs/configuration/index.md) — サンドボックスの挙動。",
          "[開発モード](https://github.com/Nano-Collective/nanocoder/blob/main/docs/features/development-modes.md) — 承認モード。",
          "[tuneの説明](https://github.com/Nano-Collective/nanocoder/blob/main/docs/features/tune.md) — 小型モデル向けツール構成。",
          "[リリース](https://github.com/Nano-Collective/nanocoder/releases) — 版v1.33.0と日付。",
          "[プライバシーポリシー](https://nanocollective.org/privacy) — ウェブサイトのデータ。",
          "[v1.33.0のリリースノート](https://github.com/Nano-Collective/nanocoder/releases/tag/v1.33.0) — 編集前の読み込み必須。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[OpenCodeの紹介](/ja/power-local-llm/opencode-review) — 別のオープンソースのターミナルエージェント。",
          "[Aiderの紹介](/ja/power-local-llm/aider-review) — ターミナルでのペアプログラミング。",
          "[ローカルAIアプリディレクトリ](/ja/directory) — ほかのローカルAIツール。"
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
    title: "Nanocoder 评测：先读后改的本地 AI 编程",
    seoTitle: "Nanocoder 评测：先读后改的本地 AI 编程",
    intro: "[Nanocoder](https://docs.nanocollective.org/nanocoder) 是 Nano Collective 开发的 MIT 许可终端编程智能体。模型由你提供：通过 Ollama、LM Studio 或 llama.cpp 运行本地模型，或使用云端服务商。本文介绍安装、本地模型、沙箱与模式，以及可对比的工具。",
    metaDescription: "Nanocoder 是免费的 MIT 终端编程智能体，支持本地与云端模型。1.33.0 版会阻止修改未读过的代码行。本文介绍安装步骤、沙箱设置、运行模式、常见错误与替代工具。",
    twitterDescription: "Nanocoder 评测：支持本地与云端模型的 MIT 终端编程智能体，1.33.0 起新增先读后改保护，附安装、沙箱与模式说明。",
    audience: "想用本地模型运行终端智能体、需要先了解安全与安装事实的开发者。",
    readTime: "阅读约5分钟",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "nanocoder review",
    targetKeywords: [
      "nanocoder 评测",
      "nanocoder ollama",
      "nanocoder 沙箱",
      "nanocoder 安装",
      "nanocollective nanocoder"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Nanocoder 1.33.0 只允许智能体修改它读过的行；发布说明称，这能防止小型本地模型凭猜测做出破坏性修改。** 它是一款免费、MIT 许可的终端编程智能体，支持本地与云端模型；除非开启沙箱，shell 命令将以你的全部用户权限运行，而沙箱不支持 Windows。",
    quickAnswerTop: {
      zh: {
        question: "Nanocoder 支持本地模型吗？",
        answer: "可以。文档列出了 Ollama、llama.cpp、LM Studio、MLX Server、vLLM、LocalAI 等本地服务器以及云端服务商。[1.33.0 发布说明](https://github.com/Nano-Collective/nanocoder/releases/tag/v1.33.0)新增保护机制，阻止修改未读过的行，主要针对小型本地模型。",
        bullets: [
          "MIT 许可证；可用 npm（Node.js 22.19 及以上）、Homebrew 或 Nix 安装。",
          "最新版本：[v1.33.0](https://github.com/Nano-Collective/nanocoder/releases/tag/v1.33.0)，2026年12月29日发布。",
          "项目包含 VS Code 扩展。"
        ],
        updatedDate: "2026-12-25"
      }
    },
    toc: [
      {
        label: "快速回答",
        anchor: "quick-answer"
      },
      {
        label: "安装 Nanocoder 之前",
        anchor: "before-you-install"
      },
      {
        label: "获取 Nanocoder",
        anchor: "get-it"
      },
      {
        label: "一览",
        anchor: "at-a-glance"
      },
      {
        label: "Nanocoder 能做什么",
        anchor: "what-is"
      },
      {
        label: "如何安装 Nanocoder",
        anchor: "setup"
      },
      {
        label: "模型与本地使用",
        anchor: "models-and-local-use"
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
        label: "延伸阅读",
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
            text: "Nanocoder 是一款可使用本地或云端模型的开源终端编程智能体。"
          },
          {
            type: "plain-terms",
            text: "在项目文件夹中启动，选择模型并描述任务。它会读写文件、执行命令，何时先征求同意取决于所选模式。"
          }
        ],
        items: [
          "免费、MIT 许可，由 Nano Collective 开发。",
          "通过 Ollama、llama.cpp、LM Studio 等使用本地模型，或使用云端服务商。",
          "五种模式，从每次改动都需批准到无任何提示的 yolo 模式。",
          "Shell 沙箱默认关闭，Windows 上不可用。",
          "先读后改：自 1.33.0 起，智能体只能修改读过的行。"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum 未做实机测试。依据 2027年1月1日查阅的官网、仓库和文档。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "安装 Nanocoder 之前",
        content: "**在第一个任务之前，先决定给智能体多大权限。**",
        items: [
          "沙箱：[配置文档](https://github.com/Nano-Collective/nanocoder/blob/main/docs/configuration/index.md)指出，除非将 nanocoder.sandbox 设为 true，shell 命令以你的全部权限运行。即便启用，命令仍可读取其他文件，且不支持 Windows。",
          "模式：[模式说明](https://github.com/Nano-Collective/nanocoder/blob/main/docs/features/development-modes.md)指出 yolo 模式执行任何工具都不提示；非交互的 run 模式默认为 auto-accept。",
          "小型本地模型：[tune 说明](https://github.com/Nano-Collective/nanocoder/blob/main/docs/features/tune.md)指出，自动工具配置会为 150 亿参数以内的模型缩减工具，并隐藏 MCP 工具。",
          "Ollama：其[配置页](https://github.com/Nano-Collective/nanocoder/blob/main/docs/configuration/providers/ollama.md)提醒 Ollama 默认上下文窗口对智能体工作过小，并说明如何调大。",
          "数据：使用云端服务商时，你的请求和代码上下文会发给该服务商。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "获取 Nanocoder",
        content: [
          "**一行命令安装，然后在项目文件夹中运行 nanocoder。**命令为 npm install -g @nanocollective/nanocoder；Homebrew 适用于 macOS 和 Linux，文档也介绍了 Nix flakes。"
        ],
        columns: [
          "项目",
          "链接"
        ],
        rows: [
          {
            "项目": "官网",
            "链接": "[官网](https://docs.nanocollective.org/nanocoder)"
          },
          {
            "项目": "文档",
            "链接": "[文档](https://docs.nanocollective.org/nanocoder/docs)"
          },
          {
            "项目": "源代码",
            "链接": "[源代码](https://github.com/Nano-Collective/nanocoder)"
          },
          {
            "项目": "版本发布",
            "链接": "[版本发布](https://github.com/Nano-Collective/nanocoder/releases)"
          },
          {
            "项目": "许可证",
            "链接": "[许可证](https://github.com/Nano-Collective/nanocoder/blob/main/LICENSE)"
          }
        ],
        note: "npm 包需要 Node.js 22.19 或更高版本。工具本身未给出内存要求，取决于所运行的模型。"
      },
      atAGlance: {
        id: "at-a-glance",
        title: "一览",
        columns: [
          "属性",
          "Nanocoder"
        ],
        rows: [
          {
            "属性": "版本",
            Nanocoder: "v1.33.0"
          },
          {
            "属性": "最后更新",
            Nanocoder: "2026年12月29日（v1.33.0 版本）"
          },
          {
            "属性": "许可证",
            Nanocoder: "MIT"
          },
          {
            "属性": "平台",
            Nanocoder: "macOS、Linux、Windows"
          },
          {
            "属性": "价格",
            Nanocoder: "免费；模型费用取决于服务商"
          },
          {
            "属性": "开发者",
            Nanocoder: "Nano Collective"
          }
        ]
      },
      whatIs: {
        id: "what-is",
        title: "Nanocoder 能做什么",
        content: [
          "**Nanocoder 在终端中读写文件并执行 shell 命令。**文档列出了 plan 和 architect 审查模式、检查点、子智能体、自定义命令与工具、钩子、MCP 支持和代码审查命令。",
          "VS Code 扩展提供带差异预览的侧边栏聊天，并自动启动智能体。"
        ]
      },
      setup: {
        id: "setup",
        title: "如何安装 Nanocoder",
        content: [
          "**顺序依据安装与配置文档。**"
        ],
        numberedItems: [
          "安装 Node.js 22.19 或更新版本，运行 `npm install -g @nanocollective/nanocoder`。文档也提供 Homebrew 和 Nix 方式。",
          "在项目文件夹中启动 `nanocoder`。",
          "应用检测到的本地或云端服务商，或运行 `/settings providers`。",
          "使用 Ollama 时调大上下文，例如 `OLLAMA_CONTEXT_LENGTH=32768 ollama serve`（[Ollama 页面](https://github.com/Nano-Collective/nanocoder/blob/main/docs/configuration/providers/ollama.md)）。",
          "在 macOS 或 Linux 上把 `agents.config.json` 中的 `nanocoder.sandbox` 设为 `true`；Linux 需要 `bwrap`（[配置文档](https://github.com/Nano-Collective/nanocoder/blob/main/docs/configuration/index.md)）。",
          "处理陌生代码时保持 normal 模式；Shift+Tab 切换模式。"
        ]
      },
      details: {
        id: "models-and-local-use",
        title: "模型与本地使用",
        content: [
          "**Nanocoder 是混合型：服务商由你选择。**开发方称，除非你把代码发送给所选 API，否则代码不会离开你的机器。"
        ],
        columns: [
          "项目",
          "项目说明"
        ],
        rows: [
          {
            "项目": "本地服务商",
            "项目说明": "Ollama、llama.cpp、LM Studio、MLX Server、vLLM、LocalAI、llama-swap、Rapid-MLX、Atomic Chat"
          },
          {
            "项目": "云端服务商",
            "项目说明": "OpenRouter、Anthropic、Google、OpenAI、Mistral、Groq 等"
          },
          {
            "项目": "模式",
            "项目说明": "Normal、auto-accept、yolo、plan、architect"
          },
          {
            "项目": "扩展",
            "项目说明": "MCP 服务器、自定义工具、技能、钩子、VS Code"
          },
          {
            "项目": "工具费用",
            "项目说明": "README 称没有付费档位"
          }
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使用示例",
        items: [
          "**先做计划。** `nanocoder --mode plan run \"audit the auth module\"` 只规划不写入。",
          "**审查分支。** `nanocoder review main` 检查差异，需要交互式终端。",
          "**启动时指定本地模型。** `nanocoder --provider ollama --model llama3.1`。",
          "**安全回退。** `/checkpoint create` 保存文件快照，`/checkpoint load` 恢复。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        items: [
          "**沿用 Ollama 默认上下文。** [Ollama 页面](https://github.com/Nano-Collective/nanocoder/blob/main/docs/configuration/providers/ollama.md)称它对智能体任务太小。",
          "**把 `\"true\"` 写成字符串。** 沙箱设置必须是布尔值 `true`，否则仍为关闭（[文档](https://github.com/Nano-Collective/nanocoder/blob/main/docs/configuration/index.md)）。",
          "**在沙箱 bash 里执行 `git commit`。** 其中 `.git` 只读，请使用 git 工具。",
          "**以为 `run` 模式会先询问。** 它[默认自动接受](https://github.com/Nano-Collective/nanocoder/blob/main/docs/features/development-modes.md)。",
          "**小模型下找不到 MCP 工具。** 15B 及以下的自动配置会隐藏它们。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "隐私与限制",
        content: [
          "**项目称不会以遥测方式发送你的请求。**"
        ],
        items: [
          "[隐私政策](https://nanocollective.org/privacy)只涵盖网站，不涵盖应用。",
          "沙箱文档指出，自定义工具和 MCP 服务器不受沙箱限制。",
          "少数破坏性命令在任何模式下都会被拒绝，但文档称这并非安全边界。",
          "依据 README，由社区团体而非公司开发。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Nanocoder 与替代工具",
        content: [
          "以下终端编程智能体也收录在目录中。"
        ],
        columns: [
          "工具",
          "适合场景",
          "价格"
        ],
        rows: [
          {
            "工具": "Nanocoder",
            "适合场景": "想要带 VS Code 侧边栏的社区开发终端智能体",
            "价格": "免费；MIT"
          },
          {
            "工具": "[OpenCode](/zh/power-local-llm/opencode-review)",
            "适合场景": "想要支持 75 个以上服务商的终端智能体",
            "价格": "核心免费；托管模型收费；MIT"
          },
          {
            "工具": "[Aider](/zh/power-local-llm/aider-review)",
            "适合场景": "想要与 git 差异紧密结合的终端结对编程工具",
            "价格": "免费；Apache 2.0"
          },
          {
            "工具": "[Crush](/zh/power-local-llm/crush-review)",
            "适合场景": "想要打磨精细的终端智能体且接受源码可见许可",
            "价格": "免费；FSL-1.1-MIT"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "Nanocoder 免费吗？",
            a: "免费。工具采用 MIT 许可，没有付费档位。云端服务商按模型使用量收费。"
          },
          {
            q: "Nanocoder 能离线使用吗？",
            a: "使用本地模型时模型调用留在本机；网页搜索和抓取工具会联网。"
          },
          {
            q: "Nanocoder 安全吗？",
            a: "它能以你的身份执行命令。沙箱和普通模式可降低风险但无法消除；本文不构成安全建议。"
          },
          {
            q: "Nanocoder 和 OpenCode 有什么区别？",
            a: "两者都是 MIT 许可的终端智能体。想要带 VS Code 侧边栏和先读后改保护的社区项目选 Nanocoder；想要支持 75 个以上模型服务商、以终端为中心的工具选 OpenCode。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: [
          "Nanocoder 适合想用本地模型和 VS Code 侧边栏的开源终端智能体用户。",
          "在 macOS 或 Linux 上启用沙箱，处理陌生代码时使用普通模式，并为 Ollama 调大上下文。"
        ]
      },
      sources: {
        id: "sources",
        title: "来源",
        items: [
          "[Nanocoder 页面](https://docs.nanocollective.org/nanocoder) — 官方项目页。",
          "[GitHub README](https://github.com/Nano-Collective/nanocoder) — 服务商、安装与项目原则。",
          "[配置文档](https://github.com/Nano-Collective/nanocoder/blob/main/docs/configuration/index.md) — 沙箱行为。",
          "[开发模式](https://github.com/Nano-Collective/nanocoder/blob/main/docs/features/development-modes.md) — 审批模式。",
          "[tune 文档](https://github.com/Nano-Collective/nanocoder/blob/main/docs/features/tune.md) — 小模型的工具配置。",
          "[版本发布](https://github.com/Nano-Collective/nanocoder/releases) — 版本 v1.33.0 与日期。",
          "[隐私政策](https://nanocollective.org/privacy) — 网站数据处理。",
          "[v1.33.0 发布说明](https://github.com/Nano-Collective/nanocoder/releases/tag/v1.33.0) — 先读后改。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "延伸阅读",
        items: [
          "[OpenCode 介绍](/zh/power-local-llm/opencode-review) — 另一款开源终端智能体。",
          "[Aider 介绍](/zh/power-local-llm/aider-review) — 终端结对编程。",
          "[本地 AI 应用目录](/zh/directory) — 更多本地 AI 工具。"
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
    title: "مراجعة Nanocoder: القراءة قبل التعديل مع الذكاء المحلي",
    seoTitle: "مراجعة Nanocoder: القراءة قبل التعديل مع الذكاء المحلي",
    intro: "[Nanocoder](https://docs.nanocollective.org/nanocoder) وكيل برمجة للطرفية برخصة MIT من Nano Collective. أنت توفّر النموذج: محلياً عبر Ollama أو LM Studio أو llama.cpp، أو من مزود سحابي. تغطي هذه المراجعة الإعداد والنماذج المحلية والعزل والأوضاع وبدائل المقارنة.",
    metaDescription: "Nanocoder وكيل برمجة مجاني برخصة MIT في الطرفية، للنماذج المحلية أو السحابية. يمنع الإصدار 1.33.0 تعديل الأسطر غير المقروءة. الإعداد والأوضاع.",
    twitterDescription: "مراجعة Nanocoder: وكيل برمجة في الطرفية برخصة MIT للنماذج المحلية أو السحابية، مع حماية القراءة قبل التعديل في الإصدار 1.33.0.",
    audience: "المطوّرون الذين يريدون وكيلًا في الطرفية مع نموذج محلي ويحتاجون أولًا إلى معرفة الأمان والإعداد.",
    readTime: "5 دقائق للقراءة",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "nanocoder review",
    targetKeywords: [
      "مراجعة nanocoder",
      "nanocoder ollama",
      "nanocoder sandbox",
      "تثبيت nanocoder",
      "nanocollective nanocoder"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**لا يسمح Nanocoder 1.33.0 للوكيل إلا بتعديل الأسطر التي قرأها، وتقول ملاحظات الإصدار إن ذلك يمنع النماذج المحلية الصغيرة من إجراء تعديلات مدمّرة مبنية على التخمين.** وهو وكيل برمجة مجاني في الطرفية برخصة MIT للنماذج المحلية أو السحابية؛ تُنفَّذ أوامر shell بكامل صلاحيات حسابك ما لم تفعّل العزل (sandbox) الذي لا يدعم Windows.",
    quickAnswerTop: {
      ar: {
        question: "هل يعمل Nanocoder مع النماذج المحلية؟",
        answer: "نعم. يذكر التوثيق Ollama وllama.cpp وLM Studio وMLX Server وvLLM وLocalAI وخوادم محلية أخرى إلى جانب المزودين السحابيين. وتضيف [ملاحظات الإصدار 1.33.0](https://github.com/Nano-Collective/nanocoder/releases/tag/v1.33.0) حماية تمنع تعديل أسطر لم يقرأها الوكيل، وهي موجّهة للنماذج المحلية الصغيرة.",
        bullets: [
          "رخصة MIT؛ يُثبَّت عبر npm ‏(Node.js 22.19 أو أحدث) أو Homebrew أو Nix.",
          "أحدث إصدار: [v1.33.0](https://github.com/Nano-Collective/nanocoder/releases/tag/v1.33.0) نُشر في 29 ديسمبر 2026.",
          "يتضمن المشروع إضافة لـ VS Code."
        ],
        updatedDate: "2026-12-25"
      }
    },
    toc: [
      {
        label: "إجابة سريعة",
        anchor: "quick-answer"
      },
      {
        label: "قبل تثبيت Nanocoder",
        anchor: "before-you-install"
      },
      {
        label: "الحصول على Nanocoder",
        anchor: "get-it"
      },
      {
        label: "نظرة سريعة",
        anchor: "at-a-glance"
      },
      {
        label: "ماذا يفعل Nanocoder",
        anchor: "what-is"
      },
      {
        label: "كيفية إعداد Nanocoder",
        anchor: "setup"
      },
      {
        label: "النماذج والاستخدام المحلي",
        anchor: "models-and-local-use"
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
        label: "الحكم",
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
            text: "Nanocoder وكيل برمجة مفتوح المصدر للطرفية يعمل مع نماذج محلية أو سحابية."
          },
          {
            type: "plain-terms",
            text: "تشغّله في مجلد المشروع وتختار نموذجًا وتصف المهمة. يقرأ الملفات ويعدّلها وينفّذ الأوامر؛ والوضع الذي تختاره يحدّد متى يسأل أولًا."
          }
        ],
        items: [
          "مجاني وبرخصة MIT، من تطوير Nano Collective.",
          "نماذج محلية عبر Ollama وllama.cpp وLM Studio وغيرها، أو مزوّدون سحابيون.",
          "خمسة أوضاع، من الموافقة على كل تغيير إلى وضع yolo بلا أي سؤال.",
          "عزل أوامر الطرفية معطّل افتراضيًا وغير متاح على Windows.",
          "القراءة قبل التعديل: منذ 1.33.0 لا يغيّر الوكيل إلا أسطراً قرأها."
        ],
        callouts: [
          {
            type: "note",
            text: "لم يختبر PromptQuorum الأداة عملياً. بالاستناد إلى الموقع والمستودع والتوثيق كما قرئت في 1 يناير 2027."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "قبل تثبيت Nanocoder",
        content: "**حدّد مقدار الحرية التي تمنحها للوكيل قبل أول مهمة.**",
        items: [
          "العزل: يقول [توثيق الإعدادات](https://github.com/Nano-Collective/nanocoder/blob/main/docs/configuration/index.md) إن أوامر الطرفية تعمل بكامل صلاحياتك ما لم يكن nanocoder.sandbox بقيمة true. وحتى عندها يستطيع الأمر قراءة بقية ملفاتك، ولا يُدعم Windows.",
          "الأوضاع: يقول [توثيق الأوضاع](https://github.com/Nano-Collective/nanocoder/blob/main/docs/features/development-modes.md) إن وضع yolo ينفّذ كل أداة دون سؤال، ووضع run غير التفاعلي يستخدم auto-accept افتراضيًا.",
          "النماذج المحلية الصغيرة: يقول [توثيق tune](https://github.com/Nano-Collective/nanocoder/blob/main/docs/features/tune.md) إن الملف التلقائي يقلّص الأدوات للنماذج حتى 15 مليار معامل ويخفي أدوات MCP فيها.",
          "Ollama: تحذّر [صفحة الإعداد](https://github.com/Nano-Collective/nanocoder/blob/main/docs/configuration/providers/ollama.md) من أن نافذة السياق الافتراضية في Ollama صغيرة جدًا لعمل الوكيل وتشرح توسيعها.",
          "البيانات: مع مزوّد سحابي تذهب طلباتك وسياق الشيفرة إليه."
        ]
      },
      getIt: {
        id: "get-it",
        title: "الحصول على Nanocoder",
        content: [
          "**ثبّت Nanocoder بأمر واحد ثم شغّل nanocoder في مجلد مشروعك.** الأمر هو npm install -g @nanocollective/nanocoder؛ ويعمل Homebrew على macOS وLinux، كما يوثّق المشروع استخدام Nix flakes."
        ],
        columns: [
          "العنصر",
          "الرابط"
        ],
        rows: [
          {
            "العنصر": "الموقع الرسمي",
            "الرابط": "[الموقع الرسمي](https://docs.nanocollective.org/nanocoder)"
          },
          {
            "العنصر": "التوثيق",
            "الرابط": "[التوثيق](https://docs.nanocollective.org/nanocoder/docs)"
          },
          {
            "العنصر": "الشيفرة المصدرية",
            "الرابط": "[الشيفرة المصدرية](https://github.com/Nano-Collective/nanocoder)"
          },
          {
            "العنصر": "الإصدارات",
            "الرابط": "[الإصدارات](https://github.com/Nano-Collective/nanocoder/releases)"
          },
          {
            "العنصر": "الرخصة",
            "الرابط": "[الرخصة](https://github.com/Nano-Collective/nanocoder/blob/main/LICENSE)"
          }
        ],
        note: "تتطلب حزمة npm إصدار Node.js 22.19 أو أحدث. لا يُذكر متطلب ذاكرة للأداة نفسها؛ فهو يعتمد على النموذج."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "نظرة سريعة",
        columns: [
          "الخاصية",
          "Nanocoder"
        ],
        rows: [
          {
            "الخاصية": "الإصدار",
            Nanocoder: "v1.33.0"
          },
          {
            "الخاصية": "آخر تحديث",
            Nanocoder: "29 ديسمبر 2026 (إصدار v1.33.0)"
          },
          {
            "الخاصية": "الرخصة",
            Nanocoder: "MIT"
          },
          {
            "الخاصية": "المنصات",
            Nanocoder: "macOS وLinux وWindows"
          },
          {
            "الخاصية": "السعر",
            Nanocoder: "مجاني؛ تكلفة النموذج بحسب المزوّد"
          },
          {
            "الخاصية": "المطوّر",
            Nanocoder: "Nano Collective"
          }
        ]
      },
      whatIs: {
        id: "what-is",
        title: "ماذا يفعل Nanocoder",
        content: [
          "**يقرأ Nanocoder الملفات ويعدّلها وينفّذ الأوامر من الطرفية.** يذكر التوثيق وضعَي المراجعة plan وarchitect ونقاط الاستعادة والوكلاء الفرعيين والأوامر والأدوات المخصصة والخطافات ودعم MCP وأمر مراجعة الشيفرة.",
          "تضيف إضافة VS Code محادثة جانبية مع معاينة للفروقات وتشغّل الوكيل نيابةً عنك."
        ]
      },
      setup: {
        id: "setup",
        title: "كيفية إعداد Nanocoder",
        content: [
          "**يتبع الترتيب توثيق التثبيت والإعداد.**"
        ],
        numberedItems: [
          "ثبّت Node.js 22.19 أو أحدث ثم نفّذ `npm install -g @nanocollective/nanocoder`. كما توثّق طريقتا Homebrew وNix.",
          "شغّل `nanocoder` داخل مجلد مشروعك.",
          "طبّق مزوداً محلياً أو سحابياً تم اكتشافه، أو نفّذ `/settings providers`.",
          "مع Ollama وسّع نافذة السياق، مثلاً `OLLAMA_CONTEXT_LENGTH=32768 ollama serve` ([صفحة Ollama](https://github.com/Nano-Collective/nanocoder/blob/main/docs/configuration/providers/ollama.md)).",
          "على macOS أو Linux اضبط `nanocoder.sandbox` على `true` في `agents.config.json`؛ ويحتاج Linux إلى `bwrap` ([توثيق الإعداد](https://github.com/Nano-Collective/nanocoder/blob/main/docs/configuration/index.md)).",
          "ابقَ في وضع normal مع الشيفرة غير المألوفة؛ يغيّر Shift+Tab الوضع."
        ]
      },
      details: {
        id: "models-and-local-use",
        title: "النماذج والاستخدام المحلي",
        content: [
          "**Nanocoder أداة هجينة: أنت تختار المزوّد.** تقول الجهة المطوّرة إن شيفرتك لا تغادر جهازك ما لم ترسلها إلى واجهة برمجية اخترتها."
        ],
        columns: [
          "العنصر",
          "ما يقوله المشروع"
        ],
        rows: [
          {
            "العنصر": "المزوّدون المحليون",
            "ما يقوله المشروع": "Ollama وllama.cpp وLM Studio وMLX Server وvLLM وLocalAI وllama-swap وRapid-MLX وAtomic Chat"
          },
          {
            "العنصر": "المزوّدون السحابيون",
            "ما يقوله المشروع": "OpenRouter وAnthropic وGoogle وOpenAI وMistral وGroq وغيرهم"
          },
          {
            "العنصر": "الأوضاع",
            "ما يقوله المشروع": "Normal وauto-accept وyolo وplan وarchitect"
          },
          {
            "العنصر": "التوسعة",
            "ما يقوله المشروع": "خوادم MCP وأدوات مخصصة ومهارات وخطافات وVS Code"
          },
          {
            "العنصر": "تكلفة الأداة",
            "ما يقوله المشروع": "لا توجد خطط مدفوعة بحسب README"
          }
        ]
      },
      usage: {
        id: "usage-examples",
        title: "أمثلة على الاستخدام",
        items: [
          "**التخطيط أولاً.** `nanocoder --mode plan run \"audit the auth module\"` يخطط دون كتابة.",
          "**مراجعة فرع.** `nanocoder review main` يفحص الفروق ويتطلب طرفية تفاعلية.",
          "**اختيار نموذج محلي عند التشغيل.** `nanocoder --provider ollama --model llama3.1`.",
          "**التراجع بأمان.** يحفظ `/checkpoint create` لقطات للملفات ويستعيدها `/checkpoint load`."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        items: [
          "**الإبقاء على سياق Ollama الافتراضي.** تقول [صفحة Ollama](https://github.com/Nano-Collective/nanocoder/blob/main/docs/configuration/providers/ollama.md) إنه أصغر من حاجة الوكيل.",
          "**كتابة `\"true\"` كنص.** يجب أن يكون إعداد العزل القيمة المنطقية `true` وإلا بقي معطلاً ([التوثيق](https://github.com/Nano-Collective/nanocoder/blob/main/docs/configuration/index.md)).",
          "**تنفيذ `git commit` عبر bash المعزول.** المجلد `.git` للقراءة فقط هناك؛ استخدم أدوات git.",
          "**توقع أن يسأل وضع `run` أولاً.** [وضعه الافتراضي auto-accept](https://github.com/Nano-Collective/nanocoder/blob/main/docs/features/development-modes.md).",
          "**افتقاد أدوات MCP مع نموذج صغير.** يخفيها الملف التلقائي للنماذج حتى 15B."
        ]
      },
      privacy: {
        id: "privacy",
        title: "الخصوصية والقيود",
        content: [
          "**يقول المشروع إنه لا يرسل طلباتك ضمن أي قياس عن بُعد.**"
        ],
        items: [
          "تغطي [سياسة الخصوصية](https://nanocollective.org/privacy) الموقع فقط لا التطبيق.",
          "بحسب توثيق العزل، لا تخضع الأدوات المخصصة وخوادم MCP للعزل.",
          "تُرفض بعض الأوامر المدمّرة في كل الأوضاع، لكن التوثيق يقول إن ذلك ليس حدًّا أمنيًا.",
          "وفق README، يطوّره تجمّع مجتمعي وليس شركة."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Nanocoder مقارنةً بالبدائل",
        content: [
          "وكلاء البرمجة عبر الطرفية التالية مدرجة أيضًا في الدليل."
        ],
        columns: [
          "الأداة",
          "اختره عندما",
          "السعر"
        ],
        rows: [
          {
            "الأداة": "Nanocoder",
            "اختره عندما": "تريد وكيلًا للطرفية من تطوير المجتمع مع لوحة في VS Code",
            "السعر": "مجاني؛ MIT"
          },
          {
            "الأداة": "[OpenCode](/ar/power-local-llm/opencode-review)",
            "اختره عندما": "تريد وكيلًا للطرفية مع أكثر من 75 مزوّدًا",
            "السعر": "النواة مجانية؛ نماذج مستضافة مدفوعة؛ MIT"
          },
          {
            "الأداة": "[Aider](/ar/power-local-llm/aider-review)",
            "اختره عندما": "تريد برمجة ثنائية في الطرفية مع فروقات git",
            "السعر": "مجاني؛ Apache 2.0"
          },
          {
            "الأداة": "[Crush](/ar/power-local-llm/crush-review)",
            "اختره عندما": "تريد وكيلًا مصقولًا وتقبل رخصة المصدر المتاح",
            "السعر": "مجاني؛ FSL-1.1-MIT"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل Nanocoder مجاني؟",
            a: "نعم، الأداة برخصة MIT دون خطط مدفوعة. يحاسبك المزوّد السحابي على استخدام النماذج."
          },
          {
            q: "هل يعمل Nanocoder دون اتصال؟",
            a: "مع نموذج محلي تبقى استدعاءات النموذج على جهازك؛ أما البحث وجلب الصفحات فيستخدمان الشبكة."
          },
          {
            q: "هل Nanocoder آمن؟",
            a: "يستطيع تنفيذ أوامر باسمك. يقلّل العزل والوضع العادي الخطر ولا يزيلانه؛ وهذه ليست استشارة أمنية."
          },
          {
            q: "ما الفرق بين Nanocoder وOpenCode؟",
            a: "كلاهما وكيل طرفية برخصة MIT. اختر Nanocoder لوكيل مجتمعي مع شريط جانبي في VS Code وحماية القراءة قبل التعديل، واختر OpenCode لوكيل يركز على الطرفية مع أكثر من 75 مزود نماذج."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الحكم",
        content: [
          "يناسب Nanocoder المطوّرين الذين يريدون وكيلًا مفتوح المصدر للطرفية مع نماذج محلية ولوحة في VS Code.",
          "فعّل العزل على macOS أو Linux، واستخدم الوضع العادي مع الشيفرة غير المألوفة، ووسّع السياق في Ollama."
        ]
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[صفحة Nanocoder](https://docs.nanocollective.org/nanocoder) — صفحة المشروع الرسمية.",
          "[ملف README على GitHub](https://github.com/Nano-Collective/nanocoder) — المزوّدون والتثبيت والمبادئ.",
          "[توثيق الإعدادات](https://github.com/Nano-Collective/nanocoder/blob/main/docs/configuration/index.md) — سلوك العزل.",
          "[أوضاع التطوير](https://github.com/Nano-Collective/nanocoder/blob/main/docs/features/development-modes.md) — أوضاع الموافقة.",
          "[توثيق tune](https://github.com/Nano-Collective/nanocoder/blob/main/docs/features/tune.md) — ملفات الأدوات للنماذج الصغيرة.",
          "[الإصدارات](https://github.com/Nano-Collective/nanocoder/releases) — الإصدار v1.33.0 وتاريخه.",
          "[سياسة الخصوصية](https://nanocollective.org/privacy) — بيانات الموقع.",
          "[ملاحظات الإصدار v1.33.0](https://github.com/Nano-Collective/nanocoder/releases/tag/v1.33.0) — القراءة قبل التعديل."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[مراجعة OpenCode](/ar/power-local-llm/opencode-review) — وكيل آخر مفتوح المصدر للطرفية.",
          "[مراجعة Aider](/ar/power-local-llm/aider-review) — برمجة ثنائية في الطرفية.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — مزيد من أدوات الذكاء الاصطناعي المحلي."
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
    title: "Nanocoder 리뷰: 읽은 줄만 고치는 로컬 AI 코딩",
    seoTitle: "Nanocoder 리뷰: 읽은 줄만 고치는 로컬 AI 코딩",
    intro: "[Nanocoder](https://docs.nanocollective.org/nanocoder)는 Nano Collective가 만드는 MIT 라이선스 터미널 코딩 에이전트입니다. 모델은 직접 준비합니다. Ollama, LM Studio, llama.cpp의 로컬 모델이나 클라우드 제공업체를 쓸 수 있습니다. 이 리뷰는 설치, 로컬 모델, 샌드박스와 모드, 비교 대상을 다룹니다.",
    metaDescription: "Nanocoder는 로컬·클라우드 모델을 쓰는 MIT 라이선스 무료 터미널 코딩 에이전트입니다. 1.33.0은 읽지 않은 줄의 수정을 막습니다. 설치, 샌드박스, 모드 안내.",
    twitterDescription: "Nanocoder 리뷰: 로컬·클라우드 모델용 MIT 터미널 코딩 에이전트. 1.33.0부터 읽은 뒤에만 수정하는 보호 기능이 추가되었습니다.",
    audience: "로컬 모델로 터미널 에이전트를 쓰려 하며 보안과 설치 정보를 먼저 확인하려는 개발자.",
    readTime: "5분 읽기",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "nanocoder review",
    targetKeywords: [
      "nanocoder 리뷰",
      "nanocoder ollama",
      "nanocoder 샌드박스",
      "nanocoder 설치",
      "nanocollective nanocoder"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Nanocoder 1.33.0은 에이전트가 읽은 줄만 수정할 수 있게 하며, 릴리스 노트에 따르면 작은 로컬 모델이 추측으로 파괴적인 수정을 하는 것을 막습니다.** 로컬이나 클라우드 모델로 쓰는 MIT 라이선스의 무료 터미널 코딩 에이전트입니다. 샌드박스를 켜지 않으면 셸 명령은 사용자 권한 전체로 실행되며, 샌드박스는 Windows를 지원하지 않습니다.",
    quickAnswerTop: {
      ko: {
        question: "Nanocoder는 로컬 모델을 지원하나요?",
        answer: "예. 문서에는 Ollama, llama.cpp, LM Studio, MLX Server, vLLM, LocalAI 등 로컬 서버와 클라우드 제공업체가 나와 있습니다. [1.33.0 릴리스 노트](https://github.com/Nano-Collective/nanocoder/releases/tag/v1.33.0)는 읽지 않은 줄의 수정을 막는 보호 기능을 추가했으며, 작은 로컬 모델을 겨냥합니다.",
        bullets: [
          "MIT 라이선스. npm(Node.js 22.19 이상), Homebrew, Nix로 설치합니다.",
          "최신 버전은 [v1.33.0](https://github.com/Nano-Collective/nanocoder/releases/tag/v1.33.0), 2026년 12월 29일 공개.",
          "프로젝트에는 VS Code 확장이 포함됩니다."
        ],
        updatedDate: "2026-12-25"
      }
    },
    toc: [
      {
        label: "빠른 답변",
        anchor: "quick-answer"
      },
      {
        label: "Nanocoder 설치 전에",
        anchor: "before-you-install"
      },
      {
        label: "Nanocoder 받기",
        anchor: "get-it"
      },
      {
        label: "한눈에 보기",
        anchor: "at-a-glance"
      },
      {
        label: "Nanocoder의 기능",
        anchor: "what-is"
      },
      {
        label: "Nanocoder 설치 방법",
        anchor: "setup"
      },
      {
        label: "모델과 로컬 사용",
        anchor: "models-and-local-use"
      },
      {
        label: "사용 예시",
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
        label: "FAQ",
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
            text: "Nanocoder는 로컬 또는 클라우드 모델과 작동하는 오픈소스 터미널 코딩 에이전트입니다."
          },
          {
            type: "plain-terms",
            text: "프로젝트 폴더에서 실행해 모델을 고르고 작업을 설명합니다. 파일을 읽고 고치며 명령을 실행하고, 언제 먼저 물을지는 모드가 정합니다."
          }
        ],
        items: [
          "무료이며 MIT 라이선스, Nano Collective가 개발합니다.",
          "Ollama, llama.cpp, LM Studio 등의 로컬 모델이나 클라우드 제공업체.",
          "모든 변경마다 승인하는 모드부터 확인 없는 yolo 모드까지 다섯 가지.",
          "셸 샌드박스는 기본적으로 꺼져 있고 Windows에서는 쓸 수 없습니다.",
          "읽고 나서 수정: 1.33.0부터 에이전트는 읽은 줄만 바꿀 수 있습니다."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum은 직접 시험하지 않았습니다. 2027년 1월 1일에 읽은 웹사이트, 저장소, 문서를 바탕으로 합니다."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Nanocoder 설치 전에",
        content: "**첫 작업 전에 에이전트에 얼마나 맡길지 정하세요.**",
        items: [
          "샌드박스: [설정 문서](https://github.com/Nano-Collective/nanocoder/blob/main/docs/configuration/index.md)에 따르면 nanocoder.sandbox를 true로 하지 않으면 셸 명령이 사용자 권한 전체로 실행됩니다. 켜도 다른 파일은 읽을 수 있고 Windows는 지원하지 않습니다.",
          "모드: [모드 문서](https://github.com/Nano-Collective/nanocoder/blob/main/docs/features/development-modes.md)에 따르면 yolo 모드는 모든 도구를 확인 없이 실행하며, 비대화형 run 모드의 기본값은 auto-accept입니다.",
          "작은 로컬 모델: [tune 문서](https://github.com/Nano-Collective/nanocoder/blob/main/docs/features/tune.md)에 따르면 자동 프로필은 150억 파라미터 이하 모델의 도구를 줄이고 MCP 도구를 숨깁니다.",
          "Ollama: [설정 페이지](https://github.com/Nano-Collective/nanocoder/blob/main/docs/configuration/providers/ollama.md)는 Ollama 기본 컨텍스트 창이 에이전트 작업에 너무 작다고 경고하고 늘리는 법을 안내합니다.",
          "데이터: 클라우드 제공업체를 쓰면 요청과 코드 맥락이 그 업체로 전달됩니다."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Nanocoder 받기",
        content: [
          "**명령 한 줄로 설치한 뒤 프로젝트 폴더에서 nanocoder를 실행합니다.** 명령은 npm install -g @nanocollective/nanocoder입니다. Homebrew는 macOS와 Linux에서 쓸 수 있고 Nix flakes도 안내합니다."
        ],
        columns: [
          "항목",
          "링크"
        ],
        rows: [
          {
            "항목": "웹사이트",
            "링크": "[웹사이트](https://docs.nanocollective.org/nanocoder)"
          },
          {
            "항목": "문서",
            "링크": "[문서](https://docs.nanocollective.org/nanocoder/docs)"
          },
          {
            "항목": "소스 코드",
            "링크": "[소스 코드](https://github.com/Nano-Collective/nanocoder)"
          },
          {
            "항목": "릴리스",
            "링크": "[릴리스](https://github.com/Nano-Collective/nanocoder/releases)"
          },
          {
            "항목": "라이선스",
            "링크": "[라이선스](https://github.com/Nano-Collective/nanocoder/blob/main/LICENSE)"
          }
        ],
        note: "npm 패키지는 Node.js 22.19 이상이 필요합니다. 도구 자체의 메모리 요구 사항은 없으며 실행하는 모델에 따라 다릅니다."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "한눈에 보기",
        columns: [
          "속성",
          "Nanocoder"
        ],
        rows: [
          {
            "속성": "버전",
            Nanocoder: "v1.33.0"
          },
          {
            "속성": "마지막 업데이트",
            Nanocoder: "2026년 12월 29일 (v1.33.0 릴리스)"
          },
          {
            "속성": "라이선스",
            Nanocoder: "MIT"
          },
          {
            "속성": "플랫폼",
            Nanocoder: "macOS, Linux, Windows"
          },
          {
            "속성": "가격",
            Nanocoder: "무료. 모델 비용은 제공업체에 따름"
          },
          {
            "속성": "개발사",
            Nanocoder: "Nano Collective"
          }
        ]
      },
      whatIs: {
        id: "what-is",
        title: "Nanocoder의 기능",
        content: [
          "**Nanocoder는 터미널에서 파일을 읽고 고치며 명령을 실행합니다.** 문서에는 plan·architect 검토 모드, 체크포인트, 하위 에이전트, 사용자 명령과 도구, 훅, MCP 지원, 코드 리뷰 명령이 있습니다.",
          "VS Code 확장은 diff 미리보기가 있는 사이드바 채팅을 더하고 에이전트를 대신 실행합니다."
        ]
      },
      setup: {
        id: "setup",
        title: "Nanocoder 설치 방법",
        content: [
          "**순서는 설치 및 설정 문서를 따릅니다.**"
        ],
        numberedItems: [
          "Node.js 22.19 이상을 설치한 뒤 `npm install -g @nanocollective/nanocoder`를 실행합니다. Homebrew와 Nix 방법도 문서에 있습니다.",
          "프로젝트 폴더에서 `nanocoder`를 실행합니다.",
          "감지된 로컬 또는 클라우드 제공업체를 적용하거나 `/settings providers`를 실행합니다.",
          "Ollama는 컨텍스트 길이를 늘리십시오. 예: `OLLAMA_CONTEXT_LENGTH=32768 ollama serve` ([Ollama 페이지](https://github.com/Nano-Collective/nanocoder/blob/main/docs/configuration/providers/ollama.md)).",
          "macOS나 Linux에서는 `agents.config.json`의 `nanocoder.sandbox`를 `true`로 설정합니다. Linux에는 `bwrap`이 필요합니다([설정 문서](https://github.com/Nano-Collective/nanocoder/blob/main/docs/configuration/index.md)).",
          "낯선 코드에서는 normal 모드를 유지하십시오. Shift+Tab으로 모드를 바꿉니다."
        ]
      },
      details: {
        id: "models-and-local-use",
        title: "모델과 로컬 사용",
        content: [
          "**Nanocoder는 하이브리드 도구로, 제공업체는 사용자가 고릅니다.** 개발 측은 선택한 API로 보내지 않는 한 코드가 기기를 벗어나지 않는다고 밝힙니다."
        ],
        columns: [
          "항목",
          "프로젝트 설명"
        ],
        rows: [
          {
            "항목": "로컬 제공업체",
            "프로젝트 설명": "Ollama, llama.cpp, LM Studio, MLX Server, vLLM, LocalAI, llama-swap, Rapid-MLX, Atomic Chat"
          },
          {
            "항목": "클라우드 제공업체",
            "프로젝트 설명": "OpenRouter, Anthropic, Google, OpenAI, Mistral, Groq 등"
          },
          {
            "항목": "모드",
            "프로젝트 설명": "Normal, auto-accept, yolo, plan, architect"
          },
          {
            "항목": "확장",
            "프로젝트 설명": "MCP 서버, 사용자 도구, 스킬, 훅, VS Code"
          },
          {
            "항목": "도구 비용",
            "프로젝트 설명": "README에 따르면 유료 등급 없음"
          }
        ]
      },
      usage: {
        id: "usage-examples",
        title: "사용 예시",
        items: [
          "**먼저 계획.** `nanocoder --mode plan run \"audit the auth module\"`은 쓰지 않고 계획만 합니다.",
          "**브랜치 검토.** `nanocoder review main`은 diff를 검사하며 대화형 터미널이 필요합니다.",
          "**시작 시 로컬 모델 지정.** `nanocoder --provider ollama --model llama3.1`.",
          "**안전하게 되돌리기.** `/checkpoint create`로 파일을 저장하고 `/checkpoint load`로 복원합니다."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "흔한 실수",
        items: [
          "**Ollama 기본 컨텍스트 유지.** [Ollama 페이지](https://github.com/Nano-Collective/nanocoder/blob/main/docs/configuration/providers/ollama.md)는 에이전트 작업에 너무 작다고 합니다.",
          "**`\"true\"`를 문자열로 쓰기.** 샌드박스 설정은 불리언 `true`여야 하며 아니면 꺼진 상태입니다([문서](https://github.com/Nano-Collective/nanocoder/blob/main/docs/configuration/index.md)).",
          "**샌드박스 bash에서 `git commit` 실행.** 그곳에서 `.git`은 읽기 전용이므로 git 도구를 쓰십시오.",
          "**`run` 모드가 먼저 물어볼 것으로 기대.** [기본값은 auto-accept](https://github.com/Nano-Collective/nanocoder/blob/main/docs/features/development-modes.md)입니다.",
          "**작은 모델에서 MCP 도구가 안 보임.** 15B 이하 자동 프로필은 이를 숨깁니다."
        ]
      },
      privacy: {
        id: "privacy",
        title: "개인정보와 한계",
        content: [
          "**프로젝트는 요청 내용을 원격 측정으로 보내지 않는다고 밝힙니다.**"
        ],
        items: [
          "[개인정보 처리방침](https://nanocollective.org/privacy)은 앱이 아니라 웹사이트만 다룹니다.",
          "샌드박스 문서에 따르면 사용자 도구와 MCP 서버는 격리되지 않습니다.",
          "일부 파괴적 명령은 모든 모드에서 거부되지만 문서는 보안 경계가 아니라고 설명합니다.",
          "README에 따르면 회사가 아닌 커뮤니티 단체가 개발합니다."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Nanocoder와 대안 비교",
        content: [
          "다음 터미널 코딩 에이전트도 디렉터리에 있습니다."
        ],
        columns: [
          "도구",
          "이럴 때 선택",
          "가격"
        ],
        rows: [
          {
            "도구": "Nanocoder",
            "이럴 때 선택": "VS Code 사이드바가 있는 커뮤니티 터미널 에이전트를 원할 때",
            "가격": "무료, MIT"
          },
          {
            "도구": "[OpenCode](/ko/power-local-llm/opencode-review)",
            "이럴 때 선택": "75개 이상 제공업체를 지원하는 터미널 에이전트를 원할 때",
            "가격": "코어 무료, 호스팅 모델 유료, MIT"
          },
          {
            "도구": "[Aider](/ko/power-local-llm/aider-review)",
            "이럴 때 선택": "git diff와 함께 쓰는 터미널 페어 프로그래밍을 원할 때",
            "가격": "무료, Apache 2.0"
          },
          {
            "도구": "[Crush](/ko/power-local-llm/crush-review)",
            "이럴 때 선택": "완성도 높은 에이전트를 원하고 소스 공개형 라이선스를 받아들일 때",
            "가격": "무료, FSL-1.1-MIT"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "Nanocoder는 무료인가요?",
            a: "네. MIT 라이선스이고 유료 등급이 없습니다. 클라우드 제공업체는 모델 사용료를 청구합니다."
          },
          {
            q: "오프라인에서 작동하나요?",
            a: "로컬 모델을 쓰면 모델 호출은 기기 안에서 끝나며, 웹 검색과 가져오기는 네트워크를 씁니다."
          },
          {
            q: "Nanocoder는 안전한가요?",
            a: "사용자 권한으로 명령을 실행할 수 있습니다. 샌드박스와 일반 모드는 위험을 줄일 뿐 없애지 않으며, 이 글은 보안 자문이 아닙니다."
          },
          {
            q: "Nanocoder와 OpenCode는 무엇이 다릅니까?",
            a: "둘 다 MIT 라이선스의 터미널 에이전트입니다. VS Code 사이드바와 읽고 나서 수정하는 보호를 갖춘 커뮤니티 도구를 원하면 Nanocoder, 75곳이 넘는 모델 제공업체를 지원하는 터미널 중심 도구를 원하면 OpenCode입니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "총평",
        content: [
          "Nanocoder는 로컬 모델과 VS Code 사이드바를 갖춘 오픈소스 터미널 에이전트를 원하는 개발자에게 맞습니다.",
          "macOS나 Linux에서는 샌드박스를 켜고, 낯선 코드에는 일반 모드를 쓰며, Ollama의 컨텍스트를 늘리세요."
        ]
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[Nanocoder 페이지](https://docs.nanocollective.org/nanocoder) — 공식 프로젝트 페이지.",
          "[GitHub README](https://github.com/Nano-Collective/nanocoder) — 제공업체, 설치, 원칙.",
          "[설정 문서](https://github.com/Nano-Collective/nanocoder/blob/main/docs/configuration/index.md) — 샌드박스 동작.",
          "[개발 모드](https://github.com/Nano-Collective/nanocoder/blob/main/docs/features/development-modes.md) — 승인 모드.",
          "[tune 문서](https://github.com/Nano-Collective/nanocoder/blob/main/docs/features/tune.md) — 작은 모델용 도구 프로필.",
          "[릴리스](https://github.com/Nano-Collective/nanocoder/releases) — v1.33.0 버전과 날짜.",
          "[개인정보 처리방침](https://nanocollective.org/privacy) — 웹사이트 데이터.",
          "[v1.33.0 릴리스 노트](https://github.com/Nano-Collective/nanocoder/releases/tag/v1.33.0) — 읽은 뒤 수정."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "관련 글",
        items: [
          "[OpenCode 리뷰](/ko/power-local-llm/opencode-review) — 다른 오픈소스 터미널 에이전트.",
          "[Aider 리뷰](/ko/power-local-llm/aider-review) — 터미널 페어 프로그래밍.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  }
}
