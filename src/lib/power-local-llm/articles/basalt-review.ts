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
    "heroImage": "/images/basalt-review-hero-en.webp",
    "title": "Basalt LLM Review: 35B Models on 8 GB Blackwell Cards",
    "seoTitle": "Basalt LLM Review: 35B Models on 8 GB Blackwell Cards",
    "intro": "Basalt is a free, open-source inference engine by Jesús Gulfo and contributors for Nvidia Blackwell graphics chips. Its strong point: the model guide lists Qwen4-35B-A3B packs sized even for 6 to 8 GB cards. Current release: 0.12.0 (December 28, 2026); the repository was last updated on January 1, 2027.",
    "metaDescription": "Basalt review: the free Nvidia Blackwell engine whose model guide lists Qwen4 35B packs for 6 to 24 GB cards. Setup, downloads and requirements.",
    "readTime": "6 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Basalt review",
    "leadAnswerBlock": "**Basalt lets a Blackwell graphics card with as little as 8 GB run a 35B model: its [model guide](https://github.com/jesdga95/basalt/blob/main/docs/models/qwen4-35b-a3b.md) lists community Qwen4-35B-A3B packs sized from 6 to 24 GB of VRAM, with the experts that do not fit held in system RAM.** It is free, MIT licensed and speaks the OpenAI and Anthropic APIs.",
    "toc": [
      {
        "label": "Quick Answer",
        "anchor": "quick-answer"
      },
      {
        "label": "What Basalt Is",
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
        "label": "Who Should Use Basalt",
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
            "text": "Basalt lets a Blackwell graphics card with as little as 8 GB run a 35B model: its model guide lists community Qwen4-35B-A3B packs sized from 6 to 24 GB of VRAM, with the experts that do not fit held in system RAM."
          },
          {
            "type": "plain-terms",
            "text": "It is a specialist tool: very targeted, not for older cards."
          }
        ],
        "items": [
          "35B models on small cards: Qwen4-35B-A3B packs listed from 6 GB of VRAM",
          "Free, MIT licence",
          "Blackwell GPUs only, including DGX Spark and RTX Spark",
          "Linux and Windows",
          "Terminal setup, with a web console",
          "OpenAI- and Anthropic-compatible API"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum has not tested Basalt hands-on. This review is based on the project’s repository, documentation and release notes."
          }
        ]
      },
      "overview": {
        "id": "what-is",
        "title": "What Basalt Is",
        "content": "[Basalt](https://github.com/jesdga95/basalt) runs mixture-of-experts and dense models on Blackwell GPUs such as the RTX 50 series. The weights of the experts that do not fit into graphics memory stay in system RAM, and additional graphics cards can help. The project started from [Strata](/power-local-llm/strata-review) code in October 2026 and says it has since been almost entirely rewritten."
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
            "System": "Windows x64",
            "Download": "[basalt-v0.12.0-windows-x64.zip](https://github.com/jesdga95/basalt/releases)"
          },
          {
            "System": "Linux x64",
            "Download": "[basalt-v0.12.0-linux-x64.tar.gz](https://github.com/jesdga95/basalt/releases)"
          },
          {
            "System": "DGX Spark and RTX Spark (Arm64)",
            "Download": "[arm64](https://github.com/jesdga95/basalt/releases)"
          }
        ],
        "note": "Free. These are program archives, not double-click installers: a terminal is required. Version 0.12.0, released December 28, 2026."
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
            "What": "Graphics chip",
            "Needed": "NVIDIA Blackwell"
          },
          {
            "What": "Software",
            "Needed": "CUDA 13, driver R580+"
          },
          {
            "What": "Operating system",
            "Needed": "Linux x64 (glibc 2.38), Windows 10 1903+"
          },
          {
            "What": "Server environment",
            "Needed": "Python 3.12+ (uv)"
          },
          {
            "What": "CPU (Linux x64)",
            "Needed": "AVX2"
          },
          {
            "What": "Runtime library",
            "Needed": "CUDA 13 cuBLAS"
          },
          {
            "What": "VRAM (Qwen4-35B-A3B)",
            "Needed": "6 to 24 GB, by pack"
          }
        ]
      },
      "gettingStarted": {
        "id": "getting-started",
        "title": "Getting Started",
        "note": "Stop at the first error and fix it before the next step; see the [installation guide](https://github.com/jesdga95/basalt/blob/main/docs/install.md).",
        "numberedItems": [
          "Run `nvidia-smi` and make sure the driver sees your card (R580 or newer).",
          "Download the [latest archive](https://github.com/jesdga95/basalt/releases/latest) for your system, unpack it, install [uv](https://docs.astral.sh/uv/getting-started/installation/) and run `uv sync` in the folder.",
          "Check driver, GPU and libraries: `bin/basalt doctor` (Windows: `.\\bin\\basalt.exe doctor`).",
          "Download a model pack: `uv tool run --from huggingface-hub hf download jesdga/Qwen4-35B-A3B-Basalt Qwen4-35B-A3B-NVFP4.basalt --local-dir models`",
          "Save a `basalt_config.json` that names the model file, alias, GPU and port; the [README](https://github.com/jesdga95/basalt#load-qwen4) has a complete example.",
          "Check it with `bin/basalt config check basalt_config.json`, then start `bin/basalt serve --config basalt_config.json`.",
          "Wait until `/health` reports `\"loaded\": true`, then open `http://127.0.0.1:8080`."
        ]
      },
      "features": {
        "id": "features",
        "title": "Main Features",
        "items": [
          "OpenAI- and Anthropic-compatible API, with API reference at `/docs`",
          "Web console with live figures, request monitor, benchmark and chat",
          "Draft-model speed-up (speculative decoding) on many models",
          "Expert weights in system RAM; optional use of several GPUs",
          "Images and, for some models, video input"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Usage Examples",
        "items": [
          "**Chat in the browser.** Open the web console on port 8080 after the model has loaded.",
          "**Call it from code.** Send a POST to `/v1/chat/completions` with `\"model\": \"qwen4\"`; the API reference is at `/docs`.",
          "**Use existing clients.** Point tools that speak the OpenAI or Anthropic API at your Basalt server.",
          "**Adapters.** Version 0.12.0 runs a LoRA adapter or control vector beside the base model under its own model name, on five models ([release notes](https://github.com/jesdga95/basalt/releases/tag/v0.12.0)).",
          "**Documents and video.** Every listed model reads PDF and text; some also take video with `--vision`."
        ]
      },
      "models": {
        "id": "models",
        "title": "Supported Models",
        "content": "Basalt runs its own `.basalt` model files. The README lists these models:\n\nQwen3.8-Flash-Next · DeepSeek-V4.1-Flash · Qwen3.8-27B · Qwen4-35B-A3B · Hy4.1-flash · Hy4-flash · Inkling 2 Mini · ERNIE-5.5-Flash · Gemma 4 · GLM-5.3-Flash · Mistral 5 Nano · Muse Glimmer 1.5 · Qwen3.6-35B-A3B (deprecated, build from source)\n\nThe table shows the [community Qwen4-35B-A3B packs](https://github.com/jesdga95/basalt/blob/main/docs/models/qwen4-35b-a3b.md) and the card size the guide names for each. Experts that do not fit on the card stay in system RAM.",
        "columns": [
          "Card size",
          "Pack bitrate",
          "File size"
        ],
        "rows": [
          {
            "Card size": "16–24 GB+",
            "Pack bitrate": "4.0 bpw",
            "File size": "30.30 GiB"
          },
          {
            "Card size": "16 GB",
            "Pack bitrate": "3.0 bpw",
            "File size": "26.55 GiB"
          },
          {
            "Card size": "12 GB",
            "Pack bitrate": "2.75 bpw",
            "File size": "25.62 GiB"
          },
          {
            "Card size": "8 GB",
            "Pack bitrate": "2.5 bpw",
            "File size": "24.68 GiB"
          },
          {
            "Card size": "6–8 GB",
            "Pack bitrate": "2.0 bpw",
            "File size": "22.80 GiB"
          }
        ]
      },
      "speed": {
        "id": "speed",
        "title": "Speed Claims",
        "content": "The project collects [community benchmark runs](https://github.com/jesdga95/basalt/blob/main/docs/community.md); compare only runs with the same model file and hardware."
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Network",
        "content": "Inference runs on your hardware; model packs are downloaded from Hugging Face. We found no privacy policy on basaltllm.com. Check the server settings before opening it to a network."
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Who Should Use Basalt",
        "items": [
          "You own a Blackwell GPU or a DGX Spark",
          "You are comfortable with a terminal and drivers",
          "Your model is on the supported list"
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "Limits to Know First",
        "items": [
          "No RTX 30 or 40 series as the main card, no AMD, no Mac",
          "Version 0.x: expect changes",
          "The Linux archives do not start on Ubuntu 22.04",
          "The project says it is tested mainly on Linux x64"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "items": [
          "**Prebuilt Linux archive on Ubuntu 22.04.** It needs glibc 2.38; build from source or use the container image ([platforms](https://github.com/jesdga95/basalt/blob/main/docs/platforms.md)).",
          "**Missing cuBLAS 13.** The archives do not include CUDA libraries; `basalt doctor` tells you what is missing.",
          "**Old Linux 615 driver.** The platform notes say 615 builds before 615.71.09 make replies loop; update the driver.",
          "**Wrong archive on RTX Spark.** Windows on Arm needs `windows-arm64`; the x64 build refuses that GPU.",
          "**Expecting Qwen3.6-35B-A3B.** Since 0.12.0 it is no longer in the default build."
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
            "Engine": "[Strata](/power-local-llm/strata-review)",
            "Runs on": "Mac · Win · Linux",
            "Choose it when": "You want an installer app and broader graphics card support"
          },
          {
            "Engine": "[llama.cpp](/power-local-llm/llama-cpp-explained)",
            "Runs on": "Mac · Win · Linux",
            "Choose it when": "You want almost any GGUF model on almost any computer"
          },
          {
            "Engine": "[vLLM](/power-local-llm/vllm-explained)",
            "Runs on": "Linux",
            "Choose it when": "You serve many users at once"
          },
          {
            "Engine": "[Splash](/power-local-llm/splash-review)",
            "Runs on": "Apple M3+",
            "Choose it when": "You use a newer Mac"
          }
        ],
        "note": "[All eight local AI inference engines compared](/local-llms/local-ai-engines-compared)"
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Can Basalt run a 35B model on an 8 GB card?",
            "a": "The model guide lists community Qwen4-35B-A3B packs for 6 to 8 GB cards, with experts that do not fit held in system RAM. The 8 GB example uses a 32,768-token context."
          },
          {
            "q": "Is Basalt free?",
            "a": "Yes, it is open source under the MIT licence."
          },
          {
            "q": "Does Basalt work on an RTX 3090 or 4090?",
            "a": "Not as the main card. It is built for Blackwell; older cards can only assist in certain multi-GPU builds."
          },
          {
            "q": "Does Basalt run on AMD or Mac?",
            "a": "No. The main card has to be an Nvidia Blackwell GPU, and the builds are for Linux and Windows."
          },
          {
            "q": "Is Basalt the same as the Mac project called Basalt?",
            "a": "No. This is the Nvidia engine by Jesús Gulfo; a separate Mac project uses the same name."
          }
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "links": [
          {
            "url": "https://github.com/jesdga95/basalt",
            "title": "Basalt on GitHub",
            "description": "Source code, README and licence."
          },
          {
            "url": "https://github.com/jesdga95/basalt/blob/main/docs/platforms.md",
            "title": "Basalt platforms",
            "description": "Supported GPUs, operating systems and setups."
          },
          {
            "url": "https://github.com/jesdga95/basalt/blob/main/docs/models/index.md",
            "title": "Basalt models",
            "description": "The models the engine runs."
          },
          {
            "url": "https://basaltllm.com",
            "title": "basaltllm.com",
            "description": "The project's own website."
          },
          {
            "url": "https://github.com/jesdga95/basalt/releases/tag/v0.12.0",
            "title": "Basalt 0.12.0 release",
            "description": "Version number, release date and changes."
          },
          {
            "url": "https://github.com/jesdga95/basalt/blob/main/docs/models/qwen4-35b-a3b.md",
            "title": "Qwen4-35B-A3B model guide",
            "description": "Pack sizes and card tiers."
          },
          {
            "url": "https://github.com/jesdga95/basalt/blob/main/docs/install.md",
            "title": "Installation guide",
            "description": "Setup order and checks."
          }
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[All eight local AI inference engines compared](/local-llms/local-ai-engines-compared)",
          "[The other new engine review](/power-local-llm/splash-review)",
          "[How much VRAM a local LLM needs](/local-llms/how-much-vram-local-llm)"
        ]
      }
    },
    "twitterDescription": "Basalt review: the free Nvidia Blackwell engine whose model guide lists Qwen4 35B packs for 6 to 24 GB cards. Setup, downloads and requirements.",
    "quickAnswerTop": {
      "en": {
        "question": "Why try Basalt?",
        "answer": "It fits a 35B mixture-of-experts model onto small Blackwell cards: the project’s model guide lists Qwen4-35B-A3B packs for 6 to 24 GB of VRAM, with the rest held in system RAM.",
        "bullets": [
          "Free and open source (MIT)",
          "OpenAI- and Anthropic-compatible API with a web console",
          "Linux and Windows, plus DGX Spark and RTX Spark"
        ],
        "updatedDate": "2027-01"
      }
    },
    "originalSource": "https://github.com/jesdga95/basalt",
    "targetKeywords": [
      "basalt review",
      "basalt llm",
      "basalt engine",
      "basalt ai",
      "basalt nvidia blackwell",
      "basalt rtx 4090"
    ],
    "nugget": {
      "angle": "35B models on 8 GB Blackwell cards",
      "fact": "The Qwen4-35B-A3B model guide lists community STQ packs sized for 6 to 24 GB of VRAM; experts that do not fit stay in host RAM.",
      "sourceUrl": "https://github.com/jesdga95/basalt/blob/main/docs/models/qwen4-35b-a3b.md",
      "readDate": "2027-01-01"
    }
  },
  "de": {
    "designSkin": "hub",
    "theme": "Overview & Reference",
    "publishDate": "2026-12-19",
    "dateModified": "2026-12-19",
    "heroImage": "/images/basalt-review-hero-de.webp",
    "title": "Basalt Review: 35B-Modelle auf 8-GB-Blackwell-Karten",
    "seoTitle": "Basalt Review: 35B-Modelle auf 8-GB-Blackwell-Karten",
    "intro": "Basalt ist eine kostenlose, quelloffene Inferenz-Engine von Jesús Gulfo und Mitwirkenden für Nvidia-Blackwell-Chips. Seine Stärke: Die Modellanleitung führt Qwen4-35B-A3B-Pakete auch für Karten mit 6 bis 8 GB. Aktuelle Version: 0.12.0 (28. Dezember 2026); letztes Update im Repository am 1. Januar 2027.",
    "metaDescription": "Basalt Review: kostenlose Engine für Nvidia Blackwell, deren Modellanleitung Qwen4-35B-Pakete für 6 bis 24 GB VRAM nennt. Einrichtung und Downloads.",
    "readTime": "7 Min. Lesezeit",
    "leadAnswerBlock": "**Mit Basalt läuft ein 35B-Modell schon auf einer Blackwell-Karte mit 8 GB: Die [Modellanleitung](https://github.com/jesdga95/basalt/blob/main/docs/models/qwen4-35b-a3b.md) nennt Community-Pakete von Qwen4-35B-A3B für 6 bis 24 GB VRAM; Experten, die nicht auf die Karte passen, liegen im Arbeitsspeicher.** Die Engine ist kostenlos, steht unter MIT-Lizenz und spricht die OpenAI- und die Anthropic-API.",
    "toc": [
      {
        "label": "Kurzantwort",
        "anchor": "quick-answer"
      },
      {
        "label": "Was Basalt ist",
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
        "label": "Für wen Basalt passt",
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
            "text": "Mit Basalt läuft ein 35B-Modell schon auf einer Blackwell-Karte mit 8 GB: Die Modellanleitung nennt Community-Pakete von Qwen4-35B-A3B für 6 bis 24 GB VRAM; Experten, die nicht auf die Karte passen, liegen im Arbeitsspeicher."
          },
          {
            "type": "plain-terms",
            "text": "Ein Spezialwerkzeug: sehr gezielt, nicht für ältere Karten."
          }
        ],
        "items": [
          "35B-Modelle auf kleinen Karten: Qwen4-35B-A3B-Pakete ab 6 GB VRAM",
          "Kostenlos, MIT-Lizenz",
          "Nur Blackwell-GPUs, auch DGX Spark und RTX Spark",
          "Linux und Windows",
          "Einrichtung im Terminal, mit Web-Konsole",
          "OpenAI- und Anthropic-kompatible API"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum hat Basalt nicht selbst getestet. Diese Rezension stützt sich auf Repository, Dokumentation und Release-Notizen des Projekts."
          }
        ]
      },
      "overview": {
        "id": "what-is",
        "title": "Was Basalt ist",
        "content": "[Basalt](https://github.com/jesdga95/basalt) führt Mixture-of-Experts- und dichte Modelle auf Blackwell-GPUs wie der RTX-50-Serie aus. Gewichte von Experten, die nicht in den Grafikspeicher passen, bleiben im Arbeitsspeicher, weitere Grafikkarten können helfen. Das Projekt begann im Oktober 2026 auf Basis von [Strata](/de/power-local-llm/strata-review)-Code und wurde laut eigener Angabe seither fast vollständig neu geschrieben."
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
            "System": "Windows x64",
            "Download": "[basalt-v0.12.0-windows-x64.zip](https://github.com/jesdga95/basalt/releases)"
          },
          {
            "System": "Linux x64",
            "Download": "[basalt-v0.12.0-linux-x64.tar.gz](https://github.com/jesdga95/basalt/releases)"
          },
          {
            "System": "DGX Spark und RTX Spark (Arm64)",
            "Download": "[arm64](https://github.com/jesdga95/basalt/releases)"
          }
        ],
        "note": "Kostenlos. Es sind Programmarchive, keine Doppelklick-Installer: Ein Terminal ist nötig. Version 0.12.0, veröffentlicht am 28. Dezember 2026."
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
            "Was": "Grafikchip",
            "Benötigt": "NVIDIA Blackwell"
          },
          {
            "Was": "Software",
            "Benötigt": "CUDA 13, driver R580+"
          },
          {
            "Was": "Betriebssystem",
            "Benötigt": "Linux x64 (glibc 2.38), Windows 10 1903+"
          },
          {
            "Was": "Server-Umgebung",
            "Benötigt": "Python 3.12+ (uv)"
          },
          {
            "Was": "CPU (Linux x64)",
            "Benötigt": "AVX2"
          },
          {
            "Was": "Laufzeitbibliothek",
            "Benötigt": "cuBLAS aus CUDA 13"
          },
          {
            "Was": "VRAM (Qwen4-35B-A3B)",
            "Benötigt": "6 bis 24 GB, je nach Paket"
          }
        ]
      },
      "gettingStarted": {
        "id": "getting-started",
        "title": "Erste Schritte",
        "note": "Beim ersten Fehler anhalten und ihn beheben; siehe [Installationsanleitung](https://github.com/jesdga95/basalt/blob/main/docs/install.md).",
        "numberedItems": [
          "`nvidia-smi` ausführen und prüfen, ob der Treiber die Karte sieht (R580 oder neuer).",
          "[Aktuelles Archiv](https://github.com/jesdga95/basalt/releases/latest) laden, entpacken, [uv](https://docs.astral.sh/uv/getting-started/installation/) installieren und im Ordner `uv sync` ausführen.",
          "Treiber, GPU und Bibliotheken prüfen: `bin/basalt doctor` (Windows: `.\\bin\\basalt.exe doctor`).",
          "Modellpaket laden: `uv tool run --from huggingface-hub hf download jesdga/Qwen4-35B-A3B-Basalt Qwen4-35B-A3B-NVFP4.basalt --local-dir models`",
          "`basalt_config.json` mit Modelldatei, Alias, GPU und Port speichern; die [README](https://github.com/jesdga95/basalt#load-qwen4) zeigt ein vollständiges Beispiel.",
          "Mit `bin/basalt config check basalt_config.json` prüfen und dann `bin/basalt serve --config basalt_config.json` starten.",
          "Warten, bis `/health` `\"loaded\": true` meldet, dann `http://127.0.0.1:8080` öffnen."
        ]
      },
      "features": {
        "id": "features",
        "title": "Wichtige Funktionen",
        "items": [
          "OpenAI- und Anthropic-kompatible API, Referenz unter `/docs`",
          "Web-Konsole mit Live-Werten, Anfragenmonitor, Benchmark und Chat",
          "Beschleunigung durch Entwurfsmodelle (Speculative Decoding) bei vielen Modellen",
          "Experten-Gewichte im Arbeitsspeicher; optional mehrere GPUs",
          "Bild- und bei manchen Modellen Videoeingabe"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Anwendungsbeispiele",
        "items": [
          "**Chat im Browser.** Nach dem Laden des Modells die Web-Konsole auf Port 8080 öffnen.",
          "**Aus eigenem Code.** POST an `/v1/chat/completions` mit `\"model\": \"qwen4\"`; die API-Referenz liegt unter `/docs`.",
          "**Vorhandene Programme.** Tools mit OpenAI- oder Anthropic-API auf den Basalt-Server zeigen lassen.",
          "**Adapter.** Version 0.12.0 betreibt bei fünf Modellen einen LoRA-Adapter oder Steuervektor neben dem Basismodell unter eigenem Modellnamen ([Release-Notizen](https://github.com/jesdga95/basalt/releases/tag/v0.12.0)).",
          "**Dokumente und Video.** Jedes gelistete Modell liest PDF und Text; manche nehmen mit `--vision` auch Video an."
        ]
      },
      "models": {
        "id": "models",
        "title": "Unterstützte Modelle",
        "content": "Basalt nutzt eigene `.basalt`-Modelldateien. Die README führt diese Modelle auf:\n\nQwen3.8-Flash-Next · DeepSeek-V4.1-Flash · Qwen3.8-27B · Qwen4-35B-A3B · Hy4.1-flash · Hy4-flash · Inkling 2 Mini · ERNIE-5.5-Flash · Gemma 4 · GLM-5.3-Flash · Mistral 5 Nano · Muse Glimmer 1.5 · Qwen3.6-35B-A3B (veraltet, nur aus dem Quellcode)\n\nDie Tabelle zeigt die [Community-Pakete von Qwen4-35B-A3B](https://github.com/jesdga95/basalt/blob/main/docs/models/qwen4-35b-a3b.md) mit der Kartengröße laut Anleitung. Experten, die nicht auf die Karte passen, bleiben im Arbeitsspeicher.",
        "columns": [
          "Kartengröße",
          "Bitrate",
          "Dateigröße"
        ],
        "rows": [
          {
            "Kartengröße": "16–24 GB+",
            "Bitrate": "4.0 bpw",
            "Dateigröße": "30.30 GiB"
          },
          {
            "Kartengröße": "16 GB",
            "Bitrate": "3.0 bpw",
            "Dateigröße": "26.55 GiB"
          },
          {
            "Kartengröße": "12 GB",
            "Bitrate": "2.75 bpw",
            "Dateigröße": "25.62 GiB"
          },
          {
            "Kartengröße": "8 GB",
            "Bitrate": "2.5 bpw",
            "Dateigröße": "24.68 GiB"
          },
          {
            "Kartengröße": "6–8 GB",
            "Bitrate": "2.0 bpw",
            "Dateigröße": "22.80 GiB"
          }
        ]
      },
      "speed": {
        "id": "speed",
        "title": "Angaben zum Tempo",
        "content": "Das Projekt sammelt [Benchmarks aus der Community](https://github.com/jesdga95/basalt/blob/main/docs/community.md); vergleichen Sie nur Läufe mit gleicher Modelldatei und Hardware."
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und Netzwerk",
        "content": "Die Berechnung läuft auf Ihrer Hardware; Modellpakete werden von Hugging Face geladen. Auf basaltllm.com haben wir keine Datenschutzerklärung gefunden. Prüfen Sie die Server-Einstellungen, bevor Sie ihn im Netzwerk öffnen."
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Für wen Basalt passt",
        "items": [
          "Sie haben eine Blackwell-GPU oder einen DGX Spark",
          "Terminal und Treiber schrecken Sie nicht",
          "Ihr Modell steht auf der Liste"
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "Grenzen, die Sie kennen sollten",
        "items": [
          "RTX 30/40, AMD und Mac nicht als Hauptkarte",
          "Version 0.x: Änderungen sind zu erwarten",
          "Die Linux-Archive starten nicht unter Ubuntu 22.04",
          "Getestet wird laut Projekt vor allem unter Linux x64"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "items": [
          "**Fertiges Linux-Archiv unter Ubuntu 22.04.** Es braucht glibc 2.38; aus dem Quellcode bauen oder das Container-Image nutzen ([Plattformen](https://github.com/jesdga95/basalt/blob/main/docs/platforms.md)).",
          "**cuBLAS 13 fehlt.** Die Archive enthalten keine CUDA-Bibliotheken; `basalt doctor` meldet, was fehlt.",
          "**Alter Linux-Treiber 615.** Laut Plattformhinweisen erzeugen 615-Versionen vor 615.71.09 Endlosschleifen; Treiber aktualisieren.",
          "**Falsches Archiv auf RTX Spark.** Windows on Arm braucht `windows-arm64`; der x64-Build lehnt diese GPU ab.",
          "**Qwen3.6-35B-A3B erwartet.** Seit 0.12.0 gehört es nicht mehr zum Standard-Build."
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
            "Engine": "[Strata](/de/power-local-llm/strata-review)",
            "Läuft auf": "Mac · Win · Linux",
            "Passt, wenn": "Sie wollen eine App mit Installer und breiter Kartenunterstützung"
          },
          {
            "Engine": "[llama.cpp](/de/power-local-llm/llama-cpp-explained)",
            "Läuft auf": "Mac · Win · Linux",
            "Passt, wenn": "Fast jedes GGUF-Modell auf fast jedem Rechner"
          },
          {
            "Engine": "[vLLM](/de/power-local-llm/vllm-explained)",
            "Läuft auf": "Linux",
            "Passt, wenn": "Viele Nutzer gleichzeitig"
          },
          {
            "Engine": "[Splash](/de/power-local-llm/splash-review)",
            "Läuft auf": "Apple M3+",
            "Passt, wenn": "Sie nutzen einen neueren Mac"
          }
        ],
        "note": "[Alle acht Inferenz-Engines für lokale KI im Vergleich](/de/local-llms/local-ai-engines-compared)"
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Läuft ein 35B-Modell mit Basalt auf einer 8-GB-Karte?",
            "a": "Die Modellanleitung nennt Community-Pakete von Qwen4-35B-A3B für Karten mit 6 bis 8 GB; was nicht passt, liegt im Arbeitsspeicher. Das 8-GB-Beispiel nutzt 32.768 Token Kontext."
          },
          {
            "q": "Ist Basalt kostenlos?",
            "a": "Ja, quelloffen unter der MIT-Lizenz."
          },
          {
            "q": "Läuft Basalt auf einer RTX 3090 oder 4090?",
            "a": "Nicht als Hauptkarte. Es ist für Blackwell gebaut; ältere Karten können nur in bestimmten Multi-GPU-Builds mithelfen."
          },
          {
            "q": "Läuft Basalt auf AMD oder Mac?",
            "a": "Nein. Die Hauptkarte muss eine Nvidia-Blackwell-GPU sein, und die Builds gibt es für Linux und Windows."
          },
          {
            "q": "Ist Basalt das gleichnamige Mac-Projekt?",
            "a": "Nein. Dies ist die Nvidia-Engine von Jesús Gulfo; ein separates Mac-Projekt trägt denselben Namen."
          }
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "links": [
          {
            "url": "https://github.com/jesdga95/basalt",
            "title": "Basalt on GitHub",
            "description": "Quellcode, README und Lizenz."
          },
          {
            "url": "https://github.com/jesdga95/basalt/blob/main/docs/platforms.md",
            "title": "Basalt platforms",
            "description": "Unterstützte GPUs, Betriebssysteme und Konfigurationen."
          },
          {
            "url": "https://github.com/jesdga95/basalt/blob/main/docs/models/index.md",
            "title": "Basalt models",
            "description": "Die Modelle, die die Engine ausführt."
          },
          {
            "url": "https://basaltllm.com",
            "title": "basaltllm.com",
            "description": "Die eigene Website des Projekts."
          },
          {
            "url": "https://github.com/jesdga95/basalt/releases/tag/v0.12.0",
            "title": "Basalt 0.12.0 Release",
            "description": "Versionsnummer, Datum und Änderungen."
          },
          {
            "url": "https://github.com/jesdga95/basalt/blob/main/docs/models/qwen4-35b-a3b.md",
            "title": "Anleitung Qwen4-35B-A3B",
            "description": "Paketgrößen und Kartenklassen."
          },
          {
            "url": "https://github.com/jesdga95/basalt/blob/main/docs/install.md",
            "title": "Installationsanleitung",
            "description": "Reihenfolge und Prüfungen."
          }
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Alle acht Inferenz-Engines für lokale KI im Vergleich](/de/local-llms/local-ai-engines-compared)",
          "[Die zweite neue Engine-Rezension](/de/power-local-llm/splash-review)",
          "[Wie viel VRAM ein lokales LLM braucht](/de/local-llms/how-much-vram-local-llm)"
        ]
      }
    },
    "twitterDescription": "Basalt Review: kostenlose Engine für Nvidia Blackwell, deren Modellanleitung Qwen4-35B-Pakete für 6 bis 24 GB VRAM nennt. Einrichtung und Downloads.",
    "quickAnswerTop": {
      "de": {
        "question": "Warum Basalt ausprobieren?",
        "answer": "Es bringt ein 35B-MoE-Modell auf kleine Blackwell-Karten: Die Modellanleitung des Projekts nennt Qwen4-35B-A3B-Pakete für 6 bis 24 GB VRAM, der Rest liegt im Arbeitsspeicher.",
        "bullets": [
          "Kostenlos und quelloffen (MIT)",
          "OpenAI- und Anthropic-kompatible API mit Web-Konsole",
          "Linux und Windows, dazu DGX Spark und RTX Spark"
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
    "heroImage": "/images/basalt-review-hero-es.webp",
    "title": "Basalt Review: modelos 35B en tarjetas Blackwell de 8 GB",
    "seoTitle": "Basalt Review: modelos 35B en tarjetas Blackwell de 8 GB",
    "intro": "Basalt es un motor de inferencia gratuito y de código abierto de Jesús Gulfo y colaboradores para chips gráficos Nvidia Blackwell. Su punto fuerte: la guía de modelos incluye paquetes Qwen4-35B-A3B incluso para tarjetas de 6 a 8 GB. Versión actual: 0.12.0 (28 de diciembre de 2026); el repositorio se actualizó por última vez el 1 de enero de 2027.",
    "metaDescription": "Basalt Review: motor gratuito para Nvidia Blackwell cuya guía de modelos lista paquetes Qwen4 35B para tarjetas de 6 a 24 GB. Instalación y descargas.",
    "readTime": "7 min de lectura",
    "leadAnswerBlock": "**Con Basalt, una tarjeta Blackwell de solo 8 GB puede ejecutar un modelo de 35B: su [guía de modelos](https://github.com/jesdga95/basalt/blob/main/docs/models/qwen4-35b-a3b.md) lista paquetes comunitarios de Qwen4-35B-A3B de 6 a 24 GB de VRAM, y los expertos que no caben quedan en la RAM.** Es gratuito, con licencia MIT, y habla las API de OpenAI y Anthropic.",
    "toc": [
      {
        "label": "Respuesta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Qué es Basalt",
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
        "label": "Para quién es Basalt",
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
            "text": "Con Basalt, una tarjeta Blackwell de solo 8 GB puede ejecutar un modelo de 35B: su guía de modelos lista paquetes comunitarios de Qwen4-35B-A3B de 6 a 24 GB de VRAM, y los expertos que no caben quedan en la RAM."
          },
          {
            "type": "plain-terms",
            "text": "Es una herramienta especializada: muy concreta, no para tarjetas antiguas."
          }
        ],
        "items": [
          "Modelos de 35B en tarjetas pequeñas: paquetes Qwen4-35B-A3B desde 6 GB de VRAM",
          "Gratis, licencia MIT",
          "Solo GPU Blackwell, incluidos DGX Spark y RTX Spark",
          "Linux y Windows",
          "Instalación por terminal, con consola web",
          "API compatible con OpenAI y Anthropic"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum no ha probado Basalt en la práctica. Esta reseña se basa en el repositorio, la documentación y las notas de versión del proyecto."
          }
        ]
      },
      "overview": {
        "id": "what-is",
        "title": "Qué es Basalt",
        "content": "[Basalt](https://github.com/jesdga95/basalt) ejecuta modelos mixture-of-experts y densos en GPU Blackwell como la serie RTX 50. Los pesos de los expertos que no caben en la memoria gráfica quedan en la RAM, y otras tarjetas pueden ayudar. El proyecto partió en octubre de 2026 del código de [Strata](/es/power-local-llm/strata-review) y afirma que desde entonces se ha reescrito casi por completo."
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
            "Sistema": "Windows x64",
            "Descarga": "[basalt-v0.12.0-windows-x64.zip](https://github.com/jesdga95/basalt/releases)"
          },
          {
            "Sistema": "Linux x64",
            "Descarga": "[basalt-v0.12.0-linux-x64.tar.gz](https://github.com/jesdga95/basalt/releases)"
          },
          {
            "Sistema": "DGX Spark y RTX Spark (Arm64)",
            "Descarga": "[arm64](https://github.com/jesdga95/basalt/releases)"
          }
        ],
        "note": "Gratis. Son archivos de programa, no instaladores de doble clic: hace falta terminal. Versión 0.12.0, publicada el 28 de diciembre de 2026."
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
            "Qué": "Chip gráfico",
            "Necesario": "NVIDIA Blackwell"
          },
          {
            "Qué": "Software",
            "Necesario": "CUDA 13, driver R580+"
          },
          {
            "Qué": "Sistema operativo",
            "Necesario": "Linux x64 (glibc 2.38), Windows 10 1903+"
          },
          {
            "Qué": "Entorno del servidor",
            "Necesario": "Python 3.12+ (uv)"
          },
          {
            "Qué": "CPU (Linux x64)",
            "Necesario": "AVX2"
          },
          {
            "Qué": "Biblioteca",
            "Necesario": "cuBLAS de CUDA 13"
          },
          {
            "Qué": "VRAM (Qwen4-35B-A3B)",
            "Necesario": "6 a 24 GB, según el paquete"
          }
        ]
      },
      "gettingStarted": {
        "id": "getting-started",
        "title": "Primeros pasos",
        "note": "Detente en el primer error y resuélvelo; consulta la [guía de instalación](https://github.com/jesdga95/basalt/blob/main/docs/install.md).",
        "numberedItems": [
          "Ejecuta `nvidia-smi` y comprueba que el driver ve tu tarjeta (R580 o posterior).",
          "Descarga el [archivo más reciente](https://github.com/jesdga95/basalt/releases/latest), descomprímelo, instala [uv](https://docs.astral.sh/uv/getting-started/installation/) y ejecuta `uv sync` en la carpeta.",
          "Revisa driver, GPU y bibliotecas: `bin/basalt doctor` (Windows: `.\\bin\\basalt.exe doctor`).",
          "Descarga un paquete de modelo: `uv tool run --from huggingface-hub hf download jesdga/Qwen4-35B-A3B-Basalt Qwen4-35B-A3B-NVFP4.basalt --local-dir models`",
          "Guarda un `basalt_config.json` con archivo de modelo, alias, GPU y puerto; el [README](https://github.com/jesdga95/basalt#load-qwen4) trae un ejemplo completo.",
          "Compruébalo con `bin/basalt config check basalt_config.json` y arranca `bin/basalt serve --config basalt_config.json`.",
          "Espera a que `/health` indique `\"loaded\": true` y abre `http://127.0.0.1:8080`."
        ]
      },
      "features": {
        "id": "features",
        "title": "Funciones principales",
        "items": [
          "API compatible con OpenAI y Anthropic, con referencia en `/docs`",
          "Consola web con datos en vivo, monitor de peticiones, benchmark y chat",
          "Aceleración con modelos borrador (decodificación especulativa) en muchos modelos",
          "Pesos de expertos en la RAM; uso opcional de varias GPU",
          "Entrada de imágenes y, en algunos modelos, de vídeo"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Ejemplos de uso",
        "items": [
          "**Chat en el navegador.** Abre la consola web en el puerto 8080 cuando el modelo haya cargado.",
          "**Desde tu código.** Envía un POST a `/v1/chat/completions` con `\"model\": \"qwen4\"`; la referencia está en `/docs`.",
          "**Clientes existentes.** Apunta al servidor Basalt las herramientas que hablan la API de OpenAI o Anthropic.",
          "**Adaptadores.** La 0.12.0 ejecuta un adaptador LoRA o vector de control junto al modelo base con su propio nombre, en cinco modelos ([notas](https://github.com/jesdga95/basalt/releases/tag/v0.12.0)).",
          "**Documentos y vídeo.** Todos los modelos listados leen PDF y texto; algunos admiten vídeo con `--vision`."
        ]
      },
      "models": {
        "id": "models",
        "title": "Modelos admitidos",
        "content": "Basalt usa sus propios archivos de modelo `.basalt`. El README lista estos modelos:\n\nQwen3.8-Flash-Next · DeepSeek-V4.1-Flash · Qwen3.8-27B · Qwen4-35B-A3B · Hy4.1-flash · Hy4-flash · Inkling 2 Mini · ERNIE-5.5-Flash · Gemma 4 · GLM-5.3-Flash · Mistral 5 Nano · Muse Glimmer 1.5 · Qwen3.6-35B-A3B (obsoleto, solo compilando)\n\nLa tabla muestra los [paquetes comunitarios de Qwen4-35B-A3B](https://github.com/jesdga95/basalt/blob/main/docs/models/qwen4-35b-a3b.md) y el tamaño de tarjeta que indica la guía. Los expertos que no caben se quedan en la RAM.",
        "columns": [
          "Tarjeta",
          "Bitrate",
          "Tamaño"
        ],
        "rows": [
          {
            "Tarjeta": "16–24 GB+",
            "Bitrate": "4.0 bpw",
            "Tamaño": "30.30 GiB"
          },
          {
            "Tarjeta": "16 GB",
            "Bitrate": "3.0 bpw",
            "Tamaño": "26.55 GiB"
          },
          {
            "Tarjeta": "12 GB",
            "Bitrate": "2.75 bpw",
            "Tamaño": "25.62 GiB"
          },
          {
            "Tarjeta": "8 GB",
            "Bitrate": "2.5 bpw",
            "Tamaño": "24.68 GiB"
          },
          {
            "Tarjeta": "6–8 GB",
            "Bitrate": "2.0 bpw",
            "Tamaño": "22.80 GiB"
          }
        ]
      },
      "speed": {
        "id": "speed",
        "title": "Cifras de velocidad",
        "content": "El proyecto reúne [benchmarks de la comunidad](https://github.com/jesdga95/basalt/blob/main/docs/community.md); compara solo pruebas con el mismo archivo de modelo y hardware."
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y red",
        "content": "La inferencia ocurre en tu hardware; los paquetes de modelo se descargan de Hugging Face. No hemos encontrado política de privacidad en basaltllm.com. Revisa la configuración del servidor antes de abrirlo a una red."
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quién es Basalt",
        "items": [
          "Tienes una GPU Blackwell o un DGX Spark",
          "Te manejas con terminal y controladores",
          "Tu modelo está en la lista"
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "Límites que conviene saber",
        "items": [
          "Ni RTX 30/40, AMD ni Mac como tarjeta principal",
          "Versión 0.x: habrá cambios",
          "Los archivos para Linux no arrancan en Ubuntu 22.04",
          "Según el proyecto, se prueba sobre todo en Linux x64"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores comunes",
        "items": [
          "**Archivo Linux precompilado en Ubuntu 22.04.** Requiere glibc 2.38; compila desde el código o usa la imagen de contenedor ([plataformas](https://github.com/jesdga95/basalt/blob/main/docs/platforms.md)).",
          "**Falta cuBLAS 13.** Los archivos no incluyen bibliotecas CUDA; `basalt doctor` indica qué falta.",
          "**Driver Linux 615 antiguo.** Según las notas, las versiones 615 anteriores a 615.71.09 repiten las respuestas sin fin; actualízalo.",
          "**Archivo equivocado en RTX Spark.** Windows on Arm necesita `windows-arm64`; el de x64 rechaza esa GPU.",
          "**Esperar Qwen3.6-35B-A3B.** Desde la 0.12.0 no viene en la compilación por defecto."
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
            "Motor": "[Strata](/es/power-local-llm/strata-review)",
            "Funciona en": "Mac · Win · Linux",
            "Elígelo si": "Quieres una app con instalador y más tarjetas compatibles"
          },
          {
            "Motor": "[llama.cpp](/es/power-local-llm/llama-cpp-explained)",
            "Funciona en": "Mac · Win · Linux",
            "Elígelo si": "Casi cualquier modelo GGUF en casi cualquier equipo"
          },
          {
            "Motor": "[vLLM](/es/power-local-llm/vllm-explained)",
            "Funciona en": "Linux",
            "Elígelo si": "Muchos usuarios a la vez"
          },
          {
            "Motor": "[Splash](/es/power-local-llm/splash-review)",
            "Funciona en": "Apple M3+",
            "Elígelo si": "Usas un Mac reciente"
          }
        ],
        "note": "[Los ocho motores de inferencia de IA local comparados](/es/local-llms/local-ai-engines-compared)"
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Puede Basalt ejecutar un modelo 35B en una tarjeta de 8 GB?",
            "a": "La guía lista paquetes comunitarios de Qwen4-35B-A3B para tarjetas de 6 a 8 GB, y lo que no cabe va a la RAM. El ejemplo de 8 GB usa 32.768 tokens de contexto."
          },
          {
            "q": "¿Basalt es gratis?",
            "a": "Sí, es de código abierto con licencia MIT."
          },
          {
            "q": "¿Funciona Basalt en una RTX 3090 o 4090?",
            "a": "No como tarjeta principal. Está hecho para Blackwell; las tarjetas antiguas solo ayudan en ciertas compilaciones multi-GPU."
          },
          {
            "q": "¿Funciona en AMD o Mac?",
            "a": "No. La tarjeta principal debe ser Nvidia Blackwell y las versiones son para Linux y Windows."
          },
          {
            "q": "¿Es el mismo Basalt que el proyecto para Mac?",
            "a": "No. Este es el motor para Nvidia de Jesús Gulfo; un proyecto para Mac distinto usa el mismo nombre."
          }
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "links": [
          {
            "url": "https://github.com/jesdga95/basalt",
            "title": "Basalt on GitHub",
            "description": "Código fuente, README y licencia."
          },
          {
            "url": "https://github.com/jesdga95/basalt/blob/main/docs/platforms.md",
            "title": "Basalt platforms",
            "description": "GPU, sistemas operativos y configuraciones compatibles."
          },
          {
            "url": "https://github.com/jesdga95/basalt/blob/main/docs/models/index.md",
            "title": "Basalt models",
            "description": "Los modelos que ejecuta el motor."
          },
          {
            "url": "https://basaltllm.com",
            "title": "basaltllm.com",
            "description": "El sitio web propio del proyecto."
          },
          {
            "url": "https://github.com/jesdga95/basalt/releases/tag/v0.12.0",
            "title": "Versión 0.12.0 de Basalt",
            "description": "Número, fecha y cambios."
          },
          {
            "url": "https://github.com/jesdga95/basalt/blob/main/docs/models/qwen4-35b-a3b.md",
            "title": "Guía de Qwen4-35B-A3B",
            "description": "Tamaños de paquete y tarjetas."
          },
          {
            "url": "https://github.com/jesdga95/basalt/blob/main/docs/install.md",
            "title": "Guía de instalación",
            "description": "Orden de pasos y comprobaciones."
          }
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Los ocho motores de inferencia de IA local comparados](/es/local-llms/local-ai-engines-compared)",
          "[La otra reseña de motor nueva](/es/power-local-llm/splash-review)",
          "[Cuánta VRAM necesita un LLM local](/es/local-llms/how-much-vram-local-llm)"
        ]
      }
    },
    "twitterDescription": "Basalt Review: motor gratuito para Nvidia Blackwell cuya guía de modelos lista paquetes Qwen4 35B para tarjetas de 6 a 24 GB. Instalación y descargas.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Por qué probar Basalt?",
        "answer": "Mete un modelo MoE de 35B en tarjetas Blackwell pequeñas: la guía del proyecto lista paquetes Qwen4-35B-A3B para 6 a 24 GB de VRAM, con el resto en la RAM.",
        "bullets": [
          "Gratis y de código abierto (MIT)",
          "API compatible con OpenAI y Anthropic, con consola web",
          "Linux y Windows, además de DGX Spark y RTX Spark"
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
    "heroImage": "/images/basalt-review-hero-fr.webp",
    "title": "Basalt Review : des modèles 35B sur 8 Go Blackwell",
    "seoTitle": "Basalt Review : des modèles 35B sur 8 Go Blackwell",
    "intro": "Basalt est un moteur d’inférence gratuit et open source de Jesús Gulfo et de ses contributeurs pour les puces graphiques Nvidia Blackwell. Son atout : le guide des modèles propose des packs Qwen4-35B-A3B même pour les cartes de 6 à 8 Go. Version actuelle : 0.12.0 (28 décembre 2026) ; dernière mise à jour du dépôt le 1er janvier 2027.",
    "metaDescription": "Basalt Review : moteur gratuit pour Nvidia Blackwell dont le guide des modèles liste des packs Qwen4 35B pour 6 à 24 Go. Installation et téléchargements.",
    "readTime": "7 min de lecture",
    "leadAnswerBlock": "**Avec Basalt, une carte Blackwell de seulement 8 Go peut faire tourner un modèle 35B : son [guide des modèles](https://github.com/jesdga95/basalt/blob/main/docs/models/qwen4-35b-a3b.md) liste des packs communautaires Qwen4-35B-A3B de 6 à 24 Go de VRAM, les experts qui ne tiennent pas restant en RAM.** Il est gratuit, sous licence MIT, et parle les API OpenAI et Anthropic.",
    "toc": [
      {
        "label": "Réponse rapide",
        "anchor": "quick-answer"
      },
      {
        "label": "Qu'est-ce que Basalt",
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
        "label": "Pour qui est Basalt",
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
            "text": "Avec Basalt, une carte Blackwell de seulement 8 Go peut faire tourner un modèle 35B : son guide des modèles liste des packs communautaires Qwen4-35B-A3B de 6 à 24 Go de VRAM, les experts qui ne tiennent pas restant en RAM."
          },
          {
            "type": "plain-terms",
            "text": "Un outil spécialisé : très ciblé, pas pour les anciennes cartes."
          }
        ],
        "items": [
          "Des modèles 35B sur de petites cartes : packs Qwen4-35B-A3B dès 6 Go de VRAM",
          "Gratuit, licence MIT",
          "GPU Blackwell uniquement, dont DGX Spark et RTX Spark",
          "Linux et Windows",
          "Installation en terminal, avec console web",
          "API compatible OpenAI et Anthropic"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum n’a pas testé Basalt en conditions réelles. Cet avis s’appuie sur le dépôt, la documentation et les notes de version du projet."
          }
        ]
      },
      "overview": {
        "id": "what-is",
        "title": "Qu'est-ce que Basalt",
        "content": "[Basalt](https://github.com/jesdga95/basalt) exécute des modèles mixture-of-experts et denses sur les GPU Blackwell comme la série RTX 50. Les poids des experts qui ne tiennent pas en mémoire graphique restent en RAM, et d'autres cartes peuvent aider. Le projet est parti en octobre 2026 du code de [Strata](/fr/power-local-llm/strata-review) et indique avoir été presque entièrement réécrit depuis."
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
            "Système": "Windows x64",
            "Téléchargement": "[basalt-v0.12.0-windows-x64.zip](https://github.com/jesdga95/basalt/releases)"
          },
          {
            "Système": "Linux x64",
            "Téléchargement": "[basalt-v0.12.0-linux-x64.tar.gz](https://github.com/jesdga95/basalt/releases)"
          },
          {
            "Système": "DGX Spark et RTX Spark (Arm64)",
            "Téléchargement": "[arm64](https://github.com/jesdga95/basalt/releases)"
          }
        ],
        "note": "Gratuit. Ce sont des archives de programme, pas des installateurs à double-clic : un terminal est nécessaire. Version 0.12.0, publiée le 28 décembre 2026."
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
            "Élément": "Puce graphique",
            "Requis": "NVIDIA Blackwell"
          },
          {
            "Élément": "Logiciels",
            "Requis": "CUDA 13, driver R580+"
          },
          {
            "Élément": "Système d'exploitation",
            "Requis": "Linux x64 (glibc 2.38), Windows 10 1903+"
          },
          {
            "Élément": "Environnement du serveur",
            "Requis": "Python 3.12+ (uv)"
          },
          {
            "Élément": "Processeur (Linux x64)",
            "Requis": "AVX2"
          },
          {
            "Élément": "Bibliothèque",
            "Requis": "cuBLAS de CUDA 13"
          },
          {
            "Élément": "VRAM (Qwen4-35B-A3B)",
            "Requis": "6 à 24 Go, selon le pack"
          }
        ]
      },
      "gettingStarted": {
        "id": "getting-started",
        "title": "Prise en main",
        "note": "Arrêtez-vous à la première erreur et corrigez-la ; voir le [guide d’installation](https://github.com/jesdga95/basalt/blob/main/docs/install.md).",
        "numberedItems": [
          "Lancez `nvidia-smi` et vérifiez que le pilote voit la carte (R580 ou plus récent).",
          "Téléchargez la [dernière archive](https://github.com/jesdga95/basalt/releases/latest), décompressez-la, installez [uv](https://docs.astral.sh/uv/getting-started/installation/) et lancez `uv sync` dans le dossier.",
          "Vérifiez pilote, GPU et bibliothèques : `bin/basalt doctor` (Windows : `.\\bin\\basalt.exe doctor`).",
          "Téléchargez un pack : `uv tool run --from huggingface-hub hf download jesdga/Qwen4-35B-A3B-Basalt Qwen4-35B-A3B-NVFP4.basalt --local-dir models`",
          "Enregistrez un `basalt_config.json` avec le fichier modèle, l’alias, le GPU et le port ; le [README](https://github.com/jesdga95/basalt#load-qwen4) donne un exemple complet.",
          "Contrôlez-le avec `bin/basalt config check basalt_config.json`, puis lancez `bin/basalt serve --config basalt_config.json`.",
          "Attendez que `/health` indique `\"loaded\": true`, puis ouvrez `http://127.0.0.1:8080`."
        ]
      },
      "features": {
        "id": "features",
        "title": "Fonctions principales",
        "items": [
          "API compatible OpenAI et Anthropic, référence sous `/docs`",
          "Console web avec mesures en direct, suivi des requêtes, benchmark et chat",
          "Accélération par modèle brouillon (décodage spéculatif) sur de nombreux modèles",
          "Poids des experts en RAM ; plusieurs GPU possibles",
          "Images et, pour certains modèles, vidéo en entrée"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemples d’utilisation",
        "items": [
          "**Discuter dans le navigateur.** Ouvrez la console web sur le port 8080 une fois le modèle chargé.",
          "**Depuis votre code.** Envoyez un POST à `/v1/chat/completions` avec `\"model\": \"qwen4\"` ; la référence est sur `/docs`.",
          "**Clients existants.** Pointez vers Basalt les outils qui parlent l’API OpenAI ou Anthropic.",
          "**Adaptateurs.** La 0.12.0 fait tourner un adaptateur LoRA ou un vecteur de contrôle à côté du modèle de base sous son propre nom, sur cinq modèles ([notes](https://github.com/jesdga95/basalt/releases/tag/v0.12.0)).",
          "**Documents et vidéo.** Chaque modèle listé lit PDF et texte ; certains acceptent la vidéo avec `--vision`."
        ]
      },
      "models": {
        "id": "models",
        "title": "Modèles pris en charge",
        "content": "Basalt utilise ses propres fichiers de modèles `.basalt`. Le README liste ces modèles :\n\nQwen3.8-Flash-Next · DeepSeek-V4.1-Flash · Qwen3.8-27B · Qwen4-35B-A3B · Hy4.1-flash · Hy4-flash · Inkling 2 Mini · ERNIE-5.5-Flash · Gemma 4 · GLM-5.3-Flash · Mistral 5 Nano · Muse Glimmer 1.5 · Qwen3.6-35B-A3B (obsolète, compilation requise)\n\nLe tableau reprend les [packs communautaires Qwen4-35B-A3B](https://github.com/jesdga95/basalt/blob/main/docs/models/qwen4-35b-a3b.md) et la taille de carte indiquée par le guide. Les experts qui ne tiennent pas restent en RAM.",
        "columns": [
          "Carte",
          "Débit binaire",
          "Taille"
        ],
        "rows": [
          {
            "Carte": "16–24 GB+",
            "Débit binaire": "4.0 bpw",
            "Taille": "30.30 GiB"
          },
          {
            "Carte": "16 GB",
            "Débit binaire": "3.0 bpw",
            "Taille": "26.55 GiB"
          },
          {
            "Carte": "12 GB",
            "Débit binaire": "2.75 bpw",
            "Taille": "25.62 GiB"
          },
          {
            "Carte": "8 GB",
            "Débit binaire": "2.5 bpw",
            "Taille": "24.68 GiB"
          },
          {
            "Carte": "6–8 GB",
            "Débit binaire": "2.0 bpw",
            "Taille": "22.80 GiB"
          }
        ]
      },
      "speed": {
        "id": "speed",
        "title": "Chiffres de vitesse",
        "content": "Le projet rassemble des [benchmarks de la communauté](https://github.com/jesdga95/basalt/blob/main/docs/community.md) ; ne comparez que des essais avec le même fichier modèle et le même matériel."
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et réseau",
        "content": "L'inférence a lieu sur votre matériel ; les paquets viennent de Hugging Face. Nous n'avons pas trouvé de politique de confidentialité sur basaltllm.com. Vérifiez la configuration du serveur avant de l'ouvrir à un réseau."
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Pour qui est Basalt",
        "items": [
          "Vous avez un GPU Blackwell ou un DGX Spark",
          "Terminal et pilotes ne vous rebutent pas",
          "Votre modèle figure sur la liste"
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "Limites à connaître",
        "items": [
          "Ni RTX 30/40, AMD ou Mac comme carte principale",
          "Version 0.x : attendez-vous à des changements",
          "Les archives Linux ne démarrent pas sous Ubuntu 22.04",
          "Selon le projet, les tests portent surtout sur Linux x64"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs fréquentes",
        "items": [
          "**Archive Linux précompilée sous Ubuntu 22.04.** Elle exige glibc 2.38 ; compilez ou utilisez l’image conteneur ([plateformes](https://github.com/jesdga95/basalt/blob/main/docs/platforms.md)).",
          "**cuBLAS 13 absent.** Les archives ne contiennent pas les bibliothèques CUDA ; `basalt doctor` signale ce qui manque.",
          "**Ancien pilote Linux 615.** Selon les notes, les versions 615 antérieures à 615.71.09 font boucler les réponses ; mettez à jour.",
          "**Mauvaise archive sur RTX Spark.** Windows on Arm exige `windows-arm64` ; la version x64 refuse ce GPU.",
          "**Attendre Qwen3.6-35B-A3B.** Depuis la 0.12.0, il n’est plus dans la compilation par défaut."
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
            "Moteur": "[Strata](/fr/power-local-llm/strata-review)",
            "Fonctionne sur": "Mac · Win · Linux",
            "À choisir si": "Vous voulez une application installable et plus de cartes prises en charge"
          },
          {
            "Moteur": "[llama.cpp](/fr/power-local-llm/llama-cpp-explained)",
            "Fonctionne sur": "Mac · Win · Linux",
            "À choisir si": "Presque tout modèle GGUF sur presque toute machine"
          },
          {
            "Moteur": "[vLLM](/fr/power-local-llm/vllm-explained)",
            "Fonctionne sur": "Linux",
            "À choisir si": "De nombreux utilisateurs à la fois"
          },
          {
            "Moteur": "[Splash](/fr/power-local-llm/splash-review)",
            "Fonctionne sur": "Apple M3+",
            "À choisir si": "Vous utilisez un Mac récent"
          }
        ],
        "note": "[Les huit moteurs d'inférence d'IA locale comparés](/fr/local-llms/local-ai-engines-compared)"
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Basalt fait-il tourner un modèle 35B sur une carte de 8 Go ?",
            "a": "Le guide liste des packs communautaires Qwen4-35B-A3B pour les cartes de 6 à 8 Go, le surplus allant en RAM. L’exemple 8 Go utilise un contexte de 32 768 tokens."
          },
          {
            "q": "Basalt est-il gratuit ?",
            "a": "Oui, open source sous licence MIT."
          },
          {
            "q": "Basalt fonctionne-t-il sur une RTX 3090 ou 4090 ?",
            "a": "Pas comme carte principale. Il est conçu pour Blackwell ; les anciennes cartes n'aident que dans certaines compilations multi-GPU."
          },
          {
            "q": "Basalt fonctionne-t-il sur AMD ou Mac ?",
            "a": "Non. La carte principale doit être une Nvidia Blackwell et les versions visent Linux et Windows."
          },
          {
            "q": "Est-ce le même Basalt que le projet Mac ?",
            "a": "Non. Il s'agit du moteur Nvidia de Jesús Gulfo ; un projet Mac distinct porte le même nom."
          }
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "links": [
          {
            "url": "https://github.com/jesdga95/basalt",
            "title": "Basalt on GitHub",
            "description": "Code source, README et licence."
          },
          {
            "url": "https://github.com/jesdga95/basalt/blob/main/docs/platforms.md",
            "title": "Basalt platforms",
            "description": "GPU, systèmes d'exploitation et configurations pris en charge."
          },
          {
            "url": "https://github.com/jesdga95/basalt/blob/main/docs/models/index.md",
            "title": "Basalt models",
            "description": "Les modèles exécutés par le moteur."
          },
          {
            "url": "https://basaltllm.com",
            "title": "basaltllm.com",
            "description": "Le site web du projet."
          },
          {
            "url": "https://github.com/jesdga95/basalt/releases/tag/v0.12.0",
            "title": "Version 0.12.0 de Basalt",
            "description": "Numéro, date et changements."
          },
          {
            "url": "https://github.com/jesdga95/basalt/blob/main/docs/models/qwen4-35b-a3b.md",
            "title": "Guide Qwen4-35B-A3B",
            "description": "Tailles de packs et de cartes."
          },
          {
            "url": "https://github.com/jesdga95/basalt/blob/main/docs/install.md",
            "title": "Guide d’installation",
            "description": "Ordre des étapes et contrôles."
          }
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Les huit moteurs d'inférence d'IA locale comparés](/fr/local-llms/local-ai-engines-compared)",
          "[L'autre nouvelle review de moteur](/fr/power-local-llm/splash-review)",
          "[Combien de VRAM pour un LLM local](/fr/local-llms/how-much-vram-local-llm)"
        ]
      }
    },
    "twitterDescription": "Basalt Review : moteur gratuit pour Nvidia Blackwell dont le guide des modèles liste des packs Qwen4 35B pour 6 à 24 Go. Installation et téléchargements.",
    "quickAnswerTop": {
      "fr": {
        "question": "Pourquoi essayer Basalt ?",
        "answer": "Il loge un modèle MoE 35B sur de petites cartes Blackwell : le guide du projet liste des packs Qwen4-35B-A3B pour 6 à 24 Go de VRAM, le reste restant en RAM.",
        "bullets": [
          "Gratuit et open source (MIT)",
          "API compatible OpenAI et Anthropic, avec console web",
          "Linux et Windows, ainsi que DGX Spark et RTX Spark"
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
    "heroImage": "/images/basalt-review-hero-ja.webp",
    "title": "Basaltレビュー：8GBのGPUで35Bモデル",
    "seoTitle": "Basaltレビュー：8GBのGPUで35Bモデル",
    "intro": "BasaltはJesús Gulfo氏と貢献者が開発する、Nvidia Blackwell向けの無料のオープンソース推論エンジンです。強みは、モデルガイドに6〜8GBのカード向けのQwen4-35B-A3Bパックまで載っていることです。最新版は0.12.0（2026年12月28日）、リポジトリの最終更新は2027年1月1日です。",
    "metaDescription": "Basaltレビュー。Nvidia Blackwell向けの無料推論エンジンで、モデルガイドには6〜24GB向けのQwen4 35Bパックが掲載。導入手順、ダウンロード、必要環境を解説します。",
    "readTime": "6分で読める",
    "leadAnswerBlock": "**Basaltなら、8GBのBlackwellカードでも35Bモデルを動かせます。[モデルガイド](https://github.com/jesdga95/basalt/blob/main/docs/models/qwen4-35b-a3b.md)にはVRAM 6〜24GB向けのコミュニティ版Qwen4-35B-A3Bパックが掲載され、載り切らないエキスパートはシステムRAMに置かれます。** 無料でMITライセンス、OpenAIとAnthropicの両APIに対応します。",
    "toc": [
      {
        "label": "すぐわかる回答",
        "anchor": "quick-answer"
      },
      {
        "label": "Basaltとは",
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
        "label": "Basaltが向く人",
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
            "text": "Basaltなら、8GBのBlackwellカードでも35Bモデルを動かせます。モデルガイドにはVRAM 6〜24GB向けのコミュニティ版Qwen4-35B-A3Bパックが掲載され、載り切らないエキスパートはシステムRAMに置かれます。"
          },
          {
            "type": "plain-terms",
            "text": "対象を絞った専門ツールで、古いカード向けではありません。"
          }
        ],
        "items": [
          "小さなカードで35B：Qwen4-35B-A3Bパックは6GBから掲載",
          "無料、MITライセンス",
          "Blackwell GPU専用（DGX Spark、RTX Sparkを含む）",
          "LinuxとWindows",
          "ターミナルで導入、Webコンソール付き",
          "OpenAI・Anthropic互換API"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorumはBasaltを実機で試していません。本レビューはプロジェクトのリポジトリ、ドキュメント、リリースノートに基づきます。"
          }
        ]
      },
      "overview": {
        "id": "what-is",
        "title": "Basaltとは",
        "content": "[Basalt](https://github.com/jesdga95/basalt)はRTX 50シリーズなどのBlackwell GPUで、MoEモデルと密なモデルを実行します。GPUメモリに入らないエキスパートの重みはRAMに置き、追加のカードも利用できます。2026年10月に[Strata](/ja/power-local-llm/strata-review)のコードから始まり、その後ほぼ全面的に書き直されたと説明されています。"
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
            "システム": "Windows x64",
            "ダウンロード": "[basalt-v0.12.0-windows-x64.zip](https://github.com/jesdga95/basalt/releases)"
          },
          {
            "システム": "Linux x64",
            "ダウンロード": "[basalt-v0.12.0-linux-x64.tar.gz](https://github.com/jesdga95/basalt/releases)"
          },
          {
            "システム": "DGX SparkとRTX Spark（Arm64）",
            "ダウンロード": "[arm64](https://github.com/jesdga95/basalt/releases)"
          }
        ],
        "note": "無料です。ダブルクリック式のインストーラーではなくプログラムのアーカイブで、ターミナルが必要です。バージョン0.12.0、2026年12月28日公開。"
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
            "項目": "GPU",
            "必要なもの": "NVIDIA Blackwell"
          },
          {
            "項目": "ソフトウェア",
            "必要なもの": "CUDA 13, driver R580+"
          },
          {
            "項目": "OS",
            "必要なもの": "Linux x64 (glibc 2.38), Windows 10 1903+"
          },
          {
            "項目": "サーバー環境",
            "必要なもの": "Python 3.12+ (uv)"
          },
          {
            "項目": "CPU（Linux x64）",
            "必要なもの": "AVX2"
          },
          {
            "項目": "ライブラリ",
            "必要なもの": "CUDA 13のcuBLAS"
          },
          {
            "項目": "VRAM（Qwen4-35B-A3B）",
            "必要なもの": "パックにより6〜24GB"
          }
        ]
      },
      "gettingStarted": {
        "id": "getting-started",
        "title": "始め方",
        "note": "最初のエラーで止まり、解決してから進んでください。詳しくは[インストールガイド](https://github.com/jesdga95/basalt/blob/main/docs/install.md)。",
        "numberedItems": [
          "`nvidia-smi`を実行し、ドライバー（R580以降）がカードを認識することを確認します。",
          "[最新のアーカイブ](https://github.com/jesdga95/basalt/releases/latest)をダウンロードして展開し、[uv](https://docs.astral.sh/uv/getting-started/installation/)を入れてフォルダー内で`uv sync`を実行します。",
          "ドライバー、GPU、ライブラリを確認します：`bin/basalt doctor`（Windowsは`.\\bin\\basalt.exe doctor`）。",
          "モデルパックを取得します：`uv tool run --from huggingface-hub hf download jesdga/Qwen4-35B-A3B-Basalt Qwen4-35B-A3B-NVFP4.basalt --local-dir models`",
          "モデルファイル、別名、GPU、ポートを書いた`basalt_config.json`を保存します。完全な例は[README](https://github.com/jesdga95/basalt#load-qwen4)にあります。",
          "`bin/basalt config check basalt_config.json`で確認し、`bin/basalt serve --config basalt_config.json`で起動します。",
          "`/health`が`\"loaded\": true`になったら`http://127.0.0.1:8080`を開きます。"
        ]
      },
      "features": {
        "id": "features",
        "title": "主な機能",
        "items": [
          "OpenAI・Anthropic互換API（リファレンスは`/docs`）",
          "ライブ指標、リクエスト監視、ベンチマーク、チャットを備えたWebコンソール",
          "多くのモデルで下書きモデルによる高速化（投機的デコード）",
          "エキスパートの重みをRAMに配置、複数GPUも可能",
          "画像、一部モデルでは動画の入力"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使い方の例",
        "items": [
          "**ブラウザーでチャット。** モデル読み込み後、ポート8080のWebコンソールを開きます。",
          "**コードから呼び出す。** `/v1/chat/completions`に`\"model\": \"qwen4\"`でPOSTします。APIリファレンスは`/docs`です。",
          "**既存のツール。** OpenAIやAnthropicのAPIを使うツールの接続先をBasaltにします。",
          "**アダプター。** 0.12.0では5つのモデルで、LoRAや制御ベクトルを別のモデル名で本体と並行して使えます（[リリースノート](https://github.com/jesdga95/basalt/releases/tag/v0.12.0)）。",
          "**文書と動画。** 掲載モデルはPDFとテキストを読めます。一部は`--vision`で動画にも対応します。"
        ]
      },
      "models": {
        "id": "models",
        "title": "対応モデル",
        "content": "Basaltは独自の`.basalt`モデルファイルを使います。READMEに載るモデルは次のとおりです。\n\nQwen3.8-Flash-Next · DeepSeek-V4.1-Flash · Qwen3.8-27B · Qwen4-35B-A3B · Hy4.1-flash · Hy4-flash · Inkling 2 Mini · ERNIE-5.5-Flash · Gemma 4 · GLM-5.3-Flash · Mistral 5 Nano · Muse Glimmer 1.5 · Qwen3.6-35B-A3B（非推奨、ソースからのビルドが必要）\n\n下の表は[コミュニティ版Qwen4-35B-A3Bパック](https://github.com/jesdga95/basalt/blob/main/docs/models/qwen4-35b-a3b.md)と、ガイドが示すカード容量です。載り切らないエキスパートはRAMに残ります。",
        "columns": [
          "カード容量",
          "ビットレート",
          "ファイルサイズ"
        ],
        "rows": [
          {
            "カード容量": "16–24 GB+",
            "ビットレート": "4.0 bpw",
            "ファイルサイズ": "30.30 GiB"
          },
          {
            "カード容量": "16 GB",
            "ビットレート": "3.0 bpw",
            "ファイルサイズ": "26.55 GiB"
          },
          {
            "カード容量": "12 GB",
            "ビットレート": "2.75 bpw",
            "ファイルサイズ": "25.62 GiB"
          },
          {
            "カード容量": "8 GB",
            "ビットレート": "2.5 bpw",
            "ファイルサイズ": "24.68 GiB"
          },
          {
            "カード容量": "6–8 GB",
            "ビットレート": "2.0 bpw",
            "ファイルサイズ": "22.80 GiB"
          }
        ]
      },
      "speed": {
        "id": "speed",
        "title": "速度に関する数値",
        "content": "プロジェクトは[コミュニティのベンチマーク](https://github.com/jesdga95/basalt/blob/main/docs/community.md)を集めています。同じモデルファイルとハードウェアの結果同士で比べてください。"
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシーとネットワーク",
        "content": "推論は手元のハードウェアで行われ、モデルパックはHugging Faceから取得します。basaltllm.comにはプライバシーポリシーが見つかりませんでした。ネットワークに公開する前にサーバー設定を確認してください。"
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Basaltが向く人",
        "items": [
          "Blackwell GPUかDGX Sparkがある",
          "ターミナルやドライバー設定に抵抗がない",
          "使うモデルが対応リストにある"
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "先に知っておきたい制限",
        "items": [
          "RTX 30/40、AMD、Macはメインカードにできない",
          "0.x版のため変更の可能性がある",
          "Linux版アーカイブはUbuntu 22.04で起動しない",
          "主にLinux x64で検証されている"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくあるつまずき",
        "items": [
          "**Ubuntu 22.04で配布アーカイブを使う。** glibc 2.38が必要です。ソースからビルドするかコンテナを使います（[対応環境](https://github.com/jesdga95/basalt/blob/main/docs/platforms.md)）。",
          "**cuBLAS 13がない。** アーカイブにCUDAライブラリは含まれません。`basalt doctor`が不足を知らせます。",
          "**古いLinux 615ドライバー。** 615.71.09より前は応答が延々と繰り返すと注記されています。更新してください。",
          "**RTX Sparkで違うアーカイブを使う。** Windows on Armは`windows-arm64`が必要です。",
          "**Qwen3.6-35B-A3Bが入っていると思う。** 0.12.0から標準ビルドに含まれません。"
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
            "エンジン": "[Strata](/ja/power-local-llm/strata-review)",
            "対応環境": "Mac · Win · Linux",
            "選ぶ場面": "インストーラー付きで対応カードが広いものがよい"
          },
          {
            "エンジン": "[llama.cpp](/ja/power-local-llm/llama-cpp-explained)",
            "対応環境": "Mac · Win · Linux",
            "選ぶ場面": "ほぼどのPCでもほぼどのGGUFモデルを動かしたい"
          },
          {
            "エンジン": "[vLLM](/ja/power-local-llm/vllm-explained)",
            "対応環境": "Linux",
            "選ぶ場面": "多数の利用者に同時提供したい"
          },
          {
            "エンジン": "[Splash](/ja/power-local-llm/splash-review)",
            "対応環境": "Apple M3+",
            "選ぶ場面": "新しいMacを使っている"
          }
        ],
        "note": "[ローカルAI推論エンジン8種の比較](/ja/local-llms/local-ai-engines-compared)"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Basaltは8GBのカードで35Bモデルを動かせますか？",
            "a": "モデルガイドは6〜8GB向けのコミュニティ版Qwen4-35B-A3Bパックを掲載し、入り切らない分はRAMに置きます。8GBの例はコンテキスト32,768トークンです。"
          },
          {
            "q": "Basaltは無料ですか？",
            "a": "はい、MITライセンスのオープンソースです。"
          },
          {
            "q": "RTX 3090や4090で動きますか？",
            "a": "メインカードとしては動きません。Blackwell向けで、古いカードは一部のマルチGPUビルドで補助するだけです。"
          },
          {
            "q": "AMDやMacで動きますか？",
            "a": "いいえ。メインカードはNvidia Blackwellである必要があり、ビルドはLinuxとWindows向けです。"
          },
          {
            "q": "Mac向けの同名プロジェクトと同じですか？",
            "a": "いいえ。これはJesús Gulfo氏のNvidia向けエンジンで、同名のMacプロジェクトは別物です。"
          }
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "links": [
          {
            "url": "https://github.com/jesdga95/basalt",
            "title": "Basalt on GitHub",
            "description": "ソースコード、README、ライセンス。"
          },
          {
            "url": "https://github.com/jesdga95/basalt/blob/main/docs/platforms.md",
            "title": "Basalt platforms",
            "description": "対応する GPU、OS、構成。"
          },
          {
            "url": "https://github.com/jesdga95/basalt/blob/main/docs/models/index.md",
            "title": "Basalt models",
            "description": "このエンジンで動くモデル。"
          },
          {
            "url": "https://basaltllm.com",
            "title": "basaltllm.com",
            "description": "プロジェクト自身のウェブサイト。"
          },
          {
            "url": "https://github.com/jesdga95/basalt/releases/tag/v0.12.0",
            "title": "Basalt 0.12.0リリース",
            "description": "版番号、日付、変更点。"
          },
          {
            "url": "https://github.com/jesdga95/basalt/blob/main/docs/models/qwen4-35b-a3b.md",
            "title": "Qwen4-35B-A3Bモデルガイド",
            "description": "パックの容量と対象カード。"
          },
          {
            "url": "https://github.com/jesdga95/basalt/blob/main/docs/install.md",
            "title": "インストールガイド",
            "description": "手順と確認方法。"
          }
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[ローカルAI推論エンジン8種の比較](/ja/local-llms/local-ai-engines-compared)",
          "[もう一つの新エンジンレビュー](/ja/power-local-llm/splash-review)",
          "[ローカルLLMに必要なVRAM](/ja/local-llms/how-much-vram-local-llm)"
        ]
      }
    },
    "twitterDescription": "Basaltレビュー。Nvidia Blackwell向けの無料推論エンジンで、モデルガイドには6〜24GB向けのQwen4 35Bパックが掲載。導入手順、ダウンロード、必要環境を解説します。",
    "quickAnswerTop": {
      "ja": {
        "question": "Basaltを試す理由は？",
        "answer": "35BのMoEモデルを小さなBlackwellカードで扱える点です。プロジェクトのモデルガイドはVRAM 6〜24GB向けのQwen4-35B-A3Bパックを掲載し、残りはRAMに置きます。",
        "bullets": [
          "無料のオープンソース（MIT）",
          "OpenAI・Anthropic互換APIとWebコンソール",
          "Linux・Windows、DGX SparkとRTX Sparkにも対応"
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
    "heroImage": "/images/basalt-review-hero-zh.webp",
    "title": "Basalt 评测：8GB Blackwell 显卡跑35B模型",
    "seoTitle": "Basalt 评测：8GB Blackwell 显卡跑35B模型",
    "intro": "Basalt 是由 Jesús Gulfo 及贡献者开发的免费开源推理引擎，面向 Nvidia Blackwell 显卡芯片。亮点在于：模型指南提供了连 6 至 8 GB 显卡都能用的 Qwen4-35B-A3B 模型包。当前版本 0.12.0（2026年12月28日），代码仓库最近更新于 2027年1月1日。",
    "metaDescription": "Basalt 评测：面向 Nvidia Blackwell 的免费推理引擎，模型指南列出适配 6 至 24 GB 显存的 Qwen4 35B 模型包。本文介绍下载、安装步骤与硬件要求。",
    "readTime": "6 分钟阅读",
    "leadAnswerBlock": "**用 Basalt，仅 8 GB 显存的 Blackwell 显卡也能运行 35B 模型：其[模型指南](https://github.com/jesdga95/basalt/blob/main/docs/models/qwen4-35b-a3b.md)列出了适配 6 至 24 GB 显存的社区版 Qwen4-35B-A3B 模型包，放不下的专家权重留在系统内存中。** 它免费、采用 MIT 许可证，兼容 OpenAI 和 Anthropic 的 API。",
    "toc": [
      {
        "label": "快速回答",
        "anchor": "quick-answer"
      },
      {
        "label": "Basalt 是什么",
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
        "label": "适合谁使用 Basalt",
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
            "text": "用 Basalt，仅 8 GB 显存的 Blackwell 显卡也能运行 35B 模型：其模型指南列出了适配 6 至 24 GB 显存的社区版 Qwen4-35B-A3B 模型包，放不下的专家权重留在系统内存中。"
          },
          {
            "type": "plain-terms",
            "text": "这是一款针对性很强的专业工具，不适用于旧显卡。"
          }
        ],
        "items": [
          "小显存跑 35B：Qwen4-35B-A3B 模型包最低 6 GB 显存起",
          "免费，MIT 许可证",
          "仅支持 Blackwell GPU，包括 DGX Spark 和 RTX Spark",
          "Linux 和 Windows",
          "通过终端安装，带网页控制台",
          "兼容 OpenAI 和 Anthropic 的 API"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum 未对 Basalt 进行实测。本评测依据该项目的代码仓库、文档和版本说明。"
          }
        ]
      },
      "overview": {
        "id": "what-is",
        "title": "Basalt 是什么",
        "content": "[Basalt](https://github.com/jesdga95/basalt) 在 RTX 50 系列等 Blackwell GPU 上运行 MoE 模型和稠密模型。显存装不下的专家权重保存在内存中，还可利用额外的显卡。项目于 2026 年 10 月基于 [Strata](/zh/power-local-llm/strata-review) 代码起步，项目方称此后几乎完全重写。"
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
            "系统": "Windows x64",
            "下载": "[basalt-v0.12.0-windows-x64.zip](https://github.com/jesdga95/basalt/releases)"
          },
          {
            "系统": "Linux x64",
            "下载": "[basalt-v0.12.0-linux-x64.tar.gz](https://github.com/jesdga95/basalt/releases)"
          },
          {
            "系统": "DGX Spark 和 RTX Spark（Arm64）",
            "下载": "[arm64](https://github.com/jesdga95/basalt/releases)"
          }
        ],
        "note": "免费。下载的是程序压缩包，不是双击安装程序，需要使用终端。版本 0.12.0，2026年12月28日发布。"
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
            "项目": "显卡芯片",
            "需要": "NVIDIA Blackwell"
          },
          {
            "项目": "软件",
            "需要": "CUDA 13, driver R580+"
          },
          {
            "项目": "操作系统",
            "需要": "Linux x64 (glibc 2.38), Windows 10 1903+"
          },
          {
            "项目": "服务器环境",
            "需要": "Python 3.12+ (uv)"
          },
          {
            "项目": "CPU（Linux x64）",
            "需要": "AVX2"
          },
          {
            "项目": "运行库",
            "需要": "CUDA 13 的 cuBLAS"
          },
          {
            "项目": "显存（Qwen4-35B-A3B）",
            "需要": "6 至 24 GB，视模型包而定"
          }
        ]
      },
      "gettingStarted": {
        "id": "getting-started",
        "title": "上手步骤",
        "note": "遇到第一个错误就先解决再继续，参见[安装指南](https://github.com/jesdga95/basalt/blob/main/docs/install.md)。",
        "numberedItems": [
          "运行 `nvidia-smi`，确认驱动（R580 或更高）能识别显卡。",
          "下载[最新压缩包](https://github.com/jesdga95/basalt/releases/latest)并解压，安装 [uv](https://docs.astral.sh/uv/getting-started/installation/)，在文件夹中运行 `uv sync`。",
          "检查驱动、显卡和运行库：`bin/basalt doctor`（Windows 用 `.\\bin\\basalt.exe doctor`）。",
          "下载模型包：`uv tool run --from huggingface-hub hf download jesdga/Qwen4-35B-A3B-Basalt Qwen4-35B-A3B-NVFP4.basalt --local-dir models`",
          "保存写明模型文件、别名、GPU 和端口的 `basalt_config.json`，完整示例见 [README](https://github.com/jesdga95/basalt#load-qwen4)。",
          "先用 `bin/basalt config check basalt_config.json` 检查，再运行 `bin/basalt serve --config basalt_config.json`。",
          "等 `/health` 显示 `\"loaded\": true` 后打开 `http://127.0.0.1:8080`。"
        ]
      },
      "features": {
        "id": "features",
        "title": "主要功能",
        "items": [
          "兼容 OpenAI 和 Anthropic 的 API，接口文档位于 `/docs`",
          "网页控制台：实时指标、请求监视、基准测试和聊天",
          "多数模型支持草稿模型加速（推测解码）",
          "专家权重放在内存中，可选多 GPU",
          "支持图像输入，部分模型支持视频"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用示例",
        "items": [
          "**浏览器聊天。** 模型加载后打开 8080 端口的网页控制台。",
          "**从代码调用。** 向 `/v1/chat/completions` 发送带 `\"model\": \"qwen4\"` 的 POST 请求；接口文档在 `/docs`。",
          "**接入现有工具。** 把使用 OpenAI 或 Anthropic API 的工具指向 Basalt 服务器。",
          "**适配器。** 0.12.0 版可在五个模型上让 LoRA 适配器或控制向量以独立模型名与基础模型并行运行（[版本说明](https://github.com/jesdga95/basalt/releases/tag/v0.12.0)）。",
          "**文档与视频。** 所列模型都能读取 PDF 和文本，部分模型加 `--vision` 后支持视频。"
        ]
      },
      "models": {
        "id": "models",
        "title": "支持的模型",
        "content": "Basalt 使用自有的 `.basalt` 模型文件。README 列出的模型如下：\n\nQwen3.8-Flash-Next · DeepSeek-V4.1-Flash · Qwen3.8-27B · Qwen4-35B-A3B · Hy4.1-flash · Hy4-flash · Inkling 2 Mini · ERNIE-5.5-Flash · Gemma 4 · GLM-5.3-Flash · Mistral 5 Nano · Muse Glimmer 1.5 · Qwen3.6-35B-A3B（已弃用，需从源码构建）\n\n下表是[社区版 Qwen4-35B-A3B 模型包](https://github.com/jesdga95/basalt/blob/main/docs/models/qwen4-35b-a3b.md)及指南给出的显卡容量。放不下的专家权重留在内存中。",
        "columns": [
          "显卡容量",
          "比特率",
          "文件大小"
        ],
        "rows": [
          {
            "显卡容量": "16–24 GB+",
            "比特率": "4.0 bpw",
            "文件大小": "30.30 GiB"
          },
          {
            "显卡容量": "16 GB",
            "比特率": "3.0 bpw",
            "文件大小": "26.55 GiB"
          },
          {
            "显卡容量": "12 GB",
            "比特率": "2.75 bpw",
            "文件大小": "25.62 GiB"
          },
          {
            "显卡容量": "8 GB",
            "比特率": "2.5 bpw",
            "文件大小": "24.68 GiB"
          },
          {
            "显卡容量": "6–8 GB",
            "比特率": "2.0 bpw",
            "文件大小": "22.80 GiB"
          }
        ]
      },
      "speed": {
        "id": "speed",
        "title": "速度数据",
        "content": "项目汇集了[社区基准测试结果](https://github.com/jesdga95/basalt/blob/main/docs/community.md)；只比较使用相同模型文件和硬件的结果。"
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私与网络",
        "content": "推理在你的硬件上进行，模型包从 Hugging Face 下载。我们在 basaltllm.com 上没有找到隐私政策。开放到网络前请检查服务器设置。"
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "适合谁使用 Basalt",
        "items": [
          "拥有 Blackwell GPU 或 DGX Spark",
          "不介意使用终端和配置驱动",
          "所用模型在支持列表中"
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "需要先了解的限制",
        "items": [
          "RTX 30/40、AMD、Mac 不能作为主显卡",
          "0.x 版本，可能频繁变化",
          "Linux 压缩包无法在 Ubuntu 22.04 上启动",
          "项目称主要在 Linux x64 上测试"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "items": [
          "**在 Ubuntu 22.04 上用预编译 Linux 包。** 需要 glibc 2.38；请从源码构建或使用容器镜像（[平台说明](https://github.com/jesdga95/basalt/blob/main/docs/platforms.md)）。",
          "**缺少 cuBLAS 13。** 压缩包不含 CUDA 库，`basalt doctor` 会提示缺什么。",
          "**Linux 615 驱动过旧。** 平台说明指出 615.71.09 之前的 615 版本会导致回复无限重复，请升级。",
          "**RTX Spark 下错压缩包。** Windows on Arm 需要 `windows-arm64`，x64 版会拒绝该 GPU。",
          "**以为默认包含 Qwen3.6-35B-A3B。** 从 0.12.0 起默认构建不再包含它。"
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
            "引擎": "[Strata](/zh/power-local-llm/strata-review)",
            "运行平台": "Mac · Win · Linux",
            "适合情况": "想要带安装程序、支持更多显卡的应用"
          },
          {
            "引擎": "[llama.cpp](/zh/power-local-llm/llama-cpp-explained)",
            "运行平台": "Mac · Win · Linux",
            "适合情况": "想在几乎任何电脑上运行几乎任何 GGUF 模型"
          },
          {
            "引擎": "[vLLM](/zh/power-local-llm/vllm-explained)",
            "运行平台": "Linux",
            "适合情况": "同时服务很多用户"
          },
          {
            "引擎": "[Splash](/zh/power-local-llm/splash-review)",
            "运行平台": "Apple M3+",
            "适合情况": "使用新款 Mac"
          }
        ],
        "note": "[8 个本地 AI 推理引擎对比](/zh/local-llms/local-ai-engines-compared)"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Basalt 能在 8 GB 显卡上运行 35B 模型吗？",
            "a": "模型指南列出了适配 6 至 8 GB 显卡的社区版 Qwen4-35B-A3B 模型包，放不下的部分在内存中。8 GB 示例使用 32,768 token 上下文。"
          },
          {
            "q": "Basalt 免费吗？",
            "a": "是的，以 MIT 许可证开源。"
          },
          {
            "q": "RTX 3090 或 4090 能用吗？",
            "a": "不能作为主显卡。它为 Blackwell 设计，旧显卡只能在特定多 GPU 编译版本中辅助。"
          },
          {
            "q": "AMD 或 Mac 能用吗？",
            "a": "不能。主显卡必须是 Nvidia Blackwell，构建版本面向 Linux 和 Windows。"
          },
          {
            "q": "它和 Mac 上的 Basalt 项目是同一个吗？",
            "a": "不是。这是 Jesús Gulfo 的 Nvidia 引擎，另有一个同名的 Mac 项目。"
          }
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "links": [
          {
            "url": "https://github.com/jesdga95/basalt",
            "title": "Basalt on GitHub",
            "description": "源代码、README 和许可证。"
          },
          {
            "url": "https://github.com/jesdga95/basalt/blob/main/docs/platforms.md",
            "title": "Basalt platforms",
            "description": "支持的 GPU、操作系统和配置。"
          },
          {
            "url": "https://github.com/jesdga95/basalt/blob/main/docs/models/index.md",
            "title": "Basalt models",
            "description": "该引擎可运行的模型。"
          },
          {
            "url": "https://basaltllm.com",
            "title": "basaltllm.com",
            "description": "项目自己的网站。"
          },
          {
            "url": "https://github.com/jesdga95/basalt/releases/tag/v0.12.0",
            "title": "Basalt 0.12.0 版本发布",
            "description": "版本号、日期和改动。"
          },
          {
            "url": "https://github.com/jesdga95/basalt/blob/main/docs/models/qwen4-35b-a3b.md",
            "title": "Qwen4-35B-A3B 模型指南",
            "description": "模型包大小与适配显卡。"
          },
          {
            "url": "https://github.com/jesdga95/basalt/blob/main/docs/install.md",
            "title": "安装指南",
            "description": "安装顺序与检查。"
          }
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[8 个本地 AI 推理引擎对比](/zh/local-llms/local-ai-engines-compared)",
          "[另一款新引擎评测](/zh/power-local-llm/splash-review)",
          "[本地大模型需要多少显存](/zh/local-llms/how-much-vram-local-llm)"
        ]
      }
    },
    "twitterDescription": "Basalt 评测：面向 Nvidia Blackwell 的免费推理引擎，模型指南列出适配 6 至 24 GB 显存的 Qwen4 35B 模型包。本文介绍下载、安装步骤与硬件要求。",
    "quickAnswerTop": {
      "zh": {
        "question": "为什么值得试 Basalt？",
        "answer": "它能把 35B 的 MoE 模型放到小显存 Blackwell 显卡上：项目的模型指南列出 6 至 24 GB 显存的 Qwen4-35B-A3B 模型包，其余放在系统内存。",
        "bullets": [
          "免费开源（MIT）",
          "兼容 OpenAI 和 Anthropic 的 API，带网页控制台",
          "支持 Linux、Windows，以及 DGX Spark 和 RTX Spark"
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
    "heroImage": "/images/basalt-review-hero-pt.webp",
    "title": "Basalt Review: modelos 35B em placas Blackwell de 8 GB",
    "seoTitle": "Basalt Review: modelos 35B em placas Blackwell de 8 GB",
    "intro": "O Basalt é um motor de inferência gratuito e de código aberto de Jesús Gulfo e colaboradores para chips gráficos Nvidia Blackwell. O destaque: o guia de modelos traz pacotes Qwen4-35B-A3B até para placas de 6 a 8 GB. Versão atual: 0.12.0 (28 de dezembro de 2026); o repositório foi atualizado pela última vez em 1º de janeiro de 2027.",
    "metaDescription": "Basalt Review: motor grátis para Nvidia Blackwell cujo guia de modelos lista pacotes Qwen4 35B para placas de 6 a 24 GB. Instalação e downloads.",
    "readTime": "7 min de leitura",
    "leadAnswerBlock": "**Com o Basalt, uma placa Blackwell de apenas 8 GB roda um modelo de 35B: o [guia de modelos](https://github.com/jesdga95/basalt/blob/main/docs/models/qwen4-35b-a3b.md) lista pacotes da comunidade do Qwen4-35B-A3B de 6 a 24 GB de VRAM, e os especialistas que não cabem ficam na RAM.** É gratuito, com licença MIT, e fala as APIs da OpenAI e da Anthropic.",
    "toc": [
      {
        "label": "Resposta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "O que é o Basalt",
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
        "label": "Para quem é o Basalt",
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
            "text": "Com o Basalt, uma placa Blackwell de apenas 8 GB roda um modelo de 35B: o guia de modelos lista pacotes da comunidade do Qwen4-35B-A3B de 6 a 24 GB de VRAM, e os especialistas que não cabem ficam na RAM."
          },
          {
            "type": "plain-terms",
            "text": "Uma ferramenta especializada: bem focada, não para placas antigas."
          }
        ],
        "items": [
          "Modelos de 35B em placas pequenas: pacotes Qwen4-35B-A3B a partir de 6 GB de VRAM",
          "Gratuito, licença MIT",
          "Apenas GPUs Blackwell, incluindo DGX Spark e RTX Spark",
          "Linux e Windows",
          "Instalação pelo terminal, com console web",
          "API compatível com OpenAI e Anthropic"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "A PromptQuorum não testou o Basalt na prática. Esta análise se baseia no repositório, na documentação e nas notas de versão do projeto."
          }
        ]
      },
      "overview": {
        "id": "what-is",
        "title": "O que é o Basalt",
        "content": "O [Basalt](https://github.com/jesdga95/basalt) roda modelos mixture-of-experts e densos em GPUs Blackwell, como a série RTX 50. Os pesos dos especialistas que não cabem na memória de vídeo ficam na RAM, e outras placas podem ajudar. O projeto começou em outubro de 2026 a partir do código do [Strata](/pt/power-local-llm/strata-review) e afirma ter sido quase totalmente reescrito desde então."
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
            "Sistema": "Windows x64",
            "Download": "[basalt-v0.12.0-windows-x64.zip](https://github.com/jesdga95/basalt/releases)"
          },
          {
            "Sistema": "Linux x64",
            "Download": "[basalt-v0.12.0-linux-x64.tar.gz](https://github.com/jesdga95/basalt/releases)"
          },
          {
            "Sistema": "DGX Spark e RTX Spark (Arm64)",
            "Download": "[arm64](https://github.com/jesdga95/basalt/releases)"
          }
        ],
        "note": "Grátis. São arquivos de programa, não instaladores de duplo clique: é preciso usar o terminal. Versão 0.12.0, lançada em 28 de dezembro de 2026."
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
            "Item": "Chip gráfico",
            "Necessário": "NVIDIA Blackwell"
          },
          {
            "Item": "Software",
            "Necessário": "CUDA 13, driver R580+"
          },
          {
            "Item": "Sistema operacional",
            "Necessário": "Linux x64 (glibc 2.38), Windows 10 1903+"
          },
          {
            "Item": "Ambiente do servidor",
            "Necessário": "Python 3.12+ (uv)"
          },
          {
            "Item": "CPU (Linux x64)",
            "Necessário": "AVX2"
          },
          {
            "Item": "Biblioteca",
            "Necessário": "cuBLAS do CUDA 13"
          },
          {
            "Item": "VRAM (Qwen4-35B-A3B)",
            "Necessário": "6 a 24 GB, conforme o pacote"
          }
        ]
      },
      "gettingStarted": {
        "id": "getting-started",
        "title": "Primeiros passos",
        "note": "Pare no primeiro erro e resolva-o; veja o [guia de instalação](https://github.com/jesdga95/basalt/blob/main/docs/install.md).",
        "numberedItems": [
          "Rode `nvidia-smi` e confirme que o driver vê a placa (R580 ou mais novo).",
          "Baixe o [arquivo mais recente](https://github.com/jesdga95/basalt/releases/latest), descompacte, instale o [uv](https://docs.astral.sh/uv/getting-started/installation/) e rode `uv sync` na pasta.",
          "Verifique driver, GPU e bibliotecas: `bin/basalt doctor` (Windows: `.\\bin\\basalt.exe doctor`).",
          "Baixe um pacote de modelo: `uv tool run --from huggingface-hub hf download jesdga/Qwen4-35B-A3B-Basalt Qwen4-35B-A3B-NVFP4.basalt --local-dir models`",
          "Salve um `basalt_config.json` com arquivo do modelo, alias, GPU e porta; o [README](https://github.com/jesdga95/basalt#load-qwen4) tem um exemplo completo.",
          "Confira com `bin/basalt config check basalt_config.json` e inicie `bin/basalt serve --config basalt_config.json`.",
          "Espere `/health` mostrar `\"loaded\": true` e abra `http://127.0.0.1:8080`."
        ]
      },
      "features": {
        "id": "features",
        "title": "Principais recursos",
        "items": [
          "API compatível com OpenAI e Anthropic, com referência em `/docs`",
          "Console web com dados ao vivo, monitor de requisições, benchmark e chat",
          "Aceleração com modelo rascunho (decodificação especulativa) em muitos modelos",
          "Pesos dos especialistas na RAM; várias GPUs opcionais",
          "Entrada de imagens e, em alguns modelos, de vídeo"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemplos de uso",
        "items": [
          "**Chat no navegador.** Abra o console web na porta 8080 depois de carregar o modelo.",
          "**Pelo seu código.** Envie um POST para `/v1/chat/completions` com `\"model\": \"qwen4\"`; a referência está em `/docs`.",
          "**Clientes existentes.** Aponte para o Basalt as ferramentas que falam a API da OpenAI ou da Anthropic.",
          "**Adaptadores.** A 0.12.0 roda um adaptador LoRA ou vetor de controle ao lado do modelo base com nome próprio, em cinco modelos ([notas](https://github.com/jesdga95/basalt/releases/tag/v0.12.0)).",
          "**Documentos e vídeo.** Todos os modelos listados leem PDF e texto; alguns aceitam vídeo com `--vision`."
        ]
      },
      "models": {
        "id": "models",
        "title": "Modelos aceitos",
        "content": "O Basalt usa arquivos de modelo próprios `.basalt`. O README lista estes modelos:\n\nQwen3.8-Flash-Next · DeepSeek-V4.1-Flash · Qwen3.8-27B · Qwen4-35B-A3B · Hy4.1-flash · Hy4-flash · Inkling 2 Mini · ERNIE-5.5-Flash · Gemma 4 · GLM-5.3-Flash · Mistral 5 Nano · Muse Glimmer 1.5 · Qwen3.6-35B-A3B (obsoleto, só compilando)\n\nA tabela mostra os [pacotes da comunidade do Qwen4-35B-A3B](https://github.com/jesdga95/basalt/blob/main/docs/models/qwen4-35b-a3b.md) e o tamanho de placa indicado no guia. Os especialistas que não cabem ficam na RAM.",
        "columns": [
          "Placa",
          "Bitrate",
          "Tamanho"
        ],
        "rows": [
          {
            "Placa": "16–24 GB+",
            "Bitrate": "4.0 bpw",
            "Tamanho": "30.30 GiB"
          },
          {
            "Placa": "16 GB",
            "Bitrate": "3.0 bpw",
            "Tamanho": "26.55 GiB"
          },
          {
            "Placa": "12 GB",
            "Bitrate": "2.75 bpw",
            "Tamanho": "25.62 GiB"
          },
          {
            "Placa": "8 GB",
            "Bitrate": "2.5 bpw",
            "Tamanho": "24.68 GiB"
          },
          {
            "Placa": "6–8 GB",
            "Bitrate": "2.0 bpw",
            "Tamanho": "22.80 GiB"
          }
        ]
      },
      "speed": {
        "id": "speed",
        "title": "Números de velocidade",
        "content": "O projeto reúne [benchmarks da comunidade](https://github.com/jesdga95/basalt/blob/main/docs/community.md); compare apenas testes com o mesmo arquivo de modelo e o mesmo hardware."
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e rede",
        "content": "A inferência acontece no seu hardware; os pacotes de modelo vêm do Hugging Face. Não encontramos política de privacidade em basaltllm.com. Revise a configuração do servidor antes de abri-lo na rede."
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quem é o Basalt",
        "items": [
          "Você tem uma GPU Blackwell ou um DGX Spark",
          "Terminal e drivers não assustam você",
          "Seu modelo está na lista"
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "Limites importantes",
        "items": [
          "RTX 30/40, AMD e Mac não servem como placa principal",
          "Versão 0.x: espere mudanças",
          "Os pacotes para Linux não iniciam no Ubuntu 22.04",
          "Segundo o projeto, os testes são feitos sobretudo no Linux x64"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "items": [
          "**Arquivo Linux pronto no Ubuntu 22.04.** Exige glibc 2.38; compile do código ou use a imagem de contêiner ([plataformas](https://github.com/jesdga95/basalt/blob/main/docs/platforms.md)).",
          "**Falta o cuBLAS 13.** Os arquivos não trazem as bibliotecas CUDA; o `basalt doctor` mostra o que falta.",
          "**Driver Linux 615 antigo.** Segundo as notas, versões 615 anteriores à 615.71.09 repetem respostas sem parar; atualize.",
          "**Arquivo errado no RTX Spark.** O Windows on Arm precisa do `windows-arm64`; o x64 recusa essa GPU.",
          "**Esperar o Qwen3.6-35B-A3B.** Desde a 0.12.0 ele não vem na compilação padrão."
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
            "Motor": "[Strata](/pt/power-local-llm/strata-review)",
            "Roda em": "Mac · Win · Linux",
            "Escolha quando": "Você quer um app com instalador e mais placas aceitas"
          },
          {
            "Motor": "[llama.cpp](/pt/power-local-llm/llama-cpp-explained)",
            "Roda em": "Mac · Win · Linux",
            "Escolha quando": "Quase qualquer modelo GGUF em quase qualquer computador"
          },
          {
            "Motor": "[vLLM](/pt/power-local-llm/vllm-explained)",
            "Roda em": "Linux",
            "Escolha quando": "Muitos usuários ao mesmo tempo"
          },
          {
            "Motor": "[Splash](/pt/power-local-llm/splash-review)",
            "Roda em": "Apple M3+",
            "Escolha quando": "Você usa um Mac recente"
          }
        ],
        "note": "[Os oito motores de inferência de IA local comparados](/pt/local-llms/local-ai-engines-compared)"
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Basalt roda um modelo 35B numa placa de 8 GB?",
            "a": "O guia lista pacotes da comunidade do Qwen4-35B-A3B para placas de 6 a 8 GB, e o excedente vai para a RAM. O exemplo de 8 GB usa 32.768 tokens de contexto."
          },
          {
            "q": "O Basalt é gratuito?",
            "a": "Sim, é de código aberto sob a licença MIT."
          },
          {
            "q": "O Basalt roda em uma RTX 3090 ou 4090?",
            "a": "Não como placa principal. Ele foi feito para Blackwell; placas antigas só ajudam em certas compilações multi-GPU."
          },
          {
            "q": "Funciona em AMD ou Mac?",
            "a": "Não. A placa principal precisa ser Nvidia Blackwell, e as versões são para Linux e Windows."
          },
          {
            "q": "É o mesmo Basalt do projeto para Mac?",
            "a": "Não. Este é o motor para Nvidia de Jesús Gulfo; um projeto separado para Mac usa o mesmo nome."
          }
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "links": [
          {
            "url": "https://github.com/jesdga95/basalt",
            "title": "Basalt on GitHub",
            "description": "Código-fonte, README e licença."
          },
          {
            "url": "https://github.com/jesdga95/basalt/blob/main/docs/platforms.md",
            "title": "Basalt platforms",
            "description": "GPUs, sistemas operacionais e configurações compatíveis."
          },
          {
            "url": "https://github.com/jesdga95/basalt/blob/main/docs/models/index.md",
            "title": "Basalt models",
            "description": "Os modelos que o motor executa."
          },
          {
            "url": "https://basaltllm.com",
            "title": "basaltllm.com",
            "description": "O site do próprio projeto."
          },
          {
            "url": "https://github.com/jesdga95/basalt/releases/tag/v0.12.0",
            "title": "Versão 0.12.0 do Basalt",
            "description": "Número, data e mudanças."
          },
          {
            "url": "https://github.com/jesdga95/basalt/blob/main/docs/models/qwen4-35b-a3b.md",
            "title": "Guia do Qwen4-35B-A3B",
            "description": "Tamanhos de pacote e de placa."
          },
          {
            "url": "https://github.com/jesdga95/basalt/blob/main/docs/install.md",
            "title": "Guia de instalação",
            "description": "Ordem dos passos e verificações."
          }
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leia também",
        "items": [
          "[Os oito motores de inferência de IA local comparados](/pt/local-llms/local-ai-engines-compared)",
          "[A outra análise de motor nova](/pt/power-local-llm/splash-review)",
          "[Quanta VRAM um LLM local precisa](/pt/local-llms/how-much-vram-local-llm)"
        ]
      }
    },
    "twitterDescription": "Basalt Review: motor grátis para Nvidia Blackwell cujo guia de modelos lista pacotes Qwen4 35B para placas de 6 a 24 GB. Instalação e downloads.",
    "quickAnswerTop": {
      "pt": {
        "question": "Por que testar o Basalt?",
        "answer": "Ele coloca um modelo MoE de 35B em placas Blackwell pequenas: o guia do projeto lista pacotes Qwen4-35B-A3B para 6 a 24 GB de VRAM, com o restante na RAM.",
        "bullets": [
          "Grátis e de código aberto (MIT)",
          "API compatível com OpenAI e Anthropic, com console web",
          "Linux e Windows, além de DGX Spark e RTX Spark"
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
    "heroImage": "/images/basalt-review-hero-ar.webp",
    "title": "مراجعة Basalt: نماذج 35B على بطاقات 8 جيجابايت",
    "seoTitle": "مراجعة Basalt: نماذج 35B على بطاقات 8 جيجابايت",
    "intro": "Basalt محرك استدلال مجاني ومفتوح المصدر طوّره Jesús Gulfo ومساهمون لرقاقات Nvidia Blackwell. أبرز ميزاته أن دليل النماذج يقدّم حزم Qwen4-35B-A3B حتى لبطاقات 6 إلى 8 جيجابايت. الإصدار الحالي 0.12.0 (28 ديسمبر 2026)، وآخر تحديث للمستودع في 1 يناير 2027.",
    "metaDescription": "مراجعة Basalt: محرك استدلال مجاني لبطاقات Nvidia Blackwell، ويعرض دليل نماذجه حزم Qwen4 35B لبطاقات من 6 إلى 24 جيجابايت. خطوات الإعداد والتنزيل.",
    "readTime": "7 دقائق قراءة",
    "leadAnswerBlock": "**مع Basalt يمكن لبطاقة Blackwell بذاكرة 8 جيجابايت فقط تشغيل نموذج بحجم 35B: يسرد [دليل النماذج](https://github.com/jesdga95/basalt/blob/main/docs/models/qwen4-35b-a3b.md) حزم Qwen4-35B-A3B من المجتمع لذاكرة من 6 إلى 24 جيجابايت، وتبقى أوزان الخبراء التي لا تتسع لها البطاقة في ذاكرة النظام.** وهو مجاني بترخيص MIT ويدعم واجهتي OpenAI وAnthropic.",
    "toc": [
      {
        "label": "إجابة سريعة",
        "anchor": "quick-answer"
      },
      {
        "label": "ما هو Basalt",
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
        "label": "لمن يناسب Basalt",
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
            "text": "مع Basalt يمكن لبطاقة Blackwell بذاكرة 8 جيجابايت فقط تشغيل نموذج بحجم 35B: يسرد دليل النماذج حزم Qwen4-35B-A3B من المجتمع لذاكرة من 6 إلى 24 جيجابايت، وتبقى أوزان الخبراء التي لا تتسع لها البطاقة في ذاكرة النظام."
          },
          {
            "type": "plain-terms",
            "text": "أداة متخصصة جدًا، وليست للبطاقات الأقدم."
          }
        ],
        "items": [
          "نماذج 35B على بطاقات صغيرة: حزم Qwen4-35B-A3B بدءًا من 6 جيجابايت",
          "مجاني بترخيص MIT",
          "بطاقات Blackwell فقط، ومنها DGX Spark وRTX Spark",
          "Linux وWindows",
          "إعداد عبر الطرفية مع لوحة تحكم ويب",
          "واجهة متوافقة مع OpenAI وAnthropic"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "لم تختبر PromptQuorum محرك Basalt عمليًا. تستند هذه المراجعة إلى مستودع المشروع ووثائقه وملاحظات إصداراته."
          }
        ]
      },
      "overview": {
        "id": "what-is",
        "title": "ما هو Basalt",
        "content": "يشغّل [Basalt](https://github.com/jesdga95/basalt) نماذج MoE والنماذج الكثيفة على بطاقات Blackwell مثل سلسلة RTX 50. تبقى أوزان الخبراء التي لا تتسع في ذاكرة الرسوميات داخل RAM، ويمكن أن تساعد بطاقات إضافية. بدأ المشروع في أكتوبر 2026 من شيفرة [Strata](/ar/power-local-llm/strata-review) ويقول إنه أعيدت كتابته بالكامل تقريبًا منذ ذلك الحين."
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
            "النظام": "Windows x64",
            "التنزيل": "[basalt-v0.12.0-windows-x64.zip](https://github.com/jesdga95/basalt/releases)"
          },
          {
            "النظام": "Linux x64",
            "التنزيل": "[basalt-v0.12.0-linux-x64.tar.gz](https://github.com/jesdga95/basalt/releases)"
          },
          {
            "النظام": "DGX Spark وRTX Spark (Arm64)",
            "التنزيل": "[arm64](https://github.com/jesdga95/basalt/releases)"
          }
        ],
        "note": "مجاني. هي أرشيفات برنامج وليست مثبّتًا بنقرة مزدوجة، ويلزم استخدام الطرفية. الإصدار 0.12.0 صدر في 28 ديسمبر 2026."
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
            "البند": "رقاقة الرسوميات",
            "المطلوب": "NVIDIA Blackwell"
          },
          {
            "البند": "البرمجيات",
            "المطلوب": "CUDA 13, driver R580+"
          },
          {
            "البند": "نظام التشغيل",
            "المطلوب": "Linux x64 (glibc 2.38), Windows 10 1903+"
          },
          {
            "البند": "بيئة الخادم",
            "المطلوب": "Python 3.12+ (uv)"
          },
          {
            "البند": "المعالج (Linux x64)",
            "المطلوب": "AVX2"
          },
          {
            "البند": "مكتبة التشغيل",
            "المطلوب": "cuBLAS من CUDA 13"
          },
          {
            "البند": "ذاكرة البطاقة (Qwen4-35B-A3B)",
            "المطلوب": "من 6 إلى 24 جيجابايت حسب الحزمة"
          }
        ]
      },
      "gettingStarted": {
        "id": "getting-started",
        "title": "خطوات البدء",
        "note": "توقف عند أول خطأ وأصلحه قبل المتابعة؛ راجع [دليل التثبيت](https://github.com/jesdga95/basalt/blob/main/docs/install.md).",
        "numberedItems": [
          "شغّل `nvidia-smi` وتأكد من أن التعريف (R580 أو أحدث) يرى البطاقة.",
          "نزّل [أحدث أرشيف](https://github.com/jesdga95/basalt/releases/latest) وفك ضغطه، وثبّت [uv](https://docs.astral.sh/uv/getting-started/installation/)، ثم نفّذ `uv sync` داخل المجلد.",
          "افحص التعريف والبطاقة والمكتبات: `bin/basalt doctor` (في Windows: `.\\bin\\basalt.exe doctor`).",
          "نزّل حزمة نموذج: `uv tool run --from huggingface-hub hf download jesdga/Qwen4-35B-A3B-Basalt Qwen4-35B-A3B-NVFP4.basalt --local-dir models`",
          "احفظ ملف `basalt_config.json` يحدد ملف النموذج والاسم المستعار والبطاقة والمنفذ؛ يقدّم [README](https://github.com/jesdga95/basalt#load-qwen4) مثالًا كاملًا.",
          "تحقق منه بالأمر `bin/basalt config check basalt_config.json` ثم شغّل `bin/basalt serve --config basalt_config.json`.",
          "انتظر حتى يعرض `/health` القيمة `\"loaded\": true` ثم افتح `http://127.0.0.1:8080`."
        ]
      },
      "features": {
        "id": "features",
        "title": "الميزات الرئيسية",
        "items": [
          "واجهة متوافقة مع OpenAI وAnthropic ومرجعها في `/docs`",
          "لوحة ويب بأرقام مباشرة ومراقبة الطلبات واختبار أداء ومحادثة",
          "تسريع بنموذج مسودة (فك ترميز تخميني) في نماذج كثيرة",
          "أوزان الخبراء في RAM واستخدام اختياري لعدة بطاقات",
          "إدخال الصور، والفيديو في بعض النماذج"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "أمثلة على الاستخدام",
        "items": [
          "**محادثة في المتصفح.** افتح لوحة التحكم على المنفذ 8080 بعد تحميل النموذج.",
          "**من برنامجك.** أرسل طلب POST إلى `/v1/chat/completions` مع `\"model\": \"qwen4\"`؛ مرجع الواجهة في `/docs`.",
          "**أدوات موجودة.** وجّه الأدوات التي تستخدم واجهة OpenAI أو Anthropic إلى خادم Basalt.",
          "**المحوّلات.** يشغّل الإصدار 0.12.0 محوّل LoRA أو متجه تحكم بجانب النموذج الأساسي باسم خاص به في خمسة نماذج ([ملاحظات الإصدار](https://github.com/jesdga95/basalt/releases/tag/v0.12.0)).",
          "**المستندات والفيديو.** كل النماذج المدرجة تقرأ PDF والنصوص، وبعضها يقبل الفيديو مع `--vision`."
        ]
      },
      "models": {
        "id": "models",
        "title": "النماذج المدعومة",
        "content": "يستخدم Basalt ملفات نماذج خاصة بصيغة `.basalt`. يذكر ملف README هذه النماذج:\n\nQwen3.8-Flash-Next · DeepSeek-V4.1-Flash · Qwen3.8-27B · Qwen4-35B-A3B · Hy4.1-flash · Hy4-flash · Inkling 2 Mini · ERNIE-5.5-Flash · Gemma 4 · GLM-5.3-Flash · Mistral 5 Nano · Muse Glimmer 1.5 · Qwen3.6-35B-A3B (متقادم، يحتاج إلى البناء من المصدر)\n\nيعرض الجدول [حزم Qwen4-35B-A3B من المجتمع](https://github.com/jesdga95/basalt/blob/main/docs/models/qwen4-35b-a3b.md) وحجم البطاقة الذي يذكره الدليل لكل منها. أوزان الخبراء التي لا تتسع تبقى في ذاكرة النظام.",
        "columns": [
          "حجم البطاقة",
          "معدل البتات",
          "حجم الملف"
        ],
        "rows": [
          {
            "حجم البطاقة": "16–24 GB+",
            "معدل البتات": "4.0 bpw",
            "حجم الملف": "30.30 GiB"
          },
          {
            "حجم البطاقة": "16 GB",
            "معدل البتات": "3.0 bpw",
            "حجم الملف": "26.55 GiB"
          },
          {
            "حجم البطاقة": "12 GB",
            "معدل البتات": "2.75 bpw",
            "حجم الملف": "25.62 GiB"
          },
          {
            "حجم البطاقة": "8 GB",
            "معدل البتات": "2.5 bpw",
            "حجم الملف": "24.68 GiB"
          },
          {
            "حجم البطاقة": "6–8 GB",
            "معدل البتات": "2.0 bpw",
            "حجم الملف": "22.80 GiB"
          }
        ]
      },
      "speed": {
        "id": "speed",
        "title": "أرقام السرعة",
        "content": "يجمع المشروع [نتائج قياس من المجتمع](https://github.com/jesdga95/basalt/blob/main/docs/community.md)؛ لا تقارن إلا النتائج التي تستخدم ملف النموذج والعتاد نفسه."
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية والشبكة",
        "content": "يجري الاستدلال على عتادك وتُنزّل الحزم من Hugging Face. لم نجد سياسة خصوصية على basaltllm.com. راجع إعدادات الخادم قبل فتحه على شبكة."
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "لمن يناسب Basalt",
        "items": [
          "لديك بطاقة Blackwell أو جهاز DGX Spark",
          "تتعامل بارتياح مع الطرفية والتعريفات",
          "نموذجك ضمن القائمة"
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "قيود ينبغي معرفتها",
        "items": [
          "لا تصلح RTX 30/40 ولا AMD ولا Mac بطاقةً رئيسية",
          "إصدار 0.x فتوقّع تغييرات",
          "ملفات Linux لا تعمل على Ubuntu 22.04",
          "يقول المشروع إن اختباره يجري أساسًا على Linux x64"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "items": [
          "**استخدام أرشيف Linux الجاهز على Ubuntu 22.04.** يحتاج glibc 2.38؛ ابنِ من المصدر أو استخدم صورة الحاوية ([المنصات](https://github.com/jesdga95/basalt/blob/main/docs/platforms.md)).",
          "**غياب cuBLAS 13.** لا تتضمن الأرشيفات مكتبات CUDA، ويخبرك `basalt doctor` بالناقص.",
          "**تعريف Linux 615 قديم.** تذكر ملاحظات المنصات أن إصدارات 615 السابقة لـ615.71.09 تكرر الردود بلا نهاية؛ حدّث التعريف.",
          "**أرشيف خاطئ على RTX Spark.** يحتاج Windows on Arm إلى `windows-arm64`.",
          "**توقع وجود Qwen3.6-35B-A3B.** لم يعد ضمن البناء الافتراضي منذ 0.12.0."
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
            "المحرك": "[Strata](/ar/power-local-llm/strata-review)",
            "يعمل على": "Mac · Win · Linux",
            "اختره عندما": "تريد تطبيقًا بمثبّت ودعم بطاقات أوسع"
          },
          {
            "المحرك": "[llama.cpp](/ar/power-local-llm/llama-cpp-explained)",
            "يعمل على": "Mac · Win · Linux",
            "اختره عندما": "تريد تشغيل أي نموذج GGUF تقريبًا على أي جهاز تقريبًا"
          },
          {
            "المحرك": "[vLLM](/ar/power-local-llm/vllm-explained)",
            "يعمل على": "Linux",
            "اختره عندما": "تخدم مستخدمين كثيرين معًا"
          },
          {
            "المحرك": "[Splash](/ar/power-local-llm/splash-review)",
            "يعمل على": "Apple M3+",
            "اختره عندما": "تستخدم Mac حديثًا"
          }
        ],
        "note": "[مقارنة محركات استدلال الذكاء الاصطناعي المحلي الثمانية](/ar/local-llms/local-ai-engines-compared)"
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل يشغّل Basalt نموذج 35B على بطاقة 8 جيجابايت؟",
            "a": "يسرد دليل النماذج حزم Qwen4-35B-A3B من المجتمع لبطاقات 6 إلى 8 جيجابايت، ويذهب الباقي إلى ذاكرة النظام. يستخدم مثال 8 جيجابايت سياقًا من 32,768 رمزًا."
          },
          {
            "q": "هل Basalt مجاني؟",
            "a": "نعم، مفتوح المصدر بترخيص MIT."
          },
          {
            "q": "هل يعمل على RTX 3090 أو 4090؟",
            "a": "ليس بطاقةً رئيسية. صُمم لـ Blackwell، والبطاقات الأقدم تساعد فقط في بعض البنى متعددة البطاقات."
          },
          {
            "q": "هل يعمل على AMD أو Mac؟",
            "a": "لا. يجب أن تكون البطاقة الرئيسية من Nvidia Blackwell، والإصدارات لأنظمة Linux وWindows."
          },
          {
            "q": "هل هو مشروع Basalt نفسه الخاص بـ Mac؟",
            "a": "لا. هذا محرك Nvidia من Jesús Gulfo، وهناك مشروع Mac منفصل بالاسم نفسه."
          }
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "links": [
          {
            "url": "https://github.com/jesdga95/basalt",
            "title": "Basalt on GitHub",
            "description": "الشيفرة المصدرية وملف README والترخيص."
          },
          {
            "url": "https://github.com/jesdga95/basalt/blob/main/docs/platforms.md",
            "title": "Basalt platforms",
            "description": "وحدات GPU وأنظمة التشغيل والإعدادات المدعومة."
          },
          {
            "url": "https://github.com/jesdga95/basalt/blob/main/docs/models/index.md",
            "title": "Basalt models",
            "description": "النماذج التي يشغّلها المحرك."
          },
          {
            "url": "https://basaltllm.com",
            "title": "basaltllm.com",
            "description": "الموقع الإلكتروني للمشروع."
          },
          {
            "url": "https://github.com/jesdga95/basalt/releases/tag/v0.12.0",
            "title": "إصدار Basalt 0.12.0",
            "description": "رقم الإصدار وتاريخه والتغييرات."
          },
          {
            "url": "https://github.com/jesdga95/basalt/blob/main/docs/models/qwen4-35b-a3b.md",
            "title": "دليل نموذج Qwen4-35B-A3B",
            "description": "أحجام الحزم والبطاقات."
          },
          {
            "url": "https://github.com/jesdga95/basalt/blob/main/docs/install.md",
            "title": "دليل التثبيت",
            "description": "ترتيب الخطوات وعمليات الفحص."
          }
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "اقرأ أيضًا",
        "items": [
          "[مقارنة محركات استدلال الذكاء الاصطناعي المحلي الثمانية](/ar/local-llms/local-ai-engines-compared)",
          "[مراجعة المحرك الجديد الآخر](/ar/power-local-llm/splash-review)",
          "[كم من VRAM يحتاج النموذج المحلي](/ar/local-llms/how-much-vram-local-llm)"
        ]
      }
    },
    "twitterDescription": "مراجعة Basalt: محرك استدلال مجاني لبطاقات Nvidia Blackwell، ويعرض دليل نماذجه حزم Qwen4 35B لبطاقات من 6 إلى 24 جيجابايت. خطوات الإعداد والتنزيل.",
    "quickAnswerTop": {
      "ar": {
        "question": "لماذا تجرّب Basalt؟",
        "answer": "لأنه يضع نموذج MoE بحجم 35B على بطاقات Blackwell صغيرة: دليل المشروع يسرد حزم Qwen4-35B-A3B لذاكرة 6 إلى 24 جيجابايت مع إبقاء الباقي في ذاكرة النظام.",
        "bullets": [
          "مجاني ومفتوح المصدر (MIT)",
          "واجهة متوافقة مع OpenAI وAnthropic مع لوحة تحكم ويب",
          "يعمل على Linux وWindows وعلى DGX Spark وRTX Spark"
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
    "heroImage": "/images/basalt-review-hero-ko.webp",
    "title": "Basalt 리뷰: 8GB Blackwell에서 35B 모델",
    "seoTitle": "Basalt 리뷰: 8GB Blackwell에서 35B 모델",
    "intro": "Basalt는 Jesús Gulfo와 기여자들이 만든 Nvidia Blackwell용 무료 오픈 소스 추론 엔진입니다. 강점은 모델 가이드에 6~8GB 카드용 Qwen4-35B-A3B 팩까지 있다는 점입니다. 최신 버전은 0.12.0(2026년 12월 28일)이며, 저장소는 2027년 1월 1일에 마지막으로 갱신되었습니다.",
    "metaDescription": "Basalt 리뷰: Nvidia Blackwell용 무료 추론 엔진으로, 모델 가이드에 6~24GB용 Qwen4 35B 팩이 올라 있습니다. 다운로드, 설치 순서, 하드웨어 조건을 정리했습니다.",
    "readTime": "6분 읽기",
    "leadAnswerBlock": "**Basalt를 쓰면 8GB Blackwell 카드에서도 35B 모델을 실행할 수 있습니다. [모델 가이드](https://github.com/jesdga95/basalt/blob/main/docs/models/qwen4-35b-a3b.md)에는 VRAM 6~24GB용 커뮤니티 Qwen4-35B-A3B 팩이 올라 있고, 카드에 담기지 않는 전문가 가중치는 시스템 RAM에 둡니다.** 무료이며 MIT 라이선스이고 OpenAI와 Anthropic API를 지원합니다.",
    "toc": [
      {
        "label": "빠른 답변",
        "anchor": "quick-answer"
      },
      {
        "label": "Basalt란",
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
        "label": "Basalt가 맞는 사람",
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
            "text": "Basalt를 쓰면 8GB Blackwell 카드에서도 35B 모델을 실행할 수 있습니다. 모델 가이드에는 VRAM 6~24GB용 커뮤니티 Qwen4-35B-A3B 팩이 올라 있고, 카드에 담기지 않는 전문가 가중치는 시스템 RAM에 둡니다."
          },
          {
            "type": "plain-terms",
            "text": "대상이 뚜렷한 전문 도구로, 이전 세대 카드용이 아닙니다."
          }
        ],
        "items": [
          "작은 카드에서 35B 모델: Qwen4-35B-A3B 팩이 6GB부터 제공됩니다",
          "무료, MIT 라이선스",
          "Blackwell GPU 전용(DGX Spark, RTX Spark 포함)",
          "Linux와 Windows",
          "터미널 설치, 웹 콘솔 제공",
          "OpenAI 및 Anthropic 호환 API"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum은 Basalt를 직접 테스트하지 않았습니다. 이 리뷰는 프로젝트의 저장소, 문서, 릴리스 노트를 바탕으로 합니다."
          }
        ]
      },
      "overview": {
        "id": "what-is",
        "title": "Basalt란",
        "content": "[Basalt](https://github.com/jesdga95/basalt)는 RTX 50 시리즈 같은 Blackwell GPU에서 MoE 모델과 밀집 모델을 실행합니다. 그래픽 메모리에 안 들어가는 전문가 가중치는 RAM에 두며 추가 카드도 활용할 수 있습니다. 2026년 10월 [Strata](/ko/power-local-llm/strata-review) 코드에서 출발했고 이후 거의 전부 다시 작성했다고 밝힙니다."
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
            "시스템": "Windows x64",
            "다운로드": "[basalt-v0.12.0-windows-x64.zip](https://github.com/jesdga95/basalt/releases)"
          },
          {
            "시스템": "Linux x64",
            "다운로드": "[basalt-v0.12.0-linux-x64.tar.gz](https://github.com/jesdga95/basalt/releases)"
          },
          {
            "시스템": "DGX Spark와 RTX Spark(Arm64)",
            "다운로드": "[arm64](https://github.com/jesdga95/basalt/releases)"
          }
        ],
        "note": "무료입니다. 더블 클릭 설치 프로그램이 아닌 프로그램 압축 파일이라 터미널이 필요합니다. 버전 0.12.0, 2026년 12월 28일 공개."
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
            "항목": "그래픽 칩",
            "필요한 것": "NVIDIA Blackwell"
          },
          {
            "항목": "소프트웨어",
            "필요한 것": "CUDA 13, driver R580+"
          },
          {
            "항목": "운영체제",
            "필요한 것": "Linux x64 (glibc 2.38), Windows 10 1903+"
          },
          {
            "항목": "서버 환경",
            "필요한 것": "Python 3.12+ (uv)"
          },
          {
            "항목": "CPU(Linux x64)",
            "필요한 것": "AVX2"
          },
          {
            "항목": "런타임 라이브러리",
            "필요한 것": "CUDA 13 cuBLAS"
          },
          {
            "항목": "VRAM(Qwen4-35B-A3B)",
            "필요한 것": "팩에 따라 6~24GB"
          }
        ]
      },
      "gettingStarted": {
        "id": "getting-started",
        "title": "시작하기",
        "note": "첫 오류에서 멈추고 해결한 뒤 진행하십시오. [설치 가이드](https://github.com/jesdga95/basalt/blob/main/docs/install.md)를 참고하십시오.",
        "numberedItems": [
          "`nvidia-smi`를 실행해 드라이버(R580 이상)가 카드를 인식하는지 확인합니다.",
          "[최신 압축 파일](https://github.com/jesdga95/basalt/releases/latest)을 내려받아 풀고 [uv](https://docs.astral.sh/uv/getting-started/installation/)를 설치한 뒤 폴더에서 `uv sync`를 실행합니다.",
          "드라이버, GPU, 라이브러리를 점검합니다: `bin/basalt doctor`(Windows는 `.\\bin\\basalt.exe doctor`).",
          "모델 팩을 받습니다: `uv tool run --from huggingface-hub hf download jesdga/Qwen4-35B-A3B-Basalt Qwen4-35B-A3B-NVFP4.basalt --local-dir models`",
          "모델 파일, 별칭, GPU, 포트를 적은 `basalt_config.json`을 저장합니다. 전체 예시는 [README](https://github.com/jesdga95/basalt#load-qwen4)에 있습니다.",
          "`bin/basalt config check basalt_config.json`으로 확인한 뒤 `bin/basalt serve --config basalt_config.json`을 실행합니다.",
          "`/health`에 `\"loaded\": true`가 나오면 `http://127.0.0.1:8080`을 엽니다."
        ]
      },
      "features": {
        "id": "features",
        "title": "주요 기능",
        "items": [
          "OpenAI 및 Anthropic 호환 API, `/docs`에 API 문서",
          "실시간 지표, 요청 모니터, 벤치마크, 채팅을 갖춘 웹 콘솔",
          "여러 모델에서 초안 모델 가속(추측 디코딩)",
          "전문가 가중치를 RAM에 배치, 다중 GPU 선택 가능",
          "이미지 입력, 일부 모델은 비디오 입력"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "사용 예",
        "items": [
          "**브라우저에서 대화.** 모델이 로드되면 8080 포트의 웹 콘솔을 엽니다.",
          "**코드에서 호출.** `/v1/chat/completions`에 `\"model\": \"qwen4\"`로 POST를 보냅니다. API 문서는 `/docs`에 있습니다.",
          "**기존 도구 연결.** OpenAI나 Anthropic API를 쓰는 도구를 Basalt 서버로 지정합니다.",
          "**어댑터.** 0.12.0은 다섯 개 모델에서 LoRA 어댑터나 제어 벡터를 별도의 모델 이름으로 기본 모델과 함께 실행합니다([릴리스 노트](https://github.com/jesdga95/basalt/releases/tag/v0.12.0)).",
          "**문서와 동영상.** 목록의 모든 모델이 PDF와 텍스트를 읽고, 일부는 `--vision`으로 동영상을 받습니다."
        ]
      },
      "models": {
        "id": "models",
        "title": "지원 모델",
        "content": "Basalt는 자체 `.basalt` 모델 파일을 사용합니다. README에 있는 모델은 다음과 같습니다.\n\nQwen3.8-Flash-Next · DeepSeek-V4.1-Flash · Qwen3.8-27B · Qwen4-35B-A3B · Hy4.1-flash · Hy4-flash · Inkling 2 Mini · ERNIE-5.5-Flash · Gemma 4 · GLM-5.3-Flash · Mistral 5 Nano · Muse Glimmer 1.5 · Qwen3.6-35B-A3B(지원 종료 예정, 소스 빌드 필요)\n\n아래 표는 [커뮤니티 Qwen4-35B-A3B 팩](https://github.com/jesdga95/basalt/blob/main/docs/models/qwen4-35b-a3b.md)과 가이드가 제시한 카드 용량입니다. 담기지 않는 전문가 가중치는 RAM에 남습니다.",
        "columns": [
          "카드 용량",
          "비트레이트",
          "파일 크기"
        ],
        "rows": [
          {
            "카드 용량": "16–24 GB+",
            "비트레이트": "4.0 bpw",
            "파일 크기": "30.30 GiB"
          },
          {
            "카드 용량": "16 GB",
            "비트레이트": "3.0 bpw",
            "파일 크기": "26.55 GiB"
          },
          {
            "카드 용량": "12 GB",
            "비트레이트": "2.75 bpw",
            "파일 크기": "25.62 GiB"
          },
          {
            "카드 용량": "8 GB",
            "비트레이트": "2.5 bpw",
            "파일 크기": "24.68 GiB"
          },
          {
            "카드 용량": "6–8 GB",
            "비트레이트": "2.0 bpw",
            "파일 크기": "22.80 GiB"
          }
        ]
      },
      "speed": {
        "id": "speed",
        "title": "속도 수치",
        "content": "프로젝트는 [커뮤니티 벤치마크](https://github.com/jesdga95/basalt/blob/main/docs/community.md)를 모읍니다. 같은 모델 파일과 하드웨어의 결과끼리만 비교하십시오."
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보와 네트워크",
        "content": "추론은 내 하드웨어에서 이뤄지고 모델 팩은 Hugging Face에서 받습니다. basaltllm.com에서 개인정보 처리방침은 찾지 못했습니다. 네트워크에 열기 전에 서버 설정을 확인하세요."
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Basalt가 맞는 사람",
        "items": [
          "Blackwell GPU나 DGX Spark가 있다",
          "터미널과 드라이버 설정이 어렵지 않다",
          "쓰는 모델이 지원 목록에 있다"
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "먼저 알아둘 한계",
        "items": [
          "RTX 30/40, AMD, Mac은 주 카드로 불가",
          "0.x 버전이라 변경 가능성 있음",
          "Linux 압축 파일은 Ubuntu 22.04에서 실행되지 않음",
          "주로 Linux x64에서 시험한다고 안내"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "흔한 실수",
        "items": [
          "**Ubuntu 22.04에서 배포용 Linux 압축 파일 사용.** glibc 2.38이 필요합니다. 소스에서 빌드하거나 컨테이너 이미지를 쓰십시오([플랫폼](https://github.com/jesdga95/basalt/blob/main/docs/platforms.md)).",
          "**cuBLAS 13 누락.** 압축 파일에는 CUDA 라이브러리가 없으며 `basalt doctor`가 누락 항목을 알려 줍니다.",
          "**오래된 Linux 615 드라이버.** 플랫폼 안내에 따르면 615.71.09 이전 버전은 응답이 끝없이 반복되므로 업데이트해야 합니다.",
          "**RTX Spark에서 잘못된 파일.** Windows on Arm에는 `windows-arm64`가 필요합니다.",
          "**Qwen3.6-35B-A3B 기본 포함 기대.** 0.12.0부터 기본 빌드에서 빠졌습니다."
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
            "엔진": "[Strata](/ko/power-local-llm/strata-review)",
            "실행 환경": "Mac · Win · Linux",
            "선택할 상황": "설치 프로그램이 있고 지원 카드가 넓은 앱을 원한다"
          },
          {
            "엔진": "[llama.cpp](/ko/power-local-llm/llama-cpp-explained)",
            "실행 환경": "Mac · Win · Linux",
            "선택할 상황": "거의 모든 컴퓨터에서 거의 모든 GGUF 모델을 쓰고 싶다"
          },
          {
            "엔진": "[vLLM](/ko/power-local-llm/vllm-explained)",
            "실행 환경": "Linux",
            "선택할 상황": "많은 사용자를 동시에 상대한다"
          },
          {
            "엔진": "[Splash](/ko/power-local-llm/splash-review)",
            "실행 환경": "Apple M3+",
            "선택할 상황": "최신 Mac을 쓴다"
          }
        ],
        "note": "[로컬 AI 추론 엔진 8종 비교](/ko/local-llms/local-ai-engines-compared)"
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Basalt는 8GB 카드에서 35B 모델을 실행할 수 있습니까?",
            "a": "모델 가이드는 6~8GB 카드용 커뮤니티 Qwen4-35B-A3B 팩을 안내하며, 담기지 않는 부분은 RAM에 둡니다. 8GB 예시는 32,768 토큰 컨텍스트를 사용합니다."
          },
          {
            "q": "Basalt는 무료인가요?",
            "a": "네, MIT 라이선스 오픈 소스입니다."
          },
          {
            "q": "RTX 3090이나 4090에서 되나요?",
            "a": "주 카드로는 안 됩니다. Blackwell용이며 이전 카드는 일부 다중 GPU 빌드에서 보조만 합니다."
          },
          {
            "q": "AMD나 Mac에서도 됩니까?",
            "a": "아닙니다. 주 카드는 Nvidia Blackwell이어야 하며 빌드는 Linux와 Windows용입니다."
          },
          {
            "q": "Mac용 Basalt 프로젝트와 같은 것인가요?",
            "a": "아니요. 이것은 Jesús Gulfo의 Nvidia 엔진이며 같은 이름의 Mac 프로젝트는 별개입니다."
          }
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "links": [
          {
            "url": "https://github.com/jesdga95/basalt",
            "title": "Basalt on GitHub",
            "description": "소스 코드, README, 라이선스."
          },
          {
            "url": "https://github.com/jesdga95/basalt/blob/main/docs/platforms.md",
            "title": "Basalt platforms",
            "description": "지원하는 GPU, 운영체제, 구성."
          },
          {
            "url": "https://github.com/jesdga95/basalt/blob/main/docs/models/index.md",
            "title": "Basalt models",
            "description": "이 엔진이 실행하는 모델."
          },
          {
            "url": "https://basaltllm.com",
            "title": "basaltllm.com",
            "description": "프로젝트 자체 웹사이트."
          },
          {
            "url": "https://github.com/jesdga95/basalt/releases/tag/v0.12.0",
            "title": "Basalt 0.12.0 릴리스",
            "description": "버전 번호, 날짜, 변경 사항."
          },
          {
            "url": "https://github.com/jesdga95/basalt/blob/main/docs/models/qwen4-35b-a3b.md",
            "title": "Qwen4-35B-A3B 모델 가이드",
            "description": "팩 크기와 대상 카드."
          },
          {
            "url": "https://github.com/jesdga95/basalt/blob/main/docs/install.md",
            "title": "설치 가이드",
            "description": "설치 순서와 점검 방법."
          }
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[로컬 AI 추론 엔진 8종 비교](/ko/local-llms/local-ai-engines-compared)",
          "[또 다른 새 엔진 리뷰](/ko/power-local-llm/splash-review)",
          "[로컬 LLM에 필요한 VRAM](/ko/local-llms/how-much-vram-local-llm)"
        ]
      }
    },
    "twitterDescription": "Basalt 리뷰: Nvidia Blackwell용 무료 추론 엔진으로, 모델 가이드에 6~24GB용 Qwen4 35B 팩이 올라 있습니다. 다운로드, 설치 순서, 하드웨어 조건을 정리했습니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "Basalt를 써 볼 이유는 무엇입니까?",
        "answer": "35B MoE 모델을 작은 Blackwell 카드에 올릴 수 있기 때문입니다. 프로젝트의 모델 가이드는 VRAM 6~24GB용 Qwen4-35B-A3B 팩을 안내하며 나머지는 RAM에 둡니다.",
        "bullets": [
          "무료 오픈 소스(MIT)",
          "OpenAI·Anthropic 호환 API와 웹 콘솔",
          "Linux, Windows, DGX Spark, RTX Spark 지원"
        ],
        "updatedDate": "2027-01"
      }
    }
  }
}
