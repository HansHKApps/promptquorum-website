// Cindy Review: open-source AI agent for computer and phone with beta local model support
// Slug: cindy-review
// Facts read 2026-12-23 from the makecindy/cindy README, releases, docs/privacy-and-telemetry.md (GitHub API), cindy.app, /download, /pricing, /docs/en, /privacy and /terms. Not hands-on tested, no network capture.
// Stale-project warning is OFF (latest push 2026-12-23, stable release 0.1.200 on 2026-12-22).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  "en": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/cindy-review-hero-en.webp",
    "title": "Cindy Review: Switch Claude Code, Codex and Pi Mid-Task",
    "seoTitle": "Cindy Review: Switch Claude Code and Codex Mid-Task",
    "intro": "Cindy is an open-source AI agent from XD Entertainment that runs on your computer and can be continued from your phone. It bundles the Claude Code, Codex and Pi agent harnesses and can use local models through Ollama, llama.cpp or LM Studio. This review covers installation, local models, data handling and alternatives.",
    "metaDescription": "Cindy hands a task from Claude Code to Codex or Pi mid-way, per its maker. Free Apache-2.0 client, local models in beta, setup and alternatives.",
    "twitterDescription": "Cindy review: switch a task between Claude Code, Codex and Pi, on a free open-source client with local model support in beta.",
    "audience": "People who want one agent app for several coding harnesses and devices and are willing to try local models while they are labelled beta.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "cindy review",
    "targetKeywords": [
      "cindy review",
      "cindy ai agent",
      "cindy ollama",
      "cindy local models",
      "open source ai agent desktop"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Cindy lets you hand a task from Claude Code to Codex or Pi halfway through, and the next one picks up a handoff of the work so far, per its README.** It is an Apache-2.0 agent app that runs on your own computer, with a free client and local model connections in beta.",
    "quickAnswerTop": {
      "en": {
        "question": "Why try Cindy?",
        "answer": "You can switch a running task between Claude Code, Codex and Pi without starting over, per the README. It also works with local models, which the website labels beta.",
        "bullets": [
          "Free Apache-2.0 client for macOS, Windows and Linux, with iOS and Android companion apps.",
          "Claude Code, Codex and Pi are bundled; a task can be handed from one to another.",
          "Official builds send usage analytics by default; the setting can be switched off."
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "Quick Answer",
        "anchor": "quick-answer"
      },
      {
        "label": "Get Cindy",
        "anchor": "get-it"
      },
      {
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "What It Does",
        "anchor": "what-is"
      },
      {
        "label": "How to Set Up Cindy",
        "anchor": "setup"
      },
      {
        "label": "Hardware Requirements",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Models and Local Setup",
        "anchor": "local-setup"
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
        "label": "Privacy and Limits",
        "anchor": "privacy"
      },
      {
        "label": "Alternatives",
        "anchor": "vs-alternatives"
      },
      {
        "label": "FAQ",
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
        "id": "key-takeaways",
        "title": "TL;DR",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Cindy is an open-source AI agent app that drives Claude Code, Codex and Pi on your computer and lets you continue the work from your phone."
          },
          {
            "type": "plain-terms",
            "text": "You install it on a computer, pick a model source (subscription, API key, local model or Cindy's service) and hand it tasks, also from chat apps."
          }
        ],
        "items": [
          "Handoff: a task can move from one harness to another, and the next one receives a handoff of the work so far.",
          "Phone: the iOS and Android apps continue tasks and offer built-in remote desktop to your computer.",
          "Beyond code: browser and desktop control, Office files, automations and chat channels such as Slack, Telegram and WeChat.",
          "Version 0.1.218 was released on 31 December 2026; beta builds follow almost daily.",
          "Memory, Skills, plugins from SkillHub and MCP extend it."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum has not hands-on tested Cindy. This review rests on the website, repository, documentation and privacy policy."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get Cindy",
        "content": [
          "**Download the installer for your system from the Cindy download page, then choose Skip Sign-In to use it without a Cindy account.**"
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Website",
            "Link": "[cindy.app](https://cindy.app/)"
          },
          {
            "Item": "Download page",
            "Link": "[cindy.app/download](https://cindy.app/download)"
          },
          {
            "Item": "Source code",
            "Link": "[Cindy on GitHub](https://github.com/makecindy/cindy)"
          },
          {
            "Item": "Documentation",
            "Link": "[Cindy documentation](https://cindy.app/docs/en/)"
          },
          {
            "Item": "Privacy policy",
            "Link": "[Cindy privacy policy](https://cindy.app/privacy/index.html)"
          }
        ],
        "note": "The download page lists macOS 13 or newer (Apple silicon and Intel), Windows 10 or newer (x64) and Linux (x64 and ARM64). The 0.1.218 release ships `.dmg`, `.exe` and `.deb` files. The iOS client is offered through TestFlight and Android as an APK. There are Global and China editions with separate accounts."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "Cindy"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "Cindy": "0.1.218"
          },
          {
            "Attribute": "Last updated",
            "Cindy": "1 January 2027"
          },
          {
            "Attribute": "Licence",
            "Cindy": "Apache-2.0"
          },
          {
            "Attribute": "Platform",
            "Cindy": "Windows, macOS, Linux; iOS and Android companions"
          },
          {
            "Attribute": "Local models",
            "Cindy": "Ollama, llama.cpp, LM Studio (beta)"
          },
          {
            "Attribute": "Price",
            "Cindy": "Free client; paid model service"
          },
          {
            "Attribute": "Company",
            "Cindy": "XD Entertainment Pte. Ltd. (Singapore)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "What Cindy Does",
        "content": [
          "**Cindy runs coding and general-purpose agents on your computer and keeps the work reachable from your phone.** It bundles the Claude Code, Codex and Pi harnesses, with more engines through ACP plugins.",
          "A lead agent can split work across parallel Workers, optionally in separate Git worktrees, and follow pull requests on GitHub and GitLab. It can also operate desktop apps and a browser, create Office files and run scheduled automations.",
          "Tasks can arrive from WeChat, Feishu/Lark, DingTalk, WeCom, Slack, Telegram and Discord."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "How to Set Up Cindy",
        "content": [
          "**These steps follow the download page, the README and the documentation.**"
        ],
        "numberedItems": [
          "Download the installer for your system from [cindy.app/download](https://cindy.app/download).",
          "Open Cindy and either sign in or choose Skip Sign-In to run local agents without an account.",
          "For local models, set up Ollama or llama.cpp, or start LM Studio and load a model.",
          "Open `Settings > Model Providers` and choose the detected service, or add a custom connection with its endpoint and model ID.",
          "Create a task, pick a harness and model, and describe the work."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Hardware Requirements",
        "content": [
          "**These are the system requirements the project states.**"
        ],
        "items": [
          "**Mac:** macOS 13 or later, Apple silicon or Intel.",
          "**Windows:** Windows 10 or later, x64.",
          "**Linux:** x64 or ARM64; Ubuntu 22.04 and 24.04 use the official `.deb` package.",
          "**Local models:** results depend on the model, your hardware and the runtime, per the website."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Models and Local Setup",
        "content": [
          "**Start your local service and load a model first, then choose the detected service in `Settings > Model Providers` or add a custom connection with its endpoint and model ID.**"
        ],
        "columns": [
          "Model source",
          "What the sources say"
        ],
        "rows": [
          {
            "Model source": "Local model",
            "What the sources say": "Ollama, llama.cpp or LM Studio; labelled beta"
          },
          {
            "Model source": "Subscriptions",
            "What the sources say": "Claude and ChatGPT/Codex plans you already have"
          },
          {
            "Model source": "Your API keys",
            "What the sources say": "Provider billing and limits still apply"
          },
          {
            "Model source": "Cindy model service",
            "What the sources say": "Managed models paid with credits"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Usage Examples",
        "items": [
          "**Change the engine mid-task.** Start with Claude Code, then hand the task to Codex or Pi; the next harness receives a handoff of the work so far.",
          "**Parallel coding.** A lead agent splits the work among Workers and sends the result to an independent reviewer.",
          "**Follow a pull request.** On GitHub or GitLab, Cindy can fix failing checks and address review comments in the background.",
          "**Work from chat.** Send a task from Slack, Telegram or Discord; it runs on your computer and the result returns to the same conversation."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "items": [
          "**Assuming Workers have separate copies.** Local Workers share the lead task's directory by default; ask for a Git worktree for each one ([FAQ](https://github.com/makecindy/cindy/blob/main/docs/faq.md)).",
          "**Expecting Cindy to use the CLI on your PATH.** It runs its own bundled copies of Claude Code, Codex and Pi, while reading your existing setup ([FAQ](https://github.com/makecindy/cindy/blob/main/docs/faq.md)).",
          "**Missing a custom relay.** Endpoints set through environment variables are not picked up automatically; import them under `Settings → Providers` ([FAQ](https://github.com/makecindy/cindy/blob/main/docs/faq.md)).",
          "**Locked keyring on Arch-based Linux.** Installing `gnome-keyring` does not unlock it ([Linux guide](https://github.com/makecindy/cindy/blob/main/docs/linux.md))."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Limits",
        "content": [
          "**Cindy calls itself local-first, but its policy says data can leave your device through model providers, cloud sync, remote devices and plugins.**"
        ],
        "items": [
          "The privacy policy says conversation records, agent history, working-directory files and API keys are generally stored on your device.",
          "Conversation content and files go to the model provider, the XD AI Gateway or another service you select, as the feature requires.",
          "Official builds include TapDB usage analytics (device identifier, OS and app version, usage counts); the docs say the setting is on by default and can be switched off under `Settings > About`, and that local mode (Skip Sign-In) does not report to TapDB.",
          "While signed in, companions sync conversations, memory and skills to Cindy's servers unless Cloud sync is turned off, and the notes say a cloud heartbeat with account ID, platform and version is separate from the usage-statistics switch.",
          "Only the desktop and mobile clients are in the repository; the backend service is not part of it."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Cindy vs. Alternatives",
        "content": [
          "These are also agents you run yourself."
        ],
        "columns": [
          "Tool",
          "Pick it when",
          "Price"
        ],
        "rows": [
          {
            "Tool": "Cindy",
            "Pick it when": "You want several coding harnesses plus phone access in one app",
            "Price": "Free client"
          },
          {
            "Tool": "[Hermes Agent](/power-local-llm/hermes-agent-review)",
            "Pick it when": "You want a self-improving agent with persistent memory",
            "Price": "Free"
          },
          {
            "Tool": "[QwenPaw](/power-local-llm/qwenpaw-review)",
            "Pick it when": "You want built-in memory and many chat-app channels",
            "Price": "Free"
          },
          {
            "Tool": "[Skales](/power-local-llm/skales-review)",
            "Pick it when": "You want a desktop agent for tasks, files and code",
            "Price": "Free"
          },
          {
            "Tool": "[Orca](/power-local-llm/orca-review)",
            "Pick it when": "You want parallel coding agents in separate worktrees",
            "Price": "Free"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is Cindy free?",
            "a": "The client is free under Apache-2.0. Model usage is billed by your provider, or in credits if you use Cindy's own model service; the plans are on the pricing page."
          },
          {
            "q": "Do I need a Cindy account?",
            "a": "No. Skip Sign-In runs local agents without one, but server-backed features such as the model service and cloud sync are unavailable in that state."
          },
          {
            "q": "Does it use my Claude or ChatGPT plan?",
            "a": "Yes, per the FAQ: Claude Code keeps using your existing Claude login and Codex can sign in with your local Codex account. Provider limits and billing still apply."
          },
          {
            "q": "Which agent harnesses are included?",
            "a": "Claude Code, Codex and Pi are bundled; the website adds Antigravity CLI and DeepSeek Harness as plugins."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Cindy suits people who want one app for Claude Code, Codex and Pi across desktop and phone and are willing to try local models while they are in beta.",
          "The reservations: local model connections are beta, official builds send usage analytics unless you switch them off, the backend is not in the repository."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[README](https://github.com/makecindy/cindy#readme) — features, models, editions.",
          "[Website](https://cindy.app/) — platforms, pricing tiers, local model beta note.",
          "[Privacy policy](https://cindy.app/privacy/index.html) — data collected, telemetry, company.",
          "[Privacy and telemetry notes](https://github.com/makecindy/cindy/blob/main/docs/privacy-and-telemetry.md) — analytics and heartbeat.",
          "[Releases](https://github.com/makecindy/cindy/releases) — version 0.1.218 and installer files.",
          "[FAQ](https://github.com/makecindy/cindy/blob/main/docs/faq.md): bundled harnesses, Workers, chat channels, providers.",
          "[Linux guide](https://github.com/makecindy/cindy/blob/main/docs/linux.md): installation and keyring."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[QwenPaw Review](/power-local-llm/qwenpaw-review) — a personal agent with memory and chat channels.",
          "[Ollama Review](/power-local-llm/ollama-review) — a runtime Cindy can use.",
          "[Local AI App Directory](/directory) — more local AI tools."
        ]
      }
    },
    "originalSource": "https://github.com/makecindy/cindy",
    "nugget": {
      "angle": "switch harness mid-task",
      "fact": "Claude Code, Codex and Pi are bundled; a task can be handed from one to another with a handoff of the work so far (maker's README).",
      "sourceUrl": "https://github.com/makecindy/cindy#readme",
      "readDate": "2027-01-01"
    }
  },
  "de": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/cindy-review-hero-de.webp",
    "title": "Cindy Test: Claude Code, Codex und Pi mitten in der Aufgabe wechseln",
    "seoTitle": "Cindy Test: Claude Code und Codex im Lauf wechseln",
    "intro": "Cindy ist ein quelloffener KI-Agent von XD Entertainment, der auf Ihrem Computer läuft und sich vom Smartphone aus weiterführen lässt. Er bündelt die Agent-Harnesses Claude Code, Codex und Pi und kann lokale Modelle über Ollama, llama.cpp oder LM Studio nutzen. Dieser Test zeigt Installation, lokale Modelle, Datenverarbeitung und Alternativen.",
    "metaDescription": "Cindy übergibt laut Anbieter Aufgaben mittendrin von Claude Code an Codex oder Pi. Kostenloser Apache-2.0-Client, lokale Modelle in Beta, Einrichtung.",
    "twitterDescription": "Cindy im Test: Aufgaben zwischen Claude Code, Codex und Pi wechseln, mit kostenlosem Open-Source-Client und lokalen Modellen in Beta.",
    "audience": "Menschen, die eine Agent-App für mehrere Coding-Harnesses und Geräte wollen und lokale Modelle ausprobieren, obwohl sie als Beta gekennzeichnet sind.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "cindy review",
    "targetKeywords": [
      "cindy test",
      "cindy ki agent",
      "cindy ollama",
      "cindy lokale modelle",
      "open source ki agent desktop"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Mit Cindy übergeben Sie eine Aufgabe mittendrin von Claude Code an Codex oder Pi, und der nächste Harness macht laut README mit einer Übergabe des bisherigen Stands weiter.** Die Agent-App steht unter Apache-2.0, läuft auf Ihrem eigenen Rechner, hat einen kostenlosen Client und bietet lokale Modellverbindungen als Beta.",
    "quickAnswerTop": {
      "de": {
        "question": "Warum Cindy ausprobieren?",
        "answer": "Sie können eine laufende Aufgabe laut README zwischen Claude Code, Codex und Pi wechseln, ohne neu anzufangen. Auch lokale Modelle funktionieren, von der Website als Beta gekennzeichnet.",
        "bullets": [
          "Kostenloser Apache-2.0-Client für macOS, Windows und Linux, dazu Begleit-Apps für iOS und Android.",
          "Claude Code, Codex und Pi sind enthalten; eine Aufgabe lässt sich von einem zum anderen übergeben.",
          "Offizielle Builds senden standardmäßig Nutzungsstatistiken; die Einstellung lässt sich abschalten."
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "Kurzantwort",
        "anchor": "quick-answer"
      },
      {
        "label": "Cindy holen",
        "anchor": "get-it"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Funktionen",
        "anchor": "what-is"
      },
      {
        "label": "Cindy einrichten",
        "anchor": "setup"
      },
      {
        "label": "Hardwareanforderungen",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Modelle und lokale Einrichtung",
        "anchor": "local-setup"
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
        "label": "Datenschutz und Grenzen",
        "anchor": "privacy"
      },
      {
        "label": "Alternativen",
        "anchor": "vs-alternatives"
      },
      {
        "label": "FAQ",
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
        "label": "Weiterlesen",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "key-takeaways",
        "title": "Zusammenfassung",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Cindy ist eine quelloffene KI-Agent-App, die Claude Code, Codex und Pi auf Ihrem Computer steuert und die Arbeit am Smartphone weiterführen lässt."
          },
          {
            "type": "plain-terms",
            "text": "Sie installieren sie auf einem Computer, wählen eine Modellquelle (Abo, API-Schlüssel, lokales Modell oder Cindys Dienst) und geben ihr Aufgaben, auch aus Chat-Apps."
          }
        ],
        "items": [
          "Übergabe: Eine Aufgabe kann von einem Harness zum nächsten wechseln, und das nächste erhält eine Übergabe der bisherigen Arbeit.",
          "Smartphone: Die Apps für iOS und Android führen Aufgaben weiter und bieten einen eingebauten Remote-Desktop auf Ihren Computer.",
          "Mehr als Code: Browser- und Desktop-Steuerung, Office-Dateien, Automatisierungen und Chat-Kanäle wie Slack, Telegram und WeChat.",
          "Version 0.1.218 erschien am 31. Dezember 2026; Beta-Builds folgen fast täglich.",
          "Gedächtnis, Skills, Plugins aus SkillHub und MCP erweitern den Funktionsumfang."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum hat Cindy nicht selbst getestet. Dieser Test stützt sich auf Website, Repository, Dokumentation und Datenschutzerklärung."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cindy herunterladen",
        "content": [
          "**Laden Sie das Installationspaket für Ihr System von der Cindy-Downloadseite und wählen Sie »Skip Sign-In«, um ohne Cindy-Konto zu starten.**"
        ],
        "columns": [
          "Angebot",
          "Link"
        ],
        "rows": [
          {
            "Angebot": "Website",
            "Link": "[cindy.app](https://cindy.app/)"
          },
          {
            "Angebot": "Downloadseite",
            "Link": "[cindy.app/download](https://cindy.app/download)"
          },
          {
            "Angebot": "Quellcode",
            "Link": "[Cindy auf GitHub](https://github.com/makecindy/cindy)"
          },
          {
            "Angebot": "Dokumentation",
            "Link": "[Cindy-Dokumentation](https://cindy.app/docs/en/)"
          },
          {
            "Angebot": "Datenschutzerklärung",
            "Link": "[Cindy-Datenschutzerklärung](https://cindy.app/privacy/index.html)"
          }
        ],
        "note": "Die Downloadseite nennt macOS 13 oder neuer (Apple Silicon und Intel), Windows 10 oder neuer (x64) und Linux (x64 und ARM64). Die Version 0.1.218 liefert `.dmg`-, `.exe`- und `.deb`-Dateien. Der iOS-Client wird über TestFlight angeboten, der Android-Client als APK. Es gibt eine Global- und eine China-Edition mit getrennten Konten."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "Cindy"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "Cindy": "0.1.218"
          },
          {
            "Merkmal": "Letztes Update",
            "Cindy": "1. Januar 2027"
          },
          {
            "Merkmal": "Lizenz",
            "Cindy": "Apache-2.0"
          },
          {
            "Merkmal": "Plattform",
            "Cindy": "Windows, macOS, Linux; Begleit-Apps für iOS und Android"
          },
          {
            "Merkmal": "Lokale Modelle",
            "Cindy": "Ollama, llama.cpp, LM Studio (Beta)"
          },
          {
            "Merkmal": "Preis",
            "Cindy": "Client kostenlos; Modelldienst kostenpflichtig"
          },
          {
            "Merkmal": "Firma",
            "Cindy": "XD Entertainment Pte. Ltd. (Singapur)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Was Cindy macht",
        "content": [
          "**Cindy führt Coding- und Allzweck-Agenten auf Ihrem Computer aus und hält die Arbeit vom Smartphone aus erreichbar.** Sie bündelt die Harnesses Claude Code, Codex und Pi, weitere Engines kommen über ACP-Plugins.",
          "Ein Leitagent kann Arbeit auf parallele Worker verteilen, optional in getrennten Git-Worktrees, und Pull Requests auf GitHub und GitLab verfolgen. Außerdem bedient Cindy Desktop-Apps und einen Browser, erstellt Office-Dateien und führt geplante Automatisierungen aus.",
          "Aufgaben können aus WeChat, Feishu/Lark, DingTalk, WeCom, Slack, Telegram und Discord kommen."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Cindy einrichten",
        "content": [
          "**Die Schritte folgen der Downloadseite, dem README und der Dokumentation.**"
        ],
        "numberedItems": [
          "Laden Sie das Installationsprogramm für Ihr System von [cindy.app/download](https://cindy.app/download).",
          "Öffnen Sie Cindy und melden Sie sich an oder wählen Sie Skip Sign-In, um lokale Agenten ohne Konto zu nutzen.",
          "Für lokale Modelle richten Sie Ollama oder llama.cpp ein oder starten LM Studio und laden ein Modell.",
          "Öffnen Sie `Settings > Model Providers` und wählen Sie den erkannten Dienst oder legen Sie eine eigene Verbindung mit Endpunkt und Modell-ID an.",
          "Erstellen Sie eine Aufgabe, wählen Sie Harness und Modell und beschreiben Sie die Arbeit."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Hardwareanforderungen",
        "content": [
          "**Das sind die Systemanforderungen, die das Projekt nennt.**"
        ],
        "items": [
          "**Mac:** macOS 13 oder neuer, Apple Silicon oder Intel.",
          "**Windows:** Windows 10 oder neuer, x64.",
          "**Linux:** x64 oder ARM64; Ubuntu 22.04 und 24.04 nutzen das offizielle `.deb`-Paket.",
          "**Lokale Modelle:** Die Ergebnisse hängen laut Website von Modell, Hardware und Laufzeit ab."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Modelle und lokale Einrichtung",
        "content": [
          "**Starten Sie zuerst Ihren lokalen Dienst und laden Sie ein Modell, wählen Sie dann in `Settings > Model Providers` den erkannten Dienst oder fügen Sie eine eigene Verbindung mit Endpunkt und Modell-ID hinzu.**"
        ],
        "columns": [
          "Modellquelle",
          "Das sagen die Quellen"
        ],
        "rows": [
          {
            "Modellquelle": "Lokales Modell",
            "Das sagen die Quellen": "Ollama, llama.cpp oder LM Studio; als Beta gekennzeichnet"
          },
          {
            "Modellquelle": "Abonnements",
            "Das sagen die Quellen": "Vorhandene Claude- und ChatGPT/Codex-Pläne"
          },
          {
            "Modellquelle": "Eigene API-Schlüssel",
            "Das sagen die Quellen": "Abrechnung und Limits des Anbieters gelten weiter"
          },
          {
            "Modellquelle": "Cindy-Modelldienst",
            "Das sagen die Quellen": "Verwaltete Modelle, bezahlt mit Guthaben"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Anwendungsbeispiele",
        "items": [
          "**Engine mitten in der Aufgabe wechseln.** Beginnen Sie mit Claude Code und übergeben Sie an Codex oder Pi; der nächste Harness erhält den bisherigen Stand.",
          "**Parallel programmieren.** Ein Lead-Agent verteilt die Arbeit auf Worker und gibt das Ergebnis an einen unabhängigen Reviewer.",
          "**Pull Requests verfolgen.** Auf GitHub oder GitLab kann Cindy fehlgeschlagene Checks beheben und Review-Kommentare im Hintergrund bearbeiten.",
          "**Aus dem Chat arbeiten.** Senden Sie eine Aufgabe aus Slack, Telegram oder Discord; sie läuft auf Ihrem Rechner, das Ergebnis kommt in dieselbe Unterhaltung."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "items": [
          "**Getrennte Kopien pro Worker annehmen.** Lokale Worker teilen sich standardmäßig das Arbeitsverzeichnis; verlangen Sie je Worker einen Git-Worktree ([FAQ](https://github.com/makecindy/cindy/blob/main/docs/faq.md)).",
          "**Erwarten, dass Cindy die CLI aus dem PATH nutzt.** Cindy führt eigene mitgelieferte Kopien von Claude Code, Codex und Pi aus und liest Ihre vorhandene Konfiguration ([FAQ](https://github.com/makecindy/cindy/blob/main/docs/faq.md)).",
          "**Eigenes Relay vergessen.** Über Umgebungsvariablen gesetzte Endpunkte werden nicht automatisch übernommen; importieren Sie sie unter `Settings → Providers` ([FAQ](https://github.com/makecindy/cindy/blob/main/docs/faq.md)).",
          "**Gesperrter Schlüsselbund unter Arch-basiertem Linux.** Die Installation von `gnome-keyring` entsperrt ihn nicht ([Linux-Anleitung](https://github.com/makecindy/cindy/blob/main/docs/linux.md))."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und Grenzen",
        "content": [
          "**Cindy nennt sich Local-first, doch laut Richtlinie können Daten Ihr Gerät über Modellanbieter, Cloud-Sync, Remote-Geräte und Plugins verlassen.**"
        ],
        "items": [
          "Laut Datenschutzerklärung liegen Gesprächsverläufe, Agent-Verlauf, Dateien im Arbeitsverzeichnis und API-Schlüssel in der Regel auf Ihrem Gerät.",
          "Gesprächsinhalte und Dateien gehen je nach Funktion an den Modellanbieter, das XD AI Gateway oder einen anderen von Ihnen gewählten Dienst.",
          "Offizielle Builds enthalten TapDB-Nutzungsstatistiken (Geräte-ID, Betriebssystem- und App-Version, Nutzungszähler); laut Doku ist die Einstellung standardmäßig an und unter `Settings > About` abschaltbar, und der lokale Modus (Skip Sign-In) meldet nichts an TapDB.",
          "Angemeldet synchronisieren Companions Gespräche, Gedächtnis und Skills mit Cindys Servern, sofern Cloud-Sync nicht abgeschaltet ist; laut Hinweisen ist ein Cloud-Heartbeat mit Konto-ID, Plattform und Version vom Schalter für Nutzungsstatistiken getrennt.",
          "Im Repository liegen nur die Desktop- und Mobil-Clients; der Backend-Dienst gehört nicht dazu."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Cindy im Vergleich mit Alternativen",
        "content": [
          "Auch diese Werkzeuge sind Agenten zum Selbstbetrieb."
        ],
        "columns": [
          "Werkzeug",
          "Sinnvoll, wenn",
          "Preis"
        ],
        "rows": [
          {
            "Werkzeug": "Cindy",
            "Sinnvoll, wenn": "Sie wollen mehrere Coding-Harnesses plus Smartphone-Zugriff in einer App",
            "Preis": "Client kostenlos"
          },
          {
            "Werkzeug": "[Hermes Agent](/de/power-local-llm/hermes-agent-review)",
            "Sinnvoll, wenn": "Sie wollen einen selbstverbessernden Agenten mit dauerhaftem Gedächtnis",
            "Preis": "Kostenlos"
          },
          {
            "Werkzeug": "[QwenPaw](/de/power-local-llm/qwenpaw-review)",
            "Sinnvoll, wenn": "Sie wollen eingebautes Gedächtnis und viele Chat-Kanäle",
            "Preis": "Kostenlos"
          },
          {
            "Werkzeug": "[Skales](/de/power-local-llm/skales-review)",
            "Sinnvoll, wenn": "Sie wollen einen Desktop-Agenten für Aufgaben, Dateien und Code",
            "Preis": "Kostenlos"
          },
          {
            "Werkzeug": "[Orca](/de/power-local-llm/orca-review)",
            "Sinnvoll, wenn": "Sie wollen parallele Coding-Agenten in getrennten Worktrees",
            "Preis": "Kostenlos"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist Cindy kostenlos?",
            "a": "Der Client ist unter Apache-2.0 kostenlos. Die Modellnutzung rechnet Ihr Anbieter ab, oder per Guthaben bei Cindys eigenem Modelldienst; die Tarife stehen auf der Preisseite."
          },
          {
            "q": "Brauche ich ein Cindy-Konto?",
            "a": "Nein. Mit »Skip Sign-In« laufen lokale Agenten ohne Konto, doch serverbasierte Funktionen wie der Modelldienst und Cloud-Sync sind dann nicht verfügbar."
          },
          {
            "q": "Nutzt es mein Claude- oder ChatGPT-Abo?",
            "a": "Ja, laut FAQ: Claude Code nutzt weiter Ihren vorhandenen Claude-Login, und Codex kann sich mit Ihrem lokalen Codex-Konto anmelden. Limits und Abrechnung des Anbieters gelten weiter."
          },
          {
            "q": "Welche Agent-Harnesses sind enthalten?",
            "a": "Claude Code, Codex und Pi sind gebündelt; laut Website kommen Antigravity CLI und DeepSeek Harness als Plugins hinzu."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "Cindy eignet sich für Menschen, die eine App für Claude Code, Codex und Pi auf Desktop und Smartphone wollen und lokale Modelle in der Beta-Phase ausprobieren möchten.",
          "Die Vorbehalte: Lokale Modellverbindungen sind Beta, offizielle Builds senden Nutzungsstatistiken, sofern Sie sie nicht abschalten, das Backend liegt nicht im Repository."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[README](https://github.com/makecindy/cindy#readme) — Funktionen, Modelle, Editionen.",
          "[Website](https://cindy.app/) — Plattformen, Preisstufen, Hinweis zur Beta lokaler Modelle.",
          "[Datenschutzerklärung](https://cindy.app/privacy/index.html) — erhobene Daten, Telemetrie, Unternehmen.",
          "[Hinweise zu Datenschutz und Telemetrie](https://github.com/makecindy/cindy/blob/main/docs/privacy-and-telemetry.md) — Statistik und Heartbeat.",
          "[Releases](https://github.com/makecindy/cindy/releases) — Version 0.1.218 und Installationsdateien.",
          "[FAQ](https://github.com/makecindy/cindy/blob/main/docs/faq.md): mitgelieferte Harnesses, Worker, Chat-Kanäle, Anbieter.",
          "[Linux-Anleitung](https://github.com/makecindy/cindy/blob/main/docs/linux.md): Installation und Schlüsselbund."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[QwenPaw Test](/de/power-local-llm/qwenpaw-review) — ein persönlicher Agent mit Gedächtnis und Chat-Kanälen.",
          "[Ollama Test](/de/power-local-llm/ollama-review) — eine Laufzeit, die Cindy nutzen kann.",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — weitere lokale KI-Werkzeuge."
        ]
      }
    }
  },
  "es": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/cindy-review-hero-es.webp",
    "title": "Cindy, reseña: cambia de Claude Code a Codex en plena tarea",
    "seoTitle": "Reseña de Cindy: de Claude Code a Codex en plena tarea",
    "intro": "Cindy es un agente de IA de código abierto de XD Entertainment que se ejecuta en tu ordenador y se puede continuar desde el móvil. Incluye los agent harnesses Claude Code, Codex y Pi y puede usar modelos locales con Ollama, llama.cpp o LM Studio. Esta reseña cubre instalación, modelos locales, tratamiento de datos y alternativas.",
    "metaDescription": "Cindy pasa una tarea de Claude Code a Codex o Pi a mitad de camino, según su creador. Cliente gratuito Apache-2.0 y modelos locales en beta.",
    "twitterDescription": "Reseña de Cindy: cambia una tarea entre Claude Code, Codex y Pi con un cliente gratuito de código abierto y modelos locales en beta.",
    "audience": "Personas que quieren una app de agentes para varios harnesses de programación y dispositivos y están dispuestas a probar modelos locales aunque estén en beta.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "cindy review",
    "targetKeywords": [
      "cindy reseña",
      "cindy agente ia",
      "cindy ollama",
      "cindy modelos locales",
      "agente ia código abierto escritorio"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Cindy permite pasar una tarea de Claude Code a Codex o Pi a mitad de camino, y el siguiente continúa con un relevo del trabajo hecho, según el README.** Es una app de agente con licencia Apache-2.0 que se ejecuta en tu equipo, con cliente gratuito y conexiones de modelos locales en beta.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Por qué probar Cindy?",
        "answer": "Puedes cambiar una tarea en curso entre Claude Code, Codex y Pi sin empezar de nuevo, según el README. También funciona con modelos locales, que la web marca como beta.",
        "bullets": [
          "Cliente gratuito Apache-2.0 para macOS, Windows y Linux, con apps complementarias para iOS y Android.",
          "Claude Code, Codex y Pi vienen incluidos; una tarea se puede pasar de uno a otro.",
          "Las compilaciones oficiales envían estadísticas de uso por defecto; el ajuste se puede desactivar."
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "Respuesta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Obtener Cindy",
        "anchor": "get-it"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Qué hace",
        "anchor": "what-is"
      },
      {
        "label": "Cómo configurar Cindy",
        "anchor": "setup"
      },
      {
        "label": "Requisitos de hardware",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Modelos y configuración local",
        "anchor": "local-setup"
      },
      {
        "label": "Ejemplos de uso",
        "anchor": "usage-examples"
      },
      {
        "label": "Errores comunes",
        "anchor": "common-mistakes"
      },
      {
        "label": "Privacidad y límites",
        "anchor": "privacy"
      },
      {
        "label": "Alternativas",
        "anchor": "vs-alternatives"
      },
      {
        "label": "FAQ",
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
        "id": "key-takeaways",
        "title": "Puntos clave",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Cindy es una app de agente de IA de código abierto que maneja Claude Code, Codex y Pi en tu ordenador y te deja continuar el trabajo desde el móvil."
          },
          {
            "type": "plain-terms",
            "text": "La instalas en un ordenador, eliges una fuente de modelos (suscripción, clave de API, modelo local o el servicio de Cindy) y le encargas tareas, también desde apps de chat."
          }
        ],
        "items": [
          "Traspaso: una tarea puede pasar de un harness a otro, y el siguiente recibe un traspaso del trabajo hecho hasta ese momento.",
          "Móvil: las apps de iOS y Android continúan tareas y ofrecen escritorio remoto integrado hacia tu ordenador.",
          "Más allá del código: control del navegador y del escritorio, archivos de Office, automatizaciones y canales de chat como Slack, Telegram y WeChat.",
          "La versión 0.1.218 salió el 31 de diciembre de 2026; las compilaciones beta llegan casi a diario.",
          "Memoria, Skills, plugins de SkillHub y MCP amplían sus funciones."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum no ha probado Cindy en la práctica. Esta reseña se basa en el sitio web, el repositorio, la documentación y la política de privacidad."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtener Cindy",
        "content": [
          "**Descarga el instalador para tu sistema desde la página de descargas de Cindy y elige «Skip Sign-In» para usarla sin cuenta de Cindy.**"
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Sitio web",
            "Enlace": "[cindy.app](https://cindy.app/)"
          },
          {
            "Elemento": "Página de descargas",
            "Enlace": "[cindy.app/download](https://cindy.app/download)"
          },
          {
            "Elemento": "Código fuente",
            "Enlace": "[Cindy en GitHub](https://github.com/makecindy/cindy)"
          },
          {
            "Elemento": "Documentación",
            "Enlace": "[Documentación de Cindy](https://cindy.app/docs/en/)"
          },
          {
            "Elemento": "Política de privacidad",
            "Enlace": "[Política de privacidad de Cindy](https://cindy.app/privacy/index.html)"
          }
        ],
        "note": "La página de descargas indica macOS 13 o posterior (Apple silicon e Intel), Windows 10 o posterior (x64) y Linux (x64 y ARM64). La versión 0.1.218 incluye archivos `.dmg`, `.exe` y `.deb`. El cliente de iOS se ofrece por TestFlight y el de Android como APK. Hay ediciones Global y China con cuentas separadas."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Atributo",
          "Cindy"
        ],
        "rows": [
          {
            "Atributo": "Versión",
            "Cindy": "0.1.218"
          },
          {
            "Atributo": "Última actualización",
            "Cindy": "1 de enero de 2027"
          },
          {
            "Atributo": "Licencia",
            "Cindy": "Apache-2.0"
          },
          {
            "Atributo": "Plataforma",
            "Cindy": "Windows, macOS, Linux; apps complementarias iOS y Android"
          },
          {
            "Atributo": "Modelos locales",
            "Cindy": "Ollama, llama.cpp, LM Studio (beta)"
          },
          {
            "Atributo": "Precio",
            "Cindy": "Cliente gratis; servicio de modelos de pago"
          },
          {
            "Atributo": "Empresa",
            "Cindy": "XD Entertainment Pte. Ltd. (Singapur)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Qué hace Cindy",
        "content": [
          "**Cindy ejecuta agentes de programación y de uso general en tu ordenador y mantiene el trabajo accesible desde el móvil.** Incluye los harnesses Claude Code, Codex y Pi, y más motores mediante plugins ACP.",
          "Un agente líder puede repartir el trabajo entre Workers en paralelo, opcionalmente en worktrees de Git separados, y seguir pull requests en GitHub y GitLab. También maneja apps de escritorio y un navegador, crea archivos de Office y ejecuta automatizaciones programadas.",
          "Las tareas pueden llegar desde WeChat, Feishu/Lark, DingTalk, WeCom, Slack, Telegram y Discord."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Cómo configurar Cindy",
        "content": [
          "**Los pasos siguen la página de descargas, el README y la documentación.**"
        ],
        "numberedItems": [
          "Descarga el instalador para tu sistema desde [cindy.app/download](https://cindy.app/download).",
          "Abre Cindy e inicia sesión, o elige Skip Sign-In para usar agentes locales sin cuenta.",
          "Para modelos locales, configura Ollama o llama.cpp, o inicia LM Studio y carga un modelo.",
          "Abre `Settings > Model Providers` y elige el servicio detectado, o añade una conexión propia con su endpoint e ID de modelo.",
          "Crea una tarea, elige harness y modelo y describe el trabajo."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware",
        "content": [
          "**Estos son los requisitos de sistema que indica el proyecto.**"
        ],
        "items": [
          "**Mac:** macOS 13 o posterior, Apple silicon o Intel.",
          "**Windows:** Windows 10 o posterior, x64.",
          "**Linux:** x64 o ARM64; Ubuntu 22.04 y 24.04 usan el paquete `.deb` oficial.",
          "**Modelos locales:** según la web, los resultados dependen del modelo, tu hardware y el runtime."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Modelos y configuración local",
        "content": [
          "**Inicia primero tu servicio local y carga un modelo; luego elige el servicio detectado en `Settings > Model Providers` o añade una conexión personalizada con su endpoint y el ID del modelo.**"
        ],
        "columns": [
          "Fuente de modelos",
          "Lo que dicen las fuentes"
        ],
        "rows": [
          {
            "Fuente de modelos": "Modelo local",
            "Lo que dicen las fuentes": "Ollama, llama.cpp o LM Studio; marcado como beta"
          },
          {
            "Fuente de modelos": "Suscripciones",
            "Lo que dicen las fuentes": "Planes de Claude y ChatGPT/Codex que ya tengas"
          },
          {
            "Fuente de modelos": "Tus claves de API",
            "Lo que dicen las fuentes": "Siguen la facturación y los límites del proveedor"
          },
          {
            "Fuente de modelos": "Servicio de Cindy",
            "Lo que dicen las fuentes": "Modelos gestionados, pagados con créditos"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Ejemplos de uso",
        "items": [
          "**Cambiar de motor a mitad de tarea.** Empieza con Claude Code y pasa la tarea a Codex o Pi; el siguiente recibe un relevo del trabajo.",
          "**Programar en paralelo.** Un agente principal reparte el trabajo entre Workers y envía el resultado a un revisor independiente.",
          "**Seguir una pull request.** En GitHub o GitLab, Cindy puede corregir comprobaciones fallidas y atender comentarios en segundo plano.",
          "**Trabajar desde el chat.** Envía una tarea desde Slack, Telegram o Discord; se ejecuta en tu equipo y el resultado vuelve a la misma conversación."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores comunes",
        "items": [
          "**Suponer que cada Worker tiene su copia.** Los Workers locales comparten por defecto el directorio de la tarea principal; pide un worktree de Git para cada uno ([FAQ](https://github.com/makecindy/cindy/blob/main/docs/faq.md)).",
          "**Esperar que Cindy use la CLI de tu PATH.** Ejecuta sus propias copias de Claude Code, Codex y Pi, y lee tu configuración existente ([FAQ](https://github.com/makecindy/cindy/blob/main/docs/faq.md)).",
          "**Olvidar un relay propio.** Los endpoints definidos por variables de entorno no se recogen automáticamente; impórtalos en `Settings → Providers` ([FAQ](https://github.com/makecindy/cindy/blob/main/docs/faq.md)).",
          "**Llavero bloqueado en Linux tipo Arch.** Instalar `gnome-keyring` no lo desbloquea ([guía de Linux](https://github.com/makecindy/cindy/blob/main/docs/linux.md))."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y límites",
        "content": [
          "**Cindy se define como local-first, pero su política dice que los datos pueden salir de tu dispositivo a través de proveedores de modelos, sincronización en la nube, dispositivos remotos y plugins.**"
        ],
        "items": [
          "La política de privacidad dice que los registros de conversación, el historial del agente, los archivos del directorio de trabajo y las claves de API se guardan por lo general en tu dispositivo.",
          "El contenido de las conversaciones y los archivos van al proveedor de modelos, al XD AI Gateway o a otro servicio que elijas, según la función.",
          "Las compilaciones oficiales incluyen estadísticas de uso de TapDB (identificador de dispositivo, versión de sistema y app, recuentos de uso); según la documentación, el ajuste está activado por defecto y se puede desactivar en `Settings > About`, y el modo local (Skip Sign-In) no envía datos a TapDB.",
          "Con la sesión iniciada, los companions sincronizan conversaciones, memoria y skills con los servidores de Cindy salvo que desactives Cloud sync, y según las notas un heartbeat con ID de cuenta, plataforma y versión es independiente del interruptor de estadísticas de uso.",
          "En el repositorio solo están los clientes de escritorio y móvil; el servicio de backend no forma parte de él."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Cindy frente a las alternativas",
        "content": [
          "Estas herramientas también son agentes que ejecutas tú."
        ],
        "columns": [
          "Herramienta",
          "Elígela si",
          "Precio"
        ],
        "rows": [
          {
            "Herramienta": "Cindy",
            "Elígela si": "Quieres varios harnesses de programación y acceso móvil en una app",
            "Precio": "Cliente gratis"
          },
          {
            "Herramienta": "[Hermes Agent](/es/power-local-llm/hermes-agent-review)",
            "Elígela si": "Quieres un agente que se mejora solo y con memoria persistente",
            "Precio": "Gratis"
          },
          {
            "Herramienta": "[QwenPaw](/es/power-local-llm/qwenpaw-review)",
            "Elígela si": "Quieres memoria integrada y muchos canales de chat",
            "Precio": "Gratis"
          },
          {
            "Herramienta": "[Skales](/es/power-local-llm/skales-review)",
            "Elígela si": "Quieres un agente de escritorio para tareas, archivos y código",
            "Precio": "Gratis"
          },
          {
            "Herramienta": "[Orca](/es/power-local-llm/orca-review)",
            "Elígela si": "Quieres agentes de programación en paralelo en worktrees separados",
            "Precio": "Gratis"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Cindy es gratis?",
            "a": "El cliente es gratuito con licencia Apache-2.0. El uso de modelos lo factura tu proveedor, o se paga con créditos si usas el servicio de modelos propio de Cindy; los planes están en la página de precios."
          },
          {
            "q": "¿Necesito una cuenta de Cindy?",
            "a": "No. «Skip Sign-In» ejecuta agentes locales sin cuenta, pero las funciones que dependen del servidor, como el servicio de modelos y la sincronización en la nube, no están disponibles."
          },
          {
            "q": "¿Usa mi plan de Claude o ChatGPT?",
            "a": "Sí, según la FAQ: Claude Code sigue usando tu sesión de Claude existente y Codex puede iniciar sesión con tu cuenta local de Codex. Los límites y la facturación del proveedor siguen aplicándose."
          },
          {
            "q": "¿Qué agent harnesses incluye?",
            "a": "Claude Code, Codex y Pi vienen incluidos; el sitio web añade Antigravity CLI y DeepSeek Harness como plugins."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "Cindy encaja con quienes quieren una sola app para Claude Code, Codex y Pi en escritorio y móvil y están dispuestos a probar modelos locales mientras sean beta.",
          "Las reservas: las conexiones de modelos locales son beta, las compilaciones oficiales envían estadísticas de uso salvo que las desactives, el backend no está en el repositorio."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[README](https://github.com/makecindy/cindy#readme) — funciones, modelos, ediciones.",
          "[Sitio web](https://cindy.app/) — plataformas, niveles de precio, nota sobre la beta de modelos locales.",
          "[Política de privacidad](https://cindy.app/privacy/index.html) — datos recogidos, telemetría, empresa.",
          "[Notas de privacidad y telemetría](https://github.com/makecindy/cindy/blob/main/docs/privacy-and-telemetry.md) — estadísticas y heartbeat.",
          "[Releases](https://github.com/makecindy/cindy/releases) — versión 0.1.218 y archivos de instalación.",
          "[FAQ](https://github.com/makecindy/cindy/blob/main/docs/faq.md): harnesses incluidos, Workers, canales de chat, proveedores.",
          "[Guía de Linux](https://github.com/makecindy/cindy/blob/main/docs/linux.md): instalación y llavero."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de QwenPaw](/es/power-local-llm/qwenpaw-review) — un agente personal con memoria y canales de chat.",
          "[Reseña de Ollama](/es/power-local-llm/ollama-review) — un runtime que Cindy puede usar.",
          "[Directorio de apps de IA local](/es/directory) — más herramientas de IA local."
        ]
      }
    }
  },
  "fr": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/cindy-review-hero-fr.webp",
    "title": "Test de Cindy : passer de Claude Code à Codex en pleine tâche",
    "seoTitle": "Test de Cindy : Claude Code, Codex, Pi en relais",
    "intro": "Cindy est un agent d’IA open source de XD Entertainment qui tourne sur votre ordinateur et se poursuit depuis le téléphone. Il regroupe les harnesses d’agent Claude Code, Codex et Pi et peut utiliser des modèles locaux via Ollama, llama.cpp ou LM Studio. Ce test couvre l’installation, les modèles locaux, le traitement des données et les alternatives.",
    "metaDescription": "Cindy relaie une tâche de Claude Code à Codex ou Pi en cours de route, selon l’éditeur. Client Apache-2.0 gratuit, modèles locaux en bêta.",
    "twitterDescription": "Test de Cindy : passez une tâche entre Claude Code, Codex et Pi avec un client open source gratuit, modèles locaux en bêta.",
    "audience": "Personnes qui veulent une appli d’agents pour plusieurs harnesses de code et plusieurs appareils et acceptent d’essayer des modèles locaux malgré leur statut bêta.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "cindy review",
    "targetKeywords": [
      "test cindy",
      "cindy agent ia",
      "cindy ollama",
      "cindy modèles locaux",
      "agent ia open source bureau"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Cindy permet de confier une tâche de Claude Code à Codex ou Pi en cours de route, et le suivant reprend avec un relais du travail déjà fait, selon le README.** C’est une appli d’agent sous licence Apache-2.0 qui tourne sur votre machine, avec un client gratuit et des connexions à des modèles locaux en bêta.",
    "quickAnswerTop": {
      "fr": {
        "question": "Pourquoi essayer Cindy ?",
        "answer": "Vous pouvez faire passer une tâche en cours entre Claude Code, Codex et Pi sans repartir de zéro, selon le README. Les modèles locaux fonctionnent aussi, signalés comme bêta par le site.",
        "bullets": [
          "Client Apache-2.0 gratuit pour macOS, Windows et Linux, avec des applis compagnons iOS et Android.",
          "Claude Code, Codex et Pi sont inclus ; une tâche peut passer de l’un à l’autre.",
          "Les builds officiels envoient des statistiques d’usage par défaut ; le réglage peut être désactivé."
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "Réponse rapide",
        "anchor": "quick-answer"
      },
      {
        "label": "Obtenir Cindy",
        "anchor": "get-it"
      },
      {
        "label": "En bref",
        "anchor": "at-a-glance"
      },
      {
        "label": "Fonctions",
        "anchor": "what-is"
      },
      {
        "label": "Comment installer Cindy",
        "anchor": "setup"
      },
      {
        "label": "Configuration matérielle",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Modèles et configuration locale",
        "anchor": "local-setup"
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
        "label": "Confidentialité et limites",
        "anchor": "privacy"
      },
      {
        "label": "Alternatives",
        "anchor": "vs-alternatives"
      },
      {
        "label": "FAQ",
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
        "label": "Lectures associées",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "key-takeaways",
        "title": "Points clés",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Cindy est une appli d’agent d’IA open source qui pilote Claude Code, Codex et Pi sur votre ordinateur et permet de poursuivre le travail depuis le téléphone."
          },
          {
            "type": "plain-terms",
            "text": "Vous l’installez sur un ordinateur, choisissez une source de modèles (abonnement, clé d’API, modèle local ou service de Cindy) et lui confiez des tâches, y compris depuis des applis de messagerie."
          }
        ],
        "items": [
          "Relais : une tâche peut passer d’un harness à un autre, et le suivant reçoit un relais du travail déjà fait.",
          "Téléphone : les applis iOS et Android poursuivent les tâches et offrent un bureau à distance intégré vers votre ordinateur.",
          "Au-delà du code : pilotage du navigateur et du bureau, fichiers Office, automatisations et canaux de messagerie comme Slack, Telegram et WeChat.",
          "La version 0.1.218 est sortie le 31 décembre 2026 ; des builds bêta suivent presque chaque jour.",
          "Mémoire, Skills, plugins de SkillHub et MCP étendent ses capacités."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum n’a pas testé Cindy en pratique. Ce test s’appuie sur le site, le dépôt, la documentation et la politique de confidentialité."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir Cindy",
        "content": [
          "**Téléchargez l’installeur pour votre système depuis la page de téléchargement de Cindy, puis choisissez « Skip Sign-In » pour l’utiliser sans compte Cindy.**"
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Site web",
            "Lien": "[cindy.app](https://cindy.app/)"
          },
          {
            "Élément": "Page de téléchargement",
            "Lien": "[cindy.app/download](https://cindy.app/download)"
          },
          {
            "Élément": "Code source",
            "Lien": "[Cindy sur GitHub](https://github.com/makecindy/cindy)"
          },
          {
            "Élément": "Documentation",
            "Lien": "[Documentation de Cindy](https://cindy.app/docs/en/)"
          },
          {
            "Élément": "Politique de confidentialité",
            "Lien": "[Politique de confidentialité de Cindy](https://cindy.app/privacy/index.html)"
          }
        ],
        "note": "La page de téléchargement indique macOS 13 ou plus récent (Apple silicon et Intel), Windows 10 ou plus récent (x64) et Linux (x64 et ARM64). La version 0.1.218 fournit des fichiers `.dmg`, `.exe` et `.deb`. Le client iOS passe par TestFlight et le client Android est un APK. Il existe des éditions Global et Chine avec des comptes séparés."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En bref",
        "columns": [
          "Critère",
          "Cindy"
        ],
        "rows": [
          {
            "Critère": "Version",
            "Cindy": "0.1.218"
          },
          {
            "Critère": "Dernière mise à jour",
            "Cindy": "1 janvier 2027"
          },
          {
            "Critère": "Licence",
            "Cindy": "Apache-2.0"
          },
          {
            "Critère": "Plateforme",
            "Cindy": "Windows, macOS, Linux ; applis compagnons iOS et Android"
          },
          {
            "Critère": "Modèles locaux",
            "Cindy": "Ollama, llama.cpp, LM Studio (bêta)"
          },
          {
            "Critère": "Prix",
            "Cindy": "Client gratuit ; service de modèles payant"
          },
          {
            "Critère": "Société",
            "Cindy": "XD Entertainment Pte. Ltd. (Singapour)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Ce que fait Cindy",
        "content": [
          "**Cindy exécute des agents de code et des agents généralistes sur votre ordinateur et garde le travail accessible depuis le téléphone.** Elle regroupe les harnesses Claude Code, Codex et Pi, avec d’autres moteurs via des plugins ACP.",
          "Un agent principal peut répartir le travail entre des Workers en parallèle, éventuellement dans des worktrees Git séparés, et suivre des pull requests sur GitHub et GitLab. Elle peut aussi piloter des applis de bureau et un navigateur, créer des fichiers Office et lancer des automatisations planifiées.",
          "Les tâches peuvent arriver depuis WeChat, Feishu/Lark, DingTalk, WeCom, Slack, Telegram et Discord."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Comment installer Cindy",
        "content": [
          "**Ces étapes suivent la page de téléchargement, le README et la documentation.**"
        ],
        "numberedItems": [
          "Téléchargez l’installateur de votre système depuis [cindy.app/download](https://cindy.app/download).",
          "Ouvrez Cindy puis connectez-vous, ou choisissez Skip Sign-In pour lancer des agents locaux sans compte.",
          "Pour les modèles locaux, configurez Ollama ou llama.cpp, ou démarrez LM Studio et chargez un modèle.",
          "Ouvrez `Settings > Model Providers` et choisissez le service détecté, ou ajoutez une connexion avec son point de terminaison et l’identifiant du modèle.",
          "Créez une tâche, choisissez le harness et le modèle, puis décrivez le travail."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Configuration matérielle",
        "content": [
          "**Voici les exigences système indiquées par le projet.**"
        ],
        "items": [
          "**Mac :** macOS 13 ou plus récent, Apple silicon ou Intel.",
          "**Windows :** Windows 10 ou plus récent, x64.",
          "**Linux :** x64 ou ARM64 ; Ubuntu 22.04 et 24.04 utilisent le paquet `.deb` officiel.",
          "**Modèles locaux :** selon le site, les résultats dépendent du modèle, de votre matériel et du runtime."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Modèles et configuration locale",
        "content": [
          "**Démarrez d’abord votre service local et chargez un modèle, puis choisissez le service détecté dans `Settings > Model Providers` ou ajoutez une connexion personnalisée avec son endpoint et l’ID du modèle.**"
        ],
        "columns": [
          "Source de modèles",
          "Ce que disent les sources"
        ],
        "rows": [
          {
            "Source de modèles": "Modèle local",
            "Ce que disent les sources": "Ollama, llama.cpp ou LM Studio ; signalé bêta"
          },
          {
            "Source de modèles": "Abonnements",
            "Ce que disent les sources": "Offres Claude et ChatGPT/Codex déjà souscrites"
          },
          {
            "Source de modèles": "Vos clés d’API",
            "Ce que disent les sources": "Facturation et limites du fournisseur inchangées"
          },
          {
            "Source de modèles": "Service de Cindy",
            "Ce que disent les sources": "Modèles gérés, payés en crédits"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemples d’utilisation",
        "items": [
          "**Changer de moteur en cours de tâche.** Commencez avec Claude Code puis passez à Codex ou Pi ; le suivant reçoit un relais du travail.",
          "**Coder en parallèle.** Un agent principal répartit le travail entre des Workers et envoie le résultat à un relecteur indépendant.",
          "**Suivre une pull request.** Sur GitHub ou GitLab, Cindy peut corriger les vérifications en échec et traiter les commentaires en arrière-plan.",
          "**Travailler depuis la messagerie.** Envoyez une tâche depuis Slack, Telegram ou Discord ; elle s’exécute sur votre ordinateur et le résultat revient dans la même conversation."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs courantes",
        "items": [
          "**Croire que chaque Worker a sa copie.** Les Workers locaux partagent par défaut le répertoire de la tâche principale ; demandez un worktree Git pour chacun ([FAQ](https://github.com/makecindy/cindy/blob/main/docs/faq.md)).",
          "**Attendre que Cindy utilise la CLI de votre PATH.** Elle lance ses propres copies de Claude Code, Codex et Pi, tout en lisant votre configuration ([FAQ](https://github.com/makecindy/cindy/blob/main/docs/faq.md)).",
          "**Oublier un relais personnalisé.** Les points de terminaison définis par variables d’environnement ne sont pas repris automatiquement ; importez-les dans `Settings → Providers` ([FAQ](https://github.com/makecindy/cindy/blob/main/docs/faq.md)).",
          "**Trousseau verrouillé sous Linux de type Arch.** Installer `gnome-keyring` ne le déverrouille pas ([guide Linux](https://github.com/makecindy/cindy/blob/main/docs/linux.md))."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et limites",
        "content": [
          "**Cindy se dit local-first, mais sa politique indique que des données peuvent quitter votre appareil via les fournisseurs de modèles, la synchronisation cloud, les appareils distants et les plugins.**"
        ],
        "items": [
          "La politique de confidentialité indique que les conversations, l’historique de l’agent, les fichiers du répertoire de travail et les clés d’API sont en général stockés sur votre appareil.",
          "Le contenu des conversations et les fichiers vont, selon la fonction, au fournisseur de modèles, au XD AI Gateway ou à un autre service que vous choisissez.",
          "Les builds officiels incluent les statistiques d’usage TapDB (identifiant d’appareil, versions du système et de l’appli, compteurs d’usage) ; selon la documentation, le réglage est activé par défaut, désactivable dans `Settings > About`, et le mode local (Skip Sign-In) ne rapporte rien à TapDB.",
          "Connectés, les companions synchronisent conversations, mémoire et skills avec les serveurs de Cindy sauf si Cloud sync est désactivé, et selon les notes un heartbeat avec ID de compte, plateforme et version est indépendant de l'interrupteur des statistiques d'usage.",
          "Le dépôt ne contient que les clients de bureau et mobiles ; le service backend n’en fait pas partie."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Cindy face aux alternatives",
        "content": [
          "Ces outils sont eux aussi des agents que vous exécutez vous-même."
        ],
        "columns": [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        "rows": [
          {
            "Outil": "Cindy",
            "À choisir si": "Vous voulez plusieurs harnesses de code et l’accès mobile dans une appli",
            "Prix": "Client gratuit"
          },
          {
            "Outil": "[Hermes Agent](/fr/power-local-llm/hermes-agent-review)",
            "À choisir si": "Vous voulez un agent qui s’améliore seul, avec mémoire persistante",
            "Prix": "Gratuit"
          },
          {
            "Outil": "[QwenPaw](/fr/power-local-llm/qwenpaw-review)",
            "À choisir si": "Vous voulez une mémoire intégrée et de nombreux canaux de messagerie",
            "Prix": "Gratuit"
          },
          {
            "Outil": "[Skales](/fr/power-local-llm/skales-review)",
            "À choisir si": "Vous voulez un agent de bureau pour tâches, fichiers et code",
            "Prix": "Gratuit"
          },
          {
            "Outil": "[Orca](/fr/power-local-llm/orca-review)",
            "À choisir si": "Vous voulez des agents de code en parallèle dans des worktrees séparés",
            "Prix": "Gratuit"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Cindy est-il gratuit ?",
            "a": "Le client est gratuit sous licence Apache-2.0. L’usage des modèles est facturé par votre fournisseur, ou en crédits si vous utilisez le service de modèles de Cindy ; les offres figurent sur la page des tarifs."
          },
          {
            "q": "Faut-il un compte Cindy ?",
            "a": "Non. « Skip Sign-In » lance des agents locaux sans compte, mais les fonctions qui passent par le serveur, comme le service de modèles et la synchronisation cloud, sont alors indisponibles."
          },
          {
            "q": "Utilise-t-il mon abonnement Claude ou ChatGPT ?",
            "a": "Oui, selon la FAQ : Claude Code continue d’utiliser votre connexion Claude existante et Codex peut se connecter avec votre compte Codex local. Les limites et la facturation du fournisseur restent applicables."
          },
          {
            "q": "Quels harnesses d’agent sont inclus ?",
            "a": "Claude Code, Codex et Pi sont fournis ; le site ajoute Antigravity CLI et DeepSeek Harness sous forme de plugins."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Cindy convient à ceux qui veulent une seule appli pour Claude Code, Codex et Pi sur ordinateur et téléphone et acceptent d’essayer les modèles locaux tant qu’ils sont en bêta.",
          "Les réserves : les connexions aux modèles locaux sont en bêta, les builds officiels envoient des statistiques d’usage sauf désactivation, le backend n’est pas dans le dépôt."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[README](https://github.com/makecindy/cindy#readme) — fonctions, modèles, éditions.",
          "[Site web](https://cindy.app/) — plateformes, niveaux de prix, note sur la bêta des modèles locaux.",
          "[Politique de confidentialité](https://cindy.app/privacy/index.html) — données collectées, télémétrie, entreprise.",
          "[Notes de confidentialité et télémétrie](https://github.com/makecindy/cindy/blob/main/docs/privacy-and-telemetry.md) — statistiques et heartbeat.",
          "[Releases](https://github.com/makecindy/cindy/releases) — version 0.1.218 et fichiers d’installation.",
          "[FAQ](https://github.com/makecindy/cindy/blob/main/docs/faq.md) : harnesses inclus, Workers, messageries, fournisseurs.",
          "[Guide Linux](https://github.com/makecindy/cindy/blob/main/docs/linux.md) : installation et trousseau."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lectures associées",
        "items": [
          "[Test de QwenPaw](/fr/power-local-llm/qwenpaw-review) — un agent personnel avec mémoire et canaux de messagerie.",
          "[Test d’Ollama](/fr/power-local-llm/ollama-review) — un runtime que Cindy peut utiliser.",
          "[Annuaire des applis d’IA locale](/fr/directory) — d’autres outils d’IA locale."
        ]
      }
    }
  },
  "ja": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/cindy-review-hero-ja.webp",
    "title": "Cindyレビュー：作業の途中でClaude CodeからCodexへ切り替え",
    "seoTitle": "Cindyレビュー：Claude CodeとCodexを途中切替",
    "intro": "Cindyは、XD Entertainmentが公開するオープンソースのAIエージェントです。パソコン上で動き、スマートフォンから作業を続けられます。Claude Code、Codex、Piの各エージェントハーネスを同梱し、Ollama、llama.cpp、LM Studioでローカルモデルも利用できます。導入方法、ローカルモデル、データの扱い、代替候補を解説します。",
    "metaDescription": "開発元によると、Cindyは作業途中でClaude CodeからCodexやPiへ引き継げます。無料のApache-2.0クライアント、ローカルモデルはベータ。導入方法と代替も解説。",
    "twitterDescription": "Cindyレビュー：Claude Code、Codex、Piを途中で切り替えられる無料のオープンソースクライアント。ローカルモデルはベータ。",
    "audience": "複数のコーディング用ハーネスと複数の端末を1つのアプリで扱いたく、ベータ版のローカルモデルも試せる人向けです。",
    "readTime": "読了5分",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "cindy review",
    "targetKeywords": [
      "cindy レビュー",
      "cindy aiエージェント",
      "cindy ollama",
      "cindy ローカルモデル",
      "オープンソース aiエージェント デスクトップ"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**CindyはREADMEによると、作業の途中でClaude CodeからCodexやPiへタスクを引き継げ、次のハーネスはそれまでの作業内容を受け取って続けます。** Apache-2.0のエージェントアプリで、自分のパソコン上で動き、クライアントは無料、ローカルモデル接続はベータです。",
    "quickAnswerTop": {
      "ja": {
        "question": "Cindyを試す理由は？",
        "answer": "READMEによると、進行中のタスクを最初からやり直さずにClaude Code、Codex、Piの間で切り替えられます。ローカルモデルも使えますが、公式サイトはベータとしています。",
        "bullets": [
          "macOS、Windows、Linux向けの無料Apache-2.0クライアントで、iOSとAndroidの連携アプリもあります。",
          "Claude Code、Codex、Piを同梱し、タスクをあるハーネスから別のハーネスへ引き継げます。",
          "公式ビルドは初期設定で利用統計を送信しますが、設定でオフにできます。"
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "すぐ分かる答え",
        "anchor": "quick-answer"
      },
      {
        "label": "Cindyの入手",
        "anchor": "get-it"
      },
      {
        "label": "概要表",
        "anchor": "at-a-glance"
      },
      {
        "label": "できること",
        "anchor": "what-is"
      },
      {
        "label": "Cindyのセットアップ手順",
        "anchor": "setup"
      },
      {
        "label": "必要なハードウェア",
        "anchor": "hardware-requirements"
      },
      {
        "label": "モデルとローカル設定",
        "anchor": "local-setup"
      },
      {
        "label": "使い方の例",
        "anchor": "usage-examples"
      },
      {
        "label": "よくあるつまずき",
        "anchor": "common-mistakes"
      },
      {
        "label": "プライバシーと制限",
        "anchor": "privacy"
      },
      {
        "label": "代替候補",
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
        "label": "出典",
        "anchor": "sources"
      },
      {
        "label": "関連記事",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "key-takeaways",
        "title": "重要ポイント",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Cindyは、パソコン上でClaude Code、Codex、Piを動かし、作業をスマホから続けられるオープンソースのAIエージェントアプリです。"
          },
          {
            "type": "plain-terms",
            "text": "パソコンにインストールし、モデルの調達先（サブスクリプション、APIキー、ローカルモデル、Cindyのサービス）を選んで、チャットアプリからも含めてタスクを任せます。"
          }
        ],
        "items": [
          "引き継ぎ：タスクをあるハーネスから別のハーネスへ移せ、次のハーネスはそれまでの作業の引き継ぎを受け取ります。",
          "スマホ：iOSとAndroidのアプリでタスクを続けられ、パソコンへの組み込みリモートデスクトップも使えます。",
          "コード以外：ブラウザとデスクトップの操作、Officeファイル、自動化、Slack・Telegram・WeChatなどのチャット経由の依頼に対応します。",
          "バージョン0.1.218は2026年12月31日に公開され、ベータ版はほぼ毎日続いています。",
          "記憶、スキル、SkillHubのプラグイン、MCPで機能を拡張できます。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorumはCindyを実際にテストしていません。このレビューは公式サイト、リポジトリ、ドキュメント、プライバシーポリシーに基づきます。"
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cindyの入手方法",
        "content": [
          "**Cindyのダウンロードページから自分のOS向けインストーラーを入手し、「Skip Sign-In」を選ぶとCindyアカウントなしで使えます。**"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "リンク": "[cindy.app](https://cindy.app/)"
          },
          {
            "項目": "ダウンロードページ",
            "リンク": "[cindy.app/download](https://cindy.app/download)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[GitHubのCindy](https://github.com/makecindy/cindy)"
          },
          {
            "項目": "ドキュメント",
            "リンク": "[Cindyのドキュメント](https://cindy.app/docs/en/)"
          },
          {
            "項目": "プライバシーポリシー",
            "リンク": "[Cindyのプライバシーポリシー](https://cindy.app/privacy/index.html)"
          }
        ],
        "note": "ダウンロードページにはmacOS 13以降（Apple siliconとIntel）、Windows 10以降（x64）、Linux（x64とARM64）が記載されています。0.1.218のリリースには`.dmg`、`.exe`、`.deb`が含まれます。iOS版はTestFlight、Android版はAPKで提供されます。GlobalエディションとChinaエディションがあり、アカウントは別です。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概要表",
        "columns": [
          "項目",
          "Cindy"
        ],
        "rows": [
          {
            "項目": "バージョン",
            "Cindy": "0.1.218"
          },
          {
            "項目": "最終更新",
            "Cindy": "2027年1月1日"
          },
          {
            "項目": "ライセンス",
            "Cindy": "Apache-2.0"
          },
          {
            "項目": "対応環境",
            "Cindy": "Windows、macOS、Linux（iOS・Androidは連携アプリ）"
          },
          {
            "項目": "ローカルモデル",
            "Cindy": "Ollama、llama.cpp、LM Studio（ベータ）"
          },
          {
            "項目": "料金",
            "Cindy": "クライアント無料、モデルサービスは有料"
          },
          {
            "項目": "運営会社",
            "Cindy": "XD Entertainment Pte. Ltd.（シンガポール）"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Cindyができること",
        "content": [
          "**Cindyは、コーディング用と汎用のエージェントをパソコン上で動かし、作業をスマホから扱える状態に保ちます。** Claude Code、Codex、Piのハーネスを同梱し、ACPプラグインでエンジンを追加できます。",
          "リードエージェントが作業を並列のWorkerに分け、必要に応じてGitのworktreeを分離し、GitHubとGitLabのプルリクエストを追跡します。デスクトップアプリやブラウザの操作、Officeファイルの作成、定期的な自動化も可能です。",
          "タスクはWeChat、Feishu/Lark、DingTalk、WeCom、Slack、Telegram、Discordから渡せます。"
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Cindyのセットアップ手順",
        "content": [
          "**以下の手順はダウンロードページ、README、ドキュメントに沿っています。**"
        ],
        "numberedItems": [
          "[cindy.app/download](https://cindy.app/download)から使用OS用のインストーラーを入手します。",
          "Cindyを開いてサインインするか、Skip Sign-Inを選んでアカウントなしでローカルエージェントを使います。",
          "ローカルモデルを使う場合は、Ollamaかllama.cppを設定するか、LM Studioを起動してモデルを読み込みます。",
          "`Settings > Model Providers`を開き、検出されたサービスを選ぶか、エンドポイントとモデルIDを指定して接続を追加します。",
          "タスクを作成し、ハーネスとモデルを選んで作業内容を伝えます。"
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "必要なハードウェア",
        "content": [
          "**プロジェクトが示すシステム要件は次のとおりです。**"
        ],
        "items": [
          "**Mac：** macOS 13以降（Apple siliconまたはIntel）。",
          "**Windows：** Windows 10以降（x64）。",
          "**Linux：** x64またはARM64。Ubuntu 22.04と24.04は公式の`.deb`パッケージを使います。",
          "**ローカルモデル：** 公式サイトによると、結果はモデル、ハードウェア、ランタイムによって変わります。"
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "モデルとローカル設定",
        "content": [
          "**先にローカルサービスを起動してモデルを読み込み、`Settings > Model Providers`で検出されたサービスを選ぶか、エンドポイントとモデルIDを指定してカスタム接続を追加します。**"
        ],
        "columns": [
          "モデルの調達先",
          "資料の記載"
        ],
        "rows": [
          {
            "モデルの調達先": "ローカルモデル",
            "資料の記載": "Ollama、llama.cpp、LM Studio。ベータ扱い"
          },
          {
            "モデルの調達先": "サブスクリプション",
            "資料の記載": "契約済みのClaudeとChatGPT/Codexのプラン"
          },
          {
            "モデルの調達先": "自分のAPIキー",
            "資料の記載": "プロバイダーの課金と制限は引き続き適用"
          },
          {
            "モデルの調達先": "Cindyのモデルサービス",
            "資料の記載": "クレジットで支払う管理型モデル"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使い方の例",
        "items": [
          "**途中でエンジンを替える。** Claude Codeで始めてCodexやPiに引き継ぐと、次のハーネスは作業内容を受け取ります。",
          "**並列コーディング。** リードエージェントが作業をWorkerに分け、結果を独立したレビュー担当に渡します。",
          "**プルリクエストの追跡。** GitHubやGitLabで、失敗したチェックの修正やレビューコメントへの対応を裏で進められます。",
          "**チャットから依頼。** Slack、Telegram、Discordからタスクを送ると、自分のパソコンで実行され、結果が同じ会話に戻ります。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくあるつまずき",
        "items": [
          "**Workerごとに別コピーがあると思い込む。** ローカルWorkerは既定で親タスクのディレクトリを共有します。分けたい場合は各Workerにgit worktreeを指定してください（[FAQ](https://github.com/makecindy/cindy/blob/main/docs/faq.md)）。",
          "**PATH上のCLIが使われると思う。** CindyはClaude Code、Codex、Piの同梱版を実行し、既存の設定は読み込みます（[FAQ](https://github.com/makecindy/cindy/blob/main/docs/faq.md)）。",
          "**独自リレーの設定漏れ。** 環境変数で指定したエンドポイントは自動では引き継がれません。`Settings → Providers`で取り込みます（[FAQ](https://github.com/makecindy/cindy/blob/main/docs/faq.md)）。",
          "**Arch系Linuxのキーリングがロックされたまま。** `gnome-keyring`を入れるだけでは解錠されません（[Linuxガイド](https://github.com/makecindy/cindy/blob/main/docs/linux.md)）。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシーと制限",
        "content": [
          "**Cindyはローカルファーストをうたっていますが、ポリシーによると、モデルプロバイダー、クラウド同期、リモート端末、プラグインを通じてデータが端末の外に出ることがあります。** "
        ],
        "items": [
          "プライバシーポリシーによると、会話記録、エージェントの履歴、作業ディレクトリのファイル、APIキーは通常、端末に保存されます。",
          "会話の内容とファイルは、機能に応じて、モデルプロバイダー、XD AI Gateway、または選んだ別のサービスに送られます。",
          "公式ビルドにはTapDBの利用統計（端末識別子、OSとアプリのバージョン、利用回数）が含まれます。ドキュメントによると初期設定はオンで、`Settings > About`でオフにでき、ローカルモード（Skip Sign-In）ではTapDBに送信されません。",
          "サインイン中は、Cloud syncをオフにしない限り、コンパニオンの会話、記憶、スキルがCindyのサーバーに同期されます。資料によると、アカウントID、プラットフォーム、バージョンを送るクラウドのハートビートは利用統計のスイッチとは別扱いです。",
          "リポジトリにあるのはデスクトップとモバイルのクライアントのみで、バックエンドサービスは含まれません。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Cindyと代替候補",
        "content": [
          "次のツールも、自分で運用するエージェントです。"
        ],
        "columns": [
          "ツール",
          "向いている場合",
          "料金"
        ],
        "rows": [
          {
            "ツール": "Cindy",
            "向いている場合": "複数のコーディング用ハーネスとスマホ操作を1つのアプリで使いたい",
            "料金": "クライアント無料"
          },
          {
            "ツール": "[Hermes Agent](/ja/power-local-llm/hermes-agent-review)",
            "向いている場合": "自己改善する永続メモリ付きのエージェントがほしい",
            "料金": "無料"
          },
          {
            "ツール": "[QwenPaw](/ja/power-local-llm/qwenpaw-review)",
            "向いている場合": "内蔵の記憶と多くのチャット連携がほしい",
            "料金": "無料"
          },
          {
            "ツール": "[Skales](/ja/power-local-llm/skales-review)",
            "向いている場合": "タスク、ファイル、コードを扱うデスクトップ用エージェントがほしい",
            "料金": "無料"
          },
          {
            "ツール": "[Orca](/ja/power-local-llm/orca-review)",
            "向いている場合": "別々のworktreeで並列にコーディングエージェントを動かしたい",
            "料金": "無料"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Cindyは無料ですか？",
            "a": "クライアントはApache-2.0で無料です。モデルの利用料は利用するプロバイダーが請求するか、Cindy独自のモデルサービスではクレジットで支払います。プランは料金ページにあります。"
          },
          {
            "q": "Cindyのアカウントは必要ですか？",
            "a": "不要です。「Skip Sign-In」ならアカウントなしでローカルエージェントを使えますが、モデルサービスやクラウド同期などサーバー側の機能は使えません。"
          },
          {
            "q": "手持ちのClaudeやChatGPTのプランを使えますか？",
            "a": "FAQによると使えます。Claude Codeは既存のClaudeログインを使い続け、CodexはローカルのCodexアカウントでサインインできます。プロバイダーの制限と課金は引き続き適用されます。"
          },
          {
            "q": "どのエージェントハーネスが含まれますか？",
            "a": "Claude Code、Codex、Piが同梱されています。公式サイトによると、Antigravity CLIとDeepSeek Harnessはプラグインとして追加できます。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": [
          "Cindyは、デスクトップとスマホでClaude Code、Codex、Piを1つのアプリで使いたく、ベータ版のローカルモデルも試せる人に向いています。",
          "留意点：ローカルモデルの接続はベータで、公式ビルドはオフにしない限り利用統計を送信し、バックエンドはリポジトリに含まれません。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[README](https://github.com/makecindy/cindy#readme) — 機能、モデル、エディション。",
          "[公式サイト](https://cindy.app/) — 対応環境、料金プラン、ローカルモデルのベータ表記。",
          "[プライバシーポリシー](https://cindy.app/privacy/index.html) — 収集データ、テレメトリー、運営会社。",
          "[プライバシーとテレメトリーのメモ](https://github.com/makecindy/cindy/blob/main/docs/privacy-and-telemetry.md) — 利用統計とハートビート。",
          "[Releases](https://github.com/makecindy/cindy/releases) — バージョン0.1.218とインストーラー。",
          "[FAQ](https://github.com/makecindy/cindy/blob/main/docs/faq.md) — 同梱ハーネス、Worker、チャット連携、プロバイダー。",
          "[Linuxガイド](https://github.com/makecindy/cindy/blob/main/docs/linux.md) — インストールとキーリング。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[QwenPawレビュー](/ja/power-local-llm/qwenpaw-review) — 記憶とチャット連携を備えた個人用エージェント。",
          "[Ollamaレビュー](/ja/power-local-llm/ollama-review) — Cindyが使えるランタイム。",
          "[ローカルAIアプリ一覧](/ja/directory) — その他のローカルAIツール。"
        ]
      }
    }
  },
  "zh": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/cindy-review-hero-zh.webp",
    "title": "Cindy 评测：任务中途从 Claude Code 切换到 Codex",
    "seoTitle": "Cindy 评测：中途切换 Claude Code/Codex",
    "intro": "Cindy 是 XD Entertainment 推出的开源 AI 智能体，运行在你的电脑上，可在手机上接着操作。它内置 Claude Code、Codex 和 Pi 三个智能体框架，并可通过 Ollama、llama.cpp 或 LM Studio 使用本地模型。本文介绍安装、本地模型、数据处理和同类工具。",
    "metaDescription": "据开发方介绍，Cindy 可在任务中途把工作从 Claude Code 交给 Codex 或 Pi。Apache-2.0 客户端免费，本地模型为 Beta，附安装与替代方案。",
    "twitterDescription": "Cindy 评测：在 Claude Code、Codex 和 Pi 之间切换任务的免费开源客户端，本地模型为 Beta。",
    "audience": "想用一个应用管理多个编程智能体框架和多台设备，并愿意在本地模型仍属 Beta 时尝试的用户。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "cindy review",
    "targetKeywords": [
      "cindy 评测",
      "cindy ai 智能体",
      "cindy ollama",
      "cindy 本地模型",
      "开源 ai 智能体 桌面"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**据 README 介绍，Cindy 可以在任务进行到一半时把它从 Claude Code 交给 Codex 或 Pi，下一个框架会接过已完成工作的交接内容。** 它是采用 Apache-2.0 许可的智能体应用，运行在你自己的电脑上，客户端免费，本地模型连接为 Beta。",
    "quickAnswerTop": {
      "zh": {
        "question": "为什么值得试试 Cindy？",
        "answer": "据 README，进行中的任务可以在 Claude Code、Codex 和 Pi 之间切换而无需重来。它也支持本地模型，官网将其标为 Beta。",
        "bullets": [
          "免费的 Apache-2.0 客户端，支持 macOS、Windows 和 Linux，另有 iOS 与 Android 配套应用。",
          "内置 Claude Code、Codex 和 Pi，任务可以从一个交接给另一个。",
          "官方构建默认发送使用统计，该设置可以关闭。"
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "快速回答",
        "anchor": "quick-answer"
      },
      {
        "label": "获取 Cindy",
        "anchor": "get-it"
      },
      {
        "label": "概览",
        "anchor": "at-a-glance"
      },
      {
        "label": "功能",
        "anchor": "what-is"
      },
      {
        "label": "如何安装和配置 Cindy",
        "anchor": "setup"
      },
      {
        "label": "硬件要求",
        "anchor": "hardware-requirements"
      },
      {
        "label": "模型与本地设置",
        "anchor": "local-setup"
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
        "label": "隐私与限制",
        "anchor": "privacy"
      },
      {
        "label": "同类工具",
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
        "label": "来源",
        "anchor": "sources"
      },
      {
        "label": "相关阅读",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "key-takeaways",
        "title": "核心要点",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Cindy 是一款开源 AI 智能体应用，在你的电脑上驱动 Claude Code、Codex 和 Pi，并让你在手机上继续工作。"
          },
          {
            "type": "plain-terms",
            "text": "在电脑上安装后，选择模型来源（订阅、API 密钥、本地模型或 Cindy 的服务），再交给它任务，也可以从聊天应用下达。"
          }
        ],
        "items": [
          "交接：任务可以从一个框架转到另一个，后者会收到此前工作的交接内容。",
          "手机：iOS 和 Android 应用可继续任务，并提供连接电脑的内置远程桌面。",
          "不止代码：可控制浏览器和桌面、处理 Office 文件、设置自动化，并支持 Slack、Telegram、微信等聊天渠道。",
          "0.1.218 版于 2026 年 12 月 31 日发布，Beta 构建几乎每天更新。",
          "记忆、Skills、SkillHub 插件和 MCP 可扩展功能。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum 未实际测试过 Cindy。本文基于官网、代码仓库、文档和隐私政策。"
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "如何获取 Cindy",
        "content": [
          "**从 Cindy 下载页获取适合你系统的安装包，然后选择 Skip Sign-In，即可不用 Cindy 账号使用。**"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "官网",
            "链接": "[cindy.app](https://cindy.app/)"
          },
          {
            "项目": "下载页",
            "链接": "[cindy.app/download](https://cindy.app/download)"
          },
          {
            "项目": "源代码",
            "链接": "[GitHub 上的 Cindy](https://github.com/makecindy/cindy)"
          },
          {
            "项目": "文档",
            "链接": "[Cindy 文档](https://cindy.app/docs/en/)"
          },
          {
            "项目": "隐私政策",
            "链接": "[Cindy 隐私政策](https://cindy.app/privacy/index.html)"
          }
        ],
        "note": "下载页列出 macOS 13 或更高版本（Apple 芯片和 Intel）、Windows 10 或更高版本（x64）以及 Linux（x64 和 ARM64）。0.1.218 版发布了 `.dmg`、`.exe` 和 `.deb` 文件。iOS 客户端通过 TestFlight 提供，Android 客户端为 APK。另有 Global 版和 China 版，账号相互独立。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概览",
        "columns": [
          "项目",
          "Cindy"
        ],
        "rows": [
          {
            "项目": "版本",
            "Cindy": "0.1.218"
          },
          {
            "项目": "最后更新",
            "Cindy": "2027年1月1日"
          },
          {
            "项目": "许可证",
            "Cindy": "Apache-2.0"
          },
          {
            "项目": "平台",
            "Cindy": "Windows、macOS、Linux；iOS 与 Android 为配套应用"
          },
          {
            "项目": "本地模型",
            "Cindy": "Ollama、llama.cpp、LM Studio（Beta）"
          },
          {
            "项目": "价格",
            "Cindy": "客户端免费；模型服务付费"
          },
          {
            "项目": "公司",
            "Cindy": "XD Entertainment Pte. Ltd.（新加坡）"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Cindy 能做什么",
        "content": [
          "**Cindy 在你的电脑上运行编程智能体和通用智能体，并让工作可从手机访问。** 它内置 Claude Code、Codex 和 Pi 框架，还可通过 ACP 插件接入更多引擎。",
          "主智能体可把工作分给并行的 Worker，可选择使用独立的 Git worktree，并跟进 GitHub 和 GitLab 上的拉取请求。它还能操作桌面应用和浏览器、创建 Office 文件并运行定时自动化。",
          "任务可来自微信、飞书/Lark、钉钉、企业微信、Slack、Telegram 和 Discord。"
        ]
      },
      "setup": {
        "id": "setup",
        "title": "如何安装和配置 Cindy",
        "content": [
          "**以下步骤依据下载页、README 和文档。**"
        ],
        "numberedItems": [
          "从 [cindy.app/download](https://cindy.app/download) 下载适用于你系统的安装包。",
          "打开 Cindy 后登录，或选择 Skip Sign-In 在没有账号的情况下运行本地智能体。",
          "使用本地模型时，设置 Ollama 或 llama.cpp，或启动 LM Studio 并加载模型。",
          "打开 `Settings > Model Providers`，选择检测到的服务，或用端点和模型 ID 添加自定义连接。",
          "新建任务，选择框架和模型，描述要做的工作。"
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "硬件要求",
        "content": [
          "**以下是项目公布的系统要求。**"
        ],
        "items": [
          "**Mac：** macOS 13 或更高版本，Apple 芯片或 Intel。",
          "**Windows：** Windows 10 或更高版本，x64。",
          "**Linux：** x64 或 ARM64；Ubuntu 22.04 和 24.04 使用官方 `.deb` 包。",
          "**本地模型：** 官网称效果取决于模型、你的硬件和运行时。"
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "模型与本地设置",
        "content": [
          "**先启动本地服务并加载模型，然后在 `Settings > Model Providers` 中选择检测到的服务，或用端点和模型 ID 添加自定义连接。**"
        ],
        "columns": [
          "模型来源",
          "资料中的说明"
        ],
        "rows": [
          {
            "模型来源": "本地模型",
            "资料中的说明": "Ollama、llama.cpp 或 LM Studio；标为 Beta"
          },
          {
            "模型来源": "订阅",
            "资料中的说明": "你已有的 Claude 和 ChatGPT/Codex 套餐"
          },
          {
            "模型来源": "自己的 API 密钥",
            "资料中的说明": "仍按提供商的计费和限制"
          },
          {
            "模型来源": "Cindy 模型服务",
            "资料中的说明": "托管模型，用积分支付"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用示例",
        "items": [
          "**中途更换引擎。** 先用 Claude Code，再交给 Codex 或 Pi；下一个框架会收到工作交接。",
          "**并行编码。** 主智能体把工作分给多个 Worker，并把结果交给独立的审查者。",
          "**跟进 Pull Request。** 在 GitHub 或 GitLab 上，Cindy 可在后台修复失败的检查并处理评审意见。",
          "**从聊天应用派活。** 从 Slack、Telegram 或 Discord 发送任务，任务在你的电脑上运行，结果回到同一会话。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "items": [
          "**以为每个 Worker 有独立副本。** 本地 Worker 默认共用主任务的工作目录；如需隔离，请让每个 Worker 使用 Git worktree（[FAQ](https://github.com/makecindy/cindy/blob/main/docs/faq.md)）。",
          "**以为会用你 PATH 里的 CLI。** Cindy 运行自带的 Claude Code、Codex 和 Pi，同时读取你现有的配置（[FAQ](https://github.com/makecindy/cindy/blob/main/docs/faq.md)）。",
          "**漏掉自定义中转。** 通过环境变量设置的端点不会自动读取，请在 `Settings → Providers` 中导入（[FAQ](https://github.com/makecindy/cindy/blob/main/docs/faq.md)）。",
          "**Arch 系 Linux 的密钥环未解锁。** 只安装 `gnome-keyring` 并不会解锁它（[Linux 指南](https://github.com/makecindy/cindy/blob/main/docs/linux.md)）。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私与限制",
        "content": [
          "**Cindy 自称本地优先，但其政策称数据可能通过模型提供商、云同步、远程设备和插件离开你的设备。**"
        ],
        "items": [
          "隐私政策称，对话记录、智能体历史、工作目录文件和 API 密钥通常保存在你的设备上。",
          "对话内容和文件会按功能需要发送给模型提供商、XD AI Gateway 或你选择的其他服务。",
          "官方构建包含 TapDB 使用统计（设备标识、系统和应用版本、使用次数）；文档称该设置默认开启，可在 `Settings > About` 关闭，本地模式（Skip Sign-In）不会向 TapDB 上报。",
          "登录后，除非关闭 Cloud sync，伙伴的对话、记忆和技能会同步到 Cindy 的服务器；据说明，包含账号 ID、平台和版本的云端心跳独立于使用统计开关。",
          "代码仓库中只有桌面和移动客户端，后端服务不在其中。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Cindy 与同类工具",
        "content": [
          "以下工具同样是可自己运行的智能体。"
        ],
        "columns": [
          "工具",
          "适合场景",
          "价格"
        ],
        "rows": [
          {
            "工具": "Cindy",
            "适合场景": "想在一个应用里用多个编程框架并从手机访问",
            "价格": "客户端免费"
          },
          {
            "工具": "[Hermes Agent](/zh/power-local-llm/hermes-agent-review)",
            "适合场景": "想要会自我改进、带持久记忆的智能体",
            "价格": "免费"
          },
          {
            "工具": "[QwenPaw](/zh/power-local-llm/qwenpaw-review)",
            "适合场景": "想要内置记忆和多种聊天渠道",
            "价格": "免费"
          },
          {
            "工具": "[Skales](/zh/power-local-llm/skales-review)",
            "适合场景": "想要处理任务、文件和代码的桌面智能体",
            "价格": "免费"
          },
          {
            "工具": "[Orca](/zh/power-local-llm/orca-review)",
            "适合场景": "想在独立 worktree 中并行运行编程智能体",
            "价格": "免费"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Cindy 免费吗？",
            "a": "客户端采用 Apache-2.0，免费。模型用量由你的提供商计费；使用 Cindy 自己的模型服务则用积分支付，套餐见定价页。"
          },
          {
            "q": "需要 Cindy 账号吗？",
            "a": "不需要。选择 Skip Sign-In 即可不登录运行本地智能体，但模型服务和云同步等依赖服务器的功能在此状态下不可用。"
          },
          {
            "q": "能用我已有的 Claude 或 ChatGPT 套餐吗？",
            "a": "可以，据 FAQ：Claude Code 继续使用你现有的 Claude 登录，Codex 可用本地 Codex 账号登录。提供商的限制和计费仍然适用。"
          },
          {
            "q": "内置了哪些智能体框架？",
            "a": "内置 Claude Code、Codex 和 Pi；官网称 Antigravity CLI 和 DeepSeek Harness 可作为插件使用。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "Cindy 适合想用一个应用在桌面和手机上使用 Claude Code、Codex 和 Pi，并愿意在 Beta 阶段试用本地模型的用户。",
          "需要注意：本地模型连接为 Beta，官方构建除非关闭否则会发送使用统计，后端不在代码仓库中。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[README](https://github.com/makecindy/cindy#readme) — 功能、模型、版本。",
          "[官网](https://cindy.app/) — 平台、价格档位、本地模型 Beta 说明。",
          "[隐私政策](https://cindy.app/privacy/index.html) — 收集的数据、遥测、运营公司。",
          "[隐私与遥测说明](https://github.com/makecindy/cindy/blob/main/docs/privacy-and-telemetry.md) — 统计与心跳。",
          "[Releases](https://github.com/makecindy/cindy/releases) — 0.1.218 版与安装文件。",
          "[FAQ](https://github.com/makecindy/cindy/blob/main/docs/faq.md) — 内置框架、Worker、聊天渠道、模型提供商。",
          "[Linux 指南](https://github.com/makecindy/cindy/blob/main/docs/linux.md) — 安装与密钥环。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[QwenPaw 评测](/zh/power-local-llm/qwenpaw-review) — 带记忆和聊天渠道的个人智能体。",
          "[Ollama 评测](/zh/power-local-llm/ollama-review) — Cindy 可使用的运行时。",
          "[本地 AI 应用目录](/zh/directory) — 更多本地 AI 工具。"
        ]
      }
    }
  },
  "pt": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/cindy-review-hero-pt.webp",
    "title": "Cindy, análise: troque de Claude Code para Codex no meio da tarefa",
    "seoTitle": "Análise do Cindy: de Claude Code a Codex no meio",
    "intro": "Cindy é um agente de IA de código aberto da XD Entertainment que roda no seu computador e pode ser continuado pelo celular. Ele traz os agent harnesses Claude Code, Codex e Pi e pode usar modelos locais com Ollama, llama.cpp ou LM Studio. Esta análise cobre instalação, modelos locais, tratamento de dados e alternativas.",
    "metaDescription": "O Cindy passa uma tarefa do Claude Code para o Codex ou o Pi no meio, segundo o criador. Cliente Apache-2.0 gratuito e modelos locais em beta.",
    "twitterDescription": "Análise do Cindy: troque uma tarefa entre Claude Code, Codex e Pi com um cliente gratuito de código aberto e modelos locais em beta.",
    "audience": "Pessoas que querem um app de agentes para vários harnesses de programação e dispositivos e aceitam testar modelos locais mesmo estando em beta.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "cindy review",
    "targetKeywords": [
      "cindy análise",
      "cindy agente ia",
      "cindy ollama",
      "cindy modelos locais",
      "agente ia código aberto desktop"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O Cindy permite passar uma tarefa do Claude Code para o Codex ou o Pi no meio do caminho, e o próximo continua com um repasse do que já foi feito, segundo o README.** É um app de agente com licença Apache-2.0 que roda no seu computador, com cliente gratuito e conexões com modelos locais em beta.",
    "quickAnswerTop": {
      "pt": {
        "question": "Por que experimentar o Cindy?",
        "answer": "Você pode trocar uma tarefa em andamento entre Claude Code, Codex e Pi sem recomeçar, segundo o README. Ele também funciona com modelos locais, que o site marca como beta.",
        "bullets": [
          "Cliente gratuito Apache-2.0 para macOS, Windows e Linux, com apps complementares para iOS e Android.",
          "Claude Code, Codex e Pi vêm incluídos; uma tarefa pode passar de um para outro.",
          "As versões oficiais enviam estatísticas de uso por padrão; a configuração pode ser desligada."
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "Resposta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Obter o Cindy",
        "anchor": "get-it"
      },
      {
        "label": "Visão geral",
        "anchor": "at-a-glance"
      },
      {
        "label": "O que faz",
        "anchor": "what-is"
      },
      {
        "label": "Como configurar o Cindy",
        "anchor": "setup"
      },
      {
        "label": "Requisitos de hardware",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Modelos e configuração local",
        "anchor": "local-setup"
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
        "label": "Privacidade e limites",
        "anchor": "privacy"
      },
      {
        "label": "Alternativas",
        "anchor": "vs-alternatives"
      },
      {
        "label": "FAQ",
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
        "label": "Leituras relacionadas",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "key-takeaways",
        "title": "Pontos principais",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "O Cindy é um app de agente de IA de código aberto que controla Claude Code, Codex e Pi no seu computador e permite continuar o trabalho pelo celular."
          },
          {
            "type": "plain-terms",
            "text": "Você instala em um computador, escolhe uma fonte de modelos (assinatura, chave de API, modelo local ou o serviço do Cindy) e passa tarefas, inclusive por apps de chat."
          }
        ],
        "items": [
          "Passagem de bastão: uma tarefa pode ir de um harness para outro, e o seguinte recebe um resumo do trabalho feito até ali.",
          "Celular: os apps de iOS e Android continuam tarefas e oferecem área de trabalho remota integrada para o seu computador.",
          "Além do código: controle de navegador e desktop, arquivos do Office, automações e canais de chat como Slack, Telegram e WeChat.",
          "A versão 0.1.218 saiu em 31 de dezembro de 2026; versões beta aparecem quase todo dia.",
          "Memória, Skills, plugins do SkillHub e MCP ampliam as funções."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "A PromptQuorum não testou o Cindy na prática. Esta análise se baseia no site, no repositório, na documentação e na política de privacidade."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obter o Cindy",
        "content": [
          "**Baixe o instalador para o seu sistema na página de download do Cindy e escolha «Skip Sign-In» para usar sem conta do Cindy.**"
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Site",
            "Link": "[cindy.app](https://cindy.app/)"
          },
          {
            "Item": "Página de download",
            "Link": "[cindy.app/download](https://cindy.app/download)"
          },
          {
            "Item": "Código-fonte",
            "Link": "[Cindy no GitHub](https://github.com/makecindy/cindy)"
          },
          {
            "Item": "Documentação",
            "Link": "[Documentação do Cindy](https://cindy.app/docs/en/)"
          },
          {
            "Item": "Política de privacidade",
            "Link": "[Política de privacidade do Cindy](https://cindy.app/privacy/index.html)"
          }
        ],
        "note": "A página de download indica macOS 13 ou mais recente (Apple silicon e Intel), Windows 10 ou mais recente (x64) e Linux (x64 e ARM64). A versão 0.1.218 traz arquivos `.dmg`, `.exe` e `.deb`. O cliente iOS é oferecido pelo TestFlight e o Android como APK. Existem as edições Global e China, com contas separadas."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Visão geral",
        "columns": [
          "Atributo",
          "Cindy"
        ],
        "rows": [
          {
            "Atributo": "Versão",
            "Cindy": "0.1.218"
          },
          {
            "Atributo": "Última atualização",
            "Cindy": "1 de janeiro de 2027"
          },
          {
            "Atributo": "Licença",
            "Cindy": "Apache-2.0"
          },
          {
            "Atributo": "Plataforma",
            "Cindy": "Windows, macOS, Linux; apps complementares iOS e Android"
          },
          {
            "Atributo": "Modelos locais",
            "Cindy": "Ollama, llama.cpp, LM Studio (beta)"
          },
          {
            "Atributo": "Preço",
            "Cindy": "Cliente grátis; serviço de modelos pago"
          },
          {
            "Atributo": "Empresa",
            "Cindy": "XD Entertainment Pte. Ltd. (Singapura)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "O que o Cindy faz",
        "content": [
          "**O Cindy executa agentes de programação e de uso geral no seu computador e mantém o trabalho acessível pelo celular.** Ele traz os harnesses Claude Code, Codex e Pi, e mais motores por meio de plugins ACP.",
          "Um agente líder pode dividir o trabalho entre Workers em paralelo, opcionalmente em worktrees do Git separados, e acompanhar pull requests no GitHub e no GitLab. Também opera apps de desktop e um navegador, cria arquivos do Office e executa automações agendadas.",
          "As tarefas podem chegar do WeChat, Feishu/Lark, DingTalk, WeCom, Slack, Telegram e Discord."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Como configurar o Cindy",
        "content": [
          "**Os passos seguem a página de download, o README e a documentação.**"
        ],
        "numberedItems": [
          "Baixe o instalador do seu sistema em [cindy.app/download](https://cindy.app/download).",
          "Abra o Cindy e faça login, ou escolha Skip Sign-In para usar agentes locais sem conta.",
          "Para modelos locais, configure o Ollama ou o llama.cpp, ou inicie o LM Studio e carregue um modelo.",
          "Abra `Settings > Model Providers` e escolha o serviço detectado, ou adicione uma conexão com o endpoint e o ID do modelo.",
          "Crie uma tarefa, escolha o harness e o modelo e descreva o trabalho."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware",
        "content": [
          "**Estes são os requisitos de sistema informados pelo projeto.**"
        ],
        "items": [
          "**Mac:** macOS 13 ou mais recente, Apple silicon ou Intel.",
          "**Windows:** Windows 10 ou mais recente, x64.",
          "**Linux:** x64 ou ARM64; Ubuntu 22.04 e 24.04 usam o pacote `.deb` oficial.",
          "**Modelos locais:** segundo o site, os resultados dependem do modelo, do seu hardware e do runtime."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Modelos e configuração local",
        "content": [
          "**Inicie primeiro o seu serviço local e carregue um modelo; depois escolha o serviço detectado em `Settings > Model Providers` ou adicione uma conexão personalizada com o endpoint e o ID do modelo.**"
        ],
        "columns": [
          "Fonte de modelos",
          "O que as fontes dizem"
        ],
        "rows": [
          {
            "Fonte de modelos": "Modelo local",
            "O que as fontes dizem": "Ollama, llama.cpp ou LM Studio; marcado como beta"
          },
          {
            "Fonte de modelos": "Assinaturas",
            "O que as fontes dizem": "Planos do Claude e do ChatGPT/Codex que você já tem"
          },
          {
            "Fonte de modelos": "Suas chaves de API",
            "O que as fontes dizem": "Cobrança e limites do provedor continuam valendo"
          },
          {
            "Fonte de modelos": "Serviço de modelos do Cindy",
            "O que as fontes dizem": "Modelos gerenciados, pagos com créditos"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemplos de uso",
        "items": [
          "**Trocar de motor no meio da tarefa.** Comece com o Claude Code e passe para o Codex ou o Pi; o próximo recebe um repasse do trabalho.",
          "**Programar em paralelo.** Um agente líder divide o trabalho entre Workers e envia o resultado a um revisor independente.",
          "**Acompanhar um pull request.** No GitHub ou GitLab, o Cindy pode corrigir verificações com falha e tratar comentários em segundo plano.",
          "**Trabalhar pelo chat.** Envie uma tarefa pelo Slack, Telegram ou Discord; ela roda no seu computador e o resultado volta à mesma conversa."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "items": [
          "**Achar que cada Worker tem sua cópia.** Workers locais compartilham por padrão o diretório da tarefa principal; peça um worktree do Git para cada um ([FAQ](https://github.com/makecindy/cindy/blob/main/docs/faq.md)).",
          "**Esperar que o Cindy use a CLI do seu PATH.** Ele executa cópias próprias do Claude Code, Codex e Pi, lendo a sua configuração existente ([FAQ](https://github.com/makecindy/cindy/blob/main/docs/faq.md)).",
          "**Esquecer um relay próprio.** Endpoints definidos por variáveis de ambiente não são importados automaticamente; importe-os em `Settings → Providers` ([FAQ](https://github.com/makecindy/cindy/blob/main/docs/faq.md)).",
          "**Chaveiro bloqueado em Linux do tipo Arch.** Instalar o `gnome-keyring` não o desbloqueia ([guia de Linux](https://github.com/makecindy/cindy/blob/main/docs/linux.md))."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e limites",
        "content": [
          "**O Cindy se descreve como local-first, mas a política diz que dados podem sair do seu dispositivo por meio de provedores de modelos, sincronização na nuvem, dispositivos remotos e plugins.**"
        ],
        "items": [
          "A política de privacidade diz que registros de conversa, histórico do agente, arquivos do diretório de trabalho e chaves de API ficam, em geral, no seu dispositivo.",
          "O conteúdo das conversas e os arquivos vão, conforme a função, ao provedor de modelos, ao XD AI Gateway ou a outro serviço que você escolher.",
          "As versões oficiais incluem estatísticas de uso do TapDB (identificador do dispositivo, versão do sistema e do app, contagens de uso); segundo a documentação, a opção vem ligada e pode ser desligada em `Settings > About`, e o modo local (Skip Sign-In) não envia dados ao TapDB.",
          "Com login, os companions sincronizam conversas, memória e skills com os servidores do Cindy, a menos que o Cloud sync seja desligado, e, segundo as notas, um heartbeat com ID da conta, plataforma e versão é independente da opção de estatísticas de uso.",
          "No repositório estão apenas os clientes de desktop e móvel; o serviço de backend não faz parte dele."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Cindy e as alternativas",
        "content": [
          "Estas ferramentas também são agentes que você mesmo executa."
        ],
        "columns": [
          "Ferramenta",
          "Escolha se",
          "Preço"
        ],
        "rows": [
          {
            "Ferramenta": "Cindy",
            "Escolha se": "Você quer vários harnesses de programação e acesso pelo celular em um app",
            "Preço": "Cliente grátis"
          },
          {
            "Ferramenta": "[Hermes Agent](/pt/power-local-llm/hermes-agent-review)",
            "Escolha se": "Você quer um agente que se aprimora sozinho, com memória persistente",
            "Preço": "Grátis"
          },
          {
            "Ferramenta": "[QwenPaw](/pt/power-local-llm/qwenpaw-review)",
            "Escolha se": "Você quer memória integrada e muitos canais de chat",
            "Preço": "Grátis"
          },
          {
            "Ferramenta": "[Skales](/pt/power-local-llm/skales-review)",
            "Escolha se": "Você quer um agente de desktop para tarefas, arquivos e código",
            "Preço": "Grátis"
          },
          {
            "Ferramenta": "[Orca](/pt/power-local-llm/orca-review)",
            "Escolha se": "Você quer agentes de programação em paralelo em worktrees separados",
            "Preço": "Grátis"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Cindy é gratuito?",
            "a": "O cliente é gratuito com licença Apache-2.0. O uso de modelos é cobrado pelo seu provedor, ou em créditos se você usar o serviço de modelos do próprio Cindy; os planos estão na página de preços."
          },
          {
            "q": "Preciso de uma conta do Cindy?",
            "a": "Não. O «Skip Sign-In» executa agentes locais sem conta, mas recursos que dependem do servidor, como o serviço de modelos e a sincronização na nuvem, ficam indisponíveis."
          },
          {
            "q": "Ele usa meu plano do Claude ou do ChatGPT?",
            "a": "Sim, segundo o FAQ: o Claude Code continua usando seu login existente do Claude e o Codex pode entrar com sua conta local do Codex. Limites e cobrança do provedor continuam valendo."
          },
          {
            "q": "Quais agent harnesses estão incluídos?",
            "a": "Claude Code, Codex e Pi vêm incluídos; o site acrescenta Antigravity CLI e DeepSeek Harness como plugins."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O Cindy serve para quem quer um único app para Claude Code, Codex e Pi no desktop e no celular e aceita testar modelos locais enquanto estiverem em beta.",
          "As ressalvas: as conexões com modelos locais são beta, as versões oficiais enviam estatísticas de uso a menos que você desligue, o backend não está no repositório."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[README](https://github.com/makecindy/cindy#readme) — funções, modelos, edições.",
          "[Site](https://cindy.app/) — plataformas, faixas de preço, nota sobre o beta de modelos locais.",
          "[Política de privacidade](https://cindy.app/privacy/index.html) — dados coletados, telemetria, empresa.",
          "[Notas de privacidade e telemetria](https://github.com/makecindy/cindy/blob/main/docs/privacy-and-telemetry.md) — estatísticas e heartbeat.",
          "[Releases](https://github.com/makecindy/cindy/releases) — versão 0.1.218 e arquivos de instalação.",
          "[FAQ](https://github.com/makecindy/cindy/blob/main/docs/faq.md): harnesses incluídos, Workers, canais de chat, provedores.",
          "[Guia de Linux](https://github.com/makecindy/cindy/blob/main/docs/linux.md): instalação e chaveiro."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Análise do QwenPaw](/pt/power-local-llm/qwenpaw-review) — um agente pessoal com memória e canais de chat.",
          "[Análise do Ollama](/pt/power-local-llm/ollama-review) — um runtime que o Cindy pode usar.",
          "[Diretório de apps de IA local](/pt/directory) — mais ferramentas de IA local."
        ]
      }
    }
  },
  "ar": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/cindy-review-hero-ar.webp",
    "title": "مراجعة Cindy: انتقل من Claude Code إلى Codex أثناء المهمة",
    "seoTitle": "مراجعة Cindy: بدّل بين Claude Code وCodex",
    "intro": "Cindy وكيل ذكاء اصطناعي مفتوح المصدر من XD Entertainment يعمل على حاسوبك ويمكن متابعة العمل فيه من هاتفك. يضم أطر الوكلاء Claude Code وCodex وPi، ويمكنه استخدام نماذج محلية عبر Ollama أو llama.cpp أو LM Studio. تغطي هذه المراجعة التثبيت والنماذج المحلية والتعامل مع البيانات والبدائل.",
    "metaDescription": "ينقل Cindy، بحسب مطوّره، المهمة من Claude Code إلى Codex أو Pi في منتصفها. عميل مجاني برخصة Apache-2.0 ونماذج محلية تجريبية.",
    "twitterDescription": "مراجعة Cindy: بدّل المهمة بين Claude Code وCodex وPi بعميل مفتوح المصدر ومجاني مع نماذج محلية تجريبية.",
    "audience": "من يريد تطبيق وكلاء واحداً لعدة أطر برمجة وأجهزة، ولا يمانع تجربة النماذج المحلية رغم أنها تجريبية.",
    "readTime": "قراءة 5 دقائق",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "cindy review",
    "targetKeywords": [
      "مراجعة cindy",
      "cindy وكيل ذكاء اصطناعي",
      "cindy ollama",
      "cindy نماذج محلية",
      "وكيل ذكاء اصطناعي مفتوح المصدر"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**يتيح Cindy، وفق ملف README، نقل مهمة من Claude Code إلى Codex أو Pi في منتصفها، فيتابع الإطار التالي بتسليم لما أُنجز.** وهو تطبيق وكيل برخصة Apache-2.0 يعمل على حاسوبك، وعميله مجاني، والاتصال بالنماذج المحلية تجريبي.",
    "quickAnswerTop": {
      "ar": {
        "question": "لماذا تجرّب Cindy؟",
        "answer": "يمكنك وفق README تبديل مهمة جارية بين Claude Code وCodex وPi دون البدء من جديد. ويعمل أيضاً مع النماذج المحلية التي يصفها الموقع بأنها تجريبية.",
        "bullets": [
          "عميل مجاني برخصة Apache-2.0 لأنظمة macOS وWindows وLinux، مع تطبيقين مرافقين لـ iOS وAndroid.",
          "يضم Claude Code وCodex وPi، ويمكن تحويل المهمة من أحدها إلى الآخر.",
          "ترسل النسخ الرسمية إحصاءات الاستخدام افتراضياً، ويمكن إيقاف هذا الإعداد."
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "إجابة سريعة",
        "anchor": "quick-answer"
      },
      {
        "label": "الحصول على Cindy",
        "anchor": "get-it"
      },
      {
        "label": "نظرة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "ماذا يفعل",
        "anchor": "what-is"
      },
      {
        "label": "طريقة إعداد Cindy",
        "anchor": "setup"
      },
      {
        "label": "متطلبات العتاد",
        "anchor": "hardware-requirements"
      },
      {
        "label": "النماذج والإعداد المحلي",
        "anchor": "local-setup"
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
        "label": "الخصوصية والقيود",
        "anchor": "privacy"
      },
      {
        "label": "البدائل",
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
        "id": "key-takeaways",
        "title": "النقاط الرئيسية",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Cindy تطبيق وكيل ذكاء اصطناعي مفتوح المصدر يشغّل Claude Code وCodex وPi على حاسوبك ويتيح متابعة العمل من الهاتف."
          },
          {
            "type": "plain-terms",
            "text": "تثبّته على حاسوب، وتختار مصدر النماذج (اشتراك أو مفتاح API أو نموذج محلي أو خدمة Cindy)، ثم تسند إليه المهام، بما فيها من تطبيقات الدردشة."
          }
        ],
        "items": [
          "التسليم: يمكن نقل المهمة من إطار إلى آخر، ويتلقى الإطار التالي ملخصاً بالعمل المنجز حتى الآن.",
          "الهاتف: يتابع تطبيقا iOS وAndroid المهام ويوفران سطح مكتب بعيداً مدمجاً إلى حاسوبك.",
          "أكثر من البرمجة: التحكم بالمتصفح وسطح المكتب وملفات Office والأتمتة وقنوات الدردشة مثل Slack وTelegram وWeChat.",
          "صدر الإصدار 0.1.218 في 31 ديسمبر 2026، وتتوالى النسخ التجريبية تقريباً كل يوم.",
          "الذاكرة وSkills وإضافات SkillHub وMCP توسّع إمكاناته."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "لم تختبر PromptQuorum تطبيق Cindy عملياً. تستند هذه المراجعة إلى الموقع والمستودع والتوثيق وسياسة الخصوصية."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على Cindy",
        "content": [
          "**نزّل مثبّت نظامك من صفحة تنزيل Cindy، ثم اختر Skip Sign-In لاستخدامه دون حساب Cindy.**"
        ],
        "columns": [
          "البند",
          "الرابط"
        ],
        "rows": [
          {
            "البند": "الموقع",
            "الرابط": "[cindy.app](https://cindy.app/)"
          },
          {
            "البند": "صفحة التنزيل",
            "الرابط": "[cindy.app/download](https://cindy.app/download)"
          },
          {
            "البند": "الشيفرة المصدرية",
            "الرابط": "[Cindy على GitHub](https://github.com/makecindy/cindy)"
          },
          {
            "البند": "التوثيق",
            "الرابط": "[توثيق Cindy](https://cindy.app/docs/en/)"
          },
          {
            "البند": "سياسة الخصوصية",
            "الرابط": "[سياسة خصوصية Cindy](https://cindy.app/privacy/index.html)"
          }
        ],
        "note": "تذكر صفحة التنزيل macOS 13 أو أحدث (Apple silicon وIntel) وWindows 10 أو أحدث (x64) وLinux (x64 وARM64). يتضمن الإصدار 0.1.218 ملفات `.dmg` و`.exe` و`.deb`. يُتاح عميل iOS عبر TestFlight وعميل Android بصيغة APK. توجد نسختان Global وChina بحسابات منفصلة."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "نظرة سريعة",
        "columns": [
          "البند",
          "Cindy"
        ],
        "rows": [
          {
            "البند": "الإصدار",
            "Cindy": "0.1.218"
          },
          {
            "البند": "آخر تحديث",
            "Cindy": "1 يناير 2027"
          },
          {
            "البند": "الرخصة",
            "Cindy": "Apache-2.0"
          },
          {
            "البند": "المنصة",
            "Cindy": "Windows وmacOS وLinux؛ تطبيقان مرافقان لـ iOS وAndroid"
          },
          {
            "البند": "النماذج المحلية",
            "Cindy": "Ollama وllama.cpp وLM Studio (تجريبي)"
          },
          {
            "البند": "السعر",
            "Cindy": "العميل مجاني؛ خدمة النماذج مدفوعة"
          },
          {
            "البند": "الشركة",
            "Cindy": "XD Entertainment Pte. Ltd. (سنغافورة)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "ماذا يفعل Cindy",
        "content": [
          "**يشغّل Cindy وكلاء البرمجة والوكلاء العامين على حاسوبك ويُبقي العمل في متناول هاتفك.** يضم أطر Claude Code وCodex وPi، ويمكن إضافة محركات أخرى عبر إضافات ACP.",
          "يستطيع وكيل رئيسي توزيع العمل على عمّال (Workers) يعملون بالتوازي، اختيارياً في worktrees منفصلة في Git، ومتابعة طلبات الدمج على GitHub وGitLab. كما يشغّل تطبيقات سطح المكتب والمتصفح، وينشئ ملفات Office وينفذ أتمتة مجدولة.",
          "يمكن أن تصل المهام من WeChat وFeishu/Lark وDingTalk وWeCom وSlack وTelegram وDiscord."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "طريقة إعداد Cindy",
        "content": [
          "**تتبع هذه الخطوات صفحة التنزيل وملف README والتوثيق.**"
        ],
        "numberedItems": [
          "نزّل المثبّت المناسب لنظامك من [cindy.app/download](https://cindy.app/download).",
          "افتح Cindy وسجّل الدخول، أو اختر Skip Sign-In لتشغيل الوكلاء المحليين دون حساب.",
          "للنماذج المحلية، أعدّ Ollama أو llama.cpp، أو شغّل LM Studio وحمّل نموذجاً.",
          "افتح `Settings > Model Providers` واختر الخدمة المكتشفة، أو أضف اتصالاً مخصصاً بنقطة النهاية ومعرّف النموذج.",
          "أنشئ مهمة واختر الإطار والنموذج ثم صف العمل المطلوب."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "متطلبات العتاد",
        "content": [
          "**هذه هي متطلبات النظام التي يذكرها المشروع.**"
        ],
        "items": [
          "**Mac:** ‏macOS 13 أو أحدث، بمعالج Apple silicon أو Intel.",
          "**Windows:** ‏Windows 10 أو أحدث، x64.",
          "**Linux:** ‏x64 أو ARM64؛ ويستخدم Ubuntu 22.04 و24.04 حزمة `.deb` الرسمية.",
          "**النماذج المحلية:** تعتمد النتائج وفق الموقع على النموذج وعتادك وبيئة التشغيل."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "النماذج والإعداد المحلي",
        "content": [
          "**شغّل خدمتك المحلية وحمّل نموذجاً أولاً، ثم اختر الخدمة المكتشفة في `Settings > Model Providers` أو أضف اتصالاً مخصصاً بعنوان نقطة النهاية ومعرّف النموذج.**"
        ],
        "columns": [
          "مصدر النموذج",
          "ما تقوله المصادر"
        ],
        "rows": [
          {
            "مصدر النموذج": "نموذج محلي",
            "ما تقوله المصادر": "Ollama أو llama.cpp أو LM Studio؛ موسوم تجريبياً"
          },
          {
            "مصدر النموذج": "الاشتراكات",
            "ما تقوله المصادر": "خطط Claude وChatGPT/Codex التي تملكها"
          },
          {
            "مصدر النموذج": "مفاتيح API الخاصة بك",
            "ما تقوله المصادر": "تسري فوترة المزوّد وحدوده"
          },
          {
            "مصدر النموذج": "خدمة نماذج Cindy",
            "ما تقوله المصادر": "نماذج مُدارة تُدفع بالرصيد"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "أمثلة على الاستخدام",
        "items": [
          "**تغيير المحرك أثناء المهمة.** ابدأ بـ Claude Code ثم انقل المهمة إلى Codex أو Pi، فيتسلم الإطار التالي ما أُنجز.",
          "**البرمجة المتوازية.** يوزّع وكيل قائد العمل على عدة Workers ويرسل النتيجة إلى مراجع مستقل.",
          "**متابعة طلبات الدمج.** على GitHub أو GitLab يمكن لـ Cindy إصلاح الفحوص الفاشلة ومعالجة تعليقات المراجعة في الخلفية.",
          "**العمل من المحادثة.** أرسل مهمة من Slack أو Telegram أو Discord، فتُنفّذ على حاسوبك وتعود النتيجة إلى المحادثة نفسها."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "items": [
          "**افتراض أن لكل Worker نسخة منفصلة.** تتشارك الـ Workers المحلية دليل المهمة الرئيسية افتراضياً؛ اطلب Git worktree لكل منها ([الأسئلة الشائعة](https://github.com/makecindy/cindy/blob/main/docs/faq.md)).",
          "**توقع أن يستخدم Cindy أداة CLI الموجودة في PATH.** فهو يشغّل نسخه المضمّنة من Claude Code وCodex وPi مع قراءة إعداداتك الحالية ([الأسئلة الشائعة](https://github.com/makecindy/cindy/blob/main/docs/faq.md)).",
          "**إغفال خادم وسيط مخصص.** لا تُلتقط نقاط النهاية المضبوطة بمتغيرات البيئة تلقائياً؛ استوردها من `Settings → Providers` ([الأسئلة الشائعة](https://github.com/makecindy/cindy/blob/main/docs/faq.md)).",
          "**سلسلة مفاتيح مقفلة على توزيعات Linux المشتقة من Arch.** تثبيت `gnome-keyring` لا يفتحها ([دليل Linux](https://github.com/makecindy/cindy/blob/main/docs/linux.md))."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية والقيود",
        "content": [
          "**يصف Cindy نفسه بأنه محلي أولاً، لكن سياسته تقول إن البيانات قد تغادر جهازك عبر مزوّدي النماذج والمزامنة السحابية والأجهزة البعيدة والإضافات.**"
        ],
        "items": [
          "تذكر سياسة الخصوصية أن سجلات المحادثة وسجل الوكيل وملفات مجلد العمل ومفاتيح API تُخزَّن عادةً على جهازك.",
          "يذهب محتوى المحادثات والملفات، بحسب الميزة، إلى مزوّد النماذج أو XD AI Gateway أو خدمة أخرى تختارها.",
          "تتضمن النسخ الرسمية إحصاءات استخدام TapDB (معرّف الجهاز وإصدار النظام والتطبيق وعدّادات الاستخدام)؛ وتقول الوثائق إن الإعداد مفعّل افتراضياً ويمكن إيقافه في `Settings > About`، وإن الوضع المحلي (Skip Sign-In) لا يرسل إلى TapDB.",
          "عند تسجيل الدخول، تزامن الرفقاء (companions) محادثاتهم وذاكرتهم ومهاراتهم مع خوادم Cindy ما لم يُطفأ Cloud sync، وتذكر الملاحظات أن نبضة سحابية تتضمن معرّف الحساب والمنصة والإصدار منفصلة عن مفتاح إحصاءات الاستخدام.",
          "لا يضم المستودع سوى عميلي سطح المكتب والجوال؛ أما خدمة الواجهة الخلفية فليست جزءاً منه."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Cindy مقارنة بالبدائل",
        "content": [
          "هذه الأدوات أيضاً وكلاء تشغّلهم بنفسك."
        ],
        "columns": [
          "الأداة",
          "اخترها إذا",
          "السعر"
        ],
        "rows": [
          {
            "الأداة": "Cindy",
            "اخترها إذا": "تريد عدة أطر برمجة ووصولاً من الهاتف في تطبيق واحد",
            "السعر": "العميل مجاني"
          },
          {
            "الأداة": "[Hermes Agent](/ar/power-local-llm/hermes-agent-review)",
            "اخترها إذا": "تريد وكيلاً يحسّن نفسه بذاكرة دائمة",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[QwenPaw](/ar/power-local-llm/qwenpaw-review)",
            "اخترها إذا": "تريد ذاكرة مدمجة وقنوات دردشة كثيرة",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[Skales](/ar/power-local-llm/skales-review)",
            "اخترها إذا": "تريد وكيل سطح مكتب للمهام والملفات والشيفرة",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[Orca](/ar/power-local-llm/orca-review)",
            "اخترها إذا": "تريد وكلاء برمجة متوازين في worktrees منفصلة",
            "السعر": "مجاني"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل Cindy مجاني؟",
            "a": "العميل مجاني برخصة Apache-2.0. يُحاسبك مزوّدك على استخدام النماذج، أو بالرصيد إذا استخدمت خدمة النماذج الخاصة بـ Cindy؛ والخطط في صفحة الأسعار."
          },
          {
            "q": "هل أحتاج إلى حساب Cindy؟",
            "a": "لا. يشغّل Skip Sign-In وكلاء محليين دون حساب، لكن الميزات المعتمدة على الخادم، مثل خدمة النماذج والمزامنة السحابية، لا تتوفر في هذه الحالة."
          },
          {
            "q": "هل يستخدم اشتراكي في Claude أو ChatGPT؟",
            "a": "نعم بحسب الأسئلة الشائعة: يواصل Claude Code استخدام تسجيل دخول Claude الحالي، ويمكن لـ Codex تسجيل الدخول بحساب Codex المحلي. وتسري حدود المزوّد وفوترته."
          },
          {
            "q": "ما أطر الوكلاء المضمّنة؟",
            "a": "يضم Claude Code وCodex وPi؛ ويضيف الموقع Antigravity CLI وDeepSeek Harness كإضافات."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": [
          "يناسب Cindy من يريد تطبيقاً واحداً لـ Claude Code وCodex وPi على سطح المكتب والهاتف، ولا يمانع تجربة النماذج المحلية أثناء كونها تجريبية.",
          "التحفظات: الاتصال بالنماذج المحلية تجريبي، وترسل النسخ الرسمية إحصاءات استخدام ما لم تُوقفها، والواجهة الخلفية ليست في المستودع."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[README](https://github.com/makecindy/cindy#readme) — الميزات والنماذج والنسخ.",
          "[الموقع](https://cindy.app/) — المنصات وفئات الأسعار وملاحظة تجريبية النماذج المحلية.",
          "[سياسة الخصوصية](https://cindy.app/privacy/index.html) — البيانات المجموعة والقياس عن بُعد والشركة.",
          "[ملاحظات الخصوصية والقياس](https://github.com/makecindy/cindy/blob/main/docs/privacy-and-telemetry.md) — الإحصاءات والنبضة.",
          "[Releases](https://github.com/makecindy/cindy/releases) — الإصدار 0.1.218 وملفات التثبيت.",
          "[الأسئلة الشائعة](https://github.com/makecindy/cindy/blob/main/docs/faq.md): الأطر المضمّنة والـ Workers وقنوات المحادثة والمزوّدون.",
          "[دليل Linux](https://github.com/makecindy/cindy/blob/main/docs/linux.md): التثبيت وسلسلة المفاتيح."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة QwenPaw](/ar/power-local-llm/qwenpaw-review) — وكيل شخصي بذاكرة وقنوات دردشة.",
          "[مراجعة Ollama](/ar/power-local-llm/ollama-review) — بيئة تشغيل يستطيع Cindy استخدامها.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — مزيد من أدوات الذكاء الاصطناعي المحلي."
        ]
      }
    }
  },
  "ko": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/cindy-review-hero-ko.webp",
    "title": "Cindy 리뷰: 작업 중간에 Claude Code에서 Codex로 전환",
    "seoTitle": "Cindy 리뷰: Claude Code와 Codex 중간 전환",
    "intro": "Cindy는 XD Entertainment가 만든 오픈소스 AI 에이전트로, 컴퓨터에서 실행되고 휴대폰에서 작업을 이어갈 수 있습니다. Claude Code, Codex, Pi 에이전트 하니스를 함께 제공하며 Ollama, llama.cpp, LM Studio로 로컬 모델도 쓸 수 있습니다. 설치, 로컬 모델, 데이터 처리, 대안을 정리했습니다.",
    "metaDescription": "개발사에 따르면 Cindy는 작업 중간에 Claude Code에서 Codex나 Pi로 넘길 수 있습니다. 무료 Apache-2.0 클라이언트, 로컬 모델은 베타입니다.",
    "twitterDescription": "Cindy 리뷰: Claude Code, Codex, Pi를 작업 중간에 바꾸는 무료 오픈소스 클라이언트, 로컬 모델은 베타.",
    "audience": "여러 코딩 하니스와 여러 기기를 앱 하나로 다루고 싶으며, 베타 상태의 로컬 모델도 시험해 볼 분.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "cindy review",
    "targetKeywords": [
      "cindy 리뷰",
      "cindy ai 에이전트",
      "cindy ollama",
      "cindy 로컬 모델",
      "오픈소스 ai 에이전트 데스크톱"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**README에 따르면 Cindy는 작업 도중에 Claude Code에서 Codex나 Pi로 넘길 수 있고, 다음 하니스는 지금까지의 작업 내용을 인계받아 이어갑니다.** Apache-2.0 에이전트 앱으로 내 컴퓨터에서 실행되며, 클라이언트는 무료이고 로컬 모델 연결은 베타입니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "Cindy를 써볼 이유는?",
        "answer": "README에 따르면 진행 중인 작업을 처음부터 다시 하지 않고 Claude Code, Codex, Pi 사이에서 전환할 수 있습니다. 로컬 모델도 쓸 수 있으며 웹사이트는 이를 베타로 표시합니다.",
        "bullets": [
          "macOS, Windows, Linux용 무료 Apache-2.0 클라이언트이며 iOS·Android 보조 앱이 있습니다.",
          "Claude Code, Codex, Pi가 포함되어 있고 작업을 하나에서 다른 하니스로 넘길 수 있습니다.",
          "공식 빌드는 기본적으로 사용 통계를 보내며, 설정에서 끌 수 있습니다."
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "빠른 답",
        "anchor": "quick-answer"
      },
      {
        "label": "Cindy 받기",
        "anchor": "get-it"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "주요 기능",
        "anchor": "what-is"
      },
      {
        "label": "Cindy 설정 방법",
        "anchor": "setup"
      },
      {
        "label": "하드웨어 요구사항",
        "anchor": "hardware-requirements"
      },
      {
        "label": "모델과 로컬 설정",
        "anchor": "local-setup"
      },
      {
        "label": "사용 예시",
        "anchor": "usage-examples"
      },
      {
        "label": "자주 하는 실수",
        "anchor": "common-mistakes"
      },
      {
        "label": "개인정보와 한계",
        "anchor": "privacy"
      },
      {
        "label": "대안",
        "anchor": "vs-alternatives"
      },
      {
        "label": "자주 묻는 질문",
        "anchor": "faq"
      },
      {
        "label": "결론",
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
        "id": "key-takeaways",
        "title": "핵심 내용",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Cindy는 컴퓨터에서 Claude Code, Codex, Pi를 구동하고 휴대폰에서 작업을 이어가게 해 주는 오픈소스 AI 에이전트 앱입니다."
          },
          {
            "type": "plain-terms",
            "text": "컴퓨터에 설치하고 모델 출처(구독, API 키, 로컬 모델, Cindy 서비스)를 고른 뒤 작업을 맡기면 됩니다. 채팅 앱에서도 맡길 수 있습니다."
          }
        ],
        "items": [
          "인계: 작업을 한 하니스에서 다른 하니스로 옮길 수 있고, 다음 하니스는 지금까지 작업의 인계 내용을 받습니다.",
          "휴대폰: iOS·Android 앱에서 작업을 이어가고 컴퓨터로 연결되는 내장 원격 데스크톱을 쓸 수 있습니다.",
          "코드 너머: 브라우저·데스크톱 제어, Office 파일, 자동화, Slack·Telegram·WeChat 같은 채팅 채널을 지원합니다.",
          "버전 0.1.218은 2026년 12월 31일에 출시되었고, 베타 빌드는 거의 매일 이어집니다.",
          "기억, Skills, SkillHub 플러그인, MCP로 기능을 확장합니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum은 Cindy를 직접 테스트하지 않았습니다. 이 리뷰는 웹사이트, 저장소, 문서, 개인정보 처리방침을 바탕으로 합니다."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cindy 받기",
        "content": [
          "**Cindy 다운로드 페이지에서 내 운영체제용 설치 파일을 받고, Skip Sign-In을 선택하면 Cindy 계정 없이 쓸 수 있습니다.**"
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "링크": "[cindy.app](https://cindy.app/)"
          },
          {
            "항목": "다운로드 페이지",
            "링크": "[cindy.app/download](https://cindy.app/download)"
          },
          {
            "항목": "소스 코드",
            "링크": "[GitHub의 Cindy](https://github.com/makecindy/cindy)"
          },
          {
            "항목": "문서",
            "링크": "[Cindy 문서](https://cindy.app/docs/en/)"
          },
          {
            "항목": "개인정보 처리방침",
            "링크": "[Cindy 개인정보 처리방침](https://cindy.app/privacy/index.html)"
          }
        ],
        "note": "다운로드 페이지에는 macOS 13 이상(Apple silicon과 Intel), Windows 10 이상(x64), Linux(x64와 ARM64)가 표시됩니다. 0.1.218 릴리스에는 `.dmg`, `.exe`, `.deb` 파일이 들어 있습니다. iOS 클라이언트는 TestFlight로, Android 클라이언트는 APK로 제공됩니다. Global 에디션과 China 에디션이 있으며 계정은 서로 별개입니다."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "항목",
          "Cindy"
        ],
        "rows": [
          {
            "항목": "버전",
            "Cindy": "0.1.218"
          },
          {
            "항목": "최근 업데이트",
            "Cindy": "2027년 1월 1일"
          },
          {
            "항목": "라이선스",
            "Cindy": "Apache-2.0"
          },
          {
            "항목": "플랫폼",
            "Cindy": "Windows, macOS, Linux (iOS·Android는 보조 앱)"
          },
          {
            "항목": "로컬 모델",
            "Cindy": "Ollama, llama.cpp, LM Studio (베타)"
          },
          {
            "항목": "가격",
            "Cindy": "클라이언트 무료, 모델 서비스는 유료"
          },
          {
            "항목": "회사",
            "Cindy": "XD Entertainment Pte. Ltd. (싱가포르)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Cindy가 하는 일",
        "content": [
          "**Cindy는 코딩용·범용 에이전트를 컴퓨터에서 실행하고, 작업을 휴대폰에서도 열어 볼 수 있게 합니다.** Claude Code, Codex, Pi 하니스를 함께 제공하며 ACP 플러그인으로 엔진을 더할 수 있습니다.",
          "리드 에이전트가 작업을 병렬 Worker에 나누고, 필요하면 Git worktree를 분리하며, GitHub와 GitLab의 풀 리퀘스트를 추적합니다. 데스크톱 앱과 브라우저 조작, Office 파일 생성, 예약 자동화도 가능합니다.",
          "작업은 WeChat, Feishu/Lark, DingTalk, WeCom, Slack, Telegram, Discord에서 받을 수 있습니다."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Cindy 설정 방법",
        "content": [
          "**다음 단계는 다운로드 페이지, README, 문서를 따른 것입니다.**"
        ],
        "numberedItems": [
          "[cindy.app/download](https://cindy.app/download)에서 내 운영체제용 설치 파일을 받습니다.",
          "Cindy를 열고 로그인하거나, Skip Sign-In을 선택해 계정 없이 로컬 에이전트를 실행합니다.",
          "로컬 모델을 쓰려면 Ollama나 llama.cpp를 설정하거나, LM Studio를 실행해 모델을 불러옵니다.",
          "`Settings > Model Providers`를 열어 감지된 서비스를 선택하거나, 엔드포인트와 모델 ID로 직접 연결을 추가합니다.",
          "작업을 만들고 하니스와 모델을 고른 뒤 할 일을 설명합니다."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "하드웨어 요구사항",
        "content": [
          "**프로젝트가 밝힌 시스템 요구사항입니다.**"
        ],
        "items": [
          "**Mac:** macOS 13 이상, Apple silicon 또는 Intel.",
          "**Windows:** Windows 10 이상, x64.",
          "**Linux:** x64 또는 ARM64. Ubuntu 22.04와 24.04는 공식 `.deb` 패키지를 사용합니다.",
          "**로컬 모델:** 웹사이트에 따르면 결과는 모델, 하드웨어, 런타임에 따라 달라집니다."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "모델과 로컬 설정",
        "content": [
          "**먼저 로컬 서비스를 시작해 모델을 불러온 뒤, `Settings > Model Providers`에서 감지된 서비스를 고르거나 엔드포인트와 모델 ID로 사용자 지정 연결을 추가합니다.**"
        ],
        "columns": [
          "모델 출처",
          "자료의 설명"
        ],
        "rows": [
          {
            "모델 출처": "로컬 모델",
            "자료의 설명": "Ollama, llama.cpp, LM Studio. 베타로 표시"
          },
          {
            "모델 출처": "구독",
            "자료의 설명": "이미 쓰는 Claude와 ChatGPT/Codex 요금제"
          },
          {
            "모델 출처": "내 API 키",
            "자료의 설명": "제공업체의 요금과 한도가 그대로 적용"
          },
          {
            "모델 출처": "Cindy 모델 서비스",
            "자료의 설명": "크레딧으로 결제하는 관리형 모델"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "사용 예시",
        "items": [
          "**작업 중 엔진 바꾸기.** Claude Code로 시작한 뒤 Codex나 Pi로 넘기면 다음 하니스가 작업 내용을 인계받습니다.",
          "**병렬 코딩.** 리드 에이전트가 일을 여러 Worker에 나누고 결과를 독립 검토자에게 보냅니다.",
          "**풀 리퀘스트 관리.** GitHub나 GitLab에서 실패한 검사를 고치고 리뷰 의견을 백그라운드에서 처리할 수 있습니다.",
          "**채팅으로 맡기기.** Slack, Telegram, Discord에서 작업을 보내면 내 컴퓨터에서 실행되고 결과가 같은 대화로 돌아옵니다."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "자주 하는 실수",
        "items": [
          "**Worker마다 별도 사본이 있다고 여기기.** 로컬 Worker는 기본적으로 리드 작업의 디렉터리를 함께 씁니다. 분리하려면 Worker별 Git worktree를 요청하세요([FAQ](https://github.com/makecindy/cindy/blob/main/docs/faq.md)).",
          "**PATH에 있는 CLI를 쓴다고 생각하기.** Cindy는 자체 번들된 Claude Code, Codex, Pi를 실행하며 기존 설정은 읽어 옵니다([FAQ](https://github.com/makecindy/cindy/blob/main/docs/faq.md)).",
          "**사용자 지정 릴레이 누락.** 환경 변수로 지정한 엔드포인트는 자동으로 가져오지 않으므로 `Settings → Providers`에서 가져오세요([FAQ](https://github.com/makecindy/cindy/blob/main/docs/faq.md)).",
          "**Arch 계열 Linux의 키링 잠김.** `gnome-keyring` 설치만으로는 잠금이 풀리지 않습니다([Linux 가이드](https://github.com/makecindy/cindy/blob/main/docs/linux.md))."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보와 한계",
        "content": [
          "**Cindy는 로컬 우선을 내세우지만, 정책에 따르면 모델 제공업체, 클라우드 동기화, 원격 기기, 플러그인을 통해 데이터가 기기 밖으로 나갈 수 있습니다.**"
        ],
        "items": [
          "개인정보 처리방침에 따르면 대화 기록, 에이전트 기록, 작업 디렉터리 파일, API 키는 일반적으로 기기에 저장됩니다.",
          "대화 내용과 파일은 기능에 따라 모델 제공업체, XD AI Gateway 또는 선택한 다른 서비스로 전송됩니다.",
          "공식 빌드에는 TapDB 사용 통계(기기 식별자, OS·앱 버전, 사용 횟수)가 포함됩니다. 문서에 따르면 기본값은 켜짐이며 `Settings > About`에서 끌 수 있고, 로컬 모드(Skip Sign-In)는 TapDB에 보고하지 않습니다.",
          "로그인한 상태에서는 Cloud sync를 끄지 않는 한 컴패니언의 대화, 기억, 스킬이 Cindy 서버에 동기화되며, 문서에 따르면 계정 ID·플랫폼·버전을 보내는 클라우드 하트비트는 사용 통계 스위치와 별개입니다.",
          "저장소에는 데스크톱과 모바일 클라이언트만 있고 백엔드 서비스는 포함되지 않습니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Cindy와 대안 비교",
        "content": [
          "아래 도구도 직접 운영하는 에이전트입니다."
        ],
        "columns": [
          "도구",
          "이럴 때 선택",
          "가격"
        ],
        "rows": [
          {
            "도구": "Cindy",
            "이럴 때 선택": "여러 코딩 하니스와 휴대폰 접근을 앱 하나로 쓰고 싶을 때",
            "가격": "클라이언트 무료"
          },
          {
            "도구": "[Hermes Agent](/ko/power-local-llm/hermes-agent-review)",
            "이럴 때 선택": "스스로 개선되고 영구 기억을 가진 에이전트를 원할 때",
            "가격": "무료"
          },
          {
            "도구": "[QwenPaw](/ko/power-local-llm/qwenpaw-review)",
            "이럴 때 선택": "내장 기억과 다양한 채팅 채널을 원할 때",
            "가격": "무료"
          },
          {
            "도구": "[Skales](/ko/power-local-llm/skales-review)",
            "이럴 때 선택": "작업, 파일, 코드를 다루는 데스크톱 에이전트를 원할 때",
            "가격": "무료"
          },
          {
            "도구": "[Orca](/ko/power-local-llm/orca-review)",
            "이럴 때 선택": "분리된 worktree에서 코딩 에이전트를 병렬로 돌리고 싶을 때",
            "가격": "무료"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Cindy는 무료인가요?",
            "a": "클라이언트는 Apache-2.0으로 무료입니다. 모델 사용료는 제공업체가 청구하며, Cindy의 자체 모델 서비스를 쓰면 크레딧으로 결제합니다. 요금제는 가격 페이지에 있습니다."
          },
          {
            "q": "Cindy 계정이 필요한가요?",
            "a": "아니요. Skip Sign-In으로 계정 없이 로컬 에이전트를 쓸 수 있지만, 모델 서비스와 클라우드 동기화 같은 서버 기반 기능은 쓸 수 없습니다."
          },
          {
            "q": "이미 쓰는 Claude나 ChatGPT 요금제를 쓸 수 있나요?",
            "a": "FAQ에 따르면 가능합니다. Claude Code는 기존 Claude 로그인을 계속 쓰고, Codex는 로컬 Codex 계정으로 로그인할 수 있습니다. 제공업체의 한도와 요금은 그대로 적용됩니다."
          },
          {
            "q": "어떤 에이전트 하니스가 포함되나요?",
            "a": "Claude Code, Codex, Pi가 포함되며, 웹사이트에 따르면 Antigravity CLI와 DeepSeek Harness는 플러그인으로 추가할 수 있습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": [
          "Cindy는 데스크톱과 휴대폰에서 Claude Code, Codex, Pi를 앱 하나로 쓰고 싶고, 베타인 로컬 모델도 시험해 볼 분에게 맞습니다.",
          "유의할 점: 로컬 모델 연결은 베타이고, 공식 빌드는 끄지 않으면 사용 통계를 보내며, 백엔드는 저장소에 없습니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[README](https://github.com/makecindy/cindy#readme) — 기능, 모델, 에디션.",
          "[웹사이트](https://cindy.app/) — 플랫폼, 요금 단계, 로컬 모델 베타 안내.",
          "[개인정보 처리방침](https://cindy.app/privacy/index.html) — 수집 데이터, 텔레메트리, 운영 회사.",
          "[개인정보 및 텔레메트리 문서](https://github.com/makecindy/cindy/blob/main/docs/privacy-and-telemetry.md) — 통계와 하트비트.",
          "[Releases](https://github.com/makecindy/cindy/releases) — 버전 0.1.218과 설치 파일.",
          "[FAQ](https://github.com/makecindy/cindy/blob/main/docs/faq.md): 번들 하니스, Worker, 채팅 채널, 제공업체.",
          "[Linux 가이드](https://github.com/makecindy/cindy/blob/main/docs/linux.md): 설치와 키링."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[QwenPaw 리뷰](/ko/power-local-llm/qwenpaw-review) — 기억과 채팅 채널을 갖춘 개인 에이전트.",
          "[Ollama 리뷰](/ko/power-local-llm/ollama-review) — Cindy가 쓸 수 있는 런타임.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  }
}
