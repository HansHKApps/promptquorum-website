// Agenvoy Review: open-source local AI agent in a single Go binary (terminal UI, web dashboard, scheduler, 3-tier memory, OS-native sandbox, MCP server and client, Telegram and Discord, OpenAI-compatible REST endpoint); local models via Ollama or LM Studio, or cloud providers
// Slug: agenvoy-review
// Facts read 2026-12-23 from the pardnchiu/Agenvoy README, the GitHub API and releases, and agenvoy.com (no privacy policy, terms or imprint exist there). The README's own Terminal-Bench comparison is not quoted or reproduced. Not hands-on tested, no network capture.
// Stale-project warning is OFF (latest release v1.6.17 and latest commit on 2026-12-22, 1 day before 2026-12-23).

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
    heroImage: "/images/agenvoy-review-hero-en.webp",
    title: "Agenvoy Review: A Local AI Agent That Tests Its Own Tools",
    seoTitle: "Agenvoy Review: A Local AI Agent That Tests Its Own Tools",
    intro: "Agenvoy is an open-source AI agent that runs as a single Go binary on your own computer, with a terminal interface, a web dashboard, schedules, memory, sandboxed tools and an MCP server for Claude Code and Codex. It uses local models through Ollama or LM Studio, or cloud providers. This review covers installation, models, hardware, data handling and alternatives, from the repository and website checked on 1 January 2027.",
    metaDescription: "Agenvoy is an AGPL-3.0 AI agent in one Go binary that writes and sandbox-tests its own tools and shares them over MCP. Works with Ollama or LM Studio.",
    twitterDescription: "Agenvoy writes and sandbox-tests its own tools and shares them with Claude Code and Codex over MCP. Local or cloud models.",
    audience: "Terminal-comfortable users who want an always-on local agent with schedules, memory and a sandbox, and who may want to share its tools with Claude Code or Codex through MCP.",
    readTime: "5 min read",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "agenvoy review",
    targetKeywords: [
      "agenvoy review",
      "agenvoy ollama",
      "local ai agent go binary",
      "agenvoy mcp server",
      "self-hosted ai agent scheduler"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Agenvoy writes and sandbox-tests its own tools and shares them with Claude Code and Codex over MCP.** It is free under AGPL-3.0 and runs as one Go binary with Ollama, LM Studio or cloud models; the README says small local models call tools unreliably. The latest release is v1.7.5 from 31 December 2026.",
    quickAnswerTop: {
      en: {
        question: "Does Agenvoy work with local models?",
        answer: "Yes, according to the README, which says you can point Agenvoy at Ollama or LM Studio and which also lists cloud providers and any OpenAI-compatible endpoint. The README adds that small local models call tools unreliably, so the model you pick matters.",
        bullets: [
          "Free under AGPL-3.0; the README also offers a commercial licence for uses that cannot meet the AGPL source-disclosure requirement.",
          "One install command for macOS and Linux; Windows runs it inside WSL.",
          "The README’s comparison with other agent harnesses is the project’s own benchmark."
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
        label: "Get Agenvoy",
        anchor: "get-it"
      },
      {
        label: "How to Set Up Agenvoy",
        anchor: "setup"
      },
      {
        label: "System Requirements",
        anchor: "hardware"
      },
      {
        label: "At a Glance",
        anchor: "at-a-glance"
      },
      {
        label: "What It Does",
        anchor: "what-is"
      },
      {
        label: "Models and Local Setup",
        anchor: "local-setup"
      },
      {
        label: "Usage Examples",
        anchor: "usage-examples"
      },
      {
        label: "Privacy and Limits",
        anchor: "privacy"
      },
      {
        label: "Common Mistakes",
        anchor: "common-mistakes"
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
            text: "Agenvoy is an open-source AI agent that runs as a single Go binary on your computer and combines a terminal and web interface with schedules, memory, sandboxed tools and an MCP server."
          },
          {
            type: "plain-terms",
            text: "You run one install command, add a model with the /model add command, and then ask the agent in the terminal, the web dashboard, Telegram or Discord to do tasks, including recurring ones on a schedule."
          }
        ],
        items: [
          "Install: one curl command for macOS and Linux; release archives exist for macOS on Apple silicon and for Linux on x86_64 and arm64; Windows uses WSL.",
          "Models: sign in with an existing subscription or paste an API key; Ollama, LM Studio and other OpenAI-compatible endpoints are also supported.",
          "Features: scheduler, three-tier memory, skills and sub-agents, tools that the agent writes and tests in a sandbox, MCP server and client, and an OpenAI-compatible REST endpoint.",
          "Interfaces: terminal UI, a web dashboard on localhost, and Telegram and Discord bots that connect outward.",
          "Status: version 1.7.5 was released on 31 December 2026; the repository’s latest commit is from the same day."
        ],
        callouts: [
          {
            type: "note",
            text: "Based on the repository, README, release page and project website. PromptQuorum has not run Agenvoy."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get Agenvoy",
        content: [
          "**Run the installer command from the README on macOS or Linux, or download a release archive from GitHub, then add a model with /model add.**"
        ],
        columns: [
          "Item",
          "Link"
        ],
        rows: [
          {
            Item: "Website",
            Link: "[agenvoy.com](https://agenvoy.com)"
          },
          {
            Item: "Documentation",
            Link: "[Agenvoy: Documentation](https://agenvoy.com/)"
          },
          {
            Item: "Download (macOS, Linux)",
            Link: "[Agenvoy Releases](https://github.com/pardnchiu/Agenvoy/releases)"
          },
          {
            Item: "Source code",
            Link: "[Agenvoy GitHub](https://github.com/pardnchiu/Agenvoy)"
          }
        ],
        note: "The README gives `curl -fsSL https://agenvoy.com/scripts/install.sh | bash` for macOS and Linux, and `irm https://agenvoy.com/scripts/install.ps1 | iex` in PowerShell for Windows, which installs WSL, Ubuntu and Agenvoy. Read any script before you pipe it into a shell. The [release page](https://github.com/pardnchiu/Agenvoy/releases) lists archives for macOS on Apple silicon (arm64) and Linux on x86_64 and arm64, each with a SHA-256 file. For Android it describes the built-in Terminal app or Termux. The README gives no minimum hardware figures."
      },
      setup: {
        id: "setup",
        title: "How to Set Up Agenvoy",
        content: [
          "**The order follows the [README quick start](https://github.com/pardnchiu/Agenvoy#readme).**"
        ],
        numberedItems: [
          "Read the install script, then run the one-line installer on macOS or Linux; it opens the terminal interface.",
          "Type `agen` whenever you want to reopen it.",
          "Run `/model add` and sign in (Copilot, ChatGPT or Claude) or paste an API key.",
          "For local use, have Ollama or LM Studio serving a model and add it the same way.",
          "Open the web dashboard at `http://127.0.0.1:17989` if you prefer a browser.",
          "Give it one small task and review what it asks to run before adding schedules."
        ]
      },
      hardware: {
        id: "hardware",
        title: "System Requirements",
        items: [
          "macOS on Apple silicon, or Linux on x86_64 or arm64; Windows runs it inside WSL.",
          "New WSL setups are limited to 1 CPU and 1 GB of memory until you change `%USERPROFILE%\\.wslconfig`.",
          "The sandbox uses `sandbox-exec` on macOS and `bwrap` on Linux and refuses to run if it is unavailable.",
          "No minimum memory or graphics figure is given; a local model sets its own needs."
        ]
      },
      atAGlance: {
        id: "at-a-glance",
        title: "At a Glance",
        columns: [
          "Attribute",
          "Agenvoy"
        ],
        rows: [
          {
            Attribute: "Version",
            Agenvoy: "1.7.5"
          },
          {
            Attribute: "Last updated",
            Agenvoy: "31 December 2026"
          },
          {
            Attribute: "Licence",
            Agenvoy: "AGPL-3.0 (commercial licence available)"
          },
          {
            Attribute: "Platform",
            Agenvoy: "macOS, Linux (Windows via WSL)"
          },
          {
            Attribute: "Local models",
            Agenvoy: "Ollama, LM Studio and any OpenAI-compatible endpoint (per the README)"
          },
          {
            Attribute: "Price",
            Agenvoy: "Free (model usage billed by your provider)"
          },
          {
            Attribute: "Company",
            Agenvoy: "Not stated (the website names developer Pardn Chiu and Pardn Co., Ltd; no privacy policy or terms)"
          }
        ]
      },
      whatIs: {
        id: "what-is",
        title: "What Agenvoy Does",
        content: [
          "**Agenvoy is a local agent harness: a daemon that coordinates models, tools, memory and schedules on your computer and reports results in a terminal, a web dashboard or a chat app.** The README describes it as a local AI agent for workflow automation.",
          "Its tools run in an operating-system sandbox, which the README names as sandbox-exec on macOS and bubblewrap on Linux. When no tool fits a request, the agent can call a keyless public API or write a script tool, test it in the sandbox and keep it for reuse. A scheduler binds tasks to cron-style schedules, and memory has three tiers: the context window, semantic vector search and a full-text archive in SQLite.",
          "Agenvoy is also an MCP server, so Claude Code, Codex, OpenCode and Cursor can use the same sandboxed tools, and an MCP client for external servers over stdio or HTTP. The README lists an OpenAI-compatible REST endpoint, skills and sub-agents, image generation, speech-to-text and text-to-speech settings, one-step connectors such as GitHub, Notion and Linear, and desktop control through CuaDriver. The web dashboard offers live voice through Gemini Live."
        ]
      },
      details: {
        id: "local-setup",
        title: "Models and Local Setup",
        content: [
          "**Add a model with /model add: the README says to sign in with a subscription you already have or paste an API key, and that you can point Agenvoy at Ollama or LM Studio.**"
        ],
        columns: [
          "Provider",
          "What the sources say"
        ],
        rows: [
          {
            Provider: "Local engines (Ollama, LM Studio)",
            "What the sources say": "The README says Agenvoy can run fully offline with Ollama or LM Studio, and also says small local models call tools unreliably"
          },
          {
            Provider: "Cloud providers",
            "What the sources say": "The README lists eleven providers behind one interface plus any OpenAI-compatible endpoint, and sign-in with subscriptions such as Copilot, ChatGPT or Claude"
          },
          {
            Provider: "Voice",
            "What the sources say": "The README says the web dashboard talks live through Gemini Live; speech-to-text and text-to-speech providers are configurable"
          },
          {
            Provider: "Hardware",
            "What the sources say": "The README gives no minimum hardware figures; local model size decides"
          }
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Usage Examples",
        items: [
          "**One-shot task.** `agen -p` runs a prompt from the command line.",
          "**Schedules.** Bind a recurring task to a cron-style time.",
          "**REST.** Send requests to `POST /v1/send`.",
          "**Shared tools.** Add Agenvoy as an MCP server in Claude Code or Codex."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Privacy and Limits",
        content: [
          "**According to the README, sessions, memory and schedules live in SQLite under ~/.config/agenvoy, there is no Agenvoy account or hosted copy, and API keys sit in the operating system keychain.** Where your prompts go depends on the model you select."
        ],
        items: [
          "With Ollama or LM Studio, inference can stay on your own machine, according to the README; with a cloud provider, prompts go to that provider, and the Telegram, Discord and Gemini Live features use those services.",
          "The README says commands run in a sandbox with the network off unless you approve it for that call, and that management endpoints answer on localhost only; the agent can still run commands and scripts on your computer, so review what you approve.",
          "The README says the web interface (from version 1.5.0) and terminal interface (from 1.6.4) are AI-assisted, and that from version 1.7.0 its AgenvoyGuard framework extends this to all modules, adding test files and checks for each change.",
          "PromptQuorum found no privacy policy, terms or company address on the project website, and no statement about telemetry in the README."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        items: [
          "**Expecting schedules to run while a Mac sleeps.** The README suggests `sudo pmset -c sleep 0` on mains power.",
          "**Keeping the default WSL limit** of 1 CPU and 1 GB.",
          "**Choosing a very small local model** for tool use.",
          "**Expecting LAN access.** The management API answers on localhost only unless you build with `make app ENABLE_LAN=1` and enable it."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Agenvoy vs. Alternatives",
        content: [
          "These are other self-hosted AI agents and assistants."
        ],
        columns: [
          "Tool",
          "Pick it when",
          "Price"
        ],
        rows: [
          {
            Tool: "Agenvoy",
            "Pick it when": "You want a terminal-first local agent with schedules, a sandbox and an MCP server for Claude Code or Codex",
            Price: "Free"
          },
          {
            Tool: "[Moltis](/power-local-llm/moltis-review)",
            "Pick it when": "You want a personal agent server in one Rust binary with a web UI and voice input and output",
            Price: "Free"
          },
          {
            Tool: "[Nanobot](/power-local-llm/nanobot-review)",
            "Pick it when": "You want a self-hosted personal agent with persistent memory, MCP tools and chat-app integrations",
            Price: "Free"
          },
          {
            Tool: "[OpenAgent](/power-local-llm/openagent-review)",
            "Pick it when": "You want a single-binary assistant with a web UI, a document knowledge base and many model providers",
            Price: "Free"
          },
          {
            Tool: "[Hermes Agent](/power-local-llm/hermes-agent-review)",
            "Pick it when": "You want a personal agent that builds up persistent memory over time",
            Price: "Free"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Is Agenvoy free?",
            a: "The software is open source under AGPL-3.0 and free to run. The README also offers a commercial licence for uses that cannot meet the AGPL source-disclosure requirement, and model usage is billed by the provider you connect."
          },
          {
            q: "Does it run on Windows?",
            a: "Not natively according to the README, which tells Windows users to run it inside WSL."
          },
          {
            q: "Can Claude Code or Codex use its tools?",
            a: "Yes. The README says Agenvoy is an MCP server, so Claude Code, Codex, OpenCode and Cursor can use its sandboxed tools."
          },
          {
            q: "Are the benchmark numbers in the README reliable?",
            a: "They are the project’s own comparison against other agent harnesses on four Terminal-Bench tasks, so read them as the maker’s figures."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: [
          "Agenvoy suits terminal-comfortable users who want an always-on local agent with schedules, memory and a sandbox, and who may want to share its tools with Claude Code or Codex through MCP, using Ollama or LM Studio or cloud models.",
          "The reservations: the README says small local models call tools unreliably, the agent can run commands on your computer, the README’s benchmark is the project’s own, and no privacy policy, terms or company address was found on the project website."
        ]
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[README](https://github.com/pardnchiu/Agenvoy#readme) — features, installation, privacy notes, licence and benchmark.",
          "[Website](https://agenvoy.com) — documentation, quick start and platforms.",
          "[Releases](https://github.com/pardnchiu/Agenvoy/releases) — version 1.7.5, release notes and archives."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[Moltis Review](/power-local-llm/moltis-review) — a personal agent server in one Rust binary.",
          "[Ollama Review](/power-local-llm/ollama-review) — a runtime Agenvoy can use.",
          "[Local AI App Directory](/directory) — more local AI tools."
        ]
      }
    },
    originalSource: "https://agenvoy.com",
    nugget: {
      angle: "writes and sandbox-tests its own tools, shared over MCP",
      fact: "Agenvoy builds and sandbox-tests its own tools, which are shared with Claude Code and Codex over MCP.",
      sourceUrl: "https://github.com/pardnchiu/Agenvoy",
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
    heroImage: "/images/agenvoy-review-hero-de.webp",
    title: "Agenvoy im Check: Lokaler KI-Agent, der seine Tools testet",
    seoTitle: "Agenvoy im Check: Lokaler KI-Agent, der seine Tools testet",
    intro: "Agenvoy ist ein quelloffener KI-Agent, der als eine Go-Binärdatei auf Ihrem Rechner läuft, mit Terminal-Oberfläche, Web-Dashboard, Zeitplänen, Gedächtnis, Sandbox-Werkzeugen und MCP-Server für Claude Code und Codex. Er nutzt lokale Modelle über Ollama oder LM Studio oder Cloud-Anbieter. Diese Rezension behandelt Installation, Modelle, Hardware, Datenverarbeitung und Alternativen auf Basis von Repository und Website, geprüft am 1. Januar 2027.",
    metaDescription: "Agenvoy ist ein KI-Agent unter AGPL-3.0 in einer Go-Binärdatei, der eigene Werkzeuge schreibt, in der Sandbox testet und per MCP teilt. Mit Ollama.",
    twitterDescription: "Agenvoy schreibt eigene Werkzeuge, testet sie in der Sandbox und teilt sie per MCP mit Claude Code und Codex. Lokal oder Cloud.",
    audience: "Nutzer, die mit dem Terminal vertraut sind, einen dauerhaft laufenden lokalen Agenten mit Zeitplänen, Gedächtnis und Sandbox wollen und dessen Werkzeuge über MCP mit Claude Code oder Codex teilen möchten.",
    readTime: "5 Min. Lesezeit",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "agenvoy review",
    targetKeywords: [
      "agenvoy test",
      "agenvoy ollama",
      "lokaler ki agent go binary",
      "agenvoy mcp server",
      "selbst gehosteter ki agent zeitplan"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Agenvoy schreibt eigene Werkzeuge, testet sie in der Sandbox und teilt sie per MCP mit Claude Code und Codex.** Er ist unter AGPL-3.0 kostenlos und läuft als eine Go-Binärdatei mit Ollama, LM Studio oder Cloud-Modellen; laut README rufen kleine lokale Modelle Werkzeuge unzuverlässig auf. Die neueste Version ist v1.7.5 vom 31. Dezember 2026.",
    quickAnswerTop: {
      de: {
        question: "Funktioniert Agenvoy mit lokalen Modellen?",
        answer: "Ja, laut README, das sagt, Sie könnten Agenvoy auf Ollama oder LM Studio ausrichten, und zudem Cloud-Anbieter und jeden OpenAI-kompatiblen Endpunkt nennt. Das README fügt hinzu, dass kleine lokale Modelle Werkzeuge unzuverlässig aufrufen; die Modellwahl zählt also.",
        bullets: [
          "Kostenlos unter AGPL-3.0; laut README gibt es außerdem eine kommerzielle Lizenz für Nutzungen, die die Quellcode-Offenlegung der AGPL nicht erfüllen können.",
          "Ein Installationsbefehl für macOS und Linux; unter Windows läuft es in WSL.",
          "Der Vergleich im README mit anderen Agent-Harnesses ist ein Benchmark des Projekts selbst."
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
        label: "Agenvoy holen",
        anchor: "get-it"
      },
      {
        label: "Agenvoy einrichten",
        anchor: "setup"
      },
      {
        label: "Systemanforderungen",
        anchor: "hardware"
      },
      {
        label: "Auf einen Blick",
        anchor: "at-a-glance"
      },
      {
        label: "Funktionen",
        anchor: "what-is"
      },
      {
        label: "Modelle und lokale Einrichtung",
        anchor: "local-setup"
      },
      {
        label: "Anwendungsbeispiele",
        anchor: "usage-examples"
      },
      {
        label: "Datenschutz und Grenzen",
        anchor: "privacy"
      },
      {
        label: "Häufige Fehler",
        anchor: "common-mistakes"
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
            text: "Agenvoy ist ein quelloffener KI-Agent, der als einzelne Go-Binärdatei auf Ihrem Rechner läuft und eine Terminal- und Web-Oberfläche mit Zeitplänen, Gedächtnis, Sandbox-Werkzeugen und einem MCP-Server verbindet."
          },
          {
            type: "plain-terms",
            text: "Sie führen einen Installationsbefehl aus, tragen mit dem Befehl /model add ein Modell ein und lassen den Agenten dann im Terminal, im Web-Dashboard, in Telegram oder Discord Aufgaben erledigen, auch wiederkehrende nach Zeitplan."
          }
        ],
        items: [
          "Installation: ein curl-Befehl für macOS und Linux; Release-Archive gibt es für macOS auf Apple Silicon sowie für Linux auf x86_64 und arm64; unter Windows dient WSL.",
          "Modelle: Anmeldung mit einem vorhandenen Abonnement oder API-Schlüssel; Ollama, LM Studio und andere OpenAI-kompatible Endpunkte werden ebenfalls unterstützt.",
          "Funktionen: Zeitplaner, dreistufiges Gedächtnis, Skills und Sub-Agenten, Werkzeuge, die der Agent selbst schreibt und in einer Sandbox testet, MCP-Server und -Client sowie ein OpenAI-kompatibler REST-Endpunkt.",
          "Oberflächen: Terminal-UI, ein Web-Dashboard auf localhost sowie Telegram- und Discord-Bots, die sich nach außen verbinden.",
          "Stand: Version 1.7.5 erschien am 31. Dezember 2026; der jüngste Commit stammt vom selben Tag."
        ],
        callouts: [
          {
            type: "note",
            text: "Grundlage sind Repository, README, Release-Seite und Projekt-Website. PromptQuorum hat Agenvoy nicht ausgeführt."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Agenvoy herunterladen",
        content: [
          "**Führen Sie unter macOS oder Linux den Installationsbefehl aus dem README aus oder laden Sie ein Release-Archiv von GitHub und tragen Sie dann mit /model add ein Modell ein.**"
        ],
        columns: [
          "Angebot",
          "Link"
        ],
        rows: [
          {
            Angebot: "Website",
            Link: "[agenvoy.com](https://agenvoy.com)"
          },
          {
            Angebot: "Dokumentation",
            Link: "[Agenvoy: Dokumentation](https://agenvoy.com/)"
          },
          {
            Angebot: "Download (macOS, Linux)",
            Link: "[Agenvoy Releases](https://github.com/pardnchiu/Agenvoy/releases)"
          },
          {
            Angebot: "Quellcode",
            Link: "[Agenvoy GitHub](https://github.com/pardnchiu/Agenvoy)"
          }
        ],
        note: "Das README nennt für macOS und Linux `curl -fsSL https://agenvoy.com/scripts/install.sh | bash` und für Windows in PowerShell `irm https://agenvoy.com/scripts/install.ps1 | iex`, das WSL, Ubuntu und Agenvoy installiert. Lesen Sie jedes Skript, bevor Sie es in eine Shell leiten. Die [Release-Seite](https://github.com/pardnchiu/Agenvoy/releases) führt Archive für macOS auf Apple Silicon (arm64) sowie Linux auf x86_64 und arm64, jeweils mit SHA-256-Datei. Für Android beschreibt das README die integrierte Terminal-App oder Termux. Eine Mindest-Hardware nennt es nicht."
      },
      setup: {
        id: "setup",
        title: "Agenvoy einrichten",
        content: [
          "**Die Reihenfolge folgt dem [Schnellstart im README](https://github.com/pardnchiu/Agenvoy#readme).**"
        ],
        numberedItems: [
          "Das Installationsskript lesen, dann den Einzeiler unter macOS oder Linux ausführen; er öffnet die Terminal-Oberfläche.",
          "Mit `agen` lässt sie sich jederzeit wieder öffnen.",
          "`/model add` ausführen und anmelden (Copilot, ChatGPT oder Claude) oder einen API-Schlüssel einfügen.",
          "Für den lokalen Betrieb Ollama oder LM Studio mit einem Modell bereitstellen und genauso hinzufügen.",
          "Wer lieber im Browser arbeitet, öffnet das Dashboard unter `http://127.0.0.1:17989`.",
          "Erst eine kleine Aufgabe geben und prüfen, was ausgeführt werden soll, bevor Sie Zeitpläne anlegen."
        ]
      },
      hardware: {
        id: "hardware",
        title: "Systemanforderungen",
        items: [
          "macOS auf Apple Silicon oder Linux auf x86_64 oder arm64; unter Windows läuft es in WSL.",
          "Neue WSL-Installationen sind auf 1 CPU und 1 GB Arbeitsspeicher begrenzt, bis Sie `%USERPROFILE%\\.wslconfig` ändern.",
          "Die Sandbox nutzt `sandbox-exec` (macOS) bzw. `bwrap` (Linux) und verweigert den Lauf, wenn sie fehlt.",
          "Eine Mindestangabe für Speicher oder Grafik gibt es nicht; ein lokales Modell hat eigene Anforderungen."
        ]
      },
      atAGlance: {
        id: "at-a-glance",
        title: "Auf einen Blick",
        columns: [
          "Merkmal",
          "Agenvoy"
        ],
        rows: [
          {
            Merkmal: "Version",
            Agenvoy: "1.7.5"
          },
          {
            Merkmal: "Letztes Update",
            Agenvoy: "31. Dezember 2026"
          },
          {
            Merkmal: "Lizenz",
            Agenvoy: "AGPL-3.0 (kommerzielle Lizenz erhältlich)"
          },
          {
            Merkmal: "Plattform",
            Agenvoy: "macOS, Linux (Windows über WSL)"
          },
          {
            Merkmal: "Lokale Modelle",
            Agenvoy: "Ollama, LM Studio und jeder OpenAI-kompatible Endpunkt (laut README)"
          },
          {
            Merkmal: "Preis",
            Agenvoy: "Kostenlos (Modellnutzung beim Anbieter)"
          },
          {
            Merkmal: "Firma",
            Agenvoy: "Nicht genannt (die Website nennt den Entwickler Pardn Chiu und Pardn Co., Ltd; keine Datenschutzerklärung oder Bedingungen)"
          }
        ]
      },
      whatIs: {
        id: "what-is",
        title: "Was Agenvoy macht",
        content: [
          "**Agenvoy ist ein lokaler Agent-Harness: ein Daemon, der Modelle, Werkzeuge, Gedächtnis und Zeitpläne auf Ihrem Rechner koordiniert und Ergebnisse in einem Terminal, einem Web-Dashboard oder einer Chat-App meldet.** Das README beschreibt ihn als lokalen KI-Agenten für Workflow-Automatisierung.",
          "Die Werkzeuge laufen in einer Sandbox des Betriebssystems, die das README mit sandbox-exec unter macOS und bubblewrap unter Linux benennt. Passt kein Werkzeug zu einer Anfrage, kann der Agent eine schlüssellose öffentliche API aufrufen oder ein Skript-Werkzeug schreiben, in der Sandbox testen und für die Wiederverwendung behalten. Ein Zeitplaner bindet Aufgaben an Cron-artige Zeitpläne, und das Gedächtnis hat drei Stufen: Kontextfenster, semantische Vektorsuche und ein Volltextarchiv in SQLite.",
          "Agenvoy ist außerdem ein MCP-Server, sodass Claude Code, Codex, OpenCode und Cursor dieselben Sandbox-Werkzeuge nutzen können, sowie ein MCP-Client für externe Server über stdio oder HTTP. Das README nennt einen OpenAI-kompatiblen REST-Endpunkt, Skills und Sub-Agenten, Bilderzeugung, Einstellungen für Spracherkennung und Sprachausgabe, Ein-Schritt-Anbindungen wie GitHub, Notion und Linear sowie Desktop-Steuerung über CuaDriver. Das Web-Dashboard bietet Live-Sprache über Gemini Live."
        ]
      },
      details: {
        id: "local-setup",
        title: "Modelle und lokale Einrichtung",
        content: [
          "**Tragen Sie mit /model add ein Modell ein: Laut README melden Sie sich mit einem vorhandenen Abonnement an oder fügen einen API-Schlüssel ein, und Sie können Agenvoy auf Ollama oder LM Studio ausrichten.**"
        ],
        columns: [
          "Anbieter",
          "Das sagen die Quellen"
        ],
        rows: [
          {
            Anbieter: "Lokale Engines (Ollama, LM Studio)",
            "Das sagen die Quellen": "Laut README läuft Agenvoy mit Ollama oder LM Studio vollständig offline; kleine lokale Modelle rufen Werkzeuge laut README unzuverlässig auf"
          },
          {
            Anbieter: "Cloud-Anbieter",
            "Das sagen die Quellen": "Das README nennt elf Anbieter hinter einer Schnittstelle plus jeden OpenAI-kompatiblen Endpunkt sowie die Anmeldung mit Abonnements wie Copilot, ChatGPT oder Claude"
          },
          {
            Anbieter: "Sprache",
            "Das sagen die Quellen": "Laut README spricht das Web-Dashboard live über Gemini Live; Anbieter für Spracherkennung und Sprachausgabe sind konfigurierbar"
          },
          {
            Anbieter: "Hardware",
            "Das sagen die Quellen": "Das README nennt keine Mindest-Hardware; die Größe des lokalen Modells bestimmt den Bedarf"
          }
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Anwendungsbeispiele",
        items: [
          "**Einmalige Aufgabe.** `agen -p` führt einen Prompt von der Kommandozeile aus.",
          "**Zeitpläne.** Wiederkehrende Aufgaben im Cron-Stil festlegen.",
          "**REST.** Anfragen an `POST /v1/send` senden.",
          "**Geteilte Werkzeuge.** Agenvoy als MCP-Server in Claude Code oder Codex eintragen."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Datenschutz und Grenzen",
        content: [
          "**Laut README liegen Sitzungen, Gedächtnis und Zeitpläne in SQLite unter ~/.config/agenvoy, es gibt kein Agenvoy-Konto und keine gehostete Kopie, und API-Schlüssel liegen im Schlüsselbund des Betriebssystems.** Wohin Ihre Prompts gehen, hängt vom gewählten Modell ab."
        ],
        items: [
          "Mit Ollama oder LM Studio kann die Inferenz laut README auf Ihrem eigenen Rechner bleiben; bei einem Cloud-Anbieter gehen Prompts an diesen Anbieter, und die Funktionen für Telegram, Discord und Gemini Live nutzen diese Dienste.",
          "Laut README laufen Befehle in einer Sandbox mit ausgeschaltetem Netzwerk, solange Sie es nicht für den jeweiligen Aufruf freigeben, und Verwaltungs-Endpunkte antworten nur auf localhost; der Agent kann dennoch Befehle und Skripte auf Ihrem Rechner ausführen, prüfen Sie also, was Sie freigeben.",
          "Laut README sind die Web-Oberfläche (ab Version 1.5.0) und die Terminal-Oberfläche (ab 1.6.4) KI-unterstützt entstanden; ab Version 1.7.0 weitet das AgenvoyGuard-Framework dies auf alle Module aus und ergänzt je Änderung Testdateien und Prüfungen.",
          "PromptQuorum fand auf der Projekt-Website weder Datenschutzerklärung noch Bedingungen noch Firmenadresse und im README keine Aussage zu Telemetrie."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        items: [
          "**Zeitpläne bei schlafendem Mac erwarten.** Das README nennt `sudo pmset -c sleep 0` am Netzteil.",
          "**Die WSL-Vorgabe** von 1 CPU und 1 GB beibehalten.",
          "**Ein sehr kleines lokales Modell** für Werkzeugaufrufe wählen.",
          "**Zugriff aus dem LAN erwarten.** Die Verwaltungs-API antwortet nur auf localhost, außer Sie bauen mit `make app ENABLE_LAN=1` und schalten es ein."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Agenvoy im Vergleich mit Alternativen",
        content: [
          "Dies sind weitere selbst betriebene KI-Agenten und -Assistenten."
        ],
        columns: [
          "Werkzeug",
          "Sinnvoll, wenn",
          "Preis"
        ],
        rows: [
          {
            Werkzeug: "Agenvoy",
            "Sinnvoll, wenn": "Sie wollen einen Terminal-orientierten lokalen Agenten mit Zeitplänen, Sandbox und MCP-Server für Claude Code oder Codex",
            Preis: "Kostenlos"
          },
          {
            Werkzeug: "[Moltis](/de/power-local-llm/moltis-review)",
            "Sinnvoll, wenn": "Sie wollen einen persönlichen Agent-Server in einer Rust-Binärdatei mit Web-Oberfläche und Spracheingabe und -ausgabe",
            Preis: "Kostenlos"
          },
          {
            Werkzeug: "[Nanobot](/de/power-local-llm/nanobot-review)",
            "Sinnvoll, wenn": "Sie wollen einen selbst gehosteten persönlichen Agenten mit dauerhaftem Gedächtnis, MCP-Werkzeugen und Chat-App-Anbindungen",
            Preis: "Kostenlos"
          },
          {
            Werkzeug: "[OpenAgent](/de/power-local-llm/openagent-review)",
            "Sinnvoll, wenn": "Sie wollen einen Assistenten in einer Binärdatei mit Web-Oberfläche, Dokumentenwissensbasis und vielen Modellanbietern",
            Preis: "Kostenlos"
          },
          {
            Werkzeug: "[Hermes Agent](/de/power-local-llm/hermes-agent-review)",
            "Sinnvoll, wenn": "Sie wollen einen persönlichen Agenten, der mit der Zeit ein dauerhaftes Gedächtnis aufbaut",
            Preis: "Kostenlos"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Häufige Fragen",
        faqs: [
          {
            q: "Ist Agenvoy kostenlos?",
            a: "Die Software ist quelloffen unter AGPL-3.0 und kostenlos zu betreiben. Laut README gibt es außerdem eine kommerzielle Lizenz für Nutzungen, die die Quellcode-Offenlegung der AGPL nicht erfüllen können, und die Modellnutzung rechnet der angebundene Anbieter ab."
          },
          {
            q: "Läuft es unter Windows?",
            a: "Laut README nicht nativ; Windows-Nutzer sollen es in WSL ausführen."
          },
          {
            q: "Können Claude Code oder Codex seine Werkzeuge nutzen?",
            a: "Ja. Laut README ist Agenvoy ein MCP-Server, sodass Claude Code, Codex, OpenCode und Cursor seine Sandbox-Werkzeuge nutzen können."
          },
          {
            q: "Sind die Benchmark-Zahlen im README verlässlich?",
            a: "Es ist der eigene Vergleich des Projekts mit anderen Agent-Harnesses bei vier Terminal-Bench-Aufgaben; lesen Sie die Werte als Herstellerangaben."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: [
          "Agenvoy eignet sich für Nutzer, die mit dem Terminal vertraut sind, einen dauerhaft laufenden lokalen Agenten mit Zeitplänen, Gedächtnis und Sandbox wollen und dessen Werkzeuge über MCP mit Claude Code oder Codex teilen möchten, mit Ollama, LM Studio oder Cloud-Modellen.",
          "Die Vorbehalte: Laut README rufen kleine lokale Modelle Werkzeuge unzuverlässig auf, der Agent kann Befehle auf Ihrem Rechner ausführen, der Benchmark im README stammt vom Projekt selbst, und auf der Website fanden sich weder Datenschutzerklärung noch Bedingungen noch Firmenadresse."
        ]
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[README](https://github.com/pardnchiu/Agenvoy#readme) — Funktionen, Installation, Datenschutzhinweise, Lizenz und Benchmark.",
          "[Website](https://agenvoy.com) — Dokumentation, Schnellstart und Plattformen.",
          "[Releases](https://github.com/pardnchiu/Agenvoy/releases) — Version 1.7.5, Versionshinweise und Archive."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterlesen",
        items: [
          "[Moltis Rezension](/de/power-local-llm/moltis-review) — ein persönlicher Agent-Server in einer Rust-Binärdatei.",
          "[Ollama Rezension](/de/power-local-llm/ollama-review) — eine Laufzeit, die Agenvoy nutzen kann.",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — weitere lokale KI-Werkzeuge."
        ]
      }
    },
    originalSource: "https://agenvoy.com"
  },
  es: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-23",
    dateModified: "2026-12-23",
    next_refresh_due: "2027-06-23",
    theme: "Overview & Reference",
    heroImage: "/images/agenvoy-review-hero-es.webp",
    title: "Reseña de Agenvoy: agente local que prueba sus herramientas",
    seoTitle: "Reseña de Agenvoy: agente local que prueba sus herramientas",
    intro: "Agenvoy es un agente de IA de código abierto que se ejecuta como un único binario de Go en tu equipo, con interfaz de terminal, panel web, tareas programadas, memoria, herramientas en sandbox y servidor MCP para Claude Code y Codex. Usa modelos locales con Ollama o LM Studio, o proveedores en la nube. Esta reseña cubre instalación, modelos, hardware, datos y alternativas, según el repositorio y el sitio revisados el 1 de enero de 2027.",
    metaDescription: "Agenvoy es un agente de IA AGPL-3.0 en un binario de Go que escribe sus herramientas, las prueba en sandbox y las comparte por MCP. Con Ollama o LM Studio.",
    twitterDescription: "Agenvoy escribe sus herramientas, las prueba en sandbox y las comparte con Claude Code y Codex por MCP. Modelos locales o en la nube.",
    audience: "Usuarios cómodos con la terminal que quieren un agente local siempre activo con tareas programadas, memoria y sandbox, y que tal vez quieran compartir sus herramientas con Claude Code o Codex mediante MCP.",
    readTime: "5 min de lectura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "agenvoy review",
    targetKeywords: [
      "reseña agenvoy",
      "agenvoy ollama",
      "agente de ia local binario go",
      "agenvoy servidor mcp",
      "agente de ia autoalojado con tareas programadas"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Agenvoy escribe sus propias herramientas, las prueba en un sandbox y las comparte con Claude Code y Codex mediante MCP.** Es gratuito bajo AGPL-3.0 y funciona como un binario de Go con Ollama, LM Studio o modelos en la nube; el README indica que los modelos locales pequeños llaman a las herramientas de forma poco fiable. La última versión es la v1.7.5 del 31 de diciembre de 2026.",
    quickAnswerTop: {
      es: {
        question: "¿Funciona Agenvoy con modelos locales?",
        answer: "Sí, según el README, que dice que se puede apuntar Agenvoy a Ollama o LM Studio y que también cita proveedores en la nube y cualquier endpoint compatible con OpenAI. El README añade que los modelos locales pequeños llaman a las herramientas de forma poco fiable, así que el modelo que elija importa.",
        bullets: [
          "Gratuito con AGPL-3.0; el README ofrece además una licencia comercial para usos que no pueden cumplir la obligación de publicar el código de la AGPL.",
          "Un único comando de instalación para macOS y Linux; en Windows se ejecuta dentro de WSL.",
          "La comparación del README con otros arneses de agentes es un benchmark del propio proyecto."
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
        label: "Conseguir Agenvoy",
        anchor: "get-it"
      },
      {
        label: "Cómo configurar Agenvoy",
        anchor: "setup"
      },
      {
        label: "Requisitos del sistema",
        anchor: "hardware"
      },
      {
        label: "De un vistazo",
        anchor: "at-a-glance"
      },
      {
        label: "Qué hace",
        anchor: "what-is"
      },
      {
        label: "Modelos y configuración local",
        anchor: "local-setup"
      },
      {
        label: "Ejemplos de uso",
        anchor: "usage-examples"
      },
      {
        label: "Privacidad y límites",
        anchor: "privacy"
      },
      {
        label: "Errores frecuentes",
        anchor: "common-mistakes"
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
            text: "Agenvoy es un agente de IA de código abierto que se ejecuta como un único binario de Go en su ordenador y combina una interfaz de terminal y web con tareas programadas, memoria, herramientas en sandbox y un servidor MCP."
          },
          {
            type: "plain-terms",
            text: "Ejecuta un comando de instalación, añade un modelo con el comando /model add y luego pide al agente, en la terminal, en el panel web, en Telegram o en Discord, que haga tareas, también recurrentes según un horario."
          }
        ],
        items: [
          "Instalación: un comando curl para macOS y Linux; hay archivos de release para macOS en Apple silicon y para Linux en x86_64 y arm64; en Windows se usa WSL.",
          "Modelos: inicio de sesión con una suscripción que ya tenga o una clave de API; también se admiten Ollama, LM Studio y otros endpoints compatibles con OpenAI.",
          "Funciones: programador de tareas, memoria de tres niveles, skills y subagentes, herramientas que el propio agente escribe y prueba en un sandbox, servidor y cliente MCP y un endpoint REST compatible con OpenAI.",
          "Interfaces: interfaz de terminal, un panel web en localhost y bots de Telegram y Discord que se conectan hacia fuera.",
          "Estado: la versión 1.7.5 se publicó el 31 de diciembre de 2026; el último commit es del mismo día."
        ],
        callouts: [
          {
            type: "note",
            text: "Basado en el repositorio, el README, la página de versiones y el sitio del proyecto. PromptQuorum no ha ejecutado Agenvoy."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Conseguir Agenvoy",
        content: [
          "**Ejecute en macOS o Linux el comando de instalación del README, o descargue un archivo de release de GitHub, y añada después un modelo con /model add.**"
        ],
        columns: [
          "Elemento",
          "Enlace"
        ],
        rows: [
          {
            Elemento: "Sitio web",
            Enlace: "[agenvoy.com](https://agenvoy.com)"
          },
          {
            Elemento: "Documentación",
            Enlace: "[Agenvoy: Documentación](https://agenvoy.com/)"
          },
          {
            Elemento: "Descarga (macOS, Linux)",
            Enlace: "[Agenvoy Releases](https://github.com/pardnchiu/Agenvoy/releases)"
          },
          {
            Elemento: "Código fuente",
            Enlace: "[Agenvoy GitHub](https://github.com/pardnchiu/Agenvoy)"
          }
        ],
        note: "El README da `curl -fsSL https://agenvoy.com/scripts/install.sh | bash` para macOS y Linux, y en PowerShell `irm https://agenvoy.com/scripts/install.ps1 | iex` para Windows, que instala WSL, Ubuntu y Agenvoy. Lee cualquier script antes de pasarlo a un shell. La [página de versiones](https://github.com/pardnchiu/Agenvoy/releases) lista archivos para macOS en Apple silicon (arm64) y Linux x86_64 y arm64, cada uno con su SHA-256. Para Android describe la app Terminal integrada o Termux. No indica hardware mínimo."
      },
      setup: {
        id: "setup",
        title: "Cómo configurar Agenvoy",
        content: [
          "**El orden sigue el [inicio rápido del README](https://github.com/pardnchiu/Agenvoy#readme).**"
        ],
        numberedItems: [
          "Lee el script de instalación y ejecuta el comando en macOS o Linux; abre la interfaz de terminal.",
          "Escribe `agen` para volver a abrirla.",
          "Ejecuta `/model add` e inicia sesión (Copilot, ChatGPT o Claude) o pega una clave de API.",
          "Para uso local, sirve un modelo con Ollama o LM Studio y añádelo igual.",
          "Abre el panel web en `http://127.0.0.1:17989` si prefieres el navegador.",
          "Dale primero una tarea pequeña y revisa lo que pide ejecutar antes de programar tareas."
        ]
      },
      hardware: {
        id: "hardware",
        title: "Requisitos del sistema",
        items: [
          "macOS en Apple silicon o Linux x86_64 o arm64; en Windows funciona dentro de WSL.",
          "Las instalaciones nuevas de WSL se limitan a 1 CPU y 1 GB de memoria hasta que cambies `%USERPROFILE%\\.wslconfig`.",
          "El sandbox usa `sandbox-exec` (macOS) o `bwrap` (Linux) y no se ejecuta si falta.",
          "No se indica memoria ni gráfica mínima; un modelo local tiene sus propias necesidades."
        ]
      },
      atAGlance: {
        id: "at-a-glance",
        title: "De un vistazo",
        columns: [
          "Atributo",
          "Agenvoy"
        ],
        rows: [
          {
            Atributo: "Versión",
            Agenvoy: "1.7.5"
          },
          {
            Atributo: "Última actualización",
            Agenvoy: "31 de diciembre de 2026"
          },
          {
            Atributo: "Licencia",
            Agenvoy: "AGPL-3.0 (licencia comercial disponible)"
          },
          {
            Atributo: "Plataforma",
            Agenvoy: "macOS, Linux (Windows mediante WSL)"
          },
          {
            Atributo: "Modelos locales",
            Agenvoy: "Ollama, LM Studio y cualquier endpoint compatible con OpenAI (según el README)"
          },
          {
            Atributo: "Precio",
            Agenvoy: "Gratis (el uso de modelos lo factura su proveedor)"
          },
          {
            Atributo: "Empresa",
            Agenvoy: "No consta (el sitio web nombra al desarrollador Pardn Chiu y a Pardn Co., Ltd; sin política de privacidad ni condiciones)"
          }
        ]
      },
      whatIs: {
        id: "what-is",
        title: "Qué hace Agenvoy",
        content: [
          "**Agenvoy es un arnés de agente local: un daemon que coordina modelos, herramientas, memoria y tareas programadas en su ordenador y comunica los resultados en una terminal, un panel web o una aplicación de chat.** El README lo describe como un agente de IA local para automatizar flujos de trabajo.",
          "Sus herramientas se ejecutan en un sandbox del sistema operativo, que el README nombra como sandbox-exec en macOS y bubblewrap en Linux. Cuando ninguna herramienta encaja con una petición, el agente puede llamar a una API pública sin clave o escribir una herramienta de script, probarla en el sandbox y conservarla para reutilizarla. Un programador vincula tareas a horarios de tipo cron, y la memoria tiene tres niveles: la ventana de contexto, la búsqueda vectorial semántica y un archivo de texto completo en SQLite.",
          "Agenvoy es además un servidor MCP, de modo que Claude Code, Codex, OpenCode y Cursor pueden usar las mismas herramientas en sandbox, y un cliente MCP para servidores externos por stdio o HTTP. El README cita un endpoint REST compatible con OpenAI, skills y subagentes, generación de imágenes, ajustes de voz a texto y de texto a voz, conectores de un solo paso como GitHub, Notion y Linear, y control del escritorio mediante CuaDriver. El panel web ofrece voz en directo mediante Gemini Live."
        ]
      },
      details: {
        id: "local-setup",
        title: "Modelos y configuración local",
        content: [
          "**Añada un modelo con /model add: según el README, inicie sesión con una suscripción que ya tenga o pegue una clave de API, y puede apuntar Agenvoy a Ollama o LM Studio.**"
        ],
        columns: [
          "Proveedor",
          "Qué dicen las fuentes"
        ],
        rows: [
          {
            Proveedor: "Motores locales (Ollama, LM Studio)",
            "Qué dicen las fuentes": "Según el README, Agenvoy puede funcionar sin conexión con Ollama o LM Studio; los modelos locales pequeños llaman a las herramientas de forma poco fiable"
          },
          {
            Proveedor: "Proveedores en la nube",
            "Qué dicen las fuentes": "El README cita once proveedores tras una misma interfaz más cualquier endpoint compatible con OpenAI, y el inicio de sesión con suscripciones como Copilot, ChatGPT o Claude"
          },
          {
            Proveedor: "Voz",
            "Qué dicen las fuentes": "Según el README, el panel web habla en directo mediante Gemini Live; los proveedores de voz a texto y de texto a voz son configurables"
          },
          {
            Proveedor: "Hardware",
            "Qué dicen las fuentes": "El README no da cifras mínimas de hardware; lo determina el tamaño del modelo local"
          }
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Ejemplos de uso",
        items: [
          "**Tarea puntual.** `agen -p` ejecuta un prompt desde la línea de comandos.",
          "**Programación.** Asigna tareas recurrentes al estilo cron.",
          "**REST.** Envía peticiones a `POST /v1/send`.",
          "**Herramientas compartidas.** Añade Agenvoy como servidor MCP en Claude Code o Codex."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Privacidad y límites",
        content: [
          "**Según el README, las sesiones, la memoria y las tareas programadas están en SQLite bajo ~/.config/agenvoy, no hay cuenta de Agenvoy ni copia alojada, y las claves de API están en el llavero del sistema.** A dónde van tus prompts depende del modelo que elijas."
        ],
        items: [
          "Con Ollama o LM Studio, la inferencia puede quedarse en su propio equipo, según el README; con un proveedor en la nube, los prompts van a ese proveedor, y las funciones de Telegram, Discord y Gemini Live usan esos servicios.",
          "Según el README, los comandos se ejecutan en un sandbox con la red desactivada salvo que usted la apruebe para esa llamada, y los endpoints de gestión solo responden en localhost; aun así el agente puede ejecutar comandos y scripts en su equipo, así que revise lo que apruebe.",
          "Según el README, la interfaz web (desde la versión 1.5.0) y la de terminal (desde la 1.6.4) se hacen con ayuda de IA, y desde la 1.7.0 el marco AgenvoyGuard lo extiende a todos los módulos, con archivos de prueba y comprobaciones en cada cambio.",
          "PromptQuorum no encontró en el sitio web del proyecto política de privacidad, condiciones ni dirección de empresa, ni en el README ninguna declaración sobre telemetría."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores frecuentes",
        items: [
          "**Esperar tareas programadas con el Mac en reposo.** El README sugiere `sudo pmset -c sleep 0` con corriente.",
          "**Mantener el límite de WSL** de 1 CPU y 1 GB.",
          "**Elegir un modelo local muy pequeño** para usar herramientas.",
          "**Esperar acceso desde la red local.** La API de gestión solo responde en localhost salvo que compiles con `make app ENABLE_LAN=1` y lo actives."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Agenvoy frente a alternativas",
        content: [
          "Estos son otros agentes y asistentes de IA que usted mismo puede alojar."
        ],
        columns: [
          "Herramienta",
          "Elígela si",
          "Precio"
        ],
        rows: [
          {
            Herramienta: "Agenvoy",
            "Elígela si": "Quiere un agente local centrado en la terminal con tareas programadas, sandbox y servidor MCP para Claude Code o Codex",
            Precio: "Gratis"
          },
          {
            Herramienta: "[Moltis](/es/power-local-llm/moltis-review)",
            "Elígela si": "Quiere un servidor de agente personal en un binario de Rust con interfaz web y entrada y salida de voz",
            Precio: "Gratis"
          },
          {
            Herramienta: "[Nanobot](/es/power-local-llm/nanobot-review)",
            "Elígela si": "Quiere un agente personal autoalojado con memoria persistente, herramientas MCP e integraciones con apps de chat",
            Precio: "Gratis"
          },
          {
            Herramienta: "[OpenAgent](/es/power-local-llm/openagent-review)",
            "Elígela si": "Quiere un asistente en un solo binario con interfaz web, base de conocimiento de documentos y muchos proveedores de modelos",
            Precio: "Gratis"
          },
          {
            Herramienta: "[Hermes Agent](/es/power-local-llm/hermes-agent-review)",
            "Elígela si": "Quiere un agente personal que va construyendo memoria persistente con el tiempo",
            Precio: "Gratis"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Es Agenvoy gratuito?",
            a: "El software es de código abierto con AGPL-3.0 y gratuito de ejecutar. El README ofrece además una licencia comercial para usos que no pueden cumplir la obligación de publicar el código de la AGPL, y el uso de modelos lo factura el proveedor que conecte."
          },
          {
            q: "¿Funciona en Windows?",
            a: "No de forma nativa, según el README, que indica a los usuarios de Windows que lo ejecuten dentro de WSL."
          },
          {
            q: "¿Pueden Claude Code o Codex usar sus herramientas?",
            a: "Sí. Según el README, Agenvoy es un servidor MCP, de modo que Claude Code, Codex, OpenCode y Cursor pueden usar sus herramientas en sandbox."
          },
          {
            q: "¿Son fiables las cifras del benchmark del README?",
            a: "Es la comparación propia del proyecto con otros arneses de agentes en cuatro tareas de Terminal-Bench; léelas como cifras del autor."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: [
          "Agenvoy encaja con usuarios cómodos con la terminal que quieren un agente local siempre activo con tareas programadas, memoria y sandbox, y que tal vez quieran compartir sus herramientas con Claude Code o Codex mediante MCP, con Ollama, LM Studio o modelos en la nube.",
          "Las reservas: según el README, los modelos locales pequeños llaman a las herramientas de forma poco fiable, el agente puede ejecutar comandos en tu equipo, el benchmark del README es del propio proyecto y en el sitio no se encontró política de privacidad, condiciones ni dirección de empresa."
        ]
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[README](https://github.com/pardnchiu/Agenvoy#readme) — funciones, instalación, notas de privacidad, licencia y benchmark.",
          "[Sitio web](https://agenvoy.com) — documentación, inicio rápido y plataformas.",
          "[Versiones](https://github.com/pardnchiu/Agenvoy/releases) — versión 1.7.5, notas y archivos."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Reseña de Moltis](/es/power-local-llm/moltis-review) — un servidor de agente personal en un binario de Rust.",
          "[Reseña de Ollama](/es/power-local-llm/ollama-review) — un motor que Agenvoy puede usar.",
          "[Directorio de apps de IA local](/es/directory) — más herramientas de IA local."
        ]
      }
    },
    originalSource: "https://agenvoy.com"
  },
  fr: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-23",
    dateModified: "2026-12-23",
    next_refresh_due: "2027-06-23",
    theme: "Overview & Reference",
    heroImage: "/images/agenvoy-review-hero-fr.webp",
    title: "Avis Agenvoy : l’agent IA local qui teste ses outils",
    seoTitle: "Avis Agenvoy : l’agent IA local qui teste ses outils",
    intro: "Agenvoy est un agent d’IA open source qui tourne comme un seul binaire Go sur votre ordinateur, avec interface terminal, tableau de bord web, planifications, mémoire, outils en bac à sable et serveur MCP pour Claude Code et Codex. Il utilise des modèles locaux via Ollama ou LM Studio, ou des fournisseurs cloud. Cet avis traite de l’installation, des modèles, du matériel, des données et des alternatives, d’après le dépôt et le site vérifiés le 1er janvier 2027.",
    metaDescription: "Agenvoy est un agent d’IA AGPL-3.0 en un binaire Go qui écrit ses outils, les teste en bac à sable et les partage via MCP. Avec Ollama ou LM Studio.",
    twitterDescription: "Agenvoy écrit ses outils, les teste en bac à sable et les partage avec Claude Code et Codex via MCP. Modèles locaux ou cloud.",
    audience: "Les utilisateurs à l’aise avec le terminal qui veulent un agent local toujours actif avec planifications, mémoire et bac à sable, et qui souhaitent peut-être partager ses outils avec Claude Code ou Codex via MCP.",
    readTime: "5 min de lecture",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "agenvoy review",
    targetKeywords: [
      "test agenvoy",
      "agenvoy ollama",
      "agent ia local binaire go",
      "agenvoy serveur mcp",
      "agent ia auto-hébergé planification"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Agenvoy écrit ses propres outils, les teste en bac à sable et les partage avec Claude Code et Codex via MCP.** Gratuit sous AGPL-3.0, il tourne en un binaire Go avec Ollama, LM Studio ou des modèles cloud ; le README indique que les petits modèles locaux appellent les outils de façon peu fiable. La dernière version est la v1.7.5 du 31 décembre 2026.",
    quickAnswerTop: {
      fr: {
        question: "Agenvoy fonctionne-t-il avec des modèles locaux ?",
        answer: "Oui, d’après le README, qui dit qu’on peut pointer Agenvoy vers Ollama ou LM Studio et qui cite aussi des fournisseurs cloud et tout point d’accès compatible OpenAI. Le README ajoute que les petits modèles locaux appellent les outils de façon peu fiable ; le choix du modèle compte donc.",
        bullets: [
          "Gratuit sous AGPL-3.0 ; le README propose aussi une licence commerciale pour les usages qui ne peuvent pas respecter l’obligation de divulgation du code de l’AGPL.",
          "Une seule commande d’installation pour macOS et Linux ; sous Windows, il s’exécute dans WSL.",
          "La comparaison du README avec d’autres harnais d’agents est un benchmark du projet lui-même."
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
        label: "Obtenir Agenvoy",
        anchor: "get-it"
      },
      {
        label: "Installer et configurer Agenvoy",
        anchor: "setup"
      },
      {
        label: "Configuration requise",
        anchor: "hardware"
      },
      {
        label: "En bref",
        anchor: "at-a-glance"
      },
      {
        label: "Ce qu’il fait",
        anchor: "what-is"
      },
      {
        label: "Modèles et installation locale",
        anchor: "local-setup"
      },
      {
        label: "Exemples d’utilisation",
        anchor: "usage-examples"
      },
      {
        label: "Confidentialité et limites",
        anchor: "privacy"
      },
      {
        label: "Erreurs fréquentes",
        anchor: "common-mistakes"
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
            text: "Agenvoy est un agent d’IA open source qui tourne comme un seul binaire Go sur votre ordinateur et associe une interface terminal et web à des planifications, une mémoire, des outils en bac à sable et un serveur MCP."
          },
          {
            type: "plain-terms",
            text: "Vous lancez une commande d’installation, ajoutez un modèle avec la commande /model add, puis vous demandez à l’agent, dans le terminal, le tableau de bord web, Telegram ou Discord, d’exécuter des tâches, y compris récurrentes selon un horaire."
          }
        ],
        items: [
          "Installation : une commande curl pour macOS et Linux ; des archives de release existent pour macOS sur Apple silicon et pour Linux en x86_64 et arm64 ; sous Windows, on passe par WSL.",
          "Modèles : connexion avec un abonnement existant ou clé d’API ; Ollama, LM Studio et d’autres points d’accès compatibles OpenAI sont aussi pris en charge.",
          "Fonctions : planificateur, mémoire à trois niveaux, skills et sous-agents, outils que l’agent écrit et teste lui-même dans un bac à sable, serveur et client MCP et point d’accès REST compatible OpenAI.",
          "Interfaces : interface terminal, tableau de bord web sur localhost et bots Telegram et Discord qui se connectent vers l’extérieur.",
          "État : la version 1.7.5 est sortie le 31 décembre 2026 ; le dernier commit date du même jour."
        ],
        callouts: [
          {
            type: "note",
            text: "D’après le dépôt, le README, la page des versions et le site du projet. PromptQuorum n’a pas exécuté Agenvoy."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Obtenir Agenvoy",
        content: [
          "**Lancez sous macOS ou Linux la commande d’installation du README, ou téléchargez une archive de release sur GitHub, puis ajoutez un modèle avec /model add.**"
        ],
        columns: [
          "Élément",
          "Lien"
        ],
        rows: [
          {
            "Élément": "Site web",
            Lien: "[agenvoy.com](https://agenvoy.com)"
          },
          {
            "Élément": "Documentation",
            Lien: "[Agenvoy: Documentation](https://agenvoy.com/)"
          },
          {
            "Élément": "Téléchargement (macOS, Linux)",
            Lien: "[Agenvoy Releases](https://github.com/pardnchiu/Agenvoy/releases)"
          },
          {
            "Élément": "Code source",
            Lien: "[Agenvoy GitHub](https://github.com/pardnchiu/Agenvoy)"
          }
        ],
        note: "Le README donne `curl -fsSL https://agenvoy.com/scripts/install.sh | bash` pour macOS et Linux, et dans PowerShell `irm https://agenvoy.com/scripts/install.ps1 | iex` pour Windows, qui installe WSL, Ubuntu et Agenvoy. Lisez tout script avant de le passer à un shell. La [page des versions](https://github.com/pardnchiu/Agenvoy/releases) liste des archives pour macOS sur Apple silicon (arm64) et Linux x86_64 et arm64, chacune avec un fichier SHA-256. Pour Android, il décrit l’application Terminal intégrée ou Termux. Aucun minimum matériel n’est indiqué."
      },
      setup: {
        id: "setup",
        title: "Installer et configurer Agenvoy",
        content: [
          "**L’ordre suit le [démarrage rapide du README](https://github.com/pardnchiu/Agenvoy#readme).**"
        ],
        numberedItems: [
          "Lisez le script d’installation, puis lancez la commande sur macOS ou Linux ; elle ouvre l’interface terminal.",
          "Tapez `agen` pour la rouvrir.",
          "Lancez `/model add` et connectez-vous (Copilot, ChatGPT ou Claude) ou collez une clé d’API.",
          "En local, servez un modèle avec Ollama ou LM Studio et ajoutez-le de la même façon.",
          "Ouvrez le tableau de bord sur `http://127.0.0.1:17989` si vous préférez le navigateur.",
          "Confiez-lui d’abord une petite tâche et vérifiez ce qu’il demande à exécuter avant de planifier."
        ]
      },
      hardware: {
        id: "hardware",
        title: "Configuration requise",
        items: [
          "macOS sur Apple silicon, ou Linux x86_64 ou arm64 ; sous Windows, il tourne dans WSL.",
          "Les nouvelles installations WSL sont limitées à 1 CPU et 1 Go de mémoire tant que `%USERPROFILE%\\.wslconfig` n’est pas modifié.",
          "Le bac à sable utilise `sandbox-exec` (macOS) ou `bwrap` (Linux) et refuse de fonctionner s’il manque.",
          "Aucun minimum de mémoire ou de carte graphique n’est indiqué ; un modèle local a ses propres besoins."
        ]
      },
      atAGlance: {
        id: "at-a-glance",
        title: "En bref",
        columns: [
          "Critère",
          "Agenvoy"
        ],
        rows: [
          {
            "Critère": "Version",
            Agenvoy: "1.7.5"
          },
          {
            "Critère": "Dernière mise à jour",
            Agenvoy: "31 décembre 2026"
          },
          {
            "Critère": "Licence",
            Agenvoy: "AGPL-3.0 (licence commerciale disponible)"
          },
          {
            "Critère": "Plateforme",
            Agenvoy: "macOS, Linux (Windows via WSL)"
          },
          {
            "Critère": "Modèles locaux",
            Agenvoy: "Ollama, LM Studio et tout point d’accès compatible OpenAI (selon le README)"
          },
          {
            "Critère": "Prix",
            Agenvoy: "Gratuit (l’usage des modèles est facturé par votre fournisseur)"
          },
          {
            "Critère": "Société",
            Agenvoy: "Non indiquée (le site nomme le développeur Pardn Chiu et Pardn Co., Ltd ; ni politique de confidentialité ni conditions)"
          }
        ]
      },
      whatIs: {
        id: "what-is",
        title: "Ce que fait Agenvoy",
        content: [
          "**Agenvoy est un harnais d’agent local : un démon qui coordonne modèles, outils, mémoire et planifications sur votre ordinateur et rapporte les résultats dans un terminal, un tableau de bord web ou une application de messagerie.** Le README le décrit comme un agent d’IA local pour l’automatisation des tâches.",
          "Ses outils s’exécutent dans un bac à sable du système d’exploitation, que le README nomme sandbox-exec sous macOS et bubblewrap sous Linux. Quand aucun outil ne convient à une demande, l’agent peut appeler une API publique sans clé ou écrire un outil sous forme de script, le tester dans le bac à sable et le conserver pour le réutiliser. Un planificateur associe des tâches à des horaires de type cron, et la mémoire compte trois niveaux : la fenêtre de contexte, la recherche vectorielle sémantique et une archive plein texte dans SQLite.",
          "Agenvoy est aussi un serveur MCP, si bien que Claude Code, Codex, OpenCode et Cursor peuvent utiliser les mêmes outils en bac à sable, ainsi qu’un client MCP pour des serveurs externes en stdio ou HTTP. Le README cite un point d’accès REST compatible OpenAI, des skills et des sous-agents, la génération d’images, des réglages de reconnaissance et de synthèse vocales, des connecteurs en une étape comme GitHub, Notion et Linear, et le contrôle du bureau via CuaDriver. Le tableau de bord web propose la voix en direct via Gemini Live."
        ]
      },
      details: {
        id: "local-setup",
        title: "Modèles et installation locale",
        content: [
          "**Ajoutez un modèle avec /model add : selon le README, connectez-vous avec un abonnement que vous avez déjà ou collez une clé d’API, et vous pouvez pointer Agenvoy vers Ollama ou LM Studio.**"
        ],
        columns: [
          "Fournisseur",
          "Ce que disent les sources"
        ],
        rows: [
          {
            Fournisseur: "Moteurs locaux (Ollama, LM Studio)",
            "Ce que disent les sources": "Selon le README, Agenvoy peut fonctionner entièrement hors ligne avec Ollama ou LM Studio ; les petits modèles locaux appellent les outils de façon peu fiable"
          },
          {
            Fournisseur: "Fournisseurs cloud",
            "Ce que disent les sources": "Le README cite onze fournisseurs derrière une même interface plus tout point d’accès compatible OpenAI, et la connexion avec des abonnements comme Copilot, ChatGPT ou Claude"
          },
          {
            Fournisseur: "Voix",
            "Ce que disent les sources": "Selon le README, le tableau de bord web parle en direct via Gemini Live ; les fournisseurs de reconnaissance et de synthèse vocales sont configurables"
          },
          {
            Fournisseur: "Matériel",
            "Ce que disent les sources": "Le README ne donne aucun minimum matériel ; la taille du modèle local décide"
          }
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemples d’utilisation",
        items: [
          "**Tâche ponctuelle.** `agen -p` exécute un prompt en ligne de commande.",
          "**Planifications.** Programmez une tâche récurrente façon cron.",
          "**REST.** Envoyez des requêtes à `POST /v1/send`.",
          "**Outils partagés.** Ajoutez Agenvoy comme serveur MCP dans Claude Code ou Codex."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Confidentialité et limites",
        content: [
          "**Selon le README, les sessions, la mémoire et les planifications sont dans SQLite sous ~/.config/agenvoy, il n’y a ni compte Agenvoy ni copie hébergée, et les clés d’API sont dans le trousseau du système.** La destination de vos prompts dépend du modèle choisi."
        ],
        items: [
          "Avec Ollama ou LM Studio, l’inférence peut rester sur votre propre machine, selon le README ; avec un fournisseur cloud, les prompts partent chez ce fournisseur, et les fonctions Telegram, Discord et Gemini Live utilisent ces services.",
          "Selon le README, les commandes s’exécutent dans un bac à sable dont le réseau est coupé tant que vous ne l’autorisez pas pour l’appel concerné, et les points d’accès d’administration ne répondent que sur localhost ; l’agent peut néanmoins exécuter des commandes et des scripts sur votre ordinateur, vérifiez donc ce que vous autorisez.",
          "Selon le README, l’interface web (depuis la version 1.5.0) et l’interface terminal (depuis la 1.6.4) sont assistées par IA, et depuis la 1.7.0 le cadre AgenvoyGuard étend cela à tous les modules, avec fichiers de test et vérifications pour chaque changement.",
          "PromptQuorum n’a trouvé sur le site du projet ni politique de confidentialité, ni conditions, ni adresse de société, et dans le README aucune déclaration sur la télémétrie."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs fréquentes",
        items: [
          "**Attendre des tâches planifiées pendant que le Mac dort.** Le README suggère `sudo pmset -c sleep 0` sur secteur.",
          "**Garder la limite WSL** de 1 CPU et 1 Go.",
          "**Choisir un très petit modèle local** pour les appels d’outils.",
          "**Attendre un accès réseau local.** L’API d’administration ne répond que sur localhost, sauf compilation avec `make app ENABLE_LAN=1` et activation."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Agenvoy face aux alternatives",
        content: [
          "Voici d’autres agents et assistants d’IA que vous hébergez vous-même."
        ],
        columns: [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        rows: [
          {
            Outil: "Agenvoy",
            "À choisir si": "Vous voulez un agent local centré sur le terminal, avec planifications, bac à sable et serveur MCP pour Claude Code ou Codex",
            Prix: "Gratuit"
          },
          {
            Outil: "[Moltis](/fr/power-local-llm/moltis-review)",
            "À choisir si": "Vous voulez un serveur d’agent personnel en un binaire Rust, avec interface web et entrée et sortie vocales",
            Prix: "Gratuit"
          },
          {
            Outil: "[Nanobot](/fr/power-local-llm/nanobot-review)",
            "À choisir si": "Vous voulez un agent personnel auto-hébergé avec mémoire persistante, outils MCP et intégrations de messagerie",
            Prix: "Gratuit"
          },
          {
            Outil: "[OpenAgent](/fr/power-local-llm/openagent-review)",
            "À choisir si": "Vous voulez un assistant en un seul binaire avec interface web, base de connaissances documentaire et de nombreux fournisseurs de modèles",
            Prix: "Gratuit"
          },
          {
            Outil: "[Hermes Agent](/fr/power-local-llm/hermes-agent-review)",
            "À choisir si": "Vous voulez un agent personnel qui construit une mémoire persistante au fil du temps",
            Prix: "Gratuit"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "Agenvoy est-il gratuit ?",
            a: "Le logiciel est open source sous AGPL-3.0 et gratuit à exécuter. Le README propose aussi une licence commerciale pour les usages qui ne peuvent pas respecter l’obligation de divulgation du code de l’AGPL, et l’usage des modèles est facturé par le fournisseur que vous connectez."
          },
          {
            q: "Fonctionne-t-il sous Windows ?",
            a: "Pas nativement d’après le README, qui demande aux utilisateurs de Windows de l’exécuter dans WSL."
          },
          {
            q: "Claude Code ou Codex peuvent-ils utiliser ses outils ?",
            a: "Oui. Selon le README, Agenvoy est un serveur MCP, si bien que Claude Code, Codex, OpenCode et Cursor peuvent utiliser ses outils en bac à sable."
          },
          {
            q: "Les chiffres du benchmark du README sont-ils fiables ?",
            a: "C’est la comparaison propre au projet avec d’autres harnais d’agents sur quatre tâches Terminal-Bench ; lisez ces chiffres comme ceux de l’éditeur."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: [
          "Agenvoy convient aux utilisateurs à l’aise avec le terminal qui veulent un agent local toujours actif avec planifications, mémoire et bac à sable, et qui souhaitent peut-être partager ses outils avec Claude Code ou Codex via MCP, avec Ollama, LM Studio ou des modèles cloud.",
          "Les réserves : selon le README, les petits modèles locaux appellent les outils de façon peu fiable, l’agent peut exécuter des commandes sur votre ordinateur, le benchmark du README est celui du projet, et ni politique de confidentialité, ni conditions, ni adresse de société n’ont été trouvées sur le site."
        ]
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[README](https://github.com/pardnchiu/Agenvoy#readme) — fonctions, installation, notes de confidentialité, licence et benchmark.",
          "[Site web](https://agenvoy.com) — documentation, démarrage rapide et plateformes.",
          "[Versions](https://github.com/pardnchiu/Agenvoy/releases) — version 1.7.5, notes de version et archives."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lectures associées",
        items: [
          "[Avis Moltis](/fr/power-local-llm/moltis-review) — un serveur d’agent personnel en un binaire Rust.",
          "[Avis Ollama](/fr/power-local-llm/ollama-review) — un moteur qu’Agenvoy peut utiliser.",
          "[Annuaire des applis d’IA locale](/fr/directory) — d’autres outils d’IA locale."
        ]
      }
    },
    originalSource: "https://agenvoy.com"
  },
  ja: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-23",
    dateModified: "2026-12-23",
    next_refresh_due: "2027-06-23",
    theme: "Overview & Reference",
    heroImage: "/images/agenvoy-review-hero-ja.webp",
    title: "Agenvoyレビュー：ツールを自作検証するローカルAI",
    seoTitle: "Agenvoyレビュー：ツールを自作検証するローカルAI",
    intro: "Agenvoyは手元のコンピューターで1つのGoバイナリとして動くオープンソースのAIエージェントで、ターミナル画面、Web画面、スケジュール、メモリ、サンドボックス内のツール、Claude CodeやCodex向けのMCPサーバーを備えます。OllamaやLM Studioのローカルモデル、またはクラウドの提供元を使えます。本レビューは2027年1月1日に確認したリポジトリとサイトをもとに、導入、モデル、動作環境、データの扱い、代替ツールを扱います。",
    metaDescription: "Agenvoyは単一のGoバイナリで動くAGPL-3.0のAIエージェント。ツールを自作してサンドボックスで検証し、MCPで共有。OllamaやLM Studioに対応。",
    twitterDescription: "Agenvoyはツールを自作してサンドボックスで検証し、MCPでClaude CodeやCodexと共有します。ローカルでもクラウドでも利用可能。",
    audience: "ターミナルに慣れていて、スケジュール、メモリ、サンドボックスを備えた常駐のローカルエージェントがほしく、そのツールをMCP経由でClaude CodeやCodexと共有したい方。",
    readTime: "読了5分",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "agenvoy review",
    targetKeywords: [
      "Agenvoy レビュー",
      "Agenvoy Ollama",
      "ローカル AI エージェント Go バイナリ",
      "Agenvoy MCP サーバー",
      "セルフホスト AI エージェント スケジューラ"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Agenvoyはツールを自作してサンドボックスで検証し、MCPでClaude CodeやCodexと共有します。** AGPL-3.0で無料、1つのGoバイナリでOllama、LM Studio、クラウドのモデルを使えます。READMEは、小さなローカルモデルはツール呼び出しが不安定だとしています。最新版は2026年12月31日のv1.7.5です。",
    quickAnswerTop: {
      ja: {
        question: "Agenvoyはローカルモデルで使えますか？",
        answer: "はい、READMEによれば、AgenvoyをOllamaやLM Studioに向けられ、クラウドのプロバイダーやOpenAI互換のエンドポイントにも対応します。READMEは、小さなローカルモデルはツール呼び出しが不安定だとも述べているため、選ぶモデルが重要です。",
        bullets: [
          "AGPL-3.0で無料。READMEは、AGPLのソース開示要件を満たせない用途向けに商用ライセンスも提示しています。",
          "macOSとLinuxは1つのインストールコマンドで導入でき、WindowsではWSL内で動かします。",
          "READMEの他のエージェント基盤との比較は、プロジェクト自身のベンチマークです。"
        ],
        updatedDate: "2027-01-01"
      }
    },
    toc: [
      {
        label: "すぐ分かる答え",
        anchor: "quick-answer"
      },
      {
        label: "Agenvoyの入手",
        anchor: "get-it"
      },
      {
        label: "Agenvoyの始め方",
        anchor: "setup"
      },
      {
        label: "動作環境",
        anchor: "hardware"
      },
      {
        label: "概要表",
        anchor: "at-a-glance"
      },
      {
        label: "できること",
        anchor: "what-is"
      },
      {
        label: "モデルとローカル設定",
        anchor: "local-setup"
      },
      {
        label: "使用例",
        anchor: "usage-examples"
      },
      {
        label: "プライバシーと制限",
        anchor: "privacy"
      },
      {
        label: "よくある失敗",
        anchor: "common-mistakes"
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
            text: "Agenvoyは、手元のPCで単一のGoバイナリとして動き、ターミナルとWebの画面に、スケジュール、メモリ、サンドボックス内のツール、MCPサーバーを組み合わせたオープンソースのAIエージェントです。"
          },
          {
            type: "plain-terms",
            text: "インストールコマンドを1つ実行し、/model addコマンドでモデルを追加すると、ターミナル、Webダッシュボード、Telegram、Discordからエージェントにタスクを頼めます。スケジュールによる定期実行もできます。"
          }
        ],
        items: [
          "導入：macOSとLinuxは1つのcurlコマンド。リリースのアーカイブはApple silicon向けmacOSと、x86_64およびarm64のLinux向け。WindowsではWSLを使います。",
          "モデル：手持ちのサブスクリプションでサインインするかAPIキーを貼り付けます。Ollama、LM Studio、そのほかのOpenAI互換エンドポイントにも対応します。",
          "機能：スケジューラ、3層のメモリ、スキルとサブエージェント、エージェント自身が書いてサンドボックスでテストするツール、MCPサーバーとクライアント、OpenAI互換のRESTエンドポイント。",
          "インターフェース：ターミナルUI、localhostのWebダッシュボード、外向きに接続するTelegramとDiscordのボット。",
          "状況：バージョン1.7.5は2026年12月31日に公開され、最新コミットも同じ日です。"
        ],
        callouts: [
          {
            type: "note",
            text: "リポジトリ、README、リリースページ、公式サイトに基づきます。PromptQuorumはAgenvoyを実行していません。"
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Agenvoyの入手",
        content: [
          "**macOSまたはLinuxでREADMEのインストールコマンドを実行するか、GitHubからリリースのアーカイブをダウンロードし、/model addでモデルを追加します。**"
        ],
        columns: [
          "項目",
          "リンク"
        ],
        rows: [
          {
            "項目": "公式サイト",
            "リンク": "[agenvoy.com](https://agenvoy.com)"
          },
          {
            "項目": "ドキュメント",
            "リンク": "[Agenvoy: ドキュメント](https://agenvoy.com/)"
          },
          {
            "項目": "ダウンロード（macOS、Linux）",
            "リンク": "[Agenvoy リリース](https://github.com/pardnchiu/Agenvoy/releases)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[Agenvoy GitHub](https://github.com/pardnchiu/Agenvoy)"
          }
        ],
        note: "READMEはmacOSとLinux向けに`curl -fsSL https://agenvoy.com/scripts/install.sh | bash`、Windows向けにPowerShellの`irm https://agenvoy.com/scripts/install.ps1 | iex`（WSL、Ubuntu、Agenvoyを導入）を示しています。スクリプトはシェルに渡す前に内容を読んでください。[リリースページ](https://github.com/pardnchiu/Agenvoy/releases)には、Apple silicon（arm64）のmacOSとx86_64・arm64のLinux向けアーカイブがSHA-256ファイル付きで並びます。Androidは内蔵のTerminalアプリかTermuxを案内しています。最小ハードウェア要件の記載はありません。"
      },
      setup: {
        id: "setup",
        title: "Agenvoyの始め方",
        content: [
          "**手順は[READMEのクイックスタート](https://github.com/pardnchiu/Agenvoy#readme)に沿っています。**"
        ],
        numberedItems: [
          "インストールスクリプトを読んでから、macOSかLinuxで1行コマンドを実行します。ターミナル画面が開きます。",
          "もう一度開くときは`agen`と入力します。",
          "`/model add`を実行し、Copilot、ChatGPT、Claudeでサインインするか、APIキーを貼り付けます。",
          "ローカル利用では、OllamaかLM Studioでモデルを動かし、同じ手順で追加します。",
          "ブラウザで使うなら`http://127.0.0.1:17989`を開きます。",
          "まず小さな作業を任せ、実行しようとする内容を確認してからスケジュールを登録します。"
        ]
      },
      hardware: {
        id: "hardware",
        title: "動作環境",
        items: [
          "Apple siliconのmacOS、またはx86_64かarm64のLinux。WindowsではWSL内で動きます。",
          "新規のWSL環境は、`%USERPROFILE%\\.wslconfig`を変えるまで1 CPU・メモリ1 GBに制限されます。",
          "サンドボックスはmacOSで`sandbox-exec`、Linuxで`bwrap`を使い、利用できなければ実行を拒否します。",
          "メモリやGPUの最低要件の記載はありません。ローカルモデルには別の要件があります。"
        ]
      },
      atAGlance: {
        id: "at-a-glance",
        title: "概要表",
        columns: [
          "項目",
          "Agenvoy"
        ],
        rows: [
          {
            "項目": "バージョン",
            Agenvoy: "1.7.5"
          },
          {
            "項目": "最終更新",
            Agenvoy: "2026年12月31日"
          },
          {
            "項目": "ライセンス",
            Agenvoy: "AGPL-3.0（商用ライセンスあり）"
          },
          {
            "項目": "対応環境",
            Agenvoy: "macOS、Linux（WindowsはWSL経由）"
          },
          {
            "項目": "ローカルモデル",
            Agenvoy: "Ollama、LM Studio、OpenAI互換エンドポイント（READMEによる）"
          },
          {
            "項目": "料金",
            Agenvoy: "無料（モデルの利用料はプロバイダーが請求）"
          },
          {
            "項目": "運営会社",
            Agenvoy: "記載なし（サイトは開発者Pardn ChiuとPardn Co., Ltdを挙げるが、プライバシーポリシーや規約はない）"
          }
        ]
      },
      whatIs: {
        id: "what-is",
        title: "Agenvoyができること",
        content: [
          "**Agenvoyはローカルのエージェント基盤です。モデル、ツール、メモリ、スケジュールを手元のPC上でまとめて動かすデーモンで、結果をターミナル、Webダッシュボード、チャットアプリに返します。** READMEはこれをワークフロー自動化のためのローカルAIエージェントと説明しています。",
          "ツールはOS標準のサンドボックスの中で動き、READMEはmacOSではsandbox-exec、Linuxではbubblewrapを挙げています。依頼に合うツールがない場合、エージェントはキー不要の公開APIを呼ぶか、スクリプトのツールを書いてサンドボックスでテストし、再利用のために保存できます。スケジューラはタスクをcron形式のスケジュールに結び付け、メモリはコンテキストウィンドウ、意味ベクトル検索、SQLite内の全文アーカイブの3層です。",
          "Agenvoy自身がMCPサーバーでもあるため、Claude Code、Codex、OpenCode、Cursorが同じサンドボックス内のツールを使えます。また、stdioまたはHTTPで外部サーバーに接続するMCPクライアントも備えます。READMEには、OpenAI互換のRESTエンドポイント、スキルとサブエージェント、画像生成、音声認識と音声合成の設定、GitHub、Notion、Linearなどのワンステップ連携、CuaDriverによるデスクトップ操作が挙がっています。WebダッシュボードではGemini Liveによるリアルタイム音声が使えます。"
        ]
      },
      details: {
        id: "local-setup",
        title: "モデルとローカル設定",
        content: [
          "**/model addでモデルを追加します。READMEによると、手持ちのサブスクリプションでサインインするかAPIキーを貼り付け、AgenvoyをOllamaやLM Studioに向けることもできます。**"
        ],
        columns: [
          "プロバイダー",
          "資料の記載"
        ],
        rows: [
          {
            "プロバイダー": "ローカルエンジン（Ollama、LM Studio）",
            "資料の記載": "READMEによると、OllamaやLM Studioなら完全にオフラインで使えます。小さなローカルモデルはツール呼び出しが不安定だとも述べています"
          },
          {
            "プロバイダー": "クラウドのプロバイダー",
            "資料の記載": "READMEは、1つのインターフェースの背後に11のプロバイダーとOpenAI互換のエンドポイント、Copilot、ChatGPT、Claudeなどのサブスクリプションでのサインインを挙げています"
          },
          {
            "プロバイダー": "音声",
            "資料の記載": "READMEによると、WebダッシュボードはGemini Liveでリアルタイムに会話し、音声認識と音声合成のプロバイダーは設定できます"
          },
          {
            "プロバイダー": "ハードウェア",
            "資料の記載": "READMEには最小ハードウェア要件の記載がなく、ローカルモデルの大きさで決まります"
          }
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使用例",
        items: [
          "**単発の作業。** `agen -p`でコマンドラインから実行します。",
          "**スケジュール。** 定期的な作業をcron形式で登録します。",
          "**REST。** `POST /v1/send`にリクエストを送ります。",
          "**ツール共有。** Claude CodeやCodexにAgenvoyをMCPサーバーとして追加します。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "プライバシーと制限",
        content: [
          "**READMEによると、セッション、メモリ、スケジュールは~/.config/agenvoyのSQLiteに保存され、Agenvoyのアカウントもホスト側のコピーもなく、APIキーはOSのキーチェーンに保管されます。** プロンプトの送り先は選んだモデルで決まります。"
        ],
        items: [
          "READMEによると、OllamaやLM Studioを使えば推論を自分のマシンに留められます。クラウドのプロバイダーではプロンプトがそのプロバイダーに送られ、Telegram、Discord、Gemini Liveの機能もそれぞれのサービスを使います。",
          "READMEによると、コマンドはネットワークを切ったサンドボックスで実行され、その呼び出しで利用者が許可した場合にだけ通信できます。管理用エンドポイントはlocalhostでのみ応答します。それでもエージェントはPC上でコマンドやスクリプトを実行できるため、許可する内容は確認してください。",
          "READMEによると、Web画面（1.5.0以降）とターミナル画面（1.6.4以降）はAIの支援で開発され、1.7.0以降はAgenvoyGuardの仕組みで全モジュールに広げ、変更ごとにテストファイルと検証を追加します。",
          "PromptQuorumは、プロジェクトのサイトにプライバシーポリシー、規約、会社の住所を見つけられず、READMEにもテレメトリに関する記載を見つけられませんでした。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくある失敗",
        items: [
          "**Macのスリープ中にスケジュールが動くと思う。** READMEは電源接続時の`sudo pmset -c sleep 0`を案内しています。",
          "**WSLの初期制限**（1 CPU・1 GB）のまま使う。",
          "**ごく小さいローカルモデル**でツールを使わせる。",
          "**LANから接続できると思う。** 管理APIはlocalhostのみで応答し、`make app ENABLE_LAN=1`でビルドして有効にする必要があります。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Agenvoyと代替候補",
        content: [
          "次のツールも、自分で運用するAIエージェントやアシスタントです。"
        ],
        columns: [
          "ツール",
          "向いている場合",
          "料金"
        ],
        rows: [
          {
            "ツール": "Agenvoy",
            "向いている場合": "スケジュール、サンドボックス、Claude CodeやCodex向けのMCPサーバーを備えた、ターミナル中心のローカルエージェントがほしい場合",
            "料金": "無料"
          },
          {
            "ツール": "[Moltis](/ja/power-local-llm/moltis-review)",
            "向いている場合": "Webの画面と音声入出力を備えた、Rustの単一バイナリのパーソナルエージェントサーバーがほしい場合",
            "料金": "無料"
          },
          {
            "ツール": "[Nanobot](/ja/power-local-llm/nanobot-review)",
            "向いている場合": "永続メモリ、MCPツール、チャットアプリ連携を備えたセルフホスト型のパーソナルエージェントがほしい場合",
            "料金": "無料"
          },
          {
            "ツール": "[OpenAgent](/ja/power-local-llm/openagent-review)",
            "向いている場合": "Webの画面、ドキュメントのナレッジベース、多数のモデルプロバイダーを備えた単一バイナリのアシスタントがほしい場合",
            "料金": "無料"
          },
          {
            "ツール": "[Hermes Agent](/ja/power-local-llm/hermes-agent-review)",
            "向いている場合": "時間とともに永続メモリを育てるパーソナルエージェントがほしい場合",
            "料金": "無料"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "Agenvoyは無料ですか？",
            a: "ソフトウェアはAGPL-3.0のオープンソースで、無料で動かせます。READMEは、AGPLのソース開示要件を満たせない用途向けに商用ライセンスも提示しており、モデルの利用料は接続したプロバイダーが請求します。"
          },
          {
            q: "Windowsで動きますか？",
            a: "READMEによると、ネイティブでは動かず、WindowsユーザーにはWSL内での実行を案内しています。"
          },
          {
            q: "Claude CodeやCodexはそのツールを使えますか？",
            a: "はい。READMEによると、AgenvoyはMCPサーバーでもあり、Claude Code、Codex、OpenCode、Cursorがそのサンドボックス内のツールを使えます。"
          },
          {
            q: "READMEのベンチマークの数値は信頼できますか？",
            a: "プロジェクト自身が4つのTerminal-Benchタスクで他のエージェント基盤と比べたものです。開発元の数値として読んでください。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "結論",
        content: [
          "Agenvoyは、ターミナルに慣れていて、スケジュール、メモリ、サンドボックスを備えた常駐のローカルエージェントがほしく、そのツールをMCP経由でClaude CodeやCodexと共有したい人に向いています。OllamaやLM Studio、クラウドのモデルで使えます。",
          "留意点：READMEによると小さなローカルモデルはツール呼び出しが不安定で、エージェントはPC上でコマンドを実行でき、READMEのベンチマークはプロジェクト自身のものです。サイトにはプライバシーポリシー、規約、会社の住所が見当たりませんでした。"
        ]
      },
      sources: {
        id: "sources",
        title: "出典",
        items: [
          "[README](https://github.com/pardnchiu/Agenvoy#readme) — 機能、導入、プライバシーに関する記載、ライセンス、ベンチマーク。",
          "[公式サイト](https://agenvoy.com) — ドキュメント、クイックスタート、対応環境。",
          "[リリース](https://github.com/pardnchiu/Agenvoy/releases) — バージョン1.7.5、リリースノート、アーカイブ。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[Moltisレビュー](/ja/power-local-llm/moltis-review) — Rustの単一バイナリのパーソナルエージェントサーバー。",
          "[Ollamaレビュー](/ja/power-local-llm/ollama-review) — Agenvoyが使えるランタイム。",
          "[ローカルAIアプリ一覧](/ja/directory) — その他のローカルAIツール。"
        ]
      }
    },
    originalSource: "https://agenvoy.com"
  },
  zh: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-23",
    dateModified: "2026-12-23",
    next_refresh_due: "2027-06-23",
    theme: "Overview & Reference",
    heroImage: "/images/agenvoy-review-hero-zh.webp",
    title: "Agenvoy 评测：会自己编写并测试工具的本地 AI 智能体",
    seoTitle: "Agenvoy 评测：会自己编写并测试工具的本地 AI 智能体",
    intro: "Agenvoy 是一款开源 AI 智能体，以单个 Go 二进制在你的电脑上运行，带有终端界面、网页面板、定时任务、记忆、沙箱工具，以及面向 Claude Code 和 Codex 的 MCP 服务器。它可通过 Ollama 或 LM Studio 使用本地模型，也可使用云端服务商。本评测依据 2027 年 1 月 1 日核对的代码仓库和官网，介绍安装、模型、硬件、数据处理和替代方案。",
    metaDescription: "Agenvoy 是 AGPL-3.0 许可的 AI 智能体，单个 Go 二进制即可运行，自己编写工具并在沙箱中测试，通过 MCP 共享，支持 Ollama 与 LM Studio。",
    twitterDescription: "Agenvoy 自己编写工具、在沙箱中测试，并通过 MCP 与 Claude Code、Codex 共享。本地或云端模型均可。",
    audience: "习惯使用终端、想要带定时任务、记忆和沙箱的常驻本地智能体，并可能想通过 MCP 与 Claude Code 或 Codex 共享其工具的用户。",
    readTime: "阅读约5分钟",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "agenvoy review",
    targetKeywords: [
      "Agenvoy 评测",
      "Agenvoy Ollama",
      "本地 AI 智能体 Go 二进制",
      "Agenvoy MCP 服务器",
      "自托管 AI 智能体 定时任务"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Agenvoy 自己编写工具并在沙箱中测试，再通过 MCP 与 Claude Code 和 Codex 共享。** 它以 AGPL-3.0 免费提供，单个 Go 二进制即可搭配 Ollama、LM Studio 或云端模型；README 称小型本地模型调用工具不太可靠。最新版本是 2026 年 12 月 31 日发布的 v1.7.5。",
    quickAnswerTop: {
      zh: {
        question: "Agenvoy 能使用本地模型吗？",
        answer: "可以，据 README，可以让 Agenvoy 指向 Ollama 或 LM Studio，它也列出云端提供商和任何兼容 OpenAI 的端点。README 还说，小型本地模型调用工具不太可靠，所以所选模型很重要。",
        bullets: [
          "免费，采用 AGPL-3.0；README 还为无法满足 AGPL 源码公开要求的用途提供商业许可证。",
          "macOS 和 Linux 只需一条安装命令；Windows 需在 WSL 中运行。",
          "README 中与其他智能体框架的对比是项目自己的基准测试。"
        ],
        updatedDate: "2027-01-01"
      }
    },
    toc: [
      {
        label: "快速回答",
        anchor: "quick-answer"
      },
      {
        label: "获取 Agenvoy",
        anchor: "get-it"
      },
      {
        label: "如何配置 Agenvoy",
        anchor: "setup"
      },
      {
        label: "系统要求",
        anchor: "hardware"
      },
      {
        label: "概览",
        anchor: "at-a-glance"
      },
      {
        label: "功能",
        anchor: "what-is"
      },
      {
        label: "模型与本地设置",
        anchor: "local-setup"
      },
      {
        label: "使用示例",
        anchor: "usage-examples"
      },
      {
        label: "隐私与局限",
        anchor: "privacy"
      },
      {
        label: "常见错误",
        anchor: "common-mistakes"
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
            text: "Agenvoy 是一款开源 AI 智能体，以单个 Go 二进制在你的电脑上运行，把终端和网页界面与定时任务、记忆、沙箱工具和 MCP 服务器结合在一起。"
          },
          {
            type: "plain-terms",
            text: "你运行一条安装命令，用 /model add 命令添加模型，然后就可以在终端、网页仪表盘、Telegram 或 Discord 中让智能体执行任务，也包括按计划重复执行的任务。"
          }
        ],
        items: [
          "安装：macOS 和 Linux 用一条 curl 命令；发布包有 Apple 芯片的 macOS 版，以及 x86_64 和 arm64 的 Linux 版；Windows 使用 WSL。",
          "模型：用已有订阅登录或粘贴 API 密钥；也支持 Ollama、LM Studio 和其他兼容 OpenAI 的端点。",
          "功能：任务调度器、三层记忆、技能与子智能体、智能体自己编写并在沙箱中测试的工具、MCP 服务器与客户端，以及兼容 OpenAI 的 REST 端点。",
          "界面：终端界面、localhost 上的网页仪表盘，以及主动向外连接的 Telegram 和 Discord 机器人。",
          "状态：1.7.5 版于 2026 年 12 月 31 日发布；最近一次提交也在同一天。"
        ],
        callouts: [
          {
            type: "note",
            text: "依据代码仓库、README、发布页和项目网站。PromptQuorum 未运行过 Agenvoy。"
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "获取 Agenvoy",
        content: [
          "**在 macOS 或 Linux 上运行 README 中的安装命令，或从 GitHub 下载发布包，然后用 /model add 添加模型。**"
        ],
        columns: [
          "项目",
          "链接"
        ],
        rows: [
          {
            "项目": "官网",
            "链接": "[agenvoy.com](https://agenvoy.com)"
          },
          {
            "项目": "文档",
            "链接": "[Agenvoy: 文档](https://agenvoy.com/)"
          },
          {
            "项目": "下载（macOS、Linux）",
            "链接": "[Agenvoy 发布页](https://github.com/pardnchiu/Agenvoy/releases)"
          },
          {
            "项目": "源代码",
            "链接": "[Agenvoy GitHub](https://github.com/pardnchiu/Agenvoy)"
          }
        ],
        note: "README 给出 macOS 和 Linux 的命令 `curl -fsSL https://agenvoy.com/scripts/install.sh | bash`，以及 Windows 下 PowerShell 的 `irm https://agenvoy.com/scripts/install.ps1 | iex`（会安装 WSL、Ubuntu 和 Agenvoy）。任何脚本在交给 shell 执行前都应先阅读。[发布页](https://github.com/pardnchiu/Agenvoy/releases)列出 Apple silicon（arm64）的 macOS 以及 x86_64、arm64 的 Linux 压缩包，各附 SHA-256 文件。Android 上可用内置终端应用或 Termux。README 未给出最低硬件要求。"
      },
      setup: {
        id: "setup",
        title: "如何配置 Agenvoy",
        content: [
          "**步骤依照 [README 快速上手](https://github.com/pardnchiu/Agenvoy#readme)。**"
        ],
        numberedItems: [
          "先阅读安装脚本，再在 macOS 或 Linux 上运行一行命令，随即打开终端界面。",
          "之后输入 `agen` 即可重新打开。",
          "运行 `/model add`，用 Copilot、ChatGPT 或 Claude 登录，或粘贴 API 密钥。",
          "本地使用时，先让 Ollama 或 LM Studio 提供模型，再以同样方式添加。",
          "喜欢用浏览器可打开 `http://127.0.0.1:17989`。",
          "先交给它一个小任务，看清它要执行什么，再添加定时任务。"
        ]
      },
      hardware: {
        id: "hardware",
        title: "系统要求",
        items: [
          "Apple silicon 的 macOS，或 x86_64、arm64 的 Linux；Windows 下在 WSL 中运行。",
          "新装的 WSL 默认限制为 1 个 CPU、1 GB 内存，需修改 `%USERPROFILE%\\.wslconfig`。",
          "沙箱在 macOS 用 `sandbox-exec`，在 Linux 用 `bwrap`，不可用时拒绝运行。",
          "未给出内存或显卡最低要求；本地模型另有自身要求。"
        ]
      },
      atAGlance: {
        id: "at-a-glance",
        title: "概览",
        columns: [
          "项目",
          "Agenvoy"
        ],
        rows: [
          {
            "项目": "版本",
            Agenvoy: "1.7.5"
          },
          {
            "项目": "最后更新",
            Agenvoy: "2026 年 12 月 31 日"
          },
          {
            "项目": "许可证",
            Agenvoy: "AGPL-3.0（另有商业许可证）"
          },
          {
            "项目": "平台",
            Agenvoy: "macOS、Linux（Windows 经 WSL）"
          },
          {
            "项目": "本地模型",
            Agenvoy: "Ollama、LM Studio 及任何兼容 OpenAI 的端点（据 README）"
          },
          {
            "项目": "价格",
            Agenvoy: "免费（模型费用由你的提供商收取）"
          },
          {
            "项目": "公司",
            Agenvoy: "未说明（网站列出开发者 Pardn Chiu 和 Pardn Co., Ltd；无隐私政策或条款）"
          }
        ]
      },
      whatIs: {
        id: "what-is",
        title: "Agenvoy 能做什么",
        content: [
          "**Agenvoy 是一个本地智能体框架：它是在你的电脑上协调模型、工具、记忆和定时任务的守护进程，并把结果回报到终端、网页仪表盘或聊天应用。** README 称它是用于工作流自动化的本地 AI 智能体。",
          "它的工具在操作系统自带的沙箱中运行，README 点名 macOS 上的 sandbox-exec 和 Linux 上的 bubblewrap。当没有合适的工具时，智能体可以调用无需密钥的公开 API，或编写脚本工具、在沙箱中测试并保存以便复用。调度器把任务绑定到 cron 式的计划，记忆分三层：上下文窗口、语义向量搜索，以及 SQLite 中的全文归档。",
          "Agenvoy 本身也是 MCP 服务器，因此 Claude Code、Codex、OpenCode 和 Cursor 可以使用同一批沙箱工具，同时它还是通过 stdio 或 HTTP 连接外部服务器的 MCP 客户端。README 还列出兼容 OpenAI 的 REST 端点、技能与子智能体、图像生成、语音识别与语音合成设置、GitHub、Notion、Linear 等一步式连接器，以及通过 CuaDriver 的桌面控制。网页仪表盘通过 Gemini Live 提供实时语音。"
        ]
      },
      details: {
        id: "local-setup",
        title: "模型与本地设置",
        content: [
          "**用 /model add 添加模型：据 README，可用已有订阅登录或粘贴 API 密钥，也可以让 Agenvoy 指向 Ollama 或 LM Studio。**"
        ],
        columns: [
          "提供商",
          "资料中的说法"
        ],
        rows: [
          {
            "提供商": "本地引擎（Ollama、LM Studio）",
            "资料中的说法": "README 称搭配 Ollama 或 LM Studio 可完全离线运行，同时指出小型本地模型调用工具不太可靠"
          },
          {
            "提供商": "云端提供商",
            "资料中的说法": "README 列出统一接口背后的十一家提供商，以及任何兼容 OpenAI 的端点，并支持用 Copilot、ChatGPT 或 Claude 等订阅登录"
          },
          {
            "提供商": "语音",
            "资料中的说法": "据 README，网页仪表盘通过 Gemini Live 实时对话；语音识别和语音合成提供商可配置"
          },
          {
            "提供商": "硬件",
            "资料中的说法": "README 没有给出最低硬件要求，取决于本地模型的大小"
          }
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使用示例",
        items: [
          "**单次任务。** 用 `agen -p` 在命令行执行。",
          "**定时任务。** 按 cron 方式安排周期任务。",
          "**REST。** 向 `POST /v1/send` 发送请求。",
          "**共享工具。** 在 Claude Code 或 Codex 中把 Agenvoy 添加为 MCP 服务器。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "隐私与局限",
        content: [
          "**据 README，会话、记忆和定时任务存放在 ~/.config/agenvoy 下的 SQLite 中，没有 Agenvoy 账号，也没有托管副本，API 密钥保存在操作系统钥匙串里。** 提示词发往哪里取决于你选择的模型。"
        ],
        items: [
          "据 README，使用 Ollama 或 LM Studio 时推理可以留在你自己的电脑上；使用云端提供商时，提示词会发给该提供商，Telegram、Discord 和 Gemini Live 功能也会使用这些服务。",
          "据 README，命令在关闭网络的沙箱中运行，除非你为该次调用批准联网，管理端点只在 localhost 响应；不过智能体仍可在你的电脑上运行命令和脚本，所以请留意你批准的内容。",
          "README 称网页界面（1.5.0 起）和终端界面（1.6.4 起）在 AI 辅助下开发，1.7.0 起 AgenvoyGuard 框架把这一做法扩展到所有模块，为每次改动补充测试文件和验证。",
          "PromptQuorum 在项目网站上没有找到隐私政策、条款或公司地址，在 README 中也没有找到关于遥测的说明。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        items: [
          "**以为 Mac 睡眠时定时任务仍会运行。** README 建议接电源时执行 `sudo pmset -c sleep 0`。",
          "**沿用 WSL 默认限制**（1 CPU、1 GB）。",
          "**用很小的本地模型**做工具调用。",
          "**以为局域网可以访问。** 管理接口默认只响应 localhost，需用 `make app ENABLE_LAN=1` 构建并启用。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Agenvoy 与同类工具",
        content: [
          "下面这些也是可以自己运行的 AI 智能体和助手。"
        ],
        columns: [
          "工具",
          "适合场景",
          "价格"
        ],
        rows: [
          {
            "工具": "Agenvoy",
            "适合场景": "想要以终端为中心、带定时任务、沙箱和面向 Claude Code 或 Codex 的 MCP 服务器的本地智能体",
            "价格": "免费"
          },
          {
            "工具": "[Moltis](/zh/power-local-llm/moltis-review)",
            "适合场景": "想要单个 Rust 二进制的个人智能体服务器，带网页界面和语音输入输出",
            "价格": "免费"
          },
          {
            "工具": "[Nanobot](/zh/power-local-llm/nanobot-review)",
            "适合场景": "想要带持久记忆、MCP 工具和聊天应用集成的自托管个人智能体",
            "价格": "免费"
          },
          {
            "工具": "[OpenAgent](/zh/power-local-llm/openagent-review)",
            "适合场景": "想要单个二进制的助手，带网页界面、文档知识库和众多模型提供商",
            "价格": "免费"
          },
          {
            "工具": "[Hermes Agent](/zh/power-local-llm/hermes-agent-review)",
            "适合场景": "想要一个会随时间积累持久记忆的个人智能体",
            "价格": "免费"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "Agenvoy 免费吗？",
            a: "软件采用 AGPL-3.0 开源，可免费运行。README 还为无法满足 AGPL 源码公开要求的用途提供商业许可证，模型费用由你连接的提供商收取。"
          },
          {
            q: "能在 Windows 上运行吗？",
            a: "据 README，不能原生运行，它要求 Windows 用户在 WSL 中运行。"
          },
          {
            q: "Claude Code 或 Codex 能使用它的工具吗？",
            a: "可以。据 README，Agenvoy 是 MCP 服务器，因此 Claude Code、Codex、OpenCode 和 Cursor 可以使用它的沙箱工具。"
          },
          {
            q: "README 里的基准测试数字可靠吗？",
            a: "那是项目自己在四个 Terminal-Bench 任务上与其他智能体框架的对比，应视为开发方提供的数字。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: [
          "Agenvoy 适合习惯使用终端、想要带定时任务、记忆和沙箱的常驻本地智能体，并可能想通过 MCP 与 Claude Code 或 Codex 共享其工具的用户，可搭配 Ollama、LM Studio 或云端模型。",
          "需要注意：README 称小型本地模型调用工具不太可靠；智能体可以在你的电脑上运行命令；README 的基准测试出自项目自身；网站上未找到隐私政策、条款或公司地址。"
        ]
      },
      sources: {
        id: "sources",
        title: "来源",
        items: [
          "[README](https://github.com/pardnchiu/Agenvoy#readme) — 功能、安装、隐私说明、许可证和基准测试。",
          "[官网](https://agenvoy.com) — 文档、快速开始和平台。",
          "[发布页](https://github.com/pardnchiu/Agenvoy/releases) — 1.7.5 版、发布说明和压缩包。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
          "[Moltis 评测](/zh/power-local-llm/moltis-review) — 单个 Rust 二进制的个人智能体服务器。",
          "[Ollama 评测](/zh/power-local-llm/ollama-review) — Agenvoy 可以使用的运行时。",
          "[本地 AI 应用目录](/zh/directory) — 更多本地 AI 工具。"
        ]
      }
    },
    originalSource: "https://agenvoy.com"
  },
  pt: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-23",
    dateModified: "2026-12-23",
    next_refresh_due: "2027-06-23",
    theme: "Overview & Reference",
    heroImage: "/images/agenvoy-review-hero-pt.webp",
    title: "Análise do Agenvoy: agente de IA que testa as ferramentas",
    seoTitle: "Análise do Agenvoy: agente de IA que testa as ferramentas",
    intro: "O Agenvoy é um agente de IA de código aberto que roda como um único binário Go no seu computador, com interface de terminal, painel web, agendamentos, memória, ferramentas em sandbox e servidor MCP para Claude Code e Codex. Usa modelos locais via Ollama ou LM Studio, ou provedores na nuvem. Esta análise cobre instalação, modelos, hardware, dados e alternativas, com base no repositório e no site verificados em 1º de janeiro de 2027.",
    metaDescription: "O Agenvoy é um agente de IA AGPL-3.0 em um binário Go que escreve suas ferramentas, testa em sandbox e compartilha via MCP. Com Ollama ou LM Studio.",
    twitterDescription: "O Agenvoy escreve suas ferramentas, testa em sandbox e compartilha com Claude Code e Codex via MCP. Modelos locais ou na nuvem.",
    audience: "Usuários à vontade com o terminal que querem um agente local sempre ativo com agendamentos, memória e sandbox, e que talvez queiram compartilhar suas ferramentas com Claude Code ou Codex via MCP.",
    readTime: "5 min de leitura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "agenvoy review",
    targetKeywords: [
      "análise agenvoy",
      "agenvoy ollama",
      "agente de ia local binário go",
      "agenvoy servidor mcp",
      "agente de ia auto-hospedado com agendamento"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**O Agenvoy escreve as próprias ferramentas, testa-as em sandbox e as compartilha com Claude Code e Codex via MCP.** É gratuito sob AGPL-3.0 e roda como um binário Go com Ollama, LM Studio ou modelos na nuvem; o README diz que modelos locais pequenos chamam ferramentas de forma pouco confiável. A versão mais recente é a v1.7.5, de 31 de dezembro de 2026.",
    quickAnswerTop: {
      pt: {
        question: "O Agenvoy funciona com modelos locais?",
        answer: "Sim, segundo o README, que diz que dá para apontar o Agenvoy para o Ollama ou o LM Studio e que também cita provedores na nuvem e qualquer endpoint compatível com a OpenAI. O README acrescenta que modelos locais pequenos chamam ferramentas de forma pouco confiável, então o modelo escolhido importa.",
        bullets: [
          "Gratuito sob AGPL-3.0; o README também oferece uma licença comercial para usos que não podem cumprir a exigência de abertura do código da AGPL.",
          "Um único comando de instalação para macOS e Linux; no Windows ele roda dentro do WSL.",
          "A comparação do README com outros arneses de agentes é um benchmark do próprio projeto."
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
        label: "Obter o Agenvoy",
        anchor: "get-it"
      },
      {
        label: "Como configurar o Agenvoy",
        anchor: "setup"
      },
      {
        label: "Requisitos do sistema",
        anchor: "hardware"
      },
      {
        label: "Visão geral",
        anchor: "at-a-glance"
      },
      {
        label: "O que ele faz",
        anchor: "what-is"
      },
      {
        label: "Modelos e configuração local",
        anchor: "local-setup"
      },
      {
        label: "Exemplos de uso",
        anchor: "usage-examples"
      },
      {
        label: "Privacidade e limites",
        anchor: "privacy"
      },
      {
        label: "Erros comuns",
        anchor: "common-mistakes"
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
            text: "O Agenvoy é um agente de IA de código aberto que roda como um único binário Go no seu computador e combina uma interface de terminal e web com agendamentos, memória, ferramentas em sandbox e um servidor MCP."
          },
          {
            type: "plain-terms",
            text: "Você executa um comando de instalação, adiciona um modelo com o comando /model add e depois pede ao agente, no terminal, no painel web, no Telegram ou no Discord, que faça tarefas, inclusive recorrentes, por agendamento."
          }
        ],
        items: [
          "Instalação: um comando curl para macOS e Linux; há arquivos de release para macOS em Apple silicon e para Linux em x86_64 e arm64; no Windows usa-se o WSL.",
          "Modelos: login com uma assinatura que você já tem ou chave de API; Ollama, LM Studio e outros endpoints compatíveis com a OpenAI também são aceitos.",
          "Recursos: agendador, memória em três camadas, skills e subagentes, ferramentas que o próprio agente escreve e testa em um sandbox, servidor e cliente MCP e um endpoint REST compatível com a OpenAI.",
          "Interfaces: interface de terminal, um painel web no localhost e bots de Telegram e Discord que se conectam para fora.",
          "Situação: a versão 1.7.5 saiu em 31 de dezembro de 2026; o último commit é do mesmo dia."
        ],
        callouts: [
          {
            type: "note",
            text: "Com base no repositório, no README, na página de versões e no site do projeto. A PromptQuorum não executou o Agenvoy."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Obter o Agenvoy",
        content: [
          "**Execute no macOS ou no Linux o comando de instalação do README, ou baixe um arquivo de release do GitHub, e depois adicione um modelo com /model add.**"
        ],
        columns: [
          "Item",
          "Link"
        ],
        rows: [
          {
            Item: "Site",
            Link: "[agenvoy.com](https://agenvoy.com)"
          },
          {
            Item: "Documentação",
            Link: "[Agenvoy: Documentação](https://agenvoy.com/)"
          },
          {
            Item: "Download (macOS, Linux)",
            Link: "[Agenvoy Releases](https://github.com/pardnchiu/Agenvoy/releases)"
          },
          {
            Item: "Código-fonte",
            Link: "[Agenvoy GitHub](https://github.com/pardnchiu/Agenvoy)"
          }
        ],
        note: "O README indica `curl -fsSL https://agenvoy.com/scripts/install.sh | bash` para macOS e Linux e, no PowerShell, `irm https://agenvoy.com/scripts/install.ps1 | iex` para Windows, que instala WSL, Ubuntu e Agenvoy. Leia qualquer script antes de enviá-lo a um shell. A [página de versões](https://github.com/pardnchiu/Agenvoy/releases) lista arquivos para macOS em Apple silicon (arm64) e Linux x86_64 e arm64, cada um com SHA-256. Para Android descreve o app Terminal integrado ou o Termux. Não informa hardware mínimo."
      },
      setup: {
        id: "setup",
        title: "Como configurar o Agenvoy",
        content: [
          "**A ordem segue o [início rápido do README](https://github.com/pardnchiu/Agenvoy#readme).**"
        ],
        numberedItems: [
          "Leia o script de instalação e rode o comando no macOS ou Linux; ele abre a interface de terminal.",
          "Digite `agen` para reabri-la.",
          "Rode `/model add` e entre (Copilot, ChatGPT ou Claude) ou cole uma chave de API.",
          "Para uso local, sirva um modelo com Ollama ou LM Studio e adicione da mesma forma.",
          "Abra o painel em `http://127.0.0.1:17989` se preferir o navegador.",
          "Dê primeiro uma tarefa pequena e revise o que ele pede para executar antes de agendar."
        ]
      },
      hardware: {
        id: "hardware",
        title: "Requisitos do sistema",
        items: [
          "macOS em Apple silicon ou Linux x86_64 ou arm64; no Windows roda dentro do WSL.",
          "Instalações novas do WSL ficam limitadas a 1 CPU e 1 GB de memória até você alterar `%USERPROFILE%\\.wslconfig`.",
          "O sandbox usa `sandbox-exec` (macOS) ou `bwrap` (Linux) e não roda se ele faltar.",
          "Não há mínimo de memória ou placa de vídeo informado; um modelo local tem suas próprias exigências."
        ]
      },
      atAGlance: {
        id: "at-a-glance",
        title: "Visão geral",
        columns: [
          "Atributo",
          "Agenvoy"
        ],
        rows: [
          {
            Atributo: "Versão",
            Agenvoy: "1.7.5"
          },
          {
            Atributo: "Última atualização",
            Agenvoy: "31 de dezembro de 2026"
          },
          {
            Atributo: "Licença",
            Agenvoy: "AGPL-3.0 (licença comercial disponível)"
          },
          {
            Atributo: "Plataforma",
            Agenvoy: "macOS, Linux (Windows via WSL)"
          },
          {
            Atributo: "Modelos locais",
            Agenvoy: "Ollama, LM Studio e qualquer endpoint compatível com a OpenAI (segundo o README)"
          },
          {
            Atributo: "Preço",
            Agenvoy: "Grátis (o uso de modelos é cobrado pelo seu provedor)"
          },
          {
            Atributo: "Empresa",
            Agenvoy: "Não informada (o site cita o desenvolvedor Pardn Chiu e a Pardn Co., Ltd; sem política de privacidade nem termos)"
          }
        ]
      },
      whatIs: {
        id: "what-is",
        title: "O que o Agenvoy faz",
        content: [
          "**O Agenvoy é um arnês de agente local: um daemon que coordena modelos, ferramentas, memória e agendamentos no seu computador e relata os resultados em um terminal, em um painel web ou em um app de chat.** O README o descreve como um agente de IA local para automação de fluxos de trabalho.",
          "Suas ferramentas rodam em um sandbox do sistema operacional, que o README nomeia como sandbox-exec no macOS e bubblewrap no Linux. Quando nenhuma ferramenta serve para um pedido, o agente pode chamar uma API pública sem chave ou escrever uma ferramenta de script, testá-la no sandbox e guardá-la para reutilização. Um agendador liga tarefas a horários no estilo cron, e a memória tem três camadas: a janela de contexto, a busca vetorial semântica e um arquivo de texto completo no SQLite.",
          "O Agenvoy também é um servidor MCP, de modo que Claude Code, Codex, OpenCode e Cursor podem usar as mesmas ferramentas em sandbox, e um cliente MCP para servidores externos por stdio ou HTTP. O README cita um endpoint REST compatível com a OpenAI, skills e subagentes, geração de imagens, ajustes de reconhecimento e síntese de voz, conectores de um passo como GitHub, Notion e Linear e controle da área de trabalho via CuaDriver. O painel web oferece voz ao vivo pelo Gemini Live."
        ]
      },
      details: {
        id: "local-setup",
        title: "Modelos e configuração local",
        content: [
          "**Adicione um modelo com /model add: segundo o README, entre com uma assinatura que você já tem ou cole uma chave de API, e você pode apontar o Agenvoy para o Ollama ou o LM Studio.**"
        ],
        columns: [
          "Provedor",
          "O que dizem as fontes"
        ],
        rows: [
          {
            Provedor: "Motores locais (Ollama, LM Studio)",
            "O que dizem as fontes": "Segundo o README, o Agenvoy pode rodar totalmente offline com Ollama ou LM Studio; modelos locais pequenos chamam ferramentas de forma pouco confiável"
          },
          {
            Provedor: "Provedores na nuvem",
            "O que dizem as fontes": "O README cita onze provedores atrás de uma mesma interface mais qualquer endpoint compatível com a OpenAI, e login com assinaturas como Copilot, ChatGPT ou Claude"
          },
          {
            Provedor: "Voz",
            "O que dizem as fontes": "Segundo o README, o painel web conversa ao vivo pelo Gemini Live; os provedores de reconhecimento e de síntese de voz são configuráveis"
          },
          {
            Provedor: "Hardware",
            "O que dizem as fontes": "O README não informa requisitos mínimos de hardware; o tamanho do modelo local é que decide"
          }
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemplos de uso",
        items: [
          "**Tarefa avulsa.** `agen -p` executa um prompt pela linha de comando.",
          "**Agendamentos.** Programe tarefas recorrentes no estilo cron.",
          "**REST.** Envie requisições para `POST /v1/send`.",
          "**Ferramentas compartilhadas.** Adicione o Agenvoy como servidor MCP no Claude Code ou no Codex."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Privacidade e limites",
        content: [
          "**Segundo o README, sessões, memória e agendamentos ficam em SQLite sob ~/.config/agenvoy, não há conta do Agenvoy nem cópia hospedada, e as chaves de API ficam no chaveiro do sistema.** Para onde vão seus prompts depende do modelo escolhido."
        ],
        items: [
          "Com Ollama ou LM Studio, a inferência pode ficar na sua própria máquina, segundo o README; com um provedor na nuvem, os prompts vão para esse provedor, e os recursos de Telegram, Discord e Gemini Live usam esses serviços.",
          "Segundo o README, os comandos rodam em um sandbox com a rede desligada, a menos que você a aprove para aquela chamada, e os endpoints de gerenciamento respondem apenas no localhost; ainda assim o agente pode executar comandos e scripts no seu computador, então revise o que você aprovar.",
          "Segundo o README, a interface web (desde a versão 1.5.0) e a de terminal (desde a 1.6.4) são feitas com apoio de IA, e desde a 1.7.0 o framework AgenvoyGuard estende isso a todos os módulos, com arquivos de teste e verificações a cada mudança.",
          "A PromptQuorum não encontrou no site do projeto política de privacidade, termos nem endereço de empresa, e no README nenhuma declaração sobre telemetria."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        items: [
          "**Esperar agendamentos com o Mac dormindo.** O README sugere `sudo pmset -c sleep 0` na tomada.",
          "**Manter o limite do WSL** de 1 CPU e 1 GB.",
          "**Escolher um modelo local muito pequeno** para usar ferramentas.",
          "**Esperar acesso pela rede local.** A API de gestão só responde em localhost, a menos que você compile com `make app ENABLE_LAN=1` e ative."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Agenvoy frente às alternativas",
        content: [
          "Estes são outros agentes e assistentes de IA que você mesmo hospeda."
        ],
        columns: [
          "Ferramenta",
          "Escolha se",
          "Preço"
        ],
        rows: [
          {
            Ferramenta: "Agenvoy",
            "Escolha se": "Você quer um agente local centrado no terminal, com agendamentos, sandbox e servidor MCP para Claude Code ou Codex",
            "Preço": "Grátis"
          },
          {
            Ferramenta: "[Moltis](/pt/power-local-llm/moltis-review)",
            "Escolha se": "Você quer um servidor de agente pessoal em um binário Rust, com interface web e entrada e saída de voz",
            "Preço": "Grátis"
          },
          {
            Ferramenta: "[Nanobot](/pt/power-local-llm/nanobot-review)",
            "Escolha se": "Você quer um agente pessoal auto-hospedado com memória persistente, ferramentas MCP e integrações com apps de chat",
            "Preço": "Grátis"
          },
          {
            Ferramenta: "[OpenAgent](/pt/power-local-llm/openagent-review)",
            "Escolha se": "Você quer um assistente em um único binário, com interface web, base de conhecimento de documentos e muitos provedores de modelos",
            "Preço": "Grátis"
          },
          {
            Ferramenta: "[Hermes Agent](/pt/power-local-llm/hermes-agent-review)",
            "Escolha se": "Você quer um agente pessoal que vai construindo memória persistente com o tempo",
            "Preço": "Grátis"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "O Agenvoy é gratuito?",
            a: "O software é de código aberto sob AGPL-3.0 e gratuito para executar. O README também oferece uma licença comercial para usos que não podem cumprir a exigência de abertura do código da AGPL, e o uso de modelos é cobrado pelo provedor que você conectar."
          },
          {
            q: "Ele roda no Windows?",
            a: "Não nativamente, segundo o README, que manda os usuários de Windows executá-lo dentro do WSL."
          },
          {
            q: "Claude Code ou Codex podem usar as ferramentas dele?",
            a: "Sim. Segundo o README, o Agenvoy é um servidor MCP, de modo que Claude Code, Codex, OpenCode e Cursor podem usar suas ferramentas em sandbox."
          },
          {
            q: "Os números do benchmark do README são confiáveis?",
            a: "É a comparação do próprio projeto com outros arneses de agentes em quatro tarefas do Terminal-Bench; leia como números do autor."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: [
          "O Agenvoy combina com usuários à vontade com o terminal que querem um agente local sempre ativo com agendamentos, memória e sandbox, e que talvez queiram compartilhar suas ferramentas com Claude Code ou Codex via MCP, com Ollama, LM Studio ou modelos na nuvem.",
          "As ressalvas: segundo o README, modelos locais pequenos chamam ferramentas de forma pouco confiável, o agente pode executar comandos no seu computador, o benchmark do README é do próprio projeto, e no site não foram encontrados política de privacidade, termos nem endereço de empresa."
        ]
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[README](https://github.com/pardnchiu/Agenvoy#readme) — recursos, instalação, notas de privacidade, licença e benchmark.",
          "[Site](https://agenvoy.com) — documentação, início rápido e plataformas.",
          "[Versões](https://github.com/pardnchiu/Agenvoy/releases) — versão 1.7.5, notas e arquivos."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leituras relacionadas",
        items: [
          "[Análise do Moltis](/pt/power-local-llm/moltis-review) — um servidor de agente pessoal em um binário Rust.",
          "[Análise do Ollama](/pt/power-local-llm/ollama-review) — um motor que o Agenvoy pode usar.",
          "[Diretório de apps de IA local](/pt/directory) — mais ferramentas de IA local."
        ]
      }
    },
    originalSource: "https://agenvoy.com"
  },
  ar: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-23",
    dateModified: "2026-12-23",
    next_refresh_due: "2027-06-23",
    theme: "Overview & Reference",
    heroImage: "/images/agenvoy-review-hero-ar.webp",
    title: "مراجعة Agenvoy: وكيل ذكاء اصطناعي محلي يختبر أدواته",
    seoTitle: "مراجعة Agenvoy: وكيل ذكاء اصطناعي محلي يختبر أدواته",
    intro: "Agenvoy وكيل ذكاء اصطناعي مفتوح المصدر يعمل كملف Go واحد على حاسوبك، بواجهة طرفية ولوحة ويب وجدولة وذاكرة وأدوات في بيئة معزولة وخادم MCP لأداتي Claude Code وCodex. ويستخدم نماذج محلية عبر Ollama أو LM Studio أو مزوّدين سحابيين. تتناول هذه المراجعة التثبيت والنماذج والعتاد والبيانات والبدائل، استناداً إلى المستودع والموقع وقد فُحصا في 1 يناير 2027.",
    metaDescription: "Agenvoy وكيل ذكاء اصطناعي برخصة AGPL-3.0 في ملف Go واحد، يكتب أدواته ويختبرها في بيئة معزولة ويشاركها عبر MCP، ويعمل مع Ollama أو LM Studio.",
    twitterDescription: "يكتب Agenvoy أدواته ويختبرها في بيئة معزولة ويشاركها مع Claude Code وCodex عبر MCP. نماذج محلية أو سحابية.",
    audience: "المستخدمون المرتاحون للطرفية الذين يريدون وكيلًا محليًا يعمل دائمًا مع جدولة وذاكرة وبيئة معزولة، وربما يريدون مشاركة أدواته مع Claude Code أو Codex عبر MCP.",
    readTime: "قراءة 5 دقائق",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "agenvoy review",
    targetKeywords: [
      "مراجعة agenvoy",
      "agenvoy ollama",
      "وكيل ذكاء اصطناعي محلي go",
      "خادم agenvoy mcp",
      "وكيل ذكاء اصطناعي مستضاف ذاتيًا مع جدولة"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**يكتب Agenvoy أدواته بنفسه ويختبرها في بيئة معزولة ويشاركها مع Claude Code وCodex عبر MCP.** وهو مجاني برخصة AGPL-3.0 ويعمل كملف Go واحد مع Ollama أو LM Studio أو نماذج سحابية؛ ويذكر README أن النماذج المحلية الصغيرة تستدعي الأدوات بشكل غير موثوق. أحدث إصدار هو v1.7.5 بتاريخ 31 ديسمبر 2026.",
    quickAnswerTop: {
      ar: {
        question: "هل يعمل Agenvoy مع النماذج المحلية؟",
        answer: "نعم، بحسب README الذي يقول إنه يمكن توجيه Agenvoy إلى Ollama أو LM Studio، ويذكر أيضًا مزودين سحابيين وأي نقطة نهاية متوافقة مع OpenAI. ويضيف README أن النماذج المحلية الصغيرة تستدعي الأدوات بشكل غير موثوق، لذا فاختيار النموذج مهم.",
        bullets: [
          "مجاني بترخيص AGPL-3.0؛ ويعرض README أيضًا ترخيصًا تجاريًا للاستخدامات التي لا تستطيع الوفاء بشرط إتاحة الشيفرة في AGPL.",
          "أمر تثبيت واحد لـ macOS وLinux؛ وعلى Windows يعمل داخل WSL.",
          "مقارنة README مع أطر وكلاء أخرى هي اختبار أداء من إعداد المشروع نفسه."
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
        label: "الحصول على Agenvoy",
        anchor: "get-it"
      },
      {
        label: "كيفية إعداد Agenvoy",
        anchor: "setup"
      },
      {
        label: "متطلبات النظام",
        anchor: "hardware"
      },
      {
        label: "نظرة سريعة",
        anchor: "at-a-glance"
      },
      {
        label: "ما يفعله",
        anchor: "what-is"
      },
      {
        label: "النماذج والإعداد المحلي",
        anchor: "local-setup"
      },
      {
        label: "أمثلة الاستخدام",
        anchor: "usage-examples"
      },
      {
        label: "الخصوصية والقيود",
        anchor: "privacy"
      },
      {
        label: "أخطاء شائعة",
        anchor: "common-mistakes"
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
            text: "Agenvoy وكيل ذكاء اصطناعي مفتوح المصدر يعمل كملف Go تنفيذي واحد على حاسوبك، ويجمع بين واجهة طرفية وواجهة ويب مع الجدولة والذاكرة وأدوات في بيئة معزولة وخادم MCP."
          },
          {
            type: "plain-terms",
            text: "تشغّل أمر تثبيت واحدًا، وتضيف نموذجًا بالأمر /model add، ثم تطلب من الوكيل في الطرفية أو لوحة الويب أو تيليجرام أو Discord تنفيذ مهام، منها المهام المتكررة بجدول زمني."
          }
        ],
        items: [
          "التثبيت: أمر curl واحد لـ macOS وLinux؛ وتوجد أرشيفات إصدار لـ macOS على معالجات Apple silicon ولـ Linux على x86_64 وarm64؛ وعلى Windows يُستخدم WSL.",
          "النماذج: سجّل الدخول باشتراك لديك أو الصق مفتاح API؛ كما يدعم Ollama وLM Studio ونقاط نهاية أخرى متوافقة مع OpenAI.",
          "الميزات: مجدول مهام، وذاكرة بثلاث طبقات، ومهارات ووكلاء فرعيون، وأدوات يكتبها الوكيل بنفسه ويختبرها في بيئة معزولة، وخادم MCP وعميله، ونقطة نهاية REST متوافقة مع OpenAI.",
          "الواجهات: واجهة طرفية ولوحة ويب على localhost وروبوتات تيليجرام وDiscord تتصل نحو الخارج.",
          "الحالة: صدر الإصدار 1.7.5 في 31 ديسمبر 2026؛ وآخر إيداع في المستودع في اليوم نفسه."
        ],
        callouts: [
          {
            type: "note",
            text: "استناداً إلى المستودع وREADME وصفحة الإصدارات وموقع المشروع. لم تشغّل PromptQuorum تطبيق Agenvoy."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "الحصول على Agenvoy",
        content: [
          "**شغّل أمر التثبيت من README على macOS أو Linux، أو نزّل أرشيف إصدار من GitHub، ثم أضف نموذجًا بالأمر /model add.**"
        ],
        columns: [
          "البند",
          "الرابط"
        ],
        rows: [
          {
            "البند": "الموقع",
            "الرابط": "[agenvoy.com](https://agenvoy.com)"
          },
          {
            "البند": "التوثيق",
            "الرابط": "[Agenvoy: التوثيق](https://agenvoy.com/)"
          },
          {
            "البند": "التنزيل (macOS وLinux)",
            "الرابط": "[Agenvoy الإصدارات](https://github.com/pardnchiu/Agenvoy/releases)"
          },
          {
            "البند": "الشيفرة المصدرية",
            "الرابط": "[Agenvoy GitHub](https://github.com/pardnchiu/Agenvoy)"
          }
        ],
        note: "يذكر README لنظامي macOS وLinux الأمر `curl -fsSL https://agenvoy.com/scripts/install.sh | bash`، ولنظام Windows في PowerShell الأمر `irm https://agenvoy.com/scripts/install.ps1 | iex` الذي يثبّت WSL وUbuntu وAgenvoy. اقرأ أي سكربت قبل تمريره إلى الصدفة. تسرد [صفحة الإصدارات](https://github.com/pardnchiu/Agenvoy/releases) أرشيفات لنظام macOS على Apple silicon (arm64) ولينكس x86_64 وarm64، ولكل منها ملف SHA-256. ولأندرويد يصف تطبيق Terminal المدمج أو Termux. لا يذكر README حداً أدنى للعتاد."
      },
      setup: {
        id: "setup",
        title: "كيفية إعداد Agenvoy",
        content: [
          "**الترتيب يتبع [البدء السريع في README](https://github.com/pardnchiu/Agenvoy#readme).**"
        ],
        numberedItems: [
          "اقرأ سكربت التثبيت ثم شغّل أمر السطر الواحد على macOS أو Linux؛ فتفتح الواجهة الطرفية.",
          "اكتب `agen` لإعادة فتحها.",
          "شغّل `/model add` وسجّل الدخول (Copilot أو ChatGPT أو Claude) أو الصق مفتاح API.",
          "للاستخدام المحلي، شغّل نموذجاً عبر Ollama أو LM Studio وأضفه بالطريقة نفسها.",
          "افتح لوحة الويب على `http://127.0.0.1:17989` إن فضّلت المتصفح.",
          "ابدأ بمهمة صغيرة وراجع ما يطلب تنفيذه قبل إضافة الجداول."
        ]
      },
      hardware: {
        id: "hardware",
        title: "متطلبات النظام",
        items: [
          "macOS على Apple silicon، أو Linux بمعمارية x86_64 أو arm64؛ وعلى Windows يعمل داخل WSL.",
          "تُقيَّد تثبيتات WSL الجديدة بمعالج واحد وذاكرة 1 GB حتى تعدّل `%USERPROFILE%\\.wslconfig`.",
          "تستخدم البيئة المعزولة `sandbox-exec` على macOS و`bwrap` على Linux وترفض العمل إن لم تتوفر.",
          "لا يُذكر حد أدنى للذاكرة أو البطاقة الرسومية؛ وللنموذج المحلي متطلباته."
        ]
      },
      atAGlance: {
        id: "at-a-glance",
        title: "نظرة سريعة",
        columns: [
          "البند",
          "Agenvoy"
        ],
        rows: [
          {
            "البند": "الإصدار",
            Agenvoy: "1.7.5"
          },
          {
            "البند": "آخر تحديث",
            Agenvoy: "31 ديسمبر 2026"
          },
          {
            "البند": "الرخصة",
            Agenvoy: "AGPL-3.0 (ترخيص تجاري متاح)"
          },
          {
            "البند": "المنصة",
            Agenvoy: "macOS وLinux (وWindows عبر WSL)"
          },
          {
            "البند": "النماذج المحلية",
            Agenvoy: "Ollama وLM Studio وأي نقطة نهاية متوافقة مع OpenAI (بحسب README)"
          },
          {
            "البند": "السعر",
            Agenvoy: "مجاني (يحاسبك مزوّدك على استخدام النماذج)"
          },
          {
            "البند": "الشركة",
            Agenvoy: "غير مذكورة (يذكر الموقع المطوّر Pardn Chiu وشركة Pardn Co., Ltd؛ ولا توجد سياسة خصوصية أو شروط)"
          }
        ]
      },
      whatIs: {
        id: "what-is",
        title: "ما الذي يفعله Agenvoy",
        content: [
          "**Agenvoy إطار وكيل محلي: خدمة خلفية تنسّق النماذج والأدوات والذاكرة والجدولة على حاسوبك وتعرض النتائج في طرفية أو لوحة ويب أو تطبيق دردشة.** يصفه README بأنه وكيل ذكاء اصطناعي محلي لأتمتة سير العمل.",
          "تعمل أدواته داخل بيئة معزولة تابعة لنظام التشغيل، يسميها README sandbox-exec على macOS وbubblewrap على Linux. وحين لا تناسب أي أداة الطلب، يمكن للوكيل استدعاء واجهة برمجة عامة لا تحتاج مفتاحًا، أو كتابة أداة سكربت واختبارها في البيئة المعزولة والاحتفاظ بها لإعادة استخدامها. ويربط المجدول المهام بجداول زمنية على نمط cron، وللذاكرة ثلاث طبقات: نافذة السياق، والبحث الدلالي بالمتجهات، وأرشيف نصي كامل في SQLite.",
          "وAgenvoy نفسه خادم MCP أيضًا، فيمكن لـ Claude Code وCodex وOpenCode وCursor استخدام الأدوات المعزولة نفسها، كما أنه عميل MCP لخوادم خارجية عبر stdio أو HTTP. ويذكر README نقطة نهاية REST متوافقة مع OpenAI، ومهارات ووكلاء فرعيين، وتوليد الصور، وإعدادات التعرف على الكلام وتحويل النص إلى كلام، وموصّلات بخطوة واحدة مثل GitHub وNotion وLinear، والتحكم في سطح المكتب عبر CuaDriver. وتقدّم لوحة الويب صوتًا مباشرًا عبر Gemini Live."
        ]
      },
      details: {
        id: "local-setup",
        title: "النماذج والإعداد المحلي",
        content: [
          "**أضف نموذجًا بالأمر /model add: بحسب README سجّل الدخول باشتراك لديك أو الصق مفتاح API، ويمكنك توجيه Agenvoy إلى Ollama أو LM Studio.**"
        ],
        columns: [
          "المزوّد",
          "ما تقوله المصادر"
        ],
        rows: [
          {
            "المزوّد": "المحركات المحلية (Ollama وLM Studio)",
            "ما تقوله المصادر": "يقول README إن Agenvoy يمكن أن يعمل دون اتصال تماماً مع Ollama أو LM Studio، وإن النماذج المحلية الصغيرة تستدعي الأدوات بشكل غير موثوق"
          },
          {
            "المزوّد": "المزوّدون السحابيون",
            "ما تقوله المصادر": "يذكر README أحد عشر مزوّدًا خلف واجهة واحدة إضافة إلى أي نقطة نهاية متوافقة مع OpenAI، وتسجيل الدخول باشتراكات مثل Copilot وChatGPT وClaude"
          },
          {
            "المزوّد": "الصوت",
            "ما تقوله المصادر": "بحسب README تتحدث لوحة الويب مباشرة عبر Gemini Live؛ ومزوّدو التعرف على الكلام وتحويل النص إلى كلام قابلون للضبط"
          },
          {
            "المزوّد": "العتاد",
            "ما تقوله المصادر": "لا يذكر README حدًا أدنى للعتاد؛ ويحدده حجم النموذج المحلي"
          }
        ]
      },
      usage: {
        id: "usage-examples",
        title: "أمثلة الاستخدام",
        items: [
          "**مهمة لمرة واحدة.** ينفّذ `agen -p` أمراً من سطر الأوامر.",
          "**الجدولة.** اربط المهام المتكررة بمواعيد على نمط cron.",
          "**REST.** أرسل الطلبات إلى `POST /v1/send`.",
          "**أدوات مشتركة.** أضف Agenvoy خادم MCP في Claude Code أو Codex."
        ]
      },
      privacy: {
        id: "privacy",
        title: "الخصوصية والقيود",
        content: [
          "**بحسب README، تُحفظ الجلسات والذاكرة والجداول في SQLite تحت ~/.config/agenvoy، ولا يوجد حساب Agenvoy ولا نسخة مستضافة، وتُحفظ مفاتيح API في سلسلة مفاتيح نظام التشغيل.** ووجهة أوامرك النصية تعتمد على النموذج الذي تختاره."
        ],
        items: [
          "بحسب README، يمكن أن يبقى الاستدلال على جهازك مع Ollama أو LM Studio؛ ومع مزوّد سحابي تذهب الأوامر النصية إلى ذلك المزوّد، وتستخدم ميزات تيليجرام وDiscord وGemini Live تلك الخدمات.",
          "بحسب README تعمل الأوامر في بيئة معزولة مع إيقاف الشبكة ما لم توافق عليها لتلك الاستدعاء، وتستجيب نقاط الإدارة على localhost فقط؛ ومع ذلك يمكن للوكيل تشغيل أوامر وسكربتات على حاسوبك، فراجع ما توافق عليه.",
          "بحسب README، طُوّرت واجهة الويب (منذ الإصدار 1.5.0) والواجهة الطرفية (منذ 1.6.4) بمساعدة الذكاء الاصطناعي، ومنذ 1.7.0 يوسّع إطار AgenvoyGuard ذلك إلى كل الوحدات مع ملفات اختبار وتحقق لكل تغيير.",
          "لم تجد PromptQuorum في موقع المشروع سياسة خصوصية ولا شروطًا ولا عنوان شركة، ولم تجد في README أي بيان عن القياس عن بُعد."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        items: [
          "**توقّع تشغيل الجداول أثناء سكون جهاز Mac.** يقترح README الأمر `sudo pmset -c sleep 0` مع الشاحن.",
          "**الإبقاء على حد WSL** (معالج واحد و1 GB).",
          "**اختيار نموذج محلي صغير جداً** لاستدعاء الأدوات.",
          "**توقّع الوصول من الشبكة المحلية.** واجهة الإدارة تستجيب على localhost فقط ما لم تبنِ بالأمر `make app ENABLE_LAN=1` وتفعّله."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Agenvoy مقابل البدائل",
        content: [
          "هذه وكلاء ومساعدات ذكاء اصطناعي أخرى تشغّلها بنفسك."
        ],
        columns: [
          "الأداة",
          "اخترها إذا",
          "السعر"
        ],
        rows: [
          {
            "الأداة": "Agenvoy",
            "اخترها إذا": "تريد وكيلًا محليًا يتمحور حول الطرفية مع جدولة وبيئة معزولة وخادم MCP لـ Claude Code أو Codex",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[Moltis](/ar/power-local-llm/moltis-review)",
            "اخترها إذا": "تريد خادم وكيل شخصي في ملف Rust واحد مع واجهة ويب وإدخال وإخراج صوتيين",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[Nanobot](/ar/power-local-llm/nanobot-review)",
            "اخترها إذا": "تريد وكيلًا شخصيًا مستضافًا ذاتيًا بذاكرة دائمة وأدوات MCP وتكامل مع تطبيقات الدردشة",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[OpenAgent](/ar/power-local-llm/openagent-review)",
            "اخترها إذا": "تريد مساعدًا في ملف واحد مع واجهة ويب وقاعدة معرفة للمستندات ومزوّدين كثر للنماذج",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[Hermes Agent](/ar/power-local-llm/hermes-agent-review)",
            "اخترها إذا": "تريد وكيلًا شخصيًا يبني ذاكرة دائمة مع الوقت",
            "السعر": "مجاني"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل Agenvoy مجاني؟",
            a: "البرنامج مفتوح المصدر بترخيص AGPL-3.0 ومجاني التشغيل. ويعرض README أيضًا ترخيصًا تجاريًا للاستخدامات التي لا تستطيع الوفاء بشرط إتاحة الشيفرة في AGPL، ويحاسبك المزوّد الذي تربطه على استخدام النماذج."
          },
          {
            q: "هل يعمل على Windows؟",
            a: "ليس أصليًا بحسب README الذي يطلب من مستخدمي Windows تشغيله داخل WSL."
          },
          {
            q: "هل يمكن لـ Claude Code أو Codex استخدام أدواته؟",
            a: "نعم. بحسب README فإن Agenvoy خادم MCP، فيمكن لـ Claude Code وCodex وOpenCode وCursor استخدام أدواته المعزولة."
          },
          {
            q: "هل أرقام اختبار الأداء في README موثوقة؟",
            a: "هي مقارنة المشروع نفسه مع أطر وكلاء أخرى في أربع مهام من Terminal-Bench، فاقرأها على أنها أرقام المطوّر."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: [
          "يناسب Agenvoy المستخدمين المرتاحين للطرفية الذين يريدون وكيلًا محليًا يعمل دائمًا مع جدولة وذاكرة وبيئة معزولة، وربما يريدون مشاركة أدواته مع Claude Code أو Codex عبر MCP، مع Ollama أو LM Studio أو نماذج سحابية.",
          "التحفظات: يقول README إن النماذج المحلية الصغيرة تستدعي الأدوات بشكل غير موثوق، ويمكن للوكيل تشغيل أوامر على حاسوبك، واختبار الأداء في README من إعداد المشروع نفسه، ولم نعثر في الموقع على سياسة خصوصية ولا شروط ولا عنوان شركة."
        ]
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[README](https://github.com/pardnchiu/Agenvoy#readme) — الميزات والتثبيت وملاحظات الخصوصية والترخيص واختبار الأداء.",
          "[الموقع](https://agenvoy.com) — التوثيق والبدء السريع والمنصات.",
          "[الإصدارات](https://github.com/pardnchiu/Agenvoy/releases) — الإصدار 1.7.5 وملاحظاته وأرشيفاته."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[مراجعة Moltis](/ar/power-local-llm/moltis-review) — خادم وكيل شخصي في ملف Rust واحد.",
          "[مراجعة Ollama](/ar/power-local-llm/ollama-review) — بيئة تشغيل يمكن لـ Agenvoy استخدامها.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — مزيد من أدوات الذكاء الاصطناعي المحلي."
        ]
      }
    },
    originalSource: "https://agenvoy.com"
  },
  ko: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-23",
    dateModified: "2026-12-23",
    next_refresh_due: "2027-06-23",
    theme: "Overview & Reference",
    heroImage: "/images/agenvoy-review-hero-ko.webp",
    title: "Agenvoy 리뷰: 도구를 직접 만들고 검증하는 로컬 AI 에이전트",
    seoTitle: "Agenvoy 리뷰: 도구를 직접 만들고 검증하는 로컬 AI 에이전트",
    intro: "Agenvoy는 내 컴퓨터에서 하나의 Go 바이너리로 실행되는 오픈소스 AI 에이전트로, 터미널 화면, 웹 대시보드, 예약 작업, 메모리, 샌드박스 도구, Claude Code와 Codex용 MCP 서버를 갖췄습니다. Ollama나 LM Studio의 로컬 모델 또는 클라우드 제공업체를 사용합니다. 이 리뷰는 2027년 1월 1일에 확인한 저장소와 웹사이트를 바탕으로 설치, 모델, 하드웨어, 데이터 처리, 대안을 다룹니다.",
    metaDescription: "Agenvoy는 하나의 Go 바이너리로 실행되는 AGPL-3.0 AI 에이전트로, 도구를 직접 작성해 샌드박스에서 검증하고 MCP로 공유합니다. Ollama와 LM Studio 지원.",
    twitterDescription: "Agenvoy는 도구를 직접 작성해 샌드박스에서 검증하고 MCP로 Claude Code, Codex와 공유합니다. 로컬 또는 클라우드 모델.",
    audience: "터미널에 익숙하고, 예약 작업·메모리·샌드박스를 갖춘 상시 실행 로컬 에이전트를 원하며, 그 도구를 MCP로 Claude Code나 Codex와 공유하고 싶은 사용자.",
    readTime: "5분 읽기",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "agenvoy review",
    targetKeywords: [
      "Agenvoy 리뷰",
      "Agenvoy Ollama",
      "로컬 AI 에이전트 Go 바이너리",
      "Agenvoy MCP 서버",
      "셀프 호스팅 AI 에이전트 스케줄러"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Agenvoy는 도구를 직접 작성해 샌드박스에서 검증하고 MCP로 Claude Code, Codex와 공유합니다.** AGPL-3.0으로 무료이며 하나의 Go 바이너리로 Ollama, LM Studio, 클라우드 모델을 씁니다. README는 작은 로컬 모델은 도구 호출이 불안정하다고 밝힙니다. 최신 릴리스는 2026년 12월 31일의 v1.7.5입니다.",
    quickAnswerTop: {
      ko: {
        question: "Agenvoy는 로컬 모델에서 작동하나요?",
        answer: "네, README에 따르면 Agenvoy를 Ollama나 LM Studio로 향하게 할 수 있고, 클라우드 제공업체와 OpenAI 호환 엔드포인트도 지원합니다. README는 작은 로컬 모델은 도구 호출이 불안정하다고도 적고 있어, 어떤 모델을 고르는지가 중요합니다.",
        bullets: [
          "AGPL-3.0으로 무료입니다. README는 AGPL의 소스 공개 요건을 지킬 수 없는 용도를 위한 상업용 라이선스도 제시합니다.",
          "macOS와 Linux는 설치 명령 하나로 설치하며, Windows에서는 WSL 안에서 실행합니다.",
          "README의 다른 에이전트 하네스 비교는 프로젝트 자체의 벤치마크입니다."
        ],
        updatedDate: "2027-01-01"
      }
    },
    toc: [
      {
        label: "빠른 답",
        anchor: "quick-answer"
      },
      {
        label: "Agenvoy 받기",
        anchor: "get-it"
      },
      {
        label: "Agenvoy 설정 방법",
        anchor: "setup"
      },
      {
        label: "시스템 요구 사항",
        anchor: "hardware"
      },
      {
        label: "한눈에 보기",
        anchor: "at-a-glance"
      },
      {
        label: "기능",
        anchor: "what-is"
      },
      {
        label: "모델과 로컬 설정",
        anchor: "local-setup"
      },
      {
        label: "사용 예시",
        anchor: "usage-examples"
      },
      {
        label: "개인정보와 한계",
        anchor: "privacy"
      },
      {
        label: "흔한 실수",
        anchor: "common-mistakes"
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
            text: "Agenvoy는 내 컴퓨터에서 단일 Go 바이너리로 실행되며 터미널·웹 화면에 예약 작업, 메모리, 샌드박스 도구, MCP 서버를 결합한 오픈소스 AI 에이전트입니다."
          },
          {
            type: "plain-terms",
            text: "설치 명령을 한 번 실행하고 /model add 명령으로 모델을 추가한 뒤, 터미널, 웹 대시보드, Telegram, Discord에서 에이전트에게 작업을 맡기면 됩니다. 일정에 따라 반복되는 작업도 가능합니다."
          }
        ],
        items: [
          "설치: macOS와 Linux는 curl 명령 하나. 릴리스 아카이브는 Apple silicon용 macOS와 x86_64·arm64용 Linux가 있으며, Windows는 WSL을 씁니다.",
          "모델: 가지고 있는 구독으로 로그인하거나 API 키를 붙여 넣습니다. Ollama, LM Studio, 그 밖의 OpenAI 호환 엔드포인트도 지원합니다.",
          "기능: 스케줄러, 3단계 메모리, 스킬과 서브 에이전트, 에이전트가 직접 작성해 샌드박스에서 테스트하는 도구, MCP 서버와 클라이언트, OpenAI 호환 REST 엔드포인트.",
          "인터페이스: 터미널 UI, localhost의 웹 대시보드, 바깥쪽으로 연결하는 Telegram·Discord 봇.",
          "상태: 버전 1.7.5가 2026년 12월 31일에 출시되었고 최근 커밋도 같은 날짜입니다."
        ],
        callouts: [
          {
            type: "note",
            text: "저장소, README, 릴리스 페이지, 프로젝트 웹사이트를 바탕으로 합니다. PromptQuorum은 Agenvoy를 실행해 보지 않았습니다."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Agenvoy 받기",
        content: [
          "**macOS나 Linux에서 README의 설치 명령을 실행하거나 GitHub에서 릴리스 아카이브를 받은 뒤, /model add로 모델을 추가합니다.**"
        ],
        columns: [
          "항목",
          "링크"
        ],
        rows: [
          {
            "항목": "웹사이트",
            "링크": "[agenvoy.com](https://agenvoy.com)"
          },
          {
            "항목": "문서",
            "링크": "[Agenvoy: 문서](https://agenvoy.com/)"
          },
          {
            "항목": "다운로드(macOS, Linux)",
            "링크": "[Agenvoy 릴리스](https://github.com/pardnchiu/Agenvoy/releases)"
          },
          {
            "항목": "소스 코드",
            "링크": "[Agenvoy GitHub](https://github.com/pardnchiu/Agenvoy)"
          }
        ],
        note: "README는 macOS와 Linux용으로 `curl -fsSL https://agenvoy.com/scripts/install.sh | bash`, Windows용으로 PowerShell의 `irm https://agenvoy.com/scripts/install.ps1 | iex`(WSL, Ubuntu, Agenvoy 설치)를 제시합니다. 스크립트는 셸에 넘기기 전에 읽어 보십시오. [릴리스 페이지](https://github.com/pardnchiu/Agenvoy/releases)에는 Apple silicon(arm64) macOS와 x86_64·arm64 Linux용 압축 파일이 SHA-256 파일과 함께 있습니다. Android에서는 내장 터미널 앱이나 Termux를 안내합니다. 최소 하드웨어 사양은 없습니다."
      },
      setup: {
        id: "setup",
        title: "Agenvoy 설정 방법",
        content: [
          "**순서는 [README 빠른 시작](https://github.com/pardnchiu/Agenvoy#readme)을 따릅니다.**"
        ],
        numberedItems: [
          "설치 스크립트를 읽은 뒤 macOS나 Linux에서 한 줄 명령을 실행하면 터미널 화면이 열립니다.",
          "다시 열 때는 `agen`을 입력합니다.",
          "`/model add`를 실행해 Copilot, ChatGPT, Claude로 로그인하거나 API 키를 붙여넣습니다.",
          "로컬로 쓰려면 Ollama나 LM Studio에서 모델을 띄우고 같은 방식으로 추가합니다.",
          "브라우저가 편하면 `http://127.0.0.1:17989`를 엽니다.",
          "먼저 작은 작업을 맡겨 실행하려는 내용을 확인한 뒤 예약 작업을 추가합니다."
        ]
      },
      hardware: {
        id: "hardware",
        title: "시스템 요구 사항",
        items: [
          "Apple silicon의 macOS 또는 x86_64·arm64 Linux. Windows에서는 WSL 안에서 실행합니다.",
          "새 WSL 환경은 `%USERPROFILE%\\.wslconfig`를 바꾸기 전까지 CPU 1개, 메모리 1GB로 제한됩니다.",
          "샌드박스는 macOS에서 `sandbox-exec`, Linux에서 `bwrap`을 사용하며, 없으면 실행을 거부합니다.",
          "메모리나 그래픽 최소 사양은 제시되지 않았습니다. 로컬 모델에는 별도 요구 사항이 있습니다."
        ]
      },
      atAGlance: {
        id: "at-a-glance",
        title: "한눈에 보기",
        columns: [
          "항목",
          "Agenvoy"
        ],
        rows: [
          {
            "항목": "버전",
            Agenvoy: "1.7.5"
          },
          {
            "항목": "최근 업데이트",
            Agenvoy: "2026년 12월 31일"
          },
          {
            "항목": "라이선스",
            Agenvoy: "AGPL-3.0(상업용 라이선스 제공)"
          },
          {
            "항목": "플랫폼",
            Agenvoy: "macOS, Linux(Windows는 WSL)"
          },
          {
            "항목": "로컬 모델",
            Agenvoy: "Ollama, LM Studio, OpenAI 호환 엔드포인트(README 기준)"
          },
          {
            "항목": "가격",
            Agenvoy: "무료(모델 사용료는 제공업체가 청구)"
          },
          {
            "항목": "회사",
            Agenvoy: "명시 없음(웹사이트는 개발자 Pardn Chiu와 Pardn Co., Ltd를 표기하며, 개인정보 처리방침·약관 없음)"
          }
        ]
      },
      whatIs: {
        id: "what-is",
        title: "Agenvoy가 하는 일",
        content: [
          "**Agenvoy는 로컬 에이전트 하네스입니다. 내 컴퓨터에서 모델, 도구, 메모리, 예약 작업을 조율하고 결과를 터미널, 웹 대시보드, 채팅 앱으로 알려 주는 데몬입니다.** README는 이를 워크플로 자동화를 위한 로컬 AI 에이전트라고 설명합니다.",
          "도구는 운영체제의 샌드박스 안에서 실행되며, README는 macOS의 sandbox-exec와 Linux의 bubblewrap을 언급합니다. 요청에 맞는 도구가 없으면 에이전트가 키가 필요 없는 공개 API를 호출하거나, 스크립트 도구를 작성해 샌드박스에서 테스트한 뒤 재사용하도록 저장할 수 있습니다. 스케줄러는 작업을 cron 방식의 일정에 묶고, 메모리는 컨텍스트 창, 시맨틱 벡터 검색, SQLite의 전문 검색 아카이브라는 3단계입니다.",
          "Agenvoy는 MCP 서버이기도 해서 Claude Code, Codex, OpenCode, Cursor가 같은 샌드박스 도구를 쓸 수 있고, stdio나 HTTP로 외부 서버에 연결하는 MCP 클라이언트이기도 합니다. README에는 OpenAI 호환 REST 엔드포인트, 스킬과 서브 에이전트, 이미지 생성, 음성 인식·음성 합성 설정, GitHub·Notion·Linear 같은 원스텝 커넥터, CuaDriver를 통한 데스크톱 제어가 나옵니다. 웹 대시보드는 Gemini Live로 실시간 음성을 제공합니다."
        ]
      },
      details: {
        id: "local-setup",
        title: "모델과 로컬 설정",
        content: [
          "**/model add로 모델을 추가합니다. README에 따르면 가지고 있는 구독으로 로그인하거나 API 키를 붙여 넣고, Agenvoy를 Ollama나 LM Studio로 향하게 할 수도 있습니다.**"
        ],
        columns: [
          "제공업체",
          "자료의 설명"
        ],
        rows: [
          {
            "제공업체": "로컬 엔진(Ollama, LM Studio)",
            "자료의 설명": "README에 따르면 Ollama나 LM Studio로 완전히 오프라인에서 실행할 수 있으며, 작은 로컬 모델은 도구 호출이 불안정하다고 합니다"
          },
          {
            "제공업체": "클라우드 제공업체",
            "자료의 설명": "README는 하나의 인터페이스 뒤에 있는 11개 제공업체와 OpenAI 호환 엔드포인트, Copilot, ChatGPT, Claude 같은 구독으로의 로그인을 제시합니다"
          },
          {
            "제공업체": "음성",
            "자료의 설명": "README에 따르면 웹 대시보드는 Gemini Live로 실시간 대화하며, 음성 인식·음성 합성 제공업체는 설정할 수 있습니다"
          },
          {
            "제공업체": "하드웨어",
            "자료의 설명": "README에는 최소 하드웨어 사양이 없으며, 로컬 모델의 크기에 따라 달라집니다"
          }
        ]
      },
      usage: {
        id: "usage-examples",
        title: "사용 예시",
        items: [
          "**일회성 작업.** `agen -p`로 명령줄에서 실행합니다.",
          "**예약 작업.** 반복 작업을 cron 방식으로 등록합니다.",
          "**REST.** `POST /v1/send`로 요청을 보냅니다.",
          "**도구 공유.** Claude Code나 Codex에 Agenvoy를 MCP 서버로 추가합니다."
        ]
      },
      privacy: {
        id: "privacy",
        title: "개인정보와 한계",
        content: [
          "**README에 따르면 세션, 메모리, 예약 작업은 ~/.config/agenvoy 아래 SQLite에 저장되고, Agenvoy 계정이나 호스팅 사본은 없으며, API 키는 운영체제 키체인에 보관됩니다.** 프롬프트가 어디로 가는지는 선택한 모델에 달려 있습니다."
        ],
        items: [
          "README에 따르면 Ollama나 LM Studio를 쓰면 추론을 내 컴퓨터에 둘 수 있습니다. 클라우드 제공업체를 쓰면 프롬프트가 그 제공업체로 가며, Telegram, Discord, Gemini Live 기능도 해당 서비스를 사용합니다.",
          "README에 따르면 명령은 네트워크가 꺼진 샌드박스에서 실행되며, 해당 호출에 대해 사용자가 허용할 때만 연결됩니다. 관리용 엔드포인트는 localhost에서만 응답합니다. 그래도 에이전트는 컴퓨터에서 명령과 스크립트를 실행할 수 있으니 승인하는 내용을 확인하세요.",
          "README에 따르면 웹 화면(1.5.0부터)과 터미널 화면(1.6.4부터)은 AI의 도움으로 개발되었고, 1.7.0부터는 AgenvoyGuard 프레임워크가 이를 모든 모듈로 넓혀 변경마다 테스트 파일과 검증을 추가합니다.",
          "PromptQuorum은 프로젝트 웹사이트에서 개인정보 처리방침, 약관, 회사 주소를 찾지 못했고 README에서도 텔레메트리에 관한 설명을 찾지 못했습니다."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "흔한 실수",
        items: [
          "**Mac이 잠든 동안에도 예약 작업이 돌 것이라 기대.** README는 전원 연결 시 `sudo pmset -c sleep 0`을 안내합니다.",
          "**WSL 기본 제한**(CPU 1개, 1GB)을 그대로 사용.",
          "**아주 작은 로컬 모델**로 도구를 호출.",
          "**LAN 접속을 기대.** 관리 API는 localhost에서만 응답하며 `make app ENABLE_LAN=1`로 빌드해 켜야 합니다."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Agenvoy와 대안 비교",
        content: [
          "다음 도구들도 직접 운영하는 AI 에이전트와 어시스턴트입니다."
        ],
        columns: [
          "도구",
          "이럴 때 선택",
          "가격"
        ],
        rows: [
          {
            "도구": "Agenvoy",
            "이럴 때 선택": "예약 작업, 샌드박스, Claude Code·Codex용 MCP 서버를 갖춘 터미널 중심 로컬 에이전트가 필요할 때",
            "가격": "무료"
          },
          {
            "도구": "[Moltis](/ko/power-local-llm/moltis-review)",
            "이럴 때 선택": "웹 화면과 음성 입출력을 갖춘 단일 Rust 바이너리 개인 에이전트 서버가 필요할 때",
            "가격": "무료"
          },
          {
            "도구": "[Nanobot](/ko/power-local-llm/nanobot-review)",
            "이럴 때 선택": "지속 메모리, MCP 도구, 채팅 앱 연동을 갖춘 셀프 호스팅 개인 에이전트가 필요할 때",
            "가격": "무료"
          },
          {
            "도구": "[OpenAgent](/ko/power-local-llm/openagent-review)",
            "이럴 때 선택": "웹 화면, 문서 지식 베이스, 많은 모델 제공업체를 갖춘 단일 바이너리 어시스턴트가 필요할 때",
            "가격": "무료"
          },
          {
            "도구": "[Hermes Agent](/ko/power-local-llm/hermes-agent-review)",
            "이럴 때 선택": "시간이 지나면서 지속 메모리를 쌓아 가는 개인 에이전트가 필요할 때",
            "가격": "무료"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "Agenvoy는 무료인가요?",
            a: "소프트웨어는 AGPL-3.0 오픈소스이며 무료로 실행할 수 있습니다. README는 AGPL의 소스 공개 요건을 지킬 수 없는 용도를 위한 상업용 라이선스도 제시하며, 모델 사용료는 연결한 제공업체가 청구합니다."
          },
          {
            q: "Windows에서 실행되나요?",
            a: "README에 따르면 네이티브로는 실행되지 않으며, Windows 사용자에게 WSL 안에서 실행하라고 안내합니다."
          },
          {
            q: "Claude Code나 Codex가 이 도구를 쓸 수 있나요?",
            a: "네. README에 따르면 Agenvoy는 MCP 서버이므로 Claude Code, Codex, OpenCode, Cursor가 샌드박스 도구를 쓸 수 있습니다."
          },
          {
            q: "README의 벤치마크 수치는 믿을 만한가요?",
            a: "프로젝트가 직접 네 가지 Terminal-Bench 작업에서 다른 에이전트 하네스와 비교한 것이므로 개발자 제공 수치로 읽으십시오."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "결론",
        content: [
          "Agenvoy는 터미널에 익숙하고 예약 작업, 메모리, 샌드박스를 갖춘 상시 실행 로컬 에이전트를 원하며 그 도구를 MCP로 Claude Code나 Codex와 공유하고 싶은 사용자에게 맞습니다. Ollama, LM Studio, 클라우드 모델과 함께 쓸 수 있습니다.",
          "유의할 점: README는 작은 로컬 모델이 도구 호출에 불안정하다고 하고, 에이전트는 컴퓨터에서 명령을 실행할 수 있으며, README의 벤치마크는 프로젝트 자체의 것이고, 웹사이트에서 개인정보 처리방침, 약관, 회사 주소를 찾지 못했습니다."
        ]
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[README](https://github.com/pardnchiu/Agenvoy#readme) — 기능, 설치, 개인정보 관련 설명, 라이선스, 벤치마크.",
          "[웹사이트](https://agenvoy.com) — 문서, 빠른 시작, 지원 플랫폼.",
          "[릴리스](https://github.com/pardnchiu/Agenvoy/releases) — 버전 1.7.5, 릴리스 노트와 압축 파일."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "관련 글",
        items: [
          "[Moltis 리뷰](/ko/power-local-llm/moltis-review) — 단일 Rust 바이너리 개인 에이전트 서버.",
          "[Ollama 리뷰](/ko/power-local-llm/ollama-review) — Agenvoy가 쓸 수 있는 런타임.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    },
    originalSource: "https://agenvoy.com"
  }
}
