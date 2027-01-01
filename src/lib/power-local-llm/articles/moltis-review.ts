// Moltis Review: open-source personal AI agent server in a single Rust binary, local models via Ollama, LM Studio or built-in GGUF
// Slug: moltis-review
// Facts read 2026-12-23 from the moltis-org/moltis README, docs, moltis.org and the GitHub API. Not hands-on tested, no network capture.
// Stale-project warning is OFF (latest push 2026-12-22; latest stable release 20261023.01 on 2026-10-23).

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
    "heroImage": "/images/moltis-review-hero-en.webp",
    "title": "Moltis Review: One Rust Binary for Your Personal AI Agent",
    "seoTitle": "Moltis Review: One Rust Binary for Your Personal AI Agent",
    "intro": "Moltis is an open-source personal AI agent server written in Rust and shipped as a single binary. It adds voice input and output, long-term memory, sandboxed command execution, MCP and chat channels, and can use local models through Ollama, LM Studio or built-in GGUF support. This review covers installation, local models, data handling and alternatives.",
    "metaDescription": "Moltis is a free MIT-licensed agent server in one Rust binary that can run GGUF models itself or use Ollama, with voice, memory and sandboxed tools.",
    "twitterDescription": "Moltis is a free MIT-licensed agent server in one Rust binary that can run GGUF models itself or use Ollama, with voice, memory and sandboxed tools.",
    "audience": "People comfortable with a self-hosted server who want one agent with voice, memory, sandboxed commands and chat channels and who accept that the project calls itself alpha.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "moltis review",
    "targetKeywords": [
      "moltis review",
      "moltis ai agent",
      "moltis ollama",
      "moltis voice",
      "self-hosted ai agent rust"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Moltis is an MIT-licensed personal AI agent server in one Rust binary that can run GGUF models itself or use Ollama or LM Studio, on hardware you own.** **The project’s website asks you to treat it as alpha.** The software is free; model usage is billed by the provider you pick, or costs only your own hardware with a local model.",
    "quickAnswerTop": {
      "en": {
        "question": "Does Moltis work with local models?",
        "answer": "Yes, per the documentation. Moltis detects Ollama at its default local address, works with LM Studio or any OpenAI-compatible local server and can run GGUF models itself; the docs say the built-in local models have no tool calling.",
        "bullets": [
          "One Rust binary that can run GGUF models itself.",
          "Free MIT-licensed server: install script, Homebrew, Docker, or signed desktop and CLI builds.",
          "Voice input and output with cloud and local speech providers, plus memory, scheduling and sandboxed commands.",
          "The website tells readers to treat Moltis as alpha and to avoid giving it broad system access."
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
        "label": "Get Moltis",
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
        "label": "How to Set Up Moltis",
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
            "text": "Moltis is a self-hosted, open-source personal AI agent server in one Rust binary, with a web interface, voice, memory, sandboxed tools and chat channels."
          },
          {
            "type": "plain-terms",
            "text": "You install one program on a Mac, Linux or Windows machine or in Docker, finish the setup in your browser, add a model provider and then talk to the agent in the web UI or from chat apps."
          }
        ],
        "items": [
          "Install: a one-line script, Homebrew, Docker or cargo; signed desktop and CLI beta builds exist; the first run prints a setup code for the browser.",
          "Models: Ollama, LM Studio, built-in local GGUF models and cloud providers; the website counts 20+ providers.",
          "Voice: 8 text-to-speech and 7 speech-to-text providers, cloud and local.",
          "Channels and tools: Telegram, Signal, WhatsApp, Discord, Teams, Slack, Matrix and Nostr, plus MCP servers, browser automation and cron jobs.",
          "The latest stable release is 20261023.01 from 23 October 2026; the repository still received commits on 22 December 2026."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum has not hands-on tested Moltis; this review rests on its repository, documentation and website."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get Moltis",
        "content": [
          "**Install Moltis with the script, Homebrew or Docker, start it, then finish the setup in your browser with the setup code printed in the terminal.**"
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Website",
            "Link": "[moltis.org](https://www.moltis.org)"
          },
          {
            "Item": "Documentation",
            "Link": "[Moltis documentation](https://docs.moltis.org)"
          },
          {
            "Item": "Source code",
            "Link": "[Moltis on GitHub](https://github.com/moltis-org/moltis)"
          },
          {
            "Item": "Releases",
            "Link": "[Moltis releases](https://github.com/moltis-org/moltis/releases)"
          },
          {
            "Item": "Quickstart",
            "Link": "[Moltis quickstart](https://docs.moltis.org/quickstart.html)"
          }
        ],
        "note": "The README lists an install script for macOS and Linux (`curl ... | sh`), Homebrew (`brew install moltis-org/tap/moltis`), a multi-architecture Docker image (`ghcr.io/moltis-org/moltis:latest`) and `cargo install`. Release 20261023.01 also lists a macOS app archive, Linux AppImage, `.deb`, `.rpm` and snap packages, CLI archives and a Windows x86_64 CLI executable; the signed desktop builds are documented as beta builds. No fixed hardware minimum was found; a `lightweight` build option targets small devices such as a Raspberry Pi."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "Moltis"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "Moltis": "20261023.01"
          },
          {
            "Attribute": "Last updated",
            "Moltis": "22 December 2026"
          },
          {
            "Attribute": "Licence",
            "Moltis": "MIT"
          },
          {
            "Attribute": "Platform",
            "Moltis": "macOS, Linux, Windows (CLI), Docker"
          },
          {
            "Attribute": "Local models",
            "Moltis": "Ollama, LM Studio, built-in GGUF"
          },
          {
            "Attribute": "Price",
            "Moltis": "Free (model usage billed by your provider)"
          },
          {
            "Attribute": "Company",
            "Moltis": "Not stated on the website"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "What Moltis Does",
        "content": [
          "**Moltis is a persistent personal agent server: one Rust binary that sits between you and your language models, keeps session state and reaches you through a web UI and chat channels.** The README calls it a local-first, sandboxed and auditable agent server.",
          "It combines long-term memory with vector and full-text search, cron scheduling, browser automation, skills, MCP servers over stdio and HTTP/SSE, and voice input and output through 8 text-to-speech and 7 speech-to-text providers.",
          "Messages can arrive from Telegram, Signal, WhatsApp, Discord, Microsoft Teams, Slack, Matrix and Nostr. Native iOS and Android clients and a macOS desktop app connect to a running server."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "How to Set Up Moltis",
        "content": [
          "**The order follows the official quickstart.**"
        ],
        "numberedItems": [
          "Install with `curl -fsSL https://www.moltis.org/install.sh | sh` or `brew install moltis-org/tap/moltis`.",
          "Start it with `moltis` and open the address shown, by default `http://localhost:13131`.",
          "Open Settings, then Providers, and add a provider, Ollama, or Local LLM with a model from the list or Hugging Face.",
          "Open the Chat tab and send a first message.",
          "Optional: connect Telegram or Discord, or add MCP servers."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Hardware Requirements",
        "items": [
          "The [local model docs](https://docs.moltis.org/local-llm.html) suggest model sizes by RAM: about 1B models at 4 GB, 3B at 8 GB, 7B to 8B at 16 GB and 14B from 32 GB.",
          "GPU acceleration: Metal on macOS; CUDA and Vulkan need a build with the matching feature.",
          "MLX models run on Apple Silicon Macs only."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Models and Local Setup",
        "content": [
          "**Start Moltis, finish the setup wizard in the browser and add a provider: Ollama and LM Studio are detected on their default local addresses, or you can download a GGUF model for the built-in local runtime.**"
        ],
        "columns": [
          "Provider",
          "What the sources say"
        ],
        "rows": [
          {
            "Provider": "Ollama",
            "What the sources say": "Detected automatically at its default local address, no API key"
          },
          {
            "Provider": "LM Studio",
            "What the sources say": "Detected at its default address; also any OpenAI-compatible local server such as llama.cpp"
          },
          {
            "Provider": "Built-in local GGUF",
            "What the sources say": "Runs GGUF models on your machine; the docs say it has no tool calling"
          },
          {
            "Provider": "Cloud providers",
            "What the sources say": "OpenAI Codex and GitHub Copilot sign-in and custom OpenAI-compatible endpoints; the website counts 20+ providers"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Usage Examples",
        "items": [
          "**A chat-app assistant:** message your agent from Telegram or Discord.",
          "**Small automations:** schedule recurring tasks with cron and let tools run in the sandbox.",
          "**Extra tools:** connect MCP servers, for example for a code host."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "items": [
          "**Expecting tool use from the built-in local model.** The docs say it cannot call tools, so file operations, shell commands and memory search are off.",
          "**Loading a model too large for your RAM.** The docs advise a smaller tier or a stronger quantisation when memory runs out.",
          "**Building without the GPU feature.** CUDA and Vulkan are not in every build; check before blaming slow replies."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Limits",
        "content": [
          "**The README says your keys never leave your machine and that every command runs in a sandboxed container, never on your host.** Prompts still go to whichever model provider you connect."
        ],
        "items": [
          "With Ollama, LM Studio or a built-in GGUF model, inference can stay on your own machine; with a cloud provider, prompts go to that provider, and chat-channel messages pass through the service you connect, such as Telegram or Slack.",
          "The local-model documentation says built-in local models do not support tool calling, so file operations and shell commands are not available with them; check the current docs before relying on it.",
          "The README and documentation read by PromptQuorum contain no telemetry statement either way, and PromptQuorum found no privacy policy, terms or company details on the website.",
          "The website says local AI assistants are still early software and advises reviewing tool permissions and avoiding broad system access; sandbox backends are Docker, Podman, Apple Container and WASM tools."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Moltis vs. Alternatives",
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
            "Tool": "Moltis",
            "Pick it when": "You want one Rust binary with voice, memory, sandboxed commands and many chat channels",
            "Price": "Free"
          },
          {
            "Tool": "[Hermes Agent](/power-local-llm/hermes-agent-review)",
            "Pick it when": "You want a self-improving agent with persistent memory",
            "Price": "Free"
          },
          {
            "Tool": "[Nanobot](/power-local-llm/nanobot-review)",
            "Pick it when": "You want a self-hosted agent with persistent memory, MCP tools and chat-app links",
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
            "q": "Is Moltis free?",
            "a": "The software is open source under the MIT licence and free to run. Model usage is billed by the provider you connect; a local model costs only your own hardware and power."
          },
          {
            "q": "Does it speak and listen?",
            "a": "The README lists voice input and output with 8 text-to-speech and 7 speech-to-text providers, and the website says both cloud and local providers are supported."
          },
          {
            "q": "Is Moltis stable?",
            "a": "Not according to its own website, which tells readers to treat Moltis as alpha. Expect changes and review tool permissions before giving it broad access."
          },
          {
            "q": "Is there a mobile app?",
            "a": "The README lists a native iOS app and an Android client, both for connecting to a Moltis server you run; the agent itself runs on the server."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Moltis suits people comfortable with a self-hosted server who want one agent with voice, memory, sandboxed commands, MCP and chat channels on Ollama, LM Studio or built-in GGUF models.",
          "The reservations: the project calls itself alpha, built-in local models have no tool calling according to its docs, PromptQuorum found no privacy policy or company details on the website, the latest stable release is from 23 October 2026."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[README](https://github.com/moltis-org/moltis#readme) — features, install commands, security claims.",
          "[Documentation](https://docs.moltis.org) — providers, local models, voice, quickstart.",
          "[Website](https://www.moltis.org) — positioning, voice, alpha notice.",
          "[Releases](https://github.com/moltis-org/moltis/releases) — version 20261023.01 and installer files.",
          "[Quickstart](https://docs.moltis.org/quickstart.html) and [local model documentation](https://docs.moltis.org/local-llm.html)."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Hermes Agent Review](/power-local-llm/hermes-agent-review) — a self-improving agent with persistent memory.",
          "[Ollama Review](/power-local-llm/ollama-review) — a runtime Moltis can use.",
          "[Local AI App Directory](/directory) — more local AI tools."
        ]
      }
    },
    "nugget": {
      "angle": "one Rust binary for a personal AI agent that can run models itself",
      "fact": "Moltis ships as one Rust binary and can run GGUF models itself or use Ollama or LM Studio.",
      "sourceUrl": "https://docs.moltis.org/local-llm.html",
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
    "heroImage": "/images/moltis-review-hero-de.webp",
    "title": "Moltis Review: Ihr KI-Agent als eine Rust-Binärdatei",
    "seoTitle": "Moltis Review: Ihr KI-Agent als eine Rust-Binärdatei",
    "intro": "Moltis ist ein quelloffener, persönlicher KI-Agent-Server in Rust, der als einzelne Binärdatei kommt. Er bringt Sprachein- und -ausgabe, Langzeitgedächtnis, Befehle in einer Sandbox, MCP und Chat-Kanäle mit und kann lokale Modelle über Ollama, LM Studio oder eingebaute GGUF-Unterstützung nutzen. Diese Rezension zeigt Installation, lokale Modelle, Datenverarbeitung und Alternativen.",
    "metaDescription": "Moltis ist ein kostenloser Agent-Server unter MIT-Lizenz in einer Rust-Datei: GGUF-Modelle selbst ausführen oder Ollama nutzen, mit Sprache und Gedächtnis.",
    "twitterDescription": "Moltis ist ein kostenloser Agent-Server unter MIT-Lizenz in einer Rust-Datei: GGUF-Modelle selbst ausführen oder Ollama nutzen, mit Sprache und Gedächtnis.",
    "audience": "Menschen, die einen selbst gehosteten Server betreiben können und einen Agenten mit Sprache, Gedächtnis, Sandbox-Befehlen und Chat-Kanälen wollen und akzeptieren, dass sich das Projekt selbst als Alpha bezeichnet.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "moltis review",
    "targetKeywords": [
      "moltis test",
      "moltis ki agent",
      "moltis ollama",
      "moltis sprache",
      "selbst gehosteter ki agent rust"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Moltis ist ein persönlicher KI-Agent-Server unter MIT-Lizenz in einer Rust-Binärdatei, der GGUF-Modelle selbst ausführen oder Ollama oder LM Studio nutzen kann, auf eigener Hardware.** **Die Projektwebsite rät, ihn als Alpha zu behandeln.** Die Software ist kostenlos; die Modellnutzung rechnet der gewählte Anbieter ab, bei einem lokalen Modell fallen nur Kosten für die eigene Hardware an.",
    "quickAnswerTop": {
      "de": {
        "question": "Funktioniert Moltis mit lokalen Modellen?",
        "answer": "Ja, laut Dokumentation. Moltis erkennt Ollama an der Standardadresse, arbeitet mit LM Studio oder jedem OpenAI-kompatiblen lokalen Server und kann GGUF-Modelle selbst ausführen; laut Doku unterstützen die eingebauten lokalen Modelle kein Tool Calling.",
        "bullets": [
          "Eine Rust-Binärdatei, die GGUF-Modelle selbst ausführen kann.",
          "Kostenloser Server unter MIT-Lizenz: Installationsskript, Homebrew, Docker oder signierte Desktop- und CLI-Builds.",
          "Sprachein- und -ausgabe mit Cloud- und lokalen Sprachanbietern, dazu Gedächtnis, Zeitplanung und Befehle in einer Sandbox.",
          "Die Website rät, Moltis als Alpha zu behandeln und ihm keinen weitreichenden Systemzugriff zu geben."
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
        "label": "Moltis holen",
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
        "label": "Moltis einrichten",
        "anchor": "setup"
      },
      {
        "label": "Hardware-Anforderungen",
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
            "text": "Moltis ist ein selbst gehosteter, quelloffener persönlicher KI-Agent-Server in einer Rust-Binärdatei, mit Weboberfläche, Sprache, Gedächtnis, Sandbox-Werkzeugen und Chat-Kanälen."
          },
          {
            "type": "plain-terms",
            "text": "Sie installieren ein Programm auf einem Mac-, Linux- oder Windows-Rechner oder in Docker, schließen die Einrichtung im Browser ab, fügen einen Modellanbieter hinzu und sprechen dann in der Weboberfläche oder aus Chat-Apps mit dem Agenten."
          }
        ],
        "items": [
          "Installation: Einzeiler-Skript, Homebrew, Docker oder cargo; signierte Desktop- und CLI-Beta-Builds gibt es auch; beim ersten Start erscheint ein Einrichtungscode für den Browser.",
          "Modelle: Ollama, LM Studio, eingebaute lokale GGUF-Modelle und Cloud-Anbieter; die Website zählt über 20 Anbieter.",
          "Sprache: 8 Text-to-Speech- und 7 Speech-to-Text-Anbieter, Cloud und lokal.",
          "Kanäle und Werkzeuge: Telegram, Signal, WhatsApp, Discord, Teams, Slack, Matrix und Nostr, dazu MCP-Server, Browser-Automatisierung und Cron-Jobs.",
          "Das jüngste stabile Release ist 20261023.01 vom 23. Oktober 2026; im Repository gab es am 22. Dezember 2026 weiter Commits."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum hat Moltis nicht selbst ausprobiert; diese Rezension stützt sich auf Repository, Dokumentation und Website."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Moltis herunterladen",
        "content": [
          "**Installieren Sie Moltis per Skript, Homebrew oder Docker, starten Sie es und schließen Sie die Einrichtung im Browser mit dem im Terminal angezeigten Einrichtungscode ab.**"
        ],
        "columns": [
          "Angebot",
          "Link"
        ],
        "rows": [
          {
            "Angebot": "Website",
            "Link": "[moltis.org](https://www.moltis.org)"
          },
          {
            "Angebot": "Dokumentation",
            "Link": "[Moltis-Dokumentation](https://docs.moltis.org)"
          },
          {
            "Angebot": "Quellcode",
            "Link": "[Moltis auf GitHub](https://github.com/moltis-org/moltis)"
          },
          {
            "Angebot": "Releases",
            "Link": "[Moltis-Releases](https://github.com/moltis-org/moltis/releases)"
          },
          {
            "Angebot": "Schnellstart",
            "Link": "[Moltis-Schnellstart](https://docs.moltis.org/quickstart.html)"
          }
        ],
        "note": "Das README nennt ein Installationsskript für macOS und Linux (`curl ... | sh`), Homebrew (`brew install moltis-org/tap/moltis`), ein Docker-Image für mehrere Architekturen (`ghcr.io/moltis-org/moltis:latest`) und `cargo install`. Das Release 20261023.01 listet außerdem ein macOS-App-Archiv, Linux-AppImage, `.deb`, `.rpm` und Snap-Pakete, CLI-Archive und eine CLI-Datei für Windows x86_64; die signierten Desktop-Builds sind als Beta-Builds dokumentiert. Eine feste Hardware-Mindestanforderung wurde nicht gefunden; eine `lightweight`-Variante zielt auf kleine Geräte wie den Raspberry Pi."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "Moltis"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "Moltis": "20261023.01"
          },
          {
            "Merkmal": "Letztes Update",
            "Moltis": "22. Dezember 2026"
          },
          {
            "Merkmal": "Lizenz",
            "Moltis": "MIT"
          },
          {
            "Merkmal": "Plattform",
            "Moltis": "macOS, Linux, Windows (CLI), Docker"
          },
          {
            "Merkmal": "Lokale Modelle",
            "Moltis": "Ollama, LM Studio, eingebautes GGUF"
          },
          {
            "Merkmal": "Preis",
            "Moltis": "Kostenlos (Modellnutzung beim Anbieter)"
          },
          {
            "Merkmal": "Firma",
            "Moltis": "Auf der Website nicht genannt"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Was Moltis macht",
        "content": [
          "**Moltis ist ein dauerhafter persönlicher Agent-Server: eine Rust-Binärdatei, die zwischen Ihnen und Ihren Sprachmodellen sitzt, den Sitzungszustand speichert und Sie über eine Weboberfläche und Chat-Kanäle erreicht.** Das README nennt ihn einen Local-first-, Sandbox- und prüfbaren Agent-Server.",
          "Er verbindet Langzeitgedächtnis mit Vektor- und Volltextsuche, Cron-Zeitplanung, Browser-Automatisierung, Skills, MCP-Server über stdio und HTTP/SSE sowie Sprachein- und -ausgabe über 8 Text-to-Speech- und 7 Speech-to-Text-Anbieter.",
          "Nachrichten können aus Telegram, Signal, WhatsApp, Discord, Microsoft Teams, Slack, Matrix und Nostr kommen. Native iOS- und Android-Clients sowie eine macOS-Desktop-App verbinden sich mit einem laufenden Server."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Moltis einrichten",
        "content": [
          "**Die Reihenfolge folgt dem offiziellen Quickstart.**"
        ],
        "numberedItems": [
          "Mit `curl -fsSL https://www.moltis.org/install.sh | sh` oder `brew install moltis-org/tap/moltis` installieren.",
          "Mit `moltis` starten und die angezeigte Adresse öffnen, standardmäßig `http://localhost:13131`.",
          "Unter Settings → Providers einen Anbieter, Ollama oder Local LLM mit einem Modell aus der Liste oder von Hugging Face hinzufügen.",
          "Den Tab Chat öffnen und eine erste Nachricht senden.",
          "Optional: Telegram oder Discord anbinden oder MCP-Server hinzufügen."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Hardware-Anforderungen",
        "items": [
          "Die [Doku zu lokalen Modellen](https://docs.moltis.org/local-llm.html) empfiehlt nach Arbeitsspeicher: etwa 1B-Modelle bei 4 GB, 3B bei 8 GB, 7B bis 8B bei 16 GB und 14B ab 32 GB.",
          "GPU-Beschleunigung: Metal unter macOS; CUDA und Vulkan brauchen einen Build mit der passenden Funktion.",
          "MLX-Modelle laufen nur auf Macs mit Apple Silicon."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Modelle und lokale Einrichtung",
        "content": [
          "**Starten Sie Moltis, schließen Sie den Einrichtungsassistenten im Browser ab und fügen Sie einen Anbieter hinzu: Ollama und LM Studio werden an ihren lokalen Standardadressen erkannt, oder Sie laden ein GGUF-Modell für die eingebaute lokale Laufzeit herunter.**"
        ],
        "columns": [
          "Anbieter",
          "Das sagen die Quellen"
        ],
        "rows": [
          {
            "Anbieter": "Ollama",
            "Das sagen die Quellen": "Wird an der lokalen Standardadresse automatisch erkannt, kein API-Schlüssel"
          },
          {
            "Anbieter": "LM Studio",
            "Das sagen die Quellen": "Wird an der Standardadresse erkannt; auch jeder OpenAI-kompatible lokale Server wie llama.cpp"
          },
          {
            "Anbieter": "Eingebautes lokales GGUF",
            "Das sagen die Quellen": "Führt GGUF-Modelle auf Ihrem Rechner aus; laut Doku ohne Tool Calling"
          },
          {
            "Anbieter": "Cloud-Anbieter",
            "Das sagen die Quellen": "Anmeldung bei OpenAI Codex und GitHub Copilot sowie eigene OpenAI-kompatible Endpunkte; die Website zählt über 20 Anbieter"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Anwendungsbeispiele",
        "items": [
          "**Assistent in der Chat-App:** den Agenten per Telegram oder Discord anschreiben.",
          "**Kleine Automationen:** wiederkehrende Aufgaben per Cron planen und Werkzeuge in der Sandbox laufen lassen.",
          "**Zusätzliche Werkzeuge:** MCP-Server anbinden, etwa für eine Code-Plattform."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "items": [
          "**Werkzeugnutzung vom eingebauten lokalen Modell erwarten.** Laut Doku kann es keine Werkzeuge aufrufen; Dateioperationen, Shell-Befehle und Gedächtnissuche sind dann aus.",
          "**Ein zu großes Modell laden.** Bei Speichermangel rät die Doku zu einer kleineren Stufe oder stärkerer Quantisierung.",
          "**Ohne GPU-Funktion bauen.** CUDA und Vulkan stecken nicht in jedem Build; vor der Fehlersuche bei Langsamkeit prüfen."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und Grenzen",
        "content": [
          "**Laut README verlassen Ihre Schlüssel nie Ihren Rechner, und jeder Befehl läuft in einem Sandbox-Container, nie auf Ihrem Host.** Prompts gehen weiterhin an den Modellanbieter, den Sie anbinden."
        ],
        "items": [
          "Mit Ollama, LM Studio oder einem eingebauten GGUF-Modell kann die Inferenz auf Ihrem eigenen Rechner bleiben; bei einem Cloud-Anbieter gehen Prompts an diesen Anbieter, und Chat-Nachrichten laufen über den angebundenen Dienst wie Telegram oder Slack.",
          "Die Dokumentation zu lokalen Modellen sagt, eingebaute lokale Modelle unterstützten kein Tool Calling, daher sind Dateioperationen und Shell-Befehle damit nicht verfügbar; prüfen Sie die aktuelle Doku, bevor Sie sich darauf verlassen.",
          "README und Dokumentation, die PromptQuorum gelesen hat, enthalten keine Aussage zu Telemetrie, weder dafür noch dagegen, und PromptQuorum fand auf der Website weder Datenschutzerklärung noch Nutzungsbedingungen noch Firmenangaben.",
          "Laut Website sind lokale KI-Assistenten noch frühe Software; sie rät, Werkzeugrechte zu prüfen und keinen weitreichenden Systemzugriff zu geben. Sandbox-Backends sind Docker, Podman, Apple Container und WASM-Werkzeuge."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Moltis im Vergleich mit Alternativen",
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
            "Werkzeug": "Moltis",
            "Sinnvoll, wenn": "Sie wollen eine Rust-Binärdatei mit Sprache, Gedächtnis, Sandbox-Befehlen und vielen Chat-Kanälen",
            "Preis": "Kostenlos"
          },
          {
            "Werkzeug": "[Hermes Agent](/de/power-local-llm/hermes-agent-review)",
            "Sinnvoll, wenn": "Sie wollen einen selbstverbessernden Agenten mit dauerhaftem Gedächtnis",
            "Preis": "Kostenlos"
          },
          {
            "Werkzeug": "[Nanobot](/de/power-local-llm/nanobot-review)",
            "Sinnvoll, wenn": "Sie wollen einen selbst gehosteten Agenten mit dauerhaftem Gedächtnis, MCP-Werkzeugen und Chat-App-Anbindung",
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
            "q": "Ist Moltis kostenlos?",
            "a": "Die Software ist quelloffen unter MIT-Lizenz und kostenlos zu betreiben. Die Modellnutzung rechnet der angebundene Anbieter ab; ein lokales Modell kostet nur Ihre eigene Hardware und den Strom."
          },
          {
            "q": "Kann es sprechen und zuhören?",
            "a": "Das README nennt Sprachein- und -ausgabe mit 8 Text-to-Speech- und 7 Speech-to-Text-Anbietern, und laut Website werden Cloud- und lokale Anbieter unterstützt."
          },
          {
            "q": "Ist Moltis stabil?",
            "a": "Laut eigener Website nicht: Sie rät, Moltis als Alpha zu behandeln. Rechnen Sie mit Änderungen und prüfen Sie die Werkzeugrechte, bevor Sie weitreichenden Zugriff geben."
          },
          {
            "q": "Gibt es eine Mobil-App?",
            "a": "Das README nennt eine native iOS-App und einen Android-Client, beide zum Verbinden mit einem von Ihnen betriebenen Moltis-Server; der Agent selbst läuft auf dem Server."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "Moltis eignet sich für Menschen, die einen selbst gehosteten Server betreiben können und einen Agenten mit Sprache, Gedächtnis, Sandbox-Befehlen, MCP und Chat-Kanälen auf Ollama, LM Studio oder eingebauten GGUF-Modellen wollen.",
          "Die Vorbehalte: Das Projekt nennt sich Alpha, eingebaute lokale Modelle haben laut Doku kein Tool Calling, PromptQuorum fand auf der Website weder Datenschutzerklärung noch Firmenangaben, das jüngste stabile Release stammt vom 23. Oktober 2026."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[README](https://github.com/moltis-org/moltis#readme) — Funktionen, Installationsbefehle, Sicherheitsangaben.",
          "[Dokumentation](https://docs.moltis.org) — Anbieter, lokale Modelle, Sprache, Schnellstart.",
          "[Website](https://www.moltis.org) — Positionierung, Sprache, Alpha-Hinweis.",
          "[Releases](https://github.com/moltis-org/moltis/releases) — Version 20261023.01 und Installationsdateien.",
          "[Quickstart](https://docs.moltis.org/quickstart.html) und [Doku zu lokalen Modellen](https://docs.moltis.org/local-llm.html)."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Hermes Agent Review](/de/power-local-llm/hermes-agent-review) — ein selbstverbessernder Agent mit dauerhaftem Gedächtnis.",
          "[Ollama Review](/de/power-local-llm/ollama-review) — eine Laufzeit, die Moltis nutzen kann.",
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
    "heroImage": "/images/moltis-review-hero-es.webp",
    "title": "Moltis Review: tu agente de IA en un solo binario Rust",
    "seoTitle": "Moltis Review: tu agente de IA en un solo binario Rust",
    "intro": "Moltis es un servidor de agente de IA personal de código abierto, escrito en Rust y distribuido como un único binario. Añade entrada y salida de voz, memoria a largo plazo, ejecución de comandos en sandbox, MCP y canales de chat, y puede usar modelos locales con Ollama, LM Studio o compatibilidad GGUF integrada. Esta reseña cubre instalación, modelos locales, tratamiento de datos y alternativas.",
    "metaDescription": "Moltis es un servidor de agente gratuito con licencia MIT en un binario Rust: ejecuta modelos GGUF o usa Ollama, con voz, memoria y herramientas.",
    "twitterDescription": "Moltis es un servidor de agente gratuito con licencia MIT en un binario Rust: ejecuta modelos GGUF o usa Ollama, con voz, memoria y herramientas.",
    "audience": "Personas que se manejan con un servidor autoalojado y quieren un agente con voz, memoria, comandos en sandbox y canales de chat, y aceptan que el proyecto se describe a sí mismo como alfa.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "moltis review",
    "targetKeywords": [
      "moltis reseña",
      "moltis agente ia",
      "moltis ollama",
      "moltis voz",
      "agente ia autoalojado rust"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Moltis es un servidor de agente de IA personal con licencia MIT, en un binario de Rust, que ejecuta modelos GGUF por sí mismo o usa Ollama o LM Studio, en tu propio hardware.** **La web del proyecto pide tratarlo como alfa.** El software es gratuito; el uso de modelos lo factura el proveedor que elijas y, con un modelo local, solo cuesta tu propio hardware.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Moltis funciona con modelos locales?",
        "answer": "Sí, según la documentación. Moltis detecta Ollama en su dirección local por defecto, funciona con LM Studio o cualquier servidor local compatible con OpenAI y puede ejecutar modelos GGUF por sí mismo; la documentación dice que los modelos locales integrados no admiten tool calling.",
        "bullets": [
          "Un único binario en Rust que puede ejecutar modelos GGUF por sí mismo.",
          "Servidor gratuito con licencia MIT: script de instalación, Homebrew, Docker o compilaciones firmadas de escritorio y CLI.",
          "Entrada y salida de voz con proveedores de voz en la nube y locales, además de memoria, programación y comandos en sandbox.",
          "El sitio web pide tratar Moltis como alfa y no darle acceso amplio al sistema."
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
        "label": "Conseguir Moltis",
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
        "label": "Cómo configurar Moltis",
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
            "text": "Moltis es un servidor de agente de IA personal, autoalojado y de código abierto, en un binario de Rust, con interfaz web, voz, memoria, herramientas en sandbox y canales de chat."
          },
          {
            "type": "plain-terms",
            "text": "Instalas un programa en un equipo Mac, Linux o Windows o en Docker, terminas la configuración en el navegador, añades un proveedor de modelos y luego hablas con el agente en la interfaz web o desde apps de chat."
          }
        ],
        "items": [
          "Instalación: script de una línea, Homebrew, Docker o cargo; también hay compilaciones beta firmadas de escritorio y CLI; el primer arranque imprime un código de configuración para el navegador.",
          "Modelos: Ollama, LM Studio, modelos GGUF locales integrados y proveedores en la nube; el sitio web cuenta más de 20 proveedores.",
          "Voz: 8 proveedores de texto a voz y 7 de voz a texto, en la nube y locales.",
          "Canales y herramientas: Telegram, Signal, WhatsApp, Discord, Teams, Slack, Matrix y Nostr, además de servidores MCP, automatización del navegador y tareas cron.",
          "La última versión estable es la 20261023.01 del 23 de octubre de 2026; el repositorio siguió recibiendo commits el 22 de diciembre de 2026."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum no ha probado Moltis en la práctica; este análisis se basa en su repositorio, documentación y web."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Conseguir Moltis",
        "content": [
          "**Instala Moltis con el script, Homebrew o Docker, inícialo y termina la configuración en el navegador con el código de configuración que aparece en el terminal.**"
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Sitio web",
            "Enlace": "[moltis.org](https://www.moltis.org)"
          },
          {
            "Elemento": "Documentación",
            "Enlace": "[Documentación de Moltis](https://docs.moltis.org)"
          },
          {
            "Elemento": "Código fuente",
            "Enlace": "[Moltis en GitHub](https://github.com/moltis-org/moltis)"
          },
          {
            "Elemento": "Releases",
            "Enlace": "[Releases de Moltis](https://github.com/moltis-org/moltis/releases)"
          },
          {
            "Elemento": "Inicio rápido",
            "Enlace": "[Inicio rápido de Moltis](https://docs.moltis.org/quickstart.html)"
          }
        ],
        "note": "El README ofrece un script de instalación para macOS y Linux (`curl ... | sh`), Homebrew (`brew install moltis-org/tap/moltis`), una imagen de Docker multiarquitectura (`ghcr.io/moltis-org/moltis:latest`) y `cargo install`. La versión 20261023.01 también incluye un archivo de la app de macOS, AppImage de Linux, paquetes `.deb`, `.rpm` y snap, archivos CLI y un ejecutable CLI para Windows x86_64; las compilaciones firmadas de escritorio figuran como builds beta. No se encontró un mínimo de hardware fijo; una opción de compilación `lightweight` apunta a dispositivos pequeños como la Raspberry Pi."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Atributo",
          "Moltis"
        ],
        "rows": [
          {
            "Atributo": "Versión",
            "Moltis": "20261023.01"
          },
          {
            "Atributo": "Última actualización",
            "Moltis": "22 de diciembre de 2026"
          },
          {
            "Atributo": "Licencia",
            "Moltis": "MIT"
          },
          {
            "Atributo": "Plataforma",
            "Moltis": "macOS, Linux, Windows (CLI), Docker"
          },
          {
            "Atributo": "Modelos locales",
            "Moltis": "Ollama, LM Studio, GGUF integrado"
          },
          {
            "Atributo": "Precio",
            "Moltis": "Gratis (el uso de modelos lo factura tu proveedor)"
          },
          {
            "Atributo": "Empresa",
            "Moltis": "No se indica en el sitio web"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Qué hace Moltis",
        "content": [
          "**Moltis es un servidor de agente personal persistente: un binario de Rust que se sitúa entre tú y tus modelos de lenguaje, guarda el estado de las sesiones y te llega mediante una interfaz web y canales de chat.** El README lo describe como un servidor de agente local primero, en sandbox y auditable.",
          "Combina memoria a largo plazo con búsqueda vectorial y de texto completo, programación con cron, automatización del navegador, skills, servidores MCP por stdio y HTTP/SSE, y entrada y salida de voz con 8 proveedores de texto a voz y 7 de voz a texto.",
          "Los mensajes pueden llegar desde Telegram, Signal, WhatsApp, Discord, Microsoft Teams, Slack, Matrix y Nostr. Clientes nativos de iOS y Android y una app de escritorio para macOS se conectan a un servidor en marcha."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Cómo configurar Moltis",
        "content": [
          "**El orden sigue la guía de inicio oficial.**"
        ],
        "numberedItems": [
          "Instala con `curl -fsSL https://www.moltis.org/install.sh | sh` o `brew install moltis-org/tap/moltis`.",
          "Arráncalo con `moltis` y abre la dirección que muestra, por defecto `http://localhost:13131`.",
          "En Settings → Providers añade un proveedor, Ollama o Local LLM con un modelo de la lista o de Hugging Face.",
          "Abre la pestaña Chat y envía un primer mensaje.",
          "Opcional: conecta Telegram o Discord, o añade servidores MCP."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware",
        "items": [
          "La [documentación de modelos locales](https://docs.moltis.org/local-llm.html) sugiere según la RAM: unos 1B con 4 GB, 3B con 8 GB, 7B a 8B con 16 GB y 14B desde 32 GB.",
          "Aceleración por GPU: Metal en macOS; CUDA y Vulkan requieren compilar con la función correspondiente.",
          "Los modelos MLX solo funcionan en Mac con Apple Silicon."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Modelos y configuración local",
        "content": [
          "**Inicia Moltis, termina el asistente de configuración en el navegador y añade un proveedor: Ollama y LM Studio se detectan en sus direcciones locales por defecto, o puedes descargar un modelo GGUF para el runtime local integrado.**"
        ],
        "columns": [
          "Proveedor",
          "Lo que dicen las fuentes"
        ],
        "rows": [
          {
            "Proveedor": "Ollama",
            "Lo que dicen las fuentes": "Se detecta automáticamente en su dirección local por defecto, sin clave de API"
          },
          {
            "Proveedor": "LM Studio",
            "Lo que dicen las fuentes": "Se detecta en su dirección por defecto; también cualquier servidor local compatible con OpenAI, como llama.cpp"
          },
          {
            "Proveedor": "GGUF local integrado",
            "Lo que dicen las fuentes": "Ejecuta modelos GGUF en tu equipo; según la documentación, sin tool calling"
          },
          {
            "Proveedor": "Proveedores en la nube",
            "Lo que dicen las fuentes": "Inicio de sesión con OpenAI Codex y GitHub Copilot y endpoints propios compatibles con OpenAI; el sitio web cuenta más de 20 proveedores"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Ejemplos de uso",
        "items": [
          "**Asistente en el chat:** escribe al agente por Telegram o Discord.",
          "**Pequeñas automatizaciones:** programa tareas con cron y deja que las herramientas corran en el sandbox.",
          "**Herramientas extra:** conecta servidores MCP, por ejemplo para un alojamiento de código."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores comunes",
        "items": [
          "**Esperar herramientas del modelo local integrado.** Según la documentación no puede llamarlas: archivos, comandos y búsqueda en memoria quedan desactivados.",
          "**Cargar un modelo demasiado grande.** Si falta memoria, la documentación aconseja un nivel menor o más cuantización.",
          "**Compilar sin la función de GPU.** CUDA y Vulkan no vienen en todas las compilaciones; revísalo si va lento."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y límites",
        "content": [
          "**El README dice que tus claves nunca salen de tu equipo y que cada comando se ejecuta en un contenedor sandbox, nunca en tu host.** Los prompts siguen yendo al proveedor de modelos que conectes."
        ],
        "items": [
          "Con Ollama, LM Studio o un modelo GGUF integrado, la inferencia puede quedarse en tu equipo; con un proveedor en la nube, los prompts van a ese proveedor, y los mensajes de los canales de chat pasan por el servicio que conectes, como Telegram o Slack.",
          "La documentación de modelos locales dice que los modelos locales integrados no admiten tool calling, así que las operaciones con archivos y los comandos de shell no están disponibles con ellos; consulta la documentación actual antes de confiar en ello.",
          "El README y la documentación que leyó PromptQuorum no contienen ninguna declaración sobre telemetría, ni a favor ni en contra, y PromptQuorum no encontró en el sitio web política de privacidad, términos ni datos de la empresa.",
          "El sitio web dice que los asistentes de IA locales aún son software temprano y aconseja revisar los permisos de las herramientas y evitar un acceso amplio al sistema; los backends de sandbox son Docker, Podman, Apple Container y herramientas WASM."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Moltis frente a alternativas",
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
            "Herramienta": "Moltis",
            "Elígela si": "Quieres un binario de Rust con voz, memoria, comandos en sandbox y muchos canales de chat",
            "Precio": "Gratis"
          },
          {
            "Herramienta": "[Hermes Agent](/es/power-local-llm/hermes-agent-review)",
            "Elígela si": "Quieres un agente que se automejora con memoria persistente",
            "Precio": "Gratis"
          },
          {
            "Herramienta": "[Nanobot](/es/power-local-llm/nanobot-review)",
            "Elígela si": "Quieres un agente autoalojado con memoria persistente, herramientas MCP y enlaces a apps de chat",
            "Precio": "Gratis"
          },
          {
            "Herramienta": "[PicoClaw](/es/power-local-llm/picoclaw-review)",
            "Elígela si": "Quieres un agente pequeño en Go para placas baratas y móviles antiguos",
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
            "q": "¿Moltis es gratis?",
            "a": "El software es de código abierto con licencia MIT y gratuito de ejecutar. El uso de modelos lo factura el proveedor que conectes; un modelo local solo cuesta tu propio hardware y la electricidad."
          },
          {
            "q": "¿Habla y escucha?",
            "a": "El README menciona entrada y salida de voz con 8 proveedores de texto a voz y 7 de voz a texto, y el sitio web dice que se admiten proveedores en la nube y locales."
          },
          {
            "q": "¿Moltis es estable?",
            "a": "No según su propio sitio web, que pide tratar Moltis como alfa. Espera cambios y revisa los permisos de las herramientas antes de darle acceso amplio."
          },
          {
            "q": "¿Hay una app móvil?",
            "a": "El README menciona una app nativa de iOS y un cliente de Android, ambos para conectarse a un servidor Moltis que tú ejecutas; el agente en sí corre en el servidor."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "Moltis encaja con quien se maneja con un servidor autoalojado y quiere un agente con voz, memoria, comandos en sandbox, MCP y canales de chat con Ollama, LM Studio o modelos GGUF integrados.",
          "Las reservas: el proyecto se declara alfa, los modelos locales integrados no tienen tool calling según su documentación, PromptQuorum no encontró en el sitio web política de privacidad ni datos de la empresa, la última versión estable es del 23 de octubre de 2026."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[README](https://github.com/moltis-org/moltis#readme) — funciones, comandos de instalación, afirmaciones de seguridad.",
          "[Documentación](https://docs.moltis.org) — proveedores, modelos locales, voz, inicio rápido.",
          "[Sitio web](https://www.moltis.org) — posicionamiento, voz, aviso de alfa.",
          "[Releases](https://github.com/moltis-org/moltis/releases) — versión 20261023.01 y archivos de instalación.",
          "[Guía de inicio](https://docs.moltis.org/quickstart.html) y [documentación de modelos locales](https://docs.moltis.org/local-llm.html)."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de Hermes Agent](/es/power-local-llm/hermes-agent-review) — un agente que se automejora con memoria persistente.",
          "[Reseña de Ollama](/es/power-local-llm/ollama-review) — un runtime que Moltis puede usar.",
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
    "heroImage": "/images/moltis-review-hero-fr.webp",
    "title": "Moltis Review : votre agent IA en un seul binaire Rust",
    "seoTitle": "Moltis Review : votre agent IA en un seul binaire Rust",
    "intro": "Moltis est un serveur d’agent d’IA personnel open source, écrit en Rust et livré en un seul binaire. Il apporte la voix en entrée et en sortie, une mémoire à long terme, l’exécution de commandes en bac à sable, MCP et des canaux de messagerie, et peut utiliser des modèles locaux via Ollama, LM Studio ou la prise en charge GGUF intégrée. Cette analyse couvre l’installation, les modèles locaux, le traitement des données et les alternatives.",
    "metaDescription": "Moltis est un serveur d’agent gratuit sous licence MIT en un binaire Rust : il exécute des modèles GGUF ou utilise Ollama, avec voix et mémoire.",
    "twitterDescription": "Moltis est un serveur d’agent gratuit sous licence MIT en un binaire Rust : il exécute des modèles GGUF ou utilise Ollama, avec voix et mémoire.",
    "audience": "Les personnes à l’aise avec un serveur auto-hébergé qui veulent un agent avec voix, mémoire, commandes en bac à sable et canaux de messagerie, et acceptent que le projet se dise lui-même en alpha.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "moltis review",
    "targetKeywords": [
      "test moltis",
      "moltis agent ia",
      "moltis ollama",
      "moltis voix",
      "agent ia auto-hébergé rust"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Moltis est un serveur d’agent d’IA personnel sous licence MIT, en un binaire Rust, qui exécute lui-même des modèles GGUF ou utilise Ollama ou LM Studio, sur votre matériel.** **Le site du projet demande de le traiter comme une alpha.** Le logiciel est gratuit ; l’usage des modèles est facturé par le fournisseur choisi, ou ne coûte que votre matériel avec un modèle local.",
    "quickAnswerTop": {
      "fr": {
        "question": "Moltis fonctionne-t-il avec des modèles locaux ?",
        "answer": "Oui, selon la documentation. Moltis détecte Ollama à son adresse locale par défaut, fonctionne avec LM Studio ou tout serveur local compatible OpenAI et peut exécuter lui-même des modèles GGUF ; la doc indique que les modèles locaux intégrés ne gèrent pas l’appel d’outils.",
        "bullets": [
          "Un seul binaire Rust qui peut exécuter lui-même des modèles GGUF.",
          "Serveur gratuit sous licence MIT : script d’installation, Homebrew, Docker ou builds signés de bureau et de CLI.",
          "Voix en entrée et en sortie avec des fournisseurs vocaux cloud et locaux, plus mémoire, planification et commandes en bac à sable.",
          "Le site demande de traiter Moltis comme alpha et de ne pas lui donner un large accès au système."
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
        "label": "Obtenir Moltis",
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
        "label": "Installer Moltis",
        "anchor": "setup"
      },
      {
        "label": "Configuration matérielle",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Modèles et installation locale",
        "anchor": "local-setup"
      },
      {
        "label": "Exemples d’usage",
        "anchor": "usage-examples"
      },
      {
        "label": "Erreurs fréquentes",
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
            "text": "Moltis est un serveur d’agent d’IA personnel open source et auto-hébergé, en un binaire Rust, avec interface web, voix, mémoire, outils en bac à sable et canaux de messagerie."
          },
          {
            "type": "plain-terms",
            "text": "Vous installez un programme sur un Mac, une machine Linux ou Windows, ou dans Docker, terminez la configuration dans le navigateur, ajoutez un fournisseur de modèles, puis parlez à l’agent dans l’interface web ou depuis des applis de chat."
          }
        ],
        "items": [
          "Installation : script d’une ligne, Homebrew, Docker ou cargo ; des builds bêta signés de bureau et de CLI existent aussi ; le premier lancement affiche un code de configuration pour le navigateur.",
          "Modèles : Ollama, LM Studio, modèles GGUF locaux intégrés et fournisseurs cloud ; le site compte plus de 20 fournisseurs.",
          "Voix : 8 fournisseurs de synthèse vocale et 7 de reconnaissance vocale, cloud et locaux.",
          "Canaux et outils : Telegram, Signal, WhatsApp, Discord, Teams, Slack, Matrix et Nostr, plus serveurs MCP, automatisation du navigateur et tâches cron.",
          "La dernière version stable est 20261023.01, du 23 octobre 2026 ; le dépôt recevait encore des commits le 22 décembre 2026."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum n’a pas essayé Moltis en pratique ; cet article repose sur le dépôt, la documentation et le site web."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir Moltis",
        "content": [
          "**Installez Moltis avec le script, Homebrew ou Docker, démarrez-le, puis terminez la configuration dans votre navigateur avec le code de configuration affiché dans le terminal.**"
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Site web",
            "Lien": "[moltis.org](https://www.moltis.org)"
          },
          {
            "Élément": "Documentation",
            "Lien": "[Documentation de Moltis](https://docs.moltis.org)"
          },
          {
            "Élément": "Code source",
            "Lien": "[Moltis sur GitHub](https://github.com/moltis-org/moltis)"
          },
          {
            "Élément": "Releases",
            "Lien": "[Releases de Moltis](https://github.com/moltis-org/moltis/releases)"
          },
          {
            "Élément": "Démarrage rapide",
            "Lien": "[Démarrage rapide de Moltis](https://docs.moltis.org/quickstart.html)"
          }
        ],
        "note": "Le README indique un script d’installation pour macOS et Linux (`curl ... | sh`), Homebrew (`brew install moltis-org/tap/moltis`), une image Docker multi-architecture (`ghcr.io/moltis-org/moltis:latest`) et `cargo install`. La version 20261023.01 liste aussi une archive de l’app macOS, un AppImage Linux, des paquets `.deb`, `.rpm` et snap, des archives CLI et un exécutable CLI Windows x86_64 ; les builds de bureau signés sont documentés comme builds bêta. Aucune configuration minimale n’a été trouvée ; une option de compilation `lightweight` cible les petits appareils comme le Raspberry Pi."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En bref",
        "columns": [
          "Critère",
          "Moltis"
        ],
        "rows": [
          {
            "Critère": "Version",
            "Moltis": "20261023.01"
          },
          {
            "Critère": "Dernière mise à jour",
            "Moltis": "22 décembre 2026"
          },
          {
            "Critère": "Licence",
            "Moltis": "MIT"
          },
          {
            "Critère": "Plateforme",
            "Moltis": "macOS, Linux, Windows (CLI), Docker"
          },
          {
            "Critère": "Modèles locaux",
            "Moltis": "Ollama, LM Studio, GGUF intégré"
          },
          {
            "Critère": "Prix",
            "Moltis": "Gratuit (usage des modèles facturé par votre fournisseur)"
          },
          {
            "Critère": "Société",
            "Moltis": "Non indiquée sur le site"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Ce que fait Moltis",
        "content": [
          "**Moltis est un serveur d’agent personnel persistant : un binaire Rust placé entre vous et vos modèles de langage, qui conserve l’état des sessions et vous joint via une interface web et des canaux de messagerie.** Le README le décrit comme un serveur d’agent local d’abord, en bac à sable et auditable.",
          "Il combine mémoire à long terme avec recherche vectorielle et plein texte, planification cron, automatisation du navigateur, skills, serveurs MCP en stdio et HTTP/SSE, et voix en entrée et en sortie via 8 fournisseurs de synthèse vocale et 7 de reconnaissance vocale.",
          "Les messages peuvent arriver de Telegram, Signal, WhatsApp, Discord, Microsoft Teams, Slack, Matrix et Nostr. Des clients natifs iOS et Android et une app de bureau macOS se connectent à un serveur en cours d’exécution."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Installer Moltis",
        "content": [
          "**L’ordre suit le guide de démarrage officiel.**"
        ],
        "numberedItems": [
          "Installez avec `curl -fsSL https://www.moltis.org/install.sh | sh` ou `brew install moltis-org/tap/moltis`.",
          "Lancez `moltis` et ouvrez l’adresse affichée, par défaut `http://localhost:13131`.",
          "Dans Settings → Providers, ajoutez un fournisseur, Ollama ou Local LLM avec un modèle de la liste ou de Hugging Face.",
          "Ouvrez l’onglet Chat et envoyez un premier message.",
          "Facultatif : connectez Telegram ou Discord, ou ajoutez des serveurs MCP."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Configuration matérielle",
        "items": [
          "La [documentation des modèles locaux](https://docs.moltis.org/local-llm.html) propose selon la RAM : environ 1B à 4 Go, 3B à 8 Go, 7B à 8B à 16 Go et 14B à partir de 32 Go.",
          "Accélération GPU : Metal sous macOS ; CUDA et Vulkan demandent une compilation avec l’option correspondante.",
          "Les modèles MLX ne tournent que sur Mac Apple Silicon."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Modèles et installation locale",
        "content": [
          "**Démarrez Moltis, terminez l’assistant de configuration dans le navigateur et ajoutez un fournisseur : Ollama et LM Studio sont détectés à leurs adresses locales par défaut, ou vous pouvez télécharger un modèle GGUF pour le runtime local intégré.**"
        ],
        "columns": [
          "Fournisseur",
          "Ce que disent les sources"
        ],
        "rows": [
          {
            "Fournisseur": "Ollama",
            "Ce que disent les sources": "Détecté automatiquement à son adresse locale par défaut, sans clé d’API"
          },
          {
            "Fournisseur": "LM Studio",
            "Ce que disent les sources": "Détecté à son adresse par défaut ; aussi tout serveur local compatible OpenAI comme llama.cpp"
          },
          {
            "Fournisseur": "GGUF local intégré",
            "Ce que disent les sources": "Exécute des modèles GGUF sur votre machine ; selon la doc, sans appel d’outils"
          },
          {
            "Fournisseur": "Fournisseurs cloud",
            "Ce que disent les sources": "Connexion à OpenAI Codex et GitHub Copilot et points d’accès personnalisés compatibles OpenAI ; le site compte plus de 20 fournisseurs"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemples d’usage",
        "items": [
          "**Assistant dans une messagerie :** écrivez à l’agent via Telegram ou Discord.",
          "**Petites automatisations :** planifiez des tâches avec cron et exécutez les outils dans le bac à sable.",
          "**Outils supplémentaires :** branchez des serveurs MCP, par exemple pour un hébergeur de code."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs fréquentes",
        "items": [
          "**Attendre des appels d’outils du modèle local intégré.** Selon la doc, il n’en fait pas : fichiers, commandes shell et recherche en mémoire sont désactivés.",
          "**Charger un modèle trop gros pour la RAM.** La doc conseille un palier plus petit ou une quantification plus forte.",
          "**Compiler sans l’option GPU.** CUDA et Vulkan ne sont pas dans toutes les versions ; vérifiez avant d’accuser la lenteur."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et limites",
        "content": [
          "**Le README affirme que vos clés ne quittent jamais votre machine et que chaque commande s’exécute dans un conteneur en bac à sable, jamais sur votre hôte.** Les prompts partent toujours vers le fournisseur de modèles que vous connectez."
        ],
        "items": [
          "Avec Ollama, LM Studio ou un modèle GGUF intégré, l’inférence peut rester sur votre machine ; avec un fournisseur cloud, les prompts vont chez ce fournisseur, et les messages des canaux de chat transitent par le service connecté, comme Telegram ou Slack.",
          "La documentation des modèles locaux indique que les modèles locaux intégrés ne gèrent pas l’appel d’outils, donc les opérations sur fichiers et les commandes shell ne sont pas disponibles avec eux ; vérifiez la doc actuelle avant de vous y fier.",
          "Le README et la documentation lus par PromptQuorum ne contiennent aucune déclaration sur la télémétrie, ni dans un sens ni dans l’autre, et PromptQuorum n’a trouvé sur le site ni politique de confidentialité, ni conditions, ni coordonnées de l’entreprise.",
          "Le site indique que les assistants d’IA locaux sont encore des logiciels jeunes et conseille de revoir les autorisations des outils et d’éviter un large accès au système ; les backends de bac à sable sont Docker, Podman, Apple Container et des outils WASM."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Moltis face aux alternatives",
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
            "Outil": "Moltis",
            "À choisir si": "Vous voulez un binaire Rust avec voix, mémoire, commandes en bac à sable et nombreux canaux de messagerie",
            "Prix": "Gratuit"
          },
          {
            "Outil": "[Hermes Agent](/fr/power-local-llm/hermes-agent-review)",
            "À choisir si": "Vous voulez un agent qui s’améliore seul, avec mémoire persistante",
            "Prix": "Gratuit"
          },
          {
            "Outil": "[Nanobot](/fr/power-local-llm/nanobot-review)",
            "À choisir si": "Vous voulez un agent auto-hébergé avec mémoire persistante, outils MCP et liens vers des applis de chat",
            "Prix": "Gratuit"
          },
          {
            "Outil": "[PicoClaw](/fr/power-local-llm/picoclaw-review)",
            "À choisir si": "Vous voulez un petit agent Go pour cartes bon marché et vieux téléphones",
            "Prix": "Gratuit"
          },
          {
            "Outil": "[QwenPaw](/fr/power-local-llm/qwenpaw-review)",
            "À choisir si": "Vous voulez mémoire à long terme, skills et une app de bureau",
            "Prix": "Gratuit"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Moltis est-il gratuit ?",
            "a": "Le logiciel est open source sous licence MIT et gratuit à exécuter. L’usage des modèles est facturé par le fournisseur connecté ; un modèle local ne coûte que votre matériel et l’électricité."
          },
          {
            "q": "Peut-il parler et écouter ?",
            "a": "Le README mentionne la voix en entrée et en sortie avec 8 fournisseurs de synthèse vocale et 7 de reconnaissance vocale, et le site dit que les fournisseurs cloud et locaux sont pris en charge."
          },
          {
            "q": "Moltis est-il stable ?",
            "a": "Pas selon son propre site, qui demande de traiter Moltis comme alpha. Attendez-vous à des changements et vérifiez les autorisations des outils avant de lui donner un large accès."
          },
          {
            "q": "Existe-t-il une appli mobile ?",
            "a": "Le README mentionne une appli iOS native et un client Android, tous deux pour se connecter à un serveur Moltis que vous exploitez ; l’agent lui-même tourne sur le serveur."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Moltis convient à ceux qui savent gérer un serveur auto-hébergé et veulent un agent avec voix, mémoire, commandes en bac à sable, MCP et canaux de messagerie sur Ollama, LM Studio ou des modèles GGUF intégrés.",
          "Les réserves : le projet se déclare alpha, les modèles locaux intégrés n’ont pas d’appel d’outils selon sa doc, PromptQuorum n’a trouvé sur le site ni politique de confidentialité ni coordonnées d’entreprise, la dernière version stable date du 23 octobre 2026."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[README](https://github.com/moltis-org/moltis#readme) — fonctions, commandes d’installation, affirmations de sécurité.",
          "[Documentation](https://docs.moltis.org) — fournisseurs, modèles locaux, voix, démarrage rapide.",
          "[Site web](https://www.moltis.org) — positionnement, voix, avertissement alpha.",
          "[Releases](https://github.com/moltis-org/moltis/releases) — version 20261023.01 et fichiers d’installation.",
          "[Guide de démarrage](https://docs.moltis.org/quickstart.html) et [documentation des modèles locaux](https://docs.moltis.org/local-llm.html)."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lectures associées",
        "items": [
          "[Analyse de Hermes Agent](/fr/power-local-llm/hermes-agent-review) — un agent qui s’améliore seul, avec mémoire persistante.",
          "[Analyse d’Ollama](/fr/power-local-llm/ollama-review) — un runtime que Moltis peut utiliser.",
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
    "heroImage": "/images/moltis-review-hero-ja.webp",
    "title": "Moltisレビュー：Rust単一バイナリの個人AIエージェント",
    "seoTitle": "Moltisレビュー：Rust単一バイナリの個人AIエージェント",
    "intro": "Moltisは、Rustで書かれ単一バイナリで配布されるオープンソースの個人用AIエージェントサーバーです。音声の入出力、長期記憶、サンドボックス内のコマンド実行、MCP、チャット連携を備え、Ollama、LM Studio、内蔵のGGUF対応でローカルモデルを使えます。このレビューでは導入、ローカルモデル、データの扱い、代替候補を扱います。",
    "metaDescription": "MoltisはMITライセンスの無料エージェントサーバーです。Rust製の単一バイナリで、GGUFモデルを自ら実行でき、Ollamaにも対応。音声、記憶、サンドボックス実行を備えます。",
    "twitterDescription": "MoltisはMITライセンスの無料エージェントサーバーです。Rust製の単一バイナリで、GGUFモデルを自ら実行でき、Ollamaにも対応。音声、記憶、サンドボックス実行を備えます。",
    "audience": "自己ホスト型サーバーを運用でき、音声、記憶、サンドボックス内のコマンド、チャット連携を備えたエージェントがほしく、プロジェクト自身がアルファ版としている点を受け入れられる人。",
    "readTime": "読了5分",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "moltis review",
    "targetKeywords": [
      "moltis レビュー",
      "moltis ai エージェント",
      "moltis ollama",
      "moltis 音声",
      "自己ホスト ai エージェント rust"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**MoltisはMITライセンスの個人用AIエージェントサーバーで、Rust製の単一バイナリです。GGUFモデルを自ら実行することも、OllamaやLM Studioを使うこともでき、自分のハードウェアで動きます。** **公式サイトはアルファ版として扱うよう求めています。** ソフトウェアは無料で、モデルの利用料は選んだプロバイダーが請求し、ローカルモデルなら自分のハードウェアの費用だけです。",
    "quickAnswerTop": {
      "ja": {
        "question": "Moltisはローカルモデルで動きますか？",
        "answer": "ドキュメントによると動きます。MoltisはOllamaを既定のローカルアドレスで検出し、LM StudioやOpenAI互換のローカルサーバーと連携し、GGUFモデルを自分で実行することもできます。ただしドキュメントには、内蔵のローカルモデルはツール呼び出しに対応しないとあります。",
        "bullets": [
          "Rustの単一バイナリで、GGUFモデルを自分で実行できます。",
          "MITライセンスの無料サーバー。インストールスクリプト、Homebrew、Docker、署名済みのデスクトップ版とCLI版があります。",
          "クラウドとローカルの音声プロバイダーによる音声の入出力に加え、記憶、スケジュール実行、サンドボックス内のコマンド実行があります。",
          "公式サイトは、Moltisをアルファ版として扱い、広いシステム権限を与えないよう勧めています。"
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
        "label": "Moltisの入手",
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
        "label": "Moltisのセットアップ手順",
        "anchor": "setup"
      },
      {
        "label": "ハードウェア要件",
        "anchor": "hardware-requirements"
      },
      {
        "label": "モデルとローカル設定",
        "anchor": "local-setup"
      },
      {
        "label": "活用例",
        "anchor": "usage-examples"
      },
      {
        "label": "よくある間違い",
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
            "text": "Moltisは、Web画面、音声、記憶、サンドボックス内のツール、チャット連携を備えた、Rust製の単一バイナリで動く自己ホスト型のオープンソース個人用AIエージェントサーバーです。"
          },
          {
            "type": "plain-terms",
            "text": "Mac、Linux、Windowsのマシン、またはDockerに1つのプログラムを入れ、ブラウザで設定を終え、モデルプロバイダーを追加すれば、Web画面やチャットアプリからエージェントに話しかけられます。"
          }
        ],
        "items": [
          "導入：1行のスクリプト、Homebrew、Docker、cargoのいずれか。署名済みのデスクトップ版とCLI版のベータもあり、初回起動時にはブラウザ用のセットアップコードが表示されます。",
          "モデル：Ollama、LM Studio、内蔵のローカルGGUFモデル、クラウドプロバイダー。公式サイトは20以上のプロバイダーに対応としています。",
          "音声：音声合成8種、音声認識7種のプロバイダー。クラウドとローカルの両方があります。",
          "チャット連携とツール：Telegram、Signal、WhatsApp、Discord、Teams、Slack、Matrix、Nostr、さらにMCPサーバー、ブラウザ自動操作、cronジョブ。",
          "最新の安定版リリースは2026年10月23日の20261023.01で、リポジトリには2026年12月22日にもコミットがありました。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorumはMoltisの実機テストをしていません。本レビューはリポジトリ、ドキュメント、公式サイトに基づきます。"
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Moltisの入手",
        "content": [
          "**スクリプト、HomebrewまたはDockerでMoltisをインストールして起動し、ターミナルに表示されるセットアップコードを使ってブラウザで設定を終えます。**"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "リンク": "[moltis.org](https://www.moltis.org)"
          },
          {
            "項目": "ドキュメント",
            "リンク": "[Moltisのドキュメント](https://docs.moltis.org)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[GitHubのMoltis](https://github.com/moltis-org/moltis)"
          },
          {
            "項目": "リリース",
            "リンク": "[Moltisのリリース](https://github.com/moltis-org/moltis/releases)"
          },
          {
            "項目": "クイックスタート",
            "リンク": "[Moltisのクイックスタート](https://docs.moltis.org/quickstart.html)"
          }
        ],
        "note": "READMEには、macOSとLinux向けのインストールスクリプト（`curl ... | sh`）、Homebrew（`brew install moltis-org/tap/moltis`）、マルチアーキテクチャ対応のDockerイメージ（`ghcr.io/moltis-org/moltis:latest`）、`cargo install`が載っています。リリース20261023.01には、macOSアプリのアーカイブ、LinuxのAppImage、`.deb`、`.rpm`、snapパッケージ、CLIのアーカイブ、Windows x86_64向けのCLI実行ファイルも含まれ、署名済みのデスクトップ版はベータビルドとして記載されています。固定のハードウェア要件は見つかりませんでした。`lightweight`ビルドの選択肢はRaspberry Piのような小型機器向けです。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概要表",
        "columns": [
          "項目",
          "Moltis"
        ],
        "rows": [
          {
            "項目": "バージョン",
            "Moltis": "20261023.01"
          },
          {
            "項目": "最終更新",
            "Moltis": "2026年12月22日"
          },
          {
            "項目": "ライセンス",
            "Moltis": "MIT"
          },
          {
            "項目": "対応環境",
            "Moltis": "macOS、Linux、Windows（CLI）、Docker"
          },
          {
            "項目": "ローカルモデル",
            "Moltis": "Ollama、LM Studio、内蔵GGUF"
          },
          {
            "項目": "料金",
            "Moltis": "無料（モデルの利用料はプロバイダーが請求）"
          },
          {
            "項目": "運営会社",
            "Moltis": "公式サイトに記載なし"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Moltisができること",
        "content": [
          "**Moltisは常駐型の個人用エージェントサーバーで、あなたと言語モデルの間に入るRust製の単一バイナリです。セッションの状態を保ち、Web画面とチャット連携から呼び出せます。** READMEは、ローカルファーストでサンドボックス化された、監査しやすいエージェントサーバーと説明しています。",
          "ベクトル検索と全文検索による長期記憶、cronによるスケジュール、ブラウザの自動操作、スキル、stdioとHTTP/SSEのMCPサーバー、音声合成8種と音声認識7種のプロバイダーによる音声入出力を備えます。",
          "メッセージはTelegram、Signal、WhatsApp、Discord、Microsoft Teams、Slack、Matrix、Nostrから届きます。ネイティブのiOS・AndroidクライアントとmacOS向けデスクトップアプリは、動作中のサーバーに接続します。"
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Moltisのセットアップ手順",
        "content": [
          "**公式クイックスタートに沿った順番です。**"
        ],
        "numberedItems": [
          "`curl -fsSL https://www.moltis.org/install.sh | sh`または`brew install moltis-org/tap/moltis`で導入します。",
          "`moltis`で起動し、表示されるアドレス（標準は`http://localhost:13131`）を開きます。",
          "Settings → Providersで、プロバイダー、Ollama、またはLocal LLM（一覧やHugging Faceのモデル）を追加します。",
          "Chatタブを開いて最初のメッセージを送ります。",
          "任意：TelegramやDiscordを接続するか、MCPサーバーを追加します。"
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "ハードウェア要件",
        "items": [
          "[ローカルモデルの文書](https://docs.moltis.org/local-llm.html)はRAM別の目安を示します。4 GBで約1B、8 GBで3B、16 GBで7B〜8B、32 GB以上で14Bです。",
          "GPU高速化：macOSはMetal。CUDAとVulkanは対応機能を有効にしたビルドが必要です。",
          "MLXモデルはApple Silicon搭載Macのみです。"
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "モデルとローカル設定",
        "content": [
          "**Moltisを起動してブラウザでセットアップを終え、プロバイダーを追加します。OllamaとLM Studioは既定のローカルアドレスで検出され、内蔵のローカルランタイム向けにGGUFモデルをダウンロードすることもできます。**"
        ],
        "columns": [
          "プロバイダー",
          "資料の記載"
        ],
        "rows": [
          {
            "プロバイダー": "Ollama",
            "資料の記載": "既定のローカルアドレスで自動検出。APIキーは不要"
          },
          {
            "プロバイダー": "LM Studio",
            "資料の記載": "既定のアドレスで検出。llama.cppなどOpenAI互換のローカルサーバーも可"
          },
          {
            "プロバイダー": "内蔵のローカルGGUF",
            "資料の記載": "自分のマシンでGGUFモデルを実行。ドキュメントによるとツール呼び出しなし"
          },
          {
            "プロバイダー": "クラウドプロバイダー",
            "資料の記載": "OpenAI CodexとGitHub Copilotのサインイン、OpenAI互換のカスタムエンドポイント。公式サイトは20以上のプロバイダーとしている"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "活用例",
        "items": [
          "**チャットアプリの助手：** TelegramやDiscordからエージェントに話しかけます。",
          "**小さな自動化：** cronで定期タスクを組み、ツールはサンドボックスで実行します。",
          "**ツールの追加：** MCPサーバー（コードホスティングなど）を接続します。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくある間違い",
        "items": [
          "**内蔵ローカルモデルにツール実行を期待する。** 文書によるとツール呼び出しはできず、ファイル操作、シェル、記憶検索は無効になります。",
          "**RAMに対して大きすぎるモデルを読み込む。** 不足時は小さい区分か強い量子化が勧められています。",
          "**GPU機能なしでビルドする。** CUDAやVulkanは全ビルドに含まれないため、遅いときは確認してください。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシーと制限",
        "content": [
          "**READMEは、キーがマシンの外に出ることはなく、すべてのコマンドはホストではなくサンドボックスのコンテナで実行されると述べています。** プロンプトは、接続したモデルプロバイダーには送られます。"
        ],
        "items": [
          "Ollama、LM Studio、内蔵GGUFモデルなら推論は自分のマシン上にとどめられますが、クラウドのプロバイダーではプロンプトがそのプロバイダーに渡り、チャット連携のメッセージはTelegramやSlackなど接続したサービスを経由します。",
          "ローカルモデルのドキュメントには、内蔵のローカルモデルはツール呼び出しに対応せず、ファイル操作やシェルコマンドは使えないとあります。頼る前に最新のドキュメントを確認してください。",
          "PromptQuorumが読んだREADMEとドキュメントには、テレメトリーについての記述が肯定も否定もなく、公式サイトではプライバシーポリシー、利用規約、会社情報も見つかりませんでした。",
          "公式サイトは、ローカルAIアシスタントはまだ初期段階のソフトウェアだとして、ツールの権限を確認し、広いシステム権限を与えないよう勧めています。サンドボックスのバックエンドはDocker、Podman、Apple Container、WASMツールです。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Moltisと代替候補",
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
            "ツール": "Moltis",
            "向いている場合": "音声、記憶、サンドボックス内のコマンド、多数のチャット連携を備えたRust製の単一バイナリがほしい",
            "料金": "無料"
          },
          {
            "ツール": "[Hermes Agent](/ja/power-local-llm/hermes-agent-review)",
            "向いている場合": "自己改善する永続メモリ付きのエージェントがほしい",
            "料金": "無料"
          },
          {
            "ツール": "[Nanobot](/ja/power-local-llm/nanobot-review)",
            "向いている場合": "永続メモリ、MCPツール、チャットアプリ連携を備えた自己ホスト型エージェントがほしい",
            "料金": "無料"
          },
          {
            "ツール": "[PicoClaw](/ja/power-local-llm/picoclaw-review)",
            "向いている場合": "安価なボードや古いスマホ向けの小さなGo製エージェントがほしい",
            "料金": "無料"
          },
          {
            "ツール": "[QwenPaw](/ja/power-local-llm/qwenpaw-review)",
            "向いている場合": "長期記憶、スキル、デスクトップアプリがほしい",
            "料金": "無料"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Moltisは無料ですか？",
            "a": "ソフトウェアはMITライセンスのオープンソースで、無料で動かせます。モデルの利用料は接続したプロバイダーが請求し、ローカルモデルなら自分のハードウェアと電気代だけです。"
          },
          {
            "q": "話したり聞いたりできますか？",
            "a": "READMEには音声合成8種と音声認識7種のプロバイダーによる音声入出力が載っており、公式サイトはクラウドとローカルの両方に対応するとしています。"
          },
          {
            "q": "Moltisは安定していますか？",
            "a": "公式サイト自身は、Moltisをアルファ版として扱うよう述べています。変更が入ることを見込み、広いアクセスを与える前にツールの権限を確認してください。"
          },
          {
            "q": "モバイルアプリはありますか？",
            "a": "READMEにはネイティブのiOSアプリとAndroidクライアントが載っていますが、どちらも自分で運用するMoltisサーバーに接続するためのもので、エージェント自体はサーバーで動きます。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": [
          "Moltisは、自己ホスト型サーバーを運用でき、音声、記憶、サンドボックス内のコマンド、MCP、チャット連携を備えたエージェントをOllama、LM Studio、内蔵GGUFモデルで使いたい人に向いています。",
          "留意点：プロジェクト自身がアルファ版としており、ドキュメントによると内蔵のローカルモデルはツール呼び出しに非対応で、公式サイトではプライバシーポリシーも会社情報も見つからず、最新の安定版は2026年10月23日のものです。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[README](https://github.com/moltis-org/moltis#readme) — 機能、インストールコマンド、セキュリティに関する記載。",
          "[ドキュメント](https://docs.moltis.org) — プロバイダー、ローカルモデル、音声、クイックスタート。",
          "[公式サイト](https://www.moltis.org) — 位置づけ、音声、アルファ版の注意書き。",
          "[Releases](https://github.com/moltis-org/moltis/releases) — バージョン20261023.01とインストールファイル。",
          "[クイックスタート](https://docs.moltis.org/quickstart.html)と[ローカルモデルの文書](https://docs.moltis.org/local-llm.html)。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Hermes Agentレビュー](/ja/power-local-llm/hermes-agent-review) — 自己改善する永続メモリ付きのエージェント。",
          "[Ollamaレビュー](/ja/power-local-llm/ollama-review) — Moltisが使えるランタイム。",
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
    "heroImage": "/images/moltis-review-hero-zh.webp",
    "title": "Moltis 评测：单个 Rust 文件的个人 AI 智能体",
    "seoTitle": "Moltis 评测：单个 Rust 文件的个人 AI 智能体",
    "intro": "Moltis 是一款用 Rust 编写、以单个可执行文件发布的开源个人 AI 智能体服务器。它提供语音输入输出、长期记忆、沙箱命令执行、MCP 和聊天渠道，并可通过 Ollama、LM Studio 或内置 GGUF 支持使用本地模型。本文介绍安装、本地模型、数据处理和同类工具。",
    "metaDescription": "Moltis 是采用 MIT 许可的免费智能体服务器，单个 Rust 可执行文件即可运行，可自行运行 GGUF 模型或接入 Ollama，提供语音、记忆和沙箱工具。本文介绍安装与硬件建议。",
    "twitterDescription": "Moltis 是采用 MIT 许可的免费智能体服务器，单个 Rust 可执行文件即可运行，可自行运行 GGUF 模型或接入 Ollama，提供语音、记忆和沙箱工具。本文介绍安装与硬件建议。",
    "audience": "能运行自托管服务器，并想要一个带语音、记忆、沙箱命令和聊天渠道的智能体，且接受项目自称处于 Alpha 阶段的用户。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "moltis review",
    "targetKeywords": [
      "moltis 评测",
      "moltis ai 智能体",
      "moltis ollama",
      "moltis 语音",
      "自托管 ai 智能体 rust"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Moltis 是采用 MIT 许可的个人 AI 智能体服务器，以单个 Rust 可执行文件发布，可自行运行 GGUF 模型，也可使用 Ollama 或 LM Studio，运行在你自己的硬件上。** **项目官网建议按 Alpha 版本对待。** 软件免费；模型用量由你选择的提供商计费，使用本地模型则只需承担自己的硬件成本。",
    "quickAnswerTop": {
      "zh": {
        "question": "Moltis 支持本地模型吗？",
        "answer": "据文档支持。Moltis 会在默认本地地址检测 Ollama，可配合 LM Studio 或任何兼容 OpenAI 的本地服务器，也能自行运行 GGUF 模型；文档称内置本地模型不支持工具调用。",
        "bullets": [
          "单个 Rust 二进制文件，可自行运行 GGUF 模型。",
          "免费的 MIT 许可服务端：安装脚本、Homebrew、Docker，或已签名的桌面版与 CLI 版。",
          "支持云端和本地语音提供商的语音输入输出，另有记忆、定时任务和沙箱命令执行。",
          "官网建议把 Moltis 当作 Alpha 软件，并避免给予它过宽的系统权限。"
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
        "label": "获取 Moltis",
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
        "label": "如何设置 Moltis",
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
            "text": "Moltis 是一款开源、自托管的个人 AI 智能体服务器，以单个 Rust 可执行文件运行，带网页界面、语音、记忆、沙箱工具和聊天渠道。"
          },
          {
            "type": "plain-terms",
            "text": "你在 Mac、Linux 或 Windows 机器上，或在 Docker 中安装一个程序，在浏览器里完成设置，添加模型提供商，然后在网页界面或聊天应用里与智能体对话。"
          }
        ],
        "items": [
          "安装：一行脚本、Homebrew、Docker 或 cargo；也有已签名的桌面与 CLI 测试版；首次运行会为浏览器打印一个设置码。",
          "模型：Ollama、LM Studio、内置本地 GGUF 模型和云端提供商；官网称支持 20 多个提供商。",
          "语音：8 个文字转语音和 7 个语音转文字提供商，云端和本地都有。",
          "渠道与工具：Telegram、Signal、WhatsApp、Discord、Teams、Slack、Matrix 和 Nostr，另有 MCP 服务器、浏览器自动化和 cron 任务。",
          "最新稳定版为 2026 年 10 月 23 日的 20261023.01；仓库在 2026 年 12 月 22 日仍有提交。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum 未对 Moltis 做实测；本文依据代码仓库、文档和官网。"
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取 Moltis",
        "content": [
          "**用脚本、Homebrew 或 Docker 安装并启动 Moltis，然后在浏览器中用终端里打印的设置码完成设置。**"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "官网",
            "链接": "[moltis.org](https://www.moltis.org)"
          },
          {
            "项目": "文档",
            "链接": "[Moltis 文档](https://docs.moltis.org)"
          },
          {
            "项目": "源代码",
            "链接": "[GitHub 上的 Moltis](https://github.com/moltis-org/moltis)"
          },
          {
            "项目": "发布页",
            "链接": "[Moltis 发布页](https://github.com/moltis-org/moltis/releases)"
          },
          {
            "项目": "快速入门",
            "链接": "[Moltis 快速入门](https://docs.moltis.org/quickstart.html)"
          }
        ],
        "note": "README 给出了适用于 macOS 和 Linux 的安装脚本（`curl ... | sh`）、Homebrew（`brew install moltis-org/tap/moltis`）、多架构 Docker 镜像（`ghcr.io/moltis-org/moltis:latest`）和 `cargo install`。20261023.01 版本还列出了 macOS 应用压缩包、Linux 的 AppImage、`.deb`、`.rpm` 和 snap 包、CLI 压缩包以及适用于 Windows x86_64 的 CLI 可执行文件；已签名的桌面版被记录为测试版。未找到固定的硬件最低要求；`lightweight` 构建选项面向树莓派这类小型设备。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概览",
        "columns": [
          "项目",
          "Moltis"
        ],
        "rows": [
          {
            "项目": "版本",
            "Moltis": "20261023.01"
          },
          {
            "项目": "最后更新",
            "Moltis": "2026年12月22日"
          },
          {
            "项目": "许可证",
            "Moltis": "MIT"
          },
          {
            "项目": "平台",
            "Moltis": "macOS、Linux、Windows（CLI）、Docker"
          },
          {
            "项目": "本地模型",
            "Moltis": "Ollama、LM Studio、内置 GGUF"
          },
          {
            "项目": "价格",
            "Moltis": "免费（模型用量由提供商计费）"
          },
          {
            "项目": "公司",
            "Moltis": "官网未说明"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Moltis 能做什么",
        "content": [
          "**Moltis 是常驻的个人智能体服务器：一个 Rust 可执行文件，位于你和语言模型之间，保存会话状态，并通过网页界面和聊天渠道联系你。** README 称它是本地优先、沙箱化且可审计的智能体服务器。",
          "它把长期记忆（向量与全文搜索）、cron 定时任务、浏览器自动化、技能、通过 stdio 和 HTTP/SSE 的 MCP 服务器，以及由 8 个文字转语音和 7 个语音转文字提供商支持的语音输入输出结合在一起。",
          "消息可来自 Telegram、Signal、WhatsApp、Discord、Microsoft Teams、Slack、Matrix 和 Nostr。原生 iOS 与 Android 客户端以及 macOS 桌面应用会连接到正在运行的服务器。"
        ]
      },
      "setup": {
        "id": "setup",
        "title": "如何设置 Moltis",
        "content": [
          "**步骤顺序依据官方快速入门。**"
        ],
        "numberedItems": [
          "用 `curl -fsSL https://www.moltis.org/install.sh | sh` 或 `brew install moltis-org/tap/moltis` 安装。",
          "运行 `moltis`，打开显示的地址，默认是 `http://localhost:13131`。",
          "在 Settings → Providers 中添加提供商、Ollama，或添加 Local LLM 并从列表或 Hugging Face 选择模型。",
          "打开 Chat 标签页发送第一条消息。",
          "可选：连接 Telegram 或 Discord，或添加 MCP 服务器。"
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "硬件要求",
        "items": [
          "[本地模型文档](https://docs.moltis.org/local-llm.html)按内存给出建议：4 GB 约 1B 模型，8 GB 为 3B，16 GB 为 7B–8B，32 GB 起为 14B。",
          "GPU 加速：macOS 用 Metal；CUDA 和 Vulkan 需要启用相应功能编译。",
          "MLX 模型仅支持 Apple Silicon 版 Mac。"
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "模型与本地设置",
        "content": [
          "**启动 Moltis，在浏览器中完成设置向导并添加提供商：Ollama 和 LM Studio 会在默认本地地址被检测到，也可以为内置本地运行时下载 GGUF 模型。**"
        ],
        "columns": [
          "提供商",
          "资料中的说法"
        ],
        "rows": [
          {
            "提供商": "Ollama",
            "资料中的说法": "在默认本地地址自动检测，无需 API 密钥"
          },
          {
            "提供商": "LM Studio",
            "资料中的说法": "在默认地址检测；也可用 llama.cpp 等任何兼容 OpenAI 的本地服务器"
          },
          {
            "提供商": "内置本地 GGUF",
            "资料中的说法": "在你的机器上运行 GGUF 模型；文档称不支持工具调用"
          },
          {
            "提供商": "云端提供商",
            "资料中的说法": "可登录 OpenAI Codex 和 GitHub Copilot，也可添加兼容 OpenAI 的自定义端点；官网称有 20 多个提供商"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用示例",
        "items": [
          "**聊天应用助手：** 通过 Telegram 或 Discord 给智能体发消息。",
          "**小型自动化：** 用 cron 安排定期任务，工具在沙箱中运行。",
          "**扩展工具：** 连接 MCP 服务器，例如代码托管平台。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "items": [
          "**指望内置本地模型调用工具。** 文档称它不能调用工具，文件操作、命令执行和记忆检索会被禁用。",
          "**加载超出内存的模型。** 内存不足时，文档建议换更小档位或更高量化。",
          "**编译时未启用 GPU 功能。** 并非所有版本都含 CUDA 和 Vulkan，速度慢时请先确认。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私与局限",
        "content": [
          "**README 称你的密钥不会离开你的机器，每条命令都在沙箱容器中运行而不是在宿主机上。** 提示词仍会发送到你所连接的模型提供商。"
        ],
        "items": [
          "使用 Ollama、LM Studio 或内置 GGUF 模型时，推理可以留在你自己的机器上；使用云端提供商时，提示词会交给该提供商，聊天渠道的消息则经过你所连接的服务，如 Telegram 或 Slack。",
          "本地模型文档称，内置本地模型不支持工具调用，因此文件操作和 Shell 命令无法与它们配合使用；依赖这一点之前请查看最新文档。",
          "PromptQuorum 读到的 README 和文档中没有关于遥测的说明，既没有肯定也没有否定；PromptQuorum 也未在官网找到隐私政策、条款或公司信息。",
          "官网称本地 AI 助手仍是早期软件，建议检查工具权限，避免给予过宽的系统权限；沙箱后端包括 Docker、Podman、Apple Container 和 WASM 工具。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Moltis 与同类工具",
        "content": [
          "下面这些也是你自己运行的智能体。"
        ],
        "columns": [
          "工具",
          "适合场景",
          "价格"
        ],
        "rows": [
          {
            "工具": "Moltis",
            "适合场景": "你想要带语音、记忆、沙箱命令和众多聊天渠道的 Rust 单文件",
            "价格": "免费"
          },
          {
            "工具": "[Hermes Agent](/zh/power-local-llm/hermes-agent-review)",
            "适合场景": "你想要具备持久记忆、可自我改进的智能体",
            "价格": "免费"
          },
          {
            "工具": "[Nanobot](/zh/power-local-llm/nanobot-review)",
            "适合场景": "你想要带持久记忆、MCP 工具和聊天应用连接的自托管智能体",
            "价格": "免费"
          },
          {
            "工具": "[PicoClaw](/zh/power-local-llm/picoclaw-review)",
            "适合场景": "你想要适用于低成本开发板和旧手机的小型 Go 智能体",
            "价格": "免费"
          },
          {
            "工具": "[QwenPaw](/zh/power-local-llm/qwenpaw-review)",
            "适合场景": "你想要长期记忆、技能和桌面应用",
            "价格": "免费"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Moltis 免费吗？",
            "a": "软件以 MIT 许可开源，运行免费。模型用量由你连接的提供商计费；使用本地模型只需承担自己的硬件和电费。"
          },
          {
            "q": "它能说话和听吗？",
            "a": "README 列出了由 8 个文字转语音和 7 个语音转文字提供商支持的语音输入输出，官网称云端和本地提供商都受支持。"
          },
          {
            "q": "Moltis 稳定吗？",
            "a": "按其官网的说法并不稳定，官网建议把 Moltis 当作 Alpha 软件。请预期会有变动，并在给予广泛权限之前检查工具权限。"
          },
          {
            "q": "有手机应用吗？",
            "a": "README 列出了原生 iOS 应用和 Android 客户端，二者都用于连接你自己运行的 Moltis 服务器；智能体本身运行在服务器上。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "Moltis 适合能运行自托管服务器，并想在 Ollama、LM Studio 或内置 GGUF 模型上使用带语音、记忆、沙箱命令、MCP 和聊天渠道的智能体的用户。",
          "需要注意：项目自称 Alpha，文档称内置本地模型不支持工具调用，PromptQuorum 在官网上未找到隐私政策和公司信息，最新稳定版发布于 2026 年 10 月 23 日。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[README](https://github.com/moltis-org/moltis#readme) — 功能、安装命令、安全相关说法。",
          "[文档](https://docs.moltis.org) — 提供商、本地模型、语音、快速入门。",
          "[官网](https://www.moltis.org) — 定位、语音、Alpha 提示。",
          "[Releases](https://github.com/moltis-org/moltis/releases) — 20261023.01 版本与安装文件。",
          "[快速入门](https://docs.moltis.org/quickstart.html)和[本地模型文档](https://docs.moltis.org/local-llm.html)。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Hermes Agent 评测](/zh/power-local-llm/hermes-agent-review) — 具备持久记忆、可自我改进的智能体。",
          "[Ollama 评测](/zh/power-local-llm/ollama-review) — Moltis 可使用的运行时。",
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
    "heroImage": "/images/moltis-review-hero-pt.webp",
    "title": "Moltis Review: seu agente de IA em um binário Rust",
    "seoTitle": "Moltis Review: seu agente de IA em um binário Rust",
    "intro": "Moltis é um servidor de agente de IA pessoal de código aberto, escrito em Rust e distribuído como um único binário. Ele traz entrada e saída de voz, memória de longo prazo, execução de comandos em sandbox, MCP e canais de chat, e pode usar modelos locais via Ollama, LM Studio ou suporte a GGUF embutido. Esta análise cobre instalação, modelos locais, tratamento de dados e alternativas.",
    "metaDescription": "O Moltis é um servidor de agente gratuito com licença MIT em um binário Rust: roda modelos GGUF ou usa o Ollama, com voz, memória e ferramentas.",
    "twitterDescription": "O Moltis é um servidor de agente gratuito com licença MIT em um binário Rust: roda modelos GGUF ou usa o Ollama, com voz, memória e ferramentas.",
    "audience": "Pessoas que sabem manter um servidor auto-hospedado e querem um agente com voz, memória, comandos em sandbox e canais de chat, aceitando que o projeto se descreve como alfa.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "moltis review",
    "targetKeywords": [
      "moltis análise",
      "moltis agente ia",
      "moltis ollama",
      "moltis voz",
      "agente ia auto-hospedado rust"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Moltis é um servidor de agente de IA pessoal com licença MIT, em um binário Rust, que roda modelos GGUF sozinho ou usa Ollama ou LM Studio, no seu hardware.** **O site do projeto pede que ele seja tratado como alfa.** O software é gratuito; o uso de modelos é cobrado pelo provedor escolhido e, com um modelo local, custa apenas o seu hardware.",
    "quickAnswerTop": {
      "pt": {
        "question": "O Moltis funciona com modelos locais?",
        "answer": "Sim, segundo a documentação. O Moltis detecta o Ollama no endereço local padrão, funciona com o LM Studio ou qualquer servidor local compatível com OpenAI e pode executar modelos GGUF por conta própria; a documentação diz que os modelos locais embutidos não têm tool calling.",
        "bullets": [
          "Um único binário em Rust que roda modelos GGUF sozinho.",
          "Servidor gratuito com licença MIT: script de instalação, Homebrew, Docker ou builds assinados de desktop e CLI.",
          "Entrada e saída de voz com provedores de voz na nuvem e locais, além de memória, agendamento e comandos em sandbox.",
          "O site pede para tratar o Moltis como alfa e evitar dar a ele amplo acesso ao sistema."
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
        "label": "Obter o Moltis",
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
        "label": "Como configurar o Moltis",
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
            "text": "Moltis é um servidor de agente de IA pessoal, auto-hospedado e de código aberto, em um binário Rust, com interface web, voz, memória, ferramentas em sandbox e canais de chat."
          },
          {
            "type": "plain-terms",
            "text": "Você instala um programa em um Mac, Linux ou Windows ou no Docker, conclui a configuração no navegador, adiciona um provedor de modelos e depois conversa com o agente na interface web ou em apps de chat."
          }
        ],
        "items": [
          "Instalação: script de uma linha, Homebrew, Docker ou cargo; também há builds beta assinados de desktop e CLI; a primeira execução imprime um código de configuração para o navegador.",
          "Modelos: Ollama, LM Studio, modelos GGUF locais embutidos e provedores na nuvem; o site conta mais de 20 provedores.",
          "Voz: 8 provedores de texto para fala e 7 de fala para texto, na nuvem e locais.",
          "Canais e ferramentas: Telegram, Signal, WhatsApp, Discord, Teams, Slack, Matrix e Nostr, além de servidores MCP, automação do navegador e tarefas cron.",
          "A última versão estável é a 20261023.01, de 23 de outubro de 2026; o repositório ainda recebeu commits em 22 de dezembro de 2026."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "O PromptQuorum não testou o Moltis na prática; esta análise se baseia no repositório, na documentação e no site."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obter o Moltis",
        "content": [
          "**Instale o Moltis com o script, Homebrew ou Docker, inicie-o e conclua a configuração no navegador com o código de configuração exibido no terminal.**"
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Site",
            "Link": "[moltis.org](https://www.moltis.org)"
          },
          {
            "Item": "Documentação",
            "Link": "[Documentação do Moltis](https://docs.moltis.org)"
          },
          {
            "Item": "Código-fonte",
            "Link": "[Moltis no GitHub](https://github.com/moltis-org/moltis)"
          },
          {
            "Item": "Releases",
            "Link": "[Releases do Moltis](https://github.com/moltis-org/moltis/releases)"
          },
          {
            "Item": "Início rápido",
            "Link": "[Início rápido do Moltis](https://docs.moltis.org/quickstart.html)"
          }
        ],
        "note": "O README traz um script de instalação para macOS e Linux (`curl ... | sh`), Homebrew (`brew install moltis-org/tap/moltis`), uma imagem Docker multiarquitetura (`ghcr.io/moltis-org/moltis:latest`) e `cargo install`. A versão 20261023.01 também lista um arquivo do app para macOS, AppImage para Linux, pacotes `.deb`, `.rpm` e snap, arquivos CLI e um executável CLI para Windows x86_64; os builds assinados de desktop constam como builds beta. Não foi encontrado um mínimo de hardware fixo; uma opção de compilação `lightweight` mira dispositivos pequenos como o Raspberry Pi."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Visão geral",
        "columns": [
          "Atributo",
          "Moltis"
        ],
        "rows": [
          {
            "Atributo": "Versão",
            "Moltis": "20261023.01"
          },
          {
            "Atributo": "Última atualização",
            "Moltis": "22 de dezembro de 2026"
          },
          {
            "Atributo": "Licença",
            "Moltis": "MIT"
          },
          {
            "Atributo": "Plataforma",
            "Moltis": "macOS, Linux, Windows (CLI), Docker"
          },
          {
            "Atributo": "Modelos locais",
            "Moltis": "Ollama, LM Studio, GGUF embutido"
          },
          {
            "Atributo": "Preço",
            "Moltis": "Grátis (uso de modelos cobrado pelo seu provedor)"
          },
          {
            "Atributo": "Empresa",
            "Moltis": "Não informada no site"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "O que o Moltis faz",
        "content": [
          "**Moltis é um servidor de agente pessoal persistente: um binário Rust que fica entre você e seus modelos de linguagem, guarda o estado das sessões e chega até você por uma interface web e canais de chat.** O README o descreve como um servidor de agente local primeiro, em sandbox e auditável.",
          "Ele combina memória de longo prazo com busca vetorial e de texto completo, agendamento com cron, automação do navegador, skills, servidores MCP por stdio e HTTP/SSE, e entrada e saída de voz com 8 provedores de texto para fala e 7 de fala para texto.",
          "As mensagens podem chegar pelo Telegram, Signal, WhatsApp, Discord, Microsoft Teams, Slack, Matrix e Nostr. Clientes nativos para iOS e Android e um app de desktop para macOS se conectam a um servidor em execução."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Como configurar o Moltis",
        "content": [
          "**A ordem segue o guia de início oficial.**"
        ],
        "numberedItems": [
          "Instale com `curl -fsSL https://www.moltis.org/install.sh | sh` ou `brew install moltis-org/tap/moltis`.",
          "Inicie com `moltis` e abra o endereço mostrado, por padrão `http://localhost:13131`.",
          "Em Settings → Providers, adicione um provedor, o Ollama ou Local LLM com um modelo da lista ou do Hugging Face.",
          "Abra a aba Chat e envie a primeira mensagem.",
          "Opcional: conecte Telegram ou Discord, ou adicione servidores MCP."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware",
        "items": [
          "A [documentação de modelos locais](https://docs.moltis.org/local-llm.html) sugere por RAM: cerca de 1B com 4 GB, 3B com 8 GB, 7B a 8B com 16 GB e 14B a partir de 32 GB.",
          "Aceleração por GPU: Metal no macOS; CUDA e Vulkan exigem compilar com o recurso correspondente.",
          "Modelos MLX só rodam em Macs com Apple Silicon."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Modelos e configuração local",
        "content": [
          "**Inicie o Moltis, conclua o assistente de configuração no navegador e adicione um provedor: Ollama e LM Studio são detectados nos endereços locais padrão, ou você pode baixar um modelo GGUF para o runtime local embutido.**"
        ],
        "columns": [
          "Provedor",
          "O que dizem as fontes"
        ],
        "rows": [
          {
            "Provedor": "Ollama",
            "O que dizem as fontes": "Detectado automaticamente no endereço local padrão, sem chave de API"
          },
          {
            "Provedor": "LM Studio",
            "O que dizem as fontes": "Detectado no endereço padrão; também qualquer servidor local compatível com OpenAI, como o llama.cpp"
          },
          {
            "Provedor": "GGUF local embutido",
            "O que dizem as fontes": "Executa modelos GGUF na sua máquina; segundo a documentação, sem tool calling"
          },
          {
            "Provedor": "Provedores na nuvem",
            "O que dizem as fontes": "Login com OpenAI Codex e GitHub Copilot e endpoints próprios compatíveis com OpenAI; o site conta mais de 20 provedores"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemplos de uso",
        "items": [
          "**Assistente no chat:** converse com o agente por Telegram ou Discord.",
          "**Pequenas automações:** agende tarefas com cron e deixe as ferramentas rodarem no sandbox.",
          "**Ferramentas extras:** conecte servidores MCP, por exemplo para hospedagem de código."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "items": [
          "**Esperar ferramentas do modelo local embutido.** Segundo a documentação ele não as chama: arquivos, comandos de shell e busca na memória ficam desativados.",
          "**Carregar um modelo grande demais.** Faltando memória, a documentação indica um nível menor ou mais quantização.",
          "**Compilar sem o recurso de GPU.** CUDA e Vulkan não vêm em toda versão; verifique se estiver lento."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e limites",
        "content": [
          "**O README diz que suas chaves nunca saem da sua máquina e que cada comando roda em um contêiner sandbox, nunca no seu host.** Os prompts continuam indo para o provedor de modelos que você conectar."
        ],
        "items": [
          "Com Ollama, LM Studio ou um modelo GGUF embutido, a inferência pode ficar na sua máquina; com um provedor na nuvem, os prompts vão para esse provedor, e as mensagens dos canais de chat passam pelo serviço conectado, como Telegram ou Slack.",
          "A documentação de modelos locais diz que os modelos locais embutidos não têm tool calling, então operações com arquivos e comandos de shell não ficam disponíveis com eles; consulte a documentação atual antes de confiar nisso.",
          "O README e a documentação lidos pelo PromptQuorum não trazem nenhuma declaração sobre telemetria, nem a favor nem contra, e o PromptQuorum não encontrou no site política de privacidade, termos nem dados da empresa.",
          "O site diz que assistentes de IA locais ainda são software em estágio inicial e aconselha revisar as permissões das ferramentas e evitar amplo acesso ao sistema; os backends de sandbox são Docker, Podman, Apple Container e ferramentas WASM."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Moltis frente às alternativas",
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
            "Ferramenta": "Moltis",
            "Escolha se": "Você quer um binário Rust com voz, memória, comandos em sandbox e muitos canais de chat",
            "Preço": "Grátis"
          },
          {
            "Ferramenta": "[Hermes Agent](/pt/power-local-llm/hermes-agent-review)",
            "Escolha se": "Você quer um agente que se aprimora sozinho, com memória persistente",
            "Preço": "Grátis"
          },
          {
            "Ferramenta": "[Nanobot](/pt/power-local-llm/nanobot-review)",
            "Escolha se": "Você quer um agente auto-hospedado com memória persistente, ferramentas MCP e ligação a apps de chat",
            "Preço": "Grátis"
          },
          {
            "Ferramenta": "[PicoClaw](/pt/power-local-llm/picoclaw-review)",
            "Escolha se": "Você quer um pequeno agente em Go para placas baratas e celulares antigos",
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
            "q": "O Moltis é gratuito?",
            "a": "O software é de código aberto com licença MIT e gratuito de executar. O uso de modelos é cobrado pelo provedor conectado; um modelo local custa apenas o seu hardware e a energia."
          },
          {
            "q": "Ele fala e escuta?",
            "a": "O README cita entrada e saída de voz com 8 provedores de texto para fala e 7 de fala para texto, e o site diz que provedores na nuvem e locais são suportados."
          },
          {
            "q": "O Moltis é estável?",
            "a": "Não segundo o próprio site, que pede para tratar o Moltis como alfa. Espere mudanças e revise as permissões das ferramentas antes de dar amplo acesso."
          },
          {
            "q": "Existe app para celular?",
            "a": "O README cita um app nativo para iOS e um cliente Android, ambos para se conectar a um servidor Moltis que você mesmo executa; o agente em si roda no servidor."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O Moltis serve para quem sabe manter um servidor auto-hospedado e quer um agente com voz, memória, comandos em sandbox, MCP e canais de chat com Ollama, LM Studio ou modelos GGUF embutidos.",
          "As ressalvas: o projeto se declara alfa, os modelos locais embutidos não têm tool calling segundo a documentação, o PromptQuorum não encontrou no site política de privacidade nem dados da empresa, a última versão estável é de 23 de outubro de 2026."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[README](https://github.com/moltis-org/moltis#readme) — recursos, comandos de instalação, afirmações de segurança.",
          "[Documentação](https://docs.moltis.org) — provedores, modelos locais, voz, início rápido.",
          "[Site](https://www.moltis.org) — posicionamento, voz, aviso de alfa.",
          "[Releases](https://github.com/moltis-org/moltis/releases) — versão 20261023.01 e arquivos de instalação.",
          "[Guia de início](https://docs.moltis.org/quickstart.html) e [documentação de modelos locais](https://docs.moltis.org/local-llm.html)."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Análise do Hermes Agent](/pt/power-local-llm/hermes-agent-review) — um agente que se aprimora sozinho, com memória persistente.",
          "[Análise do Ollama](/pt/power-local-llm/ollama-review) — um runtime que o Moltis pode usar.",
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
    "heroImage": "/images/moltis-review-hero-ar.webp",
    "title": "مراجعة Moltis: وكيلك الذكي في ملف Rust واحد",
    "seoTitle": "مراجعة Moltis: وكيلك الذكي في ملف Rust واحد",
    "intro": "Moltis خادم وكيل ذكاء اصطناعي شخصي مفتوح المصدر مكتوب بلغة Rust ويأتي في ملف تنفيذي واحد. يضيف إدخالاً وإخراجاً صوتيين وذاكرة طويلة الأمد وتنفيذ أوامر في بيئة معزولة ودعم MCP وقنوات دردشة، ويمكنه استخدام نماذج محلية عبر Ollama أو LM Studio أو دعم GGUF المدمج. تغطي هذه المراجعة التثبيت والنماذج المحلية ومعالجة البيانات والبدائل.",
    "metaDescription": "Moltis خادم وكيل مجاني برخصة MIT في ملف Rust واحد: يشغّل نماذج GGUF بنفسه أو يستخدم Ollama، مع الصوت والذاكرة وأدوات معزولة.",
    "twitterDescription": "Moltis خادم وكيل مجاني برخصة MIT في ملف Rust واحد: يشغّل نماذج GGUF بنفسه أو يستخدم Ollama، مع الصوت والذاكرة وأدوات معزولة.",
    "audience": "من يستطيعون تشغيل خادم مستضاف ذاتياً ويريدون وكيلاً بصوت وذاكرة وأوامر معزولة وقنوات دردشة، ويقبلون أن المشروع يصف نفسه بأنه في مرحلة ألفا.",
    "readTime": "قراءة 5 دقائق",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "moltis review",
    "targetKeywords": [
      "مراجعة moltis",
      "moltis وكيل ذكاء اصطناعي",
      "moltis ollama",
      "moltis صوت",
      "وكيل ذكاء اصطناعي مستضاف ذاتياً rust"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Moltis خادم وكيل ذكاء اصطناعي شخصي برخصة MIT في ملف Rust تنفيذي واحد، يشغّل نماذج GGUF بنفسه أو يستخدم Ollama أو LM Studio على عتادك.** **ويطلب موقع المشروع التعامل معه بوصفه نسخة ألفا.** البرنامج مجاني؛ ويحاسبك مزوّد النماذج الذي تختاره على الاستخدام، أما النموذج المحلي فلا يكلّف إلا عتادك.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يعمل Moltis مع نماذج محلية؟",
        "answer": "نعم بحسب التوثيق. يكتشف Moltis برنامج Ollama على عنوانه المحلي الافتراضي، ويعمل مع LM Studio أو أي خادم محلي متوافق مع OpenAI، ويستطيع تشغيل نماذج GGUF بنفسه؛ ويذكر التوثيق أن النماذج المحلية المدمجة لا تدعم استدعاء الأدوات.",
        "bullets": [
          "ملف Rust تنفيذي واحد يستطيع تشغيل نماذج GGUF بنفسه.",
          "خادم مجاني برخصة MIT: سكربت تثبيت أو Homebrew أو Docker أو إصدارات موقّعة لسطح المكتب وسطر الأوامر.",
          "إدخال وإخراج صوتيان بمزوّدين سحابيين ومحليين، إضافة إلى الذاكرة والجدولة وتنفيذ الأوامر في بيئة معزولة.",
          "يطلب الموقع التعامل مع Moltis على أنه ألفا وتجنّب منحه صلاحيات واسعة على النظام."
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
        "label": "الحصول على Moltis",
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
        "label": "إعداد Moltis",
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
        "label": "أمثلة الاستخدام",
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
            "text": "Moltis خادم وكيل ذكاء اصطناعي شخصي مفتوح المصدر ومستضاف ذاتياً في ملف Rust واحد، بواجهة ويب وصوت وذاكرة وأدوات معزولة وقنوات دردشة."
          },
          {
            "type": "plain-terms",
            "text": "تثبّت برنامجاً واحداً على جهاز Mac أو Linux أو Windows أو في Docker، وتنهي الإعداد في المتصفح، وتضيف مزوّد نماذج، ثم تتحدث إلى الوكيل في واجهة الويب أو من تطبيقات الدردشة."
          }
        ],
        "items": [
          "التثبيت: سكربت بسطر واحد أو Homebrew أو Docker أو cargo؛ وتوجد أيضاً إصدارات تجريبية موقّعة لسطح المكتب وسطر الأوامر؛ ويطبع أول تشغيل رمز إعداد للمتصفح.",
          "النماذج: Ollama وLM Studio ونماذج GGUF المحلية المدمجة ومزوّدون سحابيون؛ ويعدّ الموقع أكثر من 20 مزوّداً.",
          "الصوت: 8 مزوّدين لتحويل النص إلى كلام و7 لتحويل الكلام إلى نص، سحابيون ومحليون.",
          "القنوات والأدوات: Telegram وSignal وWhatsApp وDiscord وTeams وSlack وMatrix وNostr، إضافة إلى خوادم MCP وأتمتة المتصفح ومهام cron.",
          "أحدث إصدار مستقر هو 20261023.01 بتاريخ 23 أكتوبر 2026؛ وما زال المستودع يتلقى إيداعات في 22 ديسمبر 2026."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "لم تختبر PromptQuorum برنامج Moltis عمليًا؛ تستند هذه المراجعة إلى المستودع والتوثيق والموقع."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على Moltis",
        "content": [
          "**ثبّت Moltis بالسكربت أو Homebrew أو Docker وشغّله، ثم أنهِ الإعداد في المتصفح برمز الإعداد المطبوع في الطرفية.**"
        ],
        "columns": [
          "البند",
          "الرابط"
        ],
        "rows": [
          {
            "البند": "الموقع",
            "الرابط": "[moltis.org](https://www.moltis.org)"
          },
          {
            "البند": "التوثيق",
            "الرابط": "[توثيق Moltis](https://docs.moltis.org)"
          },
          {
            "البند": "الشيفرة المصدرية",
            "الرابط": "[Moltis على GitHub](https://github.com/moltis-org/moltis)"
          },
          {
            "البند": "الإصدارات",
            "الرابط": "[إصدارات Moltis](https://github.com/moltis-org/moltis/releases)"
          },
          {
            "البند": "البدء السريع",
            "الرابط": "[البدء السريع مع Moltis](https://docs.moltis.org/quickstart.html)"
          }
        ],
        "note": "يذكر README سكربت تثبيت لأنظمة macOS وLinux (`curl ... | sh`) وHomebrew (`brew install moltis-org/tap/moltis`) وصورة Docker متعددة المعماريات (`ghcr.io/moltis-org/moltis:latest`) و`cargo install`. ويسرد الإصدار 20261023.01 أيضاً أرشيف تطبيق macOS وAppImage لنظام Linux وحزم `.deb` و`.rpm` وsnap وأرشيفات سطر الأوامر وملفاً تنفيذياً لسطر الأوامر على Windows x86_64؛ وتُوثَّق الإصدارات الموقّعة لسطح المكتب على أنها إصدارات تجريبية. لم يُعثر على حد أدنى ثابت للعتاد؛ ويستهدف خيار البناء `lightweight` الأجهزة الصغيرة مثل Raspberry Pi."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "نظرة سريعة",
        "columns": [
          "البند",
          "Moltis"
        ],
        "rows": [
          {
            "البند": "الإصدار",
            "Moltis": "20261023.01"
          },
          {
            "البند": "آخر تحديث",
            "Moltis": "22 ديسمبر 2026"
          },
          {
            "البند": "الرخصة",
            "Moltis": "MIT"
          },
          {
            "البند": "المنصة",
            "Moltis": "macOS وLinux وWindows (سطر الأوامر) وDocker"
          },
          {
            "البند": "النماذج المحلية",
            "Moltis": "Ollama وLM Studio وGGUF مدمج"
          },
          {
            "البند": "السعر",
            "Moltis": "مجاني (يحاسبك المزوّد على استخدام النماذج)"
          },
          {
            "البند": "الشركة",
            "Moltis": "غير مذكورة في الموقع"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "ما الذي يفعله Moltis",
        "content": [
          "**Moltis خادم وكيل شخصي دائم: ملف Rust تنفيذي واحد يقع بينك وبين نماذج اللغة، ويحفظ حالة الجلسات، ويصل إليك عبر واجهة ويب وقنوات دردشة.** يصفه README بأنه خادم وكيل محلي أولاً ومعزول وقابل للتدقيق.",
          "يجمع الذاكرة طويلة الأمد مع البحث المتجهي والنصي الكامل، وجدولة cron، وأتمتة المتصفح، والمهارات، وخوادم MCP عبر stdio وHTTP/SSE، والإدخال والإخراج الصوتيين عبر 8 مزوّدين لتحويل النص إلى كلام و7 لتحويل الكلام إلى نص.",
          "يمكن أن تصل الرسائل من Telegram وSignal وWhatsApp وDiscord وMicrosoft Teams وSlack وMatrix وNostr. وتتصل عملاء iOS وAndroid الأصليون وتطبيق سطح المكتب لنظام macOS بخادم قيد التشغيل."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "إعداد Moltis",
        "content": [
          "**يتبع الترتيب دليل البدء السريع الرسمي.**"
        ],
        "numberedItems": [
          "ثبّت بالأمر `curl -fsSL https://www.moltis.org/install.sh | sh` أو `brew install moltis-org/tap/moltis`.",
          "شغّله بالأمر `moltis` وافتح العنوان الظاهر، وهو افتراضيًا `http://localhost:13131`.",
          "من Settings ثم Providers أضف مزوّدًا أو Ollama أو Local LLM مع نموذج من القائمة أو Hugging Face.",
          "افتح تبويب Chat وأرسل أول رسالة.",
          "اختياري: اربط Telegram أو Discord أو أضف خوادم MCP."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "متطلبات العتاد",
        "items": [
          "يقترح [توثيق النماذج المحلية](https://docs.moltis.org/local-llm.html) بحسب الذاكرة: نحو 1B مع 4 GB، و3B مع 8 GB، و7B إلى 8B مع 16 GB، و14B من 32 GB.",
          "تسريع الرسوميات: Metal على macOS، أما CUDA وVulkan فيتطلبان بناءً بالخاصية المقابلة.",
          "نماذج MLX تعمل على أجهزة Mac بمعالج Apple Silicon فقط."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "النماذج والإعداد المحلي",
        "content": [
          "**شغّل Moltis وأنهِ معالج الإعداد في المتصفح وأضف مزوّداً: يُكتشف Ollama وLM Studio على عنوانيهما المحليين الافتراضيين، أو يمكنك تنزيل نموذج GGUF لبيئة التشغيل المحلية المدمجة.**"
        ],
        "columns": [
          "المزوّد",
          "ما تقوله المصادر"
        ],
        "rows": [
          {
            "المزوّد": "Ollama",
            "ما تقوله المصادر": "يُكتشف تلقائياً على عنوانه المحلي الافتراضي دون مفتاح API"
          },
          {
            "المزوّد": "LM Studio",
            "ما تقوله المصادر": "يُكتشف على عنوانه الافتراضي؛ وكذلك أي خادم محلي متوافق مع OpenAI مثل llama.cpp"
          },
          {
            "المزوّد": "GGUF محلي مدمج",
            "ما تقوله المصادر": "يشغّل نماذج GGUF على جهازك؛ وبحسب التوثيق دون استدعاء أدوات"
          },
          {
            "المزوّد": "المزوّدون السحابيون",
            "ما تقوله المصادر": "تسجيل الدخول إلى OpenAI Codex وGitHub Copilot ونقاط نهاية مخصصة متوافقة مع OpenAI؛ ويعدّ الموقع أكثر من 20 مزوّداً"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "أمثلة الاستخدام",
        "items": [
          "**مساعد في تطبيقات المحادثة:** راسل الوكيل عبر Telegram أو Discord.",
          "**أتمتة صغيرة:** جدول مهامًا متكررة عبر cron ودع الأدوات تعمل في الحاوية المعزولة.",
          "**أدوات إضافية:** اربط خوادم MCP، مثلًا لمنصة استضافة شيفرة."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "items": [
          "**توقّع استدعاء الأدوات من النموذج المحلي المدمج.** بحسب التوثيق لا يستدعيها، فتتعطل عمليات الملفات وأوامر الصدفة وبحث الذاكرة.",
          "**تحميل نموذج أكبر من الذاكرة.** ينصح التوثيق بفئة أصغر أو تكميم أقوى.",
          "**البناء دون خاصية الرسوميات.** لا تتضمن كل النسخ CUDA وVulkan؛ تحقق عند البطء."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية والقيود",
        "content": [
          "**يقول README إن مفاتيحك لا تغادر جهازك أبداً وإن كل أمر يعمل داخل حاوية معزولة لا على مضيفك.** وتذهب الأوامر النصية مع ذلك إلى مزوّد النماذج الذي تربطه."
        ],
        "items": [
          "مع Ollama أو LM Studio أو نموذج GGUF مدمج يمكن أن يبقى الاستدلال على جهازك؛ ومع مزوّد سحابي تذهب الأوامر النصية إلى ذلك المزوّد، وتمر رسائل قنوات الدردشة عبر الخدمة التي تربطها مثل Telegram أو Slack.",
          "يذكر توثيق النماذج المحلية أن النماذج المحلية المدمجة لا تدعم استدعاء الأدوات، فلا تتوفر معها عمليات الملفات وأوامر سطر الأوامر؛ راجع التوثيق الحالي قبل الاعتماد على ذلك.",
          "لا يتضمن README والتوثيق اللذان قرأتهما PromptQuorum أي بيان عن القياس عن بُعد، لا بالإثبات ولا بالنفي، ولم تجد PromptQuorum في الموقع سياسة خصوصية ولا شروطاً ولا بيانات عن الشركة.",
          "يقول الموقع إن مساعدات الذكاء الاصطناعي المحلية ما زالت برمجيات مبكرة وينصح بمراجعة أذونات الأدوات وتجنّب الصلاحيات الواسعة على النظام؛ وخلفيات العزل هي Docker وPodman وApple Container وأدوات WASM."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Moltis مقابل البدائل",
        "content": [
          "هذه أيضاً وكلاء تشغّلها بنفسك."
        ],
        "columns": [
          "الأداة",
          "اخترها إذا",
          "السعر"
        ],
        "rows": [
          {
            "الأداة": "Moltis",
            "اخترها إذا": "تريد ملف Rust واحداً بصوت وذاكرة وأوامر معزولة وقنوات دردشة كثيرة",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[Hermes Agent](/ar/power-local-llm/hermes-agent-review)",
            "اخترها إذا": "تريد وكيلاً يحسّن نفسه بذاكرة دائمة",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[Nanobot](/ar/power-local-llm/nanobot-review)",
            "اخترها إذا": "تريد وكيلاً مستضافاً ذاتياً بذاكرة دائمة وأدوات MCP وربط بتطبيقات الدردشة",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[PicoClaw](/ar/power-local-llm/picoclaw-review)",
            "اخترها إذا": "تريد وكيلاً صغيراً بلغة Go للوحات الرخيصة والهواتف القديمة",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[QwenPaw](/ar/power-local-llm/qwenpaw-review)",
            "اخترها إذا": "تريد ذاكرة طويلة الأمد ومهارات وتطبيق سطح مكتب",
            "السعر": "مجاني"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل Moltis مجاني؟",
            "a": "البرنامج مفتوح المصدر برخصة MIT وتشغيله مجاني. ويحاسبك المزوّد الذي تربطه على استخدام النماذج؛ أما النموذج المحلي فلا يكلّفك إلا عتادك والكهرباء."
          },
          {
            "q": "هل يتحدث ويستمع؟",
            "a": "يذكر README إدخالاً وإخراجاً صوتيين عبر 8 مزوّدين لتحويل النص إلى كلام و7 لتحويل الكلام إلى نص، ويقول الموقع إن المزوّدين السحابيين والمحليين مدعومون."
          },
          {
            "q": "هل Moltis مستقر؟",
            "a": "ليس بحسب موقعه نفسه، الذي يطلب التعامل معه على أنه ألفا. توقّع تغييرات وراجع أذونات الأدوات قبل منحه صلاحيات واسعة."
          },
          {
            "q": "هل يوجد تطبيق للهاتف؟",
            "a": "يذكر README تطبيق iOS أصلياً وعميل Android، وكلاهما للاتصال بخادم Moltis تشغّله بنفسك؛ أما الوكيل نفسه فيعمل على الخادم."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": [
          "يناسب Moltis من يستطيعون تشغيل خادم مستضاف ذاتياً ويريدون وكيلاً بصوت وذاكرة وأوامر معزولة ودعم MCP وقنوات دردشة مع Ollama أو LM Studio أو نماذج GGUF المدمجة.",
          "التحفظات: المشروع يصف نفسه بأنه ألفا، والنماذج المحلية المدمجة بلا استدعاء أدوات بحسب توثيقه، ولم تجد PromptQuorum في الموقع سياسة خصوصية ولا بيانات عن الشركة، وأحدث إصدار مستقر بتاريخ 23 أكتوبر 2026."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[README](https://github.com/moltis-org/moltis#readme) — الميزات وأوامر التثبيت وادعاءات الأمان.",
          "[التوثيق](https://docs.moltis.org) — المزوّدون والنماذج المحلية والصوت والبدء السريع.",
          "[الموقع](https://www.moltis.org) — التموضع والصوت وتنبيه ألفا.",
          "[الإصدارات](https://github.com/moltis-org/moltis/releases) — الإصدار 20261023.01 وملفات التثبيت.",
          "[دليل البدء السريع](https://docs.moltis.org/quickstart.html) و[توثيق النماذج المحلية](https://docs.moltis.org/local-llm.html)."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة Hermes Agent](/ar/power-local-llm/hermes-agent-review) — وكيل يحسّن نفسه بذاكرة دائمة.",
          "[مراجعة Ollama](/ar/power-local-llm/ollama-review) — بيئة تشغيل يستطيع Moltis استخدامها.",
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
    "heroImage": "/images/moltis-review-hero-ko.webp",
    "title": "Moltis 리뷰: Rust 파일 하나로 쓰는 개인 AI 에이전트",
    "seoTitle": "Moltis 리뷰: Rust 파일 하나로 쓰는 개인 AI 에이전트",
    "intro": "Moltis는 Rust로 작성되어 실행 파일 하나로 배포되는 오픈소스 개인용 AI 에이전트 서버입니다. 음성 입출력, 장기 기억, 샌드박스 명령 실행, MCP, 채팅 채널을 갖추고 Ollama, LM Studio, 내장 GGUF 지원으로 로컬 모델을 쓸 수 있습니다. 설치, 로컬 모델, 데이터 처리, 대안을 다룹니다.",
    "metaDescription": "Moltis는 MIT 라이선스의 무료 에이전트 서버로, Rust 실행 파일 하나로 GGUF 모델을 직접 돌리거나 Ollama를 쓰며 음성, 기억, 샌드박스 도구를 제공합니다.",
    "twitterDescription": "Moltis는 MIT 라이선스의 무료 에이전트 서버로, Rust 실행 파일 하나로 GGUF 모델을 직접 돌리거나 Ollama를 쓰며 음성, 기억, 샌드박스 도구를 제공합니다.",
    "audience": "자체 호스팅 서버를 운영할 수 있고, 음성, 기억, 샌드박스 명령, 채팅 채널을 갖춘 에이전트를 원하며, 프로젝트 스스로 알파라고 밝히는 점을 받아들일 수 있는 사람.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "moltis review",
    "targetKeywords": [
      "moltis 리뷰",
      "moltis ai 에이전트",
      "moltis ollama",
      "moltis 음성",
      "자체 호스팅 ai 에이전트 rust"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Moltis는 Rust 실행 파일 하나로 배포되는 MIT 라이선스 개인용 AI 에이전트 서버로, GGUF 모델을 직접 실행하거나 Ollama·LM Studio를 써서 내 하드웨어에서 동작합니다.** **프로젝트 웹사이트는 알파로 간주해 달라고 밝힙니다.** 소프트웨어는 무료이고, 모델 사용료는 고른 제공업체가 청구하며 로컬 모델이면 내 하드웨어 비용만 듭니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "Moltis는 로컬 모델로 동작하나요?",
        "answer": "문서에 따르면 그렇습니다. Moltis는 기본 로컬 주소에서 Ollama를 감지하고, LM Studio나 OpenAI 호환 로컬 서버와 함께 동작하며, GGUF 모델을 직접 실행할 수도 있습니다. 다만 문서는 내장 로컬 모델이 도구 호출을 지원하지 않는다고 밝힙니다.",
        "bullets": [
          "Rust 단일 바이너리로 GGUF 모델을 직접 실행할 수 있습니다.",
          "MIT 라이선스의 무료 서버: 설치 스크립트, Homebrew, Docker 또는 서명된 데스크톱·CLI 빌드.",
          "클라우드와 로컬 음성 제공업체를 쓰는 음성 입출력에 더해 기억, 예약 실행, 샌드박스 명령 실행.",
          "웹사이트는 Moltis를 알파로 취급하고 넓은 시스템 권한을 주지 말라고 안내합니다."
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
        "label": "Moltis 받기",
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
        "label": "Moltis 설정 방법",
        "anchor": "setup"
      },
      {
        "label": "하드웨어 요구 사항",
        "anchor": "hardware-requirements"
      },
      {
        "label": "모델과 로컬 설정",
        "anchor": "local-setup"
      },
      {
        "label": "사용 예",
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
            "text": "Moltis는 웹 화면, 음성, 기억, 샌드박스 도구, 채팅 채널을 갖춘 Rust 실행 파일 하나짜리 오픈소스 자체 호스팅 개인용 AI 에이전트 서버입니다."
          },
          {
            "type": "plain-terms",
            "text": "Mac, Linux, Windows 기기나 Docker에 프로그램 하나를 설치하고, 브라우저에서 설정을 마친 뒤 모델 제공업체를 추가하면 웹 화면이나 채팅 앱에서 에이전트와 대화할 수 있습니다."
          }
        ],
        "items": [
          "설치: 한 줄 스크립트, Homebrew, Docker, cargo 중 선택. 서명된 데스크톱·CLI 베타 빌드도 있으며, 첫 실행 때 브라우저용 설정 코드가 출력됩니다.",
          "모델: Ollama, LM Studio, 내장 로컬 GGUF 모델, 클라우드 제공업체. 웹사이트는 20개 이상의 제공업체를 꼽습니다.",
          "음성: 음성 합성 8종, 음성 인식 7종 제공업체. 클라우드와 로컬 모두 있습니다.",
          "채널과 도구: Telegram, Signal, WhatsApp, Discord, Teams, Slack, Matrix, Nostr, 그리고 MCP 서버, 브라우저 자동화, cron 작업.",
          "최신 안정 릴리스는 2026년 10월 23일의 20261023.01이며, 저장소에는 2026년 12월 22일에도 커밋이 있었습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum은 Moltis를 직접 테스트하지 않았습니다. 이 리뷰는 저장소, 문서, 웹사이트를 바탕으로 합니다."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Moltis 받기",
        "content": [
          "**스크립트, Homebrew 또는 Docker로 Moltis를 설치해 실행한 뒤, 터미널에 출력되는 설정 코드로 브라우저에서 설정을 마칩니다.**"
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "링크": "[moltis.org](https://www.moltis.org)"
          },
          {
            "항목": "문서",
            "링크": "[Moltis 문서](https://docs.moltis.org)"
          },
          {
            "항목": "소스 코드",
            "링크": "[GitHub의 Moltis](https://github.com/moltis-org/moltis)"
          },
          {
            "항목": "릴리스",
            "링크": "[Moltis 릴리스](https://github.com/moltis-org/moltis/releases)"
          },
          {
            "항목": "빠른 시작",
            "링크": "[Moltis 빠른 시작](https://docs.moltis.org/quickstart.html)"
          }
        ],
        "note": "README는 macOS·Linux용 설치 스크립트(`curl ... | sh`), Homebrew(`brew install moltis-org/tap/moltis`), 멀티 아키텍처 Docker 이미지(`ghcr.io/moltis-org/moltis:latest`), `cargo install`을 안내합니다. 릴리스 20261023.01에는 macOS 앱 압축 파일, Linux AppImage, `.deb`·`.rpm`·snap 패키지, CLI 압축 파일, Windows x86_64용 CLI 실행 파일도 있으며, 서명된 데스크톱 빌드는 베타 빌드로 문서화되어 있습니다. 고정된 하드웨어 요구 사양은 찾지 못했고, `lightweight` 빌드 옵션은 Raspberry Pi 같은 소형 기기를 겨냥합니다."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "항목",
          "Moltis"
        ],
        "rows": [
          {
            "항목": "버전",
            "Moltis": "20261023.01"
          },
          {
            "항목": "최근 업데이트",
            "Moltis": "2026년 12월 22일"
          },
          {
            "항목": "라이선스",
            "Moltis": "MIT"
          },
          {
            "항목": "플랫폼",
            "Moltis": "macOS, Linux, Windows(CLI), Docker"
          },
          {
            "항목": "로컬 모델",
            "Moltis": "Ollama, LM Studio, 내장 GGUF"
          },
          {
            "항목": "가격",
            "Moltis": "무료(모델 사용료는 제공업체가 청구)"
          },
          {
            "항목": "회사",
            "Moltis": "웹사이트에 명시 없음"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Moltis가 하는 일",
        "content": [
          "**Moltis는 상시 실행되는 개인용 에이전트 서버로, 나와 언어 모델 사이에 놓이는 Rust 실행 파일 하나입니다. 세션 상태를 보관하고 웹 화면과 채팅 채널로 나에게 닿습니다.** README는 로컬 우선, 샌드박스, 감사 가능한 에이전트 서버라고 설명합니다.",
          "벡터·전문 검색을 쓰는 장기 기억, cron 예약, 브라우저 자동화, 스킬, stdio와 HTTP/SSE 방식의 MCP 서버, 음성 합성 8종과 음성 인식 7종 제공업체를 통한 음성 입출력을 결합합니다.",
          "메시지는 Telegram, Signal, WhatsApp, Discord, Microsoft Teams, Slack, Matrix, Nostr에서 올 수 있습니다. 네이티브 iOS·Android 클라이언트와 macOS 데스크톱 앱은 실행 중인 서버에 연결합니다."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Moltis 설정 방법",
        "content": [
          "**공식 빠른 시작 안내의 순서입니다.**"
        ],
        "numberedItems": [
          "`curl -fsSL https://www.moltis.org/install.sh | sh` 또는 `brew install moltis-org/tap/moltis`로 설치합니다.",
          "`moltis`로 실행하고 표시되는 주소(기본 `http://localhost:13131`)를 엽니다.",
          "Settings → Providers에서 제공업체, Ollama, 또는 Local LLM(목록이나 Hugging Face의 모델)을 추가합니다.",
          "Chat 탭에서 첫 메시지를 보냅니다.",
          "선택: Telegram·Discord를 연결하거나 MCP 서버를 추가합니다."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "하드웨어 요구 사항",
        "items": [
          "[로컬 모델 문서](https://docs.moltis.org/local-llm.html)는 RAM별로 4 GB에 약 1B, 8 GB에 3B, 16 GB에 7B–8B, 32 GB 이상에 14B를 제안합니다.",
          "GPU 가속: macOS는 Metal, CUDA와 Vulkan은 해당 기능을 켠 빌드가 필요합니다.",
          "MLX 모델은 Apple Silicon Mac에서만 동작합니다."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "모델과 로컬 설정",
        "content": [
          "**Moltis를 시작해 브라우저에서 설정 마법사를 마치고 제공업체를 추가합니다. Ollama와 LM Studio는 기본 로컬 주소에서 감지되며, 내장 로컬 런타임용 GGUF 모델을 내려받을 수도 있습니다.**"
        ],
        "columns": [
          "제공업체",
          "자료의 설명"
        ],
        "rows": [
          {
            "제공업체": "Ollama",
            "자료의 설명": "기본 로컬 주소에서 자동 감지, API 키 불필요"
          },
          {
            "제공업체": "LM Studio",
            "자료의 설명": "기본 주소에서 감지. llama.cpp 같은 OpenAI 호환 로컬 서버도 가능"
          },
          {
            "제공업체": "내장 로컬 GGUF",
            "자료의 설명": "내 기기에서 GGUF 모델 실행. 문서에 따르면 도구 호출 없음"
          },
          {
            "제공업체": "클라우드 제공업체",
            "자료의 설명": "OpenAI Codex·GitHub Copilot 로그인, OpenAI 호환 사용자 지정 엔드포인트. 웹사이트는 20개 이상의 제공업체를 꼽음"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "사용 예",
        "items": [
          "**메신저 비서:** Telegram이나 Discord로 에이전트에게 말을 겁니다.",
          "**작은 자동화:** cron으로 반복 작업을 예약하고 도구는 샌드박스에서 실행합니다.",
          "**도구 확장:** 코드 호스팅 등 MCP 서버를 연결합니다."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "자주 하는 실수",
        "items": [
          "**내장 로컬 모델에 도구 사용을 기대하기.** 문서에 따르면 도구 호출이 안 되어 파일 작업, 셸 명령, 기억 검색이 꺼집니다.",
          "**RAM보다 큰 모델 불러오기.** 메모리가 부족하면 문서는 더 작은 등급이나 강한 양자화를 권합니다.",
          "**GPU 기능 없이 빌드하기.** CUDA와 Vulkan은 모든 빌드에 있지 않으니 느릴 때 확인하십시오."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보와 한계",
        "content": [
          "**README는 키가 내 기기를 떠나지 않으며 모든 명령이 호스트가 아니라 샌드박스 컨테이너에서 실행된다고 밝힙니다.** 프롬프트는 연결한 모델 제공업체로 전송됩니다."
        ],
        "items": [
          "Ollama, LM Studio, 내장 GGUF 모델을 쓰면 추론이 내 기기에 머물 수 있고, 클라우드 제공업체를 쓰면 프롬프트가 그 제공업체로 가며, 채팅 채널 메시지는 Telegram이나 Slack 같은 연결한 서비스를 거칩니다.",
          "로컬 모델 문서는 내장 로컬 모델이 도구 호출을 지원하지 않아 파일 작업과 셸 명령을 쓸 수 없다고 설명합니다. 의존하기 전에 최신 문서를 확인하세요.",
          "PromptQuorum이 읽은 README와 문서에는 원격 측정에 대한 언급이 찬반 어느 쪽으로도 없고, PromptQuorum은 웹사이트에서 개인정보처리방침, 이용 약관, 회사 정보를 찾지 못했습니다.",
          "웹사이트는 로컬 AI 비서가 아직 초기 단계의 소프트웨어라며 도구 권한을 검토하고 넓은 시스템 권한을 주지 말라고 권합니다. 샌드박스 백엔드는 Docker, Podman, Apple Container, WASM 도구입니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Moltis와 대안 비교",
        "content": [
          "다음 도구도 직접 운영하는 에이전트입니다."
        ],
        "columns": [
          "도구",
          "이럴 때 선택",
          "가격"
        ],
        "rows": [
          {
            "도구": "Moltis",
            "이럴 때 선택": "음성, 기억, 샌드박스 명령, 많은 채팅 채널을 갖춘 Rust 실행 파일 하나를 원한다",
            "가격": "무료"
          },
          {
            "도구": "[Hermes Agent](/ko/power-local-llm/hermes-agent-review)",
            "이럴 때 선택": "지속 기억을 가진 자기 개선형 에이전트를 원한다",
            "가격": "무료"
          },
          {
            "도구": "[Nanobot](/ko/power-local-llm/nanobot-review)",
            "이럴 때 선택": "지속 기억, MCP 도구, 채팅 앱 연동을 갖춘 자체 호스팅 에이전트를 원한다",
            "가격": "무료"
          },
          {
            "도구": "[PicoClaw](/ko/power-local-llm/picoclaw-review)",
            "이럴 때 선택": "저가 보드와 오래된 휴대폰용의 작은 Go 에이전트를 원한다",
            "가격": "무료"
          },
          {
            "도구": "[QwenPaw](/ko/power-local-llm/qwenpaw-review)",
            "이럴 때 선택": "장기 기억, 스킬, 데스크톱 앱을 원한다",
            "가격": "무료"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Moltis는 무료인가요?",
            "a": "소프트웨어는 MIT 라이선스 오픈소스이며 무료로 실행할 수 있습니다. 모델 사용료는 연결한 제공업체가 청구하고, 로컬 모델이면 내 하드웨어와 전기 요금만 듭니다."
          },
          {
            "q": "말하고 들을 수 있나요?",
            "a": "README는 음성 합성 8종과 음성 인식 7종 제공업체를 통한 음성 입출력을 밝히고, 웹사이트는 클라우드와 로컬 제공업체를 모두 지원한다고 말합니다."
          },
          {
            "q": "Moltis는 안정적인가요?",
            "a": "자체 웹사이트는 Moltis를 알파로 취급하라고 안내합니다. 변경을 각오하고, 넓은 권한을 주기 전에 도구 권한을 확인하세요."
          },
          {
            "q": "모바일 앱이 있나요?",
            "a": "README는 네이티브 iOS 앱과 Android 클라이언트를 언급하며, 둘 다 직접 운영하는 Moltis 서버에 연결하는 용도입니다. 에이전트 자체는 서버에서 동작합니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": [
          "Moltis는 자체 호스팅 서버를 운영할 수 있고, 음성, 기억, 샌드박스 명령, MCP, 채팅 채널을 갖춘 에이전트를 Ollama, LM Studio, 내장 GGUF 모델로 쓰고 싶은 사람에게 맞습니다.",
          "유의할 점: 프로젝트 스스로 알파라고 밝히고, 문서에 따르면 내장 로컬 모델은 도구 호출이 없으며, PromptQuorum은 웹사이트에서 개인정보처리방침과 회사 정보를 찾지 못했고, 최신 안정 릴리스는 2026년 10월 23일 것입니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[README](https://github.com/moltis-org/moltis#readme) — 기능, 설치 명령, 보안 관련 설명.",
          "[문서](https://docs.moltis.org) — 제공업체, 로컬 모델, 음성, 빠른 시작.",
          "[웹사이트](https://www.moltis.org) — 포지셔닝, 음성, 알파 안내.",
          "[Releases](https://github.com/moltis-org/moltis/releases) — 버전 20261023.01과 설치 파일.",
          "[빠른 시작](https://docs.moltis.org/quickstart.html)과 [로컬 모델 문서](https://docs.moltis.org/local-llm.html)."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Hermes Agent 리뷰](/ko/power-local-llm/hermes-agent-review) — 지속 기억을 가진 자기 개선형 에이전트.",
          "[Ollama 리뷰](/ko/power-local-llm/ollama-review) — Moltis가 쓸 수 있는 런타임.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  }
}
