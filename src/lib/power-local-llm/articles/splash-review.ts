import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  "en": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "next_refresh_due": "2027-06-19",
    "theme": "Overview & Reference",
    "publishDate": "2026-12-19",
    "dateModified": "2026-12-19",
    "heroImage": "/images/splash-review-hero-en.webp",
    "title": "Splash LLM Review: Run a 35B Model on a 16 GB Mac",
    "seoTitle": "Splash LLM Review: Run a 35B Model on a 16 GB Mac",
    "intro": "Splash is a free, open-source inference engine from Inco AI for Apple Silicon. Its strong point: the project reports running the 35-billion-parameter Qwen4 model on a 16 GB Mac by reading part of it from the SSD. Current release: 1.9.3 (December 28, 2026).",
    "metaDescription": "Splash review: Inco’s free Mac engine, where the maker runs Qwen4-35B on a 16 GB M4 Mac mini. Install, coding agents, requirements and models.",
    "readTime": "6 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Splash review",
    "leadAnswerBlock": "**Splash runs a 35B model on a 16 GB Mac: the [project’s measurements](https://github.com/incoai/splash/blob/main/docs/performance.md) show Qwen4-35B-A3B (Q2_K_XL) at 31 to 42 tokens per second on a 16 GB M4 Mac mini, with part of the model read from the SSD.** It is free, Apache-2.0 licensed and needs an M3 or newer chip.",
    "toc": [
      {
        "label": "Quick Answer",
        "anchor": "quick-answer"
      },
      {
        "label": "What Splash Is",
        "anchor": "what-is"
      },
      {
        "label": "Download and Install",
        "anchor": "download-links"
      },
      {
        "label": "Requirements",
        "anchor": "requirements"
      },
      {
        "label": "Getting Started",
        "anchor": "getting-started"
      },
      {
        "label": "Main Features",
        "anchor": "features"
      },
      {
        "label": "Usage Examples",
        "anchor": "usage-examples"
      },
      {
        "label": "Supported Models",
        "anchor": "models"
      },
      {
        "label": "Speed Claims",
        "anchor": "speed"
      },
      {
        "label": "Privacy and Network",
        "anchor": "privacy"
      },
      {
        "label": "Who Should Use Splash",
        "anchor": "who-should-use"
      },
      {
        "label": "Limits to Know First",
        "anchor": "limits"
      },
      {
        "label": "Common Mistakes",
        "anchor": "common-mistakes"
      },
      {
        "label": "Splash, Basalt and Their Alternatives",
        "anchor": "alternatives"
      },
      {
        "label": "Frequently Asked Questions",
        "anchor": "faq"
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
        "title": "Key Takeaways",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Splash runs a 35B model on a 16 GB Mac: the project’s measurements show Qwen4-35B-A3B (Q2_K_XL) at 31 to 42 tokens per second on a 16 GB M4 Mac mini, with part of the model read from the SSD."
          },
          {
            "type": "plain-terms",
            "text": "It is a turbo for certain models on newer Macs, not a tool for every model."
          }
        ],
        "items": [
          "35B model on a 16 GB Mac (maker’s measurement: 31 to 42 tok/s)",
          "Free, Apache-2.0 licence",
          "M3 or newer and macOS 26.4 or later",
          "Mac app and command line",
          "OpenAI- and Anthropic-compatible local API",
          "Only listed model families"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum has not tested Splash hands-on. This review is based on the project’s repository, documentation and release notes; speed figures are the maker’s own."
          }
        ]
      },
      "overview": {
        "id": "what-is",
        "title": "What Splash Is",
        "content": "[Splash](https://github.com/incoai/splash) is built around the model rather than around running everything. Each supported model is paired with a trained draft model (DFlash 2) and with Metal code written for it. The draft proposes several tokens and the large model checks them in one pass. The maker, Inco AI, also sells a cloud inference service; Splash is the part that runs on your own Mac."
      },
      "getIt": {
        "id": "download-links",
        "title": "Download and Install",
        "columns": [
          "System",
          "Download"
        ],
        "rows": [
          {
            "System": "Mac app",
            "Download": "[Splash.dmg](https://github.com/incoai/splash/releases/latest/download/Splash.dmg)"
          },
          {
            "System": "Command line (Homebrew)",
            "Download": "`brew install incoai/tap/splash`"
          },
          {
            "System": "All versions",
            "Download": "[GitHub Releases](https://github.com/incoai/splash/releases)"
          }
        ],
        "note": "Free. There is no Windows or Linux version. Version 1.9.3, released December 28, 2026."
      },
      "requirements": {
        "id": "requirements",
        "title": "Requirements",
        "columns": [
          "What",
          "Needed"
        ],
        "rows": [
          {
            "What": "Chip",
            "Needed": "Apple M3+"
          },
          {
            "What": "Operating system",
            "Needed": "macOS 26.4+"
          },
          {
            "What": "16 GB Mac",
            "Needed": "Qwen4-35B-A3B Q2_K_XL and other small quants"
          },
          {
            "What": "24 GB Mac",
            "Needed": "Larger quants, e.g. Qwen4-35B-A3B Q4_K_M"
          },
          {
            "What": "Free disk for full context",
            "Needed": "About 22 GiB (Qwen4-35B-A3B)"
          }
        ]
      },
      "gettingStarted": {
        "id": "getting-started",
        "title": "Getting Started",
        "note": "The first start needs the internet to download files. Later starts can run offline with `--offline`.",
        "numberedItems": [
          "Download [Splash.dmg](https://github.com/incoai/splash/releases/latest/download/Splash.dmg), open it and drag Splash into Applications; or run `brew install incoai/tap/splash`.",
          "Start a model, which also downloads its draft: `splash serve --model unsloth/Qwen4-35B-A3B-GGUF:UD-Q4_K_M` (on 16 GB use `UD-Q2_K_XL`).",
          "Wait for `Ready` and leave the terminal open.",
          "Open the built-in chat page at `http://127.0.0.1:8000`.",
          "Or connect a coding agent from a second terminal: `splash opencode` / `splash claude` / `splash codex` / `splash hermes` / `splash pi`."
        ]
      },
      "features": {
        "id": "features",
        "title": "Main Features",
        "items": [
          "Chat, Responses, Completions and Anthropic Messages endpoints with streaming and tool calls",
          "Reuses cached prompt beginnings and batches concurrent requests",
          "Sizes memory and context automatically; limits can be set",
          "SSD cache, up to 32 GiB by default, not kept across restarts unless you ask",
          "Vision input, JSON Schema output and LoRA adapters"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Usage Examples",
        "items": [
          "**Coding agent on your own Mac.** Start a server, then run `splash claude` or `splash opencode` in your project.",
          "**API call.** Send a POST to `http://127.0.0.1:8000/v1/chat/completions` with the model name you served.",
          "**Fully local files.** Point `--model-dir` and `--draft-model` at folders on disk; Splash then prepares them without contacting the Hub.",
          "**Your own LoRA.** Add `--lora DIR` to apply a PEFT adapter without changing the base weights."
        ]
      },
      "models": {
        "id": "models",
        "title": "Supported Models",
        "content": "Splash selects a matching DFlash 2 draft for these families, from GGUF or MLX files. It does not load any model you like:\n\nQwen4-35B-A3B · Qwen3.8-Flash-Next · Muse-Glimmer-1.5-30B · Mistral-5-Nano · Inkling-2-Mini · Qwen3.8-27B · Qwen3.6-35B-A3B · Qwen3.5-122B-A10B · Flint"
      },
      "speed": {
        "id": "speed",
        "title": "Speed Claims",
        "content": "These are the maker’s own measurements from the project README, in generated tokens per second. Results depend on Mac, model and prompt.",
        "columns": [
          "Model and Mac",
          "llama.cpp / llama.cpp with MTP / Splash"
        ],
        "rows": [
          {
            "Model and Mac": "Qwen3.8-27B, M5 Pro",
            "llama.cpp / llama.cpp with MTP / Splash": "16 / 27 / 74"
          },
          {
            "Model and Mac": "Qwen3.8-27B, M3 Max",
            "llama.cpp / llama.cpp with MTP / Splash": "17 / 20 / 92"
          },
          {
            "Model and Mac": "Qwen3.6-35B-A3B, M5 Pro",
            "llama.cpp / llama.cpp with MTP / Splash": "69 / – / 175"
          },
          {
            "Model and Mac": "Qwen3.6-35B-A3B, M3 Max",
            "llama.cpp / llama.cpp with MTP / Splash": "66 / – / 209"
          }
        ],
        "note": "Speculative decoding does not help every kind of prompt to the same degree."
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Network",
        "content": "Inference runs on the Mac. The server listens only on your own computer (`127.0.0.1`) and has no password by default, so add `--api-key` before opening it to your network. Model downloads come from Hugging Face. Inco's published privacy policy describes its website and cloud platform; we found no separate statement for the Splash app. Since 1.9.3 the SSD cache is encrypted."
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Who Should Use Splash",
        "items": [
          "You have an M3 or newer Mac with plenty of memory",
          "Coding agents feel slow on your current engine",
          "Your model is on the supported list"
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "Limits to Know First",
        "items": [
          "No Intel Macs, M1, M2, Windows or Linux",
          "Other models are not supported",
          "A young project: first published in September 2026",
          "Speed figures come from the maker"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "items": [
          "**A large quant on 16 GB.** The docs say Q4_K_M of Qwen4-35B-A3B holds only 13% of its experts in memory there; use the Q2_K_XL file.",
          "**Too little context for coding agents.** At 64K the maker saw Claude Code compact again and again; about 100K tokens are needed.",
          "**Heavy apps open alongside.** A request that cannot get memory waits and can fail; close memory-hungry programs or add `--language-only`.",
          "**Opening it to the network without a key.** Add `--api-key` first.",
          "**Low free disk.** With less than about 22 GiB the context limit shrinks."
        ]
      },
      "vsAlternatives": {
        "id": "alternatives",
        "title": "Splash, Basalt and Their Alternatives",
        "columns": [
          "Engine",
          "Runs on",
          "Choose it when"
        ],
        "rows": [
          {
            "Engine": "[oMLX](/power-local-llm/omlx-review)",
            "Runs on": "Apple Silicon",
            "Choose it when": "You want long agent contexts cached across restarts"
          },
          {
            "Engine": "[llama.cpp](/power-local-llm/llama-cpp-explained)",
            "Runs on": "Mac · Win · Linux",
            "Choose it when": "You want almost any GGUF model on almost any computer"
          },
          {
            "Engine": "[Strata](/power-local-llm/strata-review)",
            "Runs on": "Mac · Win · Linux",
            "Choose it when": "Your MoE model is larger than the graphics memory"
          },
          {
            "Engine": "[Basalt](/power-local-llm/basalt-review)",
            "Runs on": "Nvidia Blackwell",
            "Choose it when": "You have an Nvidia Blackwell card"
          }
        ],
        "note": "[All eight local AI inference engines compared](/local-llms/local-ai-engines-compared)"
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Can Splash run on a 16 GB Mac?",
            "a": "Yes, with small quantized files: the project measured Qwen4-35B-A3B Q2_K_XL at 31 to 42 tokens per second on a 16 GB M4 Mac mini."
          },
          {
            "q": "Is Splash free?",
            "a": "Yes, it is open source under Apache-2.0."
          },
          {
            "q": "Does Splash run on an M1 or M2 Mac?",
            "a": "No. It requires an M3 or newer and macOS 26.4 or later."
          },
          {
            "q": "Does Splash work with Claude Code?",
            "a": "Yes, the project documents `splash claude` to start Claude Code against a running Splash server."
          }
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "links": [
          {
            "url": "https://github.com/incoai/splash",
            "title": "Splash on GitHub",
            "description": "Source code, README and licence."
          },
          {
            "url": "https://github.com/incoai/splash/releases",
            "title": "Splash releases",
            "description": "Version numbers and release dates."
          },
          {
            "url": "https://github.com/incoai/splash/blob/main/docs/server.md",
            "title": "Splash server documentation",
            "description": "How the local server and its API are set up."
          },
          {
            "url": "https://inco.ai/blog/splash/",
            "title": "Inco: Splash launch post",
            "description": "The maker's announcement, including their speed figures."
          },
          {
            "url": "https://inco.ai/legal/privacy/versions/20261207/",
            "title": "Inco privacy policy",
            "description": "What the policy covers: website and cloud services."
          },
          {
            "url": "https://github.com/incoai/splash/releases/tag/1.9.3",
            "title": "Splash 1.9.3 release",
            "description": "Version, date and changes."
          },
          {
            "url": "https://github.com/incoai/splash/blob/main/docs/performance.md",
            "title": "Splash performance notes",
            "description": "Measurements and memory tiers."
          }
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[All eight local AI inference engines compared](/local-llms/local-ai-engines-compared)",
          "[The other new engine review](/power-local-llm/basalt-review)",
          "[How much VRAM a local LLM needs](/local-llms/how-much-vram-local-llm)"
        ]
      }
    },
    "twitterDescription": "Splash review: Inco’s free Mac engine, where the maker runs Qwen4-35B on a 16 GB M4 Mac mini. Install, coding agents, requirements and models.",
    "quickAnswerTop": {
      "en": {
        "question": "Why try Splash?",
        "answer": "It lets a Mac with modest memory run a large model and coding agents: the maker reports Qwen4-35B-A3B at 31 to 42 tokens per second on a 16 GB M4 Mac mini.",
        "bullets": [
          "One command connects Claude Code, OpenCode or Codex",
          "OpenAI- and Anthropic-compatible local API",
          "Free Mac app and command line (Apache-2.0)"
        ],
        "updatedDate": "2027-01"
      }
    },
    "originalSource": "https://github.com/incoai/splash",
    "targetKeywords": [
      "splash review",
      "splash llm",
      "splash ai",
      "splash mac",
      "splash m1",
      "splash vs strata"
    ],
    "nugget": {
      "angle": "35B model on a 16 GB Mac",
      "fact": "The project reports Qwen4-35B-A3B (Q2_K_XL) at 31 to 42 tok/s on a 16 GB M4 Mac mini, with part of the experts read from the SSD.",
      "sourceUrl": "https://github.com/incoai/splash/blob/main/docs/performance.md",
      "readDate": "2027-01-01"
    }
  },
  "de": {
    "designSkin": "hub",
    "theme": "Overview & Reference",
    "publishDate": "2026-12-19",
    "dateModified": "2026-12-19",
    "heroImage": "/images/splash-review-hero-de.webp",
    "title": "Splash Review: Ein 35B-Modell auf einem 16-GB-Mac",
    "seoTitle": "Splash Review: Ein 35B-Modell auf einem 16-GB-Mac",
    "intro": "Splash ist eine kostenlose, quelloffene Inferenz-Engine von Inco AI für Apple Silicon. Seine Stärke: Laut Projekt läuft das Qwen4-Modell mit 35 Milliarden Parametern auf einem 16-GB-Mac, weil ein Teil von der SSD gelesen wird. Aktuelle Version: 1.9.3 (28. Dezember 2026).",
    "metaDescription": "Splash Review: Incos kostenlose Mac-Engine, mit der der Anbieter Qwen4-35B auf einem 16-GB-M4 ausführt. Installation, Coding-Agenten, Modelle.",
    "readTime": "7 Min. Lesezeit",
    "leadAnswerBlock": "**Splash bringt ein 35B-Modell auf einen 16-GB-Mac: Die [Messungen des Projekts](https://github.com/incoai/splash/blob/main/docs/performance.md) zeigen Qwen4-35B-A3B (Q2_K_XL) mit 31 bis 42 Token pro Sekunde auf einem Mac mini M4 mit 16 GB; ein Teil des Modells kommt von der SSD.** Splash ist kostenlos, steht unter Apache-2.0 und braucht einen M3 oder neuer.",
    "toc": [
      {
        "label": "Kurzantwort",
        "anchor": "quick-answer"
      },
      {
        "label": "Was Splash ist",
        "anchor": "what-is"
      },
      {
        "label": "Download und Installation",
        "anchor": "download-links"
      },
      {
        "label": "Voraussetzungen",
        "anchor": "requirements"
      },
      {
        "label": "Erste Schritte",
        "anchor": "getting-started"
      },
      {
        "label": "Wichtige Funktionen",
        "anchor": "features"
      },
      {
        "label": "Anwendungsbeispiele",
        "anchor": "usage-examples"
      },
      {
        "label": "Unterstützte Modelle",
        "anchor": "models"
      },
      {
        "label": "Angaben zum Tempo",
        "anchor": "speed"
      },
      {
        "label": "Datenschutz und Netzwerk",
        "anchor": "privacy"
      },
      {
        "label": "Für wen Splash passt",
        "anchor": "who-should-use"
      },
      {
        "label": "Grenzen, die Sie kennen sollten",
        "anchor": "limits"
      },
      {
        "label": "Häufige Fehler",
        "anchor": "common-mistakes"
      },
      {
        "label": "Alternativen im Vergleich",
        "anchor": "alternatives"
      },
      {
        "label": "Häufige Fragen",
        "anchor": "faq"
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
        "id": "tldr",
        "title": "Zusammenfassung",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Splash bringt ein 35B-Modell auf einen 16-GB-Mac: Die Messungen des Projekts zeigen Qwen4-35B-A3B (Q2_K_XL) mit 31 bis 42 Token pro Sekunde auf einem Mac mini M4 mit 16 GB; ein Teil des Modells kommt von der SSD."
          },
          {
            "type": "plain-terms",
            "text": "Ein Turbo für bestimmte Modelle auf neueren Macs, kein Werkzeug für jedes Modell."
          }
        ],
        "items": [
          "35B-Modell auf einem 16-GB-Mac (Anbietermessung: 31 bis 42 Token/s)",
          "Kostenlos, Apache-2.0-Lizenz",
          "Ab M3 und macOS 26.4",
          "Mac-App und Kommandozeile",
          "Lokale OpenAI- und Anthropic-kompatible API",
          "Nur festgelegte Modellfamilien"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum hat Splash nicht selbst getestet. Diese Rezension stützt sich auf Repository, Dokumentation und Release-Notizen; die Tempowerte stammen vom Anbieter."
          }
        ]
      },
      "overview": {
        "id": "what-is",
        "title": "Was Splash ist",
        "content": "[Splash](https://github.com/incoai/splash) ist um das Modell herum gebaut statt darauf, alles auszuführen. Jedes unterstützte Modell wird mit einem trainierten Entwurfsmodell (DFlash 2) und eigenem Metal-Code kombiniert. Der Entwurf schlägt mehrere Tokens vor, das große Modell prüft sie in einem Durchgang. Der Anbieter Inco AI verkauft auch einen Cloud-Dienst; Splash ist der Teil, der auf Ihrem Mac läuft."
      },
      "getIt": {
        "id": "download-links",
        "title": "Download und Installation",
        "columns": [
          "System",
          "Download"
        ],
        "rows": [
          {
            "System": "Mac-App",
            "Download": "[Splash.dmg](https://github.com/incoai/splash/releases/latest/download/Splash.dmg)"
          },
          {
            "System": "Kommandozeile (Homebrew)",
            "Download": "`brew install incoai/tap/splash`"
          },
          {
            "System": "Alle Versionen",
            "Download": "[GitHub Releases](https://github.com/incoai/splash/releases)"
          }
        ],
        "note": "Kostenlos. Es gibt keine Windows- oder Linux-Version. Version 1.9.3, veröffentlicht am 28. Dezember 2026."
      },
      "requirements": {
        "id": "requirements",
        "title": "Voraussetzungen",
        "columns": [
          "Was",
          "Benötigt"
        ],
        "rows": [
          {
            "Was": "Chip",
            "Benötigt": "Apple M3+"
          },
          {
            "Was": "Betriebssystem",
            "Benötigt": "macOS 26.4+"
          },
          {
            "Was": "16-GB-Mac",
            "Benötigt": "Qwen4-35B-A3B Q2_K_XL und andere kleine Quants"
          },
          {
            "Was": "24-GB-Mac",
            "Benötigt": "Größere Quants, z. B. Qwen4-35B-A3B Q4_K_M"
          },
          {
            "Was": "Freier Speicherplatz für vollen Kontext",
            "Benötigt": "Etwa 22 GiB (Qwen4-35B-A3B)"
          }
        ]
      },
      "gettingStarted": {
        "id": "getting-started",
        "title": "Erste Schritte",
        "note": "Beim ersten Start ist Internet für den Download nötig. Spätere Starts laufen mit `--offline` ohne Netz.",
        "numberedItems": [
          "[Splash.dmg](https://github.com/incoai/splash/releases/latest/download/Splash.dmg) laden, öffnen und Splash in Programme ziehen; oder `brew install incoai/tap/splash`.",
          "Modell starten, der Draft wird mitgeladen: `splash serve --model unsloth/Qwen4-35B-A3B-GGUF:UD-Q4_K_M` (bei 16 GB `UD-Q2_K_XL`).",
          "Auf `Ready` warten und das Terminal offen lassen.",
          "Integrierte Chatseite unter `http://127.0.0.1:8000` öffnen.",
          "Oder in einem zweiten Terminal einen Coding-Agenten verbinden: `splash opencode` / `splash claude` / `splash codex` / `splash hermes` / `splash pi`."
        ]
      },
      "features": {
        "id": "features",
        "title": "Wichtige Funktionen",
        "items": [
          "Chat-, Responses-, Completions- und Anthropic-Messages-Endpunkte mit Streaming und Tool-Aufrufen",
          "Nutzt zwischengespeicherte Prompt-Anfänge und bündelt gleichzeitige Anfragen",
          "Wählt Speicher und Kontext automatisch; Grenzen sind einstellbar",
          "SSD-Cache bis standardmäßig 32 GiB, nach einem Neustart nur auf Wunsch erhalten",
          "Bildeingabe, JSON-Schema-Ausgabe und LoRA-Adapter"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Anwendungsbeispiele",
        "items": [
          "**Coding-Agent auf dem eigenen Mac.** Server starten, dann im Projekt `splash claude` oder `splash opencode` ausführen.",
          "**API-Aufruf.** POST an `http://127.0.0.1:8000/v1/chat/completions` mit dem gestarteten Modellnamen.",
          "**Nur lokale Dateien.** `--model-dir` und `--draft-model` auf Ordner zeigen lassen; Splash kontaktiert dann den Hub nicht.",
          "**Eigenes LoRA.** Mit `--lora DIR` einen PEFT-Adapter anwenden, ohne die Basisgewichte zu ändern."
        ]
      },
      "models": {
        "id": "models",
        "title": "Unterstützte Modelle",
        "content": "Splash wählt für diese Familien einen passenden DFlash-2-Draft, aus GGUF- oder MLX-Dateien. Beliebige Modelle lädt es nicht:\n\nQwen4-35B-A3B · Qwen3.8-Flash-Next · Muse-Glimmer-1.5-30B · Mistral-5-Nano · Inkling-2-Mini · Qwen3.8-27B · Qwen3.6-35B-A3B · Qwen3.5-122B-A10B · Flint"
      },
      "speed": {
        "id": "speed",
        "title": "Angaben zum Tempo",
        "content": "Das sind eigene Messungen des Anbieters aus der README, in erzeugten Token pro Sekunde. Die Ergebnisse hängen von Mac, Modell und Prompt ab.",
        "columns": [
          "Modell und Mac",
          "llama.cpp / llama.cpp mit MTP / Splash"
        ],
        "rows": [
          {
            "Modell und Mac": "Qwen3.8-27B, M5 Pro",
            "llama.cpp / llama.cpp mit MTP / Splash": "16 / 27 / 74"
          },
          {
            "Modell und Mac": "Qwen3.8-27B, M3 Max",
            "llama.cpp / llama.cpp mit MTP / Splash": "17 / 20 / 92"
          },
          {
            "Modell und Mac": "Qwen3.6-35B-A3B, M5 Pro",
            "llama.cpp / llama.cpp mit MTP / Splash": "69 / – / 175"
          },
          {
            "Modell und Mac": "Qwen3.6-35B-A3B, M3 Max",
            "llama.cpp / llama.cpp mit MTP / Splash": "66 / – / 209"
          }
        ],
        "note": "Speculative Decoding hilft nicht jeder Art von Eingabe gleich stark."
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und Netzwerk",
        "content": "Die Berechnung läuft auf dem Mac. Der Server ist standardmäßig nur auf dem eigenen Rechner (`127.0.0.1`) erreichbar und ohne Passwort; setzen Sie `--api-key`, bevor Sie ihn im Netzwerk öffnen. Modelle kommen von Hugging Face. Die Datenschutzerklärung von Inco beschreibt Website und Cloud-Plattform; eine eigene Erklärung für die Splash-App haben wir nicht gefunden. Seit 1.9.3 ist der SSD-Cache verschlüsselt."
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Für wen Splash passt",
        "items": [
          "Sie haben einen Mac ab M3 mit viel Speicher",
          "Coding-Agenten wirken mit Ihrer Engine langsam",
          "Ihr Modell steht auf der Liste"
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "Grenzen, die Sie kennen sollten",
        "items": [
          "Kein Intel-Mac, M1, M2, Windows oder Linux",
          "Andere Modelle werden nicht unterstützt",
          "Junges Projekt: erstmals im September 2026 veröffentlicht",
          "Die Tempowerte stammen vom Anbieter"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "items": [
          "**Großes Quant auf 16 GB.** Laut Doku hält Q4_K_M von Qwen4-35B-A3B dort nur 13 % der Experten im Speicher; die Q2_K_XL-Datei nehmen.",
          "**Zu wenig Kontext für Coding-Agenten.** Bei 64K komprimierte Claude Code beim Anbieter immer wieder; nötig sind etwa 100K Token.",
          "**Speicherhungrige Programme nebenbei.** Anfragen ohne Speicher warten und können scheitern; Programme schließen oder `--language-only` nutzen.",
          "**Ins Netzwerk öffnen ohne Schlüssel.** Vorher `--api-key` setzen.",
          "**Wenig freier Plattenplatz.** Unter etwa 22 GiB sinkt das Kontextlimit."
        ]
      },
      "vsAlternatives": {
        "id": "alternatives",
        "title": "Alternativen im Vergleich",
        "columns": [
          "Engine",
          "Läuft auf",
          "Passt, wenn"
        ],
        "rows": [
          {
            "Engine": "[oMLX](/de/power-local-llm/omlx-review)",
            "Läuft auf": "Apple Silicon",
            "Passt, wenn": "Lange Agenten-Kontexte sollen Neustarts überstehen"
          },
          {
            "Engine": "[llama.cpp](/de/power-local-llm/llama-cpp-explained)",
            "Läuft auf": "Mac · Win · Linux",
            "Passt, wenn": "Fast jedes GGUF-Modell auf fast jedem Rechner"
          },
          {
            "Engine": "[Strata](/de/power-local-llm/strata-review)",
            "Läuft auf": "Mac · Win · Linux",
            "Passt, wenn": "Ihr MoE-Modell ist größer als der Grafikspeicher"
          },
          {
            "Engine": "[Basalt](/de/power-local-llm/basalt-review)",
            "Läuft auf": "Nvidia Blackwell",
            "Passt, wenn": "Sie haben eine Nvidia-Blackwell-Karte"
          }
        ],
        "note": "[Alle acht Inferenz-Engines für lokale KI im Vergleich](/de/local-llms/local-ai-engines-compared)"
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Läuft Splash auf einem 16-GB-Mac?",
            "a": "Ja, mit kleinen quantisierten Dateien: Das Projekt hat Qwen4-35B-A3B Q2_K_XL auf einem Mac mini M4 mit 16 GB mit 31 bis 42 Token pro Sekunde gemessen."
          },
          {
            "q": "Ist Splash kostenlos?",
            "a": "Ja, quelloffen unter Apache-2.0."
          },
          {
            "q": "Läuft Splash auf einem M1- oder M2-Mac?",
            "a": "Nein. Nötig sind ein M3 oder neuer und macOS 26.4 oder neuer."
          },
          {
            "q": "Funktioniert Splash mit Claude Code?",
            "a": "Ja, das Projekt dokumentiert `splash claude`, um Claude Code mit einem laufenden Splash-Server zu starten."
          }
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "links": [
          {
            "url": "https://github.com/incoai/splash",
            "title": "Splash on GitHub",
            "description": "Quellcode, README und Lizenz."
          },
          {
            "url": "https://github.com/incoai/splash/releases",
            "title": "Splash releases",
            "description": "Versionsnummern und Veröffentlichungsdaten."
          },
          {
            "url": "https://github.com/incoai/splash/blob/main/docs/server.md",
            "title": "Splash server documentation",
            "description": "Einrichtung des lokalen Servers und seiner API."
          },
          {
            "url": "https://inco.ai/blog/splash/",
            "title": "Inco: Splash launch post",
            "description": "Ankündigung des Herstellers samt eigenen Geschwindigkeitsangaben."
          },
          {
            "url": "https://inco.ai/legal/privacy/versions/20261207/",
            "title": "Inco privacy policy",
            "description": "Geltungsbereich der Richtlinie: Website und Cloud-Dienste."
          },
          {
            "url": "https://github.com/incoai/splash/releases/tag/1.9.3",
            "title": "Splash 1.9.3 Release",
            "description": "Version, Datum, Änderungen."
          },
          {
            "url": "https://github.com/incoai/splash/blob/main/docs/performance.md",
            "title": "Leistungsnotizen",
            "description": "Messungen und Speicherstufen."
          }
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Alle acht Inferenz-Engines für lokale KI im Vergleich](/de/local-llms/local-ai-engines-compared)",
          "[Die zweite neue Engine-Rezension](/de/power-local-llm/basalt-review)",
          "[Wie viel VRAM ein lokales LLM braucht](/de/local-llms/how-much-vram-local-llm)"
        ]
      }
    },
    "twitterDescription": "Splash Review: Incos kostenlose Mac-Engine, mit der der Anbieter Qwen4-35B auf einem 16-GB-M4 ausführt. Installation, Coding-Agenten, Modelle.",
    "quickAnswerTop": {
      "de": {
        "question": "Warum Splash ausprobieren?",
        "answer": "Ein Mac mit wenig Speicher kann damit ein großes Modell und Coding-Agenten betreiben: Laut Anbieter erreicht Qwen4-35B-A3B auf einem 16-GB-Mac-mini-M4 31 bis 42 Token pro Sekunde.",
        "bullets": [
          "Ein Befehl verbindet Claude Code, OpenCode oder Codex",
          "OpenAI- und Anthropic-kompatible lokale API",
          "Kostenlose Mac-App und Kommandozeile (Apache-2.0)"
        ],
        "updatedDate": "2027-01"
      }
    }
  },
  "es": {
    "designSkin": "hub",
    "theme": "Overview & Reference",
    "publishDate": "2026-12-19",
    "dateModified": "2026-12-19",
    "heroImage": "/images/splash-review-hero-es.webp",
    "title": "Splash Review: un modelo 35B en un Mac de solo 16 GB",
    "seoTitle": "Splash Review: un modelo 35B en un Mac de solo 16 GB",
    "intro": "Splash es un motor de inferencia gratuito y de código abierto de Inco AI para Apple Silicon. Su punto fuerte: el proyecto informa de que el modelo Qwen4 de 35.000 millones de parámetros funciona en un Mac de 16 GB leyendo una parte desde el SSD. Versión actual: 1.9.3 (28 de diciembre de 2026).",
    "metaDescription": "Splash Review: motor gratuito para Mac de Inco, con el que el autor ejecuta Qwen4-35B en un M4 de 16 GB. Instalación, agentes de código y modelos.",
    "readTime": "7 min de lectura",
    "leadAnswerBlock": "**Splash lleva un modelo 35B a un Mac de 16 GB: las [mediciones del proyecto](https://github.com/incoai/splash/blob/main/docs/performance.md) muestran Qwen4-35B-A3B (Q2_K_XL) a 31–42 tokens por segundo en un Mac mini M4 de 16 GB, leyendo parte del modelo desde el SSD.** Es gratuito, con licencia Apache-2.0, y requiere un chip M3 o posterior.",
    "toc": [
      {
        "label": "Respuesta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Qué es Splash",
        "anchor": "what-is"
      },
      {
        "label": "Descarga e instalación",
        "anchor": "download-links"
      },
      {
        "label": "Requisitos",
        "anchor": "requirements"
      },
      {
        "label": "Primeros pasos",
        "anchor": "getting-started"
      },
      {
        "label": "Funciones principales",
        "anchor": "features"
      },
      {
        "label": "Ejemplos de uso",
        "anchor": "usage-examples"
      },
      {
        "label": "Modelos admitidos",
        "anchor": "models"
      },
      {
        "label": "Cifras de velocidad",
        "anchor": "speed"
      },
      {
        "label": "Privacidad y red",
        "anchor": "privacy"
      },
      {
        "label": "Para quién es Splash",
        "anchor": "who-should-use"
      },
      {
        "label": "Límites que conviene saber",
        "anchor": "limits"
      },
      {
        "label": "Errores comunes",
        "anchor": "common-mistakes"
      },
      {
        "label": "Comparación con alternativas",
        "anchor": "alternatives"
      },
      {
        "label": "Preguntas frecuentes",
        "anchor": "faq"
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
            "text": "Splash lleva un modelo 35B a un Mac de 16 GB: las mediciones del proyecto muestran Qwen4-35B-A3B (Q2_K_XL) a 31–42 tokens por segundo en un Mac mini M4 de 16 GB, leyendo parte del modelo desde el SSD."
          },
          {
            "type": "plain-terms",
            "text": "Es un turbo para ciertos modelos en Mac recientes, no una herramienta para cualquier modelo."
          }
        ],
        "items": [
          "Modelo 35B en un Mac de 16 GB (medición del autor: 31–42 tok/s)",
          "Gratis, licencia Apache-2.0",
          "M3 o posterior y macOS 26.4 o superior",
          "App de Mac y línea de comandos",
          "API local compatible con OpenAI y Anthropic",
          "Solo familias de modelos concretas"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum no ha probado Splash en la práctica. Esta reseña se basa en el repositorio, la documentación y las notas de versión; las cifras de velocidad son del autor."
          }
        ]
      },
      "overview": {
        "id": "what-is",
        "title": "Qué es Splash",
        "content": "[Splash](https://github.com/incoai/splash) se construye alrededor del modelo en lugar de intentar ejecutarlo todo. Cada modelo admitido se combina con un modelo borrador entrenado (DFlash 2) y con código Metal propio. El borrador propone varios tokens y el modelo grande los comprueba de una vez. Inco AI también vende un servicio en la nube; Splash es la parte que corre en tu Mac."
      },
      "getIt": {
        "id": "download-links",
        "title": "Descarga e instalación",
        "columns": [
          "Sistema",
          "Descarga"
        ],
        "rows": [
          {
            "Sistema": "App de Mac",
            "Descarga": "[Splash.dmg](https://github.com/incoai/splash/releases/latest/download/Splash.dmg)"
          },
          {
            "Sistema": "Línea de comandos (Homebrew)",
            "Descarga": "`brew install incoai/tap/splash`"
          },
          {
            "Sistema": "Todas las versiones",
            "Descarga": "[GitHub Releases](https://github.com/incoai/splash/releases)"
          }
        ],
        "note": "Gratis. No hay versión para Windows ni Linux. Versión 1.9.3, publicada el 28 de diciembre de 2026."
      },
      "requirements": {
        "id": "requirements",
        "title": "Requisitos",
        "columns": [
          "Qué",
          "Necesario"
        ],
        "rows": [
          {
            "Qué": "Chip",
            "Necesario": "Apple M3+"
          },
          {
            "Qué": "Sistema operativo",
            "Necesario": "macOS 26.4+"
          },
          {
            "Qué": "Mac de 16 GB",
            "Necesario": "Qwen4-35B-A3B Q2_K_XL y otras cuantizaciones pequeñas"
          },
          {
            "Qué": "Mac de 24 GB",
            "Necesario": "Cuantizaciones mayores, p. ej. Q4_K_M"
          },
          {
            "Qué": "Disco libre para el contexto completo",
            "Necesario": "Unos 22 GiB (Qwen4-35B-A3B)"
          }
        ]
      },
      "gettingStarted": {
        "id": "getting-started",
        "title": "Primeros pasos",
        "note": "El primer arranque necesita internet para descargar. Después puedes usar `--offline`.",
        "numberedItems": [
          "Descarga [Splash.dmg](https://github.com/incoai/splash/releases/latest/download/Splash.dmg), ábrelo y arrastra Splash a Aplicaciones; o usa `brew install incoai/tap/splash`.",
          "Arranca un modelo (también baja su draft): `splash serve --model unsloth/Qwen4-35B-A3B-GGUF:UD-Q4_K_M` (con 16 GB, `UD-Q2_K_XL`).",
          "Espera el mensaje `Ready` y deja el terminal abierto.",
          "Abre el chat integrado en `http://127.0.0.1:8000`.",
          "O conecta un agente desde otro terminal: `splash opencode` / `splash claude` / `splash codex` / `splash hermes` / `splash pi`."
        ]
      },
      "features": {
        "id": "features",
        "title": "Funciones principales",
        "items": [
          "Endpoints Chat, Responses, Completions y Anthropic Messages con streaming y herramientas",
          "Reutiliza el inicio de los prompts en caché y agrupa peticiones simultáneas",
          "Ajusta memoria y contexto automáticamente; se pueden fijar límites",
          "Caché en SSD de hasta 32 GiB por defecto, que solo se conserva al reiniciar si lo pides",
          "Entrada de imágenes, salida JSON Schema y adaptadores LoRA"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Ejemplos de uso",
        "items": [
          "**Agente de código en tu Mac.** Arranca el servidor y ejecuta `splash claude` o `splash opencode` en tu proyecto.",
          "**Llamada a la API.** Envía un POST a `http://127.0.0.1:8000/v1/chat/completions` con el modelo servido.",
          "**Solo archivos locales.** Apunta `--model-dir` y `--draft-model` a carpetas del disco; Splash no contacta con el Hub.",
          "**Tu propio LoRA.** Añade `--lora DIR` para aplicar un adaptador PEFT sin tocar los pesos base."
        ]
      },
      "models": {
        "id": "models",
        "title": "Modelos admitidos",
        "content": "Splash elige un draft DFlash 2 para estas familias, en archivos GGUF o MLX. No carga cualquier modelo:\n\nQwen4-35B-A3B · Qwen3.8-Flash-Next · Muse-Glimmer-1.5-30B · Mistral-5-Nano · Inkling-2-Mini · Qwen3.8-27B · Qwen3.6-35B-A3B · Qwen3.5-122B-A10B · Flint"
      },
      "speed": {
        "id": "speed",
        "title": "Cifras de velocidad",
        "content": "Son mediciones propias del autor en el README, en tokens generados por segundo. Dependen del Mac, el modelo y el prompt.",
        "columns": [
          "Modelo y Mac",
          "llama.cpp / llama.cpp con MTP / Splash"
        ],
        "rows": [
          {
            "Modelo y Mac": "Qwen3.8-27B, M5 Pro",
            "llama.cpp / llama.cpp con MTP / Splash": "16 / 27 / 74"
          },
          {
            "Modelo y Mac": "Qwen3.8-27B, M3 Max",
            "llama.cpp / llama.cpp con MTP / Splash": "17 / 20 / 92"
          },
          {
            "Modelo y Mac": "Qwen3.6-35B-A3B, M5 Pro",
            "llama.cpp / llama.cpp con MTP / Splash": "69 / – / 175"
          },
          {
            "Modelo y Mac": "Qwen3.6-35B-A3B, M3 Max",
            "llama.cpp / llama.cpp con MTP / Splash": "66 / – / 209"
          }
        ],
        "note": "La decodificación especulativa no ayuda igual a todos los tipos de prompt."
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y red",
        "content": "La inferencia ocurre en el Mac. El servidor solo escucha en tu equipo (`127.0.0.1`) y no tiene contraseña por defecto: añade `--api-key` antes de abrirlo a tu red. Los modelos se descargan de Hugging Face. La política de privacidad de Inco describe su web y su plataforma en la nube; no hemos encontrado una declaración propia para la app Splash. Desde la 1.9.3 la caché en SSD va cifrada."
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quién es Splash",
        "items": [
          "Tienes un Mac M3 o posterior con mucha memoria",
          "Los agentes de programación van lentos con tu motor actual",
          "Tu modelo está en la lista"
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "Límites que conviene saber",
        "items": [
          "Sin Mac Intel, M1, M2, Windows ni Linux",
          "Otros modelos no están admitidos",
          "Proyecto joven: publicado por primera vez en septiembre de 2026",
          "Las cifras de velocidad son del creador"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores comunes",
        "items": [
          "**Cuantización grande en 16 GB.** Según la documentación, Q4_K_M de Qwen4-35B-A3B solo retiene el 13 % de sus expertos; usa Q2_K_XL.",
          "**Poco contexto para agentes.** Con 64K el autor vio a Claude Code compactar una y otra vez; hacen falta unos 100K tokens.",
          "**Programas pesados abiertos.** Una petición sin memoria espera y puede fallar; ciérralos o usa `--language-only`.",
          "**Abrirlo a la red sin clave.** Añade antes `--api-key`.",
          "**Poco disco libre.** Con menos de unos 22 GiB baja el límite de contexto."
        ]
      },
      "vsAlternatives": {
        "id": "alternatives",
        "title": "Comparación con alternativas",
        "columns": [
          "Motor",
          "Funciona en",
          "Elígelo si"
        ],
        "rows": [
          {
            "Motor": "[oMLX](/es/power-local-llm/omlx-review)",
            "Funciona en": "Apple Silicon",
            "Elígelo si": "Quieres conservar contextos largos de agentes entre reinicios"
          },
          {
            "Motor": "[llama.cpp](/es/power-local-llm/llama-cpp-explained)",
            "Funciona en": "Mac · Win · Linux",
            "Elígelo si": "Casi cualquier modelo GGUF en casi cualquier equipo"
          },
          {
            "Motor": "[Strata](/es/power-local-llm/strata-review)",
            "Funciona en": "Mac · Win · Linux",
            "Elígelo si": "Tu modelo MoE supera la memoria gráfica"
          },
          {
            "Motor": "[Basalt](/es/power-local-llm/basalt-review)",
            "Funciona en": "Nvidia Blackwell",
            "Elígelo si": "Tienes una tarjeta Nvidia Blackwell"
          }
        ],
        "note": "[Los ocho motores de inferencia de IA local comparados](/es/local-llms/local-ai-engines-compared)"
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Funciona Splash en un Mac de 16 GB?",
            "a": "Sí, con archivos cuantizados pequeños: el proyecto midió Qwen4-35B-A3B Q2_K_XL a 31–42 tokens por segundo en un Mac mini M4 de 16 GB."
          },
          {
            "q": "¿Splash es gratis?",
            "a": "Sí, es de código abierto con licencia Apache-2.0."
          },
          {
            "q": "¿Funciona Splash en un Mac M1 o M2?",
            "a": "No. Requiere M3 o posterior y macOS 26.4 o superior."
          },
          {
            "q": "¿Funciona Splash con Claude Code?",
            "a": "Sí, el proyecto documenta `splash claude` para usar Claude Code con un servidor Splash en marcha."
          }
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "links": [
          {
            "url": "https://github.com/incoai/splash",
            "title": "Splash on GitHub",
            "description": "Código fuente, README y licencia."
          },
          {
            "url": "https://github.com/incoai/splash/releases",
            "title": "Splash releases",
            "description": "Números de versión y fechas de publicación."
          },
          {
            "url": "https://github.com/incoai/splash/blob/main/docs/server.md",
            "title": "Splash server documentation",
            "description": "Cómo se configuran el servidor local y su API."
          },
          {
            "url": "https://inco.ai/blog/splash/",
            "title": "Inco: Splash launch post",
            "description": "Anuncio del fabricante, con sus propias cifras de velocidad."
          },
          {
            "url": "https://inco.ai/legal/privacy/versions/20261207/",
            "title": "Inco privacy policy",
            "description": "Qué cubre la política: sitio web y servicios en la nube."
          },
          {
            "url": "https://github.com/incoai/splash/releases/tag/1.9.3",
            "title": "Versión 1.9.3",
            "description": "Versión, fecha y cambios."
          },
          {
            "url": "https://github.com/incoai/splash/blob/main/docs/performance.md",
            "title": "Notas de rendimiento",
            "description": "Mediciones y niveles de memoria."
          }
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Los ocho motores de inferencia de IA local comparados](/es/local-llms/local-ai-engines-compared)",
          "[La otra reseña de motor nueva](/es/power-local-llm/basalt-review)",
          "[Cuánta VRAM necesita un LLM local](/es/local-llms/how-much-vram-local-llm)"
        ]
      }
    },
    "twitterDescription": "Splash Review: motor gratuito para Mac de Inco, con el que el autor ejecuta Qwen4-35B en un M4 de 16 GB. Instalación, agentes de código y modelos.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Por qué probar Splash?",
        "answer": "Permite a un Mac con poca memoria ejecutar un modelo grande y agentes de código: el autor informa de 31 a 42 tokens por segundo con Qwen4-35B-A3B en un Mac mini M4 de 16 GB.",
        "bullets": [
          "Un comando conecta Claude Code, OpenCode o Codex",
          "API local compatible con OpenAI y Anthropic",
          "App para Mac y línea de comandos gratis (Apache-2.0)"
        ],
        "updatedDate": "2027-01"
      }
    }
  },
  "fr": {
    "designSkin": "hub",
    "theme": "Overview & Reference",
    "publishDate": "2026-12-19",
    "dateModified": "2026-12-19",
    "heroImage": "/images/splash-review-hero-fr.webp",
    "title": "Splash Review : un modèle 35B sur un Mac de 16 Go",
    "seoTitle": "Splash Review : un modèle 35B sur un Mac de 16 Go",
    "intro": "Splash est un moteur d’inférence gratuit et open source d’Inco AI pour Apple Silicon. Son atout : le projet indique que le modèle Qwen4 de 35 milliards de paramètres tourne sur un Mac de 16 Go en lisant une partie depuis le SSD. Version actuelle : 1.9.3 (28 décembre 2026).",
    "metaDescription": "Splash Review : le moteur Mac gratuit d’Inco, avec lequel l’éditeur fait tourner Qwen4-35B sur un M4 de 16 Go. Installation, agents de code et modèles.",
    "readTime": "7 min de lecture",
    "leadAnswerBlock": "**Splash fait tourner un modèle 35B sur un Mac de 16 Go : les [mesures du projet](https://github.com/incoai/splash/blob/main/docs/performance.md) montrent Qwen4-35B-A3B (Q2_K_XL) à 31–42 tokens par seconde sur un Mac mini M4 de 16 Go, une partie du modèle étant lue depuis le SSD.** Il est gratuit, sous licence Apache-2.0, et demande une puce M3 ou plus récente.",
    "toc": [
      {
        "label": "Réponse rapide",
        "anchor": "quick-answer"
      },
      {
        "label": "Qu'est-ce que Splash",
        "anchor": "what-is"
      },
      {
        "label": "Téléchargement et installation",
        "anchor": "download-links"
      },
      {
        "label": "Configuration requise",
        "anchor": "requirements"
      },
      {
        "label": "Prise en main",
        "anchor": "getting-started"
      },
      {
        "label": "Fonctions principales",
        "anchor": "features"
      },
      {
        "label": "Exemples d’utilisation",
        "anchor": "usage-examples"
      },
      {
        "label": "Modèles pris en charge",
        "anchor": "models"
      },
      {
        "label": "Chiffres de vitesse",
        "anchor": "speed"
      },
      {
        "label": "Confidentialité et réseau",
        "anchor": "privacy"
      },
      {
        "label": "Pour qui est Splash",
        "anchor": "who-should-use"
      },
      {
        "label": "Limites à connaître",
        "anchor": "limits"
      },
      {
        "label": "Erreurs fréquentes",
        "anchor": "common-mistakes"
      },
      {
        "label": "Comparaison avec les alternatives",
        "anchor": "alternatives"
      },
      {
        "label": "Questions fréquentes",
        "anchor": "faq"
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
            "text": "Splash fait tourner un modèle 35B sur un Mac de 16 Go : les mesures du projet montrent Qwen4-35B-A3B (Q2_K_XL) à 31–42 tokens par seconde sur un Mac mini M4 de 16 Go, une partie du modèle étant lue depuis le SSD."
          },
          {
            "type": "plain-terms",
            "text": "C'est un turbo pour certains modèles sur les Mac récents, pas un outil pour tous les modèles."
          }
        ],
        "items": [
          "Un modèle 35B sur un Mac de 16 Go (mesure de l’éditeur : 31–42 tok/s)",
          "Gratuit, licence Apache-2.0",
          "M3 ou plus récent et macOS 26.4 minimum",
          "Application Mac et ligne de commande",
          "API locale compatible OpenAI et Anthropic",
          "Seulement certaines familles de modèles"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum n’a pas testé Splash en conditions réelles. Cet avis s’appuie sur le dépôt, la documentation et les notes de version ; les chiffres de vitesse viennent de l’éditeur."
          }
        ]
      },
      "overview": {
        "id": "what-is",
        "title": "Qu'est-ce que Splash",
        "content": "[Splash](https://github.com/incoai/splash) est construit autour du modèle plutôt que pour tout exécuter. Chaque modèle pris en charge est associé à un modèle brouillon entraîné (DFlash 2) et à un code Metal dédié. Le brouillon propose plusieurs tokens et le grand modèle les vérifie en une passe. Inco AI vend aussi un service cloud ; Splash est la partie qui tourne sur votre Mac."
      },
      "getIt": {
        "id": "download-links",
        "title": "Téléchargement et installation",
        "columns": [
          "Système",
          "Téléchargement"
        ],
        "rows": [
          {
            "Système": "Application Mac",
            "Téléchargement": "[Splash.dmg](https://github.com/incoai/splash/releases/latest/download/Splash.dmg)"
          },
          {
            "Système": "Ligne de commande (Homebrew)",
            "Téléchargement": "`brew install incoai/tap/splash`"
          },
          {
            "Système": "Toutes les versions",
            "Téléchargement": "[GitHub Releases](https://github.com/incoai/splash/releases)"
          }
        ],
        "note": "Gratuit. Pas de version Windows ni Linux. Version 1.9.3, publiée le 28 décembre 2026."
      },
      "requirements": {
        "id": "requirements",
        "title": "Configuration requise",
        "columns": [
          "Élément",
          "Requis"
        ],
        "rows": [
          {
            "Élément": "Puce",
            "Requis": "Apple M3+"
          },
          {
            "Élément": "Système d'exploitation",
            "Requis": "macOS 26.4+"
          },
          {
            "Élément": "Mac 16 Go",
            "Requis": "Qwen4-35B-A3B Q2_K_XL et autres petites quantifications"
          },
          {
            "Élément": "Mac 24 Go",
            "Requis": "Quantifications plus grandes, p. ex. Q4_K_M"
          },
          {
            "Élément": "Disque libre pour le contexte complet",
            "Requis": "Environ 22 Gio (Qwen4-35B-A3B)"
          }
        ]
      },
      "gettingStarted": {
        "id": "getting-started",
        "title": "Prise en main",
        "note": "Le premier démarrage demande internet. Les suivants peuvent se faire avec `--offline`.",
        "numberedItems": [
          "Téléchargez [Splash.dmg](https://github.com/incoai/splash/releases/latest/download/Splash.dmg), ouvrez-le et glissez Splash dans Applications ; ou lancez `brew install incoai/tap/splash`.",
          "Démarrez un modèle (le draft se télécharge aussi) : `splash serve --model unsloth/Qwen4-35B-A3B-GGUF:UD-Q4_K_M` (sur 16 Go : `UD-Q2_K_XL`).",
          "Attendez `Ready` et laissez le terminal ouvert.",
          "Ouvrez le chat intégré sur `http://127.0.0.1:8000`.",
          "Ou reliez un agent depuis un second terminal : `splash opencode` / `splash claude` / `splash codex` / `splash hermes` / `splash pi`."
        ]
      },
      "features": {
        "id": "features",
        "title": "Fonctions principales",
        "items": [
          "Points de terminaison Chat, Responses, Completions et Anthropic Messages avec streaming et outils",
          "Réutilise les débuts de prompts en cache et regroupe les requêtes simultanées",
          "Dimensionne mémoire et contexte automatiquement ; limites réglables",
          "Cache SSD jusqu'à 32 Gio par défaut, conservé au redémarrage seulement sur demande",
          "Images en entrée, sortie JSON Schema et adaptateurs LoRA"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemples d’utilisation",
        "items": [
          "**Agent de code sur votre Mac.** Démarrez le serveur puis lancez `splash claude` ou `splash opencode` dans votre projet.",
          "**Appel API.** Envoyez un POST à `http://127.0.0.1:8000/v1/chat/completions` avec le modèle servi.",
          "**Fichiers locaux uniquement.** Pointez `--model-dir` et `--draft-model` vers des dossiers ; Splash ne contacte pas le Hub.",
          "**Votre LoRA.** Ajoutez `--lora DIR` pour appliquer un adaptateur PEFT sans modifier les poids de base."
        ]
      },
      "models": {
        "id": "models",
        "title": "Modèles pris en charge",
        "content": "Splash choisit un draft DFlash 2 pour ces familles, en fichiers GGUF ou MLX. Il ne charge pas n’importe quel modèle :\n\nQwen4-35B-A3B · Qwen3.8-Flash-Next · Muse-Glimmer-1.5-30B · Mistral-5-Nano · Inkling-2-Mini · Qwen3.8-27B · Qwen3.6-35B-A3B · Qwen3.5-122B-A10B · Flint"
      },
      "speed": {
        "id": "speed",
        "title": "Chiffres de vitesse",
        "content": "Ce sont les mesures de l’éditeur issues du README, en tokens générés par seconde. Elles dépendent du Mac, du modèle et du prompt.",
        "columns": [
          "Modèle et Mac",
          "llama.cpp / llama.cpp avec MTP / Splash"
        ],
        "rows": [
          {
            "Modèle et Mac": "Qwen3.8-27B, M5 Pro",
            "llama.cpp / llama.cpp avec MTP / Splash": "16 / 27 / 74"
          },
          {
            "Modèle et Mac": "Qwen3.8-27B, M3 Max",
            "llama.cpp / llama.cpp avec MTP / Splash": "17 / 20 / 92"
          },
          {
            "Modèle et Mac": "Qwen3.6-35B-A3B, M5 Pro",
            "llama.cpp / llama.cpp avec MTP / Splash": "69 / – / 175"
          },
          {
            "Modèle et Mac": "Qwen3.6-35B-A3B, M3 Max",
            "llama.cpp / llama.cpp avec MTP / Splash": "66 / – / 209"
          }
        ],
        "note": "Le décodage spéculatif n'aide pas autant tous les types de prompts."
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et réseau",
        "content": "L'inférence a lieu sur le Mac. Le serveur n'écoute que sur votre ordinateur (`127.0.0.1`) et sans mot de passe par défaut : ajoutez `--api-key` avant de l'ouvrir au réseau. Les modèles viennent de Hugging Face. La politique de confidentialité d'Inco décrit son site et sa plateforme cloud ; nous n'avons pas trouvé de déclaration propre à l'application Splash. Depuis la 1.9.3, le cache SSD est chiffré."
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Pour qui est Splash",
        "items": [
          "Vous avez un Mac M3 ou plus récent avec beaucoup de mémoire",
          "Les agents de code vous paraissent lents",
          "Votre modèle figure sur la liste"
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "Limites à connaître",
        "items": [
          "Ni Mac Intel, M1, M2, Windows ni Linux",
          "Les autres modèles ne sont pas pris en charge",
          "Projet jeune : première publication en septembre 2026",
          "Les chiffres de vitesse viennent de l'éditeur"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs fréquentes",
        "items": [
          "**Grosse quantification sur 16 Go.** Selon la doc, Q4_K_M de Qwen4-35B-A3B n’y garde que 13 % de ses experts ; prenez Q2_K_XL.",
          "**Trop peu de contexte pour les agents.** À 64K, l’éditeur a vu Claude Code compacter sans cesse ; il faut environ 100K tokens.",
          "**Applications lourdes ouvertes.** Une requête sans mémoire attend et peut échouer ; fermez-les ou utilisez `--language-only`.",
          "**Ouvrir au réseau sans clé.** Ajoutez d’abord `--api-key`.",
          "**Disque presque plein.** Sous environ 22 Gio, la limite de contexte baisse."
        ]
      },
      "vsAlternatives": {
        "id": "alternatives",
        "title": "Comparaison avec les alternatives",
        "columns": [
          "Moteur",
          "Fonctionne sur",
          "À choisir si"
        ],
        "rows": [
          {
            "Moteur": "[oMLX](/fr/power-local-llm/omlx-review)",
            "Fonctionne sur": "Apple Silicon",
            "À choisir si": "Vous voulez garder de longs contextes d'agents après redémarrage"
          },
          {
            "Moteur": "[llama.cpp](/fr/power-local-llm/llama-cpp-explained)",
            "Fonctionne sur": "Mac · Win · Linux",
            "À choisir si": "Presque tout modèle GGUF sur presque toute machine"
          },
          {
            "Moteur": "[Strata](/fr/power-local-llm/strata-review)",
            "Fonctionne sur": "Mac · Win · Linux",
            "À choisir si": "Votre modèle MoE dépasse la mémoire graphique"
          },
          {
            "Moteur": "[Basalt](/fr/power-local-llm/basalt-review)",
            "Fonctionne sur": "Nvidia Blackwell",
            "À choisir si": "Vous avez une carte Nvidia Blackwell"
          }
        ],
        "note": "[Les huit moteurs d'inférence d'IA locale comparés](/fr/local-llms/local-ai-engines-compared)"
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Splash fonctionne-t-il sur un Mac de 16 Go ?",
            "a": "Oui, avec de petits fichiers quantifiés : le projet a mesuré Qwen4-35B-A3B Q2_K_XL à 31–42 tokens par seconde sur un Mac mini M4 de 16 Go."
          },
          {
            "q": "Splash est-il gratuit ?",
            "a": "Oui, open source sous licence Apache-2.0."
          },
          {
            "q": "Splash fonctionne-t-il sur un Mac M1 ou M2 ?",
            "a": "Non. Il faut un M3 ou plus récent et macOS 26.4 minimum."
          },
          {
            "q": "Splash fonctionne-t-il avec Claude Code ?",
            "a": "Oui, le projet documente `splash claude` pour utiliser Claude Code avec un serveur Splash lancé."
          }
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "links": [
          {
            "url": "https://github.com/incoai/splash",
            "title": "Splash on GitHub",
            "description": "Code source, README et licence."
          },
          {
            "url": "https://github.com/incoai/splash/releases",
            "title": "Splash releases",
            "description": "Numéros de version et dates de publication."
          },
          {
            "url": "https://github.com/incoai/splash/blob/main/docs/server.md",
            "title": "Splash server documentation",
            "description": "Configuration du serveur local et de son API."
          },
          {
            "url": "https://inco.ai/blog/splash/",
            "title": "Inco: Splash launch post",
            "description": "Annonce de l'éditeur, avec ses propres chiffres de vitesse."
          },
          {
            "url": "https://inco.ai/legal/privacy/versions/20261207/",
            "title": "Inco privacy policy",
            "description": "Périmètre de la politique : site web et services cloud."
          },
          {
            "url": "https://github.com/incoai/splash/releases/tag/1.9.3",
            "title": "Version 1.9.3",
            "description": "Version, date et changements."
          },
          {
            "url": "https://github.com/incoai/splash/blob/main/docs/performance.md",
            "title": "Notes de performance",
            "description": "Mesures et paliers mémoire."
          }
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Les huit moteurs d'inférence d'IA locale comparés](/fr/local-llms/local-ai-engines-compared)",
          "[L'autre nouvelle review de moteur](/fr/power-local-llm/basalt-review)",
          "[Combien de VRAM pour un LLM local](/fr/local-llms/how-much-vram-local-llm)"
        ]
      }
    },
    "twitterDescription": "Splash Review : le moteur Mac gratuit d’Inco, avec lequel l’éditeur fait tourner Qwen4-35B sur un M4 de 16 Go. Installation, agents de code et modèles.",
    "quickAnswerTop": {
      "fr": {
        "question": "Pourquoi essayer Splash ?",
        "answer": "Un Mac avec peu de mémoire peut faire tourner un grand modèle et des agents de code : l’éditeur annonce 31 à 42 tokens par seconde avec Qwen4-35B-A3B sur un Mac mini M4 de 16 Go.",
        "bullets": [
          "Une commande relie Claude Code, OpenCode ou Codex",
          "API locale compatible OpenAI et Anthropic",
          "Application Mac et ligne de commande gratuites (Apache-2.0)"
        ],
        "updatedDate": "2027-01"
      }
    }
  },
  "ja": {
    "designSkin": "hub",
    "theme": "Overview & Reference",
    "publishDate": "2026-12-19",
    "dateModified": "2026-12-19",
    "heroImage": "/images/splash-review-hero-ja.webp",
    "title": "Splashレビュー：16GB Macで35Bモデル",
    "seoTitle": "Splashレビュー：16GB Macで35Bモデル",
    "intro": "SplashはInco AIが開発する、Apple Silicon向けの無料のオープンソース推論エンジンです。強みは、開発元の報告で350億パラメータのQwen4モデルが、一部をSSDから読み込むことで16GBのMacでも動くことです。最新版は1.9.3（2026年12月28日）です。",
    "metaDescription": "Splashレビュー。IncoのMac向け無料推論エンジンで、開発元は16GBのM4 Mac miniでQwen4-35Bを動作させています。導入手順、コーディングエージェント、対応モデルを解説します。",
    "readTime": "6分で読める",
    "leadAnswerBlock": "**Splashなら16GBのMacで35Bモデルを動かせます。[プロジェクトの測定](https://github.com/incoai/splash/blob/main/docs/performance.md)では、16GBのM4 Mac miniでQwen4-35B-A3B（Q2_K_XL）が毎秒31〜42トークンを記録し、モデルの一部はSSDから読み込みます。** 無料でApache-2.0ライセンス、M3以降のチップが必要です。",
    "toc": [
      {
        "label": "すぐわかる回答",
        "anchor": "quick-answer"
      },
      {
        "label": "Splashとは",
        "anchor": "what-is"
      },
      {
        "label": "ダウンロードと導入",
        "anchor": "download-links"
      },
      {
        "label": "動作要件",
        "anchor": "requirements"
      },
      {
        "label": "始め方",
        "anchor": "getting-started"
      },
      {
        "label": "主な機能",
        "anchor": "features"
      },
      {
        "label": "使い方の例",
        "anchor": "usage-examples"
      },
      {
        "label": "対応モデル",
        "anchor": "models"
      },
      {
        "label": "速度に関する数値",
        "anchor": "speed"
      },
      {
        "label": "プライバシーとネットワーク",
        "anchor": "privacy"
      },
      {
        "label": "Splashが向く人",
        "anchor": "who-should-use"
      },
      {
        "label": "先に知っておきたい制限",
        "anchor": "limits"
      },
      {
        "label": "よくあるつまずき",
        "anchor": "common-mistakes"
      },
      {
        "label": "他のエンジンとの比較",
        "anchor": "alternatives"
      },
      {
        "label": "よくある質問",
        "anchor": "faq"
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
        "id": "tldr",
        "title": "重要ポイント",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Splashなら16GBのMacで35Bモデルを動かせます。プロジェクトの測定では、16GBのM4 Mac miniでQwen4-35B-A3B（Q2_K_XL）が毎秒31〜42トークンを記録し、モデルの一部はSSDから読み込みます。"
          },
          {
            "type": "plain-terms",
            "text": "新しいMacで特定のモデルを速くするもので、どのモデルにも使えるわけではありません。"
          }
        ],
        "items": [
          "16GB Macで35Bモデル（開発元の測定：31〜42 tok/s）",
          "無料、Apache-2.0ライセンス",
          "M3以降、macOS 26.4以降",
          "Macアプリとコマンドライン",
          "OpenAI・Anthropic互換のローカルAPI",
          "対応モデルファミリーのみ"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorumはSplashを実機で試していません。本レビューはリポジトリ、ドキュメント、リリースノートに基づき、速度の数値は開発元のものです。"
          }
        ]
      },
      "overview": {
        "id": "what-is",
        "title": "Splashとは",
        "content": "[Splash](https://github.com/incoai/splash)は何でも実行するのではなく、モデルに合わせて作られています。対応モデルごとに、学習済みの下書きモデル（DFlash 2）と専用のMetalコードを組み合わせます。下書きが複数のトークンを提案し、大きなモデルが一度に検証します。開発元のInco AIはクラウドサービスも販売していますが、Splashは手元のMacで動く部分です。"
      },
      "getIt": {
        "id": "download-links",
        "title": "ダウンロードと導入",
        "columns": [
          "システム",
          "ダウンロード"
        ],
        "rows": [
          {
            "システム": "Macアプリ",
            "ダウンロード": "[Splash.dmg](https://github.com/incoai/splash/releases/latest/download/Splash.dmg)"
          },
          {
            "システム": "コマンドライン（Homebrew）",
            "ダウンロード": "`brew install incoai/tap/splash`"
          },
          {
            "システム": "全バージョン",
            "ダウンロード": "[GitHub Releases](https://github.com/incoai/splash/releases)"
          }
        ],
        "note": "無料です。Windows版とLinux版はありません。バージョン1.9.3、2026年12月28日公開。"
      },
      "requirements": {
        "id": "requirements",
        "title": "動作要件",
        "columns": [
          "項目",
          "必要なもの"
        ],
        "rows": [
          {
            "項目": "チップ",
            "必要なもの": "Apple M3+"
          },
          {
            "項目": "OS",
            "必要なもの": "macOS 26.4+"
          },
          {
            "項目": "16GB Mac",
            "必要なもの": "Qwen4-35B-A3B Q2_K_XLなど小さい量子化"
          },
          {
            "項目": "24GB Mac",
            "必要なもの": "Q4_K_Mなど大きめの量子化"
          },
          {
            "項目": "全コンテキスト用の空き容量",
            "必要なもの": "約22GiB（Qwen4-35B-A3B）"
          }
        ]
      },
      "gettingStarted": {
        "id": "getting-started",
        "title": "始め方",
        "note": "初回起動はダウンロードのためネット接続が必要です。以後は`--offline`で起動できます。",
        "numberedItems": [
          "[Splash.dmg](https://github.com/incoai/splash/releases/latest/download/Splash.dmg)を開いてアプリケーションにドラッグするか、`brew install incoai/tap/splash`を実行します。",
          "モデルを起動します（ドラフトも取得されます）：`splash serve --model unsloth/Qwen4-35B-A3B-GGUF:UD-Q4_K_M`（16GBでは`UD-Q2_K_XL`）。",
          "`Ready`と表示されるまで待ち、ターミナルは開いたままにします。",
          "`http://127.0.0.1:8000`で内蔵チャットを開きます。",
          "または別のターミナルでエージェントを接続します：`splash opencode` / `splash claude` / `splash codex` / `splash hermes` / `splash pi`。"
        ]
      },
      "features": {
        "id": "features",
        "title": "主な機能",
        "items": [
          "Chat、Responses、Completions、Anthropic Messagesの各APIとストリーミング、ツール呼び出し",
          "キャッシュしたプロンプト冒頭を再利用し、同時リクエストをまとめて処理",
          "メモリとコンテキストを自動調整、上限の指定も可能",
          "SSDキャッシュは標準で最大32 GiB、再起動後の保持は指定した場合のみ",
          "画像入力、JSON Schema出力、LoRAアダプター"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使い方の例",
        "items": [
          "**自分のMacでコーディングエージェント。** サーバーを起動し、プロジェクトで`splash claude`または`splash opencode`を実行します。",
          "**API呼び出し。** 起動したモデル名を指定して`http://127.0.0.1:8000/v1/chat/completions`にPOSTします。",
          "**ローカルファイルだけで使う。** `--model-dir`と`--draft-model`をディスク上のフォルダーに向けると、Hubへ接続せずに準備します。",
          "**自分のLoRA。** `--lora DIR`でPEFTアダプターを適用し、元の重みは変えません。"
        ]
      },
      "models": {
        "id": "models",
        "title": "対応モデル",
        "content": "Splashは次の系列に合うDFlash 2ドラフトを、GGUFまたはMLXファイルから自動で選びます。任意のモデルを読み込むわけではありません。\n\nQwen4-35B-A3B · Qwen3.8-Flash-Next · Muse-Glimmer-1.5-30B · Mistral-5-Nano · Inkling-2-Mini · Qwen3.8-27B · Qwen3.6-35B-A3B · Qwen3.5-122B-A10B · Flint"
      },
      "speed": {
        "id": "speed",
        "title": "速度に関する数値",
        "content": "READMEに掲載された開発元自身の測定値で、単位は毎秒の生成トークン数です。Mac、モデル、プロンプトで変わります。",
        "columns": [
          "モデルとMac",
          "llama.cpp / MTP併用 / Splash"
        ],
        "rows": [
          {
            "モデルとMac": "Qwen3.8-27B, M5 Pro",
            "llama.cpp / MTP併用 / Splash": "16 / 27 / 74"
          },
          {
            "モデルとMac": "Qwen3.8-27B, M3 Max",
            "llama.cpp / MTP併用 / Splash": "17 / 20 / 92"
          },
          {
            "モデルとMac": "Qwen3.6-35B-A3B, M5 Pro",
            "llama.cpp / MTP併用 / Splash": "69 / – / 175"
          },
          {
            "モデルとMac": "Qwen3.6-35B-A3B, M3 Max",
            "llama.cpp / MTP併用 / Splash": "66 / – / 209"
          }
        ],
        "note": "投機的デコードの効果はプロンプトの種類で異なります。"
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシーとネットワーク",
        "content": "推論はMac上で行われます。サーバーは標準では自分のコンピュータ（`127.0.0.1`）のみで待ち受け、パスワードがありません。ネットワークに公開する前に`--api-key`を設定してください。モデルはHugging Faceから取得します。Incoのプライバシーポリシーはウェブサイトとクラウド基盤を対象としており、Splashアプリ専用の記載は見つかりませんでした。 1.9.3からSSDキャッシュは暗号化されます。"
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Splashが向く人",
        "items": [
          "メモリに余裕のあるM3以降のMacがある",
          "今のエンジンではコーディングエージェントが遅い",
          "使うモデルが対応リストにある"
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "先に知っておきたい制限",
        "items": [
          "Intel Mac、M1、M2、Windows、Linuxは非対応",
          "その他のモデルは非対応",
          "新しいプロジェクト（初公開は2026年9月）",
          "速度の数値は開発元によるもの"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくあるつまずき",
        "items": [
          "**16GBで大きい量子化を使う。** ドキュメントによると、Qwen4-35B-A3BのQ4_K_Mではエキスパートの13%しか載りません。Q2_K_XLを使います。",
          "**エージェントのコンテキスト不足。** 64KではClaude Codeが何度も圧縮を繰り返したと開発元は記しています。約100Kトークンが必要です。",
          "**重いアプリを開いたまま。** メモリを確保できない要求は待たされ失敗することがあります。閉じるか`--language-only`を付けます。",
          "**鍵なしでネットワークに公開する。** 先に`--api-key`を設定します。",
          "**空き容量が少ない。** 約22GiB未満ではコンテキスト上限が下がります。"
        ]
      },
      "vsAlternatives": {
        "id": "alternatives",
        "title": "他のエンジンとの比較",
        "columns": [
          "エンジン",
          "対応環境",
          "選ぶ場面"
        ],
        "rows": [
          {
            "エンジン": "[oMLX](/ja/power-local-llm/omlx-review)",
            "対応環境": "Apple Silicon",
            "選ぶ場面": "長いエージェント文脈を再起動後も使いたい"
          },
          {
            "エンジン": "[llama.cpp](/ja/power-local-llm/llama-cpp-explained)",
            "対応環境": "Mac · Win · Linux",
            "選ぶ場面": "ほぼどのPCでもほぼどのGGUFモデルを動かしたい"
          },
          {
            "エンジン": "[Strata](/ja/power-local-llm/strata-review)",
            "対応環境": "Mac · Win · Linux",
            "選ぶ場面": "MoEモデルがGPUメモリより大きい"
          },
          {
            "エンジン": "[Basalt](/ja/power-local-llm/basalt-review)",
            "対応環境": "Nvidia Blackwell",
            "選ぶ場面": "Nvidia Blackwellのカードがある"
          }
        ],
        "note": "[ローカルAI推論エンジン8種の比較](/ja/local-llms/local-ai-engines-compared)"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Splashは16GBのMacで動きますか？",
            "a": "はい、小さい量子化ファイルで動きます。プロジェクトは16GBのM4 Mac miniでQwen4-35B-A3B Q2_K_XLが毎秒31〜42トークンだったと測定しています。"
          },
          {
            "q": "Splashは無料ですか？",
            "a": "はい、Apache-2.0のオープンソースです。"
          },
          {
            "q": "M1やM2のMacで動きますか？",
            "a": "いいえ。M3以降とmacOS 26.4以降が必要です。"
          },
          {
            "q": "Claude Codeで使えますか？",
            "a": "はい。起動中のSplashサーバーでClaude Codeを使う`splash claude`が案内されています。"
          }
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "links": [
          {
            "url": "https://github.com/incoai/splash",
            "title": "Splash on GitHub",
            "description": "ソースコード、README、ライセンス。"
          },
          {
            "url": "https://github.com/incoai/splash/releases",
            "title": "Splash releases",
            "description": "バージョン番号とリリース日。"
          },
          {
            "url": "https://github.com/incoai/splash/blob/main/docs/server.md",
            "title": "Splash server documentation",
            "description": "ローカルサーバーと API の設定方法。"
          },
          {
            "url": "https://inco.ai/blog/splash/",
            "title": "Inco: Splash launch post",
            "description": "開発元の発表(開発元による速度の数値を含む)。"
          },
          {
            "url": "https://inco.ai/legal/privacy/versions/20261207/",
            "title": "Inco privacy policy",
            "description": "ポリシーの対象:ウェブサイトとクラウドサービス。"
          },
          {
            "url": "https://github.com/incoai/splash/releases/tag/1.9.3",
            "title": "Splash 1.9.3リリース",
            "description": "版、日付、変更点。"
          },
          {
            "url": "https://github.com/incoai/splash/blob/main/docs/performance.md",
            "title": "性能ノート",
            "description": "測定値とメモリ区分。"
          }
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[ローカルAI推論エンジン8種の比較](/ja/local-llms/local-ai-engines-compared)",
          "[もう一つの新エンジンレビュー](/ja/power-local-llm/basalt-review)",
          "[ローカルLLMに必要なVRAM](/ja/local-llms/how-much-vram-local-llm)"
        ]
      }
    },
    "twitterDescription": "Splashレビュー。IncoのMac向け無料推論エンジンで、開発元は16GBのM4 Mac miniでQwen4-35Bを動作させています。導入手順、コーディングエージェント、対応モデルを解説します。",
    "quickAnswerTop": {
      "ja": {
        "question": "Splashを試す理由は？",
        "answer": "メモリが少ないMacでも大きなモデルとコーディングエージェントを動かせます。開発元はQwen4-35B-A3Bが16GBのM4 Mac miniで毎秒31〜42トークンと報告しています。",
        "bullets": [
          "1コマンドでClaude Code、OpenCode、Codexを接続",
          "OpenAI・Anthropic互換のローカルAPI",
          "無料のMacアプリとコマンドライン（Apache-2.0）"
        ],
        "updatedDate": "2027-01"
      }
    }
  },
  "zh": {
    "designSkin": "hub",
    "theme": "Overview & Reference",
    "publishDate": "2026-12-19",
    "dateModified": "2026-12-19",
    "heroImage": "/images/splash-review-hero-zh.webp",
    "title": "Splash 评测：16GB Mac 运行35B模型",
    "seoTitle": "Splash 评测：16GB Mac 运行35B模型",
    "intro": "Splash 是 Inco AI 面向 Apple Silicon 的免费开源推理引擎。亮点在于：项目称 350 亿参数的 Qwen4 模型能在 16 GB 的 Mac 上运行，方法是把一部分模型从 SSD 读取。当前版本 1.9.3（2026年12月28日）。",
    "metaDescription": "Splash 评测：Inco 的免费 Mac 推理引擎，开发方在 16 GB 的 M4 Mac mini 上运行 Qwen4-35B。本文介绍安装、连接编程代理、硬件要求与支持的模型。",
    "readTime": "6 分钟阅读",
    "leadAnswerBlock": "**Splash 能让 16 GB 的 Mac 运行 35B 模型：[项目实测](https://github.com/incoai/splash/blob/main/docs/performance.md)显示，Qwen4-35B-A3B（Q2_K_XL）在 16 GB 的 M4 Mac mini 上达到每秒 31 至 42 个 token，部分模型从 SSD 读取。** 它免费、采用 Apache-2.0 许可证，需要 M3 或更新的芯片。",
    "toc": [
      {
        "label": "快速回答",
        "anchor": "quick-answer"
      },
      {
        "label": "Splash 是什么",
        "anchor": "what-is"
      },
      {
        "label": "下载与安装",
        "anchor": "download-links"
      },
      {
        "label": "运行要求",
        "anchor": "requirements"
      },
      {
        "label": "上手步骤",
        "anchor": "getting-started"
      },
      {
        "label": "主要功能",
        "anchor": "features"
      },
      {
        "label": "使用示例",
        "anchor": "usage-examples"
      },
      {
        "label": "支持的模型",
        "anchor": "models"
      },
      {
        "label": "速度数据",
        "anchor": "speed"
      },
      {
        "label": "隐私与网络",
        "anchor": "privacy"
      },
      {
        "label": "适合谁使用 Splash",
        "anchor": "who-should-use"
      },
      {
        "label": "需要先了解的限制",
        "anchor": "limits"
      },
      {
        "label": "常见错误",
        "anchor": "common-mistakes"
      },
      {
        "label": "与其他引擎比较",
        "anchor": "alternatives"
      },
      {
        "label": "常见问题",
        "anchor": "faq"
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
        "id": "tldr",
        "title": "核心要点",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Splash 能让 16 GB 的 Mac 运行 35B 模型：项目实测显示，Qwen4-35B-A3B（Q2_K_XL）在 16 GB 的 M4 Mac mini 上达到每秒 31 至 42 个 token，部分模型从 SSD 读取。"
          },
          {
            "type": "plain-terms",
            "text": "它是新款 Mac 上特定模型的“加速器”，并非适用于所有模型。"
          }
        ],
        "items": [
          "16 GB Mac 跑 35B 模型（开发方实测：31–42 tok/s）",
          "免费，Apache-2.0 许可证",
          "M3 及以上、macOS 26.4 及以上",
          "Mac 应用和命令行",
          "兼容 OpenAI 和 Anthropic 的本地 API",
          "仅支持列出的模型系列"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum 未对 Splash 进行实测。本评测依据项目仓库、文档和版本说明，速度数据来自开发方。"
          }
        ]
      },
      "overview": {
        "id": "what-is",
        "title": "Splash 是什么",
        "content": "[Splash](https://github.com/incoai/splash) 是围绕模型构建的，而不是为了运行一切。每个受支持的模型都配有训练好的草稿模型（DFlash 2）和专门编写的 Metal 代码。草稿模型提出多个词元，大模型一次性校验。开发方 Inco AI 同时销售云端服务；Splash 是运行在你自己 Mac 上的部分。"
      },
      "getIt": {
        "id": "download-links",
        "title": "下载与安装",
        "columns": [
          "系统",
          "下载"
        ],
        "rows": [
          {
            "系统": "Mac 应用",
            "下载": "[Splash.dmg](https://github.com/incoai/splash/releases/latest/download/Splash.dmg)"
          },
          {
            "系统": "命令行（Homebrew）",
            "下载": "`brew install incoai/tap/splash`"
          },
          {
            "系统": "所有版本",
            "下载": "[GitHub Releases](https://github.com/incoai/splash/releases)"
          }
        ],
        "note": "免费。没有 Windows 或 Linux 版本。版本 1.9.3，2026年12月28日发布。"
      },
      "requirements": {
        "id": "requirements",
        "title": "运行要求",
        "columns": [
          "项目",
          "需要"
        ],
        "rows": [
          {
            "项目": "芯片",
            "需要": "Apple M3+"
          },
          {
            "项目": "操作系统",
            "需要": "macOS 26.4+"
          },
          {
            "项目": "16 GB Mac",
            "需要": "Qwen4-35B-A3B Q2_K_XL 等小量化文件"
          },
          {
            "项目": "24 GB Mac",
            "需要": "更大的量化，如 Q4_K_M"
          },
          {
            "项目": "完整上下文所需空闲磁盘",
            "需要": "约 22 GiB（Qwen4-35B-A3B）"
          }
        ]
      },
      "gettingStarted": {
        "id": "getting-started",
        "title": "上手步骤",
        "note": "首次启动需联网下载，之后可用 `--offline` 离线启动。",
        "numberedItems": [
          "下载 [Splash.dmg](https://github.com/incoai/splash/releases/latest/download/Splash.dmg)，打开后拖入“应用程序”；或运行 `brew install incoai/tap/splash`。",
          "启动模型（同时下载草稿模型）：`splash serve --model unsloth/Qwen4-35B-A3B-GGUF:UD-Q4_K_M`（16 GB 用 `UD-Q2_K_XL`）。",
          "等待出现 `Ready`，保持终端开启。",
          "打开内置聊天页 `http://127.0.0.1:8000`。",
          "或在另一个终端接入编程代理：`splash opencode` / `splash claude` / `splash codex` / `splash hermes` / `splash pi`。"
        ]
      },
      "features": {
        "id": "features",
        "title": "主要功能",
        "items": [
          "Chat、Responses、Completions 和 Anthropic Messages 接口，支持流式输出和工具调用",
          "复用缓存的提示词开头，并对并发请求做批处理",
          "自动分配内存和上下文，也可设置上限",
          "SSD 缓存默认最多 32 GiB，重启后仅在指定时保留",
          "支持图像输入、JSON Schema 输出和 LoRA 适配器"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用示例",
        "items": [
          "**在自己的 Mac 上用编程代理。** 启动服务器后，在项目中运行 `splash claude` 或 `splash opencode`。",
          "**调用 API。** 用已启动的模型名向 `http://127.0.0.1:8000/v1/chat/completions` 发送 POST。",
          "**只用本地文件。** 将 `--model-dir` 和 `--draft-model` 指向磁盘文件夹，无需联系 Hub。",
          "**自带 LoRA。** 用 `--lora DIR` 应用 PEFT 适配器，基础权重不变。"
        ]
      },
      "models": {
        "id": "models",
        "title": "支持的模型",
        "content": "Splash 为以下系列自动匹配 DFlash 2 草稿模型，支持 GGUF 或 MLX 文件，并非任意模型都能加载：\n\nQwen4-35B-A3B · Qwen3.8-Flash-Next · Muse-Glimmer-1.5-30B · Mistral-5-Nano · Inkling-2-Mini · Qwen3.8-27B · Qwen3.6-35B-A3B · Qwen3.5-122B-A10B · Flint"
      },
      "speed": {
        "id": "speed",
        "title": "速度数据",
        "content": "以下是开发方在 README 中的自测数据，单位为每秒生成的 token 数，结果因 Mac、模型和提示词而异。",
        "columns": [
          "模型与 Mac",
          "llama.cpp / llama.cpp 加 MTP / Splash"
        ],
        "rows": [
          {
            "模型与 Mac": "Qwen3.8-27B, M5 Pro",
            "llama.cpp / llama.cpp 加 MTP / Splash": "16 / 27 / 74"
          },
          {
            "模型与 Mac": "Qwen3.8-27B, M3 Max",
            "llama.cpp / llama.cpp 加 MTP / Splash": "17 / 20 / 92"
          },
          {
            "模型与 Mac": "Qwen3.6-35B-A3B, M5 Pro",
            "llama.cpp / llama.cpp 加 MTP / Splash": "69 / – / 175"
          },
          {
            "模型与 Mac": "Qwen3.6-35B-A3B, M3 Max",
            "llama.cpp / llama.cpp 加 MTP / Splash": "66 / – / 209"
          }
        ],
        "note": "推测解码对不同类型提示词的帮助程度不同。"
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私与网络",
        "content": "推理在 Mac 上进行。服务器默认只监听本机（`127.0.0.1`）且没有密码，开放到网络前请设置 `--api-key`。模型从 Hugging Face 下载。Inco 公布的隐私政策针对其网站和云平台，我们没有找到专门针对 Splash 应用的说明。 自 1.9.3 起 SSD 缓存已加密。"
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "适合谁使用 Splash",
        "items": [
          "拥有内存充足的 M3 及以上 Mac",
          "觉得当前引擎下编程智能体很慢",
          "所用模型在支持列表中"
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "需要先了解的限制",
        "items": [
          "不支持 Intel Mac、M1、M2、Windows 和 Linux",
          "不支持列表之外的模型",
          "项目较新：2026 年 9 月首次发布",
          "速度数据来自开发方"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "items": [
          "**在 16 GB 上用大量化。** 文档称 Qwen4-35B-A3B 的 Q4_K_M 仅能常驻 13% 的专家权重，请用 Q2_K_XL。",
          "**编程代理上下文太小。** 开发方发现 64K 时 Claude Code 反复压缩，大约需要 100K token。",
          "**同时开着大型应用。** 拿不到内存的请求会等待甚至失败，请关闭它们或加 `--language-only`。",
          "**无密钥开放到网络。** 请先设置 `--api-key`。",
          "**磁盘空间不足。** 少于约 22 GiB 时上下文上限会降低。"
        ]
      },
      "vsAlternatives": {
        "id": "alternatives",
        "title": "与其他引擎比较",
        "columns": [
          "引擎",
          "运行平台",
          "适合情况"
        ],
        "rows": [
          {
            "引擎": "[oMLX](/zh/power-local-llm/omlx-review)",
            "运行平台": "Apple Silicon",
            "适合情况": "希望长上下文在重启后仍被缓存"
          },
          {
            "引擎": "[llama.cpp](/zh/power-local-llm/llama-cpp-explained)",
            "运行平台": "Mac · Win · Linux",
            "适合情况": "想在几乎任何电脑上运行几乎任何 GGUF 模型"
          },
          {
            "引擎": "[Strata](/zh/power-local-llm/strata-review)",
            "运行平台": "Mac · Win · Linux",
            "适合情况": "MoE 模型超出显存"
          },
          {
            "引擎": "[Basalt](/zh/power-local-llm/basalt-review)",
            "运行平台": "Nvidia Blackwell",
            "适合情况": "拥有 Nvidia Blackwell 显卡"
          }
        ],
        "note": "[8 个本地 AI 推理引擎对比](/zh/local-llms/local-ai-engines-compared)"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Splash 能在 16 GB 的 Mac 上运行吗？",
            "a": "可以，使用较小的量化文件：项目在 16 GB M4 Mac mini 上测得 Qwen4-35B-A3B Q2_K_XL 每秒 31 至 42 个 token。"
          },
          {
            "q": "Splash 免费吗？",
            "a": "是的，以 Apache-2.0 许可证开源。"
          },
          {
            "q": "M1 或 M2 的 Mac 能用吗？",
            "a": "不能。需要 M3 及以上和 macOS 26.4 及以上。"
          },
          {
            "q": "Splash 支持 Claude Code 吗？",
            "a": "支持，项目文档提供 `splash claude`，让 Claude Code 连接正在运行的 Splash 服务器。"
          }
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "links": [
          {
            "url": "https://github.com/incoai/splash",
            "title": "Splash on GitHub",
            "description": "源代码、README 和许可证。"
          },
          {
            "url": "https://github.com/incoai/splash/releases",
            "title": "Splash releases",
            "description": "版本号与发布日期。"
          },
          {
            "url": "https://github.com/incoai/splash/blob/main/docs/server.md",
            "title": "Splash server documentation",
            "description": "本地服务器及其 API 的设置方法。"
          },
          {
            "url": "https://inco.ai/blog/splash/",
            "title": "Inco: Splash launch post",
            "description": "开发方的发布公告,含其自行给出的速度数据。"
          },
          {
            "url": "https://inco.ai/legal/privacy/versions/20261207/",
            "title": "Inco privacy policy",
            "description": "隐私政策的适用范围:网站与云服务。"
          },
          {
            "url": "https://github.com/incoai/splash/releases/tag/1.9.3",
            "title": "Splash 1.9.3 版本",
            "description": "版本、日期与改动。"
          },
          {
            "url": "https://github.com/incoai/splash/blob/main/docs/performance.md",
            "title": "性能说明",
            "description": "测试数据与内存档位。"
          }
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[8 个本地 AI 推理引擎对比](/zh/local-llms/local-ai-engines-compared)",
          "[另一款新引擎评测](/zh/power-local-llm/basalt-review)",
          "[本地大模型需要多少显存](/zh/local-llms/how-much-vram-local-llm)"
        ]
      }
    },
    "twitterDescription": "Splash 评测：Inco 的免费 Mac 推理引擎，开发方在 16 GB 的 M4 Mac mini 上运行 Qwen4-35B。本文介绍安装、连接编程代理、硬件要求与支持的模型。",
    "quickAnswerTop": {
      "zh": {
        "question": "为什么值得试 Splash？",
        "answer": "它让内存不大的 Mac 也能运行大模型和编程代理：开发方称 Qwen4-35B-A3B 在 16 GB M4 Mac mini 上为每秒 31 至 42 个 token。",
        "bullets": [
          "一条命令接入 Claude Code、OpenCode 或 Codex",
          "兼容 OpenAI 和 Anthropic 的本地 API",
          "免费的 Mac 应用和命令行工具（Apache-2.0）"
        ],
        "updatedDate": "2027-01"
      }
    }
  },
  "pt": {
    "designSkin": "hub",
    "theme": "Overview & Reference",
    "publishDate": "2026-12-19",
    "dateModified": "2026-12-19",
    "heroImage": "/images/splash-review-hero-pt.webp",
    "title": "Splash Review: um modelo de 35B em um Mac de 16 GB",
    "seoTitle": "Splash Review: um modelo de 35B em um Mac de 16 GB",
    "intro": "O Splash é um motor de inferência gratuito e de código aberto da Inco AI para Apple Silicon. O destaque: o projeto informa que o modelo Qwen4 de 35 bilhões de parâmetros roda em um Mac de 16 GB lendo parte dele do SSD. Versão atual: 1.9.3 (28 de dezembro de 2026).",
    "metaDescription": "Splash Review: motor grátis para Mac da Inco, com o qual a empresa roda o Qwen4-35B num M4 de 16 GB. Instalação, agentes de código e modelos compatíveis.",
    "readTime": "7 min de leitura",
    "leadAnswerBlock": "**O Splash roda um modelo de 35B em um Mac de 16 GB: as [medições do projeto](https://github.com/incoai/splash/blob/main/docs/performance.md) mostram o Qwen4-35B-A3B (Q2_K_XL) a 31–42 tokens por segundo em um Mac mini M4 de 16 GB, com parte do modelo lida do SSD.** É gratuito, com licença Apache-2.0, e exige chip M3 ou mais novo.",
    "toc": [
      {
        "label": "Resposta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "O que é o Splash",
        "anchor": "what-is"
      },
      {
        "label": "Download e instalação",
        "anchor": "download-links"
      },
      {
        "label": "Requisitos",
        "anchor": "requirements"
      },
      {
        "label": "Primeiros passos",
        "anchor": "getting-started"
      },
      {
        "label": "Principais recursos",
        "anchor": "features"
      },
      {
        "label": "Exemplos de uso",
        "anchor": "usage-examples"
      },
      {
        "label": "Modelos aceitos",
        "anchor": "models"
      },
      {
        "label": "Números de velocidade",
        "anchor": "speed"
      },
      {
        "label": "Privacidade e rede",
        "anchor": "privacy"
      },
      {
        "label": "Para quem é o Splash",
        "anchor": "who-should-use"
      },
      {
        "label": "Limites importantes",
        "anchor": "limits"
      },
      {
        "label": "Erros comuns",
        "anchor": "common-mistakes"
      },
      {
        "label": "Comparação com alternativas",
        "anchor": "alternatives"
      },
      {
        "label": "Perguntas frequentes",
        "anchor": "faq"
      },
      {
        "label": "Fontes",
        "anchor": "sources"
      },
      {
        "label": "Leia também",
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
            "text": "O Splash roda um modelo de 35B em um Mac de 16 GB: as medições do projeto mostram o Qwen4-35B-A3B (Q2_K_XL) a 31–42 tokens por segundo em um Mac mini M4 de 16 GB, com parte do modelo lida do SSD."
          },
          {
            "type": "plain-terms",
            "text": "É um turbo para certos modelos em Macs recentes, não uma ferramenta para qualquer modelo."
          }
        ],
        "items": [
          "Modelo 35B num Mac de 16 GB (medição da empresa: 31–42 tok/s)",
          "Gratuito, licença Apache-2.0",
          "M3 ou mais novo e macOS 26.4 ou superior",
          "App de Mac e linha de comando",
          "API local compatível com OpenAI e Anthropic",
          "Apenas famílias de modelos específicas"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "A PromptQuorum não testou o Splash na prática. Esta análise se baseia no repositório, na documentação e nas notas de versão; os números de velocidade são da empresa."
          }
        ]
      },
      "overview": {
        "id": "what-is",
        "title": "O que é o Splash",
        "content": "O [Splash](https://github.com/incoai/splash) é construído em torno do modelo em vez de tentar rodar tudo. Cada modelo aceito é combinado com um modelo rascunho treinado (DFlash 2) e com código Metal próprio. O rascunho propõe vários tokens e o modelo grande confere de uma vez. A Inco AI também vende um serviço em nuvem; o Splash é a parte que roda no seu Mac."
      },
      "getIt": {
        "id": "download-links",
        "title": "Download e instalação",
        "columns": [
          "Sistema",
          "Download"
        ],
        "rows": [
          {
            "Sistema": "App de Mac",
            "Download": "[Splash.dmg](https://github.com/incoai/splash/releases/latest/download/Splash.dmg)"
          },
          {
            "Sistema": "Linha de comando (Homebrew)",
            "Download": "`brew install incoai/tap/splash`"
          },
          {
            "Sistema": "Todas as versões",
            "Download": "[GitHub Releases](https://github.com/incoai/splash/releases)"
          }
        ],
        "note": "Grátis. Não há versão para Windows ou Linux. Versão 1.9.3, lançada em 28 de dezembro de 2026."
      },
      "requirements": {
        "id": "requirements",
        "title": "Requisitos",
        "columns": [
          "Item",
          "Necessário"
        ],
        "rows": [
          {
            "Item": "Chip",
            "Necessário": "Apple M3+"
          },
          {
            "Item": "Sistema operacional",
            "Necessário": "macOS 26.4+"
          },
          {
            "Item": "Mac de 16 GB",
            "Necessário": "Qwen4-35B-A3B Q2_K_XL e outras quantizações pequenas"
          },
          {
            "Item": "Mac de 24 GB",
            "Necessário": "Quantizações maiores, ex.: Q4_K_M"
          },
          {
            "Item": "Disco livre para o contexto completo",
            "Necessário": "Cerca de 22 GiB (Qwen4-35B-A3B)"
          }
        ]
      },
      "gettingStarted": {
        "id": "getting-started",
        "title": "Primeiros passos",
        "note": "Na primeira vez é preciso internet para baixar. Depois, dá para iniciar com `--offline`.",
        "numberedItems": [
          "Baixe o [Splash.dmg](https://github.com/incoai/splash/releases/latest/download/Splash.dmg), abra e arraste o Splash para Aplicativos; ou rode `brew install incoai/tap/splash`.",
          "Inicie um modelo (o draft é baixado junto): `splash serve --model unsloth/Qwen4-35B-A3B-GGUF:UD-Q4_K_M` (em 16 GB, `UD-Q2_K_XL`).",
          "Espere aparecer `Ready` e deixe o terminal aberto.",
          "Abra o chat integrado em `http://127.0.0.1:8000`.",
          "Ou conecte um agente em outro terminal: `splash opencode` / `splash claude` / `splash codex` / `splash hermes` / `splash pi`."
        ]
      },
      "features": {
        "id": "features",
        "title": "Principais recursos",
        "items": [
          "Endpoints Chat, Responses, Completions e Anthropic Messages com streaming e ferramentas",
          "Reaproveita o início de prompts em cache e agrupa requisições simultâneas",
          "Dimensiona memória e contexto automaticamente; limites ajustáveis",
          "Cache em SSD de até 32 GiB por padrão, mantido após reiniciar só se você pedir",
          "Entrada de imagens, saída JSON Schema e adaptadores LoRA"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemplos de uso",
        "items": [
          "**Agente de código no seu Mac.** Inicie o servidor e rode `splash claude` ou `splash opencode` no projeto.",
          "**Chamada de API.** Envie um POST para `http://127.0.0.1:8000/v1/chat/completions` com o modelo iniciado.",
          "**Somente arquivos locais.** Aponte `--model-dir` e `--draft-model` para pastas no disco; o Splash não contata o Hub.",
          "**Seu LoRA.** Use `--lora DIR` para aplicar um adaptador PEFT sem alterar os pesos base."
        ]
      },
      "models": {
        "id": "models",
        "title": "Modelos aceitos",
        "content": "O Splash escolhe um draft DFlash 2 para estas famílias, em arquivos GGUF ou MLX. Não carrega qualquer modelo:\n\nQwen4-35B-A3B · Qwen3.8-Flash-Next · Muse-Glimmer-1.5-30B · Mistral-5-Nano · Inkling-2-Mini · Qwen3.8-27B · Qwen3.6-35B-A3B · Qwen3.5-122B-A10B · Flint"
      },
      "speed": {
        "id": "speed",
        "title": "Números de velocidade",
        "content": "São medições da própria empresa no README, em tokens gerados por segundo. Variam com o Mac, o modelo e o prompt.",
        "columns": [
          "Modelo e Mac",
          "llama.cpp / llama.cpp com MTP / Splash"
        ],
        "rows": [
          {
            "Modelo e Mac": "Qwen3.8-27B, M5 Pro",
            "llama.cpp / llama.cpp com MTP / Splash": "16 / 27 / 74"
          },
          {
            "Modelo e Mac": "Qwen3.8-27B, M3 Max",
            "llama.cpp / llama.cpp com MTP / Splash": "17 / 20 / 92"
          },
          {
            "Modelo e Mac": "Qwen3.6-35B-A3B, M5 Pro",
            "llama.cpp / llama.cpp com MTP / Splash": "69 / – / 175"
          },
          {
            "Modelo e Mac": "Qwen3.6-35B-A3B, M3 Max",
            "llama.cpp / llama.cpp com MTP / Splash": "66 / – / 209"
          }
        ],
        "note": "A decodificação especulativa não ajuda todos os tipos de prompt na mesma medida."
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e rede",
        "content": "A inferência acontece no Mac. O servidor escuta apenas no seu computador (`127.0.0.1`) e não tem senha por padrão: use `--api-key` antes de abri-lo na rede. Os modelos vêm do Hugging Face. A política de privacidade da Inco descreve o site e a plataforma em nuvem; não encontramos uma declaração própria para o app Splash. Desde a 1.9.3 o cache em SSD é criptografado."
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quem é o Splash",
        "items": [
          "Você tem um Mac M3 ou mais novo com bastante memória",
          "Agentes de código estão lentos no motor atual",
          "Seu modelo está na lista"
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "Limites importantes",
        "items": [
          "Sem Mac Intel, M1, M2, Windows ou Linux",
          "Outros modelos não são aceitos",
          "Projeto jovem: publicado pela primeira vez em setembro de 2026",
          "Os números de velocidade são do criador"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "items": [
          "**Quantização grande em 16 GB.** Segundo a documentação, o Q4_K_M do Qwen4-35B-A3B mantém só 13% dos especialistas; use o Q2_K_XL.",
          "**Pouco contexto para agentes.** Com 64K, a empresa viu o Claude Code compactar sem parar; são necessários cerca de 100K tokens.",
          "**Programas pesados abertos.** Um pedido sem memória espera e pode falhar; feche-os ou use `--language-only`.",
          "**Abrir na rede sem chave.** Adicione `--api-key` antes.",
          "**Pouco disco livre.** Com menos de uns 22 GiB o limite de contexto cai."
        ]
      },
      "vsAlternatives": {
        "id": "alternatives",
        "title": "Comparação com alternativas",
        "columns": [
          "Motor",
          "Roda em",
          "Escolha quando"
        ],
        "rows": [
          {
            "Motor": "[oMLX](/pt/power-local-llm/omlx-review)",
            "Roda em": "Apple Silicon",
            "Escolha quando": "Você quer manter contextos longos de agentes após reiniciar"
          },
          {
            "Motor": "[llama.cpp](/pt/power-local-llm/llama-cpp-explained)",
            "Roda em": "Mac · Win · Linux",
            "Escolha quando": "Quase qualquer modelo GGUF em quase qualquer computador"
          },
          {
            "Motor": "[Strata](/pt/power-local-llm/strata-review)",
            "Roda em": "Mac · Win · Linux",
            "Escolha quando": "Seu modelo MoE é maior que a memória de vídeo"
          },
          {
            "Motor": "[Basalt](/pt/power-local-llm/basalt-review)",
            "Roda em": "Nvidia Blackwell",
            "Escolha quando": "Você tem uma placa Nvidia Blackwell"
          }
        ],
        "note": "[Os oito motores de inferência de IA local comparados](/pt/local-llms/local-ai-engines-compared)"
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Splash roda num Mac de 16 GB?",
            "a": "Sim, com arquivos quantizados pequenos: o projeto mediu o Qwen4-35B-A3B Q2_K_XL a 31–42 tokens por segundo em um Mac mini M4 de 16 GB."
          },
          {
            "q": "O Splash é gratuito?",
            "a": "Sim, é de código aberto sob Apache-2.0."
          },
          {
            "q": "O Splash roda em Mac M1 ou M2?",
            "a": "Não. Exige M3 ou mais novo e macOS 26.4 ou superior."
          },
          {
            "q": "O Splash funciona com o Claude Code?",
            "a": "Sim, o projeto documenta `splash claude` para usar o Claude Code com um servidor Splash em execução."
          }
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "links": [
          {
            "url": "https://github.com/incoai/splash",
            "title": "Splash on GitHub",
            "description": "Código-fonte, README e licença."
          },
          {
            "url": "https://github.com/incoai/splash/releases",
            "title": "Splash releases",
            "description": "Números de versão e datas de lançamento."
          },
          {
            "url": "https://github.com/incoai/splash/blob/main/docs/server.md",
            "title": "Splash server documentation",
            "description": "Como configurar o servidor local e sua API."
          },
          {
            "url": "https://inco.ai/blog/splash/",
            "title": "Inco: Splash launch post",
            "description": "Anúncio do fabricante, com os números de velocidade dele."
          },
          {
            "url": "https://inco.ai/legal/privacy/versions/20261207/",
            "title": "Inco privacy policy",
            "description": "O que a política cobre: site e serviços em nuvem."
          },
          {
            "url": "https://github.com/incoai/splash/releases/tag/1.9.3",
            "title": "Versão 1.9.3",
            "description": "Versão, data e mudanças."
          },
          {
            "url": "https://github.com/incoai/splash/blob/main/docs/performance.md",
            "title": "Notas de desempenho",
            "description": "Medições e faixas de memória."
          }
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leia também",
        "items": [
          "[Os oito motores de inferência de IA local comparados](/pt/local-llms/local-ai-engines-compared)",
          "[A outra análise de motor nova](/pt/power-local-llm/basalt-review)",
          "[Quanta VRAM um LLM local precisa](/pt/local-llms/how-much-vram-local-llm)"
        ]
      }
    },
    "twitterDescription": "Splash Review: motor grátis para Mac da Inco, com o qual a empresa roda o Qwen4-35B num M4 de 16 GB. Instalação, agentes de código e modelos compatíveis.",
    "quickAnswerTop": {
      "pt": {
        "question": "Por que testar o Splash?",
        "answer": "Um Mac com pouca memória consegue rodar um modelo grande e agentes de código: a empresa informa 31 a 42 tokens por segundo com o Qwen4-35B-A3B em um Mac mini M4 de 16 GB.",
        "bullets": [
          "Um comando conecta Claude Code, OpenCode ou Codex",
          "API local compatível com OpenAI e Anthropic",
          "App para Mac e linha de comando grátis (Apache-2.0)"
        ],
        "updatedDate": "2027-01"
      }
    }
  },
  "ar": {
    "designSkin": "hub",
    "theme": "Overview & Reference",
    "publishDate": "2026-12-19",
    "dateModified": "2026-12-19",
    "heroImage": "/images/splash-review-hero-ar.webp",
    "title": "مراجعة Splash: نموذج 35B على Mac بذاكرة 16 جيجابايت",
    "seoTitle": "مراجعة Splash: نموذج 35B على Mac بذاكرة 16 جيجابايت",
    "intro": "Splash محرك استدلال مجاني ومفتوح المصدر من Inco AI لأجهزة Apple Silicon. أبرز ميزاته أن المشروع يفيد بأن نموذج Qwen4 ذا 35 مليار معامل يعمل على Mac بذاكرة 16 جيجابايت بقراءة جزء منه من القرص SSD. الإصدار الحالي 1.9.3 (28 ديسمبر 2026).",
    "metaDescription": "مراجعة Splash: محرك Inco المجاني لأجهزة Mac، ويشغّل مطوّروه Qwen4-35B على Mac mini M4 بذاكرة 16 جيجابايت. التثبيت ووكلاء البرمجة والنماذج.",
    "readTime": "7 دقائق قراءة",
    "leadAnswerBlock": "**يشغّل Splash نموذج 35B على Mac بذاكرة 16 جيجابايت: تُظهر [قياسات المشروع](https://github.com/incoai/splash/blob/main/docs/performance.md) أن Qwen4-35B-A3B (Q2_K_XL) يحقق 31 إلى 42 رمزًا في الثانية على Mac mini M4 بذاكرة 16 جيجابايت مع قراءة جزء من النموذج من القرص SSD.** وهو مجاني بترخيص Apache-2.0 ويتطلب شريحة M3 أو أحدث.",
    "toc": [
      {
        "label": "إجابة سريعة",
        "anchor": "quick-answer"
      },
      {
        "label": "ما هو Splash",
        "anchor": "what-is"
      },
      {
        "label": "التنزيل والتثبيت",
        "anchor": "download-links"
      },
      {
        "label": "المتطلبات",
        "anchor": "requirements"
      },
      {
        "label": "خطوات البدء",
        "anchor": "getting-started"
      },
      {
        "label": "الميزات الرئيسية",
        "anchor": "features"
      },
      {
        "label": "أمثلة على الاستخدام",
        "anchor": "usage-examples"
      },
      {
        "label": "النماذج المدعومة",
        "anchor": "models"
      },
      {
        "label": "أرقام السرعة",
        "anchor": "speed"
      },
      {
        "label": "الخصوصية والشبكة",
        "anchor": "privacy"
      },
      {
        "label": "لمن يناسب Splash",
        "anchor": "who-should-use"
      },
      {
        "label": "قيود ينبغي معرفتها",
        "anchor": "limits"
      },
      {
        "label": "أخطاء شائعة",
        "anchor": "common-mistakes"
      },
      {
        "label": "مقارنة مع البدائل",
        "anchor": "alternatives"
      },
      {
        "label": "الأسئلة الشائعة",
        "anchor": "faq"
      },
      {
        "label": "المصادر",
        "anchor": "sources"
      },
      {
        "label": "اقرأ أيضًا",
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
            "text": "يشغّل Splash نموذج 35B على Mac بذاكرة 16 جيجابايت: تُظهر قياسات المشروع أن Qwen4-35B-A3B (Q2_K_XL) يحقق 31 إلى 42 رمزًا في الثانية على Mac mini M4 بذاكرة 16 جيجابايت مع قراءة جزء من النموذج من القرص SSD."
          },
          {
            "type": "plain-terms",
            "text": "هو مسرّع لنماذج معينة على أجهزة Mac الحديثة، وليس أداة لكل النماذج."
          }
        ],
        "items": [
          "نموذج 35B على Mac بذاكرة 16 جيجابايت (قياس المطوّر: 31 إلى 42 رمزًا/ثانية)",
          "مجاني بترخيص Apache-2.0",
          "M3 أو أحدث وmacOS 26.4 أو أحدث",
          "تطبيق Mac وسطر أوامر",
          "واجهة محلية متوافقة مع OpenAI وAnthropic",
          "عائلات نماذج محددة فقط"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "لم تختبر PromptQuorum محرك Splash عمليًا. تستند هذه المراجعة إلى المستودع والوثائق وملاحظات الإصدار، وأرقام السرعة من المطوّر."
          }
        ]
      },
      "overview": {
        "id": "what-is",
        "title": "ما هو Splash",
        "content": "بُني [Splash](https://github.com/incoai/splash) حول النموذج لا لتشغيل كل شيء. يقترن كل نموذج مدعوم بنموذج مسودة مدرَّب (DFlash 2) وبشيفرة Metal خاصة به. تقترح المسودة عدة رموز ويتحقق النموذج الكبير منها دفعة واحدة. تبيع Inco AI أيضًا خدمة سحابية، أما Splash فهو الجزء الذي يعمل على جهازك."
      },
      "getIt": {
        "id": "download-links",
        "title": "التنزيل والتثبيت",
        "columns": [
          "النظام",
          "التنزيل"
        ],
        "rows": [
          {
            "النظام": "تطبيق Mac",
            "التنزيل": "[Splash.dmg](https://github.com/incoai/splash/releases/latest/download/Splash.dmg)"
          },
          {
            "النظام": "سطر الأوامر (Homebrew)",
            "التنزيل": "`brew install incoai/tap/splash`"
          },
          {
            "النظام": "كل الإصدارات",
            "التنزيل": "[GitHub Releases](https://github.com/incoai/splash/releases)"
          }
        ],
        "note": "مجاني. لا توجد نسخة لـ Windows أو Linux. الإصدار 1.9.3 صدر في 28 ديسمبر 2026."
      },
      "requirements": {
        "id": "requirements",
        "title": "المتطلبات",
        "columns": [
          "البند",
          "المطلوب"
        ],
        "rows": [
          {
            "البند": "المعالج",
            "المطلوب": "Apple M3+"
          },
          {
            "البند": "نظام التشغيل",
            "المطلوب": "macOS 26.4+"
          },
          {
            "البند": "Mac بذاكرة 16 جيجابايت",
            "المطلوب": "Qwen4-35B-A3B Q2_K_XL وملفات مكمّمة صغيرة"
          },
          {
            "البند": "Mac بذاكرة 24 جيجابايت",
            "المطلوب": "تكميم أكبر مثل Q4_K_M"
          },
          {
            "البند": "مساحة قرص للسياق الكامل",
            "المطلوب": "نحو 22 GiB (Qwen4-35B-A3B)"
          }
        ]
      },
      "gettingStarted": {
        "id": "getting-started",
        "title": "خطوات البدء",
        "note": "يحتاج التشغيل الأول إلى الإنترنت للتنزيل، ثم يمكن استخدام `--offline`.",
        "numberedItems": [
          "نزّل [Splash.dmg](https://github.com/incoai/splash/releases/latest/download/Splash.dmg) وافتحه واسحب Splash إلى التطبيقات، أو نفّذ `brew install incoai/tap/splash`.",
          "شغّل نموذجًا (ينزَّل نموذج المسودة معه): `splash serve --model unsloth/Qwen4-35B-A3B-GGUF:UD-Q4_K_M` (مع 16 جيجابايت استخدم `UD-Q2_K_XL`).",
          "انتظر ظهور `Ready` واترك الطرفية مفتوحة.",
          "افتح صفحة المحادثة على `http://127.0.0.1:8000`.",
          "أو اربط وكيل برمجة من طرفية ثانية: `splash opencode` / `splash claude` / `splash codex` / `splash hermes` / `splash pi`."
        ]
      },
      "features": {
        "id": "features",
        "title": "الميزات الرئيسية",
        "items": [
          "نقاط Chat وResponses وCompletions وAnthropic Messages مع البث واستدعاء الأدوات",
          "يعيد استخدام بدايات الموجّهات المخزنة ويجمّع الطلبات المتزامنة",
          "يضبط الذاكرة والسياق تلقائيًا ويمكن تحديد سقف",
          "ذاكرة SSD مؤقتة حتى 32 GiB افتراضيًا، ولا تبقى بعد إعادة التشغيل إلا بطلبك",
          "إدخال الصور ومخرجات JSON Schema ومحولات LoRA"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "أمثلة على الاستخدام",
        "items": [
          "**وكيل برمجة على جهازك.** شغّل الخادم ثم نفّذ `splash claude` أو `splash opencode` في مشروعك.",
          "**طلب عبر الواجهة.** أرسل POST إلى `http://127.0.0.1:8000/v1/chat/completions` باسم النموذج المشغّل.",
          "**ملفات محلية فقط.** وجّه `--model-dir` و`--draft-model` إلى مجلدات على القرص دون الاتصال بـ Hub.",
          "**محوّل LoRA خاص.** استخدم `--lora DIR` لتطبيق محوّل PEFT دون تغيير الأوزان الأساسية."
        ]
      },
      "models": {
        "id": "models",
        "title": "النماذج المدعومة",
        "content": "يختار Splash نموذج مسودة DFlash 2 لهذه العائلات بملفات GGUF أو MLX، ولا يحمّل أي نموذج تشاء:\n\nQwen4-35B-A3B · Qwen3.8-Flash-Next · Muse-Glimmer-1.5-30B · Mistral-5-Nano · Inkling-2-Mini · Qwen3.8-27B · Qwen3.6-35B-A3B · Qwen3.5-122B-A10B · Flint"
      },
      "speed": {
        "id": "speed",
        "title": "أرقام السرعة",
        "content": "هذه قياسات المطوّر نفسه في ملف README بعدد الرموز المولّدة في الثانية، وتتغير بحسب الجهاز والنموذج والموجّه.",
        "columns": [
          "النموذج والجهاز",
          "llama.cpp / مع MTP / Splash"
        ],
        "rows": [
          {
            "النموذج والجهاز": "Qwen3.8-27B, M5 Pro",
            "llama.cpp / مع MTP / Splash": "16 / 27 / 74"
          },
          {
            "النموذج والجهاز": "Qwen3.8-27B, M3 Max",
            "llama.cpp / مع MTP / Splash": "17 / 20 / 92"
          },
          {
            "النموذج والجهاز": "Qwen3.6-35B-A3B, M5 Pro",
            "llama.cpp / مع MTP / Splash": "69 / – / 175"
          },
          {
            "النموذج والجهاز": "Qwen3.6-35B-A3B, M3 Max",
            "llama.cpp / مع MTP / Splash": "66 / – / 209"
          }
        ],
        "note": "لا يفيد فك الترميز التخميني كل أنواع الموجّهات بالقدر نفسه."
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية والشبكة",
        "content": "يجري الاستدلال على الجهاز. يستمع الخادم افتراضيًا على جهازك فقط (`127.0.0.1`) وبلا كلمة مرور، فأضف `--api-key` قبل فتحه على الشبكة. تُنزّل النماذج من Hugging Face. تصف سياسة خصوصية Inco موقعها ومنصتها السحابية، ولم نجد بيانًا خاصًا بتطبيق Splash. ومنذ 1.9.3 أصبحت ذاكرة التخزين المؤقت على SSD مشفّرة."
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "لمن يناسب Splash",
        "items": [
          "لديك Mac بمعالج M3 أو أحدث وذاكرة وفيرة",
          "وكلاء البرمجة بطيئون على محركك الحالي",
          "نموذجك ضمن القائمة"
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "قيود ينبغي معرفتها",
        "items": [
          "لا يدعم أجهزة Intel أو M1 أو M2 أو Windows أو Linux",
          "النماذج الأخرى غير مدعومة",
          "مشروع حديث نُشر أول مرة في سبتمبر 2026",
          "أرقام السرعة من المطوّر"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "items": [
          "**تكميم كبير على 16 جيجابايت.** تذكر الوثائق أن Q4_K_M من Qwen4-35B-A3B يُبقي 13% فقط من الخبراء في الذاكرة؛ استخدم Q2_K_XL.",
          "**سياق صغير لوكلاء البرمجة.** رأى المطوّر أن Claude Code يضغط السياق مرارًا عند 64K؛ المطلوب نحو 100K رمز.",
          "**برامج ثقيلة مفتوحة.** الطلب الذي لا يجد ذاكرة ينتظر وقد يفشل؛ أغلقها أو أضف `--language-only`.",
          "**فتحه على الشبكة بلا مفتاح.** أضف `--api-key` أولًا.",
          "**قلة المساحة على القرص.** دون نحو 22 GiB ينخفض حد السياق."
        ]
      },
      "vsAlternatives": {
        "id": "alternatives",
        "title": "مقارنة مع البدائل",
        "columns": [
          "المحرك",
          "يعمل على",
          "اختره عندما"
        ],
        "rows": [
          {
            "المحرك": "[oMLX](/ar/power-local-llm/omlx-review)",
            "يعمل على": "Apple Silicon",
            "اختره عندما": "تريد الاحتفاظ بسياقات الوكلاء الطويلة بعد إعادة التشغيل"
          },
          {
            "المحرك": "[llama.cpp](/ar/power-local-llm/llama-cpp-explained)",
            "يعمل على": "Mac · Win · Linux",
            "اختره عندما": "تريد تشغيل أي نموذج GGUF تقريبًا على أي جهاز تقريبًا"
          },
          {
            "المحرك": "[Strata](/ar/power-local-llm/strata-review)",
            "يعمل على": "Mac · Win · Linux",
            "اختره عندما": "نموذج MoE أكبر من ذاكرة الرسوميات"
          },
          {
            "المحرك": "[Basalt](/ar/power-local-llm/basalt-review)",
            "يعمل على": "Nvidia Blackwell",
            "اختره عندما": "لديك بطاقة Nvidia Blackwell"
          }
        ],
        "note": "[مقارنة محركات استدلال الذكاء الاصطناعي المحلي الثمانية](/ar/local-llms/local-ai-engines-compared)"
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل يعمل Splash على Mac بذاكرة 16 جيجابايت؟",
            "a": "نعم بملفات مكمّمة صغيرة: قاس المشروع 31 إلى 42 رمزًا في الثانية مع Qwen4-35B-A3B Q2_K_XL على Mac mini M4 بذاكرة 16 جيجابايت."
          },
          {
            "q": "هل Splash مجاني؟",
            "a": "نعم، مفتوح المصدر بترخيص Apache-2.0."
          },
          {
            "q": "هل يعمل على Mac بمعالج M1 أو M2؟",
            "a": "لا. يتطلب M3 أو أحدث وmacOS 26.4 أو أحدث."
          },
          {
            "q": "هل يعمل مع Claude Code؟",
            "a": "نعم، يوثّق المشروع الأمر `splash claude` لاستخدام Claude Code مع خادم Splash يعمل."
          }
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "links": [
          {
            "url": "https://github.com/incoai/splash",
            "title": "Splash on GitHub",
            "description": "الشيفرة المصدرية وملف README والترخيص."
          },
          {
            "url": "https://github.com/incoai/splash/releases",
            "title": "Splash releases",
            "description": "أرقام الإصدارات وتواريخ نشرها."
          },
          {
            "url": "https://github.com/incoai/splash/blob/main/docs/server.md",
            "title": "Splash server documentation",
            "description": "طريقة إعداد الخادم المحلي وواجهته البرمجية."
          },
          {
            "url": "https://inco.ai/blog/splash/",
            "title": "Inco: Splash launch post",
            "description": "إعلان الشركة المطوّرة، بما فيه أرقام السرعة الخاصة بها."
          },
          {
            "url": "https://inco.ai/legal/privacy/versions/20261207/",
            "title": "Inco privacy policy",
            "description": "ما تشمله السياسة: الموقع والخدمات السحابية."
          },
          {
            "url": "https://github.com/incoai/splash/releases/tag/1.9.3",
            "title": "الإصدار 1.9.3",
            "description": "رقم الإصدار وتاريخه والتغييرات."
          },
          {
            "url": "https://github.com/incoai/splash/blob/main/docs/performance.md",
            "title": "ملاحظات الأداء",
            "description": "القياسات وفئات الذاكرة."
          }
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "اقرأ أيضًا",
        "items": [
          "[مقارنة محركات استدلال الذكاء الاصطناعي المحلي الثمانية](/ar/local-llms/local-ai-engines-compared)",
          "[مراجعة المحرك الجديد الآخر](/ar/power-local-llm/basalt-review)",
          "[كم من VRAM يحتاج النموذج المحلي](/ar/local-llms/how-much-vram-local-llm)"
        ]
      }
    },
    "twitterDescription": "مراجعة Splash: محرك Inco المجاني لأجهزة Mac، ويشغّل مطوّروه Qwen4-35B على Mac mini M4 بذاكرة 16 جيجابايت. التثبيت ووكلاء البرمجة والنماذج.",
    "quickAnswerTop": {
      "ar": {
        "question": "لماذا تجرّب Splash؟",
        "answer": "لأنه يتيح لجهاز Mac بذاكرة محدودة تشغيل نموذج كبير ووكلاء البرمجة: يفيد المطوّر بأن Qwen4-35B-A3B يحقق 31 إلى 42 رمزًا في الثانية على Mac mini M4 بذاكرة 16 جيجابايت.",
        "bullets": [
          "أمر واحد يربط Claude Code أو OpenCode أو Codex",
          "واجهة محلية متوافقة مع OpenAI وAnthropic",
          "تطبيق Mac وأداة سطر أوامر مجانيان (Apache-2.0)"
        ],
        "updatedDate": "2027-01"
      }
    }
  },
  "ko": {
    "designSkin": "hub",
    "theme": "Overview & Reference",
    "publishDate": "2026-12-19",
    "dateModified": "2026-12-19",
    "heroImage": "/images/splash-review-hero-ko.webp",
    "title": "Splash 리뷰: 16GB Mac에서 35B 모델",
    "seoTitle": "Splash 리뷰: 16GB Mac에서 35B 모델",
    "intro": "Splash는 Inco AI가 만든 Apple Silicon용 무료 오픈 소스 추론 엔진입니다. 강점은 350억 파라미터 Qwen4 모델의 일부를 SSD에서 읽어 16GB Mac에서도 실행한다는 개발사의 보고입니다. 최신 버전은 1.9.3(2026년 12월 28일)입니다.",
    "metaDescription": "Splash 리뷰: Inco의 무료 Mac 추론 엔진으로, 개발사는 16GB M4 Mac mini에서 Qwen4-35B를 실행합니다. 설치, 코딩 에이전트 연결, 지원 모델을 정리했습니다.",
    "readTime": "6분 읽기",
    "leadAnswerBlock": "**Splash는 16GB Mac에서 35B 모델을 실행합니다. [프로젝트의 측정](https://github.com/incoai/splash/blob/main/docs/performance.md)에 따르면 16GB M4 Mac mini에서 Qwen4-35B-A3B(Q2_K_XL)가 초당 31~42토큰을 기록하며, 모델 일부는 SSD에서 읽습니다.** 무료이고 Apache-2.0 라이선스이며 M3 이상의 칩이 필요합니다.",
    "toc": [
      {
        "label": "빠른 답변",
        "anchor": "quick-answer"
      },
      {
        "label": "Splash란",
        "anchor": "what-is"
      },
      {
        "label": "다운로드와 설치",
        "anchor": "download-links"
      },
      {
        "label": "요구 사항",
        "anchor": "requirements"
      },
      {
        "label": "시작하기",
        "anchor": "getting-started"
      },
      {
        "label": "주요 기능",
        "anchor": "features"
      },
      {
        "label": "사용 예",
        "anchor": "usage-examples"
      },
      {
        "label": "지원 모델",
        "anchor": "models"
      },
      {
        "label": "속도 수치",
        "anchor": "speed"
      },
      {
        "label": "개인정보와 네트워크",
        "anchor": "privacy"
      },
      {
        "label": "Splash가 맞는 사람",
        "anchor": "who-should-use"
      },
      {
        "label": "먼저 알아둘 한계",
        "anchor": "limits"
      },
      {
        "label": "흔한 실수",
        "anchor": "common-mistakes"
      },
      {
        "label": "대안 비교",
        "anchor": "alternatives"
      },
      {
        "label": "자주 묻는 질문",
        "anchor": "faq"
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
            "text": "Splash는 16GB Mac에서 35B 모델을 실행합니다. 프로젝트의 측정에 따르면 16GB M4 Mac mini에서 Qwen4-35B-A3B(Q2_K_XL)가 초당 31~42토큰을 기록하며, 모델 일부는 SSD에서 읽습니다."
          },
          {
            "type": "plain-terms",
            "text": "최신 Mac에서 특정 모델을 빠르게 해 주는 도구이며 모든 모델용은 아닙니다."
          }
        ],
        "items": [
          "16GB Mac에서 35B 모델(개발사 측정: 31~42 tok/s)",
          "무료, Apache-2.0 라이선스",
          "M3 이상, macOS 26.4 이상",
          "Mac 앱과 명령줄",
          "OpenAI 및 Anthropic 호환 로컬 API",
          "지원 모델 계열만 가능"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum은 Splash를 직접 테스트하지 않았습니다. 이 리뷰는 저장소, 문서, 릴리스 노트를 바탕으로 하며 속도 수치는 개발사의 것입니다."
          }
        ]
      },
      "overview": {
        "id": "what-is",
        "title": "Splash란",
        "content": "[Splash](https://github.com/incoai/splash)는 모든 모델을 돌리기보다 모델에 맞춰 만들었습니다. 지원 모델마다 학습된 초안 모델(DFlash 2)과 전용 Metal 코드를 짝짓습니다. 초안이 여러 토큰을 제안하면 큰 모델이 한 번에 검증합니다. 개발사 Inco AI는 클라우드 서비스도 판매하며, Splash는 내 Mac에서 실행되는 부분입니다."
      },
      "getIt": {
        "id": "download-links",
        "title": "다운로드와 설치",
        "columns": [
          "시스템",
          "다운로드"
        ],
        "rows": [
          {
            "시스템": "Mac 앱",
            "다운로드": "[Splash.dmg](https://github.com/incoai/splash/releases/latest/download/Splash.dmg)"
          },
          {
            "시스템": "명령줄(Homebrew)",
            "다운로드": "`brew install incoai/tap/splash`"
          },
          {
            "시스템": "모든 버전",
            "다운로드": "[GitHub Releases](https://github.com/incoai/splash/releases)"
          }
        ],
        "note": "무료입니다. Windows와 Linux 버전은 없습니다. 버전 1.9.3, 2026년 12월 28일 공개."
      },
      "requirements": {
        "id": "requirements",
        "title": "요구 사항",
        "columns": [
          "항목",
          "필요한 것"
        ],
        "rows": [
          {
            "항목": "칩",
            "필요한 것": "Apple M3+"
          },
          {
            "항목": "운영체제",
            "필요한 것": "macOS 26.4+"
          },
          {
            "항목": "16GB Mac",
            "필요한 것": "Qwen4-35B-A3B Q2_K_XL 등 작은 양자화"
          },
          {
            "항목": "24GB Mac",
            "필요한 것": "Q4_K_M 등 더 큰 양자화"
          },
          {
            "항목": "전체 컨텍스트용 여유 디스크",
            "필요한 것": "약 22GiB(Qwen4-35B-A3B)"
          }
        ]
      },
      "gettingStarted": {
        "id": "getting-started",
        "title": "시작하기",
        "note": "첫 실행은 다운로드를 위해 인터넷이 필요합니다. 이후에는 `--offline`으로 실행할 수 있습니다.",
        "numberedItems": [
          "[Splash.dmg](https://github.com/incoai/splash/releases/latest/download/Splash.dmg)를 열어 응용 프로그램으로 끌어다 놓거나 `brew install incoai/tap/splash`를 실행합니다.",
          "모델을 시작합니다(드래프트도 함께 받습니다): `splash serve --model unsloth/Qwen4-35B-A3B-GGUF:UD-Q4_K_M`(16GB는 `UD-Q2_K_XL`).",
          "`Ready`가 나올 때까지 기다리고 터미널을 열어 둡니다.",
          "`http://127.0.0.1:8000`의 내장 채팅을 엽니다.",
          "또는 다른 터미널에서 에이전트를 연결합니다: `splash opencode` / `splash claude` / `splash codex` / `splash hermes` / `splash pi`."
        ]
      },
      "features": {
        "id": "features",
        "title": "주요 기능",
        "items": [
          "Chat, Responses, Completions, Anthropic Messages 엔드포인트와 스트리밍, 도구 호출",
          "캐시한 프롬프트 앞부분 재사용과 동시 요청 묶음 처리",
          "메모리와 컨텍스트 자동 설정, 상한 지정 가능",
          "SSD 캐시는 기본 최대 32 GiB, 재시작 후 유지는 지정할 때만",
          "이미지 입력, JSON Schema 출력, LoRA 어댑터"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "사용 예",
        "items": [
          "**내 Mac에서 코딩 에이전트.** 서버를 시작한 뒤 프로젝트에서 `splash claude` 또는 `splash opencode`를 실행합니다.",
          "**API 호출.** 실행 중인 모델 이름으로 `http://127.0.0.1:8000/v1/chat/completions`에 POST를 보냅니다.",
          "**로컬 파일만 사용.** `--model-dir`와 `--draft-model`을 디스크 폴더로 지정하면 Hub에 접속하지 않습니다.",
          "**직접 만든 LoRA.** `--lora DIR`로 PEFT 어댑터를 적용하며 기본 가중치는 바뀌지 않습니다."
        ]
      },
      "models": {
        "id": "models",
        "title": "지원 모델",
        "content": "Splash는 다음 계열에 맞는 DFlash 2 드래프트를 GGUF 또는 MLX 파일에서 자동으로 고릅니다. 아무 모델이나 불러오지는 않습니다.\n\nQwen4-35B-A3B · Qwen3.8-Flash-Next · Muse-Glimmer-1.5-30B · Mistral-5-Nano · Inkling-2-Mini · Qwen3.8-27B · Qwen3.6-35B-A3B · Qwen3.5-122B-A10B · Flint"
      },
      "speed": {
        "id": "speed",
        "title": "속도 수치",
        "content": "README에 실린 개발사 자체 측정값으로 초당 생성 토큰 수입니다. Mac, 모델, 프롬프트에 따라 달라집니다.",
        "columns": [
          "모델과 Mac",
          "llama.cpp / MTP 사용 llama.cpp / Splash"
        ],
        "rows": [
          {
            "모델과 Mac": "Qwen3.8-27B, M5 Pro",
            "llama.cpp / MTP 사용 llama.cpp / Splash": "16 / 27 / 74"
          },
          {
            "모델과 Mac": "Qwen3.8-27B, M3 Max",
            "llama.cpp / MTP 사용 llama.cpp / Splash": "17 / 20 / 92"
          },
          {
            "모델과 Mac": "Qwen3.6-35B-A3B, M5 Pro",
            "llama.cpp / MTP 사용 llama.cpp / Splash": "69 / – / 175"
          },
          {
            "모델과 Mac": "Qwen3.6-35B-A3B, M3 Max",
            "llama.cpp / MTP 사용 llama.cpp / Splash": "66 / – / 209"
          }
        ],
        "note": "추측 디코딩의 효과는 프롬프트 유형마다 다릅니다."
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보와 네트워크",
        "content": "추론은 Mac에서 이뤄집니다. 서버는 기본적으로 내 컴퓨터(`127.0.0.1`)에서만 대기하며 비밀번호가 없으므로, 네트워크에 열기 전에 `--api-key`를 설정하세요. 모델은 Hugging Face에서 받습니다. Inco의 개인정보 처리방침은 웹사이트와 클라우드 플랫폼을 다루며, Splash 앱에 대한 별도 안내는 찾지 못했습니다. 1.9.3부터 SSD 캐시는 암호화됩니다."
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Splash가 맞는 사람",
        "items": [
          "메모리가 넉넉한 M3 이상 Mac이 있다",
          "지금 엔진에서 코딩 에이전트가 느리다",
          "쓰는 모델이 지원 목록에 있다"
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "먼저 알아둘 한계",
        "items": [
          "Intel Mac, M1, M2, Windows, Linux 미지원",
          "그 외 모델 미지원",
          "신생 프로젝트(2026년 9월 첫 공개)",
          "속도 수치는 개발사 측정값"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "흔한 실수",
        "items": [
          "**16GB에서 큰 양자화 사용.** 문서에 따르면 Qwen4-35B-A3B의 Q4_K_M은 전문가 가중치의 13%만 메모리에 둡니다. Q2_K_XL을 쓰십시오.",
          "**코딩 에이전트의 컨텍스트 부족.** 64K에서는 Claude Code가 압축을 반복했다고 개발사가 적었습니다. 약 100K 토큰이 필요합니다.",
          "**무거운 앱을 함께 실행.** 메모리를 못 받은 요청은 대기하다 실패할 수 있습니다. 앱을 닫거나 `--language-only`를 추가하십시오.",
          "**키 없이 네트워크에 공개.** 먼저 `--api-key`를 설정하십시오.",
          "**디스크 여유 부족.** 약 22GiB 미만이면 컨텍스트 한도가 줄어듭니다."
        ]
      },
      "vsAlternatives": {
        "id": "alternatives",
        "title": "대안 비교",
        "columns": [
          "엔진",
          "실행 환경",
          "선택할 상황"
        ],
        "rows": [
          {
            "엔진": "[oMLX](/ko/power-local-llm/omlx-review)",
            "실행 환경": "Apple Silicon",
            "선택할 상황": "긴 에이전트 컨텍스트를 재시작 후에도 유지하고 싶다"
          },
          {
            "엔진": "[llama.cpp](/ko/power-local-llm/llama-cpp-explained)",
            "실행 환경": "Mac · Win · Linux",
            "선택할 상황": "거의 모든 컴퓨터에서 거의 모든 GGUF 모델을 쓰고 싶다"
          },
          {
            "엔진": "[Strata](/ko/power-local-llm/strata-review)",
            "실행 환경": "Mac · Win · Linux",
            "선택할 상황": "MoE 모델이 그래픽 메모리보다 크다"
          },
          {
            "엔진": "[Basalt](/ko/power-local-llm/basalt-review)",
            "실행 환경": "Nvidia Blackwell",
            "선택할 상황": "Nvidia Blackwell 카드가 있다"
          }
        ],
        "note": "[로컬 AI 추론 엔진 8종 비교](/ko/local-llms/local-ai-engines-compared)"
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Splash는 16GB Mac에서 실행됩니까?",
            "a": "네, 작은 양자화 파일을 쓰면 됩니다. 프로젝트는 16GB M4 Mac mini에서 Qwen4-35B-A3B Q2_K_XL가 초당 31~42토큰임을 측정했습니다."
          },
          {
            "q": "Splash는 무료인가요?",
            "a": "네, Apache-2.0 오픈 소스입니다."
          },
          {
            "q": "M1이나 M2 Mac에서 되나요?",
            "a": "아니요. M3 이상과 macOS 26.4 이상이 필요합니다."
          },
          {
            "q": "Claude Code와 함께 쓸 수 있나요?",
            "a": "네. 실행 중인 Splash 서버에 Claude Code를 연결하는 `splash claude`가 안내되어 있습니다."
          }
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "links": [
          {
            "url": "https://github.com/incoai/splash",
            "title": "Splash on GitHub",
            "description": "소스 코드, README, 라이선스."
          },
          {
            "url": "https://github.com/incoai/splash/releases",
            "title": "Splash releases",
            "description": "버전 번호와 출시일."
          },
          {
            "url": "https://github.com/incoai/splash/blob/main/docs/server.md",
            "title": "Splash server documentation",
            "description": "로컬 서버와 API 설정 방법."
          },
          {
            "url": "https://inco.ai/blog/splash/",
            "title": "Inco: Splash launch post",
            "description": "개발사의 발표문(개발사가 제시한 속도 수치 포함)."
          },
          {
            "url": "https://inco.ai/legal/privacy/versions/20261207/",
            "title": "Inco privacy policy",
            "description": "개인정보처리방침의 적용 범위: 웹사이트와 클라우드 서비스."
          },
          {
            "url": "https://github.com/incoai/splash/releases/tag/1.9.3",
            "title": "Splash 1.9.3 릴리스",
            "description": "버전, 날짜, 변경 사항."
          },
          {
            "url": "https://github.com/incoai/splash/blob/main/docs/performance.md",
            "title": "성능 노트",
            "description": "측정값과 메모리 구간."
          }
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[로컬 AI 추론 엔진 8종 비교](/ko/local-llms/local-ai-engines-compared)",
          "[또 다른 새 엔진 리뷰](/ko/power-local-llm/basalt-review)",
          "[로컬 LLM에 필요한 VRAM](/ko/local-llms/how-much-vram-local-llm)"
        ]
      }
    },
    "twitterDescription": "Splash 리뷰: Inco의 무료 Mac 추론 엔진으로, 개발사는 16GB M4 Mac mini에서 Qwen4-35B를 실행합니다. 설치, 코딩 에이전트 연결, 지원 모델을 정리했습니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "Splash를 써 볼 이유는 무엇입니까?",
        "answer": "메모리가 크지 않은 Mac에서도 큰 모델과 코딩 에이전트를 돌릴 수 있습니다. 개발사는 16GB M4 Mac mini에서 Qwen4-35B-A3B가 초당 31~42토큰이라고 밝혔습니다.",
        "bullets": [
          "명령 한 줄로 Claude Code, OpenCode, Codex 연결",
          "OpenAI·Anthropic 호환 로컬 API",
          "무료 Mac 앱과 명령줄 도구(Apache-2.0)"
        ],
        "updatedDate": "2027-01"
      }
    }
  }
}
