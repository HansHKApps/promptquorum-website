// ZeroClaw Review: open-source personal AI agent runtime in a Rust binary, local models via Ollama, LM Studio, llama.cpp or vLLM
// Slug: zeroclaw-review
// Facts read 2026-12-23 from the zeroclaw-labs/zeroclaw README, docs.zeroclaw.com, zeroclaw.com, release notes v0.9.1 and the GitHub API. Not hands-on tested, no network capture.
// Stale-project warning is OFF (latest push 2026-12-23; latest release v0.9.1 on 2026-12-13).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/zeroclaw-review-hero-en.webp",
    "title": "ZeroClaw Review: Personal AI Agent Runtime with Local Model Support",
    "seoTitle": "ZeroClaw Review: Rust AI Agent Runtime for Ollama",
    "intro": "ZeroClaw is an open-source personal AI agent runtime written in Rust and shipped as a single binary. It answers you across 30+ chat channels, acts through shell, browser and HTTP tools behind approvals and sandboxes, and can use local models through Ollama, LM Studio, llama.cpp or vLLM. This review covers installation, local models, data handling and alternatives.",
    "metaDescription": "ZeroClaw is a personal AI agent runtime (MIT or Apache-2.0) in one Rust binary: 30+ chat channels, tool approvals and local models via Ollama.",
    "twitterDescription": "ZeroClaw review: an open-source personal AI agent runtime in one Rust binary with 30+ chat channels and local models via Ollama. Sources checked, not hands-on tested.",
    "audience": "People comfortable with a self-hosted agent who want one assistant across many chat apps, with approvals before risky shell and file actions, and who accept a pre-1.0 project.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "zeroclaw review",
    "targetKeywords": [
      "zeroclaw review",
      "zeroclaw ai agent",
      "zeroclaw ollama",
      "zeroclaw rust agent",
      "self-hosted ai agent rust"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**ZeroClaw is a personal AI agent runtime, licensed MIT or Apache-2.0 according to its README, that ships as one Rust binary and can use local models through Ollama, LM Studio, llama.cpp or vLLM, but it is a pre-1.0 project that changes quickly.** The software is free; model usage is billed by the provider you pick, or costs only your own hardware with a local model. This review is based on the repository, documentation and website, not on hands-on testing.",
    "quickAnswerTop": {
      "en": {
        "question": "Does ZeroClaw work with local models?",
        "answer": "Yes, per the documentation. The provider catalog lists Ollama with no API key, the docs name first-class slots for LM Studio, llama.cpp, vLLM and SGLang, and the website lists the same local servers.",
        "bullets": [
          "Free runtime: install script, Homebrew, Docker or desktop bundles for macOS, Windows and Linux.",
          "Default autonomy is supervised: the docs say medium-risk actions ask for approval and high-risk ones are blocked.",
          "Version 0.9.1 is pre-1.0, and its release notes list breaking changes to read before upgrading."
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
        "label": "Get ZeroClaw",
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
        "label": "Models and Local Setup",
        "anchor": "local-setup"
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
            "text": "ZeroClaw is a self-hosted, open-source personal AI agent runtime in one Rust binary, with chat channels, a web dashboard, approval-gated tools and sandboxes."
          },
          {
            "type": "plain-terms",
            "text": "You install one program on a Mac, Windows or Linux machine, a Raspberry Pi or in Docker, run the quickstart to pick a model provider and then talk to the agent from a terminal, the dashboard or chat apps."
          }
        ],
        "items": [
          "Install: a one-line script, Homebrew, Docker or desktop bundles; `zeroclaw quickstart` writes a working config.",
          "Models: Ollama, LM Studio, llama.cpp, vLLM and cloud providers; the README names about 20 providers besides Anthropic, OpenAI and Ollama, the website counts 70+.",
          "Channels: 30+ per the README, including Telegram, Discord, Matrix, email, voice and webhooks, plus a web dashboard and ACP for editors.",
          "Tools: shell, browser, HTTP, hardware and MCP servers, with approvals, workspace limits and optional tool receipts.",
          "The latest release is v0.9.1 from 13 December 2026; the repository still received commits on 23 December 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get ZeroClaw",
        "content": [
          "**Install ZeroClaw with the script, Homebrew or Docker, or download a desktop bundle from the Releases page, then run the quickstart to pick a model provider.**"
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Website",
            "Link": "[zeroclaw.com](https://www.zeroclaw.com)"
          },
          {
            "Item": "Documentation",
            "Link": "[ZeroClaw documentation](https://docs.zeroclaw.com/master/en/introduction.html)"
          },
          {
            "Item": "Source code",
            "Link": "[ZeroClaw on GitHub](https://github.com/zeroclaw-labs/zeroclaw)"
          },
          {
            "Item": "Releases",
            "Link": "[ZeroClaw releases](https://github.com/zeroclaw-labs/zeroclaw/releases)"
          },
          {
            "Item": "Quickstart",
            "Link": "[ZeroClaw quickstart](https://docs.zeroclaw.com/master/en/getting-started/quickstart.html)"
          }
        ],
        "note": "The README lists an install script for Unix (`curl ... | sh`, then `zeroclaw quickstart`) and a prebuilt PowerShell path for Windows; the macOS guide adds Homebrew (`brew install zeroclaw`) and the Windows guide a Docker image (`ghcr.io/zeroclaw-labs/zeroclaw:latest`). Release v0.9.1 also lists desktop bundles (`ZeroClaw.dmg`, `ZeroClaw-windows-x64-setup.exe`, `ZeroClaw-windows-x64.msi`, `ZeroClaw-linux-x86_64.AppImage`, `ZeroClaw-linux-amd64.deb`); the docs describe the desktop app as a thin shell over a local gateway. PromptQuorum did not check code signing or run the installers. No fixed hardware minimum was found; the website says it runs on hardware as small as a Raspberry Pi."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "ZeroClaw"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "ZeroClaw": "v0.9.1"
          },
          {
            "Attribute": "Last updated",
            "ZeroClaw": "23 December 2026"
          },
          {
            "Attribute": "Licence",
            "ZeroClaw": "MIT OR Apache-2.0"
          },
          {
            "Attribute": "Platform",
            "ZeroClaw": "macOS, Windows, Linux, Docker, Raspberry Pi"
          },
          {
            "Attribute": "Local models",
            "ZeroClaw": "Ollama, LM Studio, llama.cpp, vLLM"
          },
          {
            "Attribute": "Price",
            "ZeroClaw": "Free (model usage billed by your provider)"
          },
          {
            "Attribute": "Company",
            "ZeroClaw": "ZeroClaw Labs; no address found"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "What ZeroClaw Does",
        "content": [
          "**ZeroClaw is an agent runtime: a single Rust binary, configured with one TOML file, that talks to model providers, reaches you through chat channels and acts through tools.** The README says everything runs on your machine, with your keys, in your workspace.",
          "It lists 30+ channels (Discord, Telegram, Matrix, email, voice, webhooks and a CLI), an HTTP and WebSocket gateway with a web dashboard for chat, memory browsing, config editing, cron management and tool inspection, and the Agent Client Protocol for editors. Hardware peripherals (GPIO, I2C, SPI and USB on Raspberry Pi, STM32, Arduino and ESP32) and event-triggered Standard Operating Procedures are also listed.",
          "The README names github.com/zeroclaw-labs/zeroclaw as the only official repository and says other repositories claiming the name are not affiliated; this review covers that project only."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Models and Local Setup",
        "content": [
          "**Run `zeroclaw quickstart`, pick a provider and write a working config; Ollama needs no API key, and LM Studio, llama.cpp, vLLM and SGLang have first-class local-server slots.**"
        ],
        "columns": [
          "Provider",
          "What the sources say"
        ],
        "rows": [
          {
            "Provider": "Ollama",
            "What the sources say": "Native Ollama chat API, no API key (docs provider catalog)"
          },
          {
            "Provider": "LM Studio, llama.cpp, vLLM, SGLang",
            "What the sources say": "First-class local-server slots with sensible defaults (docs)"
          },
          {
            "Provider": "Cloud providers",
            "What the sources say": "Anthropic, OpenAI and others; OpenAI Codex sign-in and Claude setup-token login are documented"
          },
          {
            "Provider": "Routing",
            "What the sources say": "Fallback chains and routing between providers (README)"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Limits",
        "content": [
          "**The project docs say there is no telemetry, no cloud tenancy and no licence server, and that your keys and conversation history stay on your machine; PromptQuorum did not verify these claims or inspect network traffic.** Prompts still go to whichever model provider you connect."
        ],
        "items": [
          "With Ollama, LM Studio, llama.cpp or vLLM, inference can stay on your own machine; with a cloud provider, prompts go to that provider, and chat-channel messages pass through the service you connect, such as Telegram or Discord.",
          "The docs describe default autonomy as `supervised`: low-risk tools run, medium-risk ones ask for approval and high-risk ones are blocked. They also describe workspace boundaries, command policy, OS-level sandboxes and optional cryptographic tool receipts; YOLO mode skips the safety gates and is documented for trusted dev machines.",
          "The v0.9.1 release notes link a security advisory for a shell path check that the release says it fixes; an agent with shell access is a privileged process, so read the release notes before upgrading.",
          "PromptQuorum found no privacy policy, terms, imprint or about page on zeroclaw.com, and the repository names ZeroClaw Labs without an address or country."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "ZeroClaw vs. Alternatives",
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
            "Tool": "ZeroClaw",
            "Pick it when": "You want one Rust binary with many chat channels, approval gates and OS sandboxes",
            "Price": "Free"
          },
          {
            "Tool": "[Moltis](/power-local-llm/moltis-review)",
            "Pick it when": "You want one Rust binary with voice, memory, sandboxed commands and chat channels",
            "Price": "Free"
          },
          {
            "Tool": "[Hermes Agent](/power-local-llm/hermes-agent-review)",
            "Pick it when": "You want a self-improving agent with persistent memory",
            "Price": "Free"
          },
          {
            "Tool": "[PicoClaw](/power-local-llm/picoclaw-review)",
            "Pick it when": "You want a small Go agent for low-cost boards and old phones",
            "Price": "Free"
          },
          {
            "Tool": "[QwenPaw](/power-local-llm/qwenpaw-review)",
            "Pick it when": "You want long-term memory, skills and a desktop app",
            "Price": "Free"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is ZeroClaw free?",
            "a": "The software is open source under MIT or Apache 2.0, your choice, and free to run. Model usage is billed by the provider you connect; a local model costs only your own hardware and power."
          },
          {
            "q": "Does it have a desktop app?",
            "a": "Release v0.9.1 lists desktop bundles for macOS, Windows and Linux. The docs describe the app as a shell over a local gateway that reuses or starts the ZeroClaw daemon, with first-time setup in the web Quickstart."
          },
          {
            "q": "Can it run without approvals?",
            "a": "Yes. The docs describe YOLO mode, which skips the safety gates, as opt-in and meant for trusted dev machines; the default is supervised."
          },
          {
            "q": "Is ZeroClaw stable?",
            "a": "It is pre-1.0. The v0.9.1 notes list breaking changes: a removed provider and tool, two channels moved to plugins and a certificate ledger upgrade. Expect change and try it on a non-critical setup first."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "ZeroClaw suits people comfortable with a self-hosted agent who want one assistant across many chat apps, with approvals before risky shell and file actions, on Ollama, LM Studio, llama.cpp, vLLM or cloud models.",
          "The reservations: it is pre-1.0 and its release notes list breaking changes, an agent with shell access is a privileged process that needs careful permissions, PromptQuorum found no privacy policy or company details on zeroclaw.com, and it did not test the software."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[README](https://github.com/zeroclaw-labs/zeroclaw#readme) — features, install commands, licence.",
          "[Documentation](https://docs.zeroclaw.com/master/en/introduction.html) — providers, security, setup.",
          "[Website](https://www.zeroclaw.com) — positioning, providers, channels.",
          "[Releases](https://github.com/zeroclaw-labs/zeroclaw/releases) — version v0.9.1, release notes and installer files."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Hermes Agent Review](/power-local-llm/hermes-agent-review) — a self-improving agent with persistent memory.",
          "[Ollama Review](/power-local-llm/ollama-review) — a runtime ZeroClaw can use.",
          "[Local AI App Directory](/directory) — more local AI tools."
        ]
      }
    }
  },
  de: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/zeroclaw-review-hero-de.webp",
    "title": "ZeroClaw Test: Persönliche KI-Agent-Laufzeit mit Unterstützung für lokale Modelle",
    "seoTitle": "ZeroClaw Test: KI-Agent-Laufzeit in Rust mit Ollama",
    "intro": "ZeroClaw ist eine quelloffene, persönliche KI-Agent-Laufzeit in Rust, die als einzelne Binärdatei kommt. Sie antwortet Ihnen über mehr als 30 Chat-Kanäle, handelt über Shell-, Browser- und HTTP-Werkzeuge hinter Freigaben und Sandboxes und kann lokale Modelle über Ollama, LM Studio, llama.cpp oder vLLM nutzen. Dieser Test zeigt Installation, lokale Modelle, Datenverarbeitung und Alternativen.",
    "metaDescription": "ZeroClaw: persönliche KI-Agent-Laufzeit (MIT oder Apache-2.0) in einer Rust-Datei: über 30 Chat-Kanäle, Tool-Freigaben und lokale Modelle via Ollama.",
    "twitterDescription": "ZeroClaw im Test: quelloffene persönliche KI-Agent-Laufzeit in einer Rust-Binärdatei mit über 30 Chat-Kanälen und lokalen Modellen via Ollama. Quellen geprüft, nicht selbst getestet.",
    "audience": "Menschen, die einen selbst gehosteten Agenten betreiben können und einen Assistenten über viele Chat-Apps wollen, mit Freigaben vor riskanten Shell- und Dateiaktionen, und die ein Projekt vor Version 1.0 akzeptieren.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "zeroclaw review",
    "targetKeywords": [
      "zeroclaw test",
      "zeroclaw ki agent",
      "zeroclaw ollama",
      "zeroclaw rust agent",
      "selbst gehosteter ki agent rust"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**ZeroClaw ist eine persönliche KI-Agent-Laufzeit laut README unter MIT- oder Apache-2.0-Lizenz, die als eine Rust-Binärdatei kommt und lokale Modelle über Ollama, LM Studio, llama.cpp oder vLLM nutzen kann, doch es ist ein Projekt vor Version 1.0, das sich schnell ändert.** Die Software ist kostenlos; die Modellnutzung rechnet der gewählte Anbieter ab, bei einem lokalen Modell fallen nur Kosten für die eigene Hardware an. Dieser Test stützt sich auf Repository, Dokumentation und Website, nicht auf eigene Praxistests.",
    "quickAnswerTop": {
      "de": {
        "question": "Funktioniert ZeroClaw mit lokalen Modellen?",
        "answer": "Ja, laut Dokumentation. Der Anbieterkatalog nennt Ollama ohne API-Schlüssel, die Doku beschreibt eigene Slots für LM Studio, llama.cpp, vLLM und SGLang, und die Website nennt dieselben lokalen Server.",
        "bullets": [
          "Kostenlose Laufzeit: Installationsskript, Homebrew, Docker oder Desktop-Pakete für macOS, Windows und Linux.",
          "Die Standard-Autonomie ist „supervised“: Laut Doku fragen Aktionen mit mittlerem Risiko nach Freigabe, solche mit hohem Risiko werden blockiert.",
          "Version 0.9.1 liegt vor 1.0; die Release-Notes nennen Breaking Changes, die vor dem Update zu lesen sind."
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
        "label": "ZeroClaw holen",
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
        "label": "Modelle und lokale Einrichtung",
        "anchor": "local-setup"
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
            "text": "ZeroClaw ist eine selbst gehostete, quelloffene persönliche KI-Agent-Laufzeit in einer Rust-Binärdatei, mit Chat-Kanälen, Web-Dashboard, freigabepflichtigen Werkzeugen und Sandboxes."
          },
          {
            "type": "plain-terms",
            "text": "Sie installieren ein Programm auf einem Mac-, Windows- oder Linux-Rechner, einem Raspberry Pi oder in Docker, wählen im Quickstart einen Modellanbieter und sprechen dann über Terminal, Dashboard oder Chat-Apps mit dem Agenten."
          }
        ],
        "items": [
          "Installation: Einzeiler-Skript, Homebrew, Docker oder Desktop-Pakete; `zeroclaw quickstart` schreibt eine funktionierende Konfiguration.",
          "Modelle: Ollama, LM Studio, llama.cpp, vLLM und Cloud-Anbieter; das README nennt neben Anthropic, OpenAI und Ollama etwa 20 weitere Anbieter, die Website zählt über 70.",
          "Kanäle: laut README über 30, darunter Telegram, Discord, Matrix, E-Mail, Sprache und Webhooks, dazu ein Web-Dashboard und ACP für Editoren.",
          "Werkzeuge: Shell, Browser, HTTP, Hardware und MCP-Server, mit Freigaben, Workspace-Grenzen und optionalen Tool-Receipts.",
          "Das jüngste Release ist v0.9.1 vom 13. Dezember 2026; im Repository gab es am 23. Dezember 2026 weiter Commits."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "ZeroClaw herunterladen",
        "content": [
          "**Installieren Sie ZeroClaw per Skript, Homebrew oder Docker oder laden Sie ein Desktop-Paket von der Releases-Seite und starten Sie dann den Quickstart, um einen Modellanbieter zu wählen.**"
        ],
        "columns": [
          "Angebot",
          "Link"
        ],
        "rows": [
          {
            "Angebot": "Website",
            "Link": "[zeroclaw.com](https://www.zeroclaw.com)"
          },
          {
            "Angebot": "Dokumentation",
            "Link": "[ZeroClaw-Dokumentation](https://docs.zeroclaw.com/master/en/introduction.html)"
          },
          {
            "Angebot": "Quellcode",
            "Link": "[ZeroClaw auf GitHub](https://github.com/zeroclaw-labs/zeroclaw)"
          },
          {
            "Angebot": "Releases",
            "Link": "[ZeroClaw-Releases](https://github.com/zeroclaw-labs/zeroclaw/releases)"
          },
          {
            "Angebot": "Schnellstart",
            "Link": "[ZeroClaw-Quickstart](https://docs.zeroclaw.com/master/en/getting-started/quickstart.html)"
          }
        ],
        "note": "Das README nennt ein Installationsskript für Unix (`curl ... | sh`, danach `zeroclaw quickstart`) und einen vorkompilierten PowerShell-Weg für Windows; die macOS-Anleitung ergänzt Homebrew (`brew install zeroclaw`), die Windows-Anleitung ein Docker-Image (`ghcr.io/zeroclaw-labs/zeroclaw:latest`). Release v0.9.1 listet außerdem Desktop-Pakete (`ZeroClaw.dmg`, `ZeroClaw-windows-x64-setup.exe`, `ZeroClaw-windows-x64.msi`, `ZeroClaw-linux-x86_64.AppImage`, `ZeroClaw-linux-amd64.deb`); laut Doku ist die Desktop-App eine dünne Hülle um ein lokales Gateway. PromptQuorum hat weder die Code-Signatur geprüft noch die Installer ausgeführt. Eine feste Hardware-Mindestanforderung wurde nicht gefunden; laut Website läuft es auch auf Hardware so klein wie ein Raspberry Pi."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "ZeroClaw"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "ZeroClaw": "v0.9.1"
          },
          {
            "Merkmal": "Letztes Update",
            "ZeroClaw": "23. Dezember 2026"
          },
          {
            "Merkmal": "Lizenz",
            "ZeroClaw": "MIT OR Apache-2.0"
          },
          {
            "Merkmal": "Plattform",
            "ZeroClaw": "macOS, Windows, Linux, Docker, Raspberry Pi"
          },
          {
            "Merkmal": "Lokale Modelle",
            "ZeroClaw": "Ollama, LM Studio, llama.cpp, vLLM"
          },
          {
            "Merkmal": "Preis",
            "ZeroClaw": "Kostenlos (Modellnutzung beim Anbieter)"
          },
          {
            "Merkmal": "Firma",
            "ZeroClaw": "ZeroClaw Labs; keine Adresse gefunden"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Was ZeroClaw macht",
        "content": [
          "**ZeroClaw ist eine Agent-Laufzeit: eine einzelne Rust-Binärdatei, die mit einer TOML-Datei konfiguriert wird, mit Modellanbietern spricht, Sie über Chat-Kanäle erreicht und über Werkzeuge handelt.** Laut README läuft alles auf Ihrem Rechner, mit Ihren Schlüsseln, in Ihrem Workspace.",
          "Aufgeführt werden über 30 Kanäle (Discord, Telegram, Matrix, E-Mail, Sprache, Webhooks und eine CLI), ein HTTP- und WebSocket-Gateway mit Web-Dashboard für Chat, Gedächtnis-Ansicht, Konfiguration, Cron-Verwaltung und Werkzeug-Inspektion sowie das Agent Client Protocol für Editoren. Hardware-Peripherie (GPIO, I2C, SPI und USB auf Raspberry Pi, STM32, Arduino und ESP32) und ereignisgesteuerte Standard Operating Procedures stehen ebenfalls im README.",
          "Das README nennt github.com/zeroclaw-labs/zeroclaw als einziges offizielles Repository und sagt, andere Repositories mit diesem Namen stünden in keiner Verbindung zum Projekt; dieser Test behandelt nur dieses Projekt."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Modelle und lokale Einrichtung",
        "content": [
          "**Starten Sie `zeroclaw quickstart`, wählen Sie einen Anbieter und schreiben Sie eine funktionierende Konfiguration; Ollama braucht keinen API-Schlüssel, und LM Studio, llama.cpp, vLLM und SGLang haben eigene Slots für lokale Server.**"
        ],
        "columns": [
          "Anbieter",
          "Das sagen die Quellen"
        ],
        "rows": [
          {
            "Anbieter": "Ollama",
            "Das sagen die Quellen": "Native Ollama-Chat-API, kein API-Schlüssel (Anbieterkatalog der Doku)"
          },
          {
            "Anbieter": "LM Studio, llama.cpp, vLLM, SGLang",
            "Das sagen die Quellen": "Eigene Slots für lokale Server mit sinnvollen Voreinstellungen (Doku)"
          },
          {
            "Anbieter": "Cloud-Anbieter",
            "Das sagen die Quellen": "Anthropic, OpenAI und weitere; Anmeldung über OpenAI Codex und Claude-Setup-Token sind dokumentiert"
          },
          {
            "Anbieter": "Routing",
            "Das sagen die Quellen": "Fallback-Ketten und Routing zwischen Anbietern (README)"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und Grenzen",
        "content": [
          "**Laut Projektdoku gibt es keine Telemetrie, keine Cloud-Mandantenschaft und keinen Lizenzserver, und Ihre Schlüssel und Ihr Gesprächsverlauf bleiben auf Ihrem Rechner; PromptQuorum hat diese Angaben nicht überprüft und den Datenverkehr nicht untersucht.** Prompts gehen weiterhin an den Modellanbieter, den Sie anbinden."
        ],
        "items": [
          "Mit Ollama, LM Studio, llama.cpp oder vLLM kann die Inferenz auf Ihrem eigenen Rechner bleiben; bei einem Cloud-Anbieter gehen Prompts an diesen Anbieter, und Chat-Nachrichten laufen über den angebundenen Dienst wie Telegram oder Discord.",
          "Die Doku beschreibt als Standard-Autonomie „supervised“: Werkzeuge mit geringem Risiko laufen, solche mit mittlerem Risiko fragen nach Freigabe, solche mit hohem Risiko werden blockiert. Außerdem beschreibt sie Workspace-Grenzen, Befehlsrichtlinien, Sandboxes auf Betriebssystemebene und optionale kryptografische Tool-Receipts; der YOLO-Modus lässt die Sicherheitsschranken weg und ist für vertrauenswürdige Entwicklungsrechner dokumentiert.",
          "Die Release-Notes von v0.9.1 verlinken eine Sicherheitswarnung zu einer Shell-Pfadprüfung, die laut Release behoben wurde; ein Agent mit Shell-Zugriff ist ein privilegierter Prozess, lesen Sie daher die Release-Notes vor dem Update.",
          "PromptQuorum fand auf zeroclaw.com weder Datenschutzerklärung noch Nutzungsbedingungen, Impressum oder Über-uns-Seite, und das Repository nennt ZeroClaw Labs ohne Adresse oder Land."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "ZeroClaw im Vergleich mit Alternativen",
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
            "Werkzeug": "ZeroClaw",
            "Sinnvoll, wenn": "Sie wollen eine Rust-Binärdatei mit vielen Chat-Kanälen, Freigabeschranken und Sandboxes des Betriebssystems",
            "Preis": "Kostenlos"
          },
          {
            "Werkzeug": "[Moltis](/de/power-local-llm/moltis-review)",
            "Sinnvoll, wenn": "Sie wollen eine Rust-Binärdatei mit Sprache, Gedächtnis, Sandbox-Befehlen und Chat-Kanälen",
            "Preis": "Kostenlos"
          },
          {
            "Werkzeug": "[Hermes Agent](/de/power-local-llm/hermes-agent-review)",
            "Sinnvoll, wenn": "Sie wollen einen selbstverbessernden Agenten mit dauerhaftem Gedächtnis",
            "Preis": "Kostenlos"
          },
          {
            "Werkzeug": "[PicoClaw](/de/power-local-llm/picoclaw-review)",
            "Sinnvoll, wenn": "Sie wollen einen kleinen Go-Agenten für günstige Boards und alte Smartphones",
            "Preis": "Kostenlos"
          },
          {
            "Werkzeug": "[QwenPaw](/de/power-local-llm/qwenpaw-review)",
            "Sinnvoll, wenn": "Sie wollen Langzeitgedächtnis, Skills und eine Desktop-App",
            "Preis": "Kostenlos"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist ZeroClaw kostenlos?",
            "a": "Die Software ist quelloffen unter MIT- oder Apache-2.0-Lizenz, nach Wahl, und kostenlos zu betreiben. Die Modellnutzung rechnet der angebundene Anbieter ab; ein lokales Modell kostet nur Ihre eigene Hardware und den Strom."
          },
          {
            "q": "Gibt es eine Desktop-App?",
            "a": "Release v0.9.1 listet Desktop-Pakete für macOS, Windows und Linux. Laut Doku ist die App eine Hülle um ein lokales Gateway, die den ZeroClaw-Daemon nutzt oder startet; die erste Einrichtung läuft im Web-Quickstart."
          },
          {
            "q": "Läuft es ohne Freigaben?",
            "a": "Ja. Die Doku beschreibt den YOLO-Modus, der die Sicherheitsschranken weglässt, als optional und für vertrauenswürdige Entwicklungsrechner gedacht; Standard ist „supervised“."
          },
          {
            "q": "Ist ZeroClaw stabil?",
            "a": "Es liegt vor Version 1.0. Die Notes zu v0.9.1 nennen Breaking Changes: einen entfernten Anbieter samt Werkzeug, zwei in Plugins verschobene Kanäle und ein Upgrade des Certificate Ledger. Rechnen Sie mit Änderungen und testen Sie zuerst auf einem unkritischen System."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "ZeroClaw eignet sich für Menschen, die einen selbst gehosteten Agenten betreiben können und einen Assistenten über viele Chat-Apps wollen, mit Freigaben vor riskanten Shell- und Dateiaktionen, auf Ollama, LM Studio, llama.cpp, vLLM oder Cloud-Modellen.",
          "Die Vorbehalte: Es liegt vor Version 1.0 und die Release-Notes nennen Breaking Changes, ein Agent mit Shell-Zugriff ist ein privilegierter Prozess und braucht sorgfältig gesetzte Rechte, PromptQuorum fand auf zeroclaw.com weder Datenschutzerklärung noch Firmenangaben, und PromptQuorum hat die Software nicht getestet."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[README](https://github.com/zeroclaw-labs/zeroclaw#readme) — Funktionen, Installationsbefehle, Lizenz.",
          "[Dokumentation](https://docs.zeroclaw.com/master/en/introduction.html) — Anbieter, Sicherheit, Einrichtung.",
          "[Website](https://www.zeroclaw.com) — Positionierung, Anbieter, Kanäle.",
          "[Releases](https://github.com/zeroclaw-labs/zeroclaw/releases) — Version v0.9.1, Release-Notes und Installationsdateien."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Hermes Agent Test](/de/power-local-llm/hermes-agent-review) — ein selbstverbessernder Agent mit dauerhaftem Gedächtnis.",
          "[Ollama Test](/de/power-local-llm/ollama-review) — eine Laufzeit, die ZeroClaw nutzen kann.",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — weitere lokale KI-Werkzeuge."
        ]
      }
    }
  },
  es: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/zeroclaw-review-hero-es.webp",
    "title": "Reseña de ZeroClaw: entorno de agente de IA personal con modelos locales",
    "seoTitle": "ZeroClaw: agente de IA en Rust con Ollama y chat",
    "intro": "ZeroClaw es un entorno de ejecución de agente de IA personal de código abierto, escrito en Rust y distribuido como un único binario. Responde en más de 30 canales de chat, actúa con herramientas de shell, navegador y HTTP tras aprobaciones y sandboxes, y puede usar modelos locales con Ollama, LM Studio, llama.cpp o vLLM. Esta reseña cubre la instalación, los modelos locales, el tratamiento de datos y las alternativas.",
    "metaDescription": "ZeroClaw es un agente de IA personal (MIT o Apache-2.0) en un binario Rust: más de 30 canales de chat, aprobaciones y modelos locales vía Ollama.",
    "twitterDescription": "Reseña de ZeroClaw: entorno de agente de IA personal de código abierto en un binario de Rust con más de 30 canales de chat y modelos locales con Ollama. Fuentes revisadas, sin pruebas propias.",
    "audience": "Personas que se sienten cómodas con un agente autoalojado y quieren un asistente en muchas apps de chat, con aprobaciones antes de acciones de shell y archivos de riesgo, y que aceptan un proyecto anterior a la versión 1.0.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "zeroclaw review",
    "targetKeywords": [
      "reseña zeroclaw",
      "zeroclaw agente ia",
      "zeroclaw ollama",
      "zeroclaw agente rust",
      "agente de ia autoalojado rust"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**ZeroClaw es un entorno de agente de IA personal con licencia MIT o Apache-2.0 según su README, distribuido como un binario de Rust, que puede usar modelos locales con Ollama, LM Studio, llama.cpp o vLLM, pero es un proyecto anterior a la versión 1.0 que cambia con rapidez.** El software es gratuito; el uso de modelos lo factura el proveedor que elijas, o solo cuesta tu propio hardware con un modelo local. Esta reseña se basa en el repositorio, la documentación y el sitio web, no en pruebas propias.",
    "quickAnswerTop": {
      "es": {
        "question": "¿ZeroClaw funciona con modelos locales?",
        "answer": "Sí, según la documentación. El catálogo de proveedores incluye Ollama sin clave de API, la documentación describe slots propios para LM Studio, llama.cpp, vLLM y SGLang, y el sitio web menciona los mismos servidores locales.",
        "bullets": [
          "Entorno gratuito: script de instalación, Homebrew, Docker o paquetes de escritorio para macOS, Windows y Linux.",
          "La autonomía por defecto es «supervised»: según la documentación, las acciones de riesgo medio piden aprobación y las de riesgo alto se bloquean.",
          "La versión 0.9.1 es anterior a la 1.0, y sus notas de versión mencionan cambios incompatibles que conviene leer antes de actualizar."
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
        "label": "Conseguir ZeroClaw",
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
        "label": "Modelos y configuración local",
        "anchor": "local-setup"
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
            "text": "ZeroClaw es un entorno de agente de IA personal, autoalojado y de código abierto, en un binario de Rust, con canales de chat, panel web, herramientas con aprobación y sandboxes."
          },
          {
            "type": "plain-terms",
            "text": "Instalas un programa en un Mac, un equipo con Windows o Linux, una Raspberry Pi o en Docker, ejecutas el quickstart para elegir un proveedor de modelos y luego hablas con el agente desde un terminal, el panel o apps de chat."
          }
        ],
        "items": [
          "Instalación: un script de una línea, Homebrew, Docker o paquetes de escritorio; `zeroclaw quickstart` escribe una configuración que funciona.",
          "Modelos: Ollama, LM Studio, llama.cpp, vLLM y proveedores en la nube; el README nombra unos 20 proveedores además de Anthropic, OpenAI y Ollama, y el sitio web cuenta más de 70.",
          "Canales: más de 30 según el README, entre ellos Telegram, Discord, Matrix, correo, voz y webhooks, además de un panel web y ACP para editores.",
          "Herramientas: shell, navegador, HTTP, hardware y servidores MCP, con aprobaciones, límites de workspace y recibos de herramientas opcionales.",
          "La última versión es v0.9.1, del 13 de diciembre de 2026; el repositorio siguió recibiendo commits el 23 de diciembre de 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Conseguir ZeroClaw",
        "content": [
          "**Instala ZeroClaw con el script, Homebrew o Docker, o descarga un paquete de escritorio de la página de Releases, y ejecuta el quickstart para elegir un proveedor de modelos.**"
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Sitio web",
            "Enlace": "[zeroclaw.com](https://www.zeroclaw.com)"
          },
          {
            "Elemento": "Documentación",
            "Enlace": "[Documentación de ZeroClaw](https://docs.zeroclaw.com/master/es/introduction.html)"
          },
          {
            "Elemento": "Código fuente",
            "Enlace": "[ZeroClaw en GitHub](https://github.com/zeroclaw-labs/zeroclaw)"
          },
          {
            "Elemento": "Releases",
            "Enlace": "[Releases de ZeroClaw](https://github.com/zeroclaw-labs/zeroclaw/releases)"
          },
          {
            "Elemento": "Inicio rápido",
            "Enlace": "[Quickstart de ZeroClaw](https://docs.zeroclaw.com/master/es/getting-started/quickstart.html)"
          }
        ],
        "note": "El README indica un script de instalación para Unix (`curl ... | sh`, luego `zeroclaw quickstart`) y una vía PowerShell precompilada para Windows; la guía de macOS añade Homebrew (`brew install zeroclaw`) y la de Windows una imagen de Docker (`ghcr.io/zeroclaw-labs/zeroclaw:latest`). La versión v0.9.1 también lista paquetes de escritorio (`ZeroClaw.dmg`, `ZeroClaw-windows-x64-setup.exe`, `ZeroClaw-windows-x64.msi`, `ZeroClaw-linux-x86_64.AppImage`, `ZeroClaw-linux-amd64.deb`); según la documentación, la app de escritorio es una capa fina sobre un gateway local. PromptQuorum no comprobó la firma del código ni ejecutó los instaladores. No se encontró un requisito mínimo de hardware; el sitio web dice que funciona en hardware tan pequeño como una Raspberry Pi."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Atributo",
          "ZeroClaw"
        ],
        "rows": [
          {
            "Atributo": "Versión",
            "ZeroClaw": "v0.9.1"
          },
          {
            "Atributo": "Última actualización",
            "ZeroClaw": "23 de diciembre de 2026"
          },
          {
            "Atributo": "Licencia",
            "ZeroClaw": "MIT OR Apache-2.0"
          },
          {
            "Atributo": "Plataforma",
            "ZeroClaw": "macOS, Windows, Linux, Docker, Raspberry Pi"
          },
          {
            "Atributo": "Modelos locales",
            "ZeroClaw": "Ollama, LM Studio, llama.cpp, vLLM"
          },
          {
            "Atributo": "Precio",
            "ZeroClaw": "Gratis (el uso de modelos lo factura tu proveedor)"
          },
          {
            "Atributo": "Empresa",
            "ZeroClaw": "ZeroClaw Labs; no se encontró dirección"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Qué hace ZeroClaw",
        "content": [
          "**ZeroClaw es un entorno de ejecución de agentes: un único binario de Rust, configurado con un archivo TOML, que habla con proveedores de modelos, te atiende en canales de chat y actúa mediante herramientas.** Según el README, todo se ejecuta en tu equipo, con tus claves, en tu workspace.",
          "El README lista más de 30 canales (Discord, Telegram, Matrix, correo, voz, webhooks y una CLI), un gateway HTTP y WebSocket con panel web para chat, consulta de memoria, edición de configuración, gestión de cron e inspección de herramientas, y el Agent Client Protocol para editores. También menciona periféricos de hardware (GPIO, I2C, SPI y USB en Raspberry Pi, STM32, Arduino y ESP32) y procedimientos operativos estándar activados por eventos.",
          "El README nombra github.com/zeroclaw-labs/zeroclaw como el único repositorio oficial y dice que otros repositorios que usan el nombre no están afiliados; esta reseña cubre solo ese proyecto."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Modelos y configuración local",
        "content": [
          "**Ejecuta `zeroclaw quickstart`, elige un proveedor y escribe una configuración que funcione; Ollama no necesita clave de API, y LM Studio, llama.cpp, vLLM y SGLang tienen slots propios para servidores locales.**"
        ],
        "columns": [
          "Proveedor",
          "Lo que dicen las fuentes"
        ],
        "rows": [
          {
            "Proveedor": "Ollama",
            "Lo que dicen las fuentes": "API de chat nativa de Ollama, sin clave de API (catálogo de proveedores de la documentación)"
          },
          {
            "Proveedor": "LM Studio, llama.cpp, vLLM, SGLang",
            "Lo que dicen las fuentes": "Slots propios para servidores locales con valores por defecto razonables (documentación)"
          },
          {
            "Proveedor": "Proveedores en la nube",
            "Lo que dicen las fuentes": "Anthropic, OpenAI y otros; están documentados el inicio de sesión con OpenAI Codex y el token de configuración de Claude"
          },
          {
            "Proveedor": "Enrutamiento",
            "Lo que dicen las fuentes": "Cadenas de respaldo y enrutamiento entre proveedores (README)"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y límites",
        "content": [
          "**La documentación del proyecto dice que no hay telemetría, ni tenencia en la nube, ni servidor de licencias, y que tus claves y tu historial de conversaciones permanecen en tu equipo; PromptQuorum no verificó estas afirmaciones ni inspeccionó el tráfico de red.** Los prompts siguen yendo al proveedor de modelos que conectes."
        ],
        "items": [
          "Con Ollama, LM Studio, llama.cpp o vLLM, la inferencia puede quedarse en tu propio equipo; con un proveedor en la nube, los prompts van a ese proveedor, y los mensajes de chat pasan por el servicio que conectes, como Telegram o Discord.",
          "La documentación describe la autonomía por defecto como `supervised`: las herramientas de riesgo bajo se ejecutan, las de riesgo medio piden aprobación y las de riesgo alto se bloquean. También describe límites de workspace, política de comandos, sandboxes a nivel del sistema operativo y recibos criptográficos de herramientas opcionales; el modo YOLO omite las barreras de seguridad y está documentado para equipos de desarrollo de confianza.",
          "Las notas de la versión v0.9.1 enlazan un aviso de seguridad sobre una comprobación de rutas en el shell que, según la versión, queda corregida; un agente con acceso al shell es un proceso privilegiado, así que lee las notas antes de actualizar.",
          "PromptQuorum no encontró en zeroclaw.com política de privacidad, términos, aviso legal ni página «acerca de», y el repositorio nombra a ZeroClaw Labs sin dirección ni país."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "ZeroClaw frente a alternativas",
        "content": [
          "Estas herramientas también son agentes que ejecutas tú mismo."
        ],
        "columns": [
          "Herramienta",
          "Elígela si",
          "Precio"
        ],
        "rows": [
          {
            "Herramienta": "ZeroClaw",
            "Elígela si": "Quieres un binario de Rust con muchos canales de chat, barreras de aprobación y sandboxes del sistema operativo",
            "Precio": "Gratis"
          },
          {
            "Herramienta": "[Moltis](/es/power-local-llm/moltis-review)",
            "Elígela si": "Quieres un binario de Rust con voz, memoria, comandos en sandbox y canales de chat",
            "Precio": "Gratis"
          },
          {
            "Herramienta": "[Hermes Agent](/es/power-local-llm/hermes-agent-review)",
            "Elígela si": "Quieres un agente que se mejora a sí mismo con memoria persistente",
            "Precio": "Gratis"
          },
          {
            "Herramienta": "[PicoClaw](/es/power-local-llm/picoclaw-review)",
            "Elígela si": "Quieres un agente pequeño en Go para placas económicas y móviles antiguos",
            "Precio": "Gratis"
          },
          {
            "Herramienta": "[QwenPaw](/es/power-local-llm/qwenpaw-review)",
            "Elígela si": "Quieres memoria a largo plazo, skills y una app de escritorio",
            "Precio": "Gratis"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿ZeroClaw es gratis?",
            "a": "El software es de código abierto bajo MIT o Apache 2.0, a tu elección, y se ejecuta gratis. El uso de modelos lo factura el proveedor que conectes; un modelo local solo cuesta tu propio hardware y la electricidad."
          },
          {
            "q": "¿Tiene app de escritorio?",
            "a": "La versión v0.9.1 lista paquetes de escritorio para macOS, Windows y Linux. Según la documentación, la app es una capa sobre un gateway local que reutiliza o inicia el daemon de ZeroClaw, con la primera configuración en el Quickstart web."
          },
          {
            "q": "¿Puede funcionar sin aprobaciones?",
            "a": "Sí. La documentación describe el modo YOLO, que omite las barreras de seguridad, como opcional y pensado para equipos de desarrollo de confianza; por defecto es supervised."
          },
          {
            "q": "¿ZeroClaw es estable?",
            "a": "Es anterior a la versión 1.0. Las notas de v0.9.1 mencionan cambios incompatibles: un proveedor y una herramienta eliminados, dos canales movidos a plugins y una actualización del certificate ledger. Cuenta con cambios y pruébalo primero en una instalación no crítica."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "ZeroClaw encaja con personas que se sienten cómodas con un agente autoalojado y quieren un asistente en muchas apps de chat, con aprobaciones antes de acciones de shell y archivos de riesgo, sobre Ollama, LM Studio, llama.cpp, vLLM o modelos en la nube.",
          "Las reservas: es anterior a la versión 1.0 y sus notas de versión mencionan cambios incompatibles, un agente con acceso al shell es un proceso privilegiado que necesita permisos bien ajustados, PromptQuorum no encontró en zeroclaw.com política de privacidad ni datos de la empresa, y no probó el software."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[README](https://github.com/zeroclaw-labs/zeroclaw#readme) — funciones, comandos de instalación, licencia.",
          "[Documentación](https://docs.zeroclaw.com/master/es/introduction.html) — proveedores, seguridad, configuración.",
          "[Sitio web](https://www.zeroclaw.com) — posicionamiento, proveedores, canales.",
          "[Releases](https://github.com/zeroclaw-labs/zeroclaw/releases) — versión v0.9.1, notas de versión y archivos de instalación."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de Hermes Agent](/es/power-local-llm/hermes-agent-review) — un agente que se mejora a sí mismo con memoria persistente.",
          "[Reseña de Ollama](/es/power-local-llm/ollama-review) — un entorno que ZeroClaw puede usar.",
          "[Directorio de apps de IA local](/es/directory) — más herramientas de IA local."
        ]
      }
    }
  },
  fr: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/zeroclaw-review-hero-fr.webp",
    "title": "Test de ZeroClaw : environnement d’agent d’IA personnel avec modèles locaux",
    "seoTitle": "Test de ZeroClaw : agent d’IA personnel en Rust et Ollama",
    "intro": "ZeroClaw est un environnement d’exécution d’agent d’IA personnel open source, écrit en Rust et livré en un seul binaire. Il vous répond sur plus de 30 canaux de messagerie, agit via des outils shell, navigateur et HTTP derrière des validations et des bacs à sable, et peut utiliser des modèles locaux avec Ollama, LM Studio, llama.cpp ou vLLM. Ce test couvre l’installation, les modèles locaux, le traitement des données et les alternatives.",
    "metaDescription": "ZeroClaw : environnement d’agent d’IA personnel (MIT ou Apache-2.0) en un binaire Rust : 30+ canaux de chat, validations et modèles locaux via Ollama.",
    "twitterDescription": "Test de ZeroClaw : environnement d’agent d’IA personnel open source en un binaire Rust, plus de 30 canaux de messagerie et modèles locaux via Ollama. Sources vérifiées, pas de test pratique.",
    "audience": "Les personnes à l’aise avec un agent auto-hébergé qui veulent un assistant sur de nombreuses applications de messagerie, avec validation avant les actions shell et fichiers à risque, et qui acceptent un projet antérieur à la version 1.0.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "zeroclaw review",
    "targetKeywords": [
      "test zeroclaw",
      "zeroclaw agent ia",
      "zeroclaw ollama",
      "zeroclaw agent rust",
      "agent ia auto-hébergé rust"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**ZeroClaw est un environnement d’agent d’IA personnel sous licence MIT ou Apache-2.0 selon son README, livré en un binaire Rust, qui peut utiliser des modèles locaux via Ollama, LM Studio, llama.cpp ou vLLM, mais c’est un projet antérieur à la version 1.0 qui évolue vite.** Le logiciel est gratuit ; l’usage des modèles est facturé par le fournisseur choisi, ou ne coûte que votre propre matériel avec un modèle local. Ce test repose sur le dépôt, la documentation et le site web, pas sur un test pratique.",
    "quickAnswerTop": {
      "fr": {
        "question": "ZeroClaw fonctionne-t-il avec des modèles locaux ?",
        "answer": "Oui, d’après la documentation. Le catalogue de fournisseurs liste Ollama sans clé d’API, la documentation décrit des slots dédiés pour LM Studio, llama.cpp, vLLM et SGLang, et le site web cite les mêmes serveurs locaux.",
        "bullets": [
          "Environnement gratuit : script d’installation, Homebrew, Docker ou paquets de bureau pour macOS, Windows et Linux.",
          "L’autonomie par défaut est « supervised » : selon la documentation, les actions à risque moyen demandent une validation et celles à risque élevé sont bloquées.",
          "La version 0.9.1 est antérieure à la 1.0, et ses notes de version listent des changements incompatibles à lire avant la mise à jour."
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
        "label": "Obtenir ZeroClaw",
        "anchor": "get-it"
      },
      {
        "label": "En bref",
        "anchor": "at-a-glance"
      },
      {
        "label": "Ce qu’il fait",
        "anchor": "what-is"
      },
      {
        "label": "Modèles et installation locale",
        "anchor": "local-setup"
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
            "text": "ZeroClaw est un environnement d’agent d’IA personnel auto-hébergé et open source, en un binaire Rust, avec canaux de messagerie, tableau de bord web, outils soumis à validation et bacs à sable."
          },
          {
            "type": "plain-terms",
            "text": "Vous installez un programme sur un Mac, un PC Windows ou Linux, un Raspberry Pi ou dans Docker, lancez le quickstart pour choisir un fournisseur de modèles, puis parlez à l’agent depuis un terminal, le tableau de bord ou des applications de messagerie."
          }
        ],
        "items": [
          "Installation : un script d’une ligne, Homebrew, Docker ou des paquets de bureau ; `zeroclaw quickstart` écrit une configuration fonctionnelle.",
          "Modèles : Ollama, LM Studio, llama.cpp, vLLM et fournisseurs cloud ; le README cite une vingtaine de fournisseurs en plus d’Anthropic, d’OpenAI et d’Ollama, le site web en compte plus de 70.",
          "Canaux : plus de 30 selon le README, dont Telegram, Discord, Matrix, e-mail, voix et webhooks, plus un tableau de bord web et ACP pour les éditeurs.",
          "Outils : shell, navigateur, HTTP, matériel et serveurs MCP, avec validations, limites d’espace de travail et reçus d’outils en option.",
          "La dernière version est la v0.9.1 du 13 décembre 2026 ; le dépôt recevait encore des commits le 23 décembre 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir ZeroClaw",
        "content": [
          "**Installez ZeroClaw avec le script, Homebrew ou Docker, ou téléchargez un paquet de bureau sur la page des Releases, puis lancez le quickstart pour choisir un fournisseur de modèles.**"
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Site web",
            "Lien": "[zeroclaw.com](https://www.zeroclaw.com)"
          },
          {
            "Élément": "Documentation",
            "Lien": "[Documentation de ZeroClaw](https://docs.zeroclaw.com/master/fr/introduction.html)"
          },
          {
            "Élément": "Code source",
            "Lien": "[ZeroClaw sur GitHub](https://github.com/zeroclaw-labs/zeroclaw)"
          },
          {
            "Élément": "Releases",
            "Lien": "[Releases de ZeroClaw](https://github.com/zeroclaw-labs/zeroclaw/releases)"
          },
          {
            "Élément": "Démarrage rapide",
            "Lien": "[Quickstart de ZeroClaw](https://docs.zeroclaw.com/master/fr/getting-started/quickstart.html)"
          }
        ],
        "note": "Le README indique un script d’installation pour Unix (`curl ... | sh`, puis `zeroclaw quickstart`) et une voie PowerShell précompilée pour Windows ; le guide macOS ajoute Homebrew (`brew install zeroclaw`) et le guide Windows une image Docker (`ghcr.io/zeroclaw-labs/zeroclaw:latest`). La version v0.9.1 liste aussi des paquets de bureau (`ZeroClaw.dmg`, `ZeroClaw-windows-x64-setup.exe`, `ZeroClaw-windows-x64.msi`, `ZeroClaw-linux-x86_64.AppImage`, `ZeroClaw-linux-amd64.deb`) ; selon la documentation, l’application de bureau est une fine couche au-dessus d’une passerelle locale. PromptQuorum n’a ni vérifié la signature du code ni exécuté les installeurs. Aucun minimum matériel fixe n’a été trouvé ; le site web dit que l’outil fonctionne sur du matériel aussi petit qu’un Raspberry Pi."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En bref",
        "columns": [
          "Critère",
          "ZeroClaw"
        ],
        "rows": [
          {
            "Critère": "Version",
            "ZeroClaw": "v0.9.1"
          },
          {
            "Critère": "Dernière mise à jour",
            "ZeroClaw": "23 décembre 2026"
          },
          {
            "Critère": "Licence",
            "ZeroClaw": "MIT OR Apache-2.0"
          },
          {
            "Critère": "Plateforme",
            "ZeroClaw": "macOS, Windows, Linux, Docker, Raspberry Pi"
          },
          {
            "Critère": "Modèles locaux",
            "ZeroClaw": "Ollama, LM Studio, llama.cpp, vLLM"
          },
          {
            "Critère": "Prix",
            "ZeroClaw": "Gratuit (usage des modèles facturé par votre fournisseur)"
          },
          {
            "Critère": "Société",
            "ZeroClaw": "ZeroClaw Labs ; aucune adresse trouvée"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Ce que fait ZeroClaw",
        "content": [
          "**ZeroClaw est un environnement d’exécution d’agents : un seul binaire Rust, configuré par un fichier TOML, qui dialogue avec des fournisseurs de modèles, vous joint par des canaux de messagerie et agit par des outils.** Selon le README, tout s’exécute sur votre machine, avec vos clés, dans votre espace de travail.",
          "Le README liste plus de 30 canaux (Discord, Telegram, Matrix, e-mail, voix, webhooks et une CLI), une passerelle HTTP et WebSocket avec tableau de bord web pour la conversation, la consultation de la mémoire, l’édition de la configuration, la gestion du cron et l’inspection des outils, ainsi que l’Agent Client Protocol pour les éditeurs. Il mentionne aussi des périphériques matériels (GPIO, I2C, SPI et USB sur Raspberry Pi, STM32, Arduino et ESP32) et des procédures opérationnelles standard déclenchées par des événements.",
          "Le README désigne github.com/zeroclaw-labs/zeroclaw comme le seul dépôt officiel et indique que les autres dépôts qui revendiquent le nom ne sont pas affiliés ; ce test ne couvre que ce projet."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Modèles et installation locale",
        "content": [
          "**Lancez `zeroclaw quickstart`, choisissez un fournisseur et écrivez une configuration fonctionnelle ; Ollama n’a pas besoin de clé d’API, et LM Studio, llama.cpp, vLLM et SGLang ont des slots dédiés aux serveurs locaux.**"
        ],
        "columns": [
          "Fournisseur",
          "Ce que disent les sources"
        ],
        "rows": [
          {
            "Fournisseur": "Ollama",
            "Ce que disent les sources": "API de chat native d’Ollama, sans clé d’API (catalogue de fournisseurs de la documentation)"
          },
          {
            "Fournisseur": "LM Studio, llama.cpp, vLLM, SGLang",
            "Ce que disent les sources": "Slots dédiés aux serveurs locaux avec des valeurs par défaut adaptées (documentation)"
          },
          {
            "Fournisseur": "Fournisseurs cloud",
            "Ce que disent les sources": "Anthropic, OpenAI et d’autres ; la connexion OpenAI Codex et le jeton de configuration Claude sont documentés"
          },
          {
            "Fournisseur": "Routage",
            "Ce que disent les sources": "Chaînes de repli et routage entre fournisseurs (README)"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et limites",
        "content": [
          "**La documentation du projet indique l’absence de télémétrie, de multi-location cloud et de serveur de licences, et que vos clés et votre historique de conversation restent sur votre machine ; PromptQuorum n’a pas vérifié ces affirmations ni inspecté le trafic réseau.** Les prompts partent toujours vers le fournisseur de modèles que vous connectez."
        ],
        "items": [
          "Avec Ollama, LM Studio, llama.cpp ou vLLM, l’inférence peut rester sur votre propre machine ; avec un fournisseur cloud, les prompts partent chez ce fournisseur, et les messages de chat transitent par le service connecté, comme Telegram ou Discord.",
          "La documentation décrit l’autonomie par défaut comme `supervised` : les outils à faible risque s’exécutent, ceux à risque moyen demandent une validation et ceux à risque élevé sont bloqués. Elle décrit aussi des limites d’espace de travail, une politique de commandes, des bacs à sable au niveau du système et des reçus cryptographiques d’outils en option ; le mode YOLO supprime les garde-fous et est documenté pour des machines de développement de confiance.",
          "Les notes de la version v0.9.1 renvoient à un avis de sécurité sur une vérification de chemin du shell que la version dit avoir corrigée ; un agent ayant accès au shell est un processus privilégié, lisez donc les notes avant de mettre à jour.",
          "PromptQuorum n’a trouvé sur zeroclaw.com ni politique de confidentialité, ni conditions, ni mentions légales, ni page « à propos », et le dépôt cite ZeroClaw Labs sans adresse ni pays."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "ZeroClaw face aux alternatives",
        "content": [
          "Ces outils sont aussi des agents que vous exécutez vous-même."
        ],
        "columns": [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        "rows": [
          {
            "Outil": "ZeroClaw",
            "À choisir si": "Vous voulez un binaire Rust avec de nombreux canaux de messagerie, des garde-fous de validation et des bacs à sable du système",
            "Prix": "Gratuit"
          },
          {
            "Outil": "[Moltis](/fr/power-local-llm/moltis-review)",
            "À choisir si": "Vous voulez un binaire Rust avec voix, mémoire, commandes en bac à sable et canaux de messagerie",
            "Prix": "Gratuit"
          },
          {
            "Outil": "[Hermes Agent](/fr/power-local-llm/hermes-agent-review)",
            "À choisir si": "Vous voulez un agent qui s’améliore seul, avec mémoire persistante",
            "Prix": "Gratuit"
          },
          {
            "Outil": "[PicoClaw](/fr/power-local-llm/picoclaw-review)",
            "À choisir si": "Vous voulez un petit agent Go pour cartes bon marché et vieux téléphones",
            "Prix": "Gratuit"
          },
          {
            "Outil": "[QwenPaw](/fr/power-local-llm/qwenpaw-review)",
            "À choisir si": "Vous voulez une mémoire à long terme, des skills et une application de bureau",
            "Prix": "Gratuit"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "ZeroClaw est-il gratuit ?",
            "a": "Le logiciel est open source sous licence MIT ou Apache 2.0, au choix, et gratuit à exécuter. L’usage des modèles est facturé par le fournisseur connecté ; un modèle local ne coûte que votre propre matériel et l’électricité."
          },
          {
            "q": "Existe-t-il une application de bureau ?",
            "a": "La version v0.9.1 liste des paquets de bureau pour macOS, Windows et Linux. Selon la documentation, l’application est une couche au-dessus d’une passerelle locale qui réutilise ou démarre le démon ZeroClaw, avec la première configuration dans le Quickstart web."
          },
          {
            "q": "Peut-il fonctionner sans validation ?",
            "a": "Oui. La documentation décrit le mode YOLO, qui supprime les garde-fous, comme facultatif et destiné à des machines de développement de confiance ; le mode par défaut est supervised."
          },
          {
            "q": "ZeroClaw est-il stable ?",
            "a": "Il est antérieur à la version 1.0. Les notes de la v0.9.1 listent des changements incompatibles : un fournisseur et un outil retirés, deux canaux déplacés vers des plugins et une mise à niveau du certificate ledger. Attendez-vous à des changements et essayez-le d’abord sur une installation non critique."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "ZeroClaw convient aux personnes à l’aise avec un agent auto-hébergé qui veulent un assistant sur de nombreuses applications de messagerie, avec validation avant les actions shell et fichiers à risque, sur Ollama, LM Studio, llama.cpp, vLLM ou des modèles cloud.",
          "Les réserves : il est antérieur à la version 1.0 et ses notes de version listent des changements incompatibles, un agent ayant accès au shell est un processus privilégié qui exige des permissions soignées, PromptQuorum n’a trouvé sur zeroclaw.com ni politique de confidentialité ni informations sur la société, et n’a pas testé le logiciel."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[README](https://github.com/zeroclaw-labs/zeroclaw#readme) — fonctionnalités, commandes d’installation, licence.",
          "[Documentation](https://docs.zeroclaw.com/master/fr/introduction.html) — fournisseurs, sécurité, installation.",
          "[Site web](https://www.zeroclaw.com) — positionnement, fournisseurs, canaux.",
          "[Releases](https://github.com/zeroclaw-labs/zeroclaw/releases) — version v0.9.1, notes de version et fichiers d’installation."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lectures associées",
        "items": [
          "[Test de Hermes Agent](/fr/power-local-llm/hermes-agent-review) — un agent qui s’améliore seul, avec mémoire persistante.",
          "[Test d’Ollama](/fr/power-local-llm/ollama-review) — un environnement que ZeroClaw peut utiliser.",
          "[Annuaire des applications d’IA locale](/fr/directory) — d’autres outils d’IA locale."
        ]
      }
    }
  },
  ja: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/zeroclaw-review-hero-ja.webp",
    "title": "ZeroClawレビュー：ローカルモデル対応の個人用AIエージェント実行環境",
    "seoTitle": "ZeroClawレビュー：Rust製のAIエージェント実行環境",
    "intro": "ZeroClawはRustで書かれ、単一のバイナリで配布されるオープンソースの個人用AIエージェント実行環境です。30以上のチャット連携で応答し、シェル、ブラウザ、HTTPのツールを承認とサンドボックスの背後で動かし、Ollama、LM Studio、llama.cpp、vLLMを通じてローカルモデルも使えます。このレビューでは、導入、ローカルモデル、データの扱い、代替ツールを扱います。",
    "metaDescription": "ZeroClawはMITまたはApache-2.0の個人用AIエージェント実行環境。Rust製の単一バイナリで、30以上のチャット連携とOllamaのローカルモデルに対応します。",
    "twitterDescription": "ZeroClawレビュー：Rust製の単一バイナリで動くオープンソースの個人用AIエージェント実行環境。30以上のチャット連携とOllamaのローカルモデルに対応。資料で確認、実機テストは未実施です。",
    "audience": "セルフホスト型のエージェントを運用でき、多くのチャットアプリから使える1つのアシスタントを望み、危険なシェルやファイル操作の前に承認を求めたい人。1.0より前のプロジェクトであることを受け入れられる人。",
    "readTime": "5分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "zeroclaw review",
    "targetKeywords": [
      "zeroclaw レビュー",
      "zeroclaw aiエージェント",
      "zeroclaw ollama",
      "zeroclaw rust エージェント",
      "セルフホスト aiエージェント rust"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**ZeroClawはREADMEによるとMITまたはApache-2.0ライセンスの個人用AIエージェント実行環境で、Rust製の単一バイナリとして配布され、Ollama、LM Studio、llama.cpp、vLLMでローカルモデルを使えますが、1.0より前のプロジェクトで変更が速い点に注意が必要です。** ソフトウェアは無料で、モデルの利用料は選んだプロバイダーの請求になり、ローカルモデルなら自分のハードウェアのコストだけです。このレビューはリポジトリ、ドキュメント、公式サイトに基づくもので、実機テストはしていません。",
    "quickAnswerTop": {
      "ja": {
        "question": "ZeroClawはローカルモデルで動きますか？",
        "answer": "ドキュメントによれば、はい。プロバイダー一覧にはAPIキー不要のOllamaがあり、ドキュメントにはLM Studio、llama.cpp、vLLM、SGLang用の専用スロットが記載され、公式サイトも同じローカルサーバーを挙げています。",
        "bullets": [
          "無料の実行環境：インストールスクリプト、Homebrew、Docker、macOS・Windows・Linux向けのデスクトップパッケージ。",
          "既定の自律度は「supervised」で、ドキュメントによれば中程度のリスクの操作は承認を求め、高リスクの操作はブロックされます。",
          "バージョン0.9.1は1.0より前で、リリースノートに更新前に読むべき互換性のない変更が載っています。"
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
        "label": "ZeroClawの入手",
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
        "label": "モデルとローカル設定",
        "anchor": "local-setup"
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
            "text": "ZeroClawはセルフホスト型のオープンソースの個人用AIエージェント実行環境で、Rust製の単一バイナリに、チャット連携、Webダッシュボード、承認制のツール、サンドボックスを備えます。"
          },
          {
            "type": "plain-terms",
            "text": "Mac、Windows、Linux、Raspberry Pi、またはDockerに1つのプログラムを入れ、クイックスタートでモデルプロバイダーを選び、ターミナル、ダッシュボード、チャットアプリからエージェントに話しかけます。"
          }
        ],
        "items": [
          "導入：ワンライナーのスクリプト、Homebrew、Docker、デスクトップパッケージ。`zeroclaw quickstart`が動作する設定を作ります。",
          "モデル：Ollama、LM Studio、llama.cpp、vLLM、クラウドのプロバイダー。READMEはAnthropic、OpenAI、Ollama以外に約20、公式サイトは70以上のプロバイダーを挙げています。",
          "チャンネル：READMEでは30以上で、Telegram、Discord、Matrix、メール、音声、Webhookなどに加え、Webダッシュボードとエディター向けのACPがあります。",
          "ツール：シェル、ブラウザ、HTTP、ハードウェア、MCPサーバー。承認、ワークスペース制限、任意のツールレシートを備えます。",
          "最新リリースは2026年12月13日のv0.9.1で、リポジトリには2026年12月23日にもコミットがありました。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "ZeroClawの入手",
        "content": [
          "**スクリプト、Homebrew、Dockerで導入するか、Releasesページからデスクトップパッケージをダウンロードし、クイックスタートでモデルプロバイダーを選びます。**"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "リンク": "[zeroclaw.com](https://www.zeroclaw.com)"
          },
          {
            "項目": "ドキュメント",
            "リンク": "[ZeroClawドキュメント](https://docs.zeroclaw.com/master/ja/introduction.html)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[GitHubのZeroClaw](https://github.com/zeroclaw-labs/zeroclaw)"
          },
          {
            "項目": "リリース",
            "リンク": "[ZeroClawのリリース](https://github.com/zeroclaw-labs/zeroclaw/releases)"
          },
          {
            "項目": "クイックスタート",
            "リンク": "[ZeroClawクイックスタート](https://docs.zeroclaw.com/master/ja/getting-started/quickstart.html)"
          }
        ],
        "note": "READMEにはUnix向けのインストールスクリプト（`curl ... | sh`の後に`zeroclaw quickstart`）とWindows向けのビルド済みPowerShell手順があり、macOS向けガイドにHomebrew（`brew install zeroclaw`）、Windows向けガイドにDockerイメージ（`ghcr.io/zeroclaw-labs/zeroclaw:latest`）が載っています。リリースv0.9.1にはデスクトップパッケージ（`ZeroClaw.dmg`、`ZeroClaw-windows-x64-setup.exe`、`ZeroClaw-windows-x64.msi`、`ZeroClaw-linux-x86_64.AppImage`、`ZeroClaw-linux-amd64.deb`）も並び、ドキュメントによればデスクトップアプリはローカルのゲートウェイをかぶせた薄いシェルです。PromptQuorumはコード署名の確認もインストーラーの実行もしていません。固定のハードウェア要件は見つからず、公式サイトはRaspberry Piほど小さな機器でも動くと述べています。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概要表",
        "columns": [
          "項目",
          "ZeroClaw"
        ],
        "rows": [
          {
            "項目": "バージョン",
            "ZeroClaw": "v0.9.1"
          },
          {
            "項目": "最終更新",
            "ZeroClaw": "2026年12月23日"
          },
          {
            "項目": "ライセンス",
            "ZeroClaw": "MIT OR Apache-2.0"
          },
          {
            "項目": "対応環境",
            "ZeroClaw": "macOS、Windows、Linux、Docker、Raspberry Pi"
          },
          {
            "項目": "ローカルモデル",
            "ZeroClaw": "Ollama、LM Studio、llama.cpp、vLLM"
          },
          {
            "項目": "料金",
            "ZeroClaw": "無料（モデル利用料はプロバイダーの請求）"
          },
          {
            "項目": "運営会社",
            "ZeroClaw": "ZeroClaw Labs。住所は見つからず"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "ZeroClawでできること",
        "content": [
          "**ZeroClawはエージェントの実行環境で、1つのTOMLファイルで設定するRust製の単一バイナリが、モデルプロバイダーと通信し、チャット連携を通じてあなたに届き、ツールを使って動きます。** READMEによれば、すべてあなたのマシン上で、あなたのキーとワークスペースを使って動作します。",
          "READMEは30以上のチャンネル（Discord、Telegram、Matrix、メール、音声、Webhook、CLI）を挙げ、チャット、メモリの閲覧、設定の編集、cron管理、ツールの確認ができるWebダッシュボード付きのHTTP・WebSocketゲートウェイと、エディター向けのAgent Client Protocolも記載しています。ドキュメントにはLINE用のチャンネルガイドもあります。Raspberry Pi、STM32、Arduino、ESP32のGPIO、I2C、SPI、USBといったハードウェア周辺機器や、イベントで動く標準作業手順（SOP）も記載されています。",
          "READMEはgithub.com/zeroclaw-labs/zeroclawを唯一の公式リポジトリとし、同じ名前を名乗る他のリポジトリは無関係だと述べています。このレビューが扱うのはこのプロジェクトだけです。"
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "モデルとローカル設定",
        "content": [
          "**`zeroclaw quickstart`を実行してプロバイダーを選び、動作する設定を書き出します。OllamaはAPIキー不要で、LM Studio、llama.cpp、vLLM、SGLangにはローカルサーバー用の専用スロットがあります。**"
        ],
        "columns": [
          "プロバイダー",
          "資料の記載"
        ],
        "rows": [
          {
            "プロバイダー": "Ollama",
            "資料の記載": "Ollamaのネイティブチャット API、APIキー不要（ドキュメントのプロバイダー一覧）"
          },
          {
            "プロバイダー": "LM Studio、llama.cpp、vLLM、SGLang",
            "資料の記載": "妥当な既定値を持つローカルサーバー用の専用スロット（ドキュメント）"
          },
          {
            "プロバイダー": "クラウドのプロバイダー",
            "資料の記載": "Anthropic、OpenAIなど。OpenAI Codexのサインインと、Claudeのセットアップトークンでのログインが記載されています"
          },
          {
            "プロバイダー": "ルーティング",
            "資料の記載": "プロバイダー間のフォールバックチェーンとルーティング（README）"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシーと制限",
        "content": [
          "**プロジェクトのドキュメントは、テレメトリー、クラウドのテナンシー、ライセンスサーバーはなく、キーや会話履歴はあなたのマシンに残ると述べています。PromptQuorumはこの記述を検証しておらず、通信も調べていません。** プロンプトは、接続したモデルプロバイダーには送られます。"
        ],
        "items": [
          "Ollama、LM Studio、llama.cpp、vLLMなら推論は自分のマシンに留められます。クラウドのプロバイダーを使うとプロンプトはそのプロバイダーに送られ、チャットのメッセージはTelegramやDiscordなど接続したサービスを経由します。",
          "ドキュメントは既定の自律度を`supervised`と説明しています。低リスクのツールは実行され、中リスクは承認を求め、高リスクはブロックされます。ワークスペースの境界、コマンドポリシー、OSレベルのサンドボックス、任意の暗号学的ツールレシートも説明されており、YOLOモードは安全装置を外すもので、信頼できる開発用マシン向けと記載されています。",
          "v0.9.1のリリースノートには、修正済みとされるシェルのパス検査に関するセキュリティアドバイザリーへのリンクがあります。シェルにアクセスできるエージェントは特権を持つプロセスなので、更新前にリリースノートを読んでください。",
          "PromptQuorumはzeroclaw.comにプライバシーポリシー、利用規約、運営者情報、会社紹介のページを見つけられず、リポジトリにはZeroClaw Labsとあるだけで住所や国の記載はありません。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "ZeroClawと代替ツールの比較",
        "content": [
          "ほかにも自分で動かすエージェントがあります。"
        ],
        "columns": [
          "ツール",
          "向いている場合",
          "料金"
        ],
        "rows": [
          {
            "ツール": "ZeroClaw",
            "向いている場合": "多くのチャット連携、承認ゲート、OSのサンドボックスを備えたRust製の単一バイナリを使いたい",
            "料金": "無料"
          },
          {
            "ツール": "[Moltis](/ja/power-local-llm/moltis-review)",
            "向いている場合": "音声、記憶、サンドボックス内のコマンド、チャット連携を備えたRust製の単一バイナリを使いたい",
            "料金": "無料"
          },
          {
            "ツール": "[Hermes Agent](/ja/power-local-llm/hermes-agent-review)",
            "向いている場合": "永続メモリを持つ自己改善型のエージェントを使いたい",
            "料金": "無料"
          },
          {
            "ツール": "[PicoClaw](/ja/power-local-llm/picoclaw-review)",
            "向いている場合": "低価格のボードや古いスマホ向けの小さなGoのエージェントを使いたい",
            "料金": "無料"
          },
          {
            "ツール": "[QwenPaw](/ja/power-local-llm/qwenpaw-review)",
            "向いている場合": "長期記憶、スキル、デスクトップアプリを使いたい",
            "料金": "無料"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "ZeroClawは無料ですか？",
            "a": "ソフトウェアはMITまたはApache 2.0（選択可）のオープンソースで、無料で動かせます。モデルの利用料は接続したプロバイダーの請求になり、ローカルモデルなら自分のハードウェアと電気代だけです。"
          },
          {
            "q": "デスクトップアプリはありますか？",
            "a": "リリースv0.9.1にはmacOS、Windows、Linux向けのデスクトップパッケージが並んでいます。ドキュメントによれば、アプリはZeroClawデーモンを再利用または起動するローカルゲートウェイの上の薄いシェルで、初回設定はWebのクイックスタートで行います。"
          },
          {
            "q": "承認なしでも動かせますか？",
            "a": "はい。ドキュメントは、安全装置を外すYOLOモードを任意で、信頼できる開発用マシン向けと説明しています。既定はsupervisedです。"
          },
          {
            "q": "ZeroClawは安定していますか？",
            "a": "1.0より前です。v0.9.1のノートには、廃止されたプロバイダーとツール、プラグインに移された2つのチャンネル、certificate ledgerのアップグレードという互換性のない変更が載っています。変更を見込み、まず重要でない環境で試してください。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": [
          "ZeroClawは、セルフホスト型のエージェントを運用でき、多くのチャットアプリから使える1つのアシスタントを、危険なシェルやファイル操作の前に承認を求める形で、Ollama、LM Studio、llama.cpp、vLLM、クラウドモデルで使いたい人に向いています。",
          "注意点：1.0より前でリリースノートに互換性のない変更が載っていること、シェルにアクセスできるエージェントは特権を持つプロセスで権限の設定に注意が要ること、PromptQuorumがzeroclaw.comでプライバシーポリシーも会社情報も見つけられなかったこと、そして実機でテストしていないことです。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[README](https://github.com/zeroclaw-labs/zeroclaw#readme) — 機能、インストールコマンド、ライセンス。",
          "[ドキュメント](https://docs.zeroclaw.com/master/ja/introduction.html) — プロバイダー、セキュリティ、セットアップ。",
          "[公式サイト](https://www.zeroclaw.com) — 位置づけ、プロバイダー、チャンネル。",
          "[リリース](https://github.com/zeroclaw-labs/zeroclaw/releases) — バージョンv0.9.1、リリースノート、インストーラー。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Hermes Agentレビュー](/ja/power-local-llm/hermes-agent-review) — 自己改善する永続メモリ付きのエージェント。",
          "[Ollamaレビュー](/ja/power-local-llm/ollama-review) — ZeroClawが使えるランタイム。",
          "[ローカルAIアプリ一覧](/ja/directory) — ほかのローカルAIツール。"
        ]
      }
    }
  },
  zh: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/zeroclaw-review-hero-zh.webp",
    "title": "ZeroClaw 评测：支持本地模型的个人 AI 智能体运行时",
    "seoTitle": "ZeroClaw 评测：Rust 个人 AI 智能体运行时",
    "intro": "ZeroClaw 是开源的个人 AI 智能体运行时，用 Rust 编写，以单一可执行文件发布。它通过 30 多个聊天渠道回复你，借助 Shell、浏览器和 HTTP 工具执行任务，并把这些工具放在审批和沙箱之后，也可通过 Ollama、LM Studio、llama.cpp 或 vLLM 使用本地模型。本评测涵盖安装、本地模型、数据处理和同类工具。",
    "metaDescription": "ZeroClaw 是 MIT 或 Apache-2.0 许可的个人 AI 智能体运行时，Rust 单一可执行文件，支持 30 多个聊天渠道，可通过 Ollama 使用本地模型。",
    "twitterDescription": "ZeroClaw 评测：开源个人 AI 智能体运行时，Rust 单一可执行文件，支持 30 多个聊天渠道和 Ollama 本地模型。已核对资料，未做实测。",
    "audience": "能自行运维自托管智能体、希望一个助手覆盖多个聊天应用、并要求在高风险 Shell 和文件操作前先审批的人，并且能接受尚未到 1.0 的项目。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "zeroclaw review",
    "targetKeywords": [
      "zeroclaw 评测",
      "zeroclaw ai 智能体",
      "zeroclaw ollama",
      "zeroclaw rust 智能体",
      "自托管 ai 智能体 rust"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**ZeroClaw 是按其 README 采用 MIT 或 Apache-2.0 许可的个人 AI 智能体运行时，以 Rust 单一可执行文件发布，可通过 Ollama、LM Studio、llama.cpp 或 vLLM 使用本地模型，但它是尚未到 1.0 的项目，变化很快。** 软件免费；模型用量由你选择的提供商计费，使用本地模型则只花自己的硬件成本。本评测基于仓库、文档和官网，没有做实测。",
    "quickAnswerTop": {
      "zh": {
        "question": "ZeroClaw 能用本地模型吗？",
        "answer": "能，文档是这样说的。提供商目录列出了无需 API 密钥的 Ollama，文档介绍了 LM Studio、llama.cpp、vLLM 和 SGLang 的专用插槽，官网也列出了同样的本地服务器。",
        "bullets": [
          "免费运行时：安装脚本、Homebrew、Docker，或适用于 macOS、Windows 和 Linux 的桌面安装包。",
          "默认自主级别为 supervised：文档称中等风险操作需要审批，高风险操作会被拦截。",
          "0.9.1 版尚未到 1.0，发布说明列出了升级前应阅读的不兼容变更。"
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
        "label": "获取 ZeroClaw",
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
        "label": "模型与本地设置",
        "anchor": "local-setup"
      },
      {
        "label": "隐私与局限",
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
            "text": "ZeroClaw 是自托管的开源个人 AI 智能体运行时，Rust 单一可执行文件，带聊天渠道、网页仪表盘、需审批的工具和沙箱。"
          },
          {
            "type": "plain-terms",
            "text": "你在 Mac、Windows 或 Linux 电脑、树莓派或 Docker 中安装一个程序，运行快速入门选定模型提供商，然后通过终端、仪表盘或聊天应用与智能体对话。"
          }
        ],
        "items": [
          "安装：一行脚本、Homebrew、Docker 或桌面安装包；`zeroclaw quickstart` 会生成可用配置。",
          "模型：Ollama、LM Studio、llama.cpp、vLLM 和云端提供商；README 在 Anthropic、OpenAI、Ollama 之外列出约 20 个，官网称有 70 多个提供商。",
          "渠道：README 称 30 多个，包括 Telegram、Discord、Matrix、邮件、语音和 Webhook，另有网页仪表盘和面向编辑器的 ACP。",
          "工具：Shell、浏览器、HTTP、硬件和 MCP 服务器，带审批、工作区限制和可选的工具回执。",
          "最新版本是 2026 年 12 月 13 日的 v0.9.1；仓库在 2026 年 12 月 23 日仍有提交。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取 ZeroClaw",
        "content": [
          "**用脚本、Homebrew 或 Docker 安装 ZeroClaw，或从 Releases 页面下载桌面安装包，然后运行快速入门选定模型提供商。**"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "官网",
            "链接": "[zeroclaw.com](https://www.zeroclaw.com)"
          },
          {
            "项目": "文档",
            "链接": "[ZeroClaw 文档](https://docs.zeroclaw.com/master/zh-CN/introduction.html)"
          },
          {
            "项目": "源代码",
            "链接": "[GitHub 上的 ZeroClaw](https://github.com/zeroclaw-labs/zeroclaw)"
          },
          {
            "项目": "发布页",
            "链接": "[ZeroClaw 发布页](https://github.com/zeroclaw-labs/zeroclaw/releases)"
          },
          {
            "项目": "快速入门",
            "链接": "[ZeroClaw 快速入门](https://docs.zeroclaw.com/master/zh-CN/getting-started/quickstart.html)"
          }
        ],
        "note": "README 列出了 Unix 的安装脚本（`curl ... | sh`，然后运行 `zeroclaw quickstart`）和 Windows 的预编译 PowerShell 方式；macOS 指南补充了 Homebrew（`brew install zeroclaw`），Windows 指南补充了 Docker 镜像（`ghcr.io/zeroclaw-labs/zeroclaw:latest`）。v0.9.1 发布还列出桌面安装包（`ZeroClaw.dmg`、`ZeroClaw-windows-x64-setup.exe`、`ZeroClaw-windows-x64.msi`、`ZeroClaw-linux-x86_64.AppImage`、`ZeroClaw-linux-amd64.deb`）；文档称桌面应用是本地网关之上的一层薄外壳。PromptQuorum 没有核查代码签名，也没有运行这些安装程序。未找到固定的硬件下限；官网称它可在小到树莓派的硬件上运行。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概览",
        "columns": [
          "项目",
          "ZeroClaw"
        ],
        "rows": [
          {
            "项目": "版本",
            "ZeroClaw": "v0.9.1"
          },
          {
            "项目": "最后更新",
            "ZeroClaw": "2026年12月23日"
          },
          {
            "项目": "许可证",
            "ZeroClaw": "MIT OR Apache-2.0"
          },
          {
            "项目": "平台",
            "ZeroClaw": "macOS、Windows、Linux、Docker、树莓派"
          },
          {
            "项目": "本地模型",
            "ZeroClaw": "Ollama、LM Studio、llama.cpp、vLLM"
          },
          {
            "项目": "价格",
            "ZeroClaw": "免费（模型用量由提供商计费）"
          },
          {
            "项目": "公司",
            "ZeroClaw": "ZeroClaw Labs；未找到地址"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "ZeroClaw 能做什么",
        "content": [
          "**ZeroClaw 是智能体运行时：一个用单个 TOML 文件配置的 Rust 可执行文件，负责连接模型提供商，通过聊天渠道联系你，并通过工具执行操作。** README 称一切都在你的机器上、用你的密钥、在你的工作区中运行。",
          "README 列出 30 多个渠道（Discord、Telegram、Matrix、邮件、语音、Webhook 和 CLI）、带网页仪表盘的 HTTP 与 WebSocket 网关（可聊天、浏览记忆、编辑配置、管理 cron 和查看工具），以及面向编辑器的 Agent Client Protocol。还提到硬件外设（树莓派、STM32、Arduino 和 ESP32 上的 GPIO、I2C、SPI 和 USB）以及由事件触发的标准操作流程。",
          "README 把 github.com/zeroclaw-labs/zeroclaw 称为唯一的官方仓库，并说其他冒用该名称的仓库与项目无关；本评测只涉及这个项目。"
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "模型与本地设置",
        "content": [
          "**运行 `zeroclaw quickstart`，选择提供商并写出可用配置；Ollama 不需要 API 密钥，LM Studio、llama.cpp、vLLM 和 SGLang 有本地服务器专用插槽。**"
        ],
        "columns": [
          "提供商",
          "资料中的说法"
        ],
        "rows": [
          {
            "提供商": "Ollama",
            "资料中的说法": "Ollama 原生聊天 API，无需 API 密钥（文档提供商目录）"
          },
          {
            "提供商": "LM Studio、llama.cpp、vLLM、SGLang",
            "资料中的说法": "带合理默认值的本地服务器专用插槽（文档）"
          },
          {
            "提供商": "云端提供商",
            "资料中的说法": "Anthropic、OpenAI 等；文档介绍了 OpenAI Codex 登录和 Claude setup-token 登录"
          },
          {
            "提供商": "路由",
            "资料中的说法": "提供商之间的回退链和路由（README）"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私与局限",
        "content": [
          "**项目文档称没有遥测、没有云端租户体系、没有许可证服务器，你的密钥和对话历史都留在你的机器上；PromptQuorum 没有核实这些说法，也没有检查网络流量。** 提示词仍会发送到你连接的模型提供商。"
        ],
        "items": [
          "使用 Ollama、LM Studio、llama.cpp 或 vLLM 时，推理可以留在你自己的机器上；使用云端提供商时，提示词会发送给该提供商，聊天消息则经过你接入的服务，例如 Telegram 或 Discord。",
          "文档把默认自主级别描述为 `supervised`：低风险工具直接运行，中等风险需要审批，高风险会被拦截。文档还介绍了工作区边界、命令策略、操作系统级沙箱和可选的加密工具回执；YOLO 模式会跳过安全关卡，文档称其用于可信的开发机。",
          "v0.9.1 发布说明链接了一条关于 Shell 路径检查的安全公告，发布称已修复；能访问 Shell 的智能体是特权进程，升级前请先阅读发布说明。",
          "PromptQuorum 在 zeroclaw.com 上没有找到隐私政策、条款、法律声明或关于页面，仓库只写了 ZeroClaw Labs，没有地址或国家。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "ZeroClaw 与同类工具对比",
        "content": [
          "这些也是需要自己运行的智能体。"
        ],
        "columns": [
          "工具",
          "适合场景",
          "价格"
        ],
        "rows": [
          {
            "工具": "ZeroClaw",
            "适合场景": "想要一个带多个聊天渠道、审批关卡和系统级沙箱的 Rust 单一可执行文件",
            "价格": "免费"
          },
          {
            "工具": "[Moltis](/zh/power-local-llm/moltis-review)",
            "适合场景": "想要一个带语音、记忆、沙箱命令和聊天渠道的 Rust 单一可执行文件",
            "价格": "免费"
          },
          {
            "工具": "[Hermes Agent](/zh/power-local-llm/hermes-agent-review)",
            "适合场景": "想要带持久记忆、能自我改进的智能体",
            "价格": "免费"
          },
          {
            "工具": "[PicoClaw](/zh/power-local-llm/picoclaw-review)",
            "适合场景": "想要面向低成本开发板和旧手机的小型 Go 智能体",
            "价格": "免费"
          },
          {
            "工具": "[QwenPaw](/zh/power-local-llm/qwenpaw-review)",
            "适合场景": "想要长期记忆、技能和桌面应用",
            "价格": "免费"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "ZeroClaw 免费吗？",
            "a": "软件以 MIT 或 Apache 2.0（可任选）开源，可免费运行。模型用量由你接入的提供商计费；本地模型只花你自己的硬件和电费。"
          },
          {
            "q": "有桌面应用吗？",
            "a": "v0.9.1 发布列出了适用于 macOS、Windows 和 Linux 的桌面安装包。文档称该应用是本地网关之上的外壳，会复用或启动 ZeroClaw 守护进程，首次设置在网页快速入门中完成。"
          },
          {
            "q": "能不经审批运行吗？",
            "a": "可以。文档把跳过安全关卡的 YOLO 模式描述为可选项，用于可信的开发机；默认是 supervised。"
          },
          {
            "q": "ZeroClaw 稳定吗？",
            "a": "它尚未到 1.0。v0.9.1 的说明列出了不兼容变更：移除了一个提供商和工具，两个渠道迁到插件，certificate ledger 需要升级。请预期会有变化，先在非关键环境中试用。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "ZeroClaw 适合能自行运维自托管智能体、希望一个助手覆盖多个聊天应用、并要求在高风险 Shell 和文件操作前先审批，且使用 Ollama、LM Studio、llama.cpp、vLLM 或云端模型的人。",
          "需要注意：它尚未到 1.0，发布说明列出了不兼容变更；能访问 Shell 的智能体是特权进程，需要谨慎设置权限；PromptQuorum 在 zeroclaw.com 上没有找到隐私政策和公司信息；PromptQuorum 也没有做实测。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[README](https://github.com/zeroclaw-labs/zeroclaw#readme) — 功能、安装命令、许可证。",
          "[文档](https://docs.zeroclaw.com/master/zh-CN/introduction.html) — 提供商、安全、设置。",
          "[官网](https://www.zeroclaw.com) — 定位、提供商、渠道。",
          "[发布页](https://github.com/zeroclaw-labs/zeroclaw/releases) — v0.9.1 版本、发布说明和安装文件。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Hermes Agent 评测](/zh/power-local-llm/hermes-agent-review) — 具备持久记忆、可自我改进的智能体。",
          "[Ollama 评测](/zh/power-local-llm/ollama-review) — ZeroClaw 可使用的运行时。",
          "[本地 AI 应用目录](/zh/directory) — 更多本地 AI 工具。"
        ]
      }
    }
  },
  pt: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/zeroclaw-review-hero-pt.webp",
    "title": "ZeroClaw: análise do ambiente de agente de IA pessoal com modelos locais",
    "seoTitle": "ZeroClaw: análise do agente de IA pessoal em Rust",
    "intro": "O ZeroClaw é um ambiente de execução de agente de IA pessoal de código aberto, escrito em Rust e distribuído como um único binário. Ele responde em mais de 30 canais de chat, age com ferramentas de shell, navegador e HTTP atrás de aprovações e sandboxes e pode usar modelos locais com Ollama, LM Studio, llama.cpp ou vLLM. Esta análise cobre instalação, modelos locais, tratamento de dados e alternativas.",
    "metaDescription": "ZeroClaw: ambiente de agente de IA pessoal (MIT ou Apache-2.0) em um binário Rust, com mais de 30 canais de chat, aprovações e modelos locais via Ollama.",
    "twitterDescription": "Análise do ZeroClaw: ambiente de agente de IA pessoal de código aberto em um binário Rust, com mais de 30 canais de chat e modelos locais via Ollama. Fontes conferidas, sem teste prático.",
    "audience": "Pessoas à vontade com um agente auto-hospedado que querem um assistente em vários apps de chat, com aprovação antes de ações de shell e arquivos de risco, e que aceitam um projeto anterior à versão 1.0.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "zeroclaw review",
    "targetKeywords": [
      "análise zeroclaw",
      "zeroclaw agente ia",
      "zeroclaw ollama",
      "zeroclaw agente rust",
      "agente de ia auto-hospedado rust"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O ZeroClaw é um ambiente de agente de IA pessoal com licença MIT ou Apache-2.0 segundo o README, distribuído como um binário Rust, que pode usar modelos locais com Ollama, LM Studio, llama.cpp ou vLLM, mas é um projeto anterior à versão 1.0 que muda rápido.** O software é gratuito; o uso de modelos é cobrado pelo provedor escolhido, ou custa apenas o seu próprio hardware com um modelo local. Esta análise se baseia no repositório, na documentação e no site, não em testes práticos.",
    "quickAnswerTop": {
      "pt": {
        "question": "O ZeroClaw funciona com modelos locais?",
        "answer": "Sim, segundo a documentação. O catálogo de provedores lista o Ollama sem chave de API, a documentação descreve slots próprios para LM Studio, llama.cpp, vLLM e SGLang, e o site cita os mesmos servidores locais.",
        "bullets": [
          "Ambiente gratuito: script de instalação, Homebrew, Docker ou pacotes de desktop para macOS, Windows e Linux.",
          "A autonomia padrão é “supervised”: segundo a documentação, ações de risco médio pedem aprovação e as de risco alto são bloqueadas.",
          "A versão 0.9.1 é anterior à 1.0, e suas notas de versão listam mudanças incompatíveis que convém ler antes de atualizar."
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
        "label": "Obter o ZeroClaw",
        "anchor": "get-it"
      },
      {
        "label": "Visão geral",
        "anchor": "at-a-glance"
      },
      {
        "label": "O que ele faz",
        "anchor": "what-is"
      },
      {
        "label": "Modelos e configuração local",
        "anchor": "local-setup"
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
            "text": "O ZeroClaw é um ambiente de agente de IA pessoal, auto-hospedado e de código aberto, em um binário Rust, com canais de chat, painel web, ferramentas com aprovação e sandboxes."
          },
          {
            "type": "plain-terms",
            "text": "Você instala um programa em um Mac, em um computador com Windows ou Linux, em um Raspberry Pi ou no Docker, executa o quickstart para escolher um provedor de modelos e depois fala com o agente pelo terminal, pelo painel ou por apps de chat."
          }
        ],
        "items": [
          "Instalação: um script de uma linha, Homebrew, Docker ou pacotes de desktop; `zeroclaw quickstart` gera uma configuração funcional.",
          "Modelos: Ollama, LM Studio, llama.cpp, vLLM e provedores na nuvem; o README cita cerca de 20 provedores além de Anthropic, OpenAI e Ollama, e o site conta mais de 70.",
          "Canais: mais de 30 segundo o README, incluindo Telegram, Discord, Matrix, e-mail, voz e webhooks, além de um painel web e ACP para editores.",
          "Ferramentas: shell, navegador, HTTP, hardware e servidores MCP, com aprovações, limites de workspace e recibos de ferramentas opcionais.",
          "A versão mais recente é a v0.9.1, de 13 de dezembro de 2026; o repositório ainda recebeu commits em 23 de dezembro de 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obter o ZeroClaw",
        "content": [
          "**Instale o ZeroClaw com o script, o Homebrew ou o Docker, ou baixe um pacote de desktop na página de Releases, e execute o quickstart para escolher um provedor de modelos.**"
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Site",
            "Link": "[zeroclaw.com](https://www.zeroclaw.com)"
          },
          {
            "Item": "Documentação",
            "Link": "[Documentação do ZeroClaw](https://docs.zeroclaw.com/master/en/introduction.html)"
          },
          {
            "Item": "Código-fonte",
            "Link": "[ZeroClaw no GitHub](https://github.com/zeroclaw-labs/zeroclaw)"
          },
          {
            "Item": "Releases",
            "Link": "[Releases do ZeroClaw](https://github.com/zeroclaw-labs/zeroclaw/releases)"
          },
          {
            "Item": "Início rápido",
            "Link": "[Quickstart do ZeroClaw](https://docs.zeroclaw.com/master/en/getting-started/quickstart.html)"
          }
        ],
        "note": "O README indica um script de instalação para Unix (`curl ... | sh`, depois `zeroclaw quickstart`) e um caminho PowerShell pré-compilado para Windows; o guia do macOS acrescenta o Homebrew (`brew install zeroclaw`) e o do Windows uma imagem Docker (`ghcr.io/zeroclaw-labs/zeroclaw:latest`). A versão v0.9.1 também lista pacotes de desktop (`ZeroClaw.dmg`, `ZeroClaw-windows-x64-setup.exe`, `ZeroClaw-windows-x64.msi`, `ZeroClaw-linux-x86_64.AppImage`, `ZeroClaw-linux-amd64.deb`); segundo a documentação, o app de desktop é uma camada fina sobre um gateway local. O PromptQuorum não verificou a assinatura do código nem executou os instaladores. Não foi encontrado um requisito mínimo fixo de hardware; o site diz que ele roda em hardware tão pequeno quanto um Raspberry Pi."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Visão geral",
        "columns": [
          "Atributo",
          "ZeroClaw"
        ],
        "rows": [
          {
            "Atributo": "Versão",
            "ZeroClaw": "v0.9.1"
          },
          {
            "Atributo": "Última atualização",
            "ZeroClaw": "23 de dezembro de 2026"
          },
          {
            "Atributo": "Licença",
            "ZeroClaw": "MIT OR Apache-2.0"
          },
          {
            "Atributo": "Plataforma",
            "ZeroClaw": "macOS, Windows, Linux, Docker, Raspberry Pi"
          },
          {
            "Atributo": "Modelos locais",
            "ZeroClaw": "Ollama, LM Studio, llama.cpp, vLLM"
          },
          {
            "Atributo": "Preço",
            "ZeroClaw": "Grátis (uso de modelos cobrado pelo seu provedor)"
          },
          {
            "Atributo": "Empresa",
            "ZeroClaw": "ZeroClaw Labs; nenhum endereço encontrado"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "O que o ZeroClaw faz",
        "content": [
          "**O ZeroClaw é um ambiente de execução de agentes: um único binário Rust, configurado com um arquivo TOML, que conversa com provedores de modelos, chega até você por canais de chat e age por meio de ferramentas.** Segundo o README, tudo roda na sua máquina, com as suas chaves, no seu workspace.",
          "O README lista mais de 30 canais (Discord, Telegram, Matrix, e-mail, voz, webhooks e uma CLI), um gateway HTTP e WebSocket com painel web para chat, consulta de memória, edição de configuração, gestão de cron e inspeção de ferramentas, e o Agent Client Protocol para editores. Também cita periféricos de hardware (GPIO, I2C, SPI e USB em Raspberry Pi, STM32, Arduino e ESP32) e procedimentos operacionais padrão acionados por eventos.",
          "O README aponta github.com/zeroclaw-labs/zeroclaw como o único repositório oficial e diz que outros repositórios que usam o nome não são afiliados; esta análise cobre somente esse projeto."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Modelos e configuração local",
        "content": [
          "**Execute `zeroclaw quickstart`, escolha um provedor e escreva uma configuração funcional; o Ollama não precisa de chave de API, e LM Studio, llama.cpp, vLLM e SGLang têm slots próprios para servidores locais.**"
        ],
        "columns": [
          "Provedor",
          "O que dizem as fontes"
        ],
        "rows": [
          {
            "Provedor": "Ollama",
            "O que dizem as fontes": "API de chat nativa do Ollama, sem chave de API (catálogo de provedores da documentação)"
          },
          {
            "Provedor": "LM Studio, llama.cpp, vLLM, SGLang",
            "O que dizem as fontes": "Slots próprios para servidores locais com padrões sensatos (documentação)"
          },
          {
            "Provedor": "Provedores na nuvem",
            "O que dizem as fontes": "Anthropic, OpenAI e outros; o login com OpenAI Codex e o token de configuração do Claude estão documentados"
          },
          {
            "Provedor": "Roteamento",
            "O que dizem as fontes": "Cadeias de fallback e roteamento entre provedores (README)"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e limites",
        "content": [
          "**A documentação do projeto diz que não há telemetria, locação em nuvem nem servidor de licenças, e que suas chaves e seu histórico de conversas ficam na sua máquina; o PromptQuorum não verificou essas afirmações nem inspecionou o tráfego de rede.** Os prompts continuam indo para o provedor de modelos que você conectar."
        ],
        "items": [
          "Com Ollama, LM Studio, llama.cpp ou vLLM, a inferência pode ficar na sua própria máquina; com um provedor na nuvem, os prompts vão para esse provedor, e as mensagens de chat passam pelo serviço que você conectar, como Telegram ou Discord.",
          "A documentação descreve a autonomia padrão como `supervised`: ferramentas de risco baixo rodam, as de risco médio pedem aprovação e as de risco alto são bloqueadas. Ela também descreve limites de workspace, política de comandos, sandboxes no nível do sistema operacional e recibos criptográficos de ferramentas opcionais; o modo YOLO pula as barreiras de segurança e está documentado para máquinas de desenvolvimento confiáveis.",
          "As notas da versão v0.9.1 apontam um aviso de segurança sobre uma verificação de caminho no shell que, segundo a versão, foi corrigida; um agente com acesso ao shell é um processo privilegiado, então leia as notas antes de atualizar.",
          "O PromptQuorum não encontrou em zeroclaw.com política de privacidade, termos, aviso legal nem página “sobre”, e o repositório cita a ZeroClaw Labs sem endereço ou país."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "ZeroClaw e alternativas",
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
            "Ferramenta": "ZeroClaw",
            "Escolha se": "Você quer um binário Rust com muitos canais de chat, barreiras de aprovação e sandboxes do sistema operacional",
            "Preço": "Grátis"
          },
          {
            "Ferramenta": "[Moltis](/pt/power-local-llm/moltis-review)",
            "Escolha se": "Você quer um binário Rust com voz, memória, comandos em sandbox e canais de chat",
            "Preço": "Grátis"
          },
          {
            "Ferramenta": "[Hermes Agent](/pt/power-local-llm/hermes-agent-review)",
            "Escolha se": "Você quer um agente que se aprimora sozinho, com memória persistente",
            "Preço": "Grátis"
          },
          {
            "Ferramenta": "[PicoClaw](/pt/power-local-llm/picoclaw-review)",
            "Escolha se": "Você quer um agente pequeno em Go para placas baratas e celulares antigos",
            "Preço": "Grátis"
          },
          {
            "Ferramenta": "[QwenPaw](/pt/power-local-llm/qwenpaw-review)",
            "Escolha se": "Você quer memória de longo prazo, skills e um app de desktop",
            "Preço": "Grátis"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O ZeroClaw é gratuito?",
            "a": "O software é de código aberto sob MIT ou Apache 2.0, à sua escolha, e gratuito para executar. O uso de modelos é cobrado pelo provedor conectado; um modelo local custa apenas o seu próprio hardware e a energia."
          },
          {
            "q": "Existe um app de desktop?",
            "a": "A versão v0.9.1 lista pacotes de desktop para macOS, Windows e Linux. Segundo a documentação, o app é uma camada sobre um gateway local que reutiliza ou inicia o daemon do ZeroClaw, com a primeira configuração no Quickstart web."
          },
          {
            "q": "Ele pode rodar sem aprovações?",
            "a": "Sim. A documentação descreve o modo YOLO, que pula as barreiras de segurança, como opcional e pensado para máquinas de desenvolvimento confiáveis; o padrão é supervised."
          },
          {
            "q": "O ZeroClaw é estável?",
            "a": "Ele é anterior à versão 1.0. As notas da v0.9.1 listam mudanças incompatíveis: um provedor e uma ferramenta removidos, dois canais movidos para plugins e uma atualização do certificate ledger. Espere mudanças e teste primeiro em uma instalação não crítica."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O ZeroClaw serve para quem está à vontade com um agente auto-hospedado e quer um assistente em vários apps de chat, com aprovação antes de ações de shell e arquivos de risco, em Ollama, LM Studio, llama.cpp, vLLM ou modelos na nuvem.",
          "As ressalvas: é anterior à versão 1.0 e suas notas de versão listam mudanças incompatíveis, um agente com acesso ao shell é um processo privilegiado que exige permissões bem ajustadas, o PromptQuorum não encontrou em zeroclaw.com política de privacidade nem dados da empresa e não testou o software."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[README](https://github.com/zeroclaw-labs/zeroclaw#readme) — recursos, comandos de instalação, licença.",
          "[Documentação](https://docs.zeroclaw.com/master/en/introduction.html) — provedores, segurança, configuração.",
          "[Site](https://www.zeroclaw.com) — posicionamento, provedores, canais.",
          "[Releases](https://github.com/zeroclaw-labs/zeroclaw/releases) — versão v0.9.1, notas de versão e arquivos de instalação."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Análise do Hermes Agent](/pt/power-local-llm/hermes-agent-review) — um agente que se aprimora sozinho, com memória persistente.",
          "[Análise do Ollama](/pt/power-local-llm/ollama-review) — um ambiente que o ZeroClaw pode usar.",
          "[Diretório de apps de IA local](/pt/directory) — mais ferramentas de IA local."
        ]
      }
    }
  },
  ar: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/zeroclaw-review-hero-ar.webp",
    "title": "مراجعة ZeroClaw: بيئة تشغيل وكيل ذكاء اصطناعي شخصي تدعم النماذج المحلية",
    "seoTitle": "مراجعة ZeroClaw: وكيل ذكاء اصطناعي شخصي بلغة Rust",
    "intro": "ZeroClaw بيئة تشغيل وكيل ذكاء اصطناعي شخصي مفتوحة المصدر، مكتوبة بلغة Rust ومتاحة كملف تنفيذي واحد. يرد عليك عبر أكثر من 30 قناة دردشة، وينفّذ المهام بأدوات الصدفة والمتصفح وHTTP خلف موافقات وبيئات معزولة، ويمكنه استخدام النماذج المحلية عبر Ollama أو LM Studio أو llama.cpp أو vLLM. تغطي هذه المراجعة التثبيت والنماذج المحلية ومعالجة البيانات والبدائل.",
    "metaDescription": "ZeroClaw بيئة وكيل ذكاء اصطناعي شخصي برخصة MIT أو Apache-2.0 في ملف Rust واحد، بأكثر من 30 قناة دردشة وموافقات للأدوات ونماذج محلية عبر Ollama.",
    "twitterDescription": "مراجعة ZeroClaw: بيئة وكيل ذكاء اصطناعي شخصي مفتوحة المصدر في ملف Rust واحد بأكثر من 30 قناة دردشة ونماذج محلية عبر Ollama. المصادر مراجعة دون اختبار عملي.",
    "audience": "من يرتاحون لتشغيل وكيل مستضاف ذاتياً ويريدون مساعداً واحداً عبر تطبيقات دردشة كثيرة مع موافقة قبل إجراءات الصدفة والملفات الخطرة، ويقبلون مشروعاً لم يصل بعد إلى الإصدار 1.0.",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "zeroclaw review",
    "targetKeywords": [
      "مراجعة zeroclaw",
      "zeroclaw وكيل ذكاء اصطناعي",
      "zeroclaw ollama",
      "zeroclaw وكيل rust",
      "وكيل ذكاء اصطناعي مستضاف ذاتياً rust"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**ZeroClaw بيئة وكيل ذكاء اصطناعي شخصي برخصة MIT أو Apache-2.0 وفق README، تأتي كملف Rust تنفيذي واحد ويمكنها استخدام النماذج المحلية عبر Ollama أو LM Studio أو llama.cpp أو vLLM، لكنه مشروع لم يصل بعد إلى الإصدار 1.0 ويتغير بسرعة.** البرنامج مجاني؛ وتحاسبك على استخدام النماذج الجهة التي تختارها، أو تتحمل فقط تكلفة جهازك مع نموذج محلي. تعتمد هذه المراجعة على المستودع والتوثيق والموقع، لا على اختبار عملي.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يعمل ZeroClaw مع النماذج المحلية؟",
        "answer": "نعم، وفق التوثيق. يدرج كتالوج المزوّدين Ollama بلا مفتاح API، ويصف التوثيق خانات مخصصة لـ LM Studio وllama.cpp وvLLM وSGLang، ويذكر الموقع الخوادم المحلية نفسها.",
        "bullets": [
          "بيئة مجانية: سكربت تثبيت أو Homebrew أو Docker أو حزم سطح المكتب لأنظمة macOS وWindows وLinux.",
          "الاستقلالية الافتراضية هي «supervised»: وفق التوثيق، تطلب الإجراءات متوسطة الخطورة موافقة وتُحظر الإجراءات عالية الخطورة.",
          "الإصدار 0.9.1 سابق للإصدار 1.0، وتذكر ملاحظات إصداره تغييرات غير متوافقة ينبغي قراءتها قبل التحديث."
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
        "label": "الحصول على ZeroClaw",
        "anchor": "get-it"
      },
      {
        "label": "نظرة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "ما يفعله",
        "anchor": "what-is"
      },
      {
        "label": "النماذج والإعداد المحلي",
        "anchor": "local-setup"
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
            "text": "ZeroClaw بيئة وكيل ذكاء اصطناعي شخصي مستضافة ذاتياً ومفتوحة المصدر في ملف Rust تنفيذي واحد، مع قنوات دردشة ولوحة ويب وأدوات تتطلب موافقة وبيئات معزولة."
          },
          {
            "type": "plain-terms",
            "text": "تثبّت برنامجاً واحداً على جهاز Mac أو Windows أو Linux أو Raspberry Pi أو داخل Docker، وتشغّل البدء السريع لاختيار مزوّد النماذج، ثم تتحدث إلى الوكيل من الطرفية أو اللوحة أو تطبيقات الدردشة."
          }
        ],
        "items": [
          "التثبيت: سكربت بسطر واحد أو Homebrew أو Docker أو حزم سطح المكتب؛ ويكتب `zeroclaw quickstart` إعداداً صالحاً للعمل.",
          "النماذج: Ollama وLM Studio وllama.cpp وvLLM ومزوّدو السحابة؛ يذكر README نحو 20 مزوّداً إضافة إلى Anthropic وOpenAI وOllama، ويعدّ الموقع أكثر من 70.",
          "القنوات: أكثر من 30 وفق README، منها Telegram وDiscord وMatrix والبريد والصوت وWebhook، إضافة إلى لوحة ويب وبروتوكول ACP للمحررات.",
          "الأدوات: الصدفة والمتصفح وHTTP والعتاد وخوادم MCP، مع موافقات وحدود لمساحة العمل وإيصالات أدوات اختيارية.",
          "أحدث إصدار هو v0.9.1 بتاريخ 13 ديسمبر 2026؛ وما زال المستودع يتلقى إيداعات في 23 ديسمبر 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على ZeroClaw",
        "content": [
          "**ثبّت ZeroClaw بالسكربت أو Homebrew أو Docker، أو نزّل حزمة سطح المكتب من صفحة الإصدارات، ثم شغّل البدء السريع لاختيار مزوّد النماذج.**"
        ],
        "columns": [
          "البند",
          "الرابط"
        ],
        "rows": [
          {
            "البند": "الموقع",
            "الرابط": "[zeroclaw.com](https://www.zeroclaw.com)"
          },
          {
            "البند": "التوثيق",
            "الرابط": "[توثيق ZeroClaw](https://docs.zeroclaw.com/master/en/introduction.html)"
          },
          {
            "البند": "الشيفرة المصدرية",
            "الرابط": "[ZeroClaw على GitHub](https://github.com/zeroclaw-labs/zeroclaw)"
          },
          {
            "البند": "الإصدارات",
            "الرابط": "[إصدارات ZeroClaw](https://github.com/zeroclaw-labs/zeroclaw/releases)"
          },
          {
            "البند": "البدء السريع",
            "الرابط": "[البدء السريع في ZeroClaw](https://docs.zeroclaw.com/master/en/getting-started/quickstart.html)"
          }
        ],
        "note": "يذكر README سكربت تثبيت لأنظمة Unix (`curl ... | sh` ثم `zeroclaw quickstart`) ومساراً مبنياً مسبقاً عبر PowerShell لنظام Windows؛ ويضيف دليل macOS أداة Homebrew (`brew install zeroclaw`) ودليل Windows صورة Docker (`ghcr.io/zeroclaw-labs/zeroclaw:latest`). كما يدرج الإصدار v0.9.1 حزم سطح المكتب (`ZeroClaw.dmg` و`ZeroClaw-windows-x64-setup.exe` و`ZeroClaw-windows-x64.msi` و`ZeroClaw-linux-x86_64.AppImage` و`ZeroClaw-linux-amd64.deb`)؛ ووفق التوثيق فإن تطبيق سطح المكتب غلاف رقيق فوق بوابة محلية. لم يتحقق PromptQuorum من توقيع الشيفرة ولم يشغّل المثبّتات. لم يُعثر على حد أدنى ثابت للعتاد؛ ويقول الموقع إنه يعمل على عتاد صغير بحجم Raspberry Pi."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "نظرة سريعة",
        "columns": [
          "البند",
          "ZeroClaw"
        ],
        "rows": [
          {
            "البند": "الإصدار",
            "ZeroClaw": "v0.9.1"
          },
          {
            "البند": "آخر تحديث",
            "ZeroClaw": "23 ديسمبر 2026"
          },
          {
            "البند": "الرخصة",
            "ZeroClaw": "MIT OR Apache-2.0"
          },
          {
            "البند": "المنصة",
            "ZeroClaw": "macOS وWindows وLinux وDocker وRaspberry Pi"
          },
          {
            "البند": "النماذج المحلية",
            "ZeroClaw": "Ollama وLM Studio وllama.cpp وvLLM"
          },
          {
            "البند": "السعر",
            "ZeroClaw": "مجاني (استخدام النماذج يحاسبك عليه مزوّدك)"
          },
          {
            "البند": "الشركة",
            "ZeroClaw": "ZeroClaw Labs؛ لم يُعثر على عنوان"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "ما يفعله ZeroClaw",
        "content": [
          "**ZeroClaw بيئة تشغيل للوكلاء: ملف Rust تنفيذي واحد يُضبط بملف TOML واحد، يتحدث مع مزوّدي النماذج ويصل إليك عبر قنوات الدردشة وينفّذ المهام عبر الأدوات.** وفق README، يعمل كل شيء على جهازك بمفاتيحك وفي مساحة عملك.",
          "يدرج README أكثر من 30 قناة (Discord وTelegram وMatrix والبريد والصوت وWebhook وCLI)، وبوابة HTTP وWebSocket بلوحة ويب للدردشة وتصفح الذاكرة وتحرير الإعدادات وإدارة cron وفحص الأدوات، وبروتوكول Agent Client Protocol للمحررات. ويذكر أيضاً أجهزة طرفية (GPIO وI2C وSPI وUSB على Raspberry Pi وSTM32 وArduino وESP32) وإجراءات تشغيل قياسية تُطلق بالأحداث.",
          "يسمّي README المستودع github.com/zeroclaw-labs/zeroclaw المستودع الرسمي الوحيد، ويقول إن المستودعات الأخرى التي تدّعي الاسم غير تابعة للمشروع؛ وتغطي هذه المراجعة هذا المشروع وحده."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "النماذج والإعداد المحلي",
        "content": [
          "**شغّل `zeroclaw quickstart` واختر مزوّداً واكتب إعداداً صالحاً؛ لا يحتاج Ollama إلى مفتاح API، ولكل من LM Studio وllama.cpp وvLLM وSGLang خانة مخصصة للخوادم المحلية.**"
        ],
        "columns": [
          "المزوّد",
          "ما تقوله المصادر"
        ],
        "rows": [
          {
            "المزوّد": "Ollama",
            "ما تقوله المصادر": "واجهة الدردشة الأصلية في Ollama بلا مفتاح API (كتالوج المزوّدين في التوثيق)"
          },
          {
            "المزوّد": "LM Studio وllama.cpp وvLLM وSGLang",
            "ما تقوله المصادر": "خانات مخصصة للخوادم المحلية بقيم افتراضية معقولة (التوثيق)"
          },
          {
            "المزوّد": "مزوّدو السحابة",
            "ما تقوله المصادر": "Anthropic وOpenAI وغيرهما؛ ويوثّق تسجيل الدخول عبر OpenAI Codex وتسجيل الدخول برمز إعداد Claude"
          },
          {
            "المزوّد": "التوجيه",
            "ما تقوله المصادر": "سلاسل احتياطية وتوجيه بين المزوّدين (README)"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية والقيود",
        "content": [
          "**يقول توثيق المشروع إنه لا توجد قياسات عن بُعد ولا إيجار سحابي ولا خادم تراخيص، وإن مفاتيحك وسجل محادثاتك يبقيان على جهازك؛ لم يتحقق PromptQuorum من هذه الادعاءات ولم يفحص حركة الشبكة.** وتظل المطالبات تذهب إلى مزوّد النماذج الذي تربطه."
        ],
        "items": [
          "مع Ollama أو LM Studio أو llama.cpp أو vLLM يمكن أن يبقى الاستدلال على جهازك؛ ومع مزوّد سحابي تذهب المطالبات إلى ذلك المزوّد، وتمر رسائل الدردشة عبر الخدمة التي تربطها مثل Telegram أو Discord.",
          "يصف التوثيق الاستقلالية الافتراضية بأنها `supervised`: تعمل الأدوات منخفضة الخطورة، وتطلب متوسطة الخطورة موافقة، وتُحظر عالية الخطورة. ويصف كذلك حدود مساحة العمل وسياسة الأوامر وبيئات معزولة على مستوى نظام التشغيل وإيصالات أدوات مشفرة اختيارية؛ أما وضع YOLO فيتجاوز بوابات الأمان وهو موثّق لأجهزة التطوير الموثوقة.",
          "تربط ملاحظات الإصدار v0.9.1 بتنبيه أمني عن فحص مسار في الصدفة يقول الإصدار إنه أصلحه؛ والوكيل ذو الوصول إلى الصدفة عملية ذات امتيازات، فاقرأ ملاحظات الإصدار قبل التحديث.",
          "لم يجد PromptQuorum على zeroclaw.com سياسة خصوصية ولا شروطاً ولا إشعاراً قانونياً ولا صفحة تعريفية، ويذكر المستودع ZeroClaw Labs دون عنوان أو بلد."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "ZeroClaw مقابل البدائل",
        "content": [
          "هذه أيضاً وكلاء تشغّلهم بنفسك."
        ],
        "columns": [
          "الأداة",
          "اخترها إذا",
          "السعر"
        ],
        "rows": [
          {
            "الأداة": "ZeroClaw",
            "اخترها إذا": "تريد ملف Rust تنفيذياً واحداً بقنوات دردشة كثيرة وبوابات موافقة وبيئات معزولة من نظام التشغيل",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[Moltis](/ar/power-local-llm/moltis-review)",
            "اخترها إذا": "تريد ملف Rust تنفيذياً واحداً بالصوت والذاكرة وأوامر البيئة المعزولة وقنوات الدردشة",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[Hermes Agent](/ar/power-local-llm/hermes-agent-review)",
            "اخترها إذا": "تريد وكيلاً يحسّن نفسه بذاكرة دائمة",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[PicoClaw](/ar/power-local-llm/picoclaw-review)",
            "اخترها إذا": "تريد وكيلاً صغيراً بلغة Go للوحات الرخيصة والهواتف القديمة",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[QwenPaw](/ar/power-local-llm/qwenpaw-review)",
            "اخترها إذا": "تريد ذاكرة طويلة المدى ومهارات وتطبيق سطح مكتب",
            "السعر": "مجاني"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل ZeroClaw مجاني؟",
            "a": "البرنامج مفتوح المصدر برخصة MIT أو Apache 2.0 حسب اختيارك، ويمكن تشغيله مجاناً. يحاسبك على استخدام النماذج المزوّد الذي تربطه؛ والنموذج المحلي لا يكلّفك إلا جهازك والكهرباء."
          },
          {
            "q": "هل يوجد تطبيق لسطح المكتب؟",
            "a": "يدرج الإصدار v0.9.1 حزم سطح المكتب لأنظمة macOS وWindows وLinux. ووفق التوثيق فإن التطبيق غلاف فوق بوابة محلية يعيد استخدام خدمة ZeroClaw الخلفية أو يشغّلها، مع الإعداد الأول في البدء السريع عبر الويب."
          },
          {
            "q": "هل يمكن تشغيله دون موافقات؟",
            "a": "نعم. يصف التوثيق وضع YOLO الذي يتجاوز بوابات الأمان بأنه اختياري ومخصص لأجهزة التطوير الموثوقة؛ والوضع الافتراضي هو supervised."
          },
          {
            "q": "هل ZeroClaw مستقر؟",
            "a": "إنه سابق للإصدار 1.0. تذكر ملاحظات v0.9.1 تغييرات غير متوافقة: إزالة مزوّد وأداة، ونقل قناتين إلى إضافات، وترقية certificate ledger. توقّع تغييرات وجرّبه أولاً على إعداد غير حرج."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": [
          "يناسب ZeroClaw من يرتاحون لتشغيل وكيل مستضاف ذاتياً ويريدون مساعداً واحداً عبر تطبيقات دردشة كثيرة مع موافقة قبل إجراءات الصدفة والملفات الخطرة، على Ollama أو LM Studio أو llama.cpp أو vLLM أو نماذج سحابية.",
          "التحفظات: المشروع سابق للإصدار 1.0 وتذكر ملاحظات إصداره تغييرات غير متوافقة، والوكيل ذو الوصول إلى الصدفة عملية ذات امتيازات تتطلب ضبطاً دقيقاً للأذونات، ولم يجد PromptQuorum على zeroclaw.com سياسة خصوصية ولا بيانات عن الشركة، ولم يختبر البرنامج."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[README](https://github.com/zeroclaw-labs/zeroclaw#readme) — الميزات وأوامر التثبيت والرخصة.",
          "[التوثيق](https://docs.zeroclaw.com/master/en/introduction.html) — المزوّدون والأمان والإعداد.",
          "[الموقع](https://www.zeroclaw.com) — التموضع والمزوّدون والقنوات.",
          "[الإصدارات](https://github.com/zeroclaw-labs/zeroclaw/releases) — الإصدار v0.9.1 وملاحظات الإصدار وملفات التثبيت."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة Hermes Agent](/ar/power-local-llm/hermes-agent-review) — وكيل يحسّن نفسه بذاكرة دائمة.",
          "[مراجعة Ollama](/ar/power-local-llm/ollama-review) — بيئة تشغيل يمكن لـ ZeroClaw استخدامها.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — مزيد من أدوات الذكاء الاصطناعي المحلي."
        ]
      }
    }
  },
  ko: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/zeroclaw-review-hero-ko.webp",
    "title": "ZeroClaw 리뷰: 로컬 모델을 지원하는 개인용 AI 에이전트 런타임",
    "seoTitle": "ZeroClaw 리뷰: Rust 기반 개인용 AI 에이전트",
    "intro": "ZeroClaw는 Rust로 작성되어 실행 파일 하나로 배포되는 오픈소스 개인용 AI 에이전트 런타임입니다. 30개 이상의 채팅 채널로 응답하고, 셸·브라우저·HTTP 도구를 승인과 샌드박스 뒤에서 실행하며, Ollama, LM Studio, llama.cpp, vLLM을 통해 로컬 모델도 쓸 수 있습니다. 이 리뷰는 설치, 로컬 모델, 데이터 처리, 대안을 다룹니다.",
    "metaDescription": "ZeroClaw는 MIT 또는 Apache-2.0 라이선스의 개인용 AI 에이전트 런타임입니다. Rust 실행 파일 하나로 30개 이상의 채팅 채널과 Ollama 로컬 모델을 지원합니다.",
    "twitterDescription": "ZeroClaw 리뷰: Rust 실행 파일 하나로 동작하는 오픈소스 개인용 AI 에이전트 런타임. 30개 이상의 채팅 채널과 Ollama 로컬 모델을 지원합니다. 자료로 확인했으며 직접 테스트하지는 않았습니다.",
    "audience": "셀프 호스팅 에이전트를 운영할 수 있고, 여러 채팅 앱에서 쓰는 어시스턴트 하나를 원하며, 위험한 셸·파일 작업 전에 승인을 받고 싶고, 1.0 이전 프로젝트를 받아들일 수 있는 사람.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "zeroclaw review",
    "targetKeywords": [
      "zeroclaw 리뷰",
      "zeroclaw ai 에이전트",
      "zeroclaw ollama",
      "zeroclaw rust 에이전트",
      "셀프 호스팅 ai 에이전트 rust"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**ZeroClaw는 README 기준 MIT 또는 Apache-2.0 라이선스의 개인용 AI 에이전트 런타임으로, Rust 실행 파일 하나로 배포되며 Ollama, LM Studio, llama.cpp, vLLM으로 로컬 모델을 쓸 수 있지만, 1.0 이전 프로젝트라 변화가 빠릅니다.** 소프트웨어는 무료이며, 모델 사용료는 선택한 제공업체가 청구하거나 로컬 모델이면 본인 하드웨어 비용만 듭니다. 이 리뷰는 저장소, 문서, 웹사이트를 바탕으로 하며 직접 테스트한 것은 아닙니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "ZeroClaw는 로컬 모델과 함께 쓸 수 있나요?",
        "answer": "문서에 따르면 그렇습니다. 제공업체 목록에 API 키가 필요 없는 Ollama가 있고, 문서에는 LM Studio, llama.cpp, vLLM, SGLang 전용 슬롯이 나와 있으며, 웹사이트도 같은 로컬 서버를 소개합니다.",
        "bullets": [
          "무료 런타임: 설치 스크립트, Homebrew, Docker, macOS·Windows·Linux용 데스크톱 패키지.",
          "기본 자율성은 「supervised」입니다. 문서에 따르면 중간 위험 작업은 승인을 요청하고 높은 위험 작업은 차단됩니다.",
          "버전 0.9.1은 1.0 이전이며, 릴리스 노트에 업데이트 전에 읽어야 할 호환되지 않는 변경 사항이 적혀 있습니다."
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
        "label": "ZeroClaw 받기",
        "anchor": "get-it"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "기능",
        "anchor": "what-is"
      },
      {
        "label": "모델과 로컬 설정",
        "anchor": "local-setup"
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
            "text": "ZeroClaw는 셀프 호스팅 오픈소스 개인용 AI 에이전트 런타임으로, Rust 실행 파일 하나에 채팅 채널, 웹 대시보드, 승인이 필요한 도구, 샌드박스를 갖춥니다."
          },
          {
            "type": "plain-terms",
            "text": "Mac, Windows, Linux, Raspberry Pi 또는 Docker에 프로그램 하나를 설치하고, 퀵스타트로 모델 제공업체를 고른 뒤 터미널, 대시보드, 채팅 앱에서 에이전트와 대화합니다."
          }
        ],
        "items": [
          "설치: 한 줄 스크립트, Homebrew, Docker, 데스크톱 패키지. `zeroclaw quickstart`가 동작하는 설정을 만듭니다.",
          "모델: Ollama, LM Studio, llama.cpp, vLLM, 클라우드 제공업체. README는 Anthropic, OpenAI, Ollama 외에 약 20개, 웹사이트는 70개 이상을 소개합니다.",
          "채널: README 기준 30개 이상이며 Telegram, Discord, Matrix, 이메일, 음성, 웹훅 등이 있고, 웹 대시보드와 편집기용 ACP도 있습니다.",
          "도구: 셸, 브라우저, HTTP, 하드웨어, MCP 서버. 승인, 작업 공간 제한, 선택형 도구 영수증을 갖춥니다.",
          "최신 릴리스는 2026년 12월 13일의 v0.9.1이며, 저장소에는 2026년 12월 23일에도 커밋이 있었습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "ZeroClaw 받기",
        "content": [
          "**스크립트, Homebrew, Docker로 설치하거나 Releases 페이지에서 데스크톱 패키지를 내려받은 뒤, 퀵스타트로 모델 제공업체를 고릅니다.**"
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "링크": "[zeroclaw.com](https://www.zeroclaw.com)"
          },
          {
            "항목": "문서",
            "링크": "[ZeroClaw 문서](https://docs.zeroclaw.com/master/en/introduction.html)"
          },
          {
            "항목": "소스 코드",
            "링크": "[GitHub의 ZeroClaw](https://github.com/zeroclaw-labs/zeroclaw)"
          },
          {
            "항목": "릴리스",
            "링크": "[ZeroClaw 릴리스](https://github.com/zeroclaw-labs/zeroclaw/releases)"
          },
          {
            "항목": "빠른 시작",
            "링크": "[ZeroClaw 퀵스타트](https://docs.zeroclaw.com/master/en/getting-started/quickstart.html)"
          }
        ],
        "note": "README에는 Unix용 설치 스크립트(`curl ... | sh` 후 `zeroclaw quickstart`)와 Windows용 사전 빌드 PowerShell 방식이 있고, macOS 가이드에는 Homebrew(`brew install zeroclaw`), Windows 가이드에는 Docker 이미지(`ghcr.io/zeroclaw-labs/zeroclaw:latest`)가 추가로 나옵니다. 릴리스 v0.9.1에는 데스크톱 패키지(`ZeroClaw.dmg`, `ZeroClaw-windows-x64-setup.exe`, `ZeroClaw-windows-x64.msi`, `ZeroClaw-linux-x86_64.AppImage`, `ZeroClaw-linux-amd64.deb`)도 올라 있으며, 문서에 따르면 데스크톱 앱은 로컬 게이트웨이 위의 얇은 셸입니다. PromptQuorum은 코드 서명을 확인하지 않았고 설치 프로그램을 실행하지도 않았습니다. 고정된 하드웨어 최소 사양은 찾지 못했으며, 웹사이트는 Raspberry Pi만큼 작은 하드웨어에서도 동작한다고 밝힙니다."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "항목",
          "ZeroClaw"
        ],
        "rows": [
          {
            "항목": "버전",
            "ZeroClaw": "v0.9.1"
          },
          {
            "항목": "최근 업데이트",
            "ZeroClaw": "2026년 12월 23일"
          },
          {
            "항목": "라이선스",
            "ZeroClaw": "MIT OR Apache-2.0"
          },
          {
            "항목": "플랫폼",
            "ZeroClaw": "macOS, Windows, Linux, Docker, Raspberry Pi"
          },
          {
            "항목": "로컬 모델",
            "ZeroClaw": "Ollama, LM Studio, llama.cpp, vLLM"
          },
          {
            "항목": "가격",
            "ZeroClaw": "무료(모델 사용료는 제공업체가 청구)"
          },
          {
            "항목": "회사",
            "ZeroClaw": "ZeroClaw Labs, 주소는 찾지 못함"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "ZeroClaw의 기능",
        "content": [
          "**ZeroClaw는 에이전트 런타임입니다. TOML 파일 하나로 설정하는 Rust 실행 파일 하나가 모델 제공업체와 통신하고, 채팅 채널로 사용자에게 닿으며, 도구로 작업을 수행합니다.** README에 따르면 모든 것이 사용자의 기기에서 사용자의 키와 작업 공간으로 실행됩니다.",
          "README는 30개 이상의 채널(Discord, Telegram, Matrix, 이메일, 음성, 웹훅, CLI), 채팅·기억 열람·설정 편집·cron 관리·도구 점검을 할 수 있는 웹 대시보드가 있는 HTTP·WebSocket 게이트웨이, 편집기용 Agent Client Protocol을 소개합니다. Raspberry Pi, STM32, Arduino, ESP32의 GPIO, I2C, SPI, USB 같은 하드웨어 주변장치와 이벤트로 시작되는 표준 운영 절차도 언급합니다.",
          "README는 github.com/zeroclaw-labs/zeroclaw를 유일한 공식 저장소로 밝히고, 같은 이름을 내세우는 다른 저장소는 관련이 없다고 말합니다. 이 리뷰는 이 프로젝트만 다룹니다."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "모델과 로컬 설정",
        "content": [
          "**`zeroclaw quickstart`를 실행해 제공업체를 고르고 동작하는 설정을 만듭니다. Ollama는 API 키가 필요 없고, LM Studio, llama.cpp, vLLM, SGLang에는 로컬 서버 전용 슬롯이 있습니다.**"
        ],
        "columns": [
          "제공업체",
          "자료의 설명"
        ],
        "rows": [
          {
            "제공업체": "Ollama",
            "자료의 설명": "Ollama 기본 채팅 API, API 키 불필요(문서의 제공업체 목록)"
          },
          {
            "제공업체": "LM Studio, llama.cpp, vLLM, SGLang",
            "자료의 설명": "합리적인 기본값을 가진 로컬 서버 전용 슬롯(문서)"
          },
          {
            "제공업체": "클라우드 제공업체",
            "자료의 설명": "Anthropic, OpenAI 등. OpenAI Codex 로그인과 Claude 설정 토큰 로그인이 문서화되어 있음"
          },
          {
            "제공업체": "라우팅",
            "자료의 설명": "제공업체 간 폴백 체인과 라우팅(README)"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보와 한계",
        "content": [
          "**프로젝트 문서는 텔레메트리, 클라우드 테넌시, 라이선스 서버가 없고 키와 대화 기록이 사용자의 기기에 남는다고 밝힙니다. PromptQuorum은 이 주장을 검증하지 않았고 네트워크 트래픽도 조사하지 않았습니다.** 프롬프트는 연결한 모델 제공업체로는 계속 전달됩니다."
        ],
        "items": [
          "Ollama, LM Studio, llama.cpp, vLLM을 쓰면 추론을 자신의 기기에 둘 수 있습니다. 클라우드 제공업체를 쓰면 프롬프트가 그 제공업체로 전달되고, 채팅 메시지는 Telegram이나 Discord처럼 연결한 서비스를 거칩니다.",
          "문서는 기본 자율성을 `supervised`로 설명합니다. 낮은 위험의 도구는 실행되고, 중간 위험은 승인을 요청하며, 높은 위험은 차단됩니다. 작업 공간 경계, 명령 정책, 운영체제 수준 샌드박스, 선택형 암호화 도구 영수증도 설명하며, YOLO 모드는 안전 장치를 건너뛰는 것으로 신뢰할 수 있는 개발용 기기를 위한 것이라고 문서화되어 있습니다.",
          "v0.9.1 릴리스 노트에는 수정했다고 밝힌 셸 경로 검사에 관한 보안 권고 링크가 있습니다. 셸에 접근하는 에이전트는 권한이 큰 프로세스이므로 업데이트 전에 릴리스 노트를 읽으세요.",
          "PromptQuorum은 zeroclaw.com에서 개인정보 처리방침, 이용 약관, 법적 고지, 소개 페이지를 찾지 못했고, 저장소에는 ZeroClaw Labs라는 이름만 있고 주소나 국가는 없습니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "ZeroClaw와 대안 비교",
        "content": [
          "직접 운영하는 에이전트로는 이런 것도 있습니다."
        ],
        "columns": [
          "도구",
          "이럴 때 선택",
          "가격"
        ],
        "rows": [
          {
            "도구": "ZeroClaw",
            "이럴 때 선택": "여러 채팅 채널, 승인 게이트, 운영체제 샌드박스를 갖춘 Rust 실행 파일 하나를 원할 때",
            "가격": "무료"
          },
          {
            "도구": "[Moltis](/ko/power-local-llm/moltis-review)",
            "이럴 때 선택": "음성, 기억, 샌드박스 명령, 채팅 채널을 갖춘 Rust 실행 파일 하나를 원할 때",
            "가격": "무료"
          },
          {
            "도구": "[Hermes Agent](/ko/power-local-llm/hermes-agent-review)",
            "이럴 때 선택": "지속 기억을 가진 자기 개선형 에이전트를 원할 때",
            "가격": "무료"
          },
          {
            "도구": "[PicoClaw](/ko/power-local-llm/picoclaw-review)",
            "이럴 때 선택": "저가 보드와 오래된 휴대폰용 작은 Go 에이전트를 원할 때",
            "가격": "무료"
          },
          {
            "도구": "[QwenPaw](/ko/power-local-llm/qwenpaw-review)",
            "이럴 때 선택": "장기 기억, 스킬, 데스크톱 앱을 원할 때",
            "가격": "무료"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "ZeroClaw는 무료인가요?",
            "a": "소프트웨어는 MIT 또는 Apache 2.0(선택 가능) 오픈소스이며 무료로 실행할 수 있습니다. 모델 사용료는 연결한 제공업체가 청구하고, 로컬 모델은 본인 하드웨어와 전기 요금만 듭니다."
          },
          {
            "q": "데스크톱 앱이 있나요?",
            "a": "릴리스 v0.9.1에는 macOS, Windows, Linux용 데스크톱 패키지가 올라 있습니다. 문서에 따르면 앱은 ZeroClaw 데몬을 재사용하거나 시작하는 로컬 게이트웨이 위의 셸이며, 첫 설정은 웹 퀵스타트에서 합니다."
          },
          {
            "q": "승인 없이 실행할 수 있나요?",
            "a": "네. 문서는 안전 장치를 건너뛰는 YOLO 모드를 선택 사항이며 신뢰할 수 있는 개발용 기기를 위한 것이라고 설명합니다. 기본은 supervised입니다."
          },
          {
            "q": "ZeroClaw는 안정적인가요?",
            "a": "1.0 이전입니다. v0.9.1 노트에는 제거된 제공업체와 도구, 플러그인으로 옮겨진 채널 두 개, certificate ledger 업그레이드 같은 호환되지 않는 변경이 적혀 있습니다. 변경을 예상하고 먼저 중요하지 않은 환경에서 써 보세요."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": [
          "ZeroClaw는 셀프 호스팅 에이전트를 운영할 수 있고, 여러 채팅 앱에서 쓰는 어시스턴트 하나를 위험한 셸·파일 작업 전 승인과 함께 Ollama, LM Studio, llama.cpp, vLLM 또는 클라우드 모델로 쓰고 싶은 사람에게 맞습니다.",
          "유의할 점: 1.0 이전이고 릴리스 노트에 호환되지 않는 변경이 적혀 있으며, 셸에 접근하는 에이전트는 권한이 큰 프로세스라 권한을 신중히 설정해야 하고, PromptQuorum이 zeroclaw.com에서 개인정보 처리방침과 회사 정보를 찾지 못했으며, 직접 테스트하지 않았다는 점입니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[README](https://github.com/zeroclaw-labs/zeroclaw#readme) — 기능, 설치 명령, 라이선스.",
          "[문서](https://docs.zeroclaw.com/master/en/introduction.html) — 제공업체, 보안, 설정.",
          "[웹사이트](https://www.zeroclaw.com) — 포지셔닝, 제공업체, 채널.",
          "[릴리스](https://github.com/zeroclaw-labs/zeroclaw/releases) — 버전 v0.9.1, 릴리스 노트, 설치 파일."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Hermes Agent 리뷰](/ko/power-local-llm/hermes-agent-review) — 지속 기억을 가진 자기 개선형 에이전트.",
          "[Ollama 리뷰](/ko/power-local-llm/ollama-review) — ZeroClaw가 쓸 수 있는 런타임.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  },
}
