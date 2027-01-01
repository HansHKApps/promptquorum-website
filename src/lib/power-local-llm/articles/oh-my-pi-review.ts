// Oh My Pi (omp) Review
// Slug: oh-my-pi-review
// Companion to: opencode-review, aider-review
// Sources (read 2026-12-25, no hands-on testing): omp.sh and omp.sh/docs (approvals, privacy, providers, install), README, releases, Stencil Labs terms and privacy policy.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  "en": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Coding Assistants",
    "originalSource": "https://omp.sh",
    "nugget": {
      "angle": "free terminal coding agent that runs on local models through Ollama, llama.cpp or LM Studio",
      "fact": "Oh My Pi is a free terminal coding agent that can run on local models through Ollama, llama.cpp or LM Studio.",
      "sourceUrl": "https://omp.sh/docs/providers",
      "readDate": "2027-01-01"
    },
    "title": "Oh My Pi Review: Free Terminal Coding Agent, Local Models",
    "seoTitle": "Oh My Pi Review: Free Terminal Coding Agent, Local Models",
    "intro": "Oh My Pi, run with the `omp` command, is an MIT-licensed terminal coding agent published by Stencil Labs. It is a fork of Pi by Mario Zechner and a different product from Pi. The latest release is 19.9.1, dated 30 December 2026.",
    "metaDescription": "Oh My Pi (omp) is a free terminal coding agent that runs on local models through Ollama, llama.cpp or LM Studio. Approval modes and setup.",
    "twitterDescription": "Oh My Pi (omp) is a free terminal coding agent that runs on local models through Ollama, llama.cpp or LM Studio. Approval modes and setup.",
    "audience": "Developers choosing a terminal coding agent for local or cloud models who want to know what it may do without asking.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "oh my pi",
    "targetKeywords": [
      "oh my pi",
      "omp coding agent",
      "oh-my-pi ollama",
      "omp.sh",
      "oh my pi approval mode",
      "local ai coding agent"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Oh My Pi is a free terminal coding agent that can run on local models through Ollama, llama.cpp or LM Studio.** **You choose what runs without asking: the default approval mode, `yolo`, approves file edits and commands, and `write` or `always-ask` adds prompts.**",
    "quickAnswerTop": {
      "en": {
        "question": "Does Oh My Pi ask before it runs a command?",
        "answer": "Not by default, according to the approval documentation. Set `tools.approvalMode` to `always-ask` or `write` to get prompts before commands run.",
        "bullets": [
          "The docs list `yolo` as the default; it approves read, write and exec tools.",
          "Specific deny or prompt rules and restricted folders still apply.",
          "Ollama, llama.cpp and LM Studio are found automatically on their default addresses."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "Quick Answer",
        "anchor": "quick-answer"
      },
      {
        "label": "Before You Install Oh My Pi",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is Oh My Pi?",
        "anchor": "what-is"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "Getting Started: Setup Steps",
        "anchor": "setup"
      },
      {
        "label": "Features the Sources Describe",
        "anchor": "key-features"
      },
      {
        "label": "Local Model Support",
        "anchor": "local-models"
      },
      {
        "label": "Usage Examples",
        "anchor": "usage-examples"
      },
      {
        "label": "Common Mistakes",
        "anchor": "common-mistakes"
      },
      {
        "label": "Data Flow and Privacy",
        "anchor": "privacy"
      },
      {
        "label": "Who Should Use It",
        "anchor": "who-should-use"
      },
      {
        "label": "Points to Check Before Using",
        "anchor": "who-should-not-use"
      },
      {
        "label": "Competitors and Alternatives",
        "anchor": "vs-alternatives"
      },
      {
        "label": "Frequently Asked Questions",
        "anchor": "faq"
      },
      {
        "label": "Verdict",
        "anchor": "verdict"
      },
      {
        "label": "Sources",
        "anchor": "sources"
      },
      {
        "label": "Related Reading",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "tldr",
        "title": "TL;DR",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Oh My Pi is a terminal agent that reads your project, edits files and runs commands using a language model you choose."
          },
          {
            "type": "plain-terms",
            "text": "You describe a coding task in your terminal and the agent works on your files, using a model on your own computer or a cloud provider."
          }
        ],
        "items": [
          "Command: `omp`; fork of Pi, maintained in a separate repository.",
          "Platforms: macOS, Linux and Windows.",
          "Local models: Ollama, llama.cpp, LM Studio and Apple on-device models.",
          "Price: free and MIT; a cloud model provider bills its own usage.",
          "Maintenance: release 19.9.1 is dated 30 December 2026, and the repository received a push on 1 January 2027."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Based on the project website, documentation and repository, read on 25 December 2026. PromptQuorum has not run Oh My Pi, so output quality and speed are not assessed. Release data re-checked on 1 January 2027."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install Oh My Pi",
        "content": "**Choose an approval mode and decide which outbound features to switch off.**",
        "items": [
          "What a quick install does not show: per the [approval docs](https://omp.sh/docs/approvals), the default mode `yolo` approves shell commands and file writes without a prompt.",
          "Default connections: the [privacy page](https://omp.sh/docs/privacy) says startup update checks and model catalog downloads run unless you turn them off.",
          "Be careful: project settings, hooks, tools and MCP configuration load when you open a repository, according to the [README](https://github.com/can1357/oh-my-pi).",
          "Alternatives: [OpenCode](/power-local-llm/opencode-review) if you also want a desktop app, [Aider](/power-local-llm/aider-review) for git-centred pair programming, [Cline](/power-local-llm/cline-review) if you work in VS Code.",
          "What this page adds: the approval default, the outbound connections and the company terms in one place."
        ],
        "note": "Read on 25 December 2026."
      },
      "overview": {
        "id": "what-is",
        "title": "What Is Oh My Pi?",
        "content": [
          "**Oh My Pi is a coding agent with code execution, language server support, a debugger and subagents that work in isolated worktrees.** The project site lists more than 60 providers.",
          "It reads project files such as `AGENTS.md`, `CLAUDE.md` and `.claude/` folders, so a team can reuse instructions it already has."
        ]
      },
      "getIt": {
        "id": "get-it",
        "itemHeadings": true,
        "title": "Get It",
        "content": [
          "**It is installed from a terminal with a script or a package manager; releases carry binaries with a checksum file.**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "macOS, Linux",
            "How to get it": "`curl -fsSL https://omp.sh/install | sh` ([instructions](https://omp.sh/docs/install))"
          },
          {
            "Option": "Windows",
            "How to get it": "`irm https://omp.sh/install.ps1 | iex` in PowerShell"
          },
          {
            "Option": "Packages",
            "How to get it": "Homebrew, Bun, Nix or mise ([instructions](https://omp.sh/docs/install))"
          },
          {
            "Option": "Binaries",
            "How to get it": "[Release downloads](https://github.com/can1357/oh-my-pi/releases) with SHA-256 sums"
          },
          {
            "Option": "Price",
            "How to get it": "Free; model providers bill separately"
          },
          {
            "Option": "Website",
            "How to get it": "[omp.sh](https://omp.sh)"
          },
          {
            "Option": "Privacy",
            "How to get it": "[What leaves your machine](https://omp.sh/docs/privacy) and [Stencil privacy policy](https://stencil.so/legal/privacy)"
          },
          {
            "Option": "Source code",
            "How to get it": "[can1357/oh-my-pi](https://github.com/can1357/oh-my-pi)"
          }
        ],
        "note": "A terminal is required. Automatic installation of updates is off by default; the update check is on."
      },
      "setup": {
        "id": "setup",
        "title": "Getting Started: Setup Steps",
        "content": [
          "**The steps follow the [README](https://github.com/can1357/oh-my-pi#readme); you need a terminal on macOS, Linux or Windows.**"
        ],
        "numberedItems": [
          "macOS or Linux: run `curl -fsSL https://omp.sh/install | sh`, or use brew install can1357/tap/omp.",
          "Windows: run `irm https://omp.sh/install.ps1 | iex` in PowerShell.",
          "Bun users can run bun install -g @oh-my-pi/pi-coding-agent (bun 1.4.4 or later).",
          "Set an approval mode: put tools.approvalMode: write in ~/.omp/agent/config.yml or use /settings.",
          "Start a local engine or sign in with /login, run omp in your project and pick a model with /model."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Features the Sources Describe",
        "content": [
          "**These come from the README and documentation.**"
        ],
        "items": [
          "**Editing and execution.** File edits, a shell, and persistent Python and Bun sessions.",
          "**Code intelligence.** Language server and debugger support.",
          "**Subagents.** Parallel work in isolated worktrees.",
          "**Approval modes.** `always-ask`, `always-ask-cached`, `write` and `yolo`.",
          "**Computer use.** A helper that controls windows and input on your computer; the settings docs list it as off by default."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Local Model Support",
        "content": [
          "**omp works with Ollama, llama.cpp, LM Studio and Apple Foundation Models and discovers them without a login, per the docs.**",
          "The [README](https://github.com/can1357/oh-my-pi#readme) also lists vLLM and LiteLLM and shows how to add any OpenAI-compatible server in ~/.omp/agent/models.yml."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Usage Examples",
        "content": [
          "**Ways to run it that the README documents:**"
        ],
        "items": [
          "Interactive: run omp in a project folder and describe the task.",
          "One-shot: omp -p answers a single prompt and exits.",
          "Code review: /review gives a verdict with issues ranked P0 to P3.",
          "Inside an editor such as Zed, through the Agent Client Protocol."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "content": [
          "**From the [approval docs](https://omp.sh/docs/approvals) and the [README](https://github.com/can1357/oh-my-pi#readme):**"
        ],
        "items": [
          "Leaving the default yolo mode on for important code: switch to write or always-ask.",
          "Treating approvals as a sandbox: approved commands run with your account’s access.",
          "Opening a stranger’s repository directly: project settings, hooks and MCP configuration load. Use --cwd with --untrusted-project from a folder you control.",
          "Relying on --offline to block the network: the docs say it is not a firewall.",
          "On Alpine Linux, install libstdc++ and libgcc first."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**The [privacy page](https://omp.sh/docs/privacy) says requests go directly to the model provider you select, and that omp has no background usage analytics or crash reporting.** Session transcripts stay under `~/.omp`. With a local engine, prompts stay on the model server you point it at.",
          "Automatic bug reports ask for consent first, and session sharing is a manual command. The [Stencil privacy policy](https://stencil.so/legal/privacy) says content may be used to train models unless you opt out in account settings, and that input sent with your own API key goes directly to the provider."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "With a cloud provider your code goes to that provider under its terms. The `--offline` flag is not a firewall, per the docs."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Who Should Use It",
        "items": [
          "**Terminal users with a local model server** who want an agent with debugger and language server support.",
          "**Developers willing to set an approval mode** before using it on important code.",
          "**Teams with existing agent instruction files** that they want to reuse."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Points to Check Before Using",
        "items": [
          "**Approvals are not a sandbox.** The docs say an approved command runs with your account’s normal file and network access.",
          "**Hardware.** The memory you need depends on the local model you run, so check that model’s size first."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competitors and Alternatives",
        "columns": [
          "App",
          "Platforms",
          "Price / license",
          "Key difference"
        ],
        "rows": [
          {
            "App": "[OpenCode](/power-local-llm/opencode-review)",
            "Platforms": "macOS, Windows, Linux",
            "Price / license": "Free core / MIT",
            "Key difference": "Terminal agent with a desktop app and a paid model service"
          },
          {
            "App": "[Aider](/power-local-llm/aider-review)",
            "Platforms": "macOS, Windows, Linux",
            "Price / license": "Free / Apache 2.0",
            "Key difference": "Terminal pair programmer built around git commits"
          },
          {
            "App": "[Cline](/power-local-llm/cline-review)",
            "Platforms": "VS Code, JetBrains",
            "Price / license": "Free / Apache 2.0",
            "Key difference": "Agent that works inside the editor"
          }
        ],
        "note": "Check each project’s current terms."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is Oh My Pi the same as Pi?",
            "a": "No. It is a fork of Pi by Mario Zechner with its own repository, releases and website."
          },
          {
            "q": "Can it run without a cloud account?",
            "a": "Yes, with a local engine such as Ollama. The docs say no login or config file is needed to detect it."
          },
          {
            "q": "Who is behind it?",
            "a": "The website and terms name Stencil Labs, Inc., described in the terms as a Delaware corporation."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Oh My Pi suits terminal users who want a feature-rich agent on local or cloud models. Set an approval mode before the first real task, review the outbound settings and check its results."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Oh My Pi website](https://omp.sh) — project site, read 25 December 2026.",
          "[README](https://github.com/can1357/oh-my-pi) — fork note, features and install.",
          "[Approval mode](https://omp.sh/docs/approvals), [privacy](https://omp.sh/docs/privacy) and [providers](https://omp.sh/docs/providers) — defaults, data flow and local engines.",
          "[Stencil terms](https://stencil.so/legal/terms) and [privacy policy](https://stencil.so/legal/privacy) — company and data terms.",
          "[Release 19.9.1](https://github.com/can1357/oh-my-pi/releases/tag/v19.9.1) — 30 December 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[OpenCode Review](/power-local-llm/opencode-review) — a terminal agent with a desktop app.",
          "[Aider Review](/power-local-llm/aider-review) — git-based pair programming in the terminal.",
          "[Cline Review](/power-local-llm/cline-review) — an agent inside your editor.",
          "[Local LLM Software Directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Oh My Pi Review: Free Terminal Coding Agent, Local Models",
      "description": "Oh My Pi (omp) is a free terminal coding agent that runs on local models through Ollama, llama.cpp or LM Studio. Approval modes and setup.",
      "url": "https://www.promptquorum.com/power-local-llm/oh-my-pi-review",
      "inLanguage": "en",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "author": authorRef(),
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Intermediate",
      "proficiencyLevel": "Intermediate",
      "about": [
        {
          "@type": "SoftwareApplication",
          "name": "Oh My Pi",
          "alternateName": "omp",
          "applicationCategory": "DeveloperApplication",
          "operatingSystem": "macOS, Windows, Linux",
          "softwareVersion": "19.9.1",
          "license": "https://opensource.org/license/mit",
          "url": "https://omp.sh"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/oh-my-pi-review"
      }
    },
    "breadcrumbSchema": {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://www.promptquorum.com"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Power Local LLM",
          "item": "https://www.promptquorum.com/power-local-llm"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Oh My Pi Review",
          "item": "https://www.promptquorum.com/power-local-llm/oh-my-pi-review"
        }
      ]
    }
  },
  "de": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Coding Assistants",
    "title": "Oh My Pi im Check: Terminal-Coding-Agent, lokal",
    "seoTitle": "Oh My Pi im Check: Terminal-Coding-Agent, lokal",
    "intro": "Oh My Pi, gestartet mit dem Befehl `omp`, ist ein Coding-Agent für das Terminal unter MIT-Lizenz, herausgegeben von Stencil Labs. Er ist ein Fork von Pi von Mario Zechner und ein anderes Produkt als Pi. Die neueste Version ist 19.9.1 vom 30. Dezember 2026.",
    "metaDescription": "Oh My Pi (omp) ist ein kostenloser Coding-Agent im Terminal, der über Ollama, llama.cpp oder LM Studio mit lokalen Modellen läuft. Freigabemodi und Setup.",
    "twitterDescription": "Oh My Pi (omp) ist ein kostenloser Coding-Agent im Terminal, der über Ollama, llama.cpp oder LM Studio mit lokalen Modellen läuft. Freigabemodi und Setup.",
    "audience": "Entwickler, die einen Terminal-Agenten für lokale oder Cloud-Modelle suchen und wissen wollen, was er ohne Rückfrage darf.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "oh my pi",
    "targetKeywords": [
      "oh my pi",
      "omp coding agent",
      "oh-my-pi ollama",
      "omp.sh",
      "oh my pi freigabemodus",
      "lokale ki coding agent"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Oh My Pi ist ein kostenloser Coding-Agent fürs Terminal, der mit lokalen Modellen über Ollama, llama.cpp oder LM Studio arbeiten kann.** **Sie legen fest, was ohne Rückfrage läuft: Der Standardmodus `yolo` genehmigt Dateiänderungen und Befehle, `write` oder `always-ask` fragen nach.**",
    "quickAnswerTop": {
      "de": {
        "question": "Fragt Oh My Pi nach, bevor er einen Befehl ausführt?",
        "answer": "Laut der Dokumentation zu Freigaben standardmäßig nicht. Setzen Sie `tools.approvalMode` auf `always-ask` oder `write`, um vor Befehlen gefragt zu werden.",
        "bullets": [
          "Die Doku nennt `yolo` als Standard; er gibt Lese-, Schreib- und Ausführungswerkzeuge frei.",
          "Eigene Verbots- oder Rückfrageregeln und gesperrte Ordner gelten weiterhin.",
          "Ollama, llama.cpp und LM Studio werden an ihren Standardadressen automatisch erkannt."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "Kurzantwort",
        "anchor": "quick-answer"
      },
      {
        "label": "Bevor Sie Oh My Pi installieren",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist Oh My Pi?",
        "anchor": "what-is"
      },
      {
        "label": "Bezugsquelle",
        "anchor": "get-it"
      },
      {
        "label": "Erste Schritte: Einrichtung",
        "anchor": "setup"
      },
      {
        "label": "Funktionen laut den Quellen",
        "anchor": "key-features"
      },
      {
        "label": "Unterstützung lokaler Modelle",
        "anchor": "local-models"
      },
      {
        "label": "Anwendungsbeispiele",
        "anchor": "usage-examples"
      },
      {
        "label": "Häufige Fehler",
        "anchor": "common-mistakes"
      },
      {
        "label": "Datenfluss und Datenschutz",
        "anchor": "privacy"
      },
      {
        "label": "Für wen sich die App eignet",
        "anchor": "who-should-use"
      },
      {
        "label": "Vor dem Einsatz prüfen",
        "anchor": "who-should-not-use"
      },
      {
        "label": "Wettbewerber und Alternativen",
        "anchor": "vs-alternatives"
      },
      {
        "label": "Häufig gestellte Fragen",
        "anchor": "faq"
      },
      {
        "label": "Fazit",
        "anchor": "verdict"
      },
      {
        "label": "Quellen",
        "anchor": "sources"
      },
      {
        "label": "Weiterführende Artikel",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "tldr",
        "title": "Zusammenfassung",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Oh My Pi ist ein Terminal-Agent, der Ihr Projekt liest, Dateien ändert und Befehle ausführt, mit einem Sprachmodell Ihrer Wahl."
          },
          {
            "type": "plain-terms",
            "text": "Sie beschreiben im Terminal eine Programmieraufgabe, und der Agent arbeitet an Ihren Dateien, mit einem Modell auf dem eigenen Rechner oder bei einem Cloud-Anbieter."
          }
        ],
        "items": [
          "Befehl: `omp`; Fork von Pi mit eigenem Repository.",
          "Plattformen: macOS, Linux und Windows.",
          "Lokale Modelle: Ollama, llama.cpp, LM Studio und Apples Modelle auf dem Gerät.",
          "Preis: kostenlos unter MIT; Cloud-Anbieter rechnen ihre Nutzung selbst ab.",
          "Pflege: Version 19.9.1 stammt vom 30. Dezember 2026, und am 1. Januar 2027 gab es einen Push ins Repository."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Grundlage sind Website, Dokumentation und Repository, gelesen am 25. Dezember 2026. PromptQuorum hat Oh My Pi nicht ausgeführt; Ergebnisqualität und Tempo sind nicht bewertet. Release-Daten am 1. Januar 2027 erneut geprüft."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Bevor Sie Oh My Pi installieren",
        "content": "**Wählen Sie einen Freigabemodus und entscheiden Sie, welche Verbindungen nach außen aus bleiben sollen.**",
        "items": [
          "Was die schnelle Installation nicht zeigt: Laut [Doku zu Freigaben](https://omp.sh/docs/approvals) gibt der Standardmodus `yolo` Shell-Befehle und Schreibzugriffe ohne Rückfrage frei.",
          "Verbindungen im Standard: Laut [Datenschutzseite](https://omp.sh/docs/privacy) laufen Update-Prüfungen beim Start und Downloads des Modellkatalogs, bis Sie sie abschalten.",
          "Vorsicht: Projekteinstellungen, Hooks, Werkzeuge und MCP-Konfiguration werden laut [README](https://github.com/can1357/oh-my-pi) beim Öffnen eines Repositorys geladen.",
          "Alternativen: [OpenCode](/de/power-local-llm/opencode-review), wenn Sie auch eine Desktop-App möchten, [Aider](/de/power-local-llm/aider-review) für Git-zentriertes Pair Programming, [Cline](/de/power-local-llm/cline-review) für VS Code.",
          "Was diese Seite ergänzt: Freigabestandard, ausgehende Verbindungen und Firmenbedingungen an einer Stelle."
        ],
        "note": "Gelesen am 25. Dezember 2026."
      },
      "overview": {
        "id": "what-is",
        "title": "Was ist Oh My Pi?",
        "content": [
          "**Oh My Pi ist ein Coding-Agent mit Codeausführung, Language-Server-Unterstützung, Debugger und Subagenten in getrennten Worktrees.** Die Projektseite nennt mehr als 60 Anbieter.",
          "Er liest Projektdateien wie `AGENTS.md`, `CLAUDE.md` und `.claude/`-Ordner, sodass ein Team vorhandene Anweisungen weiterverwenden kann."
        ]
      },
      "getIt": {
        "id": "get-it",
        "itemHeadings": true,
        "title": "Bezugsquelle",
        "content": [
          "**Installiert wird im Terminal per Skript oder Paketmanager; die Releases enthalten Binärdateien mit Prüfsummendatei.**"
        ],
        "columns": [
          "Option",
          "Bezug"
        ],
        "rows": [
          {
            "Option": "macOS, Linux",
            "Bezug": "`curl -fsSL https://omp.sh/install | sh` ([Anleitung](https://omp.sh/docs/install))"
          },
          {
            "Option": "Windows",
            "Bezug": "`irm https://omp.sh/install.ps1 | iex` in PowerShell"
          },
          {
            "Option": "Pakete",
            "Bezug": "Homebrew, Bun, Nix oder mise ([Anleitung](https://omp.sh/docs/install))"
          },
          {
            "Option": "Binärdateien",
            "Bezug": "[Release-Downloads](https://github.com/can1357/oh-my-pi/releases) mit SHA-256-Summen"
          },
          {
            "Option": "Preis",
            "Bezug": "Kostenlos; Modellanbieter rechnen getrennt ab"
          },
          {
            "Option": "Website",
            "Bezug": "[omp.sh](https://omp.sh)"
          },
          {
            "Option": "Datenschutz",
            "Bezug": "[Was den Rechner verlässt](https://omp.sh/docs/privacy) und [Stencil-Datenschutzerklärung](https://stencil.so/legal/privacy)"
          },
          {
            "Option": "Quellcode",
            "Bezug": "[can1357/oh-my-pi](https://github.com/can1357/oh-my-pi)"
          }
        ],
        "note": "Ein Terminal ist nötig. Die automatische Installation von Updates ist standardmäßig aus, die Update-Prüfung an."
      },
      "setup": {
        "id": "setup",
        "title": "Erste Schritte: Einrichtung",
        "content": [
          "**Die Schritte folgen dem [README](https://github.com/can1357/oh-my-pi#readme); nötig ist ein Terminal unter macOS, Linux oder Windows.**"
        ],
        "numberedItems": [
          "macOS oder Linux: `curl -fsSL https://omp.sh/install | sh` ausführen oder brew install can1357/tap/omp nutzen.",
          "Windows: `irm https://omp.sh/install.ps1 | iex` in der PowerShell ausführen.",
          "Mit Bun: bun install -g @oh-my-pi/pi-coding-agent (ab Bun 1.4.4).",
          "Freigabemodus setzen: tools.approvalMode: write in ~/.omp/agent/config.yml eintragen oder /settings nutzen.",
          "Lokale Engine starten oder mit /login anmelden, omp im Projekt starten und mit /model ein Modell wählen."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Funktionen laut den Quellen",
        "content": [
          "**Diese Angaben stammen aus README und Dokumentation.**"
        ],
        "items": [
          "**Bearbeiten und Ausführen.** Dateiänderungen, Shell sowie dauerhafte Python- und Bun-Sitzungen.",
          "**Code-Verständnis.** Unterstützung für Language Server und Debugger.",
          "**Subagenten.** Parallele Arbeit in getrennten Worktrees.",
          "**Freigabemodi.** `always-ask`, `always-ask-cached`, `write` und `yolo`.",
          "**Computersteuerung.** Eine Hilfsfunktion, die Fenster und Eingaben auf Ihrem Rechner steuert; laut Einstellungs-Doku standardmäßig aus."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Unterstützung lokaler Modelle",
        "content": [
          "**Laut Doku arbeitet omp mit Ollama, llama.cpp, LM Studio und Apple Foundation Models und erkennt sie ohne Anmeldung.**",
          "Das [README](https://github.com/can1357/oh-my-pi#readme) nennt außerdem vLLM und LiteLLM und zeigt, wie man beliebige OpenAI-kompatible Server in ~/.omp/agent/models.yml einträgt."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Anwendungsbeispiele",
        "content": [
          "**Im README dokumentierte Nutzungsarten:**"
        ],
        "items": [
          "Interaktiv: omp im Projektordner starten und die Aufgabe beschreiben.",
          "Einmalig: omp -p beantwortet eine Eingabe und beendet sich.",
          "Code-Review: /review liefert ein Urteil mit Problemen nach P0 bis P3.",
          "Im Editor wie Zed über das Agent Client Protocol."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "content": [
          "**Aus der [Freigabe-Doku](https://omp.sh/docs/approvals) und dem [README](https://github.com/can1357/oh-my-pi#readme):**"
        ],
        "items": [
          "Bei wichtigem Code den Standardmodus yolo lassen: auf write oder always-ask umstellen.",
          "Freigaben für eine Sandbox halten: genehmigte Befehle laufen mit den Rechten Ihres Kontos.",
          "Ein fremdes Repository direkt öffnen: Projekteinstellungen, Hooks und MCP-Konfiguration werden geladen. Aus einem eigenen Ordner mit --cwd und --untrusted-project starten.",
          "Sich auf --offline als Netzsperre verlassen: Laut Doku ist es keine Firewall.",
          "Unter Alpine Linux zuerst libstdc++ und libgcc installieren."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Laut [Datenschutzseite](https://omp.sh/docs/privacy) gehen Anfragen direkt an den gewählten Modellanbieter, und omp hat keine Nutzungsanalyse oder Absturzberichte im Hintergrund.** Sitzungsprotokolle bleiben unter `~/.omp`. Mit einer lokalen Engine bleiben Prompts auf dem Modellserver, den Sie angeben.",
          "Automatische Fehlerberichte fragen vorher um Zustimmung, das Teilen von Sitzungen ist ein manueller Befehl. Die [Datenschutzerklärung von Stencil](https://stencil.so/legal/privacy) sagt, dass Inhalte zum Training verwendet werden können, sofern Sie nicht in den Kontoeinstellungen widersprechen, und dass Eingaben mit eigenem API-Schlüssel direkt an den Anbieter gehen."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Bei einem Cloud-Anbieter geht Ihr Code zu dessen Bedingungen an diesen Anbieter. Das Flag `--offline` ist laut Doku keine Firewall."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Für wen sich die App eignet",
        "items": [
          "**Terminal-Nutzer mit lokalem Modellserver**, die einen Agenten mit Debugger und Language Server wollen.",
          "**Entwickler, die vor der Arbeit an wichtigem Code** einen Freigabemodus einstellen.",
          "**Teams mit vorhandenen Anweisungsdateien für Agenten**, die sie weiter nutzen möchten."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Vor dem Einsatz prüfen",
        "items": [
          "**Freigaben sind keine Sandbox.** Laut Doku läuft ein genehmigter Befehl mit dem normalen Datei- und Netzzugriff Ihres Kontos.",
          "**Hardware.** Der Speicherbedarf hängt vom lokalen Modell ab; prüfen Sie zuerst dessen Größe."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Wettbewerber und Alternativen",
        "columns": [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Wichtigster Unterschied"
        ],
        "rows": [
          {
            "App": "[OpenCode](/de/power-local-llm/opencode-review)",
            "Plattformen": "macOS, Windows, Linux",
            "Preis / Lizenz": "Kern kostenlos / MIT",
            "Wichtigster Unterschied": "Terminal-Agent mit Desktop-App und kostenpflichtigem Modelldienst"
          },
          {
            "App": "[Aider](/de/power-local-llm/aider-review)",
            "Plattformen": "macOS, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / Apache 2.0",
            "Wichtigster Unterschied": "Pair Programmer im Terminal rund um Git-Commits"
          },
          {
            "App": "[Cline](/de/power-local-llm/cline-review)",
            "Plattformen": "VS Code, JetBrains",
            "Preis / Lizenz": "Kostenlos / Apache 2.0",
            "Wichtigster Unterschied": "Agent, der im Editor arbeitet"
          }
        ],
        "note": "Prüfen Sie die aktuellen Bedingungen jedes Projekts."
      },
      "faq": {
        "id": "faq",
        "title": "Häufig gestellte Fragen",
        "faqs": [
          {
            "q": "Ist Oh My Pi dasselbe wie Pi?",
            "a": "Nein. Es ist ein Fork von Pi von Mario Zechner mit eigenem Repository, eigenen Releases und eigener Website."
          },
          {
            "q": "Geht es ohne Cloud-Konto?",
            "a": "Ja, mit einer lokalen Engine wie Ollama. Laut Doku braucht die Erkennung weder Anmeldung noch Konfigurationsdatei."
          },
          {
            "q": "Wer steckt dahinter?",
            "a": "Website und Bedingungen nennen Stencil Labs, Inc., laut Bedingungen eine Gesellschaft nach dem Recht von Delaware."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "Oh My Pi passt zu Terminal-Nutzern, die einen funktionsreichen Agenten mit lokalen oder Cloud-Modellen suchen. Stellen Sie vor der ersten echten Aufgabe einen Freigabemodus ein, prüfen Sie die Verbindungseinstellungen und kontrollieren Sie die Ergebnisse."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Website von Oh My Pi](https://omp.sh) — Projektseite, gelesen am 25. Dezember 2026.",
          "[README](https://github.com/can1357/oh-my-pi) — Fork-Hinweis, Funktionen und Installation.",
          "[Freigabemodus](https://omp.sh/docs/approvals), [Datenschutz](https://omp.sh/docs/privacy) und [Anbieter](https://omp.sh/docs/providers) — Standardwerte, Datenfluss und lokale Engines.",
          "[Stencil-Bedingungen](https://stencil.so/legal/terms) und [Datenschutzerklärung](https://stencil.so/legal/privacy) — Unternehmen und Datenregeln.",
          "[Version 19.9.1](https://github.com/can1357/oh-my-pi/releases/tag/v19.9.1) — 30. Dezember 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterführende Artikel",
        "items": [
          "[OpenCode im Check](/de/power-local-llm/opencode-review) — ein Terminal-Agent mit Desktop-App.",
          "[Aider im Check](/de/power-local-llm/aider-review) — Git-basiertes Pair Programming im Terminal.",
          "[Cline im Check](/de/power-local-llm/cline-review) — ein Agent in Ihrem Editor.",
          "[Verzeichnis für lokale KI-Software](/de/directory) — der komplette Katalog lokaler KI-Werkzeuge."
        ]
      }
    }
  },
  "fr": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Coding Assistants",
    "title": "Oh My Pi : agent de code en terminal pour modèles locaux",
    "seoTitle": "Oh My Pi : agent de code en terminal pour modèles locaux",
    "intro": "Oh My Pi, lancé avec la commande `omp`, est un agent de programmation en terminal sous licence MIT, publié par Stencil Labs. C’est un fork de Pi, de Mario Zechner, et un produit différent de Pi. La dernière version est la 19.9.1, datée du 30 décembre 2026.",
    "metaDescription": "Oh My Pi (omp) est un agent de code gratuit en terminal qui fonctionne avec des modèles locaux via Ollama, llama.cpp ou LM Studio.",
    "twitterDescription": "Oh My Pi (omp) est un agent de code gratuit en terminal qui fonctionne avec des modèles locaux via Ollama, llama.cpp ou LM Studio.",
    "audience": "Développeurs qui choisissent un agent en terminal pour modèles locaux ou cloud et veulent savoir ce qu’il fait sans demander.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "oh my pi",
    "targetKeywords": [
      "oh my pi",
      "omp agent de code",
      "oh-my-pi ollama",
      "omp.sh",
      "oh my pi mode d’approbation",
      "ia locale agent de code"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Oh My Pi est un agent de code gratuit en terminal qui peut utiliser des modèles locaux via Ollama, llama.cpp ou LM Studio.** **Vous décidez ce qui s’exécute sans demander : le mode par défaut, `yolo`, approuve modifications et commandes, tandis que `write` ou `always-ask` ajoutent des confirmations.**",
    "quickAnswerTop": {
      "fr": {
        "question": "Oh My Pi demande-t-il avant de lancer une commande ?",
        "answer": "Pas par défaut, selon la documentation des approbations. Réglez `tools.approvalMode` sur `always-ask` ou `write` pour être consulté avant les commandes.",
        "bullets": [
          "La documentation indique `yolo` par défaut : lecture, écriture et exécution sont autorisées.",
          "Les règles de refus ou de confirmation et les dossiers protégés restent appliqués.",
          "Ollama, llama.cpp et LM Studio sont détectés automatiquement à leurs adresses par défaut."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "Réponse rapide",
        "anchor": "quick-answer"
      },
      {
        "label": "Avant d’installer Oh My Pi",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que Oh My Pi ?",
        "anchor": "what-is"
      },
      {
        "label": "Où l’obtenir",
        "anchor": "get-it"
      },
      {
        "label": "Premiers pas : installation",
        "anchor": "setup"
      },
      {
        "label": "Fonctions décrites par les sources",
        "anchor": "key-features"
      },
      {
        "label": "Prise en charge des modèles locaux",
        "anchor": "local-models"
      },
      {
        "label": "Exemples d’utilisation",
        "anchor": "usage-examples"
      },
      {
        "label": "Erreurs courantes",
        "anchor": "common-mistakes"
      },
      {
        "label": "Flux de données et confidentialité",
        "anchor": "privacy"
      },
      {
        "label": "À qui l’application convient",
        "anchor": "who-should-use"
      },
      {
        "label": "Points à vérifier avant usage",
        "anchor": "who-should-not-use"
      },
      {
        "label": "Concurrents et alternatives",
        "anchor": "vs-alternatives"
      },
      {
        "label": "Questions fréquentes",
        "anchor": "faq"
      },
      {
        "label": "Verdict",
        "anchor": "verdict"
      },
      {
        "label": "Sources",
        "anchor": "sources"
      },
      {
        "label": "À lire aussi",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "tldr",
        "title": "Points clés",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Oh My Pi est un agent en terminal qui lit votre projet, modifie des fichiers et exécute des commandes avec le modèle de votre choix."
          },
          {
            "type": "plain-terms",
            "text": "Vous décrivez une tâche de programmation dans le terminal et l’agent travaille sur vos fichiers, avec un modèle sur votre machine ou chez un fournisseur cloud."
          }
        ],
        "items": [
          "Commande : `omp` ; fork de Pi avec son propre dépôt.",
          "Systèmes : macOS, Linux et Windows.",
          "Modèles locaux : Ollama, llama.cpp, LM Studio et les modèles embarqués d’Apple.",
          "Prix : gratuit sous MIT ; un fournisseur cloud facture sa propre consommation.",
          "Suivi : la version 19.9.1 date du 30 décembre 2026 et le dépôt a reçu un push le 1er janvier 2027."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "D’après le site, la documentation et le dépôt du projet, consultés le 25 décembre 2026. PromptQuorum n’a pas exécuté Oh My Pi ; la qualité et la vitesse ne sont pas évaluées. Données de version revérifiées le 1er janvier 2027."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer Oh My Pi",
        "content": "**Choisissez un mode d’approbation et les connexions sortantes à désactiver.**",
        "items": [
          "Ce qu’une installation rapide ne montre pas : selon la [documentation des approbations](https://omp.sh/docs/approvals), le mode par défaut `yolo` autorise commandes et écritures sans confirmation.",
          "Connexions par défaut : la [page de confidentialité](https://omp.sh/docs/privacy) indique que la vérification des mises à jour et le catalogue de modèles sont actifs tant que vous ne les coupez pas.",
          "Prudence : réglages, hooks, outils et configuration MCP du projet se chargent à l’ouverture d’un dépôt, selon le [README](https://github.com/can1357/oh-my-pi).",
          "Alternatives : [OpenCode](/fr/power-local-llm/opencode-review) pour avoir aussi une application de bureau, [Aider](/fr/power-local-llm/aider-review) pour le travail à deux centré sur git, [Cline](/fr/power-local-llm/cline-review) sous VS Code.",
          "Ce que cette page ajoute : le réglage par défaut, les connexions sortantes et les conditions de l’éditeur au même endroit."
        ],
        "note": "Consulté le 25 décembre 2026."
      },
      "overview": {
        "id": "what-is",
        "title": "Qu’est-ce que Oh My Pi ?",
        "content": [
          "**Oh My Pi est un agent de code avec exécution de code, serveurs de langage, débogueur et sous-agents travaillant dans des worktrees isolés.** Le site du projet annonce plus de 60 fournisseurs.",
          "Il lit des fichiers de projet tels que `AGENTS.md`, `CLAUDE.md` et les dossiers `.claude/`, ce qui permet de réutiliser des consignes existantes."
        ]
      },
      "getIt": {
        "id": "get-it",
        "itemHeadings": true,
        "title": "Où l’obtenir",
        "content": [
          "**L’installation se fait en terminal par script ou gestionnaire de paquets ; les versions fournissent des binaires avec un fichier de sommes de contrôle.**"
        ],
        "columns": [
          "Option",
          "Comment l’obtenir"
        ],
        "rows": [
          {
            "Option": "macOS, Linux",
            "Comment l’obtenir": "`curl -fsSL https://omp.sh/install | sh` ([instructions](https://omp.sh/docs/install))"
          },
          {
            "Option": "Windows",
            "Comment l’obtenir": "`irm https://omp.sh/install.ps1 | iex` dans PowerShell"
          },
          {
            "Option": "Paquets",
            "Comment l’obtenir": "Homebrew, Bun, Nix ou mise ([instructions](https://omp.sh/docs/install))"
          },
          {
            "Option": "Binaires",
            "Comment l’obtenir": "[Téléchargements](https://github.com/can1357/oh-my-pi/releases) avec sommes SHA-256"
          },
          {
            "Option": "Prix",
            "Comment l’obtenir": "Gratuit ; les fournisseurs de modèles facturent à part"
          },
          {
            "Option": "Site web",
            "Comment l’obtenir": "[omp.sh](https://omp.sh)"
          },
          {
            "Option": "Confidentialité",
            "Comment l’obtenir": "[Ce qui quitte votre machine](https://omp.sh/docs/privacy) et [politique de Stencil](https://stencil.so/legal/privacy)"
          },
          {
            "Option": "Code source",
            "Comment l’obtenir": "[can1357/oh-my-pi](https://github.com/can1357/oh-my-pi)"
          }
        ],
        "note": "Un terminal est nécessaire. L’installation automatique des mises à jour est désactivée par défaut ; leur vérification est active."
      },
      "setup": {
        "id": "setup",
        "title": "Premiers pas : installation",
        "content": [
          "**Les étapes suivent le [README](https://github.com/can1357/oh-my-pi#readme) ; il faut un terminal sous macOS, Linux ou Windows.**"
        ],
        "numberedItems": [
          "macOS ou Linux : lancez `curl -fsSL https://omp.sh/install | sh`, ou brew install can1357/tap/omp.",
          "Windows : lancez `irm https://omp.sh/install.ps1 | iex` dans PowerShell.",
          "Avec Bun : bun install -g @oh-my-pi/pi-coding-agent (Bun 1.4.4 ou plus).",
          "Réglez le mode d’approbation : tools.approvalMode: write dans ~/.omp/agent/config.yml ou via /settings.",
          "Démarrez un moteur local ou connectez-vous avec /login, lancez omp dans le projet et choisissez un modèle avec /model."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions décrites par les sources",
        "content": [
          "**Ces éléments viennent du README et de la documentation.**"
        ],
        "items": [
          "**Édition et exécution.** Modification de fichiers, shell et sessions Python et Bun persistantes.",
          "**Analyse du code.** Serveurs de langage et débogueur.",
          "**Sous-agents.** Travail parallèle dans des worktrees isolés.",
          "**Modes d’approbation.** `always-ask`, `always-ask-cached`, `write` et `yolo`.",
          "**Contrôle de l’ordinateur.** Une fonction qui pilote fenêtres et saisie sur votre machine ; désactivée par défaut selon la documentation."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Prise en charge des modèles locaux",
        "content": [
          "**Selon la documentation, omp fonctionne avec Ollama, llama.cpp, LM Studio et Apple Foundation Models et les détecte sans connexion à un compte.**",
          "Le [README](https://github.com/can1357/oh-my-pi#readme) cite aussi vLLM et LiteLLM et montre comment ajouter un serveur compatible OpenAI dans ~/.omp/agent/models.yml."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemples d’utilisation",
        "content": [
          "**Modes documentés par le README :**"
        ],
        "items": [
          "Interactif : lancez omp dans le dossier du projet et décrivez la tâche.",
          "En une fois : omp -p répond à une requête puis s’arrête.",
          "Revue de code : /review rend un verdict avec des problèmes classés P0 à P3.",
          "Dans un éditeur comme Zed, via l’Agent Client Protocol."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs courantes",
        "content": [
          "**D’après la [documentation sur les approbations](https://omp.sh/docs/approvals) et le [README](https://github.com/can1357/oh-my-pi#readme) :**"
        ],
        "items": [
          "Garder le mode yolo sur du code important : passez à write ou always-ask.",
          "Prendre les approbations pour un bac à sable : les commandes approuvées ont les droits de votre compte.",
          "Ouvrir directement le dépôt d’un inconnu : réglages, hooks et configuration MCP du projet sont chargés. Lancez omp depuis un dossier à vous avec --cwd et --untrusted-project.",
          "Compter sur --offline pour bloquer le réseau : ce n’est pas un pare-feu, selon la documentation.",
          "Sous Alpine Linux, installez d’abord libstdc++ et libgcc."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**La [page de confidentialité](https://omp.sh/docs/privacy) indique que les requêtes vont directement au fournisseur choisi et qu’omp n’a ni statistiques d’usage ni rapports de plantage en arrière-plan.** Les transcriptions restent sous `~/.omp`. Avec un moteur local, les prompts restent sur le serveur de modèles indiqué.",
          "Les rapports de bogue automatiques demandent d’abord votre accord et le partage de session est une commande manuelle. La [politique de confidentialité de Stencil](https://stencil.so/legal/privacy) indique que les contenus peuvent servir à l’entraînement sauf refus dans les réglages du compte, et que les saisies avec votre propre clé API vont directement au fournisseur."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Avec un fournisseur cloud, votre code lui est transmis selon ses conditions. Selon la documentation, l’option `--offline` n’est pas un pare-feu."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "À qui l’application convient",
        "items": [
          "**Les adeptes du terminal avec un serveur de modèles local** qui veulent un agent avec débogueur et serveurs de langage.",
          "**Les développeurs prêts à régler un mode d’approbation** avant de toucher à du code important.",
          "**Les équipes ayant déjà des fichiers de consignes pour agents** à réutiliser."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Points à vérifier avant usage",
        "items": [
          "**Les approbations ne sont pas un bac à sable.** Selon la documentation, une commande approuvée s’exécute avec les accès normaux de votre compte aux fichiers et au réseau.",
          "**Matériel.** La mémoire nécessaire dépend du modèle local ; vérifiez d’abord sa taille."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concurrents et alternatives",
        "columns": [
          "Application",
          "Plateformes",
          "Prix / licence",
          "Différence principale"
        ],
        "rows": [
          {
            "Application": "[OpenCode](/fr/power-local-llm/opencode-review)",
            "Plateformes": "macOS, Windows, Linux",
            "Prix / licence": "Base gratuite / MIT",
            "Différence principale": "Agent en terminal avec application de bureau et service de modèles payant"
          },
          {
            "Application": "[Aider](/fr/power-local-llm/aider-review)",
            "Plateformes": "macOS, Windows, Linux",
            "Prix / licence": "Gratuit / Apache 2.0",
            "Différence principale": "Programmation à deux en terminal autour des commits git"
          },
          {
            "Application": "[Cline](/fr/power-local-llm/cline-review)",
            "Plateformes": "VS Code, JetBrains",
            "Prix / licence": "Gratuit / Apache 2.0",
            "Différence principale": "Agent intégré à l’éditeur"
          }
        ],
        "note": "Vérifiez les conditions actuelles de chaque projet."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Oh My Pi est-il identique à Pi ?",
            "a": "Non. C’est un fork de Pi, de Mario Zechner, avec son propre dépôt, ses versions et son site."
          },
          {
            "q": "Fonctionne-t-il sans compte cloud ?",
            "a": "Oui, avec un moteur local comme Ollama. Selon la documentation, sa détection ne demande ni connexion ni fichier de configuration."
          },
          {
            "q": "Qui est derrière ?",
            "a": "Le site et les conditions citent Stencil Labs, Inc., présentée dans les conditions comme une société du Delaware."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Oh My Pi convient aux adeptes du terminal qui veulent un agent riche avec des modèles locaux ou cloud. Réglez le mode d’approbation avant la première vraie tâche, vérifiez les connexions sortantes et contrôlez les résultats."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site d’Oh My Pi](https://omp.sh) — site du projet, consulté le 25 décembre 2026.",
          "[README](https://github.com/can1357/oh-my-pi) — fork, fonctions et installation.",
          "[Approbations](https://omp.sh/docs/approvals), [confidentialité](https://omp.sh/docs/privacy) et [fournisseurs](https://omp.sh/docs/providers) — valeurs par défaut, flux de données et moteurs locaux.",
          "[Conditions de Stencil](https://stencil.so/legal/terms) et [politique de confidentialité](https://stencil.so/legal/privacy) — entreprise et données.",
          "[Version 19.9.1](https://github.com/can1357/oh-my-pi/releases/tag/v19.9.1) — 30 décembre 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Avis OpenCode](/fr/power-local-llm/opencode-review) — un agent en terminal avec application de bureau.",
          "[Avis Aider](/fr/power-local-llm/aider-review) — la programmation à deux avec git en terminal.",
          "[Avis Cline](/fr/power-local-llm/cline-review) — un agent dans votre éditeur.",
          "[Annuaire des logiciels d’IA locale](/fr/directory) — le catalogue complet des outils d’IA locale."
        ]
      }
    }
  },
  "es": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Coding Assistants",
    "title": "Oh My Pi: agente de código en terminal con modelos locales",
    "seoTitle": "Oh My Pi: agente de código en terminal con modelos locales",
    "intro": "Oh My Pi, que se ejecuta con el comando `omp`, es un agente de programación para terminal con licencia MIT publicado por Stencil Labs. Es un fork de Pi, de Mario Zechner, y un producto distinto de Pi. La última versión es la 19.9.1, del 30 de diciembre de 2026.",
    "metaDescription": "Oh My Pi (omp) es un agente de programación gratuito para terminal que funciona con modelos locales vía Ollama, llama.cpp o LM Studio.",
    "twitterDescription": "Oh My Pi (omp) es un agente de programación gratuito para terminal que funciona con modelos locales vía Ollama, llama.cpp o LM Studio.",
    "audience": "Desarrolladores que eligen un agente de terminal para modelos locales o en la nube y quieren saber qué hace sin preguntar.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "oh my pi",
    "targetKeywords": [
      "oh my pi",
      "omp agente de código",
      "oh-my-pi ollama",
      "omp.sh",
      "oh my pi modo de aprobación",
      "ia local agente de código"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Oh My Pi es un agente de código gratuito para terminal que puede usar modelos locales con Ollama, llama.cpp o LM Studio.** **Tú decides qué se ejecuta sin preguntar: el modo por defecto, `yolo`, aprueba ediciones y comandos, y `write` o `always-ask` añaden confirmaciones.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Oh My Pi pregunta antes de ejecutar un comando?",
        "answer": "No por defecto, según la documentación de aprobaciones. Pon `tools.approvalMode` en `always-ask` o `write` para que pregunte antes de ejecutar.",
        "bullets": [
          "La documentación indica `yolo` como valor por defecto: aprueba lectura, escritura y ejecución.",
          "Las reglas de denegar o preguntar y las carpetas restringidas siguen aplicándose.",
          "Ollama, llama.cpp y LM Studio se detectan solos en sus direcciones habituales."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "Respuesta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Antes de instalar Oh My Pi",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es Oh My Pi?",
        "anchor": "what-is"
      },
      {
        "label": "Cómo obtenerlo",
        "anchor": "get-it"
      },
      {
        "label": "Primeros pasos: instalación",
        "anchor": "setup"
      },
      {
        "label": "Funciones que describen las fuentes",
        "anchor": "key-features"
      },
      {
        "label": "Compatibilidad con modelos locales",
        "anchor": "local-models"
      },
      {
        "label": "Ejemplos de uso",
        "anchor": "usage-examples"
      },
      {
        "label": "Errores habituales",
        "anchor": "common-mistakes"
      },
      {
        "label": "Flujo de datos y privacidad",
        "anchor": "privacy"
      },
      {
        "label": "Para quién es",
        "anchor": "who-should-use"
      },
      {
        "label": "Qué revisar antes de usarlo",
        "anchor": "who-should-not-use"
      },
      {
        "label": "Competidores y alternativas",
        "anchor": "vs-alternatives"
      },
      {
        "label": "Preguntas frecuentes",
        "anchor": "faq"
      },
      {
        "label": "Veredicto",
        "anchor": "verdict"
      },
      {
        "label": "Fuentes",
        "anchor": "sources"
      },
      {
        "label": "Lecturas relacionadas",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "tldr",
        "title": "Puntos clave",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Oh My Pi es un agente de terminal que lee tu proyecto, edita archivos y ejecuta comandos con el modelo que elijas."
          },
          {
            "type": "plain-terms",
            "text": "Describes una tarea de programación en la terminal y el agente trabaja sobre tus archivos, con un modelo en tu equipo o en un proveedor en la nube."
          }
        ],
        "items": [
          "Comando: `omp`; fork de Pi con repositorio propio.",
          "Plataformas: macOS, Linux y Windows.",
          "Modelos locales: Ollama, llama.cpp, LM Studio y los modelos en el dispositivo de Apple.",
          "Precio: gratis con licencia MIT; el proveedor en la nube cobra su propio uso.",
          "Mantenimiento: la versión 19.9.1 es del 30 de diciembre de 2026 y el repositorio recibió un push el 1 de enero de 2027."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Basado en el sitio, la documentación y el repositorio, consultados el 25 de diciembre de 2026. PromptQuorum no ha ejecutado Oh My Pi, así que no valora calidad ni velocidad. Datos de versión revisados de nuevo el 1 de enero de 2027."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar Oh My Pi",
        "content": "**Elige un modo de aprobación y decide qué conexiones salientes desactivar.**",
        "items": [
          "Lo que una instalación rápida no muestra: según la [documentación de aprobaciones](https://omp.sh/docs/approvals), el modo por defecto `yolo` aprueba comandos y escrituras sin preguntar.",
          "Conexiones por defecto: la [página de privacidad](https://omp.sh/docs/privacy) indica que la comprobación de actualizaciones y el catálogo de modelos funcionan hasta que los desactives.",
          "Cuidado: según el [README](https://github.com/can1357/oh-my-pi), al abrir un repositorio se cargan sus ajustes, hooks, herramientas y configuración MCP.",
          "Alternativas: [OpenCode](/es/power-local-llm/opencode-review) si además quieres aplicación de escritorio, [Aider](/es/power-local-llm/aider-review) para programar en pareja con git, [Cline](/es/power-local-llm/cline-review) si trabajas en VS Code.",
          "Lo que añade esta página: el valor por defecto de aprobación, las conexiones salientes y las condiciones de la empresa juntas."
        ],
        "note": "Consultado el 25 de diciembre de 2026."
      },
      "overview": {
        "id": "what-is",
        "title": "¿Qué es Oh My Pi?",
        "content": [
          "**Oh My Pi es un agente de código con ejecución de código, servidores de lenguaje, depurador y subagentes que trabajan en worktrees aislados.** El sitio del proyecto habla de más de 60 proveedores.",
          "Lee archivos del proyecto como `AGENTS.md`, `CLAUDE.md` y carpetas `.claude/`, de modo que un equipo puede reutilizar sus instrucciones."
        ]
      },
      "getIt": {
        "id": "get-it",
        "itemHeadings": true,
        "title": "Cómo obtenerlo",
        "content": [
          "**Se instala desde la terminal con un script o un gestor de paquetes; las versiones incluyen binarios con archivo de sumas de comprobación.**"
        ],
        "columns": [
          "Opción",
          "Cómo obtenerlo"
        ],
        "rows": [
          {
            "Opción": "macOS, Linux",
            "Cómo obtenerlo": "`curl -fsSL https://omp.sh/install | sh` ([instrucciones](https://omp.sh/docs/install))"
          },
          {
            "Opción": "Windows",
            "Cómo obtenerlo": "`irm https://omp.sh/install.ps1 | iex` en PowerShell"
          },
          {
            "Opción": "Paquetes",
            "Cómo obtenerlo": "Homebrew, Bun, Nix o mise ([instrucciones](https://omp.sh/docs/install))"
          },
          {
            "Opción": "Binarios",
            "Cómo obtenerlo": "[Descargas](https://github.com/can1357/oh-my-pi/releases) con sumas SHA-256"
          },
          {
            "Opción": "Precio",
            "Cómo obtenerlo": "Gratis; los proveedores de modelos cobran aparte"
          },
          {
            "Opción": "Sitio web",
            "Cómo obtenerlo": "[omp.sh](https://omp.sh)"
          },
          {
            "Opción": "Privacidad",
            "Cómo obtenerlo": "[Qué sale de tu equipo](https://omp.sh/docs/privacy) y [política de Stencil](https://stencil.so/legal/privacy)"
          },
          {
            "Opción": "Código fuente",
            "Cómo obtenerlo": "[can1357/oh-my-pi](https://github.com/can1357/oh-my-pi)"
          }
        ],
        "note": "Hace falta una terminal. La instalación automática de actualizaciones está desactivada por defecto; la comprobación está activa."
      },
      "setup": {
        "id": "setup",
        "title": "Primeros pasos: instalación",
        "content": [
          "**Los pasos siguen el [README](https://github.com/can1357/oh-my-pi#readme); necesitas una terminal en macOS, Linux o Windows.**"
        ],
        "numberedItems": [
          "macOS o Linux: ejecuta `curl -fsSL https://omp.sh/install | sh`, o usa brew install can1357/tap/omp.",
          "Windows: ejecuta `irm https://omp.sh/install.ps1 | iex` en PowerShell.",
          "Con Bun: bun install -g @oh-my-pi/pi-coding-agent (Bun 1.4.4 o posterior).",
          "Fija el modo de aprobación: tools.approvalMode: write en ~/.omp/agent/config.yml o desde /settings.",
          "Arranca un motor local o entra con /login, ejecuta omp en el proyecto y elige modelo con /model."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Funciones que describen las fuentes",
        "content": [
          "**Proceden del README y la documentación.**"
        ],
        "items": [
          "**Edición y ejecución.** Cambios en archivos, shell y sesiones persistentes de Python y Bun.",
          "**Comprensión del código.** Servidores de lenguaje y depurador.",
          "**Subagentes.** Trabajo en paralelo en worktrees aislados.",
          "**Modos de aprobación.** `always-ask`, `always-ask-cached`, `write` y `yolo`.",
          "**Control del equipo.** Una función que maneja ventanas y entrada en tu ordenador; desactivada por defecto según la documentación."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Compatibilidad con modelos locales",
        "content": [
          "**Según la documentación, omp funciona con Ollama, llama.cpp, LM Studio y Apple Foundation Models y los detecta sin iniciar sesión.**",
          "El [README](https://github.com/can1357/oh-my-pi#readme) cita además vLLM y LiteLLM y explica cómo añadir cualquier servidor compatible con OpenAI en ~/.omp/agent/models.yml."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Ejemplos de uso",
        "content": [
          "**Formas de uso documentadas en el README:**"
        ],
        "items": [
          "Interactivo: ejecuta omp en la carpeta del proyecto y describe la tarea.",
          "De una vez: omp -p responde a una petición y termina.",
          "Revisión de código: /review da un veredicto con problemas clasificados de P0 a P3.",
          "Dentro de un editor como Zed, mediante el Agent Client Protocol."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores habituales",
        "content": [
          "**De la [documentación de aprobaciones](https://omp.sh/docs/approvals) y el [README](https://github.com/can1357/oh-my-pi#readme):**"
        ],
        "items": [
          "Dejar el modo yolo con código importante: cambia a write o always-ask.",
          "Tomar las aprobaciones por un sandbox: los comandos aprobados usan el acceso de tu cuenta.",
          "Abrir directamente el repositorio de un desconocido: se cargan ajustes, hooks y configuración MCP. Arranca desde una carpeta tuya con --cwd y --untrusted-project.",
          "Confiar en --offline para cortar la red: según la documentación no es un cortafuegos.",
          "En Alpine Linux, instala antes libstdc++ y libgcc."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**La [página de privacidad](https://omp.sh/docs/privacy) dice que las peticiones van directamente al proveedor elegido y que omp no tiene analítica de uso ni informes de fallos en segundo plano.** Las transcripciones quedan en `~/.omp`. Con un motor local, los prompts se quedan en el servidor de modelos que indiques.",
          "Los informes automáticos de errores piden consentimiento antes y compartir sesiones es un comando manual. La [política de privacidad de Stencil](https://stencil.so/legal/privacy) dice que el contenido puede usarse para entrenar modelos salvo que te excluyas en la cuenta, y que las entradas con tu propia clave API van directamente al proveedor."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Con un proveedor en la nube, tu código le llega bajo sus condiciones. Según la documentación, la opción `--offline` no es un cortafuegos."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quién es",
        "items": [
          "**Usuarios de terminal con un servidor de modelos local** que quieren un agente con depurador y servidores de lenguaje.",
          "**Desarrolladores dispuestos a fijar un modo de aprobación** antes de tocar código importante.",
          "**Equipos con archivos de instrucciones para agentes** que quieren reutilizar."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Qué revisar antes de usarlo",
        "items": [
          "**Las aprobaciones no son un sandbox.** Según la documentación, un comando aprobado se ejecuta con el acceso normal de tu cuenta a archivos y red.",
          "**Hardware.** La memoria necesaria depende del modelo local; comprueba antes su tamaño."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competidores y alternativas",
        "columns": [
          "Aplicación",
          "Plataformas",
          "Precio / licencia",
          "Diferencia principal"
        ],
        "rows": [
          {
            "Aplicación": "[OpenCode](/es/power-local-llm/opencode-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Precio / licencia": "Núcleo gratis / MIT",
            "Diferencia principal": "Agente de terminal con app de escritorio y servicio de modelos de pago"
          },
          {
            "Aplicación": "[Aider](/es/power-local-llm/aider-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Precio / licencia": "Gratis / Apache 2.0",
            "Diferencia principal": "Programación en pareja en terminal basada en commits de git"
          },
          {
            "Aplicación": "[Cline](/es/power-local-llm/cline-review)",
            "Plataformas": "VS Code, JetBrains",
            "Precio / licencia": "Gratis / Apache 2.0",
            "Diferencia principal": "Agente que trabaja dentro del editor"
          }
        ],
        "note": "Consulta las condiciones actuales de cada proyecto."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Oh My Pi es lo mismo que Pi?",
            "a": "No. Es un fork de Pi, de Mario Zechner, con repositorio, versiones y sitio propios."
          },
          {
            "q": "¿Funciona sin cuenta en la nube?",
            "a": "Sí, con un motor local como Ollama. Según la documentación, detectarlo no requiere inicio de sesión ni archivo de configuración."
          },
          {
            "q": "¿Quién está detrás?",
            "a": "El sitio y las condiciones nombran a Stencil Labs, Inc., descrita en las condiciones como una sociedad de Delaware."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "Oh My Pi encaja con usuarios de terminal que quieren un agente completo con modelos locales o en la nube. Fija un modo de aprobación antes de la primera tarea real, revisa las conexiones salientes y comprueba los resultados."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Sitio de Oh My Pi](https://omp.sh) — sitio del proyecto, consultado el 25 de diciembre de 2026.",
          "[README](https://github.com/can1357/oh-my-pi) — fork, funciones e instalación.",
          "[Aprobaciones](https://omp.sh/docs/approvals), [privacidad](https://omp.sh/docs/privacy) y [proveedores](https://omp.sh/docs/providers) — valores por defecto, flujo de datos y motores locales.",
          "[Condiciones de Stencil](https://stencil.so/legal/terms) y [política de privacidad](https://stencil.so/legal/privacy) — empresa y datos.",
          "[Versión 19.9.1](https://github.com/can1357/oh-my-pi/releases/tag/v19.9.1) — 30 de diciembre de 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de OpenCode](/es/power-local-llm/opencode-review) — un agente de terminal con app de escritorio.",
          "[Reseña de Aider](/es/power-local-llm/aider-review) — programación en pareja con git en la terminal.",
          "[Reseña de Cline](/es/power-local-llm/cline-review) — un agente dentro de tu editor.",
          "[Directorio de software de IA local](/es/directory) — el catálogo completo de herramientas de IA local."
        ]
      }
    }
  },
  "pt": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Coding Assistants",
    "title": "Oh My Pi: agente de código no terminal com modelos locais",
    "seoTitle": "Oh My Pi: agente de código no terminal com modelos locais",
    "intro": "O Oh My Pi, executado com o comando `omp`, é um agente de programação para terminal sob licença MIT publicado pela Stencil Labs. É um fork do Pi, de Mario Zechner, e um produto diferente do Pi. A versão mais recente é a 19.9.1, de 30 de dezembro de 2026.",
    "metaDescription": "Oh My Pi (omp) é um agente de programação gratuito para terminal que roda com modelos locais via Ollama, llama.cpp ou LM Studio.",
    "twitterDescription": "Oh My Pi (omp) é um agente de programação gratuito para terminal que roda com modelos locais via Ollama, llama.cpp ou LM Studio.",
    "audience": "Desenvolvedores que escolhem um agente de terminal para modelos locais ou na nuvem e querem saber o que ele faz sem perguntar.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "oh my pi",
    "targetKeywords": [
      "oh my pi",
      "omp agente de código",
      "oh-my-pi ollama",
      "omp.sh",
      "oh my pi modo de aprovação",
      "ia local agente de código"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O Oh My Pi é um agente de código gratuito para terminal que pode usar modelos locais com Ollama, llama.cpp ou LM Studio.** **Você decide o que roda sem perguntar: o modo padrão, `yolo`, aprova edições e comandos, e `write` ou `always-ask` passam a pedir confirmação.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O Oh My Pi pergunta antes de executar um comando?",
        "answer": "Não por padrão, segundo a documentação de aprovações. Defina `tools.approvalMode` como `always-ask` ou `write` para ser consultado antes dos comandos.",
        "bullets": [
          "A documentação indica `yolo` como padrão: aprova leitura, escrita e execução.",
          "Regras de negar ou perguntar e pastas restritas continuam valendo.",
          "Ollama, llama.cpp e LM Studio são detectados automaticamente nos endereços padrão."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "Resposta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Antes de instalar o Oh My Pi",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o Oh My Pi?",
        "anchor": "what-is"
      },
      {
        "label": "Como obter",
        "anchor": "get-it"
      },
      {
        "label": "Primeiros passos: instalação",
        "anchor": "setup"
      },
      {
        "label": "Recursos descritos pelas fontes",
        "anchor": "key-features"
      },
      {
        "label": "Suporte a modelos locais",
        "anchor": "local-models"
      },
      {
        "label": "Exemplos de uso",
        "anchor": "usage-examples"
      },
      {
        "label": "Erros comuns",
        "anchor": "common-mistakes"
      },
      {
        "label": "Fluxo de dados e privacidade",
        "anchor": "privacy"
      },
      {
        "label": "Para quem serve",
        "anchor": "who-should-use"
      },
      {
        "label": "O que conferir antes de usar",
        "anchor": "who-should-not-use"
      },
      {
        "label": "Concorrentes e alternativas",
        "anchor": "vs-alternatives"
      },
      {
        "label": "Perguntas frequentes",
        "anchor": "faq"
      },
      {
        "label": "Veredito",
        "anchor": "verdict"
      },
      {
        "label": "Fontes",
        "anchor": "sources"
      },
      {
        "label": "Leitura relacionada",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "tldr",
        "title": "Pontos principais",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "O Oh My Pi é um agente de terminal que lê seu projeto, edita arquivos e executa comandos com o modelo que você escolher."
          },
          {
            "type": "plain-terms",
            "text": "Você descreve uma tarefa de programação no terminal e o agente trabalha nos seus arquivos, com um modelo no seu computador ou em um provedor na nuvem."
          }
        ],
        "items": [
          "Comando: `omp`; fork do Pi com repositório próprio.",
          "Plataformas: macOS, Linux e Windows.",
          "Modelos locais: Ollama, llama.cpp, LM Studio e os modelos no dispositivo da Apple.",
          "Preço: gratuito sob MIT; o provedor na nuvem cobra o próprio uso.",
          "Manutenção: a versão 19.9.1 é de 30 de dezembro de 2026 e o repositório recebeu um push em 1º de janeiro de 2027."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Baseado no site, na documentação e no repositório, lidos em 25 de dezembro de 2026. A PromptQuorum não executou o Oh My Pi, por isso não avalia qualidade nem velocidade. Dados de versão conferidos novamente em 1º de janeiro de 2027."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o Oh My Pi",
        "content": "**Escolha um modo de aprovação e decida quais conexões de saída desligar.**",
        "items": [
          "O que a instalação rápida não mostra: segundo a [documentação de aprovações](https://omp.sh/docs/approvals), o modo padrão `yolo` aprova comandos e escritas sem perguntar.",
          "Conexões padrão: a [página de privacidade](https://omp.sh/docs/privacy) diz que a verificação de atualizações e o catálogo de modelos ficam ativos até você desligá-los.",
          "Cuidado: segundo o [README](https://github.com/can1357/oh-my-pi), ao abrir um repositório são carregados ajustes, hooks, ferramentas e a configuração MCP do projeto.",
          "Alternativas: [OpenCode](/pt/power-local-llm/opencode-review) se quiser também um app de desktop, [Aider](/pt/power-local-llm/aider-review) para programar em par com git, [Cline](/pt/power-local-llm/cline-review) se trabalha no VS Code.",
          "O que esta página acrescenta: o padrão de aprovação, as conexões de saída e os termos da empresa em um só lugar."
        ],
        "note": "Lido em 25 de dezembro de 2026."
      },
      "overview": {
        "id": "what-is",
        "title": "O que é o Oh My Pi?",
        "content": [
          "**O Oh My Pi é um agente de código com execução de código, servidores de linguagem, depurador e subagentes que trabalham em worktrees isolados.** O site do projeto cita mais de 60 provedores.",
          "Ele lê arquivos do projeto como `AGENTS.md`, `CLAUDE.md` e pastas `.claude/`, para que a equipe reaproveite instruções existentes."
        ]
      },
      "getIt": {
        "id": "get-it",
        "itemHeadings": true,
        "title": "Como obter",
        "content": [
          "**A instalação é pelo terminal, com script ou gerenciador de pacotes; as versões trazem binários com arquivo de somas de verificação.**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "macOS, Linux",
            "Como obter": "`curl -fsSL https://omp.sh/install | sh` ([instruções](https://omp.sh/docs/install))"
          },
          {
            "Opção": "Windows",
            "Como obter": "`irm https://omp.sh/install.ps1 | iex` no PowerShell"
          },
          {
            "Opção": "Pacotes",
            "Como obter": "Homebrew, Bun, Nix ou mise ([instruções](https://omp.sh/docs/install))"
          },
          {
            "Opção": "Binários",
            "Como obter": "[Downloads](https://github.com/can1357/oh-my-pi/releases) com somas SHA-256"
          },
          {
            "Opção": "Preço",
            "Como obter": "Gratuito; provedores de modelos cobram à parte"
          },
          {
            "Opção": "Site",
            "Como obter": "[omp.sh](https://omp.sh)"
          },
          {
            "Opção": "Privacidade",
            "Como obter": "[O que sai do seu computador](https://omp.sh/docs/privacy) e [política da Stencil](https://stencil.so/legal/privacy)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[can1357/oh-my-pi](https://github.com/can1357/oh-my-pi)"
          }
        ],
        "note": "É preciso usar o terminal. A instalação automática de atualizações vem desligada; a verificação vem ligada."
      },
      "setup": {
        "id": "setup",
        "title": "Primeiros passos: instalação",
        "content": [
          "**Os passos seguem o [README](https://github.com/can1357/oh-my-pi#readme); é preciso um terminal no macOS, Linux ou Windows.**"
        ],
        "numberedItems": [
          "macOS ou Linux: execute `curl -fsSL https://omp.sh/install | sh`, ou use brew install can1357/tap/omp.",
          "Windows: execute `irm https://omp.sh/install.ps1 | iex` no PowerShell.",
          "Com Bun: bun install -g @oh-my-pi/pi-coding-agent (Bun 1.4.4 ou posterior).",
          "Defina o modo de aprovação: tools.approvalMode: write em ~/.omp/agent/config.yml ou em /settings.",
          "Inicie um motor local ou entre com /login, rode omp no projeto e escolha o modelo com /model."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Recursos descritos pelas fontes",
        "content": [
          "**Vêm do README e da documentação.**"
        ],
        "items": [
          "**Edição e execução.** Alterações em arquivos, shell e sessões persistentes de Python e Bun.",
          "**Entendimento do código.** Servidores de linguagem e depurador.",
          "**Subagentes.** Trabalho em paralelo em worktrees isolados.",
          "**Modos de aprovação.** `always-ask`, `always-ask-cached`, `write` e `yolo`.",
          "**Controle do computador.** Um recurso que controla janelas e entrada na sua máquina; desligado por padrão segundo a documentação."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Suporte a modelos locais",
        "content": [
          "**Segundo a documentação, o omp funciona com Ollama, llama.cpp, LM Studio e Apple Foundation Models e os detecta sem login.**",
          "O [README](https://github.com/can1357/oh-my-pi#readme) cita ainda vLLM e LiteLLM e mostra como adicionar qualquer servidor compatível com OpenAI em ~/.omp/agent/models.yml."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemplos de uso",
        "content": [
          "**Formas de uso documentadas no README:**"
        ],
        "items": [
          "Interativo: rode omp na pasta do projeto e descreva a tarefa.",
          "Uma única vez: omp -p responde a um pedido e encerra.",
          "Revisão de código: /review dá um veredito com problemas classificados de P0 a P3.",
          "Dentro de um editor como o Zed, pelo Agent Client Protocol."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "content": [
          "**Da [documentação de aprovações](https://omp.sh/docs/approvals) e do [README](https://github.com/can1357/oh-my-pi#readme):**"
        ],
        "items": [
          "Manter o modo yolo em código importante: mude para write ou always-ask.",
          "Tratar aprovações como sandbox: comandos aprovados usam o acesso da sua conta.",
          "Abrir direto o repositório de um desconhecido: ajustes, hooks e configuração MCP são carregados. Inicie de uma pasta sua com --cwd e --untrusted-project.",
          "Confiar no --offline para bloquear a rede: segundo a documentação, não é um firewall.",
          "No Alpine Linux, instale antes libstdc++ e libgcc."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**A [página de privacidade](https://omp.sh/docs/privacy) diz que as solicitações vão direto ao provedor escolhido e que o omp não tem análise de uso nem relatórios de falha em segundo plano.** As transcrições ficam em `~/.omp`. Com um motor local, os prompts ficam no servidor de modelos que você indicar.",
          "Relatórios automáticos de erros pedem consentimento antes e compartilhar sessões é um comando manual. A [política de privacidade da Stencil](https://stencil.so/legal/privacy) diz que o conteúdo pode ser usado para treinar modelos, salvo se você recusar nas configurações da conta, e que entradas com sua própria chave de API vão direto ao provedor."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Com um provedor na nuvem, seu código vai para ele sob os termos dele. Segundo a documentação, a opção `--offline` não é um firewall."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quem serve",
        "items": [
          "**Quem usa terminal e tem um servidor de modelos local** e quer um agente com depurador e servidores de linguagem.",
          "**Desenvolvedores dispostos a definir um modo de aprovação** antes de mexer em código importante.",
          "**Equipes com arquivos de instruções para agentes** que desejam reaproveitar."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "O que conferir antes de usar",
        "items": [
          "**Aprovações não são sandbox.** Segundo a documentação, um comando aprovado roda com o acesso normal da sua conta a arquivos e rede.",
          "**Hardware.** A memória necessária depende do modelo local; confira antes o tamanho dele."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concorrentes e alternativas",
        "columns": [
          "Aplicativo",
          "Plataformas",
          "Preço / licença",
          "Principal diferença"
        ],
        "rows": [
          {
            "Aplicativo": "[OpenCode](/pt/power-local-llm/opencode-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Preço / licença": "Núcleo gratuito / MIT",
            "Principal diferença": "Agente de terminal com app de desktop e serviço pago de modelos"
          },
          {
            "Aplicativo": "[Aider](/pt/power-local-llm/aider-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Preço / licença": "Gratuito / Apache 2.0",
            "Principal diferença": "Programação em par no terminal baseada em commits git"
          },
          {
            "Aplicativo": "[Cline](/pt/power-local-llm/cline-review)",
            "Plataformas": "VS Code, JetBrains",
            "Preço / licença": "Gratuito / Apache 2.0",
            "Principal diferença": "Agente que trabalha dentro do editor"
          }
        ],
        "note": "Confira os termos atuais de cada projeto."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Oh My Pi é o mesmo que o Pi?",
            "a": "Não. É um fork do Pi, de Mario Zechner, com repositório, versões e site próprios."
          },
          {
            "q": "Funciona sem conta na nuvem?",
            "a": "Sim, com um motor local como o Ollama. Segundo a documentação, a detecção não exige login nem arquivo de configuração."
          },
          {
            "q": "Quem está por trás?",
            "a": "O site e os termos citam a Stencil Labs, Inc., descrita nos termos como uma empresa de Delaware."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O Oh My Pi combina com quem usa terminal e quer um agente completo com modelos locais ou na nuvem. Defina um modo de aprovação antes da primeira tarefa real, revise as conexões de saída e confira os resultados."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site do Oh My Pi](https://omp.sh) — site do projeto, lido em 25 de dezembro de 2026.",
          "[README](https://github.com/can1357/oh-my-pi) — fork, recursos e instalação.",
          "[Aprovações](https://omp.sh/docs/approvals), [privacidade](https://omp.sh/docs/privacy) e [provedores](https://omp.sh/docs/providers) — padrões, fluxo de dados e motores locais.",
          "[Termos da Stencil](https://stencil.so/legal/terms) e [política de privacidade](https://stencil.so/legal/privacy) — empresa e dados.",
          "[Versão 19.9.1](https://github.com/can1357/oh-my-pi/releases/tag/v19.9.1) — 30 de dezembro de 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[Análise do OpenCode](/pt/power-local-llm/opencode-review) — um agente de terminal com app de desktop.",
          "[Análise do Aider](/pt/power-local-llm/aider-review) — programação em par com git no terminal.",
          "[Análise do Cline](/pt/power-local-llm/cline-review) — um agente dentro do seu editor.",
          "[Diretório de software de IA local](/pt/directory) — o catálogo completo de ferramentas de IA local."
        ]
      }
    }
  },
  "ja": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Coding Assistants",
    "title": "Oh My Pi：ローカルモデル対応のターミナル開発エージェント",
    "seoTitle": "Oh My Pi：ローカルモデル対応のターミナル開発エージェント",
    "intro": "`omp`コマンドで起動するOh My Piは、Stencil Labsが公開するMITライセンスのターミナル型コーディングエージェントです。Mario Zechner氏のPiからのフォークで、Piとは別の製品です。最新版は2026年12月30日付の19.9.1です。",
    "metaDescription": "Oh My Pi（omp）は、Ollama、llama.cpp、LM Studio経由でローカルモデルを使える無料のターミナル用コーディングエージェントです。承認モードと設定を解説します。",
    "twitterDescription": "Oh My Pi（omp）は、Ollama、llama.cpp、LM Studio経由でローカルモデルを使える無料のターミナル用コーディングエージェントです。承認モードと設定を解説します。",
    "audience": "ローカルまたはクラウドのモデルで使うターミナル型エージェントを選ぶ開発者で、確認なしに何をするか知りたい人向け。",
    "readTime": "5分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "oh my pi",
    "targetKeywords": [
      "oh my pi",
      "omp コーディングエージェント",
      "oh-my-pi ollama",
      "omp.sh",
      "ローカルAI コーディング"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Oh My PiはOllama、llama.cpp、LM Studio経由のローカルモデルも使える無料のターミナル型コーディングエージェントです。** **確認なしで実行する範囲は自分で選べます。初期設定の承認モード`yolo`はファイル編集とコマンドを承認し、`write`や`always-ask`にすると確認が入ります。**",
    "quickAnswerTop": {
      "ja": {
        "question": "Oh My Piはコマンド実行前に確認しますか？",
        "answer": "承認機能のドキュメントによると、初期設定では確認しません。`tools.approvalMode`を`always-ask`か`write`にすると、コマンド実行前に確認されます。",
        "bullets": [
          "ドキュメントでは初期値は`yolo`で、読み取り・書き込み・実行をすべて自動承認します。",
          "個別の拒否・確認ルールと制限フォルダーは引き続き適用されます。",
          "Ollama、llama.cpp、LM Studioは既定のアドレスで自動検出されます。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "クイック回答",
        "anchor": "quick-answer"
      },
      {
        "label": "Oh My Piをインストールする前に",
        "anchor": "before-you-install"
      },
      {
        "label": "Oh My Piとは",
        "anchor": "what-is"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "はじめ方：導入手順",
        "anchor": "setup"
      },
      {
        "label": "情報源に記載された機能",
        "anchor": "key-features"
      },
      {
        "label": "ローカルモデルへの対応",
        "anchor": "local-models"
      },
      {
        "label": "使用例",
        "anchor": "usage-examples"
      },
      {
        "label": "よくある失敗",
        "anchor": "common-mistakes"
      },
      {
        "label": "データの流れとプライバシー",
        "anchor": "privacy"
      },
      {
        "label": "向いている人",
        "anchor": "who-should-use"
      },
      {
        "label": "使う前に確認したいこと",
        "anchor": "who-should-not-use"
      },
      {
        "label": "競合と代替ツール",
        "anchor": "vs-alternatives"
      },
      {
        "label": "よくある質問",
        "anchor": "faq"
      },
      {
        "label": "結論",
        "anchor": "verdict"
      },
      {
        "label": "情報源",
        "anchor": "sources"
      },
      {
        "label": "関連記事",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "tldr",
        "title": "重要ポイント",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Oh My Piは、選んだ言語モデルを使ってプロジェクトを読み、ファイルを編集し、コマンドを実行するターミナル型エージェントです。"
          },
          {
            "type": "plain-terms",
            "text": "ターミナルで開発の依頼を書くと、自分のPC上のモデルかクラウド事業者のモデルを使って、エージェントがファイルを操作します。"
          }
        ],
        "items": [
          "コマンドは`omp`。Piのフォークで、独自のリポジトリで開発されています。",
          "対応OSはmacOS、Linux、Windowsです。",
          "ローカルモデルはOllama、llama.cpp、LM Studio、Appleのオンデバイスモデルに対応します。",
          "料金は無料（MIT）。クラウドのモデル利用料は各事業者に支払います。",
          "保守状況：19.9.1は2026年12月30日付で、2027年1月1日にもリポジトリへのプッシュがありました。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "公式サイト、ドキュメント、リポジトリを2026年12月25日に確認した内容です。PromptQuorumは実行していないため、出力品質と速度は評価していません。リリース情報は2027年1月1日に再確認しました。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Oh My Piをインストールする前に",
        "content": "**承認モードを決め、止める外部通信を選んでください。**",
        "items": [
          "手早い導入では気づきにくい点：[承認のドキュメント](https://omp.sh/docs/approvals)によると、初期モード`yolo`はシェルコマンドと書き込みを確認なしで許可します。",
          "初期状態の通信：[プライバシーのページ](https://omp.sh/docs/privacy)では、起動時の更新確認とモデル一覧の取得は無効にするまで動くとされています。",
          "注意点：[README](https://github.com/can1357/oh-my-pi)によると、リポジトリを開くとプロジェクトの設定、フック、ツール、MCP設定が読み込まれます。",
          "代替候補：デスクトップ版も欲しいなら[OpenCode](/ja/power-local-llm/opencode-review)、gitを軸にしたペア開発なら[Aider](/ja/power-local-llm/aider-review)、VS Codeなら[Cline](/ja/power-local-llm/cline-review)。",
          "このページで分かること：承認の初期値、外部通信、運営会社の規約をまとめて確認できます。"
        ],
        "note": "2026年12月25日に確認。"
      },
      "overview": {
        "id": "what-is",
        "title": "Oh My Piとは",
        "content": [
          "**Oh My Piはコード実行、言語サーバー、デバッガー、分離されたworktreeで動くサブエージェントを備えたコーディングエージェントです。** 公式サイトでは60を超えるプロバイダーを挙げています。",
          "`AGENTS.md`、`CLAUDE.md`、`.claude/`フォルダーなどを読むため、チームの既存の指示ファイルを再利用できます。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "itemHeadings": true,
        "title": "入手方法",
        "content": [
          "**ターミナルからスクリプトまたはパッケージマネージャーで導入します。リリースにはチェックサム付きのバイナリがあります。**"
        ],
        "columns": [
          "項目",
          "入手先"
        ],
        "rows": [
          {
            "項目": "macOS、Linux",
            "入手先": "`curl -fsSL https://omp.sh/install | sh`（[手順](https://omp.sh/docs/install)）"
          },
          {
            "項目": "Windows",
            "入手先": "PowerShellで`irm https://omp.sh/install.ps1 | iex`"
          },
          {
            "項目": "パッケージ",
            "入手先": "Homebrew、Bun、Nix、mise（[手順](https://omp.sh/docs/install)）"
          },
          {
            "項目": "バイナリ",
            "入手先": "SHA-256付きの[リリース](https://github.com/can1357/oh-my-pi/releases)"
          },
          {
            "項目": "料金",
            "入手先": "無料。モデル利用料は別途"
          },
          {
            "項目": "公式サイト",
            "入手先": "[omp.sh](https://omp.sh)"
          },
          {
            "項目": "プライバシー",
            "入手先": "[外部に出るデータ](https://omp.sh/docs/privacy)と[Stencilのポリシー](https://stencil.so/legal/privacy)"
          },
          {
            "項目": "ソースコード",
            "入手先": "[can1357/oh-my-pi](https://github.com/can1357/oh-my-pi)"
          }
        ],
        "note": "ターミナルが必要です。更新の自動インストールは初期状態で無効、更新確認は有効です。"
      },
      "setup": {
        "id": "setup",
        "title": "はじめ方：導入手順",
        "content": [
          "**手順は[README](https://github.com/can1357/oh-my-pi#readme)に沿っています。macOS、Linux、Windowsのターミナルが必要です。**"
        ],
        "numberedItems": [
          "macOS・Linux：`curl -fsSL https://omp.sh/install | sh` を実行するか、brew install can1357/tap/omp を使います。",
          "Windows：PowerShellで `irm https://omp.sh/install.ps1 | iex` を実行します。",
          "Bunの場合：bun install -g @oh-my-pi/pi-coding-agent（Bun 1.4.4以降）。",
          "承認モードを設定します。~/.omp/agent/config.yml に tools.approvalMode: write を書くか /settings を使います。",
          "ローカルエンジンを起動するか /login でサインインし、プロジェクトで omp を実行して /model でモデルを選びます。"
        ]
      },
      "features": {
        "id": "key-features",
        "title": "情報源に記載された機能",
        "content": [
          "**以下はREADMEとドキュメントの記載です。**"
        ],
        "items": [
          "**編集と実行。** ファイル編集、シェル、状態を保つPythonとBunのセッション。",
          "**コード解析。** 言語サーバーとデバッガーに対応。",
          "**サブエージェント。** 分離したworktreeで並行作業。",
          "**承認モード。** `always-ask`、`always-ask-cached`、`write`、`yolo`。",
          "**PC操作。** ウィンドウと入力を操作する機能。設定ドキュメントでは初期状態で無効です。"
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "ローカルモデルへの対応",
        "content": [
          "**ドキュメントによると、ompはOllama、llama.cpp、LM Studio、Apple Foundation Modelsに対応し、ログインなしで自動検出します。**",
          "[README](https://github.com/can1357/oh-my-pi#readme)はvLLMとLiteLLMも挙げ、OpenAI互換サーバーを ~/.omp/agent/models.yml に追加する方法を示しています。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用例",
        "content": [
          "**READMEに記載の使い方：**"
        ],
        "items": [
          "対話型：プロジェクトのフォルダーで omp を実行して課題を伝えます。",
          "単発：omp -p は1回の指示に答えて終了します。",
          "コードレビュー：/review はP0〜P3に分けた指摘と判定を返します。",
          "ZedなどのエディタでAgent Client Protocol経由で使います。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくある失敗",
        "content": [
          "**[承認のドキュメント](https://omp.sh/docs/approvals)と[README](https://github.com/can1357/oh-my-pi#readme)より：**"
        ],
        "items": [
          "大事なコードで初期設定のyoloのまま使う：writeかalways-askに切り替えます。",
          "承認をサンドボックスと考える：承認されたコマンドはアカウントの権限で動きます。",
          "他人のリポジトリを直接開く：プロジェクト設定、フック、MCP設定が読み込まれます。自分のフォルダーから --cwd と --untrusted-project で起動します。",
          "--offlineで通信が遮断できると考える：ドキュメントによるとファイアウォールではありません。",
          "Alpine Linuxでは先に libstdc++ と libgcc を入れます。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**[プライバシーのページ](https://omp.sh/docs/privacy)によると、リクエストは選んだモデル事業者へ直接送られ、ompはバックグラウンドの利用解析やクラッシュ報告を行いません。** 会話記録は`~/.omp`に保存されます。ローカルエンジンなら、プロンプトは指定したモデルサーバー内にとどまります。",
          "自動の不具合報告は事前に同意を求め、セッション共有は手動コマンドです。[Stencilのプライバシーポリシー](https://stencil.so/legal/privacy)では、アカウント設定で拒否しない限りコンテンツをモデル学習に使う場合があること、自分のAPIキーを使う入力は事業者へ直接送られることが記されています。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "クラウド事業者を使う場合、コードはその規約のもとで送信されます。ドキュメントによると`--offline`はファイアウォールではありません。"
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "向いている人",
        "items": [
          "**ローカルのモデルサーバーがあるターミナル利用者**で、デバッガーや言語サーバー対応を求める人。",
          "**大事なコードで使う前に承認モードを設定できる開発者。**",
          "**エージェント向けの指示ファイルがすでにあるチーム。**"
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "使う前に確認したいこと",
        "items": [
          "**承認はサンドボックスではありません。** ドキュメントによると、承認されたコマンドはあなたのアカウントの通常のファイル・ネットワーク権限で実行されます。",
          "**ハードウェア。** 必要なメモリは使うローカルモデル次第なので、先にモデルのサイズを確認してください。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合と代替ツール",
        "columns": [
          "アプリ",
          "対応環境",
          "価格・ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[OpenCode](/ja/power-local-llm/opencode-review)",
            "対応環境": "macOS、Windows、Linux",
            "価格・ライセンス": "本体無料 / MIT",
            "主な違い": "デスクトップ版と有料モデルサービスもあるエージェント"
          },
          {
            "アプリ": "[Aider](/ja/power-local-llm/aider-review)",
            "対応環境": "macOS、Windows、Linux",
            "価格・ライセンス": "無料 / Apache 2.0",
            "主な違い": "gitコミットを軸にしたターミナルのペア開発"
          },
          {
            "アプリ": "[Cline](/ja/power-local-llm/cline-review)",
            "対応環境": "VS Code、JetBrains",
            "価格・ライセンス": "無料 / Apache 2.0",
            "主な違い": "エディター内で動くエージェント"
          }
        ],
        "note": "各プロジェクトの最新の条件を確認してください。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Oh My PiはPiと同じですか？",
            "a": "いいえ。Mario Zechner氏のPiのフォークで、リポジトリ、リリース、サイトは別です。"
          },
          {
            "q": "クラウドのアカウントなしで使えますか？",
            "a": "はい。Ollamaなどのローカルエンジンを使えます。ドキュメントによると、検出にログインや設定ファイルは不要です。"
          },
          {
            "q": "運営は誰ですか？",
            "a": "サイトと規約にはStencil Labs, Inc.の名があり、規約ではデラウェア州法人とされています。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": "Oh My Piは、ローカルやクラウドのモデルで多機能なエージェントを使いたいターミナル利用者向けです。実作業の前に承認モードを設定し、外部通信の設定を見直し、結果を確認してください。"
      },
      "sources": {
        "id": "sources",
        "title": "情報源",
        "items": [
          "[Oh My Pi公式サイト](https://omp.sh) — 2026年12月25日確認。",
          "[README](https://github.com/can1357/oh-my-pi) — フォークの経緯、機能、導入。",
          "[承認](https://omp.sh/docs/approvals)、[プライバシー](https://omp.sh/docs/privacy)、[プロバイダー](https://omp.sh/docs/providers) — 初期値、データの流れ、ローカルエンジン。",
          "[Stencil利用規約](https://stencil.so/legal/terms)と[プライバシーポリシー](https://stencil.so/legal/privacy) — 会社とデータの扱い。",
          "[19.9.1リリース](https://github.com/can1357/oh-my-pi/releases/tag/v19.9.1) — 2026年12月30日。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[OpenCodeレビュー](/ja/power-local-llm/opencode-review) — デスクトップ版もあるターミナルエージェント。",
          "[Aiderレビュー](/ja/power-local-llm/aider-review) — gitを使うターミナルのペア開発。",
          "[Clineレビュー](/ja/power-local-llm/cline-review) — エディター内で動くエージェント。",
          "[ローカルAIソフトウェア一覧](/ja/directory) — ローカルAIツールの総合カタログです。"
        ]
      }
    }
  },
  "zh": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Coding Assistants",
    "title": "Oh My Pi：支持本地模型的终端编码代理",
    "seoTitle": "Oh My Pi：支持本地模型的终端编码代理",
    "intro": "Oh My Pi 用 `omp` 命令运行，是 Stencil Labs 发布的 MIT 许可终端编程智能体。它是 Mario Zechner 的 Pi 的分支项目，与 Pi 是不同的产品。最新版本为 2026 年 12 月 30 日的 19.9.1。",
    "metaDescription": "Oh My Pi（omp）是免费的终端编码代理，可通过 Ollama、llama.cpp 或 LM Studio 使用本地模型。介绍审批模式与设置。",
    "twitterDescription": "Oh My Pi（omp）是免费的终端编码代理，可通过 Ollama、llama.cpp 或 LM Studio 使用本地模型。介绍审批模式与设置。",
    "audience": "为本地或云端模型挑选终端智能体、并想知道它在不询问的情况下能做什么的开发者。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "oh my pi",
    "targetKeywords": [
      "oh my pi",
      "omp 编程智能体",
      "oh-my-pi ollama",
      "omp.sh",
      "本地AI 编程助手"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Oh My Pi 是免费的终端编程智能体，可通过 Ollama、llama.cpp 或 LM Studio 使用本地模型。** **哪些操作不经询问由你决定：默认审批模式 `yolo` 会批准文件修改和命令，改用 `write` 或 `always-ask` 则会先询问。**",
    "quickAnswerTop": {
      "zh": {
        "question": "Oh My Pi 执行命令前会询问吗？",
        "answer": "根据审批文档，默认不会。把 `tools.approvalMode` 设为 `always-ask` 或 `write`，执行命令前就会请求确认。",
        "bullets": [
          "文档列出的默认值是 `yolo`，读取、写入和执行类工具全部自动批准。",
          "单独设置的拒绝或询问规则以及受限文件夹依然有效。",
          "Ollama、llama.cpp 和 LM Studio 在默认地址上会被自动发现。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "快速解答",
        "anchor": "quick-answer"
      },
      {
        "label": "安装 Oh My Pi 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "Oh My Pi 是什么？",
        "anchor": "what-is"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "快速上手：安装步骤",
        "anchor": "setup"
      },
      {
        "label": "资料中描述的功能",
        "anchor": "key-features"
      },
      {
        "label": "本地模型支持",
        "anchor": "local-models"
      },
      {
        "label": "使用示例",
        "anchor": "usage-examples"
      },
      {
        "label": "常见错误",
        "anchor": "common-mistakes"
      },
      {
        "label": "数据流向与隐私",
        "anchor": "privacy"
      },
      {
        "label": "适合哪些人",
        "anchor": "who-should-use"
      },
      {
        "label": "使用前需确认的事项",
        "anchor": "who-should-not-use"
      },
      {
        "label": "同类产品与替代方案",
        "anchor": "vs-alternatives"
      },
      {
        "label": "常见问题",
        "anchor": "faq"
      },
      {
        "label": "结论",
        "anchor": "verdict"
      },
      {
        "label": "资料来源",
        "anchor": "sources"
      },
      {
        "label": "相关阅读",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "tldr",
        "title": "核心要点",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Oh My Pi 是一个终端智能体，用你选择的语言模型读取项目、编辑文件并执行命令。"
          },
          {
            "type": "plain-terms",
            "text": "你在终端里描述编程任务，智能体借助本机模型或云端服务商的模型处理你的文件。"
          }
        ],
        "items": [
          "命令为 `omp`；它是 Pi 的分支，有独立仓库。",
          "支持 macOS、Linux 和 Windows。",
          "本地模型支持 Ollama、llama.cpp、LM Studio 以及 Apple 设备端模型。",
          "价格：MIT 许可免费；云端模型费用由服务商另行收取。",
          "维护情况：19.9.1 发布于 2026 年 12 月 30 日，仓库在 2027 年 1 月 1 日仍有推送。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "内容依据 2026 年 12 月 25 日查阅的官网、文档和仓库。PromptQuorum 没有运行过 Oh My Pi，因此不评价输出质量和速度。版本数据已于 2027 年 1 月 1 日复查。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 Oh My Pi 之前",
        "content": "**先选定审批模式，并决定关闭哪些对外连接。**",
        "items": [
          "快速安装时看不出来的一点：根据[审批文档](https://omp.sh/docs/approvals)，默认的 `yolo` 模式无需确认即可执行命令和写入文件。",
          "默认连接：[隐私页面](https://omp.sh/docs/privacy)说明，启动时的更新检查和模型目录下载在关闭前会一直进行。",
          "注意：据 [README](https://github.com/can1357/oh-my-pi)，打开仓库时会加载项目的设置、钩子、工具和 MCP 配置。",
          "替代方案：想要桌面应用可看 [OpenCode](/zh/power-local-llm/opencode-review)，以 git 为中心的结对编程可看 [Aider](/zh/power-local-llm/aider-review)，使用 VS Code 可看 [Cline](/zh/power-local-llm/cline-review)。",
          "本页补充的内容：把审批默认值、对外连接和公司条款放在一处。"
        ],
        "note": "查阅日期：2026 年 12 月 25 日。"
      },
      "overview": {
        "id": "what-is",
        "title": "Oh My Pi 是什么？",
        "content": [
          "**Oh My Pi 是带代码执行、语言服务器、调试器以及在独立工作树中运行的子智能体的编程智能体。** 项目官网称支持 60 多家服务商。",
          "它会读取 `AGENTS.md`、`CLAUDE.md` 和 `.claude/` 文件夹等项目文件，团队可沿用已有的指令。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "itemHeadings": true,
        "title": "获取方式",
        "content": [
          "**通过终端用脚本或包管理器安装；发布版本提供二进制文件和校验和文件。**"
        ],
        "columns": [
          "项目",
          "获取方式"
        ],
        "rows": [
          {
            "项目": "macOS、Linux",
            "获取方式": "`curl -fsSL https://omp.sh/install | sh`（[说明](https://omp.sh/docs/install)）"
          },
          {
            "项目": "Windows",
            "获取方式": "在 PowerShell 中运行 `irm https://omp.sh/install.ps1 | iex`"
          },
          {
            "项目": "软件包",
            "获取方式": "Homebrew、Bun、Nix 或 mise（[说明](https://omp.sh/docs/install)）"
          },
          {
            "项目": "二进制文件",
            "获取方式": "附 SHA-256 的[发布下载](https://github.com/can1357/oh-my-pi/releases)"
          },
          {
            "项目": "价格",
            "获取方式": "免费；模型费用另计"
          },
          {
            "项目": "官网",
            "获取方式": "[omp.sh](https://omp.sh)"
          },
          {
            "项目": "隐私",
            "获取方式": "[哪些数据离开本机](https://omp.sh/docs/privacy)与 [Stencil 隐私政策](https://stencil.so/legal/privacy)"
          },
          {
            "项目": "源代码",
            "获取方式": "[can1357/oh-my-pi](https://github.com/can1357/oh-my-pi)"
          }
        ],
        "note": "需要使用终端。自动安装更新默认关闭，更新检查默认开启。"
      },
      "setup": {
        "id": "setup",
        "title": "快速上手：安装步骤",
        "content": [
          "**步骤依据 [README](https://github.com/can1357/oh-my-pi#readme)；需要在 macOS、Linux 或 Windows 上使用终端。**"
        ],
        "numberedItems": [
          "macOS 或 Linux：运行 `curl -fsSL https://omp.sh/install | sh`，或使用 brew install can1357/tap/omp。",
          "Windows：在 PowerShell 中运行 `irm https://omp.sh/install.ps1 | iex`。",
          "使用 Bun：bun install -g @oh-my-pi/pi-coding-agent（Bun 1.4.4 及以上）。",
          "设置审批模式：在 ~/.omp/agent/config.yml 写入 tools.approvalMode: write，或使用 /settings。",
          "启动本地引擎或用 /login 登录，在项目中运行 omp，用 /model 选择模型。"
        ]
      },
      "features": {
        "id": "key-features",
        "title": "资料中描述的功能",
        "content": [
          "**以下内容来自 README 和文档。**"
        ],
        "items": [
          "**编辑与执行。** 修改文件、shell，以及持久化的 Python 和 Bun 会话。",
          "**代码理解。** 支持语言服务器和调试器。",
          "**子智能体。** 在独立工作树中并行工作。",
          "**审批模式。** `always-ask`、`always-ask-cached`、`write` 和 `yolo`。",
          "**电脑控制。** 可操作本机窗口和输入的功能；设置文档显示默认关闭。"
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "本地模型支持",
        "content": [
          "**文档称 omp 支持 Ollama、llama.cpp、LM Studio 和 Apple Foundation Models，无需登录即可自动发现。**",
          "[README](https://github.com/can1357/oh-my-pi#readme) 还列出 vLLM 和 LiteLLM，并说明如何在 ~/.omp/agent/models.yml 中添加任意 OpenAI 兼容服务。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用示例",
        "content": [
          "**README 记载的运行方式：**"
        ],
        "items": [
          "交互模式：在项目文件夹中运行 omp 并描述任务。",
          "一次性：omp -p 回答一条指令后退出。",
          "代码审查：/review 给出结论，问题按 P0 到 P3 分级。",
          "通过 Agent Client Protocol 在 Zed 等编辑器中使用。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "content": [
          "**来自[审批文档](https://omp.sh/docs/approvals)和 [README](https://github.com/can1357/oh-my-pi#readme)：**"
        ],
        "items": [
          "在重要代码上保留默认的 yolo：改用 write 或 always-ask。",
          "把审批当作沙箱：获批命令拥有你账户的权限。",
          "直接打开陌生人的仓库：项目设置、钩子和 MCP 配置会被加载。请从自己的文件夹用 --cwd 和 --untrusted-project 启动。",
          "依赖 --offline 阻断网络：文档说明它不是防火墙。",
          "在 Alpine Linux 上需先安装 libstdc++ 和 libgcc。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**[隐私页面](https://omp.sh/docs/privacy)称请求直接发送给你选择的模型服务商，omp 没有后台使用分析或崩溃上报。** 会话记录保存在 `~/.omp`。使用本地引擎时，提示词停留在你指定的模型服务器上。",
          "自动缺陷报告会先征求同意，会话分享是手动命令。[Stencil 隐私政策](https://stencil.so/legal/privacy)称，除非你在账户设置中选择退出，内容可能用于模型训练；使用自己的 API 密钥时，输入直接发给服务商。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "使用云端服务商时，代码按其条款发送给对方。文档说明 `--offline` 并不是防火墙。"
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "适合哪些人",
        "items": [
          "**有本地模型服务器的终端用户**，希望智能体带调试器和语言服务器支持。",
          "**愿意在处理重要代码前设定审批模式的开发者。**",
          "**已有智能体指令文件并想沿用的团队。**"
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "使用前需确认的事项",
        "items": [
          "**审批并不是沙箱。** 文档说明，获批的命令以你账户的正常文件和网络权限运行。",
          "**硬件。** 所需内存取决于你运行的本地模型，请先确认模型大小。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "同类产品与替代方案",
        "columns": [
          "应用",
          "平台",
          "价格 / 许可证",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[OpenCode](/zh/power-local-llm/opencode-review)",
            "平台": "macOS、Windows、Linux",
            "价格 / 许可证": "核心免费 / MIT",
            "主要区别": "带桌面应用和付费模型服务的终端智能体"
          },
          {
            "应用": "[Aider](/zh/power-local-llm/aider-review)",
            "平台": "macOS、Windows、Linux",
            "价格 / 许可证": "免费 / Apache 2.0",
            "主要区别": "围绕 git 提交的终端结对编程工具"
          },
          {
            "应用": "[Cline](/zh/power-local-llm/cline-review)",
            "平台": "VS Code、JetBrains",
            "价格 / 许可证": "免费 / Apache 2.0",
            "主要区别": "在编辑器内工作的智能体"
          }
        ],
        "note": "请查看各项目的现行条款。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Oh My Pi 和 Pi 是一回事吗？",
            "a": "不是。它是 Mario Zechner 的 Pi 的分支，有自己的仓库、版本和网站。"
          },
          {
            "q": "没有云端账户能用吗？",
            "a": "可以，使用 Ollama 等本地引擎即可。文档称发现它无需登录或配置文件。"
          },
          {
            "q": "背后是谁？",
            "a": "官网和条款写明 Stencil Labs, Inc.，条款称其为特拉华州公司。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "Oh My Pi 适合想在本地或云端模型上使用功能丰富智能体的终端用户。开始实际任务前先设定审批模式，检查对外连接设置，并核对结果。"
      },
      "sources": {
        "id": "sources",
        "title": "资料来源",
        "items": [
          "[Oh My Pi 官网](https://omp.sh) — 2026 年 12 月 25 日查阅。",
          "[README](https://github.com/can1357/oh-my-pi) — 分支说明、功能和安装。",
          "[审批](https://omp.sh/docs/approvals)、[隐私](https://omp.sh/docs/privacy)、[服务商](https://omp.sh/docs/providers) — 默认值、数据流向和本地引擎。",
          "[Stencil 服务条款](https://stencil.so/legal/terms)与[隐私政策](https://stencil.so/legal/privacy) — 公司与数据条款。",
          "[19.9.1 版本](https://github.com/can1357/oh-my-pi/releases/tag/v19.9.1) — 2026 年 12 月 30 日。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[OpenCode 评测](/zh/power-local-llm/opencode-review) — 带桌面应用的终端智能体。",
          "[Aider 评测](/zh/power-local-llm/aider-review) — 终端里基于 git 的结对编程。",
          "[Cline 评测](/zh/power-local-llm/cline-review) — 编辑器内的智能体。",
          "[本地 AI 软件目录](/zh/directory) — 收录本地 AI 工具的完整目录。"
        ]
      }
    }
  },
  "ar": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Coding Assistants",
    "title": "Oh My Pi: وكيل برمجة في الطرفية للنماذج المحلية",
    "seoTitle": "Oh My Pi: وكيل برمجة في الطرفية للنماذج المحلية",
    "intro": "‏Oh My Pi، الذي يُشغَّل بالأمر `omp`، وكيل برمجة للطرفية برخصة MIT تنشره Stencil Labs. وهو تفرّع من Pi لصاحبه Mario Zechner ومنتج مختلف عن Pi. أحدث إصدار هو 19.9.1 بتاريخ 30 ديسمبر 2026.",
    "metaDescription": "Oh My Pi (omp) وكيل برمجة مجاني في الطرفية يعمل مع نماذج محلية عبر Ollama أو llama.cpp أو LM Studio. أوضاع الموافقة والإعداد.",
    "twitterDescription": "Oh My Pi (omp) وكيل برمجة مجاني في الطرفية يعمل مع نماذج محلية عبر Ollama أو llama.cpp أو LM Studio. أوضاع الموافقة والإعداد.",
    "audience": "مطورون يختارون وكيلاً للطرفية مع نماذج محلية أو سحابية ويريدون معرفة ما يفعله دون سؤال.",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "oh my pi",
    "targetKeywords": [
      "oh my pi",
      "وكيل برمجة omp",
      "oh-my-pi ollama",
      "omp.sh",
      "وضع الموافقة oh my pi",
      "ذكاء اصطناعي محلي للبرمجة"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**‏Oh My Pi وكيل برمجة مجاني للطرفية يمكنه استخدام نماذج محلية عبر Ollama أو llama.cpp أو LM Studio.** **أنت تحدد ما يُنفَّذ دون سؤال: الوضع الافتراضي `yolo` يوافق على تعديل الملفات والأوامر، و`write` أو `always-ask` يضيفان طلبات تأكيد.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يسأل Oh My Pi قبل تنفيذ أمر؟",
        "answer": "ليس افتراضياً وفق وثائق الموافقات. اضبط `tools.approvalMode` على `always-ask` أو `write` ليطلب إذنك قبل الأوامر.",
        "bullets": [
          "تذكر الوثائق أن `yolo` هو الافتراضي، وهو يوافق على أدوات القراءة والكتابة والتنفيذ.",
          "تظل قواعد الرفض أو السؤال والمجلدات المقيّدة سارية.",
          "تُكتشف Ollama وllama.cpp وLM Studio تلقائياً على عناوينها الافتراضية."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "إجابة سريعة",
        "anchor": "quick-answer"
      },
      {
        "label": "قبل تثبيت Oh My Pi",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو Oh My Pi؟",
        "anchor": "what-is"
      },
      {
        "label": "طريقة الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "البدء: خطوات التثبيت",
        "anchor": "setup"
      },
      {
        "label": "الميزات كما تصفها المصادر",
        "anchor": "key-features"
      },
      {
        "label": "دعم النماذج المحلية",
        "anchor": "local-models"
      },
      {
        "label": "أمثلة على الاستخدام",
        "anchor": "usage-examples"
      },
      {
        "label": "أخطاء شائعة",
        "anchor": "common-mistakes"
      },
      {
        "label": "تدفق البيانات والخصوصية",
        "anchor": "privacy"
      },
      {
        "label": "لمن يناسب",
        "anchor": "who-should-use"
      },
      {
        "label": "نقاط للتحقق منها قبل الاستخدام",
        "anchor": "who-should-not-use"
      },
      {
        "label": "المنافسون والبدائل",
        "anchor": "vs-alternatives"
      },
      {
        "label": "الأسئلة الشائعة",
        "anchor": "faq"
      },
      {
        "label": "الخلاصة",
        "anchor": "verdict"
      },
      {
        "label": "المصادر",
        "anchor": "sources"
      },
      {
        "label": "قراءات ذات صلة",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "tldr",
        "title": "النقاط الرئيسية",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "‏Oh My Pi وكيل طرفية يقرأ مشروعك ويعدّل الملفات وينفّذ الأوامر بنموذج لغوي تختاره."
          },
          {
            "type": "plain-terms",
            "text": "تصف مهمة برمجية في الطرفية فيعمل الوكيل على ملفاتك بنموذج على جهازك أو لدى مزود سحابي."
          }
        ],
        "items": [
          "الأمر: `omp`، وهو تفرّع من Pi بمستودع مستقل.",
          "المنصات: macOS وLinux وWindows.",
          "النماذج المحلية: Ollama وllama.cpp وLM Studio ونماذج Apple على الجهاز.",
          "السعر: مجاني برخصة MIT، ويحاسبك المزود السحابي على استخدامه.",
          "الصيانة: الإصدار 19.9.1 بتاريخ 30 ديسمبر 2026، ووصلت دفعة إلى المستودع في 1 يناير 2027."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "استناداً إلى موقع المشروع ووثائقه ومستودعه في 25 ديسمبر 2026. لم تشغّل PromptQuorum البرنامج، لذا لا نقيّم جودة المخرجات ولا السرعة. أُعيد التحقق من بيانات الإصدار في 1 يناير 2027."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت Oh My Pi",
        "content": "**اختر وضع الموافقة وحدّد الاتصالات الخارجية التي ستوقفها.**",
        "items": [
          "ما لا يظهره التثبيت السريع: وفق [وثائق الموافقة](https://omp.sh/docs/approvals) يوافق الوضع الافتراضي `yolo` على أوامر الصدفة والكتابة دون سؤال.",
          "اتصالات افتراضية: تقول [صفحة الخصوصية](https://omp.sh/docs/privacy) إن فحص التحديثات وتنزيل قائمة النماذج يعملان إلى أن توقفهما.",
          "انتبه: وفق [ملف README](https://github.com/can1357/oh-my-pi) تُحمَّل إعدادات المشروع وخطافاته وأدواته وإعداد MCP عند فتح المستودع.",
          "البدائل: [OpenCode](/ar/power-local-llm/opencode-review) إن أردت تطبيق سطح مكتب أيضاً، و[Aider](/ar/power-local-llm/aider-review) للبرمجة الثنائية المرتكزة على git، و[Cline](/ar/power-local-llm/cline-review) إن كنت تعمل في VS Code.",
          "ما تضيفه هذه الصفحة: الإعداد الافتراضي للموافقة والاتصالات الخارجية وشروط الشركة في مكان واحد."
        ],
        "note": "قُرئ في 25 ديسمبر 2026."
      },
      "overview": {
        "id": "what-is",
        "title": "ما هو Oh My Pi؟",
        "content": [
          "**‏Oh My Pi وكيل برمجة يشمل تنفيذ الشيفرة ودعم خوادم اللغة ومصحّح أخطاء ووكلاء فرعيين يعملون في أشجار عمل معزولة.** يذكر موقع المشروع أكثر من 60 مزوداً.",
          "يقرأ ملفات المشروع مثل `AGENTS.md` و`CLAUDE.md` ومجلدات `.claude/`، فيعيد الفريق استخدام تعليماته الحالية."
        ]
      },
      "getIt": {
        "id": "get-it",
        "itemHeadings": true,
        "title": "طريقة الحصول عليه",
        "content": [
          "**يُثبَّت من الطرفية بسكربت أو مدير حزم، وتتضمن الإصدارات ملفات تنفيذية مع ملف مجاميع تحقق.**"
        ],
        "columns": [
          "الخيار",
          "طريقة الحصول"
        ],
        "rows": [
          {
            "الخيار": "macOS وLinux",
            "طريقة الحصول": "`curl -fsSL https://omp.sh/install | sh` ([التعليمات](https://omp.sh/docs/install))"
          },
          {
            "الخيار": "Windows",
            "طريقة الحصول": "`irm https://omp.sh/install.ps1 | iex` في PowerShell"
          },
          {
            "الخيار": "الحزم",
            "طريقة الحصول": "Homebrew أو Bun أو Nix أو mise ([التعليمات](https://omp.sh/docs/install))"
          },
          {
            "الخيار": "الملفات التنفيذية",
            "طريقة الحصول": "[تنزيلات الإصدارات](https://github.com/can1357/oh-my-pi/releases) مع مجاميع SHA-256"
          },
          {
            "الخيار": "السعر",
            "طريقة الحصول": "مجاني، وتُحاسب نماذج المزودين منفصلة"
          },
          {
            "الخيار": "الموقع",
            "طريقة الحصول": "[omp.sh](https://omp.sh)"
          },
          {
            "الخيار": "الخصوصية",
            "طريقة الحصول": "[ما يغادر جهازك](https://omp.sh/docs/privacy) و[سياسة Stencil](https://stencil.so/legal/privacy)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "طريقة الحصول": "[can1357/oh-my-pi](https://github.com/can1357/oh-my-pi)"
          }
        ],
        "note": "تلزم الطرفية. التثبيت التلقائي للتحديثات معطّل افتراضياً، وفحص التحديثات مفعّل."
      },
      "setup": {
        "id": "setup",
        "title": "البدء: خطوات التثبيت",
        "content": [
          "**تتبع الخطوات [README](https://github.com/can1357/oh-my-pi#readme)؛ تحتاج إلى طرفية على macOS أو Linux أو Windows.**"
        ],
        "numberedItems": [
          "على macOS أو Linux: شغّل `curl -fsSL https://omp.sh/install | sh` أو استخدم brew install can1357/tap/omp.",
          "على Windows: شغّل `irm https://omp.sh/install.ps1 | iex` في PowerShell.",
          "مع Bun: bun install -g @oh-my-pi/pi-coding-agent (الإصدار 1.4.4 أو أحدث).",
          "اضبط وضع الموافقة: أضف tools.approvalMode: write إلى ~/.omp/agent/config.yml أو استخدم /settings.",
          "شغّل محركًا محليًا أو سجّل الدخول بـ /login، ثم شغّل omp في المشروع واختر النموذج بـ /model."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "الميزات كما تصفها المصادر",
        "content": [
          "**هذه من README والوثائق.**"
        ],
        "items": [
          "**التعديل والتنفيذ.** تعديل الملفات والصدفة وجلسات Python وBun مستمرة.",
          "**فهم الشيفرة.** دعم خوادم اللغة ومصحّح الأخطاء.",
          "**وكلاء فرعيون.** عمل متوازٍ في أشجار عمل معزولة.",
          "**أوضاع الموافقة.** `always-ask` و`always-ask-cached` و`write` و`yolo`.",
          "**التحكم بالحاسوب.** وظيفة تتحكم بالنوافذ والإدخال على جهازك، وتفيد وثائق الإعدادات بأنها معطّلة افتراضياً."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "دعم النماذج المحلية",
        "content": [
          "**تذكر الوثائق أن omp يعمل مع Ollama وllama.cpp وLM Studio وApple Foundation Models ويكتشفها دون تسجيل دخول.**",
          "ويذكر [README](https://github.com/can1357/oh-my-pi#readme) أيضًا vLLM وLiteLLM ويبيّن إضافة أي خادم متوافق مع OpenAI في ~/.omp/agent/models.yml."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "أمثلة على الاستخدام",
        "content": [
          "**طرق تشغيل يوثّقها README:**"
        ],
        "items": [
          "تفاعلي: شغّل omp في مجلد المشروع وصف المهمة.",
          "مرة واحدة: omp -p يجيب على طلب واحد ثم ينتهي.",
          "مراجعة الشيفرة: /review يعطي حكمًا مع مشكلات مرتبة من P0 إلى P3.",
          "داخل محرر مثل Zed عبر Agent Client Protocol."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "content": [
          "**من [وثائق الموافقات](https://omp.sh/docs/approvals) و[README](https://github.com/can1357/oh-my-pi#readme):**"
        ],
        "items": [
          "ترك وضع yolo الافتراضي مع شيفرة مهمة: انتقل إلى write أو always-ask.",
          "اعتبار الموافقات بيئة معزولة: الأوامر الموافق عليها تعمل بصلاحيات حسابك.",
          "فتح مستودع غريب مباشرة: تُحمَّل إعدادات المشروع والخطافات وتهيئة MCP. شغّله من مجلدك مع --cwd و--untrusted-project.",
          "الاعتماد على --offline لقطع الشبكة: ليست جدارًا ناريًا بحسب الوثائق.",
          "على Alpine Linux ثبّت libstdc++ وlibgcc أولًا."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والخصوصية",
        "content": [
          "**تقول [صفحة الخصوصية](https://omp.sh/docs/privacy) إن الطلبات تذهب مباشرة إلى مزود النموذج الذي تختاره، وإن omp لا يجمع تحليلات استخدام أو تقارير أعطال في الخلفية.** تبقى سجلات الجلسات في `~/.omp`. ومع محرك محلي تبقى المطالبات على خادم النماذج الذي تحدده.",
          "تطلب تقارير الأخطاء الآلية الموافقة أولاً، ومشاركة الجلسات أمر يدوي. وتقول [سياسة خصوصية Stencil](https://stencil.so/legal/privacy) إن المحتوى قد يُستخدم لتدريب النماذج ما لم ترفض من إعدادات الحساب، وإن المدخلات بمفتاح API الخاص بك تذهب مباشرة إلى المزود."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "مع مزود سحابي تنتقل شيفرتك إليه وفق شروطه. وتفيد الوثائق بأن خيار `--offline` ليس جداراً نارياً."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "لمن يناسب",
        "items": [
          "**مستخدمو الطرفية الذين لديهم خادم نماذج محلي** ويريدون وكيلاً يدعم التصحيح وخوادم اللغة.",
          "**المطورون المستعدون لضبط وضع الموافقة** قبل العمل على شيفرة مهمة.",
          "**الفرق التي لديها ملفات تعليمات للوكلاء** وتريد إعادة استخدامها."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "نقاط للتحقق منها قبل الاستخدام",
        "items": [
          "**الموافقات ليست بيئة معزولة.** تذكر الوثائق أن الأمر الموافق عليه يعمل بصلاحيات حسابك المعتادة على الملفات والشبكة.",
          "**العتاد.** تعتمد الذاكرة المطلوبة على النموذج المحلي، فتحقق من حجمه أولًا."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "المنافسون والبدائل",
        "columns": [
          "التطبيق",
          "المنصات",
          "السعر / الترخيص",
          "الفرق الأساسي"
        ],
        "rows": [
          {
            "التطبيق": "[OpenCode](/ar/power-local-llm/opencode-review)",
            "المنصات": "macOS وWindows وLinux",
            "السعر / الترخيص": "النواة مجانية / MIT",
            "الفرق الأساسي": "وكيل طرفية مع تطبيق سطح مكتب وخدمة نماذج مدفوعة"
          },
          {
            "التطبيق": "[Aider](/ar/power-local-llm/aider-review)",
            "المنصات": "macOS وWindows وLinux",
            "السعر / الترخيص": "مجاني / Apache 2.0",
            "الفرق الأساسي": "برمجة ثنائية في الطرفية حول التزامات git"
          },
          {
            "التطبيق": "[Cline](/ar/power-local-llm/cline-review)",
            "المنصات": "VS Code وJetBrains",
            "السعر / الترخيص": "مجاني / Apache 2.0",
            "الفرق الأساسي": "وكيل يعمل داخل المحرر"
          }
        ],
        "note": "راجع الشروط الحالية لكل مشروع."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل Oh My Pi هو نفسه Pi؟",
            "a": "لا. إنه تفرّع من Pi لصاحبه Mario Zechner، وله مستودعه وإصداراته وموقعه."
          },
          {
            "q": "هل يعمل دون حساب سحابي؟",
            "a": "نعم، بمحرك محلي مثل Ollama. وتفيد الوثائق بأن اكتشافه لا يحتاج تسجيل دخول ولا ملف إعداد."
          },
          {
            "q": "من يقف خلفه؟",
            "a": "يذكر الموقع والشروط اسم Stencil Labs, Inc.، وتصفها الشروط بأنها شركة في ولاية Delaware."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يناسب Oh My Pi مستخدمي الطرفية الذين يريدون وكيلاً غنياً بالوظائف مع نماذج محلية أو سحابية. اضبط وضع الموافقة قبل أول مهمة حقيقية، وراجع إعدادات الاتصال الخارجي، وتحقق من النتائج."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[موقع Oh My Pi](https://omp.sh) — موقع المشروع، قُرئ في 25 ديسمبر 2026.",
          "[README](https://github.com/can1357/oh-my-pi) — التفرّع والميزات والتثبيت.",
          "[الموافقة](https://omp.sh/docs/approvals) و[الخصوصية](https://omp.sh/docs/privacy) و[المزودون](https://omp.sh/docs/providers) — الإعدادات الافتراضية وتدفق البيانات والمحركات المحلية.",
          "[شروط Stencil](https://stencil.so/legal/terms) و[سياسة الخصوصية](https://stencil.so/legal/privacy) — الشركة والبيانات.",
          "[الإصدار 19.9.1](https://github.com/can1357/oh-my-pi/releases/tag/v19.9.1) — 30 ديسمبر 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة OpenCode](/ar/power-local-llm/opencode-review) — وكيل طرفية مع تطبيق سطح مكتب.",
          "[مراجعة Aider](/ar/power-local-llm/aider-review) — برمجة ثنائية مع git في الطرفية.",
          "[مراجعة Cline](/ar/power-local-llm/cline-review) — وكيل داخل محررك.",
          "[دليل برمجيات الذكاء الاصطناعي المحلي](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلية."
        ]
      }
    }
  },
  "ko": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Coding Assistants",
    "title": "Oh My Pi: 로컬 모델용 터미널 코딩 에이전트",
    "seoTitle": "Oh My Pi: 로컬 모델용 터미널 코딩 에이전트",
    "intro": "`omp` 명령으로 실행하는 Oh My Pi는 Stencil Labs가 배포하는 MIT 라이선스의 터미널 코딩 에이전트입니다. Mario Zechner의 Pi에서 갈라져 나온 포크이며 Pi와는 다른 제품입니다. 최신 버전은 2026년 12월 30일의 19.9.1입니다.",
    "metaDescription": "Oh My Pi(omp)는 Ollama, llama.cpp, LM Studio로 로컬 모델을 쓰는 무료 터미널 코딩 에이전트입니다. 승인 모드와 설정을 다룹니다.",
    "twitterDescription": "Oh My Pi(omp)는 Ollama, llama.cpp, LM Studio로 로컬 모델을 쓰는 무료 터미널 코딩 에이전트입니다. 승인 모드와 설정을 다룹니다.",
    "audience": "로컬 또는 클라우드 모델용 터미널 에이전트를 고르며 확인 없이 무엇을 하는지 알고 싶은 개발자.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "oh my pi",
    "targetKeywords": [
      "oh my pi",
      "omp 코딩 에이전트",
      "oh-my-pi ollama",
      "omp.sh",
      "oh my pi 승인 모드",
      "로컬 AI 코딩"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Oh My Pi는 Ollama, llama.cpp, LM Studio를 통해 로컬 모델을 쓸 수 있는 무료 터미널 코딩 에이전트입니다.** **무엇을 묻지 않고 실행할지는 직접 정합니다. 기본 승인 모드 `yolo`는 파일 수정과 명령을 승인하고, `write`나 `always-ask`는 확인을 요청합니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "Oh My Pi는 명령을 실행하기 전에 물어보나요?",
        "answer": "승인 문서에 따르면 기본값에서는 묻지 않습니다. `tools.approvalMode`를 `always-ask`나 `write`로 바꾸면 명령 실행 전에 확인을 요청합니다.",
        "bullets": [
          "문서상 기본값은 `yolo`이며 읽기, 쓰기, 실행 도구를 모두 자동 승인합니다.",
          "개별 거부·확인 규칙과 제한 폴더는 계속 적용됩니다.",
          "Ollama, llama.cpp, LM Studio는 기본 주소에서 자동으로 감지됩니다."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "빠른 답변",
        "anchor": "quick-answer"
      },
      {
        "label": "Oh My Pi 설치 전에 확인할 것",
        "anchor": "before-you-install"
      },
      {
        "label": "Oh My Pi란 무엇인가",
        "anchor": "what-is"
      },
      {
        "label": "받는 방법",
        "anchor": "get-it"
      },
      {
        "label": "시작하기: 설치 단계",
        "anchor": "setup"
      },
      {
        "label": "자료에 설명된 기능",
        "anchor": "key-features"
      },
      {
        "label": "로컬 모델 지원",
        "anchor": "local-models"
      },
      {
        "label": "사용 예시",
        "anchor": "usage-examples"
      },
      {
        "label": "흔한 실수",
        "anchor": "common-mistakes"
      },
      {
        "label": "데이터 흐름과 개인정보",
        "anchor": "privacy"
      },
      {
        "label": "적합한 사용자",
        "anchor": "who-should-use"
      },
      {
        "label": "사용 전 확인할 점",
        "anchor": "who-should-not-use"
      },
      {
        "label": "경쟁 도구와 대안",
        "anchor": "vs-alternatives"
      },
      {
        "label": "자주 묻는 질문",
        "anchor": "faq"
      },
      {
        "label": "총평",
        "anchor": "verdict"
      },
      {
        "label": "출처",
        "anchor": "sources"
      },
      {
        "label": "관련 글",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "tldr",
        "title": "핵심 내용",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Oh My Pi는 선택한 언어 모델로 프로젝트를 읽고 파일을 고치며 명령을 실행하는 터미널 에이전트입니다."
          },
          {
            "type": "plain-terms",
            "text": "터미널에 개발 작업을 적으면 내 컴퓨터의 모델이나 클라우드 제공업체의 모델로 에이전트가 파일을 다룹니다."
          }
        ],
        "items": [
          "명령은 `omp`이며, 별도 저장소를 가진 Pi의 포크입니다.",
          "플랫폼은 macOS, Linux, Windows입니다.",
          "로컬 모델은 Ollama, llama.cpp, LM Studio, Apple 온디바이스 모델을 지원합니다.",
          "가격은 MIT 라이선스로 무료이며 클라우드 모델 요금은 제공업체가 청구합니다.",
          "유지 관리: 19.9.1은 2026년 12월 30일에 배포되었고 2027년 1월 1일에도 저장소에 푸시가 있었습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "2026년 12월 25일에 확인한 웹사이트, 문서, 저장소 기준입니다. PromptQuorum은 실행하지 않았으므로 결과 품질과 속도는 평가하지 않습니다. 릴리스 정보는 2027년 1월 1일에 다시 확인했습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Oh My Pi 설치 전에 확인할 것",
        "content": "**승인 모드를 정하고 끌 외부 연결을 선택하세요.**",
        "items": [
          "빠른 설치만으로는 알기 어려운 점: [승인 문서](https://omp.sh/docs/approvals)에 따르면 기본 모드 `yolo`는 셸 명령과 파일 쓰기를 확인 없이 허용합니다.",
          "기본 연결: [개인정보 페이지](https://omp.sh/docs/privacy)는 시작 시 업데이트 확인과 모델 목록 내려받기가 끄기 전까지 동작한다고 설명합니다.",
          "주의: [README](https://github.com/can1357/oh-my-pi)에 따르면 저장소를 열면 프로젝트의 설정, 훅, 도구, MCP 구성이 로드됩니다.",
          "대안: 데스크톱 앱도 원하면 [OpenCode](/ko/power-local-llm/opencode-review), git 중심의 페어 프로그래밍은 [Aider](/ko/power-local-llm/aider-review), VS Code 사용자는 [Cline](/ko/power-local-llm/cline-review).",
          "이 페이지가 더하는 것: 승인 기본값, 외부 연결, 회사 약관을 한곳에 정리했습니다."
        ],
        "note": "2026년 12월 25일 확인."
      },
      "overview": {
        "id": "what-is",
        "title": "Oh My Pi란 무엇인가",
        "content": [
          "**Oh My Pi는 코드 실행, 언어 서버, 디버거, 분리된 worktree에서 일하는 하위 에이전트를 갖춘 코딩 에이전트입니다.** 프로젝트 사이트는 60개가 넘는 제공업체를 내세웁니다.",
          "`AGENTS.md`, `CLAUDE.md`, `.claude/` 폴더 같은 프로젝트 파일을 읽으므로 팀의 기존 지침을 다시 쓸 수 있습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "itemHeadings": true,
        "title": "받는 방법",
        "content": [
          "**터미널에서 스크립트나 패키지 관리자로 설치하며, 릴리스에는 체크섬 파일이 딸린 바이너리가 있습니다.**"
        ],
        "columns": [
          "항목",
          "받는 곳"
        ],
        "rows": [
          {
            "항목": "macOS, Linux",
            "받는 곳": "`curl -fsSL https://omp.sh/install | sh` ([안내](https://omp.sh/docs/install))"
          },
          {
            "항목": "Windows",
            "받는 곳": "PowerShell에서 `irm https://omp.sh/install.ps1 | iex`"
          },
          {
            "항목": "패키지",
            "받는 곳": "Homebrew, Bun, Nix, mise ([안내](https://omp.sh/docs/install))"
          },
          {
            "항목": "바이너리",
            "받는 곳": "SHA-256이 있는 [릴리스](https://github.com/can1357/oh-my-pi/releases)"
          },
          {
            "항목": "가격",
            "받는 곳": "무료, 모델 요금은 별도"
          },
          {
            "항목": "웹사이트",
            "받는 곳": "[omp.sh](https://omp.sh)"
          },
          {
            "항목": "개인정보",
            "받는 곳": "[컴퓨터를 벗어나는 데이터](https://omp.sh/docs/privacy)와 [Stencil 정책](https://stencil.so/legal/privacy)"
          },
          {
            "항목": "소스 코드",
            "받는 곳": "[can1357/oh-my-pi](https://github.com/can1357/oh-my-pi)"
          }
        ],
        "note": "터미널이 필요합니다. 업데이트 자동 설치는 기본적으로 꺼져 있고 업데이트 확인은 켜져 있습니다."
      },
      "setup": {
        "id": "setup",
        "title": "시작하기: 설치 단계",
        "content": [
          "**단계는 [README](https://github.com/can1357/oh-my-pi#readme)를 따릅니다. macOS, Linux, Windows의 터미널이 필요합니다.**"
        ],
        "numberedItems": [
          "macOS·Linux: `curl -fsSL https://omp.sh/install | sh` 를 실행하거나 brew install can1357/tap/omp 를 씁니다.",
          "Windows: PowerShell에서 `irm https://omp.sh/install.ps1 | iex` 를 실행합니다.",
          "Bun 사용자: bun install -g @oh-my-pi/pi-coding-agent (Bun 1.4.4 이상).",
          "승인 모드를 설정합니다. ~/.omp/agent/config.yml 에 tools.approvalMode: write 를 넣거나 /settings 를 씁니다.",
          "로컬 엔진을 실행하거나 /login 으로 로그인한 뒤 프로젝트에서 omp 를 실행하고 /model 로 모델을 고릅니다."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "자료에 설명된 기능",
        "content": [
          "**아래는 README와 문서의 내용입니다.**"
        ],
        "items": [
          "**편집과 실행.** 파일 수정, 셸, 상태가 유지되는 Python·Bun 세션.",
          "**코드 분석.** 언어 서버와 디버거 지원.",
          "**하위 에이전트.** 분리된 worktree에서 병렬 작업.",
          "**승인 모드.** `always-ask`, `always-ask-cached`, `write`, `yolo`.",
          "**컴퓨터 제어.** 창과 입력을 다루는 기능으로, 설정 문서상 기본은 꺼짐입니다."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "로컬 모델 지원",
        "content": [
          "**문서에 따르면 omp는 Ollama, llama.cpp, LM Studio, Apple Foundation Models를 지원하며 로그인 없이 자동으로 찾습니다.**",
          "[README](https://github.com/can1357/oh-my-pi#readme)는 vLLM과 LiteLLM도 언급하고, OpenAI 호환 서버를 ~/.omp/agent/models.yml 에 추가하는 방법을 보여 줍니다."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "사용 예시",
        "content": [
          "**README에 나온 실행 방식:**"
        ],
        "items": [
          "대화형: 프로젝트 폴더에서 omp 를 실행하고 작업을 설명합니다.",
          "일회성: omp -p 는 요청 하나에 답하고 종료합니다.",
          "코드 리뷰: /review 는 P0~P3로 나눈 문제와 판정을 냅니다.",
          "Agent Client Protocol을 통해 Zed 같은 편집기 안에서 씁니다."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "흔한 실수",
        "content": [
          "**[승인 문서](https://omp.sh/docs/approvals)와 [README](https://github.com/can1357/oh-my-pi#readme)에서:**"
        ],
        "items": [
          "중요한 코드에 기본 yolo 모드를 그대로 둠: write나 always-ask로 바꾸세요.",
          "승인을 샌드박스로 여김: 승인된 명령은 내 계정 권한으로 실행됩니다.",
          "낯선 저장소를 바로 엶: 프로젝트 설정, 훅, MCP 구성이 로드됩니다. 내 폴더에서 --cwd 와 --untrusted-project 로 시작하세요.",
          "--offline 으로 네트워크가 막힌다고 믿음: 문서에 따르면 방화벽이 아닙니다.",
          "Alpine Linux에서는 먼저 libstdc++ 와 libgcc 를 설치합니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**[개인정보 페이지](https://omp.sh/docs/privacy)에 따르면 요청은 선택한 모델 제공업체로 직접 전송되며 omp는 백그라운드 사용 분석이나 충돌 보고를 하지 않습니다.** 세션 기록은 `~/.omp`에 남습니다. 로컬 엔진을 쓰면 프롬프트는 지정한 모델 서버에 머뭅니다.",
          "자동 버그 보고는 먼저 동의를 구하고 세션 공유는 수동 명령입니다. [Stencil 개인정보 처리방침](https://stencil.so/legal/privacy)은 계정 설정에서 거부하지 않으면 콘텐츠를 모델 학습에 쓸 수 있으며, 자신의 API 키를 쓴 입력은 제공업체로 직접 간다고 밝힙니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "클라우드 제공업체를 쓰면 코드는 해당 약관에 따라 전송됩니다. 문서에 따르면 `--offline`은 방화벽이 아닙니다."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "적합한 사용자",
        "items": [
          "**로컬 모델 서버가 있는 터미널 사용자**로 디버거와 언어 서버 지원을 원하는 분.",
          "**중요한 코드를 다루기 전에 승인 모드를 설정할 개발자.**",
          "**에이전트 지침 파일이 이미 있는 팀.**"
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "사용 전 확인할 점",
        "items": [
          "**승인은 샌드박스가 아닙니다.** 문서에 따르면 승인된 명령은 내 계정의 일반 파일·네트워크 권한으로 실행됩니다.",
          "**하드웨어.** 필요한 메모리는 실행하는 로컬 모델에 따라 다르므로 모델 크기를 먼저 확인하세요."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "경쟁 도구와 대안",
        "columns": [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "주요 차이"
        ],
        "rows": [
          {
            "앱": "[OpenCode](/ko/power-local-llm/opencode-review)",
            "플랫폼": "macOS, Windows, Linux",
            "가격 / 라이선스": "핵심 무료 / MIT",
            "주요 차이": "데스크톱 앱과 유료 모델 서비스가 있는 터미널 에이전트"
          },
          {
            "앱": "[Aider](/ko/power-local-llm/aider-review)",
            "플랫폼": "macOS, Windows, Linux",
            "가격 / 라이선스": "무료 / Apache 2.0",
            "주요 차이": "git 커밋 중심의 터미널 페어 프로그래밍"
          },
          {
            "앱": "[Cline](/ko/power-local-llm/cline-review)",
            "플랫폼": "VS Code, JetBrains",
            "가격 / 라이선스": "무료 / Apache 2.0",
            "주요 차이": "편집기 안에서 작동하는 에이전트"
          }
        ],
        "note": "각 프로젝트의 최신 조건을 확인하세요."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Oh My Pi와 Pi는 같은 것인가요?",
            "a": "아니요. Mario Zechner의 Pi를 포크한 것으로 저장소, 릴리스, 웹사이트가 따로 있습니다."
          },
          {
            "q": "클라우드 계정 없이 쓸 수 있나요?",
            "a": "네, Ollama 같은 로컬 엔진을 쓰면 됩니다. 문서에 따르면 감지에 로그인이나 설정 파일이 필요 없습니다."
          },
          {
            "q": "누가 만드나요?",
            "a": "웹사이트와 약관에 Stencil Labs, Inc.가 적혀 있으며 약관은 이를 델라웨어 법인으로 소개합니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "총평",
        "content": "Oh My Pi는 로컬 또는 클라우드 모델로 기능이 풍부한 에이전트를 쓰려는 터미널 사용자에게 맞습니다. 실제 작업 전에 승인 모드를 설정하고 외부 연결 설정을 살핀 뒤 결과를 확인하세요."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[Oh My Pi 웹사이트](https://omp.sh) — 2026년 12월 25일 확인.",
          "[README](https://github.com/can1357/oh-my-pi) — 포크 설명, 기능, 설치.",
          "[승인](https://omp.sh/docs/approvals), [개인정보](https://omp.sh/docs/privacy), [제공업체](https://omp.sh/docs/providers) — 기본값, 데이터 흐름, 로컬 엔진.",
          "[Stencil 약관](https://stencil.so/legal/terms)과 [개인정보 처리방침](https://stencil.so/legal/privacy) — 회사와 데이터 조건.",
          "[19.9.1 릴리스](https://github.com/can1357/oh-my-pi/releases/tag/v19.9.1) — 2026년 12월 30일."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[OpenCode 리뷰](/ko/power-local-llm/opencode-review) — 데스크톱 앱이 있는 터미널 에이전트.",
          "[Aider 리뷰](/ko/power-local-llm/aider-review) — 터미널에서 git 기반 페어 프로그래밍.",
          "[Cline 리뷰](/ko/power-local-llm/cline-review) — 편집기 안의 에이전트.",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록입니다."
        ]
      }
    }
  }
}
