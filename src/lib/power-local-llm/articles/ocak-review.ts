// Ocak Review: no Mac or ARM build, Vulkan 1.3 needed, one-line install scripts
// Slug: ocak-review
// Companion to: koboldcpp-review, lemonade-review, candle-vllm-review, ollama-review
// Sources (all read 2026-12-25, no hands-on testing): ocak.mechres.dev (robots.txt allows all agents),
// github.com/Mechres/ocak (README, docs/SERVER.md, LICENSE), GitHub release v0.22.1 of 2026-12-31 (re-read 2027-01-01).
// Research notes: docs/name-search-facts/ocak.md. No founder badge.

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
    "theme": "Overview & Reference",
    "originalSource": "https://ocak.mechres.dev/",
    "nugget": {
      "angle": "own GPU kernels",
      "fact": "The README says Ocak runs GGUF models on AMD, NVIDIA and Intel GPUs through its own Vulkan compute kernels, with no CUDA, ROCm or llama.cpp needed to build or run.",
      "sourceUrl": "https://github.com/Mechres/ocak",
      "readDate": "2027-01-01"
    },
    "title": "Ocak Review: Rust LLM Engine for AMD, NVIDIA and Intel",
    "seoTitle": "Ocak Review: Rust LLM Engine for AMD, NVIDIA and Intel",
    "intro": "Ocak is a free, open-source LLM inference engine and API server written in Rust. Its main strength, according to the maker: it runs GGUF models on AMD, NVIDIA and Intel graphics cards through its own Vulkan code, without CUDA, ROCm or llama.cpp. This review is based on the [official site](https://ocak.mechres.dev/) and the [GitHub repository](https://github.com/Mechres/ocak), read on 1 January 2027.",
    "metaDescription": "Ocak review: a free Rust LLM engine with its own Vulkan kernels that runs GGUF models on AMD, NVIDIA and Intel cards. Setup, hardware and limits.",
    "twitterDescription": "Ocak review: own Vulkan code instead of CUDA or ROCm, setup steps, hardware needs, model support and alternatives.",
    "audience": "People with an AMD, Intel or NVIDIA graphics card on Windows or Linux who want to know what Ocak needs, what it installs and which claims are the maker’s own.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Ocak review",
    "targetKeywords": [
      "ocak llm engine",
      "ocak vulkan inference",
      "ocak rust llm server",
      "ocak github",
      "ocak openai compatible",
      "ocak windows linux",
      "vulkan gguf engine"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**According to its maker, Ocak runs GGUF models on AMD, NVIDIA and Intel cards through its own Vulkan code, with no CUDA, ROCm or llama.cpp to install.** **It runs on Windows and Linux on x86-64 and needs a Vulkan 1.3 driver, with a CPU mode as fallback.**",
    "quickAnswerTop": {
      "en": {
        "question": "Will Ocak run on my computer?",
        "answer": "Yes on a Windows or Linux PC with an x86-64 processor: the README says Ocak needs a Vulkan 1.3 graphics driver, or you can use its CPU backend. The site says there is no macOS or Apple Silicon version and no ARM64 binary.",
        "bullets": [
          "It is free and open source under the MIT license.",
          "The README lists installers for Linux and Windows and a build from source.",
          "The server listens on 127.0.0.1, port 8090 by default."
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "Quick Answer",
        "anchor": "quick-answer"
      },
      {
        "label": "Before You Install Ocak",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is Ocak?",
        "anchor": "what-is-ocak"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "How to Set Up Ocak",
        "anchor": "setup"
      },
      {
        "label": "Platforms and Graphics Cards",
        "anchor": "platforms"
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
        "label": "Install Scripts, Network and Access",
        "anchor": "security"
      },
      {
        "label": "Common Mistakes",
        "anchor": "common-mistakes"
      },
      {
        "label": "Who Should Use It",
        "anchor": "who-should-use"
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
            "text": "Ocak is a Rust program that loads GGUF model files onto your graphics card through Vulkan and serves them to your other apps over a local API."
          },
          {
            "type": "plain-terms",
            "text": "You start one server, open its web page or point an OpenAI-style client at it, and the models run on your own graphics card."
          }
        ],
        "items": [
          "Current release: version 0.22.1, published on 31 December 2026 on GitHub.",
          "Graphics: its own Vulkan code for AMD, NVIDIA and Intel cards; no CUDA or ROCm needed.",
          "Platforms: Windows and Linux on x86-64.",
          "Cost: free under the MIT license."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum has not hands-on tested Ocak. This review rests on the project’s published sources, read on 1 January 2027; speed figures are the maker’s own."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install Ocak",
        "content": "**Check your system and read the install script before you run it.**",
        "items": [
          "System: Windows or Linux with an x86-64 processor; the [site](https://ocak.mechres.dev/) says there is no macOS or Apple Silicon version and no ARM64 binary.",
          "Graphics driver: the [README](https://github.com/Mechres/ocak) asks for Vulkan 1.3 with 8-bit integer and 8-bit storage support; `--backend cpu` is the slower fallback. Older cards without 16-bit float, such as the GTX 750 Ti, also work, except with Qwen4.",
          "Install command: the one-line installers pipe a script from GitHub into your shell; open `install.sh` or `install.ps1` in the repository first.",
          "Maker: the site names no company or person as operator and we found no privacy policy or imprint."
        ]
      },
      "overview": {
        "id": "what-is-ocak",
        "title": "What Is Ocak?",
        "content": [
          "**Ocak is an LLM inference engine and API server, not a chat app on its own: it loads the model and your other tools do the talking.** According to the [README](https://github.com/Mechres/ocak), it is written from scratch in Rust and runs GGUF models on the graphics card through its own Vulkan compute code, with an optional HIP backend on Linux and an x86-64 CPU fallback. The source is on GitHub under the MIT license.",
          "The server offers OpenAI-style chat, completions, embeddings and audio endpoints and Anthropic-style messages, and a built-in web page at `/ui` with chat, a model menu and a Hugging Face download page. The command `ocak connect` writes settings for Claude Code, OpenCode and Pi; the README says Codex is not supported.",
          "Models outside its 50 listed architectures can be served through a managed `llama-server` bridge, according to the README, which needs a llama.cpp build on your machine."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**Ocak ships as one-line installers for Linux and Windows, as archives on GitHub and as source code.**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "Linux installer",
            "How to get it": "`curl -fsSL` of `install.sh` from the [repository](https://github.com/Mechres/ocak), piped into `sh`; installs `ocak` and `ocakd` into `~/.local/bin`"
          },
          {
            "Option": "Windows installer",
            "How to get it": "`irm` of `install.ps1`, piped into `iex`; installs into `%LOCALAPPDATA%\\Programs\\Ocak` and adds it to PATH"
          },
          {
            "Option": "Archives",
            "How to get it": "`x86_64` `.tar.gz` (Linux) or `.zip` (Windows) on [GitHub Releases](https://github.com/Mechres/ocak/releases), with `SHA256SUMS.txt`"
          },
          {
            "Option": "Build from source",
            "How to get it": "Rust (stable), a Vulkan 1.3 driver and `glslc` or `glslangValidator`; `cargo build --release`"
          },
          {
            "Option": "Website",
            "How to get it": "[ocak.mechres.dev](https://ocak.mechres.dev/)"
          },
          {
            "Option": "Source code",
            "How to get it": "[GitHub](https://github.com/Mechres/ocak), MIT license"
          },
          {
            "Option": "Privacy policy",
            "How to get it": "None found; the site FAQ says there is no telemetry"
          },
          {
            "Option": "Price",
            "How to get it": "Free"
          }
        ],
        "note": "Commands and paths per the README, read on 1 January 2027. The latest release is 0.22.1 of 31 December 2026."
      },
      "setup": {
        "id": "setup",
        "title": "How to Set Up Ocak",
        "content": [
          "**The order follows the README.**"
        ],
        "numberedItems": [
          "Install with the one-line script or unpack the archive from GitHub Releases.",
          "Run `ocak hw` to see what Ocak detects on your machine.",
          "Run `ocak chat`, or start `ocakd` and open `http://127.0.0.1:8090`; both offer two or three models that suit your card, RAM and free disk space.",
          "Check a model before downloading with `ocak assess owner/repo:Q4_K_M`, then fetch it with `ocak pull owner/repo`.",
          "Point an OpenAI-compatible client at `http://127.0.0.1:8090/v1`, or run `ocak connect claude` for Claude Code."
        ]
      },
      "platforms": {
        "id": "platforms",
        "title": "Platforms and Graphics Cards",
        "content": [
          "**Ocak targets Vulkan on Windows and Linux, and the README names the cards it was verified on.** The maker develops on an AMD Radeon RX 6700 XT with 12 GB; the README also lists other AMD cards, Intel Iris Xe and NVIDIA cards, and says the Windows checks used an RTX 3080 Ti and an RX 7600 XT.",
          "The HIP backend for AMD is developed on Linux; the README calls it experimental on Windows. Live load, temperature and power readings work for NVIDIA cards on Windows, not yet for AMD and Intel cards there."
        ],
        "items": [
          "The README’s speed tables and its comparison with llama.cpp come from the maker’s own test machine.",
          "Open issues are reports from users: a device-lost error on an RDNA4 card and an out-of-memory error on a 16 GB card at very long context."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Local Model Support",
        "columns": [
          "Feature",
          "What the README says"
        ],
        "rows": [
          {
            "Feature": "Format",
            "What the README says": "GGUF files, such as from Hugging Face"
          },
          {
            "Feature": "Architectures",
            "What the README says": "50 run natively"
          },
          {
            "Feature": "Families",
            "What the README says": "Qwen, Gemma, Llama, gpt-oss, Mistral and more"
          },
          {
            "Feature": "Other models",
            "What the README says": "Through a managed llama-server bridge"
          },
          {
            "Feature": "Inputs",
            "What the README says": "Text; image and audio on some models"
          }
        ],
        "note": "Source: [README](https://github.com/Mechres/ocak), read on 1 January 2027. The bridge needs a llama.cpp build on your machine."
      },
      "usage": {
        "id": "usage-examples",
        "title": "Usage Examples",
        "items": [
          "**Coding agent on your own card.** `ocak connect claude` writes the Claude Code settings; `opencode` and `pi` work the same way.",
          "**One question without a server.** `ocak run --model <file.gguf> --prompt \"...\"` prints the answer.",
          "**Large mixture-of-experts models.** According to the v0.22.1 notes, gpt-oss-120b runs on a 12 GB card with 32 GB of RAM and an NVMe SSD, at a few tokens per second."
        ]
      },
      "security": {
        "id": "security",
        "title": "Install Scripts, Network and Access",
        "content": [
          "**The one-line installers run a script downloaded from GitHub, so read it first.** The README says the installer checks `SHA256SUMS.txt`, and you can download the archive instead.",
          "According to the site FAQ, Ocak has no telemetry or background network calls and contacts huggingface.co only when you pull, assess or download models. By default `ocakd` listens on 127.0.0.1 and accepts only loopback Host headers; an optional `--api-key` protects it, and binding a non-loopback address needs a key, per the server documentation."
        ],
        "items": [
          "The site has no privacy policy, terms or imprint page that we could find.",
          "`ocak connect` keeps a `.ocak-backup` copy of the settings file before its first change, according to the README."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "items": [
          "**Building with an old shader compiler.** The README says the packaged ones on Ubuntu 22.04 and 24.04 are too old; use `glslc` from the Vulkan SDK.",
          "**Expecting Codex to work.** `ocak connect` does not support it.",
          "**Opening the server to the network without a key.** Binding a non-loopback address needs `--api-key`.",
          "**Using HIP on Windows.** The README calls it experimental and recommends Vulkan."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Who Should Use It",
        "items": [
          "**Windows or Linux users with an AMD, Intel or NVIDIA card** who want a GPU engine without installing CUDA or ROCm.",
          "**Developers who point Claude Code, OpenCode or an OpenAI client at a local model** and want one server for it.",
          "**Tinkerers who read Rust and shader code** and like to compare engines on their own card."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competitors and Alternatives",
        "columns": [
          "Tool",
          "Type",
          "Key difference"
        ],
        "rows": [
          {
            "Tool": "[KoboldCpp](/power-local-llm/koboldcpp-review)",
            "Type": "Desktop app and server",
            "Key difference": "Based on llama.cpp, with a web interface and many supported model formats"
          },
          {
            "Tool": "[Lemonade](/power-local-llm/lemonade-review)",
            "Type": "Local model server",
            "Key difference": "OpenAI-compatible server for Windows and Linux, tuned for AMD hardware"
          },
          {
            "Tool": "[candle-vllm](/power-local-llm/candle-vllm-review)",
            "Type": "Rust engine",
            "Key difference": "Rust inference server built on the Candle library"
          },
          {
            "Tool": "[Ollama](/power-local-llm/ollama-review)",
            "Type": "Runtime",
            "Key difference": "Command-line runtime with a model library and an OpenAI-compatible API"
          }
        ],
        "note": "Based on our reviews and the projects’ own descriptions."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Does Ocak run on a Mac or on an ARM computer?",
            "a": "No. The site says there is no macOS or Apple Silicon version and no ARM64 binary; only Windows and Linux on x86-64 are offered."
          },
          {
            "q": "Does it need CUDA or ROCm?",
            "a": "No. The README says it builds and runs with its own Vulkan code, without CUDA, ROCm or llama.cpp; ROCm is needed only for the optional HIP backend on Linux."
          },
          {
            "q": "Can I use it with Claude Code?",
            "a": "Yes. The README says `ocak connect claude` writes the Claude Code settings for the local server; Codex is not supported."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Ocak is a good fit if you run Windows or Linux on x86-64 and want a Rust engine with its own Vulkan code for your AMD, NVIDIA or Intel card. Check the Vulkan requirement first, read the install script before you run it, and treat the speed numbers as the maker’s own."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Ocak website](https://ocak.mechres.dev/) — read on 1 January 2027.",
          "[GitHub repository](https://github.com/Mechres/ocak) — README, server documentation and license, read on 1 January 2027.",
          "[GitHub release v0.22.1](https://github.com/Mechres/ocak/releases/tag/v0.22.1) — published on 31 December 2026, release notes."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[KoboldCpp: Review](/power-local-llm/koboldcpp-review) — Desktop app and server.",
          "[Lemonade: Review](/power-local-llm/lemonade-review) — Local model server.",
          "[candle-vllm: Review](/power-local-llm/candle-vllm-review) — Rust engine.",
          "[Ollama: Review](/power-local-llm/ollama-review) — Runtime.",
          "[Local LLM Software Directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Ocak Review: Rust LLM Engine for AMD, NVIDIA and Intel",
      "description": "Ocak review: a free Rust LLM engine with its own Vulkan kernels that runs GGUF models on AMD, NVIDIA and Intel cards. Setup, hardware and limits.",
      "url": "https://www.promptquorum.com/power-local-llm/ocak-review",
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
      "audience": {
        "@type": "Audience",
        "audienceType": "People who run local AI models on their own PC"
      },
      "about": [
        {
          "@type": "SoftwareApplication",
          "name": "Ocak",
          "applicationCategory": "DeveloperApplication",
          "operatingSystem": "Windows, Linux",
          "softwareVersion": "0.22.1",
          "license": "https://opensource.org/licenses/MIT",
          "url": "https://ocak.mechres.dev/",
          "offers": {
            "@type": "Offer",
            "price": 0,
            "priceCurrency": "USD"
          }
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/ocak-review"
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
          "name": "Ocak Review",
          "item": "https://www.promptquorum.com/power-local-llm/ocak-review"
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
    "theme": "Overview & Reference",
    "title": "Ocak Rezension: Rust-LLM-Engine für AMD, NVIDIA und Intel",
    "seoTitle": "Ocak Rezension: Rust-LLM-Engine für AMD, NVIDIA und Intel",
    "intro": "Ocak ist eine kostenlose, quelloffene LLM-Inferenz-Engine mit API-Server, geschrieben in Rust. Der besondere Punkt laut Hersteller: Sie führt GGUF-Modelle auf Grafikkarten von AMD, NVIDIA und Intel über eigenen Vulkan-Code aus, ohne CUDA, ROCm oder llama.cpp. Diese Rezension stützt sich auf die [offizielle Website](https://ocak.mechres.dev/) und das [GitHub-Repository](https://github.com/Mechres/ocak), gelesen am 1. Januar 2027.",
    "metaDescription": "Ocak Rezension: kostenlose Rust-LLM-Engine mit eigenen Vulkan-Kernels, die GGUF-Modelle auf AMD, NVIDIA und Intel ausführt. Einrichtung und Grenzen.",
    "twitterDescription": "Ocak Rezension: eigener Vulkan-Code statt CUDA oder ROCm, Einrichtung, Hardware, Modelle und Alternativen.",
    "audience": "Menschen mit AMD-, Intel- oder NVIDIA-Grafikkarte unter Windows oder Linux, die wissen möchten, was Ocak braucht, was es installiert und welche Angaben vom Hersteller selbst stammen.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Ocak Rezension",
    "targetKeywords": [
      "ocak llm engine",
      "ocak vulkan inferenz",
      "ocak rust llm server",
      "ocak github",
      "ocak openai kompatibel",
      "ocak windows linux",
      "vulkan gguf engine"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Laut Hersteller führt Ocak GGUF-Modelle auf Karten von AMD, NVIDIA und Intel über eigenen Vulkan-Code aus, ohne dass CUDA, ROCm oder llama.cpp nötig sind.** **Es läuft unter Windows und Linux auf x86-64 und braucht einen Vulkan-1.3-Treiber, mit einem CPU-Modus als Rückfalloption.**",
    "quickAnswerTop": {
      "de": {
        "question": "Läuft Ocak auf meinem Computer?",
        "answer": "Ja auf einem Windows- oder Linux-PC mit x86-64-Prozessor: Laut README braucht Ocak einen Vulkan-1.3-Grafiktreiber, alternativ gibt es das CPU-Backend. Laut Website gibt es keine Version für macOS oder Apple Silicon und kein ARM64-Programm.",
        "bullets": [
          "Es ist kostenlos und quelloffen unter der MIT-Lizenz.",
          "Das README nennt Installer für Linux und Windows sowie den Bau aus dem Quellcode.",
          "Der Server lauscht standardmäßig auf 127.0.0.1, Port 8090."
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "Kurzantwort",
        "anchor": "quick-answer"
      },
      {
        "label": "Bevor Sie Ocak installieren",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist Ocak?",
        "anchor": "what-is-ocak"
      },
      {
        "label": "Bezugsquelle",
        "anchor": "get-it"
      },
      {
        "label": "So richten Sie Ocak ein",
        "anchor": "setup"
      },
      {
        "label": "Plattformen und Grafikkarten",
        "anchor": "platforms"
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
        "label": "Installationsskripte, Netzwerk und Zugriff",
        "anchor": "security"
      },
      {
        "label": "Häufige Fehler",
        "anchor": "common-mistakes"
      },
      {
        "label": "Für wen sich das eignet",
        "anchor": "who-should-use"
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
            "text": "Ocak ist ein Rust-Programm, das GGUF-Modelldateien über Vulkan auf Ihre Grafikkarte lädt und Ihren anderen Apps über eine lokale API bereitstellt."
          },
          {
            "type": "plain-terms",
            "text": "Sie starten einen Server, öffnen seine Webseite oder richten einen OpenAI-kompatiblen Client darauf, und die Modelle laufen auf Ihrer eigenen Grafikkarte."
          }
        ],
        "items": [
          "Aktuelle Version: 0.22.1, am 31. Dezember 2026 auf GitHub veröffentlicht.",
          "Grafik: eigener Vulkan-Code für Karten von AMD, NVIDIA und Intel; weder CUDA noch ROCm nötig.",
          "Plattformen: Windows und Linux auf x86-64.",
          "Preis: kostenlos unter der MIT-Lizenz."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum hat Ocak nicht selbst ausprobiert. Diese Rezension beruht auf den veröffentlichten Quellen des Projekts, gelesen am 1. Januar 2027; Geschwindigkeitswerte stammen vom Hersteller."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Bevor Sie Ocak installieren",
        "content": "**Prüfen Sie Ihr System und lesen Sie das Installationsskript, bevor Sie es ausführen.**",
        "items": [
          "System: Windows oder Linux mit x86-64-Prozessor; laut [Website](https://ocak.mechres.dev/) gibt es keine Version für macOS oder Apple Silicon und kein ARM64-Programm.",
          "Grafiktreiber: Das [README](https://github.com/Mechres/ocak) verlangt Vulkan 1.3 mit 8-Bit-Integer- und 8-Bit-Speicher-Unterstützung; `--backend cpu` ist der langsamere Ausweg. Ältere Karten ohne 16-Bit-Float wie die GTX 750 Ti laufen ebenfalls, außer mit Qwen4.",
          "Installationsbefehl: Die Einzeiler leiten ein Skript von GitHub direkt in Ihre Shell; öffnen Sie vorher `install.sh` oder `install.ps1` im Repository.",
          "Anbieter: Die Website nennt weder Firma noch Person als Betreiber, und wir fanden weder Datenschutzerklärung noch Impressum."
        ]
      },
      "overview": {
        "id": "what-is-ocak",
        "title": "Was ist Ocak?",
        "content": [
          "**Ocak ist eine LLM-Inferenz-Engine mit API-Server und keine eigenständige Chat-App: Es lädt das Modell, Ihre anderen Werkzeuge führen das Gespräch.** Laut [README](https://github.com/Mechres/ocak) ist es von Grund auf in Rust geschrieben und führt GGUF-Modelle über eigenen Vulkan-Compute-Code auf der Grafikkarte aus, mit optionalem HIP-Backend unter Linux und einem x86-64-CPU-Ausweichmodus. Der Quellcode liegt auf GitHub unter der MIT-Lizenz.",
          "Der Server bietet Endpunkte im OpenAI-Stil für Chat, Completions, Embeddings und Audio, Nachrichten im Anthropic-Stil und eine eingebaute Webseite unter `/ui` mit Chat, Modellmenü und einer Download-Seite für Hugging Face. Der Befehl `ocak connect` schreibt Einstellungen für Claude Code, OpenCode und Pi; Codex wird laut README nicht unterstützt.",
          "Modelle außerhalb der 50 genannten Architekturen lassen sich laut README über eine verwaltete `llama-server`-Brücke bedienen, die einen llama.cpp-Build auf Ihrem Rechner voraussetzt."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquelle",
        "content": [
          "**Ocak gibt es als Einzeiler-Installer für Linux und Windows, als Archive auf GitHub und als Quellcode.**"
        ],
        "columns": [
          "Option",
          "Bezug"
        ],
        "rows": [
          {
            "Option": "Linux-Installer",
            "Bezug": "`curl -fsSL` auf `install.sh` aus dem [Repository](https://github.com/Mechres/ocak), per Pipe an `sh`; installiert `ocak` und `ocakd` nach `~/.local/bin`"
          },
          {
            "Option": "Windows-Installer",
            "Bezug": "`irm` auf `install.ps1`, per Pipe an `iex`; installiert nach `%LOCALAPPDATA%\\Programs\\Ocak` und ergänzt PATH"
          },
          {
            "Option": "Archive",
            "Bezug": "`x86_64`-`.tar.gz` (Linux) oder `.zip` (Windows) bei [GitHub Releases](https://github.com/Mechres/ocak/releases), mit `SHA256SUMS.txt`"
          },
          {
            "Option": "Aus Quellcode bauen",
            "Bezug": "Rust (stable), ein Vulkan-1.3-Treiber und `glslc` oder `glslangValidator`; `cargo build --release`"
          },
          {
            "Option": "Website",
            "Bezug": "[ocak.mechres.dev](https://ocak.mechres.dev/)"
          },
          {
            "Option": "Quellcode",
            "Bezug": "[GitHub](https://github.com/Mechres/ocak), MIT-Lizenz"
          },
          {
            "Option": "Datenschutzerklärung",
            "Bezug": "Keine gefunden; laut FAQ der Website gibt es keine Telemetrie"
          },
          {
            "Option": "Preis",
            "Bezug": "Kostenlos"
          }
        ],
        "note": "Befehle und Pfade laut README, gelesen am 1. Januar 2027. Die neueste Version ist 0.22.1 vom 31. Dezember 2026."
      },
      "setup": {
        "id": "setup",
        "title": "So richten Sie Ocak ein",
        "content": [
          "**Die Reihenfolge folgt dem README.**"
        ],
        "numberedItems": [
          "Mit dem Einzeiler installieren oder das Archiv von GitHub Releases entpacken.",
          "`ocak hw` ausführen und prüfen, was Ocak auf Ihrem Rechner erkennt.",
          "`ocak chat` starten oder `ocakd` starten und `http://127.0.0.1:8090` öffnen; beides schlägt zwei oder drei Modelle vor, die zu Karte, RAM und freiem Speicherplatz passen.",
          "Vor dem Download mit `ocak assess owner/repo:Q4_K_M` prüfen, dann mit `ocak pull owner/repo` laden.",
          "Einen OpenAI-kompatiblen Client auf `http://127.0.0.1:8090/v1` richten oder für Claude Code `ocak connect claude` ausführen."
        ]
      },
      "platforms": {
        "id": "platforms",
        "title": "Plattformen und Grafikkarten",
        "content": [
          "**Ocak setzt unter Windows und Linux auf Vulkan, und das README nennt die Karten, auf denen es geprüft wurde.** Der Hersteller entwickelt auf einer AMD Radeon RX 6700 XT mit 12 GB; das README nennt außerdem weitere AMD-Karten, Intel Iris Xe und NVIDIA-Karten und gibt für die Windows-Prüfungen eine RTX 3080 Ti und eine RX 7600 XT an.",
          "Das HIP-Backend für AMD wird unter Linux entwickelt; unter Windows nennt das README es experimentell. Live-Werte zu Last, Temperatur und Leistung gibt es unter Windows für NVIDIA-Karten, dort noch nicht für AMD und Intel."
        ],
        "items": [
          "Die Geschwindigkeitstabellen im README und der Vergleich mit llama.cpp stammen vom Testrechner des Herstellers.",
          "Offene Issues sind Nutzerberichte: ein Device-Lost-Fehler auf einer RDNA4-Karte und ein Speichermangel auf einer 16-GB-Karte bei sehr langem Kontext."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Unterstützung lokaler Modelle",
        "columns": [
          "Merkmal",
          "Laut README"
        ],
        "rows": [
          {
            "Merkmal": "Format",
            "Laut README": "GGUF-Dateien, etwa von Hugging Face"
          },
          {
            "Merkmal": "Architekturen",
            "Laut README": "50 laufen nativ"
          },
          {
            "Merkmal": "Familien",
            "Laut README": "Qwen, Gemma, Llama, gpt-oss, Mistral u. a."
          },
          {
            "Merkmal": "Andere Modelle",
            "Laut README": "Über eine verwaltete llama-server-Brücke"
          },
          {
            "Merkmal": "Eingaben",
            "Laut README": "Text; Bild und Audio bei manchen Modellen"
          }
        ],
        "note": "Quelle: [README](https://github.com/Mechres/ocak), gelesen am 1. Januar 2027. Die Brücke braucht einen llama.cpp-Build auf Ihrem Rechner."
      },
      "usage": {
        "id": "usage-examples",
        "title": "Anwendungsbeispiele",
        "items": [
          "**Coding-Agent auf der eigenen Karte.** `ocak connect claude` schreibt die Einstellungen für Claude Code; `opencode` und `pi` funktionieren genauso.",
          "**Eine Frage ohne Server.** `ocak run --model <datei.gguf> --prompt \"...\"` gibt die Antwort aus.",
          "**Große Mixture-of-Experts-Modelle.** Laut den Notizen zu v0.22.1 läuft gpt-oss-120b auf einer 12-GB-Karte mit 32 GB RAM und NVMe-SSD mit wenigen Tokens pro Sekunde."
        ]
      },
      "security": {
        "id": "security",
        "title": "Installationsskripte, Netzwerk und Zugriff",
        "content": [
          "**Die Einzeiler-Installer führen ein von GitHub geladenes Skript aus, lesen Sie es also vorher.** Laut README prüft der Installer `SHA256SUMS.txt`, und Sie können stattdessen das Archiv herunterladen.",
          "Laut FAQ der Website hat Ocak keine Telemetrie und keine Netzwerkzugriffe im Hintergrund und kontaktiert huggingface.co nur, wenn Sie Modelle laden, prüfen oder herunterladen. Standardmäßig lauscht `ocakd` auf 127.0.0.1 und akzeptiert nur Loopback-Host-Header; ein optionales `--api-key` schützt den Zugriff, und eine Nicht-Loopback-Adresse erfordert laut Server-Dokumentation einen Schlüssel."
        ],
        "items": [
          "Wir haben auf der Website keine Datenschutzerklärung, Bedingungen oder Impressumsseite gefunden.",
          "`ocak connect` legt laut README vor der ersten Änderung eine Kopie `.ocak-backup` der Einstellungsdatei an."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "items": [
          "**Mit altem Shader-Compiler bauen.** Laut README sind die Paketversionen unter Ubuntu 22.04 und 24.04 zu alt; nehmen Sie `glslc` aus dem Vulkan SDK.",
          "**Codex erwarten.** `ocak connect` unterstützt Codex nicht.",
          "**Den Server ohne Schlüssel ins Netz öffnen.** Eine Nicht-Loopback-Adresse braucht `--api-key`.",
          "**HIP unter Windows nutzen.** Das README nennt es experimentell und empfiehlt Vulkan."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Für wen sich das eignet",
        "items": [
          "**Windows- oder Linux-Nutzer mit AMD-, Intel- oder NVIDIA-Karte,** die eine GPU-Engine ohne CUDA oder ROCm wollen.",
          "**Entwickler, die Claude Code, OpenCode oder einen OpenAI-Client auf ein lokales Modell richten** und dafür einen Server wollen.",
          "**Tüftler, die Rust- und Shader-Code lesen** und Engines gern auf der eigenen Karte vergleichen."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Wettbewerber und Alternativen",
        "columns": [
          "Werkzeug",
          "Art",
          "Wichtigster Unterschied"
        ],
        "rows": [
          {
            "Werkzeug": "[KoboldCpp](/de/power-local-llm/koboldcpp-review)",
            "Art": "Desktop-App und Server",
            "Wichtigster Unterschied": "Auf llama.cpp aufgebaut, mit Weboberfläche und vielen unterstützten Modellformaten"
          },
          {
            "Werkzeug": "[Lemonade](/de/power-local-llm/lemonade-review)",
            "Art": "Lokaler Modellserver",
            "Wichtigster Unterschied": "OpenAI-kompatibler Server für Windows und Linux, auf AMD-Hardware abgestimmt"
          },
          {
            "Werkzeug": "[candle-vllm](/de/power-local-llm/candle-vllm-review)",
            "Art": "Rust-Engine",
            "Wichtigster Unterschied": "Rust-Inferenzserver auf Basis der Bibliothek Candle"
          },
          {
            "Werkzeug": "[Ollama](/de/power-local-llm/ollama-review)",
            "Art": "Laufzeitumgebung",
            "Wichtigster Unterschied": "Kommandozeilen-Runtime mit Modellbibliothek und OpenAI-kompatibler API"
          }
        ],
        "note": "Auf Basis unserer Rezensionen und der Beschreibungen der Projekte."
      },
      "faq": {
        "id": "faq",
        "title": "Häufig gestellte Fragen",
        "faqs": [
          {
            "q": "Läuft Ocak auf einem Mac oder einem ARM-Computer?",
            "a": "Nein. Laut Website gibt es keine Version für macOS oder Apple Silicon und kein ARM64-Programm; angeboten werden nur Windows und Linux auf x86-64."
          },
          {
            "q": "Braucht es CUDA oder ROCm?",
            "a": "Nein. Laut README wird es mit eigenem Vulkan-Code gebaut und ausgeführt, ohne CUDA, ROCm oder llama.cpp; ROCm braucht nur das optionale HIP-Backend unter Linux."
          },
          {
            "q": "Kann ich es mit Claude Code nutzen?",
            "a": "Ja. Laut README schreibt `ocak connect claude` die Claude-Code-Einstellungen für den lokalen Server; Codex wird nicht unterstützt."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "Ocak passt gut, wenn Sie Windows oder Linux auf x86-64 nutzen und eine Rust-Engine mit eigenem Vulkan-Code für Ihre Karte von AMD, NVIDIA oder Intel suchen. Prüfen Sie zuerst die Vulkan-Anforderung, lesen Sie das Installationsskript vor dem Ausführen und betrachten Sie die Geschwindigkeitswerte als Herstellerangaben."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Ocak-Website](https://ocak.mechres.dev/) — gelesen am 1. Januar 2027.",
          "[GitHub-Repository](https://github.com/Mechres/ocak) — README, Serverdokumentation und Lizenz, gelesen am 1. Januar 2027.",
          "[GitHub-Release v0.22.1](https://github.com/Mechres/ocak/releases/tag/v0.22.1) — veröffentlicht am 31. Dezember 2026, Release Notes."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterführende Artikel",
        "items": [
          "[KoboldCpp: Rezension](/de/power-local-llm/koboldcpp-review) — Desktop-App und Server.",
          "[Lemonade: Rezension](/de/power-local-llm/lemonade-review) — Lokaler Modellserver.",
          "[candle-vllm: Rezension](/de/power-local-llm/candle-vllm-review) — Rust-Engine.",
          "[Ollama: Rezension](/de/power-local-llm/ollama-review) — Laufzeitumgebung.",
          "[Verzeichnis lokaler LLM-Software](/de/directory) — der vollständige Katalog lokaler KI-Werkzeuge."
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
    "theme": "Overview & Reference",
    "title": "Ocak Reseña: motor LLM en Rust para AMD, NVIDIA e Intel",
    "seoTitle": "Ocak Reseña: motor LLM en Rust para AMD, NVIDIA e Intel",
    "intro": "Ocak es un motor de inferencia LLM y servidor de API gratuito y de código abierto escrito en Rust. Su punto fuerte, según el autor: ejecuta modelos GGUF en tarjetas AMD, NVIDIA e Intel con su propio código Vulkan, sin CUDA, ROCm ni llama.cpp. Esta reseña se basa en el [sitio oficial](https://ocak.mechres.dev/) y el [repositorio de GitHub](https://github.com/Mechres/ocak), consultados el 1 de enero de 2027.",
    "metaDescription": "Reseña de Ocak: motor LLM gratuito en Rust con núcleos Vulkan propios que ejecuta modelos GGUF en AMD, NVIDIA e Intel. Instalación, hardware y límites.",
    "twitterDescription": "Reseña de Ocak: código Vulkan propio en lugar de CUDA o ROCm, instalación, hardware, modelos y alternativas.",
    "audience": "Personas con una tarjeta gráfica AMD, Intel o NVIDIA en Windows o Linux que quieren saber qué necesita Ocak, qué instala y qué datos son del propio autor.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "reseña de Ocak",
    "targetKeywords": [
      "ocak motor llm",
      "ocak inferencia vulkan",
      "ocak servidor llm rust",
      "ocak github",
      "ocak compatible con openai",
      "ocak windows linux",
      "motor gguf vulkan"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Según su autor, Ocak ejecuta modelos GGUF en tarjetas AMD, NVIDIA e Intel con su propio código Vulkan, sin instalar CUDA, ROCm ni llama.cpp.** **Funciona en Windows y Linux x86-64 y requiere un controlador Vulkan 1.3, con un modo CPU de respaldo.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Funcionará Ocak en mi ordenador?",
        "answer": "Sí en un PC con Windows o Linux y procesador x86-64: según el README, necesita un controlador gráfico Vulkan 1.3, o puedes usar el backend de CPU. El sitio dice que no hay versión para macOS ni Apple Silicon ni binario ARM64.",
        "bullets": [
          "Es gratuito y de código abierto con licencia MIT.",
          "El README indica instaladores para Linux y Windows y la compilación desde el código.",
          "El servidor escucha por defecto en 127.0.0.1, puerto 8090."
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "Respuesta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Antes de instalar Ocak",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es Ocak?",
        "anchor": "what-is-ocak"
      },
      {
        "label": "Cómo obtenerlo",
        "anchor": "get-it"
      },
      {
        "label": "Cómo instalar Ocak",
        "anchor": "setup"
      },
      {
        "label": "Plataformas y tarjetas gráficas",
        "anchor": "platforms"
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
        "label": "Scripts de instalación, red y acceso",
        "anchor": "security"
      },
      {
        "label": "Errores habituales",
        "anchor": "common-mistakes"
      },
      {
        "label": "Para quién es",
        "anchor": "who-should-use"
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
            "text": "Ocak es un programa en Rust que carga archivos de modelo GGUF en tu tarjeta gráfica mediante Vulkan y los ofrece a tus otras aplicaciones con una API local."
          },
          {
            "type": "plain-terms",
            "text": "Inicias un servidor, abres su página web o apuntas un cliente al estilo OpenAI hacia él, y los modelos se ejecutan en tu propia tarjeta gráfica."
          }
        ],
        "items": [
          "Versión actual: 0.22.1, publicada el 31 de diciembre de 2026 en GitHub.",
          "Gráficos: código Vulkan propio para tarjetas AMD, NVIDIA e Intel; no hace falta CUDA ni ROCm.",
          "Plataformas: Windows y Linux en x86-64.",
          "Precio: gratis con licencia MIT."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum no ha probado Ocak de primera mano. Esta reseña se basa en las fuentes publicadas del proyecto, consultadas el 1 de enero de 2027; las cifras de velocidad son del autor."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar Ocak",
        "content": "**Comprueba tu sistema y lee el script de instalación antes de ejecutarlo.**",
        "items": [
          "Sistema: Windows o Linux con procesador x86-64; el [sitio](https://ocak.mechres.dev/) dice que no hay versión para macOS ni Apple Silicon ni binario ARM64.",
          "Controlador gráfico: el [README](https://github.com/Mechres/ocak) pide Vulkan 1.3 con enteros de 8 bits y almacenamiento de 8 bits; `--backend cpu` es la alternativa más lenta. Las tarjetas antiguas sin coma flotante de 16 bits, como la GTX 750 Ti, también funcionan, salvo con Qwen4.",
          "Comando de instalación: los instaladores de una línea envían un script de GitHub a tu shell; abre antes `install.sh` o `install.ps1` en el repositorio.",
          "Autor: el sitio no nombra ninguna empresa ni persona como responsable, y no encontramos política de privacidad ni aviso legal."
        ]
      },
      "overview": {
        "id": "what-is-ocak",
        "title": "¿Qué es Ocak?",
        "content": [
          "**Ocak es un motor de inferencia LLM con servidor de API, no una aplicación de chat por sí sola: carga el modelo y tus otras herramientas conversan.** Según el [README](https://github.com/Mechres/ocak), está escrito desde cero en Rust y ejecuta modelos GGUF en la tarjeta gráfica con código de cómputo Vulkan propio, con un backend HIP opcional en Linux y un modo de CPU x86-64 alternativo. El código está en GitHub con licencia MIT.",
          "El servidor ofrece puntos de acceso al estilo OpenAI para chat, completions, embeddings y audio, mensajes al estilo Anthropic y una página web integrada en `/ui` con chat, menú de modelos y una página de descargas de Hugging Face. El comando `ocak connect` escribe la configuración para Claude Code, OpenCode y Pi; según el README, Codex no es compatible.",
          "Los modelos fuera de sus 50 arquitecturas listadas pueden servirse mediante un puente `llama-server` gestionado, según el README, que requiere una compilación de llama.cpp en tu equipo."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo obtenerlo",
        "content": [
          "**Ocak se ofrece con instaladores de una línea para Linux y Windows, como archivos en GitHub y como código fuente.**"
        ],
        "columns": [
          "Opción",
          "Cómo obtenerlo"
        ],
        "rows": [
          {
            "Opción": "Instalador de Linux",
            "Cómo obtenerlo": "`curl -fsSL` de `install.sh` del [repositorio](https://github.com/Mechres/ocak), canalizado a `sh`; instala `ocak` y `ocakd` en `~/.local/bin`"
          },
          {
            "Opción": "Instalador de Windows",
            "Cómo obtenerlo": "`irm` de `install.ps1`, canalizado a `iex`; instala en `%LOCALAPPDATA%\\Programs\\Ocak` y lo añade al PATH"
          },
          {
            "Opción": "Archivos",
            "Cómo obtenerlo": "`.tar.gz` (Linux) o `.zip` (Windows) `x86_64` en [GitHub Releases](https://github.com/Mechres/ocak/releases), con `SHA256SUMS.txt`"
          },
          {
            "Opción": "Compilar desde el código",
            "Cómo obtenerlo": "Rust (stable), un controlador Vulkan 1.3 y `glslc` o `glslangValidator`; `cargo build --release`"
          },
          {
            "Opción": "Sitio web",
            "Cómo obtenerlo": "[ocak.mechres.dev](https://ocak.mechres.dev/)"
          },
          {
            "Opción": "Código fuente",
            "Cómo obtenerlo": "[GitHub](https://github.com/Mechres/ocak), licencia MIT"
          },
          {
            "Opción": "Política de privacidad",
            "Cómo obtenerlo": "No encontrada; las preguntas frecuentes del sitio dicen que no hay telemetría"
          },
          {
            "Opción": "Precio",
            "Cómo obtenerlo": "Gratis"
          }
        ],
        "note": "Comandos y rutas según el README, consultado el 1 de enero de 2027. La última versión es la 0.22.1 del 31 de diciembre de 2026."
      },
      "setup": {
        "id": "setup",
        "title": "Cómo instalar Ocak",
        "content": [
          "**El orden sigue el README.**"
        ],
        "numberedItems": [
          "Instala con el script de una línea o descomprime el archivo de GitHub Releases.",
          "Ejecuta `ocak hw` para ver qué detecta Ocak en tu equipo.",
          "Ejecuta `ocak chat`, o arranca `ocakd` y abre `http://127.0.0.1:8090`; ambos proponen dos o tres modelos adecuados a tu tarjeta, RAM y espacio libre.",
          "Comprueba un modelo antes de descargarlo con `ocak assess owner/repo:Q4_K_M` y descárgalo con `ocak pull owner/repo`.",
          "Apunta un cliente compatible con OpenAI a `http://127.0.0.1:8090/v1`, o usa `ocak connect claude` para Claude Code."
        ]
      },
      "platforms": {
        "id": "platforms",
        "title": "Plataformas y tarjetas gráficas",
        "content": [
          "**Ocak apunta a Vulkan en Windows y Linux, y el README nombra las tarjetas en las que se verificó.** El autor desarrolla en una AMD Radeon RX 6700 XT de 12 GB; el README menciona además otras tarjetas AMD, Intel Iris Xe y tarjetas NVIDIA, e indica que las comprobaciones en Windows usaron una RTX 3080 Ti y una RX 7600 XT.",
          "El backend HIP para AMD se desarrolla en Linux; el README lo llama experimental en Windows. En Windows, las lecturas de carga, temperatura y consumo funcionan con tarjetas NVIDIA, aún no con AMD ni Intel."
        ],
        "items": [
          "Las tablas de velocidad del README y la comparación con llama.cpp proceden del equipo de pruebas del autor.",
          "Las incidencias abiertas son informes de usuarios: un error de dispositivo perdido en una tarjeta RDNA4 y falta de memoria en una de 16 GB con un contexto muy largo."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Compatibilidad con modelos locales",
        "columns": [
          "Aspecto",
          "Según el README"
        ],
        "rows": [
          {
            "Aspecto": "Formato",
            "Según el README": "Archivos GGUF, p. ej. de Hugging Face"
          },
          {
            "Aspecto": "Arquitecturas",
            "Según el README": "50 de forma nativa"
          },
          {
            "Aspecto": "Familias",
            "Según el README": "Qwen, Gemma, Llama, gpt-oss, Mistral y más"
          },
          {
            "Aspecto": "Otros modelos",
            "Según el README": "Mediante un puente llama-server gestionado"
          },
          {
            "Aspecto": "Entradas",
            "Según el README": "Texto; imagen y audio en algunos modelos"
          }
        ],
        "note": "Fuente: [README](https://github.com/Mechres/ocak), consultado el 1 de enero de 2027. El puente necesita una compilación de llama.cpp en tu equipo."
      },
      "usage": {
        "id": "usage-examples",
        "title": "Ejemplos de uso",
        "items": [
          "**Agente de código en tu tarjeta.** `ocak connect claude` escribe la configuración de Claude Code; `opencode` y `pi` funcionan igual.",
          "**Una pregunta sin servidor.** `ocak run --model <archivo.gguf> --prompt \"...\"` muestra la respuesta.",
          "**Modelos grandes de mezcla de expertos.** Según las notas de la v0.22.1, gpt-oss-120b funciona en una tarjeta de 12 GB con 32 GB de RAM y SSD NVMe, a pocos tokens por segundo."
        ]
      },
      "security": {
        "id": "security",
        "title": "Scripts de instalación, red y acceso",
        "content": [
          "**Los instaladores de una línea ejecutan un script descargado de GitHub, así que léelo antes.** El README dice que el instalador comprueba `SHA256SUMS.txt`, y puedes descargar el archivo en su lugar.",
          "Según las preguntas frecuentes del sitio, Ocak no tiene telemetría ni llamadas de red en segundo plano y solo contacta con huggingface.co cuando descargas, evalúas o bajas modelos. Por defecto `ocakd` escucha en 127.0.0.1 y solo acepta cabeceras Host de loopback; una opción `--api-key` lo protege, y enlazar una dirección que no sea loopback exige una clave, según la documentación del servidor."
        ],
        "items": [
          "No encontramos en el sitio política de privacidad, condiciones ni página de aviso legal.",
          "Según el README, `ocak connect` guarda una copia `.ocak-backup` del archivo de ajustes antes del primer cambio."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores habituales",
        "items": [
          "**Compilar con un compilador de shaders antiguo.** Según el README, los de Ubuntu 22.04 y 24.04 son demasiado viejos; usa `glslc` del Vulkan SDK.",
          "**Esperar que Codex funcione.** `ocak connect` no lo admite.",
          "**Abrir el servidor a la red sin clave.** Una dirección no local requiere `--api-key`.",
          "**Usar HIP en Windows.** El README lo llama experimental y recomienda Vulkan."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quién es",
        "items": [
          "**Usuarios de Windows o Linux con tarjeta AMD, Intel o NVIDIA** que quieren un motor para GPU sin instalar CUDA ni ROCm.",
          "**Desarrolladores que apuntan Claude Code, OpenCode o un cliente OpenAI a un modelo local** y quieren un servidor para ello.",
          "**Aficionados que leen código Rust y de shaders** y comparan motores en su propia tarjeta."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competidores y alternativas",
        "columns": [
          "Herramienta",
          "Tipo",
          "Diferencia principal"
        ],
        "rows": [
          {
            "Herramienta": "[KoboldCpp](/es/power-local-llm/koboldcpp-review)",
            "Tipo": "App de escritorio y servidor",
            "Diferencia principal": "Basada en llama.cpp, con interfaz web y muchos formatos de modelo compatibles"
          },
          {
            "Herramienta": "[Lemonade](/es/power-local-llm/lemonade-review)",
            "Tipo": "Servidor de modelos local",
            "Diferencia principal": "Servidor compatible con OpenAI para Windows y Linux, ajustado a hardware AMD"
          },
          {
            "Herramienta": "[candle-vllm](/es/power-local-llm/candle-vllm-review)",
            "Tipo": "Motor en Rust",
            "Diferencia principal": "Servidor de inferencia en Rust basado en la biblioteca Candle"
          },
          {
            "Herramienta": "[Ollama](/es/power-local-llm/ollama-review)",
            "Tipo": "Entorno de ejecución",
            "Diferencia principal": "Entorno de línea de comandos con biblioteca de modelos y una API compatible con OpenAI"
          }
        ],
        "note": "Según nuestras reseñas y las descripciones de los proyectos."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Funciona Ocak en un Mac o en un ordenador ARM?",
            "a": "No. El sitio dice que no hay versión para macOS ni Apple Silicon ni binario ARM64; solo se ofrecen Windows y Linux en x86-64."
          },
          {
            "q": "¿Necesita CUDA o ROCm?",
            "a": "No. Según el README se compila y ejecuta con código Vulkan propio, sin CUDA, ROCm ni llama.cpp; ROCm solo hace falta para el backend HIP opcional en Linux."
          },
          {
            "q": "¿Puedo usarlo con Claude Code?",
            "a": "Sí. Según el README, `ocak connect claude` escribe la configuración de Claude Code para el servidor local; Codex no es compatible."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "Ocak encaja si usas Windows o Linux x86-64 y quieres un motor en Rust con código Vulkan propio para tu tarjeta AMD, NVIDIA o Intel. Comprueba primero el requisito de Vulkan, lee el script antes de ejecutarlo y toma las cifras de velocidad como datos del autor."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Sitio de Ocak](https://ocak.mechres.dev/) — consultado el 1 de enero de 2027.",
          "[Repositorio de GitHub](https://github.com/Mechres/ocak) — README, documentación del servidor y licencia, consultados el 1 de enero de 2027.",
          "[Versión v0.22.1 en GitHub](https://github.com/Mechres/ocak/releases/tag/v0.22.1) — publicada el 31 de diciembre de 2026, notas de versión."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[KoboldCpp: Reseña](/es/power-local-llm/koboldcpp-review) — App de escritorio y servidor.",
          "[Lemonade: Reseña](/es/power-local-llm/lemonade-review) — Servidor de modelos local.",
          "[candle-vllm: Reseña](/es/power-local-llm/candle-vllm-review) — Motor en Rust.",
          "[Ollama: Reseña](/es/power-local-llm/ollama-review) — Entorno de ejecución.",
          "[Directorio de software LLM local](/es/directory) — el catálogo completo de herramientas de IA local."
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
    "theme": "Overview & Reference",
    "title": "Ocak Avis : moteur LLM Rust pour GPU AMD, NVIDIA et Intel",
    "seoTitle": "Ocak Avis : moteur LLM Rust pour GPU AMD, NVIDIA et Intel",
    "intro": "Ocak est un moteur d’inférence LLM et serveur d’API gratuit et open source écrit en Rust. Son point fort selon son auteur : il exécute des modèles GGUF sur les cartes AMD, NVIDIA et Intel avec son propre code Vulkan, sans CUDA, ROCm ni llama.cpp. Cet avis s’appuie sur le [site officiel](https://ocak.mechres.dev/) et le [dépôt GitHub](https://github.com/Mechres/ocak), consultés le 1er janvier 2027.",
    "metaDescription": "Avis sur Ocak : moteur LLM gratuit en Rust avec ses propres noyaux Vulkan, qui exécute des modèles GGUF sur AMD, NVIDIA et Intel. Installation et limites.",
    "twitterDescription": "Avis sur Ocak : son propre code Vulkan au lieu de CUDA ou ROCm, installation, matériel, modèles et alternatives.",
    "audience": "Personnes dotées d’une carte graphique AMD, Intel ou NVIDIA sous Windows ou Linux qui veulent savoir ce dont Ocak a besoin, ce qu’il installe et quelles informations viennent de l’éditeur lui-même.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "avis Ocak",
    "targetKeywords": [
      "ocak moteur llm",
      "ocak inférence vulkan",
      "ocak serveur llm rust",
      "ocak github",
      "ocak compatible openai",
      "ocak windows linux",
      "moteur gguf vulkan"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Selon son auteur, Ocak exécute des modèles GGUF sur les cartes AMD, NVIDIA et Intel avec son propre code Vulkan, sans CUDA, ROCm ni llama.cpp à installer.** **Il fonctionne sous Windows et Linux en x86-64 et demande un pilote Vulkan 1.3, avec un mode CPU en secours.**",
    "quickAnswerTop": {
      "fr": {
        "question": "Ocak fonctionne-t-il sur mon ordinateur ?",
        "answer": "Oui sur un PC Windows ou Linux à processeur x86-64 : selon le README, il faut un pilote graphique Vulkan 1.3, ou bien le backend CPU. Le site indique qu’il n’existe ni version macOS ou Apple Silicon ni binaire ARM64.",
        "bullets": [
          "Il est gratuit et open source sous licence MIT.",
          "Le README cite des installateurs pour Linux et Windows et une compilation depuis les sources.",
          "Le serveur écoute par défaut sur 127.0.0.1, port 8090."
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "Réponse rapide",
        "anchor": "quick-answer"
      },
      {
        "label": "Avant d’installer Ocak",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que Ocak ?",
        "anchor": "what-is-ocak"
      },
      {
        "label": "Comment l’obtenir",
        "anchor": "get-it"
      },
      {
        "label": "Installer Ocak",
        "anchor": "setup"
      },
      {
        "label": "Plateformes et cartes graphiques",
        "anchor": "platforms"
      },
      {
        "label": "Modèles locaux pris en charge",
        "anchor": "local-models"
      },
      {
        "label": "Exemples d’utilisation",
        "anchor": "usage-examples"
      },
      {
        "label": "Scripts d’installation, réseau et accès",
        "anchor": "security"
      },
      {
        "label": "Erreurs fréquentes",
        "anchor": "common-mistakes"
      },
      {
        "label": "Pour qui",
        "anchor": "who-should-use"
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
        "label": "Pour aller plus loin",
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
            "text": "Ocak est un programme Rust qui charge des fichiers de modèles GGUF sur votre carte graphique via Vulkan et les met à disposition de vos autres applications par une API locale."
          },
          {
            "type": "plain-terms",
            "text": "Vous lancez un serveur, ouvrez sa page web ou y connectez un client de style OpenAI, et les modèles tournent sur votre propre carte graphique."
          }
        ],
        "items": [
          "Version actuelle : 0.22.1, publiée le 31 décembre 2026 sur GitHub.",
          "Graphismes : son propre code Vulkan pour les cartes AMD, NVIDIA et Intel ; ni CUDA ni ROCm nécessaires.",
          "Plateformes : Windows et Linux en x86-64.",
          "Prix : gratuit sous licence MIT."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum n’a pas pris Ocak en main. Cet avis repose sur les sources publiées du projet, consultées le 1er janvier 2027 ; les chiffres de vitesse viennent de l’auteur."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer Ocak",
        "content": "**Vérifiez votre système et lisez le script d’installation avant de le lancer.**",
        "items": [
          "Système : Windows ou Linux avec processeur x86-64 ; le [site](https://ocak.mechres.dev/) indique qu’il n’existe ni version macOS ou Apple Silicon ni binaire ARM64.",
          "Pilote graphique : le [README](https://github.com/Mechres/ocak) demande Vulkan 1.3 avec entiers 8 bits et stockage 8 bits ; `--backend cpu` est le repli plus lent. Les cartes anciennes sans flottants 16 bits, comme la GTX 750 Ti, fonctionnent aussi, sauf avec Qwen4.",
          "Commande d’installation : les installeurs en une ligne envoient un script de GitHub dans votre shell ; ouvrez d’abord `install.sh` ou `install.ps1` dans le dépôt.",
          "Auteur : le site ne nomme aucune société ni personne comme exploitant, et nous n’avons trouvé ni politique de confidentialité ni mentions légales."
        ]
      },
      "overview": {
        "id": "what-is-ocak",
        "title": "Qu’est-ce que Ocak ?",
        "content": [
          "**Ocak est un moteur d’inférence LLM avec serveur d’API, pas une application de chat à lui seul : il charge le modèle et vos autres outils tiennent la conversation.** Selon le [README](https://github.com/Mechres/ocak), il est écrit de zéro en Rust et exécute des modèles GGUF sur la carte graphique avec son propre code de calcul Vulkan, avec un backend HIP optionnel sous Linux et un repli CPU x86-64. Le code source est sur GitHub sous licence MIT.",
          "Le serveur propose des points d’accès de style OpenAI pour le chat, les complétions, les embeddings et l’audio, des messages de style Anthropic et une page web intégrée sur `/ui` avec chat, menu de modèles et page de téléchargement Hugging Face. La commande `ocak connect` écrit les réglages pour Claude Code, OpenCode et Pi ; selon le README, Codex n’est pas pris en charge.",
          "Les modèles hors de ses 50 architectures listées peuvent passer par un pont `llama-server` géré, selon le README, qui suppose une compilation de llama.cpp sur votre machine."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Comment l’obtenir",
        "content": [
          "**Ocak est proposé avec des installateurs en une ligne pour Linux et Windows, en archives sur GitHub et en code source.**"
        ],
        "columns": [
          "Option",
          "Comment l’obtenir"
        ],
        "rows": [
          {
            "Option": "Installateur Linux",
            "Comment l’obtenir": "`curl -fsSL` de `install.sh` du [dépôt](https://github.com/Mechres/ocak), envoyé à `sh` ; installe `ocak` et `ocakd` dans `~/.local/bin`"
          },
          {
            "Option": "Installateur Windows",
            "Comment l’obtenir": "`irm` de `install.ps1`, envoyé à `iex` ; installe dans `%LOCALAPPDATA%\\Programs\\Ocak` et l’ajoute au PATH"
          },
          {
            "Option": "Archives",
            "Comment l’obtenir": "`.tar.gz` (Linux) ou `.zip` (Windows) `x86_64` sur [GitHub Releases](https://github.com/Mechres/ocak/releases), avec `SHA256SUMS.txt`"
          },
          {
            "Option": "Compiler depuis les sources",
            "Comment l’obtenir": "Rust (stable), un pilote Vulkan 1.3 et `glslc` ou `glslangValidator` ; `cargo build --release`"
          },
          {
            "Option": "Site web",
            "Comment l’obtenir": "[ocak.mechres.dev](https://ocak.mechres.dev/)"
          },
          {
            "Option": "Code source",
            "Comment l’obtenir": "[GitHub](https://github.com/Mechres/ocak), licence MIT"
          },
          {
            "Option": "Politique de confidentialité",
            "Comment l’obtenir": "Introuvable ; la FAQ du site indique l’absence de télémétrie"
          },
          {
            "Option": "Prix",
            "Comment l’obtenir": "Gratuit"
          }
        ],
        "note": "Commandes et chemins selon le README, consulté le 1er janvier 2027. La dernière version est la 0.22.1 du 31 décembre 2026."
      },
      "setup": {
        "id": "setup",
        "title": "Installer Ocak",
        "content": [
          "**L’ordre suit le README.**"
        ],
        "numberedItems": [
          "Installez avec le script en une ligne ou décompressez l’archive des GitHub Releases.",
          "Lancez `ocak hw` pour voir ce qu’Ocak détecte sur votre machine.",
          "Lancez `ocak chat`, ou démarrez `ocakd` et ouvrez `http://127.0.0.1:8090` ; les deux proposent deux ou trois modèles adaptés à votre carte, à la RAM et à l’espace disque libre.",
          "Vérifiez un modèle avant de le télécharger avec `ocak assess owner/repo:Q4_K_M`, puis récupérez-le avec `ocak pull owner/repo`.",
          "Pointez un client compatible OpenAI vers `http://127.0.0.1:8090/v1`, ou lancez `ocak connect claude` pour Claude Code."
        ]
      },
      "platforms": {
        "id": "platforms",
        "title": "Plateformes et cartes graphiques",
        "content": [
          "**Ocak vise Vulkan sous Windows et Linux, et le README nomme les cartes sur lesquelles il a été vérifié.** L’éditeur développe sur une AMD Radeon RX 6700 XT de 12 Go ; le README cite aussi d’autres cartes AMD, l’Intel Iris Xe et des cartes NVIDIA, et indique que les vérifications sous Windows ont utilisé une RTX 3080 Ti et une RX 7600 XT.",
          "Le backend HIP pour AMD est développé sous Linux ; le README le dit expérimental sous Windows. Sous Windows, la charge, la température et la puissance s’affichent pour les cartes NVIDIA, pas encore pour les cartes AMD et Intel."
        ],
        "items": [
          "Les tableaux de vitesse du README et la comparaison avec llama.cpp proviennent de la machine de test de l’auteur.",
          "Les tickets ouverts sont des signalements d’utilisateurs : une erreur « device lost » sur une carte RDNA4 et un manque de mémoire sur une carte 16 Go avec un très long contexte."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Modèles locaux pris en charge",
        "columns": [
          "Point",
          "Selon le README"
        ],
        "rows": [
          {
            "Point": "Format",
            "Selon le README": "Fichiers GGUF, par exemple de Hugging Face"
          },
          {
            "Point": "Architectures",
            "Selon le README": "50 exécutées nativement"
          },
          {
            "Point": "Familles",
            "Selon le README": "Qwen, Gemma, Llama, gpt-oss, Mistral, etc."
          },
          {
            "Point": "Autres modèles",
            "Selon le README": "Via une passerelle llama-server gérée"
          },
          {
            "Point": "Entrées",
            "Selon le README": "Texte ; image et audio sur certains modèles"
          }
        ],
        "note": "Source : [README](https://github.com/Mechres/ocak), consulté le 1er janvier 2027. La passerelle demande une compilation de llama.cpp sur votre machine."
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemples d’utilisation",
        "items": [
          "**Agent de code sur votre carte.** `ocak connect claude` écrit les réglages de Claude Code ; `opencode` et `pi` fonctionnent de même.",
          "**Une question sans serveur.** `ocak run --model <fichier.gguf> --prompt \"...\"` affiche la réponse.",
          "**Grands modèles à experts.** Selon les notes de la v0.22.1, gpt-oss-120b tourne sur une carte 12 Go avec 32 Go de RAM et un SSD NVMe, à quelques tokens par seconde."
        ]
      },
      "security": {
        "id": "security",
        "title": "Scripts d’installation, réseau et accès",
        "content": [
          "**Les installateurs en une ligne exécutent un script téléchargé depuis GitHub : lisez-le d’abord.** Le README dit que l’installateur vérifie `SHA256SUMS.txt`, et vous pouvez télécharger l’archive à la place.",
          "D’après la FAQ du site, Ocak n’a ni télémétrie ni appels réseau en arrière-plan et ne contacte huggingface.co que lorsque vous récupérez, évaluez ou téléchargez des modèles. Par défaut, `ocakd` écoute sur 127.0.0.1 et n’accepte que des en-têtes Host de bouclage ; une option `--api-key` le protège, et lier une adresse hors bouclage exige une clé, selon la documentation du serveur."
        ],
        "items": [
          "Nous n’avons trouvé sur le site ni politique de confidentialité, ni conditions, ni mentions légales.",
          "Selon le README, `ocak connect` garde une copie `.ocak-backup` du fichier de réglages avant la première modification."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs fréquentes",
        "items": [
          "**Compiler avec un compilateur de shaders ancien.** Selon le README, ceux d’Ubuntu 22.04 et 24.04 sont trop vieux ; utilisez `glslc` du Vulkan SDK.",
          "**Attendre la prise en charge de Codex.** `ocak connect` ne le gère pas.",
          "**Ouvrir le serveur au réseau sans clé.** Une adresse non locale exige `--api-key`.",
          "**Utiliser HIP sous Windows.** Le README le dit expérimental et recommande Vulkan."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Pour qui",
        "items": [
          "**Utilisateurs de Windows ou Linux avec une carte AMD, Intel ou NVIDIA** qui veulent un moteur GPU sans installer CUDA ni ROCm.",
          "**Développeurs qui pointent Claude Code, OpenCode ou un client OpenAI vers un modèle local** et veulent un seul serveur pour cela.",
          "**Bricoleurs qui lisent du code Rust et de shaders** et comparent volontiers les moteurs sur leur propre carte."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concurrents et alternatives",
        "columns": [
          "Outil",
          "Type",
          "Différence principale"
        ],
        "rows": [
          {
            "Outil": "[KoboldCpp](/fr/power-local-llm/koboldcpp-review)",
            "Type": "Application de bureau et serveur",
            "Différence principale": "Fondée sur llama.cpp, avec interface web et de nombreux formats de modèles pris en charge"
          },
          {
            "Outil": "[Lemonade](/fr/power-local-llm/lemonade-review)",
            "Type": "Serveur de modèles local",
            "Différence principale": "Serveur compatible OpenAI pour Windows et Linux, réglé pour le matériel AMD"
          },
          {
            "Outil": "[candle-vllm](/fr/power-local-llm/candle-vllm-review)",
            "Type": "Moteur en Rust",
            "Différence principale": "Serveur d’inférence en Rust fondé sur la bibliothèque Candle"
          },
          {
            "Outil": "[Ollama](/fr/power-local-llm/ollama-review)",
            "Type": "Environnement d’exécution",
            "Différence principale": "Environnement en ligne de commande avec bibliothèque de modèles et API compatible OpenAI"
          }
        ],
        "note": "D’après nos avis et les descriptions des projets."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Ocak fonctionne-t-il sur un Mac ou un ordinateur ARM ?",
            "a": "Non. Le site indique qu’il n’y a ni version macOS ou Apple Silicon ni binaire ARM64 ; seuls Windows et Linux en x86-64 sont proposés."
          },
          {
            "q": "Faut-il CUDA ou ROCm ?",
            "a": "Non. Selon le README, il se compile et s’exécute avec son propre code Vulkan, sans CUDA, ROCm ni llama.cpp ; ROCm n’est nécessaire que pour le backend HIP optionnel sous Linux."
          },
          {
            "q": "Puis-je l’utiliser avec Claude Code ?",
            "a": "Oui. Selon le README, `ocak connect claude` écrit les réglages de Claude Code pour le serveur local ; Codex n’est pas pris en charge."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Ocak convient si vous êtes sous Windows ou Linux en x86-64 et voulez un moteur Rust avec son propre code Vulkan pour votre carte AMD, NVIDIA ou Intel. Vérifiez d’abord l’exigence Vulkan, lisez le script avant de le lancer et considérez les vitesses comme des chiffres de l’auteur."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site d’Ocak](https://ocak.mechres.dev/) — consulté le 1er janvier 2027.",
          "[Dépôt GitHub](https://github.com/Mechres/ocak) — README, documentation serveur et licence, consultés le 1er janvier 2027.",
          "[Version GitHub v0.22.1](https://github.com/Mechres/ocak/releases/tag/v0.22.1) — publiée le 31 décembre 2026, notes de version."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Pour aller plus loin",
        "items": [
          "[KoboldCpp: Avis](/fr/power-local-llm/koboldcpp-review) — Application de bureau et serveur.",
          "[Lemonade: Avis](/fr/power-local-llm/lemonade-review) — Serveur de modèles local.",
          "[candle-vllm: Avis](/fr/power-local-llm/candle-vllm-review) — Moteur en Rust.",
          "[Ollama: Avis](/fr/power-local-llm/ollama-review) — Environnement d’exécution.",
          "[Annuaire des logiciels LLM locaux](/fr/directory) — le catalogue complet des outils d’IA locale."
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
    "theme": "Overview & Reference",
    "title": "Ocakレビュー：AMD/NVIDIA/Intel対応LLM",
    "seoTitle": "Ocakレビュー：AMD/NVIDIA/Intel対応LLM",
    "intro": "OcakはRustで書かれた無料のオープンソースLLM推論エンジン兼APIサーバーです。開発者によれば最大の特長は、CUDA・ROCm・llama.cppなしで、独自のVulkanコードによりAMD・NVIDIA・IntelのGPU上でGGUFモデルを動かせることです。本レビューは[公式サイト](https://ocak.mechres.dev/)と[GitHubリポジトリ](https://github.com/Mechres/ocak)（2027年1月1日確認）に基づきます。",
    "metaDescription": "Ocakレビュー：独自のVulkanカーネルでGGUFモデルをAMD・NVIDIA・IntelのGPUで動かす無料のRust製LLMエンジン。導入手順、必要な環境、注意点。",
    "twitterDescription": "Ocakレビュー：CUDAやROCmの代わりに独自のVulkanコード。導入手順、ハードウェア、対応モデル、代替ツール。",
    "audience": "WindowsまたはLinuxでAMD、Intel、NVIDIAのグラフィックスカードを使い、Ocakに必要なもの、導入されるもの、開発元自身の主張がどれかを知りたい方。",
    "readTime": "5分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Ocak レビュー",
    "targetKeywords": [
      "ocak llm エンジン",
      "ocak vulkan 推論",
      "ocak rust llm サーバー",
      "ocak github",
      "ocak openai互換",
      "ocak windows linux",
      "vulkan gguf エンジン"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**開発者によると、OcakはCUDA・ROCm・llama.cppを入れなくても、独自のVulkanコードでAMD・NVIDIA・IntelのGPU上でGGUFモデルを動かします。****WindowsとLinuxのx86-64で動作し、Vulkan 1.3ドライバーが必要で、代替としてCPUモードがあります。**",
    "quickAnswerTop": {
      "ja": {
        "question": "Ocakは自分のパソコンで動きますか？",
        "answer": "x86-64プロセッサーを搭載したWindowsまたはLinuxのPCなら動きます。READMEによれば、Vulkan 1.3対応のグラフィックドライバーが必要で、CPUバックエンドも使えます。公式サイトによると、macOS・Apple Silicon版とARM64バイナリはありません。",
        "bullets": [
          "無料で、MITライセンスのオープンソースです。",
          "READMEにはLinuxとWindows向けのインストーラーとソースからのビルドが載っています。",
          "サーバーは既定で127.0.0.1のポート8090で待ち受けます。"
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "簡単な回答",
        "anchor": "quick-answer"
      },
      {
        "label": "Ocakをインストールする前に",
        "anchor": "before-you-install"
      },
      {
        "label": "Ocakとは",
        "anchor": "what-is-ocak"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "Ocakの導入手順",
        "anchor": "setup"
      },
      {
        "label": "対応環境とグラフィックスカード",
        "anchor": "platforms"
      },
      {
        "label": "対応するローカルモデル",
        "anchor": "local-models"
      },
      {
        "label": "使い方の例",
        "anchor": "usage-examples"
      },
      {
        "label": "インストールスクリプト、ネットワーク、アクセス",
        "anchor": "security"
      },
      {
        "label": "よくあるつまずき",
        "anchor": "common-mistakes"
      },
      {
        "label": "向いている人",
        "anchor": "who-should-use"
      },
      {
        "label": "競合と代替",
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
        "id": "tldr",
        "title": "重要ポイント",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "OcakはRust製のプログラムで、GGUFモデルファイルをVulkan経由でグラフィックスカードに読み込み、ローカルAPIとして他のアプリに提供します。"
          },
          {
            "type": "plain-terms",
            "text": "サーバーを1つ起動し、そのWebページを開くかOpenAI風のクライアントを向けると、モデルは自分のグラフィックスカード上で動きます。"
          }
        ],
        "items": [
          "最新版：2026年12月31日にGitHubで公開されたバージョン0.22.1。",
          "GPU：AMD・NVIDIA・Intel向けの独自Vulkanコード。CUDAやROCmは不要。",
          "対応環境：x86-64のWindowsとLinux。",
          "料金：MITライセンスで無料。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorumはOcakを実機で試していません。本レビューはプロジェクトの公開情報（2027年1月1日確認）に基づきます。速度の数値は開発者によるものです。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Ocakをインストールする前に",
        "content": "**実行前に自分の環境を確認し、インストールスクリプトを読んでください。**",
        "items": [
          "システム：x86-64プロセッサーのWindowsまたはLinux。[公式サイト](https://ocak.mechres.dev/)によると、macOS・Apple Silicon版とARM64バイナリはありません。",
          "グラフィックドライバー：[README](https://github.com/Mechres/ocak)は8ビット整数と8ビットストレージに対応したVulkan 1.3を求めています。遅めの代替は`--backend cpu`です。GTX 750 Tiのような16ビット浮動小数点非対応の旧型カードでも、Qwen4以外は動きます。",
          "インストールコマンド：ワンライナーはGitHubのスクリプトをそのままシェルに流します。先にリポジトリの`install.sh`または`install.ps1`を確認してください。",
          "開発元：サイトには運営する会社や個人の記載がなく、プライバシーポリシーや特定商取引法表記に当たるページも見つかりませんでした。"
        ]
      },
      "overview": {
        "id": "what-is-ocak",
        "title": "Ocakとは",
        "content": [
          "**Ocakは単体のチャットアプリではなく、LLM推論エンジン兼APIサーバーです。モデルを読み込むのがOcakで、会話は他のツールが行います。** [README](https://github.com/Mechres/ocak)によると、Rustでゼロから書かれ、独自のVulkan計算コードでGGUFモデルをグラフィックスカード上で実行します。LinuxではオプションのHIPバックエンドと、x86-64のCPU代替モードもあります。ソースはMITライセンスでGitHubにあります。",
          "サーバーは、チャット、補完、埋め込み、音声のOpenAI風エンドポイントとAnthropic風のメッセージAPIに加え、`/ui`にチャット、モデルメニュー、Hugging Faceのダウンロードページを備えたWebページを持ちます。`ocak connect`コマンドはClaude Code、OpenCode、Pi向けの設定を書き込みます。READMEによるとCodexは非対応です。",
          "READMEによると、掲載された43のアーキテクチャ以外のモデルは、管理された`llama-server`ブリッジ経由で提供できますが、お使いのマシンにllama.cppのビルドが必要です。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**Ocakは、LinuxとWindows向けの1行インストーラー、GitHubのアーカイブ、ソースコードで入手できます。**"
        ],
        "columns": [
          "項目",
          "入手方法"
        ],
        "rows": [
          {
            "項目": "Linuxインストーラー",
            "入手方法": "[リポジトリ](https://github.com/Mechres/ocak)の`install.sh`を`curl -fsSL`で取得して`sh`に渡す。`ocak`と`ocakd`を`~/.local/bin`に導入"
          },
          {
            "項目": "Windowsインストーラー",
            "入手方法": "`install.ps1`を`irm`で取得して`iex`に渡す。`%LOCALAPPDATA%\\Programs\\Ocak`に導入しPATHに追加"
          },
          {
            "項目": "アーカイブ",
            "入手方法": "[GitHub Releases](https://github.com/Mechres/ocak/releases)の`x86_64`用`.tar.gz`（Linux）または`.zip`（Windows）。`SHA256SUMS.txt`付き"
          },
          {
            "項目": "ソースからビルド",
            "入手方法": "Rust（stable）、Vulkan 1.3ドライバー、`glslc`または`glslangValidator`。`cargo build --release`"
          },
          {
            "項目": "公式サイト",
            "入手方法": "[ocak.mechres.dev](https://ocak.mechres.dev/)"
          },
          {
            "項目": "ソースコード",
            "入手方法": "[GitHub](https://github.com/Mechres/ocak)、MITライセンス"
          },
          {
            "項目": "プライバシーポリシー",
            "入手方法": "見つかりません。サイトのFAQにはテレメトリなしとあります"
          },
          {
            "項目": "価格",
            "入手方法": "無料"
          }
        ],
        "note": "コマンドとパスはREADME（2027年1月1日確認）に基づきます。最新版は2026年12月31日の0.22.1です。"
      },
      "setup": {
        "id": "setup",
        "title": "Ocakの導入手順",
        "content": [
          "**順序はREADMEに沿っています。**"
        ],
        "numberedItems": [
          "ワンライナーでインストールするか、GitHub Releasesのアーカイブを展開します。",
          "`ocak hw`で、Ocakが認識するハードウェアを確認します。",
          "`ocak chat`を実行するか、`ocakd`を起動して`http://127.0.0.1:8090`を開きます。どちらもGPU・RAM・空き容量に合うモデルを2～3個提案します。",
          "ダウンロード前に`ocak assess owner/repo:Q4_K_M`で確認し、`ocak pull owner/repo`で取得します。",
          "OpenAI互換クライアントを`http://127.0.0.1:8090/v1`に向けるか、Claude Code向けに`ocak connect claude`を実行します。"
        ]
      },
      "platforms": {
        "id": "platforms",
        "title": "対応環境とグラフィックスカード",
        "content": [
          "**OcakはWindowsとLinuxでVulkanを対象とし、READMEは検証したカードを挙げています。** 開発元は12 GBのAMD Radeon RX 6700 XTで開発しています。READMEは他のAMDカード、Intel Iris Xe、NVIDIAカードも挙げ、Windowsでの確認にはRTX 3080 TiとRX 7600 XTを使ったとしています。",
          "AMD向けのHIPバックエンドはLinuxで開発されており、READMEはWindowsでは実験的としています。Windowsで負荷・温度・電力を表示できるのはNVIDIAカードで、AMDとIntelはまだ対応していません。"
        ],
        "items": [
          "READMEの速度表とllama.cppとの比較は、開発者のテスト機の結果です。",
          "未解決のIssueは利用者の報告です。RDNA4カードでのデバイスロストエラーや、16GBカードで非常に長いコンテキストを使うとメモリ不足になる例があります。"
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "対応するローカルモデル",
        "columns": [
          "項目",
          "READMEの記載"
        ],
        "rows": [
          {
            "項目": "形式",
            "READMEの記載": "Hugging Faceなどで入手できるGGUF"
          },
          {
            "項目": "アーキテクチャ",
            "READMEの記載": "50種類をネイティブ実行"
          },
          {
            "項目": "ファミリー",
            "READMEの記載": "Qwen、Gemma、Llama、gpt-oss、Mistralなど"
          },
          {
            "項目": "その他のモデル",
            "READMEの記載": "管理されたllama-serverブリッジ経由"
          },
          {
            "項目": "入力",
            "READMEの記載": "テキスト。一部モデルは画像・音声も可"
          }
        ],
        "note": "出典：[README](https://github.com/Mechres/ocak)（2027年1月1日確認）。ブリッジには自分のPCでビルドしたllama.cppが必要です。"
      },
      "usage": {
        "id": "usage-examples",
        "title": "使い方の例",
        "items": [
          "**自分のGPUでコーディングエージェント。** `ocak connect claude`がClaude Codeの設定を書き込みます。`opencode`と`pi`も同様です。",
          "**サーバーなしで一問。** `ocak run --model <file.gguf> --prompt \"...\"`で回答を表示します。",
          "**大きなMoEモデル。** v0.22.1のリリースノートによると、12GBカード、32GB RAM、NVMe SSDでgpt-oss-120bが毎秒数トークンで動きます。"
        ]
      },
      "security": {
        "id": "security",
        "title": "インストールスクリプト、ネットワーク、アクセス",
        "content": [
          "**1行インストーラーはGitHubから取得したスクリプトを実行するため、先に中身を読んでください。** READMEによるとインストーラーは`SHA256SUMS.txt`を確認し、代わりにアーカイブを手動でダウンロードすることもできます。",
          "サイトのFAQによると、Ocakにはテレメトリもバックグラウンドのネットワーク通信もなく、モデルの取得、評価、ダウンロード時にだけhuggingface.coに接続します。`ocakd`は既定で127.0.0.1で待ち受け、ループバックのHostヘッダーのみ受け付けます。任意の`--api-key`で保護でき、サーバーのドキュメントによると、ループバック以外のアドレスにバインドするにはキーが必要です。"
        ],
        "items": [
          "サイトにプライバシーポリシー、利用規約、法的表示のページは見つかりませんでした。",
          "READMEによると、`ocak connect`は最初の変更の前に設定ファイルの`.ocak-backup`コピーを残します。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくあるつまずき",
        "items": [
          "**古いシェーダーコンパイラーでビルドする。** READMEによるとUbuntu 22.04/24.04の付属版は古すぎます。Vulkan SDKの`glslc`を使ってください。",
          "**Codexが使えると考える。** `ocak connect`は対応していません。",
          "**キーなしでサーバーをネットワークに公開する。** ループバック以外のアドレスには`--api-key`が必要です。",
          "**WindowsでHIPを使う。** READMEは実験的とし、Vulkanを勧めています。"
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "向いている人",
        "items": [
          "**AMD、Intel、NVIDIAのカードを使うWindowsまたはLinuxのユーザー**で、CUDAやROCmを入れずにGPUエンジンを使いたい方。",
          "**Claude Code、OpenCode、OpenAIクライアントをローカルモデルに向ける開発者**で、そのためのサーバーを1つ用意したい方。",
          "**Rustやシェーダーのコードを読める愛好家**で、自分のカードでエンジンを比べたい方。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合と代替",
        "columns": [
          "ツール",
          "種類",
          "主な違い"
        ],
        "rows": [
          {
            "ツール": "[KoboldCpp](/ja/power-local-llm/koboldcpp-review)",
            "種類": "デスクトップアプリとサーバー",
            "主な違い": "llama.cppをベースに、Webインターフェースと多くのモデル形式に対応"
          },
          {
            "ツール": "[Lemonade](/ja/power-local-llm/lemonade-review)",
            "種類": "ローカルモデルサーバー",
            "主な違い": "WindowsとLinux向けのOpenAI互換サーバーで、AMDハードウェア向けに調整"
          },
          {
            "ツール": "[candle-vllm](/ja/power-local-llm/candle-vllm-review)",
            "種類": "Rust製エンジン",
            "主な違い": "Candleライブラリを基盤にしたRust製の推論サーバー"
          },
          {
            "ツール": "[Ollama](/ja/power-local-llm/ollama-review)",
            "種類": "ランタイム",
            "主な違い": "モデルライブラリとOpenAI互換APIを持つコマンドラインのランタイム"
          }
        ],
        "note": "当サイトのレビューと各プロジェクトの説明に基づきます。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "OcakはMacやARMのパソコンで動きますか？",
            "a": "いいえ。公式サイトによると、macOSやApple Silicon向けも、ARM64のバイナリもなく、提供されるのはx86-64のWindowsとLinuxのみです。"
          },
          {
            "q": "CUDAやROCmは必要ですか？",
            "a": "いいえ。READMEによると、独自のVulkanコードでビルド・実行でき、CUDA、ROCm、llama.cppは不要です。ROCmが必要なのはLinuxのオプションのHIPバックエンドだけです。"
          },
          {
            "q": "Claude Codeと一緒に使えますか？",
            "a": "はい。READMEによると、`ocak connect claude`がローカルサーバー向けのClaude Code設定を書き込みます。Codexは非対応です。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": "x86-64のWindowsかLinuxで、AMD・NVIDIA・IntelのGPU向けに独自のVulkanコードを持つRust製エンジンを探しているなら、Ocakは有力な選択肢です。まずVulkanの要件を確認し、実行前にスクリプトを読み、速度の数値は開発者によるものとして受け取ってください。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[Ocak公式サイト](https://ocak.mechres.dev/) — 2027年1月1日確認。",
          "[GitHubリポジトリ](https://github.com/Mechres/ocak) — README、サーバー文書、ライセンス（2027年1月1日確認）。",
          "[GitHubリリースv0.22.1](https://github.com/Mechres/ocak/releases/tag/v0.22.1) — 2026年12月31日公開のリリースノート。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[KoboldCpp: レビュー](/ja/power-local-llm/koboldcpp-review) — デスクトップアプリとサーバー。",
          "[Lemonade: レビュー](/ja/power-local-llm/lemonade-review) — ローカルモデルサーバー。",
          "[candle-vllm: レビュー](/ja/power-local-llm/candle-vllm-review) — Rust製エンジン。",
          "[Ollama: レビュー](/ja/power-local-llm/ollama-review) — ランタイム。",
          "[ローカルLLMソフトウェア一覧](/ja/directory) — ローカルAIツールの全カタログ。"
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
    "theme": "Overview & Reference",
    "title": "Ocak 评测：AMD/NVIDIA/Intel 显卡 LLM",
    "seoTitle": "Ocak 评测：AMD/NVIDIA/Intel 显卡 LLM",
    "intro": "Ocak 是用 Rust 编写的免费开源 LLM 推理引擎和 API 服务器。据作者介绍，它的亮点是：用自带的 Vulkan 代码在 AMD、NVIDIA 和 Intel 显卡上运行 GGUF 模型，无需 CUDA、ROCm 或 llama.cpp。本评测依据[官方网站](https://ocak.mechres.dev/)和[GitHub 仓库](https://github.com/Mechres/ocak)，于 2027 年 1 月 1 日查阅。",
    "metaDescription": "Ocak 评测：免费的 Rust LLM 引擎，用自带 Vulkan 内核在 AMD、NVIDIA、Intel 显卡上运行 GGUF 模型。安装步骤、硬件要求与限制。",
    "twitterDescription": "Ocak 评测：以自带 Vulkan 代码替代 CUDA 或 ROCm，安装步骤、硬件要求、模型支持与替代方案。",
    "audience": "在 Windows 或 Linux 上使用 AMD、Intel 或 NVIDIA 显卡，想了解 Ocak 需要什么、会安装什么、哪些说法来自开发者自己的读者。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Ocak 评价",
    "targetKeywords": [
      "ocak llm 引擎",
      "ocak vulkan 推理",
      "ocak rust llm 服务器",
      "ocak github",
      "ocak 兼容 openai",
      "ocak windows linux",
      "vulkan gguf 引擎"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**据作者介绍，Ocak 用自带的 Vulkan 代码在 AMD、NVIDIA 和 Intel 显卡上运行 GGUF 模型，无需安装 CUDA、ROCm 或 llama.cpp。** **它运行于 x86-64 的 Windows 和 Linux，需要 Vulkan 1.3 驱动，并提供 CPU 模式作为后备。**",
    "quickAnswerTop": {
      "zh": {
        "question": "Ocak 能在我的电脑上运行吗？",
        "answer": "只要是 x86-64 处理器的 Windows 或 Linux 电脑即可：README 称需要 Vulkan 1.3 显卡驱动，也可以使用 CPU 后端。官网说明没有 macOS 或 Apple Silicon 版本，也没有 ARM64 可执行文件。",
        "bullets": [
          "免费，采用 MIT 许可证开源。",
          "README 列出了 Linux 和 Windows 的安装程序以及从源码构建的方式。",
          "服务器默认监听 127.0.0.1，端口 8090。"
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "快速回答",
        "anchor": "quick-answer"
      },
      {
        "label": "安装 Ocak 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "什么是 Ocak",
        "anchor": "what-is-ocak"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "如何安装 Ocak",
        "anchor": "setup"
      },
      {
        "label": "平台与显卡",
        "anchor": "platforms"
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
        "label": "安装脚本、网络与访问",
        "anchor": "security"
      },
      {
        "label": "常见错误",
        "anchor": "common-mistakes"
      },
      {
        "label": "适合谁",
        "anchor": "who-should-use"
      },
      {
        "label": "竞品与替代方案",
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
        "id": "tldr",
        "title": "核心要点",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Ocak 是一个 Rust 程序，通过 Vulkan 把 GGUF 模型文件加载到你的显卡上，并以本地 API 提供给其他应用。"
          },
          {
            "type": "plain-terms",
            "text": "你启动一个服务器，打开它的网页或让 OpenAI 风格的客户端连接它，模型就在你自己的显卡上运行。"
          }
        ],
        "items": [
          "当前版本：0.22.1，2026 年 12 月 31 日发布于 GitHub。",
          "显卡：自带 Vulkan 代码，支持 AMD、NVIDIA、Intel；无需 CUDA 或 ROCm。",
          "平台：x86-64 的 Windows 和 Linux。",
          "价格：MIT 许可，免费。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum 没有上手实测过 Ocak。本评测依据项目公开资料（2027 年 1 月 1 日查阅）；速度数据来自作者本人。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 Ocak 之前",
        "content": "**运行前请确认系统环境，并先阅读安装脚本。**",
        "items": [
          "系统：x86-64 处理器的 Windows 或 Linux；[官网](https://ocak.mechres.dev/)称没有 macOS 或 Apple Silicon 版本，也没有 ARM64 可执行文件。",
          "显卡驱动：[README](https://github.com/Mechres/ocak) 要求 Vulkan 1.3，且支持 8 位整数与 8 位存储；较慢的后备方案是 `--backend cpu`。GTX 750 Ti 这类不支持 16 位浮点的旧卡也能用，但不能运行 Qwen4。",
          "安装命令：单行安装命令会把 GitHub 上的脚本直接送入你的终端；请先在仓库中查看 `install.sh` 或 `install.ps1`。",
          "作者信息：网站没有写明运营公司或个人，我们也未找到隐私政策或法律声明页面。"
        ]
      },
      "overview": {
        "id": "what-is-ocak",
        "title": "什么是 Ocak",
        "content": [
          "**Ocak 是 LLM 推理引擎和 API 服务器，本身不是聊天应用：它负责加载模型，对话由你的其他工具完成。** 据 [README](https://github.com/Mechres/ocak)，它用 Rust 从零编写，通过自有的 Vulkan 计算代码在显卡上运行 GGUF 模型，在 Linux 上有可选的 HIP 后端，并有 x86-64 的 CPU 备用模式。源码在 GitHub 上，采用 MIT 许可证。",
          "服务器提供 OpenAI 风格的聊天、补全、嵌入和音频端点，以及 Anthropic 风格的消息接口；`/ui` 提供内置网页，含聊天、模型菜单和 Hugging Face 下载页面。`ocak connect` 命令会为 Claude Code、OpenCode 和 Pi 写入设置；README 称不支持 Codex。",
          "据 README，列出的 50 种架构之外的模型可以通过受管的 `llama-server` 桥接提供，但这需要你的电脑上有 llama.cpp 的构建。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**Ocak 提供 Linux 和 Windows 的一行安装程序、GitHub 上的压缩包和源代码。**"
        ],
        "columns": [
          "项目",
          "获取方式"
        ],
        "rows": [
          {
            "项目": "Linux 安装程序",
            "获取方式": "用 `curl -fsSL` 获取[仓库](https://github.com/Mechres/ocak)中的 `install.sh` 并交给 `sh`；把 `ocak` 和 `ocakd` 装到 `~/.local/bin`"
          },
          {
            "项目": "Windows 安装程序",
            "获取方式": "用 `irm` 获取 `install.ps1` 并交给 `iex`；装到 `%LOCALAPPDATA%\\Programs\\Ocak` 并加入 PATH"
          },
          {
            "项目": "压缩包",
            "获取方式": "[GitHub Releases](https://github.com/Mechres/ocak/releases) 上的 `x86_64` `.tar.gz`（Linux）或 `.zip`（Windows），附 `SHA256SUMS.txt`"
          },
          {
            "项目": "从源码构建",
            "获取方式": "Rust（stable）、Vulkan 1.3 驱动以及 `glslc` 或 `glslangValidator`；`cargo build --release`"
          },
          {
            "项目": "官网",
            "获取方式": "[ocak.mechres.dev](https://ocak.mechres.dev/)"
          },
          {
            "项目": "源代码",
            "获取方式": "[GitHub](https://github.com/Mechres/ocak)，MIT 许可证"
          },
          {
            "项目": "隐私政策",
            "获取方式": "未找到；官网常见问题称没有遥测"
          },
          {
            "项目": "价格",
            "获取方式": "免费"
          }
        ],
        "note": "命令与路径依据 README（2027 年 1 月 1 日查阅）。最新版本为 2026 年 12 月 31 日发布的 0.22.1。"
      },
      "setup": {
        "id": "setup",
        "title": "如何安装 Ocak",
        "content": [
          "**步骤顺序依据 README。**"
        ],
        "numberedItems": [
          "用单行脚本安装，或解压 GitHub Releases 中的压缩包。",
          "运行 `ocak hw`，查看 Ocak 识别到的硬件。",
          "运行 `ocak chat`，或启动 `ocakd` 后打开 `http://127.0.0.1:8090`；两者都会推荐两三个适合你显卡、内存和磁盘空间的模型。",
          "下载前用 `ocak assess owner/repo:Q4_K_M` 检查，再用 `ocak pull owner/repo` 下载。",
          "把兼容 OpenAI 的客户端指向 `http://127.0.0.1:8090/v1`，或运行 `ocak connect claude` 接入 Claude Code。"
        ]
      },
      "platforms": {
        "id": "platforms",
        "title": "平台与显卡",
        "content": [
          "**Ocak 在 Windows 和 Linux 上以 Vulkan 为目标，README 列出了验证过的显卡。** 开发者在 12 GB 的 AMD Radeon RX 6700 XT 上开发；README 还列出其他 AMD 显卡、Intel Iris Xe 和 NVIDIA 显卡，并称 Windows 上的验证使用了 RTX 3080 Ti 和 RX 7600 XT。",
          "面向 AMD 的 HIP 后端在 Linux 上开发，README 称其在 Windows 上属于实验功能。在 Windows 上，NVIDIA 显卡可显示实时负载、温度和功耗，AMD 和 Intel 显卡暂不支持。"
        ],
        "items": [
          "README 中的速度表和与 llama.cpp 的对比来自作者自己的测试机。",
          "未关闭的 Issue 属于用户报告：RDNA4 显卡上的设备丢失错误，以及 16 GB 显卡在超长上下文下显存不足。"
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "本地模型支持",
        "columns": [
          "项目",
          "README 的说明"
        ],
        "rows": [
          {
            "项目": "格式",
            "README 的说明": "GGUF 文件，如来自 Hugging Face"
          },
          {
            "项目": "架构",
            "README 的说明": "原生支持 50 种"
          },
          {
            "项目": "系列",
            "README 的说明": "Qwen、Gemma、Llama、gpt-oss、Mistral 等"
          },
          {
            "项目": "其他模型",
            "README 的说明": "通过托管的 llama-server 桥接"
          },
          {
            "项目": "输入",
            "README 的说明": "文本；部分模型支持图像和音频"
          }
        ],
        "note": "来源：[README](https://github.com/Mechres/ocak)（2027 年 1 月 1 日查阅）。桥接需要本机编译好的 llama.cpp。"
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用示例",
        "items": [
          "**在自己的显卡上跑编程代理。** `ocak connect claude` 会写入 Claude Code 配置；`opencode` 和 `pi` 同理。",
          "**不启服务器问一个问题。** `ocak run --model <file.gguf> --prompt \"...\"` 直接输出答案。",
          "**大型混合专家模型。** 据 v0.22.1 发布说明，gpt-oss-120b 可在 12 GB 显卡、32 GB 内存加 NVMe 固态硬盘上运行，速度为每秒几个 token。"
        ]
      },
      "security": {
        "id": "security",
        "title": "安装脚本、网络与访问",
        "content": [
          "**一行安装程序会运行从 GitHub 下载的脚本，所以请先阅读它。** README 称安装程序会核对 `SHA256SUMS.txt`，你也可以改为下载压缩包。",
          "据官网常见问题，Ocak 没有遥测，也没有后台网络请求，只在你拉取、评估或下载模型时才联系 huggingface.co。`ocakd` 默认监听 127.0.0.1，只接受回环地址的 Host 头；可选的 `--api-key` 提供保护，据服务器文档，绑定非回环地址需要密钥。"
        ],
        "items": [
          "我们没有在官网上找到隐私政策、条款或法律声明页面。",
          "据 README，`ocak connect` 在首次修改前会保留设置文件的 `.ocak-backup` 副本。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "items": [
          "**用过旧的着色器编译器构建。** README 称 Ubuntu 22.04 和 24.04 自带版本过旧；请使用 Vulkan SDK 中的 `glslc`。",
          "**以为支持 Codex。** `ocak connect` 不支持。",
          "**不设密钥就把服务器开放到网络。** 绑定非回环地址需要 `--api-key`。",
          "**在 Windows 上使用 HIP。** README 称其为实验功能，建议使用 Vulkan。"
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "适合谁",
        "items": [
          "**使用 AMD、Intel 或 NVIDIA 显卡的 Windows 或 Linux 用户**，想要不装 CUDA 或 ROCm 的 GPU 引擎。",
          "**把 Claude Code、OpenCode 或 OpenAI 客户端指向本地模型的开发者**，想为此用一个服务器。",
          "**能读 Rust 和着色器代码的爱好者**，喜欢在自己的显卡上比较引擎。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "竞品与替代方案",
        "columns": [
          "工具",
          "类型",
          "主要区别"
        ],
        "rows": [
          {
            "工具": "[KoboldCpp](/zh/power-local-llm/koboldcpp-review)",
            "类型": "桌面应用与服务器",
            "主要区别": "基于 llama.cpp，带网页界面，支持多种模型格式"
          },
          {
            "工具": "[Lemonade](/zh/power-local-llm/lemonade-review)",
            "类型": "本地模型服务器",
            "主要区别": "面向 Windows 和 Linux 的 OpenAI 兼容服务器，针对 AMD 硬件调优"
          },
          {
            "工具": "[candle-vllm](/zh/power-local-llm/candle-vllm-review)",
            "类型": "Rust 引擎",
            "主要区别": "基于 Candle 库的 Rust 推理服务器"
          },
          {
            "工具": "[Ollama](/zh/power-local-llm/ollama-review)",
            "类型": "运行时",
            "主要区别": "带模型库和 OpenAI 兼容 API 的命令行运行时"
          }
        ],
        "note": "依据我们的评测和各项目自己的介绍。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Ocak 能在 Mac 或 ARM 电脑上运行吗？",
            "a": "不能。官网称没有 macOS 或 Apple Silicon 版本，也没有 ARM64 程序；只提供 x86-64 的 Windows 和 Linux。"
          },
          {
            "q": "需要 CUDA 或 ROCm 吗？",
            "a": "不需要。据 README，它用自有的 Vulkan 代码构建和运行，不需要 CUDA、ROCm 或 llama.cpp；只有 Linux 上可选的 HIP 后端才需要 ROCm。"
          },
          {
            "q": "可以和 Claude Code 一起用吗？",
            "a": "可以。据 README，`ocak connect claude` 会为本地服务器写入 Claude Code 的设置；不支持 Codex。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "如果你使用 x86-64 的 Windows 或 Linux，想为 AMD、NVIDIA 或 Intel 显卡找一个自带 Vulkan 代码的 Rust 引擎，Ocak 很合适。请先确认 Vulkan 要求，运行前阅读脚本，并把速度数据看作作者自己的结果。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[Ocak 官网](https://ocak.mechres.dev/) — 2027 年 1 月 1 日查阅。",
          "[GitHub 仓库](https://github.com/Mechres/ocak) — README、服务器文档与许可，2027 年 1 月 1 日查阅。",
          "[GitHub v0.22.1 版本](https://github.com/Mechres/ocak/releases/tag/v0.22.1) — 2026 年 12 月 31 日发布说明。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[KoboldCpp: 评价](/zh/power-local-llm/koboldcpp-review) — 桌面应用与服务器。",
          "[Lemonade: 评价](/zh/power-local-llm/lemonade-review) — 本地模型服务器。",
          "[candle-vllm: 评价](/zh/power-local-llm/candle-vllm-review) — Rust 引擎。",
          "[Ollama: 评价](/zh/power-local-llm/ollama-review) — 运行时。",
          "[本地 LLM 软件目录](/zh/directory) — 本地 AI 工具完整目录。"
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
    "theme": "Overview & Reference",
    "title": "Ocak Análise: motor LLM em Rust para AMD, NVIDIA e Intel",
    "seoTitle": "Ocak Análise: motor LLM em Rust para AMD, NVIDIA e Intel",
    "intro": "O Ocak é um motor de inferência LLM e servidor de API gratuito e de código aberto escrito em Rust. O ponto forte, segundo o autor: executa modelos GGUF em placas AMD, NVIDIA e Intel com o seu próprio código Vulkan, sem CUDA, ROCm ou llama.cpp. Esta análise baseia-se no [site oficial](https://ocak.mechres.dev/) e no [repositório no GitHub](https://github.com/Mechres/ocak), lidos em 1 de janeiro de 2027.",
    "metaDescription": "Análise do Ocak: motor LLM gratuito em Rust com kernels Vulkan próprios que executa modelos GGUF em AMD, NVIDIA e Intel. Instalação, hardware e limites.",
    "twitterDescription": "Análise do Ocak: código Vulkan próprio em vez de CUDA ou ROCm, instalação, hardware, modelos e alternativas.",
    "audience": "Pessoas com placa de vídeo AMD, Intel ou NVIDIA no Windows ou Linux que querem saber o que o Ocak exige, o que instala e quais informações vêm do próprio autor.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "análise do Ocak",
    "targetKeywords": [
      "ocak motor llm",
      "ocak inferência vulkan",
      "ocak servidor llm rust",
      "ocak github",
      "ocak compatível com openai",
      "ocak windows linux",
      "motor gguf vulkan"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Segundo o autor, o Ocak executa modelos GGUF em placas AMD, NVIDIA e Intel com o seu próprio código Vulkan, sem precisar de CUDA, ROCm ou llama.cpp.** **Funciona em Windows e Linux x86-64 e exige um driver Vulkan 1.3, com um modo CPU como alternativa.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O Ocak funciona no meu computador?",
        "answer": "Sim num PC com Windows ou Linux e processador x86-64: segundo o README, é preciso um driver gráfico Vulkan 1.3, ou use o backend de CPU. O site diz que não há versão para macOS ou Apple Silicon nem binário ARM64.",
        "bullets": [
          "É gratuito e de código aberto sob a licença MIT.",
          "O README lista instaladores para Linux e Windows e a compilação a partir do código-fonte.",
          "O servidor escuta por padrão em 127.0.0.1, porta 8090."
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "Resposta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Antes de instalar o Ocak",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o Ocak?",
        "anchor": "what-is-ocak"
      },
      {
        "label": "Como obter",
        "anchor": "get-it"
      },
      {
        "label": "Como instalar o Ocak",
        "anchor": "setup"
      },
      {
        "label": "Plataformas e placas de vídeo",
        "anchor": "platforms"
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
        "label": "Scripts de instalação, rede e acesso",
        "anchor": "security"
      },
      {
        "label": "Erros comuns",
        "anchor": "common-mistakes"
      },
      {
        "label": "Para quem serve",
        "anchor": "who-should-use"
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
        "label": "Leituras relacionadas",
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
            "text": "O Ocak é um programa em Rust que carrega arquivos de modelo GGUF na sua placa de vídeo via Vulkan e os oferece aos seus outros aplicativos por uma API local."
          },
          {
            "type": "plain-terms",
            "text": "Você inicia um servidor, abre a página web dele ou aponta um cliente no estilo OpenAI para ele, e os modelos rodam na sua própria placa de vídeo."
          }
        ],
        "items": [
          "Versão atual: 0.22.1, publicada em 31 de dezembro de 2026 no GitHub.",
          "Gráficos: código Vulkan próprio para placas AMD, NVIDIA e Intel; sem necessidade de CUDA ou ROCm.",
          "Plataformas: Windows e Linux em x86-64.",
          "Preço: gratuito sob a licença MIT."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "O PromptQuorum não testou o Ocak na prática. Esta análise baseia-se nas fontes publicadas do projeto, lidas em 1 de janeiro de 2027; os números de velocidade são do autor."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o Ocak",
        "content": "**Verifique o seu sistema e leia o script de instalação antes de o executar.**",
        "items": [
          "Sistema: Windows ou Linux com processador x86-64; o [site](https://ocak.mechres.dev/) diz que não há versão para macOS ou Apple Silicon nem binário ARM64.",
          "Driver gráfico: o [README](https://github.com/Mechres/ocak) pede Vulkan 1.3 com inteiros de 8 bits e armazenamento de 8 bits; `--backend cpu` é a alternativa mais lenta. Placas antigas sem ponto flutuante de 16 bits, como a GTX 750 Ti, também funcionam, exceto com Qwen4.",
          "Comando de instalação: os instaladores de uma linha enviam um script do GitHub para o seu shell; abra antes o `install.sh` ou `install.ps1` no repositório.",
          "Autor: o site não indica nenhuma empresa ou pessoa como responsável, e não encontrámos política de privacidade nem ficha legal."
        ]
      },
      "overview": {
        "id": "what-is-ocak",
        "title": "O que é o Ocak?",
        "content": [
          "**O Ocak é um motor de inferência de LLM com servidor de API, não um aplicativo de chat por si só: ele carrega o modelo e suas outras ferramentas conversam.** Segundo o [README](https://github.com/Mechres/ocak), foi escrito do zero em Rust e executa modelos GGUF na placa de vídeo com código de computação Vulkan próprio, com um backend HIP opcional no Linux e um modo de CPU x86-64 alternativo. O código-fonte está no GitHub sob a licença MIT.",
          "O servidor oferece pontos de acesso no estilo OpenAI para chat, completions, embeddings e áudio, mensagens no estilo Anthropic e uma página web integrada em `/ui` com chat, menu de modelos e uma página de downloads do Hugging Face. O comando `ocak connect` grava as configurações para Claude Code, OpenCode e Pi; segundo o README, o Codex não é compatível.",
          "Modelos fora das 50 arquiteturas listadas podem ser atendidos por uma ponte `llama-server` gerenciada, segundo o README, que exige uma compilação do llama.cpp na sua máquina."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": [
          "**O Ocak vem com instaladores de uma linha para Linux e Windows, como arquivos no GitHub e como código-fonte.**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "Instalador para Linux",
            "Como obter": "`curl -fsSL` de `install.sh` do [repositório](https://github.com/Mechres/ocak), enviado a `sh`; instala `ocak` e `ocakd` em `~/.local/bin`"
          },
          {
            "Opção": "Instalador para Windows",
            "Como obter": "`irm` de `install.ps1`, enviado a `iex`; instala em `%LOCALAPPDATA%\\Programs\\Ocak` e adiciona ao PATH"
          },
          {
            "Opção": "Arquivos",
            "Como obter": "`.tar.gz` (Linux) ou `.zip` (Windows) `x86_64` no [GitHub Releases](https://github.com/Mechres/ocak/releases), com `SHA256SUMS.txt`"
          },
          {
            "Opção": "Compilar do código-fonte",
            "Como obter": "Rust (stable), um driver Vulkan 1.3 e `glslc` ou `glslangValidator`; `cargo build --release`"
          },
          {
            "Opção": "Site",
            "Como obter": "[ocak.mechres.dev](https://ocak.mechres.dev/)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[GitHub](https://github.com/Mechres/ocak), licença MIT"
          },
          {
            "Opção": "Política de privacidade",
            "Como obter": "Não encontrada; o FAQ do site diz que não há telemetria"
          },
          {
            "Opção": "Preço",
            "Como obter": "Grátis"
          }
        ],
        "note": "Comandos e caminhos segundo o README, lido em 1 de janeiro de 2027. A versão mais recente é a 0.22.1, de 31 de dezembro de 2026."
      },
      "setup": {
        "id": "setup",
        "title": "Como instalar o Ocak",
        "content": [
          "**A ordem segue o README.**"
        ],
        "numberedItems": [
          "Instale com o script de uma linha ou extraia o arquivo dos GitHub Releases.",
          "Execute `ocak hw` para ver o que o Ocak deteta na sua máquina.",
          "Execute `ocak chat`, ou inicie `ocakd` e abra `http://127.0.0.1:8090`; ambos sugerem dois ou três modelos adequados à placa, à RAM e ao espaço livre.",
          "Verifique um modelo antes de o descarregar com `ocak assess owner/repo:Q4_K_M` e obtenha-o com `ocak pull owner/repo`.",
          "Aponte um cliente compatível com OpenAI para `http://127.0.0.1:8090/v1`, ou use `ocak connect claude` para o Claude Code."
        ]
      },
      "platforms": {
        "id": "platforms",
        "title": "Plataformas e placas de vídeo",
        "content": [
          "**O Ocak mira o Vulkan no Windows e no Linux, e o README nomeia as placas em que foi verificado.** O autor desenvolve em uma AMD Radeon RX 6700 XT de 12 GB; o README cita também outras placas AMD, a Intel Iris Xe e placas NVIDIA, e diz que as verificações no Windows usaram uma RTX 3080 Ti e uma RX 7600 XT.",
          "O backend HIP para AMD é desenvolvido no Linux; o README chama-lhe experimental no Windows. No Windows, as leituras de carga, temperatura e consumo funcionam em placas NVIDIA, ainda não em AMD e Intel."
        ],
        "items": [
          "As tabelas de velocidade do README e a comparação com o llama.cpp vêm da máquina de testes do autor.",
          "Os problemas em aberto são relatos de utilizadores: um erro de dispositivo perdido numa placa RDNA4 e falta de memória numa placa de 16 GB com contexto muito longo."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Suporte a modelos locais",
        "columns": [
          "Aspeto",
          "Segundo o README"
        ],
        "rows": [
          {
            "Aspeto": "Formato",
            "Segundo o README": "Ficheiros GGUF, p. ex. do Hugging Face"
          },
          {
            "Aspeto": "Arquiteturas",
            "Segundo o README": "50 executadas nativamente"
          },
          {
            "Aspeto": "Famílias",
            "Segundo o README": "Qwen, Gemma, Llama, gpt-oss, Mistral e outras"
          },
          {
            "Aspeto": "Outros modelos",
            "Segundo o README": "Através de uma ponte llama-server gerida"
          },
          {
            "Aspeto": "Entradas",
            "Segundo o README": "Texto; imagem e áudio em alguns modelos"
          }
        ],
        "note": "Fonte: [README](https://github.com/Mechres/ocak), lido em 1 de janeiro de 2027. A ponte precisa de uma compilação do llama.cpp na sua máquina."
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemplos de uso",
        "items": [
          "**Agente de programação na sua placa.** `ocak connect claude` grava as definições do Claude Code; `opencode` e `pi` funcionam da mesma forma.",
          "**Uma pergunta sem servidor.** `ocak run --model <ficheiro.gguf> --prompt \"...\"` mostra a resposta.",
          "**Grandes modelos de mistura de especialistas.** Segundo as notas da v0.22.1, o gpt-oss-120b corre numa placa de 12 GB com 32 GB de RAM e SSD NVMe, a poucos tokens por segundo."
        ]
      },
      "security": {
        "id": "security",
        "title": "Scripts de instalação, rede e acesso",
        "content": [
          "**Os instaladores de uma linha executam um script baixado do GitHub, então leia-o antes.** O README diz que o instalador confere o `SHA256SUMS.txt`, e você pode baixar o arquivo no lugar.",
          "Segundo o FAQ do site, o Ocak não tem telemetria nem chamadas de rede em segundo plano e só contata o huggingface.co quando você baixa, avalia ou obtém modelos. Por padrão o `ocakd` escuta em 127.0.0.1 e só aceita cabeçalhos Host de loopback; uma opção `--api-key` o protege, e vincular um endereço que não seja de loopback exige uma chave, segundo a documentação do servidor."
        ],
        "items": [
          "Não encontramos no site política de privacidade, termos nem página de aviso legal.",
          "Segundo o README, o `ocak connect` guarda uma cópia `.ocak-backup` do arquivo de configurações antes da primeira alteração."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "items": [
          "**Compilar com um compilador de shaders antigo.** Segundo o README, os do Ubuntu 22.04 e 24.04 são demasiado antigos; use o `glslc` do Vulkan SDK.",
          "**Esperar que o Codex funcione.** O `ocak connect` não o suporta.",
          "**Abrir o servidor à rede sem chave.** Um endereço não local exige `--api-key`.",
          "**Usar HIP no Windows.** O README chama-lhe experimental e recomenda Vulkan."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quem serve",
        "items": [
          "**Usuários de Windows ou Linux com placa AMD, Intel ou NVIDIA** que querem um motor de GPU sem instalar CUDA nem ROCm.",
          "**Desenvolvedores que apontam o Claude Code, o OpenCode ou um cliente OpenAI para um modelo local** e querem um servidor para isso.",
          "**Entusiastas que leem código Rust e de shaders** e gostam de comparar motores na própria placa."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concorrentes e alternativas",
        "columns": [
          "Ferramenta",
          "Tipo",
          "Principal diferença"
        ],
        "rows": [
          {
            "Ferramenta": "[KoboldCpp](/pt/power-local-llm/koboldcpp-review)",
            "Tipo": "Aplicativo de desktop e servidor",
            "Principal diferença": "Baseado no llama.cpp, com interface web e muitos formatos de modelo compatíveis"
          },
          {
            "Ferramenta": "[Lemonade](/pt/power-local-llm/lemonade-review)",
            "Tipo": "Servidor de modelos local",
            "Principal diferença": "Servidor compatível com OpenAI para Windows e Linux, ajustado para hardware AMD"
          },
          {
            "Ferramenta": "[candle-vllm](/pt/power-local-llm/candle-vllm-review)",
            "Tipo": "Motor em Rust",
            "Principal diferença": "Servidor de inferência em Rust baseado na biblioteca Candle"
          },
          {
            "Ferramenta": "[Ollama](/pt/power-local-llm/ollama-review)",
            "Tipo": "Ambiente de execução",
            "Principal diferença": "Ambiente de linha de comando com biblioteca de modelos e API compatível com OpenAI"
          }
        ],
        "note": "Com base nas nossas análises e nas descrições dos projetos."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Ocak roda em um Mac ou em um computador ARM?",
            "a": "Não. O site diz que não há versão para macOS nem Apple Silicon e nenhum binário ARM64; só são oferecidos Windows e Linux em x86-64."
          },
          {
            "q": "Precisa de CUDA ou ROCm?",
            "a": "Não. Segundo o README, ele é compilado e executado com código Vulkan próprio, sem CUDA, ROCm nem llama.cpp; o ROCm só é necessário para o backend HIP opcional no Linux."
          },
          {
            "q": "Posso usá-lo com o Claude Code?",
            "a": "Sim. Segundo o README, `ocak connect claude` grava as configurações do Claude Code para o servidor local; o Codex não é compatível."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O Ocak é uma boa escolha se usa Windows ou Linux x86-64 e quer um motor em Rust com código Vulkan próprio para a sua placa AMD, NVIDIA ou Intel. Verifique primeiro o requisito do Vulkan, leia o script antes de o executar e trate os números de velocidade como dados do autor."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site do Ocak](https://ocak.mechres.dev/) — lido em 1 de janeiro de 2027.",
          "[Repositório no GitHub](https://github.com/Mechres/ocak) — README, documentação do servidor e licença, lidos em 1 de janeiro de 2027.",
          "[Versão v0.22.1 no GitHub](https://github.com/Mechres/ocak/releases/tag/v0.22.1) — publicada em 31 de dezembro de 2026, notas de versão."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[KoboldCpp: Análise](/pt/power-local-llm/koboldcpp-review) — Aplicativo de desktop e servidor.",
          "[Lemonade: Análise](/pt/power-local-llm/lemonade-review) — Servidor de modelos local.",
          "[candle-vllm: Análise](/pt/power-local-llm/candle-vllm-review) — Motor em Rust.",
          "[Ollama: Análise](/pt/power-local-llm/ollama-review) — Ambiente de execução.",
          "[Diretório de software LLM local](/pt/directory) — o catálogo completo de ferramentas de IA local."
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
    "theme": "Overview & Reference",
    "title": "مراجعة Ocak: محرك LLM بلغة Rust لـ AMD وNVIDIA وIntel",
    "seoTitle": "مراجعة Ocak: محرك LLM بلغة Rust لـ AMD وNVIDIA وIntel",
    "intro": "Ocak محرك استدلال LLM وخادم واجهة برمجية مجاني ومفتوح المصدر مكتوب بلغة Rust. وأبرز ما يميزه وفق مطوّره أنه يشغّل نماذج GGUF على بطاقات AMD وNVIDIA وIntel بشيفرة Vulkan خاصة به، دون CUDA أو ROCm أو llama.cpp. تستند هذه المراجعة إلى [الموقع الرسمي](https://ocak.mechres.dev/) و[مستودع GitHub](https://github.com/Mechres/ocak) بعد قراءتهما في 1 يناير 2027.",
    "metaDescription": "مراجعة Ocak: محرك LLM مجاني بلغة Rust بنوى Vulkan خاصة به يشغّل نماذج GGUF على بطاقات AMD وNVIDIA وIntel، مع خطوات الإعداد والمتطلبات.",
    "twitterDescription": "مراجعة Ocak: شيفرة Vulkan خاصة بدلاً من CUDA أو ROCm، مع الإعداد والعتاد ودعم النماذج والبدائل.",
    "audience": "أصحاب بطاقات AMD أو Intel أو NVIDIA على ويندوز أو لينكس ممن يريدون معرفة ما يحتاجه Ocak وما يثبّته وأي الادعاءات صادرة عن مطوّره نفسه.",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة Ocak",
    "targetKeywords": [
      "محرك ocak llm",
      "استدلال ocak vulkan",
      "خادم ocak rust llm",
      "ocak github",
      "ocak متوافق مع openai",
      "ocak ويندوز لينكس",
      "محرك gguf vulkan"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**وفق مطوّره، يشغّل Ocak نماذج GGUF على بطاقات AMD وNVIDIA وIntel بشيفرة Vulkan خاصة به، دون الحاجة إلى تثبيت CUDA أو ROCm أو llama.cpp.** **يعمل على Windows وLinux بمعالج x86-64 ويحتاج إلى برنامج تشغيل Vulkan 1.3، مع وضع المعالج المركزي كبديل.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يعمل Ocak على حاسوبي؟",
        "answer": "نعم على حاسوب Windows أو Linux بمعالج x86-64: يذكر ملف README أنه يحتاج إلى برنامج تشغيل رسوميات يدعم Vulkan 1.3، أو يمكنك استخدام وضع المعالج المركزي. ويقول الموقع إنه لا توجد نسخة لنظام macOS أو Apple Silicon ولا ملف ARM64.",
        "bullets": [
          "مجاني ومفتوح المصدر برخصة MIT.",
          "يذكر README مثبّتات لينكس وويندوز والبناء من المصدر.",
          "يستمع الخادم افتراضيًا على 127.0.0.1 والمنفذ 8090."
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "إجابة سريعة",
        "anchor": "quick-answer"
      },
      {
        "label": "قبل تثبيت Ocak",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو Ocak؟",
        "anchor": "what-is-ocak"
      },
      {
        "label": "كيفية الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "كيفية إعداد Ocak",
        "anchor": "setup"
      },
      {
        "label": "المنصات والبطاقات الرسومية",
        "anchor": "platforms"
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
        "label": "سكربتات التثبيت والشبكة والوصول",
        "anchor": "security"
      },
      {
        "label": "أخطاء شائعة",
        "anchor": "common-mistakes"
      },
      {
        "label": "لمن يناسب",
        "anchor": "who-should-use"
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
        "label": "الحكم",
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
            "text": "Ocak برنامج Rust يحمّل ملفات نماذج GGUF على بطاقتك الرسومية عبر Vulkan ويقدّمها لتطبيقاتك الأخرى عبر واجهة برمجية محلية."
          },
          {
            "type": "plain-terms",
            "text": "تشغّل خادمًا واحدًا وتفتح صفحته أو توجّه إليه عميلًا على نمط OpenAI، فتعمل النماذج على بطاقتك الرسومية."
          }
        ],
        "items": [
          "الإصدار الحالي: 0.22.1، نُشر في 31 ديسمبر 2026 على GitHub.",
          "الرسوميات: شيفرة Vulkan خاصة لبطاقات AMD وNVIDIA وIntel دون حاجة إلى CUDA أو ROCm.",
          "المنصات: Windows وLinux على x86-64.",
          "السعر: مجاني برخصة MIT."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "لم يختبر PromptQuorum برنامج Ocak عملياً. تعتمد هذه المراجعة على المصادر المنشورة للمشروع المقروءة في 1 يناير 2027، وأرقام السرعة من المطوّر نفسه."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت Ocak",
        "content": "**تحقق من نظامك واقرأ سكربت التثبيت قبل تشغيله.**",
        "items": [
          "النظام: Windows أو Linux بمعالج x86-64؛ ويقول [الموقع](https://ocak.mechres.dev/) إنه لا توجد نسخة لنظام macOS أو Apple Silicon ولا ملف ARM64.",
          "برنامج تشغيل الرسوميات: يشترط [README](https://github.com/Mechres/ocak) Vulkan 1.3 مع دعم الأعداد الصحيحة والتخزين بدقة 8 بت، والبديل الأبطأ `--backend cpu`. وتعمل البطاقات القديمة التي لا تدعم الفاصلة العائمة 16 بت، مثل GTX 750 Ti، باستثناء Qwen4.",
          "أمر التثبيت: أوامر السطر الواحد تمرّر سكربتاً من GitHub إلى الطرفية مباشرة؛ افتح `install.sh` أو `install.ps1` في المستودع أولاً.",
          "المطوّر: لا يذكر الموقع شركة أو شخصاً مشغّلاً، ولم نجد سياسة خصوصية أو صفحة بيانات قانونية."
        ]
      },
      "overview": {
        "id": "what-is-ocak",
        "title": "ما هو Ocak؟",
        "content": [
          "**Ocak محرك استدلال LLM وخادم واجهات برمجية، وليس تطبيق محادثة بحد ذاته: هو يحمّل النموذج وتتولى أدواتك الأخرى المحادثة.** وفق [README](https://github.com/Mechres/ocak) كُتب من الصفر بلغة Rust ويشغّل نماذج GGUF على البطاقة الرسومية بشيفرة حوسبة Vulkan خاصة به، مع واجهة HIP اختيارية على لينكس ووضع احتياطي على معالج x86-64. الشيفرة المصدرية على GitHub برخصة MIT.",
          "يقدّم الخادم نقاط وصول على نمط OpenAI للمحادثة والإكمال والتضمين والصوت، ورسائل على نمط Anthropic، وصفحة ويب مدمجة على `/ui` فيها محادثة وقائمة نماذج وصفحة تنزيل من Hugging Face. ويكتب الأمر `ocak connect` إعدادات Claude Code وOpenCode وPi؛ ويقول README إن Codex غير مدعوم.",
          "وفق README يمكن تقديم النماذج خارج البنى الثلاث والأربعين المدرجة عبر جسر `llama-server` مُدار، وهذا يتطلب بناء llama.cpp على جهازك."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "كيفية الحصول عليه",
        "content": [
          "**يتوفر Ocak بمثبّتات من سطر واحد للينكس وويندوز، وكأرشيفات على GitHub، وكشيفرة مصدرية.**"
        ],
        "columns": [
          "الخيار",
          "طريقة الحصول"
        ],
        "rows": [
          {
            "الخيار": "مثبّت لينكس",
            "طريقة الحصول": "أمر `curl -fsSL` على `install.sh` من [المستودع](https://github.com/Mechres/ocak) يُمرَّر إلى `sh`؛ يثبّت `ocak` و`ocakd` في `~/.local/bin`"
          },
          {
            "الخيار": "مثبّت ويندوز",
            "طريقة الحصول": "أمر `irm` على `install.ps1` يُمرَّر إلى `iex`؛ يثبّت في `%LOCALAPPDATA%\\Programs\\Ocak` ويضيفه إلى PATH"
          },
          {
            "الخيار": "الأرشيفات",
            "طريقة الحصول": "ملف `x86_64` بصيغة `.tar.gz` (لينكس) أو `.zip` (ويندوز) على [GitHub Releases](https://github.com/Mechres/ocak/releases) مع `SHA256SUMS.txt`"
          },
          {
            "الخيار": "البناء من المصدر",
            "طريقة الحصول": "Rust (stable) وتعريف Vulkan 1.3 و`glslc` أو `glslangValidator`؛ `cargo build --release`"
          },
          {
            "الخيار": "الموقع",
            "طريقة الحصول": "[ocak.mechres.dev](https://ocak.mechres.dev/)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "طريقة الحصول": "[GitHub](https://github.com/Mechres/ocak)، رخصة MIT"
          },
          {
            "الخيار": "سياسة الخصوصية",
            "طريقة الحصول": "لم نجدها؛ وتقول الأسئلة الشائعة في الموقع إنه لا توجد قياسات عن بُعد"
          },
          {
            "الخيار": "السعر",
            "طريقة الحصول": "مجاني"
          }
        ],
        "note": "الأوامر والمسارات وفق README المقروء في 1 يناير 2027. أحدث إصدار هو 0.22.1 بتاريخ 31 ديسمبر 2026."
      },
      "setup": {
        "id": "setup",
        "title": "كيفية إعداد Ocak",
        "content": [
          "**الترتيب يتبع ملف README.**"
        ],
        "numberedItems": [
          "ثبّت بالأمر ذي السطر الواحد أو فك الأرشيف من GitHub Releases.",
          "شغّل `ocak hw` لترى ما يتعرف عليه Ocak في جهازك.",
          "شغّل `ocak chat` أو ابدأ `ocakd` وافتح `http://127.0.0.1:8090`؛ وكلاهما يقترح نموذجين أو ثلاثة تلائم بطاقتك وذاكرتك ومساحة القرص.",
          "تحقق من النموذج قبل تنزيله عبر `ocak assess owner/repo:Q4_K_M` ثم نزّله بـ`ocak pull owner/repo`.",
          "وجّه عميلاً متوافقاً مع OpenAI إلى `http://127.0.0.1:8090/v1` أو شغّل `ocak connect claude` لأجل Claude Code."
        ]
      },
      "platforms": {
        "id": "platforms",
        "title": "المنصات والبطاقات الرسومية",
        "content": [
          "**يستهدف Ocak تقنية Vulkan على ويندوز ولينكس، ويذكر README البطاقات التي جرى التحقق عليها.** يطوّر صاحبه على بطاقة AMD Radeon RX 6700 XT بسعة 12 غيغابايت؛ ويذكر README أيضًا بطاقات AMD أخرى وIntel Iris Xe وبطاقات NVIDIA، ويقول إن فحوص ويندوز استخدمت RTX 3080 Ti وRX 7600 XT.",
          "تُطوَّر خلفية HIP الخاصة ببطاقات AMD على Linux، ويصفها README بالتجريبية على Windows. وعلى Windows تظهر قراءات الحمل والحرارة والطاقة لبطاقات NVIDIA، وليس بعد لبطاقات AMD وIntel."
        ],
        "items": [
          "جداول السرعة في README والمقارنة مع llama.cpp من جهاز اختبار المطوّر.",
          "المشكلات المفتوحة بلاغات من مستخدمين: خطأ فقدان الجهاز على بطاقة RDNA4، ونفاد الذاكرة على بطاقة 16 غيغابايت مع سياق طويل جداً."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "دعم النماذج المحلية",
        "columns": [
          "العنصر",
          "وفق README"
        ],
        "rows": [
          {
            "العنصر": "الصيغة",
            "وفق README": "ملفات GGUF مثل التي على Hugging Face"
          },
          {
            "العنصر": "البنيات",
            "وفق README": "50 تعمل أصلياً"
          },
          {
            "العنصر": "العائلات",
            "وفق README": "Qwen وGemma وLlama وgpt-oss وMistral وغيرها"
          },
          {
            "العنصر": "نماذج أخرى",
            "وفق README": "عبر جسر llama-server مُدار"
          },
          {
            "العنصر": "المدخلات",
            "وفق README": "نص، وصورة وصوت في بعض النماذج"
          }
        ],
        "note": "المصدر: [README](https://github.com/Mechres/ocak) بعد قراءته في 1 يناير 2027. ويحتاج الجسر إلى بناء llama.cpp على جهازك."
      },
      "usage": {
        "id": "usage-examples",
        "title": "أمثلة على الاستخدام",
        "items": [
          "**وكيل برمجة على بطاقتك.** يكتب `ocak connect claude` إعدادات Claude Code، ويعمل `opencode` و`pi` بالطريقة نفسها.",
          "**سؤال واحد دون خادم.** يعرض `ocak run --model <file.gguf> --prompt \"...\"` الإجابة.",
          "**نماذج خبراء كبيرة.** وفق ملاحظات v0.22.1، يعمل gpt-oss-120b على بطاقة 12 غيغابايت مع ذاكرة 32 غيغابايت وقرص NVMe بمعدل بضعة رموز في الثانية."
        ]
      },
      "security": {
        "id": "security",
        "title": "سكربتات التثبيت والشبكة والوصول",
        "content": [
          "**تشغّل المثبّتات ذات السطر الواحد سكربتًا منزّلًا من GitHub، فاقرأه أولًا.** يقول README إن المثبّت يتحقق من `SHA256SUMS.txt`، ويمكنك تنزيل الأرشيف بدلًا من ذلك.",
          "وفق الأسئلة الشائعة في الموقع لا يملك Ocak قياسات عن بُعد ولا اتصالات شبكية في الخلفية، ولا يتصل بـ huggingface.co إلا عند سحب النماذج أو تقييمها أو تنزيلها. افتراضيًا يستمع `ocakd` على 127.0.0.1 ولا يقبل إلا ترويسات Host الخاصة بالحلقة المحلية؛ ويحميه الخيار `--api-key` الاختياري، وربطه بعنوان غير محلي يتطلب مفتاحًا بحسب وثائق الخادم."
        ],
        "items": [
          "لم نجد في الموقع سياسة خصوصية ولا شروطًا ولا صفحة بيانات قانونية.",
          "وفق README يحتفظ `ocak connect` بنسخة `.ocak-backup` من ملف الإعدادات قبل أول تعديل."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "items": [
          "**البناء بمترجم تظليل قديم.** يذكر README أن النسخ المرفقة في Ubuntu 22.04 و24.04 قديمة جداً؛ استخدم `glslc` من Vulkan SDK.",
          "**توقع دعم Codex.** لا يدعمه `ocak connect`.",
          "**فتح الخادم على الشبكة دون مفتاح.** العنوان غير المحلي يتطلب `--api-key`.",
          "**استخدام HIP على Windows.** يصفه README بالتجريبي ويوصي بـVulkan."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "لمن يناسب",
        "items": [
          "**مستخدمو ويندوز أو لينكس ببطاقة AMD أو Intel أو NVIDIA** ممن يريدون محرك وحدة رسوميات دون تثبيت CUDA أو ROCm.",
          "**المطوّرون الذين يوجّهون Claude Code أو OpenCode أو عميل OpenAI إلى نموذج محلي** ويريدون خادمًا واحدًا لذلك.",
          "**الهواة الذين يقرؤون شيفرة Rust والمظلّلات** ويحبون مقارنة المحركات على بطاقتهم."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "المنافسون والبدائل",
        "columns": [
          "الأداة",
          "النوع",
          "الفرق الأساسي"
        ],
        "rows": [
          {
            "الأداة": "[KoboldCpp](/ar/power-local-llm/koboldcpp-review)",
            "النوع": "تطبيق مكتبي وخادم",
            "الفرق الأساسي": "مبني على llama.cpp، بواجهة ويب ودعم لصيغ نماذج كثيرة"
          },
          {
            "الأداة": "[Lemonade](/ar/power-local-llm/lemonade-review)",
            "النوع": "خادم نماذج محلي",
            "الفرق الأساسي": "خادم متوافق مع OpenAI لويندوز ولينكس، مضبوط لعتاد AMD"
          },
          {
            "الأداة": "[candle-vllm](/ar/power-local-llm/candle-vllm-review)",
            "النوع": "محرك Rust",
            "الفرق الأساسي": "خادم استدلال بلغة Rust مبني على مكتبة Candle"
          },
          {
            "الأداة": "[Ollama](/ar/power-local-llm/ollama-review)",
            "النوع": "بيئة تشغيل",
            "الفرق الأساسي": "بيئة تشغيل بسطر الأوامر مع مكتبة نماذج وواجهة متوافقة مع OpenAI"
          }
        ],
        "note": "استناداً إلى مراجعاتنا وأوصاف المشاريع نفسها."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل يعمل Ocak على ماك أو حاسوب ARM؟",
            "a": "لا. يقول الموقع إنه لا توجد نسخة لـ macOS أو Apple Silicon ولا ملف تنفيذي لـ ARM64؛ والمتاح فقط ويندوز ولينكس على x86-64."
          },
          {
            "q": "هل يحتاج إلى CUDA أو ROCm؟",
            "a": "لا. وفق README يُبنى ويعمل بشيفرة Vulkan خاصة به دون CUDA أو ROCm أو llama.cpp؛ ولا يلزم ROCm إلا لواجهة HIP الاختيارية على لينكس."
          },
          {
            "q": "هل يمكنني استخدامه مع Claude Code؟",
            "a": "نعم. وفق README يكتب `ocak connect claude` إعدادات Claude Code للخادم المحلي؛ وCodex غير مدعوم."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الحكم",
        "content": "يناسبك Ocak إن كنت تستخدم Windows أو Linux على x86-64 وتريد محركاً بلغة Rust بشيفرة Vulkan خاصة لبطاقة AMD أو NVIDIA أو Intel. تحقق أولاً من متطلب Vulkan، واقرأ السكربت قبل تشغيله، وتعامل مع أرقام السرعة بوصفها من المطوّر."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[موقع Ocak](https://ocak.mechres.dev/) — قُرئ في 1 يناير 2027.",
          "[مستودع GitHub](https://github.com/Mechres/ocak) — README ووثائق الخادم والرخصة، قُرئت في 1 يناير 2027.",
          "[إصدار GitHub v0.22.1](https://github.com/Mechres/ocak/releases/tag/v0.22.1) — نُشر في 31 ديسمبر 2026 مع ملاحظاته."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[KoboldCpp: مراجعة](/ar/power-local-llm/koboldcpp-review) — تطبيق مكتبي وخادم.",
          "[Lemonade: مراجعة](/ar/power-local-llm/lemonade-review) — خادم نماذج محلي.",
          "[candle-vllm: مراجعة](/ar/power-local-llm/candle-vllm-review) — محرك Rust.",
          "[Ollama: مراجعة](/ar/power-local-llm/ollama-review) — بيئة تشغيل.",
          "[دليل برمجيات LLM المحلية](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلية."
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
    "theme": "Overview & Reference",
    "title": "Ocak 리뷰: AMD·NVIDIA·Intel용 LLM 엔진",
    "seoTitle": "Ocak 리뷰: AMD·NVIDIA·Intel용 LLM 엔진",
    "intro": "Ocak은 Rust로 작성된 무료 오픈소스 LLM 추론 엔진 겸 API 서버입니다. 개발자에 따르면 가장 큰 장점은 CUDA, ROCm, llama.cpp 없이 자체 Vulkan 코드로 AMD·NVIDIA·Intel GPU에서 GGUF 모델을 실행한다는 점입니다. 이 리뷰는 [공식 사이트](https://ocak.mechres.dev/)와 [GitHub 저장소](https://github.com/Mechres/ocak)(2027년 1월 1일 확인)를 바탕으로 합니다.",
    "metaDescription": "Ocak 리뷰: 자체 Vulkan 커널로 AMD·NVIDIA·Intel GPU에서 GGUF 모델을 실행하는 무료 Rust LLM 엔진. 설치 단계, 하드웨어 요건, 제한 사항.",
    "twitterDescription": "Ocak 리뷰: CUDA나 ROCm 대신 자체 Vulkan 코드. 설치, 하드웨어, 모델 지원, 대안.",
    "audience": "Windows나 Linux에서 AMD, Intel, NVIDIA 그래픽 카드를 쓰며 Ocak이 무엇을 요구하고 무엇을 설치하며 어떤 주장이 개발자 자신의 것인지 알고 싶은 분.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Ocak 리뷰",
    "targetKeywords": [
      "ocak llm 엔진",
      "ocak vulkan 추론",
      "ocak rust llm 서버",
      "ocak github",
      "ocak openai 호환",
      "ocak windows linux",
      "vulkan gguf 엔진"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**개발자에 따르면 Ocak은 CUDA, ROCm, llama.cpp를 설치하지 않고도 자체 Vulkan 코드로 AMD·NVIDIA·Intel GPU에서 GGUF 모델을 실행합니다.** **x86-64 Windows와 Linux에서 동작하며 Vulkan 1.3 드라이버가 필요하고, 대안으로 CPU 모드가 있습니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "Ocak은 내 컴퓨터에서 실행될까요?",
        "answer": "x86-64 프로세서를 쓰는 Windows 또는 Linux PC라면 실행됩니다. README에 따르면 Vulkan 1.3 그래픽 드라이버가 필요하며 CPU 백엔드도 사용할 수 있습니다. 공식 사이트에 따르면 macOS·Apple Silicon 버전과 ARM64 바이너리는 없습니다.",
        "bullets": [
          "무료이며 MIT 라이선스의 오픈소스입니다.",
          "README에는 Linux와 Windows용 설치 프로그램과 소스 빌드가 나와 있습니다.",
          "서버는 기본으로 127.0.0.1의 8090 포트에서 대기합니다."
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "빠른 답변",
        "anchor": "quick-answer"
      },
      {
        "label": "Ocak 설치 전에",
        "anchor": "before-you-install"
      },
      {
        "label": "Ocak란",
        "anchor": "what-is-ocak"
      },
      {
        "label": "설치 방법",
        "anchor": "get-it"
      },
      {
        "label": "Ocak 설치 방법",
        "anchor": "setup"
      },
      {
        "label": "플랫폼과 그래픽 카드",
        "anchor": "platforms"
      },
      {
        "label": "로컬 모델 지원",
        "anchor": "local-models"
      },
      {
        "label": "사용 예",
        "anchor": "usage-examples"
      },
      {
        "label": "설치 스크립트, 네트워크, 접근",
        "anchor": "security"
      },
      {
        "label": "흔한 실수",
        "anchor": "common-mistakes"
      },
      {
        "label": "적합한 사용자",
        "anchor": "who-should-use"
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
        "id": "tldr",
        "title": "핵심 내용",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Ocak은 Vulkan을 통해 GGUF 모델 파일을 그래픽 카드에 올리고 로컬 API로 다른 앱에 제공하는 Rust 프로그램입니다."
          },
          {
            "type": "plain-terms",
            "text": "서버 하나를 실행해 웹 페이지를 열거나 OpenAI 방식 클라이언트를 연결하면 모델이 내 그래픽 카드에서 실행됩니다."
          }
        ],
        "items": [
          "최신 버전: 2026년 12월 31일 GitHub에 공개된 0.22.1.",
          "그래픽: AMD·NVIDIA·Intel용 자체 Vulkan 코드, CUDA·ROCm 불필요.",
          "플랫폼: x86-64 Windows와 Linux.",
          "가격: MIT 라이선스로 무료."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum은 Ocak을 직접 사용해 보지 않았습니다. 이 리뷰는 프로젝트의 공개 자료(2027년 1월 1일 확인)를 바탕으로 하며, 속도 수치는 개발자가 제시한 것입니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Ocak 설치 전에",
        "content": "**실행하기 전에 시스템을 확인하고 설치 스크립트를 읽어 보세요.**",
        "items": [
          "시스템: x86-64 프로세서의 Windows 또는 Linux. [공식 사이트](https://ocak.mechres.dev/)에 따르면 macOS·Apple Silicon 버전과 ARM64 바이너리는 없습니다.",
          "그래픽 드라이버: [README](https://github.com/Mechres/ocak)는 8비트 정수와 8비트 저장을 지원하는 Vulkan 1.3을 요구하며, 느린 대안은 `--backend cpu`입니다. GTX 750 Ti처럼 16비트 부동소수점을 지원하지 않는 구형 카드도 Qwen4를 제외하면 동작합니다.",
          "설치 명령: 한 줄 설치 명령은 GitHub의 스크립트를 바로 셸에 넘깁니다. 먼저 저장소의 `install.sh`나 `install.ps1`을 확인하세요.",
          "개발자 정보: 사이트에는 운영 회사나 개인이 명시되어 있지 않으며 개인정보처리방침이나 법적 고지 페이지도 찾지 못했습니다."
        ]
      },
      "overview": {
        "id": "what-is-ocak",
        "title": "Ocak란",
        "content": [
          "**Ocak은 그 자체로 채팅 앱이 아니라 LLM 추론 엔진 겸 API 서버입니다. 모델은 Ocak이 불러오고 대화는 다른 도구가 합니다.** [README](https://github.com/Mechres/ocak)에 따르면 Rust로 처음부터 작성되었고, 자체 Vulkan 연산 코드로 GGUF 모델을 그래픽 카드에서 실행하며, Linux에서는 선택형 HIP 백엔드와 x86-64 CPU 대체 모드가 있습니다. 소스는 MIT 라이선스로 GitHub에 있습니다.",
          "서버는 채팅, 완성, 임베딩, 오디오용 OpenAI 방식 엔드포인트와 Anthropic 방식 메시지 API를 제공하며, `/ui`에 채팅, 모델 메뉴, Hugging Face 다운로드 페이지가 있는 내장 웹 페이지가 있습니다. `ocak connect` 명령은 Claude Code, OpenCode, Pi용 설정을 작성하며, README에 따르면 Codex는 지원되지 않습니다.",
          "README에 따르면 목록에 있는 43개 아키텍처 밖의 모델은 관리형 `llama-server` 브리지로 제공할 수 있으며, 이 경우 내 컴퓨터에 llama.cpp 빌드가 필요합니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "설치 방법",
        "content": [
          "**Ocak은 Linux와 Windows용 한 줄 설치 프로그램, GitHub의 압축 파일, 소스 코드로 받을 수 있습니다.**"
        ],
        "columns": [
          "항목",
          "받는 방법"
        ],
        "rows": [
          {
            "항목": "Linux 설치 프로그램",
            "받는 방법": "[저장소](https://github.com/Mechres/ocak)의 `install.sh`를 `curl -fsSL`로 받아 `sh`에 넘김. `ocak`과 `ocakd`를 `~/.local/bin`에 설치"
          },
          {
            "항목": "Windows 설치 프로그램",
            "받는 방법": "`install.ps1`을 `irm`으로 받아 `iex`에 넘김. `%LOCALAPPDATA%\\Programs\\Ocak`에 설치하고 PATH에 추가"
          },
          {
            "항목": "압축 파일",
            "받는 방법": "[GitHub Releases](https://github.com/Mechres/ocak/releases)의 `x86_64`용 `.tar.gz`(Linux) 또는 `.zip`(Windows), `SHA256SUMS.txt` 포함"
          },
          {
            "항목": "소스에서 빌드",
            "받는 방법": "Rust(stable), Vulkan 1.3 드라이버, `glslc` 또는 `glslangValidator`; `cargo build --release`"
          },
          {
            "항목": "공식 사이트",
            "받는 방법": "[ocak.mechres.dev](https://ocak.mechres.dev/)"
          },
          {
            "항목": "소스 코드",
            "받는 방법": "[GitHub](https://github.com/Mechres/ocak), MIT 라이선스"
          },
          {
            "항목": "개인정보 처리방침",
            "받는 방법": "찾지 못함. 사이트 FAQ에는 텔레메트리가 없다고 나와 있음"
          },
          {
            "항목": "가격",
            "받는 방법": "무료"
          }
        ],
        "note": "명령과 경로는 README(2027년 1월 1일 확인) 기준입니다. 최신 릴리스는 2026년 12월 31일의 0.22.1입니다."
      },
      "setup": {
        "id": "setup",
        "title": "Ocak 설치 방법",
        "content": [
          "**순서는 README를 따릅니다.**"
        ],
        "numberedItems": [
          "한 줄 스크립트로 설치하거나 GitHub Releases의 압축 파일을 풉니다.",
          "`ocak hw`로 Ocak이 인식하는 하드웨어를 확인합니다.",
          "`ocak chat`을 실행하거나 `ocakd`를 시작한 뒤 `http://127.0.0.1:8090`을 엽니다. 둘 다 GPU, RAM, 디스크 여유에 맞는 모델 두세 개를 제안합니다.",
          "내려받기 전에 `ocak assess owner/repo:Q4_K_M`로 확인한 뒤 `ocak pull owner/repo`로 받습니다.",
          "OpenAI 호환 클라이언트를 `http://127.0.0.1:8090/v1`에 연결하거나 Claude Code용으로 `ocak connect claude`를 실행합니다."
        ]
      },
      "platforms": {
        "id": "platforms",
        "title": "플랫폼과 그래픽 카드",
        "content": [
          "**Ocak은 Windows와 Linux에서 Vulkan을 대상으로 하며 README는 검증한 카드를 밝힙니다.** 개발자는 12 GB AMD Radeon RX 6700 XT에서 개발합니다. README에는 다른 AMD 카드, Intel Iris Xe, NVIDIA 카드도 나오고, Windows 확인에는 RTX 3080 Ti와 RX 7600 XT를 썼다고 합니다.",
          "AMD용 HIP 백엔드는 Linux에서 개발되며, README는 Windows에서는 실험적이라고 설명합니다. Windows에서는 NVIDIA 카드의 부하·온도·전력 수치를 볼 수 있고, AMD와 Intel 카드는 아직 지원되지 않습니다."
        ],
        "items": [
          "README의 속도 표와 llama.cpp 비교는 개발자의 테스트 컴퓨터 결과입니다.",
          "열려 있는 이슈는 사용자 보고입니다. RDNA4 카드의 디바이스 손실 오류와, 16GB 카드에서 매우 긴 컨텍스트를 쓸 때의 메모리 부족 사례가 있습니다."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "로컬 모델 지원",
        "columns": [
          "항목",
          "README 설명"
        ],
        "rows": [
          {
            "항목": "형식",
            "README 설명": "Hugging Face 등의 GGUF 파일"
          },
          {
            "항목": "아키텍처",
            "README 설명": "50종을 네이티브 실행"
          },
          {
            "항목": "모델 계열",
            "README 설명": "Qwen, Gemma, Llama, gpt-oss, Mistral 등"
          },
          {
            "항목": "기타 모델",
            "README 설명": "관리형 llama-server 브리지 사용"
          },
          {
            "항목": "입력",
            "README 설명": "텍스트, 일부 모델은 이미지·음성"
          }
        ],
        "note": "출처: [README](https://github.com/Mechres/ocak)(2027년 1월 1일 확인). 브리지에는 직접 빌드한 llama.cpp가 필요합니다."
      },
      "usage": {
        "id": "usage-examples",
        "title": "사용 예",
        "items": [
          "**내 GPU로 코딩 에이전트.** `ocak connect claude`가 Claude Code 설정을 작성합니다. `opencode`와 `pi`도 같은 방식입니다.",
          "**서버 없이 질문 하나.** `ocak run --model <file.gguf> --prompt \"...\"`가 답을 출력합니다.",
          "**대형 MoE 모델.** v0.22.1 릴리스 노트에 따르면 12GB 카드, 32GB RAM, NVMe SSD에서 gpt-oss-120b가 초당 몇 토큰 속도로 실행됩니다."
        ]
      },
      "security": {
        "id": "security",
        "title": "설치 스크립트, 네트워크, 접근",
        "content": [
          "**한 줄 설치 프로그램은 GitHub에서 받은 스크립트를 실행하므로 먼저 읽어 보십시오.** README에 따르면 설치 프로그램은 `SHA256SUMS.txt`를 확인하며, 대신 압축 파일을 직접 받을 수도 있습니다.",
          "사이트 FAQ에 따르면 Ocak에는 텔레메트리나 백그라운드 네트워크 호출이 없고, 모델을 가져오거나 평가하거나 내려받을 때만 huggingface.co에 접속합니다. `ocakd`는 기본으로 127.0.0.1에서 대기하며 루프백 Host 헤더만 받습니다. 선택 사항인 `--api-key`로 보호할 수 있고, 서버 문서에 따르면 루프백이 아닌 주소에 바인딩하려면 키가 필요합니다."
        ],
        "items": [
          "사이트에서 개인정보 처리방침, 이용 약관, 사업자 정보 페이지를 찾지 못했습니다.",
          "README에 따르면 `ocak connect`는 첫 변경 전에 설정 파일의 `.ocak-backup` 사본을 남깁니다."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "흔한 실수",
        "items": [
          "**오래된 셰이더 컴파일러로 빌드.** README에 따르면 Ubuntu 22.04와 24.04 패키지 버전은 너무 오래되었습니다. Vulkan SDK의 `glslc`를 쓰세요.",
          "**Codex 지원을 기대.** `ocak connect`는 지원하지 않습니다.",
          "**키 없이 서버를 네트워크에 공개.** 루프백이 아닌 주소에는 `--api-key`가 필요합니다.",
          "**Windows에서 HIP 사용.** README는 실험적이라고 하며 Vulkan을 권장합니다."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "적합한 사용자",
        "items": [
          "**AMD, Intel, NVIDIA 카드를 쓰는 Windows 또는 Linux 사용자**로 CUDA나 ROCm 설치 없이 GPU 엔진을 원하는 분.",
          "**Claude Code, OpenCode, OpenAI 클라이언트를 로컬 모델에 연결하는 개발자**로 그 용도의 서버가 필요한 분.",
          "**Rust와 셰이더 코드를 읽을 수 있는 애호가**로 자신의 카드에서 엔진을 비교하고 싶은 분."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "경쟁 도구와 대안",
        "columns": [
          "도구",
          "유형",
          "주요 차이"
        ],
        "rows": [
          {
            "도구": "[KoboldCpp](/ko/power-local-llm/koboldcpp-review)",
            "유형": "데스크톱 앱과 서버",
            "주요 차이": "llama.cpp 기반이며 웹 인터페이스와 다양한 모델 형식을 지원"
          },
          {
            "도구": "[Lemonade](/ko/power-local-llm/lemonade-review)",
            "유형": "로컬 모델 서버",
            "주요 차이": "Windows와 Linux용 OpenAI 호환 서버로 AMD 하드웨어에 맞춰 조정"
          },
          {
            "도구": "[candle-vllm](/ko/power-local-llm/candle-vllm-review)",
            "유형": "Rust 엔진",
            "주요 차이": "Candle 라이브러리 기반의 Rust 추론 서버"
          },
          {
            "도구": "[Ollama](/ko/power-local-llm/ollama-review)",
            "유형": "런타임",
            "주요 차이": "모델 라이브러리와 OpenAI 호환 API를 갖춘 명령줄 런타임"
          }
        ],
        "note": "당사 리뷰와 각 프로젝트의 설명을 바탕으로 합니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Ocak은 Mac이나 ARM 컴퓨터에서 실행되나요?",
            "a": "아니요. 공식 사이트에 따르면 macOS나 Apple Silicon 버전과 ARM64 바이너리는 없으며, x86-64 Windows와 Linux만 제공됩니다."
          },
          {
            "q": "CUDA나 ROCm이 필요한가요?",
            "a": "아니요. README에 따르면 자체 Vulkan 코드로 빌드하고 실행하며 CUDA, ROCm, llama.cpp가 필요 없습니다. ROCm은 Linux의 선택형 HIP 백엔드에만 필요합니다."
          },
          {
            "q": "Claude Code와 함께 쓸 수 있나요?",
            "a": "가능합니다. README에 따르면 `ocak connect claude`가 로컬 서버용 Claude Code 설정을 작성하며, Codex는 지원되지 않습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "x86-64 Windows나 Linux에서 AMD·NVIDIA·Intel GPU용 자체 Vulkan 코드를 가진 Rust 엔진을 원한다면 Ocak이 잘 맞습니다. 먼저 Vulkan 요건을 확인하고 실행 전에 스크립트를 읽으며, 속도 수치는 개발자의 결과로 받아들이세요."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[Ocak 사이트](https://ocak.mechres.dev/) — 2027년 1월 1일 확인.",
          "[GitHub 저장소](https://github.com/Mechres/ocak) — README, 서버 문서, 라이선스, 2027년 1월 1일 확인.",
          "[GitHub 릴리스 v0.22.1](https://github.com/Mechres/ocak/releases/tag/v0.22.1) — 2026년 12월 31일 공개 릴리스 노트."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[KoboldCpp: 리뷰](/ko/power-local-llm/koboldcpp-review) — 데스크톱 앱과 서버.",
          "[Lemonade: 리뷰](/ko/power-local-llm/lemonade-review) — 로컬 모델 서버.",
          "[candle-vllm: 리뷰](/ko/power-local-llm/candle-vllm-review) — Rust 엔진.",
          "[Ollama: 리뷰](/ko/power-local-llm/ollama-review) — 런타임.",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록."
        ]
      }
    }
  }
}
